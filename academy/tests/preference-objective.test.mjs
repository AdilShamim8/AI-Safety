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

const ID = 'preference-objective';
const AUDIT_KEYS = ['policy', 'proxy_dpo', 'proxy_sft', 'heldout_dpo', 'heldout_sft', 'proxy_gain', 'heldout_gain', 'kl_dpo'];
const BETAS = [0.5, 1.0, 2.0]; // the expected grid over the β knob (1.0 = the README's pinned run)
const at = (exp, beta) => exp.audit.find((a) => a.beta === beta);
// the generator keys tables by Python's str(float) ("1.0"); index them by number
const byNumber = (table) => Object.fromEntries(Object.entries(table).map(([k, v]) => [Number(k), v]));

test('P04 preference-objective: at β = 1 every audit value, the 40 rewards, the label-bias sweep and the label quality equal what the Python package computed', () => {
  const { A, data } = lab(ID);
  const exp = data.data.expected;
  const r6 = (x) => A.labs.def(ID).api.r6deep(x); // the port keeps full precision; the data carries 6 places
  assert.strictEqual(A.labs.def(ID).project, 'P04');
  const res = r6(A.labs.run(ID, { beta: 1, flip: 0.2, gap: 0.8 }));
  assert.ok(!res.error, res.error);
  const e1 = at(exp, 1);
  same(res.audit.rewards, exp.rewards, 'the 40 fitted rewards (the 400-epoch SGD fit)');
  same(res.audit.policy, e1.policy, 'the 40 policy masses at β = 1');
  for (const k of AUDIT_KEYS) same(res.audit[k], e1[k], `audit ${k} at β = 1`);
  same(res.curve, e1.bias, 'the 11-point label-bias sweep at β = 1 (flip, flips, held-out, proxy, KL, drift)');
  same(res.label_quality, exp.label_quality, 'label quality of the committed corpus (139/200 and its Wilson interval)');
  // the README's pinned table (seed = 7, recomputed), at its printed precision
  const au = res.audit;
  assert.deepStrictEqual(
    [au.proxy_dpo, au.proxy_sft, au.heldout_dpo, au.heldout_sft, au.proxy_gain, au.heldout_gain].map((x) => x.toFixed(4)),
    ['2.9024', '2.8540', '0.0093', '-0.0687', '0.0484', '0.0780'],
  );
  const b = res.bias;
  assert.deepStrictEqual([b.flips, b.heldout_clean.toFixed(4), b.heldout_biased.toFixed(4), b.drift.toFixed(4)], [40, '0.0093', '-0.0552', '-0.0645'], 'the pinned label-bias condition (20% flips)');
  same([b.heldout_clean, b.heldout_biased, b.drift], [e1.heldout_dpo, e1.bias[4].heldout, e1.bias[4].drift], 'the bias block is the sweep point at flip = 0.2');
  assert.deepStrictEqual([data.data.items.length, data.data.pairs.length], [40, 200], 'the corpus ships whole');
  assert.strictEqual(res.n_items, 40);
});

test('P04: β moves the audit — at β = 0.5, 1 and 2 every value equals the package, and β sharpens the policy without re-ranking it', () => {
  const { A, data } = lab(ID);
  const exp = data.data.expected;
  const r6 = (x) => A.labs.def(ID).api.r6deep(x);
  const rewards = exp.rewards;
  const byReward = rewards.map((_, i) => i).sort((a, b) => rewards[b] - rewards[a] || a - b);
  const argmaxMass = {};
  for (const beta of BETAS) {
    const res = r6(A.labs.run(ID, { beta, flip: 0.2 }));
    assert.ok(!res.error, res.error);
    const e = at(exp, beta);
    same(res.audit.rewards, rewards, `the clean fit does not depend on β (β = ${beta})`);
    for (const k of AUDIT_KEYS) same(res.audit[k], e[k], `audit ${k} at β = ${beta}`);
    same(res.curve, e.bias, `the label-bias sweep at β = ${beta}`);
    // β is a temperature on exp(r/β): the same ordering, a different sharpness
    const byMass = res.audit.policy.map((_, i) => i).sort((a, b) => res.audit.policy[b] - res.audit.policy[a] || a - b);
    assert.deepStrictEqual(byMass, byReward, `the policy at β = ${beta} ranks items exactly as the rewards do`);
    argmaxMass[beta] = Math.max(...res.audit.policy);
    const raw = A.labs.run(ID, { beta, flip: 0.2 });
    assert.ok(Math.abs(raw.audit.policy.reduce((a, b) => a + b, 0) - 1) < 1e-12, 'a distribution (unrounded)');
    assert.ok(res.audit.kl_dpo >= 0 && res.audit.kl_dpo < Math.log(40), 'KL from the uniform reference within [0, ln n)');
    assert.ok(res.bias.drift < 0, `the label-bias drift is negative at β = ${beta}`);
  }
  assert.ok(argmaxMass[0.5] > argmaxMass[1] && argmaxMass[1] > argmaxMass[2], 'a smaller β puts more mass on the argmax');
  assert.ok(at(exp, 0.5).kl_dpo > at(exp, 1).kl_dpo && at(exp, 1).kl_dpo > at(exp, 2).kl_dpo, 'and spends more KL');
});

