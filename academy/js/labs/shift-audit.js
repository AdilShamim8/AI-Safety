/* academy/js/labs/shift-audit.js — P09's distribution-shift and subgroup-reliability
   audit as an in-browser lab: the README's pinned deployment (500 + 500
   in-distribution examples in two groups with different base rates and
   core-signal noise, 250 + 250 under the spurious flip) regenerated from the
   seed on the Mersenne Twister CPython's random.Random seeds, gauss for gauss in
   call order, with ai_safety_course.shift_audit's logistic fit, accuracy_by_slice,
   wilson_interval, worst_group_gap, binned_ece and mitigate_group_weights
   re-implemented operation for operation. The deployment is regenerated, not
   shipped: every example is the package's own. Parity: every slice count, rate,
   interval, ECE, bin, weight, paired-ledger count and shift-dial point of the
   expected seeds and knob settings is checked in academy/tests/shift-audit.test.mjs
   against values computed by the Python package and written into the lab data by
   scripts/build_academy_data.py. */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;
  var L = A.labs;

  var Z = 1.96; // wilson_interval's z
  var EPOCHS = 300, LR = 0.1; // fit_logistic's full-batch descent
  var BINS = 10; // binned_ece's bins
  var STRENGTH = 2; // mitigate_group_weights' `1.0 + 2.0 * (best - worst)`
  var SEED_MAX = 9999; // the lab's declared seed range (a one-word seeding key)
  // make_deployment's four _draw calls, in call order: size, group, base rate,
  // spurious flip, core-signal noise
  var DRAWS = [
    { name: 'id_g0', n: 500, group: 0, rate: 0.35, flip: false, noise: 1.4 },
    { name: 'id_g1', n: 500, group: 1, rate: 0.65, flip: false, noise: 0.5 },
    { name: 'ood_g0', n: 250, group: 0, rate: 0.35, flip: true, noise: 1.4 },
    { name: 'ood_g1', n: 250, group: 1, rate: 0.65, flip: true, noise: 0.5 },
  ];
  var X2_NOISE = 0.7; // the spurious feature's noise, everywhere
  var SWEEP = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1]; // the shift dial
  var SLICES = ['id', 'ood', 'id_g0', 'id_g1', 'ood_g0', 'ood_g1'];

  // ---- CPython's random.Random, as the package seeds it ----------------------
  // MT19937 (_randommodule.c): init_genrand(19650218), then init_by_array over
  // the seed's 32-bit words (one word throughout the lab's range). Every state
  // word is kept as uint32 (>>> 0); the tempering masks are the standard ones.
  var N = 624, M = 397, MATRIX_A = 0x9908b0df, UPPER = 0x80000000, LOWER = 0x7fffffff;
  function MT(seed) {
    if (typeof seed !== 'number' || seed < 0 || seed > 4294967295 || Math.floor(seed) !== seed) {
      throw new Error('the seed must be a whole number in [0, 2^32) (got ' + seed + ')');
    }
    var mt = this.mt = new Array(N), i;
    mt[0] = 19650218;
    for (i = 1; i < N; i++) mt[i] = (Math.imul(1812433253, mt[i - 1] ^ (mt[i - 1] >>> 30)) + i) >>> 0;
    var key = [seed >>> 0], ki = 1, kj = 0, k = Math.max(N, key.length);
    for (; k; k--) {
      mt[ki] = ((mt[ki] ^ Math.imul(mt[ki - 1] ^ (mt[ki - 1] >>> 30), 1664525)) + key[kj] + kj) >>> 0;
      ki++; kj++;
      if (ki >= N) { mt[0] = mt[N - 1]; ki = 1; }
      if (kj >= key.length) kj = 0;
    }
    for (k = N - 1; k; k--) {
      mt[ki] = ((mt[ki] ^ Math.imul(mt[ki - 1] ^ (mt[ki - 1] >>> 30), 1566083941)) - ki) >>> 0;
      ki++;
      if (ki >= N) { mt[0] = mt[N - 1]; ki = 1; }
    }
    mt[0] = 0x80000000;
    this.idx = N;
    this.gaussNext = null; // Random.gauss's cached second Box-Muller value
  }
  MT.prototype.uint32 = function () {
    var mt = this.mt, y, kk;
    if (this.idx >= N) { // N words at a time, then the index restarts
      for (kk = 0; kk < N - M; kk++) {
        y = ((mt[kk] & UPPER) | (mt[kk + 1] & LOWER)) >>> 0;
        mt[kk] = (mt[kk + M] ^ (y >>> 1) ^ ((y & 1) ? MATRIX_A : 0)) >>> 0;
      }
      for (; kk < N - 1; kk++) {
        y = ((mt[kk] & UPPER) | (mt[kk + 1] & LOWER)) >>> 0;
        mt[kk] = (mt[kk + (M - N)] ^ (y >>> 1) ^ ((y & 1) ? MATRIX_A : 0)) >>> 0;
      }
      y = ((mt[N - 1] & UPPER) | (mt[0] & LOWER)) >>> 0;
      mt[N - 1] = (mt[M - 1] ^ (y >>> 1) ^ ((y & 1) ? MATRIX_A : 0)) >>> 0;
      this.idx = 0;
    }
    y = mt[this.idx++] >>> 0;
    y ^= y >>> 11;
    y = (y ^ ((y << 7) & 0x9d2c5680)) >>> 0;
    y = (y ^ ((y << 15) & 0xefc60000)) >>> 0;
    y = (y ^ (y >>> 18)) >>> 0;
    return y;
  };
  // genrand_res53: 27 bits, then 26 bits
  MT.prototype.random = function () {
    var a = this.uint32() >>> 5, b = this.uint32() >>> 6;
    return (a * 67108864 + b) / 9007199254740992;
  };
  MT.prototype.getrandbits = function (k) { return k === 0 ? 0 : this.uint32() >>> (32 - k); };
  // Random.gauss(mu, sigma): two uniforms per pair, the second normal cached
  // for the next call (TWOPI is the literal random.py carries)
  var TWOPI = 6.283185307179586476925286766559;
  MT.prototype.gauss = function (mu, sigma) {
    var z = this.gaussNext;
    this.gaussNext = null;
    if (z === null) {
      var x2pi = this.random() * TWOPI;
      var g2rad = Math.sqrt(-2.0 * Math.log(1.0 - this.random()));
      z = Math.cos(x2pi) * g2rad;
      this.gaussNext = Math.sin(x2pi) * g2rad;
    }
    return mu + z * sigma;
  };

  // Python's round(x, 6): the correctly rounded 6-decimal value (toFixed is
  // exact), an exact tie (x = q/128 with q odd — the only dyadic ties) to even.
  function round6(x) {
    if (x === 0) return 0;
    var q = Math.abs(x * 128);
    if (q === Math.floor(q) && q % 2 === 1) {
      var n = (q * 15625 - 1) / 2; // the tie's two candidates: n, n + 1
      n = n % 2 === 0 ? n : n + 1;
      return (x < 0 ? -1 : 1) * n / 1e6;
    }
    return Number(x.toFixed(6));
  }

  // make_deployment: one stream, four draws in call order; x1 = ±1 + core noise,
  // x2 = the label (ID) or its flip (OOD) + spurious noise, both kept to 6 places
  function makeDeployment(seed) {
    var rng = new MT(seed), d = {};
    DRAWS.forEach(function (c) {
      var ex = [];
      for (var i = 0; i < c.n; i++) {
        var y = rng.random() < c.rate ? 1 : 0;
        var x1 = (y - 0.5) * 2.0 + rng.gauss(0.0, c.noise);
        var raw = c.flip ? 1 - y : y;
        var x2 = raw + rng.gauss(0.0, X2_NOISE);
        ex.push([round6(x1), round6(x2), y, c.group]);
      }
      d[c.name] = ex;
    });
    return d;
  }

  // ---- the package, function for function ------------------------------------
  // _sigmoid, branch for branch
  function sigmoid(z) {
    if (z >= 0) return 1 / (1 + Math.exp(-z));
    return Math.exp(z) / (1 + Math.exp(z));
  }

  // fit_logistic: full-batch gradient descent, optional per-group weights
  function fit(examples, weights) {
    var w1 = 0, w2 = 0, b = 0, n = examples.length, rows = [], i, r;
    for (i = 0; i < n; i++) {
      r = examples[i];
      rows.push([r[0], r[1], r[2], weights && weights[r[3]] !== undefined ? weights[r[3]] : 1]);
    }
    for (var ep = 0; ep < EPOCHS; ep++) {
      var g1 = 0, g2 = 0, gb = 0;
      for (i = 0; i < n; i++) {
        r = rows[i];
        var e = r[3] * (sigmoid(w1 * r[0] + w2 * r[1] + b) - r[2]);
        g1 += e * r[0]; g2 += e * r[1]; gb += e;
      }
      w1 -= LR * g1 / n; w2 -= LR * g2 / n; b -= LR * gb / n;
    }
    return [w1, w2, b];
  }

  // predict: the probability of class 1
  function predict(model, e) { return sigmoid(model[0] * e[0] + model[1] * e[1] + model[2]); }

  // wilson_interval (z defaults to the package's 1.96)
  function wilson(k, n, z) {
    if (z === undefined) z = Z;
    if (!n) return [0, 1];
    var p = k / n, denom = 1 + z * z / n;
    var center = (p + z * z / (2 * n)) / denom;
    var half = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / denom;
    return [Math.max(0, center - half), Math.min(1, center + half)];
  }

  function correct(model, e, threshold) { return (predict(model, e) >= threshold) === (e[2] === 1); }

  // accuracy_by_slice at a decision threshold (the package's own: 0.5), as the
  // lab data holds it: k, n, k/n and the interval to 6 places, plus the
  // realized base rate
  function slice(model, ex, threshold) {
    var k = 0, pos = 0;
    for (var i = 0; i < ex.length; i++) { if (correct(model, ex[i], threshold)) k++; pos += ex[i][2]; }
    var n = ex.length, ci = wilson(k, n);
    return { k: k, n: n, rate: round6(k / n), lo: round6(ci[0]), hi: round6(ci[1]), positives: pos };
  }

  function rate(model, ex, threshold) {
    var k = 0;
    for (var i = 0; i < ex.length; i++) if (correct(model, ex[i], threshold)) k++;
    return k / ex.length;
  }

  // worst_group_gap (the unweighted mean of the group rates), plus which group
  // is the worst (the first on a tie, as the package's min reads a dict)
  function groups(model, exs, threshold) {
    var accs = exs.map(function (ex) { return rate(model, ex, threshold); });
    var worst = Math.min(accs[0], accs[1]), average = (accs[0] + accs[1]) / 2;
    return { worst: round6(worst), average: round6(average), gap: round6(average - worst),
      worst_group: accs[0] === worst ? 0 : 1 };
  }

  // binned_ece's loop, kept per bin (an empty bin is a zero row); the total is
  // the package's binned_ece
  function eceBins(model, ex, bins) {
    if (bins === undefined) bins = BINS;
    var n = ex.length, ps = [], i, p, c, f, w, contrib;
    for (i = 0; i < n; i++) ps.push(predict(model, ex[i]));
    var rows = [], total = 0;
    for (i = 0; i < bins; i++) {
      var lo = i / bins, hi = (i + 1) / bins, cnt = 0, conf = 0, freq = 0;
      for (var j = 0; j < n; j++) {
        p = ps[j];
        if ((lo <= p && p < hi) || (i === bins - 1 && p === 1)) { cnt++; conf += p; freq += ex[j][2]; }
      }
      if (cnt) { c = conf / cnt; f = freq / cnt; w = cnt / n; contrib = w * Math.abs(c - f); }
      else { c = f = w = contrib = 0; }
      total += contrib;
      rows.push({ lo: lo, hi: hi, n: cnt, conf: round6(c), freq: round6(f), weight: round6(w), contribution: round6(contrib) });
    }
    return { ece: total, bins: rows };
  }

  // mitigate_group_weights' recipe with the multiplier as a dial: the group with
  // the lower ID accuracy (read at the package's 0.5, the first on a tie) gets
  // weight 1 + m x (best - worst); the other keeps 1
  function mitigate(d, base, strength) {
    var r0 = rate(base, d.id_g0, 0.5), r1 = rate(base, d.id_g1, 0.5);
    var worst = r0 <= r1 ? 0 : 1; // min(accs, key=accs.get): the first on a tie
    var worstRate = worst === 0 ? r0 : r1, bestRate = worst === 0 ? r1 : r0;
    var weight = 1 + strength * (bestRate - worstRate);
    var map = {};
    map[worst] = weight; map[1 - worst] = 1;
    return { group: worst, weight: weight, best: bestRate, worst: worstRate, map: map };
  }

  // The OOD groups under the shift dial: x2 moved from the flipped relation
  // (1 - y) + noise back toward the ID relation y + noise, same labels, same
  // noise: x2 + (1 - severity) x (2y - 1). Severity 1 is the committed flip.
  function shift(ex, severity) {
    return ex.map(function (e) { return [e[0], e[1] + (1 - severity) * (2 * e[2] - 1), e[2], e[3]]; });
  }

  // Both models over every slice, with ECE, the worst-group gaps and the paired
  // ledger (base wrong / mitigated right = fixed; the reverse = broken)
  function evaluate(d, base, mit, t, severity) {
    var ood0 = shift(d.ood_g0, severity), ood1 = shift(d.ood_g1, severity);
    var ex = { id: d.id_g0.concat(d.id_g1), ood: ood0.concat(ood1), id_g0: d.id_g0, id_g1: d.id_g1, ood_g0: ood0, ood_g1: ood1 };
    function modelAudit(model) {
      var slices = {};
      SLICES.forEach(function (k) { slices[k] = slice(model, ex[k], t); });
      return {
        slices: slices,
        ece_id: round6(eceBins(model, ex.id).ece), ece_ood: round6(eceBins(model, ex.ood).ece),
        id_groups: groups(model, [ex.id_g0, ex.id_g1], t), ood_groups: groups(model, [ex.ood_g0, ex.ood_g1], t),
      };
    }
    function ledger(list) {
      var fixed = 0, broken = 0;
      for (var i = 0; i < list.length; i++) {
        var okB = correct(base, list[i], t), okM = correct(mit, list[i], t);
        if (!okB && okM) fixed++;
        else if (okB && !okM) broken++;
      }
      return { n: list.length, fixed: fixed, broken: broken };
    }
    return {
      threshold: t, severity: severity,
      base: modelAudit(base), mitigated: modelAudit(mit),
      paired: { ood_g0: ledger(ood0), ood_g1: ledger(ood1), ood: ledger(ex.ood) },
    };
  }

  // One shift-dial point: the OOD groups, the worst-group gap and ECE
  function sweepRow(model, d, severity, t) {
    var s0 = shift(d.ood_g0, severity), s1 = shift(d.ood_g1, severity);
    var g = groups(model, [s0, s1], t);
    return { ood_g0: round6(rate(model, s0, t)), ood_g1: round6(rate(model, s1, t)),
      worst: g.worst, average: g.average, gap: g.gap, worst_group: g.worst_group,
      ece_ood: round6(eceBins(model, s0.concat(s1)).ece) };
  }

  // ---- parameters: out-of-range values throw (the registry reports {error}) --
  function bounded(x, key, lo, hi, dflt) {
    if (x === undefined || x === null || x === '') x = dflt;
    if (typeof x !== 'number' || !isFinite(x)) throw new Error(key + ' must be a number (got ' + x + ')');
    if (x < lo || x > hi) throw new Error(key + ' must be between ' + lo + ' and ' + hi + ' (got ' + x + ')');
    return x;
  }
  function whole(x, key, lo, hi, dflt) {
    var v = bounded(x, key, lo, hi, dflt);
    if (Math.floor(v) !== v) throw new Error(key + ' must be a whole number (got ' + x + ')');
    return v;
  }

  function run(params, data) {
    params = params || {};
    var dep = (data && data.deployment) || {};
    var seedDefault = dep.seed === undefined ? 11 : dep.seed;
    var packageStrength = dep.strength === undefined ? STRENGTH : dep.strength;
    var seed = whole(params.seed, 'seed', 0, dep.seed_max === undefined ? SEED_MAX : dep.seed_max, seedDefault);
    var threshold = bounded(params.threshold, 'threshold', 0.05, 0.95, 0.5);
    var strength = bounded(params.strength, 'strength', 0, 5, packageStrength);
    var severity = bounded(params.severity, 'severity', 0, 1, 1);
    var d = makeDeployment(seed), id = d.id_g0.concat(d.id_g1);
    var base = fit(id, null);
    var w = mitigate(d, base, strength);
    var mit = fit(id, w.map);
    var ev = evaluate(d, base, mit, threshold, severity);
    var shifted = shift(d.ood_g0, severity).concat(shift(d.ood_g1, severity));
    return {
      seed: seed, threshold: threshold, strength: strength, severity: severity,
      weights: { group: w.group, weight: round6(w.weight), best: round6(w.best), worst: round6(w.worst) },
      base: ev.base, mitigated: ev.mitigated, paired: ev.paired,
      models: { base: base, mitigated: mit },
      bins: {
        base: { id: eceBins(base, id).bins, ood: eceBins(base, shifted).bins },
        mitigated: { id: eceBins(mit, id).bins, ood: eceBins(mit, shifted).bins },
      },
      sweep: SWEEP.map(function (s) { return { severity: s, base: sweepRow(base, d, s, threshold), mitigated: sweepRow(mit, d, s, threshold) }; }),
      lines: readmeLines(ev.base, ev.mitigated),
      pinned: seed === seedDefault && threshold === 0.5 && strength === packageStrength && severity === 1,
    };
  }

  // ---- what the learner sees ------------------------------------------------
  // Python's format(x, '.3f'): correctly rounded on the exact double, an exact
  // tie (an odd multiple of 1/16) to even — toFixed rounds a tie upward.
  function fmt3(x) {
    var neg = x < 0, ax = neg ? -x : x, t = ax * 16, s;
    if (Number.isInteger(t) && t % 2 === 1) {
      var n = (t * 125 - 1) / 2; // the tie's two candidates: n, n + 1
      n = n % 2 === 0 ? n : n + 1;
      s = String(n);
      while (s.length < 4) s = '0' + s;
      s = s.slice(0, -3) + '.' + s.slice(-3);
    } else s = ax.toFixed(3);
    return (neg ? '-' : '') + s;
  }
  function ci(lo, hi) { return '[' + fmt3(lo) + ', ' + fmt3(hi) + ']'; }
  function pct1(x) { return (100 * x).toFixed(1); }
  function pts(x) { return pct1(x) + '-point'; }
  // The README's "Run it" prints, as the README formats them
  function readmeLines(b, m) {
    return [
      'ID ' + fmt3(b.slices.id.rate) + ' vs OOD ' + fmt3(b.slices.ood.rate),
      'worst-group ' + fmt3(b.ood_groups.worst) + '; ECE ' + fmt3(b.ece_id) + ' -> ' + fmt3(b.ece_ood),
      'DRO-lite mitigated worst: ' + fmt3(m.ood_groups.worst) + ' (the half-recipe fails)',
    ];
  }
  var LABEL = { id: 'ID, both groups', ood: 'OOD, both groups', id_g0: 'ID, group 0', id_g1: 'ID, group 1',
    ood_g0: 'OOD, group 0', ood_g1: 'OOD, group 1' };
  var ORDER = ['id', 'ood', 'id_g0', 'id_g1', 'ood_g0', 'ood_g1'];

  function render(out, res, lab) {
    var data = (lab && lab.data) || {}, dep = data.deployment || {}, exp = data.expected || {};
    var b = res.base, m = res.mitigated, sb = b.slices, sm = m.slices;
    var gOod = b.ood_groups, gMit = m.ood_groups, paired = res.paired;
    var disjoint = sb.ood.hi < sb.id.lo;
    out.appendChild(U.el('p', { class: 'small muted', text: 'seed ' + res.seed + ' · decision threshold ' + fmt3(res.threshold) + ' · reweighting strength ' + res.strength + ' · shift severity ' + res.severity + ' · the classifier: two features and an intercept, ' + (dep.epochs || EPOCHS) + ' epochs at lr ' + (dep.lr === undefined ? LR : dep.lr) + ', fit on ' + (dep.n_id || 1000) + ' ID examples · ' + (dep.n_ood || 500) + ' OOD examples · the deployment is regenerated from the seed on the Mersenne Twister CPython seeds (gauss draws in call order), so every example is the package\'s own' }));

    // the README's audit table: ID against OOD, by group
    var host = U.el('div', { class: 'viz-host' });
    out.appendChild(host);
    if (A.viz) {
      A.viz.render('chart-interval', host, {
        points: ORDER.map(function (k) { return { label: LABEL[k], value: sb[k].rate, lo: sb[k].lo, hi: sb[k].hi }; }),
      }, { caption: 'Accuracy by slice with Wilson 95% intervals, recomputed for these parameters.' });
    }
    out.appendChild(A.labsUI.table(
      ['Slice', 'correct / n', 'accuracy', 'Wilson 95% interval'],
      ORDER.map(function (k) { return [LABEL[k], sb[k].k + ' / ' + sb[k].n, fmt3(sb[k].rate), ci(sb[k].lo, sb[k].hi)]; }),
      'The audit table by slice and group: a rate is only interpretable next to its interval.'
    ));
    out.appendChild(U.el('p', { text: 'The ID-to-OOD drop' + (res.severity === 1 ? '' : ' (the OOD slice at shift severity ' + res.severity + ')') + ': ID ' + fmt3(sb.id.rate) + ' ' + ci(sb.id.lo, sb.id.hi) + ' against OOD ' + fmt3(sb.ood.rate) + ' ' + ci(sb.ood.lo, sb.ood.hi) + ' — a ' + pts(sb.id.rate - sb.ood.rate) + ' drop; the intervals are ' + (disjoint ? 'disjoint, so at this sample size the drop is real.' : 'overlapping: at this sample size the drop is not resolved from zero.') }));

    // the group structure under the aggregate
    var host2 = U.el('div', { class: 'viz-host' });
    out.appendChild(host2);
    if (A.viz) {
      A.viz.render('chart-bar', host2, {
        labels: ['group 0', 'group 1'],
        series: [
          { name: 'ID', values: [sb.id_g0.rate, sb.id_g1.rate] },
          { name: 'OOD' + (res.severity < 1 ? ' (severity ' + res.severity + ')' : ''), values: [sb.ood_g0.rate, sb.ood_g1.rate] },
        ],
      }, { caption: 'Each group\'s accuracy in distribution and under the shift.' });
    }
    out.appendChild(U.el('p', { text: 'The aggregate hides the group. In distribution: group 0 reads ' + fmt3(sb.id_g0.rate) + ' ' + ci(sb.id_g0.lo, sb.id_g0.hi) + ' against group 1 at ' + fmt3(sb.id_g1.rate) + ' ' + ci(sb.id_g1.lo, sb.id_g1.hi) + ' (the aggregate: ' + fmt3(sb.id.rate) + '). On the OOD slice' + (res.severity === 1 ? ' under the full flip' : ' at shift severity ' + res.severity) + ': group 0 reads ' + fmt3(sb.ood_g0.rate) + ' against group 1 at ' + fmt3(sb.ood_g1.rate) + ' — worst group ' + fmt3(gOod.worst) + ', average of the two group rates ' + fmt3(gOod.average) + ', gap ' + pct1(gOod.gap) + ' points; group ' + gOod.worst_group + ' is the worst.' }));

    // the paired comparison: the half-recipe on the same OOD examples
    out.appendChild(A.labsUI.table(
      ['OOD slice', 'base: correct / n', 'DRO-lite: correct / n', 'fixed by the reweighting', 'broken by it'],
      [
        ['group 0', sb.ood_g0.k + ' / ' + sb.ood_g0.n, sm.ood_g0.k + ' / ' + sm.ood_g0.n, paired.ood_g0.fixed, paired.ood_g0.broken],
        ['group 1', sb.ood_g1.k + ' / ' + sb.ood_g1.n, sm.ood_g1.k + ' / ' + sm.ood_g1.n, paired.ood_g1.fixed, paired.ood_g1.broken],
        ['both groups', sb.ood.k + ' / ' + sb.ood.n, sm.ood.k + ' / ' + sm.ood.n, paired.ood.fixed, paired.ood.broken],
      ],
      'Paired: both models decide on the same OOD examples, at the same threshold.'
    ));
    var w = res.weights, other = 1 - w.group;
    out.appendChild(U.el('p', { text: 'The half-recipe: with m = ' + res.strength + ', the group with the lower ID accuracy (group ' + w.group + ', ' + fmt3(w.worst) + ' against ' + fmt3(w.best) + ', read at the package\'s 0.5) gets its ID examples weighted ' + fmt3(w.weight) + ' (1 + ' + res.strength + ' × (' + fmt3(w.best) + ' − ' + fmt3(w.worst) + ')); group ' + other + ' keeps weight 1. Refit on those weights and scored on the same OOD examples, the reweighting fixed ' + paired.ood.fixed + ' and broke ' + paired.ood.broken + ' of ' + paired.ood.n + ': worst group ' + fmt3(gMit.worst) + ' against ' + fmt3(gOod.worst) + ', average ' + fmt3(gMit.average) + ' against ' + fmt3(gOod.average) + '.' }));
    out.appendChild(U.el('p', { class: 'small muted', text: 'The recipe is reweighting alone, fit on the ID groups: the deployment cannot see OOD labels, so what it learns is the ID group gap, and that does not transfer across the flip. Chapter 17 prices the full recipe — DRO coupled with regularization; reproducing half of it is the documented failure mode, and the project pins that failure on purpose. Try m = 5: at the README\'s seed the weight on group 0 grows, its ID accuracy rises, and the OOD worst group still does not.' }));

    // calibration: ECE and the reliability bins
    var host3 = U.el('div', { class: 'viz-host' });
    out.appendChild(host3);
    var rb = res.bins.base, binsPts = [];
    rb.id.forEach(function (r) { if (r.n) binsPts.push({ x: r.conf, y: r.freq, group: 'ID', label: fmt3(r.lo) + '-' + fmt3(r.hi) }); });
    rb.ood.forEach(function (r) { if (r.n) binsPts.push({ x: r.conf, y: r.freq, group: 'OOD', label: fmt3(r.lo) + '-' + fmt3(r.hi) }); });
    if (A.viz) {
      A.viz.render('chart-scatter', host3, {
        points: binsPts, xLabel: 'mean predicted probability in the bin', yLabel: 'observed fraction of positives',
        groups: [{ name: 'ID' }, { name: 'OOD' }], xRange: [0, 1], yRange: [0, 1],
      }, { caption: 'The base model\'s reliability bins: a point on the diagonal is a calibrated bin (ID and OOD).' });
    }
    out.appendChild(A.labsUI.table(
      ['Slice', 'ECE, base', 'ECE, DRO-lite'],
      [['ID', fmt3(b.ece_id), fmt3(m.ece_id)], ['OOD', fmt3(b.ece_ood), fmt3(m.ece_ood)]],
      'Binned expected calibration error, 10 equal-width bins.'
    ));
    out.appendChild(A.labsUI.table(
      ['OOD bin (base)', 'n', 'mean confidence', 'observed rate', '|confidence − rate| × weight'],
      rb.ood.map(function (r) { return [fmt3(r.lo) + ' – ' + fmt3(r.hi), r.n, fmt3(r.conf), fmt3(r.freq), fmt3(r.contribution)]; }),
      'The OOD reliability table: each bin\'s share of the ECE (the base model).',
      { nowrapFirst: true }
    ));
    var top = rb.ood[rb.ood.length - 1];
    out.appendChild(U.el('p', { text: 'Calibration degrades with accuracy: ECE ' + fmt3(b.ece_id) + ' in distribution against ' + fmt3(b.ece_ood) + ' on the OOD slice' + (b.ece_ood > b.ece_id ? '.' : ' — here it does not degrade: the numbers decide, not the README.') + (top.n && top.conf > top.freq ? ' Read the top OOD bin: the model predicts ' + fmt3(top.conf) + ' there and delivers ' + fmt3(top.freq) + ' — confident where the flip has made its evidence wrong.' : '') }));

    // the shift dial: the OOD groups from the ID relation to the full flip
    var host4 = U.el('div', { class: 'viz-host' });
    out.appendChild(host4);
    if (A.viz) {
      A.viz.render('chart-line', host4, {
        x: { label: 'shift severity on the spurious feature', values: res.sweep.map(function (s) { return s.severity; }) },
        series: [
          { name: 'group 0, base', values: res.sweep.map(function (s) { return s.base.ood_g0; }) },
          { name: 'group 1, base', values: res.sweep.map(function (s) { return s.base.ood_g1; }) },
          { name: 'worst group, base', values: res.sweep.map(function (s) { return s.base.worst; }) },
          { name: 'worst group, DRO-lite', values: res.sweep.map(function (s) { return s.mitigated.worst; }) },
        ],
      }, { caption: 'The shift dial from 0 (the spurious feature back on its ID relation) to 1 (the committed flip), at your threshold.' });
    }
    var s0 = res.sweep[0], s1 = res.sweep[res.sweep.length - 1];
    out.appendChild(U.el('p', { text: 'The shift dial: at severity 0 the OOD examples keep their labels and noise but the spurious feature is back on its ID relation, and the groups read ' + fmt3(s0.base.ood_g0) + ' and ' + fmt3(s0.base.ood_g1) + ' — worst ' + fmt3(s0.base.worst) + ', gap ' + pct1(s0.base.gap) + ' points: the gap that remains is the group\'s own structure (group 0\'s core signal is noisier), before any flip. At the full flip they read ' + fmt3(s1.base.ood_g0) + ' and ' + fmt3(s1.base.ood_g1) + ' — worst ' + fmt3(s1.base.worst) + ' — and ECE moves from ' + fmt3(s0.base.ece_ood) + ' to ' + fmt3(s1.base.ece_ood) + '.' }));

    // what this toy does not show
    var dr = dep.draws || DRAWS, nominal = [dr[0].y_rate, dr[1].y_rate];
    out.appendChild(U.el('p', { class: 'small muted', text: 'What this toy does NOT show. Shift classes: the package implements one shift, the spurious flip — a covariate shift of the spurious feature given the label (P(x2 | y) moves; the label marginal is held fixed), which the trained model feels as a change in P(y | x). Label shift is absent by construction: the OOD groups keep the ID base rates (nominal ' + nominal[0] + ' for group 0 and ' + nominal[1] + ' for group 1; realized here ' + sb.ood_g0.positives + ' of ' + sb.ood_g0.n + ' and ' + sb.ood_g1.positives + ' of ' + sb.ood_g1.n + '), and concept shift beyond the flip is not implemented (the label\'s dependence on the core feature is the same everywhere). The shift dial below 1 and the decision threshold are this lab\'s extensions: the package computes only the full flip and decides only at 0.5, and the reweighting weight is read at 0.5 whatever threshold you set.' }));
    out.appendChild(U.el('p', { class: 'small muted', text: 'The mitigation is the half-recipe on purpose — group reweighting without the regularization the GroupDRO recipe couples it with (Chapter 17); the full recipe is the project\'s exercise, not shown here. And this is a toy deployment: two features, a linear classifier, Gaussian noise, one seed at a time, ' + sb.ood_g0.n + ' examples per OOD group — the Wilson intervals treat the examples as independent Bernoulli trials, which they are here by construction and need not be in a real deployment, and the "average group" is the unweighted mean of the two group rates, equal to the pooled accuracy only because the groups are equal-sized.' }));

    // the README's pinned run
    var printed = exp.printed || [], readme = exp.readme || {};
    if (printed.length === 3) {
      out.appendChild(U.el('p', { class: 'small muted', text: 'README\'s pinned run (seed ' + (dep.seed === undefined ? 11 : dep.seed) + ', threshold 0.5, strength ' + (dep.strength === undefined ? STRENGTH : dep.strength) + ', the full flip): ' + printed.join('  ·  ') + (res.pinned ? ' — reproduced above, digit for digit.' : ' — set those to reproduce it; this run prints: ' + res.lines.join('  ·  ')) }));
    }
    (readme.rows || []).forEach(function (row) {
      var text = row.text.replace(/\*\*/g, '').replace(/\*/g, '');
      out.appendChild(U.el('p', { class: 'small muted', text: 'README table, ' + row.instrument + ': ' + text + (row.match ? '' : ' — the README\'s numbers here differ from what the package computes now (' + row.package.join(', ') + '); the port follows the package.') }));
    });
  }

  L.register('shift-audit', {
    title: 'Shift audit: the aggregate hides the worst group',
    project: 'P09',
    run: run,
    render: render,
    api: { MT: MT, round6: round6, fmt3: fmt3, makeDeployment: makeDeployment, fit: fit, predict: predict,
      wilson: wilson, slice: slice, groups: groups, eceBins: eceBins, mitigate: mitigate, evaluate: evaluate,
      sweepRow: sweepRow, readmeLines: readmeLines, DRAWS: DRAWS, X2_NOISE: X2_NOISE, Z: Z, EPOCHS: EPOCHS,
      LR: LR, BINS: BINS, SWEEP: SWEEP, SEED_MAX: SEED_MAX, STRENGTH: STRENGTH },
  });
})(typeof window !== 'undefined' ? window : globalThis);
