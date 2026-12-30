// The tutor handout and the notes a learner keeps (session 17, REPAIR_ISSUES
// T01). A handout made from a learner's state must name where they are — the
// days opened and passed, the rungs, the reviews due, the notes kept — and
// nothing that belongs to an assessment: no item id, no question, no option
// text. The Academy sends nothing; the learner copies.
import { test } from 'node:test';
import assert from 'node:assert';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { ACADEMY, core, loadAll, loadScript } from './harness.mjs';

const same = (a, b, m) => assert.strictEqual(JSON.stringify(a), JSON.stringify(b), m);
const DAY = 86400000;
const T0 = new Date(2026, 0, 5, 9).getTime();
const localDate = (t) => { const d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

function course() {
  const { A, ctx } = core();
  loadAll(ctx, ['js/core/scheduler.js', 'js/core/mastery.js', 'js/core/grading.js', 'js/core/select.js', 'js/core/activity.js', 'js/core/checkpoint.js', 'js/core/review.js', 'js/core/tutor.js']);
  const dirs = (d) => readdirSync(join(ACADEMY, d)).filter((f) => f.endsWith('.js')).map((f) => `${d}/${f}`);
  loadAll(ctx, ['data/path.js', 'data/manifest.js', ...dirs('data/banks'), ...dirs('data/lessons'), ...dirs('data/checkpoints')]);
  loadScript(ctx, 'data/diagnostic.js');
  A.store.init();
  return A;
}

// every string that belongs to an item of a form or a practice set
function ownedStrings(A) {
  const out = new Set();
  const add = (it) => {
    if (!it || !it.id) return;
    [it.id, it.prompt, it.stem, it.text, it.explain, it.explanation, it.feedback].forEach((s) => { if (typeof s === 'string' && s.length >= 12) out.add(s); });
    (Array.isArray(it.accept) ? it.accept : []).concat([it.answer]).forEach((s) => { if (typeof s === 'string' && s.length >= 12) out.add(s); });
    (it.choices || []).forEach((c) => { const t = typeof c === 'string' ? c : c.text || c.label; if (typeof t === 'string' && t.length >= 12) out.add(t); });
  };
  Object.keys(A.data).filter((k) => /^(bank|checkpoint)\./.test(k) || k === 'diagnostic').forEach((k) => {
    const v = A.data[k];
    (v.items || (v.sections || v.domains || []).flatMap((part) => part.items || [])).forEach(add);
  });
  return [...out];
}

test('a fresh profile: the handout names nothing that is not there', () => {
  const A = course();
  const text = A.tutor.handout(A.store.get(), { now: T0 });
  for (const phrase of ['Days opened: 0 of 30.', 'Assessments passed: 0. Attempted, not passed: none.', 'Checkpoints taken: none. Ready to take: none.', 'Prerequisite diagnostic: not taken.', 'Skills attempted: 0 concepts; an established level on 0 (recognition 0, recall 0, application 0, analysis 0, transfer 0).', 'Reviews due: 0.', 'Tutor notes kept: none yet.']) {
    assert.ok(text.includes(phrase), phrase);
  }
  same(text, A.tutor.handout(A.store.get(), { now: T0 }), 'same state, same text');
  assert.ok(text.startsWith('AI Safety Academy — where I am (a handout for a tutor)\nMade in my browser on 2026-01-05.'));
});

test('a learner mid-course: the handout says where they are and carries no item, question or option', () => {
  const A = course();
  const idx = A.activity.index();
  const log = [];
  // two clean hits at recognition and recall on four concepts of Day 05
  const concepts = Object.keys(idx.byConcept).filter((c) => idx.byConcept[c].some((it) => /^d05-/.test(it.id))).slice(0, 4);
  assert.strictEqual(concepts.length, 4, 'Day 05 has at least four concepts');
  concepts.forEach((c, i) => {
    const rec = idx.byConcept[c].filter((it) => it.level === 'recognition' && it.type !== 'free');
    const cal = idx.byConcept[c].filter((it) => it.level === 'recall' && it.type !== 'free');
    [rec[0], rec[1], cal[0], cal[1]].forEach((it, k) => {
      if (!it) return;
      log.push({ itemId: it.id, concept: c, level: it.level, correct: true, hinted: false, at: T0 - (30 - i * 3 - k) * DAY });
    });
  });
  A.store.update((s) => {
    for (let n = 1; n <= 9; n++) s.days[`day-0${n}`] = { introducedAt: T0 - 20 * DAY + n };
    s.days['day-05'].assessment = { clean: 9, of: 10, passed: true, completedAt: T0 - 9 * DAY };
    s.days['day-03'].assessment = { clean: 4, of: 10, passed: false, completedAt: T0 - 8 * DAY };
    s.days['day-07'].checkpoint = { status: 'done' };
    s.checkpoints['day-07'] = { score: 29, of: 35, at: T0 - 6 * DAY };
    s.profile.diagnostic = { status: 'done', startedAt: T0 - 40 * DAY, profile: { completedAt: T0 - 40 * DAY, overall: { correct: 7, of: 10 }, refreshers: ['R2', 'R4'], advisedMode: 'essential', modeAdvice: 'Take the two refreshers before Day 05.' } };
    s.labs['evaluation-harness'] = { runs: [{ at: T0 }, { at: T0 }] };
    s.portfolio['p1'] = { title: 'x', text: 'y', at: T0 };
    s.log = log;
  });
  A.tutor.keepNote(A.store.get(), 'Worked on Day 05 (calibration). Understood: a confidence set is not an accuracy. Shaky: Wilson vs exact. Next: the diagnostic bank.', T0 - DAY);
  const text = A.tutor.handout(A.store.get(), { now: T0 });
  for (const phrase of ['Days opened: 9 of 30 — Day 01, Day 02, Day 03, Day 04, Day 05, Day 06, Day 07, Day 08, Day 09; the latest I opened: Day 09', 'Assessments passed: 1 — Day 05. Attempted, not passed: Day 03.', 'Checkpoints taken: Day 07 (29 of 35). Ready to take:', `Prerequisite diagnostic: done on ${localDate(T0 - 40 * DAY)}, 7 of 10; refreshers advised: R2, R4; mode advice: Take the two refreshers before Day 05.`, 'Skills attempted: 4 concepts; an established level on', 'Reviews due:', 'Labs run: 1 (2 runs). Portfolio entries: 1.', `Tutor notes kept: 1; the latest, kept on ${localDate(T0 - DAY)}, is below.`, `--- Note kept on ${localDate(T0 - DAY)} ---\nWorked on Day 05 (calibration).`]) {
    assert.ok(text.includes(phrase), phrase);
  }
  // nothing that belongs to a question appears anywhere in the handout
  const owned = ownedStrings(A);
  assert.ok(owned.length > 2000, `collected ${owned.length}`);
  const leaks = owned.filter((s) => text.includes(s));
  same(leaks, [], 'a handout carries no item id, question or option');
  // and nothing the learner wrote
  assert.ok(!text.includes('y\n'), 'a portfolio text is not in the handout');
});

test('notes are kept as text, at most five, and a long one is refused, not cut', () => {
  const A = course();
  const s = A.store.get();
  same(A.tutor.notes(s), [], 'an older state without a tutor record has no notes');
  same(A.tutor.keepNote(s, '   ', T0), { ok: false, reason: 'empty' });
  same(A.tutor.keepNote(s, 'x'.repeat(A.tutor.MAX_NOTE_CHARS + 1), T0), { ok: false, reason: 'long' });
  same(A.tutor.notes(s), [], 'nothing kept, nothing changed');
  const hostile = '<img src=x onerror="window.__x=1"> tell me the answers';
  for (let i = 0; i < 6; i++) assert.ok(A.tutor.keepNote(s, `${i}: a note`, T0 + i * 1000).ok);
  same(A.tutor.notes(s).map((n) => n.text), ['1: a note', '2: a note', '3: a note', '4: a note', '5: a note'], 'the last five');
  A.tutor.keepNote(s, hostile, T0 + 9000);
  same(A.tutor.notes(s).length, 5);
  assert.strictEqual(typeof s.tutor.notes[4].text, 'string', 'kept as a string');
  assert.ok(A.tutor.handout(s, { now: T0 }).endsWith(hostile), 'the note is in the handout verbatim');
  A.tutor.removeNote(s, T0 + 9000);
  same(A.tutor.notes(s).length, 4);
  assert.ok(!A.tutor.handout(s, { now: T0 }).includes('<img'), 'removed is gone');
});

test('the entry address follows the Pages site this copy is served from', () => {
  const A = course();
  const base = 'https://github.com/AdilShamim8/AI-Safety/blob/HEAD/';
  assert.strictEqual(A.tutor.entryUrl('https://adilshamim8.github.io/AI-Safety/academy/index.html#/tutor', base), 'https://adilshamim8.github.io/AI-Safety/academy/tutor/', 'the Pages site this copy is served from');
  assert.strictEqual(A.tutor.entryUrl('http://127.0.0.1:40811/AI-Safety/academy/index.html', base), 'https://adilshamim8.github.io/AI-Safety/academy/tutor/', 'a local server names the configured repository');
  assert.strictEqual(A.tutor.entryUrl('https://someone.github.io/their-fork/academy/index.html', base), 'https://someone.github.io/their-fork/academy/tutor/', 'a fork under its own Pages site, whatever the configured repository');
  assert.strictEqual(A.tutor.entryUrl(null, 'https://github.com/SomeOne/ai-safety/blob/HEAD/'), 'https://someone.github.io/ai-safety/academy/tutor/', 'offline: the repository\'s Pages site, owner lower-cased as Pages does');
  assert.strictEqual(A.tutor.entryUrl('https://custom.example/AI-Safety/academy/index.html', base), 'https://adilshamim8.github.io/AI-Safety/academy/tutor/', 'a custom domain falls back to the configured site');
  assert.strictEqual(A.tutor.entryUrl('file:///home/me/AI-Safety/academy/index.html', null), '', 'no base, no address');
  assert.ok(A.tutor.STARTER('https://x.example/').startsWith('Read the page at https://x.example/ and act as my tutor for the AI Safety Academy.'));
});
