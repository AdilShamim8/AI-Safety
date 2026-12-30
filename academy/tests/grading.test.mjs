// Engine: grading — exact for objective types, self-assessed for free text.
import { test } from 'node:test';
import assert from 'node:assert';
import { core, loadScript } from './harness.mjs';

const same = (a, b, m) => assert.strictEqual(JSON.stringify(a), JSON.stringify(b), m);
function engine() { const { A, ctx } = core(); loadScript(ctx, 'js/core/grading.js'); return A; }

const mc = { id: 'x', type: 'mc', choices: [{ text: 'a', correct: false }, { text: 'b', correct: true }, { text: 'c', correct: false }] };
const multi = { id: 'm', type: 'multi', choices: [{ text: 'a', correct: true }, { text: 'b', correct: false }, { text: 'c', correct: true }] };
const numeric = { id: 'n', type: 'numeric', answer: 0.07, tolerance: 0.005, unit: '' };
const short = { id: 's', type: 'short', accept: ['reward model', 'preference model', 'rm'] };

test('single-choice items are graded by the chosen option id (a number is a legacy position)', () => {
  const { grading: G } = engine();
  assert.strictEqual(G.grade(mc, G.cidOf(mc, 1)).correct, true, 'the key, by id');
  assert.strictEqual(G.grade(mc, G.cidOf(mc, 0)).correct, false, 'a distractor, by id');
  assert.strictEqual(G.grade(mc, 'x.no-such-option').correct, false, 'an id the item does not have');
  assert.strictEqual(G.grade(mc, 1).correct, true, 'a legacy position');
  assert.strictEqual(G.grade(mc, 0).correct, false);
  assert.strictEqual(G.grade(mc, 7).correct, false, 'out of range is simply wrong');
  assert.strictEqual(G.grade(mc, 1).expected, 1);
  assert.strictEqual(G.answerText(mc), 'b');
});

test('multi-select requires exactly the correct set — no partial credit', () => {
  const { grading: G } = engine();
  assert.strictEqual(G.grade(multi, [2, 0]).correct, true, 'order does not matter');
  assert.strictEqual(G.grade(multi, [0]).correct, false, 'missing one is wrong');
  assert.strictEqual(G.grade(multi, [0, 1, 2]).correct, false, 'one wrong choice is wrong');
  assert.strictEqual(G.grade(multi, 'x').correct, false);
  same(G.grade(multi, []).expected, [0, 2]);
  assert.strictEqual(G.answerText(multi), 'a; c');
});

test('true/false and numeric items', () => {
  const { grading: G } = engine();
  assert.strictEqual(G.grade({ type: 'tf', answer: false }, false).correct, true);
  assert.strictEqual(G.grade({ type: 'tf', answer: false }, true).correct, false);
  assert.strictEqual(G.grade(numeric, 0.0749).correct, true, 'inside tolerance');
  assert.strictEqual(G.grade(numeric, 0.0751).correct, false, 'outside tolerance');
  assert.strictEqual(G.grade(numeric, '0.07').correct, true, 'a typed string is parsed');
  assert.strictEqual(G.grade(numeric, '7 %').correct, true, 'a trailing percent sign is honoured: 7 % = 0.07');
  assert.strictEqual(G.grade(numeric, '7').correct, false, 'without the sign, 7 is just 7');
  assert.strictEqual(G.grade(numeric, 'seven').correct, false, 'non-numeric is wrong, not a crash');
  assert.strictEqual(G.grade({ type: 'numeric', answer: 3, tolerance: 0 }, 3.0000001).correct, false, 'zero tolerance is exact');
  assert.strictEqual(G.answerText(numeric), '0.07 (± 0.005)');
});

test('short answers match normalised text exactly, or within one typo for long answers', () => {
  const { grading: G } = engine();
  assert.strictEqual(G.grade(short, 'Reward  Model!').correct, true);
  assert.strictEqual(G.grade(short, 'RM').correct, true, 'case and spacing ignored');
  assert.strictEqual(G.grade(short, 'reward models').correct, true, 'a plural of a long accepted answer is within the one-edit tolerance');
  assert.strictEqual(G.grade(short, 'reward models').typo, true, 'and the UI can say the match was by typo tolerance');
  assert.strictEqual(G.grade(short, 'preference modle').correct, true, 'one edit on a long accepted answer');
  assert.strictEqual(G.grade(short, 'rward model').correct, true);
  assert.strictEqual(G.grade(short, 'preference modelX').correct, true);
  assert.strictEqual(G.grade(short, '').correct, false);
  assert.strictEqual(G.grade(short, 'rm ').typo, false);
  assert.strictEqual(G.grade(short, 'preference modle').typo, true, 'the UI can mention the typo');
  // a short accepted answer never gets typo tolerance: "rn" must not pass for "rm"
  const s2 = { type: 'short', accept: ['rm', 'rw'] };
  assert.strictEqual(G.grade(s2, 'rn').correct, false);
  assert.strictEqual(G.grade(s2, 'rw').correct, true);
});

test('free text is never graded — the result marks itself self-assessed', () => {
  const { grading: G } = engine();
  const free = { type: 'free', model: 'model text that is long enough', essentials: ['e1', 'e2'] };
  const r = G.grade(free, 'anything the learner wrote');
  assert.strictEqual(r.selfAssessed, true);
  assert.strictEqual(r.correct, null, 'correct is null, never true or false');
  assert.strictEqual(G.grade(free, '').empty, true);
  assert.strictEqual(G.answerText(free), 'model text that is long enough', 'the model is the text shown after the attempt');
});

test('isAnswered distinguishes a real attempt from an empty submission per type', () => {
  const { grading: G } = engine();
  assert.strictEqual(G.isAnswered(mc, 1), true);
  assert.strictEqual(G.isAnswered(mc, undefined), false);
  assert.strictEqual(G.isAnswered(multi, []), false);
  assert.strictEqual(G.isAnswered({ type: 'tf', answer: true }, false), true);
  assert.strictEqual(G.isAnswered(numeric, '  '), false);
  assert.strictEqual(G.isAnswered(short, '  x '), true);
  assert.strictEqual(G.isAnswered(short, ''), false);
});
