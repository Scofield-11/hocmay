const LETTERS = "ABCD";
function quizUrl(ch, id) {
  return ch ? route(ch, "trac-nghiem", id) : "#/trac-nghiem/"+id;
}
function activeRun(ch, id) {
  const run = state.exams[ch];
  return run && (!id || run.ids.includes(id)) ? run : null;
}

function dialogHeading(id, title) {
  return `<div class="dialog-head"><h2 id="${id}">${esc(title)}</h2>
    <button class="icon" data-close aria-label="Đóng">${svg("x")}</button></div>`;
}

function quizButton(action, label, icon, style="soft") {
  return `<button class="${style}" data-quiz="${action}">${icon?svg(icon):""}${label}</button>`;
}

function quizChoice(ch,run,id) {
  if (run) return run.picks[id];
  if (!ch && state.pool.remaining?.[id]) return "";
  return state.drafts[id] ?? state.answers[id]?.choice;
}

function isGraded(ch,run,id) {
  if (run) return run.submitted;
  return Boolean(state.answers[id]?.choice && state.drafts[id]===undefined &&
    (ch || !state.pool.remaining?.[id]));
}

function quizHistory(ch) {
  const history = state.history[ch] || [];
  if (!history.length) return "";
  return `<details class="past"><summary>Kết quả các lượt đã nộp (${history.length})</summary>
    ${history.slice().reverse().map(h=>`<p>${esc(h.kind)} · ${h.right}/${h.total} đúng · ${h.total-h.right-h.blank} sai · ${h.blank} bỏ trống</p>`).join("")}
  </details>`;
}

function quizToolbar(ch,run,filters) {
  const pending = state.exams[ch];
  const title = run ? (run.submitted ? "Kết quả" : run.kind==="Làm cả chương" ? "Thi thử" : esc(run.kind))
    : (ch ? "Học từng câu" : "Trắc nghiệm toàn môn");
  const tag = ch ? "h2" : "h1";
  const note = run?.submitted ? esc(run.kind) : run ? "Bạn có thể đổi đáp án trước khi nộp."
    : (ch ? "" : "Học từng câu · ")+"Chấm ngay khi chọn";
  let actions;
  if (run) {
    actions = run.submitted
      ? quizButton("leave","Về luyện từng câu","arrow-left")
      : quizButton("leave","Thoát","arrow-left","quiet") +
        quizButton("submit","Nộp bài","list-checks","soft accent");
  } else if (pending) {
    actions = `<a class="soft accent" href="${quizUrl(ch,pending.ids[0])}">${svg("arrow-right")}Trở về ${pending.submitted?"kết quả":"lượt đang làm"}</a>`;
  } else {
    actions = filters + quizButton("exam",ch?"Làm cả chương":"Thi thử","list-checks","soft accent");
  }
  return `<div class="toolbar">
    <div><${tag} tabindex="-1">${title}</${tag}><p>${note}</p></div>
    <div class="mode-actions">
      <button class="quiet" data-reset-quiz aria-haspopup="dialog">${svg("rotate-ccw")}Luyện lại</button>
      ${actions}
    </div></div>`;
}

function resetQuizDialog(ch,bank,run) {
  const total=CHAPTERS.reduce((sum,c)=>sum+c.quiz,0);
  const local=run?"Chỉ lượt thi này":ch?"Chương "+ch:"Nhóm đang luyện";
  const scoped=run || bank.length<total;
  const description=run
    ? "Làm lại cùng đề từ câu đầu. Kết quả đã chấm ở phần học từng câu vẫn được giữ."
    : "Xóa lựa chọn của các câu này ở cả trang chương và trang toàn môn. Giữ nguyên các lượt thi.";
  return `<dialog class="quiz-dialog" id="resetQuiz" aria-labelledby="resetTitle" aria-describedby="resetEffect resetNote">
    ${dialogHeading("resetTitle","Luyện lại trắc nghiệm")}
    <form>
      ${scoped?`<fieldset><legend>Bạn muốn luyện lại phần nào?</legend>
        <label><input type="radio" name="scope" value="local" checked>${local}${bank.length===total?"":" · "+bank.length+" câu"}</label>
        <label><input type="radio" name="scope" value="all">Toàn môn · ${total} câu</label>
      </fieldset>`:""}
      <div id="resetEffect" aria-live="polite">
        ${scoped?`<p data-scope="local">${description}</p>`:""}
        <p data-scope="all" ${scoped?"hidden":""}>Xóa lựa chọn và bản nháp của cả ${total} câu, đóng mọi lượt thi và bỏ bộ lọc. Bạn sẽ trở về câu đầu tiên của toàn môn.</p>
      </div>
      <p class="muted" id="resetNote">Bạn vẫn giữ lịch sử làm bài, câu đã đánh dấu, mức hiểu và tiến độ học lý thuyết, thực hành.</p>
      <div class="dialog-actions"><button type="button" class="soft" data-close>Hủy</button>
        <button class="primary">Xác nhận luyện lại</button></div>
    </form></dialog>`;
}

