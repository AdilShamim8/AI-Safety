"""Progress import and export, in a real browser. On the baseline (`ac4e42b`)
the merge kept whichever entry serialised to the longer JSON (a newer, shorter
record lost), concatenated the remediation list, ignored a newer diagnostic,
validated nothing before mutating, and a replacement could not be undone. The
page applied a file the moment it was chosen. These reproduce first, then hold
the fixes."""

from __future__ import annotations

import json
from datetime import datetime
from zoneinfo import ZoneInfo

from playwright.sync_api import Page

SEED = """(day) => { Academy.store.update(s => {
  s.log.push({ itemId: 'a', at: 5, concept: 'c', correct: true });
  s.log.push({ itemId: 'b', at: 7, concept: 'c', correct: false });
  s.artifacts['d1'] = { text: 'short but new', submittedAt: 50 };
  s.remediation.push({ concept: 'c', level: 'recall', failedItem: 'b', at: 7, resolvedAt: null });
  s.profile.diagnostic = { status: 'done', startedAt: 10 };
  s.days['day-05'] = { introducedAt: 100 };
  s.items['x'] = { step: 1, last: 100 };
  s.labs['L'] = { runs: [{ at: 100, params: {}, summary: 'one' }] };
  s.sessions[day] = { first: 100, last: 100, items: 3 };
  s.sessions['2001-01-01'] = { first: 5, last: 5, items: 9 };
}); }"""
LONG = "a far longer text that the old merge would have kept, and kept " * 6
TZ_AT = 1781761800000  # an instant that falls on different local days at UTC+14 and UTC-11


def open_start(page: Page, academy: str) -> None:
    page.goto(academy + "#/start")
    page.wait_for_selector("h1")


def seed(page: Page) -> None:
    day = page.evaluate("Academy.util.localDate(100)")
    page.evaluate(SEED, day)


def snapshot(page: Page) -> str:
    """The state as JSON, without the timestamp every save rewrites."""
    return page.evaluate("""(() => { const s = JSON.parse(JSON.stringify(Academy.store.get()));
          delete s.updated; return JSON.stringify(s); })()""")


def file_from(page: Page, mutate: str) -> str:
    """An export of this browser's state with `mutate` applied to the state."""
    return page.evaluate(
        """(code) => {
          const env = JSON.parse(Academy.store.exportJSON());
          (new Function('s', code))(env.state);
          return JSON.stringify(env);
        }""",
        mutate,
    )


def merge(page: Page, text: str) -> None:
    page.evaluate("(text) => Academy.store.importJSON(text, {merge: true})", text)


def store(page: Page):
    return page.evaluate("Academy.store.get()")


def test_a_newer_shorter_record_wins_and_an_older_long_one_does_not(
    academy: str, page: Page
) -> None:
    open_start(page, academy)
    seed(page)
    newer = file_from(page, "s.artifacts['d1'] = { text: 'x', submittedAt: 99 };")
    merge(page, newer)
    assert store(page)["artifacts"]["d1"]["text"] == "x"  # shorter, and newer: it wins
    page.evaluate(
        "(t) => Academy.store.update(s => { s.artifacts['d1'] = { text: t, submittedAt: 100 }; })",
        LONG,
    )
    older = file_from(page, "s.artifacts['d1'] = { text: 'x', submittedAt: 50 };")
    merge(page, older)
    assert store(page)["artifacts"]["d1"]["text"] == LONG  # the older file does not win


def test_conflicting_writing_is_kept_and_an_equal_timestamp_keeps_this_browser(
    academy: str, page: Page
) -> None:
    open_start(page, academy)
    seed(page)
    elsewhere = file_from(
        page, "s.artifacts['d1'] = { text: 'written elsewhere', submittedAt: 99 };"
    )
    merge(page, elsewhere)
    d1 = store(page)["artifacts"]["d1"]
    assert d1["text"] == "written elsewhere", d1
    assert [s["text"] for s in d1["superseded"]] == ["short but new"], d1  # never dropped
    merge(page, elsewhere)
    assert [s["text"] for s in store(page)["artifacts"]["d1"]["superseded"]] == ["short but new"]
    same_time = file_from(
        page, "s.artifacts['d1'] = { text: 'same time elsewhere', submittedAt: 100 };"
    )
    page.evaluate(
        "(t) => Academy.store.update(s => { s.artifacts['d1'] = { text: t, submittedAt: 100 }; })",
        "mine, same time",
    )
    merge(page, same_time)
    d1 = store(page)["artifacts"]["d1"]
    assert d1["text"] == "mine, same time", d1  # a tie keeps this browser's copy
    assert [s["text"] for s in d1["superseded"]] == ["same time elsewhere"], d1
    merge(page, same_time)
    assert len(store(page)["artifacts"]["d1"]["superseded"]) == 1  # not kept twice


