/* academy/js/views/diagnostic.js — the Prerequisite Diagnostic: tasks A–E one
   item at a time, adaptive inside each task, then the profile with Wilson
   intervals, the refreshers it routes to and the mode advice. Shared by its
   own route and by Day 01's diagnostic block. */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;
  var R = A.router;
  var UI = A.ui;
  var V = (A.views = A.views || {});
  var D = A.diagnostic;

  V.diagnostic = function () {
    R.add('/diagnostic', function () { return 'Prerequisite diagnostic'; }, function () { return panel({ full: true }); }, { nav: false });
  };

  function pct(x) { return Math.round(100 * x) + '%'; }

  // The whole diagnostic, re-rendered into one node after every answer.
  function panel(opts) {
    opts = opts || {};
    var node = U.el('section', { class: 'diagnostic' });
    var holder = U.el('div', {});
    node.appendChild(holder);
    function draw() {
      U.clear(holder);
      var meta = A.get('diagnostic');
      var status = D.status();
      if (opts.full) holder.appendChild(U.el('h1', { text: (meta && meta.title) || 'Prerequisite diagnostic' }));
      if (!meta) {
        // the diagnostic's data loads on demand (data/diagnostic.js + its bank)
        holder.appendChild(U.el('p', { class: 'muted', text: 'Loading the diagnostic…' }));
        A.loadKeys(['diagnostic', 'bank.diagnostic']).then(function () { draw(); }, function (err) {
          U.clear(holder);
          holder.appendChild(U.el('p', { class: 'notice notice-warn', text: 'The diagnostic could not be loaded (' + err.message + '). It may not have landed yet.' }));
        });
        return;
      }
      if (status === 'new') {
        holder.appendChild(U.el('div', { html: U.paragraphs(meta.intro || '') }));
        var list = U.el('ul');
        meta.domains.forEach(function (d) { list.appendChild(U.el('li', {}, [U.el('strong', { text: 'Task ' + d.id + ' — ' + d.name + '. ' }), U.el('span', { html: U.inline(d.summary || '') }), U.el('span', { class: 'small muted', text: ' (refresher ' + (d.refreshers || []).join(', ') + ')' })])); });
        holder.appendChild(list);
        holder.appendChild(U.el('p', { class: 'small muted', text: meta.scope || '' }));
        var go = U.el('button', { type: 'button', class: 'btn', text: 'Start the diagnostic' });
        go.addEventListener('click', function () { D.begin(); draw(); });
        holder.appendChild(U.el('div', { class: 'btn-row' }, [go]));
        return;
      }
      if (status === 'running') {
        var next = D.next();
        if (!next) { D.finish(); draw(); return; }
        var p = D.progress();
        var bar = U.el('div', { class: 'meter', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': p.of, 'aria-valuenow': p.index, 'aria-label': 'Diagnostic progress' }, [U.el('span', { style: 'width:' + Math.round(100 * p.index / p.of) + '%' })]);
        holder.appendChild(bar);
        holder.appendChild(U.el('p', { class: 'small muted', text: 'Task ' + next.domain.id + ' — ' + next.domain.name + ' · item ' + (p.index + 1) + ' of ' + p.of }));
        // how long the feedback stays before the next question: the learner's
        // own setting (the diagnostic used to advance after a fixed 900 ms)
        var timing = U.el('label', { class: 'opt opt-inline' });
        timing.appendChild(document.createTextNode(' Feedback stays for '));
        var tsel = U.el('select', { 'aria-label': 'How long the feedback stays before the next question' });
        [['900', '0.9 seconds'], ['2500', '2.5 seconds'], ['0', 'until I press Next']].forEach(function (o) {
          var opt = U.el('option', { value: o[0], text: o[1] });
          if (String(A.store.get().settings.feedbackMs === undefined ? 900 : A.store.get().settings.feedbackMs) === o[0]) opt.setAttribute('selected', '');
          tsel.appendChild(opt);
        });
        tsel.addEventListener('change', function () { A.store.update(function (st) { st.settings.feedbackMs = Number(tsel.value); }); });
        timing.appendChild(tsel);
        holder.appendChild(timing);
        var q = UI.question(next.item, { source: 'diagnostic', onAnswer: function (r) {
          A.diagnostic.answer(next, r);
          var ms = A.store.get().settings.feedbackMs;
          if (ms === undefined || ms > 0) { setTimeout(draw, ms || 900); return; } // then move on
          var nx = U.el('button', { type: 'button', class: 'btn', text: 'Next question' });
          nx.addEventListener('click', function () { draw(); });
          holder.appendChild(U.el('div', { class: 'btn-row' }, [nx]));
          nx.focus();
        } });
        holder.appendChild(q);
        holder.appendChild(U.el('p', { class: 'small muted', text: 'No answers before you try, no hints here — this is a measurement of what you can already do. Difficulty adapts to your answers inside each task.' }));
        return;
      }
      // done: the profile
      var prof = D.profile();
      if (!prof) { holder.appendChild(U.el('p', { class: 'notice notice-warn', text: 'The diagnostic finished without a profile; retake it.' })); return; }
      holder.appendChild(U.el('h2', { text: (meta.report && meta.report.title) || 'Personalized learning profile' }));
      holder.appendChild(U.el('p', { text: prof.overall.correct + ' of ' + prof.overall.of + ' correct — Wilson 95% interval [' + pct(prof.overall.lo) + ', ' + pct(prof.overall.hi) + ']. Five short tasks cannot measure precisely; the intervals say how loosely.' }));
      var host = U.el('div', { class: 'viz-host' });
      holder.appendChild(host);
      if (A.viz) A.viz.render('chart-interval', host, { points: prof.rows.map(function (r) { return { label: 'Task ' + r.id, value: r.fraction, lo: r.lo, hi: r.hi }; }) }, { caption: 'Correct fraction per task with Wilson 95% intervals.' });
      var t = U.el('table', { class: 'dtable' });
      t.appendChild(U.el('caption', { text: 'Per task: score, interval, level and the refresher it routes to.' }));
      var thead = U.el('tr'); ['Task', 'score', 'interval', 'level', 'refresher'].forEach(function (h) { thead.appendChild(U.el('th', { scope: 'col', text: h })); });
      var th = U.el('thead'); th.appendChild(thead); t.appendChild(th);
      var tb = U.el('tbody');
      prof.rows.forEach(function (r) {
        var tr = U.el('tr');
        tr.appendChild(U.el('th', { scope: 'row', text: r.id + ' — ' + r.name }));
        tr.appendChild(U.el('td', { text: r.correct + '/' + r.of }));
        tr.appendChild(U.el('td', { text: '[' + pct(r.lo) + ', ' + pct(r.hi) + ']' }));
        tr.appendChild(U.el('td', {}, [U.el('span', { class: 'tag ' + (r.level === 'secure' ? 'tag-done' : r.level === 'shaky' ? 'tag-assessed' : 'tag-phase'), text: r.level })]));
        var td = U.el('td');
        r.refreshers.forEach(function (rf, i) { if (i) td.appendChild(document.createTextNode(', ')); td.appendChild(U.el('a', { href: U.repoUrl(meta.refresherHref || 'prerequisites/targeted-refreshers.md'), text: 'R' + rf.slice(1) })); });
        if (!r.refreshers.length) td.appendChild(document.createTextNode('—'));
        if (r.advice) td.appendChild(U.el('div', { class: 'small muted', text: r.advice }));
        tr.appendChild(td);
        tb.appendChild(tr);
      });
      t.appendChild(tb);
      var tw = U.tabwrap('Diagnostic results table'); tw.appendChild(t); holder.appendChild(tw);
      var route = prof.refreshers.length ? 'Take ' + prof.refreshers.join(', ') + ' before the days that lean on them (the day pages say which).' : 'No refresher is needed by this probe; start Day 02 and let the review queue carry what slipped.';
      holder.appendChild(U.el('div', { class: 'notice notice-ok' }, [U.el('strong', { text: 'Your route. ' }), document.createTextNode(route)]));
      if (prof.modeAdvice) holder.appendChild(U.el('p', {}, [U.el('strong', { text: 'Mode advice. ' }), document.createTextNode(prof.modeAdvice + ' (advice only — the mode is yours to set; it changes depth, never the label of competence.)')]));
      holder.appendChild(U.el('p', { class: 'small muted', text: prof.scope }));
      // the Day 01 artifact: the report plus the learner's plan
      var saved = A.store.get().artifacts['day-01'];
      var ta = U.el('textarea', { rows: 4, 'aria-label': 'Your plan' });
      ta.value = saved && saved.plan ? saved.plan : '';
      holder.appendChild(U.el('p', { class: 'small muted', text: 'Your baseline skills report is written above by the diagnostic. To keep it as your Day 01 artifact, write your plan in a sentence or two (which refresher, when, which mode) and save:' }));
      holder.appendChild(ta);
      var fb = U.el('div', { 'aria-live': 'polite' });
      var save = U.el('button', { type: 'button', class: 'btn', text: 'Save my baseline skills report and plan' });
      save.addEventListener('click', function () {
        var plan = ta.value.trim();
        if (plan.length < 20) { fb.textContent = 'Write a sentence or two about what you will do with the result first.'; return; }
        A.activity.selfAssess('day-01', 'artifact', { title: (meta.report && meta.report.title) || 'Personalized learning profile and baseline skills report', text: D.reportText(prof) + '\n\nMy plan:\n' + plan, plan: plan, rubric: {}, generated: 'the report was written by the diagnostic from the learner\'s answers; the plan is the learner\'s' });
        U.clear(fb);
        fb.appendChild(U.el('div', { class: 'feedback ok', text: 'Saved as your Day 01 artifact (the report is what you scored; nothing here is graded by a rubric).' }));
        A.updateNav();
        if (opts.onSaved) opts.onSaved();
      });
      holder.appendChild(U.el('div', { class: 'btn-row' }, [save]));
      holder.appendChild(fb);
      if (opts.full) {
        var retake = U.el('button', { type: 'button', class: 'btn btn-secondary', text: 'Retake the diagnostic' });
        retake.addEventListener('click', function () { if (window.confirm('Retake the diagnostic? Your previous profile is replaced (answers already recorded stay in your review queue).')) { D.reset(); draw(); } });
        holder.appendChild(U.el('div', { class: 'btn-row' }, [retake]));
      }
    }
    draw();
    return node;
  }

  UI.diagnosticPanel = panel;
})(typeof window !== 'undefined' ? window : globalThis);
