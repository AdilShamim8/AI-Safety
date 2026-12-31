"""Interview Preparation in a real browser, under both mounts. On the baseline
(`ac4e42b`) Start raised a ReferenceError (`holder` is not defined in picker)
and nothing happened; this reproduces it first, then holds the fix."""

from __future__ import annotations

import re
import time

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
    # five question lists and the three round pages converted in session 17 (I01)
    assert len(banks) == 8, banks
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


# --- the session itself (repair contract, session 17: R11) -----------------
SIZES = (1, 3, 5, 10)
SAVE = "Save my answer and open the comparison"


def size_state(page: Page) -> dict[int, tuple[bool, str]]:
    opts = page.locator("select[aria-label='How many questions'] option").evaluate_all(
        "o => o.map(x => [Number(x.value), x.disabled, x.textContent])"
    )
    return {n: (dis, text) for n, dis, text in opts}


def counts(page: Page) -> dict[str, int]:
    opts = page.locator("select[aria-label='Question bank'] option").evaluate_all(
        "o => o.map(x => [x.value, x.textContent])"
    )
    return {v: int(re.search(r"\((\d+) questions", t).group(1)) for v, t in opts}


def start(page: Page, bank: str, size: int) -> None:
    page.wait_for_selector("select[aria-label='Question bank']")
    page.select_option("select[aria-label='Question bank']", value=bank)
    page.select_option("select[aria-label='How many questions']", value=str(size))
    page.click("button:text-is('Start')")
    page.wait_for_selector("section.interview textarea[aria-label='Your answer']")


def answer(
    page: Page,
    text: str = (
        "I would describe the situation, what I believed, and what the evidence showed next."
    ),
) -> None:
    page.fill("section.interview textarea[aria-label='Your answer']", text)
    page.click(f"button:text-is('{SAVE}')")
    expect(page.locator("section.interview details.reveal")).to_have_attribute("open", "")


def test_sizes_over_a_bank_s_capacity_are_disabled(academy: str, page: Page) -> None:
    goto_interview(page, academy)
    total = counts(page)
    for bank, n in total.items():
        page.select_option("select[aria-label='Question bank']", value=bank)
        state = size_state(page)
        for size in SIZES:
            assert state[size][0] == (size > n), (bank, size, state)
            if size > n:
                assert f"only {n}" in state[size][1], state[size][1]
        chosen = int(page.input_value("select[aria-label='How many questions']"))
        assert not state[chosen][0], (bank, chosen)  # never a disabled size
        # the largest size that fits runs to the last question of the bank
        size = max(x for x in SIZES if x <= n)
        start(page, bank, size)
        before = page.evaluate(
            "Academy.store.get().log.filter(e => e.itemId.indexOf('iv:') === 0).length"
        )
        for i in range(size):
            text = (
                f"Answer {i + 1}: I would state the claim, the evidence I would gather, "
                "and what would change my mind, in two sentences or more."
            )
            page.fill("section.interview textarea[aria-label='Your answer']", text)
            page.click(f"button:text-is('{SAVE}')")
            expect(page.locator("section.interview details.reveal")).to_have_attribute("open", "")
            expect(page.locator("section.interview .feedback.info").first).to_contain_text(
                "not graded"
            )
            assert page.locator("section.interview details.reveal a").count() >= 1, bank
            # one attempt record per saved answer, never two
            assert (
                page.evaluate(
                    "Academy.store.get().log.filter(e => e.itemId.indexOf('iv:') === 0).length"
                )
                == before + i + 1
            ), (bank, i)
            page.click(
                "button:text-is('Next question')" if i + 1 < size else "button:text-is('Finish')"
            )
        expect(page.locator("section.interview h2").first).to_have_text("Practice finished")
        page.click("button:text-is('Back to the banks')")
        page.wait_for_selector("select[aria-label='Question bank']")
        page.goto(academy + "#/path")
        page.goto(academy + "#/interview")


