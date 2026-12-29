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

const ID = 'causal-patching';
const ALPHAS = [0, 0.25, 0.5, 0.75, 1];        // the sweep anchors (build_academy_data keys them "0.00" … "1.00")
const key = (a) => a.toFixed(2);
const CONTRASTS = ['label_flip', 'b_flip'];
const SITES = ['s0', 's1', 's2', 's3'];
const kn = (c) => `${c.k}/${c.n}`;

test('P06 causal-patching: every count, rate, interval, p-value and fitted weight equals what the Python package computed', () => {
  const { A, data } = lab(ID);
  const exp = data.data.expected;
  const api = A.labs.def(ID).api;
  assert.strictEqual(A.labs.def(ID).project, 'P06');
  same(api.ALPHAS, ALPHAS, 'the sweep anchors are the generator\'s');

  // the restoration grid at every (contrast, alpha) the generator covers —
  // all four sites, both forms, Wilson, exact p and Holm p — through the public run()
  for (const contrast of CONTRASTS) {
    for (const alpha of ALPHAS) {
      const res = A.labs.run(ID, { contrast, alpha, site: 's2' });
      assert.ok(!res.error, res.error);
      same(res.grid, exp.grid[contrast][key(alpha)], `${contrast} grid at alpha ${alpha}`);
      res.sweep.forEach((p, i) => {
        assert.strictEqual(p.alpha, ALPHAS[i]);
        same(p.stats, exp.grid[contrast][key(ALPHAS[i])], `${contrast} sweep anchor ${ALPHAS[i]}`);
      });
      assert.strictEqual(res.sweep.length, ALPHAS.length);
    }
  }
  // the site knob selects the detail view only: every site, same grid
  for (const site of SITES) {
    const res = A.labs.run(ID, { contrast: 'label_flip', alpha: 1, site });
    same(res.grid, exp.grid.label_flip['1.00'], `site ${site}`);
    assert.strictEqual(res.site, site);
    assert.strictEqual(res.trace.length, res.grid[site].n, 'one trace row per discordant pair');
  }

  // the rest of the audit: the refitted readout, the probes, the two-sided ledger,
  // the McNemar pair and the label-flip controls
  const res = A.labs.run(ID, { contrast: 'label_flip', alpha: 1, site: 's2' });
  same(res.readout, exp.readout, 'the readout the port refits by Newton\'s method (6 places)');
  same(res.probes, exp.probes, 'the s1 and s2 probes');
  same(res.agreement, exp.agreement, 'the sign-agreement rates per slice');
  same(res.ledger, exp.ledger, 'the two-sided ledger with its Wilson intervals and the paired McNemar count and exact p');
  same(res.controls, exp.controls, 'the random-patch and matched-magnitude controls');
  same(res.controlRows.map((q) => q.i), res.trace.map((r) => r.i), 'the controls run over the grid\'s discordant pairs, in order');
  // the b-isolate contrast has no controls: the package runs _controls for label_flip only
  const bf = A.labs.run(ID, { contrast: 'b_flip', alpha: 1, site: 's2' });
  assert.strictEqual(bf.controls, null);
  assert.strictEqual(bf.controlRows, undefined);
  same(bf.readout, exp.readout);
  same(bf.ledger, exp.ledger);

  // the instruments: the exact test and Holm on the package's own self-test values
  for (const [k, n, p] of exp.instrument.exact_binom) assert.strictEqual(api.exactBinom(k, n), p, `exact binom ${k}/${n}`);
  same(api.holm(exp.instrument.holm.in), exp.instrument.holm.out, 'Holm on the package\'s test vector');
  // the float artefact the package carries is reproduced, not tidied
  assert.notStrictEqual(exp.grid.label_flip['1.00'].s1.pRaw, 1);
  assert.strictEqual(res.grid.s1.pRaw, exp.grid.label_flip['1.00'].s1.pRaw);
});

