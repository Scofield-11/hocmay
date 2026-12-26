// Read the same lesson, examples and live experiments in three contexts.
const parts = ["cau-chuyen", "cong-thuc", "thu-nghiem", "tinh-tay", "van-dap"];
const lookup = document.getElementById("lookup");
// A nonempty search field would otherwise consume Esc to clear its value.
lookup.addEventListener("keydown",event=>{
  if(event.key!=="Escape" || event.isComposing)return;
  event.preventDefault();
  event.stopPropagation();
  lookup.close();
});
const glossaryButton = '<button type="button" class="soft" data-glossary>Tra ký hiệu và thuật ngữ</button>';
const deepLink = (ch, id, i) => route(ch, "ly-thuyet", id) + "/" + parts[i];
const sectionOf = (ch, id) => COURSE[ch].theory.find(s => s.id === id);
function loadStudy(ch) {
  return Promise.all([...([5,7].includes(ch)?[script("app/book.js"),...(ch===5?[script("app/logistic.js")]:[])]:[]),loadPart(ch,"theory"),loadPart(ch,"guide"),
    script(`app/explain-${ch < 5 ? "14" : "58"}.js`), script("app/explainer.js"), script("content/terms.js"), script("app/diagrams.js")]);
}
function reading(ch,s,i) {
  const content = explainPage(s,i).replace('id="simMount"',`data-lab="${s.id}"`);
  return `<section class="reading" id="${parts[i]}" tabindex="-1"><h3>${i+1}. ${SLIDE_TITLES[i]}</h3>${content}</section>`;
}
function intro(ch,s) {
  const g = COURSE[ch].guide.lessons[s.id];
  return `<nav class="steps" aria-label="Trong mục này">${parts.map((_,i)=>`<a href="${deepLink(ch,s.id,i)}">${SLIDE_TITLES[i]}</a>`).join("")}<a href="${route(ch,"ly-thuyet",s.id)}/luyen">Luyện tập</a></nav>
    ${glossaryButton}
    <div class="start"><b>Thử đoán trước</b><p>${rich(g[0])}</p>${drawing(s.id)}<p>${rich(g[1])}</p></div>
    ${reading(ch,s,0)}`;
}
function vivaQuestion(ch,id){
  const [question,answer]=COURSE[ch].guide.viva[id];
  return `<p><strong>Thầy hỏi thêm</strong> · ${rich(question)}</p>
    <details class="hint"><summary>Thử trả lời thành lời</summary><p>${rich(answer)}</p></details>`;
}
function studySources(ch,s){
  const links=s.slides.map(([file,a,b])=>sourceLink(file,a,
    SOURCES[file].replace(/\.pdf$/i,"")+" · tr. "+a+(a===b?"":"–"+b)));
  if(!links.length){
    const pages=new Set(COURSE[ch].quiz.filter(q=>q.topic===s.id&&q.page).map(q=>q.page));
    pages.forEach(p=>links.push(sourceLink(0,p,"Sách bài tập · tr. "+p)));
  }
  return links.length?`<div class="steps">${links.join("")}</div>`:"";
}
function practiceLinks(ch,s) {
  const g = COURSE[ch].guide.lessons[s.id];
  return `<div id="luyen" tabindex="-1"><h3>Thử giải thích lại</h3>
    <p>${rich(g[2])}</p><details class="hint"><summary>Kiểm tra lập luận</summary>${rich(g[3])}</details>
    ${vivaQuestion(ch,s.id)}
    <div class="steps">${g[4].map(id=>`<a href="${route(ch,'thuc-hanh',id)}">${esc(COURSE[ch].practice.find(p=>p.id===id).title)}</a>`).join("")}</div></div>`;
}
// A lesson and its preview can both display the same experiment.
// Keep simulator selectors local while giving every label a unique target.
function labScope(container) {
  const dialog=container.closest("dialog");
  if(!dialog)return container;
  const prefix=dialog.id+"-";
  const scope=selector=>selector.replace(/#([\w-]+)/g, "#"+prefix+"$1");
  return {
    set innerHTML(html){
      container.innerHTML=html.replace(/ (id|for)="/g," $1=\""+prefix);
    },
    querySelector:selector=>container.querySelector(scope(selector)),
    querySelectorAll:selector=>container.querySelectorAll(scope(selector))
  };
}
function enableZoom(root){
  root.querySelectorAll(".drawing:has(>svg), .lr-practice .drawing:has(>img), .sim-svg-wrap").forEach(region=>{
    if(region.querySelector(".zoom-plot")||region.previousElementSibling?.classList.contains("plot-controls"))return;
    const button=document.createElement("button");
    button.type="button";
    button.className="soft zoom-plot";
    button.setAttribute("aria-expanded","false");
    button.textContent="Phóng to hình";
    button.onclick=()=>{
      const expanded=region.classList.toggle("expanded");
      region.scrollLeft=0;
      button.setAttribute("aria-expanded",String(expanded));
      button.textContent=expanded?"Thu vừa khung":"Phóng to hình";
    };
    // The simulator redraws the inside of its graph on every input.
    if(region.matches(".sim-svg-wrap")){
      const wrap=document.createElement("div");
      wrap.className="plot-controls";
      region.before(wrap);
      wrap.append(button);
    }else region.prepend(button);
  });
}
function mountLab(el,id) {
  el.innerHTML = `<strong>Hãy đoán trước khi kéo</strong><div class="experiment"></div><button type="button" class="soft">Đặt lại mô phỏng</button>`;
  const inner=el.querySelector(".experiment");
  const restart=()=>{
    SIMULATORS[id](labScope(inner));
    enableZoom(inner);
    inner.querySelectorAll("input,select").forEach(field=>{
      const label = field.closest(".sim-ctrl")?.querySelector("label");
      if(label) label.htmlFor=field.id;
      if(!field.labels?.length) field.setAttribute("aria-label",label?.textContent || window.EXPLAINERS[id].simTitle || "Tham số");
    });
    inner.querySelectorAll(".sim-svg-wrap").forEach(region=>{
      region.tabIndex=0;
      region.setAttribute("role","region");
      region.setAttribute("aria-label","Hình mô phỏng, cuộn ngang khi phóng to");
    });
  };
  el.lastElementChild.onclick=restart;
  restart();
}
function studyBindings(root) {
  root.querySelectorAll(".anat-formula, .step-calc, .reasons li, .math-block, .first-why, #part-read>p, #part-variant>p, #part-calc>p, .practice-body li").forEach(addMathHelp);
  root.querySelectorAll("[data-lab]").forEach(el=>mountLab(el,el.dataset.lab));
  root.querySelectorAll("[data-mail]").forEach(mailExperiment);
  enableZoom(root);
  root.querySelectorAll(".reading, .answer-part, .start, .practice-body, #luyen, .lesson>.extra, .explanation .first-why").forEach(section=>{
    section.querySelectorAll("p,li:not(.reasons li),.step-body h5,figcaption").forEach(linkTerms);
  });
  root.querySelectorAll(".lesson>p, .trap-list dd").forEach(linkTerms);
  root.querySelectorAll(".step-calc,.katex-display").forEach(el=>{
    if(!el.closest(".math-block,button,.option") && el.scrollWidth>el.clientWidth){
      el.setAttribute("tabindex","0");
      el.setAttribute("role","region");
      el.setAttribute("aria-label","Phép tính có thể cuộn ngang");
    }
  });
}
function addMathHelp(el) {
  if(el.closest("button,.option") || el.closest(".anat-formula")!==null && !el.matches(".anat-formula"))return;
  const expression=[...el.querySelectorAll("annotation")].map(n=>n.textContent).join(" ");
  const raw=expression+" "+el.textContent;
  const found=[
    ["sum","∑",/\\sum|∑|Σ/],["mean","1/n",/\\frac\{1\}\{[Nn]\}|1\/[nN]\b/],
    ["idx","xᵢ",/_[{]?[ij]|ᵢ/],["mult","∏",/\\prod|∏/],["norm","‖w‖",/\\\||‖/],
    ["matrix","ᵀ",/\\top|\^\{?T|ᵀ/],["gd","∇",/\\nabla|∇/],["partial","∂",/\\partial|∂/],
    ["log","log",/\\(?:ln|log)|\blog₂/],["exp","eˣ",/\\exp|e\^/],
    ["abs","|x|",/\\lvert|(?<![|\\])\|[−-]?[a-zA-Z0-9₁₂ᵢ]+\|(?!\|)/],["root","√",/\\sqrt|√/],
    ["arg","arg min",/arg\s*(?:\\)?min/],["given","P(A|B)",/\\mid|P\([^)]*\|/]
  ].filter(([, , re])=>re.test(raw));
  if(!found.length)return;
  const group=document.createElement("div");
  group.className="math-help";
  group.innerHTML="Cách đọc "+found.slice(0,5).map(([k,t])=>termButton(k,t)).join(" ");
  if(el.matches("li"))el.append(group);
  else el.after(group);
}
function termButton(id,word) {
  return `<button type="button" class="term" data-term="${attr(id)}">${esc(word)}</button>`;
}
let termRegex, dictionary;
function linkTerms(el) {
  if(el.closest("button,svg, .katex, .sim-box, .option") || el.querySelector(".term")) return;
  if(!dictionary) {
    dictionary=new Map();
    for(const [id,t] of Object.entries(TERMS))
      for(const word of t[0].split("|")) dictionary.set(word.toLowerCase(),id);
    const alternatives=[...dictionary.keys()].sort((a,b)=>b.length-a.length)
      .map(w=>w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"));
    termRegex=new RegExp(`(?<![\\p{L}\\d])(${alternatives.join("|")})(?![\\p{L}\\d])`,"iu");
  }
  // Never edit math markup or build a link inside another control.
  const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
  let n;
  while((n=walker.nextNode())){
    if(n.parentElement.closest("a,button,.katex,svg,code")) continue;
    const m=n.data.match(termRegex);
    if(!m || m[0]==="Σ" || (m[0].toLowerCase()==="em" && m[0]!=="EM"))continue;
    const match=n.splitText(m.index);
    match.splitText(m[0].length);
    const button=document.createElement("button");
    button.type="button";button.className="term";
    button.dataset.term=dictionary.get(m[0].toLowerCase());
    button.textContent=m[0];match.replaceWith(button);
    return;
  }
}
let studying=null, lookupVersion=0, lookupOrigin=null;
function glossary(opener){
  ++lookupVersion;
  lookupOrigin=opener;
  lookup.innerHTML=`<div class="dialog-head"><label for="word-search">Tra ký hiệu và thuật ngữ</label>
    <button class="icon" aria-label="Đóng tra cứu">${svg("x")}</button></div>
    <div class="look-content"><input type="search" id="word-search" placeholder="Thử ∑, dao ham, gradient…" autocomplete="off">
    <p role="status"></p><div class="word-list"></div></div>`;
  lookup.querySelector("button").onclick=()=>lookup.close();
  lookup.onclose=()=>{if(opener.isConnected)opener.focus({preventScroll:true})};
  const input=lookup.querySelector("input");
  const entries=Object.entries(TERMS).map(([key,[aliases]])=>[key,aliases.split("|")]);
  function update(){
    const query=normalize(input.value.replaceAll("Σ","∑").replaceAll("|","∣"));
    const hits=entries.map(([key,aliases])=>{
      const word=aliases.find(a=>normalize(a)===query) || aliases.find(a=>normalize(a).includes(query));
      return word && [key,word,aliases[0]];
    }).filter(Boolean).sort((a,b)=>Number(normalize(b[1])===query)-Number(normalize(a[1])===query)
      || a[1].localeCompare(b[1],"vi"));
    lookup.querySelector('[role="status"]').textContent=hits.length
      ? hits.length+" mục · Chọn một mục để xem ví dụ ngay tại đây."
      : "Chưa tìm thấy. Thử một từ ngắn hơn hoặc bỏ dấu.";
    lookup.querySelector(".word-list").innerHTML=hits.map(([key,word,name])=>
      termButton(key,word===name?name:word+" · "+name)).join("");
  }
  input.oninput=update;
  update();
  lookup.showModal();
  lookup.scrollTop=0;
  input.focus();
}
// Show what each index selects before introducing the chapter's own example.
function ticketSum(root){
  const sold=[2,5,8];
  root.innerHTML=`<div class="ticket-demo">
    <strong>Hãy đoán trước khi kéo</strong>
    <p>Nếu chỉ cộng đến ngày thứ hai thì phải bỏ số nào?</p>
    <label for="last-day">Cộng từ ngày 1 đến ngày <b></b></label>
    <input id="last-day" type="range" min="1" max="${sold.length}" step="1" value="${sold.length}">
    <ol>${sold.map((v,i)=>`<li>Ngày ${i+1}<br><b>${v} vé</b><br><span></span></li>`).join("")}</ol>
    <div class="sum-total" aria-live="polite" aria-atomic="true"></div>
    <button class="soft" type="button">Đặt lại mô phỏng</button></div>`;
  const range=root.querySelector("input");
  function update(){
    const last=Number(range.value);
    const values=sold.slice(0,last);
    const total=values.reduce((a,b)=>a+b,0);
    root.querySelector("label b").textContent=last;
    range.setAttribute("aria-valuetext","ngày "+last);
    root.querySelectorAll("li").forEach((item,i)=>{
      item.classList.toggle("counted",i<last);
      item.querySelector("span").textContent=i<last?"Cộng":"Bỏ qua";
    });
    const expansion=values.length>1?" = "+values.join(" + "):"";
    root.querySelector(".sum-total").innerHTML=math("\\sum_{i=1}^{"+last+"} x_i",false)
      +expansion+" = <b>"+total+" vé</b><p>Đọc tới x"+["₁","₂","₃"][last-1]
      +". Trung bình mỗi ngày bán "+total+" ÷ "+last+" = "+(total/last).toLocaleString("vi-VN")+" vé.</p>";
  }
  range.oninput=update;
  root.querySelector("button").onclick=()=>{range.value=range.max;update()};
  update();
}
async function explainTerm(b) {
  if(!lookup.contains(b))lookupOrigin=b;
  const opener=lookupOrigin;
  const v=++lookupVersion, [aliases,meaning,example,ch,id,page]=TERMS[b.dataset.term];
  const label=aliases.split("|")[0];
  lookup.innerHTML=`<div class="dialog-head"><h2>${esc(label)}</h2><button class="icon" aria-label="Đóng tra cứu">${svg("x")}</button></div>
    <div class="look-content"><p>${rich(meaning)}</p><p class="callout">${rich(example)}</p>
    ${["sum","mean","idx"].includes(b.dataset.term)?'<div data-sum></div>':""}
    <h3 class="word-topic"></h3>
    <div class="steps">${[1,2,3].map(i=>`<button class="soft" data-view="${i}">${SLIDE_TITLES[i]}</button>`).join("")}${glossaryButton}</div>
    <a class="soft" href="${deepLink(ch,id,page)}">Đến đoạn giảng · Chương ${ch} ${svg("arrow-right")}</a><div class="more"></div></div>`;
  lookup.querySelector("button").onclick=()=>lookup.close();
  const tickets=lookup.querySelector("[data-sum]");
  if(tickets)ticketSum(tickets);
  if(!lookup.open)lookup.showModal();
  lookup.querySelector("button").focus();
  lookup.scrollTop=0;
  lookup.onclose=()=>{if(opener.isConnected)opener.focus({preventScroll:true})};
  try { await loadStudy(ch); }
  catch {
    if (lookup.open && v===lookupVersion)
      lookup.querySelector(".more").textContent="Chưa tải được bài giảng. Kiểm tra các tệp học liệu và thử lại.";
    return;
  }
  if(!lookup.open || lookupVersion!==v)return;
  const more=lookup.querySelector(".more"),s=sectionOf(ch,id);
  lookup.querySelector(".word-topic").textContent="Áp dụng trong bài “"+s.title+"”";
  function display(i){
    more.innerHTML=explainPage(s,i).replace('id="simMount"','data-preview');
    if(i===2)mountLab(more.querySelector("[data-preview]"),id);
    if(i===1){
      const example=document.createElement("div");
      example.innerHTML=drawing(id);
      example.querySelectorAll("[data-mail]").forEach(mailExperiment);
      enableZoom(example);
      more.prepend(example);
    }
    lookup.querySelectorAll("[data-view]").forEach(x=>x.setAttribute("aria-pressed",+x.dataset.view===i));
  }
  lookup.querySelectorAll("[data-view]").forEach(x=>x.onclick=()=>display(+x.dataset.view));
  display(page);
}
// Keep the actual controls (slider values, open steps, selections) while visiting theory.
document.addEventListener("click",e=>{
  const words=e.target.closest("[data-glossary]");
  if(words){glossary(lookup.contains(words)?lookupOrigin:words);return;}
  const b=e.target.closest("[data-term]");
  if(b) { explainTerm(b); return; }
  const link=e.target.closest('a[href*="/ly-thuyet/"]');
  if(!link || e.ctrlKey || e.metaKey || e.shiftKey)return;
  const fromLookup=lookup.contains(link);
  if(lookup.open)lookup.close();
  if(main.querySelector(".question")){
    const target=main.contains(link)?link:fromLookup?lookupOrigin:returnFocus;
    studying={hash:location.hash,y:scrollY,target,children:[...main.childNodes],title:document.title};
  }
});
function restoreQuiz() {
  if(!studying || studying.hash!==location.hash)return false;
  const saved=studying; studying=null;
  main.replaceChildren(...saved.children);
  document.title=saved.title;
  state.last=saved.hash; save();
  saved.target?.focus({preventScroll:true});
  scrollTo(0,saved.y);
  return true;
}
function studyPosition(anchor) {
  if(studying && main.querySelector(".lesson")){
    const link=document.createElement("a");
    link.className="primary return-quiz";link.href=studying.hash;link.textContent="← Về câu đang làm";
    main.prepend(link);
  }
  const target=anchor && main.querySelector(".lesson") && document.getElementById(anchor);
  if(target && (parts.includes(anchor)||anchor==="luyen")){
    target.focus({preventScroll:true});target.scrollIntoView();
  }
}
