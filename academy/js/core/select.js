/* academy/js/core/select.js — adaptive item selection. Deterministic given a
   seeded rng and the learner's state: every choice here is reproducible in
   tests. Rules: cover every target concept; target the frontier level (the
   lowest level not yet established) for practice; prefer unseen, then
   least-recently-practised items; remediation always hands back a DIFFERENT
   item on the same skill (deliberate practice, PEDAGOGY.md §1 row 8);
   cumulative sampling prefers lapsed and due items for delayed retrieval. */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;
  var M = A.mastery;
  var X = (A.select = A.select || {});

  // banks: { dayId: {items: [...]} } → lookup structures
  X.index = function (banks) {
    var items = {}, byConcept = {}, byDay = {};
    Object.keys(banks || {}).forEach(function (day) {
      (banks[day].items || []).forEach(function (it) {
        if (items[it.id]) throw new Error('academy: duplicate item id ' + it.id);
        items[it.id] = it;
        (byConcept[it.concept] = byConcept[it.concept] || []).push(it);
        (byDay[day] = byDay[day] || []).push(it);
      });
    });
    return { items: items, byConcept: byConcept, byDay: byDay };
  };

  X.frontierLevel = function (summaryFor) {
    // the lowest measured level not yet established; transfer once everything
    // below holds. A rung the concept's bank has no item for is stepped over.
    for (var i = 0; i < M.LEVELS.length - 1; i++) {
      var L = M.LEVELS[i];
      if (summaryFor.perLevel && summaryFor.perLevel[L] && summaryFor.perLevel[L].unmeasured) continue;
      if (!summaryFor.established[L]) return L;
    }
    return 'transfer';
  };

  function seenCount(states, id) { return (states && states[id] && states[id].seen) || 0; }
  function lapsed(states, id) { return !!(states && states[id] && states[id].lapses); }
  function dueBy(states, id, now) { return !!(states && states[id] && states[id].seen && states[id].due <= now); }

  // Stratified sample: round-robin over the requested level order so the set
  // mixes levels instead of taking the first n of one level.
  X.stratified = function (pool, levelOrder, n, rng) {
    var byLevel = {};
    pool.forEach(function (it) { (byLevel[it.level] = byLevel[it.level] || []).push(it); });
    var out = [];
    var order = levelOrder.filter(function (L) { return byLevel[L] && byLevel[L].length; });
    var shuffled = {};
    order.forEach(function (L) { shuffled[L] = U.shuffle(byLevel[L], rng); });
    var i = 0;
    while (out.length < n && order.length) {
      var L = order[i % order.length];
      if (shuffled[L].length) out.push(shuffled[L].shift());
      if (!shuffled[L].length) { order.splice(i % order.length, 1); continue; }
      i++;
    }
    return out;
  };

  // Core set for a day: ≥1 item per declared concept, levels mixed
  // (recall → application/analysis → recognition → transfer).
  X.lessonSet = function (index, day, opts) {
    opts = opts || {};
    var rng = opts.rng || U.mulberry32(1);
    var exclude = opts.exclude || {};
    var order = ['recall', 'application', 'analysis', 'recognition', 'transfer'];
    var items = (index.byDay[day] || []).filter(function (it) { return !exclude[it.id]; });
    var concepts = opts.concepts || Object.keys(conceptsOf(items));
    var out = [];
    concepts.forEach(function (c) {
      var pool = items.filter(function (it) { return it.concept === c; });
      var picked = X.stratified(pool, order, 1, rng);
      if (picked.length) out.push(picked[0]);
    });
    var n = opts.n || Math.max(concepts.length, 6);
    if (out.length < n) {
      var chosen = {};
      out.forEach(function (it) { chosen[it.id] = true; });
      var rest = items.filter(function (it) { return !chosen[it.id]; });
      var more = X.stratified(rest, order, n - out.length, rng);
      out = out.concat(more);
    }
    return U.shuffle(out, rng);
  };

  function conceptsOf(items) {
    var o = {};
    items.forEach(function (it) { o[it.concept] = true; });
    return o;
  }

  // Delayed retrieval: from each earlier day's bank, perDay items, preferring
  // lapsed, then due, then least-recently-seen.
  X.cumulative = function (index, fromDays, opts) {
    opts = opts || {};
    var rng = opts.rng || U.mulberry32(2);
    var states = opts.states || {};
    var exclude = opts.exclude || {};
    var perDay = opts.perDay || 2;
    var now = opts.now || Date.now();
    var out = [];
    fromDays.forEach(function (day) {
      var pool = (index.byDay[day] || []).filter(function (it) { return !exclude[it.id]; });
      pool.sort(function (a, b) {
        var la = lapsed(states, a.id) ? 1 : 0, lb = lapsed(states, b.id) ? 1 : 0;
        if (la !== lb) return lb - la;
        var da = dueBy(states, a.id, now) ? 1 : 0, db = dueBy(states, b.id, now) ? 1 : 0;
        if (da !== db) return db - da;
        return seenCount(states, a.id) - seenCount(states, b.id) || (a.id < b.id ? -1 : 1);
      });
      // take the top perDay but spread across concepts where possible
      var picked = [], usedConcept = {};
      pool.forEach(function (it) {
        if (picked.length >= perDay) return;
        if (!usedConcept[it.concept]) { picked.push(it); usedConcept[it.concept] = true; }
      });
      if (picked.length < perDay) {
        var chosen = {}; picked.forEach(function (it) { chosen[it.id] = true; });
        pool.forEach(function (it) { if (picked.length < perDay && !chosen[it.id]) { picked.push(it); chosen[it.id] = true; } });
      }
      out = out.concat(U.shuffle(picked, rng));
    });
    return out;
  };

  /* The day's assessment: core items (cover every concept, weighted to the
     frontier level of each) plus cumulative items from earlier days. */
  X.assessment = function (index, day, opts) {
    opts = opts || {};
    var rng = opts.rng || U.mulberry32(3);
    var states = opts.states || {};
    var n = opts.n || 8;
    var all = (index.byDay[day] || []).filter(function (it) { return !(opts.exclude || {})[it.id]; });
    var grouped = {};
    all.forEach(function (it) { (grouped[it.concept] = grouped[it.concept] || []).push(it); });
    var core = [];
    // The frontier comes from the REAL attempt log grouped by concept
    // (mastery.byConcept) — never from reconstructed counts.
    var logBy = opts.logByConcept || {};
    Object.keys(grouped).forEach(function (c) {
      var s = M.concept(logBy[c] || [], { rungs: M.rungs(index, c) });
      var frontier = X.frontierLevel(s);
      var order = [frontier, 'application', 'recall', 'analysis', 'recognition', 'transfer'];
      var pick = X.stratified(grouped[c], order, 1, rng);
      if (pick.length) core.push(pick[0]);
    });
    var cumulative = [];
    if (opts.cumulative && opts.earlierDays && opts.earlierDays.length) {
      var chosen = {}; core.forEach(function (it) { chosen[it.id] = true; });
      // the cumulative quota is spread across the earlier days that exist
      var quota = opts.minCumulative || 3;
      cumulative = X.cumulative(index, opts.earlierDays, {
        rng: rng, states: states, perDay: Math.max(1, Math.ceil(quota / opts.earlierDays.length)),
        exclude: chosen, now: opts.now,
      }).slice(0, quota);
    }
    var coreMore = Math.max(0, n - core.length - cumulative.length);
    if (coreMore) {
      var used = {}; core.concat(cumulative).forEach(function (it) { used[it.id] = true; });
      var rest = all.filter(function (it) { return !used[it.id]; });
      core = core.concat(X.stratified(rest, ['application', 'analysis', 'recall', 'transfer', 'recognition'], coreMore, rng));
    }
    return { core: U.shuffle(core, rng), cumulative: cumulative };
  };

  /* Deliberate practice: a different item for the same skill. Same concept, same
     level if one exists, else one level easier (transfer → analysis → application
     → recall → recognition). Never the failed item itself. */
  X.remediation = function (index, failed, opts) {
    var states = (opts && opts.states) || {};
    var exclude = Object.assign({}, opts && opts.exclude, { [failed.id]: true });
    var pool = (index.byConcept[failed.concept] || []).filter(function (it) { return !exclude[it.id]; });
    var leastSeen = function (a, b) {
      return seenCount(states, a.id) - seenCount(states, b.id) || (a.id < b.id ? -1 : 1);
    };
    var ladder = ['transfer', 'analysis', 'application', 'recall', 'recognition'];
    var order = [failed.level].concat(ladder.slice(ladder.indexOf(failed.level) + 1));
    for (var i = 0; i < order.length; i++) {
      var same = pool.filter(function (it) { return it.level === order[i]; });
      if (same.length) return same.sort(leastSeen)[0];
    }
    return pool.sort(leastSeen)[0] || null;
  };

  // A fresh form of the same skills for a retake: for each item of the first
  // form, another item of the same concept and level (any level when none
  // exists, never free text in place of a scored item), never one of the
  // first form or of the remediation the learner has just seen with its
  // answer. An item with no sibling stays.
  X.freshForm = function (index, form, opts) {
    opts = opts || {};
    var states = opts.states || {}, exclude = Object.assign({}, opts.exclude || {}), used = {};
    form.forEach(function (it) { exclude[it.id] = true; });
    function leastSeen(a, b) { return seenCount(states, a.id) - seenCount(states, b.id) || (a.id < b.id ? -1 : 1); }
    return form.map(function (it) {
      // a scored item is never replaced by free text (a free response is
      // self-checked, so it would lower what the form measures)
      var pool = (index.byConcept[it.concept] || []).filter(function (x) {
        return !exclude[x.id] && !used[x.id] && (it.type === 'free' || x.type !== 'free');
      });
      var same = pool.filter(function (x) { return x.type === it.type && x.level === it.level; });
      var level = pool.filter(function (x) { return x.level === it.level; });
      var pick = (same.length ? same : level.length ? level : pool).sort(leastSeen)[0];
      if (!pick) return it;
      used[pick.id] = true;
      return pick;
    });
  };

  // Practice Arena queue for targets: [{concept, level}] → n items total, least
  // recently practised first, unseen first.
  X.practiceQueue = function (index, targets, opts) {
    opts = opts || {};
    var states = opts.states || {};
    var rng = opts.rng || U.mulberry32(4);
    var perTarget = opts.perTarget || 2;
    var exclude = opts.exclude || {};
    var out = [];
    targets.forEach(function (t) {
      var pool = (index.byConcept[t.concept] || []).filter(function (it) { return it.level === t.level && !exclude[it.id]; });
      // anyLevel: take the least-seen items whatever their level (a mixed
      // set is about discrimination, and a two-item recall pool is soon spent)
      if (!pool.length || opts.anyLevel) pool = (index.byConcept[t.concept] || []).filter(function (it) { return !exclude[it.id]; });
      pool = pool.slice().sort(function (a, b) { return seenCount(states, a.id) - seenCount(states, b.id) || (a.id < b.id ? -1 : 1); });
      out = out.concat(pool.slice(0, perTarget));
    });
    return U.shuffle(out, rng);
  };

  // Difficulty steering for the streak: climb after two clean in a row, drop after a lapse.
  X.nextDifficulty = function (item, state) {
    var st = state || {};
    if (st.lapses && st.lapsed) return Math.max(1, item.difficulty - 1);
    return (st.streak || 0) >= 2 ? Math.min(5, item.difficulty + 1) : item.difficulty;
  };

  // Checkpoint: the authored sections plus the cumulative sample, in order.
  X.checkpoint = function (index, cp, opts) {
    opts = opts || {};
    var sections = (cp.sections || []).map(function (s) {
      return { id: s.id, title: s.title, items: (s.items || []).map(function (id) { return index.items[id]; }) };
    });
    var cumulative = [];
    if (cp.cumulative && cp.cumulative.fromDays) {
      cumulative = X.cumulative(index, cp.cumulative.fromDays, {
        rng: opts.rng || U.mulberry32(5), states: opts.states, perDay: cp.cumulative.perDay || 2, now: opts.now,
      });
    }
    return { sections: sections, cumulative: cumulative };
  };
})(typeof window !== 'undefined' ? window : globalThis);