def test_repeated_import_is_idempotent(academy: str, page: Page) -> None:
    open_start(page, academy)
    seed(page)
    other = file_from(
        page,
        "s.log.push({ itemId: 'n', at: 900, concept: 'c', correct: true });"
        "s.artifacts['d9'] = { text: 'new', submittedAt: 900 };"
        "s.days['day-06'] = { introducedAt: 900, completedAt: 901 };",
    )
    merge(page, other)
    first = snapshot(page)
    merge(page, other)
    merge(page, other)
    assert snapshot(page) == first  # nothing added, nothing changed
    assert len(store(page)["log"]) == 3


def test_remediation_and_lab_runs_reconcile_and_dedupe(academy: str, page: Page) -> None:
    open_start(page, academy)
    seed(page)
    resolved = file_from(
        page,
        "s.remediation[0].resolvedAt = 200;"
        "s.remediation.push({ concept: 'c', level: 'apply', failedItem: 'q', at: 300 });"
        "s.remediation.push({ concept: 'c', level: 'apply', failedItem: 'q', at: 300 });"
        "s.labs['L'].runs.push({ at: 150, params: {}, summary: 'two' });"
        "s.labs['L'].runs.push({ at: 150, params: {}, summary: 'two' });",
    )
    merge(page, resolved)
    st = store(page)
    assert len(st["remediation"]) == 2, st["remediation"]  # no concatenation
    assert st["remediation"][0]["resolvedAt"] == 200, "resolved as soon as either copy is"
    assert [r["summary"] for r in st["labs"]["L"]["runs"]] == ["one", "two"]  # the newer record
    merge(page, resolved)
    st = store(page)
    assert len(st["remediation"]) == 2 and len(st["labs"]["L"]["runs"]) == 2


def test_newer_diagnostic_scheduler_and_completion_survive_a_merge(
    academy: str, page: Page
) -> None:
    open_start(page, academy)
    seed(page)
    newer = file_from(
        page,
        "s.profile.diagnostic = { status: 'done', startedAt: 400 };"
        "s.items['x'] = { step: 3, last: 400 };"
        "s.days['day-05'] = { introducedAt: 100, completedAt: 400 };"
        "s.labs['L'] = { runs: [] };",  # an older lab record: must not win
    )
    merge(page, newer)
    st = store(page)
    assert st["profile"]["diagnostic"]["startedAt"] == 400, st["profile"]
    assert st["items"]["x"]["last"] == 400 and st["items"]["x"]["step"] == 3, st["items"]
    assert st["days"]["day-05"]["completedAt"] == 400
    assert st["labs"]["L"]["runs"][0]["at"] == 100, "an older lab record does not win"
    # a completion survives a newer assessment taken elsewhere
    reassessed = file_from(
        page,
        "s.days['day-05'] = { introducedAt: 100, assessment: { clean: 1, of: 2, passed: false,"
        " completedAt: 900 } };",
    )
    merge(page, reassessed)
    day = store(page)["days"]["day-05"]
    assert day["completedAt"] == 400 and day["assessment"]["completedAt"] == 900, day
    # …unless a later failed retake revoked it: that revocation stands over an older pass
    revoked = json.dumps(
        {
            "app": "ai-safety-academy",
            "version": 1,
            "state": {
                "settings": {"mode": "standard"},
                "log": [],
                "days": {"day-09": {"completedAt": 300, "completedRevokedAt": 500}},
            },
        }
    )
    merge(page, revoked)
    page.evaluate("""() => Academy.store.update(s => {
          s.days['day-09'] = { introducedAt: 100, completedAt: 300 };
        })""")
    merge(page, revoked)
    day = store(page)["days"]["day-09"]
    assert not day.get("completedAt") and day["completedRevokedAt"] == 500, day


def test_malformed_nested_shapes_are_refused_before_any_mutation(academy: str, page: Page) -> None:
    open_start(page, academy)
    seed(page)
    before = snapshot(page)
    bad = [
        "s.log = {};",
        "s.days = [];",
        "s.settings.mode = 'turbo';",
        "s.settings.intervals = [];",
        "s.remediation = 'none';",
        "s.items.x = 7;",
        "s.log.push({ itemId: 'c' });",
        "s.profile = null;",
    ]
    for mutate in bad:
        refused = page.evaluate(
            """(text) => { try { Academy.store.importJSON(text, {merge: true}); return 'accepted'; }
              catch (e) { return e.message; } }""",
            file_from(page, mutate),
        )
        assert refused != "accepted", mutate
        assert snapshot(page) == before, mutate
    junk = page.evaluate(
        """() => { try { Academy.store.importJSON('{not json', {merge: true}); return 'accepted'; }
          catch (e) { return e.message; } }"""
    )
    assert junk.startswith("not JSON"), junk
    assert snapshot(page) == before


