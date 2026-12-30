"""Pools, retakes and timing. On the baseline (`ac4e42b`) the Practice Arena and
the family sets handed out a day's own assessment items with their answers
before the assessment, every retake redrew the same items (after a reload too),
no page led to an untaken checkpoint, and the diagnostic advanced after a fixed
900 ms. These hold the fixes (S17-U11)."""

from __future__ import annotations

from playwright.sync_api import Page

HELD_OUT = """() => { const s = Academy.store.get(), out = {};
  for (const k of Object.keys(Academy.data)) {
    if (k.startsWith('lesson.')) {
      const d = s.days[k.slice(7)];
      if (d && d.assessment && d.assessment.passed) continue;
      (Academy.data[k].blocks || []).forEach(b => {
        if (b.type === 'assess') (b.items || []).forEach(id => { out[id] = true; });
      });
    } else if (k.startsWith('checkpoint.') || k === 'bank.diagnostic') {
      const v = Academy.data[k];
      const ids = v.sections ? v.sections.flatMap(sec => sec.items) : v.items.map(i => i.id);
      ids.forEach(id => { out[id] = true; });
    }
  }
  return Object.keys(out).sort(); }"""

FORM_IDS = """([day]) => {
  const l = Academy.get('lesson.' + day), a = l.blocks.find(b => b.type === 'assess');
  return Array.from(document.querySelectorAll('#block-' + a.id + ' .q[id^="q-"]'))
    .map(q => q.id.slice(2)); }"""

D5_CONCEPTS = (
    "() => Academy.get('lesson.day-05').concepts.map(c => ({ concept: c.id, level: 'recall' }))"
)


def open_start(page: Page, academy: str) -> None:
    page.goto(academy + "#/start")
    page.wait_for_selector("h1")


def load(page: Page, keys: list[str]) -> None:
    page.evaluate("(keys) => Academy.loadKeys(keys)", keys)


def practice_ids(page: Page, concept: str) -> list[str]:
    """Every item of a concept the Practice Arena may draw (any level)."""
    return page.evaluate(
        """([concept]) => Academy.select.practiceQueue(Academy.activity.index(),
             [{ concept: concept, level: 'recall' }],
             { anyLevel: true, perTarget: 500, exclude: Academy.activity.heldOut() })
             .map(i => i.id)""",
        [concept],
    )


def day05(page: Page) -> dict:
    return page.evaluate("""() => { const l = Academy.get('lesson.day-05');
          const a = l.blocks.find(b => b.type === 'assess');
          return { ids: a.items, concepts: l.concepts.map(c => c.id) }; }""")


def test_practice_never_hands_out_an_unpassed_assessments_items(academy: str, page: Page) -> None:
    open_start(page, academy)
    load(page, ["lesson.day-05", "bank.day-05"])
    info = day05(page)
    assert len(info["ids"]) >= 4, info
    shown: list[str] = []
    for concept in info["concepts"]:
        shown += practice_ids(page, concept)
    assert shown, "Day 05's concepts have items"
    overlap = sorted(set(shown) & set(info["ids"]))
    assert not overlap, f"assessment items practised before the assessment: {overlap[:6]}"
    held = page.evaluate("() => Object.keys(Academy.activity.heldOut())")
    assert set(info["ids"]) <= set(held), "every assessment item of an unpassed day is held out"
    # the same draw without the rule: the overlap is the baseline defect
    naive = page.evaluate(
        """(targets) => Academy.select.practiceQueue(Academy.activity.index(), targets,
             { anyLevel: true, perTarget: 500 }).map(i => i.id)""",
        page.evaluate(D5_CONCEPTS),
    )
    assert set(naive) & set(info["ids"]), "without the rule Day 05 practises its own assessment"
    assert not page.errors, page.errors[:4]


def test_a_passed_day_releases_its_items(academy: str, page: Page) -> None:
    open_start(page, academy)
    load(page, ["lesson.day-05", "bank.day-05"])
    info = day05(page)
    page.evaluate("""() => Academy.store.update(s => { s.days['day-05'] = { introducedAt: 1,
          assessment: { clean: 1, of: 1, passed: true, completedAt: 2 } }; })""")
    released = []
    for concept in info["concepts"]:
        released += practice_ids(page, concept)
    assert set(info["ids"]) <= set(released), "once passed, the items are ordinary retrieval"
    held = page.evaluate("() => Object.keys(Academy.activity.heldOut())")
    assert not set(info["ids"]) & set(held)