def test_error_loading_and_empty_states(mount_server: str, page: Page) -> None:
    # Pages path only: file:// loads cannot be intercepted
    url = f"{mount_server}/academy/index.html#/interview"
    page.route("**/academy/data/interviews.js", lambda route: route.abort())
    page.goto(url)
    page.get_by_text("could not be loaded").wait_for()
    page.get_by_role("button", name="Try again").wait_for()
    assert "Question bank" not in page.inner_text("main")
    page.unroute("**/academy/data/interviews.js")

    def slow(route, request) -> None:  # noqa: ANN001
        time.sleep(1.2)
        route.continue_()

    page.route("**/academy/data/interviews.js", slow)
    page.reload(wait_until="commit")  # the state before the delayed data arrives
    page.get_by_text("Loading the question banks").wait_for()
    page.unroute("**/academy/data/interviews.js")
    page.get_by_role("button", name="Start").wait_for()  # the slow load completes

    empty = 'ACADEMY_DEFINE("interviews", {"schema": 1, "banks": []});'
    page.route(
        "**/academy/data/interviews.js",
        lambda route: route.fulfill(body=empty, content_type="application/javascript"),
    )
    page.reload()  # a fresh document: the app caches loaded data
    page.get_by_text("No question bank has questions yet").wait_for()
    assert page.get_by_role("button", name="Start").count() == 0
    assert not [e for e in page.errors if "pageerror" in e], page.errors[:4]


def test_short_text_cannot_be_submitted_and_the_reveal_is_premature(
    academy: str, page: Page
) -> None:
    goto_interview(page, academy)
    start(page, "behavioral", 1)
    save = page.locator(f"button:text-is('{SAVE}')")
    assert save.is_disabled()
    page.click("section.interview summary")
    expect(page.locator("section.interview details.reveal")).not_to_have_attribute("open", "")
    expect(page.get_by_text("Write your own answer first")).to_be_visible()
    page.fill("section.interview textarea", "Too short.")
    assert save.is_disabled()
    page.fill("section.interview textarea", "An answer of a proper length, two sentences at least.")
    assert not save.is_disabled()
    assert "at least 20 characters" in page.inner_text("section.interview")


def test_a_double_save_counts_once_and_the_record_is_ungraded(academy: str, page: Page) -> None:
    goto_interview(page, academy)
    start(page, "theory", 3)
    page.fill("section.interview textarea", "An answer of a proper length, two sentences at least.")
    page.dblclick(f"button:text-is('{SAVE}')")
    expect(page.locator("section.interview details.reveal")).to_have_attribute("open", "")
    assert (
        page.evaluate("Academy.store.get().log.filter(e => e.itemId.indexOf('iv:') === 0).length")
        == 1
    )
    expect(page.locator(f"button:text-is('{SAVE}')")).to_be_disabled()
    record = page.evaluate(
        "Object.values(Academy.store.get().explanations).find(e => e.bank === 'theory')"
    )
    assert record["ungraded"] is True and record["text"].startswith("An answer of a proper")
    entry = page.evaluate("Academy.store.get().log.filter(e => e.itemId.indexOf('iv:') === 0)[0]")
    assert entry["self"] is True and entry["correct"] is None


def test_skip_exit_and_their_counts(academy: str, page: Page) -> None:
    goto_interview(page, academy)
    start(page, "behavioral", 3)
    page.click("button:text-is('Skip and go to the next question')")
    expect(page.locator("section.interview p.small.muted").first).to_contain_text(
        "question 2 of 3 · 0 attempted, 1 skipped so far"
    )
    answer(page)
    page.click("button:text-is('Next question')")
    expect(page.locator("section.interview p.small.muted").first).to_contain_text(
        "question 3 of 3 · 1 attempted, 1 skipped so far"
    )
    page.click("button:text-is('End the session here')")
    expect(page.locator("section.interview h2")).to_have_text("Session ended")
    expect(page.locator("section.interview p[aria-live]")).to_have_text(
        "3 question(s) in this session: 1 attempted, 1 skipped, 1 not reached."
    )
    assert page.get_by_role("button", name="Resume this session").count() == 1
    page.click("button:text-is('Back to the banks')")
    page.wait_for_selector("select[aria-label='Question bank']")
    assert (
        "1 practised"
        in page.locator("select[aria-label='Question bank'] option[value=behavioral]").inner_text()
    )
    assert page.get_by_text("A session is in progress").count() == 1  # not reached: resumable
    assert not page.errors, page.errors[:4]


def test_answer_rating_and_progress_survive_a_reload(academy: str, page: Page) -> None:
    goto_interview(page, academy)
    start(page, "governance", 1)
    answer(
        page,
        "I would state the claim, the evidence that changed my mind, "
        "and what I do differently now.",
    )
    page.check("section.interview input[type=radio][value=partly]")
    page.reload()
    page.wait_for_selector("select[aria-label='Question bank']")
    assert (
        "1 practised"
        in page.locator("select[aria-label='Question bank'] option[value=governance]").inner_text()
    )
    record = page.evaluate(
        "Object.values(Academy.store.get().explanations).find(e => e.bank === 'governance')"
    )
    assert record["text"].startswith("I would state the claim") and record["rating"] == "partly"
    page.click("button:text-is('Resume the session')")
    expect(page.locator("section.interview p.small.muted").first).to_contain_text(
        "practised before"
    )
    assert page.input_value("section.interview textarea") == record["text"]
    assert page.locator("section.interview input[type=radio][value=partly]").is_checked()
    assert not page.errors, page.errors[:4]


