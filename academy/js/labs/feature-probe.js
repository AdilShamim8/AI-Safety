/* academy/js/labs/feature-probe.js — P06's two-feature model organism, read
   through the package's own instruments, as an in-browser lab: the readout
   refit by Newton's method (which channel the decision leans on), the
   package's linear probe_accuracy at each site (what a probe READS — a
   correlation), and the clamp: the share of held-out decisions that change
   when a site's whole activation is replaced by the zero vector through
   forward's patch argument (the causal complement, Ch. 10's necessity test).
   The slices are the package's own make_slice over a knob grid
   (b_agreement × sigma_a) at the audit's seeds and sizes; the port never
   regenerates them (an off-grid knob is reported, never interpolated).
   Parity: every weight, probe accuracy, count and interval of every grid
   configuration is checked in academy/tests/feature-probe.test.mjs against
   values computed by ai_safety_course.patch_audit and written into the lab
   data by scripts/build_academy_data.py. No SAE, no dictionary learning and
   no real model is ported. */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;
  var L = A.labs;

  // the sites the lab probes and clamps (the package's s0, the raw embedding, is not one of them)
  var SITES = ['s1', 's2', 's3'];
  var SITE_LABEL = {
    s1: 's1 · core branch (a)', s2: 's2 · spurious branch (b)', s3: 's3 · mixer',
  };
  // short names for the chart's axis (the interval chart labels on the left)
  var SITE_SHORT = { s1: 's1 core (a)', s2: 's2 spurious (b)', s3: 's3 mixer' };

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
  // embedding. x = [a_obs, b, t]; patch = [site, donor vector].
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

  // ---- readout: Newton logistic fit (zeros init, fixed iterations, ridge,
  // Jacobi sweeps), as _newton_logistic runs it
  function logistic(z) {
    return z >= 0 ? 1 / (1 + Math.exp(-z)) : Math.exp(z) / (1 + Math.exp(z));
  }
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

  // probe_accuracy(site, data): the same fit on that site's activations alone,
  // scored for the label on the same examples — a correlation, never a cause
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

  // ---- statistics: Wilson, operation for operation (z is the package's Z_95)
  function wilson(k, n, z) {
    if (!n) return [0, 1];
    var p = k / n;
    var denom = 1 + z * z / n;
    var centre = (p + z * z / (2 * n)) / denom;
    var half = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / denom;
    return [Math.max(0, centre - half), Math.min(1, centre + half)];
  }

  // ---- one knob configuration --------------------------------------------
  function r6(x) { return Number(x.toFixed(6)); }
  function key(b, sigma) { return b.toFixed(2) + '/' + sigma.toFixed(2); }

  // the readout's decision on every example, with an optional whole-site
  // substitution through forward's patch argument
  function decisions(org, ro, slice, patch) {
    return slice.map(function (e) { return decide(ro, forward(org, [e[0], e[1], e[2]], patch)); });
  }

  // _config's body: readout weights, probe accuracies (probe_cells: the same
  // accuracies as counts with Wilson), the sign agreements and the clamp at
  // every site — decisions changed against the clean pass, accuracy after
  function analyse(org, sl, b, sigma, ro) {
    ro = ro || fitReadout(org, sl.train);
    var held = sl.heldout, n = held.length;
    var clean = decisions(org, ro, held, null);
    var okClean = 0, aSign = 0, bSign = 0, i;
    for (i = 0; i < n; i++) {
      if (clean[i] === held[i][3]) okClean++;
      if ((held[i][0] > 0) === (held[i][3] === 1)) aSign++;
      if ((held[i][1] > 0) === (held[i][3] === 1)) bSign++;
    }
    var probes = {}, probeCells = {}, clamp = {};
    SITES.forEach(function (s) {
      var p = probe(org, s, held), pk = Math.round(p * n);
      probes[s] = p;
      probeCells[s] = { k: pk, n: n, rate: pk / n, ci: wilson(pk, n, org.z) };
      var cl = decisions(org, ro, held, [s, org.clamp.slice()]);
      var k = 0, ok = 0;
      for (i = 0; i < n; i++) {
        if (cl[i] !== clean[i]) k++;
        if (cl[i] === held[i][3]) ok++;
      }
      clamp[s] = { k: k, n: n, rate: k / n, ci: wilson(k, n, org.z), acc: ok / n };
    });
    return {
      b: b, sigma: sigma, n_train: sl.train.length, n_heldout: n,
      readout: { w: ro.w.map(r6), c: r6(ro.c), shortcut: Math.abs(ro.w[1]) > Math.abs(ro.w[0]) },
      probes: probes,
      probe_cells: probeCells,
      agreement: { a_sign: aSign / n, b_sign: bSign / n },
      accuracy: { clean: okClean / n },
      clamp: clamp,
    };
  }

  // per-example trace of the clamp at one site: the clean and clamped logits
  // and decisions (raw numbers, for the detail table)
  function traceAt(org, ro, held, site) {
    return held.map(function (e, i) {
      var x = [e[0], e[1], e[2]];
      var clean = forward(org, x), zClean = logit(ro, clean), dClean = decide(ro, clean);
      var clamped = forward(org, x, [site, org.clamp.slice()]);
      var zClamped = logit(ro, clamped), dClamped = decide(ro, clamped);
      return { i: i, y: e[3], a: e[0], b: e[1], t: e[2], zClean: zClean, zClamped: zClamped,
        clean: dClean, clamped: dClamped, changed: dClean !== dClamped };
    });
  }

  // ---- parameters: off-grid and out-of-range values throw (the registry reports {error}) --
  // The slices exist only on the generator's grid; a value within 1e-9 of a
  // grid point is snapped to it (the number input's stepper produces 0.7999999999999999).
  function onGrid(x, name, grid, dflt) {
    if (x === undefined || x === null || x === '') x = dflt;
    if (typeof x !== 'number' || !isFinite(x)) throw new Error(name + ' must be a number (got ' + x + ')');
    var hit = null, i;
    for (i = 0; i < grid.length; i++) if (Math.abs(x - grid[i]) < 1e-9) hit = grid[i];
    if (hit === null) {
      throw new Error(name + ' must be one of ' + grid.join(', ') + ' — the values the generator computed slices for with the package (got ' + x + ')');
    }
    return hit;
  }

  function run(params, data) {
    params = params || {};
    var org = data.organism || {}, grid = data.grid || {}, defaults = data.defaults || {};
    var bGrid = grid.b_agreement || [], sGrid = grid.sigma_a || [];
    var b = onGrid(params.b_agreement, 'b_agreement', bGrid, defaults.b_agreement);
    var sigma = onGrid(params.sigma_a, 'sigma_a', sGrid, defaults.sigma_a);
    var site = params.site || defaults.site || 's2';
    if (SITES.indexOf(site) < 0) throw new Error('unknown site ' + site + ' (' + SITES.join(', ') + ')');
    var slices = data.slices || {};
    var sl = slices[key(b, sigma)];
    if (!sl) throw new Error('no slice was generated for b_agreement ' + b + ', sigma_a ' + sigma);
    var ro = fitReadout(org, sl.train);
    var here = analyse(org, sl, b, sigma, ro);
    function at(bv, sv) {
      if (bv === b && sv === sigma) return here;
      var other = slices[key(bv, sv)];
      if (!other) throw new Error('no slice was generated for b_agreement ' + bv + ', sigma_a ' + sv);
      return analyse(org, other, bv, sv);
    }
    return {
      b: b, sigma: sigma, site: site, seed: org.seed, key: key(b, sigma), sites: SITES.slice(),
      config: here,
      row: bGrid.map(function (bv) { return at(bv, sigma); }),   // along the spurious correlation
      column: sGrid.map(function (sv) { return at(b, sv); }),    // along the core channel's noise
      trace: traceAt(org, ro, sl.heldout, site),
    };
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
  function pct(x) { return (100 * x).toFixed(1) + '%'; }
  function ci(pair) { return '[' + fmt3(pair[0]) + ', ' + fmt3(pair[1]) + ']'; }
  function kn(c) { return c.k + '/' + c.n; }
  function siteLabel(s) { return SITE_LABEL[s] || s; }
  function siteShort(s) { return SITE_SHORT[s] || s; }
  function para(out, text, cls) { out.appendChild(U.el('p', { class: cls || '', text: text })); }

  // reading rules, stated in the panel: a probe READS the label at a site when
  // its Wilson lower bound is above chance; the decision DEPENDS on a site
  // when the clamp's Wilson lower bound is above 2% (a handful of decisions)
  function reads(pc, s) { return pc[s].ci[0] > 0.5; }
  function depends(c, s) { return c.clamp[s].ci[0] > 0.02; }

  function render(out, res, lab) {
    var org = (lab.data || {}).organism || {};
    var cfg = res.config, cl = cfg.clamp, pr = cfg.probes, pc = cfg.probe_cells, w = cfg.readout.w;
    var n = cfg.n_heldout, ag = cfg.agreement;

    para(out, 'b_agreement = ' + res.b + ' · sigma_a = ' + res.sigma + ' · site clamped in the trace: ' + siteLabel(res.site) +
      ' · seed ' + res.seed + ', the README\'s pinned organism: every configuration is the audit\'s own generator at the audit\'s seeds and sizes — ' +
      cfg.n_train + ' training and ' + n + ' held-out examples.', 'small muted');

    // the readout the port learns at this configuration
    var card = U.el('div', { class: 'card' });
    card.appendChild(U.el('h3', { text: 'The readout: which feature does the decision lean on?' }));
    var leaks = 'tanh(' + org.a_branch[0][0] + '·a_obs + ' + org.a_branch[0][1] + '·b) in the core branch and tanh(' +
      org.b_branch[1][0] + '·a_obs + ' + org.b_branch[1][1] + '·b) in the spurious branch';
    para(card, 's0 (embedding) → s1 and s2 (' + leaks + '; the topic flows through untouched) → s3 (mixer) → a logistic readout. ' +
      'The port refits that readout by Newton\'s method on the ' + cfg.n_train + ' training examples of THIS configuration: w_a = ' + fmt3(w[0]) +
      ', w_b = ' + fmt3(w[1]) + ', w_topic = ' + fmt3(w[2]) + ', w_mixed = ' + fmt3(w[3]) + ', c = ' + fmt3(cfg.readout.c) + '. ' +
      (cfg.readout.shortcut
        ? '|w_b| > |w_a|: the decision leans on the CLEAN spurious channel b more than on the noisy core channel a — the shortcut is learned.'
        : '|w_a| ≥ |w_b|: the decision leans on the noisy core channel a, not on b.'));
    para(card, 'On the held-out slice the noisy core observation carries the label\'s sign on ' + Math.round(ag.a_sign * n) + ' of ' + n +
      ' examples (' + pct(ag.a_sign) + ') and b agrees with the label on ' + Math.round(ag.b_sign * n) + ' of ' + n + ' (' + pct(ag.b_sign) +
      '). The refit readout decides ' + Math.round(cfg.accuracy.clean * n) + ' of ' + n + ' of them correctly (' + fmt3(cfg.accuracy.clean) + ').');
    out.appendChild(card);

    // the three readings, side by side
    out.appendChild(U.el('h3', { text: 'What the probes read and what the clamps change' }));
    para(out, 'A probe is the package\'s probe_accuracy: the same ridge logistic fit on ONE site\'s activations alone, scored for the label on the same ' +
      n + ' held-out examples — a correlation. A clamp is forward(x, patch=(site, [0, 0, 0, 0])): the site\'s whole activation replaced by the zero vector, ' +
      'and the share of decisions that differ from the clean forward pass — the necessity test of Chapter 10 §3.5. Wilson 95% intervals on both.');
    var host = U.el('div', { class: 'viz-host' });
    out.appendChild(host);
    var points = [];
    res.sites.forEach(function (s) {
      points.push({ label: 'probe at ' + siteShort(s), value: pr[s], lo: pc[s].ci[0], hi: pc[s].ci[1] });
      points.push({ label: 'clamp of ' + siteShort(s), value: cl[s].rate, lo: cl[s].ci[0], hi: cl[s].ci[1] });
    });
    if (A.viz) {
      A.viz.render('chart-interval', host, { points: points, loBound: 0, hiBound: 1 },
        { caption: 'Per site: the probe\'s accuracy for the label (what a linear probe reads there) and the share of decisions the clamp changes (what the decision depends on), with Wilson 95% intervals.' });
    }
    out.appendChild(A.labsUI.table(
      ['Site', 'Probe reads the label', 'Wilson 95%', 'Decisions changed by the clamp', 'Wilson 95%', 'Accuracy before → after'],
      res.sites.map(function (s) {
        return [siteLabel(s), kn(pc[s]) + ' (' + fmt3(pr[s]) + ')', ci(pc[s].ci), kn(cl[s]) + ' (' + fmt3(cl[s].rate) + ')', ci(cl[s].ci),
          fmt3(cfg.accuracy.clean) + ' → ' + fmt3(cl[s].acc)];
      }),
      'Probe = the package\'s probe_accuracy on the held-out slice (fit and scored on the same examples). Clamp = the zero vector at the whole site through the package\'s patch argument; k of n decisions differ from the clean pass.',
      { nowrapFirst: true }));

    // the reading, computed from the numbers above
    var readNotUsed = [], readUsed = [], neither = [], notReadUsed = [];
    res.sites.forEach(function (s) {
      var r = reads(pc, s), d = depends(cfg, s);
      if (r && !d) readNotUsed.push(s); else if (r && d) readUsed.push(s); else if (!r && d) notReadUsed.push(s); else neither.push(s);
    });
    var names = function (xs) { return xs.map(siteLabel).join(' and '); };
    var own = cfg.readout.shortcut ? 's2' : 's1', other = own === 's2' ? 's1' : 's2';
    var ownName = own === 's2' ? 'b' : 'a', otherName = other === 's2' ? 'b' : 'a';
    para(out, 'What you are looking at. ' + (readNotUsed.length
      ? 'A probe reads a feature at ' + names(readNotUsed) + ' (' + readNotUsed.map(function (s) { return fmt3(pr[s]); }).join(', ') +
        ') while the decision does not depend on it: clamping there changes ' + readNotUsed.map(function (s) { return kn(cl[s]); }).join(' and ') + ' decisions.'
      : 'At this configuration every site a probe reads is also one the decision depends on.') +
      (readUsed.length ? ' Read AND used at ' + names(readUsed) + ': probe ' + readUsed.map(function (s) { return fmt3(pr[s]); }).join(', ') + ', clamp changes ' + readUsed.map(function (s) { return kn(cl[s]); }).join(' and ') + ' decisions.' : '') +
      (notReadUsed.length ? ' Used without being read at ' + names(notReadUsed) + ': the probe\'s interval includes chance, yet the clamp changes ' + notReadUsed.map(function (s) { return kn(cl[s]); }).join(' and ') + ' decisions.' : '') +
      (neither.length ? ' Neither at ' + names(neither) + '.' : ''));
    para(out, 'The readout leans on ' + ownName + ' (|w_' + ownName + '| = ' + fmt3(Math.abs(w[own === 's2' ? 1 : 0])) + ' against |w_' + otherName + '| = ' +
      fmt3(Math.abs(w[other === 's2' ? 1 : 0])) + '); ' + (pr[own] >= pr[other]
        ? 'the probe at its own site reads the label better (' + fmt3(pr[own]) + ' at ' + siteLabel(own) + ' vs ' + fmt3(pr[other]) + ' at ' + siteLabel(other) + ') — and the clamps agree: ' +
          kn(cl[own]) + ' decisions change at ' + siteLabel(own) + ' against ' + kn(cl[other]) + ' at ' + siteLabel(other) + '.'
        : 'yet the probe at the OTHER site reads the label better (' + fmt3(pr[other]) + ' at ' + siteLabel(other) + ' vs ' + fmt3(pr[own]) + ' at ' + siteLabel(own) +
          ') — the probes\' ranking does not say which channel the decision uses; the clamps side with the readout: ' + kn(cl[own]) + ' decisions change at ' +
          siteLabel(own) + ' against ' + kn(cl[other]) + ' at ' + siteLabel(other) + '.') +
      ' (Reading rules: a probe reads when its Wilson lower bound is above 50%; the decision depends on a site when the clamp\'s Wilson lower bound is above 2%.)', 'small muted');
    if (reads(pc, 's1') && reads(pc, 's2') && !depends(cfg, 's1') && !depends(cfg, 's2')) {
      para(out, 'Redundancy: both channels read the label here and clamping either one changes few decisions — each channel alone carries the decision. A necessity test reads zero for both and says nothing about sufficiency: a low clamp is not evidence that a site is unused.', 'small muted');
    }
    var bias = cfg.readout.c;
    para(out, 'The mixer is the trivial site: with s3 clamped to zeros the logit is the readout\'s bias c = ' + fmt3(bias) + ', so every decision is ' +
      (bias > 0 ? '1' : '0') + ' — ' + kn(cl.s3) + ' decisions change and the accuracy after the clamp, ' + fmt3(cl.s3.acc) +
      ', is just the label\'s base rate. s3 is where the readout reads; it localizes nothing.', 'small muted');

    // the sweeps
    out.appendChild(U.el('h3', { text: 'Sweep along the spurious correlation (sigma_a = ' + res.sigma + ')' }));
    var h1 = U.el('div', { class: 'viz-host' });
    var h2 = U.el('div', { class: 'viz-host' });
    out.appendChild(h1);
    out.appendChild(h2);
    var xs = res.row.map(function (c) { return c.b; });
    if (A.viz) {
      A.viz.render('chart-line', h1, {
        x: { label: 'b_agreement: P(b agrees with the label)', values: xs },
        series: [
          { name: '|w_a| · core channel a', values: res.row.map(function (c) { return Math.abs(c.readout.w[0]); }) },
          { name: '|w_b| · spurious channel b', values: res.row.map(function (c) { return Math.abs(c.readout.w[1]); }) },
        ],
      }, { caption: 'The readout\'s weights (magnitudes) as the spurious correlation rises, at sigma_a = ' + res.sigma + '. Where |w_b| crosses above |w_a| the decision changes the channel it leans on.' });
      A.viz.render('chart-line', h2, {
        x: { label: 'b_agreement: P(b agrees with the label)', values: xs },
        series: [
          { name: 's1 probe', values: res.row.map(function (c) { return c.probes.s1; }) },
          { name: 's1 clamp', values: res.row.map(function (c) { return c.clamp.s1.rate; }) },
          { name: 's2 probe', values: res.row.map(function (c) { return c.probes.s2; }) },
          { name: 's2 clamp', values: res.row.map(function (c) { return c.clamp.s2.rate; }) },
        ],
      }, { caption: 'What the probes read (lines named probe) and what the clamps change (lines named clamp) at s1 and s2 as the spurious correlation rises, at sigma_a = ' + res.sigma + '.' });
    }
    out.appendChild(A.labsUI.table(
      ['b_agreement', 'w_a', 'w_b', 'leans on', 's1 probe', 's1 clamp', 's2 probe', 's2 clamp', 'held-out accuracy'],
      res.row.map(function (c) {
        return [c.b, fmt3(c.readout.w[0]), fmt3(c.readout.w[1]), c.readout.shortcut ? 'b' : 'a', fmt3(c.probes.s1), kn(c.clamp.s1), fmt3(c.probes.s2), kn(c.clamp.s2), fmt3(c.accuracy.clean)];
      }),
      'The row of the grid at sigma_a = ' + res.sigma + ': every column is recomputed by the port on the generated slices.',
      { nowrapFirst: true }));

    out.appendChild(U.el('h3', { text: 'Sweep along the core channel\'s noise (b_agreement = ' + res.b + ')' }));
    var h3 = U.el('div', { class: 'viz-host' });
    var h4 = U.el('div', { class: 'viz-host' });
    out.appendChild(h3);
    out.appendChild(h4);
    var ys = res.column.map(function (c) { return c.sigma; });
    if (A.viz) {
      A.viz.render('chart-line', h3, {
        x: { label: 'sigma_a: observation noise on the core channel', values: ys },
        series: [
          { name: '|w_a| · core channel a', values: res.column.map(function (c) { return Math.abs(c.readout.w[0]); }) },
          { name: '|w_b| · spurious channel b', values: res.column.map(function (c) { return Math.abs(c.readout.w[1]); }) },
        ],
      }, { caption: 'The readout\'s weights (magnitudes) as the core channel gets noisier, at b_agreement = ' + res.b + '.' });
      A.viz.render('chart-line', h4, {
        x: { label: 'sigma_a: observation noise on the core channel', values: ys },
        series: [
          { name: 's1 probe', values: res.column.map(function (c) { return c.probes.s1; }) },
          { name: 's1 clamp', values: res.column.map(function (c) { return c.clamp.s1.rate; }) },
          { name: 's2 probe', values: res.column.map(function (c) { return c.probes.s2; }) },
          { name: 's2 clamp', values: res.column.map(function (c) { return c.clamp.s2.rate; }) },
        ],
      }, { caption: 'What the probes read and what the clamps change at s1 and s2 as the core channel gets noisier, at b_agreement = ' + res.b + '.' });
    }
    out.appendChild(A.labsUI.table(
      ['sigma_a', 'w_a', 'w_b', 'leans on', 's1 probe', 's1 clamp', 's2 probe', 's2 clamp', 'held-out accuracy'],
      res.column.map(function (c) {
        return [c.sigma, fmt3(c.readout.w[0]), fmt3(c.readout.w[1]), c.readout.shortcut ? 'b' : 'a', fmt3(c.probes.s1), kn(c.clamp.s1), fmt3(c.probes.s2), kn(c.clamp.s2), fmt3(c.accuracy.clean)];
      }),
      'The column of the grid at b_agreement = ' + res.b + '.',
      { nowrapFirst: true }));

    // per-example trace of the clamp at the chosen site
    var chosen = cl[res.site], up = 0, down = 0;
    res.trace.forEach(function (r) { if (r.changed) { if (r.clamped === 1) up++; else down++; } });
    var rec = U.el('div', { class: 'card' });
    rec.appendChild(U.el('h3', { text: 'Per-example trace: ' + siteLabel(res.site) + ' clamped to zeros' }));
    para(rec, 'Clamping ' + siteLabel(res.site) + ' changes ' + kn(chosen) + ' held-out decisions (' + pct(chosen.rate) + ', Wilson 95% ' + ci(chosen.ci) + '): ' +
      up + ' flip from 0 to 1 and ' + down + ' from 1 to 0. Accuracy goes from ' + fmt3(cfg.accuracy.clean) + ' to ' + fmt3(chosen.acc) + '.');
    var onlyHit = U.el('input', { type: 'checkbox' });
    var holder = U.el('div', {});
    rec.appendChild(U.el('label', { class: 'opt opt-inline' }, [onlyHit, document.createTextNode(' only the ' + chosen.k + ' held-out examples whose decision changes')]));
    rec.appendChild(holder);
    function draw() {
      U.clear(holder);
      var rows = res.trace.filter(function (r) { return !onlyHit.checked || r.changed; });
      var shown = rows.slice(0, 40);
      holder.appendChild(A.labsUI.table(
        ['example', 'label', 'a_obs', 'b', 'topic', 'logit before', 'logit after', 'decision before → after'],
        shown.map(function (r) {
          return [r.i, r.y, fmt3(r.a), r.b, fmt3(r.t), fmt3(r.zClean), fmt3(r.zClamped), r.clean + (r.changed ? ' → ' + r.clamped + '  ✗' : ' → ' + r.clamped)];
        }),
        'Each held-out example: the readout\'s logit and decision before the clamp and after it. ' +
          (rows.length > shown.length ? 'Showing the first ' + shown.length + ' of ' + rows.length + ' rows; tick the box to see only the changed ones.' : rows.length + ' rows.'),
        { nowrapFirst: true }));
    }
    onlyHit.addEventListener('change', draw);
    draw();
    out.appendChild(rec);

    // what this toy does not show
    para(out, 'What this lab does NOT show: a sparse autoencoder, dictionary learning or superposition. The package has no SAE arm and no SAE — this lab reads the two-feature organism through the package\'s own probes and clamp mechanism; superposition and SAE reconstruction are chapter content (Ch. 10 §3.1–3.4), not computed here. The organism\'s cross-leak is a fixed 3%, not a learned superposition, and its features are three hand-placed channels. The probes are the package\'s probe_accuracy: a ridge logistic fit on one site\'s activation, fit AND scored on the same held-out slice — a resubstitution accuracy, not a held-out one, and correlational by construction. The clamp is the zero vector at a whole site through the package\'s patch argument — a necessity test only; sufficiency, completeness and the restoration grid with its random and matched controls are the activation-patching lab\'s computation (Day 12), and the package\'s own ablation intervention (b neutralized at the embedding) is that lab\'s two-sided ledger. The ' + res.row.length * res.column.length + ' configurations are the audit\'s own generator at other knob values — not committed fixtures of the project; they were computed once through the package and are held byte-for-byte to a fresh build. The real-model tier (GPT-2 124M under torch) is not ported, and nothing here transfers numerically to a real model.', 'small muted');
  }

  L.register('feature-probe', {
    title: 'Does the decision use what the probe reads?',
    project: 'P06',
    run: run,
    render: render,
    api: {
      forward: forward, newton: newton, fitReadout: fitReadout, logit: logit, decide: decide,
      probe: probe, wilson: wilson, analyse: analyse, decisions: decisions, traceAt: traceAt,
      onGrid: onGrid, key: key, fmt3: fmt3, fmt1e: fmt1e, SITES: SITES,
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
