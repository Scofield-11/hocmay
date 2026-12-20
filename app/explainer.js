const SLIDE_TITLES = [
  "Trực giác đời thường",
  "Giải phẫu công thức",
  "Mô phỏng tương tác",
  "Từng bước tính tay",
  "Phân biệt & Chốt ý",
];

function renderVisualBlock(b) {
  if (!b) return "";
  const head = b.heading
    ? '<div class="ex-block-title">' +
      svg(b.icon || "layers") +
      rich(b.heading) +
      "</div>"
    : "";
  let inner = "";
  if (b.kind === "flow") {
    inner =
      '<div class="vis-flow">' +
      b.items
        .map(
          (it, idx) =>
            (idx ? '<div class="vis-arrow" aria-hidden="true">→</div>' : "") +
            '<div class="vis-node tone-' +
            (it.tone || "blue") +
            '"><span class="vis-badge">' +
            rich(it.badge) +
            "</span><b>" +
            rich(it.title) +
            "</b><span>" +
            rich(it.text) +
            "</span></div>",
        )
        .join("") +
      "</div>";
  } else if (b.kind === "cards") {
    inner =
      '<div class="anat-grid">' +
      b.items
        .map(
          (it) =>
            '<div class="vis-node tone-' +
            (it.tone || "blue") +
            '"><span class="vis-badge">' +
            rich(it.badge) +
            "</span><b>" +
            rich(it.title) +
            "</b><span>" +
            rich(it.text) +
            "</span></div>",
        )
        .join("") +
      "</div>";
  } else if (b.kind === "bars") {
    inner =
      '<div class="vis-bars">' +
      b.items
        .map(
          (it) =>
            '<div class="vis-bar-row"><b>' +
            rich(it.label) +
            '</b><div class="vis-bar-track"><div class="vis-bar-fill fill-' +
            (it.fill || "blue") +
            '" style="width:' +
            Math.max(2, Math.min(100, Number(it.pct))) +
            '%"></div></div><span>' +
            rich(it.val) +
            "</span></div>",
        )
        .join("") +
      "</div>";
  } else if (b.kind === "table") {
    inner =
      '<div class="tablewrap" tabindex="0" role="region" aria-label="Bảng trực quan"><table><thead><tr>' +
      b.headers.map((h) => "<th>" + rich(h) + "</th>").join("") +
      "</tr></thead><tbody>" +
      b.rows
        .map(
          (r) =>
            "<tr>" + r.map((c) => "<td>" + rich(c) + "</td>").join("") + "</tr>",
        )
        .join("") +
      "</tbody></table></div>";
  }
  const note = b.note
    ? '<p style="margin:10px 0 0;font-size:0.93rem;color:var(--muted)">' +
      rich(b.note) +
      "</p>"
    : "";
  return '<div class="vis-board">' + head + inner + note + "</div>";
}

function statCards(items) {
  return items
    .map(
      ([label, val]) =>
        '<div class="sim-stat"><small>' +
        esc(label) +
        "</small><b>" +
        val +
        "</b></div>",
    )
    .join("");
}

