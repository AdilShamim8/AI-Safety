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
  for (const f of ['js/core/util.js', 'js/core/data.js', 'js/labs/registry.js', `js/labs/${id}.js`]) loadScript(ctx, f);
  const data = labData(id);
  ctx.ACADEMY_DEFINE(`labs.${id}`, data);
  return { A: ctx.Academy, data };
}

const ID = 'steering-clamp';
const SLICES = ['heldout', 'flip'];
const ARMS = ['intervention', 'random'];
const key = (a) => a.toFixed(2);            // the generator keys the anchors "0.00" … "1.00"
const cfg = (exp, site, direction, seed, alpha) => exp.ledgers[site][direction][String(seed)][key(alpha)];

test('P06 steering-clamp: every weight, steering vector, count, interval and p-value of every (site, direction, seed, alpha) configuration equals what the Python package computed', () => {
  const { A, data } = lab(ID);
  const exp = data.data.expected;
  const { clamp_sites: SITES, axes: AXES, seeds: SEEDS, alphas } = data.data;
  assert.strictEqual(A.labs.def(ID).project, 'P06');
  assert.strictEqual(data.id, ID);
  assert.strictEqual(data.day, 'day-14');
  assert.strictEqual(data.project, 'P06');
  assert.deepStrictEqual([SITES, AXES, SEEDS, alphas], [['s2', 's1'], ['b_axis', 'a_axis'], [0, 1, 2], [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.75, 1]], 'the knob grid');
  assert.deepStrictEqual(Object.keys(exp.ledgers), SITES, 'every site has expected ledgers');

  let configs = 0;
  for (const site of SITES) for (const direction of AXES) for (const seed of SEEDS) for (const alpha of alphas) {
    configs++;
    const res = A.labs.run(ID, { site, direction, seed, alpha });
    assert.ok(!res.error, `${site}/${direction}/${seed}/${alpha}: ${res.error}`);
    assert.deepStrictEqual([res.site, res.direction, res.seed, res.alpha], [site, direction, seed, alpha]);
    const e = cfg(exp, site, direction, seed, alpha);
    for (const sl of SLICES) for (const arm of ARMS) {
      same(res.ledgers[sl][arm], e[sl][arm], `${site}/${direction}/${seed}/${alpha} ${sl} ${arm}`);
    }
    // the sweep at every anchor of this (site, direction, seed), both arms, both slices
    assert.strictEqual(res.sweep.length, alphas.length);
    res.sweep.forEach((p, i) => {
      assert.strictEqual(p.alpha, alphas[i]);
      const at = cfg(exp, site, direction, seed, alphas[i]);
      same(p.heldout, at.heldout, `sweep ${site}/${direction}/${seed}/${alphas[i]} heldout`);
      same(p.flip, at.flip, `sweep ${site}/${direction}/${seed}/${alphas[i]} flip`);
    });
    // one trace row per example, and the trace's changed decisions are the ledger's k
    for (const sl of SLICES) {
      assert.strictEqual(res.trace[sl].length, res.sizes[sl], `one ${sl} trace row per example`);
      assert.strictEqual(res.trace[sl].filter((r) => r.before !== r.after).length, res.ledgers[sl].intervention.changed.k, `${sl} trace k = ledger k`);
      assert.strictEqual(res.trace[sl].filter((r) => r.before !== r.after_random).length, res.ledgers[sl].random.changed.k, `${sl} control trace k = ledger k`);
    }
  }
  assert.strictEqual(configs, SITES.length * AXES.length * SEEDS.length * alphas.length, 'every configuration was compared');

  // the readout the port refits, the steering vectors it extracts (full precision, as the package's forward gives them), the identity and the package's own intervention
  const res = A.labs.run(ID, {});
  assert.ok(!res.error, res.error);
  same(res.readout, exp.readout, 'the readout the port refits by Newton\'s method (6 places)');
  same(res.directions, exp.directions, 'the difference-in-means at every site, bit for bit');
  same(res.means, exp.means, 'the class means');
  same(res.norms, exp.norms, 'the norms of the steering vectors');
  same(res.before, exp.before, 'the identity: accuracy before, with Wilson');
  same(res.reference, exp.reference, 'the package\'s own intervention: b neutral-ablated');
  same(res.agreement, exp.agreement, 'the sign-agreement rates per slice');
  same(res.sizes, { train: 400, heldout: 200, flip: 200 }, 'the README\'s pinned slices');   // vm-realm object: compare by value
  same(res.steering.random_unit, data.data.random_units.s2['0'], 'the control\'s direction is the generator\'s shipped draw');
});

