"""Same-hash navigation and view lifecycle, in a real browser. On the baseline
(`ac4e42b`) `R.go()` only assigned `location.hash`, so every control that
"returned" to the page it was on did nothing; the lesson's contents links were
bare `#block-…` anchors that the hash router resolved to "No page"; its time
listener was registered on every rebuild; nothing warned when saves began to
fail. These reproduce first, then hold the fixes."""

from __future__ import annotations

from playwright.sync_api import Page, expect

FAST_CLOCK = """
(() => { const now = Date.now; const t0 = now(); Date.now = () => t0 + (now() - t0) * 120; })();
"""


def h1(page: Page) -> str:
    return page.locator("h1").first.inner_text()


def mode_of(page: Page) -> str:
    return page.evaluate("Academy.store.get().settings.mode")


def test_start_mode_card_rerenders_the_page_it_is_on(academy: str, page: Page) -> None:
    page.goto(academy + "#/start")
    page.wait_for_selector(".card.mode")
    assert mode_of(page) == "standard"
    card = page.locator(".card.mode", has_text="Essential —")
    card.get_by_role("button", name="Use this mode").click()
    expect(card.get_by_role("button")).to_have_text("Your current mode")
    assert mode_of(page) == "essential"
    assert page.url.endswith("#/start"), page.url
    assert "Essential" in page.locator(".card.mode.active h3").inner_text()
    # focus is not lost: the card's button is now disabled, so it rests on the main landmark
    assert page.evaluate("document.activeElement.id") == "main"
    assert not page.errors, page.errors[:4]


def test_capstone_mark_and_undo_update_without_reloading(academy: str, page: Page) -> None:
    page.goto(academy + "#/capstone")
    first = page.locator("button:text-is('mark done')").first
    first.click()
    expect(page.locator("button:text-is('done — undo')")).to_have_count(1)
    expect(page.locator("button:text-is('mark done')")).to_have_count(
        page.evaluate("document.querySelectorAll('li').length")
        - page.locator("li:has(button:text-is('done — undo'))").count()
    )
    assert page.evaluate("document.activeElement.textContent") == "done — undo"  # focus restored
    page.locator("button:text-is('done — undo')").first.click()
    expect(page.locator("button:text-is('done — undo')")).to_have_count(0)
    assert page.evaluate("document.activeElement.textContent") == "mark done"
    assert page.url.endswith("#/capstone")
    assert not page.errors, page.errors[:4]


def test_interview_back_to_the_banks_returns_on_the_same_hash(academy: str, page: Page) -> None:
    page.goto(academy + "#/interview")
    page.wait_for_selector("select[aria-label='Question bank']")
    page.select_option("select[aria-label='How many questions']", value="1")
    page.click("button:text-is('Start')")
    expect(page.locator("section.interview h2")).to_be_visible()
    page.click("button:text-is('Skip and finish')")  # unanswered: an explicit skip
    page.click("button:text-is('Back to the banks')")
    expect(page.locator("select[aria-label='Question bank']")).to_be_visible()
    assert page.evaluate("document.activeElement.textContent") == "Start"  # focus returns to Start
    assert page.url.endswith("#/interview")
    assert not page.errors, page.errors[:4]


def blocks(page: Page) -> list[str]:
    return page.evaluate(
        "Array.from(document.querySelectorAll('.blocks > section.block')).map(s =>"
        "s.className.split('block-')[1].split(' ')[0])"
    )


def test_lesson_mode_buttons_rerender_the_blocks(academy: str, page: Page) -> None:
    page.goto(academy + "#/lesson/day-04")
    page.wait_for_selector(".blocks > section.block")
    before = blocks(page)
    page.locator(".seg button", has_text="Essential").click()
    assert mode_of(page) == "essential"
    expect(page.locator(".seg button", has_text="Essential")).to_have_attribute(
        "aria-pressed", "true"
    )
    assert blocks(page) != before, "the blocks shown follow the mode"
    assert page.evaluate("document.activeElement.textContent").startswith(
        "Essential"
    )  # focus kept on the control
    assert page.url.endswith("#/lesson/day-04")
    assert not page.errors, page.errors[:4]


def test_elapsed_time_is_recorded_once_under_the_mode_it_was_spent_in(
    academy: str, page: Page
) -> None:
    page.add_init_script(FAST_CLOCK)  # app time runs 120×: a second is two app-minutes
    page.goto(academy + "#/lesson/day-04")
    page.wait_for_selector(".blocks > section.block")
    page.wait_for_timeout(1000)  # ≈ two app-minutes in Standard
    page.locator(".seg button", has_text="Essential").click()
    page.wait_for_selector(".seg button[aria-pressed='true']:text('Essential')")
    page.wait_for_timeout(1000)  # ≈ two app-minutes in Essential
    page.evaluate("location.hash = '#/path'")
    page.wait_for_selector("h1:text('The 30-day path')")
    minutes = page.evaluate("Academy.store.get().days['day-04'].minutes || {}")
    standard, essential = minutes.get("standard", 0), minutes.get("essential", 0)
    assert standard >= 1, minutes  # spent in Standard, recorded in Standard
    assert essential >= 1, minutes  # spent in Essential, recorded in Essential
    total = sum(minutes.values())
    assert total <= 7, minutes  # two segments of about two minutes each, counted once
    assert not page.errors, page.errors[:4]


