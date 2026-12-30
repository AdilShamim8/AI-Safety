"""Option ids and per-attempt shuffles in the real widget. On the baseline
(`ac4e42b`) every item showed its authored order — in which 728 of the 1,104
single-choice keys (66%) sat in the first slot — and a response was the
option's position. These hold the layout, the stored id and the grading."""

from __future__ import annotations

from playwright.sync_api import Page

DISPLAYED = """([id]) => Array.from(document.querySelectorAll(`.q input[id^='${id}-']`))
  .map(i => i.value)"""
ORDERS = """([id]) => { const G = Academy.grading, item = Academy.activity.item(id);
  const ids = order => order.map(i => G.cidOf(item, i));
  return { first: ids(G.order(item, 1)), second: ids(G.order(item, 2)),
           positional: G.positional(item),
           authored: item.choices.map((c, i) => G.cidOf(item, i)),
           key: G.cidOf(item, item.choices.findIndex(c => c.correct)) }; }"""


def open_day(page: Page, academy: str) -> None:
    page.goto(academy + "#/lesson/day-04")
    page.wait_for_selector("main h1")
    page.wait_for_timeout(700)  # the earlier-day items arrive after their bank loads


def first_shuffled_item(page: Page) -> str | None:
    """The first single-choice item on the page whose second attempt lays out
    differently from its first (a positional item never moves)."""
    return page.evaluate("""() => { const G = Academy.grading;
          for (const inp of document.querySelectorAll('.q input[type=radio]')) {
            const id = inp.id.replace(/-\\d+$/, '');
            const item = Academy.activity.item(id);
            if (!item || !item.choices) continue;
            if (G.order(item, 1).join() !== G.order(item, 2).join()) return id;
          }
          return null; }""")


def key_positions(page: Page) -> list[int]:
    """For every single-choice item shown, where its key is displayed (0-based)."""
    return page.evaluate("""() => Array.from(document.querySelectorAll('.q')).map(q => {
          const inp = q.querySelector('input[type=radio]');
          if (!inp) return null;
          const id = inp.id.replace(/-\\d+$/, ''), item = Academy.activity.item(id);
          if (!item || !item.choices || item.type === 'tf') return null;
          const G = Academy.grading;
          const key = G.cidOf(item, item.choices.findIndex(c => c.correct));
          const pos = Array.from(q.querySelectorAll('input')).findIndex(i => i.value === key);
          return pos < 0 ? null : pos;
        }).filter(p => p !== null)""")


def test_the_key_is_not_always_shown_first(academy: str, page: Page) -> None:
    open_day(page, academy)
    positions = key_positions(page)
    assert len(positions) >= 5, positions
    first = positions.count(0) / len(positions)
    # Day 04's authored order had every key first; a shuffle cannot keep it there
    assert 0 < first < 0.8, f"{first:.0%} of the keys are shown first: {positions}"


def test_the_widget_shows_each_attempts_layout_and_stores_the_option_id(
    academy: str, page: Page
) -> None:
    open_day(page, academy)
    item_id = first_shuffled_item(page)
    assert item_id, "no single-choice item with two different attempt layouts on this page"
    orders = page.evaluate(ORDERS, [item_id])
    assert orders["positional"] is False
    assert page.evaluate(DISPLAYED, [item_id]) == orders["first"], "a first meeting is attempt 1"
    page.locator(f".q input[value='{orders['key']}']").check()
    page.locator(f".q[id='q-{item_id}'] button:text-is('Check')").click()
    page.wait_for_timeout(300)
    entry = page.evaluate(
        f"() => Academy.store.get().log.filter(e => e.itemId === '{item_id}').pop()"
    )
    assert entry["response"] == orders["key"], "the response is the option's id, never its position"
    grade = page.evaluate(
        f"() => Academy.grading.grade(Academy.activity.item('{item_id}'), "
        f"'{entry['response']}').correct"
    )
    assert grade is True and entry["correct"] is True
    # a re-render of the lesson (a mode switch) lays the item out as attempt 2
    page.click("button[data-rf='mode-deep']")  # deep mode: the same route, re-rendered
    page.wait_for_timeout(700)
    shown = page.evaluate(DISPLAYED, [item_id])
    assert shown == orders["second"], "the next attempt differs"
    legacy = page.evaluate(f"""() => {{ const item = Academy.activity.item('{item_id}');
          return [Academy.grading.grade(item, 0).correct, !!item.choices[0].correct]; }}""")
    assert (
        legacy[0] == legacy[1]
    ), "a position from an export written before the repair still grades"
    assert not page.errors, page.errors[:4]


def test_a_positional_item_keeps_its_authored_order_on_every_attempt(
    academy: str, page: Page
) -> None:
    page.goto(academy + "#/start")
    # find one in the committed data: an item whose options refer to positions
    found = page.evaluate("""async () => {
          const pad = i => 'day-' + String(i + 1).padStart(2, '0');
          const days = Array.from({ length: 30 }, (_, i) => pad(i));
          for (const day of days.concat(['diagnostic'])) {
            const key = 'bank.' + day;
            if (!Academy.get(key)) await Academy.loadKey(key).catch(() => null);
            const bank = Academy.get(key);
            if (!bank) continue;
            const item = (bank.items || []).find(i => i.choices && Academy.grading.positional(i));
            if (item) return item.id;
          }
          return null; }""")
    assert found, "the banks carry items whose options refer to positions"
    orders = page.evaluate(ORDERS, [found])
    assert orders["positional"] is True
    assert orders["first"] == orders["second"] == orders["authored"]
