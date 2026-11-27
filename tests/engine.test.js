// Run with: npm test   (uses only Node's built-in test runner)
const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('../public/js/engine.js');
const CHAPTERS = require('../public/js/chapters.js');

const byId = (id) => CHAPTERS.find((c) => c.id === id);

test('every chapter has 6 points, 3 mistakes and a follow-up per point', () => {
  CHAPTERS.forEach((ch) => {
    assert.equal(ch.points.length, 6, ch.title);
    assert.equal(ch.mistakes.length, 3, ch.title);
    ch.points.forEach((p) => assert.ok(p.followUp && p.followUp.question, p.short));
  });
});

test('sample answers cover all six points of their own chapter', () => {
  CHAPTERS.forEach((ch) => {
    const r = E.analyse(ch.sample, ch);
    assert.equal(r.status, 'ok');
    assert.equal(r.missed.length, 0, ch.title + ' missed: ' + r.missed.map((p) => p.short).join(', '));
  });
});

test('mixed Telugu-English explanation is understood', () => {
  const ch = byId('profit-loss');
  const said = 'Profit ante selling price minus cost price. Cost price kante takkuva ki ammithe loss vastundi. ' +
    'Idi chala simple concept, daily life lo shop lo chustam.';
  const r = E.analyse(said, ch);
  const got = r.covered.map((p) => p.short);
  assert.ok(got.includes('Profit'));
  assert.ok(got.includes('Loss'));
  assert.ok(r.missed.some((p) => p.short === 'Discount'));
});

test('glossary fixes mishearings like "prophet"', () => {
  const out = E.applyGlossary('My prophet is selling prize minus cost prize', byId('profit-loss').glossary);
  assert.equal(out, 'my profit is selling price minus cost price');
});

test('very short answers are flagged', () => {
  assert.equal(E.analyse('profit is gain', byId('profit-loss')).status, 'too_short');
  assert.equal(E.analyse('   ', byId('profit-loss')).status, 'empty');
});

test('explaining the wrong chapter is detected', () => {
  const heart = byId('human-heart');
  const other = E.detectOtherChapter(heart.sample, byId('electricity'), CHAPTERS);
  assert.equal(other && other.id, 'human-heart');
  assert.equal(E.detectOtherChapter(heart.sample, heart, CHAPTERS), null);
});

test('chapter names are recognised from speech', () => {
  assert.equal(E.matchChapterName('I revised the heart today', CHAPTERS).id, 'human-heart');
  assert.equal(E.matchChapterName('profit and loss', CHAPTERS).id, 'profit-loss');
  assert.equal(E.matchChapterName('బిజ్లీ', CHAPTERS), null);
  assert.equal(E.matchChapterName('bijli', CHAPTERS).id, 'electricity');
});

test('follow-up targets the first missed point and checks answers', () => {
  const ch = byId('profit-loss');
  const r = E.analyse('Cost price is the buying price and selling price is when we sell. Profit is SP minus CP ' +
    'and loss is when we sell for less money than we paid for it.', ch);
  const fu = E.pickFollowUp(r, ch);
  assert.equal(fu.short, r.missed[0].short);
  const pen = ch.points.find((p) => p.short === 'Profit');
  assert.ok(E.checkAnswer('it is 2 rupees profit', pen));
  assert.ok(E.checkAnswer('rendu rupayalu', pen));
  assert.ok(!E.checkAnswer('12 rupees', pen));
});

test('verdict is ready only with at most one gap and a correct follow-up', () => {
  const ch = byId('human-heart');
  const full = E.analyse(ch.sample, ch);
  assert.deepEqual(E.verdict(full, ch.points[0], true), { ready: true, part: null });
  assert.equal(E.verdict(full, ch.points[4], false).part, 'Valves');
  const partial = { missed: [ch.points[2], ch.points[4]] };
  assert.equal(E.verdict(partial, ch.points[2], true).part, 'Right side and lungs');
});

test('yes / no / check commands in three languages', () => {
  assert.ok(E.isYes('haan'));
  assert.ok(E.isYes('అవును'));
  assert.ok(E.isNo('ledu'));
  assert.ok(!E.isYes('no'));
  assert.ok(E.wantsCheck('check now'));
  assert.ok(!E.wantsCheck('continue please'));
});

test('dominant language follows the script', () => {
  assert.equal(E.dominantLanguage('ఇది చాలా సులభం'), 'te');
  assert.equal(E.dominantLanguage('यह बहुत आसान है'), 'hi');
  assert.equal(E.dominantLanguage('profit ante gain'), 'en');
});
