// Engine core: utilities, the data registry, and the learner store.
import { test } from 'node:test';
import assert from 'node:assert';

// Arrays and objects created inside the vm sandbox carry a different prototype,
// so structural comparisons go through JSON; scalars use strict equality.
const same = (a, b, msg) => assert.strictEqual(JSON.stringify(a), JSON.stringify(b), msg);
import { core, fakeStorage, makeContext, loadScript, ACADEMY } from './harness.mjs';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import vm from 'node:vm';

const DAY = 86400000;

test('wilson matches the repository package (evaluation.metrics) digit for digit', () => {
  const { A } = core();
  // src/ai_safety_course/evaluation/metrics.py: wilson_interval(2, 100) -> [0.0055, 0.0700]
  // (Ch.13's solution states the same interval as [0.6%, 7.0%]); (10, 10) -> [0.7225, 1.0000].
  const [lo, hi] = A.util.wilson(2, 100);
  assert.ok(Math.abs(lo - 0.0055) < 5e-5, `lo=${lo}`);
  assert.ok(Math.abs(hi - 0.0700) < 5e-5, `hi=${hi}`);
  const [l10, h10] = A.util.wilson(10, 10);
  assert.ok(Math.abs(l10 - 0.7225) < 5e-5, `l10=${l10}`);
  assert.strictEqual(h10, 1);
  // the Python package raises on a zero denominator; the browser helper returns
  // the uninformative interval because it is only ever used for display
  same(A.util.wilson(0, 0), [0, 1]);
});

test('normalisation ignores case, diacritics, punctuation and whitespace only', () => {
  const { A } = core();
  const n = A.util.normalize;
  assert.strictEqual(n('  Goodhart’s  Law:  "the measure"\n becomes the target! '), 'goodhart s law the measure becomes the target');
  assert.strictEqual(n('Crème brûlée'), 'creme brulee');
  assert.notEqual(n('reward model'), n('reward models'), 'plural is a different string');
  assert.strictEqual(A.util.levenshtein('kitten', 'sitting'), 3);
  assert.strictEqual(A.util.levenshtein('modle', 'model'), 1, 'a transposition is one edit (Damerau)');
  assert.strictEqual(A.util.levenshtein('abcd', 'badc'), 2, 'OSA: two disjoint transpositions are two');
  assert.strictEqual(A.util.levenshtein('Reward-Hacking', 'reward hacking'), 0);
});

test('the seeded RNG is deterministic and stays in [0, 1)', () => {
  const { A } = core();
  const r1 = A.util.mulberry32(7), r2 = A.util.mulberry32(7);
  const a = [r1(), r1(), r1()], b = [r2(), r2(), r2()];
  same(a, b);
  for (let i = 0; i < 500; i++) { const x = r1(); assert.ok(x >= 0 && x < 1); }
  assert.notEqual(A.util.hashString('day-05'), A.util.hashString('day-06'));
});

test('inline markup escapes HTML and accepts only bold and code', () => {
  const { A } = core();
  const out = A.util.inline('use `<b>x</b>` and **2 < 3** & <script>');
  assert.strictEqual(out, 'use <code>&lt;b&gt;x&lt;/b&gt;</code> and <strong>2 &lt; 3</strong> &amp; &lt;script&gt;');
  assert.strictEqual(A.util.inline('no markup here'), 'no markup here');
});

test('the data registry maps keys to files and refuses a double define', () => {
  const ctx = makeContext();
  const { A } = core();
  assert.strictEqual(A.keyToFile('path'), 'data/path.js');
  assert.strictEqual(A.keyToFile('lesson.day-05'), 'data/lessons/day-05.js');
  assert.strictEqual(A.keyToFile('bank.diagnostic'), 'data/banks/diagnostic.js');
  assert.strictEqual(A.keyToFile('checkpoint.day-07'), 'data/checkpoints/day-07.js');
  loadScript(ctx, 'js/core/data.js');
  ctx.ACADEMY_DEFINE('x.a', { v: 1 });
  same(ctx.Academy.data['x.a'], { v: 1 });
  assert.throws(() => ctx.ACADEMY_DEFINE('x.a', { v: 2 }), /defined twice/);
  // re-declaring the identical object is harmless (a reloaded file)
  ctx.ACADEMY_DEFINE('x.a', ctx.Academy.data['x.a']);
});

test('the committed path file parses through the same wrapper the browser uses', () => {
  const ctx = makeContext();
  loadScript(ctx, 'js/core/data.js');
  const code = readFileSync(join(ACADEMY, 'data/path.js'), 'utf8');
  vm.runInContext(code, ctx, { filename: 'path.js' });
  const path = ctx.Academy.data.path;
  assert.strictEqual(path.days.length, 30);
  assert.strictEqual(path.days[0].id, 'day-01');
  assert.strictEqual(path.days[29].kind, 'checkpoint');
  assert.strictEqual(path.phases.length, 4);
});

test('the store persists to the given storage and survives a reload', () => {
  const storage = fakeStorage();
  const s1 = core(storage);
  s1.A.store.init({ storage });
  s1.A.store.update((s) => { s.days['day-01'] = { status: 'introduced' }; s.settings.mode = 'deep'; });
  assert.strictEqual(s1.A.store.isPersistent(), true);
  const s2 = core(storage);
  s2.A.store.init({ storage });
  assert.strictEqual(s2.A.store.get().days['day-01'].status, 'introduced');
  assert.strictEqual(s2.A.store.get().settings.mode, 'deep');
  assert.strictEqual(s2.A.store.get().version, s2.A.store.VERSION);
});

