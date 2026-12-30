// Development-only lint gate for the Academy's scripts. The app is shipped as
// plain classic scripts with no build step, so an undeclared identifier is a
// ReferenceError waiting for a click, not a compile error: `no-undef` is the
// rule that catches it. Exact pins in package.json; run with `npm run lint`
// (or through tests/test_js_lint.py, which is what CI and the unit gate run).
import globals from "globals";

const rules = {
  "no-undef": "error",
  "no-redeclare": "error",
  "no-dupe-keys": "error",
  "no-unreachable": "error",
  "no-unexpected-multiline": "error",
};

export default [
  { ignores: ["node_modules/**", ".venv/**"] },
  {
    // the shipped app: classic scripts in the browser
    files: ["academy/js/**/*.js"],
    languageOptions: { ecmaVersion: 2023, sourceType: "script", globals: { ...globals.browser } },
    rules,
  },
  {
    // the Node test suite
    files: ["academy/tests/**/*.mjs"],
    languageOptions: { ecmaVersion: 2023, sourceType: "module", globals: { ...globals.node } },
    rules,
  },
];
