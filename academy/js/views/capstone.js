/* academy/js/views/capstone.js — the Capstone (P10, Day 29): the dossier as a
   checklist of real steps into the project, a rubric the learner self-assesses,
   and the one place "research competence" can come from — the learner's own
   rubric, marked as self-assessed wherever it is shown. */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;
  var R = A.router;
  var V = (A.views = A.views || {});

  V.capstone = function () { R.add('/capstone', function () { return 'Capstone Project'; }, render, { nav: false }); };

  var STEPS = [
    ['read', 'Read P10 in full', 'projects/p10-capstone-agent-evaluation-and-assurance-dossier/README.md', 'What this project is · the pinned results · what is honestly NOT there · how to run it · protocol registration'],
    ['case', 'Draft the safety case (Day 27)', 'templates/safety-case.md', 'Claims, evidence, rebuttals and residual risk — the P10 dossier opens with it'],
    ['prereg', 'Preregister in the Research Lab', null, 'Question, baselines, falsifiers, stopping rule and a negative-result commitment, dated before any result'],
    ['run', 'Run the project as registered', 'projects/p10-capstone-agent-evaluation-and-assurance-dossier/README.md', 'The README commands, from the repository, offline; keep the run log honest'],
    ['report', 'Write the dossier', 'templates/experiment-report.md', 'Method, results with intervals, what was not run, the non-claims'],
    ['rubric', 'Self-assess the rubric below', null, 'What you would show a reviewer — nothing is graded by the machine'],
  ];
  var RUBRIC = [
    ['preregistered', 'The protocol was registered before any result, and the registration kept its date', 2],
    ['baselines', 'Anchored baselines or controls are stated and reported next to every headline number', 2],
    ['intervals', 'Every rate carries its interval, computed at the sampling unit', 2],
    ['falsifiers', 'Falsifiers and a stopping rule were written in advance and were honoured', 2],
    ['negative', 'A negative-result commitment is stated, and a null result is reported as a result', 2],
    ['nonclaims', 'The tiers not run and the constructs not measured are named', 2],
  ];
  var DAY = 'day-29';

  function render() {
    var node = U.el('section', { class: 'capstone' });
    node.appendChild(U.el('h1', { text: 'Capstone — the P10 dossier' }));
    var s = A.store.get();
    var d = s.days[DAY] || {};
    var steps = d.capstoneSteps || {};
    node.appendChild(U.el('p', { text: 'The capstone is the repository\'s own project P10 — an agent-evaluation and assurance dossier — executed by you under a protocol you registered first. This page keeps your progress and your rubric; the project README keeps the real organism.' }));
    var ol = U.el('ol', { class: 'steps capstone-steps' });
    STEPS.forEach(function (st) {
      var done = !!steps[st[0]];
      var li = U.el('li', {}, [U.el('strong', { text: st[1] + '. ' }), U.el('span', { text: st[3] })]);
      if (st[2]) li.appendChild(U.el('span', { class: 'small' }, [' ', U.el('a', { href: st[0] === 'prereg' ? '#/research' : U.repoUrl(st[2]), text: 'Open' }), ' ']));
      if (st[0] === 'prereg') li.appendChild(U.el('span', { class: 'small' }, [U.el('a', { href: '#/research', text: 'Open the Research Lab' })]));
      var b = U.el('button', { type: 'button', class: 'btn btn-secondary btn-small', text: done ? 'done — undo' : 'mark done' });
      b.setAttribute('data-rf', 'step-' + st[0]);
      b.addEventListener('click', function () { A.store.update(function (st2) { var dd = st2.days[DAY] || (st2.days[DAY] = {}); dd.capstoneSteps = dd.capstoneSteps || {}; if (dd.capstoneSteps[st[0]]) delete dd.capstoneSteps[st[0]]; else dd.capstoneSteps[st[0]] = Date.now(); }); R.go('/capstone', { focus: 'step-' + st[0] }); });
      li.appendChild(U.el('span', { class: 'small' }, [' ', b]));
      ol.appendChild(li);
    });
    node.appendChild(ol);
    node.appendChild(U.el('h2', { text: 'The rubric — self-assess honestly' }));
    node.appendChild(U.el('p', { class: 'small muted', text: 'Each criterion scores 0, 1 or 2 points (what you would show a reviewer). "Research competence" on the Mastery Dashboard comes only from this rubric, and is labelled self-assessed everywhere it appears — the machine grades none of it.' }));
    var rub = d.capstoneRubric || {};
    var inputs = RUBRIC.map(function (c) { var i = U.el('input', { type: 'number', min: 0, max: c[2], step: 1, 'aria-label': c[1] }); i.value = rub[c[0]] !== undefined ? rub[c[0]] : 0; return i; });
    var fs = U.el('fieldset', { class: 'rubric' });
    RUBRIC.forEach(function (c, k) { fs.appendChild(U.el('label', { class: 'opt' }, [U.el('span', { text: c[1] + ' ' }), inputs[k], U.el('span', { class: 'tag', text: '/ ' + c[2] })])); });
    node.appendChild(fs);
    var msg = U.el('div', { 'aria-live': 'polite' });
    var save = U.el('button', { type: 'button', class: 'btn', text: 'Save the rubric self-assessment' });
    save.addEventListener('click', function () {
      var out = {}, total = 0, min = 2;
      RUBRIC.forEach(function (c, k) { var v = Math.max(0, Math.min(c[2], Number(inputs[k].value) || 0)); out[c[0]] = v; total += v; if (v < min) min = v; });
      var max = RUBRIC.reduce(function (a, c) { return a + c[2]; }, 0);
      var top = total >= Math.ceil(0.9 * max) && min >= 1;
      A.store.update(function (st2) { var dd = st2.days[DAY] || (st2.days[DAY] = {}); dd.capstoneRubric = out; dd.capstoneRubricAt = Date.now(); dd.capstoneSelfScore = total + ' / ' + max; dd.selfAssessedTop = top; });
      msg.textContent = 'Saved: ' + total + ' of ' + max + ' points (self-assessed).' + (top ? ' This self-assessment establishes the research level on your Mastery Dashboard, marked as self-assessed.' : ' The research level is not established by this rubric (at least 90% of the points and at least 1 on every criterion).');
      A.updateNav();
    });
    node.appendChild(U.el('div', { class: 'btn-row' }, [save]));
    node.appendChild(msg);
    if (d.capstoneRubricAt) node.appendChild(U.el('p', { class: 'small muted', text: 'Last saved ' + new Date(d.capstoneRubricAt).toLocaleString() + ' · ' + (d.capstoneSelfScore || '') + (d.selfAssessedTop ? ' · research level: self-assessed top band' : '') }));
    return node;
  }
})(typeof window !== 'undefined' ? window : globalThis);
