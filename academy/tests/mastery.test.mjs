// Engine: the mastery level ladder.
import { test } from 'node:test';
import assert from 'node:assert';
import { core, loadScript } from './harness.mjs';

const DAY = 86400000;
const T0 = new Date(2026, 0, 5, 10).getTime();
const same = (a, b, m) => assert.strictEqual(JSON.stringify(a), JSON.stringify(b), m);
function engine() { const { A, ctx } = core(); loadScript(ctx, 'js/core/mastery.js'); return A; }
// an attempt at day offset d (each offset its own local session), with level and outcome
const at = (d, level, correct = true, hinted = false, extra = {}) => ({
  at: T0 + d * DAY + 3600000 * 7, session: offsetDate(d), level, correct, hinted, itemId: 'i' + d, concept: 'c', ...extra,
});
function offsetDate(d) {
  const t = new Date(T0 + d * DAY);
  return t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0');
}

test('nothing attempted: no level established, estimate 0, and research is never self-declared', () => {
  const { mastery: M } = engine();
  const r = M.concept([]);
  assert.strictEqual(r.top, 'none');
  assert.strictEqual(r.estimate, 0);
  assert.strictEqual(r.attempts, 0);
  same(M.concept([], { capstone: { selfAssessedTop: false } }).established.research, false);
});

test('hints and wrong answers never count toward mastery', () => {
  const { mastery: M } = engine();
  const r = M.concept([at(0, 'recognition', true, true), at(1, 'recognition', true, true), at(2, 'recognition', false), at(3, 'recall', true, true)]);
  assert.strictEqual(r.perLevel.recognition.correctUnhinted, 0, 'two hinted hits + one miss = zero evidence');
  assert.strictEqual(r.top, 'none');
  assert.strictEqual(r.hinted, 3);
});

test('recognition needs two clean hits; recall the same; the ladder is strict', () => {
  const { mastery: M } = engine();
  const one = M.concept([at(0, 'recognition')]);
  assert.strictEqual(one.top, 'none', 'one hit is not enough');
  assert.strictEqual(one.estimate, 0.05, 'but a frontier rung shows its partial evidence: 0.1 × 1/2');
  const rec = M.concept([at(0, 'recognition'), at(1, 'recognition')]);
  assert.strictEqual(rec.top, 'recognition');
  assert.strictEqual(rec.estimate, 0.1);
  // recall evidence without recognition evidence never reaches the recall label
  const ladder = M.concept([at(0, 'recall'), at(1, 'recall')]);
  assert.strictEqual(ladder.perLevel.recall.eligible, true);
  assert.strictEqual(ladder.established.recall, false, 'recall is only reported once recognition is established');
  assert.strictEqual(ladder.top, 'none');
  assert.strictEqual(ladder.estimate, 0, 'and contributes nothing while the ladder is broken below it');
});

test('application and analysis need two distinct study sessions', () => {
  const { mastery: M } = engine();
  const base = [at(0, 'recognition'), at(0, 'recognition'), at(0, 'recall'), at(0, 'recall')];
  const sameDay = M.concept(base.concat([at(0, 'application'), at(0, 'application', true, false, { itemId: 'x' })]));
  assert.strictEqual(sameDay.perLevel.application.eligible, false, 'two hits in one session do not establish application');
  assert.strictEqual(sameDay.top, 'recall');
  const twoDays = M.concept(base.concat([at(0, 'application'), at(4, 'application')]));
  assert.strictEqual(twoDays.top, 'application');
  assert.strictEqual(twoDays.estimate, 0.55, '0.1 + 0.2 + 0.25');
  const an = M.concept(base.concat([at(0, 'application'), at(4, 'application'), at(5, 'analysis'), at(9, 'analysis')]));
  assert.strictEqual(an.top, 'analysis');
  assert.strictEqual(an.estimate, 0.75, '+ 0.2');
});

test('independent transfer requires a delayed attempt (≥3 days after first contact)', () => {
  const { mastery: M } = engine();
  const base = [at(0, 'recognition'), at(0, 'recognition'), at(0, 'recall'), at(0, 'recall'), at(0, 'application'), at(4, 'application'), at(5, 'analysis'), at(9, 'analysis')];
  const early = M.concept(base.concat([at(0, 'transfer'), at(1, 'transfer')]));
  assert.strictEqual(early.perLevel.transfer.eligible, false, 'both attempts within a day of first contact');
  assert.strictEqual(early.top, 'analysis');
  const delayed = M.concept(base.concat([at(0, 'transfer'), at(4, 'transfer')]));
  assert.strictEqual(delayed.top, 'transfer');
  assert.strictEqual(delayed.estimate, 0.95, '+ 0.2');
  assert.strictEqual(delayed.retained, true, 'the top level has a delayed success');
});

