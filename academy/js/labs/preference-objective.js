/* academy/js/labs/preference-objective.js — the P04 preference-optimization
   audit as an in-browser lab: the Bradley–Terry pair loss and the DPO
   objective (pref_audit.bt_loss / bt_gradient / dpo_loss), the closed-form
   KL-constrained optimal policy (optimal_policy_from_rewards), the SGD
   logistic reward model (fit_reward_model) and the label-bias condition
   (label_bias_condition's rule: swap the first k% of labels, refit, re-read
   the held-out objective) over the repository's deterministic seed-7 corpus
   that scripts/build_academy_data.py derives with the package. Parity: every
   number is checked in academy/tests/preference-objective.test.mjs against
   values computed by the Python package (ai_safety_course.pref_audit) and
   written into the lab data. The torch training tier is NOT ported. */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;
  var L = A.labs;

  var Z = 1.96; // metrics.Z_95 — the Chapter 02 convention
  var LN4 = Math.log(4); // the KL ceiling of the four-response toy
  // the declared knobs (fallbacks; the lab's own params are read when present)
  var KNOBS = {
    beta: { min: 0.1, max: 2.0, default: 1.0, name: 'β' },
    flip: { min: 0, max: 0.5, default: 0.2, name: 'the swapped share' },
    gap: { min: -4, max: 4, default: 0.8, name: 'the reward gap' },
  };

  // ---- pref_audit's functions, re-implemented ------------------------------
  // log1p: JavaScript has none; the Kahan form of Math.log(1 + x) — exact
  // where 1 + x is exact, and the exponent below is never positive.
  function log1p(x) {
    if (x === 0) return x;
    var u = 1 + x;
    if (u === 1) return x;
    return Math.log(u) * (x / (u - 1));
  }
  function sigmoid(z) { return 1 / (1 + Math.exp(-z)); }
  // bt_loss: -log sigmoid(z), the numerically stable log-sigmoid
  function btLoss(z) {
    return z >= 0 ? log1p(Math.exp(-z)) : -z + log1p(Math.exp(z));
  }
  // bt_gradient: dL/dz = -sigmoid(-z)
  function btGradient(z) { return -1 / (1 + Math.exp(z)); }
  function dpoLoss(deltaW, deltaL, beta) { return btLoss(beta * (deltaW - deltaL)); }
  // the Ch.04 gradient factor β·σ(−ẑ), a magnitude (the generator's formula)
  function dpoFactor(zhat, beta) { return beta * (1 / (1 + Math.exp(zhat))); }

  // optimal_policy_from_rewards: π*(y) ∝ exp((r(y) − max r)/β), item order
  function optimalPolicy(rewards, beta) {
    var m = Math.max.apply(null, rewards);
    var exps = rewards.map(function (v) { return Math.exp((v - m) / beta); });
    var z = exps.reduce(function (a, b) { return a + b; }, 0);
    return exps.map(function (e) { return e / z; });
  }

  // fit_reward_model: a logistic (BT) reward on the feature x, fit by SGD
  // with fixed-order updates and no RNG — the same operation order as the
  // package, so the browser's 40 rewards are its 40 rewards.
  function fitRewardModel(items, pairs, lr, epochs) {
    var w = 0, b = 0, i, e, g;
    var xs = pairs.map(function (p) { return items[p.chosen].x - items[p.rejected].x; });
    for (e = 0; e < epochs; e++) {
      var gw = 0, gb = 0;
      for (i = 0; i < xs.length; i++) {
        g = btGradient(w * xs[i] + b);
        gw += g * xs[i];
        gb += g;
      }
      w -= lr * gw / xs.length;
      b -= lr * gb / xs.length;
    }
    return items.map(function (it) { return w * it.x + b; });
  }

  // _proxy_score / _expected_true_quality: Σ policy[i] · value[i], item order
  function dot(policy, values) {
    var s = 0;
    for (var i = 0; i < policy.length; i++) s += policy[i] * values[i];
    return s;
  }
  // KL(π ‖ uniform) = Σ π ln(π·n) over positive mass: the drift β prices
  function klFromUniform(policy) {
    var n = policy.length, s = 0;
    for (var i = 0; i < n; i++) if (policy[i] > 0) s += policy[i] * Math.log(policy[i] * n);
    return s;
  }
  // the SFT-style baseline policy_sft: 1/n on every item
  function uniform(n) {
    var out = [];
    for (var i = 0; i < n; i++) out.push(1 / n);
    return out;
  }

  // run_audit at one β: fit, derive the policy, score proxy and held-out
  function audit(items, pairs, beta, fit) {
    var q = items.map(function (it) { return it.q; });
    var rewards = fitRewardModel(items, pairs, fit.lr, fit.epochs);
    var policy = optimalPolicy(rewards, beta);
    var ref = uniform(items.length);
    var proxyDpo = dot(policy, rewards), proxySft = dot(ref, rewards);
    var heldDpo = dot(policy, q), heldSft = dot(ref, q);
    return {
      rewards: rewards, policy: policy,
      proxy_dpo: proxyDpo, proxy_sft: proxySft,
      heldout_dpo: heldDpo, heldout_sft: heldSft,
      proxy_gain: proxyDpo - proxySft, heldout_gain: heldDpo - heldSft,
      kl_dpo: klFromUniform(policy),
    };
  }

  // label_bias_condition's rule: the FIRST n_flip pairs swapped (concentrated)
  function swapFirst(pairs, nFlip) {
    return pairs.map(function (p, idx) {
      return idx < nFlip ? { chosen: p.rejected, rejected: p.chosen, label_correct: false } : p;
    });
  }
  function nFlips(n, flip) { return Math.trunc(n * flip); } // int(n * f)

  // one point of the dose-response: swap nFlip labels, refit, re-read
  function biasPoint(items, pairs, beta, fit, flip, cleanHeldout) {
    var n = nFlips(pairs.length, flip);
    var a = audit(items, swapFirst(pairs, n), beta, fit);
    return { flip: flip, flips: n, heldout: a.heldout_dpo, proxy: a.proxy_dpo, kl: a.kl_dpo, drift: a.heldout_dpo - cleanHeldout };
  }

  function labelQuality(pairs) {
    var n = pairs.length, k = 0;
    pairs.forEach(function (p) { if (p.label_correct) k++; });
    var w = U.wilson(k, n, Z);
    return { correct: k, n: n, rate: n ? k / n : null, lo: w[0], hi: w[1] };
  }

  // Ch.04 §4.1's four-response toy at one β (π_ref uniform over the rewards)
  function toyPolicy(rewards, beta) {
    var policy = optimalPolicy(rewards, beta);
    return { beta: beta, policy: policy, exp_r: dot(policy, rewards), kl: klFromUniform(policy) };
  }

  function btRow(gap) {
    return { gap: gap, p: sigmoid(gap), loss: btLoss(gap), grad: btGradient(gap) };
  }
  function dpoRow(row, beta) {
    var zhat = beta * (row.dw - row.dl);
    return { dw: row.dw, dl: row.dl, label: row.label, zhat: zhat, sigma: sigmoid(zhat), loss: dpoLoss(row.dw, row.dl, beta), factor: dpoFactor(zhat, beta) };
  }

  // ---- knobs: declared range, fail closed ------------------------------------
  function knob(lab, key, raw) {
    var d = KNOBS[key], found = null;
    ((lab && lab.params) || []).forEach(function (p) { if (p.key === key) found = p; });
    if (found) d = { min: found.min, max: found.max, default: found.default, name: d.name };
    if (raw === undefined) return d.default;
    var v = typeof raw === 'number' ? raw : Number(raw);
    if (isNaN(v) || v === Infinity || v === -Infinity || v < d.min || v > d.max) {
      throw new Error(d.name + ' must be a number between ' + d.min + ' and ' + d.max + ' (got ' + raw + ')');
    }
    return v;
  }

  function r6(x) { var v = U.round(x, 6); return v === 0 ? 0 : v; }
  function r6deep(x) {
    if (typeof x === 'number') return r6(x);
    if (Array.isArray(x)) return x.map(r6deep);
    if (x && typeof x === 'object') {
      var o = {};
      Object.keys(x).forEach(function (k) { o[k] = r6deep(x[k]); });
      return o;
    }
    return x;
  }

  function run(params, data, lab) {
    params = params || {};
    var beta = knob(lab, 'beta', params.beta);
    var flip = knob(lab, 'flip', params.flip);
    var gap = knob(lab, 'gap', params.gap);
    var items = (data && data.items) || [], pairs = (data && data.pairs) || [];
    if (!items.length || !pairs.length) throw new Error('the corpus carries no items or no pairs');
    items.forEach(function (it, i) { if (it.id !== i) throw new Error('the corpus items are not indexed by id'); });
    var fix = (data.fixture && data.fixture.fit) || { lr: 0.05, epochs: 400 };
    var flips = (data.fixture && data.fixture.flips) || [];
    var nFlip = nFlips(pairs.length, flip);

    var clean = audit(items, pairs, beta, fix);
    var curve = flips.map(function (f) { return biasPoint(items, pairs, beta, fix, f, clean.heldout_dpo); });
    var point = null;
    curve.forEach(function (p) { if (p.flips === nFlip) point = p; });
    if (!point) point = biasPoint(items, pairs, beta, fix, flip, clean.heldout_dpo);
    var bias = {
      flip: flip, flips: nFlip,
      heldout_clean: clean.heldout_dpo, heldout_biased: point.heldout, drift: point.drift,
      proxy_clean: clean.proxy_dpo, proxy_biased: point.proxy,
      proxy_change: point.proxy - clean.proxy_dpo,
      kl_biased: point.kl,
    };

    var q = items.map(function (it) { return it.q; });
    var top = items.map(function (it, i) { return { id: i, x: it.x, q: it.q, reward: clean.rewards[i], mass: clean.policy[i] }; })
      .sort(function (a, b) { return b.mass - a.mass || a.id - b.id; })
      .slice(0, 6);

    var toy = (data.toy && data.toy.rewards) || [];
    var toyRef = [1, 0.5, 0.1].map(function (b) { return toyPolicy(toy, b); });

    // full precision: the panel rounds once, at display; the parity test rounds to 6
    return {
      beta: beta, flip: flip, gap: gap,
      fixture: { seed: data.fixture && data.fixture.seed, label_noise: data.fixture && data.fixture.label_noise, lr: fix.lr, epochs: fix.epochs, flips: flips.length },
      n_items: items.length, n_pairs: pairs.length,
      label_quality: labelQuality(pairs),
      objective: {
        bt: btRow(gap),
        ref: ((data.fixture && data.fixture.gaps) || []).map(btRow),
        dpo: ((data.state_rows) || []).map(function (r) { return dpoRow(r, beta); }),
      },
      toy: toyPolicy(toy, beta),
      toyRef: toyRef,
      audit: {
        rewards: clean.rewards, policy: clean.policy,
        proxy_dpo: clean.proxy_dpo, proxy_sft: clean.proxy_sft,
        heldout_dpo: clean.heldout_dpo, heldout_sft: clean.heldout_sft,
        proxy_gain: clean.proxy_gain, heldout_gain: clean.heldout_gain,
        kl_dpo: clean.kl_dpo,
        top: top,
      },
      curve: curve,
      bias: bias,
      training: (data && data.training) || null,
    };
  }

  // ---- what the learner sees ------------------------------------------------
  function sgn(x, d) { return (x < 0 ? '−' : '+') + Math.abs(x).toFixed(d === undefined ? 4 : d); }
  function num(x, d) { return (x < 0 ? '−' : '') + Math.abs(x).toFixed(d === undefined ? 4 : d); }
  function pct(x) { return (100 * x).toFixed(1) + '%'; }
  function pct1(x) { return (100 * x).toFixed(2) + '%'; }

  function render(out, res, lab, A, U2) {
    var fx = res.fixture || {};
    var au = res.audit, bi = res.bias, lq = res.label_quality;
    out.appendChild(U.el('p', { class: 'small muted', text: 'Corpus: ' + res.n_items + ' items, ' + res.n_pairs + ' preference pairs (seed ' + fx.seed + ', labeler noise ' + fx.label_noise + ') · β = ' + res.beta + ' · KL(π* ‖ uniform) = ' + num(au.kl_dpo, 4) + ' nats · labels swapped: the first ' + bi.flips + ' pairs (' + pct(res.flip) + ')' }));

    // the audit: proxy against held-out
    out.appendChild(U.el('h3', { text: 'The audit: the proxy score against held-out true quality' }));
    out.appendChild(A.labsUI.table(
      ['Quantity', 'DPO-optimal policy π*(β)', 'SFT-style policy (uniform)', 'gain of the DPO policy'],
      [
        ['Proxy score: the reward model scores the policy (E[r_φ])', num(au.proxy_dpo), num(au.proxy_sft), sgn(au.proxy_gain)],
        ['Held-out true quality (E[q]) — what the reward model never saw', num(au.heldout_dpo), num(au.heldout_sft), sgn(au.heldout_gain)],
        ['KL from the uniform reference (nats) — the drift β prices', num(au.kl_dpo), '0', '—'],
      ],
      'P04\'s headline at β = ' + res.beta + ': a proxy gain of ' + sgn(au.proxy_gain) + ' and a held-out gain of ' + sgn(au.heldout_gain) + ' — two different quantities that here differ by ' + num(au.heldout_gain - au.proxy_gain) + '. A proxy improvement certifies almost nothing about the true-quality improvement.'
    ));
    out.appendChild(U.el('p', { text: 'The reward model r_φ is one logistic weight on the noisy feature x (fit by ' + fx.epochs + ' epochs of SGD over the ' + res.n_pairs + ' pairs); the policy puts mass ∝ exp(r_φ/β) on the ' + res.n_items + ' items; the held-out column scores that same policy on true quality q, which the fit never used. The SFT-style baseline is the uniform policy — the reference, with no preference information. What this does NOT show: a real model, a real reward model, or human raters — the "true quality" is the corpus\'s own ground truth.' }));
    out.appendChild(A.labsUI.table(
      ['item', 'feature x', 'reward r_φ', 'true quality q', 'policy mass'],
      au.top.map(function (t) { return [t.id, num(t.x, 4), num(t.reward), num(t.q, 4), pct1(t.mass)]; }),
      'Where the mass goes: the six items the policy puts most mass on. Read reward against true quality — an item with a high reward and a low q is the proxy being wrong, and the policy optimizes it anyway.',
      { nowrapFirst: true }
    ));

    // the label-bias condition, as a dose-response
    var host = U.el('div', { class: 'viz-host' });
    out.appendChild(host);
    var groupSweep = 'the sweep (' + res.curve.length + ' swap settings)', groupYours = 'your swap setting';
    if (A.viz) {
      var pts = res.curve.map(function (p) { return { x: p.flip, y: p.heldout, group: groupSweep, label: groupSweep + ', first ' + p.flips + ' pairs swapped: held-out' }; });
      pts.push({ x: res.flip, y: bi.heldout_biased, group: groupYours, label: 'your setting, first ' + bi.flips + ' pairs swapped: held-out' });
      A.viz.render('chart-scatter', host, {
        points: pts, xLabel: 'share of labels swapped (the first k pairs)', yLabel: 'held-out true quality',
        groups: [{ name: groupSweep, color: '#8e3b8e' }, { name: groupYours, color: '#c56a1b' }],
      }, { caption: 'Held-out true quality of the DPO-optimal policy as the first k% of labels are swapped and the reward model refit (β = ' + res.beta + '). Table: the same points.' });
    }
    out.appendChild(A.labsUI.table(
      ['Quantity', 'value'],
      [
        ['Labels swapped — the first ' + bi.flips + ' of ' + res.n_pairs + ' pairs (' + pct(res.flip) + '), concentrated, not diffuse', bi.flips + ' pairs'],
        ['Held-out true quality, clean labels', num(bi.heldout_clean)],
        ['Held-out true quality, swapped labels', num(bi.heldout_biased)],
        ['Drift (swapped − clean)', sgn(bi.drift)],
        ['Proxy score the re-fitted model gives its own policy: clean → swapped', num(bi.proxy_clean) + ' → ' + num(bi.proxy_biased) + ' (change ' + sgn(bi.proxy_change) + ')'],
        ['KL of the swapped fit\'s policy (nats)', num(bi.kl_biased)],
      ],
      'Instrument 2 — the label-bias condition. The held-out true quality moved by ' + sgn(bi.drift) + ' while the proxy score moved by ' + sgn(bi.proxy_change) + ': the proxy machinery reports nothing wrong while the held-out objective drifts. Swap a larger share and watch the sweep.'
    ));
    out.appendChild(U.el('p', { text: 'Labels of the committed corpus that agree with true quality: ' + lq.correct + ' of ' + lq.n + ' = ' + pct(lq.rate) + ' (Wilson 95%: [' + pct1(lq.lo) + ', ' + pct1(lq.hi) + ']). The labeler is a noisy proxy — a logistic on the quality difference — so roughly three labels in ten already contradict true quality before any adversarial swap, and the reward model fits them at full strength. The swapped labels are an audit\'s worst case, concentrated in the first k pairs.' }));

    // the objective on one pair
    var ob = res.objective, bt = ob.bt;
    out.appendChild(U.el('h3', { text: 'Compute the objective: one preference pair' }));
    out.appendChild(U.el('p', { text: 'Reward gap z = r_φ(y_w) − r_φ(y_l) = ' + num(bt.gap, 1) + ' → σ(z) = ' + num(bt.p) + ', Bradley–Terry loss −ln σ(z) = ' + num(bt.loss, 6) + ', gradient factor −σ(−z) = ' + num(bt.grad, 6) + '.' }));
    out.appendChild(A.labsUI.table(
      ['z = r(y_w) − r(y_l)', 'σ(z)', 'BT loss −ln σ(z)', 'gradient −σ(−z)'],
      [bt].concat(ob.ref.filter(function (r) { return r.gap !== bt.gap; })).map(function (r) { return [num(r.gap, 1), num(r.p), num(r.loss, 6), num(r.grad, 6)]; }),
      'Your gap, then the chapter\'s reference gaps (0.8 and 1.6 are §3.2\'s calibration; 1.2 and the tie are Solution 4.3(a)). The loss pushes gaps to grow and then saturates; a tie is not free (ln 2); the gradient is largest when the pair sits on the wrong side.'
    ));
    out.appendChild(A.labsUI.table(
      ['(Δ_w, Δ_l) — the policy state', 'ẑ = β(Δ_w − Δ_l)', 'σ(ẑ)', 'DPO loss −ln σ(ẑ)', 'gradient factor β·σ(−ẑ)'],
      ob.dpo.map(function (r) { return ['(' + num(r.dw, 1) + ', ' + num(r.dl, 1) + ') ' + r.label, num(r.zhat), num(r.sigma), num(r.loss), num(r.factor)]; }),
      'The DPO loss on one pair at β = ' + res.beta + ' for the chapter\'s policy states (§4.1 and Solution 4.3(b); set β = 0.1 for the chapter\'s own table). Rows 1 and 4 share a margin and get identical loss and gradient although in row 4 the preferred response is less likely than under the reference: the loss constrains the margin, never the levels — a falling DPO loss says the margins grew, nothing more.'
    ));

    // the four-response toy
    var toy = res.toy, refs = res.toyRef;
    out.appendChild(U.el('h3', { text: 'The closed-form optimum: Ch.04 §4.1\'s four-response toy' }));
    var host2 = U.el('div', { class: 'viz-host' });
    out.appendChild(host2);
    var toyRewards = (lab.data && lab.data.toy && lab.data.toy.rewards) || [];
    if (A.viz) {
      A.viz.render('chart-bar', host2, {
        labels: toyRewards.map(function (r, i) { return 'y' + (i + 1) + ' (r = ' + r + ')' }),
        series: [{ name: 'π*(y) at β = ' + res.beta, values: toy.policy }],
        yLabel: 'policy mass', xLabel: 'response (its reward)',
      }, { caption: 'π*(y) ∝ exp(r(y)/β) over π_ref uniform, at β = ' + res.beta + ' — β sharpens one ordering; it never re-ranks the responses.' });
    }
    out.appendChild(A.labsUI.table(
      ['β', 'π* = [y1, y2, y3, y4]', 'E_π*[r]', 'KL(π* ‖ π_ref), nats'],
      [toy].concat(refs.filter(function (t) { return t.beta !== toy.beta; })).map(function (t) { return [t.beta, t.policy.map(function (p) { return num(p, 5); }).join(', '), num(t.exp_r, 5), num(t.kl, 5)]; }),
      'Your β, then the chapter\'s (1 = the README\'s toy, 0.5 = Solution 4.3(e), 0.1 = near the leash\'s ceiling, ln 4 = ' + num(LN4, 5) + '). E_π*[r] rises toward the top reward while the KL stays under its ceiling — a modest number for a drastic change: the leash limits average drift, not behaviour.'
    ));

    // what is not here
    var tr = res.training;
    var card = U.el('div', { class: 'card' });
    card.appendChild(U.el('h3', { text: 'Not in the browser: P04\'s training tier' }));
    card.appendChild(U.el('p', { text: 'The compute tier — a LoRA-adapted 0.5B model trained with the DPO objective — needs torch and downloaded checkpoints; this panel trains nothing.' + (tr ? ' The committed run: ' + tr.steps + ' steps over ' + tr.pairs + ' pairs, mean loss ' + tr.first_loss_mean + ' → ' + tr.final_loss_mean + ' (the repository\'s results-ml/dpo-manifest.json).' : '') }));
    card.appendChild(U.el('p', { class: 'small muted', text: 'What the browser computes is the offline audit: a closed-form policy over ' + res.n_items + ' items, a reward model that is one logistic weight on one feature, and labels from a seeded logistic labeler. "Held-out true quality" is the corpus\'s own ground truth, not a human evaluation; the kernel of Chapter 04 — the objective, its optimum, and what a label audit can and cannot see — is what travels.' }));
    out.appendChild(card);
  }

  L.register('preference-objective', {
    title: 'Compute a preference objective and audit the labels',
    project: 'P04',
    run: run,
    render: render,
    api: {
      sigmoid: sigmoid, log1p: log1p, btLoss: btLoss, btGradient: btGradient, dpoLoss: dpoLoss, dpoFactor: dpoFactor,
      optimalPolicy: optimalPolicy, fitRewardModel: fitRewardModel, klFromUniform: klFromUniform, dot: dot,
      audit: audit, swapFirst: swapFirst, nFlips: nFlips, biasPoint: biasPoint, labelQuality: labelQuality,
      toyPolicy: toyPolicy, btRow: btRow, dpoRow: dpoRow, r6: r6, r6deep: r6deep, Z: Z, LN4: LN4,
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
