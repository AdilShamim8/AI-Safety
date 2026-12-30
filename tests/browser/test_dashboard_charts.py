"""The dashboard's own two charts, in a real browser at the release widths. On
the baseline (`ac4e42b`) each was a fixed 320-unit figure scaled into its
card: 9-unit labels printed at 6.75 px on a 390 px phone and the first bin's
count fell outside the figure. These measure first, then hold the fix."""

from __future__ import annotations

from pathlib import Path

import pytest

WIDTHS = [320, 390, 768, 1440]

MEASURE = """() => ['calibChart', 'rcChart'].map(id => {
  const svg = document.getElementById(id), sb = svg.getBoundingClientRect();
  const vb = svg.viewBox.baseVal;
  return { id, vbW: vb.width, circles: svg.querySelectorAll('circle').length,
           lines: svg.querySelectorAll('polyline').length,
           texts: Array.from(svg.querySelectorAll('text')).map(t => {
             const r = t.getBoundingClientRect(), ctm = t.getScreenCTM();
             const fs = parseFloat(getComputedStyle(t).fontSize);
             return { text: t.textContent,
                      px: Math.round(fs * Math.hypot(ctm.a, ctm.b) * 100) / 100,
                      inside: r.left >= sb.left - 0.5 && r.right <= sb.right + 0.5
                          && r.top >= sb.top - 0.5 && r.bottom <= sb.bottom + 0.5 };
           }) };
})"""


def dashboard(academy: str) -> str:
    if academy.startswith("http"):
        return academy.split("/academy/")[0] + "/index.html"
    return (Path(academy[len("file://") :]).parents[1] / "index.html").as_uri()


def opened(page, academy: str):
    page.goto(dashboard(academy))
    page.wait_for_selector("#calibChart circle")
    return page


def assert_legible(page, where: str) -> list:
    charts = page.evaluate(MEASURE)
    small = sorted({(t["px"], t["text"]) for c in charts for t in c["texts"] if t["px"] < 12})
    outside = sorted((c["id"], t["text"]) for c in charts for t in c["texts"] if not t["inside"])
    assert not small, f"{where}: labels under 12 px: {small[:6]}"
    assert not outside, f"{where}: text outside its figure: {outside[:6]}"
    return charts


@pytest.mark.parametrize("width", WIDTHS)
def test_the_two_charts_are_legible_at_each_width(academy: str, open_at, width: int) -> None:
    page = opened(open_at(width), academy)
    charts = assert_legible(page, f"{width} px")
    data = page.evaluate("() => window.DASHBOARD_DATA.p03_charts")
    bins = sum(len(data[lang]["bins"]) for lang in ("en", "bn") if data.get(lang))
    assert charts[0]["circles"] == bins, "one circle per occupied bin, both languages"
    assert charts[1]["lines"] == sum(1 for lang in ("en", "bn") if data.get(lang))
    ticks = [t["text"] for t in charts[0]["texts"]]
    assert ("0.25" in ticks) == (width > 320), ticks  # halves on the narrowest card
    assert "3 of 3" == page.inner_text("#computeTierDone")  # read from STATUS by the generator
    assert not page.errors, page.errors[:4]


def test_a_resized_window_redraws_the_dashboard_charts(academy: str, open_at) -> None:
    page = opened(open_at(1440), academy)
    wide = page.evaluate(MEASURE)[0]["vbW"]
    assert wide >= 400, wide
    page.set_viewport_size({"width": 390, "height": 844})
    page.wait_for_function(
        "() => document.getElementById('calibChart').viewBox.baseVal.width < 300"
    )
    charts = assert_legible(page, "after a resize to 390 px")
    assert charts[0]["vbW"] < wide
    assert not page.errors, page.errors[:4]
