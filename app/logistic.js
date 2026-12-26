// Chapter 5.1 only. The reader, answer sheets and glossary share these plots.
const Logistic = (() => {
  const fmt = (n,k=2) => Number(n.toFixed(k)).toLocaleString("vi-VN",{maximumFractionDigits:k});
  const prob = z => 1/(1+Math.exp(-z));
  const logit = p => Math.log(p/(1-p));
  const ink = "var(--ink)", blue = "var(--link)", red = "var(--bad)";
  const dot = (x,y,c=blue,r=4.8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="var(--surface)" stroke-width="1.5"/>`;
  const line = (x,y,u,v,c="var(--edge)",dash="",w=1) =>
    `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash||'none'}"/>`;
  const label = (x,y,t,anchor="middle",c=ink) => `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${c}">${esc(t)}</text>`;
  const frame = (alt,body,h=206) => `<svg class="lr-chart" viewBox="0 0 360 ${h}" role="img" aria-label="${attr(alt)}">${body}</svg>`;
  // The coordinate window leaves room for ticks and both axis names, even on a phone.
  function chart(alt,xTitle,yTitle,xTicks,yTicks,paint) {
    const scale = (v,t) => (v-t[0])/(t.at(-1)-t[0]);
    const X = v => 39+298*scale(v,xTicks), Y = v => 159-126*scale(v,yTicks);
    const curve = (f,c=blue,a=xTicks[0],b=xTicks.at(-1),dash="none") => {
      const pts=Array.from({length:241},(_,i)=>{
        const x=a+(b-a)*i/240;
        return X(x).toFixed(2)+","+Y(f(x)).toFixed(2);
      });
      return `<polyline points="${pts.join(" ")}" fill="none" stroke="${c}" stroke-width="2.8" stroke-dasharray="${dash}"/>`;
    };
    return frame(alt,label(8,17,yTitle,"start")+label(188,201,xTitle)+
      xTicks.map(x=>line(X(x),33,X(x),159)+label(X(x),178,fmt(x))).join("")+
      yTicks.map(y=>line(39,Y(y),337,Y(y))+label(31,Y(y)+5,fmt(y),"end")).join("")+
      paint(X,Y,curve));
  }
  const hours = [[0.5,0.75,1,1.25,1.5,1.75,2,2.5,3,3.5],[1.75,2.25,2.75,3.25,4,4.25,4.5,4.75,5,5.5]];
  const ticks = [0,1,2,3,4,5,6];
  function hoursPlot() {
    const title="Kết quả thi của 20 sinh viên";
    return figure(title,chart(title,"Số giờ ôn","Kết quả  ·  1 đỗ, 0 trượt",ticks,[0,1],(X,Y)=>
      line(X(1.75),Y(0),X(1.75),Y(1),ink,"4 4",1.6)+
      label(X(1.75)+6,89,"1,75 giờ","start")+
      hours[0].map(x=>dot(X(x),Y(0),red,5.6)).join("")+
      hours[1].map(x=>`<rect x="${X(x)-5}" y="${Y(1)-5}" width="10" height="10" fill="${blue}"/>`).join("")),
      "Slide 5.1, tr. 7–8 và 20. Đếm 10 ô vuông ở hàng đỗ và 10 chấm tròn ở hàng trượt. Nét đứt nối hai bạn cùng ôn 1 giờ 45 phút.");
  }
  function penaltyPlot() {
    return figure("Hai lần cùng đoán sai",frame("Nhãn 0, xác suất trượt giảm từ 40% xuống 1%",[.6,.99].map((p,i)=>{
      const y=15+65*i;
      return label(8,y,"Đỗ "+fmt(p*100)+"%","start",blue)+label(350,y,"Trượt "+fmt((1-p)*100)+"%","end",red)+
        `<rect x="8" y="${y+9}" width="344" height="20" fill="${red}"/><rect x="8" y="${y+9}" width="${344*p}" height="20" fill="${blue}"/>`;
    }).join(""),116),"Đọc phần bên phải mỗi thanh. Khi kết quả là trượt, dự báo thứ hai chỉ dành 1 phần trong 100 cho điều đã xảy ra.");
  }
  function slopes() {
    const title="Độ dốc khi nhãn thật là 1";
    return figure(title,chart(title,"Điểm z","Đạo hàm theo z",[-6,-4,-2,0,2,4,6],[-1,-.5,0],(X,Y,curve)=>
      curve(z=>prob(z)-1)+curve(z=>2*(prob(z)-1)*prob(z)*(1-prob(z)),red,-6,6,"6 3")+
      label(X(-4),Y(-.33),"MSE","middle",red)+label(X(-4),Y(-.8),"BCE","middle",blue)),
      "Bắt đầu bên trái, nơi máy rất chắc rằng y = 0. Nét đứt của sai số bình phương sát mức 0 rồi đi xuống. Nét liền của BCE bắt đầu sát −1 và tăng dần.");
  }
  function scores() {
    const title="Từ điểm số đến xác suất";
    return figure(title,chart(title,"Điểm z","Xác suất p",[-6,-3,0,3,6],[0,.5,1],(X,Y,curve)=>
      curve(prob)+[-Math.log(3),0,Math.log(3)].map(z=>dot(X(z),Y(prob(z)))).join("")+
      label(X(-3),Y(.24),"¼")+label(X(3),Y(.68),"¾")),
      "Ba chấm ứng với −ln 3, 0 và ln 3. Từ trái qua phải, xác suất tăng từ ¼ qua ½ đến ¾. Ở hai đuôi, khoảng cách tới 0 hoặc 1 nhỏ hơn bề dày nét vẽ.");
  }
  function stepPlot() {
    const title="Xác suất trước và sau một lần cập nhật";
    return figure(title,chart(title,"Đặc trưng x","Xác suất p",[0,1,2,3,4,5],[0,.5,1],(X,Y,curve)=>{
      const old=x=>prob(.5*x-1.5), after=x=>prob(.581023319371*x-1.544823570228);
      return curve(old,ink,0,5,"5 4")+curve(after)+[1,2,4].map(x=>dot(X(x),Y(after(x)))).join("")+
        line(X(2.659),Y(0),X(2.659),Y(.5),blue,"3 3",2);
    }),"Đường nét đứt ban đầu cắt mức 0,5 tại x = 3. Đường liền mới cắt tại x ≈ 2,659. Cả ba xác suất đều tăng, mạnh nhất ở x = 4.");
  }
  function zeroColumn() {
    const title="Hai sai lệch khác nhau cùng nhân với cột số 0";
    const rows=["Sai lệch","Cột j","Tích"].map((t,i)=>label(60+120*i,20,t)).join("")+
      ["+0,7","−0,4"].map((r,i)=>{
        const y=55+i*38;
        return label(60,y,r)+label(120,y,"×")+label(180,y,"0","middle",blue)+
          label(240,y,"=")+label(300,y,"0");
      }).join("");
    return figure(title,frame(title,'<rect x="154" y="28" width="52" height="77" fill="var(--bluewash)"/>'+rows,112),
      "Đọc ngang để tính từng tích. Cộng dọc cột cuối rồi chia 2 được 0. Nếu thay cột giữa bằng hai số 1, trung bình sẽ là 0,15.");
  }
  function branches(p) {
    const title="Cùng một dự báo, chọn phần ứng với nhãn thật";
    return figure(title,frame(title,
      label(8,18,"p = "+fmt(p),"start",blue)+label(352,18,"1 − p = "+fmt(1-p),"end",red)+
      `<rect x="8" y="29" width="344" height="24" fill="${red}"/><rect x="8" y="29" width="${344*p}" height="24" fill="${blue}"/>`+
      label(8,79,"y = 1  →  "+fmt(-Math.log(p),3),"start",blue)+
      label(352,79,"y = 0  →  "+fmt(-Math.log(1-p),3),"end",red),90),
      "Hai phần của thanh cộng thành 1. Lấy âm log của độ dài tương đối bên trái nếu y = 1, bên phải nếu y = 0. Phần ngắn hơn chịu phạt lớn hơn.");
  }
  const pictures={hours:hoursPlot,penalty:penaltyPlot,slopes,scores,step:stepPlot,
    zeroColumn,loss80:()=>branches(.8),loss90:()=>branches(.9)};
  const control = ([key,title,min,max,step,val]) =>
    `<div class="sim-ctrl"><label for="lr${key}">${title}<b id="lrV${key}"></b></label>
      <input type="range" id="lr${key}" min="${min}" max="${max}" step="${step}" value="${val}"></div>`;
  function ranges(el,fields,render,extra="") {
    el.innerHTML=`<div class="lr-lab">${extra}<div class="sim-controls">${fields.map(control).join("")}</div>
      <div class="sim-svg-wrap"></div><output aria-live="polite"></output></div>`;
    const draw=()=>{
      const values=fields.map(([key])=>{
        const v=Number(el.querySelector("#lr"+key).value);
        el.querySelector("#lrV"+key).textContent=fmt(v,4);
        return v;
      });
      const [plot,readout]=render(...values);
      el.querySelector(".sim-svg-wrap").innerHTML=plot;
      el.querySelector("output").innerHTML=readout;
    };
    el.querySelectorAll("input").forEach(input=>input.oninput=draw);
    draw();
    return draw;
  }
  function sigmoid(el) {
    ranges(el,[["X","Giờ ôn x",0,6,.25,4],["T","Ngưỡng τ",.05,.95,.05,.5],
      ["W","Trọng số w", -3,3,.25,.5],["B","Hệ số chặn b",-6,6,.25,-1.5]],(x,t,w,b)=>{
      const z=w*x+b,p=prob(z),cut=logit(t),edge=w?(cut-b)/w:null;
      const crossing=w===0 ? "Cả đường nằm "+(b===cut?"đúng trên":b>cut?"trên":"dưới")+" ngưỡng." :
        `Cắt tại x ≈ ${fmt(edge,3)} giờ${edge<0||edge>6?" (ngoài khung)":""}. Lớp 1 ở bên ${w>0?"phải":"trái"}, kể cả điểm cắt.`;
      const curve=chart("Xác suất đỗ theo giờ ôn, nét đứt ngang là ngưỡng","Giờ ôn x","p khi u = 0",ticks,[0,.5,1],(X,Y,path)=>
        path(v=>prob(w*v+b))+line(39,Y(t),337,Y(t),red,"6 4",2)+
        (w&&edge>=0&&edge<=6?line(X(edge),Y(0),X(edge),Y(t),red,"3 3",2):"")+dot(X(x),Y(p)));
      // Clip the two half-planes analytically before painting their boundary.
      const bound=v=>cut-b-w*v;
      const plane=chart("Đường biên với đặc trưng thứ hai u. Vùng trên đường thuộc lớp 1","Giờ ôn x","Đặc trưng u",ticks,[-3,0,3],(X,Y,path)=>{
        const ends=w?[(cut-b-3)/w,(cut-b+3)/w].sort((a,b)=>a-b):[0,6];
        const a=Math.max(0,ends[0]),d=Math.min(6,ends[1]);
        const clip=v=>Math.max(-3,Math.min(3,bound(v)));
        const points=[0,...ends.filter(v=>v>0&&v<6),6].map(v=>X(v)+","+Y(clip(v))).join(" ");
        return `<polygon points="39,33 ${points} 337,33" fill="${blue}" opacity=".15"/>`+
          (a<=d&&Math.abs(bound((a+d)/2))<=3?path(bound,red,a,d):"")+
          line(39,Y(0),337,Y(0),ink,"4 4")+dot(X(x),Y(0));
      });
      return [`<div class="lr-pair">${curve}${plane}</div>`,
        `<strong>p ≈ ${p<.00001||p>.99999?fmt(100*p,10):fmt(100*p,3)}% · Lớp ${p>=t?1:0}</strong>
        z = ${fmt(w)} × ${fmt(x)} + (${fmt(b)}) = ${fmt(z,4)}. Odds ≈ ${fmt(Math.exp(z),z < -9?12:4)}.
        ${crossing} Độ dốc theo x tại chấm ≈ ${fmt(w*p*(1-p),5)}.
        <br>Biên hai chiều tại u ≈ ${fmt(cut-b,3)} − (${fmt(w)})x. Vùng tô phía trên và đường biên thuộc lớp 1.`];
    });
  }
  function bce(el) {
    let y=1;
    const draw=ranges(el,[["P","Xác suất đỗ p",.001,.999,.001,.9]],p=>{
      const loss=u=>-Math.log(y?u:1-u);
      const alt="Mức phạt cho nhãn "+y;
      return [chart(alt,"Xác suất đỗ p","BCE · nat",[0,.25,.5,.75,1],[0,2,4,6,7],(X,Y,path)=>
        path(loss,red,.001,.999)+line(X(p),159,X(p),Y(loss(p)),blue,"4 3",2)+dot(X(p),Y(loss(p)))),
        `<strong>${y?"−ln p":"−ln(1 − p)"} = −ln(${fmt(y?p:1-p,3)}) ≈ ${fmt(loss(p),4)} nat</strong>
        Đạo hàm theo z bằng p − y = ${fmt(p-y,3)}. ${y?"Tăng":"Giảm"} z sẽ giảm phạt. ${loss(p)>2?"Mô hình dành rất ít xác suất cho nhãn thật. Hãy nhìn phần đường cong dựng đứng.":"Thử chuyển nhãn và giữ p để so hai nhánh."}`];
    },`<div class="sim-btns"><button type="button" class="soft" aria-pressed="true">Đỗ · y = 1</button>
      <button type="button" class="soft" aria-pressed="false">Trượt · y = 0</button></div>`);
    const buttons=el.querySelectorAll(".sim-btns button");
    buttons.forEach((button,i)=>button.onclick=()=>{
      y=1-i;
      buttons.forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
      draw();
    });
  }

  // Estimates from the Python run before rounding its printed coefficients.
  function bindIris(el,{mu,sd,models}) {
    const draw=ranges(el,[["Length","Dài (cm)",4.3,7,.1,4.5],["Width","Rộng (cm)",2,4.4,.1,2.3]],(length,width)=>{
      const x=(length-mu[0])/sd[0], y=(width-mu[1])/sd[1];
      const values=models.map(([rate,w1,w2,b])=>{
        const z=w1*x+w2*y+b;
        return {rate,z,p:prob(z)};
      });
      const chartBody=values.map(({rate,p},i)=>{
        const cy=42+i*40;
        return label(4,cy+5,"η = "+fmt(rate),"start")+
          line(78,cy,286,cy,"var(--edge)","",10)+
          line(78,cy,78+p*208,cy,blue,"",10)+
          label(355,cy+5,fmt(p*100,2)+"%","end");
      }).join("");
      return [frame("Xác suất Versicolor của ba mô hình",
        label(78,16,"0")+label(182,16,"0,5")+label(286,16,"1")+
        chartBody+line(182,25,182,138,ink,"4 3",2),145),
        `<strong>Sau chuẩn hóa · x₁ ≈ ${fmt(x,4)}, x₂ ≈ ${fmt(y,4)}</strong>`+
        values.map(({rate,z,p})=>`η = ${fmt(rate)} · z ≈ ${fmt(z,4)} · ${p>=.5?"Versicolor":"Setosa"}`).join("<br>")];
    });
    el.nextElementSibling.onclick=()=>{
      el.querySelectorAll("input").forEach(input=>input.value=input.defaultValue);
      draw();
    };
  }
  const codeBlock=(code,label)=>`<pre tabindex="0" aria-label="${attr(label)}"><code>${esc(code)}</code></pre>`;
  function blocks(rows,p) {
    return rows.map(row=>{
      if(typeof row==="string")return `<p>${rich(row)}</p>`;
      const [type,a,...rest]=row;
      switch(type) {
        case "plot": return pictures[a]();
        case "lab": return `<div class="lr-demo" data-lab="${attr(a)}"></div>`;
        case "h": return p?`<h2>${rich(a)}</h2>`:`<h4>${rich(a)}</h4>`;
        case "math": return `<div class="lr-equation">${rich(a)}</div>`;
        case "aside": return `<p class="lr-note">${rich(a)}</p>`;
        case "ask": return `<details class="lr-ask"><summary>${rich(a)}</summary>${blocks(rest)}</details>`;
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
        default: throw Error("Unknown logistic block "+type);
      }
    }).join("");
  }
  function lesson(s) {
    return `<div class="lr-tools">${glossaryButton}</div>`+s.book.map(([id,short,title,...body],i)=>
      `<section class="${id==="luyen"?"lr-end":"reading"}${i===0?" start":""}" id="${id}" tabindex="-1">
        <h3><span>${String(i+1).padStart(2,"0")}</span>${esc(title)}</h3>${blocks(body)}
        ${id==="luyen"?`<div class="steps">${COURSE[5].guide.lessons[s.id][4].map(pid=>{
          const item=COURSE[5].practice.find(p=>p.id===pid);
          return `<a href="${route(5,"thuc-hanh",pid)}">${esc(item.title)}</a>`;
        }).join("")}</div>`:""}</section>`).join("");
  }
  function toc(s,sections) {
    return `<nav class="lr-toc panel" aria-label="Mục lục bài học">
      <div class="lr-top"><strong>Trong bài này</strong>
        <select aria-label="Đến phần trong bài">${s.book.map(([id,name],i)=>`<option value="${id}">${i+1}. ${esc(name)}</option>`).join("")}</select>
        <details><summary>Chương 5</summary><div>${sections.map((item,i)=>`<a href="${route(5,"ly-thuyet",item.id)}" ${item===s?'aria-current="page"':""}>${i+1}. ${esc(item.title)}</a>`).join("")}</div></details>
      </div>
      <div class="lr-links">${s.book.map(([id,name],i)=>`<button type="button" data-place="${id}"><span>0${i+1}</span>${esc(name)}</button>`).join("")}</div>
      <div class="lr-track"><div></div></div>
      <a class="lr-other" href="${route(5,"ly-thuyet",s.id==="sigmoid"?"bce":"sigmoid")}">${s.id==="sigmoid"?"Tiếp theo · Học bằng BCE →":"← Xem lại sigmoid"}</a></nav>`;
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
  function practice(p) {
    return `<div class="lr-practice"><p class="lr-note">${rich(p.hint)}</p>
      ${p.code?`<div class="code-head"><b>Python · NumPy và Matplotlib</b><button class="soft copy">${svg("copy")}Sao chép toàn bộ</button></div>
        <div><details class="lr-ask"><summary>Xem chương trình đầy đủ</summary>${codeBlock(p.code,"Chương trình Iris")}</details></div>`:""}
      ${blocks(p.tutorial,p)}
      <a class="soft" href="${route(5,p.code?"ly-thuyet":"thuc-hanh",p.code?"bce":"s6-b2")}">${p.code?"Ôn cách tính gradient":"Tiếp theo · Tự viết Logistic trên Iris"} ${svg("arrow-right")}</a></div>`;
  }
  return {lesson,toc,bindToc,practice,sigmoid,bce,blocks,bindIris};
})();