def test_family_sets_and_the_cumulative_draw_respect_the_pool(academy: str, page: Page) -> None:
    open_start(page, academy)
    load(
        page,
        [f"lesson.day-{n:02d}" for n in range(1, 31)]
        + [f"bank.day-{n:02d}" for n in range(1, 31)]
        + [f"checkpoint.day-{n:02d}" for n in (7, 15, 24, 30)],
    )
    held = page.evaluate(HELD_OUT)  # computed from the data, not from the helper
    assert len(held) >= 400, len(held)
    same = page.evaluate("() => Object.keys(Academy.activity.heldOut()).sort()")
    assert held == same, "heldOut() is exactly the data's rule"
    fam = page.evaluate("() => Academy.review.FAMILIES.map(f => f.id)")
    total = 0
    for f in fam:
        ids = page.evaluate(
            """([f]) => Academy.review.familyQueue(Academy.activity.index(), f, 500,
                 Academy.store.get().items).map(i => i.id)""",
            [f],
        )
        assert ids, f
        assert not set(ids) & set(held), f"{f} practised a held-out item"
        total += len(ids)
    assert total > 150, total
    cumulative = page.evaluate(
        """() => { const earlier = Array.from({ length: 6 }, (_, i) => 'day-0' + (i + 1));
          return Academy.select.cumulative(Academy.activity.index(), earlier,
            { perDay: 50, states: Academy.store.get().items,
              exclude: Academy.activity.heldOut() }).map(i => i.id); }"""
    )
    assert len(cumulative) > 50, len(cumulative)
    assert not set(cumulative) & set(held)
    assert not page.errors, page.errors[:4]


def test_checkpoint_and_diagnostic_items_are_never_practised(academy: str, page: Page) -> None:
    open_start(page, academy)
    load(page, ["checkpoint.day-07", "bank.day-07", "bank.day-05", "bank.diagnostic"])
    items = page.evaluate("() => Academy.get('checkpoint.day-07').sections.flatMap(s => s.items)")
    assert len(items) == 35, len(items)
    held = page.evaluate("() => Academy.activity.heldOut()")
    assert set(items) <= set(held), "a checkpoint keeps its items"
    diag = page.evaluate("() => Academy.get('bank.diagnostic').items.map(i => i.id)")
    assert len(diag) >= 20 and set(diag) <= set(held), "the diagnostic keeps its items"
    concepts = page.evaluate(
        """(ids) => [...new Set(ids.map(id => Academy.activity.item(id).concept))]""",
        items,
    )
    page.evaluate("""() => Academy.store.update(s => { s.days['day-07'] =
          { checkpoint: { status: 'done' } }; })""")
    held = page.evaluate("() => Object.keys(Academy.activity.heldOut())")
    assert set(items) <= set(held), "taken or not, a checkpoint keeps its items"
    for concept in concepts:
        assert not set(practice_ids(page, concept)) & set(items), concept


def form_ids(page: Page) -> list[str]:
    return page.evaluate(FORM_IDS, ["day-05"])


def answer_all_wrong(page: Page) -> None:
    """Every question of the block answered wrongly and checked (free text:
    saved — it is self-checked and never scored)."""
    page.evaluate("""() => { const G = Academy.grading;
          for (const q of document.querySelectorAll('#block-d05-b14 .q')) {
            const inp = q.querySelector('input[id], textarea[id]'); if (!inp) continue;
            const item = Academy.activity.item(inp.id.replace(/-\\d+$|-t$|-n$|-true$|-false$/, ''));
            if (!item) continue;
            const pick = w => q.querySelector(`input[value='${G.cidOf(item, w)}']`).click();
            if (item.type === 'mc' || item.type === 'code') {
              const k = item.choices.findIndex(c => c.correct); pick((k + 1) % item.choices.length);
            } else if (item.type === 'multi') {
              pick(item.choices.findIndex(c => !c.correct));
            } else if (item.type === 'tf') {
              q.querySelector(`input[value='${!item.answer}']`).click();
            } else if (item.type === 'numeric') {
              inp.value = String(item.answer + 10 * (item.tolerance || 1) + 1);
            } else if (item.type === 'short') inp.value = 'an answer no accept list holds';
            else if (item.type === 'free') inp.value = 'My own explanation, a reasonable length.';
            const btn = Array.from(q.querySelectorAll('button.btn'))
              .find(b => !b.disabled && b.textContent !== 'Show a hint');
            if (btn) btn.click();
          } }""")


