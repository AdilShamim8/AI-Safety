/* academy/js/views/mastery.js — the Mastery Dashboard: the six competence
   levels with the evidence behind each estimate, per concept and per day.
   The estimate is a transparent heuristic (mastery.js; PEDAGOGY.md §2) and the
   page says so, with the rule that produces every level shown. */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;
  var R = A.router;
  var V = (A.views = A.views || {});
  var M = A.mastery;

  V.mastery = function () { R.add('/mastery', function () { return 'Mastery Dashboard'; }, render, { nav: false }); };

  function pct(x) { return Math.round(100 * x) + '%'; }

  function render() {
    var node = U.el('section', { class: 'mastery' });
    node.appendChild(U.el('h1', { text: 'Mastery Dashboard' }));
    var holder = U.el('div', {});
    node.appendChild(holder);
    holder.appendChild(U.el('p', { class: 'muted', text: 'Loading your evidence…' }));
    var manifest = A.get('manifest') || { lessons: [], banks: [], concepts: {} };
    var keys = manifest.lessons.map(function (d) { return 'lesson.' + d; }).concat(manifest.banks.map(function (d) { return 'bank.' + d; }));
    A.loadKeys(keys).then(function () { U.clear(holder); holder.appendChild(content()); }, function (err) {
      U.clear(holder); holder.appendChild(U.el('p', { class: 'notice notice-warn', text: 'The lessons could not all be loaded (' + err.message + ')..' }));
    });
    return node;
  }

  function content() {
    var M2 = A.mastery;
    var s = A.store.get();
    // the ladder over the rungs each concept's bank can evidence
    var rungsFor = function (c) { return M2.rungs(A.activity.index(), c); };
    var summ = M2.summary(s.log, { capstone: s.days['day-29'], rungsFor: rungsFor });
    var manifest = A.get('manifest') || { lessons: [], concepts: {} };
    var labels0 = {};
    manifest.lessons.forEach(function (d) { var l = A.get('lesson.' + d); (l && l.concepts || []).forEach(function (c) { labels0[c.id] = d; }); });
    var allIds = Object.keys(labels0);
    var missingRung = { recognition: 0, recall: 0, application: 0, analysis: 0, transfer: 0 };
    var partial = 0;
    allIds.forEach(function (c) {
      var r = rungsFor(c), any = false;
      M2.LEVELS.forEach(function (L) { if (L !== 'research' && r[L] === 0) { missingRung[L] += 1; any = true; } });
      if (any) partial += 1;
    });
    var box = U.el('div', {});
    box.appendChild(U.el('p', { text: 'Every level below is established only by your own clean answers: two correct unhinted attempts at that level; for application and above, in two different study sessions; independent transfer also needs an attempt three days or more after first contact; research competence is only ever your own capstone rubric assessment, marked as self-assessed. A level counts only when every level below it that this concept’s bank can evidence holds.' }));
    box.appendChild(U.el('p', { class: 'small muted', text: 'The 0–1 estimate is the weighted share of that evidence — a heuristic with fixed weights (0.1, 0.2, 0.25, 0.2, 0.2, 0.05), not a calibrated score; no learner study has evaluated it. Modes change depth and workload, never what this page says.' }));
    var stats = U.el('div', { class: 'grid' });
    [['recorded attempts', summ.attempts], ['concepts practised', summ.concepts.length], ['mean estimate', summ.meanEstimate.toFixed(2)], ['concepts with a level', summ.concepts.length - summ.counts.none]].forEach(function (x) {
      stats.appendChild(U.el('div', { class: 'card stat' }, [U.el('b', { text: String(x[1]) }), U.el('span', { text: x[0] })]));
    });
    box.appendChild(stats);
    var host = U.el('div', { class: 'viz-host' });
    box.appendChild(host);
    if (A.viz) A.viz.render('chart-bar', host, { labels: ['none', 'recognition', 'recall', 'application', 'analysis', 'transfer', 'research'], series: [{ name: 'concepts', values: ['none'].concat(M2.LEVELS).map(function (L) { return summ.counts[L]; }) }], yLabel: 'concepts' }, { caption: 'How many concepts sit at each established level (none = no level established yet).' });
    // per concept, weakest first
    var labels = {};
    manifest.lessons.forEach(function (d) { var l = A.get('lesson.' + d); (l && l.concepts || []).forEach(function (c) { labels[c.id] = { label: c.label, day: d }; }); });
    var lack = Object.keys(missingRung).filter(function (L) { return missingRung[L]; }).map(function (L) { return missingRung[L] + ' at ' + L; }).join(', ');
    box.appendChild(U.el('p', { text: 'A rung your concept’s bank has no objective item for is not measured: it is never established, it does not block the rungs above it, and it shows as — below. Of the ' + allIds.length + ' concepts, ' + partial + ' lack an item at some rung (' + lack + '). The estimate is the evidence share over the rungs the bank can evidence. The authoring queue is planning/REACHABILITY.md.' }));
    var rows = summ.concepts.slice().sort(function (a, b) { return a.estimate - b.estimate || a.concept < b.concept ? -1 : 1; });
    var t = U.el('table', { class: 'dtable nowrap-first wide-last' });
    t.appendChild(U.el('caption', { text: 'Per concept, lowest estimate first. The clean counts are correct unhinted attempts at each level; "needs" is what the next rung is waiting for.' }));
    var thead = U.el('tr'); ['concept', 'day', 'attempts', 'clean by level (rec · recall · app · analys · transfer)', 'rungs the bank can evidence', 'top level', 'estimate', 'the next rung needs'].forEach(function (h) { thead.appendChild(U.el('th', { scope: 'col', text: h })); });
    var th = U.el('thead'); th.appendChild(thead); t.appendChild(th);
    var tb = U.el('tbody');
    if (!rows.length) tb.appendChild(U.el('tr', {}, [U.el('td', { colspan: 8, text: 'Nothing attempted yet — open a lesson and answer its first retrieval questions.' })]));
    rows.forEach(function (c) {
      var tr = U.el('tr');
      var lab = labels[c.concept] || { label: c.concept, day: manifest.concepts[c.concept] };
      var name = U.el('td');
      if (lab.day && R.has('/lesson/:day')) name.appendChild(R.link('/lesson/' + lab.day, lab.label + ' (Day ' + String(lab.day.slice(4)) + ')', 'link')); else name.textContent = lab.label;
      tr.appendChild(name);
      tr.appendChild(U.el('td', { text: lab.day || '—' }));
      tr.appendChild(U.el('td', { text: String(c.attempts) }));
      tr.appendChild(U.el('td', { text: M2.LEVELS.map(function (L) { return L === 'research' ? (c.researchSelfAssessed ? 'self' : '—') : c.perLevel[L].unmeasured ? '—' : c.perLevel[L].correctUnhinted + (c.established[L] ? '✓' : ''); }).join(' · ') }));
      tr.appendChild(U.el('td', { text: c.measured + ' of 5' + (c.unmeasured.length ? ' (no ' + c.unmeasured.join(', ') + ' item)' : '') }));
      tr.appendChild(U.el('td', {}, [U.el('span', { class: 'tag ' + (c.top === 'none' ? 'tag-introduced' : 'tag-done'), text: c.topLabel })]));
      tr.appendChild(U.el('td', { text: pct(c.estimate) }));
      tr.appendChild(U.el('td', { text: nextRung(c) }));
      tb.appendChild(tr);
    });
    t.appendChild(tb);
    var tw = U.el('div', { class: 'tabwrap' }); tw.appendChild(t); box.appendChild(tw);
    // per day
    box.appendChild(U.el('h2', { text: 'Days' }));
    var dt = U.el('table', { class: 'dtable' });
    dt.appendChild(U.el('caption', { text: 'A day is complete only when its assessment is passed and its artifact is saved; opening a lesson never completes a day.' }));
    var dh = U.el('tr'); ['day', 'title', 'status', 'assessment', 'artifact'].forEach(function (h) { dh.appendChild(U.el('th', { scope: 'col', text: h })); });
    var dth = U.el('thead'); dth.appendChild(dh); dt.appendChild(dth);
    var dtb = U.el('tbody');
    var path = A.get('path');
    (path && path.days || []).forEach(function (d) {
      var st = s.days[d.id] || {};
      var bank = A.get('bank.' + d.id);
      var itemIds = bank ? bank.items.map(function (i) { return i.id; }) : [];
      var status = M2.dayStatus(s, d.id, itemIds);
      var available = manifest.available.indexOf(d.id) >= 0;
      var tr = U.el('tr');
      var name = U.el('td');
      if (available && R.has('/lesson/:day')) name.appendChild(R.link('/lesson/' + d.id, 'Day ' + String(d.number).padStart(2, '0') + ' — ' + d.title, 'link')); else name.textContent = 'Day ' + String(d.number).padStart(2, '0') + ' — ' + d.title + ' (not landed)';
      tr.appendChild(name);
      tr.appendChild(U.el('td', {}, [U.el('span', { class: 'tag ' + (status === 'complete' ? 'tag-done' : status === 'assessed' ? 'tag-assessed' : 'tag-introduced'), text: status })]));
      tr.appendChild(U.el('td', { text: st.assessment ? (st.assessment.passed ? 'passed ' : 'not passed ') + st.assessment.clean + '/' + st.assessment.of + ' clean' : '—' }));
      tr.appendChild(U.el('td', { text: s.artifacts[d.id] ? 'saved' : '—' }));
      dtb.appendChild(tr);
    });
    dt.appendChild(dtb);
    var dtw = U.el('div', { class: 'tabwrap' }); dtw.appendChild(dt); box.appendChild(dtw);
    return box;
  }

  // What the first unestablished rung is waiting for (plain words).
  function nextRung(c) {
    var need = A.mastery.NEEDED;
    for (var i = 0; i < A.mastery.LEVELS.length; i++) {
      var L = A.mastery.LEVELS[i];
      if (c.established[L]) continue;
      if (c.unmeasured && c.unmeasured.indexOf(L) >= 0) continue; // the bank has no item here
      if (L === 'research') return 'your own capstone rubric assessment';
      var p = c.perLevel[L];
      var missing = Math.max(0, need - p.correctUnhinted);
      var sessions = (L === 'application' || L === 'analysis' || L === 'transfer') && p.sessions < 2 ? ', in a second session' : '';
      var delay = L === 'transfer' ? ', one of them three days or more after first contact' : '';
      return missing + ' more clean ' + L + ' answer' + (missing === 1 ? '' : 's') + sessions + delay;
    }
    return 'every level established';
  }
})(typeof window !== 'undefined' ? window : globalThis);