def test_old_exports_migrate_and_a_newer_version_is_refused(academy: str, page: Page) -> None:
    open_start(page, academy)
    old = json.dumps(
        {
            "app": "ai-safety-academy",
            "version": 0,
            "state": {"settings": {"mode": "deep"}, "log": []},
        }
    )
    merge(page, old)
    st = store(page)
    assert st["version"] == 1
    assert st["days"] == {} and st["settings"]["intervals"], st["settings"]  # defaults adopted
    refused = page.evaluate(
        """(text) => { try { Academy.store.importJSON(text, {merge: true}); return 'accepted'; }
          catch (e) { return e.message; } }""",
        json.dumps(
            {"app": "ai-safety-academy", "version": 99, "state": {"settings": {}, "log": []}}
        ),
    )
    assert "newer" in refused, refused


def test_every_import_keeps_a_snapshot_and_undo_restores_it(academy: str, page: Page) -> None:
    open_start(page, academy)
    seed(page)
    before = store(page)
    merge(page, file_from(page, "s.artifacts['d1'] = { text: 'x', submittedAt: 99 };"))
    assert store(page)["artifacts"]["d1"]["text"] == "x"
    page.reload()  # the snapshot survives a reload
    page.wait_for_selector("h1")
    assert page.evaluate("Academy.store.hasSnapshot()") is True
    assert page.evaluate("Academy.store.undoImport()") is True
    after = store(page)
    assert after["log"] == before["log"] and after["artifacts"] == before["artifacts"], after
    assert page.evaluate("Academy.store.hasSnapshot()") is False
    assert page.evaluate("Academy.store.undoImport()") is False  # one level only
    other = json.dumps(
        {
            "app": "ai-safety-academy",
            "version": 1,
            "state": {"settings": {"mode": "deep"}, "log": []},
        }
    )
    page.evaluate("(text) => Academy.store.importJSON(text, {})", other)  # a replacement
    assert store(page)["log"] == [] and page.evaluate("Academy.store.hasSnapshot()") is True
    page.evaluate("Academy.store.undoImport()")
    assert len(store(page)["log"]) == 2  # the replaced state back


def test_preview_and_dry_run_touch_nothing_so_a_cancelled_replacement_is_free(
    academy: str, page: Page
) -> None:
    open_start(page, academy)
    seed(page)
    before = snapshot(page)
    other = file_from(
        page,
        "s.log.push({ itemId: 'new', at: 900, concept: 'c' });"
        "s.artifacts['d1'] = { text: 'x', submittedAt: 99 };"
        "s.artifacts['d9'] = { text: 'y', submittedAt: 1 };"
        "s.profile.diagnostic.startedAt = 99;",
    )
    preview = page.evaluate("(text) => Academy.store.previewImport(text, {merge: true})", other)
    assert preview["attempts"] == 1 and preview["replace"] is False, preview
    assert preview["fields"]["artifacts"] == {
        "added": 1,
        "newerInFile": 1,
        "olderInFile": 0,
    }, preview
    assert (
        preview["conflicts"] == ["artifacts:d1"] and preview["diagnostic"] == "newerInFile"
    ), preview
    dry = page.evaluate(
        "(text) => Academy.store.importJSON(text, {merge: true, dryRun: true})", other
    )
    assert dry["attempts"] == 1
    dry_replace = page.evaluate("(text) => Academy.store.importJSON(text, {dryRun: true})", other)
    assert dry_replace["replace"] is True and dry_replace["attempts"] == 3, dry_replace
    assert snapshot(page) == before  # nothing applied, no snapshot taken
    assert page.evaluate("Academy.store.hasSnapshot()") is False


