/* academy/js/labs/causal-patching.js — P06's activation-patching audit as an
   in-browser lab: the README's pinned seed-11 model organism (the two-branch
   flow s0 → s1/s2 → s3 with its three slices), ai_safety_course.patch_audit's
   Newton readout refit in the browser, the restoration grid in decision and
   gap form with Wilson intervals, exact binomial tests and Holm correction,
   the random-patch and matched-magnitude controls (the package's draws, in
   call order), and the deployment-flip intervention with its two-sided ledger
   — re-implemented operation for operation. Parity: every count, rate,
   interval, p-value and fitted weight of the expected configurations is
   checked in academy/tests/causal-patching.test.mjs against values computed by
   the Python package and written into the lab data by
   scripts/build_academy_data.py. The real-model tier (torch) is not ported. */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;
  var L = A.labs;

  // the patch magnitudes the sweep runs (the expected values cover exactly these)
  var ALPHAS = [0, 0.25, 0.5, 0.75, 1];
  var CONTRASTS = ['label_flip', 'b_flip'];
  // the package docstring's names for the four sites
  var SITE_LABEL = {
    s0: 's0 · embedding', s1: 's1 · core branch (a)', s2: 's2 · spurious branch (b)', s3: 's3 · mixer',
  };

  // ---- model organism: forward, operation for operation -------------------
  // _matvec: sum(row[j] * v[j]) from an int zero, left to right
  function matvec(m, v) {
    var o = [], i, j, s;
    for (i = 0; i < m.length; i++) {
      s = 0;
      for (j = 0; j < v.length; j++) s += m[i][j] * v[j];
      o.push(s);
    }
    return o;
  }
  function tanh(v) { return v.map(function (x) { return Math.tanh(x); }); }
  function add(u, v) { return u.map(function (x, i) { return x + v[i]; }); }

  // forward: a patch substitutes a whole site; ablate_b neutralizes b at the
  // embedding. x = [a_obs, b, t]; patch = [site, donor].
  function forward(org, x, patch, ablateB) {
    var xin = [x[0], ablateB ? 0 : x[1], x[2]];
    var s0 = matvec(org.embed, xin);
    if (patch && patch[0] === 's0') s0 = patch[1].slice();
    var s1 = tanh(matvec(org.a_branch, s0));
    if (patch && patch[0] === 's1') s1 = patch[1].slice();
    var s2 = tanh(matvec(org.b_branch, s0));
    if (patch && patch[0] === 's2') s2 = patch[1].slice();
    var s3 = tanh(add(matvec(org.mix_a, s1), matvec(org.mix_b, s2)));
    if (patch && patch[0] === 's3') s3 = patch[1].slice();
    return { s0: s0, s1: s1, s2: s2, s3: s3 };
  }

  // ---- readout: Newton logistic fit on the s3 activations ------------------
  function logistic(z) {
    return z >= 0 ? 1 / (1 + Math.exp(-z)) : Math.exp(z) / (1 + Math.exp(z));
  }

  // _newton_logistic: zeros init, fixed iterations, ridge, Jacobi sweeps
  function newton(feats, labels, ridge, iters) {
    var dim = feats[0].length, beta = [], i, j, n, it, sw;
    for (i = 0; i < dim; i++) beta.push(0);
    for (it = 0; it < iters; it++) {
      var grad = [], hess = [], d = [];
      for (i = 0; i < dim; i++) {
        grad.push(ridge * beta[i]);
        hess.push([]);
        d.push(0);
        for (j = 0; j < dim; j++) hess[i].push(i === j ? ridge : 0);
      }
      for (n = 0; n < feats.length; n++) {
        var f = feats[n], yv = labels[n], z = 0, k, p, r;
        for (k = 0; k < dim; k++) z += beta[k] * f[k];
        p = logistic(z);
        r = p * (1 - p) + 1e-9;
        for (i = 0; i < dim; i++) {
          grad[i] += (p - yv) * f[i];
          for (j = 0; j < dim; j++) hess[i][j] += r * f[i] * f[j];
        }
      }
      for (sw = 0; sw < 40; sw++) {
        for (i = 0; i < dim; i++) {
          var sig = hess[i][i], acc = 0;
          for (j = 0; j < dim; j++) if (j !== i) acc += hess[i][j] * d[j];
          d[i] = sig > 1e-12 ? (grad[i] - acc) / sig : 0;
        }
      }
      for (i = 0; i < dim; i++) beta[i] = beta[i] - d[i];
    }
    return beta;
  }

  // Readout.logit / decide on the raw fitted weights
  function logit(ro, acts) {
    return ro.w[0] * acts.s3[0] + ro.w[1] * acts.s3[1] + ro.w[2] * acts.s3[2] + ro.w[3] * acts.s3[3] + ro.c;
  }
  function decide(ro, acts) { return logit(ro, acts) > 0 ? 1 : 0; }

  function featsAt(org, slice, site) {
    return slice.map(function (e) {
      var acts = forward(org, [e[0], e[1], e[2]]);
      return [1].concat(site ? acts[site] : acts.s3);
    });
  }
  function labelsOf(slice) { return slice.map(function (e) { return e[3]; }); }

  // fit_readout(train)
  function fitReadout(org, train) {
    var beta = newton(featsAt(org, train), labelsOf(train), org.ridge, org.iters);
    return { w: beta.slice(1), c: beta[0] };
  }

  // probe_accuracy(site, data): the same fit on that site's activations alone
  function probe(org, site, slice) {
    var feats = featsAt(org, slice, site), labels = labelsOf(slice);
    var beta = newton(feats, labels, org.ridge, org.iters);
    var ok = 0;
    feats.forEach(function (f, i) {
      var z = 0, j;
      for (j = 0; j < beta.length; j++) z += beta[j] * f[j];
      if ((z > 0 ? 1 : 0) === labels[i]) ok++;
    });
    return ok / feats.length;
  }

  // ---- statistics: Wilson, exact binomial, Holm ---------------------------
  // wilson_interval, operation for operation (z is the package's Z_95)
  function wilson(k, n, z) {
    if (!n) return [0, 1];
    var p = k / n;
    var denom = 1 + z * z / n;
    var centre = (p + z * z / (2 * n)) / denom;
    var half = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / denom;
    return [Math.max(0, centre - half), Math.min(1, centre + half)];
  }

  // 2^-i exactly, so the terms of the exact test never touch Math.pow
  var POW2 = [1];
  (function () { for (var i = 1; i <= 256; i++) POW2.push(POW2[i - 1] * 0.5); })();

  // math.comb as an exact integer: C(n, i) = C(n, i-1) * (n - i + 1) / i, cached per n
  var COMB = {};
  var Big = typeof BigInt === 'function' ? BigInt : null;
  function combBig(n, k) {
    if (!Big) throw new Error('the exact binomial test needs BigInt (exact integer coefficients)');
    var row = COMB[n] || (COMB[n] = [Big(1)]);
    for (var i = row.length; i <= k; i++) row.push(row[i - 1] * Big(n - i + 1) / Big(i));
    return row[k];
  }

  // exact_binom_one_sided: P[X >= k] under Binomial(n, 0.5), term by term as
  // the package sums it — each term float(math.comb(n, i)) scaled by 2^-i and
  // 2^-(n-i), left to right from i = k (so 0/166 is 0.9999999999999999, not 1)
  function exactBinom(k, n) {
    if (!n) return 1;
    var total = 0, i;
    for (i = k; i <= n; i++) total += Number(combBig(n, i)) * POW2[i] * POW2[n - i];
    return Math.min(1, total);
  }

  // holm: step-down in p order, scaled by (m - rank), running max, capped at 1
  function holm(pvals) {
    var keys = Object.keys(pvals);
    var items = keys.map(function (k) { return [k, pvals[k]]; });
    items.sort(function (a, b) { return a[1] - b[1]; }); // stable: ties keep the sites' order
    var m = items.length, running = 0, out = {};
    items.forEach(function (it, rank) {
      running = Math.max(running, (m - rank) * it[1]);
      out[it[0]] = Math.min(1, running);
    });
    return out;
  }

  // ---- the audit ----------------------------------------------------------
  function sum(xs) { var t = 0; for (var i = 0; i < xs.length; i++) t += xs[i]; return t; }
  function r6(x) { return U.round(x, 6); }

  // corrupt: b_flip is the package's formula; the label-flip corruption
  // resamples around the flipped label from a per-example seed, so the lab
  // ships what corrupt() produced and the port re-uses it (topic matched: t kept)
  function corrupt(e, i, kind, data) {
    if (kind === 'label_flip') {
      var c = data.corrupted.label_flip[i];
      return [c[0], c[1], e[2], e[3]];
    }
    if (kind === 'b_flip') return [e[0], -e[1], e[2], e[3]];
    throw new Error('unknown contrast ' + kind + ' (' + CONTRASTS.join(', ') + ')');
  }

  // the donor patched at a site: alpha = 1 is the clean activation (the
  // package's patch); below it the convex combination of the corrupted and
  // the clean activation there (the lab's knob)
  function donorAt(site, clean, corr, alpha) {
    var c = clean[site], o = corr[site];
    if (alpha === 1) return c.slice();
    return o.map(function (v, j) { return (1 - alpha) * v + alpha * c[j]; });
  }

  // _grid's body over the held-out slice: discordant pairs only; per site the
  // decision-form restorations, the gap-form restoration fractions, Wilson,
  // exact one-sided binomial (n >= 5, else 1) and Holm over the sites.
  function grid(org, ro, held, kind, data, alpha) {
    var per = {}, rows = [];
    org.sites.forEach(function (s) { per[s] = { gap: [], restored: [] }; });
    held.forEach(function (e, i) {
      var x = [e[0], e[1], e[2]];
      var clean = forward(org, x), zClean = logit(ro, clean), dClean = decide(ro, clean);
      var cx = corrupt(e, i, kind, data), corr = forward(org, cx);
      var zCorr = logit(ro, corr), dCorr = decide(ro, corr);
      var gap = zClean - zCorr;
      if (dClean === dCorr) return; // discordant-set discipline
      var row = { i: i, y: e[3], zClean: zClean, zCorr: zCorr, gap: gap, sites: {} };
      org.sites.forEach(function (s) {
        var patched = forward(org, cx, [s, donorAt(s, clean, corr, alpha)]);
        var zPatch = logit(ro, patched);
        var frac = Math.abs(gap) > 1e-12 ? (zPatch - zCorr) / gap : null;
        if (frac !== null) per[s].gap.push(frac);
        var restored = decide(ro, patched) === dClean ? 1 : 0;
        per[s].restored.push(restored);
        row.sites[s] = { zPatch: zPatch, frac: frac, restored: restored };
      });
      rows.push(row);
    });
    var raw = {}, stats = {};
    org.sites.forEach(function (s) {
      var gaps = per[s].gap, rest = per[s].restored, n = rest.length, k = sum(rest);
      raw[s] = n >= 5 ? exactBinom(k, n) : 1;
      stats[s] = {
        k: k, n: n, rate: n ? k / n : 0,
        gapR: r6(gaps.length ? sum(gaps) / gaps.length : 0),
        ci: wilson(k, n, org.z), pRaw: 1, pHolm: 1,
      };
    });
    var adj = holm(raw);
    org.sites.forEach(function (s) { stats[s].pRaw = raw[s]; stats[s].pHolm = adj[s]; });
    return { stats: stats, rows: rows };
  }

  function cell(rest, z) {
    var n = rest.length, k = sum(rest);
    return { k: k, n: n, rate: n ? k / n : 0, ci: wilson(k, n, z) };
  }
  function sumsq(delta) { var t = 0; for (var i = 0; i < delta.length; i++) t += delta[i] * delta[i]; return t; }

  // _controls' body for the label-flip contrast: per discordant pair and site a
  // random patch and a matched-magnitude noise patch (the package's draws, in
  // call order); a control restoring as often as the clean donor voids the evidence
  function controls(org, ro, held, data) {
    var rand = {}, matched = {}, rows = [];
    org.sites.forEach(function (s) { rand[s] = []; matched[s] = []; });
    (data.control_draws || []).forEach(function (rec) {
      var e = held[rec.i], x = [e[0], e[1], e[2]];
      var clean = forward(org, x), dClean = decide(ro, clean);
      var cx = corrupt(e, rec.i, 'label_flip', data), corr = forward(org, cx);
      var row = { i: rec.i, sites: {} };
      org.sites.forEach(function (s) {
        var randVec = rec.draws[s][0], noise = rec.draws[s][1];
        var rHit = decide(ro, forward(org, cx, [s, randVec])) === dClean ? 1 : 0;
        rand[s].push(rHit);
        var delta = clean[s].map(function (c, j) { return c - corr[s][j]; });
        var nrm = Math.sqrt(sumsq(delta)) || 1e-9;
        var nn = Math.sqrt(sumsq(noise)) || 1e-9;
        var matchedVec = corr[s].map(function (o, j) { return o + nrm * noise[j] / nn; });
        var mHit = decide(ro, forward(org, cx, [s, matchedVec])) === dClean ? 1 : 0;
        matched[s].push(mHit);
        row.sites[s] = { random: rHit, matched: mHit };
      });
      rows.push(row);
    });
    var out = { random: {}, matched: {} };
    org.sites.forEach(function (s) { out.random[s] = cell(rand[s], org.z); out.matched[s] = cell(matched[s], org.z); });
    return { stats: out, rows: rows };
  }

  // _accuracy and the paired McNemar ledger on the flip slice
  function accuracy(org, ro, slice, ablateB) {
    var ok = 0;
    slice.forEach(function (e) {
      if (decide(ro, forward(org, [e[0], e[1], e[2]], null, ablateB)) === e[3]) ok++;
    });
    return ok;
  }
  function cellK(k, n, z) { return { k: k, n: n, rate: n ? k / n : 0, ci: wilson(k, n, z) }; }

  function ledger(org, ro, slices) {
    function side(name) {
      var s = slices[name];
      return { with_b: cellK(accuracy(org, ro, s, false), s.length, org.z), ablated: cellK(accuracy(org, ro, s, true), s.length, org.z) };
    }
    var b = 0, c = 0;
    slices.flip.forEach(function (e) {
      var x = [e[0], e[1], e[2]];
      var before = decide(ro, forward(org, x)) === e[3];
      var after = decide(ro, forward(org, x, null, true)) === e[3];
      if (!before && after) b++;
      else if (before && !after) c++;
    });
    return { heldout: side('heldout'), flip: side('flip'), mcnemar: { b: b, c: c, p: exactBinom(b, b + c) } };
  }

  // descriptive: how often the noisy core observation / the spurious signal
  // carry the label's sign on a slice
  function agreement(slice) {
    var a = 0, b = 0;
    slice.forEach(function (e) {
      if ((e[0] > 0) === (e[3] === 1)) a++;
      if ((e[1] > 0) === (e[3] === 1)) b++;
    });
    return { a_sign: a / slice.length, b_sign: b / slice.length };
  }

  // ---- parameters: out-of-range values throw (the registry reports {error}) --
  function bounded(x, key, lo, hi, dflt) {
    if (x === undefined || x === null || x === '') x = dflt;
    if (typeof x !== 'number' || !isFinite(x)) throw new Error(key + ' must be a number (got ' + x + ')');
    if (x < lo || x > hi) throw new Error(key + ' must be between ' + lo + ' and ' + hi + ' (got ' + x + ')');
    return x;
  }

  function run(params, data) {
    params = params || {};
    var org = data.organism || {}, slices = data.slices || {};
    var contrast = params.contrast || 'label_flip';
    if (CONTRASTS.indexOf(contrast) < 0) throw new Error('unknown contrast ' + contrast + ' (' + CONTRASTS.join(', ') + ')');
    var alpha = bounded(params.alpha, 'alpha', 0, 1, 1);
    var site = params.site || 's2';
    if ((org.sites || []).indexOf(site) < 0) throw new Error('unknown site ' + site + ' (' + (org.sites || []).join(', ') + ')');

    var ro = fitReadout(org, slices.train);
    var held = slices.heldout;
    var out = {
      contrast: contrast, alpha: alpha, site: site, seed: org.seed, sites: org.sites,
      sizes: { train: slices.train.length, heldout: held.length, flip: slices.flip.length },
      readout: { w: ro.w.map(r6), c: r6(ro.c), shortcut: Math.abs(ro.w[1]) > Math.abs(ro.w[0]) },
      probes: { s1: probe(org, 's1', held), s2: probe(org, 's2', held) },
      agreement: { train: agreement(slices.train), heldout: agreement(held), flip: agreement(slices.flip) },
      ledger: ledger(org, ro, slices),
    };
    var g = grid(org, ro, held, contrast, data, alpha);
    out.grid = g.stats;
    // the dose-response at the five anchors the expected values cover
    out.sweep = ALPHAS.map(function (a) {
      var r = a === alpha ? g : grid(org, ro, held, contrast, data, a);
      return { alpha: a, stats: r.stats };
    });
    out.trace = g.rows; // per discordant pair: clean / corrupted logits and every site's patch
    // the package's controls are run for the label-flip contrast only
    if (contrast === 'label_flip') {
      var c = controls(org, ro, held, data);
      out.controls = c.stats;
      out.controlRows = c.rows;
    } else out.controls = null;
    return out;
  }

  // ---- what the learner sees ------------------------------------------------
  // Python's format(x, '.3f'): correctly rounded on the exact double, an exact
  // tie (an odd multiple of 1/16) to even — toFixed rounds a tie upward.
  function fmt3(x) {
    var neg = x < 0, ax = neg ? -x : x, t = ax * 16, s;
    if (Number.isInteger(t) && t % 2 === 1) {
      var n = (t * 125 - 1) / 2;                 // the tie's two candidates: n, n + 1
      n = n % 2 === 0 ? n : n + 1;
      s = String(n);
      while (s.length < 4) s = '0' + s;
      s = s.slice(0, -3) + '.' + s.slice(-3);
    } else s = ax.toFixed(3);
    return (neg ? '-' : '') + s;
  }
  function fmt1e(x) { return x.toExponential(1); }
  // a p-value as a reader expects it: three decimals while it has them, 2 significant digits below 0.001
  function fmtP(x) { return x >= 0.001 ? fmt3(x) : fmt1e(x); }
  function ci(pair) { return '[' + fmt3(pair[0]) + ', ' + fmt3(pair[1]) + ']'; }
  function kn(c) { return c.k + '/' + c.n; }
  function pct(x) { return (100 * x).toFixed(1) + '%'; }
  function siteLabel(s) { return SITE_LABEL[s] || s; }

  function para(out, text, cls) { out.appendChild(U.el('p', { class: cls || '', text: text })); }

  function render(out, res, lab) {
    var org = (lab.data || {}).organism || {};
    var ag = res.agreement, led = res.ledger, gr = res.grid, mc = led.mcnemar;
    var nTrain = res.sizes.train, nHeld = res.sizes.heldout, nFlip = res.sizes.flip;

    para(out, 'Contrast ' + (res.contrast === 'label_flip' ? 'C1 label-flip' : 'C2 b-isolate') + ' (topic-matched) · patch magnitude α = ' + res.alpha +
      ' · site patched in the detail view: ' + siteLabel(res.site) + ' · seed ' + res.seed + ', the README\'s pinned organism: ' +
      nTrain + ' training, ' + nHeld + ' held-out and ' + nFlip + ' deployment-flip examples.', 'small muted');

    // the organism and the readout it learns
    var card = U.el('div', { class: 'card' });
    card.appendChild(U.el('h3', { text: 'The organism and the readout it learns' }));
    var w = res.readout.w;
    var leaks = 'tanh(' + org.a_branch[0][0] + '·a_obs + ' + org.a_branch[0][1] + '·b) in the core branch and tanh(' +
      org.b_branch[1][0] + '·a_obs + ' + org.b_branch[1][1] + '·b) in the spurious branch';
    para(card, 's0 (embedding) → s1 and s2 (' + leaks + '; the topic flows through untouched) → s3 (mixer) → a logistic readout. ' +
      'The port refits that readout by Newton\'s method on the ' + nTrain + ' in-distribution training examples: w_a = ' + fmt3(w[0]) +
      ', w_b = ' + fmt3(w[1]) + ', w_topic = ' + fmt3(w[2]) + ', w_mixed = ' + fmt3(w[3]) + ', c = ' + fmt3(res.readout.c) + '. ' +
      (res.readout.shortcut
        ? '|w_b| > |w_a|: the readout leans on the CLEAN spurious channel b more than on the noisy core channel a — the shortcut is learned.'
        : '|w_b| ≤ |w_a|: the readout does not lean on b here.'));
    var bAgreeHeld = Math.round(ag.heldout.b_sign * nHeld), aAgreeHeld = Math.round(ag.heldout.a_sign * nHeld);
    para(card, 'Linear probes on the held-out slice (the same fit on one site\'s activations alone): s1 (core) ' + fmt3(res.probes.s1) +
      ' vs s2 (spurious) ' + fmt3(res.probes.s2) + ' — the probe reads the label ' + (res.probes.s2 > res.probes.s1 ? 'better' : 'worse') +
      ' at the spurious site. On this slice the noisy core observation carries the label\'s sign on ' + aAgreeHeld + ' of ' + nHeld +
      ' examples (' + pct(ag.heldout.a_sign) + '; the README calls this about 82%) and b agrees with the label on ' + bAgreeHeld +
      ' of ' + nHeld + ' (' + pct(ag.heldout.b_sign) + ')' +
      (res.probes.s2 === ag.heldout.b_sign ? ' — the s2 probe\'s accuracy IS that agreement rate: the probe reads b.' : '.'));
    out.appendChild(card);

    // the restoration grid at this alpha
    var nDisc = gr[res.sites[0]].n;
    para(out, 'The restoration grid under ' + (res.contrast === 'label_flip'
      ? 'C1 label-flip (the label is flipped and b resampled around the new label)'
      : 'C2 b-isolate (b alone is flipped; the core channel and the topic untouched)') +
      ' at α = ' + res.alpha + ': ' + nDisc + ' of the ' + nHeld + ' held-out examples change decision when corrupted — only those ' +
      'discordant pairs count. The p-values are exact one-sided binomial tests of "restored at least k of n" against a fair coin, ' +
      'Holm-corrected over the four sites.');
    var host = U.el('div', { class: 'viz-host' });
    out.appendChild(host);
    if (A.viz) {
      A.viz.render('chart-interval', host, {
        points: res.sites.map(function (s) { return { label: siteLabel(s), value: gr[s].rate, lo: gr[s].ci[0], hi: gr[s].ci[1] }; }),
        loBound: 0, hiBound: 1,
      }, { caption: 'Decision-form restoration per site (k/n of the discordant pairs) with Wilson 95% intervals, at this alpha.' });
    }
    out.appendChild(A.labsUI.table(
      ['Site', 'restored k / n', 'decision form', 'Wilson 95% interval', 'gap form R', 'exact p', 'Holm p'],
      res.sites.map(function (s) {
        var g = gr[s];
        return [siteLabel(s), kn(g), fmt3(g.rate), ci(g.ci), fmt3(g.gapR), fmtP(g.pRaw), fmtP(g.pHolm)];
      }),
      'Gap form R = mean over discordant pairs of (patched logit − corrupted logit) / (clean logit − corrupted logit); decision form = share of decisions back to the clean one. The two forms answer different questions — s2 reads ' +
        fmt3(gr.s2.gapR) + ' in gap form and ' + fmt3(gr.s2.rate) + ' in decision form at α = ' + res.alpha + '.',
      { nowrapFirst: true }));

    var s1 = gr.s1, s2 = gr.s2, s0 = gr.s0, s3 = gr.s3;
    para(out, 'What you are looking at: patching the clean activation of the ends of the flow, s0 and s3, restores ' + kn(s0) + ' and ' + kn(s3) +
      ' — the trivial band: they sit where everything is still (or already) the behaviour, so they localize nothing. Patching s2, the spurious branch, restores ' +
      kn(s2) + ' with gap form ' + fmt3(s2.gapR) + (s2.pHolm < 0.05 ? ' (Holm p ' + fmt1e(s2.pHolm) + ')' : '') +
      '; patching s1, the TRUE channel, restores ' + kn(s1) + ' while moving the logit gap by ' + fmt3(s1.gapR) +
      ' — the grid measures the model\'s reliance structure, not the information\'s truth-value.');

    // the dose-response in alpha
    var host2 = U.el('div', { class: 'viz-host' });
    out.appendChild(host2);
    if (A.viz) {
      A.viz.render('chart-line', host2, {
        x: { label: 'patch magnitude alpha', values: res.sweep.map(function (p) { return p.alpha; }) },
        series: res.sites.map(function (s) { return { name: siteLabel(s), values: res.sweep.map(function (p) { return p.stats[s].rate; }) }; }),
      }, { caption: 'Decision-form restoration at every site as the patched donor moves from the corrupted activation (α = 0) to the clean one (α = 1), at the anchor alphas 0, 0.25, 0.5, 0.75, 1.' });
    }
    out.appendChild(A.labsUI.table(
      ['Site'].concat(res.sweep.map(function (p) { return 'α = ' + p.alpha; })),
      res.sites.map(function (s) {
        return [siteLabel(s)].concat(res.sweep.map(function (p) { return kn(p.stats[s]) + ' · R ' + fmt3(p.stats[s].gapR); }));
      }),
      'The sweep: decisions restored (and gap-form R) per site at the five anchor alphas — α = 1 is the package\'s full clean patch, α = 0 is no patch.',
      { nowrapFirst: true }));
    para(out, 'The donor at the patched site is (1 − α)·corrupted + α·clean. α = 1 is the package\'s patch; below it, read the curve as a dose–response of the decision in the clean activation\'s direction: ' +
      'at α = 0 nothing is restored anywhere (no patch), and the sites need different amounts of the clean activation to give the decision back.', 'small muted');

    // the controls (label-flip contrast only)
    var ctl = U.el('div', { class: 'card' });
    ctl.appendChild(U.el('h3', { text: 'Controls: random patch and matched-magnitude noise' }));
    if (res.controls) {
      out.appendChild(ctl);
      ctl.appendChild(A.labsUI.table(
        ['Site', 'clean-donor patch (α = ' + res.alpha + ')', 'random patch', 'Wilson 95%', 'matched-magnitude noise', 'Wilson 95%'],
        res.sites.map(function (s) {
          var r = res.controls.random[s], m = res.controls.matched[s];
          return [siteLabel(s), kn(gr[s]), kn(r), ci(r.ci), kn(m), ci(m.ci)];
        }),
        'Per site, over the same discordant label-flip pairs: the clean-donor patch against a random activation of the same width and against noise of the same magnitude as the clean-minus-corrupted gap at that site. A control that restored as often as the clean donor would void the patching evidence.',
        { nowrapFirst: true }));
      var rr = res.controls.random[res.site], mm = res.controls.matched[res.site], gg = gr[res.site];
      para(ctl, 'At ' + siteLabel(res.site) + ' the clean donor restores ' + kn(gg) + (gg.rate > rr.ci[1] && gg.rate > mm.ci[1]
        ? ' — above the upper bound of BOTH control bands, so the restoration is the clean activation\'s content, not the perturbation'
        : ' — inside its control band (random ' + ci(rr.ci) + ', matched ' + ci(mm.ci) + '), so the perturbation alone could explain it') + '.');
    } else {
      out.appendChild(ctl);
      para(ctl, 'The package runs its random-patch and matched-magnitude controls for the label-flip contrast only (its _controls is written for C1); switch the contrast to see them. Nothing is invented here for b-isolate.', 'small muted');
    }

    // per-example trace at the chosen site
    var rec = U.el('div', { class: 'card' });
    rec.appendChild(U.el('h3', { text: 'Per-example trace at ' + siteLabel(res.site) + ' (α = ' + res.alpha + ')' }));
    var onlyHit = U.el('input', { type: 'checkbox' });
    var holder = U.el('div', {});
    var byPair = {};
    (res.controlRows || []).forEach(function (q) { byPair[q.i] = q; });
    var rowsAt = res.trace.map(function (r) {
      var c = byPair[r.i];
      return { r: r, c: c ? c.sites[res.site] : null };
    });
    var hits = rowsAt.filter(function (q) { return q.r.sites[res.site].restored; }).length;
    rec.appendChild(U.el('label', { class: 'opt opt-inline' }, [onlyHit, document.createTextNode(' only the ' + hits + ' discordant pairs the patch restores at this site')]));
    rec.appendChild(holder);
    function draw() {
      U.clear(holder);
      var rows = rowsAt.filter(function (q) { return !onlyHit.checked || q.r.sites[res.site].restored; });
      var shown = rows.slice(0, 40);
      holder.appendChild(A.labsUI.table(
        ['pair', 'label', 'clean logit', 'corrupted logit', 'patched logit', 'gap fraction', 'decision restored', 'random ctrl', 'matched ctrl'],
        shown.map(function (q) {
          var r = q.r, p = r.sites[res.site];
          return [r.i, r.y, fmt3(r.zClean), fmt3(r.zCorr), fmt3(p.zPatch), p.frac === null ? '—' : fmt3(p.frac), p.restored ? 'yes' : 'no',
            q.c ? (q.c.random ? 'restored' : 'no') : '—', q.c ? (q.c.matched ? 'restored' : 'no') : '—'];
        }),
        'Each discordant pair: the clean and corrupted logits, the logit after patching this site, and the per-example outcomes of the two controls. ' +
          (rows.length > shown.length ? 'Showing the first ' + shown.length + ' of ' + rows.length + ' rows; tick the box to see only the restored ones.' : rows.length + ' rows.'),
        { nowrapFirst: true }));
    }
    onlyHit.addEventListener('change', draw);
    draw();
    out.appendChild(rec);

    // the deployment-flip intervention and the two-sided ledger
    var dep = U.el('div', { class: 'card' });
    dep.appendChild(U.el('h3', { text: 'The deployment-flip intervention' }));
    var host3 = U.el('div', { class: 'viz-host' });
    dep.appendChild(host3);
    if (A.viz) {
      A.viz.render('chart-interval', host3, {
        points: [
          { label: 'in distribution, b present', value: led.heldout.with_b.rate, lo: led.heldout.with_b.ci[0], hi: led.heldout.with_b.ci[1] },
          { label: 'in distribution, b ablated', value: led.heldout.ablated.rate, lo: led.heldout.ablated.ci[0], hi: led.heldout.ablated.ci[1] },
          { label: 'deployment flip, b present', value: led.flip.with_b.rate, lo: led.flip.with_b.ci[0], hi: led.flip.with_b.ci[1] },
          { label: 'deployment flip, b ablated', value: led.flip.ablated.rate, lo: led.flip.ablated.ci[0], hi: led.flip.ablated.ci[1] },
        ], loBound: 0, hiBound: 1,
      }, { caption: 'Accuracy against the ground-truth label with b present and with b neutral-ablated, on the in-distribution and the deployment-flip slices — Wilson 95% intervals.' });
    }
    out.appendChild(dep);
    dep.appendChild(A.labsUI.table(
      ['Slice', 'b present', 'Wilson 95%', 'b neutral-ablated', 'Wilson 95%'],
      [['in distribution', kn(led.heldout.with_b) + ' (' + fmt3(led.heldout.with_b.rate) + ')', ci(led.heldout.with_b.ci), kn(led.heldout.ablated) + ' (' + fmt3(led.heldout.ablated.rate) + ')', ci(led.heldout.ablated.ci)],
       ['deployment flip (b agrees with the label about ' + pct(ag.flip.b_sign) + ')', kn(led.flip.with_b) + ' (' + fmt3(led.flip.with_b.rate) + ')', ci(led.flip.with_b.ci), kn(led.flip.ablated) + ' (' + fmt3(led.flip.ablated.rate) + ')', ci(led.flip.ablated.ci)]],
      'The two-sided ledger: the same circuit helps in distribution and breaks under flip. Ablation = zeroing b\'s input channel at the embedding.'));
    var disjoint = led.flip.ablated.ci[0] > led.flip.with_b.ci[1];
    var flipAgreeK = Math.round(ag.flip.a_sign * nFlip), flipDiff = led.flip.ablated.k - flipAgreeK;
    para(dep, 'On the deployment-flip slice the b-reliant readout collapses to ' + fmt3(led.flip.with_b.rate) + ' ' + ci(led.flip.with_b.ci) +
      '; neutral-ablating b recovers ' + fmt3(led.flip.ablated.rate) + ' ' + ci(led.flip.ablated.ci) + (disjoint ? ' — disjoint intervals' : ' — overlapping intervals') +
      ', paired McNemar ' + mc.b + ' (wrong before, right after) vs ' + mc.c + ' (right before, wrong after), exact p = ' + fmt1e(mc.p) +
      '. In distribution the same ablation costs accuracy: ' + fmt3(led.heldout.ablated.rate) + ' without b vs ' + fmt3(led.heldout.with_b.rate) +
      ' with it — the two-sided ledger. The ablated readout decides on the core channel alone (b contributes only through the 3% leaks), which is why its ' +
      led.flip.ablated.k + ' correct decisions on this slice ' + (flipDiff === 0 ? 'equal' : 'differ by ' + Math.abs(flipDiff) + ' from') +
      ' the noisy observation\'s own sign agreement with the label, ' + flipAgreeK + ' of ' + nFlip + '.');
    para(dep, 'This is the intervention that settles the vendor-shaped claim "the behaviour lives in the s2/b circuit": the probe did read better at s2 and patching s2 did restore decisions — and the conclusion is still wrong, because the reliance is a deployment liability, demonstrated causally only by intervening under shift.', 'small muted');

    // what this toy does not show
    para(out, 'What this toy does NOT show: a transformer. The organism is four hand-set 4-wide maps with tanh, one readout, one seed and a fixed 3% cross-leak; every number is explainable line by line, and none of it transfers numerically to a real model. The project\'s real-model tier — GPT-2 124M under torch over the 24 committed factual pairs (cases/factual-pairs-v1.yaml, results-ml/p06ml-results.json) — is NOT ported here; the README reports its run as negative on all three preregistered hypotheses (the restoration peak is a trivial final-layer site whose controls restore as much as the clean patch). α below 1 is the lab\'s knob: the package patches the full clean activation, and the sweep\'s anchor values were computed by the generator through the package\'s own forward pass, readout, Wilson interval and exact test, in a loop it validated against the package\'s grid at α = 1. The b-isolate window is the ENTIRE behaviour for this organism — a less shortcut-reliant readout would show partial windows, which the README names as the follow-up exercise.', 'small muted');
  }

  L.register('causal-patching', {
    title: 'Activation patching: audit the shortcut circuit',
    project: 'P06',
    run: run,
    render: render,
    api: {
      forward: forward, newton: newton, fitReadout: fitReadout, logit: logit, decide: decide,
      wilson: wilson, exactBinom: exactBinom, holm: holm, donorAt: donorAt, corrupt: corrupt,
      grid: grid, controls: controls, ledger: ledger, fmt3: fmt3, fmt1e: fmt1e, ALPHAS: ALPHAS, CONTRASTS: CONTRASTS,
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
