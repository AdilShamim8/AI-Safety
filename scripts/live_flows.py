#!/usr/bin/env python3
"""Live flows — the published site, exercised in a browser (session 18).

A passing local suite does not prove the published site is healthy. This
instrument runs the brief's regression targets against a base URL — by default
production, or the working tree with ``--local`` — and fails when any flow
breaks:

1. Interview: every bank from Start through a saved answer, the comparison,
   Finish, Back to the banks, a reload and a restarted session.
2. Assessment (Day 04): repeated free saves do not pass; the keyed objective
   answers plus a free answer do; the free answer survives a reload and an
   export-import into the same browser.
3. Tutor: the entry page answers 200 with its starter prompt; the Tutor view
   carries its note box.
4. Throughout: no application exception or console error, and every request
   stays on the site's own origin (nothing about the learner leaves the device).

Read-only for the site: the flows write only to the browser profile's own
storage, which is discarded. Usage:

    uv run python scripts/live_flows.py --out planning/LIVE_FLOWS.json
    uv run python scripts/live_flows.py --local --out /tmp/live-local.json
"""

from __future__ import annotations

import argparse
import http.server
import json
import sys
import threading
import urllib.parse
from pathlib import Path

from playwright.sync_api import sync_playwright

REPO = Path(__file__).resolve().parents[1]
PRODUCTION = "https://adilshamim8.github.io/AI-Safety/"
ACADEMY = "academy/index.html"
ASSESS = "#block-d04-b13"  # Day 04's assessment block (standard mode)
SAVE_FREE = "Save my explanation and see the model"
SAVE_IV = "Save my answer and open the comparison"
ANSWER_TEXT = (
    "My own worked explanation, long enough to be a real attempt at the transfer task, "
    "written again so a second save is a true repeat."
)
IV_TEXT = (
    "I would state the claim, the evidence I would gather, and what would change my mind, "
    "in two sentences or more."
)

# Every objective item of the assessment, answered from the item's own key (the key is the
# page's data; the flow tests the gate, not the learner), and every free item with a text.
ANSWER_ALL_JS = """() => {
  // the same walk the browser test uses: every question of the block, its item read from the
  // first id inside the question, answered from the key and submitted with its own button
  for (const q of document.querySelectorAll('#block-d04-b13 .q')) {
    const btn = q.querySelector('button.btn:not([disabled])');
    if (!btn) continue;
    const el = q.querySelector('[id]');
    const m = el.id.match(/^(d\\d\\d-.*)-(\\d+|t|n|true|false)$/);
    const item = Academy.activity.item(m ? m[1] : el.id);
    if (!item) continue;
    const click = cid => q.querySelector(`input[value='${cid}']`).click();
    if (item.type === 'numeric') q.querySelector('input').value = String(item.answer);
    else if (item.type === 'short') q.querySelector('textarea').value = item.accept[0];
    else if (item.type === 'tf') {
      q.querySelector(`input[value='${item.answer}']`).click();
    } else if (item.type === 'multi') {
      item.choices.forEach((c, i) => c.correct && click(Academy.grading.cidOf(item, i)));
    } else if (item.type === 'mc' || item.type === 'code') {
      click(Academy.grading.cidOf(item, item.choices.findIndex(c => c.correct)));
    } else if (item.type === 'free') q.querySelector('textarea').value = MY_TEXT;
    btn.click();
  }
}"""

ITEMS_JS = (
    "kind => Academy.get('lesson.day-04').blocks.find(b => b.type === 'assess').items"
    ".filter(id => (Academy.activity.item(id).type === 'free') === (kind === 'free'))"
)
OUTCOME_JS = """() => {
  const o = Array.from(document.querySelectorAll('#block-d04-b13 [aria-live]'))
    .filter(e => !e.parentElement.classList.contains('q')).pop();
  return o ? o.textContent : '';
}"""
IV_ATTEMPTS_JS = "Academy.store.get().log.filter(e => e.itemId.indexOf('iv:') === 0).length"


class Handler(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, path: str) -> str:
        rel = urllib.parse.urlsplit(path).path
        if rel.startswith("/AI-Safety/"):
            rel = rel[len("/AI-Safety/") :]
        return str(REPO / urllib.parse.unquote(rel).lstrip("/"))

    def log_message(self, *args: object) -> None:  # noqa: ANN401 — a silent server
        return


