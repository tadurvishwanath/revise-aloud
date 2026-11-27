/*
 * Revise Aloud — tiny web server (no dependencies).
 * Serves the app and offers one optional AI endpoint.
 * The app works fully without any API key: speech runs in the browser and
 * checking runs on the built-in engine. If OPENAI_API_KEY is set, the
 * feedback screen also shows a short AI tutor note.
 */
'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT) || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');
const AI_KEY = process.env.OPENAI_API_KEY || '';
const AI_MODEL = process.env.OPENAI_MODEL || 'gpt-4o-mini';
const MAX_BODY = 20 * 1024;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
};

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': MIME['.json'], 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > MAX_BODY) {
        reject(new Error('too large'));
        req.destroy();
      } else chunks.push(c);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

async function aiFeedback(req, res) {
  if (!AI_KEY) return sendJson(res, 503, { error: 'key not set' });
  let input;
  try {
    input = JSON.parse(await readBody(req));
  } catch (e) {
    return sendJson(res, 400, { error: 'bad request' });
  }
  const chapter = String(input.chapter || '').slice(0, 100);
  const transcript = String(input.transcript || '').slice(0, 4000);
  const keyPoints = Array.isArray(input.keyPoints) ? input.keyPoints.slice(0, 10).map(String) : [];
  if (!chapter || !transcript) return sendJson(res, 400, { error: 'chapter and transcript are required' });

  const prompt = [
    `A student explained the chapter "${chapter}" aloud. They may mix English with Hindi or Telugu.`,
    `Key points the teacher expects: ${keyPoints.join(' | ')}`,
    `Student's words: """${transcript}"""`,
    'In at most 3 short sentences, as a warm and patient teacher, say what they understood well and the',
    'one idea they should revise. Never use the words "wrong" or "fail".',
  ].join('\n');

  try {
    const r = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${AI_KEY}` },
      body: JSON.stringify({ model: AI_MODEL, messages: [{ role: 'user', content: prompt }], max_tokens: 160 }),
      signal: AbortSignal.timeout(15000),
    });
    if (!r.ok) return sendJson(res, 502, { error: 'AI service unavailable' });
    const data = await r.json();
    const note = data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
    return sendJson(res, 200, { note: String(note || '').trim() });
  } catch (e) {
    return sendJson(res, 502, { error: 'AI service unavailable' });
  }
}

function serveStatic(req, res) {
  const urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  const rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
  const file = path.normalize(path.join(PUBLIC_DIR, rel));
  if (!file.startsWith(PUBLIC_DIR + path.sep)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }
  fs.readFile(file, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      return res.end('Not found');
    }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  const pathname = new URL(req.url, 'http://localhost').pathname;
  if (req.method === 'GET' && pathname === '/api/health') return sendJson(res, 200, { ok: true });
  if (req.method === 'GET' && pathname === '/api/config') return sendJson(res, 200, { aiEnabled: Boolean(AI_KEY) });
  if (req.method === 'POST' && pathname === '/api/ai-feedback') return aiFeedback(req, res);
  if (req.method === 'GET') return serveStatic(req, res);
  res.writeHead(405);
  res.end('Method not allowed');
});

server.listen(PORT, () => {
  console.log(`Revise Aloud is running on http://localhost:${PORT}`);
  console.log(AI_KEY ? 'AI tutor note: ON' : 'AI tutor note: key not set (built-in checker only)');
});