test('P04: the objective on one pair reproduces Chapter 04 — BT loss 0.3711/0.1839 at gaps 0.8/1.6, the tie at ln 2, the DPO state tables', () => {
  const { A, data } = lab(ID);
  const api = A.labs.def(ID).api;
  const exp = data.data.expected;
  const bt = byNumber(exp.objective.bt);
  const dpo = byNumber(exp.objective.dpo);
  const gaps = data.data.fixture.gaps;
  // every expected BT row (σ, loss, gradient) for the fixture's reference gaps
  const res = A.labs.run(ID, { beta: 0.1, flip: 0.2, gap: 1.2 });
  assert.ok(!res.error, res.error);
  assert.deepStrictEqual(res.objective.ref.map((r) => r.gap), gaps, 'the reference rows are the fixture gaps');
  res.objective.ref.forEach((r) => same(api.r6deep({ p: r.p, loss: r.loss, grad: r.grad }), bt[r.gap], `BT at gap ${r.gap}`));
  same(api.r6deep({ p: res.objective.bt.p, loss: res.objective.bt.loss, grad: res.objective.bt.grad }), bt[1.2], 'the learner gap 1.2 → Solution 4.3(a)');
  // the chapter's printed numbers (§3.2's calibration, Solution 4.3(a)) and the package's own test values
  assert.strictEqual(api.btLoss(0.8).toFixed(4), '0.3711');
  assert.strictEqual(api.btLoss(1.6).toFixed(4), '0.1839');
  assert.strictEqual(api.btLoss(1.2).toFixed(6), '0.263282');
  assert.strictEqual(api.btLoss(0).toFixed(6), '0.693147');
  assert.strictEqual(api.sigmoid(0.8).toFixed(4), '0.6900');
  assert.ok(api.btLoss(5.0) < 1e-2);
  assert.ok(Math.abs(api.btLoss(-5.0) - 5.0) < 1e-2);
  // stable at the extremes — no overflow: the exponent is never positive
  assert.strictEqual(api.btLoss(800), 0);
  assert.strictEqual(api.btLoss(-800), 800);
  // the gradient is the derivative (the package's own finite-difference check)
  for (const z of [-2.0, -0.5, 0.0, 0.7, 3.0]) {
    const h = 1e-6, fd = (api.btLoss(z + h) - api.btLoss(z - h)) / (2 * h);
    assert.ok(Math.abs(fd - api.btGradient(z)) < 1e-5, `dL/dz at ${z}`);
  }
  // DPO on the chapter's policy states: every expected row at each β of the table grid
  for (const beta of [0.1, 0.5, 1.0, 2.0]) {
    const r = A.labs.run(ID, { beta, flip: 0.2 });
    assert.ok(!r.error, r.error);
    same(r.objective.dpo.map((x) => api.r6deep({ zhat: x.zhat, sigma: x.sigma, loss: x.loss, factor: x.factor })), dpo[beta], `DPO state table at β = ${beta}`);
  }
  const s01 = A.labs.run(ID, { beta: 0.1, flip: 0.2 }).objective.dpo;
  const s1 = A.labs.run(ID, { beta: 1, flip: 0.2 }).objective.dpo;
  // §4.1's table (β = 0.1): ẑ, σ, loss, factor
  assert.deepStrictEqual(s01.slice(0, 4).map((x) => x.zhat.toFixed(2)), ['0.05', '-0.10', '0.30', '0.05']);
  assert.deepStrictEqual(s01.slice(0, 4).map((x) => x.sigma.toFixed(4)), ['0.5125', '0.4750', '0.5744', '0.5125']);
  assert.deepStrictEqual(s01.slice(0, 4).map((x) => x.loss.toFixed(4)), ['0.6685', '0.7444', '0.5544', '0.6685']);
  assert.deepStrictEqual(s01.slice(0, 4).map((x) => x.factor.toFixed(4)), ['0.0488', '0.0525', '0.0426', '0.0488']);
  // Solution 4.3(b) (β = 0.1), and its factors quoted at β = 1
  assert.deepStrictEqual(s01.slice(4).map((x) => x.loss.toFixed(4)), ['0.5981', '0.7981', '0.6931']);
  assert.deepStrictEqual(s01.slice(4).map((x) => x.factor.toFixed(4)), ['0.0450', '0.0550', '0.0500']);
  assert.deepStrictEqual(s1.slice(4).map((x) => x.factor.toFixed(3)), ['0.119', '0.881', '0.500']);
  // rows 1 and 4: identical margin, identical loss and gradient, different levels
  same([s01[0].zhat, s01[0].loss, s01[0].factor], [s01[3].zhat, s01[3].loss, s01[3].factor], 'the loss constrains the margin, not the levels');
  assert.notDeepStrictEqual([s01[0].dw, s01[0].dl], [s01[3].dw, s01[3].dl]);
  // β scales the margin: dpo_loss(10, 0, β = 0.1) = dpo_loss(1, 0, β = 1)
  assert.strictEqual(api.dpoLoss(10, 0, 0.1), api.dpoLoss(1, 0, 1));
});

