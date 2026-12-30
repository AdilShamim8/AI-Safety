/* academy/js/views/interview.js — Interview Preparation: the repository's
   question banks (derived from interviews/questions) one question at a time;
   the corpus answer is revealed only after the learner's own attempt, and
   nothing is graded — the learner judges the comparison. */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;
  var R = A.router;
  var V = (A.views = A.views || {});

  V.interview = function () { R.add('/interview', function () { return 'Interview Preparation'; }, render, { nav: false }); };

  function render() {
    var node = U.el('section', { class: 'interview' });
    node.appendChild(U.el('h1', { text: 'Interview Preparation' }));
    var holder = U.el('div', {});
    node.appendChild(holder);
    holder.appendChild(U.el('p', { class: 'muted', text: 'Loading the question banks…' }));
    A.loadKey('interviews').then(function (data) { U.clear(holder); holder.appendChild(picker(data, holder)); R.restoreFocus(holder); }, function (err) {
      U.clear(holder); holder.appendChild(U.el('p', { class: 'notice notice-warn', text: 'The question banks could not be loaded (' + err.message + ').' }));
    });
    return node;
  }

  // the container is passed explicitly: it belongs to render(), not to this scope
  function picker(data, holder) {
    var s = A.store.get();
    var box = U.el('div', {});
    box.appendChild(U.el('p', { text: 'Say or write your answer before you open the corpus answer — the link is the check, not the shortcut. Nothing here is graded: you judge the comparison yourself, and your judgement is recorded as yours.' }));
    var form = U.el('div', { class: 'lab-form' });
    var sel = U.el('select', { 'aria-label': 'Question bank' });
    data.banks.forEach(function (b) { sel.appendChild(U.el('option', { value: b.id, text: b.title.replace(/^The \\S+ bank — /, '') + ' (' + b.questions.length + ' questions)' })); });
    form.appendChild(U.el('label', { class: 'opt' }, [U.el('span', { class: 'lab-param-label', text: 'Question bank' }), sel]));
    var nsel = U.el('select', { 'aria-label': 'How many questions' });
    [1, 3, 5, 10].forEach(function (n, i) { var o = U.el('option', { value: String(n), text: n === 1 ? 'one question' : n + ' questions' }); if (i === 1) o.setAttribute('selected', ''); nsel.appendChild(o); });
    form.appendChild(U.el('label', { class: 'opt' }, [U.el('span', { class: 'lab-param-label', text: 'Practice' }), nsel]));
    box.appendChild(form);
    var go = U.el('button', { type: 'button', class: 'btn', text: 'Start' });
    go.setAttribute('data-rf', 'start');
    go.addEventListener('click', function () {
      var bank = data.banks.filter(function (b) { return b.id === sel.value; })[0];
      // least recently practised first: never-answered questions before answered ones
      var qs = bank.questions.slice().sort(function (a, b) {
        var da = (s.explanations['iv:' + a.id] || {}).submittedAt || 0, db = (s.explanations['iv:' + b.id] || {}).submittedAt || 0;
        return da - db || (a.id < b.id ? -1 : 1);
      }).slice(0, Number(nsel.value));
      U.clear(holder); holder.appendChild(session(bank, qs, 0, []));
    });
    box.appendChild(U.el('div', { class: 'btn-row' }, [go]));
    var links = U.el('p', { class: 'small muted', text: 'Three interview pages are structured as rounds rather than as questions and are linked, not converted: ' });
    ['honesty-round', 'project-deep-dive', 'system-design'].forEach(function (n, i) { if (i) links.appendChild(document.createTextNode(', ')); links.appendChild(U.el('a', { href: '../interviews/questions/' + n + '.md', text: n.replace(/-/g, ' ') })); });
    box.appendChild(links);
    return box;
  }

  function session(bank, qs, i, results) {
    var box = U.el('div', { class: 'card' });
    if (i >= qs.length) {
      box.appendChild(U.el('h2', { text: 'Practice finished' }));
      box.appendChild(U.el('p', { text: qs.length + ' question(s) practised. Which of your answers would you give differently now? That is the only score that matters here.' }));
      var again = U.el('button', { type: 'button', class: 'btn', text: 'Back to the banks' });
      again.addEventListener('click', function () { R.go('/interview', { focus: 'start' }); });
      box.appendChild(again);
      return box;
    }
    var q = qs[i];
    var prev = A.store.get().explanations['iv:' + q.id];
    box.appendChild(U.el('p', { class: 'small muted', text: (bank.title.replace(/^The \\S+ bank — /, '')) + ' · question ' + (i + 1) + ' of ' + qs.length + (prev ? ' · practised before' : ' · new to you') }));
    box.appendChild(U.el('h2', { text: '“' + q.q + '”' }));
    var ta = U.el('textarea', { rows: 5, 'aria-label': 'Your answer', placeholder: 'Your answer, as you would say it in the room…' });
    var fb = U.el('div', { 'aria-live': 'polite' });
    var details = U.el('details', { class: 'reveal' });
    details.appendChild(U.el('summary', { text: 'Compare with the corpus answer (opens after you write yours)' }));
    var body = U.el('div', {}, [U.el('p', { html: U.inline(q.a) })]);
    (q.links || []).forEach(function (l) { body.appendChild(U.el('p', {}, [U.el('a', { href: l.href, text: 'Open: ' + l.label })])); });
    details.appendChild(body);
    var opened = false;
    details.addEventListener('toggle', function () { if (details.open && !opened) { details.open = false; fb.textContent = 'Write your own answer first — then the corpus answer opens.'; } });
    var save = U.el('button', { type: 'button', class: 'btn', text: 'Save my answer and open the comparison' });
    save.addEventListener('click', function () {
      var text = ta.value.trim();
      if (text.length < 20) { fb.textContent = 'Write a little more first (a sentence or two).'; return; }
      A.activity.selfAssess('iv:' + q.id, 'explanation', { bank: bank.id, text: text, concept: null }, { source: 'interview' });
      opened = true; ta.disabled = true; save.disabled = true; details.open = true;
      U.clear(fb);
      fb.appendChild(U.el('div', { class: 'feedback info', text: 'Saved (not graded). Compare: what did the corpus answer include that yours left out?' }));
    });
    box.appendChild(ta);
    box.appendChild(U.el('div', { class: 'btn-row' }, [save]));
    box.appendChild(fb);
    box.appendChild(details);
    var next = U.el('button', { type: 'button', class: 'btn btn-secondary', text: i + 1 < qs.length ? 'Next question' : 'Finish' });
    next.addEventListener('click', function () { var h = box.parentNode; h.replaceChild(session(bank, qs, i + 1, results), box); h.scrollIntoView({ block: 'start' }); });
    box.appendChild(U.el('div', { class: 'btn-row' }, [next]));
    return box;
  }
})(typeof window !== 'undefined' ? window : globalThis);
