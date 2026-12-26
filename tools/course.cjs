const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = path.resolve(__dirname, "..");
const read = (name) => fs.readFileSync(path.join(root, name), "utf8");
const parts = ["theory", "quiz", "practice", "slides", "guide"];
function loadCourse() {
  const context = vm.createContext({});
  vm.runInContext(read("content/catalog.js"), context);
  for(const file of ["content/terms.js", "app/explain-14.js", "app/explain-58.js"]){
    context.window ||= {};
    vm.runInContext(read(file),context);
  }
  for (let ch = 1; ch <= 8; ch++) {
    for (const part of parts) {
      const file =
        "content/ch" + String(ch).padStart(2, "0") + "/" + part + ".js";
      const source = read(file);
      const expected = "COURSE[" + ch + "]." + part + " = ";
      if (!source.startsWith(expected)) throw Error(file);
      JSON.parse(source.trim().slice(expected.length, -1));
      new vm.Script(source, { filename: file }).runInContext(context);
    }
  }
  return JSON.parse(
    vm.runInContext(
      "JSON.stringify({chapters:CHAPTERS,bank:COURSE,sources:SOURCES,terms:TERMS,ex:window.EXPLAINERS})",
      context,
    ),
  );
}
function searchSource({ chapters, bank, terms, ex }) {
  const index = [];
  for (const c of chapters) {
    const b = bank[c.id];
    for (const s of b.theory)
      index.push([
        c.id,
        "ly-thuyet",
        s.id,
        s.title,
        [
          ...s.body,
          ...(s.book || []).flat(Infinity),
          ...Object.values(terms).filter(t=>t[4]===s.id).map(t=>t[0].replaceAll("|"," ")),
          ...bank[c.id].guide.lessons[s.id].slice(0,4),
          ...b.guide.viva[s.id],
          // Index concept names, never option analyses, keys or variant solutions.
          ...b.quiz.filter(q=>q.topic===s.id).map(q=>b.guide.checks[q.id]?.[0]||""),
          ...ex[s.id].anatomy.flatMap(a=>[a.sym,a.name]),
          ex[s.id].intuition.headline,
          s.example,
          s.formula,
          s.recall,
          s.condition,
          s.trap,
          ...(s.extension ? [s.extension.title, ...s.extension.body] : []),
          ...s.slides.flatMap(([f, a, z]) => b.slides[f].slice(a - 1, z)),
        ].join(" "),
      ]);
    for (const q of b.quiz)
      index.push([
        c.id,
        "trac-nghiem",
        q.id,
        q.label + " · " + q.prompt,
        q.id + " " + b.theory.find((s) => s.id === q.topic).title,
      ]);
    for (const p of b.practice)
      index.push([
        c.id,
        "thuc-hanh",
        p.id,
        p.label + " · " + p.title,
        [p.prompt,b.guide.python[p.id],...(p.tutorial || []).flat(Infinity)].join(" "),
      ]);
  }
  return "const SEARCH_INDEX = " + JSON.stringify(index) + ";\n";
}
module.exports = { root, read, loadCourse, searchSource };
