/* academy/js/views/portfolio.js — the Portfolio Builder: every artifact the
   learner has written, each checkpoint report and the diagnostic profile,
   collected in one place and exported as one Markdown file. Everything here is
   self-assessed; the page says which parts were machine-written. */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;
  var R = A.router;
  var V = (A.views = A.views || {});

  V.portfolio = function () { R.add('/portfolio', function () { return 'Portfolio Builder'; }, render, { nav: false }); };

  function dateStr(t) { return t ? new Date(t).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : '—'; }

  function toMarkdown(s) {
    var path = A.get('path');
    var day = function (id) { var d = path && path.days.filter(function (x) { return x.id === id; })[0]; return d ? 'Day ' + String(d.number).padStart(2, '0') + ' — ' + d.title : id; };
    var lines = ['# My AI Safety Academy portfolio', '', 'Exported ' + dateStr(Date.now()) + ' · mode: ' + s.settings.mode + ' · ' + s.log.length + ' recorded attempts', '', 'Artifacts are self-assessed against their rubric; reports written by the Academy are marked as such.', ''];
    Object.keys(s.artifacts).sort().forEach(function (id) {
      var a = s.artifacts[id];
      lines.push('## ' + (a.title || 'Artifact') + ' — ' + day(id), '');
      if (a.generated) lines.push('_' + a.generated + '_', '');
      if (a.rubric && Object.keys(a.rubric).length) lines.push('Self-assessed rubric: ' + Object.keys(a.rubric).map(function (k) { return k + ' (' + a.rubric[k] + ')'; }).join('; '), '');
      lines.push(a.text || '(empty)', '');
    });
    Object.keys(s.days).forEach(function (id) {
      var cp = s.days[id].checkpoint;
      if (cp && cp.report) lines.push('## ' + cp.report.title + ' — ' + day(id), '', '```', A.checkpoint.reportText(id, cp.report), '```', '');
    });
    var prof = s.profile.diagnostic && s.profile.diagnostic.profile;
    if (prof) lines.push('## Personalized learning profile', '', '```', A.diagnostic.reportText(prof), '```', '');
    return lines.join('\n');
  }
  A.portfolioMarkdown = toMarkdown;

  function render() {
    var node = U.el('section', { class: 'portfolio' });
    node.appendChild(U.el('h1', { text: 'Your portfolio' }));
    var s = A.store.get();
    var path = A.get('path');
    var ids = Object.keys(s.artifacts).sort();
    node.appendChild(U.el('p', { text: ids.length + ' artifact(s), ' + Object.keys(s.days).filter(function (d) { return s.days[d].checkpoint && s.days[d].checkpoint.report; }).length + ' checkpoint report(s)' + (s.profile.diagnostic && s.profile.diagnostic.profile ? ', and your diagnostic profile' : '') + '. Artifacts are self-assessed against their rubric — nothing here is graded by the machine, and the page shows which parts were written by the Academy rather than by you.' }));
    var row = U.el('div', { class: 'btn-row' });
    var dl = U.el('button', { type: 'button', class: 'btn', text: 'Export the portfolio (Markdown download)' });
    dl.addEventListener('click', function () {
      var blob = new Blob([toMarkdown(A.store.get())], { type: 'text/markdown' });
      var a = U.el('a', { href: URL.createObjectURL(blob), download: 'ai-safety-academy-portfolio.md', text: '' });
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    });
    dl.setAttribute('disabled', ids.length ? '' : 'disabled');
    row.appendChild(dl);
    node.appendChild(row);
    if (!ids.length) node.appendChild(U.el('p', { class: 'notice', text: 'Nothing saved yet. Each day\'s artifact block saves here once you write it.' }));
    ids.forEach(function (id) {
      var a = s.artifacts[id];
      var card = U.el('div', { class: 'card' });
      var d = path && path.days.filter(function (x) { return x.id === id; })[0];
      var h = U.el('h2', {}, [U.el('span', { text: a.title || 'Artifact' })]);
      if (d && R.has('/lesson/:day')) h.appendChild(R.link('/lesson/' + id, ' — Day ' + String(d.number).padStart(2, '0') + ': ' + d.title, 'link'));
      card.appendChild(h);
      card.appendChild(U.el('p', { class: 'small muted', text: 'Saved ' + dateStr(a.submittedAt) + ' in ' + (a.mode || 'standard') + ' mode' + (a.generated ? ' · ' + a.generated : '') }));
      if (a.rubric && Object.keys(a.rubric).length) card.appendChild(U.el('p', { class: 'small', text: 'Self-assessed rubric: ' + Object.keys(a.rubric).map(function (k) { return k + ' — ' + a.rubric[k]; }).join(' · ') }));
      var det = U.el('details', { class: 'reveal' }, [U.el('summary', { text: 'Read the artifact' }), U.el('pre', { class: 'io-json', text: a.text || '' })]);
      card.appendChild(det);
      node.appendChild(card);
    });
    var reports = Object.keys(s.days).filter(function (d) { return s.days[d].checkpoint && s.days[d].checkpoint.report; });
    if (reports.length) {
      node.appendChild(U.el('h2', { text: 'Checkpoint reports (written by the Academy from your answers)' }));
      reports.forEach(function (id) { node.appendChild(U.el('pre', { class: 'io-json', text: A.checkpoint.reportText(id, s.days[id].checkpoint.report) })); });
    }
    return node;
  }
})(typeof window !== 'undefined' ? window : globalThis);
