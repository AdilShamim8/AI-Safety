"""The Mastery page over the rungs each concept's bank can evidence. On the
baseline (`ac4e42b`) a rung with no objective item blocked everything above
it: 70 of the 150 concepts, including `failure-hypothesis` (no recognition
item), could never be established at any rung, and the Practice Arena's
"weakest skills" list held them for ever. These hold the reconciliation."""

from __future__ import annotations

from playwright.sync_api import Page

DAY = 86_400_000
# two clean attempts at every rung failure-hypothesis's bank can evidence, in
# separate sessions, transfer after the delay
FH_LOG = """() => { const now = Date.now() - 12 * 86400000;
  const out = [];
  ['recall', 'application', 'analysis', 'transfer'].forEach((level, j) => {
    for (let n = 1; n <= 2; n++) out.push({ itemId: 'd01-fh-' + level + '-' + n,
      concept: 'failure-hypothesis', level: level, correct: true, hinted: false,
      at: now + (2 * j + n) * 86400000, session: 's' + (2 * j + n) });
  });
  return out; }"""

ROW = """([concept]) => { // rows link by the concept's label, not its id
  const label = Academy.get('lesson.day-01').concepts.find(c => c.id === concept).label;
  const tr = Array.from(document.querySelectorAll('table.dtable tbody tr'))
    .find(tr => tr.querySelector('a') && tr.querySelector('a').textContent.includes(label));
  return tr ? Array.from(tr.querySelectorAll('td')).map(td => td.textContent) : null; }"""


def open_start(page: Page, academy: str) -> None:
    page.goto(academy + "#/start")
    page.wait_for_selector("h1")


def test_a_concept_without_a_recognition_item_climbs_the_rungs_its_bank_can_evidence(
    academy: str, page: Page
) -> None:
    open_start(page, academy)
    page.evaluate(
        """(day) => Academy.store.update(s => { s.log.push(
          { itemId: 'd01-fh-rec1', concept: 'failure-hypothesis', level: 'recall', correct: true,
            hinted: false, at: Date.now() - 2 * day, session: 's1' },
          { itemId: 'd01-fh-rec2', concept: 'failure-hypothesis', level: 'recall', correct: true,
            hinted: false, at: Date.now() - day, session: 's2' }); })""",
        DAY,
    )
    page.goto(academy + "#/mastery")
    page.wait_for_selector("table.dtable tbody tr")
    row = page.evaluate(ROW, ["failure-hypothesis"])
    assert row, "the concept has its row"
    # recognition unmeasured, recall established, research never self-declared
    assert row[3] == "— · 2✓ · 0 · 0 · 0 · —", row
    assert row[4] == "4 of 5 (no recognition item)", row
    assert row[5] == "Recall", row  # before: "Not yet established"
    assert row[7].startswith("2 more clean application answers, in a second session"), row
    assert not page.errors, page.errors[:4]


def test_the_page_states_which_rungs_are_unmeasured_and_how_many(academy: str, page: Page) -> None:
    open_start(page, academy)
    page.goto(academy + "#/mastery")
    page.wait_for_selector("table.dtable tbody tr")
    text = page.inner_text("main")
    assert (
        "Of the 150 concepts, 123 lack an item at some rung "
        "(70 at recognition, 2 at recall, 3 at application, 100 at transfer)" in text
    ), text[:600]
    assert "never established, it does not block the rungs above it" in text
    assert "every level below it that this concept’s bank can evidence holds" in text
    assert not page.errors, page.errors[:4]


def test_the_weakest_skills_list_no_longer_holds_the_concepts_without_a_recognition_item(
    academy: str, page: Page
) -> None:
    open_start(page, academy)
    page.evaluate("(keys) => Academy.loadKeys(keys)", [f"bank.day-{n:02d}" for n in range(1, 31)])
    # failure-hypothesis: every rung its bank can evidence, established; the other
    # Day 01 concept: one recognition hit only
    page.evaluate("""() => { const full = (""" + FH_LOG + """)();
          Academy.store.update(s => {
            full.forEach(a => s.log.push(a));
            s.log.push({ itemId: 'd01-ssa-rec1', concept: 'safety-security-alignment',
              level: 'recognition', correct: true, hinted: false,
              at: Date.now() - 4 * 86400000, session: 's0' });
          }); }""")
    weakest = page.evaluate(
        "() => Academy.review.weakestTargets(Academy.store.get().log, 2).map(t => t.concept)"
    )
    assert (
        weakest[0] == "safety-security-alignment"
    ), weakest  # before: failure-hypothesis, stuck at 0
    assert weakest[1] == "failure-hypothesis"
    summ = page.evaluate("""() => { const s = Academy.mastery.summary(Academy.store.get().log,
             { rungsFor: c => Academy.mastery.rungs(Academy.activity.index(), c) });
          const c = s.concepts.find(x => x.concept === 'failure-hypothesis');
          return [c.top, c.estimate, c.unmeasured]; }""")
    assert summ == ["transfer", 0.95, ["recognition"]], summ
    page.goto(academy + "#/practice")
    page.wait_for_function(
        """() => { const sel = "select[aria-label='What to practise'] option[value='weakest']";
          const o = document.querySelector(sel);
          return !!o && o.textContent.includes('(') &&
            !o.textContent.includes('nothing answered'); }"""
    )
    assert not page.errors, page.errors[:4]