function wireReset(root,ch,bank,run) {
  const dialog=root.querySelector("#resetQuiz");
  const form=dialog.querySelector("form");
  const scope=()=>form.elements.namedItem("scope")?.value || "all";
  function preview() {
    form.querySelectorAll("[data-scope]").forEach(p=>p.hidden=p.dataset.scope!==scope());
  }
  root.querySelector("[data-reset-quiz]").onclick=()=>{
    form.reset();
    preview();
    dialog.showModal();
    dialog.scrollTop=0;
  };
  form.onchange=preview;
  form.onsubmit=e=>{
    e.preventDefault();
    const all=scope()==="all";
    dialog.close();
    if (all) {
      // Clear live selections only. Attempts and submitted summaries are historical.
      state.answers={};
      state.drafts={};
      state.exams={};
      state.pool={};
    } else if (run) {
      run.picks={};
      run.submitted=false;
    } else {
      for (const {id} of bank) {
        delete state.answers[id];
        delete state.drafts[id];
        if (state.pool.remaining) delete state.pool.remaining[id];
      }
    }
    save();
    // A direct link can lead outside a saved exam. Keep that exam separate.
    const first=run ? bank[0] : bank.find(q=>!activeRun(ch,q.id));
    const hash=all?"#/trac-nghiem":quizUrl(ch,first.id);
    if (location.hash===hash) render();
    else location.hash=hash;
  };
}

function quizResult(run,bank) {
  if (!run?.submitted) return "";
  const right = bank.filter(q=>q.accept.includes(run.picks[q.id] || "!")).length;
  const blank = bank.filter(q=>!run.picks[q.id]).length;
  return `<div class="callout quiz-score" tabindex="-1" role="status">
    <strong>${right}/${bank.length}</strong>
    <span>${right} đúng · ${bank.length-right-blank} sai · ${blank} bỏ trống</span>
    <button class="quiet" data-map>${svg("layout-grid")}Xem từng câu</button></div>`;
}

function quizOption(o,letter,q,reveal,choice) {
  const selected = choice===letter;
  const correct = reveal && q.accept.includes(letter);
  const status = correct ? "is-correct" : selected ? (reveal ? "is-wrong" : "chosen") : "";
  return `<label class="option ${status}">
    <input type="radio" name="choice" value="${letter}" ${selected?"checked":""} ${reveal?"disabled":""}>
    <span class="letter">${letter}</span><span class="answer-text">${rich(o.text)}</span>
    ${correct ? svg("circle-check","Đáp án được chấp nhận") : reveal && selected ? svg("circle-x","Lựa chọn sai") : ""}
    </label>`;
}

function quizVerdict(q,choice) {
  const right = q.accept.includes(choice || "!");
  const accepted = q.accept.split("").join(" hoặc ");
  const keyPage = Number(q.id.split(".")[0])<=4 ? 39 : q.id.startsWith("8.") ? 41 : 40;
  return `<div tabindex="-1" role="status" class="callout verdict ${right?"good":"warn"}">
      <strong>${svg(right?"circle-check":"circle-help")}${right?"Đúng":choice?"Sai":"Câu bỏ trống"}${choice?" · Bạn chọn "+choice:""} · Đáp án ${accepted}</strong>
      ${q.page?sourceLink(0,keyPage,"Khóa sách · "+q.key):""}
      ${q.note?"<p>"+rich(q.note)+"</p>":""}
    </div>`;
}

