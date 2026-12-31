"""A retaken checkpoint draws a fresh form. On the baseline (`ac4e42b`) and
after S17-U11 a retake redrew the same 35–40 items after their feedback had
been seen (the checkpoint's own bank holds no spare item); the fresh form
draws another question on each skill from the covered days' banks."""

from __future__ import annotations

from playwright.sync_api import Page

WRONG = """(item) => { const G = Academy.grading;
  if (item.type === 'mc' || item.type === 'code') {
    const k = item.choices.findIndex(c => c.correct);
    return G.cidOf(item, (k + 1) % item.choices.length);
  }
  if (item.type === 'multi') return [G.cidOf(item, item.choices.findIndex(c => !c.correct))];
  if (item.type === 'tf') return !item.answer;
  if (item.type === 'numeric') return item.answer + 10 * (item.tolerance || 1) + 1;
  return 'an answer no accept list holds'; }"""

# a first sitting through the engine, every answer wrong, in the page
SITTING = """() => { const CP = Academy.checkpoint, A = Academy;
  const wrong = WRONG_FN;
  let cur = CP.begin('day-07'), g = 0;
  while (cur && g++ < 60) {
    const r = A.activity.answer(cur.item.id, cur.item, wrong(cur.item), { source: 'checkpoint' });
    CP.answer('day-07', r); cur = CP.current('day-07');
  }
  return g; }""".replace("WRONG_FN", WRONG)

# answer the shown question wrongly through the widget and check it
ANSWER_WRONG = """([item]) => { const it = Academy.activity.item(item);
  const q = document.querySelector('.q');
  const G = Academy.grading, k = it.choices ? it.choices.findIndex(c => c.correct) : 0;
  if (it.type === 'mc' || it.type === 'code') {
    q.querySelector(`input[value='${G.cidOf(it, (k + 1) % it.choices.length)}']`).click();
  } else if (it.type === 'tf') {
    q.querySelector(`input[value='${!it.answer}']`).click();
  } else if (it.type === 'numeric') {
    q.querySelector('input').value = String(it.answer + 10 * (it.tolerance || 1) + 1);
  } else {
    q.querySelector('textarea').value = 'an answer no accept list holds';
  }
  q.querySelector('button.btn').click(); }"""

AUTHORED_SIZES = "() => Academy.checkpoint.sections('day-07').map(s => s.items.length)"
RESOLVED = "() => Academy.checkpoint.sections('day-07').flatMap(s => s.items.map(i => i.id))"


def retake(page: Page, academy: str) -> list[str]:
    page.goto(academy + "#/lesson/day-07")
    page.wait_for_selector("text=Begin the checkpoint")
    assert page.evaluate(SITTING) == 35  # every item answered; the last one finished the sitting
    assert page.evaluate("Academy.checkpoint.status('day-07')") == "done"
    assert page.evaluate("Academy.store.get().days['day-07'].checkpoint.form") is None
    page.reload()  # the report, with its retake button
    page.wait_for_selector("button:text-is('Retake the checkpoint')")
    page.on("dialog", lambda d: d.accept())
    page.click("button:text-is('Retake the checkpoint')")
    page.wait_for_selector("text=This sitting draws a fresh form")
    page.click("button:text-is('Begin the checkpoint (a fresh form)')")
    page.wait_for_selector(".q")
    return page.evaluate("Academy.checkpoint.form('day-07')")


def test_a_retaken_checkpoint_draws_a_fresh_form(academy: str, page: Page) -> None:
    page.goto(academy + "#/lesson/day-07")
    page.wait_for_selector("text=Begin the checkpoint")
    authored_sizes = page.evaluate(AUTHORED_SIZES)
    assert sum(authored_sizes) == 35, authored_sizes
    form = retake(page, academy)
    authored = page.evaluate("() => Academy.checkpoint.items('day-07').map(i => i.id)")
    assert len(form) == 35 and not set(form) & set(
        authored
    ), "a fresh form, none of the authored items"
    assert page.evaluate(AUTHORED_SIZES) == authored_sizes, "the sections keep their sizes"
    assert page.evaluate(RESOLVED) == form
    assert page.locator(".q").first.get_attribute("id") == "q-" + form[0]
    concepts = page.evaluate(
        """([form, authored]) => { const idx = Academy.activity.index();
          return form.every((id, i) =>
            idx.items[id].concept === idx.items[authored[i]].concept); }""",
        [form, authored],
    )
    assert concepts, "the same skills, position by position"
    assert not page.errors, page.errors[:4]


def test_a_fresh_form_sitting_resumes_after_a_reload(academy: str, page: Page) -> None:
    form = retake(page, academy)
    # one answer through the widget, then a reload: the sitting resumes on the form
    item = page.evaluate("() => Academy.checkpoint.current('day-07').item.id")
    assert item == form[0]
    page.evaluate(ANSWER_WRONG, [item])
    # a function expression, never a bare string: the page's content security policy
    # refuses the eval a bare expression is polled with (S18-U36)
    page.wait_for_function("() => Academy.store.get().days['day-07'].checkpoint.index === 1")
    page.reload()
    page.wait_for_selector(".q")
    assert page.evaluate("() => Academy.checkpoint.current('day-07').position.index") == 1
    assert page.locator(".q").first.get_attribute("id") == "q-" + form[1]
    assert page.evaluate(RESOLVED) == form
    assert not page.errors, page.errors[:4]