test('research competence is the capstone rubric, self-assessed and labelled so', () => {
  const { mastery: M } = engine();
  const base = [at(0, 'recognition'), at(0, 'recognition'), at(0, 'recall'), at(0, 'recall'), at(0, 'application'), at(4, 'application'), at(5, 'analysis'), at(9, 'analysis'), at(0, 'transfer'), at(4, 'transfer')];
  const r = M.concept(base, { capstone: { selfAssessedTop: true } });
  assert.strictEqual(r.top, 'research');
  assert.strictEqual(r.estimate, 1, '+ 0.05: the ladder complete');
  assert.strictEqual(r.researchSelfAssessed, true);
  assert.strictEqual(M.concept(base).top, 'transfer', 'without the capstone the ladder stops at transfer');
  same(M.LABELS, {
    recognition: 'Recognition', recall: 'Recall', application: 'Application', analysis: 'Analysis',
    transfer: 'Independent transfer', research: 'Research competence',
  });
});

test('byConcept groups the log; summary counts levels; weakest orders by estimate then evidence', () => {
  const { mastery: M } = engine();
  const log = [
    at(0, 'recognition', true, false, { concept: 'alpha' }), at(1, 'recognition', true, false, { concept: 'alpha' }),
    at(0, 'recognition', true, false, { concept: 'beta' }), at(1, 'recognition', false, false, { concept: 'beta' }),
    at(0, 'recognition', true, false, { concept: 'gamma' }),
  ];
  same(Object.keys(M.byConcept(log)).sort(), ['alpha', 'beta', 'gamma']);
  const s = M.summary(log);
  assert.strictEqual(s.attempts, 5);
  assert.strictEqual(s.counts.recognition, 1, 'only alpha');
  assert.strictEqual(s.counts.none, 2);
  assert.strictEqual(s.meanEstimate, 0.067, '(0.1 + 0.05 + 0.05) / 3: a wrong answer still leaves its clean hit');
  same(M.weakest(s, 2).map((c) => c.concept), ['gamma', 'beta'], 'equal estimates → fewer attempts first (gamma has one hit, beta a hit and a miss)');
});

test('day status follows demonstrated performance, never time on page', () => {
  const { mastery: M } = engine();
  const state = { days: { 'day-05': { introducedAt: T0 } }, log: [] };
  assert.strictEqual(M.dayStatus(state, 'day-05', ['a', 'b', 'c']), 'introduced');
  state.log.push({ itemId: 'a', correct: true, hinted: false }, { itemId: 'b', correct: true, hinted: false },
    { itemId: 'c', correct: true, hinted: true }, { itemId: 'z', correct: true });
  assert.strictEqual(M.dayStatus(state, 'day-05', ['a', 'b', 'c', 'd']), 'introduced', 'a hinted hit and an outsider item do not count');
  state.log.push({ itemId: 'd', correct: true });
  assert.strictEqual(M.dayStatus(state, 'day-05', ['a', 'b', 'c', 'd']), 'introduced', 'still only three clean items');
  state.log.push({ itemId: 'c', correct: true }, { itemId: 'd', correct: true });
  assert.strictEqual(M.dayStatus(state, 'day-05', ['a', 'b', 'c', 'd']), 'practised', 'c answered cleanly on a second try');
  state.days['day-05'].assessment = { completedAt: T0 + 1, passed: false };
  assert.strictEqual(M.dayStatus(state, 'day-05', ['a', 'b', 'c', 'd']), 'assessed', 'completed, not passed');
  assert.strictEqual(M.dayPassed(state, 'day-05'), false);
  state.days['day-05'].completedAt = T0 + 2;
  assert.strictEqual(M.dayStatus(state, 'day-05', []), 'complete');
  assert.strictEqual(M.dayStatus({ days: {}, log: [] }, 'day-06', []), 'not-started');
});

test('the summary carries the capstone option: research shows in the counts only through the learner\'s own rubric', () => {
  const { mastery: M } = engine();
  const base = [at(0, 'recognition'), at(0, 'recognition'), at(0, 'recall'), at(0, 'recall'), at(0, 'application'), at(4, 'application'), at(5, 'analysis'), at(9, 'analysis'), at(0, 'transfer'), at(4, 'transfer')];
  const plain = M.summary(base);
  assert.strictEqual(plain.counts.transfer, 1);
  assert.strictEqual(plain.counts.research, 0, 'no capstone, no research level');
  const withCapstone = M.summary(base, { capstone: { selfAssessedTop: true } });
  assert.strictEqual(withCapstone.counts.research, 1);
  assert.strictEqual(withCapstone.concepts[0].researchSelfAssessed, true, 'and it is labelled as self-assessed');
  assert.strictEqual(withCapstone.meanEstimate, 1);
});