def test_attempts_get_stable_ids_and_a_legacy_export_merges_once(academy: str, page: Page) -> None:
    open_start(page, academy)
    seed(page)
    ids = page.evaluate("Academy.store.get().log.map(a => a.id)")
    assert ids == ["a@5#0", "b@7#0"], ids
    same_moment = page.evaluate("""() => { Academy.store.update(s => {
          s.log.push({ itemId: 'a', at: 5, concept: 'c', correct: false });
          s.log.push({ itemId: 'a', at: 5, concept: 'c', correct: false });
        }); return Academy.store.get().log.map(a => a.id); }""")
    assert sorted(same_moment) == ["a@5#0", "a@5#1", "a@5#2", "b@7#0"], same_moment
    page.evaluate("Academy.store.reset()")
    seed(page)
    legacy = json.dumps(
        {
            "app": "ai-safety-academy",
            "version": 1,
            "state": {
                "settings": {"mode": "standard"},
                "log": [
                    {"itemId": "a", "at": 5, "concept": "c"},
                    {"itemId": "z", "at": 3, "concept": "c"},
                ],
            },
        }
    )
    merge(page, legacy)
    assert len(store(page)["log"]) == 3  # 'a@5' was the same attempt
    merge(page, legacy)
    assert sorted(page.evaluate("Academy.store.get().log.map(a => a.id)")) == [
        "a@5#0",
        "b@7#0",
        "z@3#0",
    ]


def test_sessions_keyed_by_local_date_merge_across_time_zones(academy: str, browser) -> None:
    def context(tz: str):
        return browser.new_context(timezone_id=tz)

    east, west = context("Pacific/Kiritimati"), context("Pacific/Pago_Pago")
    try:
        a, b = east.new_page(), west.new_page()
        for p, item in ((a, "tz-east"), (b, "tz-west")):
            p.goto(academy + "#/start")
            p.wait_for_selector("h1")
            p.evaluate(
                "([item, at]) => Academy.store.recordAttempt("
                "{ itemId: item, at: at, concept: 'c' })",
                [item, TZ_AT],
            )

        def keys(p: Page) -> list:
            return sorted(p.evaluate("Object.keys(Academy.store.get().sessions)"))

        east_day = (
            datetime.fromtimestamp(TZ_AT / 1000, ZoneInfo("Pacific/Kiritimati")).date().isoformat()
        )
        west_day = (
            datetime.fromtimestamp(TZ_AT / 1000, ZoneInfo("Pacific/Pago_Pago")).date().isoformat()
        )
        assert east_day != west_day  # the instant crosses a date line
        assert keys(a) == [east_day] and keys(b) == [west_day], (keys(a), keys(b))
        exported = a.evaluate("Academy.store.exportJSON()")
        b.evaluate("(text) => Academy.store.importJSON(text, {merge: true})", exported)
        assert keys(b) == sorted([west_day, east_day]), keys(b)  # two local days, both kept
        assert len(b.evaluate("Academy.store.get().log")) == 2
    finally:
        east.close()
        west.close()


def test_the_import_page_previews_then_offers_undo(academy: str, page: Page) -> None:
    open_start(page, academy)
    seed(page)
    before = snapshot(page)
    other = file_from(
        page,
        "s.log.push({ itemId: 'new', at: 900, concept: 'c' });"
        "s.artifacts['d1'] = { text: 'x', submittedAt: 99 };",
    )
    page.goto(academy + "#/import")
    page.wait_for_selector("h1")
    import_button = page.locator("button:text-is('Import')")
    assert import_button.is_disabled(), "nothing can be applied before the file is read"
    page.set_input_files(
        "input[type=file]",
        {"name": "p.json", "mimeType": "application/json", "buffer": other.encode()},
    )
    page.wait_for_selector(".io-preview p")
    text = page.inner_text(".io-preview")
    assert "Adds 1 attempt(s) to the 2 here" in text, text
    assert "artifacts: 0 added, 1 newer in the file, 0 older" in text, text
    assert "Newer in the file: artifacts:d1" in text, text
    assert snapshot(page) == before, "a preview touches nothing"
    import_button.click()
    page.wait_for_selector(".feedback.ok")
    assert len(store(page)["log"]) == 3
    undo = page.locator("button:text-is('Undo the last import')")
    undo.wait_for()
    page.reload()  # still offered after a reload
    page.wait_for_selector("button:text-is('Undo the last import')")
    page.click("button:text-is('Undo the last import')")
    page.wait_for_selector(".feedback.ok")
    assert store(page)["log"] == json.loads(before)["log"]
    assert page.locator("button:text-is('Undo the last import')").count() == 0
    # a file that is not an export is refused, and nothing changes
    page.set_input_files(
        "input[type=file]",
        {"name": "bad.json", "mimeType": "application/json", "buffer": b"{not json"},
    )
    page.wait_for_selector(".io-preview .notice-warn")
    assert "Not imported" in page.inner_text(".io-preview")
    assert import_button.is_disabled() and snapshot(page) == before
    assert not page.errors, page.errors[:4]
