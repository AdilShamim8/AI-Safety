/* academy/js/views/research.js — the Research Lab: a scaffold for doing
   research ON the repository's organisms — preregister before results, keep a
   run log with deviations, do the error analysis, write the report from the
   course's templates. The Academy does not run the real organisms; every step
   links to the project that does. */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;
  var R = A.router;
  var V = (A.views = A.views || {});

  V.research = function () { R.add('/research', function () { return 'Research Lab'; }, render, { nav: false }); };

  var FIELDS = [
    ['question', 'The question, in one sentence', 'What exactly will you ask of this organism?'],
    ['hypothesis', 'H1 and H0', 'The effect you predict and the null you will accept if it holds.'],
    ['prediction', 'A quantitative prediction', 'Direction and magnitude, so the result can disagree with you.'],
    ['baseline', 'The comparison', 'The anchored baseline or control the claim is measured against.'],
    ['metric', 'The metric and its interval', 'The primary metric, and the interval you will report it with.'],
    ['stopping', 'The stopping rule', 'How many runs / cases before you look — written before you look.'],
    ['falsifier', 'What would show you are wrong', 'A result that would count against H1, stated in advance.'],
    ['nonclaims', 'What this will not show', 'The non-claims: the tiers not run, the constructs not measured.'],
  ];

  function render() {
    var node = U.el('section', { class: 'research' });
    node.appendChild(U.el('h1', { text: 'Research Lab' }));
    var holder = U.el('div', {});
    node.appendChild(holder);
    holder.appendChild(U.el('p', { class: 'muted', text: 'Loading…' }));
    var manifest = A.get('manifest') || { labs: [] };
    A.loadKeys(manifest.labs.map(function (id) { return 'labs.' + id; })).then(function () { U.clear(holder); holder.appendChild(picker()); }, function (err) {
      U.clear(holder); holder.appendChild(U.el('p', { class: 'notice notice-warn', text: 'The labs could not be loaded (' + err.message + ').' }));
    });
    return node;
  }

  function picker() {
    var box = U.el('div', {});
    box.appendChild(U.el('p', { text: 'Research on this repository means running its deterministic organisms under a protocol you wrote first. Pick an organism; the Academy keeps your preregistration, your run log and your report next to it, and nothing is computed for you here.' }));
    var form = U.el('div', { class: 'lab-form' });
    var sel = U.el('select', { 'aria-label': 'Organism' });
    var manifest = A.get('manifest') || { labs: [] };
    manifest.labs.forEach(function (id) { var lab = A.get('labs.' + id); sel.appendChild(U.el('option', { value: id, text: (lab.title || id) + ' — ' + lab.project + ' (Day ' + String(Number(lab.day.slice(4))) + ')' })); });
    form.appendChild(U.el('label', { class: 'opt' }, [U.el('span', { class: 'lab-param-label', text: 'Organism' }), sel]));
    box.appendChild(form);
    var work = U.el('div', {});
    box.appendChild(work);
    function draw() { U.clear(work); work.appendChild(workbench(sel.value)); }
    sel.addEventListener('change', draw); draw();
    return box;
  }

  function workbench(id) {
    var lab = A.get('labs.' + id);
    var s = A.store.get();
    var projects = A.get('projects') || {};
    var dir = projects[lab.project];
    var box = U.el('div', {});
    box.appendChild(U.el('p', { class: 'small muted', text: lab.project + ' · ' + (dir ? '' : '') + 'the project README carries the real protocol, the pinned results and what is honestly not there.' }));
    if (dir) box.appendChild(U.el('p', {}, [U.el('a', { href: U.repoUrl('projects/' + dir + '/README.md'), text: 'Open the project README' }), U.el('span', { text: ' · ' }), U.el('a', { href: U.repoUrl('templates/research-proposal.md'), text: 'The research-proposal template' }), U.el('span', { text: ' · ' }), U.el('a', { href: U.repoUrl('templates/experiment-report.md'), text: 'The experiment-report template' }), U.el('span', { text: ' · ' }), U.el('a', { href: U.repoUrl('prerequisites/verifying-sources.md'), text: 'Verifying sources' })]));
    box.appendChild(U.el('pre', { class: 'commands', text: lab.commands.join('\n') }));
    // 1) preregistration
    box.appendChild(U.el('h2', { text: '1. Preregister before any result' }));
    var saved = s.explanations['research-plan:' + id];
    var plan = U.el('div', { class: 'lab-form' });
    var inputs = {};
    FIELDS.forEach(function (f) {
      var ta = U.el('textarea', { rows: 2, 'aria-label': f[1], placeholder: f[2] });
      ta.value = saved && saved.plan && saved.plan[f[0]] || '';
      inputs[f[0]] = ta;
      plan.appendChild(U.el('label', { class: 'opt' }, [U.el('span', { class: 'lab-param-label', text: f[1] }), ta]));
    });
    box.appendChild(plan);
    var msg = U.el('div', { 'aria-live': 'polite' });
    var save = U.el('button', { type: 'button', class: 'btn', text: 'Save the preregistration (it is dated)' });
    save.addEventListener('click', function () {
      var out = {};
      var missing = FIELDS.filter(function (f) { return inputs[f[0]].value.trim().length < 10; }).map(function (f) { return f[1]; });
      if (missing.length) { msg.textContent = 'Still to write: ' + missing.join(', ') + '.'; return; }
      FIELDS.forEach(function (f) { out[f[0]] = inputs[f[0]].value.trim(); });
      var first = saved && saved.plan ? saved.firstRegisteredAt : Date.now();
      A.activity.selfAssess('research-plan:' + id, 'explanation', { plan: out, firstRegisteredAt: first, organism: id, mode: A.store.get().settings.mode }, { source: 'research' });
      msg.textContent = 'Saved. First registered ' + new Date(first).toLocaleString() + ' — the date is kept, so a later edit cannot pretend to be the original.';
      A.updateNav();
    });
    box.appendChild(U.el('div', { class: 'btn-row' }, [save]));
    box.appendChild(msg);
    // 2) run log
    box.appendChild(U.el('h2', { text: '2. Run log' }));
    var log = (s.explanations['research-log:' + id] || {}).entries || [];
    var lt = U.el('table', { class: 'dtable' });
    lt.appendChild(U.el('caption', { text: 'What you ran, what came out, and every deviation from the plan — an honest log includes the runs that broke.' }));
    var thead = U.el('tr'); ['when', 'what ran', 'result', 'deviation from the plan'].forEach(function (h) { thead.appendChild(U.el('th', { scope: 'col', text: h })); });
    var th = U.el('thead'); th.appendChild(thead); lt.appendChild(th);
    var tb = U.el('tbody');
    log.forEach(function (e) { tb.appendChild(U.el('tr', {}, [U.el('td', { text: new Date(e.at).toLocaleString() }), U.el('td', { text: e.ran }), U.el('td', { text: e.result }), U.el('td', { text: e.deviation || '—' })])); });
    if (!log.length) tb.appendChild(U.el('tr', {}, [U.el('td', { colspan: 4, text: 'No runs yet.' })]));
    lt.appendChild(tb); box.appendChild(lt);
    var lf = U.el('div', { class: 'lab-form' });
    var ran = U.el('input', { type: 'text', placeholder: 'command / configuration', 'aria-label': 'what ran' });
    var res = U.el('input', { type: 'text', placeholder: 'the number that came out, with its interval', 'aria-label': 'result' });
    var dev = U.el('input', { type: 'text', placeholder: 'anything that departed from the plan', 'aria-label': 'deviation' });
    lf.appendChild(U.el('label', { class: 'opt' }, [U.el('span', { class: 'lab-param-label', text: 'What ran' }), ran]));
    lf.appendChild(U.el('label', { class: 'opt' }, [U.el('span', { class: 'lab-param-label', text: 'Result' }), res]));
    lf.appendChild(U.el('label', { class: 'opt' }, [U.el('span', { class: 'lab-param-label', text: 'Deviation' }), dev]));
    var add = U.el('button', { type: 'button', class: 'btn btn-secondary', text: 'Add the run to the log' });
    add.addEventListener('click', function () {
      if (ran.value.trim().length < 3 || res.value.trim().length < 2) { msg.textContent = 'Write what ran and what came out first.'; return; }
      var cur = A.store.get().explanations['research-log:' + id] || { entries: [] };
      cur.entries.push({ at: Date.now(), ran: ran.value.trim(), result: res.value.trim(), deviation: dev.value.trim() });
      A.activity.selfAssess('research-log:' + id, 'explanation', { entries: cur.entries, organism: id, concept: null }, { source: 'research' });
      U.clear(box.parentNode); box.parentNode.appendChild(workbench(id));
    });
    lf.appendChild(add); box.appendChild(lf);
    // 3) error analysis + report
    box.appendChild(U.el('h2', { text: '3. Error analysis, then the report' }));
    ['Which result would be an artifact of the organism rather than of the world (and how did you check)?', 'What did you expect that did not happen — and what would you have concluded if it had?', 'Which tier did you NOT run, and how will the report say so?'].forEach(function (q) { box.appendChild(UIelab(q, 'research-error:' + id + ':' + q.slice(0, 12), msg)); });
    var rep = (s.explanations['research-report:' + id] || {}).text || '';
    var rta = U.el('textarea', { rows: 10, 'aria-label': 'Your report', placeholder: 'The report, from templates/experiment-report.md: question, method, results with intervals, what was not run, non-claims.' });
    rta.value = rep;
    box.appendChild(rta);
    var rs = U.el('button', { type: 'button', class: 'btn', text: 'Save the report draft' });
    rs.addEventListener('click', function () {
      if (rta.value.trim().length < 100) { msg.textContent = 'Write more of the report first (a paragraph at least).'; return; }
      A.activity.selfAssess('research-report:' + id, 'explanation', { text: rta.value.trim(), organism: id, concept: null }, { source: 'research' });
      msg.textContent = 'Report draft saved (not graded). Export it with your portfolio? It is kept here, in this browser.';
    });
    box.appendChild(U.el('div', { class: 'btn-row' }, [rs]));
    return box;
  }

  function UIelab(prompt, key, msg) {
    var node = U.el('div', { class: 'q elaborate' });
    node.appendChild(U.el('div', { class: 'q-prompt', text: prompt }));
    var ta = U.el('textarea', { rows: 2, 'aria-label': 'Your answer' });
    ta.value = (A.store.get().explanations[key] || {}).text || '';
    node.appendChild(ta);
    var b = U.el('button', { type: 'button', class: 'btn btn-secondary btn-small', text: 'Save' });
    b.addEventListener('click', function () { if (ta.value.trim().length < 10) { msg.textContent = 'Write a sentence first.'; return; } A.activity.selfAssess(key, 'explanation', { text: ta.value.trim(), concept: null }, { source: 'research' }); msg.textContent = 'Saved (not graded).'; });
    node.appendChild(b);
    return node;
  }
})(typeof window !== 'undefined' ? window : globalThis);
