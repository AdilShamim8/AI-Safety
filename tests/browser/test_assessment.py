"""The assessment gate, in a real browser. On the baseline (`ac4e42b`) the gate
fired when the number of *responses* reached the item count and scored only
the objective ones, so Day 04 passed after one correct objective answer and
repeated saves of one free answer; a failed retake left a day "complete"; a
free answer was never stored; "1/2" was graded as 12. These reproduce first,
then hold the fixes."""

from __future__ import annotations

import json

from playwright.sync_api import Page

ASSESS = "#block-d04-b13"  # Day 04's assessment block (standard mode)
SAVE_FREE = "Save my explanation and see the model"
ANSWER_TEXT = "My own worked explanation, long enough to be a real attempt at the transfer task."

KEY_JS = """([id]) => {
  const item = Academy.activity.item(id);
  const q = document.querySelector(`.q input[id^='${id}-']`).closest('.q');
  const click = cid => q.querySelector(`input[value='${cid}']`).click();
  if (item.type === 'numeric') q.querySelector('input').value = String(item.answer);
  else if (item.type === 'short') q.querySelector('textarea').value = item.accept[0];
  else if (item.type === 'tf') q.querySelector(`input[value='${item.answer}']`).click();
  else if (item.type === 'multi') {
    item.choices.forEach((c, i) => c.correct && click(Academy.grading.cidOf(item, i)));
  } else click(Academy.grading.cidOf(item, item.choices.findIndex(c => c.correct)));
  q.querySelector('button').click();
}"""

REST_JS = """() => {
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
    else if (item.type === 'tf') q.querySelector(`input[value='${item.answer}']`).click();
    else if (item.type === 'multi') {
      item.choices.forEach((c, i) => c.correct && click(Academy.grading.cidOf(item, i)));
    } else if (item.type === 'mc' || item.type === 'code') {
      const i = item.choices.findIndex(c => c.correct);
      click(Academy.grading.cidOf(item, i));
    } else if (item.type === 'free') q.querySelector('textarea').value = MY_TEXT;
    btn.click();
  }
}"""


def open_day04(academy: str, page: Page) -> None:
    page.goto(academy + "#/lesson/day-04")
    page.wait_for_selector(f"{ASSESS} .q")
    page.wait_for_timeout(400)  # the earlier-day items arrive after their bank loads
    page.locator(ASSESS).scroll_into_view_if_needed()


def ids(page: Page, kind: str) -> list[str]:
    return page.evaluate(
        """([kind]) => Academy.get('lesson.day-04').blocks.find(b => b.type === 'assess').items
             .filter(id => (Academy.activity.item(id).type === 'free') === (kind === 'free'))""",
        [kind],
    )


def save_free(page: Page, item_id: str) -> None:
    q = page.locator(f"{ASSESS} .q").filter(has=page.locator(f"textarea[id='{item_id}-t']"))
    q.locator("textarea").fill(ANSWER_TEXT)
    q.locator(f"button:text-is('{SAVE_FREE}')").click()


def outcome(page: Page) -> str:
    """The gate's own line (not a question's feedback area)."""
    return page.evaluate(
        """() => { const o = Array.from(document.querySelectorAll('#block-d04-b13 [aria-live]'))
             .filter(e => !e.parentElement.classList.contains('q')).pop();
        return o ? o.textContent : ''; }"""
    )


def test_one_correct_answer_and_repeated_free_saves_do_not_pass(academy: str, page: Page) -> None:
    open_day04(academy, page)
    obj, free = ids(page, "objective"), ids(page, "free")
    assert len(obj) >= 5 and len(free) >= 1
    page.evaluate(KEY_JS, [obj[0]])
    save_free(page, free[0])
    q = page.locator(f"{ASSESS} .q").filter(has=page.locator(f"textarea[id='{free[0]}-t']"))
    for _ in range(len(obj) + len(free)):
        q.locator(f"button:text-is('{SAVE_FREE}')").click(force=True)  # saved again and again
    page.wait_for_timeout(400)
    text = outcome(page)
    assert "Assessment passed" not in text, text[:200]
    assert "Not yet" in text or text == "", text[:200]  # noqa: E501
    state = page.evaluate("Academy.store.get().days['day-04'].assessment || null")
    assert state is None or state["passed"] is False, state


