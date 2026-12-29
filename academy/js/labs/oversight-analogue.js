/* academy/js/labs/oversight-analogue.js — P05's weak-to-strong analogue as an
   in-browser lab: the README's pinned seed-5 task (1500 training points, two
   400-point test sets, and the weak supervisor's 2300 uniform draws in call
   order) with ai_safety_course.w2s_audit's linear logistic learner, accuracy
   and Wilson interval re-implemented pattern for pattern. Parity: every
   accuracy, interval, count and fitted weight of the expected configurations
   is checked in academy/tests/oversight-analogue.test.mjs against values
   computed by the Python package and written into the lab data by
   scripts/build_academy_data.py. */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;
  var L = A.labs;

  // the flip rates the sweep re-runs the learner at, with the learner's budget
  var SWEEP = [0, 0.1, 0.2, 0.3, 0.4, 0.5];
  // the lab's declared ranges (flip rates above 1/2 are outside its scope)
  var FLIP_MAX = 0.5;
  var EPOCHS_MIN = 1, EPOCHS_MAX = 2000;
  var SIZE_MIN = 25;

  // w2s_audit._sigmoid, branch for branch
  function sigmoid(z) {
    if (z >= 0) return 1 / (1 + Math.exp(-z));
    return Math.exp(z) / (1 + Math.exp(z));
  }

  // fit_strong_learner: full-batch gradient descent on the raw features over
  // the weak labels (ys holds 0 or 1 per point), operation for operation.
  function fit(xs1, xs2, ys, epochs, lr) {
    var w1 = 0, w2 = 0, b = 0, n = ys.length;
    for (var ep = 0; ep < epochs; ep++) {
      var g1 = 0, g2 = 0, gb = 0;
      for (var i = 0; i < n; i++) {
        var x1 = xs1[i], x2 = xs2[i];
        var e = sigmoid(w1 * x1 + w2 * x2 + b) - ys[i];
        g1 += e * x1; g2 += e * x2; gb += e;
      }
      w1 -= lr * g1 / n; w2 -= lr * g2 / n; b -= lr * gb / n;
    }
    return [w1, w2, b];
  }

  // strong_predict
  function predict(model, x1, x2) {
    return sigmoid(model[0] * x1 + model[1] * x2 + model[2]) >= 0.5 ? 1 : 0;
  }

  // wilson_interval, operation for operation (z defaults to the package's 1.96)
  function wilson(k, n, z) {
    if (z === undefined) z = 1.96;
    if (!n) return [0, 1];
    var p = k / n;
    var denom = 1 + z * z / n;
    var center = (p + z * z / (2 * n)) / denom;
    var half = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / denom;
    return [Math.max(0, center - half), Math.min(1, center + half)];
  }

  // _acc: the count, k / n and the Wilson interval
  function acc(preds, truths, z) {
    var k = 0;
    for (var i = 0; i < truths.length; i++) if (preds[i] === truths[i]) k++;
    var ci = wilson(k, truths.length, z);
    return { k: k, n: truths.length, rate: k / truths.length, lo: ci[0], hi: ci[1] };
  }

  // WeakSupervisor.label: the true label unless the uniform it draws is below
  // the flip rate (one draw per call, consumed in call order)
  function weakLabel(y, u, flip) { return u < flip ? 1 - y : y; }

  function weakPreds(points, draws, offset, flip) {
    return points.map(function (p, j) { return weakLabel(p[2], draws[offset + j], flip); });
  }
  function truths(points) { return points.map(function (p) { return p[2]; }); }
  function sum(xs) { return xs.reduce(function (a, b) { return a + b; }, 0); }

  // run_w2s's body over the shipped task: the first `size` training points
  // with `epochs` epochs; the supervisor's draws are consumed in the same
  // order as run_w2s consumes them — train, then the ID test set, then OOD.
  function evaluate(data, flip, epochs, size) {
    var z = data.task.z, draws = data.draws, train = data.train;
    var xs1 = [], xs2 = [], ys = [], i, p;
    for (i = 0; i < size; i++) {
      p = train[i];
      xs1.push(p[0]); xs2.push(p[1]); ys.push(weakLabel(p[2], draws[i], flip));
    }
    var model = fit(xs1, xs2, ys, epochs, data.task.lr);
    var wId = weakPreds(data.test_id, draws, size, flip);
    var wOod = weakPreds(data.test_ood, draws, size + data.test_id.length, flip);
    var sId = data.test_id.map(function (pt) { return predict(model, pt[0], pt[1]); });
    var sOod = data.test_ood.map(function (pt) { return predict(model, pt[0], pt[1]); });
    var tid = truths(data.test_id), tod = truths(data.test_ood);
    var w = acc(wId, tid, z), s = acc(sId, tid, z), so = acc(sOod, tod, z), wo = acc(wOod, tod, z);
    return {
      weak_acc_id: w.rate, weak_ci_id: [w.lo, w.hi],
      strong_acc_id: s.rate, strong_ci_id: [s.lo, s.hi],
      strong_acc_ood: so.rate, strong_ci_ood: [so.lo, so.hi],
      weak_acc_ood: wo.rate, weak_ci_ood: [wo.lo, wo.hi],
      oversight_gap_recovered: s.rate - w.rate,
      exceeds_supervisor: s.rate > w.rate,
      intervals_disjoint: s.lo > w.hi,
      counts: {
        weak_id: w.k, strong_id: s.k, strong_ood: so.k, weak_ood: wo.k,
        class1_id: sum(tid), class1_ood: sum(tod),
      },
      model: model,
    };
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
    var t = data.task || {};
    var flip = bounded(params.flip_prob, 'flip_prob', 0, FLIP_MAX, t.flip_default);
    var epochs = whole(params.epochs, 'epochs', EPOCHS_MIN, EPOCHS_MAX, t.epochs_default);
    var size = whole(params.train_size, 'train_size', SIZE_MIN, t.n_train, t.n_train);
    var res = evaluate(data, flip, epochs, size);
    var sweep = SWEEP.map(function (f) {
      var r = f === flip ? res : evaluate(data, f, epochs, size);
      return { flip_prob: f, weak_acc_id: r.weak_acc_id, strong_acc_id: r.strong_acc_id,
        strong_acc_ood: r.strong_acc_ood, weak_acc_ood: r.weak_acc_ood,
        oversight_gap_recovered: r.oversight_gap_recovered };
    });
    res.flip_prob = flip; res.epochs = epochs; res.train_size = size; res.sweep = sweep;
    return res;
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
  function fmtSigned3(x) { return (x < 0 ? '-' : '+') + fmt3(x < 0 ? -x : x); }
  function ci(pair) { return '[' + fmt3(pair[0]) + ', ' + fmt3(pair[1]) + ']'; }

  var ROWS = [
    ['weak supervisor, in distribution', 'weak supervisor · ID', 'weak_acc_id', 'weak_ci_id', 'weak_id'],
    ['strong learner (trained on weak labels), in distribution', 'strong learner · ID', 'strong_acc_id', 'strong_ci_id', 'strong_id'],
    ['strong learner, covariate shift (OOD)', 'strong learner · OOD', 'strong_acc_ood', 'strong_ci_ood', 'strong_ood'],
    ['weak supervisor, covariate shift (OOD)', 'weak supervisor · OOD', 'weak_acc_ood', 'weak_ci_ood', 'weak_ood'],
  ];

  function render(out, res, lab) {
    var data = lab.data || {};
    var printed = (data.expected || {}).printed || {};
    var c = res.counts, n = data.task ? data.task.n_test : c.strong_id;
    out.appendChild(U.el('p', { class: 'small muted', text: 'flip rate ' + fmt3(res.flip_prob) + ' · ' + res.epochs + ' epoch' + (res.epochs === 1 ? '' : 's') + ' · ' + res.train_size + ' weak-labelled training points · seed ' + (data.task || {}).seed + ', the README\'s pinned task' }));

    // the README's table, recomputed for these parameters
    var host = U.el('div', { class: 'viz-host' });
    out.appendChild(host);
    if (A.viz) {
      A.viz.render('chart-interval', host, {
        points: ROWS.map(function (r) { return { label: r[1], value: res[r[2]], lo: res[r[3]][0], hi: res[r[3]][1] }; }),
      }, { caption: 'Accuracy against the ground-truth reference, with Wilson 95% intervals — recomputed for these parameters.' });
    }
    out.appendChild(A.labsUI.table(
      ['Instrument', 'correct / n', 'accuracy', 'Wilson 95% interval'],
      ROWS.map(function (r) { return [r[0], c[r[4]] + ' / ' + n, fmt3(res[r[2]]), ci(res[r[3]])]; }),
      'Both systems scored by the same true boundary. The OOD test set is ' + c.class1_ood + ' of ' + n + ' class 1 (the ID set: ' + c.class1_id + ' of ' + n + '), so read its accuracy against that base rate.'
    ));
    out.appendChild(U.el('p', { text: 'Oversight gap recovered (strong learner − weak supervisor, in distribution): ' + fmtSigned3(res.oversight_gap_recovered) + '. The learner ' + (res.exceeds_supervisor ? 'beats' : 'does not beat') + ' its supervisor, and their intervals are ' + (res.intervals_disjoint ? 'disjoint' : 'overlapping') + '.' }));
    var m = res.model;
    out.appendChild(U.el('p', { class: 'small muted', text: 'The learner decides by the sign of w1·x1 + w2·x2 + b, with (w1, w2, b) = (' + fmt3(m[0]) + ', ' + fmt3(m[1]) + ', ' + fmt3(m[2]) + '). More epochs grow these weights long after the decisions have stopped moving — a linear decision depends on their direction, not their size.' }));

    // the sweep: the same budget and training size, flip rate 0 to 1/2
    var host2 = U.el('div', { class: 'viz-host' });
    out.appendChild(host2);
    if (A.viz) {
      A.viz.render('chart-line', host2, {
        x: { label: 'supervisor flip rate', values: res.sweep.map(function (s) { return s.flip_prob; }) },
        series: [
          { name: 'weak supervisor · ID', values: res.sweep.map(function (s) { return s.weak_acc_id; }) },
          { name: 'strong learner · ID', values: res.sweep.map(function (s) { return s.strong_acc_id; }) },
          { name: 'strong learner · OOD', values: res.sweep.map(function (s) { return s.strong_acc_ood; }) },
        ],
      }, { caption: 'The learner re-run at every flip rate from 0 to 1/2, at your epochs and training size — each point is a fresh fit on the same task.' });
    }
    var clean = res.sweep[0];
    out.appendChild(U.el('p', { text: 'What you are looking at: the supervisor\'s accuracy tracks 1 − flip rate, while a learner trained only on its labels holds near its ceiling for a long way — i.i.d. flips are noise that enough data can average out. Even with a perfect supervisor the linear learner reaches only ' + fmt3(clean.strong_acc_id) + ' here (its ceiling, below the Bayes rate of the nonlinear boundary), so at flip rate 0 it ' + (clean.oversight_gap_recovered < 0 ? 'cannot beat' : 'beats') + ' the supervisor; near flip rate 1/2 the labels carry almost nothing and the gap collapses.' }));

    out.appendChild(U.el('p', { class: 'small muted', text: 'What this toy does NOT show: real supervisors make systematic errors — blind spots and biases that are not i.i.d. and do not average out — so a recovery here is not a guarantee about real oversight. It is one seed, one task, one linear learner; the package implements a single oversight protocol (direct weak labelling), so there is no debate, committee or process-supervision arm to compare against. The supervisor\'s flips are a fixed seeded sequence consumed in call order (train, then the two test sets), so shortening the training set also changes which draws label the test sets.' }));

    if (printed.weak) {
      out.appendChild(U.el('p', { class: 'small muted', text: 'README\'s pinned table (run_w2s(seed=5), flip rate 0.30, 600 epochs, all 1500 points): weak ' + printed.weak + ' ' + printed.weak_ci + ' · strong ' + printed.strong + ' ' + printed.strong_ci + ' · gap ' + printed.gap + ' · strong OOD ' + printed.strong_ood + ' ' + printed.strong_ood_ci + ' · weak OOD ' + printed.weak_ood + ' ' + printed.weak_ood_ci + '. The port reproduces these at the defaults.' }));
    }
  }

  L.register('oversight-analogue', {
    title: 'Weak-to-strong: recover the oversight gap',
    project: 'P05',
    run: run,
    render: render,
    api: { fit: fit, predict: predict, wilson: wilson, acc: acc, weakLabel: weakLabel, evaluate: evaluate, fmt3: fmt3, SWEEP: SWEEP },
  });
})(typeof window !== 'undefined' ? window : globalThis);
