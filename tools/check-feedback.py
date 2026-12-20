"""Render every possible answer in an isolated offline page, including all distractors."""
import argparse
import os
from pathlib import Path

from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[1]
ap=argparse.ArgumentParser()
ap.add_argument("--browser",default=os.environ.get("BROWSER_PATH"))
args=ap.parse_args()
edge=Path(os.environ.get("PROGRAMFILES(X86)",""))/"Microsoft/Edge/Application/msedge.exe"
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=args.browser or (str(edge) if edge.is_file() else None))
    page=browser.new_page(offline=True,reduced_motion="reduce",viewport={"width":320,"height":720})
    errors=[]
    page.on("pageerror", lambda e:errors.append(str(e)))
    page.on("requestfailed", lambda r:errors.append(r.url))
    page.goto((root/"index.html").as_uri()+"#/trac-nghiem")
    page.locator("#filters").wait_for()
    total=[0,0,0]
    for ch in range(1,9):
        result=page.evaluate("""ch=>{
          const bank=COURSE[ch], area=document.createElement('div');
          let answered=0,rejected=0;
          const check=(ok,which)=>{if(!ok)throw new Error(which)};
          const expected=document.createElement("div");
          const matches=(el,value)=>{
            expected.innerHTML=rich(value);
            return el && el.textContent===expected.textContent;
          };
          for (const q of bank.quiz){
            const one=[q], sol=bank.guide.solutions[q.id];
            area.innerHTML=quizPanel(ch,one,q.id);
            check(!area.querySelector(".explanation,.reasons,.is-correct,.is-wrong,.term"),q.id);
            state.exams[ch]={ids:[q.id],picks:{},submitted:true};
            area.innerHTML=quizPanel(ch,one,q.id);
            check(area.querySelector(".verdict").textContent.includes("Câu bỏ trống") &&
                  matches(area.querySelector(".answer-proof"),sol.reason) &&
                  !area.querySelector(".picked,.chosen-why") &&
                  area.querySelectorAll(".reasons .take").length===q.accept.length,q.id+" blank");
            delete state.exams[ch];
            for(const [k,o] of q.options.entries()){
              const letter=LETTERS[k], accepted=q.accept.includes(letter), key=q.id+letter;
              state.answers[q.id]={choice:letter,chapter:ch,correct:accepted};
              area.innerHTML=quizPanel(ch,one,q.id);
              check(area.querySelector("input[name=choice]:checked")?.value===letter,key);
              check(area.querySelector(accepted?".question>.good":".question>.warn"),key);
              check(area.querySelectorAll(".option.is-correct").length===q.accept.length,key);
              const sections=[...area.querySelectorAll(".answer-part")];
              check(sections.length===7 && sections.filter(d=>d.open).map(d=>d.id).join()==="part-read,part-compare,part-variant",key+" sections");
              check(matches(area.querySelector("#part-variant details:not([open]) p"),bank.guide.questions[q.id][2]),key+" variant");
              check(matches(area.querySelector(".first-why .answer-proof"),sol.reason),key+" proof");
              const labels=[...area.querySelectorAll(".first-why>strong")];
              check(labels.length===q.accept.length && [...q.accept].every((l,n)=>
                matches(labels[n],l+". "+q.options[LETTERS.indexOf(l)].text)),key+" answer labels");
              check(matches(area.querySelector("#part-read .worked-answer"),sol.work),key+" work");
              const rows=[...area.querySelectorAll(".reasons li")];
              check(rows[0].dataset.letter===letter && rows.filter(li=>li.classList.contains("picked")).length===1,key+" priority");
              check(rows.slice(accepted?0:1,(accepted?0:1)+q.accept.length).every(li=>li.classList.contains("take")),key+" key order");
              check(area.querySelectorAll(".chosen-why").length===Number(!accepted),key+" opening");
              for(const [i,opt] of q.options.entries()){
                const l=LETTERS[i],ok=q.accept.includes(l),li=rows.find(r=>r.dataset.letter===l);
                const status=li.querySelector("small").textContent;
                check(status.includes("Bạn đã chọn")===(letter===l),key+l);
                check(li.classList.contains("take")===ok,key+l);
                const decision=letter===l?(ok?"Bạn đã chọn đúng":"Bạn đã chọn sai"):(ok?"Nên chọn":"Loại");
                check(status.endsWith(decision),key+l+" verdict");
                if(["5.2","5.9"].includes(q.id))check(status.startsWith(ok?"Phát biểu sai · ":"Phát biểu đúng · "),key+l);
                check(matches(li.querySelector(".option-case"),sol.cases[l]),key+l+" case");
                check(matches(li.querySelector("strong"),l+". "+opt.text),key+l+" option");
                if(!ok && letter!==l)check(matches(li.querySelector(".option-why"),sol.cues[l]),key+l+" reasoning");
              }
              if(!accepted){
                const lead=area.querySelector(".chosen-why");
                check(matches(lead.querySelector("strong"),letter+". "+o.text),key+" choice heading");
                check(matches(lead.querySelector("p"),sol.cues[letter])&&!rows[0].querySelector(".option-why"),key+" selected");
                rejected++;
              }
              check(!area.querySelector(".katex-error"),key);
              check(area.querySelector("[data-lab]")?.dataset.lab===q.topic,key);
              check(area.querySelectorAll(".reasons li").length===q.options.length,key);
              check(area.querySelector("#part-read .drawing,#part-read [data-mail],#part-base .drawing,#part-base [data-mail]"),key);
              check(!area.querySelector("#part-read [data-lab],#part-read .hint"),key);
              check(!!area.querySelector("#part-read>figure table")===!!bank.guide.checks[q.id] ||
                    !!answerFigures[q.id],key+" illustration");
              for(const a of area.querySelectorAll("a[href^='#/chuong/']")){
                const [,kind,n,tab,id,anchor]=a.hash.split('/');
                check(kind==='chuong' && +n===ch && tab==='ly-thuyet' && id===q.topic &&
                      (!anchor || parts.includes(anchor)),key+a.hash);
              }
              answered++;
            }
            delete state.answers[q.id];
          }
          return [bank.quiz.length,answered,rejected];
        }""",ch)
        total=[a+b for a,b in zip(total,result)]
        print("Chapter",ch,"questions, choices, distractors",result,flush=True)
    assert total==[200,798,597],total
    # Layout needs a connected tree with the real styles and font metrics.
    page.evaluate("document.fonts.ready")
    count=page.evaluate("""()=>{
      const all=CHAPTERS.flatMap(c=>COURSE[c.id].quiz.map(q=>({...q,chapter:c.id})));
      for(const q of all) {
        main.innerHTML=quizPanel(0,all,q.id);
        const options=main.querySelectorAll(".option");
        if (main.querySelector(".question-top").offsetHeight>48 ||
            document.documentElement.scrollWidth>innerWidth+1 ||
            [...options].some(o=>o.scrollWidth>o.clientWidth+1 || o.offsetHeight<44))
          throw Error(q.id+" prompt layout at 320px");
      }
      return all.length;
    }""")
    assert count==200
    print("PASS all 200 question headers and answer rows at 320px",flush=True)
    for width in (320,375,1440):
        page.set_viewport_size({"width":width,"height":850})
        tables=page.evaluate("""width=>{
          state.theme=width===320?"dark":"light"; theme();
          const ids=[];
          for(const {id:ch} of CHAPTERS){
            const bank=COURSE[ch];
            for(const q of bank.quiz){
              state.answers[q.id]={choice:q.key,chapter:ch,correct:true};
              main.innerHTML=quizPanel(ch,[q],q.id);
              wireQuiz(ch,[q]);
              const body=main.querySelector(".explanation");
              if(document.documentElement.scrollWidth>innerWidth+1 || !body.querySelector(".worked-answer").checkVisibility()
                || body.querySelector(".option-case").closest("details:not([open])")
                || body.querySelector("#part-variant .hint p").checkVisibility()
                || [...body.querySelectorAll(".reasons li,.first-why,.worked-answer")].some(el=>el.scrollWidth>el.clientWidth+1))
                throw Error(q.id+" solution layout at "+width);
              delete state.answers[q.id];
              if(!bank.guide.checks[q.id])continue;
              const table=main.querySelector("#part-read>figure table");
              const wrap=table?.closest("figure");
              if(!table?.checkVisibility() || table.rows.length!==bank.guide.checks[q.id][2].length+1 ||
                 wrap.tabIndex<0 || document.documentElement.scrollWidth>innerWidth+1)
                 throw Error(q.id+" layout at "+width);
              if(wrap.scrollWidth>wrap.clientWidth+1){
                wrap.scrollLeft=wrap.scrollWidth;
                if(table.getBoundingClientRect().right > wrap.getBoundingClientRect().right+1)
                  throw Error(q.id+" inaccessible last column");
              }
              ids.push(q.id);
            }
          }
          return ids;
        }""",width)
        assert len(tables)==len(set(tables))==61,tables
        print("PASS",width,"200 explanations and",len(tables),"worked tables on the live page",flush=True)
    page.set_viewport_size({"width":320,"height":720})
    wrong=page.evaluate("""()=>{
      let count=0;
      for(const {id:ch} of CHAPTERS){
        for(const q of COURSE[ch].quiz){
          for(const choice of Object.keys(COURSE[ch].guide.solutions[q.id].cues)){
            state.answers[q.id]={choice,chapter:ch,correct:false};
            main.innerHTML=quizPanel(ch,[q],q.id);
            wireQuiz(ch,[q]);
            const lead=main.querySelector(".chosen-why");
            if(!lead?.checkVisibility() || lead.scrollWidth>lead.clientWidth+1 ||
               document.documentElement.scrollWidth>innerWidth+1)throw Error(q.id+choice+" wrong choice layout");
            count++;
          }
          delete state.answers[q.id];
        }
      }
      return count;
    }""")
    assert wrong==597,wrong
    print("PASS",wrong,"wrong answer openings at 320px",flush=True)
    assert not errors,errors
    print("PASS",browser.version,total)
    browser.close()