def wait_form(page: Page, core: list[str]) -> None:
    """The block draws twice: the day's items, then with the earlier-day ones
    once their banks have loaded — wait for the complete form."""
    page.wait_for_function(
        "(n) => document.querySelectorAll('#block-d05-b14 .q').length >= n + 2", arg=len(core)
    )
    page.wait_for_timeout(300)


def test_every_attempt_after_the_first_draws_a_fresh_form(academy: str, page: Page) -> None:
    page.goto(academy + "#/lesson/day-05")
    core = page.evaluate(
        "() => Academy.get('lesson.day-05').blocks.find(x => x.type === 'assess').items"
    )
    wait_form(page, core)
    first = form_ids(page)
    assert set(core) <= set(first)
    assert len(first) > len(core), "earlier-day items are part of the form"
    answer_all_wrong(page)
    page.wait_for_selector("button:text-is('Retake (different questions)')", timeout=15000)
    assert page.evaluate("Academy.store.get().days['day-05'].assessment.passed") is False
    remediation = [i for i in form_ids(page) if i not in set(first)]
    assert remediation, "a failed attempt shows remediation on the failed skills"
    page.click("button:text-is('Retake (different questions)')")
    page.wait_for_selector("text=Attempt 2, a fresh form:")
    second = form_ids(page)
    assert not set(second) & set(first), "the retake reuses a question answered with its feedback"
    assert len(second) == len(first), (first, second)
    assert (
        not set(second)
        & set(remediation)
        & set(page.evaluate("() => Object.keys(Academy.activity.assessmentSeen())"))
    )
    intro = page.inner_text("#block-d05-b14 .small.muted")
    assert (
        f"Attempt 2, a fresh form: {len(core)} of {len(core)} of the day’s questions "
        "are other items of the same skills" in intro
    ), intro
    skills = "([ids]) => ids.map(id => Academy.activity.item(id).concept)"
    concepts = page.evaluate(skills, [second[: len(core)]])
    assert sorted(concepts) == sorted(page.evaluate(skills, [core])), "the same skills"
    # the second attempt is answered too, then a reload: the block draws a
    # third fresh form — nothing answered in either form or remediation returns
    answer_all_wrong(page)
    page.wait_for_selector("button:text-is('Retake (different questions)')", timeout=15000)
    assert page.evaluate("(Academy.store.get().days['day-05'].assessmentHistory || []).length") == 1
    page.reload()
    wait_form(page, core)
    third = form_ids(page)
    assert "Attempt 3, a fresh form:" in page.inner_text("#block-d05-b14 .small.muted")
    assert not set(third) & set(first), "after a reload the first form's questions come back"
    assert not set(third) & set(remediation)
    assert page.evaluate("Object.keys(Academy.activity.assessmentSeen()).length") >= 2 * len(first)
    expected = page.evaluate(
        """([core]) => { const idx = Academy.activity.index();
          const form = core.map(id => idx.items[id]);
          return Academy.select.freshForm(idx, form, { states: Academy.store.get().items,
            exclude: Academy.activity.assessmentSeen() }).map(i => i.id); }""",
        [core],
    )
    assert set(expected) <= set(third), (expected, third)
    seen = page.evaluate("() => Object.keys(Academy.activity.assessmentSeen())")
    assert not set(expected) & set(seen)
    assert not page.errors, page.errors[:4]


