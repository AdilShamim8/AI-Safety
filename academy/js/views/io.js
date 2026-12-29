/* academy/js/views/io.js — Progress Import and Export: your progress is one
   JSON file you own. Export downloads it (or shows it to copy), import merges
   or replaces, and the reset is a typed confirmation. Nothing leaves the
   browser unless you choose to move the file. */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;
  var R = A.router;
  var V = (A.views = A.views || {});

  V.io = function () { R.add('/import', function () { return 'Progress import and export'; }, render, { nav: false }); };

  function render() {
    var node = U.el('section', { class: 'io' });
    node.appendChild(U.el('h1', { text: 'Your progress, as one file you own' }));
    var s = A.store.get();
    node.appendChild(U.el('p', { text: 'Everything is stored in this browser only. ' + s.log.length + ' recorded attempt(s), ' + Object.keys(s.artifacts).length + ' artifact(s), ' + Object.keys(s.items).length + ' scheduled item(s).' }));
    node.appendChild(U.el('p', { class: 'small muted', text: 'The file is plain JSON with a version field; it contains your answers, notes and artifacts and nothing else — no name, no identifier, no network.' }));
    var row = U.el('div', { class: 'btn-row' });
    var dl = U.el('button', { type: 'button', class: 'btn', text: 'Export my progress (download)' });
    dl.addEventListener('click', function () {
      var text = A.store.exportJSON();
      var blob = new Blob([text], { type: 'application/json' });
      var a = U.el('a', { href: URL.createObjectURL(blob), download: 'ai-safety-academy-progress.json', text: '' });
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    });
    var show = U.el('button', { type: 'button', class: 'btn btn-secondary', text: 'Show the JSON instead (to copy)' });
    var pre = U.el('pre', { class: 'io-json', hidden: 'hidden' });
    show.addEventListener('click', function () { if (pre.hidden) { pre.textContent = A.store.exportJSON(); pre.hidden = false; } else pre.hidden = true; });
    row.appendChild(dl); row.appendChild(show);
    node.appendChild(row); node.appendChild(pre);
    node.appendChild(U.el('h2', { text: 'Import' }));
    var lab = U.el('label', { class: 'opt' }, [U.el('span', { class: 'lab-param-label', text: 'Choose an Academy progress file' })]);
    var file = U.el('input', { type: 'file', accept: '.json,application/json' });
    lab.appendChild(file);
    var mode = U.el('select', { 'aria-label': 'Import mode' });
    mode.appendChild(U.el('option', { value: 'merge', text: 'Merge — keep both (recommended)' }));
    mode.appendChild(U.el('option', { value: 'replace', text: 'Replace everything in this browser with the file' }));
    var go = U.el('button', { type: 'button', class: 'btn', text: 'Import' });
    var msg = U.el('div', { 'aria-live': 'polite' });
    go.addEventListener('click', function () {
      var f = file.files && file.files[0];
      if (!f) { msg.textContent = 'Choose a file first.'; return; }
      var reader = new FileReader();
      reader.onload = function () {
        try {
          A.store.importJSON(String(reader.result), { merge: mode.value === 'merge' });
          A.updateNav();
          U.clear(msg); msg.appendChild(U.el('div', { class: 'feedback ok', text: 'Imported. Reload the page to see everything in place.' }));
        } catch (e) { msg.textContent = 'Not imported: ' + e.message; }
      };
      reader.readAsText(f);
    });
    node.appendChild(U.el('div', { class: 'lab-form' }, [lab, U.el('label', { class: 'opt' }, [U.el('span', { class: 'lab-param-label', text: 'Mode' }), mode]), go]));
    node.appendChild(msg);
    node.appendChild(U.el('h2', { text: 'Reset' }));
    node.appendChild(U.el('p', { class: 'small muted', text: 'Erases every attempt, artifact and schedule in this browser. Export first if you may want it back.' }));
    var typed = U.el('input', { type: 'text', placeholder: 'type ERASE to confirm', 'aria-label': 'Type ERASE to confirm the reset' });
    var reset = U.el('button', { type: 'button', class: 'btn btn-secondary', text: 'Erase all progress in this browser' });
    reset.addEventListener('click', function () {
      if (typed.value.trim() !== 'ERASE') { msg.textContent = 'Type ERASE (capital letters) to confirm.'; return; }
      A.store.reset(); A.updateNav(); R.go('/start');
    });
    node.appendChild(U.el('div', { class: 'lab-form' }, [typed, reset]));
    return node;
  }
})(typeof window !== 'undefined' ? window : globalThis);