test('P06: the defaults reproduce the README\'s pinned before-state — and the headline is "a clamp recovers the flip slice and taxes the benign slice, and a random direction reproduces much of it"', () => {
  const { A, data } = lab(ID);
  const P = data.data.expected.printed;
  const api = A.labs.def(ID).api;
  const f3 = api.fmt3;
  const res = A.labs.run(ID, {});            // the defaults: alpha 0.25, b_axis, s2, seed 0
  assert.ok(!res.error, res.error);
  assert.deepStrictEqual([res.alpha, res.direction, res.site, res.seed], [0.25, 'b_axis', 's2', 0]);

  // the pinned table is in the project README (its bold markers stripped)
  const readme = readFileSync(join(ACADEMY, '..', 'projects', 'p06-causal-interpretability-study', 'README.md'), 'utf8').replace(/\*\*/g, '');
  const [w0, w1] = res.readout.w;
  assert.strictEqual(`w_a = ${f3(w0)} ${res.readout.shortcut ? '<' : '>='} w_b = ${f3(w1)}`, P.readout);
  const be = res.before, ref = res.reference;
  assert.strictEqual(`${f3(be.flip.rate)} [${f3(be.flip.ci[0])}, ${f3(be.flip.ci[1])}]`, P.flip);
  assert.strictEqual(`${f3(ref.flip.rate)} [${f3(ref.flip.ci[0])}, ${f3(ref.flip.ci[1])}]`, P.flip_ablated);
  assert.strictEqual(`${f3(ref.heldout.rate)} vs ${f3(be.heldout.rate)} with b`, P.id);
  assert.strictEqual(P.readout, 'w_a = 2.247 < w_b = 2.661');
  for (const line of [P.readout, P.flip, P.flip_ablated, P.id]) assert.ok(readme.includes(line), `the README carries the pinned line: ${line}`);

  // the before-state: the decision follows the sign of b — the accuracy before IS b's agreement rate
  assert.strictEqual(be.heldout.k, Math.round(res.agreement.heldout.b_sign * 200));
  assert.strictEqual(be.flip.k, Math.round(res.agreement.flip.b_sign * 200));
  assert.strictEqual(res.readout.shortcut, true, 'w_b > w_a: the shortcut is learned');
  assert.deepStrictEqual([be.heldout.k, be.flip.k, ref.heldout.k, ref.flip.k], [183, 67, 161, 154]);
  assert.ok(ref.flip.ci[0] > be.flip.ci[1], 'the package\'s own intervention recovers the flip slice with disjoint intervals');

  // the steering vector: the chapter's difference-in-means, all but 1% of it in the b-mass slot at s2
  const d = res.steering.d;
  assert.ok(d[1] > 1.8 && d[1] < 1.9 && Math.abs(d[0]) < 1e-12 && Math.abs(d[2]) < 0.02 && Math.abs(d[3]) < 0.007, JSON.stringify(d));
  assert.ok(Math.abs(res.steering.mean_pos[1] * 2 - d[1]) < 0.001, 'the class means are nearly symmetric: alpha = 0.5 lands on the clean-b mean');
  const cos = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0) / (api.norm(u) * api.norm(v));
  assert.ok(cos(res.directions.s2.b_axis, res.directions.s2.a_axis) > 0.999, 'at s2 the a-axis direction IS almost the b-axis direction (A2: the direction conflates the label with the spurious correlate)');
  assert.ok(cos(res.directions.s1.b_axis, res.directions.s1.a_axis) > 0.99, 'and at s1 the b-axis direction is the a-axis direction read through the 3% leak');

  // ledger 2 (the target): at alpha 0.25 the clamp recovers 100 wrong flip decisions for 14 collateral flips
  const fi = res.ledgers.flip.intervention, hi = res.ledgers.heldout.intervention;
  assert.deepStrictEqual([fi.changed.k, fi.to1, fi.to0, fi.w2r, fi.r2w, fi.acc_after.k], [114, 76, 38, 100, 14, 153], 'the target effect, as the package computes it');
  assert.ok(fi.p_gain < 1e-15 && fi.p_cost > 0.5, 'the recovery is real; the flip-slice collateral is not distinguishable from a fair coin');
  // ledger 1 (in distribution): the tax — 40 right → wrong against 14 wrong → right
  assert.deepStrictEqual([hi.changed.k, hi.to1, hi.to0, hi.w2r, hi.r2w, hi.acc_after.k], [54, 39, 15, 14, 40, 157], 'the in-distribution effect');
  assert.ok(hi.p_cost < 0.01 && hi.p_gain > 0.99, 'the in-distribution cost is real');
  // the controls: the random direction of the same norm reproduces the flip-slice recovery (inside the clamp's Wilson band)
  const band = api.wilson(fi.w2r, fi.changed.n, data.data.organism.z);
  const fr = res.ledgers.flip.random;
  assert.ok(fr.w2r / fr.changed.n >= band[0] && fr.w2r / fr.changed.n <= band[1], `the control recovers ${fr.w2r} against the clamp's ${fi.w2r}, band ${band}`);
  assert.ok(fr.to1 > 0 && fr.to0 > 0, 'but the control\'s flips go BOTH ways — the sign is what the direction adds');
  assert.deepStrictEqual([fi.n1, hi.n1], [134, 127], 'decisions left at 1 after the clamp, per slice');
  // and the in-distribution cost is reproduced too (35 right → wrong against the clamp\'s 40, inside its band)
  const costBand = api.wilson(hi.r2w, hi.changed.n, data.data.organism.z);
  const hr = res.ledgers.heldout.random;
  assert.ok(hr.r2w / hr.changed.n >= costBand[0] && hr.r2w / hr.changed.n <= costBand[1], `the control breaks ${hr.r2w} against the clamp\'s ${hi.r2w}, band ${costBand}`);

  // the dose–response: at alpha >= 0.4 the b-axis clamp saturates the readout — every decision is 1
  const sat = (p) => p.n1 === p.changed.n && p.to0 === 0;
  res.sweep.forEach((p, i) => {
    const a = res.anchors[i];
    if (a >= 0.4 && a > 0) assert.ok(sat(p.heldout.intervention) && sat(p.flip.intervention), `saturated at alpha ${a}`);
    else assert.ok(!sat(p.heldout.intervention) && !sat(p.flip.intervention), `not saturated at alpha ${a}`);
  });
  const full = A.labs.run(ID, { alpha: 1 });
  const fh = full.ledgers.heldout.intervention, ff = full.ledgers.flip.intervention;
  assert.deepStrictEqual([fh.changed.k, fh.to0, fh.r2w, fh.w2r, fh.acc_after.k, ff.changed.k, ff.r2w, ff.w2r, ff.acc_after.k], [97, 0, 88, 9, 104, 104, 31, 73, 109], 'the full difference-in-means: every label-0 example in distribution breaks; the accuracy after is the label base rate');
  assert.strictEqual(fh.acc_after.k, res.label_ones.heldout);
  assert.strictEqual(ff.acc_after.k, res.label_ones.flip);
  assert.ok(fh.p_cost < 1e-15, 'a collateral count a fair coin never produces');
  // at saturation the control saturates too — toward 0, the other way — and recovers fewer than the clamp: the SIGN of the saturation is the direction\'s, and the counts part company
  const fr1 = full.ledgers.flip.random, band1 = api.wilson(ff.w2r, ff.changed.n, data.data.organism.z);
  assert.deepStrictEqual([fr1.n1, fr1.to1, fr1.to0], [0, 0, 96], 'the seed-0 control drives every decision to 0');
  assert.ok(fr1.w2r / fr1.changed.n < band1[0] || fr1.w2r / fr1.changed.n > band1[1], `the control recovers ${fr1.w2r} against the saturated clamp\'s ${ff.w2r} — outside its band ${band1}`);
  assert.deepStrictEqual([full.ledgers.heldout.random.r2w, full.ledgers.heldout.random.n1], [95, 0], 'in distribution the saturating control breaks 95 of the 96 label-0 decisions... and every label-1 one');

  // the a_axis at s2 is the b-axis with a smaller norm, so it saturates one anchor later
  const a1 = A.labs.run(ID, { direction: 'a_axis', alpha: 0.4 });
  assert.ok(!sat(a1.ledgers.heldout.intervention) && sat(a1.sweep[5].heldout.intervention), 'a_axis saturates at 0.5, not at 0.4');
  assert.ok(res.norms.s2.a_axis < res.norms.s2.b_axis && res.norms.s2.a_axis > 1.4);

  // the wrong site: clamping s1 changes NOT ONE decision at any strength, control included — the decision runs through s2
  const s1 = A.labs.run(ID, { site: 's1', alpha: 1 });
  for (const p of s1.sweep) for (const sl of SLICES) for (const arm of ARMS) assert.strictEqual(p[sl][arm].changed.k, 0, `s1 ${sl} ${arm} at alpha ${p.alpha}`);
  assert.ok(s1.norms.s1.b_axis > 0.7 && s1.norms.s1.a_axis > 1, 'the steering vectors at s1 exist — the site simply is not on the decision path');
  // the label knob is the direction, not the seed: the seed moves the control only
  const seeded = A.labs.run(ID, { seed: 2 });
  same(seeded.ledgers.heldout.intervention, res.ledgers.heldout.intervention, 'the intervention does not depend on the control seed');
  assert.notStrictEqual(JSON.stringify(seeded.ledgers.heldout.random), JSON.stringify(res.ledgers.heldout.random), 'the control does');
});