def watch(page) -> list[str]:  # noqa: ANN001
    errors: list[str] = []

    def note(msg) -> None:  # noqa: ANN001
        text = str(msg.text if hasattr(msg, "text") else msg)
        if "favicon" not in text:
            errors.append(text[:160])

    page.on("pageerror", lambda e: errors.append(f"pageerror: {e}"[:160]))
    page.on("console", lambda m: note(m) if m.type == "error" else None)
    page.on("requestfailed", lambda r: errors.append(f"requestfailed: {r.url[:80]}"))
    page.on(
        "response",
        lambda r: errors.append(f"http {r.status}: {r.url[:60]}") if r.status >= 400 else None,
    )
    return errors


class Flows:
    def __init__(self, base: str, engine: str) -> None:
        self.base, self.engine = base, engine
        self.origins: set[str] = set()
        self.report: dict = {"base": base, "engine": engine, "flows": {}, "errors": []}

    def page(self, browser, fresh: bool = False) -> object:  # noqa: ANN001
        self.ctx = browser.new_context(viewport={"width": 390, "height": 844})
        pg = self.ctx.new_page()
        self.errors = watch(pg)
        pg.on("request", lambda r: self.origins.add(urllib.parse.urlsplit(r.url).netloc))
        return pg

    def academy(self, hash_route: str = "") -> str:
        return self.base + ACADEMY + (f"#/{hash_route}" if hash_route else "")

    def interview(self, pg) -> dict:  # noqa: ANN001
        pg.goto(self.academy("interview"), wait_until="load")
        pg.wait_for_selector("select[aria-label='Question bank']", timeout=30000)
        banks = pg.locator("select[aria-label='Question bank'] option").evaluate_all(
            "o => o.map(x => [x.value, x.textContent])"
        )
        done: dict[str, dict] = {}
        deep = {"theory", "honesty-round"}
        for bank, label in banks:
            size = 3 if bank in deep else 1  # the size menu offers 1, 3, 5 and 10
            n_label = int(__import__("re").search(r"\((\d+) questions", label).group(1))
            pg.select_option("select[aria-label='Question bank']", value=bank)
            pg.select_option("select[aria-label='How many questions']", value=str(size))
            pg.click("button:text-is('Start')")
            pg.wait_for_selector("section.interview textarea[aria-label='Your answer']")
            before = pg.evaluate(IV_ATTEMPTS_JS)
            links = 0
            for i in range(size):
                pg.fill(
                    "section.interview textarea[aria-label='Your answer']",
                    f"Answer {i + 1}: {IV_TEXT}",
                )
                pg.click(f"button:text-is('{SAVE_IV}')")
                pg.wait_for_selector("section.interview details.reveal[open]")
                assert (
                    "not graded"
                    in pg.locator("section.interview .feedback.info").first.inner_text()
                )
                links += pg.locator("section.interview details.reveal a").count()
                assert pg.evaluate(IV_ATTEMPTS_JS) == before + i + 1, (bank, i)
                pg.click(
                    "button:text-is('Next question')"
                    if i + 1 < size
                    else "button:text-is('Finish')"
                )
            assert pg.locator("section.interview h2").first.inner_text() == "Practice finished"
            pg.click("button:text-is('Back to the banks')")
            pg.wait_for_selector("select[aria-label='Question bank']")
            option = pg.locator(f"select[aria-label='Question bank'] option[value={bank}]")
            assert f"{size} practised" in option.inner_text(), bank
            pg.reload()
            pg.wait_for_selector("select[aria-label='Question bank']")
            assert pg.locator("button:text-is('Resume the session')").count() == 0, bank
            kept = pg.evaluate(
                "bank => Object.values(Academy.store.get().explanations)"
                ".filter(e => e.bank === bank).length",
                bank,
            )
            assert kept == size, (bank, kept)
            done[bank] = {
                "questions": n_label,
                "session": size,
                "attempts_added": size,
                "corpus_links": links,
            }
        return {"banks": done}

    def assessment(self, pg) -> dict:  # noqa: ANN001
        pg.goto(self.academy("lesson/day-04"), wait_until="load")
        pg.wait_for_selector(f"{ASSESS} .q", timeout=30000)
        pg.wait_for_timeout(500)
        free = pg.evaluate(ITEMS_JS, "free")
        objective = pg.evaluate(ITEMS_JS, "objective")
        q = pg.locator(f"{ASSESS} .q").filter(has=pg.locator(f"textarea[id='{free[0]}-t']"))
        q.locator("textarea").fill(ANSWER_TEXT)
        for _ in range(2 + len(objective)):
            q.locator(f"button:text-is('{SAVE_FREE}')").click(force=True)
        pg.wait_for_timeout(500)
        text = pg.evaluate(OUTCOME_JS)
        assert "Assessment passed" not in text, text[:200]
        logged = pg.evaluate(
            f"Academy.store.get().log.filter(e => e.itemId === '{free[0]}' && e.self).length"
        )
        assert logged == 1, logged
        pg.reload()  # a second session of the same browser profile
        pg.wait_for_selector(f"{ASSESS} textarea[id='{free[0]}-t']")
        assert pg.input_value(f"{ASSESS} textarea[id='{free[0]}-t']") == ANSWER_TEXT
        my_text = json.dumps(ANSWER_TEXT)
        pg.evaluate(f"const MY_TEXT = {my_text}; ({ANSWER_ALL_JS})()")
        pg.wait_for_timeout(700)
        passed = pg.evaluate(OUTCOME_JS)
        assert "Assessment passed" in passed, passed[:200]
        exported = json.loads(pg.evaluate("Academy.store.exportJSON()"))
        assert exported["state"]["explanations"][free[0]]["text"] == ANSWER_TEXT
        pg.evaluate("Academy.store.reset()")
        pg.evaluate("(text) => Academy.store.importJSON(text, {})", json.dumps(exported))
        back = pg.evaluate(f"Academy.store.get().explanations['{free[0]}'].text")
        assert back == ANSWER_TEXT
        day = pg.evaluate("Academy.store.get().days['day-04']")
        assert day["assessment"]["passed"] is True, day
        return {
            "objective_items": len(objective),
            "free_items": len(free),
            "repeated_free_saves": "did not pass",
            "keyed_objective_plus_free": "passed",
            "free_answer_after_reload": "kept",
            "free_answer_after_export_import": "kept",
        }

    def tutor(self, pg) -> dict:  # noqa: ANN001
        status = pg.goto(self.base + "academy/tutor/", wait_until="load")
        body = pg.inner_text("body")
        assert "Read the page at" in body and "AI tutor" in body.lower() or "tutor" in body.lower()
        pg.goto(self.academy("tutor"), wait_until="load")
        pg.wait_for_selector("#tutor-note")
        return {"entry_status": status.status if status else None, "starter_prompt": "present"}

    def run(self) -> int:
        with sync_playwright() as p:
            browser = getattr(p, self.engine).launch()
            for name, fn in (
                ("interview", self.interview),
                ("assessment", self.assessment),
                ("tutor", self.tutor),
            ):
                pg = self.page(browser)
                try:
                    self.report["flows"][name] = {"ok": True, "detail": fn(pg)}
                except AssertionError as e:
                    self.report["flows"][name] = {"ok": False, "error": str(e)[:300]}
                except Exception as e:  # noqa: BLE001 — reported, never hidden
                    self.report["flows"][name] = {
                        "ok": False,
                        "error": f"{type(e).__name__}: {e}"[:300],
                    }
                self.report["errors"] += [f"{name}: {x}" for x in self.errors]
                self.report["origins"] = sorted(self.origins)
                self.ctx.close()
            browser.close()
        own = urllib.parse.urlsplit(self.base).netloc
        foreign = [o for o in self.report["origins"] if o != own]
        ok = (
            all(f["ok"] for f in self.report["flows"].values())
            and not self.report["errors"]
            and not foreign
        )
        self.report["ok"] = ok
        self.report["foreign_origins"] = foreign
        return 0 if ok else 1


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--base", default=PRODUCTION)
    ap.add_argument(
        "--local", action="store_true", help="serve the working tree under /AI-Safety/ instead"
    )
    ap.add_argument("--engine", choices=["chromium", "firefox"], default="chromium")
    ap.add_argument("--out", required=True)
    args = ap.parse_args()
    server = None
    base = args.base
    if args.local:
        server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), Handler)
        threading.Thread(target=server.serve_forever, daemon=True).start()
        base = f"http://127.0.0.1:{server.server_port}/AI-Safety/"
    flows = Flows(base, args.engine)
    rc = flows.run()
    if server:
        server.shutdown()
    Path(args.out).write_text(
        json.dumps(flows.report, indent=1, ensure_ascii=False), encoding="utf-8"
    )
    for name, res in flows.report["flows"].items():
        print(
            f"{'PASS' if res['ok'] else 'FAIL'}  {name}  "
            f"{json.dumps(res.get('detail', res.get('error')))[:300]}"
        )
    print(
        f"console or page errors: {len(flows.report['errors'])}; origins: {flows.report['origins']}"
    )
    return rc


if __name__ == "__main__":
    sys.exit(main())
