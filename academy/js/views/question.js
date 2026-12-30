/* academy/js/views/question.js — the question component and the two
   self-assessed components (explanation, artifact) used by every view.
   Rules enforced here: the answer and feedback appear only after an attempt;
   hints are on request and recorded; free text is self-assessed and the model
   explanation appears only after an attempt. */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;
  var UI = (A.ui = A.ui || {});

  var LETTERS = ['A', 'B', 'C', 'D', 'E'];

  /* Question. opts: {source, onAnswer(result), seedHint, lock, showResult} */
  UI.question = function (item, opts) {
    opts = opts || {};
    var node = U.el('div', { class: 'q', id: 'q-' + item.id });
    var lvl = item.level ? item.level : '';
    node.appendChild(U.el('div', { class: 'block-meta' }, [U.el('span', { class: 'tag', text: lvl }), U.el('span', { class: 'tag', text: item.difficulty ? 'difficulty ' + item.difficulty : '' })]));
    if (item.stimulus) node.appendChild(U.el('pre', { class: 'stimulus', text: item.stimulus }));
    node.appendChild(U.el('div', { class: 'q-prompt', html: U.inline(item.prompt) }));
    if (item.type === 'code') node.appendChild(U.el('pre', { class: 'stimulus', text: item.code }));
    var body = U.el('fieldset');
    var legend = U.el('legend', { class: 'visually-hidden', text: 'Answer' });
    body.appendChild(legend);
    var read = null, inputs = [];
    var uid = item.id;

    if (item.type === 'mc' || item.type === 'code' || item.type === 'multi') {
      // this attempt's layout: a shuffle seeded by the item and the attempt
      // (the first meeting is attempt 1); an item whose options refer to
      // positions is shown in its authored order. A response is the option's id.
      var attempt = 1 + A.store.get().log.filter(function (e) { return e.itemId === item.id; }).length;
      var multi = item.type === 'multi';
      A.grading.order(item, attempt).forEach(function (ci, pos) {
        var c = item.choices[ci];
        var lab = U.el('label', { class: 'opt', for: uid + '-' + pos });
        var inp = U.el('input', { type: multi ? 'checkbox' : 'radio', name: uid, id: uid + '-' + pos, value: A.grading.cidOf(item, ci) });
        lab.appendChild(inp);
        lab.appendChild(document.createTextNode(' ' + LETTERS[pos] + '. '));
        lab.appendChild(U.el('span', { html: U.inline(c.text) }));
        inputs.push(inp);
        body.appendChild(lab);
      });
      read = multi
        ? function () { return inputs.filter(function (i) { return i.checked; }).map(function (i) { return i.value; }); }
        : function () { var v = inputs.filter(function (i) { return i.checked; })[0]; return v ? v.value : undefined; };
    } else if (item.type === 'tf') {
      [true, false].forEach(function (v) {
        var lab = U.el('label', { class: 'opt' });
        var inp = U.el('input', { type: 'radio', name: uid, id: uid + '-' + v, value: v ? 'true' : 'false' });
        lab.appendChild(inp);
        lab.appendChild(document.createTextNode(' ' + (v ? 'True' : 'False')));
        inputs.push(inp);
        body.appendChild(lab);
      });
      read = function () { var c = inputs.filter(function (i) { return i.checked; })[0]; return c ? c.value === 'true' : undefined; };
    } else if (item.type === 'numeric') {
      var lab = U.el('label', { class: 'opt', text: 'Your answer' + (item.unit ? ' (' + item.unit + ')' : '') + ': ' });
      var inp = U.el('input', { type: 'text', inputmode: 'decimal', id: uid + '-n', autocomplete: 'off' });
      lab.appendChild(inp);
      inputs.push(inp);
      body.appendChild(lab);
      read = function () { return inp.value.trim() === '' ? undefined : inp.value.trim(); };
    } else if (item.type === 'short' || item.type === 'free') {
      var lab2 = U.el('label', { class: 'opt', text: 'Your answer' + (item.type === 'free' ? ' (a sentence or two)' : '') + ': ' });
      var ta = U.el('textarea', { id: uid + '-t', rows: item.type === 'free' ? 3 : 1 });
      lab2.appendChild(ta);
      inputs.push(ta);
      body.appendChild(lab2);
      read = function () { return ta.value; };
    }
    node.appendChild(body);

    var actions = U.el('div', { class: 'actions' });
    var feedback = U.el('div', { class: '', 'aria-live': 'polite' });
    var state = { hinted: false, uncertain: false, done: false };

    if (item.type === 'free') {
      // a free answer already saved is shown again (kept in the browser, ungraded)
      var savedFree = A.store.get().explanations[item.id];
      var submittedFree = !!(savedFree && typeof savedFree.text === 'string' && savedFree.text);
      if (submittedFree) ta.value = savedFree.text;
      var btnFree = U.el('button', { type: 'button', class: 'btn', text: 'Save my explanation and see the model' });
      function lockFree() { submittedFree = true; ta.disabled = true; btnFree.disabled = true; }
      if (submittedFree) lockFree();
      btnFree.addEventListener('click', function () {
        var text = (read() || '').trim();
        if (submittedFree) return; // one submission per widget
        if (!text) { feedback.textContent = 'Write something first — even one sentence.'; return; }
        var r = A.activity.answer(item.id, item, text, Object.assign({ source: opts.source, payload: { text: text } }, opts.answerOpts || {}));
        lockFree();
        state.done = true;
        U.clear(feedback);
        feedback.appendChild(U.el('div', { class: 'feedback info' }, [
          U.el('p', {}, [U.el('strong', { text: 'Your explanation is saved. ' }), document.createTextNode('It is not graded — check it against the essentials below, then compare with the model.')]),
          selfCheck(item, opts),
        ]));
        if (opts.onAnswer) opts.onAnswer(r);
      });
      actions.appendChild(btnFree);
      if (submittedFree) {
        state.done = true;
        feedback.appendChild(U.el('div', { class: 'feedback info' }, [
          U.el('p', {}, [U.el('strong', { text: 'Your earlier explanation is kept (not graded). ' }), document.createTextNode('Check it against the essentials below, then compare with the model.')]),
          selfCheck(item, opts),
        ]));
      }
    } else {
      var unsure = U.el('label', { class: 'opt opt-inline' });
      var ub = U.el('input', { type: 'checkbox' });
      unsure.appendChild(ub);
      unsure.appendChild(document.createTextNode(' not sure'));
      var submit = U.el('button', { type: 'button', class: 'btn', text: 'Check' });
      submit.addEventListener('click', function () {
        var response = read();
        if (!A.grading.isAnswered(item, response)) { feedback.textContent = 'Choose or type an answer first.'; return; }
        var r = A.activity.answer(item.id, item, response, Object.assign({ source: opts.source, hinted: state.hinted, uncertain: ub.checked }, opts.answerOpts || {}));
        state.done = true;
        submit.disabled = true; unsure.disabled = true;
        if (hintBtn) hintBtn.disabled = true;
        inputs.forEach(function (i) { i.disabled = true; });
        showFeedback(feedback, item, r, opts);
        if (opts.onAnswer) opts.onAnswer(r);
      });
      var hintBtn = null;
      if (item.hint && !opts.noHints) {
        hintBtn = U.el('button', { type: 'button', class: 'btn btn-secondary btn-small', text: 'Show a hint' });
        hintBtn.addEventListener('click', function () {
          state.hinted = true;
          feedback.appendChild(U.el('div', { class: 'feedback info' }, [U.el('strong', { text: 'Hint (recorded — hinted answers never count toward mastery): ' }), document.createTextNode(item.hint)]));
          hintBtn.disabled = true;
        });
        actions.appendChild(hintBtn);
      }
      actions.appendChild(unsure);
      actions.appendChild(submit);
    }
    node.appendChild(actions);
    node.appendChild(feedback);
    return node;
  };

  function showFeedback(feedback, item, r, opts) {
    U.clear(feedback);
    var correct = r.grade.correct;
    var cls = correct ? 'ok' : 'bad';
    var head = correct ? (r.outcome === 'uncertain' ? 'Right — and marked not sure, so it will come back sooner.' : r.outcome === 'correct' && r.entry.hinted ? 'Right, with a hint — it does not count as mastery yet.' : 'Right.') : 'Not this time.';
    var fb = U.el('div', { class: 'feedback ' + cls }, [
      U.el('p', {}, [U.el('strong', { text: head + ' ' }), U.el('span', { html: U.inline(item.feedback) })]),
    ]);
    if (!correct) fb.appendChild(U.el('p', {}, [U.el('strong', { text: 'The answer: ' }), document.createTextNode(A.grading.answerText(item))]));
    if (correct && r.grade.typo && !item.accept.some(function (a) { return U.normalize(a) === U.normalize(item.accept[0]); })) {
      fb.appendChild(U.el('p', { class: 'small muted', text: 'Matched with typo tolerance.' }));
    }
    if (item.misconception && !correct) fb.appendChild(U.el('p', { class: 'small', text: 'Common confusion: ' + item.misconception }));
    if (item.source && (item.source.chapter || (item.source.src || []).length)) {
      var src = [];
      if (item.source.chapter) src.push('Ch.' + String(item.source.chapter).padStart(2, '0') + (item.source.anchor ? ' ' + item.source.anchor : ''));
      (item.source.src || []).forEach(function (s) { src.push(s); });
      fb.appendChild(U.el('p', { class: 'small muted', text: 'Source: ' + src.join(' · ') }));
    }
    if (!correct && r.remediation && r.remediation.assigned.length) {
      var p = U.el('p', { class: 'small' }, 'A different question on the same skill is queued in your remediation list');
      fb.appendChild(p);
    }
    feedback.appendChild(fb);
  }
  UI.showFeedback = showFeedback;

  // The essentials checklist shown under a free-text answer.
  function selfCheck(item, opts) {
    var wrap = U.el('div', { class: 'self-check' });
    wrap.appendChild(U.el('p', { class: 'small muted', text: 'Which essentials does your explanation contain? (your own check — nothing is graded)' }));
    var boxes = item.essentials.map(function (e) { return U.el('label', { class: 'opt' }, [U.el('input', { type: 'checkbox' }), document.createTextNode(' '), U.el('span', { html: U.inline(e) })]); });
    var details = U.el('details', { class: 'reveal' });
    var summary = U.el('summary', { text: 'Compare with the model explanation' });
    var shown = false;
    details.appendChild(summary);
    details.appendChild(U.el('div', { html: U.paragraphs(item.model) }));
    summary.addEventListener('click', function () {
      if (!shown) {
        shown = true;
        var got = {};
        boxes.forEach(function (b, i) { got[item.essentials[i]] = b.querySelector('input').checked; });
        A.activity.selfAssess(item.id + ':self', 'explanation', { text: '(self-check of ' + item.id + ')', essentials: got, concept: item.concept, modelSeen: true }, { source: 'self-check' });
      }
    });
    wrap.appendChild(U.el('div', {}, boxes));
    wrap.appendChild(details);
    return wrap;
  }

  /* Elaboration / self-explanation prompt: write first, then the model. */
  UI.elaboration = function (prompt, key, conceptId) {
    var node = U.el('div', { class: 'q elaborate' });
    node.appendChild(U.el('div', { class: 'q-prompt', html: U.inline(prompt.q) }));
    var ta = U.el('textarea', { rows: 3, 'aria-label': 'Your explanation' });
    node.appendChild(ta);
    var actions = U.el('div', { class: 'actions' });
    var feedback = U.el('div', { 'aria-live': 'polite' });
    var btn = U.el('button', { type: 'button', class: 'btn', text: 'Save and compare with the model' });
    var details = U.el('details', { class: 'reveal' });
    details.appendChild(U.el('summary', { text: 'Model explanation (opens only after you write)' }));
    var saved = false;
    var essentials = (prompt.essentials || []).map(function (e) { return U.el('label', { class: 'opt' }, [U.el('input', { type: 'checkbox' }), document.createTextNode(' '), U.el('span', { html: U.inline(e) })]); });
    var body = U.el('div', {});
    body.appendChild(U.el('p', { html: U.paragraphs(prompt.model) }));
    body.appendChild(U.el('p', { class: 'small muted', text: 'Tick the essentials your own explanation contains:' }));
    body.appendChild(U.el('div', {}, essentials));
    if (prompt.misconceptions && prompt.misconceptions.length) body.appendChild(U.el('div', { class: 'notice notice-warn' }, [U.el('strong', { text: 'Misconception check. ' }), U.el('span', { html: U.inline(prompt.misconceptions.join(' ')) })]));
    details.appendChild(body);
    details.addEventListener('toggle', function () {
      if (details.open && !saved) { details.open = false; feedback.textContent = 'Write your own explanation first — the model comes after.'; }
    });
    btn.addEventListener('click', function () {
      var text = ta.value.trim();
      if (!text) { feedback.textContent = 'Write something first.'; return; }
      var got = {};
      essentials.forEach(function (b, i) { got[prompt.essentials[i]] = b.querySelector('input').checked; });
      A.activity.selfAssess(key, 'explanation', { text: text, essentials: got, concept: conceptId || null, modelSeen: details.open }, { source: 'explanation' });
      saved = true;
      ta.disabled = true; btn.disabled = true;
      U.clear(feedback);
      feedback.appendChild(U.el('div', { class: 'feedback info', text: 'Saved (not graded). Now open the model and compare, then tick the essentials you covered.' }));
    });
    actions.appendChild(btn);
    node.appendChild(actions);
    node.appendChild(feedback);
    node.appendChild(details);
    return node;
  };

  /* Artifact: spec, template, rubric self-assessment, example after submission. */
  UI.artifact = function (block, day, onSaved) {
    var node = U.el('div', { class: 'artifact' });
    node.appendChild(U.el('div', { html: U.paragraphs(block.spec) }));
    node.appendChild(U.el('p', { class: 'small muted', text: 'Template (edit it — it is a starting point, not a cage):' }));
    node.appendChild(U.el('pre', { class: 'template', text: block.template.join('\n') }));
    var saved = (A.store.get().artifacts[day] || {});
    var ta = U.el('textarea', { rows: 12, 'aria-label': 'Your artifact' });
    ta.value = saved.text || block.template.join('\n') + '\n';
    node.appendChild(ta);
    var fs = U.el('fieldset', { class: 'rubric' });
    fs.appendChild(U.el('legend', {}, 'Rubric — self-assess honestly (what you would show a reviewer)'));
    var total = 0;
    var checks = block.rubric.map(function (c) {
      var lab = U.el('label', { class: 'opt' });
      var b = U.el('input', { type: 'checkbox' });
      if (saved.rubric && saved.rubric[c.criterion]) b.checked = true;
      lab.appendChild(b); lab.appendChild(document.createTextNode(' '));
      lab.appendChild(U.el('span', { html: U.inline(c.criterion) }));
      lab.appendChild(U.el('span', { class: 'tag', text: c.points + ' pt' + (c.points > 1 ? 's' : '') }));
      fs.appendChild(lab);
      return b;
    });
    node.appendChild(fs);
    var score = U.el('p', { class: 'small', 'aria-live': 'polite' });
    function upd() {
      var got = 0, max = 0;
      checks.forEach(function (b, i) { max += block.rubric[i].points; if (b.checked) got += block.rubric[i].points; });
      score.textContent = 'Self-assessed: ' + got + ' of ' + max + ' points';
    }
    checks.forEach(function (b) { b.addEventListener('change', upd); });
    upd();
    var actions = U.el('div', { class: 'actions' });
    var save = U.el('button', { type: 'button', class: 'btn', text: 'Save artifact and self-assessment' });
    var feedback = U.el('div', { 'aria-live': 'polite' });
    var details = U.el('details', { class: 'reveal' });
    details.appendChild(U.el('summary', { text: 'An example of a good artifact (opens after you save)' }));
    details.appendChild(U.el('div', { html: U.paragraphs(block.example) }));
    var has = false;
    details.addEventListener('toggle', function () { if (details.open && !A.store.get().artifacts[day]) { details.open = false; } });
    save.addEventListener('click', function () {
      if (ta.value.trim().length < 40) { feedback.textContent = 'Write at least a few sentences before saving.'; return; }
      var rubric = {};
      checks.forEach(function (b, i) { rubric[block.rubric[i].criterion] = b.checked ? block.rubric[i].points : 0; });
      A.activity.selfAssess(day, 'artifact', { title: block.title, text: ta.value, rubric: rubric });
      has = true;
      U.clear(feedback);
      feedback.appendChild(U.el('div', { class: 'feedback ok', text: 'Saved in your portfolio (self-assessed; nothing here is graded by the machine). The example is now available below.' }));
      if (onSaved) onSaved();
    });
    if (A.store.get().artifacts[day]) {
      feedback.appendChild(U.el('div', { class: 'feedback info', text: 'An artifact is saved for this day. You can revise it and save again.' }));
      has = true;
    }
    actions.appendChild(save);
    node.appendChild(actions);
    node.appendChild(score);
    node.appendChild(feedback);
    node.appendChild(details);
    return node;
  };
})(typeof window !== 'undefined' ? window : globalThis);
