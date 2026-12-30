/* academy/js/views/interview.js — Interview Preparation: the repository's
   question banks (derived from interviews/questions) one question at a time;
   the corpus answer is revealed only after the learner's own attempt, and
   nothing is graded — the learner judges the comparison.
   Session rules (repair contract, session 17): sizes over a bank's capacity
   are disabled; an unanswered question is never counted as attempted — it is
   skipped explicitly, and the end of a session says attempted, skipped and
   not reached; the requirement is shown before submission; answers and the
   learner's own ungraded rating are kept in the browser; a session in
   progress can be resumed after a reload. */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;
  var R = A.router;
  var V = (A.views = A.views || {});

  var SIZES = [1, 3, 5, 10];
  var MIN_CHARS = 20; // two short sentences: the least that is an attempt
  var RATINGS = [['missed', 'missed the main points'], ['partly', 'partly there'], ['covered', 'covered it']];

  V.interview = function () { R.add('/interview', function () { return 'Interview Preparation'; }, render, { nav: false }); };

  function render() {
    var node = U.el('section', { class: 'interview' });
    node.appendChild(U.el('h1', { text: 'Interview Preparation' }));
    var holder = U.el('div', {});
    node.appendChild(holder);
    load(holder);
    return node;
  }

  function load(holder) {
    U.clear(holder);
    holder.appendChild(U.el('p', { class: 'muted', text: 'Loading the question banks…' }));
    A.loadKey('interviews').then(function (data) { U.clear(holder); holder.appendChild(picker(data, holder)); R.restoreFocus(holder); }, function (err) {
      U.clear(holder);
      holder.appendChild(U.el('p', { class: 'notice notice-warn', text: 'The question banks could not be loaded (' + err.message + ').' }));
      var retry = U.el('button', { type: 'button', class: 'btn btn-secondary', text: 'Try again' });
      retry.addEventListener('click', function () { load(holder); });
      holder.appendChild(U.el('div', { class: 'btn-row' }, [retry]));
    });
  }

  function practised(s, bank) {
    return bank.questions.filter(function (q) { return s.explanations['iv:' + q.id]; }).length;
  }

  function picker(data, holder) {
    var s = A.store.get();
    var box = U.el('div', {});
    box.appendChild(U.el('p', { text: 'Say or write your answer before you open the corpus answer — the link is the check, not the shortcut. Nothing here is graded: you judge the comparison yourself, and your rating is yours.' }));
    var banks = (data && data.banks || []).filter(function (b) { return b && b.questions && b.questions.length; });
    if (!banks.length) {
      box.appendChild(U.el('p', { class: 'notice notice-warn', text: 'No question bank has questions yet. Nothing is shown in their place.' }));
      return box;
    }
    // a session in progress survives a reload: offer it, never force it
    var ses = s.interview;
    var sesBank = ses && banks.filter(function (b) { return b.id === ses.bank; })[0];
    if (sesBank && ses.ids && ses.ids.length) {
      var resume = U.el('div', { class: 'card' });
      var at = ses.index + 1;
      resume.appendChild(U.el('h2', { text: 'A session is in progress' }));
      resume.appendChild(U.el('p', { class: 'small muted', text: shortTitle(sesBank) + ' · question ' + at + ' of ' + ses.ids.length + ' (' + (ses.attempted || 0) + ' attempted, ' + (ses.skipped || 0) + ' skipped so far).' }));
      var go = U.el('button', { type: 'button', class: 'btn', text: 'Resume the session' });
      go.addEventListener('click', function () { show(sesBank, ses.ids, holder); });
      var drop = U.el('button', { type: 'button', class: 'btn btn-secondary', text: 'Discard it' });
      drop.addEventListener('click', function () { A.store.update(function (st) { delete st.interview; }); R.rerender({ focus: 'iv-start' }); });
      resume.appendChild(U.el('div', { class: 'btn-row' }, [go, drop]));
      box.appendChild(resume);
    }

    var form = U.el('div', { class: 'lab-form' });
    var sel = U.el('select', { 'aria-label': 'Question bank' });
    banks.forEach(function (b) { sel.appendChild(U.el('option', { value: b.id, text: shortTitle(b) + ' (' + b.questions.length + ' questions; ' + practised(s, b) + ' practised)' })); });
    form.appendChild(U.el('label', { class: 'opt' }, [U.el('span', { class: 'lab-param-label', text: 'Question bank' }), sel]));
    var nsel = U.el('select', { 'aria-label': 'How many questions' });
    var sizeOptions = {};
    SIZES.forEach(function (n) {
      var o = U.el('option', { value: String(n) });
      sizeOptions[n] = o;
      nsel.appendChild(o);
    });
    form.appendChild(U.el('label', { class: 'opt' }, [U.el('span', { class: 'lab-param-label', text: 'Practice' }), nsel]));
    box.appendChild(form);
    function current() { return banks.filter(function (b) { return b.id === sel.value; })[0]; }
    function refreshSizes() {
      var bank = current(), largest = 0;
      SIZES.forEach(function (n) {
        var over = n > bank.questions.length, o = sizeOptions[n];
        o.disabled = over; // a size the bank cannot fill is not offered
        if (!over) largest = n;
        o.textContent = (n === 1 ? 'one question' : n + ' questions') + (over ? ' — this bank has only ' + bank.questions.length : '');
      });
      if (sizeOptions[Number(nsel.value)] && sizeOptions[Number(nsel.value)].disabled) nsel.value = String(largest);
    }
    sel.addEventListener('change', refreshSizes);
    nsel.value = '3';
    refreshSizes();
    var startBtn = U.el('button', { type: 'button', class: 'btn', text: 'Start' });
    startBtn.setAttribute('data-rf', 'iv-start');
    startBtn.addEventListener('click', function () {
      var bank = current();
      // least recently practised first: never-answered questions before answered ones
      var qs = bank.questions.slice().sort(function (a, b) {
        var da = (s.explanations['iv:' + a.id] || {}).submittedAt || 0, db = (s.explanations['iv:' + b.id] || {}).submittedAt || 0;
        return da - db || (a.id < b.id ? -1 : 1);
      }).slice(0, Number(nsel.value));
      A.store.update(function (st) { st.interview = { bank: bank.id, ids: qs.map(function (q) { return q.id; }), index: 0, attempted: 0, skipped: 0, startedAt: Date.now() }; });
      show(bank, null, holder);
    });
    box.appendChild(U.el('div', { class: 'btn-row' }, [startBtn]));
    // the three round pages are banks too (session 17): each converted question
    // by question from its page, and the page itself stays one link away
    var links = U.el('p', { class: 'small muted', text: 'Three banks are the corpus\u2019s interview rounds, converted question by question from their pages: ' });
    ['honesty-round', 'system-design', 'project-deep-dive'].forEach(function (n, i) { if (i) links.appendChild(document.createTextNode(', ')); links.appendChild(U.el('a', { href: U.repoUrl('interviews/questions/' + n + '.md'), text: n })); });
    box.appendChild(links);
    return box;
  }

  function shortTitle(b) { return b.title.replace(/^The \S+ bank — /, ''); }

  // Draw the session from the store's own record, so a reload resumes it.
  function show(bank, idsOverride, holder) {
    var ses = A.store.get().interview;
    if (!ses || (idsOverride && idsOverride.join() !== (ses.ids || []).join())) return;
    var i = ses.index;
    U.clear(holder);
    holder.appendChild(i >= ses.ids.length ? finished(bank, ses, holder) : question(bank, ses, holder));
  }

  function finished(bank, ses, holder) {
    var total = ses.ids.length, attempted = ses.attempted || 0, skipped = ses.skipped || 0;
    var remaining = total - attempted - skipped;
    var box = U.el('div', { class: 'card' });
    box.appendChild(U.el('h2', { text: remaining ? 'Session ended' : 'Practice finished' }));
    box.appendChild(U.el('p', { 'aria-live': 'polite', text: total + ' question(s) in this session: ' + attempted + ' attempted, ' + skipped + ' skipped, ' + remaining + ' not reached.' }));
    if (remaining) {
      var why = U.el('textarea', { rows: 2, maxlength: 200, 'aria-label': 'Why you are stopping (optional)' });
      if (ses.why) why.value = ses.why;
      why.addEventListener('input', function () { A.store.update(function (st) { if (st.interview) st.interview.why = why.value; }); });
      box.appendChild(U.el('p', { class: 'small muted', text: 'The not-reached questions stay in your resume list. Say why you stopped, if you like (kept in this browser, ungraded):' }));
      box.appendChild(why);
    }
    box.appendChild(U.el('p', { text: 'Which of your answers would you give differently now? That is the only score that matters here.' }));
    var row = [];
    if (remaining) {
      var again = U.el('button', { type: 'button', class: 'btn', text: 'Resume this session' });
      again.addEventListener('click', function () { show(bank, null, holder); });
      row.push(again);
    }
    var back = U.el('button', { type: 'button', class: 'btn btn-secondary', text: 'Back to the banks' });
    back.addEventListener('click', function () {
      if (!remaining) A.store.update(function (st) { delete st.interview; });
      R.go('/interview', { focus: 'iv-start' }); // same hash: an explicit re-render
    });
    row.push(back);
    box.appendChild(U.el('div', { class: 'btn-row' }, row));
    return box;
  }

  function question(bank, ses, holder) {
    var s = A.store.get();
    var i = ses.index, qid = ses.ids[i];
    var q = bank.questions.filter(function (x) { return x.id === qid; })[0];
    var key = 'iv:' + q.id;
    var prev = s.explanations[key];
    var box = U.el('div', { class: 'card' });
    box.appendChild(U.el('p', { class: 'small muted', text: shortTitle(bank) + ' · question ' + (i + 1) + ' of ' + ses.ids.length + ' · ' + (ses.attempted || 0) + ' attempted, ' + (ses.skipped || 0) + ' skipped so far · ' + (prev ? 'practised before' : 'new to you') }));
    box.appendChild(U.el('h2', { text: '“' + q.q + '”' }));
    // the requirement is stated before anything can be submitted
    box.appendChild(U.el('p', { class: 'small muted', text: 'Write your answer first — at least ' + MIN_CHARS + ' characters, a sentence or two, as you would say it in the room. Only then does the corpus answer open, and nothing is graded.' }));
    var ta = U.el('textarea', { rows: 5, 'aria-label': 'Your answer', placeholder: 'Your answer, as you would say it in the room…' });
    if (prev && prev.text) ta.value = prev.text;
    var fb = U.el('div', { 'aria-live': 'polite' });
    var details = U.el('details', { class: 'reveal' });
    details.appendChild(U.el('summary', { text: 'Compare with the corpus answer (opens after you write yours)' }));
    var body = U.el('div', {}, [U.el('p', { html: U.inline(q.a) })]);
    (q.links || []).forEach(function (l) { body.appendChild(U.el('p', {}, [U.el('a', { href: U.repoUrl(l.href), text: 'Open: ' + l.label })])); });
    details.appendChild(body);
    var submitted = !!prev;
    var opened = false;
    details.addEventListener('toggle', function () { if (details.open && !opened) { details.open = false; fb.textContent = 'Write your own answer first — then the corpus answer opens.'; } });
    var rating = U.el('div', { class: 'small' });
    function drawRating() {
      U.clear(rating);
      var fs = U.el('fieldset', { class: 'opt' });
      fs.appendChild(U.el('legend', { class: 'small muted', text: 'Your own rating of the comparison (ungraded — yours alone): ' }));
      RATINGS.forEach(function (r) {
        var input = U.el('input', { type: 'radio', name: 'rating-' + q.id, value: r[0] });
        if (prev && prev.rating === r[0]) input.setAttribute('checked', '');
        input.addEventListener('change', function () {
          A.store.update(function (st) { if (st.explanations[key]) st.explanations[key].rating = r[0]; });
        });
        fs.appendChild(U.el('label', { class: 'opt-inline' }, [input, document.createTextNode(' ' + r[1] + '  ')]));
      });
      rating.appendChild(fs);
    }
    var save = U.el('button', { type: 'button', class: 'btn', text: 'Save my answer and open the comparison' });
    save.disabled = ta.value.trim().length < MIN_CHARS;
    function refreshSave() { save.disabled = submitted || ta.value.trim().length < MIN_CHARS; }
    ta.addEventListener('input', refreshSave);
    save.addEventListener('click', function () {
      var text = ta.value.trim();
      if (submitted || text.length < MIN_CHARS) return; // one submission per question
      A.activity.selfAssess(key, 'explanation', { bank: bank.id, text: text, concept: null, ungraded: true, rating: prev ? prev.rating : null }, { source: 'interview' });
      A.store.update(function (st) { if (st.interview && st.interview.ids && st.interview.ids[st.interview.index] === q.id) st.interview.attempted = (st.interview.attempted || 0) + 1; });
      submitted = true;
      save.disabled = true; ta.disabled = true;
      opened = true; details.open = true;
      U.clear(fb);
      fb.appendChild(U.el('div', { class: 'feedback info', text: 'Saved in this browser (not graded). Compare: what did the corpus answer include that yours left out?' }));
      drawRating();
      next.textContent = i + 1 < ses.ids.length ? 'Next question' : 'Finish';
      next.focus();
    });
    box.appendChild(ta);
    box.appendChild(U.el('div', { class: 'btn-row' }, [save]));
    box.appendChild(fb);
    box.appendChild(rating);
    box.appendChild(details);
    function step(skipped) {
      A.store.update(function (st) { st.interview.index += 1; if (skipped) st.interview.skipped = (st.interview.skipped || 0) + 1; });
      show(bank, null, holder);
    }
    var next = U.el('button', { type: 'button', class: 'btn btn-secondary', text: i + 1 < ses.ids.length ? 'Skip and go to the next question' : 'Skip and finish' });
    next.addEventListener('click', function () { if (!submitted) step(true); else step(false); });
    var exit = U.el('button', { type: 'button', class: 'btn btn-secondary', text: 'End the session here' });
    exit.addEventListener('click', function () { A.store.update(function (st) { st.interview.index = st.interview.ids.length; }); U.clear(holder); holder.appendChild(finished(bank, A.store.get().interview, holder)); });
    box.appendChild(U.el('div', { class: 'btn-row' }, [next, exit]));
    // keyboard learners start where the work is
    if (submitted) { opened = true; details.open = true; drawRating(); next.textContent = i + 1 < ses.ids.length ? 'Next question' : 'Finish'; }
    setTimeout(function () { (submitted ? next : ta).focus(); }, 0);
    return box;
  }
})(typeof window !== 'undefined' ? window : globalThis);