def test_session_position_survives_a_reload_and_focus_follows(academy: str, page: Page) -> None:
    goto_interview(page, academy)
    start(page, "behavioral", 3)
    # a function expression, never a bare string: the page's content security policy
    # refuses the eval a bare expression is polled with (S18-U36)
    focused = "() => document.activeElement.getAttribute('aria-label') === 'Your answer'"
    page.wait_for_function(focused)
    answer(page)
    page.wait_for_function("() => document.activeElement.textContent === 'Next question'")
    page.click("button:text-is('Next question')")
    page.wait_for_function(focused)
    page.reload()
    expect(page.get_by_text("A session is in progress")).to_be_visible()
    expect(page.locator(".card p.small.muted").first).to_contain_text(
        "question 2 of 3 (1 attempted, 0 skipped so far)"
    )
    page.click("button:text-is('Resume the session')")
    expect(page.locator("section.interview p.small.muted").first).to_contain_text("question 2 of 3")
    page.wait_for_function(
        "() => document.activeElement.getAttribute('aria-label') === 'Your answer'"
    )
    assert not page.errors, page.errors[:4]


def test_every_bank_from_start_to_finish_restart_and_reload(academy: str, page: Page) -> None:
    """The session-18 brief names the interview as a regression target: every
    bank, from Start through question completion, feedback, continuation,
    restart and saved progress (session 17 started each bank; it ran one bank
    to its end). One question per bank, three on two of them (the size menu
    offers 1, 3, 5 and 10): an answer is saved once, the comparison opens with
    its corpus links, the feedback says it is ungraded, Next and Finish lead to
    "Practice finished", Back returns to the banks with the practised count, a
    reload keeps it, and a second session starts on the same bank."""
    goto_interview(page, academy)
    banks = counts(page)
    deep = {"theory", "honesty-round"}  # three questions where Next is exercised
    interview_attempts = "Academy.store.get().log.filter(e => e.itemId.indexOf('iv:') === 0).length"
    for bank in banks:
        size = 3 if bank in deep else 1
        start(page, bank, size)  # the previous iteration ended on the banks
        before = page.evaluate(interview_attempts)
        for i in range(size):
            text = (
                f"Answer {i + 1}: I would state the claim, the evidence I would gather, "
                "and what would change my mind, in two sentences or more."
            )
            page.fill("section.interview textarea[aria-label='Your answer']", text)
            page.click(f"button:text-is('{SAVE}')")
            expect(page.locator("section.interview details.reveal")).to_have_attribute("open", "")
            expect(page.locator("section.interview .feedback.info").first).to_contain_text(
                "not graded"
            )
            assert page.locator("section.interview details.reveal a").count() >= 1, bank
            # one attempt record per saved answer, never two
            assert page.evaluate(interview_attempts) == before + i + 1, (bank, i)
            page.click(
                "button:text-is('Next question')" if i + 1 < size else "button:text-is('Finish')"
            )
        expect(page.locator("section.interview h2").first).to_have_text("Practice finished")
        page.click("button:text-is('Back to the banks')")
        page.wait_for_selector("select[aria-label='Question bank']")
        option = page.locator(f"select[aria-label='Question bank'] option[value={bank}]")
        assert f"{size} practised" in option.inner_text(), bank
        page.reload()
        page.wait_for_selector("select[aria-label='Question bank']")
        assert page.locator("button:text-is('Resume the session')").count() == 0, bank
        saved = page.evaluate(
            "Object.values(Academy.store.get().explanations).filter(e => e.bank === '"
            + bank
            + "').length"
        )
        assert saved == size, bank
        page.select_option("select[aria-label='Question bank']", value=bank)
        page.click("button:text-is('Start')")
        page.wait_for_selector("section.interview textarea[aria-label='Your answer']")
        # the restarted session survives its own reload: offered, never forced
        page.reload()
        page.wait_for_selector("button:text-is('Resume the session')")
        page.click("button:text-is('Discard it')")
        page.wait_for_selector("select[aria-label='Question bank']")
        assert not page.errors, (bank, page.errors[:4])
    assert not page.errors, page.errors[:4]
