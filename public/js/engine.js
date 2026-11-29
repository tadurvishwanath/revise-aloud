/*
 * Revise Aloud — checking engine.
 * Pure functions with no browser APIs, so the same file runs in the browser
 * and in Node tests (npm test).
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.ReviseEngine = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const YES_WORDS = ['yes', 'yeah', 'yep', 'haan', 'han', 'ha', 'ji', 'avunu', 'aunu', 'sare', 'ok', 'okay',
    'correct', 'right', 'sure', 'हाँ', 'हां', 'जी', 'అవును', 'సరే'];
  const NO_WORDS = ['no', 'nope', 'nahi', 'nahin', 'ledu', 'kaadu', 'kadu', 'wrong chapter', 'नहीं', 'ना',
    'లేదు', 'కాదు'];
  const CHECK_WORDS = ['check', 'check now', 'done', 'finished', 'i am done', 'im done', 'yes', 'haan', 'avunu',
    'ho gaya', 'aipoyindi', 'chek', 'చెక్', 'चेक'];
  const CONTINUE_WORDS = ['continue', 'wait', 'more', 'not yet', 'inka', 'aur', 'ruko', 'aagu', 'ఇంకా', 'और'];

  function escapeRe(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  /** Lower-case, strip punctuation, collapse spaces. Keeps Indian scripts intact. */
  function normalize(text) {
    return String(text || '')
      .toLowerCase()
      .replace(/[.,!?;:"'`()\[\]{}–—\-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function wordCount(text) {
    const n = normalize(text);
    return n ? n.split(' ').length : 0;
  }

  const isAscii = (s) => /^[\x00-\x7f]+$/.test(s);

  /**
   * Does `text` (already normalized) contain `phrase`?
   * English phrases match whole words (with an optional plural "s"/"es").
   * Telugu/Hindi phrases match as substrings, because words take suffixes.
   */
  function hasPhrase(text, phrase) {
    const p = normalize(phrase);
    if (!p) return false;
    if (isAscii(p)) {
      const re = new RegExp('(?:^|\\s)' + escapeRe(p) + '(?:s|es)?(?=\\s|$)');
      return re.test(text);
    }
    return text.includes(p);
  }

  function hasAny(text, phrases) {
    return phrases.some((p) => hasPhrase(text, p));
  }

  /** A point is covered when every group has at least one match. */
  function matchesGroups(text, groups) {
    return groups.every((group) => hasAny(text, group));
  }

  /** Fix common mishearings, e.g. "fix cost" -> "fixed cost". */
  function applyGlossary(text, glossary) {
    let out = normalize(text);
    Object.keys(glossary || {}).forEach((heard) => {
      const re = new RegExp('(^|\\s)' + escapeRe(normalize(heard)) + '(?=\\s|$)', 'g');
      out = out.replace(re, '$1' + normalize(glossary[heard]));
    });
    return out;
  }

  /** First word that might be a misheard subject term, so the app can ask "Did you mean ...?" */
  function findConfirmCandidate(text, confirmMap) {
    const t = normalize(text);
    for (const heard of Object.keys(confirmMap || {})) {
      if (hasPhrase(t, heard)) return { heard: heard, meant: confirmMap[heard] };
    }
    return null;
  }

  function replaceTerm(text, heard, meant) {
    return applyGlossary(text, { [heard]: meant });
  }

  /** Which script did the student mostly speak in? Used to choose the reply language. */
  function dominantLanguage(text) {
    const s = String(text || '');
    const te = (s.match(/[ఀ-౿]/g) || []).length;
    const hi = (s.match(/[ऀ-ॿ]/g) || []).length;
    const en = (s.match(/[a-zA-Z]/g) || []).length;
    if (te > hi && te > en) return 'te';
    if (hi > te && hi > en) return 'hi';
    return 'en';
  }

  function coverage(text, chapter) {
    const clean = applyGlossary(text, chapter.glossary);
    const covered = [];
    const missed = [];
    chapter.points.forEach((point) => {
      (matchesGroups(clean, point.match) ? covered : missed).push(point);
    });
    return { clean, covered, missed, ratio: covered.length / chapter.points.length };
  }

  /** Main check of a spoken explanation against one chapter. */
  function analyse(text, chapter, options) {
    const minWords = (options && options.minWords) || 15;
    const words = wordCount(text);
    if (words === 0) return { status: 'empty', words };
    if (words < minWords) return { status: 'too_short', words };
    const c = coverage(text, chapter);
    return {
      status: 'ok',
      words,
      cleanText: c.clean,
      covered: c.covered,
      missed: c.missed,
      score: c.ratio,
    };
  }

  /** If the explanation fits another chapter clearly better, return that chapter. */
  function detectOtherChapter(text, selected, chapters) {
    const mine = coverage(text, selected).ratio;
    let best = null;
    chapters.forEach((ch) => {
      if (ch.id === selected.id) return;
      const r = coverage(text, ch).ratio;
      if (!best || r > best.ratio) best = { chapter: ch, ratio: r };
    });
    if (best && best.ratio >= 0.34 && best.ratio > mine + 0.15) return best.chapter;
    return null;
  }

  /** Turn a spoken chapter name ("heart", "fixed cost") into a chapter. */
  function matchChapterName(spoken, chapters) {
    const t = normalize(spoken);
    if (!t) return null;
    let best = null;
    chapters.forEach((ch) => {
      const names = [ch.title].concat(ch.aliases || []);
      names.forEach((name) => {
        const n = normalize(name);
        if (n && (t === n || hasPhrase(t, n) || (!isAscii(n) && t.includes(n)))) {
          if (!best || n.length > best.len) best = { chapter: ch, len: n.length };
        }
      });
    });
    return best ? best.chapter : null;
  }

  /** Follow-up targets the weakest point: the first missed one, else a random covered one. */
  function pickFollowUp(result, chapter, randomFn) {
    const rand = randomFn || Math.random;
    if (result.missed && result.missed.length) return result.missed[0];
    const pool = chapter.points.filter((p) => p.followUp);
    return pool[Math.floor(rand() * pool.length)] || chapter.points[0];
  }

  function checkAnswer(answer, point, glossary) {
    const clean = applyGlossary(answer, glossary);
    if (!clean || !point.followUp) return false;
    return matchesGroups(clean, point.followUp.answer);
  }

  /** "ready" needs at most one missed point and a correct follow-up answer. */
  function verdict(result, followUpPoint, followUpCorrect) {
    const ready = result.missed.length <= 1 && followUpCorrect;
    if (ready) return { ready: true, part: null };
    let part = result.missed[0] || followUpPoint;
    if (result.missed.length === 0 && !followUpCorrect) part = followUpPoint;
    return { ready: false, part: part ? part.short : null };
  }

  function isYes(answer) {
    const t = normalize(answer);
    return !!t && hasAny(t, YES_WORDS) && !hasAny(t, NO_WORDS);
  }

  function isNo(answer) {
    const t = normalize(answer);
    return !!t && hasAny(t, NO_WORDS);
  }

  function wantsCheck(answer) {
    const t = normalize(answer);
    return !!t && hasAny(t, CHECK_WORDS) && !hasAny(t, CONTINUE_WORDS);
  }

  /** Fill {placeholders} in a message. */
  function fill(template, vars) {
    return String(template).replace(/\{(\w+)\}/g, (_, k) => (vars && k in vars ? vars[k] : ''));
  }

  return {
    normalize, wordCount, hasPhrase, applyGlossary, findConfirmCandidate, replaceTerm,
    dominantLanguage, analyse, detectOtherChapter, matchChapterName, pickFollowUp,
    checkAnswer, verdict, isYes, isNo, wantsCheck, fill,
  };
});