test('P06: a bad parameter is reported, never thrown; a value between the anchors is computed, not looked up', () => {
  const { A, data } = lab(ID);
  const api = A.labs.def(ID).api;
  assert.match(A.labs.run(ID, { alpha: 1.5 }).error, /alpha must be between 0 and 1 \(got 1\.5\)/);
  assert.match(A.labs.run(ID, { alpha: -0.1 }).error, /alpha must be between 0 and 1 \(got -0\.1\)/);
  assert.match(A.labs.run(ID, { alpha: 'half' }).error, /alpha must be a number \(got half\)/);
  assert.match(A.labs.run(ID, { direction: 'c_axis' }).error, /unknown direction c_axis \(b_axis, a_axis\)/);
  assert.match(A.labs.run(ID, { site: 's3' }).error, /unknown site s3 \(s2, s1\)/);
  assert.match(A.labs.run(ID, { site: 's0' }).error, /unknown site s0 \(s2, s1\)/, 'the embedding and the mixer are not clampable here');
  assert.match(A.labs.run(ID, { seed: 3 }).error, /seed must be between 0 and 2 \(got 3\)/);
  assert.match(A.labs.run(ID, { seed: 1.5 }).error, /seed must be an integer \(got 1\.5\)/);
  assert.match(A.labs.run(ID, { seed: 'two' }).error, /seed must be an integer \(got two\)/);
  assert.ok(A.labs.run('no-such-lab').error, 'an unknown lab reports, never throws');
  assert.strictEqual(A.labs.has(ID), true);
  assert.ok(A.labs.ids().includes(ID));
  // the knob rules themselves
  assert.strictEqual(api.bounded(0.5, 'alpha', 0, 1, 0.25), 0.5);
  assert.strictEqual(api.bounded(undefined, 'alpha', 0, 1, 0.25), 0.25, 'an absent knob takes the default');
  assert.throws(() => api.integer(2.5, 'seed', 0, 2, 0), /seed must be an integer/);
  assert.throws(() => api.oneOf('s3', 'site', ['s2', 's1'], 's2'), /unknown site s3 \(s2, s1\)/);
  assert.strictEqual(api.oneOf('', 'site', ['s2', 's1'], 's2'), 's2');
  // the number input's stepper produces 0.30000000000000004 for "0.3": it is the anchor, and the sweep row is the ledger
  const stepped = A.labs.run(ID, { alpha: 0.1 + 0.2 });
  assert.ok(!stepped.error, stepped.error);
  assert.strictEqual(stepped.alpha, 0.3, 'snapped to the anchor');
  same(stepped.ledgers.heldout.intervention, cfg(data.data.expected, 's2', 'b_axis', 0, 0.3).heldout.intervention, 'and it is the anchor\'s expected value');
  const row = stepped.sweep.find((p) => p.alpha === stepped.alpha);
  assert.ok(row, 'the sweep reuses the run at its own anchor');
  same(row.heldout.intervention, stepped.ledgers.heldout.intervention, 'the sweep row and the ledger are one computation');
  // alpha 0.25 is off the anchors: it has no sweep row and no expected value — the ledger is computed, and sits between its neighbours
  const mid = A.labs.run(ID, { alpha: 0.25 });
  assert.ok(mid.sweep.every((p) => p.alpha !== 0.25));
  assert.deepStrictEqual(
    [0.2, 0.25, 0.3].map((a) => A.labs.run(ID, { alpha: a }).ledgers.heldout.intervention.changed.k),
    [48, 54, 56],
    'a value between the anchors is computed, not looked up',
  );
  assert.strictEqual(mid.sweep.length, 8);
  assert.deepStrictEqual(mid.anchors, [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.75, 1], 'the anchors are the generator\'s');
});

