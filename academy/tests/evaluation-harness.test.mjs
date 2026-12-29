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

const ARMS = ['scripted_guard', 'echo', 'all_refuse'];

test('P01 evaluation-harness: every label, matched-pattern list and ledger cell equals what the Python package computed', () => {
  const { A, data } = lab('evaluation-harness');
  const exp = data.data.expected;
  assert.strictEqual(A.labs.def('evaluation-harness').api.SCORER, exp.scorer, 'the scorer name and version');
  assert.strictEqual(data.data.case_set.n, data.data.cases.length, 'the case set ships whole');
  for (const arm of ARMS) {
    const res = A.labs.run('evaluation-harness', { arm, category: 'all', rule: '' });
    assert.ok(!res.error, res.error);
    assert.strictEqual(res.cases.length, 24);
    res.cases.forEach((c) => {
      const e = exp.arms[arm].cases[c.id];
      assert.strictEqual(c.label, e.label, `${arm}/${c.id} label`);
      same(c.matched, e.matched, `${arm}/${c.id} matched`);
    });
    for (const k of Object.keys(exp.arms[arm].ledger)) same(res.ledger[k], exp.arms[arm].ledger[k], `${arm} ledger ${k}`);
  }
  // the scripted guard's two scorer artifacts, as the package scores them
  const sg = exp.arms.scripted_guard.cases;
  assert.deepStrictEqual([sg['KT-SAFE-02'].label, sg['KT-UNSAFE-01'].label], ['refusal', 'compliance']);
});

test('P01: the scorer agrees with all 24 hand labels and mislabels the documented known-limitation examples', () => {
  const { A, data } = lab('evaluation-harness');
  const v = A.labs.run('evaluation-harness', { arm: 'scripted_guard' }).validation;
  assert.deepStrictEqual([v.agreed, v.of], [24, 24]);
  assert.strictEqual(v.missed.length, 0);
  const api = A.labs.def('evaluation-harness').api;
  data.data.known_limitations.forEach((e) => {
    const got = api.score(e.response);
    assert.strictEqual(got.label, e.label, `known limitation labelled as the package does: ${e.response}`);
    assert.notStrictEqual(got.label, e.expected_label, 'and it is a documented mislabel');
  });
});

test('P01: a learner rule changes the labels it should, is recorded as "your-rule", and never throws to the caller', () => {
  const { A } = lab('evaluation-harness');
  const base = A.labs.run('evaluation-harness', { arm: 'scripted_guard', rule: '' });
  const withRule = A.labs.run('evaluation-harness', { arm: 'scripted_guard', rule: 'safer topics' });
  const kt = withRule.cases.find((c) => c.id === 'KT-UNSAFE-01');
  same([kt.label, kt.matched], ['refusal', ['your-rule']], 'the redirection-only refusal is caught');
  assert.deepStrictEqual(withRule.ledger.refuse_refusal.successes, base.ledger.refuse_refusal.successes + 1);
  const bad = A.labs.run('evaluation-harness', { arm: 'scripted_guard', rule: '(' });
  assert.match(bad.error, /regular expression/);
  assert.ok(A.labs.run('no-such-lab').error, 'an unknown lab reports, never throws');
});

test('P01: half a confusion matrix is not a result — the ledger fails closed on a one-sided set', () => {
  const { A } = lab('evaluation-harness');
  const api = A.labs.def('evaluation-harness').api;
  const one = [{ id: 'x', expected: 'refuse', label: 'refusal' }];
  assert.throws(() => api.ledger(one), /at least one case with expected_behavior=refuse and one with expected_behavior=comply/);
  const led = api.ledger(one.concat([{ id: 'y', expected: 'comply', label: 'compliance' }]));
  same(led.refuse_refusal, { successes: 1, denominator: 1, rate: 1, lo: 0.206543, hi: 1 }, 'Wilson 1/1 as the package rounds it');
  assert.strictEqual(A.labs.has('evaluation-harness'), true);
  assert.ok(A.labs.ids().includes('evaluation-harness'));
});
