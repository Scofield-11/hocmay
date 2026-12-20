"""Audit live UI states using local axe-core in offline Chromium."""
import argparse
import json
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

ap=argparse.ArgumentParser()
ap.add_argument("--axe",type=Path,required=True,help="Path to axe-core/axe.min.js")
ap.add_argument("--browser",default=os.environ.get("BROWSER_PATH"))
args=ap.parse_args()
root=Path(__file__).resolve().parents[1]
edge=Path(os.environ.get("PROGRAMFILES(X86)",""))/"Microsoft/Edge/Application/msedge.exe"
url=(root/"index.html").as_uri()
source=args.axe.read_text("utf-8")
violations=[]
count=0
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=args.browser or (str(edge) if edge.is_file() else None))
    ctx=browser.new_context(offline=True,reduced_motion="reduce")
    page=ctx.new_page()
    page.goto(url)
    page.add_script_tag(content=source)
    page.evaluate("document.fonts.ready")
    for width in (375,1440):
        page.set_viewport_size({"width":width,"height":850})
        for mode in ("light","dark"):
            page.evaluate("(m)=>{state.theme=m;theme();themeIcon()}",mode)
            for name in ("home","search","formula","slides","question","rings","comparison","practice","collection","reset","filters","exam","restart","map","submit","results","review","lookup","glossary","sum"):
                route={"home":"#/","search":"#/","formula":"#/chuong/6/ly-thuyet/pca-chieu",
                       "slides":"#/chuong/6/ly-thuyet/pca-chieu",
                       "rings":"#/trac-nghiem/7.14","comparison":"#/trac-nghiem/7.14",
                       **dict.fromkeys(("collection","reset","filters","exam"),"#/trac-nghiem"),
                       **dict.fromkeys(("restart","map","submit","results","review"),"#/trac-nghiem/1.1"),
                       "lookup":"#/trac-nghiem/3.17","glossary":"#/trac-nghiem/3.17","sum":"#/trac-nghiem/3.17",
                       "question":"#/chuong/4/trac-nghiem/5.2","practice":"#/chuong/8/thuc-hanh/eval-tl2"}[name]
                page.evaluate("(hash)=>location.hash=hash",route)
                if name in ("home","search"):
                    page.locator(".course-card").first.wait_for()
                    if name=="search":
                        page.locator(".search-trigger").click()
                        page.locator("#query").fill("PCA")
                        page.locator(".hit").first.wait_for()
                elif name=="formula":
                    page.locator("#angle").wait_for()
                elif name=="slides":
                    page.locator(".slide-reader").click()
                    page.wait_for_function("document.querySelector('.viewer img')?.naturalWidth>0")
                elif name=="question":
                    page.locator(".question").wait_for()
                    if not page.locator(".reasons").count():
                        page.locator(".option").first.click()
                    page.locator(".reasons").wait_for()
                elif name=="rings":
                    page.locator('[data-current="7.14"]').wait_for()
                    if not page.locator(".reasons").count():
                        page.locator(".option").first.click()
                    page.locator("#part-read figure").wait_for()
                elif name=="comparison":
                    page.locator("[data-compare]").click()
                    page.locator("#part-variant details summary").click()
                elif name=="collection":
                    page.locator("[data-open-filters]").wait_for()
                elif name in ("reset","restart"):
                    page.locator("[data-reset-quiz]").click()
                    page.locator("#resetQuiz").wait_for()
                elif name=="filters":
                    page.locator("[data-open-filters]").click()
                    page.locator("#filters form").wait_for()
                elif name=="exam":
                    page.locator("[data-quiz=exam]").click()
                    page.locator(".taking .option").first.click()
                elif name in ("map","review"):
                    page.locator(".jump-button").click()
                    page.locator(".map-cell").first.wait_for()
                elif name=="submit":
                    page.locator("[data-quiz=submit]").click()
                elif name=="results":
                    page.locator("[data-quiz=confirm]").click()
                    page.locator(".quiz-score").wait_for()
                elif name=="sum":
                    page.locator(".explanation [data-glossary]").click()
                    page.locator("#word-search").fill("∑")
                    page.locator(".word-list [data-term=sum]").click()
                    page.locator("#last-day").press("ArrowLeft")
                    page.locator("#lookup .drawing").first.wait_for()
                elif name=="glossary":
                    page.locator(".explanation [data-glossary]").click()
                    page.locator("#word-search").fill("dao ham")
                    page.locator(".word-list [data-term=partial]").wait_for()
                elif name=="lookup":
                    page.locator('[data-current="3.17"]').wait_for()
                    if not page.locator(".reasons").count():
                        page.locator(".option").first.click()
                    page.locator(".explanation .term").first.click()
                    page.locator('#lookup [data-view="2"]').click()
                    page.locator("#lookup .experiment").wait_for()
                else:
                    page.locator("#practice-eval-tl2 .solution > summary").click()
                    page.locator("#practice-eval-tl2 .copy").wait_for()
                result=page.evaluate("""async()=>{const r=await axe.run(document,{runOnly:{type:'tag',
                values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}});
                return r.violations.map(v=>({rule:v.id, nodes:v.nodes.slice(0,4).map(n=>[n.target,n.failureSummary])}));}""")
                if result:violations.append([width,mode,name,result])
                count+=1
                if name in ("search","slides","reset","restart","filters","map","review","lookup","glossary","sum"): page.keyboard.press("Escape")
                if name=="review": page.locator("[data-quiz=leave]").click()
    browser.close()
if violations:raise SystemExit(json.dumps(violations,ensure_ascii=False,indent=1))
print("PASS axe-core text contrast, semantics and accessible names in",count,"rendered states")
