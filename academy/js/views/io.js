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
    // Nothing is applied before the file has been read and described: the
    // learner sees what would change, and what would be kept, first.
    var go = U.el('button', { type: 'button', class: 'btn', text: 'Import' });
    go.disabled = true;
    var preview = U.el('div', { class: 'io-preview', 'aria-live': 'polite' });
    var msg = U.el('div', { 'aria-live': 'polite' });
    var text = null;
    var FIELD_NAMES = { days: 'day records', artifacts: 'artifacts', explanations: 'explanations', labs: 'labs', portfolio: 'portfolio entries', sessions: 'sessions', checkpoints: 'checkpoints' };
    function describe(p) {
      if (p.replace) {
        return 'Replaces everything in this browser: ' + p.attempts + ' attempt(s), ' + p.days + ' day record(s), ' + p.items + ' scheduled item(s). What is here now is kept as a snapshot until the next import.';
      }
      var lines = ['Adds ' + p.attempts + ' attempt(s) to the ' + A.store.get().log.length + ' here.'];
      Object.keys(p.fields).forEach(function (k) {
        var f = p.fields[k];
        if (f.added + f.newerInFile + f.olderInFile) lines.push((FIELD_NAMES[k] || k) + ': ' + f.added + ' added, ' + f.newerInFile + ' newer in the file, ' + f.olderInFile + ' older in the file (this browser keeps its own).');
      });
      if (p.conflicts.length) lines.push('Newer in the file: ' + p.conflicts.join(', ') + (p.conflicts.length >= 6 ? ', …' : '') + '.');
      if (p.diagnostic !== 'same') lines.push('The diagnostic result: ' + p.diagnostic + '.');
      if (p.scheduler) lines.push(p.scheduler + ' scheduled item(s) move forward.');
      if (p.remediation) lines.push(p.remediation + ' new remediation entr' + (p.remediation === 1 ? 'y' : 'ies') + '.');
      lines.push('Where two copies of your own writing differ, the newer stands and the older is kept inside it. Nothing you wrote is dropped.');
      return lines.join(' ');
    }
    function refresh() {
      go.disabled = !text;
      U.clear(preview);
      if (!text) return;
      try {
        var p = A.store.previewImport(text, { merge: mode.value === 'merge' });
        preview.appendChild(U.el('p', { class: 'small', text: 'What this import would do: ' + describe(p) }));
      } catch (e) {
        go.disabled = true;
        preview.appendChild(U.el('p', { class: 'notice notice-warn', text: 'Not imported: ' + e.message }));
      }
    }
    file.addEventListener('change', function () {
      var f = file.files && file.files[0];
      text = null;
      if (!f) { refresh(); return; }
      var reader = new FileReader();
      reader.onload = function () { text = String(reader.result); refresh(); };
      reader.readAsText(f);
    });
    mode.addEventListener('change', refresh);
    var undoRow = U.el('div', { class: 'btn-row' });
    function feedback(cls, text) { U.clear(msg); msg.appendChild(U.el('div', { class: cls, text: text })); }
    function drawUndo() {
      U.clear(undoRow);
      if (!A.store.hasSnapshot()) return;
      var undo = U.el('button', { type: 'button', class: 'btn btn-secondary', text: 'Undo the last import' });
      undo.addEventListener('click', function () {
        if (A.store.undoImport()) { A.updateNav(); feedback('feedback ok', 'Restored the state as it was before the last import.'); drawUndo(); }
      });
      undoRow.appendChild(undo);
    }
    go.addEventListener('click', function () {
      if (!text) { feedback('', 'Choose a file first.'); return; }
      try {
        var merging = mode.value === 'merge';
        A.store.importJSON(text, { merge: merging });
        A.updateNav();
        text = null; file.value = ''; go.disabled = true; U.clear(preview);
        feedback('feedback ok', (merging ? 'Merged. ' : 'Replaced. ') + 'The state before this import is kept — undo it until the next import.');
        drawUndo();
      } catch (e) { feedback('', 'Not imported: ' + e.message); }
    });
    drawUndo(); // an import from before a reload can still be undone
    node.appendChild(U.el('div', { class: 'lab-form' }, [lab, U.el('label', { class: 'opt' }, [U.el('span', { class: 'lab-param-label', text: 'Mode' }), mode]), go]));
    node.appendChild(preview);
    node.appendChild(msg);
    node.appendChild(undoRow);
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