test('P06: the defaults reproduce the README\'s pinned headline — and the headline is "restoration is not information"', () => {
  const { A, data } = lab(ID);
  const P = data.data.expected.printed;
  const api = A.labs.def(ID).api;
  const f3 = api.fmt3, e1 = api.fmt1e;
  const res = A.labs.run(ID, {});                     // the defaults: label-flip, alpha 1, s2
  assert.ok(!res.error, res.error);
  const [w0, w1] = res.readout.w;
  assert.strictEqual(`w_a = ${f3(w0)} ${res.readout.shortcut ? '<' : '>='} w_b = ${f3(w1)}`, P.readout);
  assert.strictEqual(`s1 (core) ${f3(res.probes.s1)} vs s2 (spurious) ${f3(res.probes.s2)}`, P.probes);
  const c1 = res.grid;
  assert.strictEqual(
    `s1 (core site) ${kn(c1.s1)} restored, gap-R only ${f3(c1.s1.gapR)}; s2 ${kn(c1.s2)} restored, gap-R ${f3(c1.s2.gapR)}, Holm p ≈ ${e1(c1.s2.pHolm)}`,
    P.c1,
  );
  const r2 = A.labs.run(ID, { contrast: 'b_flip' });
  assert.strictEqual(`s2 ${kn(r2.grid.s2)}, gap-R ${f3(r2.grid.s2.gapR)}; s1 ${kn(r2.grid.s1)}, gap-R ${f3(r2.grid.s1.gapR)}`, P.c2);
  const rc = res.controls.random, mc = res.controls.matched;
  assert.strictEqual(`s1: ${kn(rc.s1)} random and ${kn(mc.s1)} matched; s2: ${kn(rc.s2)} random and ${kn(mc.s2)} matched`, P.controls);
  const L = res.ledger;
  assert.strictEqual(`${f3(L.flip.with_b.rate)} [${f3(L.flip.with_b.ci[0])}, ${f3(L.flip.with_b.ci[1])}]`, P.flip);
  assert.strictEqual(
    `${f3(L.flip.ablated.rate)} [${f3(L.flip.ablated.ci[0])}, ${f3(L.flip.ablated.ci[1])}]; paired McNemar ${L.mcnemar.b} vs ${L.mcnemar.c}, exact p = ${e1(L.mcnemar.p)}`,
    P.flip_ablated,
  );
  assert.strictEqual(`${f3(L.heldout.ablated.rate)} vs ${f3(L.heldout.with_b.rate)} with b`, P.id);

  // the structure of the headline, as the README states it
  assert.deepStrictEqual([c1.s1.k, c1.s1.n, c1.s2.k, c1.s2.n], [0, 166, 166, 166], 'restoring the TRUE channel restores nothing; restoring the shortcut restores every decision');
  assert.ok(c1.s1.gapR > 0.19 && c1.s1.gapR < 0.2, 'the core site moves the logit gap by about a fifth, and no decision returns');
  assert.ok(c1.s2.gapR < c1.s2.rate, 'gap form (0.806) and decision form (1.000) differ at s2');
  assert.strictEqual(c1.s0.rate, 1); assert.strictEqual(c1.s3.rate, 1); // the trivial band
  assert.strictEqual(c1.s2.pHolm, 4 * c1.s2.pRaw, 'Holm: the smallest p scaled by the four sites');
  assert.ok(c1.s2.rate > rc.s2.ci[1] && c1.s2.rate > mc.s2.ci[1], 'the s2 clean-donor patch sits outside both its control bands');
  assert.ok(rc.s1.k === 0 && mc.s1.k <= 1, 'nothing restores at the core site, clean donor included');
  assert.ok(L.flip.ablated.ci[0] > L.flip.with_b.ci[1], 'disjoint intervals on the flip slice');
  assert.deepStrictEqual([L.mcnemar.b, L.mcnemar.c], [102, 15]);
  assert.ok(L.heldout.with_b.k > L.heldout.ablated.k, 'in distribution the b channel helps — the two-sided ledger');
  assert.deepStrictEqual([r2.grid.s2.k, r2.grid.s2.n, r2.grid.s1.k, r2.grid.s1.n], [200, 200, 0, 200], 'b-isolate: the window sits exactly at s2');
  assert.strictEqual(res.readout.shortcut, true);
});