def test_the_gate_needs_every_required_response_and_the_full_denominator(
    academy: str, page: Page
) -> None:
    open_day04(academy, page)
    obj, free = ids(page, "objective"), ids(page, "free")
    for item_id in obj:
        page.evaluate(KEY_JS, [item_id])
    page.wait_for_timeout(300)
    assert (
        outcome(page).strip() == ""
    ), "the gate must wait for the free-text and cumulative answers"
    save_free(page, free[0])
    assert outcome(page).strip() == "", "…and for every free-text one of them"
    page.evaluate(f"const MY_TEXT = {json.dumps(ANSWER_TEXT)}; ({REST_JS})()")
    page.wait_for_timeout(500)
    text = outcome(page)
    assert "Assessment passed" in text, text[:300]
    record = page.evaluate("Academy.store.get().days['day-04'].assessment")
    questions = page.locator(f"{ASSESS} .q").count()
    # every objective item of the form is in the denominator
    assert record["of"] == questions - len(free), (record, questions)
    assert record["passed"] is True and record["selfAssessed"] == len(free), record
    assert f"of {record['of']} clean over the scored items" in text, text[:300]
    assert "free-text answers saved and self-checked, never scored" in text, text[
        :300
    ]  # noqa: E501


def test_a_double_click_counts_once_and_the_response_is_stored(academy: str, page: Page) -> None:
    open_day04(academy, page)
    obj = ids(page, "objective")
    item_id = next(i for i in obj if page.evaluate(f"Academy.activity.item('{i}').type") == "mc")
    # whichever option is shown first this attempt (the options are shuffled per attempt)
    page.evaluate(f"document.querySelector('.q input[type=radio][id^=\"{item_id}-\"]').click()")
    q = page.locator(f"{ASSESS} .q").filter(has=page.locator(f"input[id^='{item_id}-']"))
    q.locator("button:text-is('Check')").first.dblclick()
    entries = page.evaluate(f"Academy.store.get().log.filter(e => e.itemId === '{item_id}')")
    assert len(entries) == 1, entries
    assert "response" in entries[0], entries[0]  # the actual answer, stored before the feedback


def test_a_free_answer_survives_reload_a_second_session_export_and_import(
    academy: str, page: Page
) -> None:
    open_day04(academy, page)
    free = ids(page, "free")
    save_free(page, free[0])
    q = page.locator(f"{ASSESS} .q").filter(has=page.locator(f"textarea[id='{free[0]}-t']"))
    q.locator(f"button:text-is('{SAVE_FREE}')").click(force=True)  # locked: cannot count again
    page.wait_for_timeout(200)
    logged = page.evaluate(
        f"Academy.store.get().log.filter(e => e.itemId === '{free[0]}' && e.self).length"
    )
    assert logged == 1
    page.reload()  # a second session of the same browser profile
    page.wait_for_selector(f"{ASSESS} textarea[id='{free[0]}-t']")
    assert page.input_value(f"{ASSESS} textarea[id='{free[0]}-t']") == ANSWER_TEXT
    saved = page.evaluate(f"Academy.store.get().explanations['{free[0]}']")
    assert saved["text"] == ANSWER_TEXT and saved.get("ungraded") is True
    exported = json.loads(page.evaluate("Academy.store.exportJSON()"))
    assert exported["state"]["explanations"][free[0]]["text"] == ANSWER_TEXT
    page.evaluate("Academy.store.reset()")
    page.evaluate("(text) => Academy.store.importJSON(text, {})", json.dumps(exported))
    assert page.evaluate(f"Academy.store.get().explanations['{free[0]}'].text") == ANSWER_TEXT


def test_incomplete_and_all_free_sets_do_not_pass(academy: str, page: Page) -> None:
    page.goto(academy + "#/start")
    result = page.evaluate("""() => {
          const results = [
            { grade: { selfAssessed: false, correct: true }, outcome: 'correct',
              entry: { itemId: 'x-a', concept: 'c', hinted: false } },
            { grade: { selfAssessed: true, correct: null }, outcome: 'self',
              entry: { itemId: 'x-free', concept: null, self: true } },
          ];
          const incomplete = Academy.activity.recordAssessment('day-99', results, 0.75,
                                                              { expected: ['x-a', 'x-b'] });
          const freeOnly = Academy.activity.scoreSet(
            [results[1], results[1], results[1]], ['x-free']);
          const thrice = Academy.activity.scoreSet([results[0], results[0], results[0]], ['x-a']);
          let duplicateCaught = false;
          try { Academy.activity.recordAssessment('day-97', results, 0.75,
                 { expected: ['x-a', 'x-a'] }); }
          catch (e) { duplicateCaught = true; }
          const ip = incomplete.record.passed, io = incomplete.record.of;
          return { incompletePassed: ip, incompleteOf: io,
                   missing: incomplete.missing, freeOf: freeOnly.of,
                   thriceDuplicates: thrice.duplicates, thriceOf: thrice.of, duplicateCaught };
        }""")
    assert result["incompletePassed"] is False, result  # a required item unanswered
    # the full intended denominator: the unanswered required objective item is in it
    assert result["incompleteOf"] == 2 and result["missing"] == ["x-b"], result
    assert result["freeOf"] == 0, result  # free text never makes a score
    assert result["thriceOf"] == 1 and result["thriceDuplicates"] == 2, result
    assert result["duplicateCaught"] is True, result  # an item listed twice is refused


