"""Interview Preparation in a real browser, under both mounts. On the baseline
(`ac4e42b`) Start raised a ReferenceError (`holder` is not defined in picker)
and nothing happened; this reproduces it first, then holds the fix."""

from __future__ import annotations

from playwright.sync_api import Page, expect


def goto_interview(page: Page, academy: str) -> None:
    page.goto(academy + "#/interview")
    expect(page.locator("h1")).to_have_text("Interview Preparation")
    page.wait_for_selector("select[aria-label='Question bank']")


def test_start_opens_a_session_for_every_bank(academy: str, page: Page) -> None:
    goto_interview(page, academy)
    banks = page.locator("select[aria-label='Question bank'] option").evaluate_all(
        "o => o.map(x => x.value)"
    )
    assert len(banks) == 5, banks
    for bank in banks:
        page.reload()  # a fresh picker each time; same-hash return is tested in test_router
        page.wait_for_selector("select[aria-label='Question bank']")
        page.select_option("select[aria-label='Question bank']", value=bank)
        page.click("button:text-is('Start')")
        assert not page.errors, page.errors[:4]  # baseline: ReferenceError, holder is not defined
        expect(page.locator("section.interview textarea[aria-label='Your answer']")).to_be_visible()
        heading = page.locator("section.interview h2").first.inner_text()
        assert len(heading) > 12, heading  # a question, not an empty session
        assert not page.errors, page.errors[:4]  # no exception, no console error