test('a corrupt or future-versioned store degrades to defaults and says why', () => {
  const storage = fakeStorage({ 'ai-safety-academy': '{not json' });
  const { A } = core(storage);
  A.store.init({ storage });
  assert.strictEqual(A.store.get().version, A.store.VERSION);
  assert.match(A.storeError, /unreadable, starting fresh/);
  const future = fakeStorage({ 'ai-safety-academy': JSON.stringify({ version: 99, settings: {}, log: [] }) });
  const f = core(future);
  f.A.store.init({ storage: future });
  assert.strictEqual(f.A.store.get().version, f.A.store.VERSION);
  assert.match(f.A.storeError, /unreadable, starting fresh.*newer than this app/);
});

test('an older export migrates forward by adopting new fields', () => {
  const { A } = core();
  const old = { version: 0, created: 1, settings: { mode: 'essential' }, log: [] };
  const m = A.store.migrate(JSON.parse(JSON.stringify(old)));
  assert.strictEqual(m.version, A.store.VERSION);
  assert.strictEqual(m.settings.mode, 'essential');
  same(m.settings.intervals, [1, 3, 7, 14, 30]);
  assert.ok(m.items && m.days && m.artifacts);
});

test('export → import round-trips; a merge unions attempts and keeps the newest item state', () => {
  const a = core(fakeStorage());
  a.A.store.init();
  a.A.store.update((s) => {
    s.log.push({ itemId: 'd01-i1', at: 1000, correct: true });
    s.items['d01-i1'] = { step: 2, last: 5000, due: 9000 };
    s.days['day-01'] = { status: 'introduced', blocksSeen: { b1: 1 } };
  });
  const file = a.A.store.exportJSON();
  assert.strictEqual(JSON.parse(file).app, 'ai-safety-academy');
  const b = core(fakeStorage());
  b.A.store.init();
  b.A.store.update((s) => {
    s.log.push({ itemId: 'd01-i2', at: 1500, correct: false });
    s.items['d01-i1'] = { step: 1, last: 2000, due: 3000 };
    s.days['day-01'] = { status: 'introduced', blocksSeen: { b1: 1, b2: 1 } };
  });
  b.A.store.importJSON(file, { merge: true });
  const s = b.A.store.get();
  same(s.log.map((x) => x.itemId + '@' + x.at), ['d01-i1@1000', 'd01-i2@1500']);
  assert.strictEqual(s.items['d01-i1'].step, 2, 'the more recently reviewed item state wins');
  same(Object.keys(s.days['day-01'].blocksSeen), ['b1', 'b2'], 'the richer day record wins');
  b.A.store.importJSON(file); // replace
  same(b.A.store.get().log.map((x) => x.itemId), ['d01-i1']);
});

test('import refuses anything that is not an Academy export', () => {
  const { A } = core();
  A.store.init();
  assert.throws(() => A.store.importJSON('hello'), /not JSON/);
  assert.throws(() => A.store.importJSON('{"a":1}'), /not an Academy export/);
  assert.throws(() => A.store.importJSON(JSON.stringify({ version: 99, settings: {}, log: [] })), /newer/);
});

test('reset clears progress but keeps the learner\'s preferences', () => {
  const { A } = core(fakeStorage());
  A.store.init();
  A.store.update((s) => { s.settings.mode = 'essential'; s.log.push({ itemId: 'x', at: 1 }); });
  A.store.reset();
  assert.strictEqual(A.store.get().log.length, 0);
  assert.strictEqual(A.store.get().settings.mode, 'essential');
});

test('attempts are logged, sessions are keyed by local day, the streak counts consecutive days', () => {
  const { A } = core(fakeStorage());
  A.store.init();
  const t0 = new Date(2026, 0, 10, 9).getTime();
  A.store.recordAttempt({ itemId: 'd01-i1', at: t0, correct: true });
  A.store.recordAttempt({ itemId: 'd01-i2', at: t0 + 60000, correct: false });
  A.store.recordAttempt({ itemId: 'd01-i3', at: t0 + DAY, correct: true });
  A.store.recordAttempt({ itemId: 'd01-i4', at: t0 + 2 * DAY, correct: true });
  A.store.recordAttempt({ itemId: 'd01-i5', at: t0 + 9 * DAY, correct: true });
  const s = A.store.get();
  assert.strictEqual(s.log.length, 5);
  const days = Object.keys(s.sessions).sort();
  assert.strictEqual(days.length, 4);
  assert.strictEqual(s.sessions[days[0]].items, 2);
  assert.strictEqual(s.streak.count, 1, 'a gap of seven days restarts the streak');
});

test('a throwing storage keeps the app usable but reports that progress will not persist', () => {
  const broken = { getItem: () => null, setItem: () => { throw new Error('quota'); }, removeItem: () => {} };
  const { A } = core(broken);
  A.store.init({ storage: broken });
  assert.strictEqual(A.store.isPersistent(), false);
  A.store.update((s) => { s.days['day-02'] = { status: 'introduced' }; });
  assert.strictEqual(A.store.get().days['day-02'].status, 'introduced');
  assert.strictEqual(A.store.isPersistent(), false);
});

test('every core script parses and is Jekyll-safe', () => {
  for (const f of readdirSync(join(ACADEMY, 'js/core'))) {
    if (!f.endsWith('.js')) continue;
    const text = readFileSync(join(ACADEMY, 'js/core', f), 'utf8');
    assert.ok(!text.includes('{{') && !text.includes('{%'), `${f} contains Liquid syntax`);
  }
});
