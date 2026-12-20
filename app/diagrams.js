function figure(label, body, caption) {
  return `<figure class="drawing" tabindex="0" aria-label="${attr(label)}">${body}<figcaption>${caption}</figcaption></figure>`;
}
function plot(label,body,caption,h=180){
  return figure(label,`<svg viewBox="0 0 400 ${h}" role="img" aria-label="${attr(label)}">${body}</svg>`,caption);
}
// Two clusters on concentric circles, with candidate centers at x = ±1.
function ringSplit(){
  const marks=[1,3].map(r=>Array.from({length:r===1?12:32},(_,i)=>{
    const a=2*Math.PI*i/(r===1?12:32);
    const x=200+32*r*Math.cos(a),y=126+32*r*Math.sin(a);
    return r===1 ? `<rect x="${x-4}" y="${y-4}" width="8" height="8" fill="var(--ink)"/>` :
      `<circle cx="${x}" cy="${y}" r="4.5" stroke="var(--ink)" stroke-width="2" fill="var(--surface)"/>`;
  }).join("")).join("");
  return plot("Một đường thẳng cắt cả vòng trong lẫn vòng ngoài",
    `<rect x="40" y="18" width="160" height="216" rx="4" fill="var(--bluewash)"/>
    <path d="M200 8V238" stroke="var(--bad)" stroke-width="2" stroke-dasharray="5 4"/>
    ${marks}
    <path d="M168 126h-71 M232 126h71" stroke="var(--link)" stroke-width="1.5"/>
    <g fill="var(--link)" text-anchor="middle">
      <text x="65" y="120">Tâm trái</text><text x="65" y="141">(−1, 0)</text>
      <text x="336" y="120">Tâm phải</text><text x="336" y="141">(1, 0)</text>
    </g>
    <text x="200" y="254" text-anchor="middle">Ranh giới x = 0</text>`,
    "Ô vuông thuộc vòng bán kính 1, chấm tròn thuộc vòng bán kính 3. Nét đứt chia hai vùng gần hai tâm. Mỗi phía đều có cả ô vuông và chấm tròn. Các điểm trên nét đứt cách đều hai tâm.",265);
}
function drawing(topic,answerId){
  const line=(x,y,u,v,dash=false)=>`<path d="M${x} ${y}L${u} ${v}" stroke="${dash?"var(--bad)":"var(--link)"}" stroke-width="2" ${dash?'stroke-dasharray="5 3"':""}/>`;
  const label=(x,y,t)=>`<text x="${x}" y="${y}" text-anchor="middle">${t}</text>`;
  const dot=(x,y,r=5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="var(--ink)"/>`;
  const table=(name,headers,rows,caption)=>figure(name,`<table><caption>${name}</caption>
    <thead><tr>${headers.map(h=>"<th>"+h+"</th>").join("")}</tr></thead>
    <tbody>${rows.map(row=>"<tr>"+row.map((v,i)=>i ? "<td>"+v+"</td>":"<th>"+v+"</th>").join("")+"</tr>").join("")}</tbody></table>`,caption);
  const curve=(values,style="")=>`<polyline points="${values.map(p=>p.join(",")).join(" ")}" fill="none" stroke="var(--link)" stroke-width="2.5" ${style}/>`;
  const sample=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n));
  switch(topic){
    case "hoc":
      return table("So sánh trên hai lô thư mới",["Lần đo","Nhận đúng","Nhận sai"],[["Trước","6/10","4/10"],["Sau","8/10","2/10"]],
        "Đọc mỗi hàng như một lần kiểm tra. Tỷ lệ đúng tăng từ 60% lên 80%, tức 20 điểm phần trăm. Một lô dễ hơn cũng có thể tạo chênh lệch này. Cần thử thêm trên các lô tương đương.");
    case "kieu-hoc":
      return table("Cùng một ảnh quả",["Cần biết","Đầu ra ví dụ","Tín hiệu khi học"],[["Tên quả","Cam","Tên đúng"],["Khối lượng","180 g","Số cân thật"],["Nhóm giống nhau","Giỏ số 2","Chỉ có ảnh"]],
        "Hai hàng đầu có người cho đích mẫu. Hàng cuối số 2 chỉ đặt tên cho giỏ, đổi tên giỏ không làm quả nặng hơn.");
    case "vector":
      return plot("Đường đi và độ dời",line(135,148,225,148,true)+line(225,148,225,28,true)+
        line(135,148,225,28)+line(225,28,210,34)+line(225,28,223,44)+label(180,168,"3 m →")+
        label(252,92,"4 m ↑")+label(150,80,"5 m")+label(230,18,"(3, 4)")+label(105,153,"(0, 0)"),
        "Đếm nét đứt được quãng đường 3 + 4 = 7 m. Mũi tên nối hai đầu đo độ dời. Bình phương độ dài cạnh huyền bằng 9 + 16 = 25 m². Lấy căn được 5 m.");
    case "bayes":
      return plot("Đếm thư theo nhãn và theo từ mua",
        label(115,20,"Chứa “mua”")+label(295,20,"Không chứa")+
        '<rect x="55" y="30" width="117" height="107" rx="7" fill="var(--bluewash)" stroke="var(--link)" stroke-width="2"/>'+
        label(28,63,"Rác")+label(27,118,"Khác")+
        [3,1].map((n,i)=>Array.from({length:i?6:4},(_,k)=>dot(k<n?80+k*32:217+(k-n)*36,58+i*55,8)).join("")).join(""),
        "Mỗi chấm là một thư. Chỉ nhìn khung có từ “mua”, đếm 3 chấm hàng trên trong 4 chấm. Xác suất rác khi thấy “mua” là 3/4. Nếu thêm một thư thường có từ này, tỷ lệ còn 3/5. Tỷ lệ chứa “mua” trong thư rác vẫn là 3/4.",150);
    case "khop":{
      const ys=[1,3.2,2.4,4.6,4.1,6];
      return plot("Ba cách khớp cùng sáu điểm",
        ["Quá cứng","Theo xu thế","Qua từng điểm"].map((title,j)=>{
          const x=22+132*j, points=ys.map((v,i)=>[x+i*19,150-18*v]);
          return label(x+46,18,title)+line(x,150,x+101,150)+line(x,150,x,28)+
            curve(j===0?[[x,86.1],[x+95,86.1]]:j===1?[[x,125],[x+95,45]]:points)+
            points.map(p=>dot(...p,3.5)).join("");
        }).join(""),"Ngang là x tăng đều từ 0 đến 5, dọc là y từ 0 đến 6. Cả ba hình có cùng thang. Chấm biểu diễn dữ liệu học, nét liền là dự đoán. Đường phải có lỗi học bằng 0. Muốn biết đường nào tốt cho x mới, phải đo trên điểm chưa dùng để khớp.",165);
    }
    case "validation":
      return table("Theo dấu bài số 2 qua ba lượt",["Lượt","1–4","5–8","9–12"],
        [1,2,3].map(i=>[i,...[1,2,3].map(j=>i===j?"<b>Đo</b>":"Học")]),
        "Đọc dọc cột 1–4. Bài 2 được chấm ở lượt 1 và dùng để học ở hai lượt sau. Mỗi hàng huấn luyện từ đầu. Lỗi 1/4, 0/4 và 2/4 cho trung bình (1 + 0 + 2)/12 = 25% vì các phần bằng nhau.");
    case "phat":
      return table("Chi phí khi chỉ có một hệ số",["w","|w|","w²"],[[2,2,4],[10,10,100],["−10",10,100]],
        "So hai hàng cuối. Đổi dấu không làm đổi số phạt. Nếu cộng 0,1 × w² vào lỗi học, chuyển từ 2 lên 10 phải giảm lỗi hơn 9,6 mới đáng chọn.");
    case "gd":
      return plot("Độ dốc ở x = 3 và một bước với η = 0,1",line(40,150,365,150)+line(40,150,40,12)+
        curve(sample(80,t=>[40+300*t,150-8*(4*t)**2]))+line(152.5,150,340,30,true)+
        dot(265,78)+dot(220,103.92)+label(270,61,"(3, 9)")+label(162,92,"(2,4 ; 5,76)")+
        label(375,155,"x")+label(18,22,"x²")+label(40,169,"0"),
        "Nét đứt chạm đường cong tại (3, 9). Đi ngang thêm 1 trên tiếp tuyến thì độ cao tăng 6. Bước học 0,1 lấy 0,1 × 6 = 0,6 đi sang trái. Tính lại trên đường cong tại 3 − 0,6 = 2,4 được 5,76.");
    case "batch":
      return table("Năm mẫu, một lượt qua dữ liệu",["Cách chia","Các mẫu trong từng lần tính","Số lần sửa"],[
        ["Cả tập","12345",1],["Từng mẫu","1 | 2 | 3 | 4 | 5",5],["Lô 2","12 | 34 | 5",3]],
        "Vạch đứng ngăn hai lần cập nhật. Ở hàng cuối ta giữ mẫu dư. Nếu bỏ lô thiếu thì chỉ có 2 lần sửa và mẫu 5 chưa được học.");
    case "pla":
      return table("Dùng y = +1, x = 2, η = 1 và giữ b = 0",["Lượt","w","Điểm wx","Dấu"],[
        ["Trước","−1","−2","−"],["Sau","−1 + 1×1×2 = 1","2","+"]],
        "Nhân thêm x khi tính lại điểm. Tăng w thêm 2 làm điểm tăng 2 × 2 = 4. Ví dụ này cố định hệ số chặn để chỉ nhìn thấy tác dụng của w.");
    case "mlp":
      return table("Đổi vị trí hàm ReLU",["Thứ tự","Sau bước 1","Sau bước 2"],[
        ["Chặn rồi cộng","0 và 3","0 + 3 = 3"],["Cộng rồi chặn","−2 + 3 = 1","Giữ 1"]],
        "ReLU thay số âm bằng 0 ngay tại chỗ đặt nó. Nếu cộng trước, số âm đã kéo 3 xuống còn 1. Đổi thứ tự phép tính làm thay đổi mạng.");
    case "entropy":
      return table("Đếm màu trong hộp mười viên",["Xanh / đỏ","Xác suất","Entropy"],[
        ["10 / 0","1 và 0","0 bit"],["5 / 5","0,5 và 0,5","1 bit ≈ 0,693 nat"]],
        "Ở hàng hai, 2 mũ −1 bằng 0,5. Mỗi màu đóng góp −0,5 × (−1) = 0,5 bit. Ở hàng đầu màu không có đóng góp 0 theo giới hạn, tránh bấm log của 0.");
    case "gain":
      return plot("Nút cha và hai nhóm con sau câu hỏi về mưa",
        label(200,22,"4 ngày · đi 2, nghỉ 2")+line(200,34,101,87)+line(200,34,299,87)+
        label(80,54,"Mưa · 2/4")+label(317,54,"Khô · 2/4")+
        label(101,111,"Đi 0, nghỉ 2")+label(299,111,"Đi 2, nghỉ 0")+
        label(101,137,"0 bit")+label(299,137,"0 bit"),
        "Theo từng nhánh, dùng số ngày đi vào nhánh chia cho cả 4 ngày. Sau chia còn (2/4) × 0 + (2/4) × 0 = 0 bit. Trước chia hai lớp đều nhau nên độ lợi bằng 1 − 0 = 1 bit.",150);
    case "dung-cay":
      return table("Nhớ mã khách hàng có ích cho khách mới?",["Quy tắc","Đúng trên 10 khách cũ","Mã chưa gặp"],[
        ["Luôn đoán mua","9","Mua"],["Ghi nhớ 10 mã","10","Cần quy tắc dự phòng"]],
        "Thêm nhánh giúp đúng thêm một khách cũ. Hãy so hai quy tắc trên khách mới để quyết định có giữ nhánh hay dừng ở nút cha.");
    case "cart":
      return table("Hai lần rút có hoàn lại",["Lần 1 ↓","Lần 2 là A","Lần 2 là B"],[
        ["A","9/16","<b>3/16</b>"],["B","<b>3/16</b>","1/16"]],
        "Với 3 A và 1 B, xác suất A rồi B là (3/4) × (1/4). Cộng hai ô khác màu được 6/16. Kiểm tra bằng cách lấy 1 trừ hai ô cùng màu.");
    case "phuong-sai":
      return table("Giá 1, 1 và 7 tỷ đồng",["Dự báo","Bình phương lỗi","Tổng (tỷ²)"],[
        ["1 (trung vị)","0 + 0 + 36",36],["3 (trung bình)","4 + 4 + 16",24],["4","9 + 9 + 9",27]],
        "Nếu dời dự báo từ 3 đi một lượng d thì tổng mới là (−2−d)² + (−2−d)² + (4−d)² = 24 + 3d². Các hạng có d triệt tiêu vì −2 − 2 + 4 = 0. Tổng nhỏ nhất khi d = 0.");
    case "sigmoid":
      return plot("Từ điểm z tới xác suất p",line(40,145,362,145)+line(40,145,40,20)+line(40,85,360,85,true)+
        curve(sample(100,t=>[40+320*t,145-120/(1+Math.exp(4-8*t))]))+
        dot(240,145-120/(1+Math.exp(-1)))+label(16,29,"1")+label(17,90,"0,5")+label(24,150,"0")+
        label(200,164,"0")+label(240,164,"1")+label(375,149,"z")+label(19,13,"p")+label(230,39,"≈ 0,731"),
        "Từ z = 1 đi thẳng lên đến chấm rồi đọc sang trái. Điểm nằm trên ngưỡng 0,5 nên ta chọn lớp 1. Nếu đổi ngưỡng thành 0,8 thì nhãn đổi dù xác suất giữ nguyên.");
    case "bce":
      return table("Trời nắng, nhãn mưa y = 0",["Báo mưa p","Xác suất nắng","−ln(1−p)"],[
        ["60%","0,40","≈ 0,916"],["99%","0,01","≈ 4,605"]],
        "Đọc cột giữa trước. Cả hai dự báo đều sai nhãn ở ngưỡng 0,5. Hàng dưới dành ít xác suất hơn cho kết quả thật nên bị phạt nhiều hơn.");
    case "soft":
      return plot("Điểm dương thiếu bao nhiêu để tới lề?",
        line(30,70,370,70)+[0,.4,1].map(v=>line(145+160*v,62,145+160*v,78)+label(145+160*v,98,String(v).replace(".",","))).join("")+
        line(209,40,305,40,true)+dot(209,70)+label(257,26,"Thiếu 0,6")+label(358,96,"yf"),
        "Từ chấm 0,4 đi sang phải đến 1. Phần thiếu ξ = 0,6 đo theo điểm yf. Muốn đổi sang khoảng cách hình học hãy chia cho độ dài w.",115);
    case "dual":
      return table("Ba trong số 30 hồ sơ",["i","αᵢ","yᵢ","αᵢyᵢxᵢ"],[[1,2,"+1","2x₁"],[2,0,"−1","0"],[3,2,"−1","−2x₃"]],
        "Mỗi x có 4 số. Cộng cột cuối theo từng tọa độ cho w gồm 4 số. Cột α có một số cho mỗi hồ sơ, đủ 30 số. Nếu 27 hệ số khác đều bằng 0 thì w = 2x₁ − 2x₃.");
    case "kernel":
      return table("Gấp trục bằng phép bình phương",["x","x²","x² > 2?"],[["−2",4,"Có"],[0,0,"Không"],[2,4,"Có"]],
        "Hai đầu cách nhau trên trục x lại trùng ở vị trí 4 trên trục mới. Tích giữa hai giá trị mới là x²z² = (xz)², có thể tính trực tiếp từ cặp đầu vào.");
    case "kmeans":
      return table("Một lượt gom khách theo km",["Xe","Tâm cũ","Khách được gán","Tâm mới"],[
        ["A",0,"1 và 3","(1 + 3)/2 = 2"],["B",10,"8 và 10","(8 + 10)/2 = 9"]],
        "Bình phương quãng cách trước khi dời xe cộng lại là 1 + 9 + 4 + 0 = 14 km². Sau khi dời còn 1 + 1 + 1 + 1 = 4 km². Gán lại không ai đổi xe nên dừng.");
    case "hoi-tu":
      return table("Khởi đầu ở 0 và 1",["Lượt","Về tâm trái","Về tâm phải","Tâm mới"],[
        [1,"0","1, 9, 10","0 và 20/3"],[2,"0, 1","9, 10","0,5 và 9,5"]],
        "Lượt hai, điểm 1 cách tâm trái 1 và cách tâm phải 17/3 nên đổi bên. Lượt ba chia như lượt hai. Ví dụ này tự sửa được khởi đầu bất lợi, những tập khác có thể dừng ở cách chia kém.");
    case "dbscan":
      return plot("Nhà trong bán kính 1 km tính cả tâm",
        line(32,76,366,76)+[0,1,2,9].map(x=>dot(40+x*34,76)+label(40+x*34,99,x)).join("")+
        line(40,50,108,50,true)+label(74,33,"Ba nhà")+label(345,33,"Nhiễu")+label(376,100,"km"),
        "Nhà 1 có đủ 3 điểm trong đoạn đóng [0, 2] nên là lõi. Nhà 0 và 2 chỉ đếm được hai điểm nhưng gần lõi nên là biên. Nhà 9 không có lõi lân cận.",113);
    case "pca-co-so":
      return table("Trừ trung bình (3, 6)",["Điểm","Độ lệch","Tích hai độ lệch"],[
        ["(2, 4)","(−1, −2)","+2"],["(4, 8)","(+1, +2)","+2"]],
        "Hai tọa độ cùng ở dưới hoặc cùng ở trên trung bình. Tích đều dương. Chia tổng 4 cho n = 2 được 2. Nếu dùng ước lượng mẫu chia n − 1 thì được 4, dấu không đổi.");
    case "pca-pho":
      return plot("Lượng phương sai từng trục",
        [6,3,1].map((v,i)=>label(60,38+i*44,"PC"+(i+1))+
          `<rect x="98" y="${18+i*44}" width="${40*v}" height="28" fill="${i===2?"var(--muted)":"var(--link)"}"/>`+
          label(114+v*40,38+i*44,v)).join(""),
        "Ngang là phương sai, mỗi đơn vị ứng với độ dài như cột PC3. Giữ hai thanh trên được 6 + 3 = 9 trong 10, bỏ 1. Đó là 90% phương sai, không phải 90% dự đoán đúng.",150);
    case "pca-chieu":
      return plot("Dựng chân vuông góc lên đường ngang qua tâm",
        line(38,145,364,145)+line(38,145,38,12)+line(38,100,354,100)+line(258,55,258,100,true)+
        line(148,100,258,55)+dot(148,100)+dot(258,55)+dot(258,100)+label(149,124,"Tâm (2, 1)")+
        label(263,40,"Gốc (4, 2)")+label(283,124,"Dựng lại (4, 1)")+label(374,150,"x")+label(22,18,"y"),
        "Trục ngang giữ 4 − 2 = 2 đơn vị. Nét đứt dọc dài 2 − 1 = 1, chính là phần bỏ đi. Trong hệ tọa độ gốc, khoảng cách bình phương từ tâm là 2² + 1² = 5. Hai trục dùng thang riêng trên hình.");
    case "bootstrap":
      return plot("Theo dõi từng lượt bốc thẻ",
        label(42,39,"Gốc")+label(42,134,"Rút")+
        ["A","B","C","D"].map((c,i)=>label(105+80*i,39,c)).join("")+
        [0,0,3,1].map((j,i)=>line(105+80*j,49,105+80*i,112,j===0)+label(105+80*i,134,"ABCD"[j])).join(""),
        "Đọc hàng dưới theo thứ tự lượt 1 đến 4. Hai nét đứt cùng đi từ A vì đã trả thẻ lại sau lượt đầu. Không có nét nào từ C nên C ở ngoài túi.",150)+
        table("Mỗi thẻ xuất hiện mấy lần?",["Thẻ","A","B","C","D"],[["Gốc",1,1,1,1],["A A D B",2,1,0,1]],
        "Tổng mỗi hàng đều là 4. Thẻ A xuất hiện hai lần nên chỉ thấy ba thẻ khác nhau. C có số đếm 0, có thể dùng để chấm mô hình học từ túi này.");
    case "ket-hop":
      return table("Nếu thực tế là 8 phút",["Dự đoán","8","10","12","Trung bình"],[["Sai tuyệt đối",0,2,4,2]],
        "Trung bình bằng 10, thua người đoán 8 và thắng người đoán 12. Nếu ba người cùng đoán 12 thì trung bình vẫn sai 4 phút. Lợi ích tùy cách các lỗi bù nhau.");
    case "rung":
      return table("Chấm riêng khách A",["Cây","Túi có A?","Phiếu cho A","Tính vào OOB?"],[
        [1,"Có","Mua","Không"],[2,"Có","Mua","Không"],[3,"Không","Không mua","Có"]],
        "Đa số cả rừng chọn mua. Để ước lượng lỗi ngoài túi của A chỉ dùng phiếu cây 3 nên dự báo lại là không mua. Nếu chưa có cây hợp lệ, chưa thể chấm A.");
    case "ada":
      return plot("Chia lại một đơn vị trọng số",
        ["Trước","Sau"].map((t,i)=>label(42,44+65*i,t)+
          (i?[1,1,1,3]:[1,1,1,1]).map((n,j)=>{
            const unit=300/(i?6:4),x=83+j*unit;
            return `<rect x="${x}" y="${19+65*i}" width="${n*unit}" height="40" fill="${j===3?"var(--bluewash)":"none"}" stroke="var(--link)" stroke-width="2"/>`+
              label(x+n*unit/2,44+65*i,"ABCD"[j]);
          }).join("")).join(""),
        "Mỗi hàng có tổng trọng số bằng 1. D được đoán sai. Bề rộng của D tăng từ một phần tư lên một nửa. Ba phần còn lại cùng chia nửa kia.",141)+
        table("Một cây sai ở mẫu D",["Trọng số","A ✓","B ✓","C ✓","D ×"],[
        ["Trước","1/4","1/4","1/4","1/4"],["Sau","1/6","1/6","1/6","1/2"]],
        "Với AdaBoost nhị phân chuẩn, tỷ lệ nhân của sai so với đúng là (1−ε)/ε = 3. Viết tỷ lệ mới 1 : 1 : 1 : 3, rồi chia cho tổng 6. Mẫu D có sức nặng bằng ba mẫu còn lại.");
    case "gradient-boost":
      return table("Đích 12, bước học 0,5",["Dự đoán","Cây khớp phần thiếu","Sau khi cộng"],[
        [9,"12 − 9 = 3","9 + 0,5 × 3 = 10,5"],["10,5","1,5","10,5 + 0,75 = 11,25"]],
        "Đọc chéo từ cột cuối sang đầu hàng sau. Với nửa bình phương lỗi và cây khớp trọn phần thiếu, mỗi lượt ở đây còn một nửa sai số.");
    case "chia":
      return table("Chia phân tầng 80 và 20",["Nhóm","Tập học","Tập giữ lại","Tổng"],[
        ["Hiếm",4,1,5],["Phổ biến",76,19,95]],
        "Đọc xuống cột giữ lại. 1 trong 20 bằng 5 trong 100. Nếu chỉ có 1 ảnh hiếm trong cả kho, không cách nào để cả hai tập rời nhau cùng có ảnh hiếm.");
    case "chon":
      return table("Cổng nào được phép mở?",["Việc làm","Học","Xác thực","Kiểm tra cuối"],[
        ["Khớp từng cấu hình","Có","Chưa","Đóng"],["Chọn trong 30","Đã khớp","So điểm","Đóng"],["Đã chốt","Có thể khớp lại","Có thể gộp","Đo một lần"]],
        "Nếu mở cột cuối để chọn người thắng, dữ liệu ấy đã ảnh hưởng tới quyết định. Cần một tập mới độc lập để đánh giá công bằng.");
    case "f1":
      return table("Một cảnh báo đúng trong mười ca thật",["TP","FP","FN","Precision","Recall"],[[1,0,9,"1/1","1/10"]],
        "Viết F1 bằng số đếm. Tử bằng 2 × 1, mẫu bằng 2 × 1 + 0 + 9. Tỷ lệ 2/11 ≈ 18,18% phản ánh chín ca bỏ sót dù không có báo nhầm.");
    case "macro":
      return table("Cùng số đếm, hai cách gộp",["Lớp","Tìm đúng","Tổng thật","Recall"],[
        ["Lớn",90,100,"90%"],["Nhỏ",1,10,"10%"]],
        "Lấy trung bình cột cuối được macro recall = 50%. Cộng từng cột số đếm rồi chia được micro recall = 91/110 ≈ 82,73%. Không dùng hai tỷ lệ này thay cho macro F1.");
    case "duong-hoc":
      return plot("Điểm theo số mẫu học",
        line(63,150,373,150)+line(63,150,63,15)+
        line(100,25,325,40)+line(100,125,325,55,true)+label(33,28,"100%")+label(36,130,"60%")+
        label(100,169,"50")+label(325,169,"500 mẫu")+label(355,34,"94%")+label(355,71,"88%"),
        "Đi từ 50 đến 500 mẫu. Nét liền là điểm học, nét đứt là điểm xác thực. Trục dọc bắt đầu ở 50%. Khoảng cách thu từ 40 còn 6 điểm phần trăm nhờ điểm xác thực tăng 28 và điểm học giảm 6. Chỉ hai đầu mút được đo.");

    case "hard":
      return plot("Khoảng cách trên trục x",line(30,64,370,64)+[1,2,3].map(x=>line(x*100,57,x*100,71)+label(x*100,88,"x = "+x)).join("")+
        line(100,28,200,28,true)+label(150,20,"B · 1")+line(100,44,300,44)+label(250,36,"C · 2"),
        "Dùng ký hiệu B và C của BT 6.6. Điểm gần biên ở x = 1 và 3. Vạch x = 2 chia đôi khoảng 3 − 1 = 2. Đo đến vạch giữa chỉ được 1.",100)+
        plot("Ba đường song song và hai phép đo vuông góc",
            [-1,0,1].map(k=>line(109+36*k,60-48*k,245+36*k,162-48*k,k!==0)+label(296+36*k,160-48*k,"f = "+(k>0?"+1":k))).join("")+
            line(197,126,161,174,true)+line(113,138,185,42)+label(209,159,"B · 0,2")+label(97,100,"C · 0,4"),
          "Hướng vuông góc trên hình đi 3 phần sang phải và 4 phần lên trên. Dọc đường song song, điểm số f không đổi. Nét đứt ngắn B nối đường giữa với mặt đỡ −1. Đoạn liền C nối hai mặt đỡ. Với w = (3,4), mỗi đơn vị dài theo pháp tuyến làm f tăng 5. Tăng từ −1 đến +1 cần đi 2/5. "+sourceLink(9,19,"Slide 5.2 · tr. 19"),230);
    case "nham-lan": return `<div data-mail></div>`;
    case "backprop":
      return plot("Tín hiệu đi xuôi và đạo hàm đi ngược",
        label(75,26,"Tầng ẩn")+label(210,26,"Dự báo")+label(340,26,"Mất mát")+
        line(100,51,176,51)+line(176,51,166,45)+line(176,51,166,57)+
        line(234,51,319,51)+line(319,51,309,45)+line(319,51,309,57)+
        label(70,56,"[1, 2]")+label(205,56,"3")+label(345,56,"2")+
        line(340,88,210,88,true)+line(210,88,220,82)+line(210,88,220,94)+
        line(198,88,70,88,true)+line(70,88,80,82)+line(70,88,80,94)+
        label(277,116,"3 − 5 = −2")+label(126,116,"[−2, −4]"),
        "Đọc hàng trên từ trái sang phải. Hàng trọng số [1, 1] cho 1 + 2 = 3. Nửa bình phương lỗi với đích 5 bằng 2. Hàng dưới đi ngược. Đạo hàm theo dự báo bằng −2. Nhân với 1 rồi 2 ở tầng ẩn cho hàng gradient [−2, −4].",135);
    case "forward":
      return figure("Nhân từng hàng với cột đầu vào",`<table><caption>W¹ (2 × 2) nhân x (2 × 1)</caption>
        <tr><th>Hàng</th><th>Cột x</th><th>Tích rồi cộng</th></tr>
        <tr><td class="counted">[1, 0]</td><td class="counted">[1, 2]ᵀ</td><td>1×1 + 0×2 = 1</td></tr>
        <tr><td>[0, 1]</td><td>[1, 2]ᵀ</td><td>0×1 + 1×2 = 2</td></tr></table>`,
        "Chữ T nhỏ biến hàng thành cột. Mỗi hàng của W tạo một số. ReLU giữ cả hai số dương. Hàng [1, 1] nhân cột [1, 2] cho 3."+
        (answerId==="4.19"?"":" Chiều ngược với đích 5 bắt đầu từ 3 − 5 = −2. Nhân −2 với từng đầu vào của hàng cuối cho [−2, −4]."));
    case "tuyen-tinh":
      return table("Đọc giá cước từ một đường thẳng",["Quãng đường x (km)", "0","1","2","3"],[["Giá (nghìn đồng)",10,13,16,19]],
        "Đọc hai ô kề nhau. Mỗi km thêm 3 nghìn. Ô đầu tiên cho biết khi x bằng 0 vẫn trả 10 nghìn. Đường qua các cặp này có công thức ŷ = 10 + 3x.");
    case "binh-phuong":
      return plot("Từ phần dư đến diện tích",line(30,150,190,150)+line(30,150,30,20)+line(30,130,170,60)+
        [[70,110,70],[110,90,110],[150,70,50]].map(([x,y,z])=>line(x,y,x,z,true)+`<circle cx="${x}" cy="${z}" r="4"/>`).join("")+
        [2,4,6].map(v=>label(30+v*20,169,v)+label(17,155-v*20,v)).join("")+label(18,14,"y")+label(200,155,"x")+[2,1,1].map((v,i)=>`<rect x="${230+53*i}" y="${118-20*v}" width="${v*20}" height="${v*20}" fill="var(--link)"/>`+label(230+53*i+10*v,140,v*v)).join("")+label(296,50,"Diện tích (đơn vị²)"),
        "Mỗi vạch cách nhau hai đơn vị. Đọc chấm thật ở x = 2, 4, 6 rồi đo dọc đến đường ŷ = 1 + x/2. Các phần dư +2, −1, +1 cho diện tích 4, 1, 1 và MSE = 6/3 = 2.");
    default:return "";
  }
}
function mailExperiment(el){
  const table=(column,fp,tn)=>figure(column?"Cột dự đoán rác":"Hàng rác thật",
    `<table><caption>${column?"Precision · B":"Recall · A"}</caption><tr><th>Thật ↓</th><th>Báo rác</th><th>Báo thường</th></tr>
    <tr><th>Rác</th><td class="counted">18 TP</td><td class="${column?"":"counted"}">12 FN</td></tr>
    <tr><th>Thường</th><td class="${column?"counted":""}">${fp} FP</td><td>${tn} TN</td></tr></table>`,
    column?`Mở thư mục rác có 18 + ${fp} = ${18+fp} thư. Có 18 thư rác thật. Precision = 18/${18+fp} = ${fp===6?75:60}%.`:
    "Lọc theo nhãn thật có 18 + 12 = 30 thư rác. Máy phát hiện được 18. Recall = 18/30 = 60%.");
  function show(moved){
    const fp=moved?12:6,tn=70-fp;
    const inAnswer=el.closest?.("#part-read");
    const intro=inAnswer ? (moved?"Đã chuyển 6 thư thường từ ô nhận đúng sang ô báo nhầm. Tổng số thư vẫn là 100.":"So các ô có viền. Bảng đầu khoanh cột máy báo rác, bảng sau khoanh hàng rác thật.") :
      `Trong ví dụ của BT 3.17, chọn thư rác làm lớp dương. Trong 100 email, máy bắt đúng 18 (TP), bỏ sót 12 (FN), báo nhầm ${fp} (FP) và nhận đúng ${tn} thư thường (TN). Hãy nhìn các ô có viền.`;
    el.innerHTML=`<p>${intro}</p>
      ${table(true,fp,tn)}${table(false,fp,tn)}
      <p>C đếm mọi thư xử lý đúng trên tổng số thư. Accuracy = (18 + ${tn})/100 = ${18+tn}%. D chỉ xét 70 thư thường. Specificity = ${tn}/70 ≈ ${(100*tn/70).toFixed(2).replace(".",",")}%.</p>
      ${moved?plot("Hai nhóm 30 thư",`<g fill="var(--bluewash)" stroke="var(--link)" stroke-width="2"><circle cx="150" cy="90" r="82"/><circle cx="250" cy="90" r="82"/></g>
        <circle cx="150" cy="90" r="82" stroke="var(--link)" stroke-width="2" fill="none"/>
        <text x="105" y="94">12 FP</text><text x="181" y="94">18 TP</text><text x="257" y="94">12 FN</text>`,
        "Trái là thư bị báo rác, phải là rác thật. Hai tỷ lệ cùng 60% nhưng chỉ chung 18 thư. Diện tích minh họa tập hợp, số đếm đọc theo nhãn."):"<p>Nếu chuyển 6 thư thường từ TN sang FP, chỉ số nào sẽ đổi?</p>"}
      <button class="soft" data-move-mail>${moved?"Đặt lại 100 email":"Chuyển 6 thư sang FP"}</button>`;
    enableZoom(el);
    el.querySelector("[data-move-mail]").onclick=()=>{
      show(!moved);
      el.querySelector("[data-move-mail]").focus({preventScroll:true});
      el.scrollIntoView({block:"start"});
    };
  }
  show(false);
}
