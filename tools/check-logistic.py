"""Verify chapter 5.1 against the workbook calculation, Iris CSV and offline UI."""
import argparse
import contextlib
import io
import json
import os
from pathlib import Path

import numpy as np
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
edge = Path(os.environ.get("PROGRAMFILES(X86)", "")) / "Microsoft/Edge/Application/msedge.exe"
parser = argparse.ArgumentParser()
parser.add_argument("--browser", default=os.environ.get("BROWSER_PATH"))
args = parser.parse_args()

# Compare the analytical full-batch gradient with a central difference.
A = np.array([[1., 1], [2, 1], [4, 1]])
y = np.array([0., 0, 1])
theta = np.array([.5, -1.5])


def loss(v):
    return np.logaddexp(0, (1 - 2*y) * (A @ v)).mean()


grad = A.T @ (1 / (1 + np.exp(-A @ theta)) - y) / len(y)
fd = [(loss(theta + h) - loss(theta - h)) / 2e-5 for h in 1e-5 * np.eye(2)]
np.testing.assert_allclose(grad, fd, atol=1e-9)
np.testing.assert_allclose([loss(theta), loss(theta - .5 * grad)], [.420472, .406888], atol=5e-7)
np.testing.assert_allclose(theta - .5 * grad, [.581023, -1.544824], atol=5e-7)

raw = (ROOT / "content/ch05/practice.js").read_text("utf8")
iris = next(p for p in json.loads(raw.split(" = ", 1)[1].strip()[:-1]) if p["id"] == "s6-b2")
os.environ["MPLBACKEND"] = "Agg"
assert "sklearn" not in iris["code"]
run, output = {}, io.StringIO()
with contextlib.redirect_stdout(output):
    exec(iris["code"].removesuffix("plt.show()"), run)
assert output.getvalue().strip() == iris["output"]
csv = np.loadtxt(ROOT / "van_dap/chuong_6/iris.csv", delimiter=",", skiprows=1)
np.testing.assert_array_equal(run["data"], csv)
for name in ("mu", "sd"):
    np.testing.assert_allclose(run[name], iris["fitted"][name])
for rate, *expected in iris["fitted"]["models"]:
    w, b, history = run["runs"][rate]
    np.testing.assert_allclose([*w, b], expected)
    assert len(history) == 201
    np.testing.assert_allclose(history[-1], run["bce"](run["X"] @ w + b, run["y"]))
print("PASS full-batch gradient, 100 Iris samples, stdout, three fitted models and loss histories")

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=args.browser or (str(edge) if edge.is_file() else None))
    page = browser.new_page(offline=True, reduced_motion="reduce")
    page.set_default_timeout(5000)
    errors = []
    page.on("pageerror", lambda err: errors.append(str(err)))
    page.on("requestfailed", lambda req: errors.append(req.url))
    loc = page.locator

    def open_page(route, selector):
        page.goto((ROOT / "index.html").as_uri() + "#/chuong/5/" + route)
        loc(selector).wait_for()
        page.evaluate("document.fonts.ready")
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
        assert not loc(".katex-error").count()

    for width in (320, 375, 768, 1280, 1440):
        page.set_viewport_size({"width": width, "height": 840})
        open_page("ly-thuyet/sigmoid", "#sigmoid .lr-lab")
        page.evaluate("m=>{state.theme=m;theme()}", "dark" if width < 600 else "light")
        if loc(".lr-links").is_visible():
            loc("[data-place=thu-nghiem]").click()
        else:
            loc(".lr-top select").select_option("thu-nghiem")
        expect(loc("#thu-nghiem")).to_be_focused()
        assert loc("#thu-nghiem").bounding_box()["y"] >= 60
        expect(loc(".lr-lab output")).to_contain_text("Lớp 1")
        loc("#lrT").press("End")
        expect(loc(".lr-lab output")).to_contain_text("Lớp 0")
        loc(".lr-demo > button").click()
        expect(loc("#lrT")).to_have_value("0.5")
        loc("#lrW").press("Home")
        expect(loc(".lr-lab output")).to_contain_text("bên trái")
        open_page("ly-thuyet/bce/tinh-tay", "#bce .lr-lab")
        expect(loc("#tinh-tay")).to_be_focused()
        expect(loc("#tinh-tay")).to_contain_text("0,406888")
        loc("#lrP").press("Home")
        expect(loc(".lr-lab output")).to_contain_text("6,9078")
        loc(".sim-btns button").last.click()
        expect(loc(".lr-lab output")).to_contain_text("0,001 nat")
        open_page("thuc-hanh/s6-b2", "#practice-s6-b2[open]")
        assert loc(".lr-practice .lr-ask code").first.text_content() == iris["code"]
        expect(loc(".lr-practice img")).to_have_count(2)
        for image in loc(".lr-practice img").all():
            image.scroll_into_view_if_needed()
            image.evaluate("img=>img.decode()")
        expect(loc("[data-iris]")).to_contain_text("50,88%")
        loc("#lrWidth").press("End")
        expect(loc("[data-iris] output")).not_to_contain_text("Versicolor")
        loc("[data-iris]+button").click()
        expect(loc("[data-iris]")).to_contain_text("35,79%")
        open_page("trac-nghiem/6.14", '[data-current="6.14"]')
        if not loc(".reasons").count():
            loc(".option").last.click()
        expect(loc(".lr-feedback .lr-talk").first).to_be_visible()
        expect(loc("#part-read .drawing")).to_be_visible()
        expect(loc(".reasons li")).to_have_count(4)
        print("PASS", width, "TOC, anchor, keyboard controls, reset, Iris figures and BT 6.14")
    assert not errors, errors
    print("PASS offline", browser.version)
    browser.close()
