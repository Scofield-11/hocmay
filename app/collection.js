function errorsByTopic(questions) {
  const grouped=new Map();
  for(const q of questions){
    const errors=(state.attempts[q.id]||[]).filter(l=>!q.accept.includes(l));
    if(!errors.length)continue;
    if(!grouped.has(q.topic))grouped.set(q.topic,[]);
    grouped.get(q.topic).push({q,errors});
  }
  const rows=[];
  for(const [topic,entries] of grouped){
    const count=entries.reduce((sum,x)=>sum+x.errors.length,0);
    if(count<2)continue;
    const ch=entries[0].q.chapter;
    rows.push(`<p><a href="${route(ch,'ly-thuyet',topic)}">${esc(sectionOf(ch,topic).title)}</a> · ${count} lượt chọn sai</p>
      ${entries.map(({q,errors})=>`<a class="soft" href="${quizUrl(ch,q.id)}">${esc(q.label)} · ${errors.join(", ")}</a>`).join(" ")}`);
  }
  if (!rows.length) return "";
  return `<details class="past"><summary>Những chỗ nhầm lặp lại (${rows.length})</summary>${rows.join("")}</details>`;
}
function questionFilter(q,mode) {
  const answer=state.answers[q.id];
  switch(mode){
    case "wrong":return answer?.choice && !answer.correct;
    case "flag":return state.flags[q.id];
    case "unsure":return state.confidence[q.id]==="unsure";
    case "new":return !answer?.choice;
    default:return true;
  }
}

const QUIZ_MODES = {all:"Tất cả", wrong:"Câu sai", flag:"Đã đánh dấu", unsure:"Chưa chắc", new:"Chưa làm"};

function filterControls(pool) {
  const pick = (v,label,current) =>
    `<option value="${attr(v)}" ${current===v?"selected":""}>${esc(label)}</option>`;
  const active = pool.ch?.length || pool.topic || (pool.mode && pool.mode!=="all");
  return `<div id="filters">
    <button class="soft" aria-haspopup="dialog" data-open-filters>${svg("sliders-horizontal")}${active?"Đổi bộ lọc":"Bộ lọc"}</button>
    <dialog class="quiz-dialog" aria-labelledby="filterTitle">
      ${dialogHeading("filterTitle","Lọc câu hỏi")}
      <form>
        <fieldset><legend>Chương <span>· Để trống để chọn toàn môn</span></legend>
          ${CHAPTERS.map(c=>`<label><input type="checkbox" name="ch" value="${c.id}" ${pool.ch?.includes(c.id)?"checked":""}>${c.num} · ${esc(c.short)}</label>`).join("")}
        </fieldset>
        <div class="filter-fields">
          <label>Chủ đề<select name="topic"><option value="">Mọi chủ đề</option>
            ${CHAPTERS.flatMap(c=>COURSE[c.id].theory.map(s=>pick(s.id,c.num+" · "+s.title,pool.topic))).join("")}
          </select></label>
          <label>Nhóm câu<select name="mode">${Object.entries(QUIZ_MODES).map(([v,l])=>pick(v,l,pool.mode)).join("")}</select></label>
        </div>
        <div class="filter-preview"><output></output><button type="button" id="clearFilter">Đặt lại</button></div>
        <div class="dialog-actions"><button class="soft" value="exam">Thi thử</button>
          <button class="primary" value="study">Học từng câu</button></div>
      </form>
    </dialog></div>`;
}

function wireFilters(questions) {
  const form = main.querySelector("#filters form");
  if (!form) return;
  const dialog = form.closest("dialog");
  function preview() {
    const f = new FormData(form);
    const ch = f.getAll("ch").map(Number), topic = f.get("topic"), mode = f.get("mode");
    const ids = questions.filter(q=>(!ch.length || ch.includes(q.chapter)) &&
      (!topic || q.topic===topic) && questionFilter(q, mode)).map(q=>q.id);
    form.querySelector("output").textContent = ids.length
      ? ids.length+" câu phù hợp" : "Không có câu phù hợp. Hãy đổi bộ lọc.";
    form.querySelectorAll("button[value]").forEach(b=>b.disabled=!ids.length);
    return {ids,ch,topic,mode};
  }
  main.querySelector("[data-open-filters]").onclick = () => {
    form.reset();
    preview();
    dialog.showModal();
    dialog.scrollTop=0;
  };
  form.onchange = preview;
  form.querySelector("#clearFilter").onclick = () => {
    form.querySelectorAll("input").forEach(x=>x.checked=false);
    form.topic.value="";
    form.mode.value="all";
    preview();
  };
  form.onsubmit = e => {
    e.preventDefault();
    const pool = preview();
    if (!pool.ids.length) return;
    const {ids,mode} = pool;
    state.pool=pool;
    if (e.submitter?.value==="exam") state.exams[0]={kind:"Thi thử",ids,picks:{},submitted:false};
    else if (mode!=="all") pool.remaining=Object.fromEntries(ids.map(id=>[id,true]));
    dialog.close();
    save();
    const hash=quizUrl(0,ids[0]);
    if (location.hash===hash) render();
    else location.hash=hash;
  };
}

async function allQuiz(requested,token,move) {
  await Promise.all(CHAPTERS.flatMap(c=>[loadStudy(c.id),loadPart(c.id,"quiz")]));
  if (token!==revision) return;
  const questions=CHAPTERS.flatMap(c=>COURSE[c.id].quiz.map(q=>({...q,chapter:c.id})));
  const exam=state.exams[0];
  const list=activeRun(0,requested)?.ids || state.pool.ids;
  const useList=list && (!requested || list.includes(requested));
  const subset=useList ? questions.filter(q=>list.includes(q.id)) : questions;
  document.title="Trắc nghiệm toàn môn · Học máy";
  state.last=location.hash;
  save();
  main.innerHTML=quizPanel(0,subset,requested,exam?"":filterControls(useList?state.pool:{}))+
    (exam?"":errorsByTopic(questions));
  wireFilters(questions);
  wireQuiz(0,subset);
  if (move) focusQuestion(requested);
}

function focusQuestion(requested) {
  const target=main.querySelector(requested?".question":"h1");
  target?.focus({preventScroll:true});
  scrollTo(0,0);
}
