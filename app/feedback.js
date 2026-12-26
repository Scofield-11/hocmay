function checkTable([title,head,rows,caption]){
  const row=(values,header=false)=>"<tr>"+values.map((v,i)=>{
    const tag=header||!i?"th":"td";
    return "<"+tag+">"+esc(v)+"</"+tag+">";
  }).join("")+"</tr>";
  return figure(title,`<table><caption>${esc(title)}</caption><thead>${row(head,true)}</thead>
    <tbody>${rows.map(r=>row(r)).join("")}</tbody></table>`,esc(caption));
}
// These figures use the same data and conventions as the worked answer.
const answerFigures = {
  "1.15":"vector", "2.1":"tuyen-tinh",
  "3.17":"nham-lan", "4.19":"forward", "4.20":"backprop", "6.6":"hard",
  "7.21":"dbscan", "7.23":"dbscan", "7.24":"dbscan", "7.26":"dbscan",
  pca07:"pca-chieu", pca08:"pca-chieu", "8.2":"bootstrap"
};
function optionDecision(id,ok,picked) {
  const decision=picked?(ok?"Bạn đã chọn đúng":"Bạn đã chọn sai"):(ok?"Nên chọn":"Loại");
  if(id==="5.2"||id==="5.9")return (ok?"Phát biểu sai":"Phát biểu đúng")+" · "+decision;
  if(id==="7.22")return (ok?"Số cụm thu được":"Đầu vào")+" · "+decision;
  if(id==="1.17")return (ok?"Tra thủ công":"Có thể học từ dữ liệu")+" · "+decision;
  return decision;
}
function feedback(ch,q,choice,reviewTools) {
  const owner=q.chapter||ch, section=sectionOf(owner,q.topic);
  const guide=COURSE[owner].guide, [read,ask,solution]=guide.questions[q.id];
  const {reason,work,cases,cues,tutorial}=guide.solutions[q.id];
  const current=q.options[LETTERS.indexOf(choice)];
  const rejected=current && !q.accept.includes(choice);
  const options=q.options.map((o,k)=>{
    const letter=LETTERS[k], ok=q.accept.includes(letter), picked=choice===letter;
    const showWhy=!picked && !ok;
    return {ok,picked,body:`<li data-letter="${letter}" class="${ok?"take":""} ${picked?"picked":""}">
      <small>${optionDecision(q.id,ok,picked)}</small>
      <strong>${letter}. ${rich(o.text)}</strong>
      ${showWhy?`<p class="option-why">${rich(cues[letter])}</p>`:""}
      <p class="option-case">${rich(cases[letter])}</p></li>`};
  });
  // Keep the learner's choice and the accepted choice(s) adjacent.
  const rank=o=>o.picked?0:o.ok?1:2;
  const comparison=options.sort((a,b)=>rank(a)-rank(b)).map(o=>o.body).join("");
  const topic=guide.lessons[q.topic], extra=Object.entries(guide.notes[q.id]||{});
  const illustration=["7.10","7.14"].includes(q.id)?ringSplit():
    answerFigures[q.id]?drawing(answerFigures[q.id],q.id):"";
  const ensembleReading = {
    bootstrap: "Theo dõi một dòng gốc qua từng lượt rút. Ghi lại nó xuất hiện bao nhiêu lần, rồi xem câu hỏi đang đếm số lượt hay số dòng khác nhau.",
    "ket-hop": "Theo dõi cách từng máy học và cách các dự báo được gộp. Với bagging, cùng một đầu vào mới sẽ đi qua tất cả các máy đã học riêng.",
    rung: "Phân biệt lúc trồng một cây, lúc chọn cột ở một nút và lúc gộp dự báo. Khi đề hỏi OOB, hãy chọn một dòng rồi lọc các cây chưa học dòng đó.",
    ada: "Đứng ở đầu một vòng học. Trọng số dòng quyết định cây nào được chọn. Sau đó lỗi của cây quyết định sức nặng lá phiếu và cách chia trọng số cho vòng sau.",
    "gradient-boost": "Viết dự báo hiện tại trước. Cây mới học một mức sửa từ hướng giảm mất mát. Cộng phần sửa vào điểm cũ rồi mới đọc dự báo của tổ hợp."
  };
  const partsList=tutorial?[
    ["read","Đọc đề và tính thử",Book.blocks([tutorial.lead,["ask","Xem phép tính chi tiết",["math",tutorial.eq],tutorial.why]])+
      (tutorial.pic==="-"?"":Book.blocks([["plot",tutorial.pic]]))+
      `<p class="worked-answer">${rich(work)}</p>`+
      (guide.checks[q.id]?checkTable(guide.checks[q.id]):""),true],
    ["compare","Đối chiếu từng phương án",`<ul class="reasons">${comparison}</ul>
      <a class="soft" href="${route(owner,"ly-thuyet",q.topic)}">${svg("book-open")}Ôn lại mục lý thuyết</a>`+
      Book.blocks([["oral",tutorial.question,tutorial.reply]]),true],
    ["variant","Thử đổi dữ kiện",`<small>Câu bổ sung · Tự biên soạn</small><p>${rich(ask)}</p>
      <details class="hint"><summary>Xem cách giải</summary><p>${rich(solution)}</p></details>`,true],
    ["calc","Ghi chú và cách kiểm tra khác",`<p>${rich(read)}</p>${extra.map(([l,note])=>`<p><b>${l}.</b> ${rich(note)}</p>`).join("")}`],
    ["base","Công thức và nguồn gốc",`<p>${rich(section.condition)}</p>${section.formula.split(/,\\q+uad\s*/).map(t=>math(t,true)).join("")}
      <p>${rich(section.example)}</p>${studySources(owner,section)}
      <a class="soft" href="${deepLink(owner,q.topic,1)}">${svg("book-open")}Xem cách lập công thức</a>`],
    ["simulation","Thử trên đồ thị",`<p>${rich(window.EXPLAINERS[q.topic].simPrompt)}</p><div data-lab="${q.topic}"></div>`],
    ["oral","Vấn đáp thêm",Book.blocks([["oral",tutorial.more,tutorial.answer]])]
  ]:[
    ["read","Kiểm chứng từng bước",`${owner===7?`<p>${esc(ensembleReading[q.topic])}</p>`:""}<p class="worked-answer">${rich(work)}</p>
      ${guide.checks[q.id]?checkTable(guide.checks[q.id]):""}
      ${illustration}`,true],
    ["compare","Đối chiếu từng phương án",`<ul class="reasons">${comparison}</ul><a class="soft" href="${route(owner,"ly-thuyet",q.topic)}">${svg("book-open")}Ôn lại mục lý thuyết</a>`,true],
    ["variant","Thử đổi dữ kiện",`<small>Câu bổ sung · Tự biên soạn</small><p>${rich(ask)}</p>
      <details class="hint"><summary>Xem cách giải</summary><p>${rich(solution)}</p></details>`,true],
    ["calc","Ghi chú thêm cho câu này",`<p>${rich(read)}</p>
      ${extra.map(([l,note])=>`<p><b>${l}.</b> ${rich(note)}</p>`).join("")}`],
    ["base","Ôn kiến thức và công thức",`<p>${rich(topic[1])}</p>${studySources(owner,section)}
      ${!illustration?`<h4>Ví dụ khác trong bài học</h4><p>${rich(topic[0])}</p>${drawing(q.topic)}`:""}
      ${explainPage(section,1)}<div class="steps">${window.EXPLAINERS[q.topic].anatomy.map((a,i)=>`<button class="soft" data-symbol="${i}"><span aria-hidden="true">${math(a.sym)}</span> ${rich(a.name)}</button>`).join("")}</div>
      <details class="hint"><summary>Bài tính của mục ${esc(section.title)}</summary>${explainPage(section,3)}</details>`],
    ["simulation","Mô phỏng trong bài học",explainPage(section,2).replace('id="simMount"',`data-lab="${q.topic}"`)],
    ["oral","Vấn đáp và phản ví dụ",`${vivaQuestion(owner,q.topic)}<p>${rich(section.trap)}</p><p>${rich(topic[2])}</p>
      <details class="hint"><summary>Gợi ý trả lời</summary><p>${rich(topic[3])}</p>
      <p>${rich(window.EXPLAINERS[q.topic].summary.oral)}</p></details>
      <div class="steps">${parts.map((label,i)=>`<a href="${deepLink(owner,q.topic,i)}">${SLIDE_TITLES[i]} ${svg("arrow-right")}</a>`).join("")}</div>`]
  ];
  const log=state.attempts[q.id]||[];
  const key=q.accept.split("").join(" hoặc ");
  const answerLabel=letter=>`<strong>${letter}. ${rich(q.options[LETTERS.indexOf(letter)].text)}</strong>`;
  return `<div class="explanation${tutorial?" lr-feedback":""}">
    <h2>Vì sao ${rejected?"loại "+choice+" và ":""}chọn ${key}?</h2>
    <div class="first-why">
      ${rejected?`<div class="chosen-why">${answerLabel(choice)}<p>${rich(cues[choice])}</p></div>`:""}
      ${[...q.accept].map(answerLabel).join("")}
      <p class="answer-proof">${rich(reason)}</p></div>
    <div class="solution-tools">
      <button class="quiet" data-compare>So sánh đáp án ${svg("arrow-right")}</button>
      <details class="solution-index"><summary>Mục lục lời giải</summary>
        <div class="steps">${partsList.map(([id,name])=>`<button class="soft" data-jump="${id}">${name}</button>`).join("")}
        <button class="soft" data-fold="all">Mở tất cả</button><button class="soft" data-fold="none">Thu gọn</button></div>
      </details></div>
    ${log.length>1?`<p class="muted">Lần đầu chọn ${log[0]} · Đã luyện lại ${log.length-1} lần</p>`:""}
    ${reviewTools}
    ${partsList.map(([id,title,body,open])=>`<details ${open?"open":""} id="part-${id}" class="answer-part"><summary><h3>${title}</h3></summary>${body}</details>
      ${id==="variant"?`<div class="study-extras"><strong>Đọc thêm</strong>${glossaryButton}</div>`:""}`).join("")}
    </div>`;
}
function bindFeedback(box,q,ch){
  studyBindings(box);
  box.querySelectorAll("[data-jump],[data-compare]").forEach(b=>b.onclick=()=>{
    const d=box.querySelector("#part-"+(b.dataset.jump||"compare"));
    const index=b.closest("details");
    if(index)index.open=false;
    d.open=true; d.querySelector("summary").focus(); d.scrollIntoView();
  });
  box.querySelectorAll("[data-fold]").forEach(b=>b.onclick=()=>{
    box.querySelectorAll(".answer-part").forEach(d=>d.open=b.dataset.fold==="all");
  });
  box.querySelectorAll("[data-symbol]").forEach(b=>b.onclick=()=>{
    lookupOrigin=b;
    const a=window.EXPLAINERS[q.topic].anatomy[b.dataset.symbol];
    lookup.innerHTML=`<div class="dialog-head"><b>Ký hiệu</b><button class="icon" aria-label="Đóng">${svg("x")}</button></div><div class="look-content">
      ${math(a.sym,true)}<strong>${rich(a.name)}</strong><p>${rich(a.desc)}</p><p>${rich(sectionOf(q.chapter||ch,q.topic).example)}</p>
      <a class="soft" href="${deepLink(q.chapter||ch,q.topic,1)}">Tới công thức</a></div>`;
    lookup.querySelector("button").onclick=()=>lookup.close();
    lookup.onclose=()=>{if(b.isConnected)b.focus({preventScroll:true})};lookup.showModal();lookup.scrollTop=0;
  });
}
