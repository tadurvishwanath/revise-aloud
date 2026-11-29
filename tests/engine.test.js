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
  const ch = byId('fixed-variable');
  const said = 'Fixed cost ante production entha unna maradu, rent laga. Variable cost production perigithe ' +
    'perugutundi, raw material laga. Idi daily life lo shop lo kuda chustam.';
  const r = E.analyse(said, ch);
  const got = r.covered.map((p) => p.short);
  ['Fixed cost', 'Examples of fixed cost', 'Variable cost', 'Examples of variable cost'].forEach((s) =>
    assert.ok(got.includes(s), s));
  assert.ok(r.missed.some((p) => p.short === 'Per-unit behaviour'));
});

test('glossary fixes mishearings like "fix cost"', () => {
  const out = E.applyGlossary('Rent is a fix cost but raw meterial is very able', byId('fixed-variable').glossary);
  assert.equal(out, 'rent is a fixed cost but raw material is variable');
});

test('very short answers are flagged', () => {
  assert.equal(E.analyse('rent is fixed', byId('fixed-variable')).status, 'too_short');
  assert.equal(E.analyse('   ', byId('fixed-variable')).status, 'empty');
});

test('explaining the wrong chapter is detected', () => {
  const heart = byId('human-heart');
  const other = E.detectOtherChapter(heart.sample, byId('electricity'), CHAPTERS);
  assert.equal(other && other.id, 'human-heart');
  assert.equal(E.detectOtherChapter(heart.sample, heart, CHAPTERS), null);
});

test('chapter names are recognised from speech', () => {
  assert.equal(E.matchChapterName('I revised the heart today', CHAPTERS).id, 'human-heart');
  assert.equal(E.matchChapterName('fixed and variable cost', CHAPTERS).id, 'fixed-variable');
  assert.equal(E.matchChapterName('బిజ్లీ', CHAPTERS), null);
  assert.equal(E.matchChapterName('bijli', CHAPTERS).id, 'electricity');
});

test('follow-up targets the first missed point and checks answers', () => {
  const ch = byId('fixed-variable');
  const r = E.analyse('Fixed cost remains the same like rent and salary. Variable cost changes with production ' +
    'like raw material and packing, more units means more cost.', ch);
  const fu = E.pickFollowUp(r, ch);
  assert.equal(fu.short, r.missed[0].short);
  const perUnit = ch.points.find((p) => p.short === 'Per-unit behaviour');
  assert.ok(E.checkAnswer('100 rupees per unit', perUnit));
  assert.ok(E.checkAnswer('vanda rupayalu', perUnit));
  assert.ok(!E.checkAnswer('1000 rupees', perUnit));
  const total = ch.points.find((p) => p.short === 'Total cost');
  assert.ok(E.checkAnswer('8,000 rupees', total));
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
  assert.equal(E.dominantLanguage('fixed cost ante rent'), 'en');
});

test('follow-up answers are corrected for mishearings ("torrent" -> "rent")', () => {
  const ch = byId('fixed-variable');
  const ex = ch.points.find((p) => p.short === 'Examples of fixed cost');
  assert.ok(E.checkAnswer('torrent', ex, ch.glossary));
  assert.ok(E.checkAnswer('rent', ex, ch.glossary));
  assert.ok(!E.checkAnswer('raw material', ex, ch.glossary));
});
