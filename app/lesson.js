function sourceLink(file, page, label) {
  return (
    '<a class="source-link" target="_blank" rel="noopener" href="materials/' +
    encodeURIComponent(SOURCES[file]) +
    "#page=" +
    page +
    '">' +
    svg("external-link") +
    esc(label) +
    "</a>"
  );
}
function lessonSource(ch,s) {
  if (!s.slides.length) return studySources(ch,s);
  const count=s.slides.reduce((n,[,a,b])=>n+b-a+1,0);
  return `<button class="slide-reader" type="button" aria-haspopup="dialog" aria-controls="slideDialog">
    ${svg("panels-top-left")}Mở slide gốc <span>${count} trang</span>${svg("chevron-right")}</button>`;
}

// Use the lesson's ranges, including gaps and transitions between PDF files.
function bindSlides(ch,id) {
  const opener=main.querySelector(".slide-reader");
  if (!opener) return;
  const section=sectionOf(ch,id);
  const pages=section.slides.flatMap(([file,a,b])=>
    Array.from({length:b-a+1},(_,offset)=>({file,p:a+offset})));
  const multiple=pages.length>1;
  const dialog=document.getElementById("slideDialog");
  let current=0;
  opener.onclick=()=>{
    dialog.innerHTML=`<div class="dialog-head"><h2 id="slideTitle">Slide gốc · ${esc(section.title)}</h2>
      <button class="icon" aria-label="Đóng slide" data-close>${svg("x")}</button></div>
      <div class="slide-tools">
        ${multiple?`<select class="slide-jump" aria-label="Chọn trang slide">
          ${pages.map(({file,p},i)=>`<option value="${i}">Trang ${p} · ${esc(SOURCES[file].replace(/\.pdf$/i,""))}</option>`).join("")}
        </select>`:'<div data-pdf></div>'}
        <button class="soft" data-slide-zoom aria-pressed="false">Phóng to</button>
      </div>
      <div class="viewer" tabindex="0" role="region" aria-label="Slide và lời dẫn">
        <img alt=""><p class="slide-note"></p>
      </div>
      ${multiple?`<div class="slide-footer"><div data-pdf></div>
        <div><button class="soft" data-prev aria-label="Slide trước">${svg("arrow-left")}</button>
        <span aria-live="polite" data-position></span>
        <button class="soft" data-next aria-label="Slide sau">${svg("arrow-right")}</button></div>
      </div>`:""}`;
    const find=selector=>dialog.querySelector(selector);
    const viewer=find(".viewer"), image=find("img"), jump=find(".slide-jump");
    const prev=find("[data-prev]"), next=find("[data-next]"), zoom=find("[data-slide-zoom]");
    function resize(expand) {
      viewer.classList.toggle("expanded",expand);
      zoom.setAttribute("aria-pressed",expand);
      zoom.textContent=expand?"Thu vừa":"Phóng to";
      viewer.scrollTo(0,0);
    }
    function show(index) {
      if (index<0 || index>=pages.length) return;
      current=index;
      const {file,p}=pages[index];
      image.alt=SOURCES[file].replace(/\.pdf$/i,"")+" · trang "+p;
      image.src=`assets/slides/${String(file).padStart(2,"0")}/${p}.webp`;
      find(".slide-note").innerHTML=rich(COURSE[ch].slides[file][p-1]);
      find("[data-pdf]").innerHTML=sourceLink(file,p,"PDF · tr. "+p);
      resize(false);
      if (!multiple) return;
      jump.value=String(index);
      find("[data-position]").textContent=`${index+1} / ${pages.length}`;
      const active=document.activeElement;
      prev.disabled=index===0;
      next.disabled=index===pages.length-1;
      if (active===prev && prev.disabled) next.focus();
      if (active===next && next.disabled) prev.focus();
    }
    if (multiple) {
      prev.onclick=()=>show(current-1);
      next.onclick=()=>show(current+1);
      jump.onchange=()=>show(Number(jump.value));
    }
    zoom.onclick=()=>resize(!viewer.classList.contains("expanded"));
    find("[data-close]").onclick=()=>dialog.close();
    dialog.onkeydown=e=>{
      if (!multiple || e.target===jump || e.altKey || e.ctrlKey || e.metaKey ||
          (e.target===viewer && viewer.classList.contains("expanded"))) return;
      if (e.key==="ArrowLeft" || e.key==="ArrowRight") {
        e.preventDefault();
        show(current+(e.key==="ArrowLeft"?-1:1));
      }
    };
    show(current);
    dialog.showModal();
  };
}