test('P06: a bad parameter is reported, never thrown; the alpha knob interpolates as declared', () => {
  const { A } = lab(ID);
  const api = A.labs.def(ID).api;
  assert.match(A.labs.run(ID, { alpha: 1.5 }).error, /alpha must be between 0 and 1/);
  assert.match(A.labs.run(ID, { alpha: -0.1 }).error, /alpha must be between 0 and 1/);
  assert.match(A.labs.run(ID, { alpha: 'half' }).error, /alpha must be a number/);
  assert.match(A.labs.run(ID, { contrast: 'noise' }).error, /unknown contrast noise \(label_flip, b_flip\)/);
  assert.match(A.labs.run(ID, { site: 's9' }).error, /unknown site s9 \(s0, s1, s2, s3\)/);
  assert.ok(A.labs.run('no-such-lab').error, 'an unknown lab reports, never throws');
  assert.strictEqual(A.labs.has(ID), true);
  assert.ok(A.labs.ids().includes(ID));

  // a value between the anchors is computed, not looked up, and sits between its neighbours
  const at = (a) => A.labs.run(ID, { alpha: a }).grid.s3.k;
  assert.ok(at(0.5) <= at(0.6) && at(0.6) <= at(0.75), 's3 restoration is monotone in alpha');

  // donorAt: 1 is the clean activation itself (the package's patch), 0 the corrupted one
  const clean = [0.1, 0.2, 0.3, 0.4], corr = [-0.3, 0.1, -0.1, 0.2];
  same(api.donorAt('s3', { s3: clean }, { s3: corr }, 1), clean);
  same(api.donorAt('s3', { s3: clean }, { s3: corr }, 0), corr);
  const half = api.donorAt('s3', { s3: clean }, { s3: corr }, 0.5);
  half.forEach((v, j) => assert.ok((v - corr[j]) * (v - clean[j]) < 0, 'the convex combination lies between its ends'));
});

test('P06: alpha = 0 is no patch; s3 is the readout\'s own input, so its dose-response follows the analytic threshold', () => {
  const { A, data } = lab(ID);
  const api = A.labs.def(ID).api;
  // alpha = 0: the donor is the corrupted activation — nothing restored anywhere, gap form 0
  const zero = A.labs.run(ID, { alpha: 0 });
  for (const s of SITES) assert.deepStrictEqual([zero.grid[s].k, zero.grid[s].n, zero.grid[s].gapR], [0, 166, 0], s);
  assert.deepStrictEqual(SITES.map((s) => zero.grid[s].pHolm), [1, 1, 1, 1]);
  // s3: the logit is linear in the donor, z(α) = z_corr + α·gap, so a pair is
  // restored exactly when α > −z_corr/gap — the trivial band as arithmetic
  const full = A.labs.run(ID, { contrast: 'b_flip', alpha: 1, site: 's3' });
  const thresholds = full.trace.map((r) => -r.zCorr / r.gap);
  full.sweep.forEach((p) => assert.strictEqual(p.stats.s3.k, thresholds.filter((t) => t < p.alpha).length, `s3 restored at alpha ${p.alpha}`));
  assert.ok(thresholds.every((t) => t > 0 && t <= 1), 'every threshold lies in (0, 1] — the full patch restores all, no patch none');
  // the exact test and Wilson as the package's own tests pin them
  assert.strictEqual(api.exactBinom(8, 8), 0.00390625);            // P[X >= 8] under Bin(8, 1/2) = 1/256
  assert.strictEqual(api.exactBinom(0, 0), 1);
  assert.ok(api.exactBinom(0, 166) < 1 && api.exactBinom(0, 166) > 0.999999); // 0.9999999999999999: the artefact is the package's
  const [lo, hi] = api.wilson(46, 200, 1.96);   // api.wilson returns a vm-realm array: destructure it
  assert.ok(Math.abs(lo - 0.1771) < 5e-4 && Math.abs(hi - 0.2931) < 5e-4);
  same(api.wilson(0, 0), [0, 1]);
  // forward semantics, as tests/test_patch_audit.py pins them (values leave the vm
  // realm: compare by value, never by prototype)
  const org = data.data.organism, x = [1.3, 1.0, 0.4];
  const base = api.forward(org, x), ablated = api.forward(org, x, null, true);
  assert.strictEqual(base.s0[0], ablated.s0[0], 'a untouched');
  assert.strictEqual(ablated.s0[1], 0, 'b neutralized at the embedding');
  assert.strictEqual(base.s0[2], ablated.s0[2], 'topic untouched');
  const donor = [0.5, -0.5, 0.25, 0.1];
  const patched = api.forward(org, x, ['s2', donor]);
  same(patched.s2, donor, 'the patch landed');
  same(patched.s0, base.s0, 'upstream untouched');
  same(patched.s1, base.s1);
  // the topic-matched control baked into both contrasts
  const e = data.data.slices.heldout[0];
  same(api.corrupt(e, 0, 'b_flip', data.data), [e[0], -e[1], e[2], e[3]]);
  const c = api.corrupt(e, 0, 'label_flip', data.data);
  assert.strictEqual(c[2], e[2]); assert.strictEqual(c[3], e[3]);
  same(c, data.data.corrupted.label_flip[0].concat([e[2], e[3]]), 'the shipped corruption is what corrupt() produced');
  assert.throws(() => api.corrupt(e, 0, 'noise', data.data), /unknown contrast/);
});
