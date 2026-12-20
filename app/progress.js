const STORAGE_KEY = "hocmay.course.v1";
function freshState() {
  return {
    version: 1,
    theme: "system",
    last: "",
    learned: {},
    reviewed: {},
    answers: {},
    drafts: {},
    exams: {},
    history: {},
    attempts: {},
    flags: {},
    confidence: {},
    pool: {},
  };
}
let persistent = true;
function readState() {
  const base = freshState();
  try {
    const text = localStorage.getItem(STORAGE_KEY);
    let saved;
    try {
      saved = JSON.parse(text || "{}");
    } catch {
      saved = {};
    }
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) saved = {};
    for (const key of Object.keys(base)) {
      if (
        Object.hasOwn(saved, key) &&
        saved[key] !== null &&
        typeof saved[key] === typeof base[key] &&
        !Array.isArray(saved[key])
      )
        base[key] = saved[key];
    }
    if (!["system", "light", "dark"].includes(base.theme))
      base.theme = "system";
    if (
      !/^#\/(?:chuong\/[1-8]\/(?:ly-thuyet|trac-nghiem|thuc-hanh)|trac-nghiem)(?:\/[\w.-]+){0,2}$/.test(
        base.last,
      )
    )
      base.last = "";
    localStorage.setItem(STORAGE_KEY, JSON.stringify(base));
  } catch {
    persistent = false;
  }
  return base;
}
let state = readState();
function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    persistent = false;
    toast("Tiến độ chỉ lưu trong phiên này.");
  }
}
function toast(message) {
  const area = document.getElementById("notice");
  area.textContent = message;
  area.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => area.classList.remove("show"), 3200);
}
function theme() {
  const dark =
    state.theme === "dark" ||
    (state.theme === "system" &&
      matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
}
theme();
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", theme);
function correctCount(items) {
  return items.filter((v) => v && v.correct).length;
}
function tally(ch) {
  const records = Object.values(state.answers).filter(
    (v) => v && v.choice && (!ch || v.chapter === ch),
  );
  return { done: records.length, right: correctCount(records) };
}
function rememberResult(q, chapter, choice) {
  const log = state.attempts[q.id] ||= [];
  const previous = state.answers[q.id]?.choice;
  if (!log.length && previous) log.push(previous);
  log.push(choice);
  state.answers[q.id] = {
    chapter,
    choice,
    correct: Boolean(choice) && q.accept.includes(choice),
  };
}
