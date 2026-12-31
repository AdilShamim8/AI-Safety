/* academy/js/boot.js — the one line that starts the app. A file, not an inline
   script: the page's content security policy (academy/index.html) allows no
   inline script, so nothing a learner pastes or imports can ever run. */
(function (global) {
  'use strict';
  global.addEventListener('DOMContentLoaded', function () { global.Academy.boot(); });
})(typeof window !== 'undefined' ? window : globalThis);