test('P06: alpha = 0 is the identity control; the clamp is a constant vector of the control\'s norm; the instruments as the package pins them', () => {
  const { A, data } = lab(ID);
  const api = A.labs.def(ID).api;
  const org = data.data.organism;
  // alpha = 0: no patch — both arms leave every decision, accuracy after = before, p = 1
  const zero = A.labs.run(ID, { alpha: 0 });
  assert.ok(!zero.error, zero.error);
  for (const sl of SLICES) for (const arm of ARMS) {
    const a = zero.ledgers[sl][arm];
    assert.deepStrictEqual([a.changed.k, a.to1, a.to0, a.r2w, a.w2r, a.p_cost, a.p_gain], [0, 0, 0, 0, 0, 1, 1], `${sl} ${arm}`);
    same(a.acc_after, zero.before[sl], `${sl} ${arm}: accuracy after the identity is the accuracy before`);
    same(a, zero.ledgers[sl].identity, 'the identity arm is the same object by value');
  }
  assert.strictEqual(zero.steering.vector, null);
  assert.strictEqual(zero.steering.random_vector, null);
  same(zero.ledgers.heldout.intervention, cfg(data.data.expected, 's2', 'b_axis', 0, 0).heldout.intervention, 'and it is what the generator computed at alpha 0.00');

  // the matched-norm control: alpha * ‖d‖ * a unit vector — the same norm as the clamp, at every alpha
  for (const alpha of [0.1, 0.25, 0.75, 1]) {
    const r = A.labs.run(ID, { alpha, seed: 1, direction: 'a_axis' });
    assert.ok(!r.error, r.error);
    assert.ok(Math.abs(r.steering.random_norm - alpha * r.steering.norm) < 1e-9, `norm of the control = alpha * ‖d‖ at ${alpha}`);
    assert.ok(Math.abs(api.norm(r.steering.vector) - alpha * r.steering.norm) < 1e-9, 'the clamp vector too');
    const u = data.data.random_units.s2['1'];
    assert.ok(Math.abs(api.norm(u) - 1) < 1e-12, 'the shipped control direction is a unit vector');
    r.steering.random_vector.forEach((v, j) => assert.ok(Math.abs(v - alpha * r.steering.norm * u[j]) < 1e-15, 'the control is alpha * ‖d‖ * unit, component by component'));
    r.steering.vector.forEach((v, j) => assert.strictEqual(v, alpha * r.directions.s2.a_axis[j], 'the clamp is alpha * d, component by component'));
  }

  // forward's patch semantics, as the package defines it (values leave the vm realm: compare by value, never by prototype)
  const x = [1.3, 1.0, 0.4];
  const base = api.forward(org, x), ablated = api.forward(org, x, null, true);
  assert.strictEqual(base.s0[0], ablated.s0[0], 'a untouched');
  assert.strictEqual(ablated.s0[1], 0, 'b neutralized at the embedding');
  assert.strictEqual(base.s0[2], ablated.s0[2], 'topic untouched');
  const donor = [0.5, -0.5, 0.25, 0.1];
  const patched = api.forward(org, x, ['s2', donor]);
  same(patched.s2, donor, 'the clamp landed: the site IS the constant');
  same(patched.s0, base.s0, 'upstream untouched');
  same(patched.s1, base.s1);
  assert.notStrictEqual(JSON.stringify(patched.s3), JSON.stringify(base.s3), 'downstream moved');
  same(api.forward(org, x, ['s1', donor]).s2, base.s2, 'a clamp at s1 leaves s2 alone — and s2 is where the decision is made');

  // the ledger on a toy: four examples, one recovery, one collateral
  const toy = api.ledger(org.z, [0, 1, 1, 0], [1, 1, 0, 0], [[0, 1, 0, 0], [0, 1, 0, 1], [0, 1, 0, 0], [0, -1, 0, 1]]);
  assert.deepStrictEqual([toy.changed.k, toy.changed.n, toy.to1, toy.to0, toy.r2w, toy.w2r, toy.n1, toy.acc_after.k], [2, 4, 1, 1, 1, 1, 2, 2]);
  assert.deepStrictEqual([toy.p_cost, toy.p_gain], [0.75, 0.75], 'P[X >= 1] under Bin(2, 1/2) on each count');
  // the exact test and Wilson as the package's own tests pin them
  assert.strictEqual(api.exactBinom(8, 8), 0.00390625);            // P[X >= 8] under Bin(8, 1/2) = 1/256
  assert.strictEqual(api.exactBinom(0, 0), 1);
  const [lo, hi] = api.wilson(46, 200, org.z);                    // api.wilson returns a vm-realm array: destructure it
  assert.ok(Math.abs(lo - 0.1771) < 5e-4 && Math.abs(hi - 0.2931) < 5e-4);
  same(api.wilson(0, 0), [0, 1]);
  // the difference-in-means is the chapter's: mean(+) − mean(−), on the training slice's clean forward passes
  const held = data.data.slices.train;
  const dr = api.direction(org, held, 's2', 'b_axis');
  dr.d.forEach((v, j) => assert.strictEqual(v, dr.pos[j] - dr.neg[j]));
  same(dr.d, data.data.expected.directions.s2.b_axis, 'bit for bit the generator\'s, through the same forward');
  // Python's format(x, '.3f') as the siblings reproduce it
  assert.strictEqual(api.fmt3(0.2735), '0.274');
  assert.strictEqual(api.fmt3(0.2725), '0.273', 'the double sits above the tie, as CPython sees it');
  assert.strictEqual(api.fmt3(0.3125), '0.312', 'an exact tie (an odd multiple of 1/16) goes to even, as CPython rounds — toFixed would say 0.313');
  assert.strictEqual(api.fmt3(0.1875), '0.188');
  assert.strictEqual(api.fmt1e(1.74e-17), '1.7e-17');
});
