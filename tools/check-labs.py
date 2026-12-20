"""Check every lab and optionally collect contact sheets for visual review."""
import argparse
import math
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
url = (root / "index.html").as_uri()
ap = argparse.ArgumentParser()
ap.add_argument("--browser",default=os.environ.get("BROWSER_PATH"))
ap.add_argument("--screenshots", type=Path)
args=ap.parse_args()
edge=Path(os.environ.get("PROGRAMFILES(X86)",""))/"Microsoft/Edge/Application/msedge.exe"
errors=[]
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=args.browser or (str(edge) if edge.is_file() else None))
    ctx=browser.new_context(offline=True,reduced_motion="reduce")
    page=ctx.new_page()
    page.on("pageerror",lambda e:errors.append(str(e)))
    page.goto(url+"#/trac-nghiem")
    page.locator("#filters").wait_for()
    topics=page.evaluate("CHAPTERS.flatMap(c=>COURSE[c.id].theory.map(s=>[c.id,s.id]))")
    assert len(topics)==43
    for width,theme in ((375,"dark"),(1440,"light")):
        page.set_viewport_size({"width":width,"height":860})
        page.evaluate("m=>{state.theme=m;theme()}",theme)
        checks=0
        samples=[]
        for ch,topic in topics:
            page.evaluate("h=>location.hash=h",f"#/chuong/{ch}/ly-thuyet/{topic}")
            page.locator(f".lesson#{topic} .experiment").wait_for()
            page.evaluate("document.fonts.ready")
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),topic
            assert page.locator(".start .drawing").count()>=1,topic
            samples.append(page.evaluate("""() => {
                const figures=[...document.querySelectorAll('.start .drawing,.experiment .sim-svg-wrap')];
                return figures.map(e=>e.outerHTML).join('')
            }"""))
            result=page.evaluate("""() => {
              const lab=document.querySelector('.experiment');
              const verify=()=>{
                if(/NaN|Infinity|undefined/.test(lab.innerHTML))throw Error(lab.innerText);
                if(lab.querySelectorAll('input:not([aria-label])').length)
                  for(const el of lab.querySelectorAll('input:not([aria-label])'))if(!el.labels.length)throw Error(el.id);
              };
              verify();
              let n=0;
              for(const range of lab.querySelectorAll('input[type=range]')){
                const was=range.value;
                for(const value of [range.min,range.max,was]){
                  range.value=value; range.dispatchEvent(new Event('input')); verify(); n++;
                }
              }
              lab.parentElement.lastElementChild.click();
              verify();
              return n;
            }""")
            checks+=result
            if topic=="phat":
                for kind in ("L1","L2"):
                    page.locator("#m"+kind).click()
                    for lam in (.2,.8,1,2.2):
                        page.locator("#sLam").evaluate("(s,v)=>{s.value=v;s.dispatchEvent(new Event('input'))}",lam)
                        x,y=[max(0,a-lam) if kind=="L1" else a/(1+2*lam) for a in (.8,2.4)]
                        point=page.locator('#gPhat circle[r="6"]')
                        assert math.isclose(float(point.get_attribute("cx")),220+x*30)
                        assert math.isclose(float(point.get_attribute("cy")),224-y*30)
                        assert all(f"{v:.2f}" in page.locator("#stPhat").inner_text() for v in (x,y))
            if topic=="pca-co-so":
                page.locator("#bCenter").click()
                for slope in (-1,-.5,0,.5,1):
                    page.locator("#sCov").evaluate("(el,v)=>{el.value=v;el.dispatchEvent(new Event('input'))}",slope)
                    pts=page.locator('#gPca1 circle[r="6.5"]').evaluate_all(
                        "dots=>dots.map(d=>[(d.cx.baseVal.value-240)/30,(120-d.cy.baseVal.value)/30])")
                    covariance=sum(x*y for x,y in pts)/len(pts)
                    assert math.isclose(covariance,1.225*slope,abs_tol=1e-6)
                    assert abs(covariance-float(page.locator("#stPca1").inner_text().split()[-1]))<.000501
            if topic=="pca-chieu":
                pts=[(-2,-1.6),(-1,-1.1),(1,1.1),(2,1.6)]
                for angle in (-90,-45,0,40,45,90):
                    page.locator("#sAng").evaluate("(el,v)=>{el.value=v;el.dispatchEvent(new Event('input'))}",angle)
                    r=math.radians(angle)
                    expected=sum((x*math.cos(r)+y*math.sin(r))**2 for x,y in pts)/4
                    total=sum(x*x+y*y for x,y in pts)/4
                    stats=page.locator("#stPca3").inner_text().splitlines()[1::2]
                    assert len(stats)==3 and all(abs(float(x)-v)<.000501 for x,v in zip(stats,[expected,total-expected,total]))
            if topic=="vector":
                page.locator("#vx1").evaluate("s=>{s.value=0;s.dispatchEvent(new Event('input'))}")
                page.locator("#vx2").evaluate("s=>{s.value=0;s.dispatchEvent(new Event('input'))}")
                assert "Không xác định" in page.locator("#stVec").inner_text()
            if topic=="khop":
                for degree,fn in enumerate([lambda x:3.8,lambda x:5.8-x*x,
                                             lambda x:7-43*x*x/12+7*x**4/12],1):
                    page.locator("#sDeg").evaluate("(el,v)=>{el.value=v;el.dispatchEvent(new Event('input'))}",degree)
                    actual=page.locator("#stKhop").inner_text()
                    train=list(zip(range(-2,3),[2,4,7,4,2]))
                    val=[(x,5.8-x*x) for x in (-1.5,-.5,.5,1.5)]
                    for points,value in zip((train,val), actual.splitlines()[3::2]):
                        mse=sum((y-fn(x))**2 for x,y in points)/len(points)
                        assert abs(float(value)-mse)<=.00050001,(degree,actual,mse)
            if topic=="kmeans":
                for k in (0,1):
                    page.locator(f"#bKmSet button[data-si='{k}']").click()
                    costs=[]
                    for _ in range(5):
                        costs.append(float(page.locator("#stKm").inner_text().split()[-1]))
                        page.locator("#bKmNext").click()
                    assert all(a>=b for a,b in zip(costs,costs[1:])),costs
                    assert math.isclose(costs[-1],(40,46)[k]/3,abs_tol=.001),costs
            assert not errors,(topic,errors)
        print("PASS",width,theme,len(samples),"labs and drawings,",checks,"range events, reset, regression and clustering",flush=True)
        if args.screenshots:
            args.screenshots.mkdir(parents=True,exist_ok=True)
            sheet=ctx.new_page()
            sheet.goto(url)
            sheet.set_viewport_size({"width":1680,"height":950})
            sheet.add_style_tag(content="""body{display:block!important;background:var(--surface)}
                #gallery{display:grid;grid-template-columns:repeat(3,1fr);align-items:start;gap:8px}
                article{min-width:0;padding:4px} .drawing{margin:3px 0}
                .drawing figcaption,.sim-svg-wrap::after{display:none}""")
            for offset in range(0,len(samples),12):
                sheet.evaluate("""([samples,theme])=>{
                  document.documentElement.dataset.theme=theme;
                  document.body.innerHTML='<div id="gallery">'+samples.map(([t,h])=>'<article>'+t+h+'</article>').join('')+'</div>';
                }""",[[[topics[i][1],samples[i]] for i in range(offset,min(offset+12,len(samples)))],theme])
                sheet.evaluate("document.fonts.ready")
                sheet.locator("#gallery").screenshot(path=str(args.screenshots/f"{width}-{offset}.png"))
            sheet.close()
    browser.close()
