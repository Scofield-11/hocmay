const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const {loadCourse,read,root}=require("./course.cjs");
const katex=require("../vendor/katex/katex.min.js");
const {bank,terms,ex}=loadCourse();
const topics=new Set(),words=new Set(),prompts=new Set();
const labs=read("app/explainer.js");
const drawings=read("app/diagrams.js");
let count=0;
const ctx=vm.createContext({attr:v=>v,sourceLink:()=>""});
new vm.Script(drawings).runInContext(ctx);
const article=read("docs/prompt-nang-cap-hoc-may.md").replaceAll("\r","");
const skill=read(".codex/skills/hoc-may-de-hieu/SKILL.md").replaceAll("\r","");
assert.equal(skill.trim(),article.split("````markdown\n")[1].split("\n````")[0].trim());
const keys=new Map(Object.values(bank).flatMap(b=>b.quiz).filter(q=>q.page).map(q=>[q.id,q.key]));
const questionIds=new Set(Object.values(bank).flatMap(b=>b.quiz.map(q=>q.id)));
const expectedImages=new Set();
for(const chapter of Object.values(bank)){
  for(const [file,notes] of Object.entries(chapter.slides)){
    notes.forEach((_,i)=>expectedImages.add(file.padStart(2,"0")+"/"+(i+1)+".webp"));
  }
}
const imageDir=path.join(root,"assets","slides");
const actualImages=fs.readdirSync(imageDir,{recursive:true})
  .filter(file=>/\.(webp|png|jpe?g|svg)$/i.test(file)).map(file=>file.split(path.sep).join("/"));
assert.deepEqual(new Set(actualImages),expectedImages,"Missing or orphaned slide images");
const shell=read("app/shell.js");
for(const file of fs.readdirSync(path.join(root,"assets/figures")))
  assert.ok(shell.includes("assets/figures/"+file),file);