function quizNavigation(ch,bank,i,run,reveal) {
  const before = bank[i-1], after = bank[i+1];
  const prev = `${svg("arrow-left")}<span>Câu trước</span>`;
  const next = after
    ? `<a class="primary" href="${quizUrl(ch,after.id)}">Câu tiếp ${svg("arrow-right")}</a>`
    : run && !run.submitted ? quizButton("review","Rà soát","list-checks","primary")
    : `<button class="primary" data-map>${svg("layout-grid")}Danh sách</button>`;
  return `<nav class="quiz-dock" aria-label="Chuyển câu">
    ${before?`<a class="soft" aria-label="Câu trước" href="${quizUrl(ch,before.id)}">${prev}</a>`:`<button class="soft" aria-label="Câu trước" disabled>${prev}</button>`}
    ${reveal?`<button class="quiet" data-top>Về đề</button>`:""}
    ${next}</nav>`;
}

function questionMap(bank,i) {
  return `<dialog class="quiz-dialog" id="questionMap" aria-labelledby="mapTitle">
    ${dialogHeading("mapTitle","Danh sách câu")}
    <label class="jump-label">Chuyển đến
      <select id="questionJump">${bank.map((v,j)=>
        `<option value="${attr(v.id)}" ${j===i?"selected":""}>Câu ${j+1} · ${esc(v.label)}</option>`).join("")}
      </select>
    </label>
    <div class="map-filters"></div>
    <div class="map-grid"></div>
    </dialog>`;
}

function quizPanel(ch, questions, requested, filters="") {
  const run = activeRun(ch, requested);
  const bank = run ? questions.filter(q=>run.ids.includes(q.id)) : questions;
  if (!bank.length) return '<p class="panel">Chưa có câu sai để luyện lại.</p>';
  const q = bank.find(v=>v.id===requested) || bank[0];
  const i = bank.indexOf(q);
  const choice = quizChoice(ch,run,q.id);
  const reveal = isGraded(ch,run,q.id);
  const done = bank.filter(v=>quizChoice(ch,run,v.id)).length;
  const source = q.page ? sourceLink(0,q.page,q.label+" · tr. "+q.page)
    : q.slide ? sourceLink(...q.slide,q.label+" · tr. "+q.slide[1]) : esc(q.label);
  const confidence = `<label class="confidence">Mức hiểu
    <select data-confidence>
      <option value="">Chưa đánh giá</option>
      <option value="unsure" ${state.confidence[q.id]==="unsure"?"selected":""}>Chưa chắc</option>
      <option value="sure" ${state.confidence[q.id]==="sure"?"selected":""}>Đã hiểu</option>
    </select></label>`;
  const taking = run && !run.submitted;
  return `<div class="quiz-session ${taking?"taking":""}">
    ${quizToolbar(ch,run,filters)}
    ${quizResult(run,bank)}
    <div class="question panel" tabindex="-1" data-current="${attr(q.id)}" role="group" aria-label="Câu ${i+1} trên ${bank.length}">
      <div class="question-top">
        <button class="quiet jump-button" data-map aria-haspopup="dialog" aria-label="Câu ${i+1} / ${bank.length}, mở danh sách câu">
          ${svg("layout-grid")}Câu ${i+1} / ${bank.length} ${svg("chevron-down")}</button>
        <span class="question-source">${source}</span>
        <button class="quiet" data-flag aria-label="Đánh dấu" aria-pressed="${!!state.flags[q.id]}" title="Đánh dấu">
          ${svg("bookmark")}<span>Đánh dấu</span>
        </button>
      </div>
      ${run?.submitted?"":`<div class="quiz-progress"><progress aria-label="Số câu đã trả lời" value="${done}" max="${bank.length}"></progress>
        <span aria-live="polite">Đã trả lời ${done} câu</span></div>`}
      <fieldset><legend>${rich(q.prompt)}</legend>
        ${q.options.map((o,k)=>quizOption(o,LETTERS[k],q,reveal,choice)).join("")}
      </fieldset>
      ${reveal?quizVerdict(q,choice)+feedback(ch,q,choice,
        `<div class="quiz-meta">${confidence}${!run?quizButton("retry","Làm lại","rotate-ccw","quiet"):""}</div>`):""}
      ${quizNavigation(ch,bank,i,run,reveal)}
    </div>
    <div class="quiz-extra">${reveal?"":confidence}${!state.exams[ch]?quizButton("wrong","Luyện câu sai","rotate-ccw","quiet"):""}</div>
    ${questionMap(bank,i)}
    ${resetQuizDialog(ch,bank,run)}
    ${taking?`<dialog class="quiz-dialog" id="submitQuiz" aria-labelledby="submitTitle" aria-describedby="submitSummary">
      ${dialogHeading("submitTitle","Kiểm tra trước khi nộp")}
      <p id="submitSummary"></p>
      <div class="dialog-actions"><button class="soft" data-continue></button>
        ${quizButton("confirm","Xác nhận nộp","","primary")}</div></dialog>`:""}
  </div>${taking?"":quizHistory(ch)}`;
}

