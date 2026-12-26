// Long-form lessons share the same section links, math, figures and optional Python walkthrough.
const Book = (() => {
  const codeBlock=(code,label)=>`<pre tabindex="0" aria-label="${attr(label)}"><code>${esc(code)}</code></pre>`;
  function blocks(rows,p) {
    return rows.map(row=>{
      if(typeof row==="string")return `<p>${rich(row)}</p>`;
      const [type,a,...rest]=row;
      switch(type) {
        case "plot": return Logistic.pictures[a]();
        case "drawing": return drawing(a);
        
        case "output": return codeBlock(p.output,"Kết quả chạy mẫu");
        case "snippet": return codeBlock(a,"Thử đổi dữ kiện");
        case "resultImage": return figure(a,`<img loading="lazy" src="assets/ensemble/${attr(rest[0])}.png" alt="${attr(a)}">`,esc(rest[1]));
        case "lab": return `<div class="lr-demo" data-lab="${attr(a)}"></div>`;
        case "h": return p?`<h2>${rich(a)}</h2>`:`<h4>${rich(a)}</h4>`;
        case "math": return `<div class="lr-equation">${rich(a)}</div>`;
        case "aside": return `<p class="lr-note">${rich(a)}</p>`;
        case "ask": return `<details class="lr-ask"><summary>${rich(a)}</summary>${blocks(rest,p)}</details>`;
        case "oral": return `<div class="lr-talk"><strong>${rich(a)}</strong>${blocks(rest)}</div>`;
        case "grid": return `<div class="lr-table" tabindex="0" role="region" aria-label="${attr(a)}"><table><caption>${esc(a)}</caption>${rest.map((r,i)=>"<tr>"+r.map((v,j)=>{
          const tag=i&&j?"td":"th";
          return `<${tag}${tag==="th"?' scope="'+(i?"row":"col")+'"':""}>${rich(v)}</${tag}>`;
        }).join("")+"</tr>").join("")}</table></div>`;
        case "traps": return `<div class="warn lr-traps">${blocks([["grid",a,...rest]])}</div>`;
        case "batch": return blocks(COURSE[5].practice.find(item=>item.id===a).tutorial);
        case "iris": return `<div class="lr-demo"><strong>${esc(a)}</strong><div data-iris></div>
          <button type="button" class="soft">Đặt lại bông thứ 42</button></div>`;
        case "code": {
          const chunk=p.code.split("\n\n")[a];
          const dataEnd=chunk.lastIndexOf('"""');
          if(dataEnd<0)return codeBlock(chunk,"Mã Python · chặng "+(a+1));
          return `<details class="lr-ask"><summary>Xem 100 mẫu trong biến samples</summary>
            ${codeBlock(chunk.slice(0,dataEnd+3),"Dữ liệu Iris")}</details>`+
            codeBlock(chunk.slice(dataEnd+3).trimStart(),"Đọc dữ liệu");
        }
        case "result": return `<pre class="stdout" tabindex="0" aria-label="Kết quả chạy mẫu">${esc(p.output)}</pre>`+
          ["loss","boundary"].map((key,i)=>figure(rest[i],`<img loading="lazy" src="assets/logistic/iris-${key}.png" alt="${attr(rest[i])}">`,esc(i?rest[2]:a))).join("");
        default: throw Error("Unknown book block "+type);
      }
    }).join("");
  }
  function lesson(ch,s) {
    return `<div class="lr-tools">${glossaryButton}</div>`+s.book.map(([id,short,title,...body],i)=>
      `<section class="${id==="luyen"?"lr-end":"reading"}${i===0?" start":""}" id="${id}" tabindex="-1">
        <h3><span>${String(i+1).padStart(2,"0")}</span>${esc(title)}</h3>${blocks(body)}
        ${id==="luyen"?`<div class="steps">${COURSE[ch].guide.lessons[s.id][4].map(pid=>{
          const item=COURSE[ch].practice.find(p=>p.id===pid);
          return `<a href="${route(ch,"thuc-hanh",pid)}">${esc(item.title)}</a>`;
        }).join("")}</div>`:""}</section>`).join("");
  }
  function toc(ch,s,sections) {
    const i=sections.indexOf(s);
    const next=sections[i+1]?.book?sections[i+1]:null;
    const other=next||sections[i-1];
    return `<nav class="lr-toc panel" aria-label="Mục lục bài học">
      <div class="lr-top"><strong>Trong bài này</strong>
        <select aria-label="Đến phần trong bài">${s.book.map(([id,name],i)=>`<option value="${id}">${i+1}. ${esc(name)}</option>`).join("")}</select>
        <details><summary>Chương ${ch}</summary><div>${sections.map((item,i)=>`<a href="${route(ch,"ly-thuyet",item.id)}" ${item===s?'aria-current="page"':""}>${i+1}. ${esc(item.title)}</a>`).join("")}</div></details>
      </div>
      <div class="lr-links">${s.book.map(([id,name],i)=>`<button type="button" data-place="${id}"><span>0${i+1}</span>${esc(name)}</button>`).join("")}</div>
      <div class="lr-track"><div></div></div>
      <a class="lr-other" href="${route(ch,"ly-thuyet",other.id)}">${next?"Tiếp theo · ":"← "}${esc(other.title)}${next?" →":""}</a></nav>`;
  }
  let scrolling;
  function bindToc() {
    scrolling?.abort();
    scrolling=new AbortController();
    const nav=main.querySelector(".lr-toc"),select=nav.querySelector("select"),menu=nav.querySelector("details");
    const buttons=[...nav.querySelectorAll("[data-place]")], targets=buttons.map(b=>document.getElementById(b.dataset.place));
    const track=nav.querySelector(".lr-track div");
    const go=id=>{
      const section=document.getElementById(id);
      menu.open=false;
      section.focus({preventScroll:true});
      section.scrollIntoView();
    };
    for(const b of buttons)b.onclick=()=>go(b.dataset.place);
    select.onchange=()=>go(select.value);
    nav.onkeydown=e=>{if(e.key==="Escape"){menu.open=false;menu.querySelector("summary").focus()}};
    nav.onfocusout=e=>{if(!menu.contains(e.relatedTarget))menu.open=false};
    function sync(){
      if(!nav.isConnected){ scrolling.abort(); return; }
      const pos=targets.map(t=>t.getBoundingClientRect().top);
      const at=innerHeight+scrollY>=document.documentElement.scrollHeight-2?targets.length-1:
        Math.max(0,pos.findLastIndex(y=>y<=Math.min(240,innerHeight*.4)));
      if(buttons[at].getAttribute("aria-current")!=="location"){
        select.selectedIndex=at;
        buttons.forEach((b,i)=>i===at?b.setAttribute("aria-current","location"):b.removeAttribute("aria-current"));
      }
      const end=targets.at(-1).getBoundingClientRect().bottom;
      const progress=(160-pos[0])/Math.max(1,end-pos[0]-innerHeight+160);
      track.style.width=Math.min(100,Math.max(0,100*progress))+"%";
    }
    window.addEventListener("scroll",sync,{passive:true,signal:scrolling.signal});
    window.addEventListener("resize",sync,{signal:scrolling.signal});
    sync();
  }
  function practice(ch,p) {
    return `<div class="lr-practice"><p class="lr-note">${rich(p.hint)}</p>
      ${p.code?`<div class="code-head"><b>Python · ${esc(p.tools || "NumPy và Matplotlib")}</b><button class="soft copy">${svg("copy")}Sao chép toàn bộ</button></div>
        <div><details class="lr-ask"><summary>Xem chương trình đầy đủ</summary>${codeBlock(p.code,p.title)}</details></div>`:""}
      ${blocks(p.tutorial,p)}
      ${p.topic?`<a class="soft" href="${route(ch,"ly-thuyet",p.topic)}">${svg("book-open")} Xem lại lý thuyết</a>`:
      `<a class="soft" href="${route(5,p.code?"ly-thuyet":"thuc-hanh",p.code?"bce":"s6-b2")}">${p.code?"Ôn cách tính gradient":"Tiếp theo · Tự viết Logistic trên Iris"} ${svg("arrow-right")}</a>`}</div>`;
  }
  return {lesson,toc,bindToc,practice,blocks};
})();
