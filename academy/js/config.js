/* academy/js/config.js — the one place a fork edits. The Academy derives where
   repository files live from the GitHub Pages host it is served from
   (<owner>.github.io/<repo>), so a fork deploying under its own Pages host
   needs no change. A fork with its own domain sets owner and repo here once;
   an explicit Academy.repoBase (…/blob/<ref>/) overrides both. */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  A.repo = { owner: 'AdilShamim8', repo: 'AI-Safety' };
  A.repoBase = null;
})(typeof window !== 'undefined' ? window : globalThis);