function wireMap(root,ch,bank,run,q) {
  const dialog = root.querySelector("#questionMap");
  const grid = dialog.querySelector(".map-grid");
  const filters = dialog.querySelector(".map-filters");
  function go(id) {
    dialog.close();
    if (q.id===id) focusQuestion(id);
    else location.hash=quizUrl(ch,id);
  }
  dialog.querySelector("#questionJump").onchange=e=>go(e.target.value);
  grid.onclick=e=>{
    const button=e.target.closest("[data-question]");
    if (button) go(button.dataset.question);
  };
  function openMap() {
    // Derive the map on demand, including picks and flags changed on this page.
    const rows=bank.map((v,j)=>{
      const choice=quizChoice(ch,run,v.id);
      const status=!choice?"blank":!isGraded(ch,run,v.id)?"picked":
        v.accept.includes(choice)?"right":"wrong";
      return {v,j,status,flag:!!state.flags[v.id]};
    });
    const labels={blank:run?.submitted?"Bỏ trống":"Chưa làm",picked:"Đã chọn",right:"Đúng",wrong:"Sai"};
    const icons={picked:"check",right:"check",wrong:"x"};
    const groups={all:["Tất cả",rows],blank:[labels.blank,rows.filter(r=>r.status==="blank")]};
    if (!run || run.submitted) groups.wrong=["Sai",rows.filter(r=>r.status==="wrong")];
    groups.flag=["Đánh dấu",rows.filter(r=>r.flag)];
    filters.innerHTML=Object.entries(groups).map(([id,[label,list]])=>
      `<button data-group="${id}" ${list.length?"":"disabled"}>${label} (${list.length})</button>`).join("");
    function show(group) {
      filters.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.group===group));
      grid.innerHTML=groups[group][1].map(({v,j,status,flag})=>{
        const label=`Câu ${j+1} · ${esc(v.label)} · ${labels[status]}${flag?" · Đã đánh dấu":""}`;
        return `<button class="map-cell ${status}" data-question="${attr(v.id)}"
          title="${label}" aria-label="${label}" ${v.id===q.id?'aria-current="step"':""}>
          ${j+1}${flag?svg("bookmark"):""}${icons[status]?svg(icons[status]):""}</button>`;
      }).join("");
      grid.scrollTop=0;
    }
    filters.onclick=e=>{
      const button=e.target.closest("[data-group]");
      if (button) show(button.dataset.group);
    };
    show("all");
    dialog.showModal();
    grid.querySelector("[aria-current]")?.scrollIntoView({block:"nearest"});
  }
  root.querySelectorAll("[data-map]").forEach(b=>b.onclick=openMap);
}

function confirmSubmission(root,ch,bank,run) {
  const preview = root.querySelector("#submitQuiz");
  const blank = bank.filter(v=>!run.picks[v.id]);
  preview.querySelector("#submitSummary").textContent =
    `Bạn đã trả lời ${bank.length-blank.length}/${bank.length} câu. `+
    (blank.length?`Còn ${blank.length} câu bỏ trống. `:"")+
    "Sau khi nộp, bạn chỉ có thể xem lại bài và lời giải.";
  const back = preview.querySelector("[data-continue]");
  back.textContent=blank.length?"Đến câu chưa làm":"Xem lại bài";
  back.onclick=()=>{
    preview.close();
    if (blank.length) {
      const hash=quizUrl(ch,blank[0].id);
      if (hash===location.hash) focusQuestion(blank[0].id);
      else location.hash=hash;
    }
  };
  preview.showModal();
}

function gradeExam(ch,bank,run) {
  for (const v of bank) {
    if (!run.picks[v.id]) continue;
    rememberResult(v,v.chapter||ch,run.picks[v.id]);
    delete state.drafts[v.id];
    if (state.pool.remaining) delete state.pool.remaining[v.id];
  }
  run.submitted = true;
  (state.history[ch] ||= []).push({
    kind: run.kind,
    total: bank.length,
    right: bank.filter(v=>v.accept.includes(run.picks[v.id] || "!")).length,
    blank: bank.filter(v=>!run.picks[v.id]).length,
  });
}

