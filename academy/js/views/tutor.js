/* academy/js/views/tutor.js — the Tutor page. The Academy never talks to a
   model; a learner who wants a tutor pastes one address into their own AI
   assistant (the entry page carries the guide and the manifest). This page
   gives the address and the starter prompt, a handout of where the learner
   is (made here, copied by the learner; it names no question, no answer and
   nothing the learner wrote), and the closing notes the learner keeps from a
   tutor — text, shown as text, included in the next handout. */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;
  var R = A.router;
  var TU = A.tutor;
  var V = (A.views = A.views || {});

  V.tutor = function () {
    R.add('/tutor', function () { return 'A tutor in your own assistant'; }, render, { nav: false });
  };

  function copyField(text, what) {
    // The Clipboard API where the browser grants it; otherwise the text is
    // selected and the learner copies it — nothing is sent either way
    var done = function (ok) {
      R.announce(ok ? 'Copied ' + what + ' to the clipboard.' : 'Your browser did not allow copying. ' + what[0].toUpperCase() + what.slice(1) + ' is selected; copy it from the menu.');
    };
    var fallback = function () {
      var field = document.querySelector('.tutor-copy[data-what="' + what + '"]');
      if (field) { field.focus(); field.select(); }
      done(false);
    };
    if (global.navigator.clipboard && global.navigator.clipboard.writeText) {
      global.navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
    } else fallback();
  }

  function copyButton(text, what, label) {
    var b = U.el('button', { type: 'button', class: 'btn btn-secondary', text: label });
    b.addEventListener('click', function () { copyField(text(), what); });
    return b;
  }

  function render() {
    var node = U.el('section', { class: 'tutor' });
    var s = A.store.get();
    var url = TU.entryUrl((typeof location !== 'undefined' && location.href) || null, U.repoBase());
    var notes = TU.notes(s).slice().reverse();
    node.appendChild(U.el('h1', { text: 'A tutor in your own assistant' }));
    node.appendChild(U.el('p', { text: 'The Academy never talks to a model. If you want a tutor anyway, paste one address into your own AI assistant: the page it opens carries a bounded guide and a list of the curriculum\'s public pages — never a question, an answer key or a checkpoint. Nothing you do here reaches it unless you copy it yourself.' }));

    node.appendChild(U.el('h2', { text: '1. The address and the starter prompt' }));
    node.appendChild(U.el('p', {}, [U.el('a', { href: U.repoUrl(TU.ENTRY), text: 'Open the entry page' }), ' to read what the assistant is told before you send anything. The address: ']));
    node.appendChild(U.el('p', { class: 'small' }, ['What a tutor can and cannot do here, the fourteen things to ask it for and five learners\' first prompts are in ', U.el('a', { href: U.repoUrl('LEARN_WITH_AI.md'), text: 'LEARN_WITH_AI.md' }), '; an assistant with no access to the repository cannot tutor this course. Five sessions an agent held under the protocol, every citation checked against the file it names, are under ', U.el('a', { href: U.repoUrl('academy/tutor/sessions/README.md'), text: 'academy/tutor/sessions' }), '.']));
    node.appendChild(U.el('p', { class: 'tutor-url' }, [U.el('code', { text: url })]));
    var prompt = U.el('textarea', { class: 'tutor-text tutor-copy', readonly: 'readonly', 'aria-label': 'Starter prompt', rows: '4', 'data-what': 'the starter prompt' });
    prompt.value = TU.STARTER(url);
    node.appendChild(prompt);
    node.appendChild(U.el('div', { class: 'btn-row' }, [copyButton(function () { return prompt.value; }, 'the starter prompt', 'Copy the starter prompt')]));

    node.appendChild(U.el('h2', { text: '2. Where you are — a handout to paste' }));
    node.appendChild(U.el('p', { text: 'Made here from your progress: the days opened and passed, the levels established, the reviews due, the diagnostic\'s advice and the notes you kept. It names no question, no answer and nothing you wrote. Copy it only if you want the tutor to know where you are; the next handout is made fresh.' }));
    var hand = U.el('textarea', { class: 'tutor-text tutor-copy', readonly: 'readonly', 'aria-label': 'Tutor handout', rows: '14', 'data-what': 'the handout' });
    hand.value = TU.handout(s);
    node.appendChild(hand);
    node.appendChild(U.el('div', { class: 'btn-row' }, [copyButton(function () { return hand.value; }, 'the handout', 'Copy the handout')]));

    node.appendChild(U.el('h2', { text: '3. Keep a closing note' }));
    node.appendChild(U.el('p', { text: 'At the end of a session, ask the tutor for a note of at most eight lines — what you worked on, one thing you understood, one thing still shaky, what to do next — and paste it here. It stays in this browser, is shown as text (never run), and is put into your next handout. The last ' + TU.MAX_NOTES + ' notes are kept, each at most ' + TU.MAX_NOTE_CHARS.toLocaleString() + ' characters.' }));
    var box = U.el('label', { class: 'opt' }, [U.el('span', { class: 'lab-param-label', text: 'The tutor’s closing note' })]);
    var note = U.el('textarea', { class: 'tutor-text', id: 'tutor-note', rows: '5', 'data-rf': 'tutor-note' });
    box.appendChild(note);
    node.appendChild(box);
    var say = U.el('span', { class: 'small', role: 'status', 'aria-live': 'polite' });
    var keep = U.el('button', { type: 'button', class: 'btn', text: 'Keep this note' });
    keep.addEventListener('click', function () {
      var text = note.value;
      var kept = false, reason = null;
      A.store.update(function (st) { var r = TU.keepNote(st, text); kept = r.ok; reason = r.reason; });
      if (!kept) {
        say.textContent = reason === 'long'
          ? 'The note is too long to keep (at most ' + TU.MAX_NOTE_CHARS.toLocaleString() + ' characters). Shorten it and try again.'
          : 'There is nothing to keep yet — paste the tutor’s note first.';
        return;
      }
      note.value = ''; // nothing to carry over as a draft
      R.rerender({ focus: 'tutor-note' });
      R.announce('Kept. It will be in your next handout.');
    });
    node.appendChild(U.el('div', { class: 'btn-row' }, [keep, say]));

    if (notes.length) {
      node.appendChild(U.el('h2', { text: 'Notes kept (newest first)' }));
      var ul = U.el('ul', { class: 'tutor-notes' });
      notes.forEach(function (n) {
        var li = U.el('li');
        li.appendChild(U.el('p', { class: 'small muted', text: 'Kept on ' + U.fmtDate(n.at) }));
        // the note is the tutor's text: shown as text, never as markup
        li.appendChild(U.el('pre', { class: 'tutor-note' }));
        li.lastChild.textContent = n.text;
        var drop = U.el('button', { type: 'button', class: 'btn btn-secondary btn-small', text: 'Remove this note', 'data-rf': 'tutor-note-' + n.at });
        drop.addEventListener('click', function () {
          A.store.update(function (st) { TU.removeNote(st, n.at); });
          R.rerender();
          R.announce('Removed.');
        });
        li.appendChild(drop);
        ul.appendChild(li);
      });
      node.appendChild(ul);
    }
    return node;
  }
})(typeof window !== 'undefined' ? window : globalThis);