def test_a_failed_retake_never_preserves_a_misleading_pass(academy: str, page: Page) -> None:
    page.goto(academy + "#/start")
    state = page.evaluate("""() => {
          const ok = { grade: { selfAssessed: false, correct: true }, outcome: 'correct',
                      entry: { itemId: 'x-a', concept: 'c' } };
          const bad = { grade: { selfAssessed: false, correct: false }, outcome: 'wrong',
                       entry: { itemId: 'x-a', concept: 'c' } };
          const first = Academy.activity.recordAssessment('day-98', [ok], 0.75,
                      { expected: ['x-a'] });
          Academy.store.update(s => {
            s.artifacts['day-98'] = { text: 'an artifact of a fair length' }; });
          Academy.activity.completeDay('day-98');
          const done = Academy.activity.completeDay('day-98');  // true when it completed
          const completedBefore = !!Academy.store.get().days['day-98'].completedAt;
          Academy.activity.recordAssessment('day-98', [bad], 0.75, { expected: ['x-a'] });
          const after = Academy.store.get().days['day-98'];
          return { firstPassed: first.record.passed, completedBefore,
                   passedAfter: after.assessment.passed, completedAfter: !!after.completedAt,
                   history: (after.assessmentHistory || []).length,
                   wasPassed: after.assessmentHistory[0].passed };
        }""")
    assert state["firstPassed"] is True and state["completedBefore"] is True, state
    assert state["passedAfter"] is False, state
    assert state["completedAfter"] is False, "a failed retake must not leave the day complete"
    assert state["history"] == 1 and state["wasPassed"] is True, state


def test_numeric_input_rejects_incomplete_expressions(academy: str, page: Page) -> None:
    page.goto(academy + "#/start")
    verdict = page.evaluate("""() => {
          const g = r => Academy.grading.grade({ type: 'numeric', answer: 12, tolerance: 0 }, r);
          const answered = r => Academy.grading.isAnswered({ type: 'numeric' }, r);
          const slash = g('1/2').correct, plain = g('12').correct, dec = g('12.0').correct;
          const exp = g('1.2e1').correct, pct = g('1.2e3 %').correct;
          return { slash, plain, decimal: dec, exp, percent: pct,
                   junk: g('twelve').correct, empty: g('').correct,
                   sum: g('3 + 9').correct, answeredSlash: answered('1/2'),
                   answeredPlain: answered('12'), answeredUnit: answered('12 bpm') };
        }""")
    assert verdict["slash"] is False and verdict["sum"] is False, verdict  # stripped to 12 before
    assert verdict["junk"] is False and verdict["empty"] is False, verdict
    assert verdict["plain"] and verdict["decimal"] and verdict["exp"] and verdict["percent"]
    assert verdict["answeredSlash"] is False, verdict  # not an answer: the widget asks for a number
    assert verdict["answeredPlain"] and verdict["answeredUnit"], verdict


def test_a_reload_after_a_free_save_still_lets_the_gate_pass(academy: str, page: Page) -> None:
    """Session 18, the brief's regression target "assessment completion
    logic": a free answer saved, then a reload, then every other item answered
    cleanly — the gate never fired. The question component shows a saved free
    answer locked and never reports it, so the gate waited for a save that could
    not come; the day could never complete. A kept free answer is a response."""
    open_day04(academy, page)
    obj, free = ids(page, "objective"), ids(page, "free")
    save_free(page, free[0])
    page.reload()
    page.wait_for_selector(f"{ASSESS} textarea[id='{free[0]}-t']")
    assert page.input_value(f"{ASSESS} textarea[id='{free[0]}-t']") == ANSWER_TEXT
    for item_id in obj:  # the day's own items, one by one, as a learner would
        page.evaluate(KEY_JS, [item_id])
    page.wait_for_timeout(400)
    assert "Assessment passed" not in outcome(page)  # a free answer is still unsaved
    page.evaluate(f"const MY_TEXT = {json.dumps(ANSWER_TEXT)}; ({REST_JS})()")
    page.wait_for_timeout(500)
    text = outcome(page)
    assert "Assessment passed" in text, text[:300]
    record = page.evaluate("Academy.store.get().days['day-04'].assessment")
    assert record["passed"] is True and record["selfAssessed"] == len(free), record
    assert not page.errors, page.errors[:4]