function wireQuiz(ch, questions) {
  const root = main.querySelector(".quiz-session");
  if (!root) return;
  const box = root.querySelector(".question");
  const q = questions.find(v=>v.id===box.dataset.current);
  const run = activeRun(ch,q.id);
  const bank = run ? questions.filter(v=>run.ids.includes(v.id)) : questions;
  bindFeedback(box,q,ch);
  wireMap(root,ch,bank,run,q);
  wireReset(root,ch,bank,run);
  root.querySelectorAll("[data-close]").forEach(b=>b.onclick=()=>b.closest("dialog").close());
  root.querySelector("[data-flag]").onclick=e=>{
    const on=state.flags[q.id]=!state.flags[q.id];
    e.currentTarget.setAttribute("aria-pressed",on);
    save();
  };
  root.querySelector("[data-confidence]").onchange=e=>{
    state.confidence[q.id]=e.target.value;
    save();
  };
  const top=box.querySelector("[data-top]");
  if (top) top.onclick=()=>focusQuestion(q.id);
  const choices=[...box.querySelectorAll("input[name=choice]")];
  for (const [index,input] of choices.entries()) {
    if (run) {
      if (run.submitted) continue;
      input.onchange=()=>{
        run.picks[q.id]=input.value;
        save();
        box.querySelectorAll(".option").forEach(l=>l.classList.toggle("chosen",l.contains(input)));
        const done=Object.keys(run.picks).length;
        box.querySelector("progress").value=done;
        box.querySelector(".quiz-progress span").textContent=`Đã trả lời ${done} câu`;
      };
      continue;
    }
    input.onkeydown=e=>{
      if (e.key.startsWith("Arrow")) {
        e.preventDefault();
        const delta=["ArrowUp","ArrowLeft"].includes(e.key)?-1:1;
        choices[(index+delta+choices.length)%choices.length].focus();
      } else if (e.key==="Enter") {
        e.preventDefault();
        input.click();
      }
    };
    // An older draft may already have the selected radio checked.
    input.onclick=()=>{
      rememberResult(q,q.chapter||ch,input.value);
      delete state.drafts[q.id];
      if (state.pool.remaining) delete state.pool.remaining[q.id];
      save();
      render(false).then(()=>{
        const verdict=main.querySelector(".verdict");
        verdict?.focus({preventScroll:true});
        verdict?.scrollIntoView({block:"center"});
      });
    };
  }
  root.querySelectorAll("[data-quiz]").forEach(button=>{
    button.onclick=async ()=>{
      const action=button.dataset.quiz;
      if (action==="retry") {
        if (ch) state.drafts[q.id]="";
        else (state.pool.remaining ||= {})[q.id]=true;
      } else if (action==="exam" || action==="wrong") {
        const ids=questions.filter(v=>action==="exam" ||
          (state.answers[v.id]?.choice && state.answers[v.id].correct===false)).map(v=>v.id);
        if (!ids.length) return toast("Bạn chưa có câu sai trong nhóm này.");
        state.exams[ch]={
          kind:action==="exam"?(ch?"Làm cả chương":"Thi thử"):"Luyện lại câu sai",
          ids,picks:{},submitted:false,
        };
        save();
        if (location.hash!==quizUrl(ch,ids[0])) {
          location.hash=quizUrl(ch,ids[0]);
          return;
        }
      } else if (action==="submit" || action==="review") {
        return confirmSubmission(root,ch,bank,run);
      } else if (action==="confirm") {
        if (!run || run.submitted) return;
        root.querySelector("#submitQuiz").close();
        gradeExam(ch,bank,run);
      } else if (action==="leave") {
        if (!run.submitted && Object.keys(run.picks).length &&
            !confirm("Kết thúc lượt đang làm và bỏ các lựa chọn chưa nộp?")) return;
        delete state.exams[ch];
      }
      save();
      await render(false);
      const target=action==="confirm"?".quiz-score":action==="retry"?"input[name=choice]":".question";
      main.querySelector(target)?.focus({preventScroll:true});
      scrollTo(0,0);
    };
  });
}
