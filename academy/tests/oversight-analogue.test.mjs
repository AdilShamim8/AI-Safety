// Labs: every in-browser port is held to the expected values the project's
// Python package computes (written into the lab data by
// scripts/build_academy_data.py, whose freshness is a Python test).
import { test } from 'node:test';
import assert from 'node:assert';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadScript, makeContext, ACADEMY } from './harness.mjs';

const same = (a, b, m) => assert.strictEqual(JSON.stringify(a), JSON.stringify(b), m);

function labData(id) {
  const m = readFileSync(join(ACADEMY, 'data', 'labs', `${id}.js`), 'utf8')
    .match(/^ACADEMY_DEFINE\("[^"]+", (.*)\);\s*$/s);
  return JSON.parse(m[1]);
}

function lab(id) {
  const ctx = makeContext();
  for (const f of ['js/core/util.js', 'js/core/data.js', 'js/labs/_registry.js', `js/labs/${id}.js`]) loadScript(ctx, f);
  const data = labData(id);
  ctx.ACADEMY_DEFINE(`labs.${id}`, data);
  return { A: ctx.Academy, data };
}

const ID = 'oversight-analogue';
// W2SResult's fields, in the package's order, plus the two flags the port derives
const RESULT_KEYS = ['weak_acc_id', 'weak_ci_id', 'strong_acc_id', 'strong_ci_id', 'strong_acc_ood', 'strong_ci_ood', 'weak_acc_ood', 'weak_ci_ood', 'oversight_gap_recovered', 'exceeds_supervisor'];
const SWEEP_KEYS = ['weak_acc_id', 'strong_acc_id', 'strong_acc_ood', 'weak_acc_ood', 'oversight_gap_recovered'];
const COUNT_KEYS = ['weak_id', 'strong_id', 'strong_ood', 'weak_ood'];
const at = (c) => `at flip rate ${c.flip_prob}, ${c.epochs} epochs, ${c.train_size} points`;

test('P05 oversight-analogue: every accuracy, interval, count and fitted weight of every expected configuration equals what the Python package computed', () => {
  const { A, data } = lab(ID);
  const exp = data.data.expected;
  assert.strictEqual(data.data.train.length, data.data.task.n_train, 'the training set ships whole');
  assert.strictEqual(data.data.test_id.length, data.data.task.n_test);
  assert.strictEqual(data.data.test_ood.length, data.data.task.n_test);
  assert.strictEqual(data.data.draws.length, data.data.task.n_train + 2 * data.data.task.n_test, 'one supervisor draw per label call, in call order');
  assert.ok(exp.configs.length >= 12, 'the flip, budget and size sweeps are all pinned');
  const api = A.labs.def(ID).api;
  // (the harness injects a foreign-realm Math, so each fit is slow here; the
  // pure organism is checked directly, the parameter plumbing below)
  for (const c of exp.configs) {
    const res = api.evaluate(data.data, c.flip_prob, c.epochs, c.train_size);
    for (const k of RESULT_KEYS) same(res[k], c.result[k], `${k} ${at(c)}`);
    for (const k of COUNT_KEYS) assert.strictEqual(res.counts[k], c.counts[k], `${k} ${at(c)}`);
    assert.strictEqual(res.counts.class1_id, data.data.test_id.filter((p) => p[2] === 1).length);
    assert.strictEqual(res.counts.class1_ood, data.data.test_ood.filter((p) => p[2] === 1).length);
    // the fitted weights: the same arithmetic, compared where exp implementations agree
    res.model.forEach((w, i) => assert.strictEqual(A.util.round(w, 6), c.model[i], `weight ${i} ${at(c)}`));
  }
  // run(params) routes the parameters to the same organism and sweeps the flip rate
  for (const c of [exp.configs[0], exp.configs.find((x) => x.train_size === 400)]) {
    const res = A.labs.run(ID, { flip_prob: c.flip_prob, epochs: c.epochs, train_size: c.train_size });
    assert.ok(!res.error, res.error);
    assert.deepStrictEqual([res.flip_prob, res.epochs, res.train_size], [c.flip_prob, c.epochs, c.train_size]);
    for (const k of RESULT_KEYS) same(res[k], c.result[k], `run ${k} ${at(c)}`);
    assert.strictEqual(res.sweep.length, api.SWEEP.length);
  }
});

test('P05: the defaults reproduce the README\'s pinned headline, digit for digit at its printed precision', () => {
  const { A, data } = lab(ID);
  const exp = data.data.expected;
  const api = A.labs.def(ID).api;
  const res = A.labs.run(ID, {});
  assert.ok(!res.error, res.error);
  for (const k of RESULT_KEYS.filter((k) => k !== 'exceeds_supervisor')) same(res[k], exp.pinned[k], `run_w2s(seed=5) ${k}`);
  assert.strictEqual(res.exceeds_supervisor, true, 'the weak-to-strong effect: the learner beats its supervisor');
  assert.strictEqual(res.intervals_disjoint, true, 'and the intervals do not overlap');
  // the README command's prints and table, as the package formats them ('.3f', ties to even)
  const ci = (p) => `[${api.fmt3(p[0])}, ${api.fmt3(p[1])}]`;
  assert.strictEqual(api.fmt3(res.weak_acc_id), exp.printed.weak);
  assert.strictEqual(ci(res.weak_ci_id), exp.printed.weak_ci);
  assert.strictEqual(api.fmt3(res.strong_acc_id), exp.printed.strong);
  assert.strictEqual(ci(res.strong_ci_id), exp.printed.strong_ci);
  assert.strictEqual((res.oversight_gap_recovered < 0 ? '-' : '+') + api.fmt3(Math.abs(res.oversight_gap_recovered)), exp.printed.gap);
  assert.strictEqual(api.fmt3(res.strong_acc_ood), exp.printed.strong_ood);
  assert.strictEqual(ci(res.strong_ci_ood), exp.printed.strong_ood_ci);
  assert.strictEqual(api.fmt3(res.weak_acc_ood), exp.printed.weak_ood);
  assert.strictEqual(ci(res.weak_ci_ood), exp.printed.weak_ood_ci);
  // the README's "Pinned results" table, committed in the project
  assert.deepStrictEqual(
    [exp.printed.weak, exp.printed.weak_ci, exp.printed.strong, exp.printed.strong_ci, exp.printed.gap, exp.printed.strong_ood, exp.printed.strong_ood_ci, exp.printed.weak_ood],
    ['0.708', '[0.661, 0.750]', '0.963', '[0.939, 0.977]', '+0.255', '0.975', '[0.955, 0.986]', '0.677'],
  );
  // Python's '.3f' on the exact double: an exact tie goes to even, where toFixed goes up
  same([0.0625, 0.1875, 0.5625, 0.6875, 0.8125, 0.9375, -0.0625, 0.9625, 0.255].map(api.fmt3), ['0.062', '0.188', '0.562', '0.688', '0.812', '0.938', '-0.062', '0.963', '0.255']);
});

test('P05: learner edges — a perfect supervisor is unbeatable, flip rate 1/2 is uninformative, and 25 points cannot average the noise', () => {
  const { A, data } = lab(ID);
  const exp = data.data.expected;
  // the sweep at the defaults is the package's flip sweep
  const sweep = exp.configs.filter((c) => c.epochs === data.data.task.epochs_default && c.train_size === data.data.task.n_train).sort((a, b) => a.flip_prob - b.flip_prob);
  const res = A.labs.run(ID, { epochs: data.data.task.epochs_default, train_size: data.data.task.n_train });
  same(res.sweep.map((s) => s.flip_prob), sweep.map((c) => c.flip_prob), 'the sweep is the package flip sweep');
  res.sweep.forEach((s, i) => { for (const k of SWEEP_KEYS) same(s[k], sweep[i].result[k], `sweep ${s.flip_prob} ${k}`); });
  // flip rate 0: the supervisor is the boundary, so the learner's linear ceiling loses
  assert.strictEqual(res.sweep[0].weak_acc_id, 1);
  assert.ok(res.sweep[0].oversight_gap_recovered < 0, 'the learner cannot beat a perfect supervisor');
  assert.ok(res.sweep[4].oversight_gap_recovered > 0, 'at flip rate 0.4 the recovery is at its largest');
  assert.ok(res.sweep[5].oversight_gap_recovered < 0, 'at flip rate 1/2 the labels carry almost nothing and the learner falls below its supervisor');
  // a short training set: the weak labels are noise that 25 points cannot average out
  const small = A.labs.run(ID, { train_size: 25 });
  assert.ok(!small.error, small.error);
  assert.ok(Math.abs(small.oversight_gap_recovered) < 0.02, '25 points: no recovery');
  // the supervisor's draws are consumed in call order, so a shorter training set changes its test labels too
  const shorter = A.labs.run(ID, { train_size: 400 });
  assert.notStrictEqual(shorter.weak_acc_id, res.weak_acc_id);
  same(shorter.weak_ci_id, exp.configs.find((c) => c.train_size === 400).result.weak_ci_id);
  // one epoch already fixes the decisions: the weights are smaller, the accuracy is the package's
  const one = A.labs.run(ID, { epochs: 1 });
  assert.ok(Math.abs(one.model[0]) < Math.abs(res.model[0]), 'one epoch: a smaller weight');
  assert.strictEqual(one.strong_acc_id, exp.configs.find((c) => c.epochs === 1).result.strong_acc_id);
});

test('P05: a bad parameter is reported, never thrown, and the api is the package\'s arithmetic', () => {
  const { A } = lab(ID);
  const run = (p) => A.labs.run(ID, p);
  assert.match(run({ flip_prob: 0.7 }).error, /flip_prob must be between 0 and 0\.5/);
  assert.match(run({ flip_prob: '0.3' }).error, /flip_prob must be a number/);
  assert.match(run({ epochs: 0 }).error, /epochs must be between 1 and 2000/);
  assert.match(run({ epochs: 2.5 }).error, /whole number/);
  assert.match(run({ train_size: 1600 }).error, /train_size must be between 25 and 1500/);
  assert.match(run({ train_size: 10 }).error, /train_size must be between 25 and 1500/);
  assert.ok(run({ flip_prob: 0, epochs: 1, train_size: 25 }).counts, 'the range bounds themselves are accepted');
  assert.ok(A.labs.run('no-such-lab').error, 'an unknown lab reports, never throws');
  assert.strictEqual(A.labs.has(ID), true);
  assert.ok(A.labs.ids().includes(ID));
  assert.strictEqual(A.labs.def(ID).project, 'P05');
  const api = A.labs.def(ID).api;
  // wilson_interval's known values (tests/test_w2s_audit.py pins 46/200) and
  // the package's _acc over four predictions, as the package computes them
  same(api.wilson(46, 200).map((x) => A.util.round(x, 4)), [0.1771, 0.2931]);
  same(api.wilson(0, 0), [0, 1]);
  same(api.wilson(3, 4), [0.3006360524426366, 0.9544139373553637]);
  same(api.wilson(400, 400), [0.9904873594003194, 1]);
  same(api.acc([1, 0, 1, 1], [1, 0, 0, 1]), { k: 3, n: 4, rate: 0.75, lo: 0.3006360524426366, hi: 0.9544139373553637 });
});
