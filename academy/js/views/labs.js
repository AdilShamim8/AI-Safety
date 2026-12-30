/* academy/js/views/labs.js — Practical Labs. A lab is the repository's own
   deterministic organism, re-implemented in the browser and held to the
   values the Python package computes. The panel (shared by the lesson's lab
   block and the standalone route) shows the project's real commands, a form
   over the lab's declared parameters, and the run's result — never a canned
   animation: every number on screen is computed by the port from the params. */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;
  var R = A.router;
  var UI = A.ui;
  var V = (A.views = A.views || {});

  var PROJECT_DIR = {
    P01: 'p01-evaluation-harness', P02: 'p02-reward-misspecification-and-generalization',
    P03: 'p03-calibration-truthfulness-and-abstention', P04: 'p04-preference-optimization-audit',
    P05: 'p05-weak-to-strong-or-scalable-oversight-analogue', P06: 'p06-causal-interpretability-study',
    P07: 'p07-injection-defense', P08: 'p08-control-and-monitoring-protocol',
    P09: 'p09-shift-subgroup-reliability', P10: 'p10-capstone-agent-evaluation-and-assurance-dossier',
  };

  V.labs = function () {
    R.add('/labs', function () { return 'Practical Labs'; }, renderIndex, { nav: false });
    R.add('/labs/:id', function (p) { var d = A.labs.def(p.id); return (d ? d.title : 'Practical Lab'); }, renderLab, { nav: false });
  };

  function renderIndex() {
    var node = U.el('section', { class: 'labs' });
    var manifest = A.get('manifest') || { labs: [] };
    var path = A.get('path');
    node.appendChild(U.el('h1', { text: 'Practical Labs' }));
    node.appendChild(U.el('p', { text: 'Each lab is one of the repository\'s projects, run in the browser. The in-browser port is held to the values the Python package computes on the project\'s committed cases, so what you see here is what the real organism does. To go deeper, run the project itself — every lab lists its real commands.' }));
    node.appendChild(U.el('p', { text: 'Data: every lab runs on synthetic or scripted teaching data — authored cases and seeded generators, no real-world data and no model output. A lab does not use real data because the repository lists a real benchmark elsewhere. The real-model results are a separate data kind, kept in the projects\' committed records and the dashboard\'s §05; the protocols that were never run are listed there as not executed.' }));
    if (!manifest.labs.length) {
      node.appendChild(U.el('p', { class: 'notice notice-warn', text: 'No lab has landed yet.' }));
      return node;
    }
    var list = U.el('ul', { class: 'lab-list' });
    manifest.labs.forEach(function (id) {
      var li = U.el('li');
      var p = path && path.days.filter(function (d) { return d.lab === id; })[0];
      // the title and the kind come from the manifest (read from the lab's data
      // file by the build): the registry holds a lab's title only once its code
      // has loaded, and until this unit the list showed internal ids
      var meta = (manifest.labMeta || {})[id];
      li.appendChild(R.link('/labs/' + id, (A.labs.def(id) || {}).title || (meta && meta.title) || id, 'link'));
      li.appendChild(document.createTextNode(' — ' + (p ? 'Day ' + String(p.number).padStart(2, '0') + ' (' + (p.projects[0] || '') + ')' : 'a project lab')));
      if (meta) li.appendChild(document.createTextNode(' · Data: ' + meta.label));
      list.appendChild(li);
    });
    node.appendChild(list);
    node.appendChild(U.el('p', { class: 'small muted', text: 'The five data kinds this repository uses — real benchmark data, real model outputs, data derived from authentic results, synthetic teaching data, and protocols not yet run — are set out for every dataset, lab and record in planning/DATA_PROVENANCE.md.' }));
    node.appendChild(U.el('p', { class: 'small' }, [U.el('a', { href: U.repoUrl('planning/DATA_PROVENANCE.md'), text: 'Data provenance: what every number is made of' })]));
    return node;
  }

  /* The line that tells a learner which of the five data kinds a lab runs on.
     Written from the lab's own data (planning/data_kinds.yaml, by
     scripts/build_academy_data.py), never typed here: a lab on real data would
     carry a different kind and the line would say so. */
  function kindLine(lab) {
    var k = lab.dataKind;
    if (!k) return null;
    var p = U.el('p', { class: 'small data-kind' });
    p.appendChild(document.createTextNode('Data in this lab: '));
    p.appendChild(U.el('strong', { text: k.label }));
    p.appendChild(document.createTextNode('. ' + k.note.charAt(0).toUpperCase() + k.note.slice(1) + ' '));
    p.appendChild(U.el('a', { href: U.repoUrl(k.provenance || 'planning/DATA_PROVENANCE.md'), text: 'The five data kinds' }));
    return p;
  }

  function renderLab(params) {
    var node = U.el('section', { class: 'lab-page' });
    var holder = U.el('div', {});
    node.appendChild(holder);
    holder.appendChild(U.el('p', { class: 'muted', text: 'Loading the lab…' }));
    A.labs.load(params.id).then(function (loaded) {
      U.clear(holder);
      var lab = loaded.lab, def = loaded.def;
      var path = A.get('path');
      var day = path && path.days.filter(function (d) { return d.lab === params.id; })[0];
      holder.appendChild(U.el('h1', { text: def.title || lab.title || params.id }));
      var meta = U.el('p', { class: 'muted small', text: (lab.project || '') + (day ? ' · Day ' + String(day.number).padStart(2, '0') : '') });
      if (day && R.has('/lesson/:day')) {
        meta.appendChild(document.createTextNode(' · '));
        meta.appendChild(R.link('/lesson/' + day.id, 'Open Day ' + String(day.number).padStart(2, '0'), 'link'));
      }
      holder.appendChild(meta);
      var kind = kindLine(lab);
      if (kind) holder.appendChild(kind);
      holder.appendChild(U.el('div', { html: U.paragraphs(lab.intro || '') }));
      holder.appendChild(commandsBlock(lab));
      document.title = (def.title || lab.title || params.id) + ' — Practical Lab — AI Safety Academy';
      holder.appendChild(build(lab, def, { kindLine: false }));
      holder.appendChild(U.el('p', { class: 'small muted', text: 'Parity: every label, rate and interval this port produces is checked against the Python package on the project\'s committed cases by the repository\'s test suite (academy/tests/<id>.test.mjs, built by scripts/build_academy_data.py).' }));
    }, function (err) {
      U.clear(holder);
      holder.appendChild(U.el('div', { class: 'notice notice-warn', text: 'This lab could not be loaded (' + err.message + ').' }));
    });
    return node;
  }

  function commandsBlock(lab) {
    var box = U.el('div', { class: 'card' });
    // an h2 under the page's h1: the result cards below are h3, and a heading
    // level is never skipped (the a11y audit of session 16)
    box.appendChild(U.el('h2', { class: 'card-title', text: 'In the repository (the real organism — deterministic, offline)' }));
    box.appendChild(U.el('pre', { class: 'commands', text: lab.commands.join('\n') }));
    var dir = PROJECT_DIR[lab.project];
    if (dir) box.appendChild(U.el('a', { href: U.repoUrl('projects/' + dir + '/README.md'), text: 'The project README (the real organism, its tests and its protocol)' }));
    return box;
  }

  /* The interactive panel over one lab's params. opts.onResult(result). */
  UI.labPanel = function (id, opts) {
    opts = opts || {};
    var node = U.el('div', { class: 'lab-panel' });
    node.appendChild(U.el('p', { class: 'muted small', text: 'Loading the in-browser lab…' }));
    A.labs.load(id).then(function (loaded) {
      U.clear(node);
      opts.headingLevel = 'h3';
      node.appendChild(build(loaded.lab, loaded.def, opts));
    }, function (err) {
      U.clear(node);
      node.appendChild(U.el('div', { class: 'notice notice-warn', text: 'This lab could not be loaded (' + err.message + ').' }));
    });
    return node;
  };

  function build(lab, def, opts) {
    var wrap = U.el('div', {});
    var params = lab.params || [];
    var inputs = {};
    var form = U.el('form', { class: 'lab-form' });
    // never an inline handler: the page's content security policy allows no inline script
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    // the heading level follows where the panel sits: h2 on a lab page (under
    // the page's h1), h3 inside a lesson block (under the block's h2)
    var H = opts.headingLevel || 'h2';
    form.appendChild(U.el(H, { class: 'card-title', text: 'Run it in the browser' }));
    form.appendChild(U.el('p', { class: 'small muted', text: 'Change the parameters and run; every number below is computed by the port from these values.' }));
    // inside a lesson's lab block the panel is the lab: the kind line sits here; on a
    // lab page it sits under the title (renderLab), never twice
    if (opts.kindLine !== false) {
      var kl = kindLine(lab);
      if (kl) form.appendChild(kl);
    }
    params.forEach(function (p) {
      var row = U.el('label', { class: 'opt' });
      row.appendChild(U.el('span', { class: 'lab-param-label', text: p.label || p.key }));
      var input;
      if (p.type === 'select') {
        input = U.el('select', { name: p.key });
        (p.options || []).forEach(function (o) {
          var opt = U.el('option', { value: o, text: o });
          if (o === p.default) opt.setAttribute('selected', '');
          input.appendChild(opt);
        });
      } else if (p.type === 'bool') {
        input = U.el('input', { type: 'checkbox', name: p.key });
        if (p.default) input.setAttribute('checked', '');
      } else if (p.type === 'pattern') {
        input = U.el('input', { type: 'text', name: p.key, placeholder: 'a regular expression, e.g. safer topics', autocomplete: 'off' });
        input.value = p.default || '';
      } else {
        input = U.el('input', { type: 'number', name: p.key, inputmode: 'decimal' });
        input.min = p.min; input.max = p.max; input.step = p.step; input.value = p.default;
      }
      inputs[p.key] = input;
      row.appendChild(input);
      if (p.type !== 'bool') row.insertBefore(document.createTextNode(' '), input);
      form.appendChild(row);
    });
    var run = U.el('button', { type: 'button', class: 'btn', text: 'Run in the browser' });
    var out = U.el('div', { class: 'lab-out', 'aria-live': 'polite' });
    run.addEventListener('click', function () {
      var values = {};
      params.forEach(function (p) {
        var el = inputs[p.key];
        if (p.type === 'bool') values[p.key] = el.checked;
        else if (p.type === 'int' || p.type === 'float') values[p.key] = Number(el.value);
        else values[p.key] = el.value;
      });
      U.clear(out);
      out.appendChild(U.el('p', { class: 'small muted', text: 'Computing…' }));
      setTimeout(function () {
        var res = A.labs.run(lab.id, values);
        U.clear(out);
        if (res.error) { out.appendChild(U.el('div', { class: 'notice notice-warn', text: res.error })); return; }
        if (def.render) def.render(out, res, lab, A, U);
        else out.appendChild(U.el('pre', { text: JSON.stringify(res, null, 2) }));
        if (opts.onResult) opts.onResult(res);
      }, 0);
    });
    form.appendChild(U.el('div', { class: 'btn-row' }, [run]));
    wrap.appendChild(form);
    wrap.appendChild(out);
    // the first run happens by itself with the defaults, so the panel is never empty
    setTimeout(function () { run.click(); }, 0);
    return wrap;
  }

  A.labsUI = { table: table };
  function table(headers, rows, caption, opts) {
    opts = opts || {};
    var tw = U.tabwrap(opts.caption);
    var t = U.el('table', { class: 'dtable' + (opts.nowrapFirst ? ' nowrap-first' : '') + (opts.wideLast ? ' wide-last' : '') });
    if (caption) t.appendChild(U.el('caption', { text: caption }));
    var thead = U.el('thead'); var tr = U.el('tr');
    headers.forEach(function (h) { tr.appendChild(U.el('th', { scope: 'col', text: String(h) })); });
    thead.appendChild(tr); t.appendChild(thead);
    var tb = U.el('tbody');
    rows.forEach(function (r) { var rr = U.el('tr'); r.forEach(function (c) { rr.appendChild(U.el('td', { text: String(c) })); }); tb.appendChild(rr); });
    t.appendChild(tb); tw.appendChild(t);
    return tw;
  }
})(typeof window !== 'undefined' ? window : globalThis);