function lessonPanel(ch, sections, questions, id) {
  const s = sections.find((v) => v.id === id) || sections[0],
    i = sections.indexOf(s);
  const linked = questions.filter((q) => q.topic === s.id);
  const table = s.table
    ? '<div class="tablewrap" tabindex="0" role="region" aria-label="Bảng so sánh"><table><caption>' +
      esc(s.table[0]) +
      "</caption><thead><tr>" +
      s.table[1].map((v) => '<th scope="col">' + rich(v) + "</th>").join("") +
      "</tr></thead><tbody>" +
      s.table
        .slice(2)
        .map(
          (r) =>
            "<tr>" +
            r
              .map((v, k) =>
                k
                  ? "<td>" + rich(v) + "</td>"
                  : '<th scope="row">' + rich(v) + "</th>",
              )
              .join("") +
            "</tr>",
        )
        .join("") +
      "</tbody></table></div>"
    : "";
  const key = ch + "/" + s.id;
  const book = s.book && Logistic.lesson(s);
  const article =
    '<article class="lesson panel' + (book ? ' lr-book' : '') + '" id="' +
    attr(s.id) +
    '"><div class="kicker">Mục ' +
    ch +
    "." +
    (i + 1) +
    "</div><h2>" +
    esc(s.title) +
    "</h2>" +
    (s.ext ? '<span class="source-tag">[Mở rộng theo Đề bài tập]</span>' : "") +
    lessonSource(ch,s) +
    (book || (intro(ch,s) +
    s.body.map((v) => "<p>" + rich(v) + "</p>").join("") +
    (s.extension
      ? '<section class="extra"><span class="source-tag">[Mở rộng theo Đề bài tập]</span><h3>' +
        esc(s.extension.title) +
        "</h3>" +
        s.extension.body.map((line) => "<p>" + rich(line) + "</p>").join("") +
        "</section>"
      : "") +
    reading(ch,s,1) +
    table +
    reading(ch,s,2) +
    reading(ch,s,3) +
    "<h3>Ví dụ và diễn giải</h3><p>" +
    rich(s.example) +
    "</p>" +
    (s.id === "pca-chieu" ? pcaWidget() : "") +
    reading(ch,s,4) +
    practiceLinks(ch,s) +
    '<aside class="callout warn"><strong>' +
    svg("triangle-alert") +
    'Điểm rơi Trắc nghiệm & Bẫy thường gặp</strong><dl class="trap-list"><dt>Nhớ nhanh</dt><dd>' +
    rich(s.recall) +
    "</dd><dt>Điều kiện áp dụng</dt><dd>" +
    rich(s.condition) +
    "</dd><dt>Bẫy thường gặp</dt><dd>" +
    rich(s.trap) +
    '</dd></dl></aside>')) +
    '<div class="related"><strong>Luyện ngay mục này</strong><div>' +
    linked
      .map(
        (q) => '<a href="' + quizUrl(ch, q.id) + '">' + esc(q.label) + "</a>",
      )
      .join("") +
    '</div></div><div class="qfoot"><button class="soft" id="markLesson">' +
    svg(state.learned[key] ? "circle-check" : "bookmark") +
    (state.learned[key] ? "Đã học mục này" : "Đánh dấu đã học") +
    "</button>" +
    (i + 1 < sections.length
      ? '<a class="soft" href="' +
        route(ch, "ly-thuyet", sections[i + 1].id) +
        '">Mục kế ' +
        svg("arrow-right") +
        "</a>"
      : "") +
    "</div></article>";
  return (
    '<div class="reader-layout' + (book ? ' lr-layout' : '') + '">' +
    article + (book ? Logistic.toc(s, sections) + '</div>' :
    '<details class="toc panel" ' +
    (matchMedia("(min-width:1280px)").matches ? "open" : "") +
    "><summary>Trong chương này</summary>" +
    sections
      .map(
        (v, j) =>
          "<a " +
          (v === s ? 'aria-current="location"' : "") +
          ' href="' +
          route(ch, "ly-thuyet", v.id) +
          '">' +
          (j + 1) +
          ". " +
          esc(v.title) +
          "</a>",
      )
      .join("") +
    "</details></div>")
  );
}
function pcaWidget() {
  return '<div class="interactive"><label for="angle">Hướng chiếu của đám điểm (−2,−2), (−1,−1), (1,1), (2,2)</label><input id="angle" type="range" min="-90" max="90" value="0"><svg viewBox="0 0 300 145" role="img" aria-label="Các điểm dữ liệu và hình chiếu lên trục đang chọn"></svg><output id="projection"></output></div>';
}
function bindPCA() {
  const el = document.getElementById("angle");
  if (!el) return;
  function update() {
    const a = (Number(el.value) * Math.PI) / 180,
      c = Math.cos(a),
      s = Math.sin(a);
    const point = (x, y) => [150 + 25 * x, 72 - 25 * y];
    const line = (p, q, dash) =>
      '<line x1="' +
      p[0] +
      '" y1="' +
      p[1] +
      '" x2="' +
      q[0] +
      '" y2="' +
      q[1] +
      '" stroke="currentColor" ' +
      (dash ? 'stroke-dasharray="3 3"' : "") +
      "/>";
    let drawing = line(point(-3 * c, -3 * s), point(3 * c, 3 * s));
    for (const x of [-2, -1, 1, 2]) {
      const t = x * (c + s),
        p = point(x, x),
        q = point(t * c, t * s);
      drawing +=
        line(p, q, true) +
        '<circle cx="' +
        p[0] +
        '" cy="' +
        p[1] +
        '" r="4" fill="currentColor"/><circle cx="' +
        q[0] +
        '" cy="' +
        q[1] +
        '" r="4" fill="none" stroke="currentColor"/>';
    }
    el.nextElementSibling.innerHTML = drawing;
    document.getElementById("projection").textContent =
      el.value +
      "° · Phương sai hình chiếu = " +
      (2.5 * (c + s) ** 2).toFixed(3);
  }
  el.oninput = update;
  update();
}
function practicePanel(ch, items, id) {
  return (
      glossaryButton + '<div class="practice-list">' +
    items
      .map(
        (p) =>
          '<details class="practice panel" id="practice-' +
          attr(p.id) +
          '" ' +
          (p.id === id ? "open" : "") +
          '><summary><span class="source-tag">' +
          esc(p.label.startsWith("BT ") ? "[" + p.label + "]" : p.label) +
          '</span><span class="practice-heading"><b>' +
          esc(p.title) +
          '</b><span class="practice-prompt">' +
          rich(p.prompt) +
          "</span></span>" +
          svg("chevron-down") +
          '</summary><div class="practice-body">' +
          (p.tutorial ? Logistic.practice(p) :
          '<details class="hint"><summary>Gợi ý bắt đầu</summary><p>' +
          rich(p.hint) +
          '</p></details><details class="solution"><summary>Hiện lời giải</summary><ol>' +
          p.steps.map((step) => "<li>" + rich(step) + "</li>").join("") +
          "</ol>" +
          (p.code
            ? '<h2>Đọc mã cùng phép tính tay</h2><p>'+rich(COURSE[ch].guide.python[p.id])+'</p>' +
              '<details class="hint"><summary>Lần đầu đọc Python</summary><p>Đọc từ trên xuống. Dấu = đặt tên ở trái cho giá trị tính ở phải. Dấu == kiểm tra bằng nhau. Dấu # mở lời chú thích. Lệnh import lấy công cụ đã viết sẵn. Các dòng thụt vào thuộc cùng một khối, chẳng hạn việc cần lặp sau for.</p><p>Trong bảng X, X[0] là dòng đầu. X[:, 0] lấy cột đầu trên mọi dòng. Dấu * nhân từng phần tử mảng, **2 là bình phương và @ là nhân ma trận. Hàm print in ra kết quả. Bạn có thể đối chiếu với đầu ra ngay dưới mã.</p></details>' +
              '<div class="code-head"><b>Python</b><button class="soft copy">' +
              svg("copy") +
              'Sao chép</button></div><pre tabindex="0" aria-label="Mã Python"><code>' +
              esc(p.code) +
              "</code></pre>" +
              (p.output
                ? '<p><b>Kết quả chạy mẫu</b></p><pre tabindex="0" class="stdout">' +
                  esc(p.output) +
                  "</pre>"
                : "")
            : "") +
          '</details>') + '<div class="qfoot">' +
          (p.page
            ? sourceLink(0, p.page, "Đề gốc · tr. " + p.page)
            : p.slide
              ? sourceLink(...p.slide, "Xem slide gốc")
              : "<span>Tự biên soạn</span>") +
          '<button class="soft review" data-id="' +
          attr(p.id) +
          '">' +
          svg("check") +
          (state.reviewed[ch + "/" + p.id] ? "Đã ôn" : "Đánh dấu đã ôn") +
          "</button></div></div></details>",
      )
      .join("") +
    "</div>"
  );
}
function wireLessons(ch, section) {
  const iris=main.querySelector("[data-iris]");
  if(iris) Logistic.bindIris(iris, COURSE[ch].practice.find(p=>p.fitted).fitted);
  studyBindings(main);
  if (main.querySelector(".lr-layout")) Logistic.bindToc();
  bindSlides(ch,section);
  bindPCA();
  const mark = document.getElementById("markLesson");
  if (mark)
    mark.onclick = () => {
      const key = ch + "/" + section;
      state.learned[key] = !state.learned[key];
      save();
      document.getElementById("chapterProgress").textContent =
        chapterProgress(ch);
      mark.innerHTML =
        svg(state.learned[key] ? "circle-check" : "bookmark") +
        (state.learned[key] ? "Đã học mục này" : "Đánh dấu đã học");
    };
  document.querySelectorAll(".review").forEach(
    (b) =>
      (b.onclick = () => {
        const key = ch + "/" + b.dataset.id;
        state.reviewed[key] = !state.reviewed[key];
        document.getElementById("chapterProgress").textContent =
          chapterProgress(ch);
        b.innerHTML =
          svg("check") + (state.reviewed[key] ? "Đã ôn" : "Đánh dấu đã ôn");
        save();
      }),
  );
  document.querySelectorAll(".copy").forEach(
    (b) =>
      (b.onclick = async () => {
        const code = b.parentElement.nextElementSibling.querySelector("code");
        try {
          await navigator.clipboard.writeText(code.textContent);
          toast("Đã sao chép mã Python.");
        } catch {
          const details = code.closest("details.lr-ask");
          if (details) details.open=true;
          const r = document.createRange();
          r.selectNodeContents(code);
          getSelection().removeAllRanges();
          getSelection().addRange(r);
          toast("Đã chọn mã. Nhấn Ctrl+C hoặc ⌘C để sao chép.");
        }
      }),
  );
}
