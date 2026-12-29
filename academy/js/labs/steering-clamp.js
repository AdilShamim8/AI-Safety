/* academy/js/labs/steering-clamp.js — P06's two-feature model organism under a
   BOUNDED representation intervention, as an in-browser lab: one site's whole
   activation is replaced by a constant steering vector (forward's own
   patch=(site, vector) mechanism, the one run_patch_audit uses for its
   clean-donor patches), the vector being the chapter's difference-in-means of
   the training slice's clean activations at the site (b_axis / a_axis), scaled
   by alpha. The intervention is read on three ledgers — in distribution (the
   held-out slice), the target effect on the deployment-flip slice, and the
   collateral flips — beside a matched-norm random-direction control and the
   identity (alpha = 0). The readout is refit by Newton's method. Parity:
   every weight, steering vector, count, interval and p-value of every
   configuration is checked in academy/tests/steering-clamp.test.mjs against
   values computed by ai_safety_course.patch_audit and written into the lab
   data by scripts/build_academy_data.py. The package has no steering arm: the
   clamp is not per-example steering addition, and no real model is ported. */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;
  var L = A.labs;

  var SLICES = ['heldout', 'flip'];
  var SITE_LABEL = { s1: 's1 · core branch (a)', s2: 's2 · spurious branch (b)' };
  var AXIS_LABEL = { b_axis: 'b-axis (b = +1 minus b = −1)', a_axis: 'a-axis (label 1 minus label 0)' };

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
  // embedding. x = [a_obs, b, t]; patch = [site, the constant vector].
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

  // ---- statistics: Wilson, operation for operation (z is the package's Z_95)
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
  // 2^-(n-i), left to right from i = k
  function exactBinom(k, n) {
    if (!n) return 1;
    var total = 0, i;
    for (i = k; i <= n; i++) total += Number(combBig(n, i)) * POW2[i] * POW2[n - i];
    return Math.min(1, total);
  }

  // ---- the intervention -----------------------------------------------------
  function norm(v) { var t = 0, i; for (i = 0; i < v.length; i++) t += v[i] * v[i]; return Math.sqrt(t); }

  // _direction: the chapter's difference-in-means at a site over the training
  // slice's clean forward passes — b_axis classes by the spurious channel's
  // sign, a_axis by the label's. Returns d = mean(+) − mean(−) and the means.
  function direction(org, train, site, axis) {
    var dim = forward(org, [train[0][0], train[0][1], train[0][2]])[site].length, i, j;
    var pos = [], neg = [], nPos = 0, nNeg = 0;
    for (i = 0; i < dim; i++) { pos.push(0); neg.push(0); }
    train.forEach(function (e) {
      var acts = forward(org, [e[0], e[1], e[2]])[site];
      var positive = axis === 'b_axis' ? e[1] > 0 : e[3] === 1;
      var acc = positive ? pos : neg;
      if (positive) nPos++; else nNeg++;
      for (j = 0; j < dim; j++) acc[j] = acc[j] + acts[j];
    });
    var meanPos = pos.map(function (p) { return p / nPos; });
    var meanNeg = neg.map(function (m) { return m / nNeg; });
    return { d: meanPos.map(function (p, jj) { return p - meanNeg[jj]; }), pos: meanPos, neg: meanNeg };
  }

  // the readout's decision on every example, with an optional constant vector
  // clamped at a site through forward's patch argument
  function decisions(org, ro, slice, patch, ablateB) {
    return slice.map(function (e) { return decide(ro, forward(org, [e[0], e[1], e[2]], patch, ablateB)); });
  }

  function cell(z, k, n) { return { k: k, n: n, rate: n ? k / n : 0, ci: wilson(k, n, z) }; }

  // _ledger: one arm over one slice — decisions changed (with Wilson), the sign
  // of the flips, the collateral (right → wrong) and recovery (wrong → right)
  // counts with the package's exact one-sided binomial on each, the decisions
  // left at 1, and the accuracy after (the accuracy before is shared)
  function ledger(z, before, after, slice) {
    var n = slice.length, changed = 0, to1 = 0, to0 = 0, r2w = 0, w2r = 0, k1 = 0, n1 = 0, i, d0, d1, y;
    for (i = 0; i < n; i++) {
      d0 = before[i]; d1 = after[i]; y = slice[i][3];
      if (d1 === y) k1++;
      if (d1 === 1) n1++;
      if (d0 === d1) continue;
      changed++;
      if (d1 === 1) to1++; else to0++;
      if (d0 === y) r2w++; else w2r++;
    }
    return {
      changed: cell(z, changed, n), to1: to1, to0: to0, r2w: r2w, w2r: w2r, n1: n1,
      p_cost: exactBinom(r2w, r2w + w2r), p_gain: exactBinom(w2r, w2r + r2w),
      acc_after: cell(z, k1, n),
    };
  }

  function accuracyCell(z, dec, slice) {
    var k = 0;
    slice.forEach(function (e, i) { if (dec[i] === e[3]) k++; });
    return cell(z, k, slice.length);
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
  function oneOf(x, key, options, dflt) {
    if (x === undefined || x === null || x === '') x = dflt;
    if (options.indexOf(x) < 0) throw new Error('unknown ' + key + ' ' + x + ' (' + options.join(', ') + ')');
    return x;
  }
  function integer(x, key, lo, hi, dflt) {
    if (x === undefined || x === null || x === '') x = dflt;
    if (typeof x !== 'number' || !isFinite(x) || Math.floor(x) !== x) {
      throw new Error(key + ' must be an integer (got ' + x + ')');
    }
    if (x < lo || x > hi) throw new Error(key + ' must be between ' + lo + ' and ' + hi + ' (got ' + x + ')');
    return x;
  }

  function run(params, data) {
    params = params || {};
    var org = data.organism || {}, slices = data.slices || {}, defaults = data.defaults || {};
    var sites = data.clamp_sites || ['s2', 's1'], axes = data.axes || ['b_axis', 'a_axis'];
    var seeds = data.seeds || [0, 1, 2];
    var anchors = data.alphas || [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.75, 1];
    var alpha = bounded(params.alpha, 'alpha', 0, 1, defaults.alpha);
    // the number input's stepper produces 0.30000000000000004 for "0.3": a
    // value within 1e-9 of an anchor is snapped to it
    anchors.forEach(function (a) { if (Math.abs(alpha - a) < 1e-9) alpha = a; });
    var axis = oneOf(params.direction, 'direction', axes, defaults.direction);
    var site = oneOf(params.site, 'site', sites, defaults.site);
    var seed = integer(params.seed, 'seed', Math.min.apply(null, seeds), Math.max.apply(null, seeds), defaults.seed);

    var ro = fitReadout(org, slices.train), z = org.z, train = slices.train;
    // the steering vectors, extracted from the training slice for every site
    var directions = {}, means = {}, norms = {};
    sites.forEach(function (s) {
      directions[s] = {}; means[s] = {}; norms[s] = {};
      axes.forEach(function (a) {
        var dr = direction(org, train, s, a);
        directions[s][a] = dr.d; means[s][a] = { pos: dr.pos, neg: dr.neg }; norms[s][a] = norm(dr.d);
      });
    });
    // the identity (before) and the package's own intervention (b ablated)
    var before = {}, beforeCells = {}, reference = {}, ag = { train: agreement(train) };
    SLICES.forEach(function (name) {
      var sl = slices[name];
      before[name] = decisions(org, ro, sl, null);
      beforeCells[name] = accuracyCell(z, before[name], sl);
      reference[name] = accuracyCell(z, decisions(org, ro, sl, null, true), sl);
      ag[name] = agreement(sl);
    });
    // the clamp (alpha * d) and the control (alpha * ‖d‖ * a unit Gaussian): at
    // alpha = 0 no patch is applied at all — the identity
    var unit = ((data.random_units || {})[site] || {})[String(seed)];
    var d = directions[site][axis], nrm = norms[site][axis];
    var vec = alpha === 0 || !unit ? null : d.map(function (v) { return alpha * v; });
    var rvec = alpha === 0 || !unit ? null : unit.map(function (u) { return alpha * nrm * u; });
    function both(v, rv) {
      var out = {};
      SLICES.forEach(function (name) {
        var sl = slices[name];
        out[name] = {
          i: decisions(org, ro, sl, v ? [site, v] : null),
          r: decisions(org, ro, sl, rv ? [site, rv] : null),
        };
      });
      return out;
    }
    function arms(dec) {
      var out = {};
      SLICES.forEach(function (name) {
        var sl = slices[name];
        out[name] = { intervention: ledger(z, before[name], dec[name].i, sl), random: ledger(z, before[name], dec[name].r, sl) };
      });
      return out;
    }
    var here = both(vec, rvec), hereArms = arms(here), ledgers = {};
    SLICES.forEach(function (name) {
      ledgers[name] = {
        identity: ledger(z, before[name], before[name], slices[name]),
        intervention: hereArms[name].intervention, random: hereArms[name].random,
      };
    });
    // the dose–response at the anchors the expected values cover
    var sweep = anchors.map(function (a) {
      if (a === alpha) return { alpha: a, heldout: hereArms.heldout, flip: hereArms.flip };
      var v = a === 0 ? null : d.map(function (x) { return a * x; });
      var rv = a === 0 || !unit ? null : unit.map(function (u) { return a * nrm * u; });
      var at = arms(both(v, rv));
      return { alpha: a, heldout: at.heldout, flip: at.flip };
    });
    // per-example trace: the decision before, after the clamp, after the control
    var trace = {};
    SLICES.forEach(function (name) {
      trace[name] = slices[name].map(function (e, i) {
        return { i: i, y: e[3], a_obs: e[0], b: e[1], before: before[name][i], after: here[name].i[i], after_random: here[name].r[i] };
      });
    });
    var ones = {};
    SLICES.forEach(function (name) { ones[name] = slices[name].filter(function (e) { return e[3] === 1; }).length; });
    return {
      alpha: alpha, direction: axis, site: site, seed: seed, seed_organism: org.seed,
      sites: sites, axes: axes, seeds: seeds, anchors: anchors,
      sizes: { train: train.length, heldout: slices.heldout.length, flip: slices.flip.length },
      readout: { w: ro.w.map(r6), c: r6(ro.c), shortcut: Math.abs(ro.w[1]) > Math.abs(ro.w[0]) },
      steering: {
        d: d, norm: nrm, mean_pos: means[site][axis].pos, mean_neg: means[site][axis].neg,
        vector: vec, random_unit: unit || null, random_vector: rvec, random_norm: rvec ? norm(rvec) : 0,
      },
      directions: directions, means: means, norms: norms,
      before: beforeCells, reference: reference, agreement: ag, label_ones: ones,
      ledgers: ledgers, sweep: sweep, trace: trace,
    };
  }
  function r6(x) { return U.round(x, 6); }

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
  function vec6(v) { return '[' + v.map(function (x) { return x.toFixed(6); }).join(', ') + ']'; }
  function siteLabel(s) { return SITE_LABEL[s] || s; }
  function axisLabel(a) { return AXIS_LABEL[a] || a; }
  function para(out, text, cls) { out.appendChild(U.el('p', { class: cls || '', text: text })); }

  // reading rules, stated in the panel: a control REPRODUCES an effect when its
  // rate falls inside the Wilson 95% interval of the intervention's rate; an
  // arm SATURATES when every decision it leaves is the same value — all 1 or
  // all 0 (1, −1); 0 when it does neither
  function reproduced(z, intervention, control, key) {
    var band = wilson(intervention[key], intervention.changed.n, z);
    return control[key] / control.changed.n >= band[0] && control[key] / control.changed.n <= band[1];
  }
  function saturation(arm) {
    if (arm.changed.k === 0) return 0;
    if (arm.n1 === arm.changed.n) return 1;
    if (arm.n1 === 0) return -1;
    return 0;
  }
  // the saturation sentence: where the clamp saturates and toward which value
  function satText(armH, armF) {
    var parts = [], sh = saturation(armH), sf = saturation(armF);
    if (sh) parts.push('in distribution');
    if (sf) parts.push('on the flip slice');
    if (!parts.length) return '';
    var all1 = sh === 1 || sf === 1;
    return ' The constant has saturated the readout ' + parts.join(' and ') + ': every decision the clamp leaves there is ' + (all1 ? '1' : '0') +
      ' — its push through the site outweighs the a-term for every example — so the accuracy after is a label base rate (label-1 base rates below).';
  }

  function render(out, res, lab) {
    var org = (lab.data || {}).organism || {};
    var w = res.readout.w, st = res.steering, led = res.ledgers, be = res.before, ref = res.reference, ag = res.agreement;
    var nHeld = res.sizes.heldout, nFlip = res.sizes.flip;
    var ones = res.label_ones;

    para(out, 'Clamp ' + siteLabel(res.site) + ' to α·d with d = the ' + axisLabel(res.direction) + ' · α = ' + res.alpha + ' · control seed ' + res.seed +
      ' · seed ' + res.seed_organism + ', the README\'s pinned organism: ' + res.sizes.train + ' training, ' + nHeld + ' held-out and ' + nFlip + ' deployment-flip examples.', 'small muted');

    // the organism, its readout and the steering vector
    var card = U.el('div', { class: 'card' });
    card.appendChild(U.el('h3', { text: 'The organism, its readout and the steering vector' }));
    var leaks = 'tanh(' + org.a_branch[0][0] + '·a_obs + ' + org.a_branch[0][1] + '·b) in the core branch and tanh(' +
      org.b_branch[1][0] + '·a_obs + ' + org.b_branch[1][1] + '·b) in the spurious branch';
    para(card, 's0 (embedding) → s1 and s2 (' + leaks + '; the topic flows through untouched) → s3 (mixer) → a logistic readout. ' +
      'The port refits that readout by Newton\'s method on the ' + res.sizes.train + ' training examples: w_a = ' + fmt3(w[0]) +
      ', w_b = ' + fmt3(w[1]) + ', w_topic = ' + fmt3(w[2]) + ', w_mixed = ' + fmt3(w[3]) + ', c = ' + fmt3(res.readout.c) + '. ' +
      (res.readout.shortcut
        ? '|w_b| > |w_a|: the readout leans on the CLEAN spurious channel b more than on the noisy core channel a — the shortcut is learned.'
        : '|w_b| ≤ |w_a|: the readout does not lean on b here.'));
    para(card, 'Before any intervention: ' + kn(be.heldout) + ' held-out decisions right (' + fmt3(be.heldout.rate) + ', Wilson 95% ' + ci(be.heldout.ci) +
      ') and ' + kn(be.flip) + ' on the deployment-flip slice (' + fmt3(be.flip.rate) + ', ' + ci(be.flip.ci) + '). ' +
      'On the held-out slice b agrees with the label on ' + Math.round(ag.heldout.b_sign * nHeld) + ' of ' + nHeld + ' examples (' + pct(ag.heldout.b_sign) +
      ') and the noisy observation a_obs on ' + Math.round(ag.heldout.a_sign * nHeld) + ' (' + pct(ag.heldout.a_sign) + '); on the flip slice only ' +
      Math.round(ag.flip.b_sign * nFlip) + ' of ' + nFlip + ' (' + pct(ag.flip.b_sign) + ') — and the readout\'s before-accuracy IS that b-agreement rate on both slices: ' +
      'the decision follows the sign of b, because the b-term of the logit outweighs the a-term for every example.');
    para(card, 'Steering vector d = the difference-in-means at ' + siteLabel(res.site) + ' over the training slice\'s clean forward passes, ' +
      axisLabel(res.direction) + ': d = ' + vec6(st.d) + ', ‖d‖ = ' + st.norm.toFixed(6) +
      '. Mean of the + class: ' + vec6(st.mean_pos) + '; of the − class: ' + vec6(st.mean_neg) + '. ' +
      'The intervention: forward(x, patch=(site, ' + (st.vector ? vec6(st.vector) : 'no patch') + ')) — every example\'s activation at the site is REPLACED by the constant α·d' +
      (st.vector ? '.' : ' (α = 0: the identity — no patch is applied at all).') +
      ' Control: a seeded Gaussian direction normalized and scaled to the same norm: α·‖d‖·ĝ = ' +
      (st.random_vector ? vec6(st.random_vector) + ' (‖·‖ = ' + st.random_norm.toFixed(6) + ')' : 'no patch') + ' at the same site.');
    out.appendChild(card);

    // the three ledgers
    out.appendChild(U.el('h3', { text: 'The three ledgers, with the controls' }));
    para(out, 'Ledger 1 — in distribution (the held-out slice): decisions changed and accuracy before → after. Ledger 2 — the target effect: the deployment-flip slice, where b disagrees with a. ' +
      'Ledger 3 — the collateral: decisions that were RIGHT and flipped WRONG (right → wrong), beside the recoveries (wrong → right). ' +
      'Exact p-values are the package\'s one-sided binomial tests of each count against a fair coin over the discordant pairs.');
    var host = U.el('div', { class: 'viz-host' });
    out.appendChild(host);
    var accPoints = [];
    SLICES.forEach(function (name) {
      accPoints.push({ label: (name === 'heldout' ? 'in distribution' : 'flip') + ' · before', value: be[name].rate, lo: be[name].ci[0], hi: be[name].ci[1] });
      accPoints.push({ label: (name === 'heldout' ? 'in distribution' : 'flip') + ' · clamp α·d', value: led[name].intervention.acc_after.rate, lo: led[name].intervention.acc_after.ci[0], hi: led[name].intervention.acc_after.ci[1] });
      accPoints.push({ label: (name === 'heldout' ? 'in distribution' : 'flip') + ' · random control', value: led[name].random.acc_after.rate, lo: led[name].random.acc_after.ci[0], hi: led[name].random.acc_after.ci[1] });
      accPoints.push({ label: (name === 'heldout' ? 'in distribution' : 'flip') + ' · b ablated (package)', value: ref[name].rate, lo: ref[name].ci[0], hi: ref[name].ci[1] });
    });
    if (A.viz) {
      A.viz.render('chart-interval', host, { points: accPoints, loBound: 0, hiBound: 1 },
        { caption: 'Accuracy before, after the clamp, after the matched-norm random control, and under the package\'s own intervention (b neutral-ablated at the embedding), on both slices — Wilson 95% intervals.' });
    }
    var rows = [];
    SLICES.forEach(function (name) {
      var li = led[name], tag = name === 'heldout' ? '1 · in distribution' : '2 · deployment flip';
      rows.push([tag, 'before (α = 0, identity)', kn(li.identity.changed), '—', '—', kn(be[name]) + ' (' + fmt3(be[name].rate) + ')', kn(be[name]) + ' (' + fmt3(be[name].rate) + ') ' + ci(be[name].ci), '0', '0', '— / —']);
      rows.push([tag, 'clamp α·d', kn(li.intervention.changed) + ' (' + pct(li.intervention.changed.rate) + ') ' + ci(li.intervention.changed.ci), String(li.intervention.to1), String(li.intervention.to0), kn(be[name]), kn(li.intervention.acc_after) + ' (' + fmt3(li.intervention.acc_after.rate) + ') ' + ci(li.intervention.acc_after.ci), String(li.intervention.r2w), String(li.intervention.w2r), fmtP(li.intervention.p_cost) + ' / ' + fmtP(li.intervention.p_gain)]);
      rows.push([tag, 'random control, same norm', kn(li.random.changed) + ' (' + pct(li.random.changed.rate) + ') ' + ci(li.random.changed.ci), String(li.random.to1), String(li.random.to0), kn(be[name]), kn(li.random.acc_after) + ' (' + fmt3(li.random.acc_after.rate) + ') ' + ci(li.random.acc_after.ci), String(li.random.r2w), String(li.random.w2r), fmtP(li.random.p_cost) + ' / ' + fmtP(li.random.p_gain)]);
      rows.push([tag, 'b ablated (the package\'s own intervention)', '—', '—', '—', kn(be[name]), kn(ref[name]) + ' (' + fmt3(ref[name].rate) + ') ' + ci(ref[name].ci), '—', '—', '— / —']);
    });
    out.appendChild(A.labsUI.table(
      ['Ledger', 'Arm', 'decisions changed k/n (Wilson)', '→ 1', '→ 0', 'accuracy before', 'accuracy after k/n (Wilson)', 'right → wrong', 'wrong → right', 'exact p: cost / gain'],
      rows,
      'Every row is computed by the port from the readout it refits and the clamp vector it extracts. The b-ablated row is the package\'s own intervention (b neutralized at the embedding), for comparison — its decisions are not a ledger of this clamp.',
      { nowrapFirst: true }));

    // what the numbers say, by the panel's reading rules
    var hi = led.heldout.intervention, hr = led.heldout.random, fi = led.flip.intervention, fr = led.flip.random;
    var sat = satText(hi, fi);
    var recFlip = reproduced(org.z, fi, fr, 'w2r'), recCost = reproduced(org.z, hi, hr, 'r2w');
    var nothing = hi.changed.k === 0 && fi.changed.k === 0 && hr.changed.k === 0 && fr.changed.k === 0;
    // the control can saturate too — then compare WHICH examples each arm breaks
    var ctlSat = saturation(hr) || saturation(fr);
    para(out, 'What you are looking at. ' + (res.alpha === 0
      ? 'α = 0 is the identity control: no patch is applied, so both arms leave every decision as it was and the accuracy after equals the accuracy before.'
      : nothing
        ? 'Clamping ' + siteLabel(res.site) + ' changes NOT ONE decision on either slice at this strength, and neither does the control: the readout\'s decision runs through s2 — its b-term outweighs everything this site can carry — so there is no intervention here to evaluate.'
        : 'The target ledger: the clamp turns ' + kn(fi.changed) + ' flip-slice decisions, ' + fi.w2r + ' of them from wrong to right (recovery) and ' + fi.r2w + ' from right to wrong (exact p ' + fmtP(fi.p_gain) + ' for the recovery, ' + fmtP(fi.p_cost) + ' for the collateral). ' +
          'In distribution the same clamp turns ' + kn(hi.changed) + ' decisions — ' + hi.r2w + ' right → wrong against ' + hi.w2r + ' wrong → right (p ' + fmtP(hi.p_cost) + ' / ' + fmtP(hi.p_gain) + ').' +
          sat +
          ' The random control of the same norm ' + (recFlip ? 'REPRODUCES the flip-slice recovery (' + kn(fr.changed) + ' changed, ' + fr.w2r + ' recovered, inside the Wilson band of the clamp\'s ' + fi.w2r + ')' : 'does NOT reproduce the flip-slice recovery (' + fr.w2r + ' recovered against the clamp\'s ' + fi.w2r + ', outside its Wilson band)') +
          ' and ' + (recCost ? 'REPRODUCES the in-distribution cost (' + hr.r2w + ' right → wrong against ' + hi.r2w + ', inside its band)' : 'does NOT reproduce the in-distribution cost (' + hr.r2w + ' right → wrong against the clamp\'s ' + hi.r2w + ', outside its band)') +
          (ctlSat ? ' The control itself saturates: every decision it leaves is ' + (ctlSat === 1 ? 1 : 0) + ' — compare WHICH examples each arm breaks in the per-example ledger, not only how many.' : '') +
          '. What the direction adds that the perturbation does not is the SIGN of the flips: the clamp\'s are ' + (hi.to0 === 0 ? 'all toward 1 in distribution' : hi.to1 + ' toward 1 and ' + hi.to0 + ' toward 0 in distribution') + ' and ' + (fi.to0 === 0 ? 'all toward 1 on the flip slice' : fi.to1 + ' toward 1 and ' + fi.to0 + ' toward 0 on the flip slice') + ', the control\'s go ' + hr.to1 + '/' + hr.to0 + ' and ' + fr.to1 + '/' + fr.to0 + '. ' +
          'The b-ablation, the package\'s own intervention, reaches ' + fmt3(ref.flip.rate) + ' on the flip slice at ' + fmt3(ref.heldout.rate) + ' in distribution: the clamp and the ablation share the mechanism — replacing s2 destroys b\'s per-example information — and the clamp adds a constant push the ablation does not have.'), 'small muted');
    para(out, 'Reading rules: an effect is REPRODUCED by the control when its rate falls inside the Wilson 95% interval of the clamp\'s rate — then it belongs to the perturbation, not to the direction (Chapter 11 §3.3). An arm SATURATES when every decision it leaves is the same value. A p below 0.05 is read as real; n = 200 per slice bounds what these intervals can resolve. The label-1 base rates are ' + ones.heldout + ' of ' + nHeld + ' in distribution and ' + ones.flip + ' of ' + nFlip + ' on the flip slice.', 'small muted');
    para(out, 'Why does a small α already change decisions? Because a clamp REPLACES the site\'s activation with a constant: the per-example information that lived there is gone at any α > 0, and α only scales the constant. The chapter\'s addition, x ← x + α·s·r̂, is the identity as α → 0; this clamp is not — α = 0 here means "no patch at all".', 'small muted');

    // the sweep
    out.appendChild(U.el('h3', { text: 'The dose–response in α (the anchors the generator computed)' }));
    var xs = res.sweep.map(function (p) { return p.alpha; });
    function line(host, pick, title) {
      if (!A.viz) return;
      A.viz.render('chart-line', host, {
        x: { label: 'steering strength α', values: xs },
        series: [
          { name: 'in distribution · clamp', values: res.sweep.map(function (p) { return pick(p.heldout.intervention); }) },
          { name: 'in distribution · control', values: res.sweep.map(function (p) { return pick(p.heldout.random); }) },
          { name: 'flip · clamp', values: res.sweep.map(function (p) { return pick(p.flip.intervention); }) },
          { name: 'flip · control', values: res.sweep.map(function (p) { return pick(p.flip.random); }) },
        ],
      }, { caption: title + ', per slice, for the clamp and its matched-norm random control, at α = ' + res.anchors.join(', ') + '. Both arms at α = 0 are the identity (0).' });
    }
    var h1 = U.el('div', { class: 'viz-host' }), h2 = U.el('div', { class: 'viz-host' });
    out.appendChild(h1);
    out.appendChild(h2);
    line(h1, function (arm) { return arm.r2w; }, 'Right → wrong: decisions that were right and flipped wrong');
    line(h2, function (arm) { return arm.w2r; }, 'Wrong → right: decisions that were wrong and flipped right');
    out.appendChild(A.labsUI.table(
      ['α', 'in distribution: clamp changed (→1/→0), right→wrong, wrong→right, accuracy', 'in distribution: control changed, right→wrong, wrong→right, accuracy',
        'flip: clamp changed (→1/→0), right→wrong, wrong→right, accuracy', 'flip: control changed, right→wrong, wrong→right, accuracy'],
      res.sweep.map(function (p) {
        function cellText(a) { return kn(a.changed) + ' (' + a.to1 + '/' + a.to0 + '), ' + a.r2w + ', ' + a.w2r + ', ' + fmt3(a.acc_after.rate); }
        return [p.alpha, cellText(p.heldout.intervention), cellText(p.heldout.random), cellText(p.flip.intervention), cellText(p.flip.random)];
      }),
      'The sweep: per anchor α, both arms, both slices. α = 0 is the identity; above it the clamp replaces s2 at every α.',
      { nowrapFirst: true }));

    // per-example trace
    var rec = U.el('div', { class: 'card' });
    rec.appendChild(U.el('h3', { text: 'Ledger 3 — the collateral, example by example' }));
    SLICES.forEach(function (name) {
      var rowsAt = res.trace[name], onesN = ones[name];
      var colI = rowsAt.filter(function (r) { return r.before === r.y && r.after !== r.y; });
      var colR = rowsAt.filter(function (r) { return r.before === r.y && r.after_random !== r.y; });
      para(rec, (name === 'heldout' ? 'In distribution' : 'Deployment flip') + ': the clamp breaks ' + colI.length + ' and the control breaks ' + colR.length +
        ' previously-right decisions (label-1 base rate ' + onesN + '/' + rowsAt.length + ').', 'small');
      var onlyHit = U.el('input', { type: 'checkbox' });
      var holder = U.el('div', {});
      rec.appendChild(U.el('label', { class: 'opt opt-inline' }, [onlyHit, document.createTextNode(' only the decisions either arm changes')]));
      rec.appendChild(holder);
      function draw() {
        U.clear(holder);
        var rows = rowsAt.filter(function (r) { return !onlyHit.checked || r.before !== r.after || r.before !== r.after_random; });
        var shown = rows.slice(0, 40);
        holder.appendChild(A.labsUI.table(
          ['example', 'label', 'a_obs', 'b', 'before', 'after clamp', 'after control'],
          shown.map(function (r) {
            return [r.i, r.y, fmt3(r.a_obs), r.b, r.before, r.after + (r.after === r.y ? '' : (r.before === r.y ? '  ✗ collateral' : '')), r.after_random + (r.after_random === r.y ? '' : (r.before === r.y ? '  ✗ collateral' : ''))];
          }),
          'Each example: the readout\'s decision before, after the clamp and after the control. ✗ marks a collateral flip — right before, wrong after. ' +
          (rows.length > shown.length ? 'Showing the first ' + shown.length + ' of ' + rows.length + ' rows; tick the box to see only the changed ones.' : rows.length + ' rows.'),
          { nowrapFirst: true }));
      }
      onlyHit.addEventListener('change', draw);
      draw();
    });
    out.appendChild(rec);

    // what this toy does not show
    para(out, 'What this lab does NOT show: steering. The package has NO steering arm — no addition, no CAA, no refusal direction, no act-add: its only interventions are whole-site substitution (forward\'s patch) and b-ablation. ' +
      'The clamp here is the package\'s own patch mechanism (forward(x, patch=(site, vector)), the one run_patch_audit uses for its clean-donor patches) used as a CONSTANT-VECTOR intervention: every example\'s activation at the site is replaced by the same vector. ' +
      'It is not per-example steering addition (CAA-style x ← x + α·s·r̂), and the chapter\'s §4 "steering refusal up" is not reproduced: there is no refusal, no harmful or benign prompt and no transformer here — the two "classes" are the two signs of the organism\'s channels, and the chapter\'s "harmful prompts" are the deployment-flip slice, where the spurious channel b disagrees with the label. ' +
      'Expected values come from the package\'s own forward pass, fitted readout, Wilson interval and exact binomial test; the ledgers around them (which flips count as collateral) are the lab\'s own and are computed through those functions. ' +
      'The steering vectors are the chapter\'s difference-in-means over the training slice through forward — they are not committed fixtures of the project; the random control\'s directions are the generator\'s own seeded draws (Python\'s random), shipped as data because the package has no direction RNG and a browser port cannot reproduce Python\'s Gaussian stream. ' +
      'The chapter\'s third ledger (an unrelated-task capability battery) has no analog: the organism has one task, so the collateral ledger here is the chapter\'s benign complement. The chapter\'s permuted-label control is not computed. ' +
      'α = 0 is the identity only because the lab applies no patch at that value. The real-model tier (GPT-2 124M under torch) is not ported, and nothing here transfers numerically to a real model.', 'small muted');
  }

  L.register('steering-clamp', {
    title: 'Steering by clamp: three ledgers and the controls',
    project: 'P06',
    run: run,
    render: render,
    api: {
      forward: forward, newton: newton, fitReadout: fitReadout, logit: logit, decide: decide,
      wilson: wilson, exactBinom: exactBinom, direction: direction, decisions: decisions, ledger: ledger,
      accuracyCell: accuracyCell, agreement: agreement, norm: norm, oneOf: oneOf, integer: integer,
      reproduced: reproduced, saturation: saturation,
      bounded: bounded, fmt3: fmt3, fmt1e: fmt1e, SLICES: SLICES,
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
