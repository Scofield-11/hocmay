"""Offline end-to-end tests for the course-wide bank and the linked lesson reader."""
import argparse
import json
import math
import os
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

root = Path(__file__).resolve().parents[1]
url = (root / "index.html").as_uri()
parser = argparse.ArgumentParser()
parser.add_argument("--browser", default=os.environ.get("BROWSER_PATH"))
args = parser.parse_args()
edge = Path(os.environ.get("PROGRAMFILES(X86)", "")) / "Microsoft/Edge/Application/msedge.exe"
errors = []
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=args.browser or (str(edge) if edge.is_file() else None))
    ctx = browser.new_context(offline=True, reduced_motion="reduce")
    page = ctx.new_page()
    page.set_default_timeout(5000)
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("requestfailed", lambda r: errors.append(r.url))
    page.on("request", lambda r: errors.append(r.url) if r.url.startswith("http") else None)
    loc = page.locator

    def go(hash_, q=None):
        page.goto(url + "#/" + hash_)
        if q:
            expect(loc(".question")).to_have_attribute("data-current", q)
        else:
            loc(".lesson#" + hash_.split("/")[-1]).wait_for()

    def quiz(q):
        go("trac-nghiem/" + q, q)

    def state():
        return json.loads(page.evaluate("localStorage.getItem('hocmay.course.v1')"))

    def pick(letter):
        loc(f'.option:has(input[value="{letter}"])').click()

    def action(name):
        loc(f'[data-quiz="{name}"]').click()

    def clean():
        expect(loc(".question .explanation,.question .is-correct,.question .is-wrong,.question .reasons")).to_have_count(0)

    def layout():
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),page.url
        assert page.evaluate("""()=>{const ids=[...document.querySelectorAll('[id]')].map(el=>el.id);
          return ids.length===new Set(ids).size}"""),page.url
        assert not errors,errors

    def filters(mode="all", chapters=(), topic="", exam=False):
        loc("[data-open-filters]").click()
        for box in loc("#filters input").all():
            box.set_checked(int(box.get_attribute("value")) in chapters)
        loc("#filters [name=mode]").select_option(mode)
        loc("#filters [name=topic]").select_option(topic)
        loc('#filters button[value='+("exam" if exam else "study")+']').click()
        expect(loc("#filters dialog[open]")).to_have_count(0)

    # Cold link, keyboard navigation, marked/wrong and uncertain states.
    quiz("3.17")
    expect(loc("#questionJump option")).to_have_count(200)
    clean()
    a = loc('input[name=choice]').first
    a.focus()
    page.keyboard.press("ArrowDown")
    expect(loc('input[value=B]')).to_be_focused()
    clean()
    page.keyboard.press("ArrowUp")
    page.keyboard.press("Enter")
    expect(loc(".first-why")).to_contain_text("Cả A và B")
    expect(loc("#part-simulation [data-lab]")).to_be_hidden()
    loc("[data-compare]").focus()
    page.keyboard.press("Enter")
    expect(loc("#part-compare>summary")).to_be_focused()
    expect(loc(".picked .option-case")).to_contain_text("18/30")
    expect(loc(".take .option-case")).to_contain_text("75%")
    loc(".solution-index summary").click()
    loc("[data-fold=none]").click()
    expect(loc(".answer-part[open]")).to_have_count(0)
    loc("[data-jump=compare]").click()
    expect(loc("#part-compare>summary")).to_be_focused()
    expect(loc(".answer-part[open]")).to_have_count(1)
    loc(".solution-index summary").click()
    loc("[data-fold=all]").click()
    loc(".solution-index summary").click()
    loc("[data-top]").click()
    expect(loc(".question")).to_be_focused()
    expect(loc("[data-mail]")).to_contain_text("91,43%")
    loc("[data-mail] button").last.click()
    expect(loc("[data-mail]")).to_contain_text("58 TN")
    expect(loc("[data-mail]")).to_contain_text("chỉ chung 18 thư")
    expect(loc("#part-variant details p")).to_be_hidden()
    glossary = loc(".explanation [data-glossary]")
    glossary.click()
    expect(loc("#word-search")).to_be_focused()
    loc("#word-search").fill("dao ham")
    page.keyboard.press("Escape")
    expect(loc("#lookup")).to_be_hidden()
    expect(glossary).to_be_focused()
    glossary.click()
    for word,term_id in [("P(A|B)","given"),("dao ham rieng","partial"),("σ","sig"),("Σ","sum"),("∑","sum")]:
        loc("#word-search").fill(word)
        expect(loc(".word-list button").first).to_have_attribute("data-term",term_id)
    page.keyboard.press("Tab")
    page.keyboard.press("Enter")
    expect(loc("#lookup .callout")).to_contain_text("2 + 5 + 8 = 15")
    day=loc("#last-day")
    day.focus()
    for key,n,expected in (("ArrowLeft",2,"2 + 5 = 7 vé"),("Home",1,"= 2 vé"),("End",3,"2 + 5 + 8 = 15 vé")):
        page.keyboard.press(key)
        expect(loc(".ticket-demo .counted")).to_have_count(n)
        expect(loc(".sum-total")).to_contain_text(expected)
        expect(loc(".sum-total annotation")).to_contain_text("^{"+str(n)+"}")
        if n==2: expect(loc(".sum-total")).to_contain_text("3,5 vé")
    page.keyboard.press("Home")
    loc(".ticket-demo button").click()
    expect(day).to_have_value("3")
    loc("#lookup [data-glossary]").click()
    loc("#word-search").fill("ma tran")
    loc(".word-list [data-term=matrix]").click()
    expect(loc("#lookup .callout")).to_contain_text("một cột có 3 số")
    page.keyboard.press("Escape")
    expect(glossary).to_be_focused()
    layout()
    loc("[data-flag]").click()
    loc("[data-confidence]").select_option("unsure")
    assert state()["attempts"]["3.17"] == ["A"]
    expect(loc(".past")).to_have_count(0)
    loc("#part-calc>summary").click()
    loc("#part-variant details summary").click()
    term = loc(".explanation [data-term=precision]").first
    term.evaluate("b=>b.scrollIntoView({block:'center'})")
    term.focus()
    y = page.evaluate("scrollY")
    page.keyboard.press("Enter")
    loc('#lookup [data-view="2"]').click()
    loc("#lookup .experiment").wait_for()
    layout()
    page.keyboard.press("Escape")
    expect(term).to_be_focused()
    term.click()
    loc("#lookup a.soft").click()
    loc(".return-quiz").wait_for()
    loc(".return-quiz").click()
    expect(term).to_be_focused()
    assert abs(page.evaluate("scrollY") - y) <= 2
    expect(loc("#part-calc[open]")).to_have_count(0)
    expect(loc("#part-variant details p")).to_be_visible()
    expect(loc("[data-mail]")).to_contain_text("58 TN")
    expect(loc("input[value=A]")).to_be_checked()
    layout()
    action("retry")
    clean()
    pick("A")
    expect(loc(".past").first).to_contain_text("(1)")
    expect(loc(".past").first).to_contain_text("A, A")
    for mode in ("wrong", "flag", "unsure"):
        filters(mode)
        expect(loc("#questionJump option")).to_have_count(1)
        clean()
    go("chuong/8/trac-nghiem/3.17","3.17")
    expect(loc(".first-why")).to_be_visible()
    assert not state()["drafts"]
    quiz("3.17")
    pick("B")
    expect(loc(".question .good")).to_be_visible()
    expect(loc("[data-confidence]")).to_have_value("unsure")
    filters("new", [8], "nham-lan")
    expect(loc("#questionJump option")).to_have_count(4)
    expect(loc(".question")).to_have_attribute("data-current","dg01")
    pick("A")
    expect(loc(".reasons li")).to_have_count(4)
    assert "dg01" in state()["answers"]
    quiz("5.2")
    for l in "BC":
        if l=="C":
            action("retry")
        pick(l)
        expect(loc(".question .good")).to_contain_text("B hoặc C")
    assert state()["attempts"]["5.2"]==["B","C"]
    quiz("6.6")
    pick("B")
    expect(loc(".first-why")).to_contain_text("đoạn B")
    expect(loc("#part-read figure")).to_have_count(2)
    symbol=loc("#part-read [data-term=norm]").first
    symbol.click()
    loc("#lookup a.soft").click()
    loc(".lesson#vector").wait_for()
    loc(".return-quiz").click()
    expect(symbol).to_be_focused()
    expect(loc("input[value=B]")).to_be_checked()
    loc(".search-trigger").click()
    loc("#query").fill("BT 3.17")
    expect(loc(".hit").first).to_have_attribute("href","#/chuong/8/trac-nghiem/3.17")
    assert "18/24" not in loc("#hits").inner_text()
    loc("#query").fill("dao ham rieng")
    loc('.hit[href$="/gd"]').first.click()
    loc(".lesson#gd").wait_for()
    page.go_back()
    expect(loc("[data-current='6.6'] .first-why")).to_be_visible()
    expect(loc("input[value=B]")).to_be_checked()
    filters(chapters=[4,5],exam=True)
    expect(loc("#questionJump option")).to_have_count(40)
    clean()
    pick("D")
    pick("C")
    loc(".jump-button").click()
    loc("#questionJump").select_option("6.10")
    expect(loc(".option")).to_have_count(2)
    pick("A")
    page.reload()
    expect(loc("input[value=A]")).to_be_checked()
    clean()
    quiz("1.1")
    expect(loc(".toolbar a")).to_contain_text("Trở về")
    loc(".toolbar a").click()
    expect(loc("input[value=C]")).to_be_checked()
    clean()
    assert not state()["answers"].get("5.1")
    action("submit")
    expect(loc("#submitSummary")).to_contain_text("38 câu bỏ trống")
    clean()
    action("confirm")
    expect(loc(".toolbar + .callout")).to_contain_text("38 bỏ trống")
    loc(".jump-button").click()
    loc("#questionJump").select_option("5.2")
    expect(loc(".question [role=status]")).to_contain_text("Câu bỏ trống")
    expect(loc(".chosen-why,.picked")).to_have_count(0)
    expect(loc(".first-why")).to_contain_text("hai phát biểu sai")
    expect(loc(".reasons .take")).to_have_count(2)
    assert state()["history"]["0"][-1]["blank"]==38
    assert state()["attempts"]["5.2"]==["B","C"]
    action("leave")
    filters()
    expect(loc("#questionJump option")).to_have_count(200)
    for width in (320,375,768,1440):
        page.set_viewport_size({"width":width,"height":850})
        loc("[data-open-filters]").click()
        expect(loc("#filters form")).to_be_visible()
        layout()
        page.keyboard.press("Escape")
    print("PASS course filters, cross-chapter search, restoration, retries, draft and submission",browser.version)

    # Exercise the controls as displayed, including cancelling a partially completed exam.
    page.set_viewport_size({"width":375,"height":812})
    expect(loc("#filters dialog")).to_be_hidden()
    expect(loc(".option").last).to_be_in_viewport()
    loc("[data-open-filters]").click()
    loc("#filters input").first.check()
    loc("#filters [name=topic]").select_option("nham-lan")
    expect(loc("#filters output")).to_contain_text("Không có câu")
    expect(loc("#filters button[value=exam]")).to_be_disabled()
    loc("#clearFilter").click()
    expect(loc("#filters output")).to_contain_text("200 câu")
    page.keyboard.press("Escape")
    expect(loc("[data-open-filters]")).to_be_focused()
    history = state()["history"]
    action("exam")
    expect(loc(".taking")).to_be_visible()
    expect(loc(".quiz-dock .primary")).to_be_in_viewport()
    loc("[data-flag]").click()
    pick("C")
    pick("A")
    expect(loc(".quiz-progress progress")).to_have_attribute("value","1")
    loc(".quiz-dock .primary").click()
    expect(loc(".question")).to_have_attribute("data-current","1.2")
    loc(".quiz-dock .soft").click()
    expect(loc("input[value=A]")).to_be_checked()
    loc(".jump-button").click()
    expect(loc(".map-cell.picked")).to_have_count(1)
    expect(loc(".map-cell.right,.map-cell.wrong,[data-group=wrong]")).to_have_count(0)
    loc("[data-group=blank]").click()
    expect(loc(".map-cell")).to_have_count(199)
    loc("[data-group=flag]").click()
    expect(loc(".map-cell")).to_have_count(2)
    expect(loc(".map-cell[aria-current]")).to_have_attribute("data-question","1.1")
    loc("[data-group=all]").click()
    loc(".map-cell").last.click()
    expect(loc(".question")).to_have_attribute("data-current","dg18")
    action("review")
    expect(loc("#submitSummary")).to_contain_text("199 câu bỏ trống")
    loc("[data-continue]").click()
    expect(loc(".question")).to_have_attribute("data-current","1.2")
    action("submit")
    page.keyboard.press("Escape")
    expect(loc("[data-quiz=submit]")).to_be_focused()
    page.once("dialog",lambda prompt:prompt.dismiss())
    action("leave")
    assert state()["exams"]["0"]["picks"]=={"1.1":"A"} and state()["history"]==history
    clean()
    page.set_viewport_size({"width":1280,"height":850})
    page.evaluate("document.documentElement.style.zoom=2")
    layout()
    for trigger in (".jump-button","[data-quiz=submit]","[data-reset-quiz]"):
        loc(trigger).click()
        assert loc(".quiz-dialog[open]").evaluate("""d=>{
            const r=d.getBoundingClientRect();
            return d.scrollWidth<=d.clientWidth+1 && r.top>=0 && r.left>=0 &&
                   r.bottom<=innerHeight && r.right<=innerWidth;
        }"""),trigger
        layout()
        page.keyboard.press("Escape")
    page.evaluate("document.documentElement.style.zoom=1")
    action("submit")
    action("confirm")
    expect(loc(".quiz-score")).to_contain_text("0 đúng · 1 sai · 199 bỏ trống")
    loc(".quiz-score [data-map]").click()
    loc("[data-group=wrong]").click()
    expect(loc(".map-cell")).to_have_count(1)
    loc(".map-cell").click()
    expect(loc(".verdict")).to_contain_text("Bạn chọn A")
    expect(loc(".verdict")).to_contain_text("Đáp án C")
    action("leave")
    action("exam")
    pick("C")
    page.once("dialog",lambda prompt:prompt.accept())
    action("leave")
    expect(loc("[data-open-filters]")).to_be_visible()
    assert "0" not in state()["exams"] and state()["attempts"]["1.1"]==["A"]
    print("PASS map, blank and marked filters, last question, cancel, review, 200% zoom and exit")

    # Resets affect live choices only. This context already has answers, flags,
    # a confidence rating, a submitted exam and multiple attempts at one question.
    def reset(first, count, scope="local"):
        before = state()
        loc("[data-reset-quiz]").click()
        dialog = loc("#resetQuiz")
        expect(dialog).to_be_visible()
        if scope:
            expect(dialog.locator("[value=local]")).to_be_checked()
            dialog.locator("[value="+scope+"]").check()
        else:
            expect(dialog.locator("[name=scope]")).to_have_count(0)
        expect(dialog.locator("[data-scope="+(scope or "all")+"]")).to_be_visible()
        assert dialog.evaluate("d=>d.scrollWidth<=d.clientWidth+1")
        dialog.locator(".primary").click()
        expect(loc(".question")).to_have_attribute("data-current", first)
        expect(loc("#questionJump option")).to_have_count(count)
        expect(loc(".quiz-progress progress")).to_have_attribute("value","0")
        expect(loc(".option input:checked,.option input:disabled,.quiz-score")).to_have_count(0)
        clean()
        layout()
        after = state()
        for key in ("attempts","history","flags","confidence","learned","reviewed","theme"):
            assert before[key]==after[key],key
        if scope!="local":
            assert page.url.endswith("#/trac-nghiem")
            assert all(not after[key] for key in ("answers","drafts","exams","pool"))
        return after

    page.set_viewport_size({"width":320,"height":680})
    loc("#themeBtn").click()
    go("chuong/1/ly-thuyet/hoc")
    loc("#markLesson").click()
    page.goto(url+"#/chuong/1/thuc-hanh")
    loc(".practice>summary").first.click()
    loc(".practice .review").first.click()
    assert state()["learned"] and state()["reviewed"] and state()["theme"]=="dark"
    go("chuong/1/trac-nghiem/1.1","1.1")
    saved = state()
    for cancel in ("Escape","Hủy"):
        loc("[data-reset-quiz]").click()
        loc("#resetQuiz [value=all]").check()
        if cancel=="Escape":
            page.keyboard.press(cancel)
        else:
            loc("#resetQuiz .dialog-actions [data-close]").click()
        expect(loc("[data-reset-quiz]")).to_be_focused()
        expect(loc(".option input[value=A]")).to_be_checked()
        assert state()==saved
    action("wrong")
    pick("C")
    go("chuong/1/trac-nghiem/1.2","1.2")
    pick("B")
    after = reset("1.2",16)
    assert "1.1" not in after["answers"] and "1.2" not in after["answers"]
    assert after["exams"]["1"]["picks"]=={"1.1":"C"}
    assert after["answers"]["3.17"]==saved["answers"]["3.17"]
    quiz("1.1")
    filters("flag")
    expect(loc("#questionJump option")).to_have_count(2)
    pick("A")
    after = reset("1.1",2)
    assert after["pool"]["ids"]==["1.1","3.17"] and not after["pool"]["remaining"]
    assert "1.1" not in after["answers"] and "3.17" not in after["answers"]
    assert after["answers"]["6.6"]==saved["answers"]["6.6"]
    page.reload()
    expect(loc("#questionJump option")).to_have_count(2)
    expect(loc(".option input:checked")).to_have_count(0)
    filters(chapters=[4,5],exam=True)
    expect(loc(".taking")).to_be_visible()
    pick("C")
    quiz("6.10")
    pick("B")
    exam = state()["exams"]["0"]
    assert len(exam["picks"])==2
    for submitted in (False,True):
        if submitted:
            pick("A")
            action("submit")
            action("confirm")
            expect(loc(".quiz-score")).to_be_visible()
        saved = state()
        after = reset("5.1",40)
        assert after["exams"]["0"]==dict(exam,picks={},submitted=False)
        assert after["answers"]==saved["answers"] and after["exams"]["1"]==saved["exams"]["1"]
        page.reload()
        expect(loc(".taking")).to_be_visible()
        expect(loc(".option input:checked")).to_have_count(0)
        clean()
    pick("B")
    go("chuong/5/trac-nghiem/6.6","6.6")
    action("retry")
    assert "6.6" in state()["drafts"]
    quiz("5.1")
    expect(loc(".option input[value=B]")).to_be_checked()
    after = reset("1.1",200,"all")
    page.reload()
    expect(loc(".question")).to_have_attribute("data-current","1.1")
    expect(loc(".quiz-progress progress")).to_have_attribute("value","0")
    loc(".jump-button").click()
    expect(loc(".map-cell.blank")).to_have_count(200)
    page.keyboard.press("Escape")
    assert state()==after
    pick("C")
    assert state()["attempts"]["1.1"]==after["attempts"]["1.1"]+["C"]
    # Seed the remaining answers to exercise a full bank on the unfiltered route.
    page.evaluate("""async()=>{
        for (const {id} of CHAPTERS) for (const q of COURSE[id].quiz)
            if (!state.answers[q.id]) rememberResult(q,id,"A");
        save();
        await render();
    }""")
    expect(loc(".quiz-progress progress")).to_have_attribute("value","200")
    reset("1.1",200,None)
    page.reload()
    expect(loc(".quiz-progress progress")).to_have_attribute("value","0")
    assert len(state()["attempts"])==200 and not state()["answers"]
    go("chuong/4/trac-nghiem/5.2","5.2")
    pick("B")
    reset("1.1",200,"all")
    page.goto(url+"#/")
    expect(loc(".progress-card .stat b").first).to_have_text("0 / 200")
    print("PASS cancel, chapter and filtered reset, restart before/after submission, full reset, persistence and history")

    def slider(id_, value):
        loc("#"+id_).evaluate("(s,v)=>{s.value=v;s.dispatchEvent(new Event('input'))}",value)
    page.set_viewport_size({"width":375,"height":820})
    go("chuong/3/ly-thuyet/gd")
    zoom=loc(".experiment .zoom-plot")
    zoom.click()
    assert loc("#gGD").evaluate("e=>e.scrollWidth>e.clientWidth")
    zoom.click()
    assert loc("#gGD").evaluate("e=>e.scrollWidth<=e.clientWidth+1")
    layout()
    for start in (1,2):
        loc(f'[data-fi="{start}"]').click()
        loc("#bStepGD").evaluate("b=>{for(let k=0;k<70;k++)b.click()}")
        expect(loc("#stGD")).to_contain_text("-1.1105")
        expect(loc("#stGD")).to_contain_text("70")
    loc("[data-fi='0']").click()
    slider("sEta",1)
    loc("#bStepGD").click()
    expect(loc("#stGD")).to_contain_text("-1.0000")
    loc("[data-lab=gd] > button").click()
    expect(loc("#stGD")).to_contain_text("5.0000")
    go("chuong/5/ly-thuyet/soft")
    for yf in (-1.2,0,.4,1.6):
        slider("sSoftF",yf)
        slider("sSoftC",7)
        expect(loc("#stSoft")).to_contain_text(f"{7*max(0,1-yf):.1f}")
        if yf==0:
            expect(loc("#inSoft")).to_contain_text("quy ước")
    go("chuong/7/ly-thuyet/bootstrap")
    for _ in range(12):
        bag=[int(v[1:]) for v in loc('#gBoot text[y="138"]').all_text_contents()]
        assert len(bag)==8 and set(bag)<=set(range(1,9))
        expect(loc("#stBoot")).to_contain_text(f"{len(set(bag))} / 8")
        for item in set(range(1,9))-set(bag):
            expect(loc("#stBoot")).to_contain_text("#"+str(item))
        loc("#bDrawBoot").click()
    go("chuong/6/ly-thuyet/dbscan")
    for eps in (25,50,75):
        slider("sEps",eps)
        xy=[(105,95),(132,88),(156,102),(202,100),(415,95)]
        for name,point in zip("ABCDE",xy):
            n=sum(math.dist(point,other)<=eps for other in xy)
            expect(loc("#inDb")).to_contain_text(f"{name} có {n} điểm")
    layout()
    browser.close()
    print("PASS 2 GD starts and reset, boundary slack, 12 bootstrap draws, DBSCAN neighborhoods")