let checkedLinks=0;
for(const doc of ["AGENTS.md","README.md","docs/kiem-toan.md","docs/tien-do-nang-cap-hoc-may.md"]){
  for(const [,href] of read(doc).matchAll(/\]\(([^)]+)\)/g)){
    if(/^https?:/.test(href)) continue;
    const [file,hash]=href.split("#");
    assert.ok(fs.existsSync(path.resolve(root,path.dirname(doc),decodeURIComponent(file))),href);
    if(hash && file.endsWith("index.html")){
      const [,type,n,tab,id,anchor]=hash.split("/");
      if(type==="trac-nghiem")assert.ok(!n || questionIds.has(n),href);
      else {
        assert.equal(type,"chuong",href);
        const data=bank[n]?.[{"ly-thuyet":"theory","trac-nghiem":"quiz","thuc-hanh":"practice"}[tab]];
        assert.ok(data && (!id || data.some(s=>s.id===id)),href);
        assert.ok(!anchor || ["cau-chuyen","cong-thuc","thu-nghiem","tinh-tay","van-dap","luyen"].includes(anchor),href);
      }
    }
    checkedLinks++;
  }
}
console.log("PASS",checkedLinks,"local documentation links and",expectedImages.size,"matched slides");
const matched=new Set(), proofs=new Set(), calculations=new Set(), cases=new Set(), cues=new Set();
let references=0;
for(const file of fs.readdirSync(path.join(root,"them")).filter(f=>f.endsWith(".md"))){
  const source=read("them/"+file).replaceAll("*","");
  for(const [,id,key] of source.matchAll(/\|\s*(?:BT )?([1-8]\.\d+)\s*\|\s*([A-D])\b/g)){
    assert.equal(keys.get(id),key,file+" "+id);
    matched.add(id);
    references++;
  }
}
assert.equal(matched.size,170);
console.log("PASS skill text and",references,"source answer references for",matched.size,"questions");
let totalSvg=0,totalTables=0,totalChecks=0,totalChoices=0,totalRejected=0;
function formula(t){
  assert.ok(t && !/[\x00-\x1F]/.test(t),t);
  katex.renderToString(t,{throwOnError:true,trust:false,strict:"ignore"});
  count++;
}
function inspect(value){
  if(typeof value==="string"){
    if(value.includes("$")){
      const plain=value.replace(/\$\$([\s\S]+?)\$\$|\$([^$]+)\$/g,(_,a,b)=>{formula(a||b);return ""});
      assert.ok(!plain.includes("$"),plain);
    }
  }else if(value && typeof value==="object")Object.values(value).forEach(inspect);
}
for(const [ch,{theory,guide,quiz,practice}] of Object.entries(bank)){
  assert.deepEqual(Object.keys(guide.python).sort(),practice.filter(p=>p.code).map(p=>p.id).sort());
  assert.ok(Object.values(guide.python).every(v=>v.trim()));
  assert.deepEqual(Object.keys(guide.viva).sort(),theory.map(s=>s.id).sort());
  assert.ok(Object.values(guide.viva).every(pair=>pair.length===2&&pair.every(v=>v.trim())));
  const ids=new Set(quiz.map(q=>q.id));
  assert.deepEqual(new Set(Object.keys(guide.questions)),ids);
  assert.deepEqual(new Set(Object.keys(guide.solutions)),ids,"Lời giải chương "+ch);
  inspect(guide.solutions);
  assert.deepEqual(new Set(Object.keys(guide.lessons)),new Set(theory.map(s=>s.id)));
  for(const [id,notes] of Object.entries(guide.notes)){
    assert.ok(ids.has(id),id);
    for(const l of Object.keys(notes))
      assert.ok("ABCD".slice(0,quiz.find(q=>q.id===id).options.length).includes(l),id+l);
  }
  for(const [id,[title,headers,rows,caption]] of Object.entries(guide.checks)){
    assert.ok(ids.has(id)&&title&&caption&&rows.length&&rows.every(row=>row.length===headers.length),id);
    totalChecks++;
  }
  let svg=0,tables=0;
  for(const s of theory){
    const block=ctx.drawing(s.id);
    assert.match(block,/<figure|data-mail/,s.id);
    assert.doesNotMatch(block,/undefined|NaN/,s.id);
    svg+=(block.match(/<svg /g)||[]).length;
    tables+=(block.match(/<table>/g)||[]).length;
    if(block.includes("data-mail")){
      const mock={querySelector:()=>({}),querySelectorAll:()=>[]};
      ctx.enableZoom=()=>{};
      ctx.mailExperiment(mock);
      tables+=(mock.innerHTML.match(/<table>/g)||[]).length;
      assert.match(mock.innerHTML,/18\/24 = 75%/);
    }
    assert.ok(!topics.has(s.id),s.id);
    topics.add(s.id);
    const guideItem=guide.lessons[s.id], d=ex[s.id];
    assert.ok(guideItem.length===5&&guideItem.slice(0,4).every(v=>v.trim()),s.id);
    assert.ok(guideItem[4].length&&guideItem[4].every(id=>practice.some(p=>p.id===id)),s.id);
    assert.ok(d?.visuals?.length && d.anatomy.length && (d.walkthrough||d.examples?.length) && d.summary.oral,s.id);
    d.anatomy.forEach(a=>formula(a.sym));
    assert.ok(labs.includes(s.id+"(el) {") || labs.includes(JSON.stringify(s.id)+"(el) {"), s.id);
  }
  for(const q of quiz){
    const row=guide.questions[q.id];
    const sol=guide.solutions[q.id], letters="ABCD".slice(0,q.options.length);
    assert.deepEqual(Object.keys(sol.cases).sort(),[...letters],q.id);
    assert.deepEqual(Object.keys(sol.cues).sort(),[...letters].filter(l=>!q.accept.includes(l)),q.id);
    for(const [items,body] of [[proofs,sol.reason],[calculations,sol.work]]) {
      assert.ok(body.trim() && body!==row[0] && !items.has(body),q.id);
      items.add(body);
    }
    q.options.forEach((o,k)=>{
      const letter="ABCD"[k];
      const note=guide.notes[q.id]?.[letter];
      const detail=sol.cases[letter];
      assert.ok(detail.trim()&&!cases.has(detail)&&![o.why,note,sol.reason,sol.work].includes(detail),q.id+letter);
      cases.add(detail);
      totalChoices++;
      if(!q.accept.includes(letter)){
        const cue=sol.cues[letter];
        assert.ok(cue.trim()&&!cues.has(cue)&&![o.why,note,detail,sol.reason,sol.work].includes(cue),q.id+letter);
        cues.add(cue);
        assert.ok(note?.trim()&&note!==o.why,q.id+letter);
        totalRejected++;
      }
    });
    assert.ok(row.length===3 && row.every(x=>x.trim()) && !prompts.has(row[1]),q.id);
    prompts.add(row[1]);
    assert.equal(new Set(q.options.map(o=>o.why)).size,q.options.length,q.id);
  }
  totalSvg+=svg;totalTables+=tables;
  console.log(ch,theory.length,quiz.length,quiz.reduce((n,q)=>n+q.options.length,0),theory.reduce((n,s)=>n+ex[s.id].visuals.length,0),svg,tables,Object.keys(guide.checks).length);
}
for(const [name,[aliases,definition,example,ch,id,page]] of Object.entries(terms)){
  assert.ok(definition && example && bank[ch].theory.some(s=>s.id===id) && page>=0&&page<=4,name);
  for (const a of aliases.toLowerCase().split("|")){
    assert.ok(!words.has(a),a);
    words.add(a);
  }
}
assert.deepEqual(new Set(Object.keys(ex)),topics);
for(const m of drawings.matchAll(/case "([^"]+)":/g))assert.ok(topics.has(m[1]),m[1]);
assert.deepEqual(new Set([...drawings.matchAll(/case "([^"]+)":/g)].map(m=>m[1])),topics);
for(const m of read("app/study.js").matchAll(/\["(\w+)","[^"]+",\//g))assert.ok(terms[m[1]],m[1]);
console.log("Default illustrations",totalSvg,"SVGs,",totalTables,"tables");
assert.deepEqual([totalChoices,totalRejected],[798,597]);
assert.deepEqual([proofs.size,calculations.size,cases.size,cues.size],[200,200,798,597]);
console.log("PASS",cues.size,"distinct explanations for rejected choices");
console.log("PASS",proofs.size,"distinct proofs,",calculations.size,"worked examples,",cases.size,"distinct case explanations");
console.log("PASS",totalChoices,"choices,",totalRejected,"distractors,",totalChecks,"question tables,",Object.keys(terms).length,"dictionary entries");
inspect(ex);inspect(terms);
assert.equal(prompts.size,200);
console.log("PASS",count,"explainer, solution and dictionary formulas,",words.size,"term aliases, 43 lesson guides and 200 distinct variants");