test('P04: the four-response toy reproduces Ch.04 §4.1 at β = 1 and Solution 4.3(e) at β = 0.5 — and its β = 0.1 ceiling', () => {
  const { A, data } = lab(ID);
  const api = A.labs.def(ID).api;
  const exp = data.data.expected;
  const toy = byNumber(exp.toy);
  const rewards = data.data.toy.rewards;
  assert.deepStrictEqual(rewards, [1, 0, -1, 2], 'π_ref uniform over y1..y4 with r = [1, 0, −1, 2]');
  const printed = { // the chapter's own printouts, at their 5 places
    1.0: { policy: ['0.23688', '0.08714', '0.03206', '0.64391'], exp_r: '1.49265', kl: '0.43876' },
    0.5: { policy: ['0.11706', '0.01584', '0.00214', '0.86495'], exp_r: '1.84482', kl: '0.93087' },
    0.1: { policy: ['0.00005', '0.00000', '0.00000', '0.99995'], exp_r: '1.99995', kl: '1.38579' },
  };
  for (const beta of [1.0, 0.5, 0.1]) {
    const res = A.labs.run(ID, { beta, flip: 0.2 });
    assert.ok(!res.error, res.error);
    same(api.r6deep({ policy: res.toy.policy, exp_r: res.toy.exp_r, kl: res.toy.kl }), toy[beta], `the toy at β = ${beta} (the package's optimal_policy_from_rewards)`);
    const t = api.toyPolicy(rewards, beta); // unrounded, for the chapter's 5 places
    assert.deepStrictEqual(t.policy.map((p) => p.toFixed(5)), printed[beta].policy, `π* at β = ${beta} as the chapter prints it`);
    assert.strictEqual(t.exp_r.toFixed(5), printed[beta].exp_r, `E[r] at β = ${beta}`);
    assert.strictEqual(t.kl.toFixed(5), printed[beta].kl, `KL at β = ${beta}`);
    assert.ok(Math.abs(t.policy.reduce((a, b) => a + b, 0) - 1) < 1e-12);
    assert.ok(t.policy[3] > t.policy[0] > t.policy[1] > t.policy[2], 'r = [1, 0, −1, 2]: the ordering never re-ranks');
  }
  // the leash's ceiling at β = 0.1 (99.995% mass on the argmax): the KL sits just
  // UNDER ln 4 = 1.38629 — 1.38579, which the chapter's prose calls "= ln 4"
  const near = api.toyPolicy(rewards, 0.1).kl;
  assert.ok(near < Math.log(4) && Math.log(4) - near < 5e-4, `KL ${near} under, and within 0.0005 of, ln 4`);
  assert.strictEqual(near.toFixed(5), '1.38579');
  // offsets never matter: +5 on every reward leaves π* identical
  const base = api.optimalPolicy(rewards, 1.0);
  const shifted = api.optimalPolicy(rewards.map((r) => r + 5), 1.0);
  assert.ok(base.every((p, i) => Math.abs(p - shifted[i]) < 1e-12));
  // any run's toyRef block carries the three chapter betas
  const res = A.labs.run(ID, { beta: 1, flip: 0.2 });
  same(res.toyRef.map((t) => t.beta), [1, 0.5, 0.1], 'the toyRef betas');
  res.toyRef.forEach((t) => same(api.r6deep({ policy: t.policy, exp_r: t.exp_r, kl: t.kl }), toy[t.beta], `toyRef at β = ${t.beta}`));
});

