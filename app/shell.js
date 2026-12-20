function esc(value) {
  return String(value ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
}
const attr = esc;
function svg(name, label = "") {
  return (
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" ' +
    (label
      ? 'role="img" aria-label="' + attr(label) + '"'
      : 'aria-hidden="true"') +
    ">" +
    (ICONS[name] || ICONS["book-open"]) +
    "</svg>"
  );
}
function math(tex, display = false) {
  return katex.renderToString(tex, {
    displayMode: display,
    throwOnError: true,
    strict: "ignore",
    output: "htmlAndMathml",
    trust: false,
  });
}
function rich(s) {
  const stash = [];
  let text = String(s ?? "").replace(
    /\$\$([\s\S]+?)\$\$|\$([^$]+)\$|`([^`]+)`/g,
    (_, dm, im, code) => {
      const html =
        dm !== undefined
          ? math(dm, true)
          : im !== undefined
            ? math(im, false)
            : '<code class="inline-code">' + esc(code) + "</code>";
      stash.push(html);
      return "\uE000" + (stash.length - 1) + "\uE001";
    },
  );
  text = esc(text);
  text = text.replace(/\*\*([\s\S]+?)\*\*/g, "<strong>$1</strong>");
  text = text.replace(
    /(^|[\s([“"']|&quot;)\*(?!\s)([^*]+?)(?<!\s)\*(?=[\s.,;:!?)\]}”"']|&quot;|$)/g,
    "$1<em>$2</em>",
  );
  return text.replace(/\uE000(\d+)\uE001/g, (_, i) => stash[Number(i)]);
}
function route(ch, part = "ly-thuyet", id = "") {
  return (
    "#/chuong/" + ch + "/" + part + (id ? "/" + encodeURIComponent(id) : "")
  );
}
const tabs = {
  "ly-thuyet": ["Lý thuyết", "theory", "book-open"],
  "trac-nghiem": ["Trắc nghiệm", "quiz", "list-checks"],
  "thuc-hanh": ["Vấn đáp & thực hành", "practice", "notebook-pen"],
};
const main = document.getElementById("main"),
  rail = document.getElementById("rail");
const loading = new Map();
function script(path) {
  if (!loading.has(path))
    loading.set(
      path,
      new Promise((ok, fail) => {
        const tag = document.createElement("script");
        tag.src = path;
        tag.onload = ok;
        tag.onerror = () => {
          loading.delete(path);
          tag.remove();
          fail(Error(path));
        };
        document.head.append(tag);
      }),
    );
  return loading.get(path);
}
const loadPart = (ch, part) =>
  script("content/ch" + String(ch).padStart(2, "0") + "/" + part + ".js");
const groupLink = (c, active) =>
  '<a class="chapter-nav ' +
  (active ? "active" : "") +
  '" ' +
  (active ? 'aria-current="page"' : "") +
  ' href="' +
  route(c.id) +
  '"><span class="nav-num">' +
  c.num +
  "</span>" +
  esc(c.short) +
  "</a>";
function sidebar(ch) {
  return (
    '<a class="home-nav ' +
    (!ch && !location.hash.startsWith("#/trac-nghiem") ? "active" : "") +
    '" href="#/">' +
    svg("layout-grid") +
    'Tổng quan</a><a href="#/trac-nghiem" class="home-nav ' +
    (location.hash.startsWith("#/trac-nghiem")?"active":"")+'">'+
    svg("list-checks")+'Trắc nghiệm toàn môn</a><div class="nav-label">Nội dung học phần</div>' +
    CHAPTERS.map((c) => groupLink(c, c.id === ch)).join("") +
    '<div class="rail-foot">' +
    svg("book-marked") +
    "<div><b>Học liệu ngoại tuyến</b><small>" +
    (persistent ? "Lưu tiến độ trên thiết bị" : "Tiến độ trong phiên này") +
    "</small></div></div>"
  );
}
const topBar = document.getElementById("top");
topBar.innerHTML =
  '<button class="icon mobile-menu" aria-label="Mở danh mục chương">' +
  svg("menu") +
  '</button><a class="brand" href="#/"><span class="brand-mark">' +
  svg("book-open") +
  '</span><span>Học máy</span></a><div class="head-tools"><button class="search-trigger" aria-keyshortcuts="Control+K Meta+K">' +
  svg("search") +
  '<span>Tìm trong giáo trình</span> <kbd>Ctrl K</kbd></button><button id="themeBtn" class="icon" aria-label="Chọn chế độ màu">' +
  svg("sun") +
  "</button></div>";
const navDialog = document.getElementById("navDialog"),
  searchDialog = document.getElementById("searchDialog");
topBar.querySelector(".mobile-menu").onclick = () => {
  navDialog.innerHTML =
    '<div class="dialog-head"><b>Danh mục chương</b><button class="icon" aria-label="Đóng">' +
    svg("x") +
    "</button></div>" +
    rail.innerHTML;
  navDialog.querySelector("button").onclick = () => navDialog.close();
  navDialog
    .querySelectorAll("a")
    .forEach((a) => (a.onclick = () => navDialog.close()));
  navDialog.showModal();
};
function themeIcon() {
  const b = document.getElementById("themeBtn"),
    labels = { light: "Sáng", dark: "Tối", system: "Hệ thống" };
  b.innerHTML = svg(
    { light: "sun", dark: "moon", system: "monitor" }[state.theme],
  );
  b.title = "Chế độ màu · " + labels[state.theme];
  b.setAttribute("aria-label", b.title + " · bấm để đổi");
}
document.getElementById("themeBtn").onclick = () => {
  state.theme =
    { system: "dark", dark: "light", light: "system" }[state.theme] || "system";
  theme();
  themeIcon();
  save();
  toast(document.getElementById("themeBtn").title);
};
themeIcon();
function normalize(s) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[\[\]]/g, "")
    .trim();
}
let returnFocus = null;
searchDialog.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    event.preventDefault();
    event.stopPropagation();
    searchDialog.close();
    returnFocus?.focus();
  }
});
async function searchOpen() {
  if (searchDialog.open) return;
  returnFocus = document.activeElement;
  searchDialog.innerHTML =
    '<div class="dialog-head"><label for="query">' +
    svg("search") +
    'Tìm trong giáo trình</label><button class="icon" aria-label="Đóng tìm kiếm">' +
    svg("x") +
    '</button></div><input id="query" type="search" autocomplete="off" placeholder="Thuật ngữ, tên bài hoặc mã BT…"><div id="hits"></div>';
  searchDialog.showModal();
  const query = document.getElementById("query"),
    hits = document.getElementById("hits");
  query.focus();
  searchDialog.querySelector("button").onclick = () => searchDialog.close();
  await script("content/search-index.js");
  function update() {
    const term = normalize(query.value),
      tokens = term.split(/\s+/);
    const list = term
      ? SEARCH_INDEX.map((x) => ({
          x,
          rank:
            normalize(x[2]) === term || normalize(x[3].split(" · ")[0]) === term
              ? 0
              : normalize(x[3]).includes(term)
                ? 1
                : 2,
        }))
          .filter(({ x }) =>
            tokens.every((t) =>
              normalize(
                x[3] + " " + x[4] + " " + CHAPTERS[x[0] - 1].short,
              ).includes(t),
            ),
          )
          .sort((a, b) => a.rank - b.rank)
          .map((s) => s.x)
      : CHAPTERS.map((c) => [c.id, "ly-thuyet", "", c.title, ""]);
    hits.innerHTML = list.length
      ? list
          .map(
            ([ch, p, id, title]) =>
              '<a class="hit" href="' +
              route(ch, p, id) +
              '"><b>' +
              rich(title) +
              "</b><small>Chương " +
              ch +
              " · " +
              tabs[p][0] +
              "</small></a>",
          )
          .join("")
      : "<p>Không tìm thấy kết quả. Hãy thử mã bài hoặc một từ ngắn hơn.</p>";
    hits
      .querySelectorAll("a")
      .forEach((a) => (a.onclick = () => searchDialog.close()));
  }
  query.oninput = (e) => {
    if (!e.isComposing) update();
  };
  query.addEventListener("compositionend", update);
  update();
}
topBar.querySelector(".search-trigger").onclick = searchOpen;
document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    if (document.querySelector(".quiz-dialog[open], #slideDialog[open]")) return;
    searchOpen();
  }
});
function chapterProgress(ch) {
  const marked = (records) =>
    Object.entries(records).filter(
      ([key, on]) => on && key.startsWith(ch + "/"),
    ).length;
  return (
    "Đã học " +
    marked(state.learned) +
    "/" +
    SECTION_COUNTS[ch - 1] +
    " mục · Đã trả lời " +
    tally(ch).done +
    "/" +
    CHAPTERS[ch - 1].quiz +
    " câu · Đã ôn " +
    marked(state.reviewed) +
    "/" +
    PRACTICE_COUNTS[ch - 1] +
    " bài"
  );
}
function home() {
  const { done, right } = tally(),
    pct = Math.round(done / 2);
  return (
    '<div class="crumb">' +
    svg("library") +
    " Thư viện học tập " +
    svg("chevron-right") +
    ' Tổng quan</div><section class="hero"><div class="hero-copy"><div class="hero-label"><span></span>Giáo trình tương tác</div><h1 tabindex="-1">Học máy</h1><p>Nắm vững nguyên lý, luyện tính tay và tự tin bước vào kỳ thi vấn đáp.</p><div class="hero-actions"><a class="hero-btn" href="' +
    attr(state.last || route(1)) +
    '">' +
    (state.last ? "Tiếp tục học" : "Bắt đầu học") +
    svg("arrow-right") +
    '</a><a href="#/trac-nghiem" class="hero-secondary">Trắc nghiệm toàn môn</a><a href="#chuong-trinh" class="hero-secondary" id="browse">Xem chương trình ' +
    svg("chevron-down") +
    '</a></div></div><img src="assets/figures/surface.svg" alt="Mặt hàm mất mát theo hai trọng số với các đường đồng mức"></section>' +
    '<section id="chuong-trinh" class="overview"><div><div class="section-head"><div class="kicker">Lộ trình học tập</div><h2>Chương trình học</h2></div><div class="course-grid">' +
    CHAPTERS.map(
      (c) =>
        '<a class="course-card color-' +
        c.id +
        '" href="' +
        route(c.id) +
        '"><div class="card-top"><span class="tile">' +
        svg(c.icon) +
        '</span><span class="overline">Chương ' +
        c.num +
        "</span>" +
        svg("arrow-right") +
        "</div><h3>" +
        esc(c.title) +
        "</h3><p>" +
        esc(c.desc) +
        '</p><div class="card-meta">' +
        svg("list-checks") +
        c.quiz +
        " câu trắc nghiệm</div></a>",
    ).join("") +
    '</div></div><aside class="dash-side"><div class="panel progress-card"><div class="kicker">Theo dõi học tập</div><h3>Tiến độ của bạn</h3><div class="ring" style="--pct:' +
    pct +
    '%"><strong>' +
    pct +
    '<small>%</small></strong></div><p>Trắc nghiệm đã hoàn thành</p><div class="stat"><span>Đã trả lời</span><b>' +
    done +
    ' / 200</b></div><div class="stat"><span>Trả lời đúng</span><b>' +
    right +
    '</b></div></div><div class="exam-note">' +
    svg("graduation-cap") +
    '<h3>Ôn thi vấn đáp</h3><p>Thi cuối kỳ chiếm <b>50%</b> điểm học phần. Tập nói thành lời trước khi mở lời giải.</p><a href="' +
    route(1, "thuc-hanh") +
    '">Luyện vấn đáp ' +
    svg("arrow-right") +
    "</a></div></aside></section>"
  );
}
let revision = 0;
async function render(move = true) {
  const token = ++revision;
  const [, type, n, part = "ly-thuyet", encoded = ""] = location.hash
    .replace(/^#/, "")
    .split("/");
  const ch = Number(n),
    c = CHAPTERS[ch - 1];
  let id = "";
  try {
    id = decodeURIComponent(encoded);
  } catch {
    /* Open the first item for malformed links. */
  }
  const isCourse = type === "chuong" && c && Object.hasOwn(tabs, part);
  rail.innerHTML = sidebar(isCourse ? ch : 0);
  if (lookup.open) lookup.close();
  document.querySelector("#slideDialog[open]")?.close();
  if (restoreQuiz()) return;
  if (type === "trac-nghiem" || part === "trac-nghiem" || !isCourse) studying=null;
  try {
    if (type === "trac-nghiem") return await allQuiz(n, token, move);
  if (!isCourse) {
    main.innerHTML = home();
    document.title = "Học máy · Giáo trình tương tác";
    document.getElementById("browse").onclick = (e) => {
      e.preventDefault();
      document.getElementById("chuong-trinh").scrollIntoView();
    };
    if (move) {
      main.querySelector("h1").focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
    return;
  }
    await Promise.all([
      loadPart(ch, tabs[part][1]),
      loadStudy(ch),
      ...(part === "ly-thuyet"
        ? [loadPart(ch, "quiz"), loadPart(ch, "slides"), loadPart(ch,"practice")]
        : []),
    ]);
    if (token !== revision) return;
    const bank = COURSE[ch],
      items = bank[tabs[part][1]],
      selected = items.find((v) => v.id === id) || items[0];
    document.title = c.title + " · " + tabs[part][0] + " · Học máy";
    state.last = location.hash;
    save();
    const chapterIntro = part === "trac-nghiem"
      ? `<div class="quiz-chapter"><h1 tabindex="-1">Chương ${c.num} · ${esc(c.short)}</h1></div>`
      : '<div class="crumb"><a href="#/">Tổng quan</a>' +
      svg("chevron-right") +
      "Chương " +
      c.num +
      '</div><div class="chapter-head"><div class="kicker">Chương ' +
      c.num +
      ' / 08</div><h1 tabindex="-1">' +
      esc(c.title) +
      "</h1><p>" +
      esc(c.desc) +
      '</p><small id="chapterProgress">' +
      chapterProgress(ch) +
      '</small></div>';
    main.innerHTML = chapterIntro + '<nav class="tabs" aria-label="Phân hệ">' +
      Object.entries(tabs)
        .map(
          ([p, v]) =>
            "<a " +
            (p === part ? 'aria-current="page"' : "") +
            ' href="' +
            route(ch, p) +
            '">' +
            svg(v[2]) +
            v[0] +
            "</a>",
        )
        .join("") +
      "</nav>" +
      (part === "ly-thuyet"
        ? lessonPanel(ch, items, bank.quiz, id)
        : part === "trac-nghiem"
          ? quizPanel(ch, items, id)
          : practicePanel(ch, items, id));
    if (part === "trac-nghiem") wireQuiz(ch, items);
    else wireLessons(ch, selected.id);
    if (move && part === "trac-nghiem") return focusQuestion(id);
    if (move) {
      main.querySelector("h1").focus({ preventScroll: true });
      window.scrollTo(0, 0);
      if (part === "ly-thuyet") studyPosition(location.hash.split("/")[5]);
      if (part === "thuc-hanh" && id)
        document.getElementById("practice-" + id)?.scrollIntoView();
    }
  } catch (e) {
    if (token === revision) {
      main.innerHTML =
        "<h1>Chưa mở được bài học</h1><p>Kiểm tra tệp trong thư mục giáo trình và tải lại trang.</p>";
      console.error(e);
    }
  }
}
document.querySelector(".skip").onclick = (e) => {
  e.preventDefault();
  main.focus();
};
window.addEventListener("hashchange", () => render());
render();