const SIMULATORS = {
  hoc(el) {
    el.innerHTML =
      '<div class="sim-controls">' +
      '<div class="sim-ctrl"><label for="sHocE">Lượng kinh nghiệm E (số ảnh đã học) <b id="vHocE">200</b></label><input id="sHocE" type="range" min="20" max="2000" step="20" value="200"></div>' +
      '<div class="sim-ctrl"><label for="sHocN">Độ khó chữ viết mới <b id="vHocN">Vừa</b></label><input id="sHocN" type="range" min="1" max="3" step="1" value="2"></div>' +
      '</div><div class="sim-svg-wrap" id="gHoc"></div><div class="sim-stats" id="stHoc"></div><div class="sim-insight" id="inHoc"></div>';
    const sE = el.querySelector("#sHocE"),
      sN = el.querySelector("#sHocN");
    function draw() {
      const E = Number(sE.value),
        diff = Number(sN.value);
      el.querySelector("#vHocE").textContent = E + " ảnh";
      el.querySelector("#vHocN").textContent = ["Dễ", "Vừa", "Khó"][diff - 1];
      const base = 0.97 - diff * 0.04;
      const acc = Math.min(0.98, Math.max(0.42, base - 0.46 * Math.exp(-E / 360)));
      const correct = Math.round(acc * 20);
      let boxes = "";
      for (let i = 0; i < 20; i++) {
        const x = 16 + (i % 10) * 51,
          y = i < 10 ? 26 : 112,
          ok = i < correct;
        boxes +=
          '<rect x="' + x + '" y="' + y + '" width="43" height="62" rx="7" fill="' +
          (ok ? "#dcfce7" : "#fee2e2") + '" stroke="' + (ok ? "#16a34a" : "#dc2626") + '" stroke-width="2"/>' +
          '<text x="' + (x + 21) + '" y="' + (y + 30) + '" text-anchor="middle" font-size="18" font-weight="700" fill="#1e293b">' +
          ((i * 3 + diff) % 10) + "</text>" +
          '<text x="' + (x + 21) + '" y="' + (y + 51) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' +
          (ok ? "#166534" : "#991b1b") + '">' + (ok ? "Đúng" : "Sai") + "</text>";
      }
      el.querySelector("#gHoc").innerHTML =
        '<svg viewBox="0 0 540 195" role="img" aria-label="20 ảnh chữ số kiểm thử mới"><text x="16" y="16" font-size="12" font-weight="700" fill="currentColor">20 ảnh kiểm tra của người viết mới (chưa từng gặp lúc học):</text>' +
        boxes + "</svg>";
      const risk = (1 - correct / 20).toFixed(2);
      el.querySelector("#stHoc").innerHTML = statCards([
        ["Nhiệm vụ T", "Đọc số 0–9"],
        ["Kinh nghiệm E", E + " mẫu"],
        ["Thước đo P (Accuracy)", ((correct / 20) * 100).toFixed(0) + "% (" + correct + "/20)"],
        ["Rủi ro lỗi R̂(f)", risk],
      ]);
      el.querySelector("#inHoc").textContent =
        E < 150
          ? "Kinh nghiệm E còn quá ít: máy mới thấy vài kiểu nét chữ nên đoán trật nhiều trên người viết mới (rủi ro R̂ cao)."
          : E < 900
            ? "Khi tăng kinh nghiệm E, bộ tham số θ được chỉnh tốt hơn: số thẻ xanh (đoán đúng) tăng rõ rệt — đây chính là bằng chứng máy đã HỌC!"
            : "Kinh nghiệm E đã dồi dào: độ chính xác P tiến dần tới ngưỡng bão hòa, chỉ còn sót vài chữ viết quá ẩu.";
    }
    sE.oninput = sN.oninput = draw;
    draw();
  },

  "kieu-hoc"(el) {
    const modes = [
      {
        name: "Hồi quy (Có giám sát)",
        sig: "Có cột nhãn y là SỐ THỰC",
        yHead: "Giá bán y (tỷ)",
        rows: [["50 m²", "2 phòng", "2,45"], ["72 m²", "3 phòng", "3,60"], ["95 m²", "3 phòng", "4,85"]],
        out: "Dự báo con số liên tục: ŷ = 3,12 tỷ đồng",
        svg: '<line x1="60" y1="150" x2="460" y2="35" stroke="#2563eb" stroke-width="3"/><circle cx="110" cy="135" r="7" fill="#16a34a"/><circle cx="230" cy="100" r="7" fill="#16a34a"/><circle cx="370" cy="62" r="7" fill="#16a34a"/><circle cx="290" cy="84" r="9" fill="#f59e0b" stroke="#1e293b" stroke-width="2"/><text x="305" y="90" font-size="13" font-weight="700" fill="currentColor">Nhà mới → 3,12 tỷ</text>',
      },
      {
        name: "Phân loại (Có giám sát)",
        sig: "Có cột nhãn y là LỚP / NHÓM",
        yHead: "Nhãn y (Lớp)",
        rows: [["98 triệu", "Đêm 2h", "Gian lận (1)"], ["150 nghìn", "Trưa 12h", "Bình thường (0)"], ["75 triệu", "Đêm 3h", "Gian lận (1)"]],
        out: "Dự báo nhãn lớp rời rạc: Gian lận hay Bình thường (mã 0/1 vẫn là lớp!)",
        svg: '<line x1="270" y1="18" x2="270" y2="165" stroke="#dc2626" stroke-dasharray="6 4" stroke-width="3"/><circle cx="130" cy="65" r="9" fill="#2563eb"/><circle cx="165" cy="115" r="9" fill="#2563eb"/><circle cx="375" cy="60" r="9" fill="#dc2626"/><circle cx="410" cy="120" r="9" fill="#dc2626"/><text x="85" y="155" font-size="13" font-weight="700" fill="var(--link)">Lớp 0: Thường</text><text x="340" y="155" font-size="13" font-weight="700" fill="var(--bad)">Lớp 1: Gian lận</text>',
      },
      {
        name: "Không giám sát (Phân cụm)",
        sig: "KHÔNG có cột y (Chỉ có X)",
        yHead: "Không có nhãn y",
        rows: [["Mua 20 lần", "Chi 18 tr", "—"], ["Mua 2 lần", "Chi 0,5 tr", "—"], ["Mua 19 lần", "Chi 16 tr", "—"]],
        out: "Tự khám phá cấu trúc: gom các điểm gần nhau thành cụm A, cụm B",
        svg: '<circle cx="155" cy="92" r="54" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="5 4"/><circle cx="385" cy="92" r="54" fill="none" stroke="#16a34a" stroke-width="2" stroke-dasharray="5 4"/><circle cx="140" cy="80" r="7" fill="#2563eb"/><circle cx="170" cy="105" r="7" fill="#2563eb"/><circle cx="370" cy="82" r="7" fill="#16a34a"/><circle cx="402" cy="102" r="7" fill="#16a34a"/><text x="115" y="164" font-size="13" font-weight="700" fill="currentColor">Cụm tự tìm 1</text><text x="345" y="164" font-size="13" font-weight="700" fill="currentColor">Cụm tự tìm 2</text>',
      },
      {
        name: "Học tăng cường",
        sig: "Tương tác nhận Phần thưởng (+/-)",
        yHead: "Thưởng / Phạt",
        rows: [["Ô (1,1) → Đi phải", "Gần đích", "+1 điểm"], ["Ô (1,2) → Rơi hố", "Thất bại", "−10 điểm"], ["Ô (2,3) → Tới đích", "Thắng", "+50 điểm"]],
        out: "Học chính sách chọn hành động để tổng phần thưởng tích lũy lớn nhất",
        svg: '<rect x="90" y="45" width="75" height="75" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><rect x="225" y="45" width="75" height="75" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><rect x="360" y="45" width="75" height="75" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="127" y="88" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Tác tử</text><text x="262" y="88" text-anchor="middle" font-size="14" font-weight="700" fill="#991b1b">−10</text><text x="397" y="88" text-anchor="middle" font-size="14" font-weight="700" fill="#166534">+50</text><path d="M165 65 Q262 8 358 65" fill="none" stroke="#16a34a" stroke-width="3"/>',
      },
    ];
    let cur = 0;
    el.innerHTML = '<div class="sim-btns" id="bKieu"></div><div id="tKieu"></div><div class="sim-svg-wrap" id="gKieu"></div><div class="sim-insight" id="inKieu"></div>';
    function draw() {
      const m = modes[cur];
      el.querySelector("#bKieu").innerHTML = modes
        .map((x, i) => '<button type="button" class="' + (i === cur ? "primary" : "soft") + '" data-i="' + i + '">' + esc(x.name) + "</button>")
        .join("");
      el.querySelectorAll("#bKieu button").forEach((b) => (b.onclick = () => { cur = Number(b.dataset.i); draw(); }));
      el.querySelector("#tKieu").innerHTML =
        '<div class="tablewrap"><table><thead><tr><th>Đặc trưng x₁</th><th>Đặc trưng x₂</th><th>' +
        esc(m.yHead) + "</th></tr></thead><tbody>" +
        m.rows.map((r) => "<tr><td>" + esc(r[0]) + "</td><td>" + esc(r[1]) + "</td><td><b>" + esc(r[2]) + "</b></td></tr>").join("") +
        "</tbody></table></div>";
      el.querySelector("#gKieu").innerHTML = '<svg viewBox="0 0 520 175" role="img" aria-label="Minh họa kiểu học">' + m.svg + "</svg>";
      el.querySelector("#inKieu").textContent = "Tín hiệu lúc học: " + m.sig + " → " + m.out;
    }
    draw();
  },

  vector(el) {
    el.innerHTML =
      '<div class="sim-controls">' +
      '<div class="sim-ctrl"><label for="vx1">Vector x₁ <b id="vvx1">3</b></label><input id="vx1" type="range" min="-4" max="4" step="1" value="3"></div>' +
      '<div class="sim-ctrl"><label for="vx2">Vector x₂ <b id="vvx2">4</b></label><input id="vx2" type="range" min="-4" max="4" step="1" value="4"></div>' +
      '<div class="sim-ctrl"><label for="vz1">Vector z₁ <b id="vvz1">4</b></label><input id="vz1" type="range" min="-4" max="4" step="1" value="4"></div>' +
      '<div class="sim-ctrl"><label for="vz2">Vector z₂ <b id="vvz2">-3</b></label><input id="vz2" type="range" min="-4" max="4" step="1" value="-3"></div>' +
      '</div><div class="sim-svg-wrap" id="gVec"></div><div class="sim-stats" id="stVec"></div><div class="sim-insight" id="inVec"></div>';
    const ids = ["vx1", "vx2", "vz1", "vz2"].map((k) => el.querySelector("#" + k));
    function draw() {
      const [x1, x2, z1, z2] = ids.map((i) => Number(i.value));
      ["vx1", "vx2", "vz1", "vz2"].forEach((k, idx) => (el.querySelector("#v" + k).textContent = ids[idx].value));
      const dot = x1 * z1 + x2 * z2,
        nx = Math.hypot(x1, x2),
        nz = Math.hypot(z1, z2),
        dist = Math.hypot(x1 - z1, x2 - z2);
      const cos = nx > 0 && nz > 0 ? dot / (nx * nz) : 0;
      const deg = nx > 0 && nz > 0 ? ((Math.acos(Math.max(-1, Math.min(1, cos))) * 180) / Math.PI).toFixed(1) + "°" : "—";
      const cx = 260, cy = 115, sc = 22;
      const px = cx + x1 * sc, py = cy - x2 * sc, pz1 = cx + z1 * sc, pz2 = cy - z2 * sc;
      el.querySelector("#gVec").innerHTML =
        '<svg viewBox="0 0 520 230" role="img" aria-label="Hai vector x và z trên mặt phẳng tọa độ">' +
        '<line x1="40" y1="' + cy + '" x2="480" y2="' + cy + '" stroke="#94a3b8" stroke-width="1"/>' +
        '<line x1="' + cx + '" y1="15" x2="' + cx + '" y2="215" stroke="#94a3b8" stroke-width="1"/>' +
        '<line x1="' + px + '" y1="' + py + '" x2="' + pz1 + '" y2="' + pz2 + '" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5 4"/>' +
        '<line x1="' + cx + '" y1="' + cy + '" x2="' + px + '" y2="' + py + '" stroke="#2563eb" stroke-width="3.5"/>' +
        '<circle cx="' + px + '" cy="' + py + '" r="5" fill="#2563eb"/>' +
        '<line x1="' + cx + '" y1="' + cy + '" x2="' + pz1 + '" y2="' + pz2 + '" stroke="#16a34a" stroke-width="3.5"/>' +
        '<circle cx="' + pz1 + '" cy="' + pz2 + '" r="5" fill="#16a34a"/>' +
        '<text x="' + Math.min(430, Math.max(20, px + 8)) + '" y="' + Math.max(22, Math.min(218, py - 6)) + '" font-size="13" font-weight="700" fill="var(--link)">x(' + x1 + "," + x2 + ")</text>" +
        '<text x="' + Math.min(430, Math.max(20, pz1 + 8)) + '" y="' + Math.max(22, Math.min(218, pz2 + 14)) + '" font-size="13" font-weight="700" fill="var(--ok)">z(' + z1 + "," + z2 + ")</text>" +
        "</svg>";
      el.querySelector("#stVec").innerHTML = statCards([
        ["Tích vô hướng xᵀz", String(dot)],
        ["Độ dài ‖x‖₂ và ‖z‖₂", nx.toFixed(2) + " · " + nz.toFixed(2)],
        ["Góc θ (cos θ)", nx && nz ? deg + " (" + cos.toFixed(2) + ")" : "Không xác định"],
        ["Khoảng cách ‖x−z‖₂", dist.toFixed(2)],
      ]);
      el.querySelector("#inVec").textContent =
        !nx || !nz
          ? "Vector không có độ dài bằng 0 và không xác định hướng. Tích vô hướng bằng 0 nhưng không thể chia cho tích hai độ dài để tìm góc."
          : dot === 0
          ? "Tích vô hướng xᵀz = 0: hai mũi tên vuông góc đúng 90°! Đường nét đứt màu vàng chính là khoảng cách thẳng ‖x − z‖₂."
          : dot > 0
            ? "Tích vô hướng dương (" + dot + "): hai vector đang hướng về cùng một phía (góc từ 0° đến dưới 90°)."
            : "Tích vô hướng âm (" + dot + "): hai vector đang chĩa ngược hướng nhau (góc trên 90° đến 180°).";
    }
    ids.forEach((i) => (i.oninput = draw));
    draw();
  },

  bayes(el) {
    const words = [
      { w: "mua", ps: 0.6, ph: 0.1, on: true },
      { w: "thưởng", ps: 0.5, ph: 0.04, on: false },
      { w: "họp", ps: 0.05, ph: 0.45, on: false },
      { w: "từ_lạ_mới", ps: 0, ph: 0.02, on: false },
    ];
    let laplace = true;
    el.innerHTML =
      '<div class="sim-btns" id="bBay"></div><div class="sim-svg-wrap" id="gBay"></div><div class="sim-stats" id="stBay"></div><div class="sim-insight" id="inBay"></div>';
    function draw() {
      el.querySelector("#bBay").innerHTML =
        words
          .map(
            (x, i) =>
              '<button type="button" class="' + (x.on ? "primary" : "soft") + '" data-w="' + i + '">' +
              (x.on ? "✓ " : "+ ") + 'Từ "' + esc(x.w) + '"</button>',
          )
          .join("") +
        '<button type="button" class="' + (laplace ? "primary" : "soft") + '" id="tLap">' +
        (laplace ? "Làm mượt Laplace: BẬT (+1)" : "Làm mượt Laplace: TẮT (0)") + "</button>";
      el.querySelectorAll("[data-w]").forEach((b) => (b.onclick = () => { words[Number(b.dataset.w)].on = !words[Number(b.dataset.w)].on; draw(); }));
      el.querySelector("#tLap").onclick = () => { laplace = !laplace; draw(); };
      let sScore = 0.2, hScore = 0.8;
      for (const x of words) {
        if (!x.on) continue;
        const ps = laplace ? (x.ps * 100 + 1) / 120 : x.ps;
        const ph = laplace ? (x.ph * 100 + 1) / 120 : x.ph;
        sScore *= ps;
        hScore *= ph;
      }
      const tot = sScore + hScore;
      const pSpam = tot > 0 ? sScore / tot : 0,
        pHam = tot > 0 ? hScore / tot : 0;
      const wS = Math.round(pSpam * 305),
        wH = Math.round(pHam * 305);
      el.querySelector("#gBay").innerHTML =
        '<svg viewBox="0 0 520 135" role="img" aria-label="So sánh xác suất hậu nghiệm thư rác và thư thường">' +
        '<text x="15" y="42" font-size="13" font-weight="700" fill="currentColor">P(Rác | thư)</text>' +
        '<rect x="125" y="25" width="' + Math.max(3, wS) + '" height="24" rx="5" fill="#dc2626"/>' +
        '<text x="' + (133 + wS) + '" y="42" font-size="13" font-weight="700" fill="currentColor">' + (pSpam * 100).toFixed(1) + "%</text>" +
        '<text x="15" y="95" font-size="13" font-weight="700" fill="currentColor">P(Thường | thư)</text>' +
        '<rect x="125" y="78" width="' + Math.max(3, wH) + '" height="24" rx="5" fill="#16a34a"/>' +
        '<text x="' + (133 + wH) + '" y="95" font-size="13" font-weight="700" fill="currentColor">' + (pHam * 100).toFixed(1) + "%</text></svg>";
      el.querySelector("#stBay").innerHTML = statCards([
        ["Tiên nghiệm P(Rác)", "20%"],
        ["Điểm Rác P(x|R)P(R)", sScore.toExponential(2)],
        ["Điểm Thường P(x|T)P(T)", hScore.toExponential(2)],
        ["Kết luận lớp thắng", pSpam >= pHam ? "THƯ RÁC" : "THƯ THƯỜNG"],
      ]);
      el.querySelector("#inBay").textContent =
        words[3].on && !laplace
          ? "BẪY SỐ 0! Vì 'từ_lạ_mới' chưa từng xuất hiện trong kho thư rác (P = 0) và bạn TẮT Laplace, cả tích xác suất Rác bị nhân 0 sập về 0% ngay lập tức! Hãy bật lại Laplace để cứu."
          : "Mỗi từ được bật sẽ nhân thêm một bằng chứng P(xⱼ|c). Làm mượt Laplace cộng giả 1 lần cho mọi từ trong từ vựng |V|=20 giúp không bao giờ bị nhân với số 0.";
    }
    draw();
  },

  "tuyen-tinh"(el) {
    el.innerHTML =
      '<div class="sim-controls">' +
      '<div class="sim-ctrl"><label for="sLinW">Độ dốc w (tỷ / 10m²) <b id="vLinW">0.5</b></label><input id="sLinW" type="range" min="-0.4" max="1.2" step="0.1" value="0.5"></div>' +
      '<div class="sim-ctrl"><label for="sLinB">Hệ số chặn b (giá nền) <b id="vLinB">0.8</b></label><input id="sLinB" type="range" min="-1" max="3" step="0.2" value="0.8"></div>' +
      '<div class="sim-ctrl"><label for="sLinX">Diện tích nhà x (×10m²) <b id="vLinX">6</b></label><input id="sLinX" type="range" min="1" max="9" step="1" value="6"></div>' +
      '</div><div class="sim-svg-wrap" id="gLin"></div><div class="sim-stats" id="stLin"></div><div class="sim-insight" id="inLin"></div>';
    const sw = el.querySelector("#sLinW"), sb = el.querySelector("#sLinB"), sx = el.querySelector("#sLinX");
    function draw() {
      const w = Number(sw.value), b = Number(sb.value), x = Number(sx.value), y = w * x + b;
      el.querySelector("#vLinW").textContent = w.toFixed(1);
      el.querySelector("#vLinB").textContent = b.toFixed(1);
      el.querySelector("#vLinX").textContent = x * 10 + " m²";
      const px = (v) => 60 + v * 42, py = (v) => 168 - v * 9.5;
      el.querySelector("#gLin").innerHTML =
        '<svg viewBox="0 0 520 225" role="img" aria-label="Đường thẳng hồi quy y = wx + b">' +
        '<line x1="60" y1="168" x2="465" y2="168" stroke="#94a3b8" stroke-width="1.5"/>' +
        '<line x1="60" y1="14" x2="60" y2="215" stroke="#94a3b8" stroke-width="1.5"/>' +
        '<line x1="' + px(0) + '" y1="' + py(b) + '" x2="' + px(9.5) + '" y2="' + py(w * 9.5 + b) + '" stroke="#2563eb" stroke-width="3.5"/>' +
        '<circle cx="' + px(0) + '" cy="' + py(b) + '" r="6" fill="#d97706"/>' +
        '<line x1="' + px(x) + '" y1="168" x2="' + px(x) + '" y2="' + py(y) + '" stroke="#16a34a" stroke-dasharray="4 3" stroke-width="2"/>' +
        '<circle cx="' + px(x) + '" cy="' + py(y) + '" r="7" fill="#16a34a"/>' +
        '<text x="68" y="' + Math.max(22, Math.min(212, py(b) - 6)) + '" font-size="12" font-weight="700" fill="var(--warn)">Gốc b = ' + b.toFixed(1) + "</text>" +
        '<text x="' + Math.min(430, Math.max(68, px(x) - 25)) + '" y="' + Math.max(20, Math.min(212, py(y) - 11)) + '" font-size="13" font-weight="700" fill="var(--ok)">ŷ = ' + y.toFixed(2) + "</text></svg>";
      el.querySelector("#stLin").innerHTML = statCards([
        ["Mức nền b (tại x=0)", b.toFixed(2)],
        ["Phần cộng thêm w·x", (w * x).toFixed(2)],
        ["Dự báo ŷ = wx + b", y.toFixed(2) + " tỷ"],
        ["Tăng 1 đơn vị x → ŷ đổi", (w >= 0 ? "+" : "") + w.toFixed(1)],
      ]);
      el.querySelector("#inLin").textContent =
        "Trục ngang đo diện tích theo chục m², trục đứng đo tỷ đồng. Đổi b làm đường thẳng dời lên hoặc xuống. Đổi w làm đường xoay quanh chấm tại x = 0.";
    }
    sw.oninput = sb.oninput = sx.oninput = draw;
    draw();
  },

  "binh-phuong"(el) {
    let outlier = false;
    el.innerHTML =
      '<div class="sim-controls">' +
      '<div class="sim-ctrl"><label for="sMseW">Thử độ dốc w <b id="vMseW">0.9</b></label><input id="sMseW" type="range" min="0.2" max="1.8" step="0.01" value="0.9"></div>' +
      '</div><div class="sim-btns"><button type="button" class="primary" id="bOptW">Lấy w* làm tròn đến 0,01</button><button type="button" class="soft" id="bOut">Đổi giá trị y ở x = 4 thành 7,2 · TẮT</button></div>' +
      '<div class="sim-svg-wrap" id="gMse"></div><div class="sim-stats" id="stMse"></div><div class="sim-insight" id="inMse"></div>';
    const sw = el.querySelector("#sMseW"), bOpt = el.querySelector("#bOptW"), bOut = el.querySelector("#bOut");
    function pts() {
      return outlier ? [[1, 1.2], [2, 1.9], [3, 3.1], [4, 7.2]] : [[1, 1.2], [2, 1.9], [3, 3.1], [4, 3.9]];
    }
    function optW() {
      const p = pts();
      return p.reduce((s, [x, y]) => s + x * y, 0) / p.reduce((s, [x]) => s + x * x, 0);
    }
    bOpt.onclick = () => { sw.value = optW().toFixed(2); draw(); };
    bOut.onclick = () => { outlier = !outlier; bOut.textContent = "Đổi giá trị y ở x = 4 thành 7,2 · " + (outlier ? "BẬT" : "TẮT"); draw(); };
    function draw() {
      const w = Number(sw.value), p = pts();
      el.querySelector("#vMseW").textContent = w.toFixed(2);
      const px = (x) => 70 + x * 74, py = (y) => 195 - y * 22;
      let sq = "", sumRaw = 0, sumSq = 0;
      for (const [x, y] of p) {
        const yh = w * x, e = y - yh;
        sumRaw += e;
        sumSq += e * e;
        const y1 = py(y), y2 = py(yh), side = Math.abs(y2 - y1);
        sq +=
          '<rect x="' + px(x) + '" y="' + Math.min(y1, y2) + '" width="' + side + '" height="' + side +
          '" fill="rgba(220,38,38,0.18)" stroke="#dc2626" stroke-width="1.5"/>' +
          '<circle cx="' + px(x) + '" cy="' + y1 + '" r="5.5" fill="var(--ink)"/>';
      }
      el.querySelector("#gMse").innerHTML =
        '<svg viewBox="0 0 520 215" role="img" aria-label="Hình vuông phần dư bình phương tối thiểu">' +
        '<line x1="70" y1="195" x2="460" y2="195" stroke="#94a3b8"/><line x1="70" y1="15" x2="70" y2="195" stroke="#94a3b8"/>' +
        '<line x1="' + px(0) + '" y1="' + py(0) + '" x2="' + px(4.6) + '" y2="' + py(w * 4.6) + '" stroke="#2563eb" stroke-width="3"/>' +
        sq + "</svg>";
      const mse = sumSq / p.length;
      el.querySelector("#stMse").innerHTML = statCards([
        ["Tổng phần dư y − ŷ", sumRaw.toFixed(2)],
        ["MSE = trung bình ô vuông", mse.toFixed(3)],
        ["RMSE = √MSE", Math.sqrt(mse).toFixed(3)],
        ["Nghiệm chuẩn w*", optW().toFixed(2)],
      ]);
      el.querySelector("#inMse").textContent = outlier
        ? "Ở x = 4, đã thay 3,9 bằng 7,2. Phần dư hiện bằng " + (7.2-4*w).toFixed(2) + ". Diện tích tỷ lệ với bình phương phần dư. So w* trước và sau khi thay điểm này."
        : "Trục ngang là x, trục đứng là y. Mỗi cạnh ô vuông đo độ lớn phần dư theo thang y. Chọn w để tổng diện tích nhỏ nhất. Ở đây buộc đường đi qua gốc nên b = 0.";
    }
    sw.oninput = draw;
    draw();
  },

  khop(el) {
    el.innerHTML =
      '<div class="sim-controls"><div class="sim-ctrl"><label for="sDeg">Bậc đa thức của mô hình <b id="vDeg">Bậc 1</b></label><input id="sDeg" type="range" min="1" max="3" step="1" value="1"></div></div>' +
      '<div class="sim-svg-wrap" id="gKhop"></div><div class="sim-stats" id="stKhop"></div><div class="sim-insight" id="inKhop"></div>';
    const sd = el.querySelector("#sDeg");
    // Closed-form least-squares fits for the five symmetric training points.
    const train=[[-2,2],[-1,4],[0,7],[1,4],[2,2]];
    const val=[-1.5,-.5,.5,1.5].map(x=>[x,5.8-x*x]);
    const models=[
      ["Bậc 1", "3,8 + 0x", x=>3.8,"Đường thẳng nằm ngang vì hai nửa đối xứng. Nó bỏ qua đoạn nhô lên ở giữa."],
      ["Bậc 2", "5,8 − x²", x=>5.8-x*x,"Đường này chấp nhận lệch 1,2 ở x = 0. Nó trúng cả bốn điểm xác thực trong ví dụ tự đặt."],
      ["Bậc 4", "7 − 43x²/12 + 7x⁴/12", x=>7-43*x*x/12+7*x**4/12,"Đường qua cả năm mẫu học nhưng lệch ở các vòng rỗng. Hãy so lỗi xác thực với bậc 2."]
    ];
    function draw() {
      const [degree,formula,predict,comment]=models[Number(sd.value)-1];
      const mse=points=>points.reduce((s,[x,y])=>s+(y-predict(x))**2,0)/points.length;
      const px=x=>260+100*x,py=y=>180-20*y;
      const dots=(points,fill)=>points.map(([x,y])=>
        `<circle cx="${px(x)}" cy="${py(y)}" r="5" fill="${fill}" stroke="currentColor" stroke-width="2"/>`).join("");
      const path=Array.from({length:201},(_,i)=>{
        const x=i/50-2;
        return px(x)+","+py(predict(x));
      }).join(" ");
      el.querySelector("#vDeg").textContent=degree;
      sd.setAttribute("aria-valuetext",degree);
      el.querySelector("#gKhop").innerHTML=
        `<svg viewBox="0 0 520 210" role="img" aria-label="Năm chấm học và bốn vòng xác thực. Dự báo ${formula}">
          <path d="M40 26 V180 H482" fill="none" stroke="currentColor"/>
          <g font-size="13" fill="currentColor"><text x="20" y="18">y</text><text x="485" y="183">x</text>
          ${train.map(([x])=>`<text x="${px(x)}" y="200" text-anchor="middle">${x}</text>`).join("")}
          ${[0,2,4,6].map(y=>`<text x="20" y="${py(y)+4}">${y}</text>`).join("")}
          <text x="260" y="20" text-anchor="middle">Chấm đặc · Học     /     Vòng rỗng · Xác thực</text></g>
          <polyline points="${path}" fill="none" stroke="var(--link)" stroke-width="3"/>
          ${dots(train,"currentColor")}${dots(val,"var(--surface)")}</svg>`;
      el.querySelector("#stKhop").innerHTML=statCards([
        ["Dự đoán ŷ", formula],["MSE học",mse(train).toFixed(3)],["MSE xác thực",mse(val).toFixed(3)]
      ]);
      el.querySelector("#inKhop").textContent=comment+
        " Tại x = 0, bình phương lỗi là (7 − "+predict(0).toFixed(1)+")² = "+((7-predict(0))**2).toFixed(2)+
        ". Tính bình phương độ lệch ở mỗi chấm đặc, cộng cả năm rồi chia 5. Với vòng rỗng, chia cho 4.";
    }
    sd.oninput=draw;
    draw();
  },

  validation(el) {
    let fold = 0;
    const errs = [2, 3, 4, 2, 4];
    el.innerHTML =
      '<div class="sim-btns" id="bFold"></div><div class="sim-svg-wrap" id="gFold"></div><div class="sim-stats" id="stFold"></div><div class="sim-insight" id="inFold"></div>';
    function draw() {
      el.querySelector("#bFold").innerHTML = [0, 1, 2, 3, 4]
        .map((k) => '<button type="button" class="' + (k === fold ? "primary" : "soft") + '" data-k="' + k + '">Lượt ' + (k + 1) + " / 5</button>")
        .join("");
      el.querySelectorAll("#bFold button").forEach((b) => (b.onclick = () => { fold = Number(b.dataset.k); draw(); }));
      let blocks = "";
      for (let k = 0; k < 5; k++) {
        const isVal = k === fold, x = 15 + k * 78;
        blocks +=
          '<rect x="' + x + '" y="42" width="70" height="65" rx="8" fill="' + (isVal ? "#fef3c7" : "#dbeafe") +
          '" stroke="' + (isVal ? "#d97706" : "#2563eb") + '" stroke-width="2"/>' +
          '<text x="' + (x + 35) + '" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">Fold ' + (k + 1) + "</text>" +
          '<text x="' + (x + 35) + '" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="' +
          (isVal ? "#92400e" : "#1d4ed8") + '">' + (isVal ? "VAL (20)" : "Train (20)") + "</text>";
      }
      blocks +=
        '<rect x="425" y="42" width="95" height="65" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/>' +
        '<text x="472" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">TEST RIÊNG</text>' +
        '<text x="472" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">Khóa kín 🔒</text>';
      el.querySelector("#gFold").innerHTML =
        '<svg viewBox="0 0 535 130" role="img" aria-label="Sơ đồ 5-fold cross validation"><text x="15" y="24" font-size="12" font-weight="700" fill="currentColor">100 mẫu phát triển chia 5 phần + Tập Test giữ kín bên ngoài:</text>' +
        blocks + "</svg>";
      el.querySelector("#stFold").innerHTML = statCards([
        ["Lượt hiện tại", "Học 80 mẫu · Chấm 20 mẫu"],
        ["Lỗi lượt E_" + (fold + 1), String(errs[fold])],
        ["Trung bình E̅_CV (5 lượt)", "15 / 5 = 3,0"],
        ["Tập Test cuối", "Chưa đụng tới"],
      ]);
      el.querySelector("#inFold").textContent =
        "Ở lượt " + (fold + 1) + ", bộ chuẩn hóa (scaler) và mô hình chỉ được fit trên 4 ô màu xanh (80 mẫu), sau đó chấm thử trên ô màu vàng Fold " + (fold + 1) + ".";
    }
    draw();
  },

  phat(el) {
    let mode = "l1";
    el.innerHTML =
      '<div class="sim-btns"><button type="button" class="primary" id="mL1">LASSO (Phạt L1 - Hình thoi)</button><button type="button" class="soft" id="mL2">Ridge (Phạt L2 - Hình tròn)</button></div>' +
      '<div class="sim-controls"><div class="sim-ctrl"><label for="sLam">Mức phạt λ <b id="vLam">1.0</b></label><input id="sLam" type="range" min="0.2" max="2.2" step="0.2" value="1.0"></div></div>' +
      '<div class="sim-svg-wrap" id="gPhat"></div><div class="sim-stats" id="stPhat"></div><div class="sim-insight" id="inPhat"></div>';
    const sl = el.querySelector("#sLam"), b1 = el.querySelector("#mL1"), b2 = el.querySelector("#mL2");
    b1.onclick = () => { mode = "l1"; b1.className = "primary"; b2.className = "soft"; draw(); };
    b2.onclick = () => { mode = "l2"; b2.className = "primary"; b1.className = "soft"; draw(); };
    function draw() {
      const lam = Number(sl.value);
      el.querySelector("#vLam").textContent = lam.toFixed(1);
      // With loss ½||w-u||² the two minimizers are soft thresholding and shrinkage.
      const cx=220,cy=224,scale=30,u=.8,v=2.4;
      const fit=a=>mode==="l1"?Math.max(0,a-lam):a/(1+2*lam);
      const w1=fit(u),w2=fit(v);
      const r=scale*(mode==="l1"?w1+w2:Math.hypot(w1,w2));
      const px=cx+scale*w1,py=cy-scale*w2;
      const ux=cx+scale*u,uy=cy-scale*v;
      const shape = mode === "l1"
        ? '<polygon points="' + cx + "," + (cy - r) + " " + (cx + r) + "," + cy + " " + cx + "," + (cy + r) + " " + (cx - r) + "," + cy + '" fill="rgba(37,99,235,0.15)" stroke="#2563eb" stroke-width="2.5"/>'
        : '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="rgba(22,163,74,0.15)" stroke="#16a34a" stroke-width="2.5"/>';
      el.querySelector("#gPhat").innerHTML =
        `<svg viewBox="0 0 520 325" role="img" aria-label="Miền ràng buộc và đường đồng mức tiếp xúc tại nghiệm có phạt">
          <path d="M60 ${cy} H460 M${cx} 26 V315" stroke="currentColor"/>
          ${shape}
          <circle cx="${ux}" cy="${uy}" r="${Math.hypot(px-ux,py-uy)}" fill="none" stroke="var(--bad)" stroke-width="2" stroke-dasharray="5 3"/>
          <circle cx="${ux}" cy="${uy}" r="4" fill="var(--bad)"/>
          <circle cx="${px}" cy="${py}" r="6" fill="#f59e0b" stroke="currentColor" stroke-width="2"/>
          <g font-size="14" fill="currentColor"><text x="232" y="28">w₂</text><text x="470" y="229">w₁</text>
          <text x="335" y="146">Tâm nét đứt</text><text x="335" y="166">(0,8 ; 2,4)</text>
          <text x="60" y="45">Chấm vàng</text><text x="60" y="64">là nghiệm</text></g></svg>`;
      el.querySelector("#stPhat").innerHTML = statCards([
        ["Kiểu phạt", mode === "l1" ? "L1: λ(|w₁|+|w₂|)" : "L2: λ(w₁²+w₂²)"],
        ["Hệ số biến yếu w₁", w1.toFixed(2)],
        ["Hệ số biến mạnh w₂", w2.toFixed(2)],
      ]);
      el.querySelector("#inPhat").textContent =
        "Lỗi gốc là một nửa bình phương khoảng cách tới (0,8 ; 2,4). Đường nét đứt nối các điểm có cùng lỗi gốc. Miền tô có mức phạt không vượt mức tại chấm vàng. " +
        (mode === "l1" ?
          "L1 trừ λ khỏi mỗi tọa độ dương rồi chặn dưới ở 0. " +
          (w1===0 ? "λ đã đạt 0,8 nên w₁ bằng 0. Nghiệm chạm đỉnh hình thoi." :
          "λ chưa tới 0,8. Cả hai hệ số còn dương, nghiệm nằm trên cạnh hình thoi.") :
          "L2 chia từng tọa độ cho 1 + 2λ. Hai hệ số ban đầu đều dương nên nhỏ đi nhưng vẫn dương khi λ hữu hạn.");
    }
    sl.oninput = draw;
    draw();
  },

  gd(el) {
    const funcs = [
      {
        name: "BT 3.26: x² − 4x + 5",
        x0: 5.0,
        eta: 0.2,
        f: (v) => v * v - 4 * v + 5,
        df: (v) => 2 * v - 4,
        lbl: "Đáy cực tiểu toàn cục x* = 2 (f = 1)",
      },
      {
        name: "Slide 3.1: x² + 5·sin(x) (x₀=+5)",
        x0: 5.0,
        eta: 0.1,
        f: (v) => v * v + 5 * Math.sin(v),
        df: (v) => 2 * v + 5 * Math.cos(v),
        lbl: "Góc tính bằng radian · Đáy x ≈ −1,1105",
      },
      {
        name: "Slide 3.1: x² + 5·sin(x) (x₀=0)",
        x0: 0.0,
        eta: 0.1,
        f: (v) => v * v + 5 * Math.sin(v),
        df: (v) => 2 * v + 5 * Math.cos(v),
        lbl: "Góc tính bằng radian · Đáy x ≈ −1,1105",
      },
    ];
    let fi = 0,
      x = funcs[0].x0,
      steps = 0, hist = [x];
    el.innerHTML =
      '<div class="sim-btns" id="bGdPreset"></div>' +
      '<div class="sim-controls"><div class="sim-ctrl"><label for="sEta">Bước học η (Learning rate) <b id="vEta">0.20</b></label><input id="sEta" type="range" min="0.05" max="1.05" step="0.05" value="0.20"></div></div>' +
      '<div class="sim-btns"><button type="button" class="primary" id="bStepGD">Đi một bước (x ← x − η·f\'(x))</button><button type="button" class="soft" id="bResetGD">Đặt lại điểm xuất phát x₀</button></div>' +
      '<div class="sim-svg-wrap" id="gGD"></div><div class="sim-stats" id="stGD"></div><div class="sim-insight" id="inGD"></div>';
    const se = el.querySelector("#sEta");
    function pickFunc(idx) {
      fi = idx;
      se.value = funcs[fi].eta.toFixed(2);
      x = funcs[fi].x0;
      steps = 0;
      hist = [x];
      draw();
    }
    el.querySelector("#bStepGD").onclick = () => {
      const eta = Number(se.value),
        fn = funcs[fi];
      x -= eta * fn.df(x);
      steps++;
      hist.push(x);
      if (hist.length > 10) hist.shift();
      draw();
    };
    el.querySelector("#bResetGD").onclick = () => {
      x = funcs[fi].x0;
      steps = 0;
      hist = [x];
      draw();
    };
    se.oninput = () => {
      x = funcs[fi].x0;
      steps = 0;
      hist = [x];
      draw();
    };
    function draw() {
      const eta = Number(se.value),
        fn = funcs[fi];
      el.querySelector("#bGdPreset").innerHTML = funcs
        .map(
          (item, i) =>
            '<button type="button" class="' +
            (i === fi ? "primary" : "soft") +
            '" data-fi="' +
            i +
            '">' +
            esc(item.name) +
            "</button>",
        )
        .join("");
      el.querySelectorAll("[data-fi]").forEach(
        (b) => (b.onclick = () => pickFunc(Number(b.dataset.fi))),
      );
      el.querySelector("#vEta").textContent = eta.toFixed(2);
      const radius = Math.max(5.6,...hist.map(Math.abs));
      const px = v => 260 + 220*v/radius;
      const py = y => 172 - 147*y/(fi ? radius**2+5 : radius**2+4*radius+5);
      const curve = Array.from({length:201},(_,i)=>{
        const v=radius*(i/100-1);
        return (i?"L":"M")+px(v)+" "+py(fn.f(v));
      }).join("");
      const slope=fn.df(x), half=radius*.13;
      const tangent=[Math.max(-radius,x-half),Math.min(radius,x+half)].map(
        v=>px(v)+" "+py(fn.f(x)+slope*(v-x))).join(" L");
      let trail = "";
      for (let i = 0; i < hist.length; i++) {
        const vx = hist[i],
          vy = fn.f(vx);
        if (i > 0)
          trail +=
            '<line x1="' +
            px(hist[i - 1]) +
            '" y1="' +
            py(fn.f(hist[i - 1])) +
            '" x2="' +
            px(vx) +
            '" y2="' +
            py(vy) +
            '" stroke="#dc2626" stroke-width="2"/>';
        trail +=
          '<circle cx="' +
          px(vx) +
          '" cy="' +
          py(vy) +
          '" r="' +
          (i === hist.length - 1 ? 7 : 4) +
          '" fill="' +
          (i === hist.length - 1 ? "#dc2626" : "#f59e0b") +
          '"/>';
      }
      el.querySelector("#gGD").innerHTML =
        '<svg viewBox="0 0 520 208" role="img" aria-label="Quỹ đạo hạ gradient">' +
        '<line x1="28" y1="162" x2="485" y2="162" stroke="#94a3b8" stroke-dasharray="4 3"/>' +
        '<path d="' +
        curve +
        '" fill="none" stroke="#2563eb" stroke-width="3"/>' +
        `<path d="M260 16 V186 M${px(-radius)} 172 H${px(radius)}" stroke="currentColor" opacity=".65"/>
         <path d="M${tangent}" fill="none" stroke="var(--ink)" stroke-dasharray="5 3" stroke-width="3"/>
         <g fill="currentColor" font-size="14"><text x="270" y="17">f(x)</text><text x="492" y="177">x</text>
         <text x="238" y="168">0</text></g>` +
        trail +
        '<text x="260" y="201" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">' +
        esc(fn.lbl) +
        "</text></svg>";
      el.querySelector("#stGD").innerHTML = statCards([
        ["Vị trí hiện tại x_t", x.toFixed(4)],
        ["Đạo hàm f'(x_t)", fn.df(x).toFixed(4)],
        ["Giá trị hàm f(x_t)", fn.f(x).toFixed(4)],
        ["Số bước đã đi", String(steps)],
      ]);
      const next = x - eta*slope;
      el.querySelector("#bStepGD").disabled = Math.abs(next)>1e6;
      el.querySelector("#inGD").textContent =
        "Nét đứt qua chấm lớn là tiếp tuyến. Độ dốc của nó cho biết hướng đi. Bước tới lấy " +
        x.toFixed(4) + " − " + eta + " × (" + slope.toFixed(4) + ") ≈ " + next.toFixed(4) +
        ". Hình giữ 10 vị trí gần nhất và tự đổi thang đo. " +
        (Math.abs(next)>1e6 ? "Dừng vì trị tuyệt đối sắp vượt một triệu. Hãy giảm bước học." :
        fi ? "Không lồi chưa chắc có nhiều đáy. Với η = 0,1, cả hai điểm đầu 5 và 0 đều tiến đến −1,1105, tại đó f ≈ −3,2464. Thử x = 3,84 thì 2x + 5 cos(x) ≥ 7,68 − 5 > 0, nên đó không thể là điểm dừng. Đổi η có thể gây dao động." :
        "Vì f′(x) = 2(x − 2), sau mỗi bước khoảng cách tới 2 nhân với |1 − 2η|. " +
        (eta>1 ? "Khoảng cách tăng dần." : eta===1 ? "Hai vị trí luân phiên cách đều đáy." :
        eta>.5 ? "Mỗi bước đổi phía và gần đáy hơn." : eta===.5 ? "Một bước tới đáy." :
        eta===.2 ? "Bốn bước đầu từ 5 cho 3,8 → 3,08 → 2,648 → 2,3888." : "Tiến dần về 2 từ cùng một phía."));
    }
    draw();
  },

  batch(el) {
    let mode = 0;
    const cfg = [
      { name: "Batch GD (B = 12)", B: 12, path: "M 70 165 L 175 130 L 295 102 L 420 92", desc: "Đọc hết cả 12 mẫu mới bước 1 lần: 1 epoch chỉ có đúng 1 bước cập nhật, đường đi thẳng mượt nhưng mỗi bước rất tốn công đọc dữ liệu." },
      { name: "Mini-batch (B = 4)", B: 4, path: "M 70 165 L 135 120 L 205 132 L 275 96 L 355 104 L 425 92", desc: "Gom từng lô 4 mẫu: 1 epoch bước ⌈12/4⌉ = 3 lần. Đường đi hơi gợn nhẹ nhưng tận dụng tính toán song song cực nhanh!" },
      { name: "Stochastic GD (B = 1)", B: 1, path: "M 70 165 L 105 110 L 140 152 L 185 88 L 225 135 L 275 78 L 325 118 L 375 82 L 425 93", desc: "Mỗi mẫu bước ngay 1 lần: 1 epoch bước tới 12 lần! Rất nhanh và hợp học online nhưng đường đi giật cục zíc-zắc vì nhiễu từng mẫu lẻ." },
    ];
    el.innerHTML = '<div class="sim-btns" id="bBat"></div><div class="sim-svg-wrap" id="gBat"></div><div class="sim-stats" id="stBat"></div><div class="sim-insight" id="inBat"></div>';
    function draw() {
      const c = cfg[mode];
      el.querySelector("#bBat").innerHTML = cfg.map((x, i) => '<button type="button" class="' + (i === mode ? "primary" : "soft") + '" data-m="' + i + '">' + esc(x.name) + "</button>").join("");
      el.querySelectorAll("#bBat button").forEach((b) => (b.onclick = () => { mode = Number(b.dataset.m); draw(); }));
      el.querySelector("#gBat").innerHTML =
        '<svg viewBox="0 0 520 190" role="img" aria-label="So sánh quỹ đạo BGD, Mini-batch và SGD">' +
        '<ellipse cx="430" cy="92" rx="75" ry="55" fill="none" stroke="#94a3b8" stroke-dasharray="4 3"/>' +
        '<ellipse cx="430" cy="92" rx="35" ry="25" fill="none" stroke="#16a34a" stroke-width="2"/>' +
        '<path d="' + c.path + '" fill="none" stroke="#2563eb" stroke-width="3"/>' +
        '<circle cx="70" cy="165" r="6" fill="#dc2626"/><circle cx="430" cy="92" r="6" fill="#16a34a"/>' +
        '<text x="55" y="184" font-size="12" fill="currentColor">Điểm xuất phát w₀</text><text x="385" y="55" font-size="12" font-weight="700" fill="var(--ok)">Đáy tối ưu w*</text></svg>';
      el.querySelector("#stBat").innerHTML = statCards([
        ["Tổng mẫu N", "12 mẫu"],
        ["Cỡ lô |B|", c.B + " mẫu/bước"],
        ["Số cập nhật / 1 Epoch", Math.ceil(12 / c.B) + " lần"],
      ]);
      el.querySelector("#inBat").textContent = c.desc;
    }
    draw();
  },

  pla(el) {
    const cases = [
      {
        name: "4 điểm tách tuyến tính",
        w0: [-1.2, 0.3, 0.1],
        pts: [
          { x: -1.8, y: -1.0, c: -1 },
          { x: -0.9, y: -1.5, c: -1 },
          { x: 1.5, y: 1.2, c: 1 },
          { x: 0.9, y: 1.7, c: 1 },
        ],
      },
      {
        name: "BT 3.28: w=(−2,1,0), x=(2,3,+1)",
        w0: [-2, 1, 0],
        pts: [
          { x: 2.0, y: 3.0, c: 1 },
          { x: -1.5, y: -2.0, c: -1 },
        ],
      },
      {
        name: "Bẫy XOR (BT 3.30 — Không hội tụ!)",
        w0: [1.0, 0.5, -0.2],
        pts: [
          { x: -1.5, y: -1.5, c: -1 },
          { x: 1.5, y: 1.5, c: -1 },
          { x: -1.5, y: 1.5, c: 1 },
          { x: 1.5, y: -1.5, c: 1 },
        ],
      },
    ];
    let ci = 0,
      w = [...cases[0].w0],
      steps = 0;
    el.innerHTML =
      '<div class="sim-btns" id="bPlaPreset"></div>' +
      '<div class="sim-btns"><button type="button" class="primary" id="bPlaStep">Tìm 1 điểm sai &amp; Cập nhật w ← w + yx</button><button type="button" class="soft" id="bPlaReset">Đặt lại trọng số đầu</button></div>' +
      '<div class="sim-svg-wrap" id="gPla"></div><div class="sim-stats" id="stPla"></div><div class="sim-insight" id="inPla"></div>';
    function badIdx() {
      return cases[ci].pts.findIndex(
        (p) => p.c * (w[0] * p.x + w[1] * p.y + w[2]) <= 0,
      );
    }
    el.querySelector("#bPlaStep").onclick = () => {
      const i = badIdx();
      if (i >= 0) {
        const p = cases[ci].pts[i];
        w = [w[0] + p.c * p.x, w[1] + p.c * p.y, w[2] + p.c * 1];
        steps++;
      }
      draw();
    };
    el.querySelector("#bPlaReset").onclick = () => {
      w = [...cases[ci].w0];
      steps = 0;
      draw();
    };
    function draw() {
      el.querySelector("#bPlaPreset").innerHTML = cases
        .map(
          (c, i) =>
            '<button type="button" class="' +
            (i === ci ? "primary" : "soft") +
            '" data-ci="' +
            i +
            '">' +
            esc(c.name) +
            "</button>",
        )
        .join("");
      el.querySelectorAll("[data-ci]").forEach(
        (b) =>
          (b.onclick = () => {
            ci = Number(b.dataset.ci);
            w = [...cases[ci].w0];
            steps = 0;
            draw();
          }),
      );
      const pts = cases[ci].pts,
        bi = badIdx(),
        cx = 260,
        cy = 105,
        sc = 32;
      let line = "";
      if (Math.abs(w[1]) > 0.05) {
        const yL = (-w[0] * -5 - w[2]) / w[1],
          yR = (-w[0] * 5 - w[2]) / w[1];
        line =
          '<line x1="' +
          (cx - 5 * sc) +
          '" y1="' +
          (cy - yL * sc) +
          '" x2="' +
          (cx + 5 * sc) +
          '" y2="' +
          (cy - yR * sc) +
          '" stroke="#2563eb" stroke-width="3"/>';
      } else if (Math.abs(w[0]) > 0.05) {
        const xV = -w[2] / w[0];
        line =
          '<line x1="' +
          (cx + xV * sc) +
          '" y1="15" x2="' +
          (cx + xV * sc) +
          '" y2="195" stroke="#2563eb" stroke-width="3"/>';
      }
      const dots = pts
        .map(
          (p, i) =>
            '<circle cx="' +
            (cx + p.x * sc) +
            '" cy="' +
            (cy - p.y * sc) +
            '" r="' +
            (i === bi ? 10 : 7) +
            '" fill="' +
            (p.c > 0 ? "#16a34a" : "#dc2626") +
            '" stroke="' +
            (i === bi ? "#f59e0b" : "#fff") +
            '" stroke-width="' +
            (i === bi ? 3.5 : 1.5) +
            '"/>',
        )
        .join("");
      el.querySelector("#gPla").innerHTML =
        '<svg viewBox="0 0 520 210" role="img" aria-label="Siêu phẳng phân tách Perceptron">' +
        '<line x1="80" y1="' +
        cy +
        '" x2="440" y2="' +
        cy +
        '" stroke="#94a3b8"/><line x1="' +
        cx +
        '" y1="15" x2="' +
        cx +
        '" y2="195" stroke="#94a3b8"/>' +
        line +
        dots +
        "</svg>";
      const wrongCount = pts.filter(
        (p) => p.c * (w[0] * p.x + w[1] * p.y + w[2]) <= 0,
      ).length;
      el.querySelector("#stPla").innerHTML = statCards([
        ["Trọng số (w₁, w₂, b)", "(" + w.map((v) => v.toFixed(1)).join(", ") + ")"],
        ["Số mẫu đang bị sai", wrongCount + " / " + pts.length],
        ["Số bước cập nhật", String(steps)],
        ["Trạng thái PLA", wrongCount === 0 ? "ĐÃ HỘI TỤ ✓" : ci === 2 ? "Lặp vô hạn (XOR)" : "Cần sửa tiếp"],
      ]);
      el.querySelector("#inPla").textContent =
        ci === 2
          ? "Bẫy XOR (BT 3.30): hai cặp điểm chéo nhau không thể cắt bằng 1 đường thẳng đơn lẻ! Dù bạn bấm cập nhật bao nhiêu lần, PLA vẫn xoay vòng mãi không bao giờ về 0 lỗi (cần dùng Pocket hoặc mạng MLP đa tầng)."
          : bi >= 0
            ? "Điểm viền vàng đang bị sai dấu (y·wᵀx ≤ 0). Bấm cập nhật để cộng y·x vào w — với BT 3.28, chỉ 1 cú bấm sẽ biến (−2, 1, 0) + (2, 3, 1) thành (0, 4, 1)!"
            : "Tất cả các điểm xanh (+1) và đỏ (−1) đều đã thỏa y·wᵀx > 0! Thuật toán Perceptron dừng lại hoàn toàn.";
    }
    draw();
  },

  mlp(el) {
    el.innerHTML =
      '<div class="sim-controls">' +
      '<div class="sim-ctrl"><label for="sMlpM">Số đặc trưng đầu vào d <b id="vMlpM">3</b></label><input id="sMlpM" type="range" min="1" max="5" step="1" value="3"></div>' +
      '<div class="sim-ctrl"><label for="sMlpH">Số nơ-ron tầng ẩn h <b id="vMlpH">4</b></label><input id="sMlpH" type="range" min="1" max="6" step="1" value="4"></div>' +
      '<div class="sim-ctrl"><label for="sReluZ">Thử đầu vào z qua van ReLU <b id="vReluZ">-1.5</b></label><input id="sReluZ" type="range" min="-4" max="4" step="0.5" value="-1.5"></div>' +
      '</div><div class="sim-svg-wrap" id="gMlp"></div><div class="sim-stats" id="stMlp"></div><div class="sim-insight" id="inMlp"></div>';
    const sm = el.querySelector("#sMlpM"), sh = el.querySelector("#sMlpH"), sz = el.querySelector("#sReluZ");
    function draw() {
      const m = Number(sm.value), h = Number(sh.value), z = Number(sz.value), rz = Math.max(0, z);
      el.querySelector("#vMlpM").textContent = m;
      el.querySelector("#vMlpH").textContent = h;
      el.querySelector("#vReluZ").textContent = z.toFixed(1);
      let lines = "", nodes = "";
      const yIn = (i) => 30 + (i * 150) / Math.max(1, m - 1 || 1);
      const yHid = (j) => 24 + (j * 162) / Math.max(1, h - 1 || 1);
      for (let i = 0; i < m; i++)
        for (let j = 0; j < h; j++)
          lines += '<line x1="75" y1="' + (m === 1 ? 105 : yIn(i)) + '" x2="225" y2="' + (h === 1 ? 105 : yHid(j)) + '" stroke="#93c5fd" stroke-width="1.8"/>';
      for (let i = 0; i < m; i++) nodes += '<circle cx="75" cy="' + (m === 1 ? 105 : yIn(i)) + '" r="10" fill="#2563eb"/>';
      for (let j = 0; j < h; j++) nodes += '<circle cx="225" cy="' + (h === 1 ? 105 : yHid(j)) + '" r="11" fill="#16a34a"/>';
      const gx = 395, gy = 135, sc = 18;
      el.querySelector("#gMlp").innerHTML =
        '<svg viewBox="0 0 530 210" role="img" aria-label="Mạng dense và đồ thị kích hoạt ReLU">' +
        lines + nodes +
        '<text x="75" y="203" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Input (' + m + ')</text>' +
        '<text x="225" y="203" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Hidden (' + h + ')</text>' +
        '<line x1="315" y1="' + gy + '" x2="485" y2="' + gy + '" stroke="#94a3b8"/><line x1="' + gx + '" y1="35" x2="' + gx + '" y2="180" stroke="#94a3b8"/>' +
        '<polyline points="323,' + gy + " " + gx + "," + gy + " 467," + (gy - 4 * sc) + '" fill="none" stroke="#dc2626" stroke-width="3.5"/>' +
        '<circle cx="' + (gx + z * sc) + '" cy="' + (gy - rz * sc) + '" r="6.5" fill="#f59e0b" stroke="#1e293b" stroke-width="2"/>' +
        '<text x="400" y="26" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Van ReLU(z) = max(0, z)</text></svg>';
      el.querySelector("#stMlp").innerHTML = statCards([
        ["Số trọng số W (d × h)", m + " × " + h + " = " + m * h],
        ["Số hệ số chặn bias b", String(h)],
        ["Tổng tham số tầng này", String(m * h + h)],
        ["Đầu ra ReLU(" + z.toFixed(1) + ")", rz.toFixed(1)],
      ]);
      el.querySelector("#inMlp").textContent =
        z < 0
          ? "Tại z = " + z.toFixed(1) + " < 0: van ReLU khóa chặt về 0! Chính khúc gãy này tạo tính phi tuyến cho mạng sâu."
          : "Tại z = " + z.toFixed(1) + " ≥ 0: van ReLU mở hoàn toàn, giữ nguyên giá trị z đi sang tầng tiếp theo.";
    }
    sm.oninput = sh.oninput = sz.oninput = draw;
    draw();
  },

  forward(el) {
    el.innerHTML =
      '<div class="sim-controls">' +
      '<div class="sim-ctrl"><label for="sFwX1">Đầu vào x₁ <b id="vFwX1">1</b></label><input id="sFwX1" type="range" min="-3" max="4" step="1" value="1"></div>' +
      '<div class="sim-ctrl"><label for="sFwX2">Đầu vào x₂ <b id="vFwX2">2</b></label><input id="sFwX2" type="range" min="-3" max="4" step="1" value="2"></div>' +
      '</div><div class="sim-svg-wrap" id="gFw"></div><div class="sim-stats" id="stFw"></div><div class="sim-insight" id="inFw"></div>';
    const sx1 = el.querySelector("#sFwX1"), sx2 = el.querySelector("#sFwX2");
    function draw() {
      const x1 = Number(sx1.value), x2 = Number(sx2.value);
      el.querySelector("#vFwX1").textContent = x1;
      el.querySelector("#vFwX2").textContent = x2;
      const a1 = Math.max(0, x1), a2 = Math.max(0, x2), z2 = a1 + a2, yhat = Math.max(0, z2);
      el.querySelector("#gFw").innerHTML =
        '<svg viewBox="0 0 530 185" role="img" aria-label="Dòng tín hiệu lan truyền xuôi qua 2 tầng">' +
        '<line x1="95" y1="55" x2="250" y2="55" stroke="#2563eb" stroke-width="2.5"/><line x1="95" y1="130" x2="250" y2="130" stroke="#2563eb" stroke-width="2.5"/>' +
        '<line x1="250" y1="55" x2="425" y2="92" stroke="#16a34a" stroke-width="2.5"/><line x1="250" y1="130" x2="425" y2="92" stroke="#16a34a" stroke-width="2.5"/>' +
        '<circle cx="75" cy="55" r="22" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="75" y="60" text-anchor="middle" font-weight="700" fill="#1e293b">x₁=' + x1 + "</text>" +
        '<circle cx="75" cy="130" r="22" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="75" y="135" text-anchor="middle" font-weight="700" fill="#1e293b">x₂=' + x2 + "</text>" +
        '<circle cx="250" cy="55" r="25" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="250" y="60" text-anchor="middle" font-weight="700" fill="#1e293b">a₁=' + a1 + "</text>" +
        '<circle cx="250" cy="130" r="25" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="250" y="135" text-anchor="middle" font-weight="700" fill="#1e293b">a₂=' + a2 + "</text>" +
        '<circle cx="435" cy="92" r="28" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/><text x="435" y="97" text-anchor="middle" font-weight="700" fill="#1e293b">ŷ=' + yhat + "</text>" +
        '<text x="168" y="43" font-size="11" fill="currentColor">W⁽¹⁾=I₂, ReLU</text><text x="345" y="62" font-size="11" fill="currentColor">W⁽²⁾=[1, 1]</text></svg>';
      el.querySelector("#stFw").innerHTML = statCards([
        ["Chiều W⁽¹⁾ · x", "(2×2) · (2×1) → (2×1)"],
        ["Kích hoạt ẩn a⁽¹⁾", "[" + a1 + ", " + a2 + "]ᵀ"],
        ["Chiều W⁽²⁾ · a⁽¹⁾", "(1×2) · (2×1) → (1×1)"],
        ["Đầu ra cuối ŷ", String(yhat)],
      ]);
      el.querySelector("#inFw").textContent =
        "Đúng cấu trúc BT 4.19: tín hiệu chạy một chiều từ trái sang phải. Ma trận đơn vị I₂ giữ nguyên (" + x1 + ", " + x2 + "), ReLU lọc số âm thành (" + a1 + ", " + a2 + "), rồi W⁽²⁾=[1,1] cộng lại ra ŷ = " + yhat + ".";
    }
    sx1.oninput = sx2.oninput = draw;
    draw();
  },

  backprop(el) {
    el.innerHTML =
      '<div class="sim-controls">' +
      '<div class="sim-ctrl"><label for="sBpA1">Tiền kích hoạt z₁ (nơ-ron trên) <b id="vBpA1">1</b></label><input id="sBpA1" type="range" min="-2" max="3" step="1" value="1"></div>' +
      '<div class="sim-ctrl"><label for="sBpY">Nhãn thật y (mục tiêu) <b id="vBpY">5</b></label><input id="sBpY" type="range" min="1" max="8" step="1" value="5"></div>' +
      '</div><div class="sim-svg-wrap" id="gBp"></div><div class="sim-stats" id="stBp"></div><div class="sim-insight" id="inBp"></div>';
    const sz1 = el.querySelector("#sBpA1"), sy = el.querySelector("#sBpY");
    function draw() {
      const z1 = Number(sz1.value), z2 = 2, y = Number(sy.value);
      el.querySelector("#vBpA1").textContent = z1;
      el.querySelector("#vBpY").textContent = y;
      const a1 = Math.max(0, z1), a2 = 2, yhat = a1 + a2;
      const loss = 0.5 * (yhat - y) ** 2, dOut = yhat - y;
      const d1 = z1 > 0 ? dOut : 0, d2 = dOut;
      el.querySelector("#gBp").innerHTML =
        '<svg viewBox="0 0 530 185" role="img" aria-label="Dòng đạo hàm truyền ngược từ hàm mất mát về tầng ẩn">' +
        '<line x1="410" y1="88" x2="265" y2="52" stroke="' + (z1 > 0 ? "#dc2626" : "#94a3b8") + '" stroke-width="3" stroke-dasharray="' + (z1 > 0 ? "0" : "5 4") + '"/>' +
        '<line x1="410" y1="96" x2="265" y2="132" stroke="#dc2626" stroke-width="3"/>' +
        '<rect x="405" y="64" width="108" height="56" rx="9" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>' +
        '<text x="459" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">Lỗi δ_out = ŷ−y</text>' +
        '<text x="459" y="108" text-anchor="middle" font-size="14" font-weight="700" fill="#991b1b">' + dOut + "</text>" +
        '<rect x="155" y="26" width="115" height="52" rx="9" fill="' + (z1 > 0 ? "#fef3c7" : "#e2e8f0") + '" stroke="#475569" stroke-width="2"/>' +
        '<text x="212" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">Nơ-ron 1 (z₁=' + z1 + ")</text>" +
        '<text x="212" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">δ₁ = ' + d1 + "</text>" +
        '<rect x="155" y="108" width="115" height="52" rx="9" fill="#fef3c7" stroke="#475569" stroke-width="2"/>' +
        '<text x="212" y="130" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">Nơ-ron 2 (z₂=2)</text>' +
        '<text x="212" y="150" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">δ₂ = ' + d2 + "</text>" +
        '<text x="20" y="96" font-size="12" font-weight="700" fill="currentColor">← Truyền ngược lỗi</text></svg>';
      el.querySelector("#stBp").innerHTML = statCards([
        ["Dự đoán ŷ vs Nhãn y", yhat + " vs " + y],
        ["Loss J = ½(ŷ−y)²", loss.toFixed(1)],
        ["∂J/∂W⁽²⁾ = δ·[a₁, a₂]", "[" + dOut * a1 + ", " + dOut * a2 + "]"],
        ["Tín hiệu về ẩn [δ₁, δ₂]", "[" + d1 + ", " + d2 + "]"],
      ]);
      el.querySelector("#inBp").textContent =
        z1 <= 0
          ? "Chú ý Nơ-ron 1 có z₁ ≤ 0: van ReLU đang ĐÓNG nên đạo hàm ReLU'(z₁) = 0, chặn đứng dòng lỗi đỏ truyền ngược về nơ-ron này (δ₁ = 0)!"
          : "Cả hai van ReLU đều mở (z > 0 → đạo hàm bằng 1): lỗi δ_out = " + dOut + " truyền nguyên vẹn về hai nơ-ron ẩn đúng như BT 4.20.";
    }
    sz1.oninput = sy.oninput = draw;
    draw();
  },

  entropy(el) {
    let base2 = true;
    el.innerHTML =
      '<div class="sim-controls"><div class="sim-ctrl"><label for="sEntK">Số bi Xanh trong hộp 14 viên <b id="vEntK">9 / 14</b></label><input id="sEntK" type="range" min="0" max="14" step="1" value="9"></div></div>' +
      '<div class="sim-btns"><button type="button" class="primary" id="bEntBase">Đơn vị hiện tại: bit (log₂)</button></div>' +
      '<div class="sim-svg-wrap" id="gEnt"></div><div class="sim-stats" id="stEnt"></div><div class="sim-insight" id="inEnt"></div>';
    const sk = el.querySelector("#sEntK"), bb = el.querySelector("#bEntBase");
    bb.onclick = () => { base2 = !base2; bb.textContent = "Đơn vị hiện tại: " + (base2 ? "bit (log₂)" : "nat (ln)"); draw(); };
    function H(p) {
      if (p <= 0 || p >= 1) return 0;
      const he = -(p * Math.log(p) + (1 - p) * Math.log(1 - p));
      return base2 ? he / Math.LN2 : he;
    }
    function draw() {
      const k = Number(sk.value), p = k / 14, h = H(p), maxY = base2 ? 1 : Math.LN2;
      el.querySelector("#vEntK").textContent = k + " xanh · " + (14 - k) + " đỏ";
      let path = "M ";
      for (let i = 0; i <= 50; i++) {
        const u = i / 50;
        path += (55 + u * 250).toFixed(1) + " " + (175 - (H(u) / maxY) * 130).toFixed(1) + " ";
      }
      let balls = "";
      for (let i = 0; i < 14; i++) {
        const bx = 355 + (i % 4) * 36, by = 52 + Math.floor(i / 4) * 34;
        balls += '<circle cx="' + bx + '" cy="' + by + '" r="12" fill="' + (i < k ? "#2563eb" : "#dc2626") + '"/>';
      }
      el.querySelector("#gEnt").innerHTML =
        '<svg viewBox="0 0 520 200" role="img" aria-label="Đường cong Entropy và hộp 14 viên bi">' +
        `<g fill="currentColor" font-size="13">
           <text x="45" y="20">H · ${base2?"bit":"nat"}</text>
           <text x="13" y="49">${base2?"1":"0,693"}</text>
           <text x="48" y="191">0</text><text x="150" y="191">p = 0,5</text><text x="302" y="191">1</text>
           <text x="340" y="20">${k} xanh · ${14-k} đỏ</text></g><path d="M55 32V175" stroke="currentColor"/>`+
        '<line x1="55" y1="175" x2="310" y2="175" stroke="#94a3b8"/><path d="' + path + '" fill="none" stroke="#2563eb" stroke-width="3"/>' +
        '<circle cx="' + (55 + p * 250) + '" cy="' + (175 - (h / maxY) * 130) + '" r="7" fill="#f59e0b" stroke="#1e293b" stroke-width="2"/>' +
        '<rect x="332" y="28" width="164" height="148" rx="10" fill="none" stroke="#64748b" stroke-width="2"/>' + balls + "</svg>";
      el.querySelector("#stEnt").innerHTML = statCards([
        ["Tỷ lệ p (Xanh)", p.toFixed(3)],
        ["Entropy (log₂)", (p > 0 && p < 1 ? (-(p * Math.log2(p) + (1 - p) * Math.log2(1 - p))).toFixed(4) : "0") + " bit"],
        ["Entropy (ln)", (p > 0 && p < 1 ? (-(p * Math.log(p) + (1 - p) * Math.log(1 - p))).toFixed(4) : "0") + " nat"],
      ]);
      el.querySelector("#inEnt").textContent =
        k === 0 || k === 14
          ? "Hộp THUẦN 100% một màu: nhắm mắt bốc cũng biết chắc chắn màu gì → không có bất ngờ nào, Entropy = 0!"
          : k === 7
            ? "Hộp trộn đúng 50–50 (7 xanh, 7 đỏ): khó đoán nhất nên chấm vàng leo lên ĐỈNH CỰC ĐẠI (1,0000 bit hay 0,6931 nat)!"
            : k === 9
              ? "Đúng tỉ lệ 9 Yes / 5 No của bảng thời tiết trong slide: H = 0,9403 bit. Nhân số bit với ln 2 được 0,6518 nat. Đổi ngược lại thì chia cho ln 2."
              : "Càng lệch về một màu thì hộp càng dễ đoán và Entropy càng giảm thấp về 0.";
    }
    sk.oninput = draw;
    draw();
  },

  gain(el) {
    let idx = 0;
    const attrs = [
      {
        name: "Outlook (Bầu trời)",
        groups: [["Sunny (5)", 2, 3], ["Overcast (4)", 4, 0], ["Rainy (5)", 3, 2]],
        hAfter: 0.6935, gain: 0.2467,
        msg: "TỐT NHẤT (Gain = 0,2467 bit): Nhánh Overcast thuần 100% (4 Yes, 0 No → H=0), kéo độ hỗn loạn trung bình sau chia giảm mạnh!",
      },
      {
        name: "Wind (Mức gió)",
        groups: [["Weak (8)", 6, 2], ["Strong (6)", 3, 3]],
        hAfter: 0.8922, gain: 0.0481,
        msg: "KÉM HƠN (Gain = 0,0481 bit): Nhánh gió mạnh vẫn trộn đều 3 Yes / 3 No (H = 1 bit) nên chẳng gỡ rối được bao nhiêu.",
      },
      {
        name: "Mã số ngày (Bẫy ID!)",
        groups: [["Ngày 1", 1, 0], ["Ngày 2", 0, 1], ["...14 lá lẻ", 8, 4]],
        hAfter: 0.0, gain: 0.9403,
        msg: "BẪY HỌC VẸT! Cột mã định danh tách 14 ngày thành 14 lá 1 mẫu thuần giả tạo (Gain cao tối đa 0,9403 bit) nhưng vô dụng hoàn toàn cho ngày mới — phải loại bỏ cột ID!",
      },
    ];
    el.innerHTML = '<div class="sim-btns" id="bGain"></div><div class="sim-svg-wrap" id="gGain"></div><div class="sim-stats" id="stGain"></div><div class="sim-insight" id="inGain"></div>';
    function draw() {
      const a = attrs[idx];
      el.querySelector("#bGain").innerHTML = attrs.map((x, i) => '<button type="button" class="' + (i === idx ? "primary" : "soft") + '" data-i="' + i + '">' + esc(x.name) + "</button>").join("");
      el.querySelectorAll("#bGain button").forEach((b) => (b.onclick = () => { idx = Number(b.dataset.i); draw(); }));
      const boxes = a.groups.map((g, i) => {
        const x = 35 + i * 165;
        return '<line x1="260" y1="54" x2="' + (x + 65) + '" y2="105" stroke="#64748b" stroke-width="2"/>' +
          '<rect x="' + x + '" y="105" width="135" height="62" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
          '<text x="' + (x + 67) + '" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + esc(g[0]) + "</text>" +
          '<text x="' + (x + 67) + '" y="152" text-anchor="middle" font-size="12" fill="#166534">' + g[1] + " Yes · " + g[2] + " No</text>";
      }).join("");
      el.querySelector("#gGain").innerHTML =
        '<svg viewBox="0 0 520 182" role="img" aria-label="Chia nút cha thành các nút con theo thuộc tính">' +
        '<rect x="175" y="10" width="170" height="44" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
        '<text x="260" y="37" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">Gốc: 9 Yes / 5 No (0,94 bit)</text>' +
        boxes + "</svg>";
      el.querySelector("#stGain").innerHTML = statCards([
        ["Entropy nút cha H(S)", "0,9403 bit"],
        ["Entropy sau chia", a.hAfter.toFixed(4) + " bit"],
        ["Information Gain", a.gain.toFixed(4) + " bit"],
      ]);
      el.querySelector("#inGain").textContent = a.msg;
    }
    draw();
  },

  "dung-cay"(el) {
    el.innerHTML =
      '<div class="sim-controls"><div class="sim-ctrl"><label for="sDep">Giới hạn độ sâu cây (max_depth) <b id="vDep">Độ sâu 2</b></label><input id="sDep" type="range" min="1" max="3" step="1" value="2"></div></div>' +
      '<div class="sim-svg-wrap" id="gTree"></div><div class="sim-stats" id="stTree"></div><div class="sim-insight" id="inTree"></div>';
    const sd = el.querySelector("#sDep");
    const lv = [
      { leaves: 2, tr: "76%", va: "75%", msg: "Độ sâu 1 (Gốc cây nông): Chỉ hỏi đúng 1 câu nên cây gọn nhưng còn bỏ sót nhiều quy luật (hơi thiếu khớp)." },
      { leaves: 4, tr: "89%", va: "87%", msg: "Độ sâu 2 (Vừa đẹp): Mỗi lá đều có đủ nhiều mẫu (ví dụ 7 Có / 2 Không → bầu đa số 'Có'), điểm Validation đạt đỉnh 87%!" },
      { leaves: 8, tr: "99%", va: "74%", msg: "Độ sâu lớn không cắt tỉa: Cây đẻ thêm hàng loạt lá tí hon chỉ chứa 1 ca nhiễu hiếm gặp → Train vọt lên 99% nhưng Validation tụt xuống 74%!" },
    ];
    function draw() {
      const d = Number(sd.value), info = lv[d - 1];
      el.querySelector("#vDep").textContent = "Độ sâu " + d;
      let svgTree = '<circle cx="260" cy="28" r="16" fill="#2563eb"/>' +
        '<line x1="260" y1="44" x2="150" y2="90" stroke="#64748b" stroke-width="2"/><line x1="260" y1="44" x2="370" y2="90" stroke="#64748b" stroke-width="2"/>' +
        '<circle cx="150" cy="90" r="15" fill="#16a34a"/><circle cx="370" cy="90" r="15" fill="#16a34a"/>';
      if (d >= 2) {
        for (const [p, c1, c2] of [[150, 90, 210], [370, 310, 430]])
          svgTree += '<line x1="' + p + '" y1="105" x2="' + c1 + '" y2="145" stroke="#64748b" stroke-width="2"/><line x1="' + p + '" y1="105" x2="' + c2 + '" y2="145" stroke="#64748b" stroke-width="2"/>' +
            '<circle cx="' + c1 + '" cy="145" r="13" fill="#f59e0b"/><circle cx="' + c2 + '" cy="145" r="13" fill="#f59e0b"/>';
      }
      if (d === 3) {
        for (const p of [90, 210, 310, 430])
          svgTree += '<line x1="' + p + '" y1="158" x2="' + (p - 22) + '" y2="188" stroke="#dc2626"/><line x1="' + p + '" y1="158" x2="' + (p + 22) + '" y2="188" stroke="#dc2626"/>' +
            '<circle cx="' + (p - 22) + '" cy="188" r="8" fill="#dc2626"/><circle cx="' + (p + 22) + '" cy="188" r="8" fill="#dc2626"/>';
      }
      el.querySelector("#gTree").innerHTML = '<svg viewBox="0 0 520 208" role="img" aria-label="Độ sâu cây quyết định và số lượng lá">' + svgTree + "</svg>";
      el.querySelector("#stTree").innerHTML = statCards([
        ["Số nút lá |leaves(T)|", info.leaves + " lá"],
        ["Độ chính xác Train", info.tr],
        ["Độ chính xác Validation", info.va],
      ]);
      el.querySelector("#inTree").textContent = info.msg;
    }
    sd.oninput = draw;
    draw();
  },

  cart(el) {
    const seq = ["A", "A", "A", "B", "B", "A"];
    el.innerHTML =
      '<div class="sim-controls"><div class="sim-ctrl"><label for="sCut">Vị trí nhát cắt nhị phân (Trái | Phải) <b id="vCut">Sau mẫu 3</b></label><input id="sCut" type="range" min="1" max="5" step="1" value="3"></div></div>' +
      '<div class="sim-svg-wrap" id="gCart"></div><div class="sim-stats" id="stCart"></div><div class="sim-insight" id="inCart"></div>';
    const sc = el.querySelector("#sCut");
    const gini = (arr) => {
      const n = arr.length, a = arr.filter((v) => v === "A").length / n, b = 1 - a;
      return 1 - a * a - b * b;
    };
    function draw() {
      const k = Number(sc.value), L = seq.slice(0, k), R = seq.slice(k);
      el.querySelector("#vCut").textContent = k + " Trái | " + (6 - k) + " Phải";
      const gL = gini(L), gR = gini(R), gS = (k * gL + (6 - k) * gR) / 6;
      const items = seq.map((c, i) => {
        const x = 58 + i * 74;
        return '<circle cx="' + x + '" cy="78" r="22" fill="' + (c === "A" ? "#2563eb" : "#dc2626") + '"/>' +
          '<text x="' + x + '" y="84" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">' + c + "</text>";
      }).join("");
      const cutX = 21 + k * 74;
      el.querySelector("#gCart").innerHTML =
        '<svg viewBox="0 0 520 155" role="img" aria-label="Nhát cắt nhị phân CART và chỉ số Gini">' +
        items +
        '<line x1="' + cutX + '" y1="18" x2="' + cutX + '" y2="138" stroke="#f59e0b" stroke-width="4" stroke-dasharray="6 4"/>' +
        '<text x="' + (cutX / 2) + '" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Nhánh Trái L</text>' +
        '<text x="' + ((cutX + 520) / 2) + '" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Nhánh Phải R</text></svg>';
      el.querySelector("#stCart").innerHTML = statCards([
        ["Gini(Trái L)", gL.toFixed(3)],
        ["Gini(Phải R)", gR.toFixed(3)],
        ["G_split có trọng số", gS.toFixed(3)],
      ]);
      el.querySelector("#inCart").textContent =
        k === 3
          ? "TỐI ƯU NHẤT (G_split = 0,222 nhỏ nhất)! Nhánh Trái gom trọn 3 mẫu A thuần khiết (Gini = 0), cô lập hầu hết B sang nhánh Phải."
          : "CART luôn chia đúng 2 nhánh và cân trọng số theo quy mô từng nhánh (n_L/n và n_R/n) rồi chọn nhát cắt có G_split NHỎ NHẤT.";
    }
    sc.oninput = draw;
    draw();
  },

  "phuong-sai"(el) {
    const ys = [1, 3, 9, 11];
    el.innerHTML =
      '<div class="sim-controls"><div class="sim-ctrl"><label for="sRegCut">Điểm cắt chia 4 ngôi nhà (giá 1, 3, 9, 11 tỷ) <b id="vRegCut">2 | 2</b></label><input id="sRegCut" type="range" min="1" max="3" step="1" value="2"></div></div>' +
      '<div class="sim-svg-wrap" id="gVar"></div><div class="sim-stats" id="stVar"></div><div class="sim-insight" id="inVar"></div>';
    const sc = el.querySelector("#sRegCut");
    const mean = (a) => a.reduce((s, v) => s + v, 0) / a.length;
    const vari = (a) => { const m = mean(a); return a.reduce((s, v) => s + (v - m) ** 2, 0) / a.length; };
    function draw() {
      const k = Number(sc.value), L = ys.slice(0, k), R = ys.slice(k);
      el.querySelector("#vRegCut").textContent = k + " Trái | " + (4 - k) + " Phải";
      const mL = mean(L), mR = mean(R), vL = vari(L), vR = vari(R), vAfter = (k * vL + (4 - k) * vR) / 4, dv = 17 - vAfter;
      const px = (i) => 95 + i * 110, py = (y) => 178 - y * 13;
      const cutX = 40 + k * 110;
      const dots = ys.map((y, i) => {
        const m = i < k ? mL : mR;
        return '<line x1="' + px(i) + '" y1="' + py(y) + '" x2="' + px(i) + '" y2="' + py(m) + '" stroke="#dc2626" stroke-width="2" stroke-dasharray="3 3"/>' +
          '<circle cx="' + px(i) + '" cy="' + py(y) + '" r="7" fill="#2563eb"/>' +
          '<text x="' + px(i) + '" y="' + (py(y) + (y < m ? 22 : -12)) + '" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">' + y + " tỷ</text>";
      }).join("");
      el.querySelector("#gVar").innerHTML =
        '<svg viewBox="0 0 520 215" role="img" aria-label="Cây hồi quy CART dự đoán bằng trung bình từng lá">' +
        '<line x1="55" y1="' + py(mL) + '" x2="' + cutX + '" y2="' + py(mL) + '" stroke="#16a34a" stroke-width="3.5"/>' +
        '<line x1="' + cutX + '" y1="' + py(mR) + '" x2="465" y2="' + py(mR) + '" stroke="#16a34a" stroke-width="3.5"/>' +
        '<line x1="' + cutX + '" y1="15" x2="' + cutX + '" y2="185" stroke="#f59e0b" stroke-width="3" stroke-dasharray="6 4"/>' +
        dots + '<text x="260" y="209" font-size="13" text-anchor="middle" fill="currentColor">Nhà 1 → 4 · Nét ngang là giá dự báo (tỷ đồng)</text></svg>';
      el.querySelector("#stVar").innerHTML = statCards([
        ["Trung bình 2 lá (ȳ_L, ȳ_R)", mL.toFixed(1) + " tỷ · " + mR.toFixed(1) + " tỷ"],
        ["Phương sai cha V(S)", "17,00"],
        ["Phương sai sau chia", vAfter.toFixed(2)],
        ["Mức giảm ΔV", dv.toFixed(2)],
      ]);
      el.querySelector("#inVar").textContent =
        k === 2
          ? "TỐI ƯU TUYỆT ĐỐI (ΔV = 16 lớn nhất)! Nhóm {1, 3} có trung bình 2 tỷ (V=1) và {9, 11} có trung bình 10 tỷ (V=1), hai bậc thang xanh lá bám sát rạt các chấm!"
          : "Nhát cắt này gộp nhà rẻ chung với nhà đắt trong cùng một lá khiến đường trung bình xanh lá cách xa các điểm (ΔV nhỏ).";
    }
    sc.oninput = draw;
    draw();
  },

  sigmoid(el) {
    el.innerHTML =
      '<div class="sim-controls">' +
      '<div class="sim-ctrl"><label for="sSigZ">Điểm tuyến tính z = wᵀx + b <b id="vSigZ">1.1</b></label><input id="sSigZ" type="range" min="-5" max="5" step="0.1" value="1.1"></div>' +
      '<div class="sim-ctrl"><label for="sSigT">Ngưỡng phán quyết lớp 1 <b id="vSigT">0.50</b></label><input id="sSigT" type="range" min="0.2" max="0.85" step="0.05" value="0.5"></div>' +
      '</div><div class="sim-svg-wrap" id="gSig"></div><div class="sim-stats" id="stSig"></div><div class="sim-insight" id="inSig"></div>';
    const sz = el.querySelector("#sSigZ"), st = el.querySelector("#sSigT");
    function draw() {
      const z = Number(sz.value), th = Number(st.value), p = 1 / (1 + Math.exp(-z)), odds = Math.exp(z);
      el.querySelector("#vSigZ").textContent = z.toFixed(2);
      el.querySelector("#vSigT").textContent = th.toFixed(2);
      const px = (v) => 265 + v * 42, py = (v) => 175 - v * 140;
      let path = "M ";
      for (let v = -5; v <= 5.05; v += 0.25) path += px(v).toFixed(1) + " " + py(1 / (1 + Math.exp(-v))).toFixed(1) + " ";
      el.querySelector("#gSig").innerHTML =
        '<svg viewBox="0 0 520 198" role="img" aria-label="Đường cong chữ S của hàm Sigmoid">' +
        '<g fill="currentColor" font-size="13"><text x="27" y="39">1</text><text x="14" y="110">0,5</text><text x="12" y="17">p</text><text x="25" y="179">0</text><text x="485" y="177">z</text><text x="46" y="192">−5</text><text x="250" y="191">0</text><text x="469" y="192">5</text></g>'+
        '<line x1="55" y1="175" x2="475" y2="175" stroke="#94a3b8"/><line x1="265" y1="20" x2="265" y2="185" stroke="#94a3b8"/>' +
        '<line x1="55" y1="' + py(th) + '" x2="475" y2="' + py(th) + '" stroke="#dc2626" stroke-dasharray="5 4" stroke-width="2"/>' +
        '<path d="' + path + '" fill="none" stroke="#2563eb" stroke-width="3.5"/>' +
        '<circle cx="' + px(z) + '" cy="' + py(p) + '" r="7" fill="' + (p >= th ? "#16a34a" : "#f59e0b") + '" stroke="#1e293b" stroke-width="2"/>' +
        '<text x="60" y="' + (py(th) - 6) + '" font-size="12" font-weight="700" fill="var(--bad)">Ngưỡng cắt = ' + th.toFixed(2) + "</text></svg>";
      el.querySelector("#stSig").innerHTML = statCards([
        ["Xác suất p = σ(z)", (p * 100).toFixed(1) + "%"],
        ["Tỷ lệ cược Odds = eᶻ", odds.toFixed(2) + " : 1"],
        ["Nhãn sau ngưỡng " + th.toFixed(2), p >= th ? "LỚP 1 (Dương)" : "LỚP 0 (Âm)"],
      ]);
      el.querySelector("#inSig").textContent =
        "Dù z âm hay dương lớn cỡ nào, đường chữ S luôn ghìm xác suất p nằm gọn trong khoảng mở (0, 1). Chỉ khi đưa ngưỡng qua mức p thì nhãn mới đổi. Ở đây p bằng ngưỡng vẫn cho lớp 1.";
    }
    sz.oninput = st.oninput = draw;
    draw();
  },

  bce(el) {
    let y = 1;
    el.innerHTML =
      '<div class="sim-btns"><button type="button" class="primary" id="bBce1">Nhãn thật y = 1 (Trời mưa)</button><button type="button" class="soft" id="bBce0">Nhãn thật y = 0 (Không mưa)</button></div>' +
      '<div class="sim-controls"><div class="sim-ctrl"><label for="sBceP">Xác suất máy dự đoán p <b id="vBceP">0.90</b></label><input id="sBceP" type="range" min="0.02" max="0.98" step="0.02" value="0.90"></div></div>' +
      '<div class="sim-svg-wrap" id="gBce"></div><div class="sim-stats" id="stBce"></div><div class="sim-insight" id="inBce"></div>';
    const sp = el.querySelector("#sBceP"), b1 = el.querySelector("#bBce1"), b0 = el.querySelector("#bBce0");
    b1.onclick = () => { y = 1; b1.className = "primary"; b0.className = "soft"; draw(); };
    b0.onclick = () => { y = 0; b0.className = "primary"; b1.className = "soft"; draw(); };
    function draw() {
      const p = Number(sp.value);
      el.querySelector("#vBceP").textContent = p.toFixed(2);
      const loss = y === 1 ? -Math.log(p) : -Math.log(1 - p);
      const px = (u) => 65 + u * 400, py = (l) => 178 - Math.min(155, l * 36);
      let path = "M ";
      for (let u = 0.02; u <= 0.985; u += 0.03) path += px(u).toFixed(1) + " " + py(y === 1 ? -Math.log(u) : -Math.log(1 - u)).toFixed(1) + " ";
      el.querySelector("#gBce").innerHTML =
        '<svg viewBox="0 0 520 198" role="img" aria-label="Đường cong hàm phạt Binary Cross-Entropy">' +
        '<g fill="currentColor" font-size="13"><text x="15" y="18">BCE</text><text x="41" y="38">4</text><text x="41" y="110">2</text><text x="41" y="179">0</text></g>'+
        '<line x1="65" y1="178" x2="470" y2="178" stroke="#94a3b8"/><line x1="65" y1="20" x2="65" y2="178" stroke="#94a3b8"/>' +
        '<path d="' + path + '" fill="none" stroke="#dc2626" stroke-width="3.5"/>' +
        '<circle cx="' + px(p) + '" cy="' + py(loss) + '" r="7.5" fill="#2563eb" stroke="#fff" stroke-width="2"/>' +
        '<text x="265" y="195" text-anchor="middle" font-size="12" fill="currentColor">Xác suất dự đoán p (từ 0,02 đến 0,98)</text></svg>';
      el.querySelector("#stBce").innerHTML = statCards([
        ["Nhãn thật y", String(y)],
        ["Mức phạt BCE", loss.toFixed(3)],
        ["Đạo hàm theo z (p − y)", (p - y).toFixed(2)],
      ]);
      el.querySelector("#inBce").textContent =
        loss > 2.2
          ? "PHẠT CỰC NẶNG (" + loss.toFixed(2) + ")! Máy đang rất TỰ TIN nhưng ĐOÁN SAI — đường logarit dựng đứng trừng phạt thói đoán ẩu tự tin và tạo độ dốc lớn để sửa ngay."
          : "Xác suất dành cho nhãn thật là " + (y ? p : 1-p).toFixed(2) +
            ". Lấy âm log tự nhiên của số này được " + loss.toFixed(3) +
            ". Đạo hàm theo z " + (y ? "âm nên tăng z sẽ giảm lỗi." : "dương nên giảm z sẽ giảm lỗi.");
    }
    sp.oninput = draw;
    draw();
  },

  hard(el) {
    el.innerHTML =
      '<div class="sim-controls"><div class="sim-ctrl"><label for="sSvmW">Độ lớn chuẩn trọng số ‖w‖₂ <b id="vSvmW">1.0</b></label><input id="sSvmW" type="range" min="0.5" max="5" step="0.1" value="1.0"></div></div>' +
      '<div class="sim-svg-wrap" id="gHard"></div><div class="sim-stats" id="stHard"></div><div class="sim-insight" id="inHard"></div>';
    const sw = el.querySelector("#sSvmW");
    function draw() {
      const wn = Number(sw.value), half = 1 / wn, full = 2 / wn, sc = 65;
      el.querySelector("#vSvmW").textContent = wn.toFixed(1);
      const cx = 260, off = half * sc;
      el.querySelector("#gHard").innerHTML =
        '<svg viewBox="0 0 520 185" role="img" aria-label="Đại lộ lề cứng SVM và hai siêu phẳng đỡ">' +
        '<rect x="' + (cx - off) + '" y="18" width="' + (2 * off) + '" height="145" fill="rgba(37,99,235,0.12)"/>' +
        '<line x1="' + (cx - off) + '" y1="18" x2="' + (cx - off) + '" y2="163" stroke="#dc2626" stroke-dasharray="5 4" stroke-width="2.5"/>' +
        '<line x1="' + cx + '" y1="18" x2="' + cx + '" y2="163" stroke="#2563eb" stroke-width="3.5"/>' +
        '<line x1="' + (cx + off) + '" y1="18" x2="' + (cx + off) + '" y2="163" stroke="#16a34a" stroke-dasharray="5 4" stroke-width="2.5"/>' +
        '<circle cx="' + (cx - off) + '" cy="72" r="8" fill="#dc2626" stroke="#1e293b" stroke-width="2.5"/>' +
        '<circle cx="' + (cx - off - 45) + '" cy="120" r="6.5" fill="#dc2626"/>' +
        '<circle cx="' + (cx + off) + '" cy="105" r="8" fill="#16a34a" stroke="#1e293b" stroke-width="2.5"/>' +
        '<circle cx="' + (cx + off + 48) + '" cy="58" r="6.5" fill="#16a34a"/>' +
        '<text x="' + cx + '" y="179" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Tim đường wᵀx+b=0 · Hai vỉa hè ±1 rộng 2/‖w‖ = ' + full.toFixed(2) + "</text></svg>";
      el.querySelector("#stHard").innerHTML = statCards([
        ["Lề một phía 1/‖w‖", half.toFixed(2)],
        ["Toàn dải lề 2/‖w‖", full.toFixed(2)],
        ["Mục tiêu ½‖w‖²", (0.5 * wn * wn).toFixed(2)],
      ]);
      el.querySelector("#inHard").textContent =
        "Kéo thử ‖w‖ nhỏ xuống: ½‖w‖² càng NHỎ thì đại lộ 2/‖w‖ càng RỘNG! Đó là lý do SVM đi cực tiểu hóa ½‖w‖² dưới điều kiện không điểm nào lọt vào lòng đường.";
    }
    sw.oninput = draw;
    draw();
  },

  soft(el) {
    el.innerHTML =
      '<div class="sim-controls">' +
      '<div class="sim-ctrl"><label for="sSoftF">Vị trí điểm ngoại lai y·f(x) <b id="vSoftF">0.4</b></label><input id="sSoftF" type="range" min="-1.2" max="1.6" step="0.2" value="0.4"></div>' +
      '<div class="sim-ctrl"><label for="sSoftC">Hệ số phạt vi phạm C <b id="vSoftC">10</b></label><input id="sSoftC" type="range" min="1" max="20" step="1" value="10"></div>' +
      '</div><div class="sim-svg-wrap" id="gSoft"></div><div class="sim-stats" id="stSoft"></div><div class="sim-insight" id="inSoft"></div>';
    const sf = el.querySelector("#sSoftF"), sc = el.querySelector("#sSoftC");
    function draw() {
      const yf = Number(sf.value), C = Number(sc.value), xi = Math.max(0, 1 - yf);
      el.querySelector("#vSoftF").textContent = yf.toFixed(1);
      el.querySelector("#vSoftC").textContent = String(C);
      const cx = 240, scale = 95, px = Math.max(36, Math.min(484, cx + yf * scale));
      el.querySelector("#gSoft").innerHTML =
        '<svg viewBox="0 0 520 165" role="img" aria-label="Bốn vùng của biến bù slack trong Soft-margin SVM">' +
        '<rect x="' + (cx - scale) + '" y="20" width="' + (2 * scale) + '" height="110" fill="rgba(245,158,11,0.13)"/>' +
        '<line x1="' + cx + '" y1="20" x2="' + cx + '" y2="130" stroke="#2563eb" stroke-width="3.5"/>' +
        '<line x1="' + (cx + scale) + '" y1="20" x2="' + (cx + scale) + '" y2="130" stroke="#16a34a" stroke-dasharray="5 4" stroke-width="2.5"/>' +
        '<line x1="' + (cx + scale) + '" y1="75" x2="' + Math.min(cx + scale, px) + '" y2="75" stroke="#dc2626" stroke-width="4"/>' +
        '<circle cx="' + px + '" cy="75" r="9" fill="#16a34a" stroke="#1e293b" stroke-width="2.5"/>' +
        '<g font-size="14" fill="currentColor"><text x="230" y="150" text-anchor="end">Biên quyết định · yf = 0</text>' +
        '<text x="345" y="150" text-anchor="middle">Mặt đỡ · yf = 1</text></g></svg>';
      el.querySelector("#stSoft").innerHTML = statCards([
        ["Biến bù ξ = max(0, 1−yf)", xi.toFixed(2)],
        ["Tiền phạt C·ξ", (C * xi).toFixed(1)],
        ["Phân loại đúng hay sai?", yf > 0 ? "ĐÚNG PHÍA" : yf === 0 ? "Ngay trên biên" : "SAI PHÍA"],
      ]);
      el.querySelector("#inSoft").textContent =
        xi === 0
          ? "Điểm đạt hoặc vượt mức yf = 1. Không cần bù thêm nên chi phí phạt bằng 0."
          : xi < 1
            ? "Đúng phía vì yf dương. Đoạn ngang đến vạch 1 dài " + xi.toFixed(1) + " theo thang điểm yf. Đó là phần thiếu dù phân loại đúng."
            : xi === 1 ? "yf = 0 nằm đúng trên đường quyết định. Nhãn tùy quy ước xử lý hòa. Vẫn thiếu 1 để đạt lề, chi phí phạt bằng C."
            : "yf âm nên điểm nằm sai phía. Phải đi qua vạch 0 rồi thêm 1 để đạt lề. Chi phí phạt C·ξ = " + (C * xi).toFixed(1) + ".";
    }
    sf.oninput = sc.oninput = draw;
    draw();
  },

  dual(el) {
    let moveFar = 0;
    el.innerHTML =
      '<div class="sim-controls"><div class="sim-ctrl"><label for="sDual">Thử xê dịch các điểm ở xa ngoài lề (αᵢ = 0) <b id="vDual">0</b></label><input id="sDual" type="range" min="-45" max="45" step="5" value="0"></div></div>' +
      '<div class="sim-svg-wrap" id="gDual"></div><div class="sim-stats" id="stDual"></div><div class="sim-insight" id="inDual"></div>';
    const sd = el.querySelector("#sDual");
    function draw() {
      moveFar = Number(sd.value);
      el.querySelector("#vDual").textContent = (moveFar >= 0 ? "+" : "") + moveFar + " px";
      el.querySelector("#gDual").innerHTML =
        '<svg viewBox="0 0 520 180" role="img" aria-label="Chỉ các support vector có alpha dương mới giữ mặt quyết định">' +
        '<rect x="195" y="18" width="130" height="135" fill="rgba(37,99,235,0.1)"/>' +
        '<line x1="195" y1="18" x2="195" y2="153" stroke="#dc2626" stroke-dasharray="5 4" stroke-width="2"/>' +
        '<line x1="260" y1="18" x2="260" y2="153" stroke="#2563eb" stroke-width="3.5"/>' +
        '<line x1="325" y1="18" x2="325" y2="153" stroke="#16a34a" stroke-dasharray="5 4" stroke-width="2"/>' +
        '<circle cx="195" cy="70" r="9" fill="#dc2626" stroke="#f59e0b" stroke-width="3.5"/><text x="165" y="55" font-size="11" font-weight="700" fill="var(--bad)">α₁=0,5</text>' +
        '<circle cx="325" cy="105" r="9" fill="#16a34a" stroke="#f59e0b" stroke-width="3.5"/><text x="335" y="108" font-size="11" font-weight="700" fill="var(--ok)">α₂=0,5</text>' +
        '<circle cx="' + (95 + moveFar) + '" cy="50" r="6.5" fill="#94a3b8"/><circle cx="' + (110 - moveFar) + '" cy="125" r="6.5" fill="#94a3b8"/>' +
        '<circle cx="' + (420 + moveFar) + '" cy="62" r="6.5" fill="#94a3b8"/><circle cx="' + (415 - moveFar) + '" cy="132" r="6.5" fill="#94a3b8"/>' +
        '<text x="260" y="172" text-anchor="middle" font-size="12" fill="currentColor">Viền vàng: Support Vectors (α > 0) · Chấm xám xa: α = 0</text></svg>';
      el.querySelector("#stDual").innerHTML = statCards([
        ["Tổng số mẫu N", "6 mẫu (6 biến αᵢ)"],
        ["Số Support Vectors (αᵢ > 0)", "Chỉ 2 mẫu sát biên"],
        ["Vị trí đường biên xanh", "ĐỨNG YÊN TUYỆT ĐỐI"],
      ]);
      el.querySelector("#inDual").textContent =
        "Kéo thanh trượt mà xem: 4 chấm xám nằm ngoài vỉa hè đều có αᵢ = 0 nên dù bạn dời chỗ hay xóa bỏ chúng, tổng w = Σαᵢyᵢxᵢ và mặt quyết định KHÔNG HỀ NHÚC NHÍCH!";
    }
    sd.oninput = draw;
    draw();
  },

  kernel(el) {
    let view3d = false;
    el.innerHTML =
      '<div class="sim-btns"><button type="button" class="primary" id="bKerView">Góc nhìn: Mặt giấy phẳng 2D gốc</button></div>' +
      '<div class="sim-controls"><div class="sim-ctrl"><label for="sGamma">Tham số độ hẹp γ của nhân RBF <b id="vGamma">0.5</b></label><input id="sGamma" type="range" min="0.2" max="3.0" step="0.2" value="0.5"></div></div>' +
      '<div class="sim-svg-wrap" id="gKer"></div><div class="sim-stats" id="stKer"></div><div class="sim-insight" id="inKer"></div>';
    const sg = el.querySelector("#sGamma"), bv = el.querySelector("#bKerView");
    bv.onclick = () => {
      view3d = !view3d;
      bv.textContent = view3d ? "Góc nhìn: Không gian đặc trưng φ(x) 3D (Cắt phẳng!)" : "Góc nhìn: Mặt giấy phẳng 2D gốc (Đường biên cong)";
      draw();
    };
    function draw() {
      const g = Number(sg.value), kVal = Math.exp(-g * 4);
      el.querySelector("#vGamma").textContent = g.toFixed(1);
      const rRing = Math.max(24, 68 - g * 13);
      el.querySelector("#gKer").innerHTML = view3d
        ? '<svg viewBox="0 0 520 190" role="img" aria-label="Nhấc dữ liệu lên không gian 3D để cắt bằng mặt phẳng">' +
          '<path d="M 110 35 Q 260 225 410 35" fill="none" stroke="#94a3b8" stroke-width="2"/>' +
          '<line x1="85" y1="105" x2="435" y2="105" stroke="#2563eb" stroke-width="3.5" stroke-dasharray="7 4"/>' +
          '<circle cx="240" cy="136" r="7" fill="#dc2626"/><circle cx="275" cy="140" r="7" fill="#dc2626"/><circle cx="258" cy="126" r="7" fill="#dc2626"/>' +
          '<circle cx="145" cy="65" r="7" fill="#16a34a"/><circle cx="375" cy="65" r="7" fill="#16a34a"/><circle cx="175" cy="84" r="7" fill="#16a34a"/>' +
          '<text x="260" y="97" text-anchor="middle" font-size="12" font-weight="700" fill="var(--link)">Nhát dao phẳng siêu phẳng trong không gian φ(x)</text></svg>'
        : '<svg viewBox="0 0 520 190" role="img" aria-label="Đường biên tròn phi tuyến trên mặt phẳng 2D">' +
          '<circle cx="260" cy="95" r="' + rRing + '" fill="rgba(220,38,38,0.12)" stroke="#2563eb" stroke-width="3"/>' +
          '<circle cx="248" cy="88" r="6.5" fill="#dc2626"/><circle cx="272" cy="98" r="6.5" fill="#dc2626"/><circle cx="258" cy="106" r="6.5" fill="#dc2626"/>' +
          '<circle cx="170" cy="55" r="6.5" fill="#16a34a"/><circle cx="350" cy="55" r="6.5" fill="#16a34a"/><circle cx="175" cy="140" r="6.5" fill="#16a34a"/><circle cx="348" cy="138" r="6.5" fill="#16a34a"/></svg>';
      el.querySelector("#stKer").innerHTML = statCards([
        ["K_RBF tại x = z (cách 0)", "1,000"],
        ["K_RBF khi cách nhau 2", kVal.toFixed(4)],
        ["Bán kính phủ sóng", g > 1.8 ? "Rất hẹp (Dễ quá khớp)" : "Rộng mượt"],
      ]);
      el.querySelector("#inKer").textContent = view3d
        ? "Bí mật của Kernel Trick: thay vì tốn công tính tọa độ 3D φ(x), hàm K(x, z) tính tắt ngay tích vô hướng ⟨φ(x), φ(z)⟩ chỉ từ tọa độ 2D gốc!"
        : "Bấm nút chuyển góc nhìn lên 3D để thấy vì sao vòng tròn xanh ở 2D thực chất chỉ là một nhát cắt PHẲNG sau khi nhấc dữ liệu lên cao!";
    }
    sg.oninput = draw;
    draw();
  },

  kmeans(el) {
    const sets = [
      {
        name: "Sách BT Ch.7 · Bài 1 (WCSS → 40/3)",
        pts: [
          [2, 5, "A"],
          [3, 2, "B"],
          [5, 1, "C"],
          [6, 4, "D"],
          [7, 3, "E"],
          [4, 4, "F"],
        ],
        c0: [
          [2, 5],
          [7, 3],
        ],
      },
      {
        name: "Slide 6.1 tr. 21–24 (WCSS → 46/3)",
        pts: [
          [1, 4, "x₁"],
          [1, 6, "x₂"],
          [2, 6, "x₃"],
          [3, 8, "x₄"],
          [4, 3, "x₅"],
          [5, 2, "x₆"],
        ],
        c0: [
          [1, 4],
          [2, 6],
        ],
      },
    ];
    let si = 0,
      c = sets[0].c0.map((p) => [...p]),
      assign = [0, 0, 1, 1, 1, 0],
      step = 0;
    el.innerHTML =
      '<div class="sim-btns" id="bKmSet"></div>' +
      '<div class="sim-btns"><button type="button" class="primary" id="bKmNext">Bước 1: Gán điểm về tâm gần nhất</button><button type="button" class="soft" id="bKmReset">Đặt lại tâm khởi tạo</button></div>' +
      '<div class="sim-svg-wrap" id="gKm"></div><div class="sim-stats" id="stKm"></div><div class="sim-insight" id="inKm"></div>';
    const bn = el.querySelector("#bKmNext");
    function resetKm(idx) {
      si = idx;
      c = sets[si].c0.map((p) => [...p]);
      assign = sets[si].pts.map(([x, y]) =>
        (x - c[0][0]) ** 2 + (y - c[0][1]) ** 2 <=
        (x - c[1][0]) ** 2 + (y - c[1][1]) ** 2
          ? 0
          : 1,
      );
      step = 0;
      bn.textContent = "Bước tiếp: Dời tâm μ về trung bình cụm";
      draw();
    }
    bn.onclick = () => {
      const pts = sets[si].pts;
      if (step % 2 === 1) {
        assign = pts.map(([x, y]) =>
          (x - c[0][0]) ** 2 + (y - c[0][1]) ** 2 <=
          (x - c[1][0]) ** 2 + (y - c[1][1]) ** 2
            ? 0
            : 1,
        );
        bn.textContent = "Bước tiếp: Dời tâm μ về trung bình cụm";
      } else {
        for (let k = 0; k < 2; k++) {
          const m = pts.filter((_, i) => assign[i] === k);
          if (m.length)
            c[k] = [
              m.reduce((s, p) => s + p[0], 0) / m.length,
              m.reduce((s, p) => s + p[1], 0) / m.length,
            ];
        }
        bn.textContent = "Bước tiếp: Gán lại điểm về tâm gần nhất";
      }
      step++;
      draw();
    };
    el.querySelector("#bKmReset").onclick = () => resetKm(si);
    function draw() {
      el.querySelector("#bKmSet").innerHTML = sets
        .map(
          (s, i) =>
            '<button type="button" class="' +
            (i === si ? "primary" : "soft") +
            '" data-si="' +
            i +
            '">' +
            esc(s.name) +
            "</button>",
        )
        .join("");
      el.querySelectorAll("[data-si]").forEach(
        (b) => (b.onclick = () => resetKm(Number(b.dataset.si))),
      );
      const pts = sets[si].pts,
        px = (x) => 48 + x * 48,
        py = (y) => 176 - y * 18;
      let wcss = 0,
        lines = "";
      pts.forEach(([x, y, lbl], i) => {
        const k = assign[i];
        wcss += (x - c[k][0]) ** 2 + (y - c[k][1]) ** 2;
        lines +=
          '<line x1="' +
          px(x) +
          '" y1="' +
          py(y) +
          '" x2="' +
          px(c[k][0]) +
          '" y2="' +
          py(c[k][1]) +
          '" stroke="' +
          (k === 0 ? "#93c5fd" : "#86efac") +
          '" stroke-width="2"/>' +
          '<circle cx="' +
          px(x) +
          '" cy="' +
          py(y) +
          '" r="7" fill="' +
          (k === 0 ? "#2563eb" : "#16a34a") +
          '"/>' +
          '<text x="' +
          (px(x) + 10) +
          '" y="' +
          (py(y) + 4) +
          '" font-size="11" font-weight="700" fill="currentColor">' +
          esc(lbl) +
          "(" +
          x +
          "," +
          y +
          ")</text>";
      });
      const cents = c
        .map(
          ([x, y], k) =>
            '<rect x="' +
            (px(x) - 8) +
            '" y="' +
            (py(y) - 8) +
            '" width="16" height="16" rx="3" fill="' +
            (k === 0 ? "#1d4ed8" : "#15803d") +
            '" stroke="#f59e0b" stroke-width="3"/>',
        )
        .join("");
      el.querySelector("#gKm").innerHTML =
        '<svg viewBox="0 0 510 190" role="img" aria-label="Thuật toán K-means gán điểm và dời tâm">' +
        '<line x1="42" y1="176" x2="480" y2="176" stroke="#94a3b8"/><line x1="48" y1="14" x2="48" y2="180" stroke="#94a3b8"/>' +
        lines +
        cents +
        "</svg>";
      el.querySelector("#stKm").innerHTML = statCards([
        ["Tâm μ₁", "(" + c[0][0].toFixed(2) + ", " + c[0][1].toFixed(2) + ")"],
        ["Tâm μ₂", "(" + c[1][0].toFixed(2) + ", " + c[1][1].toFixed(2) + ")"],
        ["Nửa bước đã chạy", String(step)],
        ["WCSS chuẩn", wcss.toFixed(3)],
      ]);
      el.querySelector("#inKm").textContent =
        "Trục ngang x, trục dọc y. Mỗi ô vuông là một tâm. Đo theo số ghi cạnh điểm vì thang hai trục khác nhau. " +
        "Cụm 1 gồm " + pts.filter((_,i)=>assign[i]===0).map(p=>p[2]).join(", ") +
        ". Cụm 2 gồm " + pts.filter((_,i)=>assign[i]===1).map(p=>p[2]).join(", ") +
        ". Cộng bình phương khoảng cách tới tâm đang gán được " + wcss.toFixed(3) +
        ". Nếu gán lại không đổi sau khi dời tâm, có thể dừng.";
    }
    resetKm(0);
  },

  "hoi-tu"(el) {
    el.innerHTML =
      '<div class="sim-controls"><div class="sim-ctrl"><label for="sKmD">Khoảng cách ứng viên B tới tâm đầu (so với A cách 1) <b id="vKmD">3</b></label><input id="sKmD" type="range" min="1" max="6" step="1" value="3"></div></div>' +
      '<div class="sim-svg-wrap" id="gHoi"></div><div class="sim-stats" id="stHoi"></div><div class="sim-insight" id="inHoi"></div>';
    const sd = el.querySelector("#sKmD");
    function draw() {
      const d = Number(sd.value), bx=70+Math.sqrt((65*d)**2-60**2), pA = 1 / (1 + d * d), pB = (d * d) / (1 + d * d);
      el.querySelector("#vKmD").textContent = "D(B) = " + d;
      el.querySelector("#gHoi").innerHTML =
        '<svg viewBox="0 0 520 155" role="img" aria-label="Xác suất chọn tâm mới theo bình phương khoảng cách K-means++">' +
        '<circle cx="70" cy="52" r="9" fill="#f59e0b" stroke="#1e293b" stroke-width="2"/><text x="70" y="28" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Tâm 1 đã có</text>' +
        '<line x1="79" y1="52" x2="130" y2="52" stroke="#94a3b8" stroke-dasharray="4 3"/><circle cx="135" cy="52" r="7" fill="#2563eb"/><text x="135" y="78" text-anchor="middle" font-size="12" fill="currentColor">A (cách 1)</text>' +
        '<line x1="70" y1="52" x2="' + bx + '" y2="112" stroke="#16a34a" stroke-dasharray="4 3"/><circle cx="' + bx + '" cy="112" r="8" fill="#16a34a"/><text x="' + bx + '" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ok)">B (cách ' + d + ")</text></svg>";
      el.querySelector("#stHoi").innerHTML = statCards([
        ["Bình phương D(A)² : D(B)²", "1 : " + d * d],
        ["Xác suất chọn A", (pA * 100).toFixed(1) + "%"],
        ["Xác suất chọn B (ở xa)", (pB * 100).toFixed(1) + "%"],
      ]);
      el.querySelector("#inHoi").textContent =
        "K-means++ bốc thăm tâm mới theo tỷ lệ D(x)²: điểm B xa gấp " + d + " lần điểm A nên có cơ hội trúng làm tâm mới cao gấp " + d * d + " lần (" + (pB * 100).toFixed(1) + "%), giảm khả năng chọn các tâm quá gần nhau nhưng không loại bỏ hẳn khả năng đó.";
    }
    sd.oninput = draw;
    draw();
  },

  dbscan(el) {
    const pts = [[105, 95], [132, 88], [156, 102], [202, 100], [415, 95]];
    el.innerHTML =
      '<div class="sim-controls">' +
      '<div class="sim-ctrl"><label for="sEps">Bán kính quét ε <b id="vEps">50</b></label><input id="sEps" type="range" min="25" max="75" step="5" value="50"></div>' +
      '<div class="sim-ctrl"><label for="sMinP">Ngưỡng đông tối thiểu minPts <b id="vMinP">3</b></label><input id="sMinP" type="range" min="2" max="4" step="1" value="3"></div>' +
      '</div><div class="sim-svg-wrap" id="gDb"></div><div class="sim-stats" id="stDb"></div><div class="sim-insight" id="inDb"></div>';
    const se = el.querySelector("#sEps"), sm = el.querySelector("#sMinP");
    function draw() {
      const eps = Number(se.value), mp = Number(sm.value);
      el.querySelector("#vEps").textContent = eps + " px";
      el.querySelector("#vMinP").textContent = mp + " điểm";
      const deg = pts.map((p) => pts.filter((q) => Math.hypot(p[0] - q[0], p[1] - q[1]) <= eps).length);
      const isCore = deg.map((d) => d >= mp);
      const roles = pts.map((p, i) => {
        if (isCore[i]) return "core";
        const nearCore = pts.some((q, j) => isCore[j] && Math.hypot(p[0] - q[0], p[1] - q[1]) <= eps);
        return nearCore ? "border" : "noise";
      });
      const svgPts = pts.map(([x, y], i) => {
        const r = roles[i];
        const col = r === "core" ? "#16a34a" : r === "border" ? "#f59e0b" : "#64748b";
        return '<circle cx="' + x + '" cy="' + y + '" r="' + eps + '" fill="none" stroke="' + col + '" stroke-width="2" stroke-dasharray="5 3"/>' +
          '<circle cx="' + x + '" cy="' + y + '" r="8" fill="' + col + '"/>' +
          '<text x="' + x + '" y="' + (y - 13) + '" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">' +
          String.fromCharCode(65+i) + "</text>";
      }).join("");
      el.querySelector("#gDb").innerHTML = '<svg viewBox="0 0 520 185" role="img" aria-label="Phân loại điểm lõi, điểm biên và nhiễu trong DBSCAN">' + svgPts + "</svg>";
      el.querySelector("#stDb").innerHTML = statCards([
        ["Số điểm Lõi (Core)", String(roles.filter((r) => r === "core").length)],
        ["Số điểm Biên (Border)", String(roles.filter((r) => r === "border").length)],
        ["Số điểm Nhiễu (Noise)", String(roles.filter((r) => r === "noise").length)],
      ]);
      el.querySelector("#inDb").textContent =
        "Đếm cả tâm trong mỗi vòng nét đứt. Từ trái sang phải, " +
        deg.map((n,i)=>String.fromCharCode(65+i)+" có "+n+" điểm ("+
          ({core:"lõi",border:"biên",noise:"nhiễu"})[roles[i]]+")").join(", ")+
        ". Đủ "+mp+" điểm là lõi. Nếu thiếu, hãy xem tâm có nằm trong bán kính ε của một lõi nào không. Có thì là biên, còn lại là nhiễu.";
    }
    se.oninput = sm.oninput = draw;
    draw();
  },

  "pca-co-so"(el) {
    let centered = false;
    el.innerHTML =
      '<div class="sim-btns"><button type="button" class="primary" id="bCenter">Bước 1: Đang ở tọa độ gốc (Chưa trừ μ)</button></div>' +
      '<div class="sim-controls"><div class="sim-ctrl"><label for="sCov">Độ đồng biến giữa hai chiều <b id="vCov">+1.0</b></label><input id="sCov" type="range" min="-1" max="1" step="0.5" value="1"></div></div>' +
      '<div class="sim-svg-wrap" id="gPca1"></div><div class="sim-stats" id="stPca1"></div><div class="sim-insight" id="inPca1"></div>';
    const bc = el.querySelector("#bCenter"), sc = el.querySelector("#sCov");
    bc.onclick = () => {
      centered = !centered;
      bc.textContent = centered ? "Đã định tâm: Đám điểm dời về quanh gốc (0, 0) ✓" : "Bước 1: Đang ở tọa độ gốc (Chưa trừ μ)";
      draw();
    };
    function draw() {
      const c = Number(sc.value);
      el.querySelector("#vCov").textContent = (c >= 0 ? "+" : "") + c.toFixed(1);
      const mx = centered ? 0 : 2.2, my = centered ? 0 : 1.8;
      const raw = [[-1.4, -1.4 * c - 0.2], [-0.7, -0.7 * c + 0.2], [0.7, 0.7 * c + 0.2], [1.4, 1.4 * c - 0.2]];
      const variance=raw.reduce((total,[x])=>total+x*x,0)/raw.length;
      const covariance=raw.reduce((total,[x,y])=>total+x*y,0)/raw.length;
      const cx = 240, cy = 120, k = 30;
      const dots = raw.map(([x, y]) => '<circle cx="' + (cx + (x + mx) * k) + '" cy="' + (cy - (y + my) * k) + '" r="6.5" fill="#2563eb"/>').join("");
      el.querySelector("#gPca1").innerHTML =
        '<svg viewBox="0 0 520 195" role="img" aria-label="Định tâm đám điểm về gốc tọa độ">' +
        '<line x1="60" y1="' + cy + '" x2="450" y2="' + cy + '" stroke="#94a3b8"/><line x1="' + cx + '" y1="15" x2="' + cx + '" y2="185" stroke="#94a3b8"/>' +
        dots + '<circle cx="' + (cx + mx * k) + '" cy="' + (cy - my * k) + '" r="7" fill="#dc2626"/>' +
        '<text x="' + (cx + mx * k + 10) + '" y="' + (cy - my * k + 4) + '" font-size="12" font-weight="700" fill="var(--bad)">Tâm μ</text></svg>';
      el.querySelector("#stPca1").innerHTML = statCards([
        ["Tâm hiện tại", centered ? "(0, 0) — Đã định tâm" : "(2.2, 1.8) — Lệch gốc"],
        ["Phương sai S₁₁", variance.toFixed(3)],
        ["Hiệp phương sai S₁₂", covariance.toFixed(3)],
      ]);
      el.querySelector("#inPca1").textContent =
        !centered
          ? "Bấm nút Định tâm ở trên để trừ vector trung bình μ khỏi mọi điểm — đưa chấm đỏ μ về đúng giao điểm trục tọa độ (0,0) trước khi tính S = X̂X̂ᵀ/N!"
          : c > 0
            ? "S₁₂ > 0: Hai đặc trưng đồng biến thuận (khi x₁ tăng, x₂ có xu hướng tăng)."
            : c < 0
              ? "S₁₂ < 0: Hai đặc trưng nghịch biến (khi x₁ tăng, x₂ có xu hướng giảm)."
              : "S₁₂ = 0 vì bốn tích 0,28 − 0,14 + 0,14 − 0,28 triệt tiêu. Không có tương quan tuyến tính vẫn có thể có quan hệ khác.";
    }
    sc.oninput = draw;
    draw();
  },

  "pca-pho"(el) {
    const lams = [9, 4, 2, 1];
    el.innerHTML =
      '<div class="sim-controls"><div class="sim-ctrl"><label for="sPcaK">Số thành phần chính giữ lại K <b id="vPcaK">2 / 4 trục</b></label><input id="sPcaK" type="range" min="1" max="4" step="1" value="2"></div></div>' +
      '<div class="sim-svg-wrap" id="gPca2"></div><div class="sim-stats" id="stPca2"></div><div class="sim-insight" id="inPca2"></div>';
    const sk = el.querySelector("#sPcaK");
    function draw() {
      const K = Number(sk.value), tot = 16, kept = lams.slice(0, K).reduce((a, b) => a + b, 0), rK = kept / tot;
      el.querySelector("#vPcaK").textContent = K + " / 4 trục";
      const bars = lams.map((v, i) => {
        const x = 75 + i * 105, h = v * 13, on = i < K;
        return '<rect x="' + x + '" y="' + (155 - h) + '" width="58" height="' + h + '" rx="6" fill="' + (on ? "#2563eb" : "#cbd5e1") + '"/>' +
          '<text x="' + (x + 29) + '" y="' + (148 - h) + '" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">λ=' + v + "</text>" +
          '<text x="' + (x + 29) + '" y="175" text-anchor="middle" font-size="12" fill="currentColor">Trục ' + (i + 1) + "</text>";
      }).join("");
      el.querySelector("#gPca2").innerHTML = '<svg viewBox="0 0 520 190" role="img" aria-label="Biểu đồ phổ trị riêng PCA">' + bars + "</svg>";
      el.querySelector("#stPca2").innerHTML = statCards([
        ["Tổng phương sai tr(S)", "9+4+2+1 = 16"],
        ["Phương sai giữ lại", String(kept)],
        ["Tỷ lệ giữ lại r_K", (rK * 100).toFixed(2) + "%"],
        ["Phần sai số bỏ đi", String(tot - kept)],
      ]);
      el.querySelector("#inPca2").textContent =
        rK >= 0.8
          ? "Với K = " + K + ", bạn đã giữ được " + (rK * 100).toFixed(2) + "% (≥ 80%) lượng biến thiên của cả bảng dữ liệu dù bỏ bớt " + (4 - K) + " chiều nhỏ!"
          : "Với K = 1, trục đầu giữ 9/16 = 56,25% phương sai. Kéo lên K = 2 để vượt mốc mục tiêu 80% trong ví dụ tự đặt này.";
    }
    sk.oninput = draw;
    draw();
  },

  "pca-chieu"(el) {
    el.innerHTML =
      '<div class="sim-controls"><div class="sim-ctrl"><label for="sAng">Góc xoay trục chiếu 1 chiều <b id="vAng">45°</b></label><input id="sAng" type="range" min="-90" max="90" step="5" value="45"></div></div>' +
      '<div class="sim-svg-wrap" id="gPca3"></div><div class="sim-stats" id="stPca3"></div><div class="sim-insight" id="inPca3"></div>';
    const sa = el.querySelector("#sAng");
    const pts = [[-2, -1.6], [-1, -1.1], [1, 1.1], [2, 1.6]];
    function draw() {
      const deg = Number(sa.value), rad = (deg * Math.PI) / 180, c = Math.cos(rad), s = Math.sin(rad);
      el.querySelector("#vAng").textContent = deg + "°";
      const cx = 260, cy = 100, k = 34;
      let varProj = 0, errSq = 0, items = "";
      for (const [x, y] of pts) {
        const z = x * c + y * s, rx = z * c, ry = z * s;
        varProj += (z * z) / 4;
        errSq += ((x - rx) ** 2 + (y - ry) ** 2) / 4;
        items +=
          '<line x1="' + (cx + x * k) + '" y1="' + (cy - y * k) + '" x2="' + (cx + rx * k) + '" y2="' + (cy - ry * k) + '" stroke="#dc2626" stroke-width="2" stroke-dasharray="3 3"/>' +
          `<path d="M-5 -5L5 5M5 -5L-5 5" transform="translate(${cx+x*k} ${cy-y*k})" stroke="var(--link)" stroke-width="3"/>`+
          '<circle cx="' + (cx + rx * k) + '" cy="' + (cy - ry * k) + '" r="5" fill="none" stroke="var(--ok)" stroke-width="2"/>';
      }
      el.querySelector("#gPca3").innerHTML =
        '<svg viewBox="0 0 520 200" role="img" aria-label="Chiếu vuông góc và sai số tái tạo PCA">' +
        '<path d="M110 100H410 M260 10V190" stroke="currentColor" opacity=".4"/><g fill="currentColor" font-size="14"><text x="414" y="103">x₁</text><text x="270" y="16">x₂</text><text x="20" y="28">× Mẫu gốc</text><text x="20" y="49">○ Hình chiếu</text></g>'+
        '<line x1="' + (cx - 3.3 * c * k) + '" y1="' + (cy + 3.3 * s * k) + '" x2="' + (cx + 3.3 * c * k) + '" y2="' + (cy - 3.3 * s * k) + '" stroke="#16a34a" stroke-width="3"/>' +
        items + "</svg>";
      el.querySelector("#stPca3").innerHTML = statCards([
        ["Phương sai hình chiếu", varProj.toFixed(3)],
        ["Sai số tái tạo TB", errSq.toFixed(3)],
        ["Tổng (Luôn bảo toàn!)", (varProj + errSq).toFixed(3)],
      ]);
      el.querySelector("#inPca3").textContent =
        "Nhìn dấu × và chân đường vuông góc ○. Bình phương độ dài từ gốc tới ○ cộng bình phương đoạn đứt từ ○ tới × bằng bình phương độ dài từ gốc tới ×. Lấy trung bình bốn đẳng thức. Vì tổng không đổi, hướng giữ phương sai lớn nhất cũng cho lỗi tái tạo nhỏ nhất.";
    }
    sa.oninput = draw;
    draw();
  },

  bootstrap(el) {
    let bag = [1, 3, 3, 6, 7, 7, 8, 4];
    el.innerHTML =
      '<div class="sim-btns"><button type="button" class="primary" id="bDrawBoot">Rút ngẫu nhiên 1 túi Bootstrap mới (n = 8 lượt có hoàn lại)</button></div>' +
      '<div class="sim-svg-wrap" id="gBoot"></div><div class="sim-stats" id="stBoot"></div><div class="sim-insight" id="inBoot"></div>';
    el.querySelector("#bDrawBoot").onclick = () => {
      bag = Array.from({ length: 8 }, () => 1 + Math.floor(Math.random() * 8));
      draw();
    };
    function draw() {
      const uniq = new Set(bag);
      const oob = [1, 2, 3, 4, 5, 6, 7, 8].filter((i) => !uniq.has(i));
      const orig = [1, 2, 3, 4, 5, 6, 7, 8].map((v, i) => {
        const hit = uniq.has(v), x = 25 + i * 61;
        return '<rect x="' + x + '" y="28" width="48" height="42" rx="7" fill="' + (hit ? "#dbeafe" : "#fef3c7") + '" stroke="' + (hit ? "#2563eb" : "#d97706") + '" stroke-width="2"/>' +
          '<text x="' + (x + 24) + '" y="54" text-anchor="middle" font-weight="700" fill="#1e293b">#' + v + "</text>";
      }).join("");
      const drawn = bag.map((v, i) => {
        const x = 25 + i * 61;
        return '<rect x="' + x + '" y="112" width="48" height="42" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
          '<text x="' + (x + 24) + '" y="138" text-anchor="middle" font-weight="700" fill="#166534">#' + v + "</text>";
      }).join("");
      el.querySelector("#gBoot").innerHTML =
        '<svg viewBox="0 0 520 170" role="img" aria-label="Tập gốc và túi mẫu bootstrap rút có hoàn lại">' +
        '<text x="25" y="19" font-size="12" font-weight="700" fill="currentColor">8 mẫu gốc (Màu vàng = Bị bỏ lại ngoài túi OOB):</text>' + orig +
        '<text x="25" y="102" font-size="12" font-weight="700" fill="currentColor">Túi bootstrap sau 8 lượt rút có hoàn lại</text>' + drawn + "</svg>";
      el.querySelector("#stBoot").innerHTML = statCards([
        ["Kích thước túi rút", "8 lượt (bằng n)"],
        ["Số mẫu gốc phân biệt", uniq.size + " / 8 (" + ((uniq.size / 8) * 100).toFixed(1) + "%)"],
        ["Ngoài túi (Out-of-Bag)", oob.length ? oob.map((v) => "#" + v).join(", ") : "Không có"],
      ]);
      el.querySelector("#inBoot").textContent =
        "Từ trái sang phải đã rút các số " + bag.join(", ") + ". " +
        (oob.length ? "Có " + oob.length + " lượt lặp lại số đã gặp nên cũng có " + oob.length + " mẫu vắng mặt." : "Lượt này tình cờ gặp đủ cả 8 mẫu.") +
        " Mỗi lần rút, xác suất bỏ qua mẫu số 1 là 7/8. Tám lần độc lập cho (7/8)⁸ ≈ 34,36%. Khi n lớn, (1 − 1/n)ⁿ tiến tới 36,79%.";
    }
    draw();
  },

  "ket-hop"(el) {
    el.innerHTML =
      '<div class="sim-controls">' +
      '<div class="sim-ctrl"><label for="sEnsB">Số mô hình trong hội đồng B <b id="vEnsB">10</b></label><input id="sEnsB" type="range" min="1" max="50" step="1" value="10"></div>' +
      '<div class="sim-ctrl"><label for="sEnsR">Độ giống nhau (tương quan ρ) <b id="vEnsR">0.20</b></label><input id="sEnsR" type="range" min="0" max="1" step="0.05" value="0.2"></div>' +
      '</div><div class="sim-svg-wrap" id="gEns"></div><div class="sim-stats" id="stEns"></div><div class="sim-insight" id="inEns"></div>';
    const sb = el.querySelector("#sEnsB"), sr = el.querySelector("#sEnsR");
    function draw() {
      const B = Number(sb.value), rho = Number(sr.value), ratio = rho + (1 - rho) / B;
      el.querySelector("#vEnsB").textContent = B + " cây";
      el.querySelector("#vEnsR").textContent = rho.toFixed(2);
      el.querySelector("#gEns").innerHTML =
        '<svg viewBox="0 0 520 140" role="img" aria-label="So sánh phương sai 1 cây lẻ và trung bình B cây">' +
        '<text x="20" y="42" font-size="12" font-weight="700" fill="currentColor">1 cây lẻ (σ² = 1,00)</text>' +
        '<rect x="175" y="25" width="310" height="24" rx="6" fill="#dc2626"/>' +
        '<text x="20" y="96" font-size="12" font-weight="700" fill="currentColor">Trung bình ' + B + " cây</text>" +
        '<rect x="175" y="79" width="' + Math.max(6, 310 * ratio) + '" height="24" rx="6" fill="#16a34a"/>' +
        '<rect x="175" y="79" width="' + Math.max(0, 310 * rho) + '" height="24" rx="6" fill="#f59e0b"/>' +
        '<text x="18" y="128" font-size="11" fill="currentColor">Cam = Nền tương quan chung ρ (không giảm) · Xanh = Nhiễu riêng (1−ρ)/B</text></svg>';
      el.querySelector("#stEns").innerHTML = statCards([
        ["Phương sai hội đồng / σ²", ratio.toFixed(3)],
        ["Phần nhiễu riêng (1−ρ)/B", ((1 - rho) / B).toFixed(3)],
        ["Sàn tối thiểu khi B→∞", rho.toFixed(2)],
      ]);
      el.querySelector("#inEns").textContent =
        rho >= 0.95
          ? "ρ ≈ 1 (Các cây giống hệt bản sao của nhau): Dù trồng 50 cây thì thanh phương sai chẳng giảm được chút nào! Hội đồng chỉ mạnh khi các thành viên ĐA DẠNG (ρ thấp)."
          : "Tăng B giúp gọt sạch phần xanh lá (1−ρ)/B, còn giảm ρ (như Random Forest bốc ngẫu nhiên đặc trưng) giúp hạ thấp cả phần sàn màu cam!";
    }
    sb.oninput = sr.oninput = draw;
    draw();
  },

  rung(el) {
    let sample = 0;
    const samples = [
      { name: "Mẫu #1 (Nhãn thật: Có)", inBag: [true, false, true, false, false], preds: ["Có", "Có", "Không", "Có", "Không"] },
      { name: "Mẫu #2 (Nhãn thật: Không)", inBag: [false, true, false, true, false], preds: ["Không", "Không", "Không", "Có", "Không"] },
    ];
    el.innerHTML = '<div class="sim-btns" id="bRf"></div><div class="sim-svg-wrap" id="gRf"></div><div class="sim-stats" id="stRf"></div><div class="sim-insight" id="inRf"></div>';
    function draw() {
      const s = samples[sample];
      el.querySelector("#bRf").innerHTML = samples.map((x, i) => '<button type="button" class="' + (i === sample ? "primary" : "soft") + '" data-i="' + i + '">Kiểm tra OOB cho ' + esc(x.name) + "</button>").join("");
      el.querySelectorAll("#bRf button").forEach((b) => (b.onclick = () => { sample = Number(b.dataset.i); draw(); }));
      const oobVotes = s.preds.filter((_, t) => !s.inBag[t]);
      const yes = oobVotes.filter((v) => v === "Có").length, no = oobVotes.length - yes;
      const cards = [0, 1, 2, 3, 4].map((t) => {
        const seen = s.inBag[t], x = 15 + t * 100;
        return '<rect x="' + x + '" y="22" width="90" height="105" rx="9" fill="' + (seen ? "#e2e8f0" : "#dcfce7") + '" stroke="' + (seen ? "#94a3b8" : "#16a34a") + '" stroke-width="2"/>' +
          '<text x="' + (x + 45) + '" y="46" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">Cây ' + (t + 1) + "</text>" +
          '<text x="' + (x + 45) + '" y="70" text-anchor="middle" font-size="11" fill="#334155">' + (seen ? "Đã thấy mẫu" : "Ngoài túi OOB") + "</text>" +
          '<text x="' + (x + 45) + '" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="' + (seen ? "#64748b" : "#166534") + '">' + (seen ? "Cấm bầu 🚫" : "Bầu: " + s.preds[t]) + "</text>";
      }).join("");
      el.querySelector("#gRf").innerHTML = '<svg viewBox="0 0 515 145" role="img" aria-label="5 cây trong Random Forest bỏ phiếu OOB">' + cards + "</svg>";
      el.querySelector("#stRf").innerHTML = statCards([
        ["Số cây hợp lệ bầu OOB", oobVotes.length + " / 5 cây"],
        ["Kết quả kiểm phiếu OOB", yes + " Có · " + no + " Không"],
        ["Dự đoán OOB chốt", yes >= no ? "Có" : "Không"],
      ]);
      el.querySelector("#inRf").textContent =
        "Luật công bằng của OOB: Cây nào lúc rút bootstrap ĐÃ NHÌN THẤY mẫu này (ô xám) thì bị tước quyền bỏ phiếu; chỉ những cây hoàn toàn chưa gặp mẫu này (ô xanh lá) mới được chấm điểm OOB!";
    }
    draw();
  },

  ada(el) {
    el.innerHTML =
      '<div class="sim-controls"><div class="sim-ctrl"><label for="sAdaE">Lỗi có trọng số ε_t của cây yếu <b id="vAdaE">0.10</b></label><input id="sAdaE" type="range" min="0.05" max="0.49" step="0.01" value="0.10"></div></div>' +
      '<div class="sim-svg-wrap" id="gAda"></div><div class="sim-stats" id="stAda"></div><div class="sim-insight" id="inAda"></div>';
    const se = el.querySelector("#sAdaE");
    function draw() {
      const eps = Number(se.value), alpha = 0.5 * Math.log((1 - eps) / eps);
      const up = Math.exp(alpha), down = Math.exp(-alpha);
      el.querySelector("#vAdaE").textContent = eps.toFixed(2);
      const rWrong = Math.min(48, 16 * Math.sqrt(up)), rRight = Math.max(6, 16 * Math.sqrt(down));
      el.querySelector("#gAda").innerHTML =
        '<svg viewBox="0 0 520 155" role="img" aria-label="AdaBoost phóng to trọng số mẫu sai và thu nhỏ mẫu đúng">' +
        '<circle cx="155" cy="78" r="' + rRight + '" fill="#16a34a"/><text x="155" y="142" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Mẫu đoán ĐÚNG (× e⁻ᵅ = ' + down.toFixed(2) + ")</text>" +
        '<circle cx="365" cy="78" r="' + rWrong + '" fill="#dc2626"/><text x="365" y="142" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bad)">Mẫu đoán SAI (× e⁺ᵅ = ' + up.toFixed(2) + ")</text></svg>";
      el.querySelector("#stAda").innerHTML = statCards([
        ["Tiếng nói phiếu bầu α_t", alpha.toFixed(3)],
        ["Hệ số phóng mẫu sai e^α", "× " + up.toFixed(2)],
        ["Tỷ lệ Sai/Đúng tăng gấp", (up / down).toFixed(1) + " lần"],
      ]);
      el.querySelector("#inAda").textContent =
        eps >= 0.45
          ? "ε_t sát 0,50 (đoán chẳng hơn tung đồng xu): tiếng nói α_t tụt về gần 0 và trọng số mẫu hầu như không đổi."
          : "Cây yếu có lỗi ε_t = " + eps.toFixed(2) + " rất tốt nên được tiếng nói lớn α_t = " + alpha.toFixed(2) + ", đồng thời quả cầu đỏ (mẫu sai) phình to gấp " + (up / down).toFixed(1) + " lần mẫu đúng để ép cây vòng sau phải sửa nó!";
    }
    se.oninput = draw;
    draw();
  },

  "gradient-boost"(el) {
    el.innerHTML =
      '<div class="sim-controls">' +
      '<div class="sim-ctrl"><label for="sGbM">Số cây đánh tiếp sức đã cộng (m) <b id="vGbM">2 cây</b></label><input id="sGbM" type="range" min="0" max="5" step="1" value="2"></div>' +
      '<div class="sim-ctrl"><label for="sGbNu">Tốc độ học co bước ν (shrinkage) <b id="vGbNu">0.4</b></label><input id="sGbNu" type="range" min="0.2" max="1.0" step="0.2" value="0.4"></div>' +
      '</div><div class="sim-svg-wrap" id="gGb"></div><div class="sim-stats" id="stGb"></div><div class="sim-insight" id="inGb"></div>';
    const sm = el.querySelector("#sGbM"), sn = el.querySelector("#sGbNu");
    function draw() {
      const m = Number(sm.value), nu = Number(sn.value), target = 100;
      el.querySelector("#vGbM").textContent = m + " cây";
      el.querySelector("#vGbNu").textContent = nu.toFixed(1);
      let F = 50, segs = [{ w: 50, c: "#64748b", lbl: "F₀=50" }];
      const cols = ["#2563eb", "#16a34a", "#f59e0b", "#7c3aed", "#dc2626"];
      for (let t = 0; t < m; t++) {
        const r = target - F, step = nu * r;
        segs.push({ w: step, c: cols[t], lbl: "+" + step.toFixed(1) });
        F += step;
      }
      let curX = 30, bars = "";
      for (const sg of segs) {
        const wPx = sg.w * 4.2;
        bars += '<rect x="' + curX + '" y="58" width="' + Math.max(2, wPx) + '" height="34" fill="' + sg.c + '" stroke="#fff"/>';
        curX += wPx;
      }
      el.querySelector("#gGb").innerHTML =
        '<svg viewBox="0 0 520 145" role="img" aria-label="Các cây Gradient Boosting nối tiếp nhau lấp dần phần dư">' +
        '<rect x="30" y="58" width="420" height="34" rx="5" fill="#e2e8f0"/>' + bars +
        '<line x1="450" y1="35" x2="450" y2="115" stroke="#dc2626" stroke-width="3" stroke-dasharray="5 3"/>' +
        '<text x="450" y="28" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bad)">Đích y = 100</text>' +
        '<text x="30" y="118" font-size="12" fill="currentColor">Tổng dự đoán F_' + m + " = " + F.toFixed(2) + " · Phần dư còn thiếu r = y − F = " + (target - F).toFixed(2) + "</text></svg>";
      el.querySelector("#stGb").innerHTML = statCards([
        ["Dự đoán tích lũy F_m", F.toFixed(2)],
        ["Phần dư mới r = y − F", (target - F).toFixed(2)],
        ["Mẫu lá XGB (G=−6,H=3,λ=1)", "−(−6)/(3+1) = +1,5"],
      ]);
      el.querySelector("#inGb").textContent =
        "Khác hẳn Random Forest trồng cây độc lập, mỗi khúc màu mới của Gradient Boosting chỉ nhắm bù vào khoảng xám còn thiếu (phần dư y − F) của đội cây đi trước, nhân với hệ số kìm bước ν!";
    }
    sm.oninput = sn.oninput = draw;
    draw();
  },

  chia(el) {
    let strat = true;
    el.innerHTML =
      '<div class="sim-btns"><button type="button" class="primary" id="bSt1">Chia PHÂN TẦNG (Stratified Split)</button><button type="button" class="soft" id="bSt0">Chia ngẫu nhiên thường (Dễ lệch!)</button></div>' +
      '<div class="sim-svg-wrap" id="gChia"></div><div class="sim-stats" id="stChia"></div><div class="sim-insight" id="inChia"></div>';
    const b1 = el.querySelector("#bSt1"), b0 = el.querySelector("#bSt0");
    b1.onclick = () => { strat = true; b1.className = "primary"; b0.className = "soft"; draw(); };
    b0.onclick = () => { strat = false; b0.className = "primary"; b1.className = "soft"; draw(); };
    function draw() {
      const folds = strat ? [[18, 2], [18, 2], [18, 2]] : [[16, 4], [20, 0], [18, 2]];
      const boxes = folds.map(([neg, pos], k) => {
        const x = 25 + k * 162;
        return '<rect x="' + x + '" y="35" width="145" height="92" rx="9" fill="' + (pos === 0 ? "#fee2e2" : "#f8fafc") + '" stroke="' + (pos === 0 ? "#dc2626" : "#2563eb") + '" stroke-width="2"/>' +
          '<text x="' + (x + 72) + '" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">Fold ' + (k + 1) + " (20 mẫu)</text>" +
          '<text x="' + (x + 72) + '" y="86" text-anchor="middle" font-size="12" fill="#2563eb">' + neg + " Thường (90%)</text>" +
          '<text x="' + (x + 72) + '" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">' + pos + " Hiếm (" + pos * 5 + "%)</text>";
      }).join("");
      el.querySelector("#gChia").innerHTML = '<svg viewBox="0 0 520 145" role="img" aria-label="So sánh chia phân tầng và chia ngẫu nhiên thường">' + boxes + "</svg>";
      el.querySelector("#stChia").innerHTML = statCards([
        ["Tập gốc 60 mẫu", "54 Thường · 6 Hiếm (10%)"],
        ["Tỷ lệ lớp hiếm ở 3 Fold", strat ? "10% · 10% · 10%" : "20% · 0% (Rỗng!) · 10%"],
        ["Ép thành 50/50 không?", "KHÔNG! Giữ đúng 10%"],
      ]);
      el.querySelector("#inChia").textContent = strat
        ? "Stratified Split giữ đúng tỷ lệ 10% lớp hiếm trong mọi Fold (mỗi Fold 18 Thường + 2 Hiếm). Nhớ: phân tầng là GIỮ TỶ LỆ GỐC chứ không phải ép thành 50/50!"
        : "Nguy cơ khi không phân tầng trên lớp hiếm: Fold 2 vô tình có 0 mẫu hiếm nào, khiến lượt chấm kiểm định trên Fold 2 không đo nổi khả năng bắt lớp hiếm!";
    }
    draw();
  },

  chon(el) {
    let leak = false;
    el.innerHTML =
      '<div class="sim-btns"><button type="button" class="primary" id="bClean">Quy trình CHUẨN (Khóa Test, Fit Scaler trong Train)</button><button type="button" class="soft" id="bLeak">Quy trình SAI (Fit Scaler trước khi chia — Rò rỉ!)</button></div>' +
      '<div class="sim-svg-wrap" id="gChon"></div><div class="sim-stats" id="stChon"></div><div class="sim-insight" id="inChon"></div>';
    const bc = el.querySelector("#bClean"), bl = el.querySelector("#bLeak");
    bc.onclick = () => { leak = false; bc.className = "primary"; bl.className = "soft"; draw(); };
    bl.onclick = () => { leak = true; bl.className = "primary"; bc.className = "soft"; draw(); };
    function draw() {
      el.querySelector("#gChon").innerHTML = leak
        ? '<svg viewBox="0 0 520 145" role="img" aria-label="Rò rỉ dữ liệu test qua bước chuẩn hóa"><rect x="25" y="28" width="470" height="44" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2.5"/><text x="260" y="55" text-anchor="middle" font-size="13" font-weight="700" fill="#991b1b">SAI: Tính trung bình/độ lệch chuẩn Scaler trên CẢ TẬP (Train + Test) 🚨</text><text x="260" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bad)">→ Thống kê của Test đã lộ vào bước tiền xử lý, điểm báo cáo bị thổi phồng ảo!</text></svg>'
        : '<svg viewBox="0 0 520 145" role="img" aria-label="Quy trình chuẩn tách biệt chọn mô hình và đánh giá cuối"><rect x="20" y="32" width="150" height="72" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="95" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">1. Chọn λ* bằng CV</text><text x="95" y="84" text-anchor="middle" font-size="11" fill="#1d4ed8">Scaler fit riêng từng fold</text><rect x="190" y="32" width="150" height="72" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="265" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">2. Fit lại cấu hình chốt</text><text x="265" y="84" text-anchor="middle" font-size="11" fill="#166534">1 lượt trên tập phát triển</text><rect x="360" y="32" width="140" height="72" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="430" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">3. Mở Test đo 1 lần</text><text x="430" y="84" text-anchor="middle" font-size="11" fill="#92400e">Báo cáo R̂_final</text></svg>';
      el.querySelector("#stChon").innerHTML = statCards([
        ["Thử H=4 cấu hình, K=5 fold", "4 × 5 = 20 lần fit chọn"],
        ["Fit lại mô hình chốt", "+ 1 lần fit cuối"],
        ["Tổng số lượt huấn luyện", "HK + 1 = 21 lần"],
      ]);
      el.querySelector("#inChon").textContent = leak
        ? "Cảnh báo bẫy thực hành & trắc nghiệm: Rò rỉ (Data Leakage) xảy ra ngay từ lúc gọi scaler.fit(X_toan_bo) hoặc xem điểm Test nhiều lần để quay lại sửa siêu tham số!"
        : "Tách bạch hoàn toàn: Validation/CV dùng để CHỌN cấu hình λ*, còn Test chỉ mở phong bì ĐÚNG 1 LẦN CUỐI để đo hiệu năng thực tế.";
    }
    draw();
  },

  "nham-lan"(el) {
    el.innerHTML =
      '<div class="sim-btns"><button type="button" class="soft" id="bCmStd">Ví dụ minh họa (TP=18, FP=6, FN=12, TN=64)</button><button type="button" class="primary" id="bCmTrap">Thử bẫy: Máy lười đoán toàn ÂM trên bệnh hiếm!</button></div>' +
      '<div class="sim-controls">' +
      '<div class="sim-ctrl"><label for="sTP">TP (Bắt trúng Dương) <b id="vTP">18</b></label><input id="sTP" type="range" min="0" max="30" step="1" value="18"></div>' +
      '<div class="sim-ctrl"><label for="sFP">FP (Báo động giả) <b id="vFP">6</b></label><input id="sFP" type="range" min="0" max="30" step="1" value="6"></div>' +
      '<div class="sim-ctrl"><label for="sFN">FN (Bỏ sót Dương) <b id="vFN">12</b></label><input id="sFN" type="range" min="0" max="30" step="1" value="12"></div>' +
      '</div><div id="gCm"></div><div class="sim-stats" id="stCm"></div><div class="sim-insight" id="inCm"></div>';
    const sTP = el.querySelector("#sTP"), sFP = el.querySelector("#sFP"), sFN = el.querySelector("#sFN");
    let TN = 64;
    el.querySelector("#bCmStd").onclick = () => { sTP.value = 18; sFP.value = 6; sFN.value = 12; TN = 64; draw(); };
    el.querySelector("#bCmTrap").onclick = () => { sTP.value = 0; sFP.value = 0; sFN.value = 2; TN = 98; draw(); };
    function draw() {
      const tp = Number(sTP.value), fp = Number(sFP.value), fn = Number(sFN.value), n = tp + fp + fn + TN;
      el.querySelector("#vTP").textContent = tp;
      el.querySelector("#vFP").textContent = fp;
      el.querySelector("#vFN").textContent = fn;
      const acc = (tp + TN) / n;
      const P = tp + fp > 0 ? ((tp / (tp + fp)) * 100).toFixed(1) + "%" : "0 / 0 (Chưa XĐ)";
      const R = tp + fn > 0 ? ((tp / (tp + fn)) * 100).toFixed(1) + "%" : "0 / 0";
      el.querySelector("#gCm").innerHTML =
        '<div class="tablewrap" tabindex="0" role="region" aria-label="Ma trận nhầm lẫn"><table><thead><tr><th>Nhãn thật \\ Dự đoán</th><th>Đoán DƯƠNG (+)</th><th>Đoán ÂM (−)</th></tr></thead><tbody>' +
        "<tr><td><b>Thật DƯƠNG (+)</b></td><td style='background:var(--okbg)'><b>TP = " + tp + "</b> (Bắt trúng)</td><td style='background:var(--badbg)'><b>FN = " + fn + "</b> (Bỏ sót!)</td></tr>" +
        "<tr><td><b>Thật ÂM (−)</b></td><td style='background:var(--warnbg)'><b>FP = " + fp + "</b> (Báo nhầm)</td><td><b>TN = " + TN + "</b> (Loại đúng)</td></tr></tbody></table></div>";
      el.querySelector("#stCm").innerHTML = statCards([
        ["Accuracy (TP+TN)/N", (acc * 100).toFixed(1) + "%"],
        ["Precision TP/(TP+FP)", P],
        ["Recall TP/(TP+FN)", R],
      ]);
      el.querySelector("#inCm").textContent =
        tp === 0 && fp === 0 && fn > 0
          ? "NHÌN KỸ BẪY NÀY: Máy phán tất cả đều khỏe mạnh nên Accuracy đạt tới " + (acc * 100).toFixed(1) + "%! Nhưng Recall = 0% (bỏ lọt 100% người bệnh) và Precision là 0/0 không xác định!"
          : "Precision chia theo CỘT Dương (trong các lần báo động, đúng bao nhiêu?); Recall chia theo HÀNG Dương (trong các ca bệnh thật, tìm ra bao nhiêu?).";
    }
    sTP.oninput = sFP.oninput = sFN.oninput = draw;
    draw();
  },

  f1(el) {
    el.innerHTML =
      '<div class="sim-controls">' +
      '<div class="sim-ctrl"><label for="sF1P">Precision P (%) <b id="vF1P">95%</b></label><input id="sF1P" type="range" min="1" max="100" step="1" value="95"></div>' +
      '<div class="sim-ctrl"><label for="sF1R">Recall R (%) <b id="vF1R">10%</b></label><input id="sF1R" type="range" min="2" max="100" step="2" value="10"></div>' +
      '</div><div class="sim-svg-wrap" id="gF1"></div><div class="sim-stats" id="stF1"></div><div class="sim-insight" id="inF1"></div>';
    const sp = el.querySelector("#sF1P"), sr = el.querySelector("#sF1R");
    function draw() {
      const P = Number(sp.value) / 100, R = Number(sr.value) / 100;
      const avg = (P + R) / 2, f1 = (2 * P * R) / (P + R);
      el.querySelector("#vF1P").textContent = Math.round(P * 100) + "%";
      el.querySelector("#vF1R").textContent = Math.round(R * 100) + "%";
      const bar = (y, lbl, v, col) =>
        '<text x="15" y="' + (y + 17) + '" font-size="12" font-weight="700" fill="currentColor">' + lbl + "</text>" +
        '<rect x="175" y="' + y + '" width="' + v * 265 + '" height="22" rx="5" fill="' + col + '"/>' +
        '<text x="' + (183 + v * 265) + '" y="' + (y + 16) + '" font-size="12" font-weight="700" fill="currentColor">' + (v * 100).toFixed(1) + "%</text>";
      el.querySelector("#gF1").innerHTML =
        '<svg viewBox="0 0 520 155" role="img" aria-label="So sánh trung bình cộng và trung bình điều hòa F1">' +
        bar(16, "Precision P", P, "#2563eb") +
        bar(50, "Recall R", R, "#7c3aed") +
        bar(84, "TB cộng (P+R)/2", avg, "#94a3b8") +
        bar(118, "Điểm F1 (Điều hòa)", f1, "#16a34a") + "</svg>";
      el.querySelector("#stF1").innerHTML = statCards([
        ["Trung bình cộng (Dễ dãi)", (avg * 100).toFixed(1) + "%"],
        ["Điểm F1 = 2PR/(P+R)", (f1 * 100).toFixed(1) + "%"],
        ["Trung bình cộng trừ F1", ((avg - f1) * 100).toFixed(1) + " điểm %"],
      ]);
      el.querySelector("#inF1").textContent =
        Math.abs(P - R) > 0.45
          ? "Thấy rõ sức mạnh của trung bình điều hòa chưa: dù một chỉ số cao chót vót nhưng chỉ số kia quá tệ, F1 lập tức kéo điểm chung tụt xuống sát anh thấp hơn (" + (f1 * 100).toFixed(1) + "%), không cho phép 'ăn gian' một vế!"
          : "Khi cả Precision và Recall cùng cao đồng đều, điểm F1 mới thực sự đạt mức cao.";
    }
    sp.oninput = sr.oninput = draw;
    draw();
  },

  macro(el) {
    el.innerHTML =
      '<div class="sim-controls">' +
      '<div class="sim-ctrl"><label for="sMacA">Recall Lớp A ĐÔNG (90 mẫu) <b id="vMacA">90%</b></label><input id="sMacA" type="range" min="10" max="100" step="10" value="90"></div>' +
      '<div class="sim-ctrl"><label for="sMacB">Recall Lớp B HIẾM (10 mẫu) <b id="vMacB">30%</b></label><input id="sMacB" type="range" min="0" max="100" step="10" value="30"></div>' +
      '</div><div class="sim-svg-wrap" id="gMac"></div><div class="sim-stats" id="stMac"></div><div class="sim-insight" id="inMac"></div>';
    const sa = el.querySelector("#sMacA"), sb = el.querySelector("#sMacB");
    function draw() {
      const rA = Number(sa.value) / 100, rB = Number(sb.value) / 100;
      const tpA = Math.round(90 * rA), tpB = Math.round(10 * rB);
      const micro = (tpA + tpB) / 100, macro = (rA + rB) / 2;
      el.querySelector("#vMacA").textContent = Math.round(rA * 100) + "% (" + tpA + "/90)";
      el.querySelector("#vMacB").textContent = Math.round(rB * 100) + "% (" + tpB + "/10)";
      el.querySelector("#gMac").innerHTML =
        '<svg viewBox="0 0 520 135" role="img" aria-label="So sánh Micro-Recall và Macro-Recall khi lệch lớp">' +
        '<text x="15" y="42" font-size="12" font-weight="700" fill="currentColor">Micro (Gộp 100 mẫu)</text>' +
        '<rect x="170" y="25" width="' + (micro * 265) + '" height="24" rx="5" fill="#2563eb"/>' +
        '<text x="' + (178 + micro * 265) + '" y="42" font-size="13" font-weight="700" fill="currentColor">' + (micro * 100).toFixed(1) + "%</text>" +
        '<text x="15" y="95" font-size="12" font-weight="700" fill="currentColor">Macro (Chia đôi 2 lớp)</text>' +
        '<rect x="170" y="78" width="' + (macro * 265) + '" height="24" rx="5" fill="#d97706"/>' +
        '<text x="' + (178 + macro * 265) + '" y="95" font-size="13" font-weight="700" fill="currentColor">' + (macro * 100).toFixed(1) + "%</text></svg>";
      el.querySelector("#stMac").innerHTML = statCards([
        ["Đúng Lớp A + Lớp B", tpA + " + " + tpB + " = " + (tpA + tpB) + "/100"],
        ["Micro-Recall (= Accuracy)", (micro * 100).toFixed(1) + "%"],
        ["Macro-Recall (Bình đẳng lớp)", (macro * 100).toFixed(1) + "%"],
      ]);
      el.querySelector("#inMac").textContent =
        rB < 0.4 && rA >= 0.8
          ? "Micro đạt tới " + (micro * 100).toFixed(0) + "% vì Lớp A quá đông che lấp hết lỗi; trong khi Macro chỉ đạt " + (macro * 100).toFixed(0) + "%, rung chuông cảnh báo ngay rằng Lớp hiếm B đang bị bỏ bê!"
          : "Macro trao cho lớp 10 mẫu lá phiếu ngang quyền lớp 90 mẫu; Micro trao cho mỗi cá nhân mẫu 1 lá phiếu ngang nhau.";
    }
    sa.oninput = sb.oninput = draw;
    draw();
  },

  "duong-hoc"(el) {
    let reg = 0;
    const regimes = [
      {
        name: "Variance cao (Quá khớp)",
        tr: (u) => 0.98 - 0.04 * u,
        va: (u) => 0.52 + 0.32 * Math.sqrt(u),
        tip: "Khe hở Δ(n) giữa đường Train và Val còn rộng, đồng thời đường Val vẫn đang DỐC LÊN ở đầu phải → Nên thử thêm dữ liệu cùng phân bố hoặc tăng mức phạt rồi đo lại.",
      },
      {
        name: "Bias cao (Thiếu khớp)",
        tr: (u) => 0.66 - 0.04 * u,
        va: (u) => 0.56 + 0.05 * Math.sqrt(u),
        tip: "Cả hai đường đều đi ngang sát nhau ở mức điểm thấp (~61%) → Có thể mô hình quá đơn giản hoặc đầu vào thiếu thông tin. Thử thay một yếu tố mỗi lần rồi so điểm xác thực.",
      },
    ];
    el.innerHTML =
      '<div class="sim-btns" id="bLc"></div>' +
      '<div class="sim-controls"><div class="sim-ctrl"><label for="sLcN">Đọc tại cùng cỡ mẫu train n <b id="vLcN">600 mẫu</b></label><input id="sLcN" type="range" min="100" max="1100" step="100" value="600"></div></div>' +
      '<div class="sim-svg-wrap" id="gLc"></div><div class="sim-stats" id="stLc"></div><div class="sim-insight" id="inLc"></div>';
    const sn = el.querySelector("#sLcN");
    function draw() {
      const r = regimes[reg], n = Number(sn.value), u = (n - 100) / 1000;
      el.querySelector("#vLcN").textContent = n + " mẫu";
      el.querySelector("#bLc").innerHTML = regimes.map((x, i) => '<button type="button" class="' + (i === reg ? "primary" : "soft") + '" data-i="' + i + '">' + esc(x.name) + "</button>").join("");
      el.querySelectorAll("#bLc button").forEach((b) => (b.onclick = () => { reg = Number(b.dataset.i); draw(); }));
      const px = (v) => 60 + v * 410, py = (s) => 175 - (s - 0.45) * 260;
      let pTr = "M ", pVa = "M ";
      for (let i = 0; i <= 20; i++) {
        const t = i / 20;
        pTr += px(t).toFixed(1) + " " + py(r.tr(t)).toFixed(1) + " ";
        pVa += px(t).toFixed(1) + " " + py(r.va(t)).toFixed(1) + " ";
      }
      const sTr = r.tr(u), sVa = r.va(u);
      el.querySelector("#gLc").innerHTML =
        '<svg viewBox="0 0 520 195" role="img" aria-label="Đường cong học theo cỡ tập huấn luyện n">' +
        '<line x1="60" y1="175" x2="475" y2="175" stroke="#94a3b8"/><line x1="60" y1="20" x2="60" y2="175" stroke="#94a3b8"/>' +
        '<path d="' + pTr + '" fill="none" stroke="#2563eb" stroke-width="3"/>' +
        '<path d="' + pVa + '" fill="none" stroke="#16a34a" stroke-width="3" stroke-dasharray="6 3"/>' +
        '<line x1="' + px(u) + '" y1="' + py(sTr) + '" x2="' + px(u) + '" y2="' + py(sVa) + '" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="4 3"/>' +
        '<circle cx="' + px(u) + '" cy="' + py(sTr) + '" r="5.5" fill="#2563eb"/><circle cx="' + px(u) + '" cy="' + py(sVa) + '" r="5.5" fill="#16a34a"/>' +
        '<g font-size="13" fill="currentColor"><text x="74" y="15">— Học</text><text x="176" y="15">- - Xác thực</text>' +
        '<text x="16" y="36">100%</text><text x="20" y="114">70%</text><text x="20" y="177">45%</text>' +
        '<text x="54" y="191">100</text><text x="238" y="191">Số mẫu</text><text x="455" y="191">1100</text></g></svg>';
      el.querySelector("#stLc").innerHTML = statCards([
        ["Tại hoành độ n", n + " mẫu"],
        ["score_train(n)", (sTr * 100).toFixed(1) + "%"],
        ["score_val(n)", (sVa * 100).toFixed(1) + "%"],
        ["Khoảng cách Δ(n)", ((sTr - sVa) * 100).toFixed(1) + " điểm %"],
      ]);
      el.querySelector("#inLc").textContent = r.tip;
    }
    sn.oninput = draw;
    draw();
  },
};