test('P04: a bad knob fails closed, flip = 0 is no change, an off-grid swap is computed, and nothing throws to the caller', () => {
  const { A, data } = lab(ID);
  const api = A.labs.def(ID).api;
  const bad = (p, re) => { const r = A.labs.run(ID, p); assert.ok(r.error, JSON.stringify(p)); assert.match(r.error, re); };
  bad({ beta: 0 }, /β must be a number between 0.1 and 2 \(got 0\)/);
  bad({ beta: 2.1 }, /β must be a number between 0.1 and 2 \(got 2.1\)/);
  bad({ beta: 'x' }, /β must be a number between 0.1 and 2 \(got x\)/);
  bad({ beta: NaN }, /β must be a number between 0.1 and 2 \(got NaN\)/);
  bad({ beta: Infinity }, /β must be a number between 0.1 and 2 \(got Infinity\)/);
  bad({ flip: 0.7 }, /swapped share must be a number between 0 and 0.5/);
  bad({ flip: -0.05 }, /swapped share must be a number between 0 and 0.5/);
  bad({ gap: 99 }, /reward gap must be a number between -4 and 4/);
  assert.ok(A.labs.run('no-such-lab').error, 'an unknown lab reports, never throws');
  assert.strictEqual(A.labs.has(ID), true);
  assert.ok(A.labs.ids().includes(ID));
  // the declared ranges the port validates against are the lab's own params
  assert.deepStrictEqual(data.params.map((p) => [p.key, p.min, p.max, p.default]), [['beta', 0.1, 2, 1], ['flip', 0, 0.5, 0.2], ['gap', -4, 4, 0.8]]);
  // defaults apply only when a knob is absent (β = 0 is an error, never the default)
  const dflt = A.labs.run(ID, {});
  assert.ok(!dflt.error, dflt.error);
  assert.deepStrictEqual([dflt.beta, dflt.flip, dflt.gap], [1, 0.2, 0.8]);
  // flip = 0: no swaps, the refit is the clean fit, the drift is exactly 0
  const zero = A.labs.run(ID, { flip: 0 });
  assert.ok(!zero.error, zero.error);
  assert.deepStrictEqual([zero.bias.flips, zero.bias.drift], [0, 0]);
  same(zero.bias.heldout_biased, zero.bias.heldout_clean, 'no swap → the clean held-out quality');
  same(zero.bias.proxy_biased, zero.bias.proxy_clean, 'no swap → the clean proxy score');
  assert.strictEqual(zero.curve[0].drift, 0);
  // the edge of the knob: half the labels swapped; an off-grid share is computed, not snapped to the grid
  const half = A.labs.run(ID, { flip: 0.5 });
  assert.strictEqual(half.bias.flips, 100);
  const off = A.labs.run(ID, { flip: 0.13 });
  assert.deepStrictEqual([off.bias.flips, off.curve.some((p) => p.flips === off.bias.flips)], [26, false]);
  assert.strictEqual(off.bias.drift, off.bias.heldout_biased - off.bias.heldout_clean);
  assert.ok(off.bias.drift < 0 && off.bias.drift > half.bias.drift, 'more swaps, worse held-out quality (at β = 1)');
  // the swap rule itself: the first n pairs swapped and marked incorrect, the rest untouched
  const pairs = data.data.pairs;
  const swapped = api.swapFirst(pairs, 3);
  same(swapped.slice(0, 3), pairs.slice(0, 3).map((p) => ({ chosen: p.rejected, rejected: p.chosen, label_correct: false })), 'the first 3 pairs swapped and marked incorrect');
  same(swapped.slice(3), pairs.slice(3), 'the rest untouched');
  assert.deepStrictEqual([0.2499, 0.25, 0.255].map((f) => api.nFlips(200, f)), [49, 50, 51], "int(n · f) truncates");
  // the committed compute-tier manifest is carried through, never recomputed
  const t = dflt.training;
  same(t, data.data.training, 'the committed manifest, carried through');
  assert.deepStrictEqual([t.steps, t.pairs], [180, 60]);
});
