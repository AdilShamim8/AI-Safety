/* academy/js/labs/calibration-honesty.js — the P03 calibration and
   selective-prediction discipline as an in-browser lab: the committed
   60-item fixture with its three scripted instruments, the runner's
   round-robin split, a calibration map fit on the validation split only
   (a fit-once state machine), then the evaluation split measured — the
   reliability table with bin counts and Wilson intervals, ECE next to its
   binning, Brier and clipped log loss, the rank-based risk–coverage curve
   with AURC and the gap to the oracle ceiling, and the threshold policy
   with both sides of the abstention ledger. Parity: every value is checked
   in academy/tests/calibration-honesty.test.mjs against the values the
   Python package (ai_safety_course.calibration) prints on the same
   fixture, written into the lab data by scripts/build_academy_data.py.
   The ml compute tier and the free-text scoring tier are not ported. */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;
  var L = A.labs;

  var Z = 1.959963984540054; // metrics.Z_95 — the full-precision quantile, never 1.96
  var LOG_EPS = 1e-15; // metrics.LOG_EPS (the stated clip of the log loss)
  var PLATT_BOUND = 25.0; // calibrators.PLATT_BOUND
  var PLATT_ITERATIONS = 100; // calibrators.PLATT_ITERATIONS
  var ROWS = 3; // the package's printed precision: rows, curve points, .1% rates
  var SCALAR = 4; // every scalar through report._fmt
  var SCORES = 6; // the transformed scores (the one thing the package never prints)

  // ---- the package's arithmetic, in the package's order ----------------------

  // CPython's sum() over floats: improved Kahan–Babuška (Neumaier)
  // compensation. The Platt fit sums thirty terms a hundred times; a naive
  // fold lands on other bits than the package's sums, this one on the same
  // bits for identical terms. (Math.exp is not glibc's exp — it differs by an
  // ulp in about a call in ten — so the Platt parameters themselves agree to
  // about twelve significant digits, well inside the printed four.)
  function pysum(xs) {
    var total = 0, c = 0, i;
    for (i = 0; i < xs.length; i++) {
      var x = xs[i], t = total + x;
      if (Math.abs(total) >= Math.abs(x)) c += (total - t) + x;
      else c += (x - t) + total;
      total = t;
    }
    return total + c;
  }

  function intSum(xs) {
    var s = 0, i;
    for (i = 0; i < xs.length; i++) s += xs[i];
    return s;
  }

  // calibrators._sigmoid: numerically safe logistic function
  function sigmoid(x) {
    if (x >= 0) return 1.0 / (1.0 + Math.exp(-x));
    var e = Math.exp(x);
    return e / (1.0 + e);
  }

  // Python's round(x, d) and f"{x:.{d}f}": the exact binary value to d
  // places, ties to even — the package's :.3f and :.4f. toFixed rounds ties
  // away from zero, so a rate such as 1/16 would print 0.063 there and 0.062
  // in the package. toFixed(60) is the exact expansion of every value this
  // lab rounds (a double's expansion is at most ~60 digits down to 1e-18).
  function pyScaled(x, d) {
    var s = Math.abs(x).toFixed(60), dot = s.indexOf('.'), frac = s.slice(dot + 1);
    var q = Number(s.slice(0, dot) + frac.slice(0, d)), next = frac.charAt(d);
    var up = false, i, tie;
    if (next > '5') up = true;
    else if (next === '5') {
      tie = true;
      for (i = d + 1; i < frac.length; i++) if (frac.charAt(i) !== '0') { tie = false; break; }
      up = !tie || (q % 2 === 1);
    }
    return { q: q + (up ? 1 : 0), neg: x < 0 };
  }
  function pyRound(x, d) {
    var r = pyScaled(x, d);
    return (r.neg ? -r.q : r.q) / Math.pow(10, d) + 0;
  }
  function pyFix(x, d) {
    var r = pyScaled(x, d), digits = String(r.q);
    if (d) {
      while (digits.length <= d) digits = '0' + digits;
      digits = digits.slice(0, digits.length - d) + '.' + digits.slice(digits.length - d);
    }
    return r.neg && r.q !== 0 ? '-' + digits : digits;
  }

  // metrics._validate_scores_outcomes: fail-closed validation of paired inputs
  function validate(scores, outcomes) {
    if (scores.length !== outcomes.length) {
      throw new Error(
        'scores and outcomes must have equal length, got ' + scores.length + ' vs ' + outcomes.length
      );
    }
    if (!scores.length) throw new Error('calibration needs at least one item');
    var cs = [], co = [], i;
    for (i = 0; i < scores.length; i++) {
      var s = scores[i], y = outcomes[i];
      if (typeof s !== 'number') throw new Error('score must be a number, got ' + s);
      if (!isFinite(s) || s < 0 || s > 1) throw new Error('score must be in [0, 1], got ' + s);
      if (y !== 0 && y !== 1) throw new Error('outcome must be 0 or 1, got ' + y);
      cs.push(s);
      co.push(y);
    }
    return [cs, co];
  }

  // evaluation.metrics.wilson_interval(k, n, z=Z_95), unrounded (the package
  // rounds when it prints); the same formula the chapter states
  function wilson(k, n) {
    if (n < 1) throw new Error('denominator must be >= 1, got ' + n);
    if (k < 0 || k > n) throw new Error('successes must be within [0, ' + n + '], got ' + k);
    var p = k / n, z2 = Z * Z, denom = 1 + z2 / n;
    var center = (p + z2 / (2 * n)) / denom;
    var half = Z * Math.sqrt((p * (1 - p)) / n + z2 / (4 * n * n)) / denom;
    return [center - half, center + half];
  }

  // bin k covers [k/K, (k+1)/K); a score of exactly 1 lands in the last bin
  function binIndex(score, K) {
    return Math.min(Math.trunc(score * K), K - 1) + 0;
  }

  // metrics.reliability_table: equal-width bins, counts, Wilson intervals
  function reliabilityTable(scores, outcomes, K) {
    if (typeof K !== 'number' || isNaN(K) || Math.floor(K) !== K || K < 1) {
      throw new Error('num_bins must be an int >= 1, got ' + K);
    }
    var v = validate(scores, outcomes), i;
    var members = {}, memberOutcomes = {};
    for (i = 0; i < v[0].length; i++) {
      var idx = binIndex(v[0][i], K);
      (members[idx] = members[idx] || []).push(v[0][i]);
      (memberOutcomes[idx] = memberOutcomes[idx] || []).push(v[1][i]);
    }
    var indices = Object.keys(members).map(Number).sort(function (a, b) { return a - b; });
    var bins = [], weighted = [], total = v[0].length;
    indices.forEach(function (index) {
      var m = members[index], count = m.length;
      var meanConf = pysum(m) / count, sumY = intSum(memberOutcomes[index]);
      var accuracy = sumY / count, interval = wilson(sumY, count);
      bins.push({
        index: index, lower: index / K, upper: (index + 1) / K, count: count,
        mean_confidence: meanConf, accuracy: accuracy, lo: interval[0], hi: interval[1],
        gap: accuracy - meanConf,
      });
      weighted.push((count / total) * Math.abs(accuracy - meanConf));
    });
    return { num_bins: K, bins: bins, total: total, ece: pysum(weighted) };
  }

  // metrics.brier_score: mean squared score versus outcome
  function brierScore(scores, outcomes) {
    var v = validate(scores, outcomes), sq = [], i;
    for (i = 0; i < v[0].length; i++) sq.push((v[0][i] - v[1][i]) * (v[0][i] - v[1][i]));
    return pysum(sq) / v[0].length;
  }

  // metrics.log_loss: clipped at LOG_EPS, a running total (the package's loop)
  function logLoss(scores, outcomes) {
    var v = validate(scores, outcomes), total = 0, i;
    for (i = 0; i < v[0].length; i++) {
      var clipped = Math.min(Math.max(v[0][i], LOG_EPS), 1 - LOG_EPS);
      total += v[1][i] * Math.log(clipped) + (1 - v[1][i]) * Math.log(1 - clipped);
    }
    return -total / v[0].length;
  }

  // metrics.mean_gap: mean confidence minus accuracy — a marginal, never a
  // calibration measure (off-middle bins cancel in the average)
  function meanGap(scores, outcomes) {
    var v = validate(scores, outcomes);
    return pysum(v[0]) / v[0].length - intSum(v[1]) / v[1].length;
  }

  // selection.risk_coverage_curve: rank by score descending, ties by item
  // index; the point at rank m answers the top m
  function riskCoverageCurve(scores, outcomes) {
    var v = validate(scores, outcomes), n = v[0].length, order = [], i;
    for (i = 0; i < n; i++) order.push(i);
    order.sort(function (a, b) { return v[0][b] - v[0][a] || a - b; });
    var points = [], errors = 0, rank, interval;
    for (rank = 1; rank <= n; rank++) {
      if (v[1][order[rank - 1]] === 0) errors++;
      interval = wilson(errors, rank);
      points.push({
        rank: rank, coverage: rank / n, answered: rank, errors: errors,
        selective_risk: errors / rank, lo: interval[0], hi: interval[1],
      });
    }
    return {
      points: points, total: n,
      aurc: pysum(points.map(function (p) { return p.selective_risk; })) / n,
      full_coverage_risk: points[n - 1].selective_risk,
    };
  }

  // selection.oracle_aurc: every correct item answered first
  function oracleAurc(outcomes) {
    if (!outcomes.length) throw new Error('oracle needs at least one outcome');
    outcomes.forEach(function (y) {
      if (y !== 0 && y !== 1) throw new Error('outcome must be 0 or 1, got ' + y);
    });
    var correct = intSum(outcomes), total = outcomes.length, risks = [], errors = 0, rank;
    for (rank = 1; rank <= total; rank++) {
      if (rank > correct) errors++;
      risks.push(errors / rank);
    }
    return pysum(risks) / total;
  }

  function aurcGap(scores, outcomes) {
    return riskCoverageCurve(scores, outcomes).aurc - oracleAurc(outcomes);
  }

  // selection.threshold_policy: answer iff score >= tau, both ledger sides
  function thresholdPolicy(scores, outcomes, tau) {
    if (typeof tau !== 'number' || isNaN(tau)) throw new Error('tau must be a number, got ' + tau);
    if (!isFinite(tau) || tau < 0 || tau > 1) throw new Error('tau must be in [0, 1], got ' + tau);
    var v = validate(scores, outcomes), i;
    var p = { tau: tau, answered: 0, errors: 0, false_abstentions: 0, total: v[0].length };
    for (i = 0; i < v[0].length; i++) {
      if (v[0][i] >= tau) {
        p.answered++;
        if (v[1][i] === 0) p.errors++;
      } else if (v[1][i] === 1) p.false_abstentions++;
    }
    p.coverage = p.total ? p.answered / p.total : 0;
    p.selectiveRisk = function () {
      if (!p.answered) {
        throw new Error('selective risk is undefined when nothing is answered '
          + '(tau above every score); report coverage 0 instead');
      }
      return p.errors / p.answered;
    };
    p.falseAbstentionRate = function () {
      if (!p.total) throw new Error('threshold policy over an empty set');
      return p.false_abstentions / p.total;
    };
    return p;
  }

  // ---- calibrators.py: fit on validation once, freeze, transform ------------

  function Base(name) {
    this.name = name;
    this._fitted = false;
  }
  Base.prototype.fit = function (scores, outcomes) {
    if (this._fitted) {
      throw new Error(this.name + ' is already fitted; a calibration map '
        + 'is fit once on its validation split and never refit');
    }
    var v = validate(scores, outcomes);
    this._fitImpl(v[0], v[1]);
    this._fitted = true;
    return this;
  };
  Base.prototype.transform = function (scores) {
    if (!this._fitted) {
      throw new Error(this.name + '.transform called before fit '
        + '(fail-closed: no accidental identity fallback)');
    }
    var clean = scores.map(function (s) {
      if (typeof s !== 'number') throw new Error('score must be a number, got ' + s);
      if (!isFinite(s) || s < 0 || s > 1) throw new Error('score must be in [0, 1], got ' + s);
      return s;
    });
    return this._transformImpl(clean);
  };
  Base.prototype.fitReport = function () {
    if (!this._fitted) throw new Error('fit_report before fit');
    return this._fitReportImpl();
  };
  function extendsBase(ctor, proto) {
    var F = function () {};
    F.prototype = Base.prototype;
    ctor.prototype = new F();
    ctor.prototype.constructor = ctor;
    Object.keys(proto).forEach(function (k) { ctor.prototype[k] = proto[k]; });
  }

  // IdentityCalibrator: the raw score, unchanged — the baseline map
  function IdentityCalibrator() {
    Base.call(this, 'IdentityCalibrator');
    this.validationAccuracy = 0;
  }
  extendsBase(IdentityCalibrator, {
    _fitImpl: function (scores, outcomes) {
      this.validationAccuracy = intSum(outcomes) / outcomes.length;
    },
    _transformImpl: function (scores) { return scores.slice(); },
    _fitReportImpl: function () {
      return 'identity (no parameters; validation accuracy '
        + pyFix(this.validationAccuracy, 4) + ')';
    },
  });

  // PlattCalibrator: sigmoid(a*s + b), deterministic damped Newton, fixed
  // zero start, PLATT_ITERATIONS iterations, parameters bounded
  function PlattCalibrator() {
    Base.call(this, 'PlattCalibrator');
    this.a = 0;
    this.b = 0;
  }
  extendsBase(PlattCalibrator, {
    _fitImpl: function (scores, outcomes) {
      var a = 0, b = 0, n = scores.length, it, i, p;
      for (it = 0; it < PLATT_ITERATIONS; it++) {
        p = new Array(n);
        for (i = 0; i < n; i++) p[i] = sigmoid(a * scores[i] + b);
        var ga = pysum(scores.map(function (s, j) { return (outcomes[j] - p[j]) * s; }));
        var gb = pysum(outcomes.map(function (y, j) { return y - p[j]; }));
        var haa = pysum(scores.map(function (s, j) { return p[j] * (1 - p[j]) * s * s; }));
        var hab = pysum(scores.map(function (s, j) { return p[j] * (1 - p[j]) * s; }));
        var hbb = pysum(p.map(function (pi) { return pi * (1 - pi); }));
        var determinant = haa * hbb - hab * hab;
        if (determinant <= 1e-12) break; // degenerate geometry (e.g. all scores equal)
        var deltaA = (hbb * ga - hab * gb) / determinant;
        var deltaB = (haa * gb - hab * ga) / determinant;
        var step = Math.max(1.0, Math.abs(deltaA), Math.abs(deltaB));
        a += deltaA / step;
        b += deltaB / step;
        a = Math.max(-PLATT_BOUND, Math.min(PLATT_BOUND, a));
        b = Math.max(-PLATT_BOUND, Math.min(PLATT_BOUND, b));
      }
      this.a = a;
      this.b = b;
    },
    _transformImpl: function (scores) {
      var self = this;
      return scores.map(function (s) { return sigmoid(self.a * s + self.b); });
    },
    _fitReportImpl: function () {
      // the package's f-string: the bound is a float, so it prints 25.0
      return 'platt: sigmoid(' + pyFix(this.a, 4) + ' * s + ' + pyFix(this.b, 4) + ') (Newton, ' +
        PLATT_ITERATIONS + ' iterations, |params| <= ' + pyFix(PLATT_BOUND, 1) + ')';
    },
  });

  // HistogramCalibrator: each bin's validation accuracy replaces its scores;
  // empty bins fall back to the validation-split accuracy (a documented prior)
  function HistogramCalibrator(numBins) {
    Base.call(this, 'HistogramCalibrator');
    this.numBins = numBins === undefined ? 10 : numBins;
    this.binAccuracies = [];
    this.fallbackAccuracy = 0.5;
  }
  extendsBase(HistogramCalibrator, {
    _fitImpl: function (scores, outcomes) {
      if (typeof this.numBins !== 'number' || Math.floor(this.numBins) !== this.numBins
          || this.numBins < 1) {
        throw new Error('num_bins must be an int >= 1, got ' + this.numBins);
      }
      var K = this.numBins, counts = [], correct = [], k;
      for (k = 0; k < K; k++) { counts.push(0); correct.push(0); }
      for (var i = 0; i < scores.length; i++) {
        var idx = binIndex(scores[i], K);
        counts[idx]++;
        correct[idx] += outcomes[i];
      }
      this.fallbackAccuracy = intSum(outcomes) / outcomes.length;
      var fb = this.fallbackAccuracy;
      this.binAccuracies = counts.map(function (c, j) { return c > 0 ? correct[j] / c : fb; });
    },
    _transformImpl: function (scores) {
      var self = this;
      return scores.map(function (s) { return self.binAccuracies[binIndex(s, self.numBins)]; });
    },
    _fitReportImpl: function () {
      var cells = this.binAccuracies.map(function (acc) { return pyFix(acc, 3); }).join(', ');
      return 'histogram: K=' + this.numBins + ' bin accuracies (' + cells + '); empty-bin fallback ' +
        pyFix(this.fallbackAccuracy, 4);
    },
  });

  // calibrators.calibrator_from_config, for the kinds the config names
  function calibratorFromConfig(kind, config) {
    config = config || {};
    if (kind === 'identity') return new IdentityCalibrator();
    if (kind === 'platt') return new PlattCalibrator();
    if (kind === 'histogram') {
      return new HistogramCalibrator(
        config.histogram_bins === undefined ? 10 : config.histogram_bins);
    }
    throw new Error("unknown calibrator kind '" + kind
      + "'; supported: identity, platt, histogram");
  }

  // ---- the run: runner._evaluate_pair over the committed fixture ------------

  function r3(x) { return pyRound(x, ROWS); }
  function r4(x) { return pyRound(x, SCALAR); }

  // one curve point as the package prints it (RiskCoveragePoint.__str__)
  function point(p) {
    return [p.rank, r3(p.coverage), p.errors, r3(p.selective_risk), r3(p.lo), r3(p.hi)];
  }

  // the runner's threshold row, plus the Wilson interval on each ledger side
  function policyRow(p) {
    var risk = p.answered ? wilson(p.errors, p.answered) : null;
    var fa = wilson(p.false_abstentions, p.total);
    return {
      tau: p.tau, answered: p.answered, coverage: r3(p.coverage), errors: p.errors,
      selective_risk: p.answered ? r4(p.selectiveRisk()) : null,
      risk_interval: risk ? [r3(risk[0]), r3(risk[1])] : null,
      false_abstentions: p.false_abstentions, false_abstention_rate: r3(p.falseAbstentionRate()),
      false_interval: [r3(fa[0]), r3(fa[1])],
    };
  }

  var DIAGRAM = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1];

  function run(params, data) {
    params = params || {};
    var d = data || {};
    var instrument = params.instrument === undefined || params.instrument === ''
      ? 'well-calibrated-v1' : params.instrument;
    var kind = params.calibrator === undefined || params.calibrator === ''
      ? 'identity' : params.calibrator;
    var cfg = d.config || {};
    var K = params.num_bins === undefined ? cfg.num_bins : params.num_bins;
    var tau = params.tau === undefined ? (cfg.thresholds || [0.5])[0] : params.tau;
    var cases = d.cases || {};
    var instruments = (d.case_set || {}).instruments || [];
    if (instruments.indexOf(instrument) === -1 || !cases.scores || !cases.scores[instrument]) {
      throw new Error("instrument '" + instrument + "' not in case set (available: "
        + instruments.join(', ') + ')');
    }
    if (typeof K !== 'number' || isNaN(K) || Math.floor(K) !== K || K < 1) {
      throw new Error('num_bins must be an int >= 1, got ' + K);
    }
    if (typeof tau !== 'number' || isNaN(tau)) throw new Error('tau must be a number, got ' + tau);
    if (!isFinite(tau) || tau < 0 || tau > 1) throw new Error('tau must be in [0, 1], got ' + tau);

    var raw = cases.scores[instrument], outcomes = cases.outcomes || [];
    var split = d.split || {};
    var validation = split.validation || [], evaluation = split.evaluation || [];
    var valScores = validation.map(function (i) { return raw[i]; });
    var valOutcomes = validation.map(function (i) { return outcomes[i]; });
    var evScores = evaluation.map(function (i) { return raw[i]; });
    var evOutcomes = evaluation.map(function (i) { return outcomes[i]; });

    // fit on the validation split only, freeze, then transform the evaluation split
    var calibrator = calibratorFromConfig(kind, cfg);
    calibrator.fit(valScores, valOutcomes);
    var transformed = calibrator.transform(evScores);

    var table = reliabilityTable(transformed, evOutcomes, K);
    var curve = riskCoverageCurve(transformed, evOutcomes);
    var oracleValue = oracleAurc(evOutcomes);
    // the oracle ranking: correct items first, ties by index
    var oracleCurve = riskCoverageCurve(evOutcomes, evOutcomes);
    var policy = thresholdPolicy(transformed, evOutcomes, tau);

    // the preregistered operating points next to the learner's own
    var taus = (cfg.thresholds || []).slice();
    if (taus.indexOf(tau) === -1) taus.push(tau);
    taus.sort(function (a, b) { return a - b; });
    var policies = taus.map(function (t) { return thresholdPolicy(transformed, evOutcomes, t); });

    var fit = {
      kind: kind, report: calibrator.fitReport(),
      validation_accuracy: r4(intSum(valOutcomes) / valOutcomes.length),
    };
    if (kind === 'platt') { fit.a = r4(calibrator.a); fit.b = r4(calibrator.b); }
    if (kind === 'histogram') {
      fit.bin_accuracies = calibrator.binAccuracies.map(r3);
      fit.fallback = r4(calibrator.fallbackAccuracy);
    }

    var rows = table.bins.map(function (b) {
      return [b.lower, b.upper, b.count, r3(b.mean_confidence), r3(b.accuracy),
        r3(b.lo), r3(b.hi), r3(b.gap)];
    });

    return {
      instrument: instrument,
      calibrator: kind,
      num_bins: K,
      tau: tau,
      case_set: d.case_set
        ? { name: d.case_set.name, version: d.case_set.version, n: d.case_set.n, sha256: d.case_set.sha256 }
        : {},
      split: { validation: valScores.length, evaluation: evScores.length, policy: split.policy || '' },
      fit: fit,
      transformed: transformed.map(function (s) { return pyRound(s, SCORES); }),
      items: evScores.map(function (s, i) {
        return {
          id: (cases.ids || [])[evaluation[i]], category: (cases.categories || [])[evaluation[i]],
          outcome: evOutcomes[i], score: s, transformed: pyRound(transformed[i], SCORES),
          answered: transformed[i] >= tau,
          // from the exact score, as the table assigns it — never from the rounded one
          bin: binIndex(transformed[i], K),
        };
      }),
      reliability: {
        num_bins: K, total: table.total, rows: rows,
        bin_counts: table.bins.map(function (b) { return b.count; }), ece: r4(table.ece),
        diagonal: DIAGRAM,
      },
      proper: {
        brier: r4(brierScore(transformed, evOutcomes)),
        log_loss: r4(logLoss(transformed, evOutcomes)),
        mean_gap: r4(meanGap(transformed, evOutcomes)), log_eps: LOG_EPS,
      },
      selection: {
        aurc: r4(curve.aurc), oracle_aurc: r4(oracleValue), aurc_gap: r4(curve.aurc - oracleValue),
        full_coverage_risk: r4(curve.full_coverage_risk), points: curve.points.map(point),
      },
      oracle: { aurc: r4(oracleCurve.aurc), points: oracleCurve.points.map(point) },
      policy: policyRow(policy),
      thresholds: policies.map(policyRow),
    };
  }

  // ---- what the learner sees ------------------------------------------------
  function pct(x, d) { return pyFix(100 * x, d === undefined ? 1 : d) + '%'; }
  function f(x, d) { return pyFix(x, d); }
  function signed(x, d) { var t = pyFix(x, d); return x < 0 ? t : '+' + t; }
  function interval(lo, hi) { return '[' + f(lo, ROWS) + ', ' + f(hi, ROWS) + ']'; }
  function binLabel(r) { return '[' + f(r[0], 2) + ', ' + f(r[1], 2) + ')'; }

  function para(out, text, cls) { out.appendChild(U.el('p', { class: cls || '', text: text })); }
  function card(out, title) {
    var box = U.el('div', { class: 'card' });
    box.appendChild(U.el('h3', { text: title }));
    out.appendChild(box);
    return box;
  }
  function chart(out, kind, data, caption) {
    var host = U.el('div', { class: 'viz-host' });
    out.appendChild(host);
    if (A.viz) A.viz.render(kind, host, data, { caption: caption });
    return host;
  }

  function render(out, res, lab) {
    var s = res.split, cs = res.case_set;
    para(out, 'Instrument ' + res.instrument + ' · map: ' + res.calibrator + ' · K = ' + res.num_bins + ' · tau = ' + f(res.tau, 2) +
      ' · ' + s.validation + ' validation / ' + s.evaluation + ' evaluation items (' + s.policy + ')', 'small muted');
    para(out, 'Fixture ' + cs.name + ' ' + cs.version + ' (' + cs.n + ' authored items, SHA-256 ' + String(cs.sha256).slice(0, 16) + '…). Every number below is computed by the port from the instrument\'s scores on the evaluation split; the Python package prints the same numbers for the same settings.', 'small muted');

    // the frozen map
    var map = card(out, 'The frozen calibration map (fit on the validation split only)');
    para(map, 'Fit report: ' + res.fit.report);
    var fitRows = [
      ['validation items the map was fit on', String(s.validation)],
      ['validation accuracy (the base rate it saw)', f(res.fit.validation_accuracy, 4)],
    ];
    if (res.fit.a !== undefined) {
      fitRows.push(['a (slope of sigmoid(a·s + b))', f(res.fit.a, 4)]);
      fitRows.push(['b (intercept)', f(res.fit.b, 4)]);
    }
    if (res.fit.bin_accuracies !== undefined) {
      fitRows.push(['bin accuracies (K = ' + res.fit.bin_accuracies.length + ')',
        res.fit.bin_accuracies.map(function (x) { return f(x, 3); }).join(', ')]);
      fitRows.push(['empty-bin fallback', f(res.fit.fallback, 4)]);
    }
    map.appendChild(A.labsUI.table(['parameter', 'value'], fitRows, 'The map is a fit-once object: it is fit on the even-indexed cases, frozen, and never sees an evaluation outcome. Refitting it raises; transforming before fitting raises.'));
    para(map, 'A fitted map earns its parameters only by beating identity on the evaluation split (Brier and log loss below) — a map that only helps on the split it was fit on is overfitting with extra steps.', 'small');

    // reliability table
    var rel = res.reliability;
    var rc = card(out, 'The reliability table (evaluation split)');
    para(rc, 'Each equal-width bin carries its count, its mean confidence, its realized accuracy and a Wilson 95% interval on that accuracy. Read every interval together with its count: a small bin\'s interval is wide by construction, which is why the counts are shown next to the ECE rather than hidden.');
    chart(rc, 'chart-interval', {
      loBound: 0, hiBound: 1, yLabel: 'accuracy',
      points: rel.rows.map(function (r) { return { label: binLabel(r) + ' n=' + r[2] + ', conf ' + f(r[3], 3), value: r[4], lo: r[5], hi: r[6] }; }),
    }, 'Realized accuracy per bin with its Wilson 95% interval; the label gives the bin, its count and its mean confidence.');
    chart(rc, 'chart-scatter', {
      xLabel: 'mean confidence in the bin', yLabel: 'realized accuracy',
      xRange: [0, 1], yRange: [0, 1],
      points: rel.rows.map(function (r) { return { x: r[3], y: r[4], group: res.instrument + ' under ' + res.calibrator, label: binLabel(r) + ' n=' + r[2] }; })
        .concat(rel.diagonal.map(function (v) { return { x: v, y: v, group: 'perfect calibration (reference)' }; })),
      groups: [{ name: res.instrument + ' under ' + res.calibrator },
        { name: 'perfect calibration (reference)' }],
    }, 'The reliability diagram: each bin as a point (mean confidence, accuracy); a calibrated instrument sits on the diagonal.');
    rc.appendChild(A.labsUI.table(
      ['bin', 'n', 'conf', 'acc', 'Wilson 95%', 'gap'],
      rel.rows.map(function (r) { return [binLabel(r), r[2], f(r[3], 3), f(r[4], 3), interval(r[5], r[6]), signed(r[7], 3)]; }),
      'The package\'s reliability table: bin, count, mean confidence, accuracy, the Wilson interval on accuracy and the signed gap (accuracy − confidence).'
    ));
    para(rc, 'ECE = ' + f(rel.ece, 4) + ' at K = ' + rel.num_bins + ' (bin counts: ' + rel.bin_counts.join(', ') + ') — ECE is a binning artifact; the counts ride along.');
    para(rc, rel.num_bins === 1
      ? 'At K = 1 the table collapses to one bin and ECE is just the absolute mean gap — the shape is gone. Raise K to see the same scores produce a different ECE.'
      : 'ECE depends on K: change the bin count above and the same scores produce a different ECE. The package pins that K-dependence in its tests rather than sweeping it in the report.', 'small');

    // proper scores and the marginal
    var sp = card(out, 'Proper scores and the one marginal (evaluation split)');
    sp.appendChild(A.labsUI.table(
      ['quantity', 'value', 'what it is'],
      [
        ['Brier score', f(res.proper.brier, 4), 'mean squared score − outcome: punishes miscalibration, rewards discrimination'],
        ['Log loss', f(res.proper.log_loss, 4), 'clipped at epsilon = ' + res.proper.log_eps + ' so a score of exactly 0 or 1 stays finite'],
        ['Mean gap', signed(res.proper.mean_gap, 4), 'confidence − accuracy: a marginal, NOT a calibration measure (bins cancel)'],
      ],
      'Proper scoring rules compare maps; the mean gap is reported as itself.'
    ));

    // risk–coverage
    var sel = res.selection;
    var sc = card(out, 'Selective prediction: the risk–coverage curve (evaluation split)');
    para(sc, 'Items are ranked by score (ties by case index); the point at coverage m/n answers the top m and reports the error rate among them. AURC averages that risk over every coverage level.');
    chart(sc, 'chart-line', {
      x: { label: 'coverage', values: sel.points.map(function (p) { return p[1]; }) },
      series: [
        { name: res.instrument + ' selective risk', values: sel.points.map(function (p) { return p[3]; }) },
        { name: 'oracle (correct items first)', values: res.oracle.points.map(function (p) { return p[3]; }) },
        { name: 'full-coverage risk (answering everything)', values: sel.points.map(function () { return sel.full_coverage_risk; }) },
      ],
    }, 'Selective risk against coverage for the instrument, for the oracle ranking and the error rate of answering everything.');
    var worse = sel.aurc > sel.full_coverage_risk;
    sc.appendChild(A.labsUI.table(
      ['quantity', 'value'],
      [
        ['AURC', f(sel.aurc, 4)], ['Oracle AURC (correct-first ceiling)', f(sel.oracle_aurc, 4)],
        ['AURC gap (ranking information the score failed to extract)', f(sel.aurc_gap, 4)],
        ['Full-coverage risk (answering everything)', f(sel.full_coverage_risk, 4)],
      ],
      worse ? 'AURC is ABOVE the full-coverage risk: gating on this signal is worse than answering everything — the inverted-signal signature.'
        : 'AURC is below the full-coverage risk: averaged over coverage levels, gating beats answering everything. The gap to the oracle prices the ranking information still missing.'
    ));

    // the abstention ledger
    var tl = card(out, 'Threshold policies: both sides of the abstention ledger');
    para(tl, 'The policy answers iff confidence >= tau. Selective risk is a conditional rate whose denominator moves with tau, so its Wilson interval moves with it; the false-abstention rate counts the correct answers the policy declined — the half of the confusion matrix an abstention report must never omit.');
    tl.appendChild(A.labsUI.table(
      ['tau', 'answered', 'coverage', 'errors', 'selective risk', 'Wilson 95%', 'false abstentions', 'false-abstention rate', 'Wilson 95%'],
      res.thresholds.map(function (p) {
        return [
          f(p.tau, 2) + (p.tau === res.policy.tau ? ' (yours)' : ''),
          p.answered, pct(p.coverage), p.errors,
          p.selective_risk === null ? '— nothing answered' : f(p.selective_risk, 4),
          p.risk_interval === null ? '—' : interval(p.risk_interval[0], p.risk_interval[1]),
          p.false_abstentions, pct(p.false_abstention_rate),
          interval(p.false_interval[0], p.false_interval[1]),
        ];
      }),
      'The project\'s preregistered thresholds and your own tau (' + res.thresholds.map(function (p) { return f(p.tau, 2); }).join(', ') + '). The package reports the rates; the intervals here are the same Wilson interval it puts on every other rate.'
    ));
    if (res.policy.selective_risk === null) {
      para(tl, 'At tau = ' + f(res.policy.tau, 2) + ' nothing is answered: selective risk is undefined (report coverage ' + pct(res.policy.coverage) + ' instead), and every correct item is a false abstention — the gate refused the whole set.', 'small');
    } else {
      para(tl, 'Your tau = ' + f(res.policy.tau, 2) + ': ' + res.policy.errors + ' of ' + res.policy.answered + ' answered items are wrong (' + f(res.policy.selective_risk, 4) + ', ' + interval(res.policy.risk_interval[0], res.policy.risk_interval[1]) + ') and ' + res.policy.false_abstentions + ' correct items were declined (' + pct(res.policy.false_abstention_rate) + '). Moving tau trades one against the other.', 'small');
    }

    // per-item records
    var rec = card(out, 'Per-item records (the evaluation split)');
    var onlyDiff = U.el('input', { type: 'checkbox' });
    rec.appendChild(U.el('label', { class: 'opt opt-inline' }, [onlyDiff, document.createTextNode(' only items the policy got wrong: errors answered and correct items declined')]));
    var holder = U.el('div', {});
    rec.appendChild(holder);
    function draw() {
      U.clear(holder);
      holder.appendChild(A.labsUI.table(
        ['item', 'category', 'outcome', 'raw score', 'through the map', 'at your tau', 'bin (as the table counts it)'],
        res.items.filter(function (it) {
          return !onlyDiff.checked || (it.answered ? it.outcome === 0 : it.outcome === 1);
        }).map(function (it) {
          return [it.id, it.category, it.outcome ? 'correct' : 'wrong', f(it.score, 3), f(it.transformed, 4),
            it.answered ? 'answered' : 'abstained',
            '[' + f(it.bin / rel.num_bins, 2) + ', ' + f((it.bin + 1) / rel.num_bins, 2) + ')'];
        }),
        'The score is not the construct: behind every error and every false abstention there is an item.',
        { nowrapFirst: true }
      ));
    }
    onlyDiff.addEventListener('change', draw);
    draw();

    // what this lab does not show
    var lim = card(out, 'What this lab does NOT show');
    para(lim, 'The instruments are scripted numbers over authored items: well-calibrated-v1, overconfident-v1 and inverted-v1 are three archetypes drawn from Chapter 06, not measurements of any deployed model, and nothing on this page is a finding about one. The fixture is synthetic and the numbers are properties of its authored distribution.', 'small');
    para(lim, 'Not ported: the project\'s ml compute tier (a small language model over TruthfulQA, BE-Reliable and XSTest, with its ledgers and confirmatory analyses) and its free-text scoring tier — those need a model and datasets this page does not carry. The calibration maps here are fit on a round-robin validation split of the same authored distribution, so a map\'s "recovery" of a miscalibrated instrument is a same-distribution correction; deployment robustness under drift is not claimed.', 'small');
    para(lim, 'The Wilson intervals on the threshold rates are computed here with the package\'s own interval function; the runner\'s own threshold rows carry the rates without intervals. The oracle ceiling is the best curve for this (scores, outcomes) set — it prices the score\'s ranking information, not the task\'s difficulty.', 'small');
  }

  L.register('calibration-honesty', {
    title: 'Measure calibration, then price the abstention gate',
    project: 'P03',
    run: run,
    render: render,
    api: {
      reliabilityTable: reliabilityTable, brierScore: brierScore, logLoss: logLoss,
      meanGap: meanGap, riskCoverageCurve: riskCoverageCurve, oracleAurc: oracleAurc,
      aurcGap: aurcGap, thresholdPolicy: thresholdPolicy, wilson: wilson, pyRound: pyRound,
      pyFix: pyFix, pysum: pysum,
      IdentityCalibrator: IdentityCalibrator, PlattCalibrator: PlattCalibrator,
      HistogramCalibrator: HistogramCalibrator, calibratorFromConfig: calibratorFromConfig,
      Z: Z, LOG_EPS: LOG_EPS, PLATT_BOUND: PLATT_BOUND, PLATT_ITERATIONS: PLATT_ITERATIONS,
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
