/* academy/js/views/library.js — the Resource Library: everything a day points
   at (its chapters, projects, readings and continuation paths), plus the
   repository's standing learner resources, indexed by day. Derived from the
   landed lessons at load time; nothing hand-copied. */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;
  var R = A.router;
  var V = (A.views = A.views || {});

  V.library = function () { R.add('/library', function () { return 'Resource Library'; }, render, { nav: false }); };

  // repository-relative paths; the URL helper makes them work offline and
  // online (on the baseline the chapter and project directories lost their
  // `chapters/` and `projects/` prefixes, and no templates index existed)
  var STANDING = [
    ['Start Here', 'START_HERE.md', 'the learner\'s map of the whole repository'],
    ['The prerequisite diagnostic', 'prerequisites/diagnostic.md', 'five tasks with worked answers'],
    ['Targeted refreshers R1–R6', 'prerequisites/targeted-refreshers.md', 'what the diagnostic routes you to'],
    ['Glossary', 'GLOSSARY.md', 'every term as this course defines it'],
    ['Dataset cards', 'datasets/README.md', 'verified real-world safety datasets, with access levels'],
    ['Paper notes', 'research/notes/README.md', 'critical analyses with uncertainty tracking'],
    ['Interview banks', 'interviews/README.md', 'questions with worked answers, roles, take-homes'],
    ['Pedagogy of this Academy', 'academy/PEDAGOGY.md', 'what the learning design stands on, and its limits'],
  ];
  // the eight templates, listed by name (there is no templates index to link)
  var TEMPLATES = [
    ['chapter.md', 'chapter'], ['dataset-card.md', 'dataset card'],
    ['experiment-report.md', 'experiment report'], ['incident-review.md', 'incident review'],
    ['paper-note.md', 'paper note'], ['research-proposal.md', 'research proposal'],
    ['safety-case.md', 'safety case'], ['threat-model.md', 'threat model'],
  ];

  function link(href, text) { return U.el('a', { href: U.repoUrl(href), text: text || href }); }

  function render() {
    var node = U.el('section', { class: 'library' });
    node.appendChild(U.el('h1', { text: 'Resource Library' }));
    var holder = U.el('div', {});
    node.appendChild(holder);
    holder.appendChild(U.el('p', { class: 'muted', text: 'Loading…' }));
    var manifest = A.get('manifest') || { lessons: [] };
    var path = A.get('path');
      A.loadKeys(manifest.lessons.map(function (d) { return 'lesson.' + d; }).concat(['chapters', 'projects'])).then(function () { U.clear(holder); holder.appendChild(content()); }, function (err) {
      U.clear(holder); holder.appendChild(U.el('p', { class: 'notice notice-warn', text: 'The lessons could not all be loaded (' + err.message + ').' }));
    });
    return node;
  }

  function content() {
    var box = U.el('div', {});
    var path = A.get('path');
    var manifest = A.get('manifest');
    var phasesSeen = {};
    (path.days || []).forEach(function (d) {
      var les = A.get('lesson.' + d.id);
      var available = manifest.available.indexOf(d.id) >= 0;
      if (d.phase && !phasesSeen[d.phase]) { phasesSeen[d.phase] = true; var ph = path.phases.filter(function (p) { return p.id === d.phase; })[0]; box.appendChild(U.el('h2', { text: ph ? ph.title : 'Phase ' + d.phase })); }
      var card = U.el('div', { class: 'card' });
      var h = U.el('h3', { text: 'Day ' + String(d.number).padStart(2, '0') + ' — ' + d.title + (available ? '' : ' (lesson not landed)') });
      if (available && R.has('/lesson/:day')) h.appendChild(R.link('/lesson/' + d.id, ' · open the day', 'link'));
      card.appendChild(h);
      var ul = U.el('ul', { class: 'small' });
      (d.chapters || []).forEach(function (c) { var dir = chapterDir(c); ul.appendChild(U.el('li', {}, [U.el('strong', { text: 'Chapter ' + c + ': ' }), link('chapters/' + dir + '/README.md', 'read'), ' ', link('chapters/' + dir + '/solutions.md', 'solutions')])); });
      (d.projects || []).forEach(function (p) { var pd = projectDir(p); ul.appendChild(U.el('li', {}, [U.el('strong', { text: p + ': ' }), link('projects/' + pd + '/README.md', 'the project (README, protocol, example report)')])); });
      (d.continuation || []).forEach(function (c) { ul.appendChild(U.el('li', {}, [U.el('strong', { text: 'If you have longer: ' }), link(c.href, c.label)])); });
      if (les && les.readings) les.readings.forEach(function (r) { ul.appendChild(U.el('li', {}, [U.el('strong', { text: 'Reading: ' }), link(r.href, r.label), U.el('span', { class: 'muted', text: ' — ' + r.why })])); });
      card.appendChild(ul);
      box.appendChild(card);
    });
    box.appendChild(U.el('h2', { text: 'Standing resources' }));
    var ul = U.el('ul');
    STANDING.forEach(function (r) { ul.appendChild(U.el('li', {}, [U.el('strong', { text: r[0] + ': ' }), link(r[1]), U.el('span', { class: 'muted', text: ' — ' + r[2] })])); });
    var tl = U.el('li', {}, [U.el('strong', { text: 'Templates: ' }), document.createTextNode('chapter, paper-note, experiment-report, threat-model, safety-case and proposal templates, each a file: ')]);
    TEMPLATES.forEach(function (t, i) { if (i) tl.appendChild(document.createTextNode(', ')); tl.appendChild(link('templates/' + t[0], t[1])); });
    ul.appendChild(tl);
    box.appendChild(ul);
    return box;
  }

  function chapterDir(c) {
    var out = A.get('chapters') || {};
    return out[c] || 'chapters';
  }
  function projectDir(p) {
    var out = A.get('projects') || {};
    return out[p] || 'projects';
  }
  // the directory names are generated (data/chapters.js, data/projects.js) so the
  // library never hard-codes a path that can drift
  A.libraryIndex = { chapterDir: chapterDir, projectDir: projectDir };
  V.libraryDeps = ['chapters', 'projects'];
})(typeof window !== 'undefined' ? window : globalThis);
