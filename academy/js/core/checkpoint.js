/* academy/js/core/checkpoint.js — the cumulative checkpoint (Days 07, 15, 24,
   30). Five sections in a fixed order — retrieval, compare, debug, design,
   practical — taken unassisted (no hints; "not sure" counts as not clean),
   scored per section and per concept with Wilson intervals, gated on the
   clean fraction against the checkpoint's passFraction, and turned into a
   competency report: what was measured, what was weak, and a different item
   on each weak skill queued for remediation. Every answer is a real attempt
   through activity.js (source 'checkpoint'). */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;
  var CP = (A.checkpoint = A.checkpoint || {});

  function key(day) { return 'checkpoint.' + day; }
  CP.data = function (day) { return A.get(key(day)); };
  CP.items = function (day) { var b = A.get('bank.' + day); return (b && b.items) || []; };

  // The sections with their resolved items, in the data's order. A sitting
  // that runs on a fresh form (a retake: see CP.begin) resolves the stored
  // form positionally into the authored sections' sizes.
  CP.sections = function (day) {
    var cp = CP.data(day);
    var byId = {};
    CP.items(day).forEach(function (i) { byId[i.id] = i; });
    var sections = (cp && cp.sections || []).map(function (s) {
      return { id: s.id, title: s.title, items: (s.items || []).map(function (id) { return byId[id]; }).filter(Boolean) };
    });
    var form = CP.form(day);
    if (!form) return sections;
    var index = A.activity.index(), k = 0;
    return sections.map(function (s) {
      var items = [];
      for (var i = 0; i < s.items.length && k < form.length; i++, k++) {
        var it = index.items[form[k]];
        if (it) items.push(it);
      }
      return { id: s.id, title: s.title, items: items };
    });
  };

  // The form a running or finished sitting was drawn on (item ids in the
  // sections' order), or null when it ran on the authored form.
  CP.form = function (day) {
    var st = state(day);
    return st && st.form && st.form.length ? st.form : null;
  };

  // Has this checkpoint been sat before? Every answer in a checkpoint sitting
  // is logged with source 'checkpoint'; once a sitting's items were answered,
  // their feedback was seen, and the next sitting draws a fresh form.
  CP.takenBefore = function (day) {
    var authored = {};
    CP.items(day).forEach(function (i) { authored[i.id] = true; });
    return (A.store.get().log || []).some(function (a) { return a && a.source === 'checkpoint' && authored[a.itemId]; });
  };

  function state(day) { var d = A.store.get().days[day] || {}; return d.checkpoint || null; }
  CP.state = state;
  CP.status = function (day) { var s = state(day); return s ? s.status : 'new'; };
  // Checkpoints not yet taken whose covered days the learner has all met:
  // these are offered from the Practice Arena and the Review Center (before
  // the repair neither page led to a checkpoint).
  CP.ready = function () {
    var s = A.store.get(), manifest = A.get('manifest') || {};
    return (manifest.checkpoints || []).filter(function (day) {
      if (CP.status(day) !== 'new') return false;
      var data = A.get(key(day));
      return !!data && (data.covers || []).every(function (d) { return s.days[d] && s.days[d].introducedAt; });
    });
  };

  CP.begin = function (day) {
    var sections = CP.sections(day);
    var form = null;
    if (CP.takenBefore(day)) {
      // a retake draws a fresh form: another item of the same concept from the
      // covered days' banks, never one of the authored items or of any item
      // answered in a checkpoint before (the authored banks hold no spare
      // item: 0 of 151; the covered days' banks hold a sibling for every one)
      var flat = [];
      sections.forEach(function (s) { flat = flat.concat(s.items); });
      var seen = {};
      (A.store.get().log || []).forEach(function (a) { if (a && a.source === 'checkpoint') seen[a.itemId] = true; });
      form = A.select.freshForm(A.activity.index(), flat, { states: A.store.get().items, exclude: seen }).map(function (it) { return it.id; });
    }
    A.store.update(function (s) {
      var d = s.days[day] || (s.days[day] = {});
      d.introducedAt = d.introducedAt || Date.now();
      d.checkpoint = { status: 'running', startedAt: Date.now(), section: 0, index: 0, results: [], finishedAt: null, report: null, form: form };
    });
    return CP.current(day);
  };

  // Position of the next item from the running state alone.
  function positionOf(st, sections) {
    var ofItems = 0, i, index = 0;
    for (i = 0; i < sections.length; i++) ofItems += sections[i].items.length;
    for (i = 0; i < sections.length; i++) {
      var n = sections[i].items.length;
      if (!n) continue;
      if (index + n > st.results.length) {
        var k = st.results.length - index;
        return { section: sections[i], item: sections[i].items[k], position: { sectionIndex: i, ofSections: sections.length, inSection: k, ofItems: n, index: st.results.length, of: ofItems } };
      }
      index += n;
    }
    return null; // everything answered
  }
  CP.positionOf = positionOf;

  // {section, item, position: {sectionIndex, ofSections, inSection, ofItems, index, of}} or null
  CP.current = function (day) {
    var st = state(day);
    if (!st || st.status !== 'running') return null;
    return positionOf(st, CP.sections(day));
  };

  // Record one graded answer (result from activity.answer) and advance.
  CP.answer = function (day, result) {
    var finished = false;
    A.store.update(function (s) {
      var d = s.days[day];
      d.checkpoint.results.push({ itemId: result.entry.itemId, concept: result.entry.concept, level: result.entry.level, correct: !!result.grade.correct,
        // unassisted: a hint or a 'not sure' is not clean, exactly as in the lesson gate
        clean: result.outcome === 'correct' && !(result.entry && (result.entry.hinted || result.entry.uncertain)),
        section: d.checkpoint.section });
      d.checkpoint.index += 1;
      var cur = positionOf(d.checkpoint, CP.sections(day));
      if (cur) d.checkpoint.section = cur.position.sectionIndex; else finished = true;
    });
    if (finished) return CP.finish(day);
    return null;
  };

  function wil(k, n) { var w = U.wilson(k, n, 1.96); return { lo: w[0], hi: w[1] }; }

  // The competency report; also the day's assessment record and the remediation queue.
  CP.finish = function (day) {
    var cp = CP.data(day);
    var st = state(day);
    var pf = cp.passFraction || 0.75;
    var sections = CP.sections(day).map(function (s, idx) {
      var rs = st.results.filter(function (r) { return r.section === idx; });
      var correct = rs.filter(function (r) { return r.correct; }).length;
      var clean = rs.filter(function (r) { return r.clean; }).length;
      return { id: s.id, title: s.title, correct: correct, clean: clean, of: rs.length, interval: wil(clean, rs.length) };
    });
    var byConcept = {};
    st.results.forEach(function (r) {
      var c = byConcept[r.concept] || (byConcept[r.concept] = { concept: r.concept, correct: 0, clean: 0, of: 0, missed: [] });
      c.of++; if (r.correct) c.correct++; if (r.clean) c.clean++; if (!r.clean) c.missed.push(r.itemId);
    });
    var concepts = Object.keys(byConcept).sort(function (a, b) { return byConcept[a].clean / byConcept[a].of - byConcept[b].clean / byConcept[b].of; }).map(function (k) {
      var c = byConcept[k]; c.fraction = c.of ? c.clean / c.of : 0; c.interval = wil(c.clean, c.of); c.day = CP.dayTeaching(k); return c;
    });
    var clean = st.results.filter(function (r) { return r.clean; }).length;
    var correct = st.results.filter(function (r) { return r.correct; }).length;
    var passed = st.results.length > 0 && clean / st.results.length >= pf;
    var failedSections = sections.filter(function (s) { return s.of && s.clean / s.of < pf; }).map(function (s) { return s.id; });
    var weak = concepts.filter(function (c) { return c.fraction < pf; });
    // Remediation was queued answer by answer (activity.js queues a different
    // item on the same skill for every wrong answer); the report lists what
    // this run queued for its own misses, so nothing is assigned twice.
    var failedIds = {};
    weak.forEach(function (c) { c.missed.forEach(function (id) { failedIds[id] = true; }); });
    var assigned = [];
    A.store.get().remediation.forEach(function (r) {
      if (!r.resolvedAt && failedIds[r.failedItem]) (r.assigned || []).forEach(function (id) { assigned.push(id); });
    });
    var report = {
      completedAt: Date.now(), mode: A.store.get().settings.mode, passFraction: pf,
      correct: correct, clean: clean, of: st.results.length, interval: wil(clean, st.results.length),
      passed: passed, sections: sections, failedSections: failedSections, concepts: concepts, weak: weak.map(function (c) { return c.concept; }),
      remediation: assigned, covers: cp.covers || [], title: (cp.report || {}).title || 'Competency report',
    };
    A.store.update(function (s) {
      s.days[day].checkpoint.status = 'done';
      s.days[day].checkpoint.report = report;
      s.days[day].checkpoint.finishedAt = report.completedAt;
      // the checkpoint is the day's assessment: same record shape the lesson gate uses
      s.days[day].assessment = { correct: correct, clean: clean, of: report.of, passed: passed, completedAt: report.completedAt, mode: report.mode, passFraction: pf, checkpoint: true };
      if (passed && s.artifacts[day]) s.days[day].completedAt = s.days[day].completedAt || report.completedAt;
    });
    return report;
  };
  // The artifact text: the report as plain lines.
  CP.reportText = function (day, rep) {
    function pct(x) { return Math.round(100 * x) + '%'; }
    var lines = [rep.title, '', (rep.passed ? 'PASSED' : 'NOT PASSED') + ' — ' + rep.clean + ' of ' + rep.of + ' clean (Wilson 95% interval [' + pct(rep.interval.lo) + ', ' + pct(rep.interval.hi) + ']); ' + pct(rep.passFraction) + ' needed.', '', 'Sections:'];
    rep.sections.forEach(function (s) { lines.push('  ' + s.title + ': ' + s.clean + '/' + s.of + ' [' + pct(s.interval.lo) + ', ' + pct(s.interval.hi) + ']' + (rep.failedSections.indexOf(s.id) >= 0 ? ' — weak' : '')); });
    lines.push('', 'Concepts (weakest first):');
    rep.concepts.forEach(function (c) { lines.push('  ' + c.concept + ': ' + c.clean + '/' + c.of + (c.day ? ' (taught on ' + c.day + ')' : '')); });
    if (rep.weak.length) lines.push('', 'Weak skills: ' + rep.weak.join(', '));
    lines.push('', 'Scope: a cumulative, unassisted test of the days it covers (' + rep.covers.join(', ') + '); intervals are wide because sections are short.');
    return lines.join('\n');
  };
  CP.report = function (day) { var st = state(day); return st && st.report ? st.report : null; };

  // Which day teaches a concept (for the report's links): the generated
  // concept index in the manifest (lessons load lazily, so their concepts
  // are indexed once at build time). null when no lesson declares it.
  CP.dayTeaching = function (concept) {
    var manifest = A.get('manifest') || {};
    var idx = manifest.concepts || {};
    return Object.prototype.hasOwnProperty.call(idx, concept) ? idx[concept] : null;
  };

  CP.reset = function (day) {
    A.store.update(function (s) { if (s.days[day]) { s.days[day].checkpoint = null; delete s.days[day].assessment; } });
  };
})(typeof window !== 'undefined' ? window : globalThis);