function explainPage(sec, slide) {
    const data = window.EXPLAINERS[sec.id];
    let body = "";
    if (slide === 0) {
      const storyHtml = (data.intuition.story || []).length
        ? '<div class="story-grid">' +
          data.intuition.story
            .map(
              (s) =>
                '<div class="story-card tone-' +
                (s.tone || "blue") +
                '"><span class="story-step">' +
                esc(s.step) +
                "</span><h5>" +
                rich(s.title) +
                "</h5><p>" +
                rich(s.text) +
                "</p></div>",
            )
            .join("") +
          "</div>"
        : "";
      body =
        '<div class="ex-lead"><h4>' +
        svg("graduation-cap") +
        rich(data.intuition.headline) +
        "</h4>" +
        (data.intuition.paragraphs || [])
          .map((p) => "<p>" + rich(p) + "</p>")
          .join("") +
        "</div>" +
        storyHtml +
        (data.visuals || []).map(renderVisualBlock).join("");
    } else if (slide === 1) {
      const derivHtml = data.derivation
        ? '<div class="deriv-box"><strong class="deriv-head">' +
          svg("brain") +
          "Vì sao công thức có cấu trúc này?</strong><p>" +
          rich(data.derivation) +
          "</p></div>"
        : "";
      const convHtml = (data.conventions || []).length
        ? '<div class="conv-box"><div class="conv-title">' +
          svg("book-marked") +
          'Quy ước ký hiệu &amp; Đối chiếu Slide – Sách bài tập – Python</div><ul class="conv-list">' +
          data.conventions.map((c) => "<li>" + rich(c) + "</li>").join("") +
          "</ul></div>"
        : "";
      body =
        '<div class="anat-formula"><div class="ex-block-title">' +
        svg("sigma") +
        'Công thức gốc &amp; cách đọc bằng lời bình dân</div><div class="math-block" tabindex="0" role="region" aria-label="Công thức toán">' +
        math(sec.formula, true) +
        '</div><p style="margin:8px 0 0;line-height:1.58">' +
        rich(data.formulaRead) +
        "</p></div>" +
        derivHtml +
        convHtml +
        '<div class="anat-grid">' +
        data.anatomy
          .map(
            (a) =>
              '<div class="anat-card c-' +
              (a.color || "blue") +
              '"><div class="anat-top"><span class="anat-sym">' +
              math(a.sym) +
              '</span><span class="anat-role">' +
              rich(a.role) +
              "</span></div><b>" +
              rich(a.name) +
              "</b><p>" +
              rich(a.desc) +
              "</p></div>",
          )
          .join("") +
        "</div>" +
        (data.formulaVisuals || []).map(renderVisualBlock).join("");
    } else if (slide === 2) {
      body =
        '<div class="ex-lead"><h4>' +
        svg("sliders-horizontal") +
        rich(data.simTitle || "Phòng thí nghiệm tương tác trực quan") +
        "</h4><p>" +
        rich(data.simPrompt) +
        '</p></div><div class="sim-box" id="simMount"></div>';
    } else if (slide === 3) {
      const examples =
        data.examples && data.examples.length
          ? data.examples
          : data.walkthrough
            ? [data.walkthrough]
            : [];
      body =
        '<div class="ex-examples">' +
        examples
          .map(
            (ex, ei) =>
              '<article class="ex-problem">' +
              (examples.length > 1 || ex.source
                ? '<div class="ex-problem-top"><span class="ex-problem-idx">Bài mẫu ' +
                  (ei + 1) +
                  " / " +
                  examples.length +
                  "</span>" +
                  (ex.source
                    ? '<span class="source-tag">' +
                      svg("book-open") +
                      esc(ex.source) +
                      "</span>"
                    : "") +
                  "</div>"
                : "") +
              "<h4>" +
              svg("pencil-ruler") +
              rich(ex.title) +
              '</h4><div class="ex-problem-setup">' +
              rich(ex.setup) +
              "</div>" +
              (ex.convention
                ? '<div class="ex-problem-conv"><b>Quy ước tính toán &amp; Bẫy cần tránh:</b> ' +
                  rich(ex.convention) +
                  "</div>"
                : "") +
              '<div class="step-list">' +
              ex.steps
                .map(
                  (st, k) =>
                    '<div class="step-card"><div class="step-num">' +
                    (k + 1) +
                    '</div><div class="step-body"><h5>' +
                    rich(st.title) +
                    "</h5><p>" +
                    rich(st.text) +
                    "</p>" +
                    (st.calc
                      ? '<div class="step-calc">' + rich(st.calc) + "</div>"
                      : "") +
                    "</div></div>",
                )
                .join("") +
              "</div>" +
              (ex.result
                ? '<div class="step-result"><b class="res-tag">Kết luận &amp; Kiểm chứng:</b> ' +
                  rich(ex.result) +
                  "</div>"
                : "") +
              "</article>",
          )
          .join("") +
        "</div>";
    } else {
      const qaHtml = (data.summary.qa || []).length
        ? '<div class="qa-grid">' +
          data.summary.qa
            .map(
              (item) =>
                '<div class="qa-card"><b class="qa-q">Hỏi nhanh: ' +
                rich(item.q) +
                "</b><p>" +
                rich(item.a) +
                "</p></div>",
            )
            .join("") +
          "</div>"
        : "";
      body =
        '<div class="vs-grid"><div class="vs-card is-do"><h4>' +
        svg("circle-check") +
        "Hiểu đúng bản chất &amp; Khi nào dùng</h4><ul>" +
        data.summary.dos.map((d) => "<li>" + rich(d) + "</li>").join("") +
        '</ul></div><div class="vs-card is-dont"><h4>' +
        svg("triangle-alert") +
        "Nhầm lẫn hay gặp &amp; Giới hạn</h4><ul>" +
        data.summary.donts.map((d) => "<li>" + rich(d) + "</li>").join("") +
        "</ul></div></div>" +
        (data.summary.pitfalls ? renderVisualBlock(data.summary.pitfalls) : "") +
        '<div class="oral-box"><strong>' +
        svg("graduation-cap") +
        "Trả lời gọn 20 giây khi thi vấn đáp</strong><p>" +
        rich(data.summary.oral) +
        "</p></div>" +
        qaHtml;
    }

    return body;
}
