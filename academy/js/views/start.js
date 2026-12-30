/* academy/js/views/start.js — Start Here: what the Academy is, the learning
   loop, the three modes, the modules, and an honest build state: a module is
   listed as available only when its view exists (js/views/<name>.js) and its
   data is on disk (data/manifest.js, generated). */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;
  var R = A.router;
  var V = (A.views = A.views || {});

  var MODULES = [
    { id: 'diagnostic', title: 'Prerequisite Diagnostic', route: '/diagnostic', text: 'Five short adaptive checks (the A–E tasks of the existing diagnostic) place you against the prerequisites and route you to the refreshers you need.' },
    { id: 'lesson', title: 'Interactive Lesson Player', route: '/lesson/day-01', text: 'Thirty days of retrieve-before-explain lessons in three modes, each with a worked example, a visualization, practice, a gated assessment and an artifact.' },
    { id: 'map', title: 'Concept Dependency Map', route: '/map', text: 'Which concept rests on which; shaded by your own mastery estimate.' },
    { id: 'practice', title: 'Practice Arena', route: '/practice', text: 'Deliberate practice on your weakest concepts; every error assigns a different item on the same skill.' },
    { id: 'labs', title: 'Practical Labs', route: '/labs', text: 'The repository\'s deterministic project organisms, re-implemented in the browser and parity-checked against the Python packages.' },
    { id: 'review', title: 'Spaced Repetition Review Center', route: '/review', text: 'Your review queue — every item due, most overdue first, scheduled from your own reviews and persisted in this browser.' },
    { id: 'mastery', title: 'Mastery Dashboard', route: '/mastery', text: 'The six competence levels with the evidence behind each, per concept and per day.' },
    { id: 'research', title: 'Research Lab', route: '/research', text: 'Preregistration, controlled experiments, error analysis and report writing on the repository\'s organisms.' },
    { id: 'interview', title: 'Interview Preparation', route: '/interview', text: 'The interview question banks with model answers revealed only after your attempt.' },
    { id: 'capstone', title: 'Capstone Project', route: '/capstone', text: 'The P10 agent-evaluation and assurance dossier, preregistered and executed.' },
    { id: 'portfolio', title: 'Portfolio Builder', route: '/portfolio', text: 'Every artifact you write, collected and exported.' },
    { id: 'library', title: 'Resource Library', route: '/library', text: 'Chapters, companion notes, paper notes, datasets and refreshers, indexed by day.' },
    { id: 'io', title: 'Progress Import and Export', route: '/import', text: 'Your progress as one JSON file you own.' },
    { id: 'tutor', title: 'A tutor in your own assistant', route: '/tutor', text: 'One address to paste into your own AI assistant, a handout of where you are that you copy yourself, and the closing notes you keep.' },
  ];

  V.start = function () {
    R.add('/start', function () { return 'Start here'; }, render, { nav: true });
  };

  function stateOf(m, manifest) {
    var view = R.has(m.route) || (m.id === 'lesson' && manifest.available.length > 0 && R.has('/lesson/:day'));
    var dataOk = m.id === 'diagnostic' ? manifest.diagnostic : (m.id !== 'lesson' || manifest.available.length > 0);
    return { ok: view && dataOk, view: view, data: dataOk };
  }

  function render() {
    var s = A.store.get();
    var manifest = A.get('manifest') || { available: [], diagnostic: false, features: [] };
    var path = A.get('path');
    var nAvail = manifest.available.length;
    var mode = s.settings.mode;
    var out = U.el('section', { class: 'start' });
    out.appendChild(U.el('h1', { text: 'AI Safety Academy — Learn, Practice, Research' }));
    out.appendChild(U.el('p', { class: 'lede', text: 'A structured 30-day path over the chapters, projects and notes of the AI Safety curriculum: you retrieve before you read, practice until the evidence shows mastery, review on a schedule that follows your own study, and finish with a capstone you can show.' }));

    if (A.storageWarning) out.appendChild(U.el('div', { class: 'notice notice-warn', role: 'status' }, U.el('p', { text: 'This browser is not letting the Academy save progress (private mode or restricted storage). You can study and export your progress from this page, but it will not survive a reload. Import and export live under “Progress” in the footer of every module list.' })));

    out.appendChild(U.el('div', { class: 'grid' }, [
      U.el('div', { class: 'card stat' }, [U.el('b', { text: String(path.days.length) }), U.el('span', { text: 'days, Day 01 to Day 30' })]),
      U.el('div', { class: 'card stat' }, [U.el('b', { text: String(nAvail) }), U.el('span', { text: 'with lesson content available now' })]),
      U.el('div', { class: 'card stat' }, [U.el('b', { text: s.log.length + '' }), U.el('span', { text: 'answers recorded in this browser' })]),
    ]));

    out.appendChild(U.el('h2', { text: 'The learning loop' }));
    out.appendChild(U.el('p', { html: U.inline('**Diagnostic → Learn → Visualize → Practice → Test → Feedback → Remediate → Retrieve → Apply → Research.** Each day runs the loop once; the review queue keeps the Retrieve step alive across days.') }));
    out.appendChild(U.el('ol', {}, ['Take the diagnostic so the path knows your prerequisites. Open the path and start at Day 01 either way.', 'Open the next day in the 30-day path. Answer the first questions before reading — that is the point.', 'Work the blocks for your mode, take the day\'s assessment, and write the artifact.', 'Return to the Review Center when items are due; errors are rescheduled earlier, not later.'].map(function (t) { return U.el('li', { text: t }); })));

    out.appendChild(U.el('h2', { text: 'Three modes — different depth, different workload, never a different label' }));
    out.appendChild(U.el('p', { text: 'Modes change how much you do, not what a score means: the competency report names the mode you used.' }));
    out.appendChild(U.el('div', { class: 'grid' }, [
      modeCard('essential', 'Essential', '≈60 min', ['10 min: retrieval and review', '15 min: core concepts', '10 min: worked example and visualization', '15 min: practical exercise', '10 min: assessment and feedback']),
      modeCard('standard', 'Standard', '≈120 min', ['15 min: retrieval', '30 min: first-principles learning', '20 min: interactive examples', '40 min: coding or research practice', '15 min: assessment']),
      modeCard('deep', 'Deep research', '≈180–240 min', ['Retrieval and prerequisite remediation', 'Mathematical derivations', 'Full chapter readings', 'Research-paper analysis', 'Controlled experiments, error analysis, report writing']),
    ]));
    out.appendChild(U.el('p', { class: 'small muted', text: 'All 30 days are reachable in every mode. If a prerequisite or a research goal needs more time, each day lists continuation paths — the refreshers and the week-based routes.' }));

    out.appendChild(U.el('h2', { text: 'Modules' }));
    out.appendChild(U.el('p', { class: 'small muted', text: 'A module is listed as available only when it is: this page reads what is actually present, and the build is recorded in the repository\'s status file.' }));
    var ul = U.el('ul', { class: 'modules' });
    MODULES.forEach(function (m) {
      var st = stateOf(m, manifest);
      var li = U.el('li', { class: 'module ' + (st.ok ? 'ok' : 'pending') });
      var head = U.el('p', {});
      head.appendChild(st.ok ? R.link(m.route, m.title, 'link') : U.el('span', { text: m.title }));
      head.appendChild(U.el('span', { class: 'tag ' + (st.ok ? 'tag-done' : 'tag-introduced'), text: st.ok ? 'available' : (st.view ? 'content landing' : 'not built yet') }));
      li.appendChild(head);
      li.appendChild(U.el('p', { class: 'small muted', text: m.text }));
      ul.appendChild(li);
    });
    out.appendChild(ul);

    out.appendChild(U.el('h2', { text: 'What the Academy does not promise' }));
    out.appendChild(U.el('ul', {}, [
      'No certificate, no job guarantee, no expertise in 30 days: 30 days is a bounded first pass over 24 chapters, not a replacement for the week-based routes.',
      'The mastery estimate and the 1/3/7/14/30-day schedule are transparent heuristics, labelled as such; no learner study has evaluated the Academy.',
      'Free-text answers are self-assessed against a rubric; the Academy never grades your prose by keyword.',
      'Lessons, items and labs were produced by the repository\'s build agent under the owner\'s direction; review answers before relying on them.',
    ].map(function (t) { return U.el('li', { text: t }); })));

    out.appendChild(U.el('div', { class: 'btn-row' }, [
      U.el('a', { class: 'btn', href: '#/path' }, nAvail ? 'Open the 30-day path' : 'See the path (content landing)'),
      stSafe(manifest) ? U.el('a', { class: 'btn btn-secondary', href: '#/diagnostic' }, 'Take the diagnostic') : null,
    ]));
    return out;
  }

  function stSafe(manifest) {
    return manifest.diagnostic && R.has('/diagnostic');
  }

  function modeCard(id, title, time, bullets) {
    var card = U.el('div', { class: 'card mode' + (A.store.get().settings.mode === id ? ' active' : '') });
    card.appendChild(U.el('h3', { text: title + ' — ' + time }));
    card.appendChild(U.el('ul', { class: 'small' }, bullets.map(function (b) { return U.el('li', { text: b }); })));
    var b = U.el('button', { type: 'button', class: 'btn btn-small ' + (A.store.get().settings.mode === id ? '' : 'btn-secondary'), text: A.store.get().settings.mode === id ? 'Your current mode' : 'Use this mode' });
    if (A.store.get().settings.mode === id) b.setAttribute('disabled', '');
    b.setAttribute('data-rf', 'mode-' + id);
    b.addEventListener('click', function () {
      A.store.update(function (s) { s.settings.mode = id; });
      R.go('/start', { focus: 'mode-' + id }); // same hash: an explicit re-render
    });
    card.appendChild(b);
    return card;
  }
})(typeof window !== 'undefined' ? window : globalThis);
