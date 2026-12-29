/* academy/js/core/diagnostic.js — the prerequisite diagnostic: the five
   tasks A–E, adaptive inside each domain, scored with Wilson intervals and
   turned into a routing profile (which refreshers, which mode advice). Every
   answer is a real attempt recorded through activity.js (source 'diagnostic');
   nothing is shown before the attempt, and the report claims exactly what it
   measured — performance on a short probe of the prerequisite skills. */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;
  var D = (A.diagnostic = A.diagnostic || {});

  var START = 3; // first item of every domain sits at difficulty 3

  function meta() { return A.get('diagnostic') || { domains: [], stages: [], thresholds: {} }; }
  function items() { var b = A.get('bank.diagnostic'); return (b && b.items) || []; }

  D.itemsPerDomain = function (dom) {
    var n = 0;
    (meta().stages || []).forEach(function (s) { n += s.items || 0; });
    if (!n) n = 5;
    return Math.min(n, items().filter(function (i) { return i.domain === dom; }).length);
  };

  // Running state lives in store.profile.diagnostic
  D.state = function () { return A.store.get().profile.diagnostic; };
  D.status = function () { var s = D.state(); return s ? s.status : 'new'; };

  D.begin = function () {
    A.store.update(function (s) {
      s.profile.diagnostic = { status: 'running', startedAt: Date.now(), answers: [], profile: null };
    });
    return D.next();
  };

  // How far along: {index, of, domain, position, inDomain}
  D.progress = function () {
    var st = D.state();
    var out = { index: 0, of: 0, domain: null, position: 0, inDomain: 0, done: true };
    if (!st || st.status !== 'running') return out;
    var left = st.answers.length;
    var doms = meta().domains;
    var total = 0, i;
    for (i = 0; i < doms.length; i++) total += D.itemsPerDomain(doms[i].id);
    out.index = Math.min(left, total);
    out.of = total;
    for (i = 0; i < doms.length; i++) {
      var n = D.itemsPerDomain(doms[i].id);
      if (left < n) {
        out.domain = doms[i]; out.position = left; out.inDomain = n; out.done = false;
        return out;
      }
      left -= n;
    }
    out.done = true;
    return out;
  };

  // The next item: adaptive inside the domain (correct → one difficulty step
  // harder, wrong → one easier), never repeating an item. Deterministic.
  D.next = function () {
    var p = D.progress();
    if (p.done) return null;
    var st = D.state();
    var seen = {};
    st.answers.forEach(function (a) { seen[a.itemId] = true; });
    var prevInDomain = st.answers.filter(function (a) { return a.domain === p.domain.id; });
    var target = START;
    if (prevInDomain.length) {
      var last = prevInDomain[prevInDomain.length - 1];
      target = (last.difficulty || START) + (last.correct ? 1 : -1);
    }
    var pool = items().filter(function (i) { return i.domain === p.domain.id && !seen[i.id]; });
    if (!pool.length) return null;
    pool.sort(function (a, b) {
      var da = Math.abs((a.difficulty || START) - target), db = Math.abs((b.difficulty || START) - target);
      if (da !== db) return da - db;
      if ((a.difficulty || 0) !== (b.difficulty || 0)) return (a.difficulty || 0) - (b.difficulty || 0);
      return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
    });
    return { item: pool[0], domain: p.domain, target: target, position: p.position };
  };

  // Record one answer (already graded by activity.answer) and move on.
  D.answer = function (next, result) {
    A.store.update(function (s) {
      s.profile.diagnostic.answers.push({ itemId: next.item.id, domain: next.domain.id, difficulty: next.item.difficulty || START, correct: !!result.grade.correct, at: Date.now() });
    });
    var p = D.progress();
    if (p.done || !D.next()) return D.finish();
    return null;
  };

  function levelFor(fraction, th) {
    th = th || {};
    if (fraction >= (th.secure !== undefined ? th.secure : 0.8)) return 'secure';
    if (fraction >= (th.shaky !== undefined ? th.shaky : 0.5)) return 'shaky';
    return 'refresher';
  }
  D.levelFor = levelFor;

  // The profile: per domain, correct/of with a Wilson interval, a level, the
  // refreshers it routes to; overall, and the honest sentence about scope.
  D.finish = function () {
    var m = meta();
    var st = A.store.get().profile.diagnostic;
    var byDomain = {};
    st.answers.forEach(function (a) {
      var d = byDomain[a.domain] || (byDomain[a.domain] = { correct: 0, of: 0 });
      d.of++; if (a.correct) d.correct++;
    });
    var rows = m.domains.map(function (dom) {
      var d = byDomain[dom.id] || { correct: 0, of: 0 };
      var w = U.wilson(d.correct, d.of, 1.96); // z = 1.96: the repository's convention
      var fraction = d.of ? d.correct / d.of : 0;
      return {
        id: dom.id, name: dom.name, correct: d.correct, of: d.of, fraction: fraction,
        lo: w[0], hi: w[1], level: levelFor(fraction, m.thresholds),
        refreshers: dom.refreshers || (dom.refresher ? [dom.refresher] : []),
        advice: dom.advice || '',
      };
    });
    var correct = 0, of = 0, worst = null;
    rows.forEach(function (r) { correct += r.correct; of += r.of; if (!worst || r.fraction < worst.fraction) worst = r; });
    var levels = rows.map(function (r) { return r.level; });
    var needs = rows.filter(function (r) { return r.level !== 'secure'; });
    var ow = U.wilson(correct, of, 1.96);
    var profile = {
      completedAt: Date.now(),
      rows: rows,
      overall: { correct: correct, of: of, fraction: of ? correct / of : 0, lo: ow[0], hi: ow[1] },
      needsRefreshers: needs.filter(function (r) { return r.level === 'refresher'; }).map(function (r) { return r.id; }),
      shaky: needs.filter(function (r) { return r.level === 'shaky'; }).map(function (r) { return r.id; }),
      refreshers: unique([].concat.apply([], needs.map(function (r) { return r.refreshers; }))),
      advisedMode: needs.length ? 'essential' : null,
      modeAdvice: (m.modeAdvice || {})[needs.length ? (needs.some(function (r) { return r.level === 'refresher'; }) ? 'refresher' : 'shaky') : 'secure'] || '',
      scope: m.scope || 'A short probe of five prerequisite skills; it does not measure AI-safety knowledge itself, and it is not a placement exam.',
      worst: worst ? worst.id : null,
    };
    A.store.update(function (s) {
      s.profile.diagnostic.status = 'done';
      s.profile.diagnostic.profile = profile;
      s.profile.advisedMode = profile.advisedMode;   // advice, never an automatic switch
    });
    return profile;
  };

  function unique(xs) { var seen = {}, out = []; xs.forEach(function (x) { if (!seen[x]) { seen[x] = 1; out.push(x); } }); return out; }
  D.profile = function () { var s = D.state(); return s && s.profile ? s.profile : null; };

  // The Day 01 artifact: the report the diagnostic produced, plus the learner's plan.
  D.reportText = function (profile) {
    var lines = [(meta().report || {}).title || 'Personalized learning profile and baseline skills report', ''];
    lines.push('Prerequisite diagnostic — ' + profile.overall.correct + ' of ' + profile.overall.of + ' correct (Wilson 95% interval [' + pct(profile.overall.lo) + ', ' + pct(profile.overall.hi) + ']).');
    profile.rows.forEach(function (r) {
      lines.push('Task ' + r.id + ' — ' + r.name + ': ' + r.correct + '/' + r.of + ' [' + pct(r.lo) + ', ' + pct(r.hi) + '] — ' + r.level + (r.refreshers.length ? ' → refresher ' + r.refreshers.join(', ') : ''));
    });
    lines.push('');
    lines.push('Route: ' + (profile.refreshers.length ? 'take ' + profile.refreshers.join(', ') + ' before the days that lean on them.' : 'no refresher needed; start the path.'));
    lines.push('Mode advice: ' + (profile.modeAdvice || 'Standard mode.'));
    lines.push('Scope: ' + profile.scope);
    return lines.join('\n');
  };
  function pct(x) { return Math.round(100 * x) + '%'; }
  D.reset = function () { A.store.update(function (s) { s.profile.diagnostic = null; s.profile.advisedMode = null; }); };
})(typeof window !== 'undefined' ? window : globalThis);