def test_lesson_contents_links_stay_on_the_lesson(academy: str, page: Page) -> None:
    page.goto(academy + "#/lesson/day-04")
    nav = page.locator("nav[aria-label='Blocks in this lesson']")
    links = nav.locator("a, button")
    assert links.count() >= 3
    title = h1(page)
    links.nth(2).click()
    page.wait_for_timeout(300)
    assert page.url.endswith("#/lesson/day-04"), page.url
    assert h1(page) == title, "a contents link must not leave the lesson"
    assert page.evaluate(
        "document.activeElement.classList.contains('block')"
    ), "focus moves to the block"
    assert "No page at" not in page.inner_text("main")
    assert not page.errors, page.errors[:4]


def test_lesson_keeps_unsaved_text_across_a_mode_switch(academy: str, page: Page) -> None:
    page.goto(academy + "#/lesson/day-04")
    area = page.locator(".blocks textarea").first
    area.wait_for(state="visible")
    area.fill("My own draft explanation, not saved yet.")
    page.locator(".seg button", has_text="Essential").click()
    page.wait_for_selector(".seg button[aria-pressed='true']:text('Essential')")
    page.locator(".seg button", has_text="Standard").click()
    page.wait_for_selector(".seg button[aria-pressed='true']:text('Standard')")
    assert (
        page.locator(".blocks textarea").first.input_value()
        == "My own draft explanation, not saved yet."
    )
    assert not page.errors, page.errors[:4]


def test_back_forward_refresh_and_deep_links(academy: str, page: Page) -> None:
    page.goto(academy + "#/start")
    page.click("text=30-day path")
    page.wait_for_selector("h1:text('The 30-day path')")
    page.evaluate("location.hash = '#/diagnostic'")
    page.wait_for_selector("h1")
    diagnostic = h1(page)
    page.go_back()
    page.wait_for_selector("h1:text('The 30-day path')")
    page.go_forward()
    page.wait_for_function(f"() => document.querySelector('h1').textContent === {diagnostic!r}")
    page.goto(academy + "#/lesson/day-12")
    page.reload()
    page.wait_for_selector(".blocks > section.block")
    assert "Day 12" in page.inner_text("main") or "patching" in h1(page).lower()
    page.goto(academy + "#/labs/steering-clamp")
    page.wait_for_selector(".lab-out")
    assert "steering" in h1(page).lower()
    assert not page.errors, page.errors[:4]


def test_storage_unavailable_warns_and_the_lesson_still_works(
    academy: str, page: Page
) -> None:  # noqa: E501
    page.add_init_script(
        "Storage.prototype.setItem = function () { throw new"
        "DOMException('quota', 'QuotaExceededError'); };"
    )
    page.goto(academy + "#/start")
    page.wait_for_selector("h1")
    assert page.evaluate("Academy.store.isPersistent()") is False
    expect(page.get_by_text("not letting the Academy save")).to_be_visible()
    page.evaluate("location.hash = '#/lesson/day-04'")
    page.wait_for_selector(".blocks > section.block")
    first_choice = page.locator(".blocks .q input[type=radio]").first
    first_choice.check()
    page.locator(".blocks .q button:text-is('Check')").first.click()
    assert page.evaluate("Academy.store.get().log.length") == 1  # kept in memory
    assert not [e for e in page.errors if "pageerror" in e], page.errors[:4]


def test_quota_exhaustion_after_a_good_start_warns_immediately(academy: str, page: Page) -> None:
    page.goto(academy + "#/start")
    page.wait_for_selector("h1")
    assert page.evaluate("Academy.store.isPersistent()") is True
    assert page.evaluate("!!Academy.storageWarning") is False
    # (the assignment ends in `0`: Playwright calls a function-valued result)
    page.evaluate(
        "Storage.prototype.setItem = function () { throw new"
        "DOMException('quota', 'QuotaExceededError'); }; 0"
    )
    page.evaluate("Academy.store.update(function () {})")
    page.wait_for_function("() => !!Academy.storageWarning")
    expect(page.locator(".storage-banner")).to_be_visible()
    assert page.locator("a[href='#/import']", has_text="Export").first.is_visible()


def test_a_failed_data_load_is_reported_not_thrown(mount_server: str, page: Page) -> None:
    # Pages path only: a file:// load cannot be intercepted
    page.route("**/academy/data/banks/day-30.js", lambda route: route.abort())
    page.goto(f"{mount_server}/academy/index.html#/lesson/day-30")
    page.get_by_text("landing").first.wait_for()
    text = page.inner_text("main")
    assert "Begin the checkpoint" not in text
    assert h1(page)  # the day's page itself rendered
    assert not [e for e in page.errors if "pageerror" in e], page.errors[:4]