def test_a_ready_checkpoint_is_reachable_from_practice_and_review(academy: str, page: Page) -> None:
    open_start(page, academy)
    page.evaluate("""() => Academy.store.update(s => {
          for (let i = 1; i <= 6; i++) s.days['day-0' + i] = { introducedAt: i }; })""")
    for route in ("#/practice", "#/review"):
        page.goto(academy + route)
        page.wait_for_selector("main h1")
        notice = page.locator("[aria-label='A checkpoint is ready to take']")
        try:
            notice.wait_for(timeout=20000)
        except Exception:  # pragma: no cover - diagnostics for a regression
            ready = page.evaluate("JSON.stringify(Academy.checkpoint.ready())")
            loaded = page.evaluate("!!Academy.get('checkpoint.day-07')")
            raise AssertionError(
                f"{route}: ready={ready} loaded={loaded} text={page.inner_text('main')[:300]!r}"
            ) from None
        assert "Day 07" in notice.inner_text()
        assert notice.locator("a[href='#/lesson/day-07']").count() == 1, route
        assert "never shows a checkpoint’s own items" in notice.inner_text()
    page.goto(academy + "#/lesson/day-07")
    page.wait_for_selector("main h1")
    page.evaluate("""() => Academy.store.update(s => { s.days['day-07'] = s.days['day-07'] || {};
          s.days['day-07'].checkpoint = { status: 'done' }; })""")
    for route in ("#/practice", "#/review"):
        page.goto(academy + route)
        page.wait_for_selector("main h1")
        page.wait_for_timeout(400)
        assert page.locator("[aria-label='A checkpoint is ready to take']").count() == 0, route
    assert not page.errors, page.errors[:4]


TIMING = "select[aria-label='How long the feedback stays before the next question']"
SHOWN = """() => { const inp = document.querySelector('.q input[id], .q textarea[id]');
  return inp.id.replace(/-\\d+$|-t$|-n$|-true$|-false$/, ''); }"""


def start_diagnostic(page: Page, academy: str) -> str:
    page.goto(academy + "#/diagnostic")
    page.wait_for_selector("main h1")
    page.click("button:text-is('Start the diagnostic')")
    page.wait_for_selector(".q")
    return page.evaluate(SHOWN)


def answer(page: Page, item_id: str) -> None:
    """Answer the shown item correctly and submit."""
    page.evaluate(
        """([id]) => { const G = Academy.grading, item = Academy.activity.item(id);
          const q = document.querySelector('.q[id="q-' + id + '"]');
          if (item.type === 'mc' || item.type === 'code') {
            const k = item.choices.findIndex(c => c.correct);
            q.querySelector(`input[value='${G.cidOf(item, k)}']`).click();
          } else if (item.type === 'tf') {
            q.querySelector(`input[value='${item.answer}']`).click();
          } else if (item.type === 'numeric') q.querySelector('input').value = String(item.answer);
          else if (item.type === 'short' || item.type === 'free') {
            q.querySelector('textarea').value = item.accept
              ? item.accept[0] : 'A model answer of a proper length.';
          }
          q.querySelector('button.btn').click(); }""",
        [item_id],
    )


def test_the_diagnostic_feedback_stays_as_long_as_the_learner_chooses(
    academy: str, page: Page
) -> None:
    first = start_diagnostic(page, academy)
    assert page.evaluate("Academy.store.get().settings.feedbackMs") == 900
    page.select_option(TIMING, "0")  # until I press Next
    answer(page, first)
    page.wait_for_timeout(1500)
    assert page.locator(f".q[id='q-{first}']").count() == 1, "it advanced on its own"
    nxt = page.locator("button:text-is('Next question')")
    nxt.wait_for()
    assert page.evaluate("Academy.store.get().settings.feedbackMs") == 0
    nxt.click()
    nxt.wait_for(state="detached")
    second = page.evaluate(SHOWN)
    assert second != first
    page.select_option(TIMING, "2500")
    answer(page, second)
    page.wait_for_timeout(1200)
    assert page.locator(f".q[id='q-{second}']").count() == 1, "2.5 s: still there at 1.2 s"
    page.wait_for_selector(f".q[id='q-{second}']", state="detached", timeout=6000)
    assert page.evaluate("Academy.store.get().settings.feedbackMs") == 2500
    page.reload()
    page.wait_for_selector("main h1")
    assert (
        page.evaluate("Academy.store.get().settings.feedbackMs") == 2500
    ), "the choice survives a reload"
    assert not page.errors, page.errors[:4]
