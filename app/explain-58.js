window.EXPLAINERS = window.EXPLAINERS || {};

Object.assign(window.EXPLAINERS, {
  sigmoid: {
    intuition: {
      headline: "Ống nắn chữ S (Sigmoid): Biến mọi điểm số thành Xác suất từ 0% đến 100%",
      paragraphs: [
        "Giả sử ngân hàng muốn dự đoán xác suất một hồ sơ vay vốn bị vỡ nợ (Lớp $1$) hay trả đúng hạn (Lớp $0$). Nếu dùng thẳng công thức cộng trừ tuyến tính $z = w^\\top x + b$, khách thu nhập cực cao có thể ra $z = -5,4$ còn khách nợ xấu ra $z = +3,8$ — những con số nằm tít ngoài đoạn $[0, 1]$ nên không thể gọi là xác suất!",
        "**Hồi quy Logistic (`Logistic Regression`)** giải quyết cực khéo bằng cách đặt thêm một “ống nắn hình chữ S” ở đầu ra gọi là **hàm Sigmoid** $\\sigma(z) = \\frac{1}{1 + e^{-z}}$. Dù điểm tuyến tính $z$ vọt lên $+100$ hay rơi xuống $-100$, đường cong chữ S đều uốn mềm hai đầu để giam kết quả $p$ nằm gọn trong khoảng mở $(0, 1)$!",
        "Bản chất thống kê phía sau đường chữ S chính là khái niệm **Tỷ lệ cược (`Odds`)** $\\frac{p}{1-p}$ (khả năng xảy ra chia cho khả năng không xảy ra — ví dụ xác suất mưa $p = 0,75$ thì không mưa là $0,25$, tỷ lệ cược là $0,75 / 0,25 = 3$ ăn $1$). Đặt logarit của tỷ lệ cược (`log-odds`) bằng hàm bậc nhất $z = w^\\top x + b$ rồi giải ngược tìm $p$, ta thu được chính xác hàm Sigmoid!",
      ],
    },
    visuals: [
      {
        kind: "flow",
        heading: "Ba chặng biến đổi từ Đặc trưng x tới Nhãn quyết định 0 / 1",
        items: [
          { badge: "1. Điểm tuyến tính", title: "$z = w^\\top x + b$", text: "Thuộc $(-\\infty, +\\infty)$, gọi là `logit` hay `log-odds`.", tone: "blue" },
          { badge: "2. Qua ống Sigmoid", title: "$p = \\frac{1}{1+e^{-z}}$", text: "Ép mượt về khoảng xác suất mở $(0, 1)$.", tone: "amber" },
          { badge: "3. So ngưỡng cắt τ", title: "$p \\ge \\tau \\Rightarrow$ Lớp 1", text: "Mặc định $\\tau = 0,5$ (ứng với đúng $z = 0$), có thể dời ngưỡng tùy rủi ro!", tone: "green" },
        ],
      },
      {
        kind: "table",
        heading: "Ba mốc vàng trên đường cong Sigmoid nên thuộc nằm lòng",
        headers: ["Điểm tuyến tính $z$", "Tỷ lệ cược $\\text{Odds} = e^z$", "Xác suất $p = \\sigma(z)$", "Ý nghĩa trực quan"],
        rows: [
          ["$z < 0$ (ví dụ $-\\ln 3$)", "$e^z < 1$ ($1/3$)", "$p < 0,5$ ($0,25$)", "Nghiêng về Lớp $0$ (Âm)"],
          ["$z = 0$ (trên mặt biên)", "$e^0 = 1$ ($1 : 1$)", "$p = 0,5$", "Ranh giới cân bằng $50$–$50$"],
          ["$z > 0$ (ví dụ $+\\ln 3$)", "$e^z > 1$ ($3$)", "$p > 0,5$ ($0,75$)", "Nghiêng về Lớp $1$ (Dương)"],
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Điểm tuyến tính z bằng wᵀx cộng b; xác suất p bằng hàm sigmoid của z (1 chia cho 1 cộng e mũ trừ z); viết ngược lại thì logarit tự nhiên của tỷ số p/(1−p) chính bằng z.",
    anatomy: [
      { sym: "z = w^\\top x + b", role: "Log-odds (Logit)", color: "blue", name: "Điểm số tuyến tính có dấu", desc: "Chú ý $|z|$ chưa phải khoảng cách hình học tới mặt biên $z=0$ nếu chưa chia cho độ dài $\\|w\\|_2$." },
      { sym: "\\sigma(z) = \\frac{1}{1+e^{-z}}", role: "Hàm nén chữ S", color: "green", name: "Hàm Sigmoid (Logistic)", desc: "Với mọi $z$ hữu hạn, $e^{-z} > 0$ nên $0 < p < 1$ (khoảng **mở**, không bao giờ chạm đúng $0$ hay đúng $1$!)." },
      { sym: "\\frac{p}{1-p} = e^z", role: "Tỷ lệ cược (Odds)", color: "amber", name: "Cơ hội Dương gấp mấy lần Âm", desc: "Khi đặc trưng $x_j$ tăng thêm $1$ đơn vị (giữ biến khác cố định), $z$ cộng thêm $w_j$ nên **Odds được nhân với $e^{w_j}$**!" },
    ],
    simTitle: "Trượt điểm z trên đường cong chữ S & Dời ngưỡng cắt quyết định",
    simPrompt: "Kéo thanh Điểm tuyến tính z qua mốc 0 để xem xác suất p vượt mốc 50%, sau đó kéo thử thanh Ngưỡng phán quyết lên 0.80 để thấy dù p = 75% > 50% vẫn bị xếp vào Lớp 0!",
    walkthrough: {
      title: "Tính tay Odds, Xác suất Sigmoid và Quyết định theo ngưỡng",
      setup: "Một mẫu khách hàng có điểm tuyến tính $z = \\ln 3 \\approx 1,0986$. Hãy tìm tỷ lệ cược (odds), xác suất $p$ và nhãn dự đoán nếu ngân hàng đặt ngưỡng thận trọng $\\tau = 0,80$.",
      steps: [
        { title: "Tính tỷ lệ cược Odds từ z = ln 3", text: "Lấy hàm mũ cơ số $e$ hai vế của $\\ln\\frac{p}{1-p} = z$:", calc: "$\\mathrm{Odds} = \\frac{p}{1-p} = e^{\\ln 3} = 3$ (khả năng lớp $1$ cao gấp $3$ lần lớp $0$)" },
        { title: "Giải tìm xác suất p = σ(z)", text: "Thay $e^{-z} = e^{-\\ln 3} = 1/3$ vào công thức sigmoid (hoặc dùng $p = \\frac{\\text{Odds}}{1 + \\text{Odds}}$):", calc: "$p = \\frac{1}{1 + 1/3} = \\frac{3}{3 + 1} = 0,75\\ (75\\%)$" },
        { title: "So sánh với ngưỡng cắt τ = 0,80", text: "Vì ngân hàng đòi hỏi chắc chắn từ $80\\%$ trở lên mới gán lớp $1$, mà $0,75 < 0,80$:", calc: "Dự đoán cuối cùng: **Lớp 0** (nếu dùng ngưỡng mặc định $0,5$ thì đã ra Lớp $1$)" },
      ],
    },
    summary: {
      dos: [
        "Nhớ bản chất: dù tên là `Logistic Regression`, đây là thuật toán **Phân loại** (Classification), không phải Hồi quy dự báo số thực tùy ý!",
        "Ghi chính xác tập giá trị của hàm Sigmoid với $z \\in \\mathbb R$ hữu hạn là **khoảng mở $(0, 1)$** (trắc nghiệm rất hay bẫy đoạn đóng $[0, 1]$!).",
        "Hiểu tác động của ngưỡng cắt $\\tau$: hạ ngưỡng thấp giúp ít bỏ sót hơn (tăng Recall) nhưng dễ báo nhầm hơn; nâng ngưỡng cao giúp chắc ăn hơn (tăng Precision) nhưng dễ bỏ sót.",
      ],
      donts: [
        "Đừng nói “$x_j$ tăng 1 đơn vị thì xác suất $p$ cộng thêm $w_j$” — cái cộng thêm $w_j$ là `log-odds` $z$, còn `odds` được nhân $e^{w_j}$, và $p$ đổi phi tuyến!",
        "Đừng đồng nhất $z = 0,5$ với ngưỡng giữa: ngưỡng xác suất $p = 0,5$ tương ứng với **$z = 0$**!",
        "Đừng lấy điểm $z$ chưa chia chuẩn $\\|w\\|_2$ làm khoảng cách Euclid tới mặt quyết định.",
      ],
      oral: "Hồi quy logistic mô hình hóa phân loại nhị phân bằng cách đặt log-odds ln(p/(1−p)) = wᵀx + b, suy ra xác suất p = σ(z) = 1/(1 + e⁻ᶻ) luôn thuộc khoảng mở (0, 1). Ngưỡng mặc định p = 0,5 tương đương mặt quyết định phẳng z = 0.",
    },
  },

  bce: {
    intuition: {
      headline: "Hàm phạt BCE: Đoán sai đã bị phạt, nhưng “Đoán sai mà còn Tự tin” bị phạt gấp bội!",
      paragraphs: [
        "Đã có ống Sigmoid nhả ra xác suất $p \\in (0, 1)$, giờ làm sao chấm điểm để dạy bộ trọng số $w$? Người mới thường nghĩ ngay: “Sao không lấy luôn bình phương $(p - y)^2$ (MSE) ở Chương 2 cho tiện?”. Thực tế người ta **không dùng MSE sau Sigmoid**, bởi hai lý do chí mạng: một là hàm MSE ghép sau đường cong chữ S bị uốn lượn **mất tính lồi** (dễ mắc kẹt hố cạn); hai là khi đoán sai nặng ($y=1, p=0,001$), MSE chỉ phạt tối đa cỡ $1^2 = 1$ và đạo hàm chữ S ở hai đầu bẹt dí sát $0$ khiến máy học chậm như rùa!",
        "Thay vào đó, từ nguyên lý **Hợp lý cực đại Bernoulli (`Maximum Likelihood`)**, ta muốn xác suất máy gán cho đúng sự thật đã xảy ra đạt cao nhất: nếu sự thật $y=1$ thì muốn $p$ lớn; nếu sự thật $y=0$ thì muốn $1-p$ lớn. Đem nhân xác suất của cả $N$ mẫu độc lập lại rồi **lấy âm logarit** ($-\\ln$) để chuyển bài toán cực đại tích thành **cực tiểu tổng**, ta thu được hàm mất mát **Binary Cross-Entropy (BCE)**!",
        "Hàm $-\\ln(p)$ có một tính cách tuyệt vời: nếu $y=1$ mà máy đoán $p = 0,90$, phạt nhẹ $-\\ln(0,9) \\approx 0,105$; nhưng nếu máy vỗ ngực khẳng định chắc nịch sẽ không xảy ra ($p = 0,01$) trong khi sự thật vẫn xảy ra ($y=1$), mức phạt vọt thẳng đứng lên $-\\ln(0,01) \\approx 4,605$ (tiến ra $+\\infty$ khi $p \\to 0$)! Đặc biệt hơn, khi lấy đạo hàm BCE xuyên qua Sigmoid, hai biểu thức phức tạp triệt tiêu nhau đẹp như mơ, để lại gradient chỉ còn đúng $(p - y)x$!",
      ],
    },
    visuals: [
      {
        kind: "cards",
        heading: "Công tắc hai nhánh bên trong công thức BCE của 1 mẫu",
        items: [
          { badge: "Khi nhãn thật yᵢ = 1", title: "Nhánh sau tắt · Còn $-\\ln(p_i)$", text: "Đoán $p_i \\to 1$ thì phạt $\\to 0$. Đoán trật tự tin $p_i \\to 0$ thì phạt vọt lên $+\\infty$!", tone: "blue" },
          { badge: "Khi nhãn thật yᵢ = 0", title: "Nhánh đầu tắt · Còn $-\\ln(1 - p_i)$", text: "Đoán $p_i \\to 0$ thì phạt $\\to 0$. Đoán trật tự tin $p_i \\to 1$ thì $1-p_i \\to 0$, phạt vọt lên $+\\infty$!", tone: "amber" },
        ],
      },
      {
        kind: "flow",
        heading: "Sự rút gọn kỳ diệu khi đạo hàm BCE đi qua Sigmoid",
        items: [
          { badge: "Đạo hàm Sigmoid", title: "$\\sigma'(z) = p(1 - p)$", text: "Có tích $p(1-p)$ trên tử số.", tone: "blue" },
          { badge: "Đạo hàm BCE theo p", title: "$-\\frac{y}{p} + \\frac{1-y}{1-p} = \\frac{p - y}{p(1-p)}$", text: "Có đúng tích $p(1-p)$ dưới mẫu số!", tone: "amber" },
          { badge: "Nhân dây chuyền lại", title: "$\\nabla_w J = \\frac{1}{N}\\sum (p_i - y_i)x_i$", text: "Triệt tiêu sạch $p(1-p)$, hàm lồi toàn cục và không bị nghẽn đạo hàm!", tone: "green" },
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Hàm mất mát BCE trung bình bằng âm 1/N nhân tổng trên từng mẫu của [yᵢ nhân ln(pᵢ) cộng (1−yᵢ) nhân ln(1−pᵢ)]; và đạo hàm của nó theo vector trọng số w bằng trung bình cộng của sai lệch (pᵢ − yᵢ) nhân vector đặc trưng xᵢ.",
    anatomy: [
      { sym: "p_i^{y_i}(1-p_i)^{1-y_i}", role: "Xác suất Bernoulli", color: "blue", name: "Hợp lý của một quan sát đơn lẻ", desc: "Lấy $\\ln$ của biểu thức lũy thừa này sẽ hạ số mũ xuống thành $y_i \\ln p_i + (1-y_i)\\ln(1-p_i)$." },
      { sym: "-\\frac{1}{N}\\sum_i [\\cdots]", role: "Âm Log-Likelihood", color: "red", name: "Đổi cực đại tích thành cực tiểu tổng", desc: "Dấu trừ đảo bài toán tìm đỉnh Likelihood cao nhất thành bài toán tìm đáy Loss thấp nhất cho Gradient Descent." },
      { sym: "(p_i - y_i)x_i", role: "Gradient 1 mẫu", color: "green", name: "Sai số xác suất nhân đặc trưng", desc: "Trông hình thức giống hệt gradient của hồi quy tuyến tính $(\\hat y_i - y_i)x_i$, chỉ khác đây $p_i = \\sigma(w^\\top x_i + b)$!" },
      { sym: "H = \\frac{1}{N}X^\\top D X", role: "Ma trận đạo hàm bậc 2", color: "amber", name: "Hessian nửa xác định dương (Hàm lồi!)", desc: "Với đường chéo $D_{ii} = p_i(1-p_i) > 0$, dạng toàn phương luôn $\\ge 0$ nên BCE theo $(w,b)$ là **hàm lồi**." },
    ],
    simTitle: "Kiểm chứng bức tường phạt thẳng đứng của BCE trước sự “Tự tin đoán sai”",
    simPrompt: "Giữ Nhãn thật y = 1 rồi kéo thanh Xác suất dự đoán p lùi dần từ 0.90 về 0.02: nhìn chấm tròn leo vọt lên bức tường đỏ dựng đứng (Loss > 3.9) để hiểu vì sao BCE không tha thứ cho dự đoán sai mà quá tự tin!",
    walkthrough: {
      title: "Tính tay BCE và Gradient cho 1 mẫu dữ liệu",
      setup: "Cho mẫu $x = (2, 0)^\\top$ có nhãn thật $y = 1$. So sánh mức phạt BCE ở hai trường hợp: Mô hình A đoán $p = 0,90$ và Mô hình B đoán sai tự tin $p = 0,01$; tính gradient theo $w$ và $b$ cho Mô hình A.",
      steps: [
        { title: "So sánh mức phạt BCE khi y = 1 (chỉ còn −ln p)", text: "Nhánh $(1-y)\\ln(1-p)$ bằng $0$ vì $1 - 1 = 0$:", calc: "Mô hình A ($p=0,9$): $-\\ln(0,9) \\approx 0,105$; $\\quad$ Mô hình B ($p=0,01$): $-\\ln(0,01) \\approx 4,605$ (nặng gấp $44$ lần!)" },
        { title: "Tính Gradient theo w và theo bias b cho Mô hình A (p = 0,9)", text: "Hiệu $p - y = 0,9 - 1 = -0,1$. Chú ý đặc trưng thứ hai $x_2 = 0$ nên đạo hàm theo $w_2$ bằng đúng $0$:", calc: "$\\nabla_w \\ell = (p - y)x = -0,1 \\times \\begin{bmatrix}2\\\\0\\end{bmatrix} = \\begin{bmatrix}-0,2\\\\0\\end{bmatrix}; \\qquad \\frac{\\partial \\ell}{\\partial b} = p - y = -0,1$" },
      ],
    },
    summary: {
      dos: [
        "Nhớ rõ: **BCE chấm chất lượng của con số xác suất $p$**, trong khi **Accuracy chỉ chấm nhãn cứng sau ngưỡng** (nên hai mô hình có cùng Accuracy $100\\%$ vẫn có BCE rất khác nhau: đoán $p=0,99$ có BCE thấp hơn nhiều đoán $p=0,51$!).",
        "Nếu một cột đặc trưng $j$ bằng $0$ trên mọi mẫu thì gradient phần dữ liệu theo $w_j$ bằng $0$.",
        "Lưu ý nếu hai lớp tách rời tuyến tính hoàn hảo mà **không có phạt điều chuẩn L2**, nghiệm cực tiểu hóa BCE sẽ đẩy $\\|w\\| \\to \\infty$ để ép $p$ tiến sát $0$ và $1$!",
      ],
      donts: [
        "Đừng dùng MSE đặt sau Sigmoid rồi bảo rằng hàm mất mát vẫn lồi theo $w$ — đó là phát biểu sai kinh điển trong đề trắc nghiệm!",
        "Đừng nhầm: đặt tốc độ học $\\eta = 0$ làm **bước cập nhật** $\\eta \\nabla J = 0$, nhưng bản thân vector đạo hàm $\\nabla J$ vẫn khác $0$ bình thường.",
        "Đừng đưa $p = 0$ hoặc $p = 1$ tuyệt đối vào $\\ln(p)$ khi lập trình mà không kẹp ngưỡng nhỏ $\\epsilon$ (như $10^{-15}$) tránh lỗi `log(0)`.",
      ],
      oral: "Giả sử nhãn nhị phân tuân theo phân phối Bernoulli độc lập có điều kiện, cực đại hợp lý tương đương cực tiểu hóa âm log-likelihood là hàm BCE. Khi kết hợp với sigmoid, BCE là hàm lồi theo tham số, phạt rất nặng dự đoán sai tự tin và có gradient rút gọn đẹp thành trung bình của (pᵢ − yᵢ)xᵢ.",
    },
  },

  hard: {
    intuition: {
      headline: "SVM Lề cứng: Đừng chỉ vạch một lằn ranh mỏng — Hãy mở một Đại lộ rộng nhất!",
      paragraphs: [
        "Quay lại bài toán tách hai đám điểm Xanh ($+1$) và Đỏ ($-1$) trên mặt phẳng: nếu hai đám đứng cách xa nhau, có **vô số đường thẳng** có thể luồn vào khe giữa mà không chạm điểm nào. Perceptron hay Logistic Regression có thể dừng lại ở một đường nằm sát sạt ngay mép đám Đỏ — rất mong manh vì chỉ cần mẫu kiểm tra mới lệch nhẹ một chút là đoán trật ngay!",
        "**Máy Vector Hỗ trợ (`SVM` — Support Vector Machine)** đặt ra tiêu chuẩn an toàn cao nhất: nó tìm đường phân cách nằm chính giữa để mở ra một **con đường đại lộ có hai vỉa hè rộng tối đa** ngăn cách hai lớp! Khoảng cách từ tim đường ra tới điểm gần nhất gọi là **Lề (`Margin`)**.",
        "Nhưng có một cạm bẫy toán học phải tháo gỡ trước tiên: phương trình tim đường $2x_1 - 4 = 0$ và $100x_1 - 200 = 0$ vẽ ra **cùng một đường thẳng duy nhất** ($x_1 = 2$), song giá trị đại số thay vào lại gấp nhau $50$ lần! Để không bị trò phóng đại số học ấy đánh lừa, SVM chốt cứng quy ước chuẩn hóa: nhân chia $(w, b)$ sao cho các điểm gần tim đường nhất nằm đè lên hai mép vỉa hè có điểm số đúng bằng **$+1$ và $-1$**. Khi đã khóa hai vỉa hè ở mốc $\\pm 1$, bề rộng mỗi bên vỉa hè tính ra đúng bằng $\\frac{1}{\\|w\\|_2}$, và toàn bộ lòng đại lộ rộng $\\frac{2}{\\|w\\|_2}$ — muốn đại lộ rộng nhất thì chỉ việc làm $\\|w\\|_2$ (hay $\\frac{1}{2}\\|w\\|_2^2$) **nhỏ nhất**!",
      ],
    },
    visuals: [
      {
        kind: "cards",
        heading: "Ba đường thẳng song song tạo nên Đại lộ Lề cứng của SVM",
        items: [
          { badge: "Vỉa hè Âm (−1)", title: "$w^\\top x + b = -1$", text: "Siêu phẳng đỡ phía lớp $-1$, cách tim đường một khoảng $1 / \\|w\\|_2$.", tone: "red" },
          { badge: "Tim đường quyết định (0)", title: "$w^\\top x + b = 0$", text: "Mặt phân cách chính giữa: mẫu mới dương gán $+1$, âm gán $-1$.", tone: "blue" },
          { badge: "Vỉa hè Dương (+1)", title: "$w^\\top x + b = +1$", text: "Siêu phẳng đỡ phía lớp $+1$. Tổng bề rộng giữa hai vỉa hè là **$2 / \\|w\\|_2$**!", tone: "green" },
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Khoảng cách hình học từ điểm x tới mặt phẳng H bằng trị tuyệt đối của (wᵀx + b) chia cho chuẩn bậc hai của w; bài toán SVM lề cứng tìm w, b làm nhỏ nhất một nửa bình phương chuẩn của w dưới ràng buộc mọi mẫu đều có yᵢ(wᵀxᵢ + b) lớn hơn hoặc bằng 1.",
    anatomy: [
      { sym: "\\frac{|w^\\top x + b|}{\\|w\\|_2}", role: "Khoảng cách hình học", color: "blue", name: "Khoảng cách vuông góc thật sự (mét/đơn vị)", desc: "Chia cho $\\|w\\|_2$ (chỉ tính trên $w$, **KHÔNG gộp $b$ vào chuẩn này!**) giúp khoảng cách bất biến dù nhân $(w, b)$ với bất kỳ số dương nào." },
      { sym: "y_i(w^\\top x_i + b) \\ge 1", role: "Cấm lấn lòng đường", color: "amber", name: "Ràng buộc lề chức năng ≥ 1", desc: "Ép mọi mẫu lớp $+1$ phải có $w^\\top x_i + b \\ge +1$ và mọi mẫu lớp $-1$ phải có $w^\\top x_i + b \\le -1$ (nằm hoàn toàn từ vỉa hè trở ra)." },
      { sym: "\\frac{1}{\\|w\\|_2}\\ \\text{và}\\ \\frac{2}{\\|w\\|_2}", role: "Hai quy ước chữ Margin", color: "red", name: "Lề một bên vs Toàn bộ dải lề", desc: "Cực kỳ chú ý khi thi: có tài liệu gọi `margin` là khoảng cách 1 bên $1/\\|w\\|_2$, còn BT 6.6 gọi `margin` là toàn dải $2/\\|w\\|_2$!" },
      { sym: "\\min_{w,b} \\frac{1}{2}\\|w\\|_2^2", role: "Bài toán lồi bậc hai", color: "green", name: "Cực tiểu mẫu số để cực đại bề rộng lề", desc: "Đổi từ $\\max \\frac{2}{\\|w\\|_2}$ sang $\\min \\frac{1}{2}\\|w\\|_2^2$ biến bài toán thành quy hoạch bậc hai lồi trơn có nghiệm duy nhất!" },
    ],
    simTitle: "Thử kéo chuẩn ‖w‖₂ để co giãn bề rộng Đại lộ SVM",
    simPrompt: "Kéo thanh Độ lớn chuẩn trọng số ‖w‖₂ giảm từ 2.5 xuống 0.5: quan sát hai vỉa hè nét đứt mở rộng ra hai bên đúng theo công thức nghịch đảo 2 / ‖w‖₂.",
    walkthrough: {
      title: "Tính tay khoảng cách đến siêu phẳng và độ rộng dải lề",
      setup: "Trong không gian 2 chiều $(x_1, x_2)$, cho siêu phẳng quyết định $H: 3x_1 + 4x_2 - 10 = 0$ (đã chuẩn hóa theo hai mặt đỡ $\\pm 1$). Hãy tính độ rộng lề một phía, toàn dải lề và khoảng cách từ điểm $A(4, 2)$ tới $H$.",
      steps: [
        { title: "Tách đúng vector pháp tuyến w và tính chuẩn ‖w‖₂", text: "Chỉ lấy hệ số của các biến $x_1, x_2$ là $w = (3, 4)^\\top$ (tuyệt đối KHÔNG nhét $b = -10$ vào trong căn chuẩn này!):", calc: "$\\|w\\|_2 = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = 5$" },
        { title: "Suy ra lề một phía và toàn bộ dải lề", text: "Áp dụng công thức với hai siêu phẳng đỡ $3x_1 + 4x_2 - 10 = \\pm 1$:", calc: "Lề 1 bên $= \\frac{1}{5} = 0,2$; $\\qquad$ Toàn bộ dải lề $= \\frac{2}{5} = 0,4$" },
        { title: "Tính khoảng cách hình học từ điểm A(4, 2) tới mặt H", text: "Thay tọa độ $(4, 2)$ vào trị tuyệt đối rồi chia cho $\\|w\\|_2 = 5$:", calc: "$d(A, H) = \\frac{|3(4) + 4(2) - 10|}{5} = \\frac{|12 + 8 - 10|}{5} = \\frac{10}{5} = 2$" },
      ],
    },
    summary: {
      dos: [
        "Khi tính $\\|w\\|_2$ ở mẫu số khoảng cách và công thức lề, **chỉ bình phương các hệ số $w_1, \\dots, w_d$ của đặc trưng**, không bao giờ bình phương cộng thêm hệ số chặn $b$!",
        "Đọc kỹ các đáp án trắc nghiệm (như BT 6.6) hoặc nêu rõ quy ước cả hai con số (lề 1 phía $1/\\|w\\|_2$ và toàn dải $2/\\|w\\|_2$) khi trả lời vấn đáp.",
        "Nhớ điều kiện sống còn của Hard-margin SVM: dữ liệu huấn luyện **phải tách tuyến tính được hoàn toàn** (nếu vướng dù chỉ $1$ điểm lấn sang bên kia thì bài toán lề cứng vô nghiệm!).",
      ],
      donts: [
        "Đừng nghĩ nhân đôi cả $w$ và $b$ sẽ làm lề hẹp đi một nửa trên dữ liệu — mặt phẳng hình học không hề đổi, chỉ là bạn đã phá vỡ điều kiện chuẩn hóa biên $\\pm 1$!",
        "Đừng quên dấu trị tuyệt đối $|w^\\top x + b|$ trên tử số khi tính khoảng cách hình học (khoảng cách không bao giờ âm).",
        "Đừng dùng Hard-margin trên dữ liệu thực tế có nhiễu chồng lấn (phải sang Soft-margin ở mục kế).",
      ],
      oral: "SVM tìm siêu phẳng phân tách cực đại hóa lề an toàn tới các mẫu gần nhất. Sau khi chuẩn hóa hai siêu phẳng đỡ về yᵢ(wᵀxᵢ + b) ≥ 1, khoảng cách mỗi bên là 1/‖w‖₂ (toàn dải 2/‖w‖₂), đưa bài toán lề cứng trên tập tách tuyến tính được về cực tiểu hóa lồi ½‖w‖₂².",
    },
  },

  soft: {
    intuition: {
      headline: "SVM Lề mềm: Khi đời thực có điểm lấn vỉa hè, hãy cấp “Giấy phép đóng phạt” ξ",
      paragraphs: [
        "Lề cứng đẹp nhưng quá cực đoan: ngoài đời thực chỉ cần $1$ điểm dữ liệu bị gán nhầm nhãn hoặc $1$ căn nhà ngoại lai mọc chệch sang bên kia đường là Hard-margin SVM báo lỗi “Vô nghiệm!” và bỏ cuộc ngay. Ngay cả khi cố nắn được một khe hẹp lách qua điểm nhiễu ấy, đại lộ sẽ bị bóp nghẹt mỏng dính và rất dễ đoán sai trên mẫu mới.",
        "**SVM Lề mềm (`Soft-margin SVM`)** mang lại sự mềm dẻo thực tế: mỗi mẫu thứ $i$ được cấp một **biến bù (`slack variable`)** $\\xi_i \\ge 0$ đo độ lấn lề để nới lỏng luật từ $y_i f(x_i) \\ge 1$ xuống thành $y_i f(x_i) \\ge 1 - \\xi_i$. Ai đứng ngoan ngoài vỉa hè thì $\\xi_i = 0$ (không phạt); ai bước chân vào lòng đường hoặc nhảy hẳn sang bên kia đường thì phải trả phí phạt $\\xi_i > 0$!",
        "Nút vặn quyền lực điều tiết sự nghiêm khắc của cảnh sát giao thông chính là siêu tham số **$C > 0$** nhân với tổng vi phạm $\\sum \\xi_i$: nếu bạn vặn **$C$ rất lớn**, tiền phạt đắt cắt cổ nên máy cố sống cố chết ép lỗi train nhỏ nhất (dải lề co hẹp lại, dễ nhạy cảm với nhiễu — gần giống lề cứng); ngược lại nếu vặn **$C$ nhỏ**, tiền phạt rẻ nên máy sẵn sàng bỏ qua vài điểm dị biệt để ưu tiên giữ đại lộ thật rộng thoáng!",
      ],
    },
    visuals: [
      {
        kind: "cards",
        heading: "Bản đồ 4 vùng giá trị của biến bù ξᵢ (Cực hay ra trắc nghiệm & vấn đáp!)",
        items: [
          { badge: "Vùng 1: ξᵢ = 0", title: "Ngoài hoặc chạm đúng vỉa hè", text: "$y_i f(x_i) \\ge 1$: Đúng lớp và an toàn tuyệt đối ngoài lề.", tone: "green" },
          { badge: "Vùng 2: 0 < ξᵢ < 1", title: "Trong lòng đường nhưng ĐÚNG BÊN!", text: "$0 < y_i f(x_i) < 1$: Đã vi phạm lề nhưng **vẫn phân loại ĐÚNG nhãn**!", tone: "blue" },
          { badge: "Vùng 3: ξᵢ = 1", title: "Đứng đè ngay tim đường giữa", text: "$f(x_i) = 0$: Nằm đúng trên mặt quyết định phân ranh.", tone: "amber" },
          { badge: "Vùng 4: ξᵢ > 1", title: "Sang hẳn bên kia đường (SAI LỚP!)", text: "$y_i f(x_i) < 0$: Dự đoán trái dấu nhãn thật — bị phân loại **SAI**.", tone: "red" },
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Cực tiểu hóa tổng của nửa bình phương chuẩn w cộng hệ số phạt C nhân tổng các biến bù ξᵢ, dưới ràng buộc yᵢf(xᵢ) ≥ 1 − ξᵢ với ξᵢ ≥ 0; tại nghiệm tối ưu mỗi biến bù đúng bằng hàm mất mát bản lề max(0, 1 − yᵢf(xᵢ)).",
    anatomy: [
      { sym: "\\xi_i \\ge 0", role: "Độ lấn vỉa hè", color: "amber", name: "Biến bù (Slack variable) của mẫu i", desc: "Đo bằng đơn vị lề chức năng (tính từ mốc vỉa hè $1$ lùi về vị trí $y_i f(x_i)$ của mẫu)." },
      { sym: "\\max(0, 1 - y_i f(x_i))", role: "Hinge Loss (Bản lề)", color: "red", name: "Giá trị slack nhỏ nhất ở nghiệm tối ưu", desc: "Đồ thị giống chiếc bản lề cửa: bằng $0$ phẳng lặng khi $y_i f(x_i) \\ge 1$, và dốc thẳng bậc nhất đi lên khi $y_i f(x_i) < 1$." },
      { sym: "C > 0", role: "Đơn giá tiền phạt", color: "blue", name: "Siêu tham số đánh đổi Lề rộng vs Ít lỗi", desc: "Chú ý ngược chiều với $\\lambda$ của Ridge: ở đây $C$ nhân vào phần lỗi dữ liệu $\\sum \\xi_i$, nên **$C$ nhỏ = điều chuẩn mạnh (lề rộng)**, còn **$C$ lớn = ít điều chuẩn (lề hẹp)**!" },
    ],
    simTitle: "Di chuyển điểm lấn lề qua 4 vùng ξ và chỉnh mức phạt C",
    simPrompt: "Kéo thanh Vị trí điểm ngoại lai y·f(x) từ 1.4 lùi dần qua 0.4 → 0.0 → −0.6: quan sát đoạn thước đỏ đo biến bù ξᵢ dài dần ra và đọc kỹ ô trạng thái Đúng phía / Sai phía ở mốc 0 < ξ < 1!",
    walkthrough: {
      title: "Tính tay biến bù Slack tối thiểu và Đóng góp tiền phạt C·ξ",
      setup: "Cho hệ số phạt $C = 10$. Một mẫu có nhãn thật $y_i = -1$, trong khi mặt quyết định hiện tại tính ra điểm thô $f(x_i) = w^\\top x_i + b = +0,4$.",
      steps: [
        { title: "Tính biên chức năng có dấu yᵢ·f(xᵢ)", text: "Nhân nhãn thật $-1$ với giá trị dự đoán $+0,4$ (dấu âm cho thấy mẫu này đã nhảy sang phía sai!):", calc: "$y_i f(x_i) = (-1) \\times 0,4 = -0,4 < 0$ (Phân loại **SAI**)" },
        { title: "Tính biến bù ξᵢ tối thiểu theo công thức Hinge", text: "Lấy $\\max(0,\\ 1 - (-0,4))$ — chú ý trừ cho số âm thành cộng!", calc: "$\\xi_i = \\max(0,\\ 1 - (-0,4)) = 1,4 > 1$ (khớp quy tắc: sai lớp thì $\\xi > 1$)" },
        { title: "Tính lượng phạt mẫu này cộng vào hàm mục tiêu", text: "Nhân $\\xi_i$ với đơn giá phạt $C = 10$:", calc: "Đóng góp phạt $= C \\cdot \\xi_i = 10 \\times 1,4 = 14$" },
      ],
    },
    summary: {
      dos: [
        "Thuộc lòng mốc phân biệt cực quan trọng: **Vi phạm lề là $\\xi_i > 0$**, nhưng **Phân loại sai lớp phải là $\\xi_i > 1$** (còn $0 < \\xi_i < 1$ nằm trong dải lề mà vẫn đúng lớp!).",
        "Nhớ chiều tác động của $C$: $C$ lớn → phạt lỗi gắt, lề hẹp, dễ quá khớp; $C$ nhỏ → ưu tiên lề rộng, chấp nhận vi phạm, ít quá khớp hơn.",
        "Hiểu rằng bài toán Soft-margin tương đương tối ưu không ràng buộc với hàm mất mát Hinge $\\frac{1}{2}\\|w\\|^2 + C\\sum \\max(0, 1 - y_i f(x_i))$.",
      ],
      donts: [
        "Đừng bao giờ gọi $C$ là “tốc độ học (learning rate)” — $C$ là hệ số phạt trong bản thân hàm mục tiêu!",
        "Đừng đánh đồng “mẫu có $\\xi_i > 0$” với “mẫu bị đoán sai nhãn”.",
        "Đừng quên dấu của $y_i$ khi tính $1 - y_i f(x_i)$.",
      ],
      oral: "Soft-margin SVM xử lý dữ liệu nhiễu hoặc không tách tuyến tính được bằng cách thêm biến bù ξᵢ ≥ 0 cho phép nới ràng buộc thành yᵢf(xᵢ) ≥ 1 − ξᵢ và phạt C·Σξᵢ. Ở tối ưu ξᵢ = max(0, 1 − yᵢf(xᵢ)): 0 < ξᵢ < 1 nằm trong lề nhưng đúng phía, còn ξᵢ > 1 mới bị phân loại sai; C lớn ép ít vi phạm, C nhỏ ưu tiên lề rộng.",
    },
  },

  dual: {
    intuition: {
      headline: "Bài toán Đối ngẫu & Support Vectors: Hàng nghìn mẫu nhưng chỉ vài “Cọc giữ dây” quyết định tất cả!",
      paragraphs: [
        "Bài toán SVM gốc (`Primal`) đi tìm $d$ tọa độ của vector trọng số $w$. Bằng phương pháp nhân tử Lagrange trong tối ưu lồi, các nhà toán học lật bài toán sang một góc nhìn tương đương gọi là **Bài toán Đối ngẫu (`Dual problem`)**: thay vì tìm $w$, ta gắn cho mỗi mẫu huấn luyện thứ $i$ một hệ số sức nặng **$\\alpha_i \\ge 0$** (gọi là nhân tử đối ngẫu).",
        "Khi lấy đạo hàm theo $w$ cho bằng $0$, một đẳng thức đẹp ngỡ ngàng xuất hiện: **$w = \\sum_{i=1}^N \\alpha_i y_i x_i$**! Nghĩa là vector pháp tuyến của mặt phân cách chẳng là gì khác ngoài tổng pha trộn từ chính các điểm dữ liệu huấn luyện. Thú vị hơn nữa: tất cả hàng trăm, hàng nghìn điểm nằm an toàn phía sau vỉa hè đều giải ra **$\\alpha_i = 0$ tròn trĩnh** — chúng hoàn toàn vô hình, có xóa sạch chúng đi thì mặt quyết định cũng không lệch một ly!",
        "Chỉ một nhúm rất ít những mẫu đứng sát tiền tuyến (chạm vỉa hè hoặc lấn vào vùng phạt) mới có hệ số **$\\alpha_i > 0$**. Chúng đóng vai trò như những chiếc cọc chống giữ toàn bộ dải lề nên được vinh danh là các **Vector hỗ trợ (`Support Vectors`)** — chính là nguồn gốc tên gọi của thuật toán SVM!",
      ],
    },
    visuals: [
      {
        kind: "cards",
        heading: "Đọc giá trị nhân tử αᵢ trong Soft-margin (0 ≤ αᵢ ≤ C) để biết ngay mẫu nằm ở đâu",
        items: [
          { badge: "αᵢ = 0 (Đông đảo nhất)", title: "Ngoài vỉa hè đúng phía", text: "$y_i f(x_i) > 1$: Không phải support vector, **không đóng góp gì** vào $w$ hay dự đoán!", tone: "blue" },
          { badge: "0 < αᵢ < C (Neo biên)", title: "Đứng đúng trên vỉa hè đỡ", text: "$y_i f(x_i) = 1$ (slack $\\xi_i = 0$): Là Support Vector nằm chuẩn trên biên lề $\\pm 1$, dùng để giải tìm $b$.", tone: "green" },
          { badge: "αᵢ = C (Kịch trần)", title: "Mẫu lấn vào vùng vi phạm lề", text: "$y_i f(x_i) \\le 1$ (slack $\\xi_i \\ge 0$): Là Support Vector bị chạm trần mức phạt $C$ (nằm trong lề hoặc sai phía).", tone: "amber" },
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Vector trọng số w biểu diễn thành tổng của alpha_i nhân nhãn y_i nhân mẫu x_i; bài toán đối ngẫu tìm các hệ số alpha cực đại hóa tổng các alpha_i trừ đi một nửa tổng đôi alpha_i alpha_j y_i y_j nhân tích vô hướng x_iᵀ x_j.",
    anatomy: [
      { sym: "\\alpha_1, \\dots, \\alpha_N", role: "N biến đối ngẫu", color: "blue", name: "Mỗi mẫu huấn luyện có 1 hệ số αᵢ", desc: "Chú ý số lượng biến: bài gốc có $d$ biến trong $w$ (+ bias), còn bài đối ngẫu có đúng **$N$ biến $\\alpha_i$** ứng với $N$ mẫu!" },
      { sym: "0 \\le \\alpha_i \\le C", role: "Ràng buộc hộp", color: "amber", name: "Giới hạn của αᵢ kèm điều kiện Σαᵢyᵢ = 0", desc: "Từ đạo hàm theo bias $b$ sinh ra điều kiện cân bằng lực hai lớp $\\sum_{i=1}^N \\alpha_i y_i = 0$." },
      { sym: "w = \\sum_{i: \\alpha_i > 0} \\alpha_i y_i x_i", role: "Tính thưa theo mẫu", color: "green", name: "Chỉ cộng trên tập Support Vectors", desc: "Khi dự đoán mẫu mới $x$, ta chỉ cần tính $f(x) = \\sum_{\\alpha_i > 0} \\alpha_i y_i (x_i^\\top x) + b$ trên vài mẫu có $\\alpha_i > 0$!" },
      { sym: "x_i^\\top x_j", role: "Cửa ngõ sang Kernel", color: "red", name: "Dữ liệu chỉ xuất hiện qua Tích vô hướng!", desc: "Không có chỗ nào trong bài đối ngẫu đứng lẻ $x_i$ một mình — lát nữa chỉ cần thay $x_i^\\top x_j$ bằng $K(x_i, x_j)$ là xong!" },
    ],
    simTitle: "Thử kéo dời các điểm xa (αᵢ = 0) xem đường biên SVM có nhúc nhích không?",
    simPrompt: "Kéo thanh trượt sang trái và sang phải: 4 chấm xám nằm ngoài lề di chuyển liên tục nhưng đường biên xanh ở giữa đứng yên tuyệt đối vì chỉ 2 điểm viền vàng (α > 0) mới neo giữ nó!",
    walkthrough: {
      title: "Đếm số biến đối ngẫu và Tính dự đoán từ Support Vectors",
      setup: "Bài toán phân loại có $N = 100$ mẫu, mỗi mẫu có $d = 2$ đặc trưng. Sau khi giải đối ngẫu Soft-margin với $C = 5$, chỉ có đúng $3$ mẫu có $\\alpha_i > 0$: mẫu 1 ($\\alpha_1=2, y_1=+1, x_1=[2, 1]^\\top$), mẫu 2 ($\\alpha_2=1, y_2=+1, x_2=[1, 3]^\\top$), mẫu 3 ($\\alpha_3=3, y_3=-1, x_3=[1, 1]^\\top$).",
      steps: [
        { title: "So kích thước biến gốc vs biến đối ngẫu và Kiểm tra Σαᵢyᵢ = 0", text: "Bài gốc có $2$ tọa độ $w$ (+1 bias), còn bài đối ngẫu có $N = 100$ biến $\\alpha_i$ (trong đó $97$ biến bằng $0$). Kiểm tra cân bằng:", calc: "$\\sum \\alpha_i y_i = 2(+1) + 1(+1) + 3(-1) = 3 - 3 = 0\\ \\checkmark$" },
        { title: "Tổng hợp vector w chỉ từ 3 Support Vectors (bỏ qua 97 mẫu kia!)", text: "Nhân từng $\\alpha_i y_i$ với $x_i$ rồi cộng 3 vector lại:", calc: "$w = 2\\begin{bmatrix}2\\\\1\\end{bmatrix} + 1\\begin{bmatrix}1\\\\3\\end{bmatrix} - 3\\begin{bmatrix}1\\\\1\\end{bmatrix} = \\begin{bmatrix}4+1-3\\\\2+3-3\\end{bmatrix} = \\begin{bmatrix}2\\\\2\\end{bmatrix}$" },
      ],
    },
    summary: {
      dos: [
        "Định nghĩa chuẩn xác theo nghiệm đối ngẫu: **Support Vector là những mẫu có hệ số $\\alpha_i > 0$**.",
        "Phân biệt 3 khái niệm: (1) điểm trên mặt quyết định ($f(x)=0$), (2) điểm trên mặt đỡ ($y f(x)=1$), và (3) support vector ($\\alpha_i > 0$, trong soft-margin gồm cả mẫu trên mặt đỡ lẫn mẫu vi phạm lề!).",
        "Lưu ý trường hợp suy biến hiếm gặp: khi có nhiều điểm cùng nằm thẳng hàng dư thừa trên mặt đỡ, một điểm chạm biên $y f(x)=1$ vẫn có thể nhận $\\alpha_i = 0$.",
      ],
      donts: [
        "Đừng nhầm số lượng biến $\\alpha$ bằng số chiều đặc trưng $d$ — luôn có **$N$ hệ số $\\alpha_i$ cho $N$ mẫu dữ liệu**!",
        "Đừng nghĩ mọi điểm huấn luyện đều tham gia vào công thức dự đoán của SVM (mọi điểm ngoài lề có $\\alpha_i = 0$ đều bị loại bỏ).",
        "Đừng quên ràng buộc chặn trên $\\alpha_i \\le C$ khi chuyển từ Hard-margin sang Soft-margin.",
      ],
      oral: "Chuyển SVM sang bài toán đối ngẫu gắn mỗi mẫu với nhân tử 0 ≤ αᵢ ≤ C thỏa Σαᵢyᵢ = 0 và biểu diễn w = Σαᵢyᵢxᵢ. Các mẫu ngoài lề có αᵢ = 0 không ảnh hưởng dự đoán; chỉ các support vectors (αᵢ > 0, nằm trên biên đỡ hoặc vi phạm lề) quyết định mặt phân tách, và dữ liệu chỉ xuất hiện qua tích vô hướng xᵢᵀxⱼ.",
    },
  },

  kernel: {
    intuition: {
      headline: "Kernel Trick: Nhấc dữ liệu lên không gian cao chiều rồi cắt phẳng mà không tốn công tính tọa độ mới!",
      paragraphs: [
        "Hãy nhìn một bia bắn cung trên mặt bàn phẳng 2D: hồng tâm ở giữa toàn chấm Đỏ, vòng ngoài bao quanh toàn chấm Xanh. Không một cây thước thẳng nào đặt trên mặt bàn cắt tách riêng được Đỏ với Xanh! Nhưng nếu bạn thêm một chiều thứ ba là độ cao $z = x_1^2 + x_2^2$ (khoảng cách bình phương tới tâm), đám chấm Đỏ gần tâm vẫn nằm thấp dưới đáy, còn vòng Xanh ở xa tâm bị **nhấc bổng vọt lên cao** — giờ chỉ cần đưa một tấm bìa **phẳng** cắt ngang lưng chừng là tách sạch Đỏ dưới, Xanh trên! Chiếu nhát cắt phẳng ấy xuống lại mặt bàn 2D, nó hiện ra thành một **đường biên hình tròn**!",
        "Ánh xạ nhấc dữ liệu lên không gian nhiều chiều $\\phi(x)$ hay như vậy, nhưng có một trở ngại lớn: nếu dữ liệu gốc có $100$ cột mà nâng lên bậc $5$ hay lên vô hạn chiều (như hàm mũ Gaussian), việc tính và lưu vector $\\phi(x)$ sẽ làm nổ tung bộ nhớ máy tính!",
        "May thay, ở mục Đối ngẫu vừa học, SVM **không bao giờ cần bản thân tọa độ $\\phi(x)$** mà chỉ cần con số tích vô hướng $\\langle \\phi(x), \\phi(z) \\rangle$ giữa hai mẫu! **Thủ thuật nhân (`Kernel Trick`)** dùng một công thức tính tắt cực gọn $K(x, z)$ bấm trực tiếp từ hai vector gốc $x, z$ ra ngay đáp số tích vô hướng ở không gian cao chiều kia (như nhân **RBF** $e^{-\\gamma \\|x-z\\|^2}$ tương ứng với không gian **vô hạn chiều** mà tính chỉ mất đúng một phép mũ!).",
      ],
    },
    visuals: [
      {
        kind: "flow",
        heading: "Vì sao gọi là “Thủ thuật đi đường tắt” (Kernel Trick)?",
        items: [
          { badge: "Đường vòng tốn kém", title: "Tính $\\phi(x)$ rồi nhân $\\phi(x)^\\top\\phi(z)$", text: "Có thể hàng triệu hoặc **vô hạn chiều** — tốn bộ nhớ hoặc không lưu nổi!", tone: "red" },
          { badge: "Đường tắt Kernel", title: "Tính thẳng $K(x, z)$ ở không gian gốc", text: "Ví dụ $K_{\\rm RBF}(x, z) = e^{-\\gamma\\|x-z\\|^2}$: chỉ tốn 1 phép đo khoảng cách $d$ chiều!", tone: "green" },
        ],
      },
      {
        kind: "cards",
        heading: "Hai hàm Kernel phổ biến nhất & Ý nghĩa siêu tham số γ của RBF",
        items: [
          { badge: "Kernel Tuyến tính", title: "$K(x, z) = x^\\top z$", text: "Giữ nguyên không gian gốc (biên phẳng). Rất hợp cho dữ liệu văn bản vốn đã có hàng chục nghìn chiều!", tone: "blue" },
          { badge: "Kernel RBF (Gaussian)", title: "$K(x, z) = e^{-\\gamma\\|x-z\\|^2}$", text: "Đo độ giống nhau từ $1$ (trùng khít) giảm về $0$ (ở xa). $\\gamma$ nhỏ → biên cong mượt rộng; $\\gamma$ quá lớn → co thành các ốc đảo tí hon gây quá khớp!", tone: "amber" },
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Hàm nhân K(x, z) bằng tích vô hướng giữa hai ảnh ánh xạ φ(x) và φ(z); hàm quyết định thay tích vô hướng cũ bằng tổng alpha_i y_i K(x_i, x) cộng b; riêng nhân RBF bằng e mũ trừ gamma nhân bình phương khoảng cách giữa x và z.",
    anatomy: [
      { sym: "K(x, z) = \\langle\\phi(x), \\phi(z)\\rangle", role: "Định nghĩa Kernel hợp lệ", color: "blue", name: "Tích vô hướng ngầm định (Mercer)", desc: "Muốn diễn giải được như tích vô hướng, hàm $K$ phải **đối xứng** ($K(x,z)=K(z,x)$) và tạo ma trận Gram **nửa xác định dương**." },
      { sym: "e^{-\\gamma\\|x-z\\|_2^2}", role: "Nhân RBF (Bán kính)", color: "green", name: "Độ tương đồng giảm mũ theo khoảng cách", desc: "Khi $x = z$ thì $\\|0\\|^2 = 0 \\Rightarrow K = e^0 = 1$ (tối đa); khi hai điểm xa nhau thì $K \\to 0^+$ (luôn dương!)." },
      { sym: "\\gamma > 0", role: "Độ hẹp vùng phủ sóng", color: "red", name: "Siêu tham số chiều rộng của RBF", desc: "$\\gamma$ càng **lớn**, hàm mũ tụt về $0$ càng nhanh khiến mỗi support vector chỉ ảnh hưởng một vòng bé xíu quanh nó → biên gồ ghề dễ **quá khớp**!" },
    ],
    simTitle: "Bấm nút Nhấc không gian 2D lên 3D & Co giãn vòng phủ sóng γ của nhân RBF",
    simPrompt: "Bấm nút chuyển góc nhìn từ Mặt giấy phẳng 2D (biên tròn) sang Không gian 3D φ(x) để thấy nhát dao phẳng cắt ngang chóp nón, rồi kéo thanh γ để xem vòng biên co hẹp lại ra sao.",
    walkthrough: {
      title: "Tính tay giá trị nhân RBF giữa hai điểm",
      setup: "Cho nhân RBF với tham số $\\gamma = 0,5$. Tính độ tương đồng $K_{\\text{RBF}}(x, z)$ trong hai trường hợp: (a) hai điểm trùng nhau $x = z$; và (b) hai điểm cách nhau khoảng cách Euclid $\\|x - z\\|_2 = 2$.",
      steps: [
        { title: "Trường hợp (a): Hai điểm trùng nhau ‖x − z‖₂ = 0", text: "Mọi điểm tự so với chính nó trong nhân RBF luôn đạt độ tương đồng tuyệt đối bằng $1$:", calc: "$K_{\\text{RBF}}(x, x) = e^{-0,5 \\times 0^2} = e^0 = 1$" },
        { title: "Trường hợp (b): Khoảng cách ‖x − z‖₂ = 2 (nhớ BÌNH PHƯƠNG khoảng cách!)", text: "Cẩn thận bẫy quên bình phương: khoảng cách bằng $2$ thì bình phương khoảng cách $\\|x - z\\|_2^2 = 2^2 = 4$:", calc: "$K_{\\text{RBF}}(x, z) = e^{-0,5 \\times 2^2} = e^{-2} \\approx 0,1353$" },
      ],
    },
    summary: {
      dos: [
        "Bắt buộc **chuẩn hóa thang đo các đặc trưng** (fit scaler trên tập train) trước khi dùng nhân RBF vì $\\|x - z\\|_2^2$ cực kỳ nhạy với đơn vị đo của từng cột.",
        "Dò đồng thời cặp hai siêu tham số $(C, \\gamma)$ bằng kiểm định chéo trên tập validation.",
        "Nhớ bản chất của Kernel Trick: tính tích vô hướng trong không gian đặc trưng $\\phi$ **mà không bao giờ cần tính hay lưu tọa độ vector $\\phi(x)$ tường minh**.",
      ],
      donts: [
        "Đừng quên bình phương khoảng cách $\\|x - z\\|_2^2$ trên số mũ của nhân RBF.",
        "Đừng nghĩ dùng Kernel phi tuyến sẽ tự động xóa sạch nhiễu hoặc miễn nhiễm với quá khớp — chọn $\\gamma$ lớn và $C$ lớn có thể học thuộc lòng $100\\%$ nhiễu!",
        "Đừng mặc định RBF lúc nào cũng thắng Linear Kernel (trên dữ liệu văn bản rất nhiều chiều, Linear SVM thường vừa nhanh vừa chính xác hơn — như thí nghiệm ở Chương 8).",
      ],
      oral: "Trong đối ngẫu SVM dữ liệu chỉ xuất hiện qua tích vô hướng, nên Kernel trick thay xᵢᵀx bằng hàm nhân nửa xác định dương K(xᵢ, x) = ⟨φ(xᵢ), φ(x)⟩ để tạo biên phi tuyến ở không gian gốc mà không cần tính φ tường minh. Nhân RBF e^(−γ‖x−z‖²) giảm theo bình phương khoảng cách, với γ lớn làm hẹp vùng ảnh hưởng dễ gây quá khớp.",
    },
  },

  kmeans: {
    intuition: {
      headline: "K-Means: Trò chơi hai nhịp “Nhận về trạm gần nhất – Dời trạm ra chính giữa”",
      paragraphs: [
        "Từ Chương 6 ta bước sang thế giới **Học không giám sát**: bảng dữ liệu hoàn toàn không có cột nhãn đáp án $y$, máy phải tự nhìn tọa độ các điểm $x_i$ để gom những điểm gần giống nhau vào thành **$K$ cụm** (`clusters`), với con số $K$ do người dùng chọn trước.",
        "Thuật toán **K-means** hoạt động bằng sự phối hợp nhịp nhàng của đúng 2 bước lặp đi lặp lại: **Bước 1 (Gán điểm)** — giữ đứng yên $K$ tâm cụm $\\mu_1, \\dots, \\mu_K$, từng điểm dữ liệu cầm thước đo khoảng cách tới cả $K$ tâm rồi xin gia nhập vào tâm nào gần mình nhất. **Bước 2 (Cập nhật tâm)** — sau khi các cụm đã chốt danh sách thành viên mới, mỗi tâm cụm tự dời vị trí về đúng **trung bình cộng tọa độ** (trọng tâm) của các thành viên trong cụm mình!",
        "Cứ nhảy qua nhảy lại 2 bước ấy, tổng bình phương khoảng cách từ mọi điểm tới tâm của nó (gọi là **WCSS** hay **`inertia`** trong `scikit-learn`) giảm xuống sau mỗi nhịp cho tới khi danh sách thành viên không ai đổi cụm nữa thì dừng! Vì bước 2 lấy trung bình cộng tọa độ, tâm $\\mu_k$ của K-means là một điểm lơ lửng chính giữa đám mây (không bắt buộc phải trùng với một mẫu có thật), và cũng vì bình phương khoảng cách nên nó rất sợ điểm ngoại lai kéo lệch tâm.",
      ],
    },
    visuals: [
      {
        kind: "flow",
        heading: "Vòng lặp 2 pha xen kẽ của thuật toán K-means (Lloyd)",
        items: [
          { badge: "Khởi đầu", title: "Chọn trước số cụm $K$ & $K$ tâm đầu", text: "Chuẩn hóa thang đo các cột dữ liệu trước khi đo khoảng cách!", tone: "amber" },
          { badge: "Pha 1: Gán cụm", title: "$c_i = \\arg\\min_k \\|x_i - \\mu_k\\|_2^2$", text: "Giữ tâm cố định, tính $N \\times K$ khoảng cách $d$ chiều để chọn tâm gần nhất.", tone: "blue" },
          { badge: "Pha 2: Dời tâm", title: "$\\mu_k = \\frac{1}{n_k}\\sum_{c_i=k} x_i$", text: "Giữ nhãn cụm cố định, dời từng tâm về trung bình cộng của cụm (làm đạo hàm $= 0$).", tone: "green" },
        ],
      },
      {
        kind: "cards",
        heading: "Đổi thước đo khoảng cách thì “Tâm đại diện tối ưu” đổi theo thế nào?",
        items: [
          { badge: "K-means (Bình phương Euclid)", title: "Tâm = Trung bình cộng (Mean)", text: "Nhạy với ngoại lai và tâm không cần là một điểm dữ liệu thực.", tone: "blue" },
          { badge: "K-medians (Manhattan L1)", title: "Tâm = Trung vị từng tọa độ", text: "Tối thiểu tổng $|x_{ij} - \\mu_{kj}|$, bền vững hơn nhiều trước điểm ngoại lai.", tone: "green" },
          { badge: "K-medoids (Mẫu thực tế)", title: "Tâm = Một mẫu có thật trong tập", text: "Bắt buộc chọn 1 bản ghi thật làm đại diện, dùng được cho mọi hàm khoảng cách bất kỳ.", tone: "amber" },
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Hàm mục tiêu J (WCSS) bằng tổng qua K cụm của tổng bình phương khoảng cách Euclid từ từng điểm xᵢ trong cụm k tới tâm μ_k; nhãn cᵢ chọn cụm có tâm gần nhất, và tâm μ_k mới bằng tổng các điểm thuộc cụm k chia số lượng mẫu n_k của cụm đó.",
    anatomy: [
      { sym: "N,\\ d,\\ K", role: "Ba kích thước riêng biệt", color: "blue", name: "Số mẫu · Số chiều · Số cụm", desc: "Một lượt gán cụm phải đo từ $N$ mẫu tới $K$ tâm, mỗi phép đo cộng qua $d$ tọa độ nên chi phí thời gian là **$O(NKd)$**!" },
      { sym: "J = \\text{WCSS (Inertia)}", role: "Độ loãng nội cụm", color: "red", name: "Within-Cluster Sum of Squares", desc: "Tổng **bình phương** khoảng cách tới tâm đã gán (chú ý có bình phương $\\|\\cdot\\|_2^2$, không khai căn!)." },
      { sym: "\\mu_k = \\frac{1}{n_k}\\sum x_i", role: "Nghiệm đạo hàm = 0", color: "green", name: "Vector trung bình theo từng tọa độ", desc: "Đạo hàm của $\\sum \\|x_i - \\mu\\|_2^2$ theo $\\mu$ bằng $2\\sum(\\mu - x_i) = 0 \\Rightarrow \\mu$ bắt buộc là trung bình cộng!" },
    ],
    simTitle: "Bấm từng nhịp xem K-means nối dây Gán điểm và trượt Tâm về trung bình",
    simPrompt: "Bấm nút Bước tiếp nhiều lần liên tiếp: nhịp lẻ nối dây màu từ 6 điểm về ô vuông tâm gần nhất, nhịp chẵn trượt 2 ô vuông tâm về đúng trọng tâm từng nhóm làm WCSS sụt giảm ngay!",
    walkthrough: {
      title: "Tính tay Tâm cụm và WCSS (Inertia) trong 30 giây",
      setup: "Cho $4$ điểm một chiều $\{0, 2, 8, 10\}$ chia làm $K = 2$ cụm: Cụm 1 gồm $\{0, 2\}$ và Cụm 2 gồm $\{8, 10\}$. Tính hai tâm cụm tối ưu và giá trị WCSS (`inertia`).",
      steps: [
        { title: "Cập nhật tâm từng cụm bằng trung bình cộng", text: "Lấy tổng chia số phần tử trong từng cụm:", calc: "$\\mu_1 = \\frac{0 + 2}{2} = 1; \\qquad \\mu_2 = \\frac{8 + 10}{2} = 9$" },
        { title: "Kiểm tra lại bước gán điểm (đã ổn định chưa?)", text: "$0$ và $2$ đều gần tâm $1$ hơn tâm $9$; $8$ và $10$ đều gần tâm $9$ hơn tâm $1$ → Phân hoạch đã hội tụ ổn định!", calc: "Không điểm nào đổi cụm $\\checkmark$" },
        { title: "Cộng tổng BÌNH PHƯƠNG khoảng cách để ra WCSS", text: "Mỗi điểm cách tâm của nó đúng $1$ đơn vị ($|0-1|=1, |2-1|=1, |8-9|=1, |10-9|=1$):", calc: "$\\mathrm{WCSS} = 1^2 + 1^2 + 1^2 + 1^2 = 4$" },
      ],
    },
    summary: {
      dos: [
        "Ghi nhớ trong `scikit-learn`, thuộc tính `kmeans.inertia_` chính là **WCSS** (tổng bình phương khoảng cách tới tâm cụm).",
        "Luôn cân nhắc **chuẩn hóa thang đo** trước khi chạy K-means: đổi cột thu nhập từ triệu đồng sang đồng sẽ nhân bình phương khoảng cách trục đó lên $10^{12}$ lần, nuốt chửng mọi cột khác!",
        "Tách bạch 3 con số $N$ (số hàng dữ liệu), $d$ (số cột đặc trưng — tâm $\\mu_k$ cũng có $d$ tọa độ!) và $K$ (số tâm cụm).",
      ],
      donts: [
        "Đừng quên bình phương khoảng cách khi cộng WCSS (ví dụ khoảng cách bằng $3$ thì đóng góp vào WCSS là $9$, không phải $3$!).",
        "Đừng tưởng tâm $\\mu_k$ của K-means phải là một mẫu nằm trong bảng dữ liệu gốc (đó là K-medoids).",
        "Đừng bỏ quên quy tắc xử lý trường hợp hiếm khi một cụm bị rỗng ($n_k = 0$, không chia được cho $0$).",
      ],
      oral: "K-means phân hoạch dữ liệu không nhãn thành K cụm nhằm giảm WCSS (inertia) bằng hai bước xen kẽ: gán mỗi điểm về tâm Euclid gần nhất với chi phí O(NKd) và cập nhật mỗi tâm bằng trung bình các điểm trong cụm. Thuật toán phụ thuộc thang đo đặc trưng và nhạy với ngoại lai.",
    },
  },

  "hoi-tu": {
    intuition: {
      headline: "Vì sao K-means luôn dừng nhưng dễ kẹt nghiệm xấu? Cách cứu bằng K-means++ và Khuỷu tay Elbow",
      paragraphs: [
        "Có hai câu hỏi phỏng vấn K-means kinh điển: **“Thuật toán có chắc chắn dừng không, hay chạy lặp mãi?”** và **“Dừng rồi thì đó có chắc là cách chia tốt nhất toàn cục không?”**. Câu trả lời lần lượt là **CÓ chắc chắn dừng**, nhưng **KHÔNG chắc là tối ưu toàn cục**! Bởi vì số cách chia $N$ điểm vào $K$ rổ là một con số hữu hạn, mà mỗi bước Gán điểm hay Dời tâm đều chỉ làm WCSS giảm đi (hoặc giữ nguyên), nên với quy tắc phá hòa nhất quán nó bắt buộc phải dừng; song nếu lúc đầu lỡ gieo $K$ tâm chụm vào một góc xấu, nó sẽ mắc kẹt ở một **cực tiểu địa phương** dở tệ!",
        "Để không gieo tâm đầu mù quáng, thuật toán khởi tạo **K-means++** (mặc định trong mọi thư viện hiện đại) dùng chiến thuật rải trạm cực thông minh: chọn tâm thứ nhất hoàn toàn ngẫu nhiên, sau đó đo khoảng cách từ mỗi điểm còn lại tới cái tâm gần nó nhất gọi là $D(x)$, rồi bốc thăm tâm tiếp theo với xác suất **tỷ lệ thuận với bình phương khoảng cách $D(x)^2$** — ai đứng càng xa các tâm cũ càng có cơ hội cao gấp bội được chọn làm tâm mới!",
        "Còn làm sao biết nên chọn mấy cụm $K$? Bạn không thể chọn $K$ làm WCSS nhỏ nhất được (vì nếu cho $K = N$, mỗi điểm tự ôm 1 tâm riêng thì $\\text{WCSS} = 0$ tuyệt đối nhưng vô nghĩa!). Thay vào đó, phương pháp **Elbow (Khuỷu tay)** vẽ đồ thị WCSS theo $K = 1, 2, 3, \\dots$ và chọn ngay chỗ khớp gập khuỷu tay — nơi mà việc đẻ thêm cụm mới bắt đầu giảm WCSS chẳng đáng bao nhiêu nữa.",
      ],
    },
    visuals: [
      {
        kind: "cards",
        heading: "Ba giới hạn cốt lõi của thuật toán K-means (Lloyd) bạn cần nắm vững",
        items: [
          { badge: "Nhạy tâm khởi đầu", title: "Dễ kẹt cực tiểu địa phương", text: "Giải pháp: dùng khởi tạo **K-means++** ($P \\propto D(x)^2$) kết hợp chạy lặp `n_init` nhiều lần rồi lấy lần có WCSS thấp nhất.", tone: "blue" },
          { badge: "Phải chọn K trước", title: "WCSS luôn giảm khi tăng K", text: "Không được chọn $K$ theo WCSS nhỏ nhất đơn thuần! Phải tìm điểm gập **Elbow** (hoặc Silhouette / kiến thức nghiệp vụ).", tone: "amber" },
          { badge: "Chỉ tách miền Lồi", title: "Miền Voronoi vách thẳng", text: "Ranh giới giữa các tâm là các đường trung trực phẳng (đa diện lồi), nên **bó tay trước 2 vòng tròn đồng tâm** hay hình trăng khuyết!", tone: "red" },
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Trong khởi tạo K-means++, xác suất điểm xᵢ được chọn làm tâm cụm kế tiếp bằng bình phương khoảng cách từ xᵢ tới tâm gần nhất hiện có, chia cho tổng bình phương khoảng cách ấy trên toàn bộ các điểm.",
    anatomy: [
      { sym: "D(x_i)", role: "Khoảng cách ngắn nhất", color: "blue", name: "Khoảng cách từ xᵢ tới tâm GẦN NHẤT đã chọn", desc: "Nếu đã có 2 tâm $\\mu_1, \\mu_2$ thì $D(x_i) = \\min(\\|x_i - \\mu_1\\|_2, \\|x_i - \\mu_2\\|_2)$. Điểm nằm trùng tâm cũ có $D = 0$ nên xác suất bị bốc lặp lại bằng $0$!" },
      { sym: "D(x_i)^2", role: "Trọng số bốc thăm", color: "green", name: "Bình phương khoảng cách ưu tiên vùng xa", desc: "Nhớ là bốc thăm **ngẫu nhiên có trọng số** $D(x)^2$, chứ KHÔNG phải máy móc luôn lấy điểm xa nhất tuyệt đối (để tránh vớ phải 1 điểm nhiễu ngoại lai cực xa!)." },
      { sym: "\\sum_j D(x_j)^2", role: "Mẫu số chuẩn hóa", color: "amber", name: "Tổng bình phương khoảng cách mọi ứng viên", desc: "Giúp các xác suất cộng lại đúng bằng $1$ ($100\\%$). Nếu gặp cụm rỗng lúc đang chạy, cũng hay lấy điểm có sai số lớn để tái khởi tạo tâm." },
    ],
    simTitle: "Thử kéo khoảng cách ứng viên xem xác suất trúng tâm K-means++ tăng theo bình phương",
    simPrompt: "Điểm A cách tâm đầu 1 đơn vị. Hãy kéo khoảng cách của điểm B từ 1 lên 3 rồi lên 6: xem tỷ lệ cơ hội được chọn làm tâm mới của B vọt lên 90% rồi 97.3% nhờ bình phương D(x)²!",
    walkthrough: {
      title: "Tính tay xác suất chọn tâm mới của K-means++",
      setup: "Đã chọn được tâm đầu tiên $\\mu_1$. Xét tập còn hai ứng viên: điểm $A$ cách $\\mu_1$ một đoạn $D(A) = 1$, điểm $B$ cách $\\mu_1$ một đoạn $D(B) = 3$ (các điểm trùng $\\mu_1$ có $D = 0$). Tính xác suất mỗi điểm được chọn làm tâm $\\mu_2$.",
      steps: [
        { title: "Bình phương khoảng cách đến tâm gần nhất của từng ứng viên", text: "Nhớ phải bình phương $D(x)^2$ trước khi tính tỷ lệ:", calc: "$D(A)^2 = 1^2 = 1; \\qquad D(B)^2 = 3^2 = 9$" },
        { title: "Chia cho tổng bình phương để ra xác suất", text: "Tổng mẫu số là $1 + 9 = 10$:", calc: "$P(A) = \\frac{1}{10} = 0,10\\ (10\\%); \\qquad P(B) = \\frac{9}{10} = 0,90\\ (90\\%)$" },
      ],
    },
    summary: {
      dos: [
        "Nhớ chính xác công thức K-means++ dùng **bình phương** khoảng cách $D(x)^2$, và nó là bước chọn ngẫu nhiên có xác suất chứ không bảo đảm 100% đạt cực tiểu toàn cục.",
        "Hiểu mối liên hệ mở rộng: K-means có thể xem là trường hợp gán nhãn cứng (`hard assignment`) của mô hình hỗn hợp Gaussian (`GMM` giải bằng `EM`) khi mọi cụm có phương sai hình cầu bằng nhau tiến về nhỏ.",
        "Nhớ rằng giá trị WCSS tối ưu toàn cục không bao giờ tăng khi tăng số cụm $K$ (nhưng hai lần chạy ngẫu nhiên đơn lẻ bị kẹt cục bộ thì vẫn có thể lệch nhẹ).",
      ],
      donts: [
        "Đừng trả lời “K-means++ luôn chọn cứng điểm có khoảng cách lớn nhất làm tâm tiếp theo” (câu bẫy cực phổ biến — nó chọn **ngẫu nhiên theo phân phối xác suất tỷ lệ với $D(x)^2$**!).",
        "Đừng chọn $K$ chỉ bằng cách tìm giá trị làm WCSS nhỏ nhất (sẽ dẫn tới $K = N$, $\\text{WCSS} = 0$).",
        "Đừng áp K-means nguyên bản cho dữ liệu có cụm phi lồi như hai vành khuyên lồng nhau (hãy dùng DBSCAN hoặc Spectral Clustering).",
      ],
      oral: "Mỗi bước của thuật toán Lloyd không làm tăng WCSS trên tập phân hoạch hữu hạn nên hội tụ về một nghiệm ổn định địa phương phụ thuộc khởi tạo. K-means++ chọn tâm mới với xác suất tỷ lệ D(x)² để trải rộng tâm đầu, dùng Elbow để chọn K, nhưng do tạo miền Voronoi lồi nên khó tách các cụm phi lồi.",
    },
  },

  dbscan: {
    intuition: {
      headline: "DBSCAN: Gom cụm theo mật độ đông đúc như tìm thành phố trên bản đồ đèn đêm",
      paragraphs: [
        "Nếu K-means bắt bạn phải đoán mò số cụm $K$ ngay từ đầu, ép mọi cụm phải tròn trịa (lồi) và bắt **mọi điểm ngoại lai lẻ loi** cũng phải miễn cưỡng chui vào một cụm nào đó, thì **DBSCAN** (`Density-Based Spatial Clustering of Applications with Noise`) tháo gỡ trọn vẹn cả 3 nỗi khổ ấy cùng một lúc!",
        "Ý tưởng của DBSCAN giống hệt cách bạn khoanh vùng các khu dân cư: bạn cầm một chiếc vòng tròn bán kính **$\\varepsilon$** (`eps`) đi quét quanh từng ngôi nhà và đếm xem trong vòng tròn ấy (tính luôn cả ngôi nhà đang đứng) có đạt tối thiểu **`minPts`** ngôi nhà hay không. Dựa vào phép đếm đơn giản đó, toàn bộ bản đồ tự phân thành **3 hạng công dân**:",
        "1) **Điểm Lõi (`Core point`)**: Trong vòng bán kính $\\varepsilon$ có đủ từ `minPts` điểm trở lên — đây là khu trung tâm sầm uất, có quyền mở một cụm mới và **lan truyền mở rộng cụm** sang các hàng xóm quanh nó! 2) **Điểm Biên (`Border point`)**: Bản thân vòng tròn của nó chưa đủ `minPts` (vùng ven ngoại ô thưa người), nhưng nó nằm ké trong vòng $\\varepsilon$ của một Điểm Lõi nên vẫn được thu nhận làm thành viên rìa của cụm đó (**nhưng không được quyền làm cầu lan tiếp!**). 3) **Điểm Nhiễu (`Noise / Outlier`)**: Chẳng đủ đông làm Lõi mà cũng chẳng đứng gần Lõi nào — được đánh dấu riêng là nhiễu (thường gán nhãn `-1`)!",
      ],
    },
    visuals: [
      {
        kind: "cards",
        heading: "Ba vai trò điểm trong DBSCAN (Quy ước đếm cả chính điểm x trong N_ε(x))",
        items: [
          { badge: "1. Điểm Lõi (Core)", title: "$|N_\\varepsilon(x)| \\ge \\mathrm{minPts}$", text: "Đủ mật độ đông đúc. Là hạt nhân khởi tạo cụm và là **loại duy nhất được dùng làm cầu nối mở rộng cụm**!", tone: "green" },
          { badge: "2. Điểm Biên (Border)", title: "Chưa đủ minPts nhưng kề Lõi", text: "Thuộc cụm của Lõi kề nó, song không lan tiếp được (nên nếu kề 2 cụm khác nhau có thể phụ thuộc thứ tự duyệt!).", tone: "amber" },
          { badge: "3. Điểm Nhiễu (Noise)", title: "Đứng cô độc ngoài mọi Lõi", text: "Tự động tách riêng ra ngoài không ép gán bừa vào cụm nào — ưu điểm lớn so với K-means!", tone: "red" },
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Lân cận đóng bán kính epsilon của x gồm mọi điểm z có khoảng cách tới x nhỏ hơn hoặc bằng epsilon; điểm x được gọi là điểm lõi khi và chỉ khi số lượng điểm trong lân cận đó lớn hơn hoặc bằng ngưỡng minPts.",
    anatomy: [
      { sym: "d(x, z) \\le \\varepsilon", role: "Vòng bán kính quét", color: "blue", name: "Lân cận đóng (có dấu bằng ≤)", desc: "Vì $d(x, x) = 0 \\le \\varepsilon$, chính điểm $x$ luôn nằm trong $N_\\varepsilon(x)$ của nó ($|N_\\varepsilon(x)| \\ge 1$). $\\varepsilon$ quá nhỏ làm hầu hết bị coi là nhiễu; $\\varepsilon$ quá lớn làm các cụm dính chùm thành 1 cụm!" },
      { sym: "\\mathrm{minPts}", role: "Ngưỡng mật độ tối thiểu", color: "green", name: "Số điểm cần có để thành Lõi", desc: "Nếu giữ cố định $\\varepsilon$ mà **tăng `minPts`**, tiêu chuẩn lên Lõi khắt khe hơn nên số lượng điểm Lõi chỉ có thể **giảm hoặc giữ nguyên** (không bao giờ tăng!)." },
      { sym: "\\text{Liên thông mật độ}", role: "Định nghĩa Cụm", color: "amber", name: "Nối qua chuỗi các Điểm Lõi", desc: "Hai điểm biên của hai nhóm dù đứng sát nhau trong bán kính $\\varepsilon$ cũng **không tự nối hai cụm lại được** nếu không có điểm Lõi làm cầu!" },
    ],
    simTitle: "Quét radar bán kính ε và chỉnh minPts để phân loại Lõi – Biên – Nhiễu",
    simPrompt: "Kéo thử Bán kính quét ε nhỏ xuống 25 (tất cả biến thành Nhiễu!) rồi kéo lớn lên 48 và 75: quan sát điểm thứ 4 chuyển từ Nhiễu sang Biên rồi thành Lõi trong khi điểm thứ 5 ở tít xa vẫn bị cô lập là Nhiễu.",
    walkthrough: {
      title: "Tính tay tìm Điểm Lõi, Điểm Biên, Nhiễu và Số cụm trên trục số",
      setup: "Cho $7$ điểm một chiều $\{1, 2, 3, 10, 11, 12, 50\}$ với khoảng cách $|x - z|$, bán kính $\\varepsilon = 1$ và ngưỡng $\\mathrm{minPts} = 3$ (đếm cả chính điểm đang xét).",
      steps: [
        { title: "Đếm kích thước lân cận |N₁(x)| cho từng điểm", text: "Xét khoảng $[x - 1,\\ x + 1]$: điểm $2$ chứa $\{1, 2, 3\}$ ($3$ điểm); điểm $11$ chứa $\{10, 11, 12\}$ ($3$ điểm); các điểm $1, 3, 10, 12$ mỗi điểm chứa $2$ điểm; riêng điểm $50$ chỉ có $\{50\}$ ($1$ điểm):", calc: "Đủ $\\ge 3$ điểm $\\Rightarrow$ **Điểm Lõi**: $2$ và $11$" },
        { title: "Xác định Điểm Biên và Điểm Nhiễu", text: "Các điểm $1, 3$ nằm trong vòng $\\varepsilon=1$ của lõi $2$; các điểm $10, 12$ nằm trong vòng của lõi $11$. Điểm $50$ không chạm lõi nào:", calc: "**Điểm Biên**: $1, 3, 10, 12$; $\\qquad$ **Điểm Nhiễu**: $50$" },
        { title: "Kết luận các cụm phát sinh tự nhiên từ dữ liệu", text: "Lõi $2$ gom $\{1, 2, 3\}$, lõi $11$ gom $\{10, 11, 12\}$ (cách nhau xa $> 1$ nên tách rời):", calc: "Thu được **2 cụm** $\{1, 2, 3\}$, $\{10, 11, 12\}$ và **1 điểm nhiễu** $\{50\}$" },
      ],
    },
    summary: {
      dos: [
        "Thuộc đúng tên viết tắt tiếng Anh rất hay hỏi trắc nghiệm: **Density-Based Spatial Clustering of Applications with Noise**.",
        "Luôn kiểm tra và nêu rõ quy ước có đếm chính điểm $x$ trong $N_\\varepsilon(x)$ hay không (chuẩn định nghĩa toán và `scikit-learn` là **CÓ đếm chính nó**!).",
        "Nhớ 3 thế mạnh lớn của DBSCAN: **không cần ấn định số cụm $K$ trước**, tìm được **cụm hình thù cong phi lồi bất kỳ**, và **tách riêng được nhiễu**.",
      ],
      donts: [
        "Đừng dùng Điểm Biên làm bàn đạp mở rộng cụm tiếp — chỉ Điểm Lõi mới được quyền mở rộng lân cận!",
        "Đừng quên nhược điểm của DBSCAN: một cặp $(\\varepsilon, \\mathrm{minPts})$ chung rất khó xử lý tốt bảng dữ liệu có **các cụm chênh lệch mật độ quá lớn** (một cụm siêu đặc nằm cạnh một cụm siêu thưa).",
        "Đừng nghĩ nhãn của điểm biên kề đồng thời hai cụm khác nhau luôn bất biến — nó có thể thuộc cụm nào duyệt tới trước.",
      ],
      oral: "DBSCAN (Density-Based Spatial Clustering of Applications with Noise) dùng bán kính ε và ngưỡng minPts để chia dữ liệu thành điểm lõi (|N_ε(x)| ≥ minPts), điểm biên (kề lõi) và điểm nhiễu. Cụm được mở rộng nối tiếp chỉ từ các điểm lõi nên tự xác định số cụm, bắt được hình dạng phi lồi và lọc nhiễu, nhưng khó chọn chung một ε khi mật độ các cụm quá khác biệt.",
    },
  },

  "pca-co-so": {
    intuition: {
      headline: "Bước 1 của PCA: Dời tâm đám mây về gốc (0, 0) & Đo độ co giãn chung bằng Hiệp phương sai",
      paragraphs: [
        "Hãy tưởng tượng một bảng dữ liệu nhà đất có cả cột `Diện tích tính bằng m²` và cột `Diện tích tính bằng feet vuông` (gấp khoảng $10,76$ lần $\\text{m}^2$): nhìn trên biểu đồ 2D, toàn bộ các ngôi nhà nằm xếp thành một vệt chéo mảnh dẻ gần như thẳng tắp — nghĩa là tuy bảng có $2$ cột nhưng lượng thông tin thực chất chỉ nằm dọc theo **1 hướng trục chéo duy nhất**! **Phân tích thành phần chính (`PCA`)** ra đời để tìm hệ trục vuông góc mới gọn hơn mô tả đúng hướng trải dài đó.",
        "Để xoay trục đúng tâm đám mây dữ liệu, thao tác bắt buộc số 1 là **Định tâm (`Centering`)**: tính điểm trung bình cộng $\\mu$ của toàn bộ các mẫu, rồi lấy từng mẫu trừ đi $\\mu$ để kéo đám mây trượt về nằm cân đối ngay quanh gốc tọa độ $(0, 0)$. Nếu quên trừ $\\mu$ mà tìm trục ngay, chiếc trục đầu tiên sẽ chĩa thẳng từ gốc tọa độ tới tâm đám mây ở đằng xa chứ chẳng đo được hướng biến thiên nội tại nào cả!",
        "Sau khi đã định tâm thành $\\hat X$, bước số 2 là lập bảng tổng kết hình dáng đám mây gọi là **Ma trận Hiệp phương sai (`Covariance Matrix`)** $S$ kích thước $d \\times d$: các con số nằm trên **đường chéo chính** đo độ phình to (phương sai) của riêng từng chiều, còn các con số **ngoài đường chéo** đo xem từng cặp hai chiều có nghiêng chéo đi lên cùng nhau (dương), đi ngược nhau (âm) hay nằm ngang dọc không tương quan tuyến tính ($0$)!",
      ],
    },
    visuals: [
      {
        kind: "flow",
        heading: "Quy trình chuẩn bị dữ liệu trước khi tìm trục chính PCA",
        items: [
          { badge: "1. Tính tâm μ", title: "$\\mu = \\frac{1}{N}\\sum_{i=1}^N x_i$", text: "Chỉ tính $\\mu$ trên **tập Train** và cất giữ lại!", tone: "blue" },
          { badge: "2. Định tâm X̂", title: "$\\hat x_i = x_i - \\mu$", text: "Dịch đám điểm về có trung bình bằng $0$ ở mọi chiều.", tone: "amber" },
          { badge: "3. Hiệp phương sai S", title: "$S = \\frac{1}{N}\\hat X\\hat X^\\top$ (mẫu theo cột)", text: "Ma trận vuông đối xứng $d \\times d$ tóm tắt toàn bộ độ phân tán.", tone: "green" },
        ],
      },
      {
        kind: "table",
        heading: "Cảnh giác cao độ với 2 quy ước xếp bảng X (Theo Cột trong Slide vs Theo Hàng trong Code!)",
        headers: ["Quy ước xếp dữ liệu", "Kích thước $\\hat X$", "Công thức tính $S$ (ra đúng cỡ $d \\times d$)", "Nơi sử dụng"],
        rows: [
          ["Mỗi mẫu là **1 CỘT**", "$d \\times N$", "$S = \\frac{1}{N}\\hat X \\hat X^\\top$ $\\quad [(d\\times N)(N\\times d)]$", "**Slide bài giảng Chương 6**"],
          ["Mỗi mẫu là **1 HÀNG**", "$N \\times d$", "$S = \\frac{1}{N}\\hat X^\\top \\hat X$ $\\quad [(d\\times N)(N\\times d)]$", "**Python / NumPy / scikit-learn**"],
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Vector trung bình mu bằng tổng N mẫu chia N; ma trận định tâm X-mũ xếp các cột độ lệch (xᵢ − mu); và ma trận hiệp phương sai S bằng 1/N nhân X-mũ với chuyển vị của X-mũ.",
    anatomy: [
      { sym: "U^\\top U = I", role: "Hệ cơ sở trực chuẩn", color: "blue", name: "Các cột trục đôi một vuông góc, độ dài 1", desc: "Với cơ sở trực chuẩn đầy đủ $U$, tìm tọa độ mới chỉ cần nhân chuyển vị $z = U^\\top x$ (không tốn công nghịch đảo!) và khôi phục lại đúng $x = U U^\\top x$." },
      { sym: "S_{jj} \\ge 0", role: "Phần tử đường chéo", color: "green", name: "Phương sai của chiều đặc trưng thứ j", desc: "Luôn không âm; đo mức độ trải rộng riêng của trục tọa độ gốc thứ $j$." },
      { sym: "S_{jk} = S_{kj}", role: "Phần tử ngoài đường chéo", color: "amber", name: "Hiệp phương sai giữa chiều j và chiều k", desc: "Ma trận $S$ luôn **đối xứng**! Chú ý $S_{jk} = 0$ chỉ khẳng định hai biến **không tương quan tuyến tính** (chứ chưa chắc độc lập phi tuyến, ví dụ $y = x^2$ trên miền đối xứng)." },
      { sym: "\\frac{1}{N}\\ \\text{vs}\\ \\frac{1}{N-1}", role: "Quy ước mẫu số", color: "red", name: "Phương sai tổng thể vs Phương sai mẫu hiệu chỉnh", desc: "Đổi từ $1/N$ sang $1/(N-1)$ chỉ nhân mọi trị riêng lên $\\frac{N}{N-1}$ lần chứ **không hề làm đổi các hướng trục riêng PCA**!" },
    ],
    simTitle: "Trực quan thao tác Định tâm (trừ μ) và hình dáng đám mây theo Hiệp phương sai",
    simPrompt: "Bấm nút Định tâm ở trên để xem cả đám điểm trượt về bao quanh đúng gốc tọa độ (0, 0), sau đó kéo thanh Độ đồng biến từ −1.0 qua 0.0 tới +1.0 để xem góc nghiêng của đám mây thay đổi S₁₂ ra sao.",
    walkthrough: {
      title: "Tính tay Định tâm và Ma trận hiệp phương sai S cỡ 2×2",
      setup: "Cho $N = 2$ mẫu dữ liệu hai chiều viết dưới dạng vector cột: $x_1 = \\begin{bmatrix}1\\\\2\\end{bmatrix}$ và $x_2 = \\begin{bmatrix}3\\\\4\\end{bmatrix}$. Tính $\\mu$, $\\hat X$ và ma trận $S$ theo quy ước $1/N$ của slide.",
      steps: [
        { title: "Tính vector trung bình μ", text: "Cộng hai mẫu rồi chia đôi theo từng tọa độ:", calc: "$\\mu = \\frac{1}{2}\\left(\\begin{bmatrix}1\\\\2\\end{bmatrix} + \\begin{bmatrix}3\\\\4\\end{bmatrix}\\right) = \\begin{bmatrix}2\\\\3\\end{bmatrix}$" },
        { title: "Trừ μ khỏi từng mẫu để lập ma trận định tâm X̂ (2×2 theo cột)", text: "$x_1 - \\mu = [-1, -1]^\\top$ và $x_2 - \\mu = [1, 1]^\\top$ (kiểm tra tổng các cột độ lệch luôn bằng vector $0$!):", calc: "$\\hat X = \\begin{bmatrix}-1 & 1\\\\-1 & 1\\end{bmatrix}$" },
        { title: "Tính ma trận hiệp phương sai S = (1/N) X̂ X̂ᵀ", text: "Nhân $\\hat X$ với chuyển vị của nó rồi chia cho $N = 2$:", calc: "$S = \\frac{1}{2}\\begin{bmatrix}-1 & 1\\\\-1 & 1\\end{bmatrix}\\begin{bmatrix}-1 & -1\\\\1 & 1\\end{bmatrix} = \\frac{1}{2}\\begin{bmatrix}2 & 2\\\\2 & 2\\end{bmatrix} = \\begin{bmatrix}1 & 1\\\\1 & 1\\end{bmatrix}$" },
      ],
    },
    summary: {
      dos: [
        "Luôn nhớ $S$ phải có kích thước **$(d \\times d)$** (số đặc trưng $\\times$ số đặc trưng): dựa vào kích thước này bạn biết ngay phải nhân $\\hat X \\hat X^\\top$ hay $\\hat X^\\top \\hat X$ mà không bao giờ sợ lộn!",
        "Nếu các đặc trưng khác hẳn đơn vị đo (như chiều cao tính bằng mét và lương tính bằng đồng), hãy chia tiếp cho độ lệch chuẩn trên tập train trước khi chạy PCA.",
        "Kiểm tra tổng các mẫu sau khi định tâm phải bằng đúng vector $0$.",
      ],
      donts: [
        "Đừng bao giờ quên bước trừ trung bình $\\mu$ trước khi tính hiệp phương sai hay phân rã trục riêng.",
        "Đừng suy luận “Hiệp phương sai bằng $0$ suy ra hai biến độc lập thống kê hoàn toàn” (chỉ độc lập khi có thêm giả thiết phân phối chuẩn đồng thời!).",
        "Đừng nhầm lẫn giữa quy ước chia $N$ của slide và chia $N-1$ mặc định của `np.cov` khi đối chiếu đáp số trị riêng.",
      ],
      oral: "PCA mở đầu bằng việc định tâm dữ liệu quanh trung bình tập train và lập ma trận hiệp phương sai đối xứng nửa xác định dương S = X̂X̂ᵀ/N (với mẫu theo cột, cỡ d×d), trong đó đường chéo là phương sai từng chiều và ngoài đường chéo là hiệp phương sai tuyến tính giữa các chiều.",
    },
  },

  "pca-pho": {
    intuition: {
      headline: "Bước 2 của PCA: Tìm trục dài nhất bằng Trị riêng & Đếm phần trăm thông tin giữ lại",
      paragraphs: [
        "Đã có bảng hiệp phương sai $S$ mô tả đám mây dữ liệu, câu hỏi tiếp theo là: **“Xoay chiếc thước đơn vị $u$ (độ dài $\\|u\\|_2 = 1$) theo hướng nào thì hình chiếu của đám mây lên chiếc thước ấy trải rộng nhất (có phương sai $u^\\top S u$ lớn nhất)?”**.",
        "Dùng nhân tử Lagrange giải bài toán cực đại hóa $u^\\top S u$ với điều kiện $u^\\top u = 1$, toán học trả về một kết quả gọn đến hoàn mỹ: $S u = \\lambda u$! Nghĩa là hướng trải rộng cực đại chính là **Vector riêng (`Eigenvector`)** $u_1$ ứng với **Trị riêng (`Eigenvalue`) lớn nhất** $\\lambda_1$ của ma trận $S$ — và bản thân con số $\\lambda_1$ ấy bằng đúng **phương sai của dữ liệu trên trục thứ nhất**! Trục tốt thứ nhì vuông góc với trục đầu chính là vector riêng $u_2$ ứng với trị riêng lớn nhì $\\lambda_2$, cứ thế xếp giảm dần $\\lambda_1 \\ge \\lambda_2 \\ge \\dots \\ge \\lambda_d \\ge 0$.",
        "Làm sao biết giữ lại $K$ trục đầu tiên là đã gom được bao nhiêu phần trăm “lượng biến thiên” của dữ liệu gốc? Rất dễ: trong đại số tuyến tính, tổng các phần tử trên đường chéo của $S$ (gọi là vết **`trace`** $\\operatorname{tr}(S)$ — tổng phương sai ban đầu) luôn **bằng khít tổng tất cả các trị riêng** $\\sum_{j=1}^d \\lambda_j$! Vậy giữ $K$ trục đầu thì tỷ lệ phương sai giữ lại chỉ đơn giản là lấy tổng $K$ trị riêng đầu chia cho tổng toàn bộ trị riêng!",
      ],
    },
    visuals: [
      {
        kind: "bars",
        heading: "Trực quan Phổ trị riêng (9, 4, 2, 1) — Tổng phương sai tr(S) = 16",
        items: [
          { label: "Trục chính 1 (λ₁ = 9)", pct: 56, val: "56,25% (9/16)", fill: "blue" },
          { label: "Trục chính 2 (λ₂ = 4)", pct: 25, val: "+25,00% → Gộp 2 trục đạt 81,25%!", fill: "green" },
          { label: "Trục phụ 3 (λ₃ = 2)", pct: 13, val: "+12,50%", fill: "amber" },
          { label: "Trục phụ 4 (λ₄ = 1)", pct: 6, val: "+6,25% (Nhiễu/biến thiên nhỏ)", fill: "red" },
        ],
        note: "Chỉ cần giữ K = 2 cột tọa độ mới thay vì 4 cột cũ, ta đã giữ được hơn 81% lượng phương sai của toàn bảng!",
      },
    ],
    formulaRead: "Đọc thành lời: Ma trận hiệp phương sai S nhân vector riêng đơn vị uⱼ bằng trị riêng lambdaⱼ nhân chính uⱼ, sắp thứ tự không âm giảm dần; tỷ lệ phương sai giữ lại khi chọn K trục đầu bằng tổng K trị riêng lớn nhất chia cho vết tr(S) (tức tổng mọi trị riêng).",
    anatomy: [
      { sym: "u_j,\\ \\|u_j\\|_2 = 1", role: "Hướng trục thành phần chính", color: "blue", name: "Vector riêng trực chuẩn", desc: "Định nghĩa hướng của trục tọa độ mới thứ $j$. Chú ý: đổi dấu cả trục $-u_j$ vẫn là cùng một đường thẳng trục đó (dấu là tùy ý!)." },
      { sym: "\\lambda_j = u_j^\\top S u_j \\ge 0", role: "Độ trải rộng trên trục j", color: "green", name: "Trị riêng = Phương sai hình chiếu", desc: "Vì $S$ đối xứng nửa xác định dương nên mọi trị riêng $\\lambda_j$ đều là **số thực không âm**." },
      { sym: "\\operatorname{tr}(S) = \\sum_{j=1}^d \\lambda_j", role: "Định luật bảo toàn phương sai", color: "amber", name: "Vết ma trận S (Tổng đường chéo)", desc: "Xoay hệ trục trực chuẩn chỉ phân bổ lại phương sai sang các trục mới chứ tổng phương sai toàn không gian không hề mất đi trước khi cắt giảm!" },
      { sym: "\\|A\\|_2 = \\sqrt{\\lambda_{\\max}(A^\\top A)}", role: "Chuẩn 2 ma trận", color: "red", name: "Độ giãn dài cực đại của ma trận A", desc: "Liên hệ từ phần mở đầu slide 11: chuẩn phổ $\\|A\\|_2 = \\max_{\\|x\\|_2=1}\\|Ax\\|_2$ bằng căn bậc hai trị riêng lớn nhất của $A^\\top A$." },
    ],
    simTitle: "Chọn số chiều K trên biểu đồ Scree Plot để đạt ngưỡng phương sai mục tiêu",
    simPrompt: "Kéo thanh Số thành phần chính giữ lại K từ 1 tới 4 trục: xem các cột màu xanh dương được giữ lại cộng dồn vượt mốc 80% ngay tại K = 2 như thế nào.",
    walkthrough: {
      title: "Tính tay chọn K nhỏ nhất giữ tối thiểu 80% phương sai & Tính chuẩn ma trận",
      setup: "Ma trận hiệp phương sai $S$ của dữ liệu $4$ chiều có các trị riêng là $\{2, 9, 1, 4\}$. Hãy tìm số thành phần chính $K$ nhỏ nhất để giữ lại ít nhất $80\\%$ phương sai.",
      steps: [
        { title: "BƯỚC QUAN TRỌNG: Sắp xếp lại các trị riêng theo thứ tự GIẢM DẦN!", text: "Đề bài rất hay trộn thứ tự lộn xộn $\{2, 9, 1, 4\}$ để bẫy người làm cộng nhầm $2 + 9$! Phải xếp giảm dần trước:", calc: "$\\lambda_1 = 9 \\ge \\lambda_2 = 4 \\ge \\lambda_3 = 2 \\ge \\lambda_4 = 1$" },
        { title: "Tính tổng phương sai toàn phần tr(S)", text: "Cộng tất cả $4$ trị riêng lại:", calc: "$\\operatorname{tr}(S) = 9 + 4 + 2 + 1 = 16$" },
        { title: "Cộng tích lũy từ lớn xuống nhỏ cho tới khi đạt ≥ 80%", text: "Thử $K=1$: $9/16 = 56,25\\% < 80\\%$ (chưa đủ). Thử $K=2$: $(9+4)/16 = 13/16 = 81,25\\% \\ge 80\\%$ (đạt!):", calc: "Chọn **$K = 2$** thành phần chính" },
      ],
    },
    summary: {
      dos: [
        "Luôn **sắp xếp trị riêng từ lớn nhất xuống nhỏ nhất** trước khi cộng tử số của $r_K$.",
        "Nhớ liên hệ chuẩn 2 cảm sinh của ma trận bất kỳ $A$: $\\|A\\|_2 = \\sqrt{\\lambda_{\\max}(A^\\top A)}$ (giá trị kỳ dị lớn nhất $\\sigma_1$).",
        "Hiểu rõ tính bất định hợp lệ của PCA: nếu một trị riêng đơn thì vector riêng có thể nhân $-1$ (đảo chiều mũi tên); nếu trị riêng lặp ($\lambda_1 = \lambda_2$) thì mọi cặp cơ sở trực chuẩn trong mặt phẳng riêng đó đều hợp lệ.",
      ],
      donts: [
        "Đừng bao giờ khẳng định “Trục thành phần chính thứ nhất của PCA luôn là trục phân biệt hai lớp nhãn $y$ tốt nhất” — **PCA không hề nhìn nhãn $y$**! Nếu hai lớp nằm chồng lên nhau dọc trục dài mà chỉ tách nhau ở trục ngắn (như hai lát bánh sandwich kẹp nhau), bỏ trục phương sai nhỏ sẽ xóa sạch khả năng phân lớp!",
        "Đừng dùng công thức tỷ lệ $r_K$ khi toàn bộ dữ liệu trùng tại một điểm làm $\\operatorname{tr}(S) = 0$ ($0/0$ không xác định).",
        "Đừng quên chuẩn hóa vector riêng về độ dài bằng $1$ ($\\|u_j\\|_2 = 1$) trước khi dùng làm cột cơ sở chiếu.",
      ],
      oral: "Chuẩn 2 ma trận bằng căn trị riêng lớn nhất của AᵀA. Áp dụng lên ma trận hiệp phương sai S, phương sai hình chiếu uᵀSu đạt cực đại tại các vector riêng trực chuẩn sắp theo trị riêng giảm dần λ₁ ≥ … ≥ λ_d ≥ 0. Tổng phương sai bằng tr(S) = Σλⱼ, nên giữ K trục đầu giữ được tỷ lệ r_K = (Σ_{j≤K} λⱼ)/tr(S).",
    },
  },

  "pca-chieu": {
    intuition: {
      headline: "Bước 3 của PCA: Nén xuống K con số, Khôi phục lại ảnh & Bí mật khuôn mặt ma Eigenfaces",
      paragraphs: [
        "Sau khi chọn được $K$ vector riêng hàng đầu ghép thành $K$ cột của ma trận $U_K$ (cỡ $d \\times K$), việc nén và giải nén dữ liệu diễn ra nhẹ nhàng như gập và mở tờ giấy: **Để NÉN (Chiếu)** một mẫu $x$ từ $d$ chiều xuống còn $K$ con số tọa độ $z$, bạn chỉ việc trừ tâm $\\mu$ rồi nhân chuyển vị: $z = U_K^\\top(x - \\mu)$. **Để KHÔI PHỤC (Tái tạo)** bức ảnh xấp xỉ $\\tilde x$ trở lại $d$ chiều cũ, bạn nhân ngược $U_K z$ rồi cộng trả lại tâm $\\mu$: $\\tilde x = \\mu + U_K z$!",
        "Phần thông tin bị rớt mất khi nén chính là đoạn vuông góc nối từ điểm thật $x$ tới hình chiếu $\\tilde x$. Nhờ định lý Pythagore ($\\text{cạnh huyền}^2 = \\text{hình chiếu}^2 + \\text{đoạn vuông góc}^2$), sai số tái tạo bình phương trung bình trên cả tập dữ liệu **bằng khít tổng các trị riêng bị vứt bỏ** $\\sum_{j > K} \\lambda_j$! Vậy hai góc nhìn của PCA thực chất là một: **giữ phương sai lớn nhất** cũng đồng nghĩa **làm sai số tái tạo ảnh nhỏ nhất**!",
        "Ứng dụng kinh điển đẹp nhất trong slide là **Eigenfaces** trên bộ ảnh khuôn mặt Yale ($165$ bức ảnh của $15$ người, mỗi ảnh $116 \\times 98 = 11.368$ điểm ảnh): thay vì tốn $11.368$ con số cho mỗi bức ảnh, PCA rút ra $1$ “khuôn mặt trung bình” $\\mu$ và $K = 100$ “khuôn mặt cơ sở” (`eigenfaces` — chính là các cột của $U_{100}$ vẽ lại thành ảnh!). Từ đó mỗi khuôn mặt chỉ cần lưu vỏn vẹn **$100$ hệ số pha trộn** — giảm hơn $110$ lần dung lượng mà tái tạo lại vẫn nhận ra rõ từng người!",
      ],
    },
    visuals: [
      {
        kind: "flow",
        heading: "Chu trình Nén (Encode) và Tái tạo (Decode) của PCA",
        items: [
          { badge: "Ảnh gốc d chiều", title: "Vector $x \\in \\mathbb R^{11.368}$", text: "Trừ mặt trung bình $\\mu$ để ra độ lệch $(x - \\mu)$.", tone: "blue" },
          { badge: "Nén còn K số", title: "$z = U_K^\\top (x - \\mu) \\in \\mathbb R^{100}$", text: "100 điểm số tọa độ PCA (nhỏ gọn gấp $>110$ lần!).", tone: "amber" },
          { badge: "Tái tạo xấp xỉ", title: "$\\tilde x = \\mu + U_K z \\in \\mathbb R^{11.368}$", text: "Sai số bình phương trung bình đúng bằng $\\sum_{j>K}\\lambda_j$.", tone: "green" },
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Ma trận tọa độ nén Z bằng U_K chuyển vị nhân dữ liệu định tâm X-mũ; vector tái tạo x-ngã bằng trung bình mu cộng U_K nhân U_K chuyển vị nhân (x − mu); và trung bình bình phương sai số tái tạo bằng tổng các trị riêng từ vị trí K+1 trở đi.",
    anatomy: [
      { sym: "U_K \\in \\mathbb R^{d \\times K}", role: "Bộ khuôn cơ sở", color: "blue", name: "Ma trận gồm K cột vector riêng đầu", desc: "Chú ý: $U_K^\\top U_K = I_K$ (bằng ma trận đơn vị $K\\times K$), nhưng khi $K < d$ thì **$U_K U_K^\\top \\ne I_d$** (nó chỉ là ma trận chiếu vuông góc lên không gian con $K$ chiều!)." },
      { sym: "z = U_K^\\top(x - \\mu)", role: "Tọa độ nén (PCA scores)", color: "amber", name: "Vector K hệ số biểu diễn", desc: "Đừng nhầm tọa độ $z$ ($K$ chiều, riêng cho từng ảnh) với vector riêng $u_j$ ($d$ chiều, khuôn cơ sở dùng chung cho cả tập!)." },
      { sym: "\\tilde x = \\mu + U_K z", role: "Điểm khôi phục", color: "green", name: "Tái tạo về lại không gian d chiều", desc: "Nếu bạn đổi dấu một vector riêng $-u_j$, thành phần tọa độ $z_j$ tương ứng cũng tự đổi dấu thành $-z_j$, nên tích $(-u_j)(-z_j) = u_j z_j$ làm **ảnh tái tạo $\\tilde x$ giữ nguyên 100%**!" },
      { sym: "\\sum_{j > K} \\lambda_j", role: "Lỗi nén bình phương", color: "red", name: "Tổng các trị riêng bị loại bỏ", desc: "Tính theo đúng quy ước covariance chia $1/N$." },
    ],
    simTitle: "Xoay trục chiếu để kiểm chứng Định luật Bảo toàn Pythagore của PCA",
    simPrompt: "Kéo thanh Góc xoay trục chiếu từ −90° tới +90°: chú ý ô thứ 3 (Phương sai hình chiếu + Sai số tái tạo) luôn đứng im ở một hằng số bất biến! Khi phương sai xanh lá đạt đỉnh cao nhất cũng là lúc các vạch lỗi đỏ ngắn nhất.",
    walkthrough: {
      title: "Kiểm tra kích thước Eigenfaces Yale & Tính nhanh lỗi tái tạo từ trị riêng",
      setup: "Phần 1: Tập Yale có $N = 165$ ảnh cỡ $116 \\times 98$, chọn $K = 100$. Phần 2: Với phổ trị riêng $(9, 4, 2, 1)$ theo quy ước $1/N$, nếu nén xuống $K = 2$ chiều thì sai số tái tạo bình phương trung bình $\\frac{1}{N}\\sum \\|x_i - \\tilde x_i\\|_2^2$ bằng bao nhiêu?",
      steps: [
        { title: "Kiểm tra chiều và hạng tối đa của tập ảnh Yale", text: "Mỗi ảnh duỗi thẳng có $d = 116 \\times 98 = 11.368$ chiều. Vì $165$ cột đã định tâm có tổng bằng $0$ (ràng buộc tuyến tính), hạng tối đa của $\\hat X$ và $S$ không vượt quá $N - 1 = 164$:", calc: "$U_{100}$ có cỡ $11.368 \\times 100$; mỗi ảnh nén còn $z \\in \\mathbb R^{100}$; hạng tối đa $= 164$" },
        { title: "Tính ngay sai số tái tạo bình phương trung bình cho phổ (9, 4, 2, 1) ở K = 2", text: "Không cần nhân ma trận nào cả! Giữ $K = 2$ trục đầu ($9$ và $4$) tức là loại bỏ hai trị riêng cuối ($2$ và $1$):", calc: "$\\frac{1}{N}\\sum_{i=1}^N \\|x_i - \\tilde x_i\\|_2^2 = \\lambda_3 + \\lambda_4 = 2 + 1 = 3$" },
      ],
    },
    summary: {
      dos: [
        "Khi biến đổi một mẫu kiểm tra mới $x_{\\text{test}}$, **bắt buộc dùng lại đúng $\\mu_{\\text{train}}$ và $U_{K, \\text{train}}$** đã học trên tập train!",
        "Nhớ câu thần chú: đổi dấu một trục vector riêng làm đổi dấu điểm số chiếu $z_j$, nhưng **hình chiếu tái tạo $\\tilde x$ hoàn toàn không đổi**.",
        "Nhớ với $N < d$ (như $165$ ảnh nhưng $11.368$ pixel), số trị riêng dương tối đa của dữ liệu đã định tâm chỉ là $\\min(d, N - 1) = 164$.",
      ],
      donts: [
        "Đừng quên **cộng trả lại vector trung bình $\\mu$** khi tái tạo $\\tilde x = \\mu + U_K z$ (quên cộng $\\mu$ sẽ ra bức ảnh ma âm dương tối đen quanh gốc $0$!).",
        "Đừng viết nhầm $U_K U_K^\\top = I_d$ khi $K < d$ (chỉ có $U_K^\\top U_K = I_K$ thôi!).",
        "Đừng tính lại trung bình mới riêng trên tập test khi chiếu mẫu test.",
      ],
      oral: "PCA chiếu mẫu đã định tâm xuống K chiều qua z = U_Kᵀ(x − μ) và tái tạo về d chiều bằng x̃ = μ + U_K z (với μ và U_K khóa từ tập train). Theo quy ước 1/N, sai số tái tạo bình phương trung bình bằng tổng các trị riêng bị bỏ Σ_{j>K} λⱼ, nên giữ K trị riêng lớn nhất đồng thời cực tiểu sai số tái tạo.",
    },
  },

  bootstrap: {
    intuition: {
      headline: "Lấy mẫu có hoàn lại (Bootstrap): Bốc thăm rồi thả trả lại lọ để nhân bản nhiều góc nhìn dữ liệu",
      paragraphs: [
        "Giả sử bạn chỉ có đúng một túi dữ liệu gốc gồm $n = 1.000$ khách hàng, nhưng bạn muốn trồng cả một cánh rừng $500$ cây quyết định mà mỗi cây phải được học trên một tập dữ liệu hơi khác nhau một chút (hoặc muốn biết con số trung bình mình tính ra dao động sai số khoảng bao nhiêu). Không có tiền đi khảo sát thêm $500$ lần ngoài đời, nhà thống kê Bradley Efron đã phát minh ra tuyệt kỹ **Bootstrap (Lấy mẫu có hoàn lại)**!",
        "Cách làm đơn giản như trò bốc thăm trúng thưởng: từ chiếc lọ đựng $n$ quả bóng đánh số từ $1$ đến $n$, bạn bốc ngẫu nhiên $1$ quả ra ghi tên vào sổ, rồi **THẢ QUẢ BÓNG ĐÓ QUAY TRỞ LẠI LỌ**, lắc đều và bốc tiếp lượt thứ hai... Cứ kiên nhẫn làm đủ **$n$ lượt rút**, bạn sẽ thu được một bảng dữ liệu Bootstrap có kích thước vẫn đúng bằng $n$ dòng!",
        "Sau mỗi lần rút ta trả thẻ vào hộp. Vì thế có thể rút lại một thẻ và bỏ sót thẻ khác. Cũng có lúc mọi thẻ đều xuất hiện đúng một lần. Khi số mẫu lớn, tỷ lệ vắng mặt kỳ vọng xấp xỉ 36,8%. Những mẫu vắng mặt được gọi là ngoài túi (Out-of-Bag, OOB).",
      ],
    },
    visuals: [
      {
        kind: "flow",
        heading: "Cơ chế rút n lượt có hoàn lại tạo ra cặp đôi Trong túi (63,2%) & Ngoài túi (36,8%)",
        items: [
          { badge: "Tập gốc n mẫu", title: "$\\{x_1, x_2, \\dots, x_n\\}$", text: "Mỗi lượt rút đều xác suất $1/n$ và **bỏ hoàn lại**.", tone: "blue" },
          { badge: "Trong túi Bootstrap B", title: "Đủ $n$ dòng (~63,2% mẫu riêng)", text: "Có mẫu lặp lại 2, 3 lần → dùng để **huấn luyện cây**.", tone: "green" },
          { badge: "Ngoài túi (Out-of-Bag)", title: "Khoảng 36,8% mẫu vắng mặt", text: "Cây chưa từng thấy mẫu này → tận dụng làm **đề kiểm tra miễn phí**!", tone: "amber" },
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Xác suất mẫu thứ i không xuất hiện trong túi bootstrap B sau n lượt rút độc lập có hoàn lại bằng (1 trừ 1/n) tất cả mũ n, hội tụ về e mũ trừ 1 xấp xỉ 0,368 khi n tiến ra lớn.",
    anatomy: [
      { sym: "1 - \\frac{1}{n}", role: "Trượt 1 lượt đơn", color: "blue", name: "Xác suất né được mẫu i trong 1 lần bốc", desc: "Trong $n$ mẫu đều nhau, xác suất bốc trúng mẫu $i$ là $1/n$, nên xác suất bốc trượt mẫu $i$ ở lượt ấy là $1 - 1/n$." },
      { sym: "\\left(1 - \\frac{1}{n}\\right)^n", role: "Trượt suốt cả n lượt", color: "amber", name: "Nhân xác suất của n lượt độc lập", desc: "Với $n$ nhỏ bạn phải bấm đúng công thức lũy thừa này (ví dụ $n=4$ ra $(3/4)^4 \\approx 0,3164$), không thay bừa $0,368$!" },
      { sym: "e^{-1} \\approx 0,368", role: "Giới hạn giải tích", color: "red", name: "Tỷ lệ vắng mặt kỳ vọng khi n lớn", desc: "Suy ra tỷ lệ mẫu gốc phân biệt có mặt ít nhất 1 lần trong túi là $1 - e^{-1} \\approx 0,632$ ($63,2\\%$)." },
    ],
    simTitle: "Tự tay bốc các túi Bootstrap mới xem mẫu trùng lặp và mẫu Ngoài túi (OOB)",
    simPrompt: "Bấm nút Rút ngẫu nhiên 1 túi Bootstrap mới nhiều lần liên tiếp: đếm số ô màu vàng ở hàng trên (mẫu bị bỏ sót ngoài túi OOB) và các mã số xuất hiện lặp lại 2–3 lần ở hàng dưới!",
    walkthrough: {
      title: "Tính tay xác suất vắng mặt chính xác ở cỡ mẫu nhỏ n = 4 và khoảng tin cậy Percentile",
      setup: "Tập dữ liệu nhỏ có $n = 4$ quan sát $\{A, B, C, D\}$. Rút một mẫu bootstrap kích thước $4$. Tính xác suất chính xác để quan sát $A$ hoàn toàn không xuất hiện trong mẫu bootstrap đó.",
      steps: [
        { title: "Tính xác suất không bốc trúng A trong 1 lượt rút", text: "Có $3$ lựa chọn khác $A$ trên tổng số $4$ quan sát:", calc: "$P(\\text{trượt A ở 1 lượt}) = 1 - \\frac{1}{4} = \\frac{3}{4} = 0,75$" },
        { title: "Lũy thừa bậc 4 cho cả 4 lượt rút độc lập có hoàn lại", text: "Nhân $\\frac{3}{4}$ bốn lần (lưu ý con số chính xác là $0,3164$, chỉ khi $n$ lớn mới tiến tới $0,368$!):", calc: "$P(A \\notin B) = \\left(\\frac{3}{4}\\right)^4 = \\frac{81}{256} \\approx 0,3164\\ (31,64\\%)$" },
        { title: "Cách dựng khoảng tin cậy Bootstrap Percentile 95% cho trung bình", text: "Nếu rút $1.000$ túi bootstrap, tính $1.000$ giá trị trung bình rồi sắp tăng dần, ta cắt lấy hai mốc phân vị ở đầu và đuôi (mỗi bên chừa $2,5\\%$):", calc: "Khoảng $95\\% = [\\text{Phân vị } 2,5\\%,\\ \\text{Phân vị } 97,5\\%]$" },
      ],
    },
    summary: {
      dos: [
        "Nhớ kích thước của một túi bootstrap chuẩn luôn gồm **$n$ lượt rút** (bằng cỡ mẫu gốc), nhưng số quan sát gốc **phân biệt** bên trong nó thường ít hơn $n$ (trung bình $\\approx 0,632n$ khi $n$ lớn).",
        "Khi $n$ nhỏ trong đề bài tính toán (như $n=3, 4, 5$), phải bấm đúng $(1 - 1/n)^n$ chứ không chép xấp xỉ $0,368$.",
        "Nếu dữ liệu là chuỗi thời gian có tự tương quan nối tiếp, phải dùng **Block Bootstrap** (rút theo từng đoạn khối liền nhau) chứ không rút lẻ từng điểm độc lập.",
      ],
      donts: [
        "Đừng hiểu lầm rằng túi bootstrap nào rút ra cũng có **cố định cứng nhắc đúng $63,2\\%$** mẫu phân biệt — đó chỉ là giá trị trung bình kỳ vọng xác suất!",
        "Đừng nhầm lấy mẫu Bootstrap (rút **có hoàn lại** $n$ lần) với chia K-fold (chia **không hoàn lại** thành các phần rời nhau).",
        "Đừng quên rằng một mẫu có thể xuất hiện $2, 3$ hoặc thậm chí cả $n$ lần trong cùng một túi bootstrap.",
      ],
      oral: "Bootstrap tạo mẫu kích thước n bằng cách rút n lần độc lập đều xác suất có hoàn lại từ n quan sát gốc, giúp ước lượng biến thiên thống kê (như khoảng percentile 95%) và huấn luyện ensemble. Xác suất một điểm vắng mặt sau n lượt là (1 − 1/n)ⁿ → e⁻¹ ≈ 0,368, tức kỳ vọng khoảng 63,2% mẫu phân biệt trong túi và 36,8% ngoài túi.",
    },
  },

  "ket-hop": {
    intuition: {
      headline: "Trí tuệ đám đông (Ensemble): Bagging song song, Boosting nối tiếp sửa sai & Stacking hai tầng",
      paragraphs: [
        "Một cây quyết định sâu đơn lẻ giống như một vị chuyên gia tài giỏi nhưng tính khí thất thường (chỉ đổi vài mẫu dữ liệu train là cái cây mọc sang nhánh khác hẳn — tức **Phương sai `Variance` rất cao**). Ngược lại, một gốc cây nông 1 tầng (`stump`) thì cực kỳ điềm tĩnh nhưng kiến thức quá sơ sài (**Độ chệch `Bias` cao**). **Học kết hợp (`Ensemble Learning`)** kết đoàn nhiều mô hình con lại để bù đắp khuyết điểm theo 3 triết lý tổ chức hoàn toàn khác nhau:",
        "1) **Bagging (`Bootstrap Aggregating`) — Hội đồng độc lập song song**: Giao cho $B$ mô hình mạnh (như cây sâu) mỗi anh tự học riêng trên một túi Bootstrap, rồi lúc dự đoán cho tất cả **lấy trung bình cộng** (hồi quy) hoặc **bỏ phiếu đa số** (phân loại). Nhờ lấy trung bình, nhiễu thất thường của từng cây tự triệt tiêu nhau làm giảm mạnh `Variance`! Nhưng nhớ định luật sống còn: nếu $B$ vị giám khảo chỉ là bản photocopy suy nghĩ y hệt nhau (hệ số tương quan $\\rho = 1$), hỏi $100$ bản sao chẳng khá hơn hỏi $1$ người!",
        "2) **Boosting — Đội tiếp sức tuần tự sửa sai**: Không làm song song được! Cây số 1 làm trước; cây số 2 nhìn vào những chỗ cây số 1 đoán trật để nhảy vào sửa; cây số 3 lại sửa tiếp lỗi của tổ hợp $(1+2)$... Cuối cùng **cộng gộp có trọng số toàn bộ chuỗi cây** lại để hạ thấp `Bias`. 3) **Stacking — Kiến trúc sư trưởng tổng hợp**: Huấn luyện nhiều họ thuật toán khác hẳn nhau ở tầng dưới (SVM, Cây, Logistic...), rồi dùng các **dự đoán ngoài fold** của chúng làm bảng đầu vào để dạy một mô hình tầng trên (`Meta-model`) học cách phối hợp!",
      ],
    },
    visuals: [
      {
        kind: "cards",
        heading: "Bảng nhận diện 3 gia tộc Học kết hợp (Ensemble)",
        items: [
          { badge: "Bagging (Song song)", title: "Giảm Variance (Độ dao động)", text: "Huấn luyện độc lập trên các mẫu Bootstrap → gộp bằng **Mean / Vote** (tiêu biểu: Random Forest).", tone: "blue" },
          { badge: "Boosting (Tuần tự)", title: "Giảm Bias (Sửa lỗi nối tiếp)", text: "Cây sau phụ thuộc lỗi của tổ hợp trước → gộp bằng **Tổng có trọng số** (tiêu biểu: AdaBoost, XGBoost).", tone: "amber" },
          { badge: "Stacking (Phân tầng)", title: "Học cách phối hợp đa mô hình", text: "Tầng trên (`Meta-model`) bắt buộc học trên **dự đoán ngoài fold (out-of-fold)** của tầng dưới để chống rò rỉ!", tone: "green" },
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Phương sai của trung bình B mô hình bằng phương sai từng mô hình sigma² nhân với mở ngoặc: hệ số tương quan cặp rho cộng (1 trừ rho) chia cho số lượng mô hình B.",
    anatomy: [
      { sym: "\\sigma^2", role: "Độ chao đảo 1 cây lẻ", color: "red", name: "Phương sai dự đoán của một mô hình đơn", desc: "Cây quyết định sâu không cắt tỉa thường có $\\sigma^2$ lớn." },
      { sym: "\\frac{1 - \\rho}{B}", role: "Phần nhiễu xóa được", color: "green", name: "Thành phần giảm dần về 0 khi tăng B", desc: "Càng trồng thêm nhiều cây ($B$ lớn), số hạng này càng nhỏ lại giúp dự đoán mượt và ổn định." },
      { sym: "\\sigma^2 \\rho", role: "Sàn tương quan còn lại", color: "amber", name: "Giới hạn dưới không thể xóa bằng cách tăng B", desc: "Dù $B \\to \\infty$, phương sai hội đồng vẫn còn $\\sigma^2 \\rho$! Muốn hạ sàn này bắt buộc phải làm các cây **bớt giống nhau** (giảm $\\rho$ — chính là ý tưởng của Random Forest!)." },
    ],
    simTitle: "Thí nghiệm công thức Phương sai Hội đồng theo Số cây B và Độ giống nhau ρ",
    simPrompt: "Kéo Số mô hình B lên 50 khi ρ = 0.20 để thấy thanh phương sai xanh co ngắn lại; sau đó kéo Độ giống nhau ρ lên 1.00 để thấy dù có 50 cây bản sao thì phương sai không giảm được 1 milimét nào!",
    walkthrough: {
      title: "Tính tay phương sai trung bình của 10 cây có tương quan ρ = 0,2",
      setup: "Giả sử mỗi cây hồi quy có phương sai dự đoán $\\sigma^2 = 25$ và tương quan từng cặp giữa các cây là $\\rho = 0,2$. Tính phương sai của trung bình $B = 10$ cây (và giới hạn khi trồng vô hạn cây).",
      steps: [
        { title: "Tính hệ số co phương sai ρ + (1 − ρ)/B", text: "Thay $\\rho = 0,2$ và $B = 10$ vào trong ngoặc:", calc: "$0,2 + \\frac{1 - 0,2}{10} = 0,2 + 0,08 = 0,28$ (giảm được $72\\%$ phương sai so với 1 cây lẻ!)" },
        { title: "Nhân với σ² = 25 và xét giới hạn B → ∞", text: "Nhân $25 \\times 0,28$; khi $B \\to \\infty$ thì $(1-\\rho)/B \\to 0$ còn lại sàn $\\sigma^2 \\rho$:", calc: "$\\operatorname{Var}(\\bar f_{10}) = 25 \\times 0,28 = 7,0; \\qquad \\lim_{B\\to\\infty}\\operatorname{Var}(\\bar f_B) = 25 \\times 0,2 = 5,0$" },
      ],
    },
    summary: {
      dos: [
        "Nhớ kỹ trong Stacking: nếu đem dự đoán của mô hình tầng dưới đo ngay trên chính tập train mà nó vừa học vẹt để dạy `meta-model`, `meta-model` sẽ tin mù quáng vào mô hình học vẹt nhất! Nên bắt buộc phải dùng **dự đoán ngoài fold (`out-of-fold predictions`)**.",
        "Nhớ lấy trung bình nhiều cây giúp giảm `variance`, nhưng phần **độ chệch hệ thống (`bias`)** chung vẫn giữ nguyên.",
        "Kiểm tra các mô hình con phải dự đoán cùng đơn vị, cùng quy ước nhãn lớp trước khi gộp.",
      ],
      donts: [
        "Tuyệt đối đừng sập bẫy trắc nghiệm nói rằng “Trong Boosting vì cây sau đã sửa lỗi cây trước nên lúc dự đoán chỉ lấy một mình cây cuối cùng” — **SAI!** Dự đoán cuối cùng của Boosting luôn là tổ hợp tích lũy của **tất cả các cây**!",
        "Đừng nghĩ cứ tăng số lượng cây $B$ trong Bagging là phương sai giảm về $0$ tuyệt đối (vì còn vướng sàn tương quan $\\sigma^2 \\rho$).",
        "Đừng nói Boosting có thể huấn luyện các cây song song độc lập như Bagging.",
      ],
      oral: "Bagging huấn luyện song song các mô hình trên mẫu bootstrap rồi lấy trung bình/bỏ phiếu, giảm phương sai về σ²(ρ + (1−ρ)/B) nên hiệu quả khi ρ thấp. Boosting xây chuỗi tuần tự sửa lỗi của tổ hợp trước rồi kết hợp có trọng số. Stacking dùng meta-model học trên các dự đoán ngoài fold của tầng dưới để tránh rò rỉ.",
    },
  },

  rung: {
    intuition: {
      headline: "Random Forest: Xổ số đặc trưng ở từng nút để phá tính rập khuôn & Chấm thi miễn phí bằng OOB",
      paragraphs: [
        "Ở mục vừa rồi ta phát hiện ra gót chân Achilles của Bagging thuần túy: giả sử trong bảng dự đoán giá nhà có cột `Diện tích` quá mạnh, thế là dù bạn rút $500$ túi Bootstrap khác nhau, cả $500$ cái cây đều chọn ngay cột `Diện tích` đặt ở đỉnh gốc! Hệ quả là $500$ cái cây mọc ra có cấu trúc hao hao giống nhau (hệ số tương quan $\\rho$ cao), làm thanh phương sai không giảm xuống sâu được.",
        "**Random Forest (Rừng ngẫu nhiên)** của Leo Breiman tung ra một cú hích thiên tài để cắt đứt sự rập khuôn đó: bên cạnh việc mỗi cây dùng một túi Bootstrap riêng, **tại mỗi nút chia nhánh**, cây KHÔNG được phép nhìn toàn bộ $p$ cột đặc trưng, mà phải bốc thăm ngẫu nhiên một rổ nhỏ chỉ gồm $m$ cột ứng viên (quy tắc vàng cho bài phân loại là **$m \\approx \\sqrt{p}$** cột) rồi chỉ được chọn cột tốt nhất trong rổ nhỏ ấy! Những lúc cột `Diện tích` không lọt vào rổ bốc thăm, cây buộc phải khai phá các cột tiềm năng khác, giúp các cây trong rừng đa dạng hẳn lên ($\\rho$ sụt giảm mạnh!).",
        "Món quà tuyệt vời thứ hai của Random Forest là **Đánh giá Ngoài túi (`OOB — Out-of-Bag Evaluation`)**: nhớ rằng mỗi cây bỏ quên khoảng $36,8\\%$ số mẫu gốc ngoài túi bootstrap của nó. Vậy để kiểm tra chất lượng rừng trên mẫu thứ $i$ mà chẳng tốn công cắt bớt tập Validation, ta chỉ việc triệu tập **đúng những cây nào lúc học ĐÃ BỎ QUÊN mẫu $i$** ra bỏ phiếu đoán mẫu $i$, rồi so với đáp án thật $y_i$!",
      ],
    },
    visuals: [
      {
        kind: "cards",
        heading: "Hai tầng ngẫu nhiên làm nên tên tuổi của Random Forest",
        items: [
          { badge: "Ngẫu nhiên theo HÀNG", title: "Mỗi cây 1 túi Bootstrap", text: "Rút có hoàn lại $n$ mẫu cho từng cây → để lại ~36,8% mẫu ngoài túi cho cây ấy.", tone: "blue" },
          { badge: "Ngẫu nhiên theo CỘT", title: "Mỗi nút bốc mới ~√p đặc trưng", text: "Chú ý: **mỗi nút chia bốc lại một tập con ứng viên mới** (chứ không khóa chết 1 tập cột cho cả cây!), giúp giảm tương quan $\\rho$.", tone: "green" },
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Tập cây hợp lệ Tᵢ của mẫu thứ i gồm tất cả những cây thứ t mà túi bootstrap B_t không chứa i; dự đoán ngoài túi y-mũ-OOB của mẫu i được bỏ phiếu (hoặc lấy trung bình) chỉ từ các cây thuộc tập Tᵢ đó.",
    anatomy: [
      { sym: "m \\approx \\sqrt{p}", role: "Cỡ rổ ứng viên mỗi nút", color: "green", name: "Số đặc trưng thử ngẫu nhiên ở bài Phân loại", desc: "Ví dụ bảng có $p = 25$ cột thì mỗi nút bốc ngẫu nhiên $\\sqrt{25} = 5$ cột ra so Gini/Gain (nếu cho $m = p$ thì quay về Bagging cây thông thường!)." },
      { sym: "\\mathcal T_i = \\{t : i \\notin B_t\\}", role: "Hội đồng giám khảo sạch", color: "blue", name: "Các cây chưa từng thấy mẫu i", desc: "Với rừng $T$ cây khi $n$ lớn, mỗi mẫu $i$ kỳ vọng có khoảng **$0,368 \\times T$ cây** nằm trong hội đồng $\\mathcal T_i$ của nó." },
      { sym: "\\hat y_i^{\\rm OOB}", role: "Dự đoán ngoài mẫu nội tại", color: "amber", name: "Kết quả gộp OOB trên từng mẫu i", desc: "Gom $\\hat y_i^{\\rm OOB}$ của mọi mẫu $i = 1\\dots n$ so với $y_i$ thật cho ra **Điểm số / Lỗi OOB của toàn khu rừng**." },
    ],
    simTitle: "Kiểm tra luật bầu cử OOB: Cây nào đã thấy mẫu thì bị tước quyền bỏ phiếu!",
    simPrompt: "Bấm chuyển giữa Mẫu #1 và Mẫu #2 trong khu rừng mini 5 cây: để ý những ô xám (Cây đã học mẫu đó trong túi Bootstrap) bị cấm bầu OOB, chỉ những ô xanh lá (Ngoài túi) mới được cộng phiếu!",
    walkthrough: {
      title: "Ước tính số đặc trưng mỗi nút và số cây tham gia bầu OOB",
      setup: "Bạn huấn luyện một Random Forest phân loại gồm $T = 500$ cây trên tập dữ liệu lớn ($n = 10.000$ mẫu, $p = 36$ đặc trưng) với thiết lập chuẩn có bật `bootstrap=True`.",
      steps: [
        { title: "Tính số đặc trưng ứng viên thử tại mỗi nút chia", text: "Theo quy tắc chuẩn cho bài phân loại lấy căn bậc hai của $p = 36$:", calc: "$m = \\sqrt{36} = 6$ đặc trưng ngẫu nhiên (chọn lại mới ở từng nút!)" },
        { title: "Tính số cây kỳ vọng tham gia dự đoán OOB cho một mẫu cụ thể", text: "Mỗi cây có xác suất khoảng $e^{-1} \\approx 0,368$ bỏ sót mẫu đó khỏi túi bootstrap của mình:", calc: "Số cây bầu OOB kỳ vọng $\\approx 500 \\times 0,368 \\approx 184$ cây (còn ~316 cây kia đã thấy mẫu nên không được bầu)" },
      ],
    },
    summary: {
      dos: [
        "Phân biệt rõ: **mẫu ngoài túi của 1 cây** là tập con ~36,8% mẫu mà cây ấy không học; còn **điểm/lỗi OOB của toàn rừng** là thước đo tổng hợp trên toàn tập mẫu khi mỗi mẫu được chấm bởi hội đồng riêng $\\mathcal T_i$ của nó.",
        "Nhớ điều kiện bắt buộc để tính được OOB là phải bật lấy mẫu có hoàn lại (`bootstrap=True`).",
        "Nếu bạn đã dùng điểm OOB lặp đi lặp lại để tinh chỉnh chọn siêu tham số, hãy giữ một tập `test` độc lập bên ngoài để báo cáo kết quả cuối cùng khách quan.",
      ],
      donts: [
        "Đừng cho một cây bỏ phiếu OOB trên mẫu đã nằm trong túi bootstrap của chính cây đó (gây rò rỉ điểm học vẹt ngay lập tức!).",
        "Đừng hiểu nhầm rằng mỗi cây chỉ bốc $\\sqrt{p}$ cột một lần duy nhất ở gốc rồi dùng cố định suốt cây — chuẩn Random Forest là **mỗi nút chia đều bốc ngẫu nhiên lại** tập $\\sqrt{p}$ cột!",
        "Đừng thần thánh hóa việc tăng số cây lên $10.000$ cây: thêm cây giúp dự đoán ổn định hơn nhưng không chữa được lỗi rò rỉ nhãn, thiên lệch hệ thống hay lệch phân bố dữ liệu thực tế.",
      ],
      oral: "Random Forest kết hợp lấy mẫu bootstrap với việc chỉ xét ngẫu nhiên một tập con đặc trưng (khoảng √p cho phân loại) tại mỗi nút chia để giảm tương quan giữa các cây. Mỗi mẫu i được dự đoán OOB bởi khoảng 0,368T cây chưa dùng mẫu đó khi học, cho ước lượng lỗi ngoài mẫu tiện lợi.",
    },
  },

  ada: {
    intuition: {
      headline: "AdaBoost: Đội quân gốc cây nhỏ — Ai giỏi được tiếng nói to, Mẫu nào sai bị phóng to bắt học lại!",
      paragraphs: [
        "**AdaBoost (`Adaptive Boosting`)** chứng minh một điều kỳ diệu: bạn chỉ cần dùng những “học sinh trung bình yếu” — thường là những gốc cây cụt chỉ hỏi đúng 1 câu duy nhất (`decision stump`, độ sâu $1$), miễn là đoán nhỉnh hơn tung đồng xu một chút (lỗi có trọng số $\\epsilon_t < 50\\%$) — xếp nối đuôi nhau theo cơ chế thích nghi là tạo thành một chuyên gia phân loại cực sắc bén!",
        "Cơ chế “thích nghi” của AdaBoost xoay quanh hai con số cực kỳ logic: đầu tiên, mỗi mẫu dữ liệu thứ $i$ được đeo một **thẻ trọng số chú ý $D_i$** (vòng 1 chia đều nhau $1/N$, tổng mọi $D_i$ luôn bằng $1$). Khi gốc cây thứ $t$ vào thi, lỗi $\\epsilon_t$ của nó được cộng từ trọng số $D_i$ của những mẫu nó đoán trật. Dựa vào lỗi này, gốc cây nhận được **sức nặng lá phiếu $\\alpha_t = \\frac{1}{2}\\ln\\frac{1-\\epsilon_t}{\\epsilon_t}$**: cây nào lỗi càng nhỏ thì tiếng nói $\\alpha_t$ càng vang dội; cây nào đoán bừa $\\epsilon_t = 0,5$ thì tiếng nói $\\alpha_t = 0$!",
        "Ngay sau đó là bước chuyển giao cho cây vòng kế tiếp: những mẫu mà cây vừa rồi đã đoán ĐÚNG sẽ bị **thu nhỏ thẻ trọng số** đi (nhân $e^{-\\alpha_t}$), còn những mẫu bị đoán SAI được **phóng to thẻ trọng số** lên gấp bội (nhân $e^{+\\alpha_t}$, rồi chia chuẩn hóa cho tổng các thẻ lại bằng $1$). Thế là cây tiếp theo bước vào bắt buộc phải dồn tâm sức giải quyết bằng được những ca khó đang đeo thẻ trọng số khổng lồ kia!",
      ],
    },
    visuals: [
      {
        kind: "flow",
        heading: "Vòng lặp 4 bước tại lượt thứ t của AdaBoost (với nhãn y ∈ {−1, +1})",
        items: [
          { badge: "1. Chấm lỗi trọng số", title: "$\\epsilon_t = \\sum_{h_t(x_i) \\ne y_i} D_i$", text: "Cộng thẻ trọng số hiện hành $D_i$ của các mẫu đoán sai (cần $0 < \\epsilon_t < 0,5$).", tone: "blue" },
          { badge: "2. Cấp phiếu bầu α_t", title: "$\\alpha_t = \\frac{1}{2}\\ln\\frac{1-\\epsilon_t}{\\epsilon_t} > 0$", text: "Lỗi $\\epsilon_t$ càng bé thì quyền lực lá phiếu $\\alpha_t$ của cây $t$ càng cao!", tone: "green" },
          { badge: "3. Đổi trọng số mẫu", title: "Sai $\\times e^{+\\alpha_t}$ · Đúng $\\times e^{-\\alpha_t}$", text: "Sau đó chia tổng để chuẩn hóa $\\sum D_i' = 1$ cho vòng $t+1$.", tone: "amber" },
          { badge: "4. Bỏ phiếu chung cuộc", title: "$H(x) = \\operatorname{sign}\\sum_t \\alpha_t h_t(x)$", text: "Cộng tất cả phiếu có trọng số rồi lấy dấu $+1$ hay $-1$.", tone: "red" },
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Trọng số phiếu bầu alpha_t bằng một nửa ln của (1 trừ lỗi epsilon_t) chia epsilon_t; trọng số mẫu mới Dᵢ' tỷ lệ với Dᵢ cũ nhân e mũ (−alpha_t nhân yᵢ nhân h_t(xᵢ)); và bộ phân loại cuối lấy dấu của tổng các phiếu alpha_t h_t(x).",
    anatomy: [
      { sym: "\\epsilon_t = \\sum_{\\text{sai}} D_i", role: "Lỗi theo trọng số hiện tại", color: "red", name: "KHÔNG phải chỉ đếm đầu mẫu chia N!", desc: "Chỉ ở vòng 1 khi $D_i = 1/N$ thì $\\epsilon_1$ mới trùng tỷ lệ đếm mẫu sai; từ vòng 2 trở đi phải cộng đúng các $D_i$ hiện hành của mẫu sai!" },
      { sym: "\\alpha_t = \\frac{1}{2}\\ln\\frac{1-\\epsilon_t}{\\epsilon_t}", role: "Quyền lực của cây t", color: "green", name: "Trọng số lá phiếu của weak learner", desc: "Khi $\\epsilon_t = 0,5$ thì $\\ln(1) = 0 \\Rightarrow \\alpha_t = 0$. Khi $\\epsilon_t = 0$ (cây hoàn hảo!) thì mẫu số bằng $0$ nên phải **xử lý dừng sớm riêng** tránh lỗi chia $0$." },
      { sym: "e^{-\\alpha_t y_i h_t(x_i)}", role: "Nhân phóng / thu thẻ mẫu", color: "amber", name: "Dùng dấu của tích yᵢ·h_t(xᵢ) ∈ {±1}", desc: "Đoán đúng ($y_i h_t = +1$) → nhân $e^{-\\alpha_t} < 1$ (giảm nhẹ); đoán sai ($y_i h_t = -1$) → dấu trừ gặp dấu trừ thành nhân **$e^{+\\alpha_t} > 1$** (tăng mạnh!)." },
    ],
    simTitle: "Kéo lỗi ε_t để xem quả cầu Mẫu Sai phình to gấp mấy lần Mẫu Đúng!",
    simPrompt: "Ở mức mặc định ε_t = 0.10 (đúng ví dụ bài học), nhìn hai hình tròn: mẫu sai được nhân ~3 trong khi mẫu đúng nhân ~1/3 (chênh nhau 9 lần!). Kéo thử ε_t tiến sát 0.49 để thấy hai quả cầu co về bằng nhau và α_t → 0.",
    walkthrough: {
      title: "Tính tay α_t và Tỷ lệ phóng đại mẫu sai khi ε_t = 0,1",
      setup: "Ở vòng $t$, bộ phân loại yếu $h_t$ đạt tổng trọng số mẫu sai là $\\epsilon_t = 0,10$. Tính hệ số phiếu bầu $\\alpha_t$ và cho biết tỷ lệ trọng số giữa một mẫu bị đoán sai so với một mẫu đoán đúng thay đổi gấp bao nhiêu lần sau bước cập nhật.",
      steps: [
        { title: "Tính trọng số phiếu bầu α_t", text: "Thay $\\epsilon_t = 0,1$ vào tỷ số $(1 - 0,1) / 0,1 = 0,9 / 0,1 = 9$:", calc: "$\\alpha_t = \\frac{1}{2}\\ln(9) = \\ln(\\sqrt{9}) = \\ln(3) \\approx 1,0986$" },
        { title: "Tính thừa số nhân cho mẫu sai và mẫu đúng (trước chuẩn hóa)", text: "Nhờ $\\alpha_t = \\ln 3$, hàm mũ $e^{\\alpha_t}$ ra con số nguyên cực đẹp:", calc: "Mẫu SAI nhân $e^{+\\ln 3} = 3$; $\\qquad$ Mẫu ĐÚNG nhân $e^{-\\ln 3} = \\frac{1}{3}$" },
        { title: "So sánh tỷ lệ tương đối Sai / Đúng", text: "Dù lát nữa cả hai cùng chia cho hằng số chuẩn hóa $Z_t$, tỷ số giữa chúng đã tăng vọt lên:", calc: "Tỷ lệ tương đối tăng $\\frac{3}{1/3} = e^{2\\alpha_t} = 9$ lần!" },
      ],
    },
    summary: {
      dos: [
        "Nhớ mẹo tính nhẩm siêu tốc không cần bấm máy khi gặp $\\alpha_t = \\frac{1}{2}\\ln\\frac{1-\\epsilon}{\\epsilon}$: thừa số nhân mẫu sai luôn là $e^{\\alpha_t} = \\sqrt{\\frac{1-\\epsilon}{\\epsilon}}$, và tỷ số phóng đại Sai/Đúng luôn là $e^{2\\alpha_t} = \\frac{1-\\epsilon}{\\epsilon}$!",
        "Nhớ chuẩn hóa lại mảng $D_i'$ (chia cho tổng $\\sum_j D_j'$) sau mỗi vòng để $D$ luôn là một phân phối xác suất hợp lệ cộng bằng $1$.",
        "Đảm bảo nhãn lớp được mã hóa thành **$\\{-1, +1\\}$** trước khi áp dụng công thức $e^{-\\alpha y h(x)}$ và $\\operatorname{sign}\\sum \\alpha_t h_t(x)$.",
      ],
      donts: [
        "Đừng quên gót chân Achilles của AdaBoost: nếu tập dữ liệu có **nhãn bị gán nhầm (nhiễu nhãn / outliers)**, các điểm nhiễu ấy cứ bị đoán sai mãi nên trọng số $D_i$ của chúng bị nhân mũ phình to khổng lồ, kéo lệch cả chuỗi cây sau chạy theo nhiễu!",
        "Đừng lấy số mẫu sai chia $N$ để tính $\\epsilon_t$ ở các vòng $t \\ge 2$.",
        "Đừng bỏ qua trường hợp biên $\\epsilon_t = 0$ khi viết code (sẽ gây lỗi chia $0$ trong $\\ln$).",
      ],
      oral: "AdaBoost khởi tạo trọng số mẫu đều 1/N, ở mỗi vòng tính lỗi có trọng số ε_t < 0,5 để cấp phiếu α_t = ½ ln((1−ε_t)/ε_t), nhân tăng trọng số mẫu sai với e^(+α_t) và giảm mẫu đúng với e^(−α_t) rồi chuẩn hóa lại. Dự đoán cuối lấy dấu tổng phiếu Σα_t h_t(x); mô hình nhạy với nhiễu nhãn.",
    },
  },

  "gradient-boost": {
    intuition: {
      headline: "Gradient Boosting & XGBoost: Mỗi cây mới chỉ học cách lấp đúng “Phần thiếu hụt” của đội đi trước!",
      paragraphs: [
        "Nếu AdaBoost thúc các cây sau sửa sai bằng cách *thay đổi trọng số của từng mẫu*, thì **Gradient Boosting** chọn một con đường trực diện và tổng quát hơn nhiều: **giữ nguyên mẫu, đổi cột mục tiêu cần học thành PHẦN SAI SỐ CÒN DƯ**! Hãy tưởng tượng bạn đoán giá căn nhà thật là $y = 8$ tỷ: mô hình khởi đầu $F_0$ đoán $6$ tỷ (còn thiếu $+2$ tỷ). Cây thứ nhất bước vào không học đoán số $8$ nữa, mà chỉ học đoán con số phần dư $+2$ tỷ ấy! Để cẩn thận không bước quá đà gây học vẹt, ta chỉ cộng nhích một phần nhỏ của cây mới thông qua tốc độ học co bước $\\nu$ (`shrinkage`, ví dụ $\\nu = 0,1 \\Rightarrow F_1 = 6 + 0,1 \\times 2 = 6,2$ tỷ), rồi tính phần dư mới $8 - 6,2 = 1,8$ tỷ giao cho cây thứ hai!",
        "Tại sao lại có chữ **Gradient** trong tên gọi? Bởi vì với hàm lỗi bình phương $\\frac{1}{2}(y - F)^2$, đạo hàm theo dự đoán $F$ là $F - y$, nên **âm đạo hàm** $-\\frac{\\partial \\ell}{\\partial F}$ chính là phần dư $y - F$! Khi bạn đổi sang bất kỳ hàm mất mát khả vi nào khác (như hàm mất mát phân loại Log-loss hay Huber bền ngoại lai), bạn chỉ việc tính con số âm đạo hàm ấy (gọi là **phần dư giả — `pseudo-residual`**) làm mục tiêu cho cây hồi quy mới học theo — biến thuật toán thành cỗ máy vạn năng giải được cả Hồi quy lẫn Phân loại!",
        "**XGBoost (`eXtreme Gradient Boosting`)** — nhà vô địch thống trị các cuộc thi dữ liệu dạng bảng — nâng cấp Gradient Boosting lên tầm cao mới bằng hai vũ khí: (1) dùng **khai triển Taylor bậc hai** (lấy cả đạo hàm bậc nhất $g_i$ lẫn độ cong đạo hàm bậc hai $h_i$ trên từng mẫu để bước chuẩn xác hơn); và (2) cộng thẳng **thuế phạt độ phức tạp của cây** ($\\gamma$ phạt số lượng lá + $\\lambda$ phạt chuẩn L2 trọng số lá), từ đó giải ra công thức đóng tính điểm tối ưu cho mỗi chiếc lá cực gọn: $w_{\\text{leaf}}^* = -\\frac{\\sum g_i}{\\sum h_i + \\lambda}$!",
      ],
    },
    visuals: [
      {
        kind: "flow",
        heading: "Chuỗi cộng dồn từng bước nhỏ của Gradient Boosting",
        items: [
          { badge: "Khởi tạo F₀", title: "Dự đoán hằng nền", text: "Ví dụ với MSE thì $F_0$ là trung bình cộng các $y_i$ của tập train.", tone: "blue" },
          { badge: "Tính Phần dư giả", title: "$r_{im} = -\\frac{\\partial \\ell(y_i, F_i)}{\\partial F_i}$", text: "Với lỗi bình phương $\\frac{1}{2}(y-F)^2$, phần dư chính là $y_i - F_{m-1}(x_i)$.", tone: "amber" },
          { badge: "Fit cây mới & Cộng co", title: "$F_m = F_{m-1} + \\nu h_m(x)$", text: "Cây $h_m$ học khớp theo $r_{im}$, nhân tốc độ học $\\nu$ rồi cộng tích lũy!", tone: "green" },
        ],
      },
      {
        kind: "cards",
        heading: "Phân biệt nhanh Random Forest và XGBoost khi vấn đáp",
        items: [
          { badge: "Random Forest (Họ Bagging)", title: "Cây sâu · Độc lập · Song song", text: "Các cây không biết sự tồn tại của nhau, trồng song song để giảm **Variance**.", tone: "blue" },
          { badge: "XGBoost (Họ Gradient Boosting)", title: "Cây nông · Phụ thuộc thứ tự · Tuần tự", text: "Cây sau học đạo hàm bậc 1 & bậc 2 từ dự đoán cây trước, kèm phạt $\\gamma, \\lambda$; trồng quá nhiều vòng sẽ quá khớp!", tone: "green" },
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Phần dư giả r_{im} bằng âm đạo hàm riêng của hàm mất mát theo dự đoán hiện tại Fᵢ; mô hình mới F_m bằng F_{m-1} cộng tốc độ học nu nhân cây mới h_m; riêng trong XGBoost trọng số tối ưu của một lá bằng âm tổng các gradient bậc nhất chia cho (tổng các đạo hàm bậc hai cộng hệ số phạt L2 lambda).",
    anatomy: [
      { sym: "r_{im} = -\\frac{\\partial \\ell}{\\partial F_i}", role: "Mục tiêu cây thứ m", color: "amber", name: "Âm gradient trong không gian hàm (Pseudo-residual)", desc: "Hãy nhìn kỹ: đạo hàm lấy theo **giá trị dự đoán $F_i$** (chứ không phải theo tham số $w$). Nhờ đó kể cả bài **phân loại**, các cây thành phần $h_m$ bên trong Gradient Boosting vẫn là **cây hồi quy** dự báo số thực $r_{im}$!" },
      { sym: "\\nu \\in (0, 1]", role: "Shrinkage (Co bước)", color: "blue", name: "Tốc độ học kìm bước cộng", desc: "$\\nu$ nhỏ (như $0,05$ hay $0,1$) giúp mô hình tiến từng bước mịn màng, tổng quát hóa tốt hơn nhiều so với cộng thẳng $\\nu = 1$, đổi lại cần nhiều vòng cây hơn." },
      { sym: "g_i,\\ h_i\\ \\text{và}\\ G,\\ H", role: "Taylor bậc 2 (XGBoost)", color: "green", name: "Đạo hàm bậc 1 và bậc 2 gom trong lá", desc: "$G = \\sum_{i \\in \\text{leaf}} g_i$ và $H = \\sum_{i \\in \\text{leaf}} h_i$ (cần $H + \\lambda > 0$ để mẫu số dương)." },
      { sym: "-\\frac{G}{H + \\lambda}\\ \\text{và}\\ \\gamma", role: "Nghiệm lá & Phạt tách lá", color: "red", name: "Trọng số lá tối ưu có điều chuẩn của XGBoost", desc: "$\\lambda \\ge 0$ dưới mẫu số co nhỏ điểm lá chống quá khớp; còn $\\gamma$ là chi phí mở thêm lá mới (chỉ tách nhánh khi mức giảm mục tiêu vượt quá $\\gamma$!)." },
    ],
    simTitle: "Xem các cây Gradient Boosting đánh tiếp sức lấp dần khoảng trống tới Đích",
    simPrompt: "Kéo thanh Số cây đánh tiếp sức từ 0 lên 5 cây và đổi thử Tốc độ học ν giữa 0.4 và 1.0: quan sát từng khúc màu mới sinh ra luôn nhắm vào phần xám còn thiếu r = y − F!",
    walkthrough: {
      title: "Tính tay 1 bước cập nhật Gradient Boosting và Trọng số lá XGBoost",
      setup: "Phần 1: Hai mẫu có nhãn thật $y = (5, 8)$, dự đoán hiện tại $F = (4, 6)$, tốc độ học $\\nu = 0,1$ với hàm mất mát $\\frac{1}{2}(y - F)^2$. Giả sử cây mới $h_m$ khớp chính xác phần dư. Phần 2: Một nút lá của XGBoost có tổng gradient $G = -6$, tổng Hessian $H = 3$ và hệ số phạt $\\lambda = 1$; tính trọng số tối ưu của lá đó.",
      steps: [
        { title: "Tính phần dư r = y − F cho hai mẫu và cập nhật F mới", text: "Phần dư là $(5-4,\\ 8-6) = (1,\\ 2)$. Nhân $\\nu = 0,1$ rồi cộng vào $F$ cũ:", calc: "$F_{\\text{mới}} = (4,\\ 6) + 0,1 \\times (1,\\ 2) = (4,1;\\ 6,2)$ (tiến gần về $(5, 8)$ một cách thận trọng!)" },
        { title: "Tính trọng số lá tối ưu của XGBoost", text: "Thay $G = -6, H = 3, \\lambda = 1$ vào $-G / (H + \\lambda)$ (cẩn thận dấu trừ đằng trước gặp $G = -6$ thành dương!):", calc: "$w_{\\text{leaf}}^* = -\\frac{-6}{3 + 1} = \\frac{6}{4} = +1,5$" },
      ],
    },
    summary: {
      dos: [
        "Nhớ rõ: **Gradient Boosting giải được cả Hồi quy lẫn Phân loại** (bằng cách đổi hàm mất mát $\\ell$ sang log-loss / softmax cross-entropy rồi lấy âm đạo hàm!).",
        "Xếp đúng phả hệ gia đình: **XGBoost thuộc họ Gradient Boosting** (cây phụ thuộc tuần tự), còn **Random Forest thuộc họ Bagging** (cây độc lập song song).",
        "Dùng tập `validation` (kèm dừng sớm `early_stopping_rounds`) để chọn số vòng cây vì trong Boosting tăng số cây quá đà có thể gây quá khớp.",
      ],
      donts: [
        "Đừng quên dấu trừ phía trước trong cả hai công thức: phần dư giả $r_{im} = \\mathbf{-}\\partial \\ell / \\partial F_i$ và trọng số lá XGBoost $w^* = \\mathbf{-}G / (H + \\lambda)$!",
        "Đừng nói mọi hàm mất mát đều có phần dư giả là $y - F$: công thức $y - F$ chỉ riêng cho lỗi bình phương, còn hàm lỗi khác phải lấy đúng âm đạo hàm!",
        "Đừng huấn luyện cây thứ $2$ song song cùng lúc với cây thứ $1$ trong Boosting.",
      ],
      oral: "Gradient Boosting khởi tạo dự đoán nền rồi ở mỗi vòng huấn luyện một cây mới khớp theo âm đạo hàm của loss theo dự đoán hiện tại (pseudo-residual, bằng y − F với lỗi bình phương) và cộng dồn với hệ số co ν. XGBoost mở rộng bằng xấp xỉ Taylor bậc hai và điều chuẩn, cho trọng số lá tối ưu −G/(H + λ) và chỉ tách lá khi độ lợi vượt chi phí phạt γ.",
    },
  },

  chia: {
    intuition: {
      headline: "Chia dữ liệu đánh giá: Từ Hold-out một nhát cắt đến Phân tầng và LOOCV",
      paragraphs: [
        "Chương 8 tổng kết kỹ năng sống còn quyết định một dự án Học máy thành công hay thất bại ngoài đời thực: **Đánh giá thực nghiệm (`Empirical Evaluation`)**. Câu hỏi trung tâm là: *“Trên những dữ liệu tương lai chưa từng xuất hiện, mô hình sẽ làm tốt cỡ nào?”*.",
        "Cách đơn giản và rẻ nhất là **Hold-out**: cắt bảng dữ liệu thành 2 phần rời nhau (`Train` để học và `Test` để chấm; nếu cần dò siêu tham số thì tách thêm `Validation`). Nhược điểm của một lần cắt ngẫu nhiên là hên xui — nhỡ toàn ca khó rơi hết vào tập Test thì sao? Để khắc phục khi dữ liệu phân loại bị lệch (ví dụ $90\\%$ email thường, chỉ $10\\%$ email lừa đảo), ta dùng **Chia phân tầng (`Stratified split`)**: đảm bảo rút theo đúng tỷ lệ sao cho cả tập Train lẫn tập Test đều giữ nguyên cơ cấu $90\\%$ – $10\\%$ y hệt tập gốc!",
        "Muốn bớt hên xui hơn nữa, ta có **Repeated Hold-out** (chia ngẫu nhiên lặp lại nhiều lần rồi lấy trung bình, lưu ý các tập test giữa các lần có thể chồng lấn nhau), hoặc chuẩn mực nhất là **K-fold Cross-Validation** (chia thành $K$ túi **rời nhau**, mỗi mẫu được chấm kiểm định đúng $1$ lần). Trường hợp đẩy $K$ lên tối đa bằng đúng tổng số mẫu **$K = N$** gọi là **LOOCV (`Leave-One-Out`)**: mỗi lượt lấy $N - 1$ mẫu đi học để chấm cho đúng $1$ mẫu lẻ còn lại, xoay đủ $N$ lượt!",
      ],
    },
    visuals: [
      {
        kind: "table",
        heading: "Đặt lên bàn cân 4 chiến lược chia dữ liệu đánh giá",
        headers: ["Phương pháp", "Số lần phải Fit (cho 1 cấu hình)", "Đặc điểm tập đánh giá", "Khi nào nên dùng?"],
        rows: [
          ["**Hold-out (Phân tầng)**", "$1$ lần", "1 tập rời duy nhất, giữ đúng tỷ lệ lớp", "Dữ liệu rất lớn hoặc mô hình huấn luyện quá nặng"],
          ["**Repeated Hold-out**", "$R$ lần", "Các tập test qua $R$ lần có thể **chồng nhau**", "Muốn giảm may rủi của 1 lần cắt đơn"],
          ["**K-fold CV**", "$K$ lần ($5$ hoặc $10$)", "$K$ fold **đôi một rời nhau**, phủ kín $N$ mẫu", "Lựa chọn cân bằng tiêu chuẩn nhất"],
          ["**LOOCV ($K = N$)**", "$N$ lần (Rất đắt!)", "Mỗi lượt chỉ chấm đúng $1$ mẫu, học trên $N-1$ mẫu", "Khi dữ liệu cực kỳ hiếm (vài chục mẫu)"],
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Rủi ro ước lượng bằng kiểm định chéo R-mũ-CV bằng 1/N nhân tổng qua K túi kiểm định V_k của lỗi trên từng mẫu xᵢ thuộc V_k, chấm bởi mô hình f_{-k} đã được huấn luyện khi loại bỏ túi V_k ra ngoài.",
    anatomy: [
      { sym: "V_1, \\dots, V_K", role: "Phân hoạch rời nhau", color: "blue", name: "K túi đánh giá không giao nhau", desc: "Trong một chu kỳ K-fold chuẩn, hai túi $V_j$ và $V_k$ bất kỳ không trùng mẫu nào, và gộp đủ $K$ túi lại vừa khít toàn tập $N$ mẫu." },
      { sym: "f_{-k}", role: "Mô hình sạch không nhìn V_k", color: "green", name: "Huấn luyện trên N − |V_k| mẫu còn lại", desc: "Ký hiệu dấu trừ $-k$ nhắc nhở dứt khoát: mẫu $x_i \\in V_k$ hoàn toàn vắng mặt trong lúc học $f_{-k}$." },
      { sym: "K = N\\ (\\text{LOOCV})", role: "Trường hợp biên", color: "red", name: "Leave-One-Out Cross-Validation", desc: "Tận dụng tối đa dữ liệu học ($N-1$ mẫu/lượt, ít chệch), nhưng tốn gấp $N$ lần thời gian fit và các tập train trùng nhau gần hết!" },
    ],
    simTitle: "So sánh trực quan Chia Phân tầng (Stratified) và Chia ngẫu nhiên thường trên lớp hiếm",
    simPrompt: "Bấm chuyển qua lại giữa hai nút ở trên: xem cách Chia ngẫu nhiên thường dễ để lọt một Fold rỗng không có ca hiếm nào (0%), trong khi Chia phân tầng giữ chuẩn 10% lớp hiếm ở mọi Fold!",
    walkthrough: {
      title: "Tính cỡ tập Train/Validation và số lượt Fit cho K-fold & LOOCV",
      setup: "Tập dữ liệu có $N = 120$ mẫu (gồm $108$ mẫu Âm và $12$ mẫu Dương — chiếm $10\\%$). So sánh phương án chia Stratified $6$-fold và phương án LOOCV cho $1$ cấu hình mô hình.",
      steps: [
        { title: "Với Stratified 6-fold (K = 6)", text: "Mỗi fold có $120 / 6 = 20$ mẫu và bảo toàn tỷ lệ $10\\%$ Dương (tức $2$ Dương, $18$ Âm mỗi fold):", calc: "Cần **6 lần fit**; mỗi lần học trên **100 mẫu** ($90$ Âm, $10$ Dương) và kiểm định trên **20 mẫu** ($18$ Âm, $2$ Dương)" },
        { title: "Với LOOCV (K = N = 120)", text: "Mỗi lượt chỉ giữ lại đúng $1$ mẫu để kiểm định:", calc: "Cần **120 lần fit**; mỗi lần học trên **119 mẫu** và kiểm định trên **1 mẫu**" },
      ],
    },
    summary: {
      dos: [
        "Ghim chặt câu bẫy kinh điển: **Chia phân tầng (`Stratified`) là giữ nguyên tỷ lệ các lớp giống tập gốc** (ví dụ gốc $90/10$ thì mỗi fold cũng $90/10$), **TUYỆT ĐỐI KHÔNG PHẢI cắt bớt hay nhân bản để ép hai lớp thành bằng nhau $50/50$**!",
        "Nếu một bệnh nhân / một người dùng có nhiều dòng dữ liệu, phải chia theo nhóm đối tượng để cùng một người không vừa nằm ở Train vừa nằm ở Validation/Test.",
        "Nếu bài toán dự báo chuỗi thời gian tương lai, phải chia theo trật tự thời gian (học quá khứ, chấm tương lai) chứ không bốc xáo trộn ngẫu nhiên.",
      ],
      donts: [
        "Đừng nhầm Repeated Hold-out với K-fold: trong Repeated Hold-out các tập đánh giá qua nhiều lần rút có thể chồng lên nhau, còn trong 1 vòng K-fold các fold đánh giá hoàn toàn rời nhau.",
        "Đừng đánh đồng “Đánh giá lý thuyết” (chứng minh cận sai số, độ phức tạp dưới giả thiết toán học) với “Đánh giá thực nghiệm” (đo trên dữ liệu mẫu theo giao thức lặp lại được).",
        "Đừng dùng LOOCV cho mạng nơ-ron sâu trên hàng chục nghìn mẫu trừ khi bạn muốn chờ hàng chục nghìn lần huấn luyện!",
      ],
      oral: "Đánh giá thực nghiệm ước lượng chất lượng trên mẫu mới bằng giao thức lặp lại được: Hold-out tách rời 1 lần rẻ nhưng nhạy cách chia; Stratified split bảo toàn tỷ lệ lớp gốc (không phải ép 50/50); K-fold xoay vòng K phần rời nhau cần K lần fit; còn LOOCV là K=N tận dụng dữ liệu tối đa nhưng cần N lần fit.",
    },
  },

  chon: {
    intuition: {
      headline: "Chọn mô hình vs Đánh giá cuối cùng & Căn bệnh thầm lặng mang tên Rò rỉ dữ liệu (Data Leakage)",
      paragraphs: [
        "Trong công việc thực tế có hai động từ nghe giống nhau nhưng phải tách thành hai phòng ban độc lập: **Chọn mô hình (`Model Selection`)** là so tài giữa các thuật toán (SVM, Random Forest, MLP...) hoặc các mức siêu tham số ($C, \\gamma, \\lambda$, ngưỡng cắt...) trên tập `Validation` / `K-fold` để tìm ra nhà vô địch $\\lambda^*$. Còn **Đánh giá mô hình (`Model Assessment`)** là sau khi đã khóa sổ chốt xong nhà vô địch ấy rồi, đem đo nó đúng 1 lần trên tập `Test` độc lập để báo cáo với khách hàng xem ra trận thật nó đạt bao nhiêu điểm.",
        "Nếu bạn xem điểm trên tập `Test`, thấy hơi thấp nên quay lại chỉnh $C$ từ $1$ lên $10$, chạy lại `Test` thấy tăng điểm rồi lấy con số mới ấy đem đi báo cáo — xin chia buồn, ngay khoảnh khắc bạn dùng kết quả `Test` để đổi quyết định, **tập `Test` đã bị giáng chức thành tập `Validation`** và điểm số báo cáo của bạn đã bị thổi phồng lạc quan giả tạo!",
        "Tinh vi hơn nữa là căn bệnh **Rò rỉ qua bước tiền xử lý**: rất nhiều người mới viết code gọi `scaler.fit_transform(X_toan_bo)` hoặc `pca.fit_transform(X_toan_bo)` trên cả bảng dữ liệu *trước khi* gọi `train_test_split`! Dù lúc sau bộ phân loại không nhìn nhãn `y_test`, nhưng trung bình, độ lệch chuẩn và hướng phương sai của `X_test` đã lén chui vào mô hình ngay từ dòng code đầu tiên!",
      ],
    },
    visuals: [
      {
        kind: "flow",
        heading: "Quy trình chuẩn không tì vết (Hoặc dùng Nested CV lồng 2 vòng khi ít dữ liệu)",
        items: [
          { badge: "Khóa két Test", title: "Tách Test trước tiên 🔒", text: "Định sẵn thước đo chính (ví dụ Macro-F1) và danh sách $H$ ứng viên.", tone: "red" },
          { badge: "Vòng trong: Chọn λ*", title: "Chạy K-fold ($H \\times K$ lần fit)", text: "Nhốt cả `Scaler` lẫn `PCA` vào trong Pipeline để chỉ fit trên phần Train từng fold!", tone: "blue" },
          { badge: "Fit chốt & Đo cuối", title: "Thêm 1 lần fit → Mở Test", text: "Tổng cộng $HK + 1$ lần fit; đo Test đúng 1 lần lấy $\\widehat R_{\\rm final}$.", tone: "green" },
        ],
      },
      {
        kind: "cards",
        heading: "Ngoài điểm Accuracy/F1, slide yêu cầu kỹ sư cân nhắc thêm 5 tiêu chí thực chiến nào?",
        items: [
          { badge: "Tài nguyên", title: "Thời gian & Bộ nhớ", text: "Tốc độ huấn luyện, độ trễ suy luận (mili-giây) và RAM/dung lượng lưu trữ.", tone: "blue" },
          { badge: "Độ bền & Mở rộng", title: "Chịu nhiễu, thiếu dữ liệu & Scalability", text: "Khi dữ liệu bẩn, khuyết cột hoặc tăng gấp 100 lần thì mô hình có chịu nổi không.", tone: "amber" },
          { badge: "Con người tin cậy", title: "Khả năng diễn giải & Độ phức tạp", text: "Y tế, tín dụng thường cần giải thích rõ lý do từ chối chứ không chỉ hộp đen phức tạp.", tone: "green" },
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Cấu hình tối ưu lambda-sao là cấu hình trong tập ứng viên Lambda làm rủi ro trên tập kiểm định nhỏ nhất; sau đó hiệu năng báo cáo cuối cùng R-mũ-final được đo trên tập test độc lập đối với mô hình đã chốt f_{lambda-sao}.",
    anatomy: [
      { sym: "\\lambda^* = \\arg\\min \\widehat R_{\\rm val}", role: "Khâu Chọn (Selection)", color: "blue", name: "Chốt siêu tham số trên Validation", desc: "Lưu ý đổi $\\arg\\min$ (với lỗi Loss như MSE, BCE) thành **$\\arg\\max$** khi thước đo là điểm thưởng càng cao càng tốt (như Accuracy, F1)!" },
      { sym: "\\widehat R_{\\rm test}(f_{\\lambda^*})", role: "Khâu Đánh giá (Assessment)", color: "green", name: "Đo độc lập trên Test 1 lần cuối", desc: "Ước lượng không chệch cho hiệu năng thực tế của mô hình đã chọn." },
      { sym: "H \\cdot K + 1", role: "Tổng số lượt huấn luyện", color: "amber", name: "Đếm số lần gọi fit chuẩn", desc: "Thử $H$ cấu hình qua $K$ fold mất $HK$ lần fit để chọn $\\lambda^*$, cộng $1$ lần fit lại mô hình $\\lambda^*$ trên toàn bộ dữ liệu phát triển." },
    ],
    simTitle: "Soi chiếu Quy trình Chuẩn vs Quy trình Rò rỉ dữ liệu qua Scaler",
    simPrompt: "Bấm chuyển giữa Quy trình CHUẨN và Quy trình SAI: xem chính xác dòng lệnh chuẩn hóa đặt sai vị trí làm rò rỉ thống kê của tập Test trước cả khi huấn luyện bộ phân loại như thế nào!",
    walkthrough: {
      title: "Đếm số lần Fit và Kiểm tra quy trình so sánh SVM với Random Forest",
      setup: "Để phân loại tin tức, bạn tách riêng tập Test, còn tập phát triển dùng $10$-fold CV để chọn hệ số $C \\in \\{0.1, 1, 10, 100\\}$ cho Linear SVM (kèm chuẩn hóa TF-IDF bên trong từng fold). Hỏi riêng phần SVM này cần bao nhiêu lần fit trước khi đem đo trên Test?",
      steps: [
        { title: "Tính số lần fit trong vòng chọn siêu tham số C", text: "Có $H = 4$ ứng viên giá trị $C$, mỗi ứng viên chạy qua $K = 10$ fold (mỗi lượt fit mới cả bộ biến đổi văn bản lẫn SVM trên 9 fold train):", calc: "$H \\times K = 4 \\times 10 = 40$ lần fit" },
        { title: "Cộng lượt fit chốt cấu hình thắng cuộc", text: "Sau khi tìm được $C^*$ có điểm CV trung bình cao nhất, fit lại toàn bộ pipeline với $C^*$ trên cả tập phát triển ($10$ fold gộp lại):", calc: "Tổng cộng $= 40 + 1 = 41$ lần fit (sau đó mới chấm trên tập Test đúng $1$ lần)" },
      ],
    },
    summary: {
      dos: [
        "Trong `scikit-learn`, luôn bọc `Pipeline([('scaler', StandardScaler()), ('pca', PCA()), ('clf', SVC())])` rồi mới đưa cả `Pipeline` vào `GridSearchCV` — thư viện sẽ tự động fit scaler/PCA chỉ trên phần train của từng fold!",
        "Hiểu **Nested CV (Kiểm định chéo lồng nhau)**: vòng CV bên trong làm nhiệm vụ `Model Selection` chọn siêu tham số, vòng CV bên ngoài làm nhiệm vụ `Model Assessment` đo hiệu năng của toàn bộ quy trình chọn.",
        "Nhớ khóa cả việc **chọn ngưỡng xác suất** và **chọn đặc trưng** ở bên trong tập train/validation, không chọn ngưỡng nhìn từ tập test.",
      ],
      donts: [
        "Đừng bao giờ chạy `scaler.fit`, `imputer.fit`, `pca.fit` hay lọc chọn đặc trưng trên toàn bộ dữ liệu trước khi chia `train/test`!",
        "Đừng lấy điểm tốt nhất trong số $H$ cấu hình chạy trên tập `test` làm con số báo cáo.",
        "Đừng chỉ nhìn duy nhất cột Accuracy khi chọn mô hình triển khai thực tế mà bỏ quên chi phí thời gian, bộ nhớ, độ chịu nhiễu và khả năng diễn giải.",
      ],
      oral: "Model selection chọn họ mô hình và siêu tham số trên validation/CV, còn model assessment đo hiệu năng cấu hình đã chốt trên tập test độc lập (tổng cộng HK + 1 lần fit, hoặc dùng Nested CV). Mọi bước tiền xử lý như scaler hay PCA phải fit bên trong train để chống rò rỉ dữ liệu, đồng thời cân nhắc thêm tốc độ, bộ nhớ, chịu nhiễu và khả năng diễn giải.",
    },
  },

  "nham-lan": {
    intuition: {
      headline: "Ma trận nhầm lẫn, Precision & Recall: Vạch trần chiếc bẫy “Độ chính xác 99% ảo”!",
      paragraphs: [
        "Hãy nghe câu chuyện kinh điển khiến mọi người mới học đều giật mình: bệnh viện triển khai AI tầm soát một căn bệnh hiếm (cứ $100$ người đến khám có $99$ người khỏe mạnh và $1$ người mắc bệnh thật). Một lập trình viên viết đúng 1 dòng lệnh lười biếng: `luôn phán tất cả mọi người là KHỎE MẠNH`! Đem chấm tỷ lệ đúng chung (**`Accuracy`**), dòng lệnh vô tích sự ấy đạt tới **$99 / 100 = 99\\%$** — nghe tưởng siêu việt nhưng thực chất nó **bỏ lọt $100\\%$ người bệnh**!",
        "Để không bao giờ bị con số Accuracy hào nhoáng đánh lừa khi lớp cần tìm rất hiếm, ta phải mổ xẻ kết quả phân loại ra chiếc bàn $2 \\times 2$ gọi là **Ma trận nhầm lẫn (`Confusion Matrix`)**. Chọn lớp mục tiêu cần săn tìm gọi là **Dương (`Positive` — Có bệnh / Gian lận / Thư rác)** và lớp bình thường là **Âm (`Negative`)**, 4 ô của bảng ghi lại rành mạch 4 kịch bản: **$TP$** (bắt trúng Dương thật), **$TN$** (loại đúng Âm thật), **$FP$** (báo động giả — Âm mà hô nhầm thành Dương) và **$FN$** (bỏ sót — Dương thật mà để sổng thành Âm)!",
        "Từ 4 con số đếm đó sinh ra cặp kính hiển vi soi thẳng vào lớp Dương: **Precision (Độ chuẩn xác của lời cảnh báo)** hỏi *“Trong tất cả những lần máy hú còi báo Dương ($TP + FP$), có bao nhiêu phần trăm là Dương thật?”*; còn **Recall (Độ phủ / Độ nhạy)** hỏi *“Trong tổng số toàn bộ ca Dương thật đang có ngoài đời ($TP + FN$), máy tóm được bao nhiêu phần trăm?”*!",
      ],
    },
    visuals: [
      {
        kind: "cards",
        heading: "Mẹo dịch nghĩa 2 chữ cái tiếng Anh (T/F + P/N) không bao giờ lộn suốt đời!",
        items: [
          { badge: "Chữ thứ hai (P hoặc N)", title: "LÀ LỜI MÁY ĐOÁN!", text: "`_P` = Máy đoán Dương; `_N` = Máy đoán Âm. Cứ nhìn chữ cái thứ hai là biết máy phán cái gì!", tone: "blue" },
          { badge: "Chữ thứ nhất (T hoặc F)", title: "MÁY ĐOÁN ĐÚNG HAY TRẬT?", text: "`T_` (True) = Máy đoán trúng sự thật; `F_` (False) = Máy đoán trật! Ví dụ `FN` = Máy đoán Âm (`N`), nhưng trật (`F`) → sự thật là Dương bị bỏ sót!", tone: "green" },
        ],
      },
      {
        kind: "flow",
        heading: "Hai câu hỏi tách biệt của Precision và Recall",
        items: [
          { badge: "Precision = TP / (TP + FP)", title: "Còi báo động có đáng tin không?", text: "Mẫu số là **tổng số ca máy báo Dương**. Sợ bắt oan / báo giả ($FP$) → cần Precision cao!", tone: "blue" },
          { badge: "Recall = TP / (TP + FN)", title: "Có để lọt lưới ca thật nào không?", text: "Mẫu số là **tổng số ca Dương thật sự**. Sợ bỏ sót bệnh/kẻ gian ($FN$) → cần Recall cao!", tone: "amber" },
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Accuracy bằng tổng hai ô đoán đúng (TP + TN) chia tổng mẫu N; Precision bằng số dương bắt trúng TP chia tổng số ca máy dự đoán dương (TP + FP); Recall bằng TP chia tổng số ca dương thật ngoài thực tế (TP + FN).",
    anatomy: [
      { sym: "TP + FP + FN + TN = N", role: "Bảo toàn tổng số mẫu", color: "blue", name: "Bốn ô cộng lại bằng đúng cỡ tập đánh giá", desc: "Theo quy ước của slide: **Hàng là Nhãn thật, Cột là Nhãn dự đoán** (nên tổng hàng Dương là $TP + FN$, tổng cột Dương là $TP + FP$)." },
      { sym: "P = \\frac{TP}{TP + FP}", role: "Chia theo nhóm Báo Dương", color: "green", name: "Precision (Độ chính xác dương)", desc: "Nếu máy không bao giờ dám báo Dương ($TP = 0, FP = 0$), mẫu số bằng $0$ nên phải ghi rõ không xác định hoặc công bố quy ước (như gán $0$)." },
      { sym: "R = \\frac{TP}{TP + FN}", role: "Chia theo nhóm Dương Thật", color: "amber", name: "Recall (Độ hồi tưởng / Độ nhạy Sensitivity)", desc: "Hoàn toàn không phụ thuộc vào $TN$ hay $FP$; đo trực tiếp khả năng **chống bỏ sót**." },
      { sym: "\\mathrm{MAE} = \\frac{1}{N}\\sum |y_i - \\hat y_i|", role: "Lưu ý cho bài Hồi quy", color: "red", name: "Hồi quy KHÔNG có ma trận nhầm lẫn!", desc: "Ma trận nhầm lẫn chỉ tồn tại cho bài **Phân loại**; còn đầu ra con số liên tục trong slide đo bằng sai số khoảng cách như MAE hay RMSE." },
    ],
    simTitle: " Bàn thí nghiệm Ma trận nhầm lẫn 2×2 & Kích hoạt thử “Bẫy đoán toàn Âm”!",
    simPrompt: "Bấm nút màu xanh Bẫy máy lười đoán toàn Âm ở trên để tận mắt thấy Accuracy vọt lên 98% trong khi Recall sập về 0%! Sau đó bấm nút Ví dụ chuẩn slide hoặc kéo 3 thanh TP, FP, FN để kiểm chứng.",
    walkthrough: {
      title: "Tính tay Accuracy, Precision, Recall từ bảng 4 ô (Chuẩn số liệu slide)",
      setup: "Trên $N = 100$ mẫu kiểm thử, bộ phân loại cho kết quả: $TP = 18$, $FP = 6$, $FN = 12$ và $TN = 64$.",
      steps: [
        { title: "Kiểm tra tổng N và tính Accuracy toàn bảng", text: "Tổng bốn ô $18 + 6 + 12 + 64 = 100$. Hai ô trên đường chéo đoán đúng là $TP + TN = 18 + 64 = 82$:", calc: "$\\mathrm{Accuracy} = \\frac{18 + 64}{100} = \\frac{82}{100} = 0,82\\ (82\\%)$" },
        { title: "Tính Precision (trong các ca máy báo Dương: 18 + 6 = 24 ca)", text: "Máy hú còi báo Dương $24$ lần, trúng thật $18$ lần (báo giả $6$ lần):", calc: "$\\mathrm{Precision} = \\frac{18}{18 + 6} = \\frac{18}{24} = 0,75\\ (75\\%)$" },
        { title: "Tính Recall (trong tổng số ca Dương thật: 18 + 12 = 30 ca)", text: "Ngoài đời có $30$ ca Dương thật, máy tìm ra $18$ ca và **bỏ sót $FN = 12$ ca**:", calc: "$\\mathrm{Recall} = \\frac{18}{18 + 12} = \\frac{18}{30} = 0,60\\ (60\\%)$" },
      ],
    },
    summary: {
      dos: [
        "Trước khi đọc bất kỳ bảng $2 \\times 2$ nào trong đề thi, **nhìn ngay tiêu đề Hàng và Cột** xem đề đang đặt Hàng = Thật hay Cột = Thật, và lớp nào đứng trước (Dương đứng đầu hay lớp `0` đứng đầu như `scikit-learn`!) để không bốc lộn $FP$ với $FN$!",
        "Kiểm tra mẫu số khác $0$ trước khi chia Precision và Recall.",
        "Luôn chỉ rõ lớp nào được chọn làm **lớp Dương (`Positive class`)** khi báo cáo Precision và Recall nhị phân.",
      ],
      donts: [
        "Đừng dùng một mình Accuracy để khen mô hình tốt trên dữ liệu mất cân bằng lớp nghiêm trọng.",
        "Đừng vẽ ma trận nhầm lẫn cho bài toán hồi quy dự đoán giá nhà hay nhiệt độ liên tục.",
        "Đừng học vẹt vị trí góc trên-phải là FN mà không đọc nhãn hàng/cột (xoay trục bảng là FP và FN đổi chỗ ngay!).",
      ],
      oral: "Với lớp dương xác định, ma trận nhầm lẫn tách N mẫu thành TP, FP, FN, TN. Accuracy = (TP+TN)/N dễ gây hiểu lầm khi lớp dương hiếm; Precision = TP/(TP+FP) đo độ tin cậy trong các ca báo dương, còn Recall = TP/(TP+FN) đo tỷ lệ ca dương thật được tìm thấy. Hồi quy không dùng bảng này mà dùng sai số như MAE, MSE.",
    },
  },

  f1: {
    intuition: {
      headline: "Điểm F1: Vị trọng tài nghiêm khắc không cho phép “Ăn gian một vế, bỏ mặc vế kia”!",
      paragraphs: [
        "Khi bạn cần so sánh hai mô hình để chọn ra 1 người chiến thắng duy nhất mà mô hình A có `(Precision = 90%, Recall = 50%)` còn mô hình B có `(Precision = 72%, Recall = 72%)`, bạn cần gộp Precision và Recall thành một con số điểm chung.",
        "Tại sao người ta không lấy trung bình cộng thông thường $(P + R)/2$? Vì trung bình cộng cực kỳ dễ bị **lách luật**: một chiếc máy cứ hô bừa tất cả mọi người trên thế giới đều mắc bệnh sẽ đạt ngay `Recall = 100%` và `Precision ≈ 0%` — nếu lấy trung bình cộng vẫn vớt vát được tận **$50\\%$ điểm** cho một mô hình hoàn toàn vô dụng! Để chặn đứng mánh khóe ấy, học máy sử dụng **Trung bình điều hòa (`Harmonic Mean`)** mang tên **Điểm $F_1$**: $\\frac{2PR}{P+R}$!",
        "Đặc tính vàng của Trung bình điều hòa là nó luôn bị **kéo ghì về phía con số nhỏ hơn**: hễ một trong hai anh $P$ hoặc $R$ tiến về $0$, tích $2PR$ trên tử số sẽ kéo sập cả điểm $F_1$ về $0$ theo ngay lập tức! Muốn đạt $F_1$ cao, mô hình không còn đường nào khác ngoài việc phải giữ **cả Precision lẫn Recall cùng cao đồng đều**!",
      ],
    },
    visuals: [
      {
        kind: "bars",
        heading: "Xem F1 trừng phạt sự lệch pha so với Trung bình cộng ra sao",
        items: [
          { label: "Lệch nặng (P=100%, R=10%)", pct: 18, val: "F1 = 18,2% (trong khi TB cộng tới 55%!)", fill: "red" },
          { label: "Lệch vừa (P=75%, R=60%)", pct: 67, val: "F1 = 66,7% (nhỏ hơn TB cộng 67,5%)", fill: "amber" },
          { label: "Cân bằng đẹp (P=75%, R=75%)", pct: 75, val: "F1 = 75,0% (bằng khít P và R)", fill: "green" },
        ],
      },
      {
        kind: "cards",
        heading: "Khi nào dùng F1 và khi nào nên nghiêng hẳn về P hoặc R?",
        items: [
          { badge: "Ưu tiên Recall cao", title: "Khi BỎ SÓT (FN) gây hậu quả nặng", text: "Tầm soát ung thư, phát hiện cháy nổ, rà phá bom mìn (đi kèm một mức Precision tối thiểu chấp nhận được).", tone: "amber" },
          { badge: "Ưu tiên Precision cao", title: "Khi BÁO GIẢ (FP) tốn kém / phiền phức", text: "Tự động khóa thẻ khách hàng, lọc xóa thẳng email quan trọng vào thùng rác, gợi ý video cho trẻ em.", tone: "blue" },
          { badge: "Dùng điểm F1", title: "Khi cần cân bằng cả hai lỗi FP & FN", text: "Tập trung đánh giá lớp dương trên dữ liệu lệch lớp (lưu ý công thức F1 hoàn toàn **không dùng ô $TN$**!).", tone: "green" },
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Điểm F1 bằng hai lần tích Precision nhân Recall chia cho tổng Precision cộng Recall; viết trực tiếp theo các ô đếm thì bằng 2 lần TP chia cho (2 lần TP cộng FP cộng FN).",
    anatomy: [
      { sym: "\\frac{2}{1/P + 1/R} = \\frac{2PR}{P+R}", role: "Trung bình điều hòa", color: "blue", name: "Luôn thỏa min(P, R) ≤ F1 ≤ (P+R)/2 ≤ max(P, R)", desc: "Khi $P, R > 0$, điểm $F_1$ **không bao giờ có thể lớn hơn cả $P$ lẫn $R$ cùng một lúc** (nếu tính ra $F_1$ cao hơn cả hai là chắc chắn bạn bấm máy sai!)." },
      { sym: "\\frac{2TP}{2TP + FP + FN}", role: "Công thức tính tay số 1", color: "green", name: "Tính thẳng từ số đếm tránh sai số làm tròn", desc: "Khi làm bài thi, thay thẳng $TP, FP, FN$ vào phân số này vừa nhanh gấp đôi vừa ra phân số chính xác tuyệt đối!" },
      { sym: "\\text{Không có } TN", role: "Đặc tính tập trung lớp Dương", color: "red", name: "Ô Âm thật TN vắng mặt hoàn toàn", desc: "Dù tập dữ liệu có thêm $1.000.000$ ca âm dễ đoán trúng ($TN$ khổng lồ), $F_1$ không hề bị làm phồng ảo như Accuracy!" },
    ],
    simTitle: "Đấu trường Trung bình cộng vs Trung bình điều hòa F1",
    simPrompt: "Ở vị trí mặc định (P = 95%, R = 10%), hãy nhìn thanh Trung bình cộng xám vẫn cho 52.5% nhưng thanh F1 xanh lá kéo tụt thẳng xuống 18.1%! Hãy kéo cả hai thanh P và R lên cùng cao để chinh phục F1.",
    walkthrough: {
      title: "Tính tay F1 bằng phân số trực tiếp (So với trung bình cộng)",
      setup: "Tiếp tục bảng số liệu slide: $TP = 18, FP = 6, FN = 12, TN = 64$ (đã biết $P = 0,75$ và $R = 0,60$). Tính chính xác $F_1$.",
      steps: [
        { title: "Dùng công thức số đếm trực tiếp 2TP / (2TP + FP + FN)", text: "Nhân $2 \\times 18 = 36$, hoàn toàn không cần đụng tới $TN = 64$:", calc: "$F_1 = \\frac{2 \\times 18}{2 \\times 18 + 6 + 12} = \\frac{36}{36 + 18} = \\frac{36}{54} = \\frac{2}{3} \\approx 0,6667$" },
        { title: "Kiểm tra lại bằng 2PR/(P+R) và so với trung bình cộng", text: "Trung bình cộng là $(0,75 + 0,60)/2 = 0,675 > 0,6667$ (khác nhau, đừng lấy trung bình cộng!):", calc: "$\\frac{2 \\times 0,75 \\times 0,60}{0,75 + 0,60} = \\frac{0,90}{1,35} = \\frac{2}{3} \\approx 0,6667\\ \\checkmark$" },
      ],
    },
    summary: {
      dos: [
        "Ưu tiên dùng công thức **$F_1 = \\frac{2TP}{2TP + FP + FN}$** khi tính tay để không bị lệch chữ số thập phân do làm tròn $P$ và $R$ ở bước giữa.",
        "Nhớ chốt ngưỡng dự đoán $\\tau$ tối ưu hóa $F_1$ trên tập `validation`, sau đó đem ngưỡng cố định ấy sang đo trên `test`.",
        "Khi báo cáo $F_1$, nên kèm thêm quy mô mẫu lớp dương (`support` = $TP + FN$) để người đọc không diễn giải quá mức trên tập quá ít mẫu.",
      ],
      donts: [
        "Đừng bao giờ lấy trung bình cộng $(P + R)/2$ rồi gọi đó là $F_1$!",
        "Đừng quên xử lý quy ước khi cả ba ô $TP = FP = FN = 0$ (mẫu số $0/0$ chưa xác định).",
        "Đừng dùng $F_1$ một cách máy móc nếu bài toán quan tâm mạnh tới việc loại đúng lớp Âm ($TN$) hoặc chi phí hai loại lỗi $FP, FN$ chênh nhau hàng trăm lần (khi đó dùng $F_\\beta$ hoặc chi phí trực tiếp).",
      ],
      oral: "F1 = 2PR/(P+R) = 2TP/(2TP + FP + FN) là trung bình điều hòa giữa precision và recall, nhấn vào lớp dương (không dùng TN) và chỉ đạt giá trị cao khi cả hai chỉ số cùng cao. Tùy hậu quả thực tế của bỏ sót hay báo động giả mà ưu tiên recall, precision hoặc F1 với ngưỡng chọn trước trên validation.",
    },
  },

  macro: {
    intuition: {
      headline: "Phân loại nhiều lớp (Micro vs Macro): Đếm theo “Tổng dân số” hay “Mỗi tỉnh 1 phiếu bình đẳng”?",
      paragraphs: [
        "Khi bài toán có từ $K = 3$ lớp trở lên (ví dụ phân loại tin tức thành `Thể thao`, `Kinh tế`, `Khoa học hiếm`), làm sao tính Precision, Recall và F1 cho toàn bộ hệ thống? Bước đầu tiên là kỹ thuật **Một-đấu-Tất-cả (`One-vs-Rest`)**: lần lượt chiếu đèn vào từng lớp $k$ coi nó là lớp Dương và gom tất cả $K-1$ lớp còn lại thành Âm để rút ra bộ ba $(TP_k, FP_k, FN_k)$ riêng của lớp $k$ từ bảng nhầm lẫn $K \\times K$!",
        "Khi đã có bảng số liệu của từng lớp $k = 1\\dots K$, có hai triết lý tổng hợp dẫn tới hai con số hoàn toàn khác nhau khi các lớp đông vắng chênh lệch:",
        "• **Gộp `Macro` (Trung bình theo Lớp — Bình đẳng mọi lớp)**: Tính xong điểm $P_k, R_k, F_{1,k}$ cho riêng từng lớp, rồi lấy trung bình cộng chia đều cho $K$! Lớp nhỏ chỉ có $10$ mẫu vẫn có **1 lá phiếu quyền lực ngang bằng** lớp khổng lồ $10.000$ mẫu — hễ mô hình bỏ mặc lớp nhỏ là điểm Macro tụt dốc cảnh báo ngay! • **Gộp `Micro` (Gộp số đếm toàn cục — Bình đẳng từng mẫu)**: Cộng dồn tất cả $\\sum TP_k$, $\\sum FP_k$, $\\sum FN_k$ của mọi lớp chung vào một nồi lớn rồi mới chia một lần! Đặc biệt, trong bài toán **đơn nhãn** (mỗi mẫu mang đúng 1 nhãn thật và máy đoán đúng 1 nhãn), mỗi ca đoán nhầm luôn đồng thời là $1$ lỗi bỏ sót ($FN$) ở lớp thật VÀ $1$ lỗi báo nhầm ($FP$) ở lớp máy đoán, nên $\\sum FP_k = \\sum FN_k$, kéo theo **`Micro-P = Micro-R = Micro-F1 = Accuracy`**!",
      ],
    },
    visuals: [
      {
        kind: "cards",
        heading: "Cách đọc TP_k, FP_k, FN_k cực nhanh từ Ma trận nhầm lẫn K×K (Hàng = Thật, Cột = Đoán)",
        items: [
          { badge: "Ô chéo chính (k, k)", title: "$TP_k$ = Ô giao Hàng k & Cột k", text: "Số mẫu thuộc lớp $k$ thật được đoán trúng là $k$.", tone: "green" },
          { badge: "Theo HÀNG thật k", title: "$FN_k$ = (Tổng Hàng k) − $TP_k$", text: "Các mẫu thật sự thuộc lớp $k$ nhưng bị đoán tản sang các cột khác (Bỏ sót lớp $k$!).", tone: "red" },
          { badge: "Theo CỘT đoán k", title: "$FP_k$ = (Tổng Cột k) − $TP_k$", text: "Các mẫu của hàng khác bị máy phán nhầm chui vào cột $k$ (Báo giả lớp $k$!).", tone: "amber" },
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Micro-precision cộng tổng tất cả các TP_k trên tử số rồi chia cho tổng tất cả các (TP_k + FP_k) dưới mẫu số; còn Macro-recall tính riêng tỷ số TP_k/(TP_k + FN_k) của từng lớp rồi mới cộng lại chia đều cho K lớp.",
    anatomy: [
      { sym: "\\text{Micro: Cộng đếm trước}", role: "Theo từng cá thể mẫu", color: "blue", name: "Lớp đông mẫu chi phối kết quả", desc: "Trong phân loại **đơn nhãn** đủ các lớp: $\\sum_k (TP_k + FP_k) = \\sum_k (TP_k + FN_k) = N$, nên `Micro-P = Micro-R = Micro-F1 = Accuracy`!" },
      { sym: "\\text{Macro: Trung bình sau}", role: "Theo từng đơn vị lớp", color: "amber", name: "Bảo vệ tiếng nói của lớp thiểu số", desc: "Mỗi lớp đóng góp trọng số $1/K$ bất kể lớp đó có $5$ mẫu hay $5.000$ mẫu." },
      { sym: "F_{1,\\rm macro} = \\frac{1}{K}\\sum_{k=1}^K F_{1,k}", role: "Định nghĩa chuẩn Macro-F1", color: "green", name: "Trung bình cộng các F1 của từng lớp!", desc: "**BẪY CỰC HAY GẶP**: Phải tính $F_{1,k}$ cho từng lớp trước rồi cộng chia $K$; KHÔNG ĐƯỢC lấy trung bình điều hòa của `Macro-P` và `Macro-R`!" },
    ],
    simTitle: "Thấy tận mắt Lớp Đông (90 mẫu) che khuất Lớp Hiếm (10 mẫu) trong Micro như thế nào!",
    simPrompt: "Ở thiết lập mặc định (Lớp A 90 mẫu đạt 90%, Lớp B 10 mẫu chỉ đạt 30%): nhìn thanh Micro vẫn cao đẹp 84%, trong khi thanh Macro tụt xuống 60% tố cáo ngay mô hình đang bỏ rơi Lớp hiếm B!",
    walkthrough: {
      title: "Tính tay Micro-Recall, Macro-Recall và Macro-F1 không bao giờ nhầm",
      setup: "Bài toán 2 lớp lệch nhau trên $100$ mẫu: Lớp A có $90$ mẫu thật, mô hình bắt đúng $81$ mẫu ($R_A = 81/90 = 0,90$); Lớp B hiếm chỉ có $10$ mẫu thật, mô hình bắt đúng $3$ mẫu ($R_B = 3/10 = 0,30$).",
      steps: [
        { title: "Tính Macro-Recall (tính tỷ lệ từng lớp trước, chia đôi sau)", text: "Lớp A ($90$ mẫu) và Lớp B ($10$ mẫu) được đối xử ngang quyền $50$–$50$:", calc: "$R_{\\text{macro}} = \\frac{0,90 + 0,30}{2} = 0,60\\ (60\\%)$" },
        { title: "Tính Micro-Recall (cộng dồn tử số và mẫu số trước, chia sau)", text: "Tổng bắt trúng là $81 + 3 = 84$ trên tổng số $90 + 10 = 100$ mẫu:", calc: "$R_{\\text{micro}} = \\frac{81 + 3}{90 + 10} = \\frac{84}{100} = 0,84\\ (84\\% = \\text{Accuracy})$" },
      ],
    },
    summary: {
      dos: [
        "Ghi nhớ câu khẩu quyết: **“Micro cộng đếm trước, Macro chia lớp sau”**.",
        "Nhớ đẳng thức vàng cho phân loại đơn nhãn (single-label multiclass): **`Micro-Precision = Micro-Recall = Micro-F1 = Accuracy`**!",
        "Khi tính `Macro-F1` từ bảng $3 \\times 3$, tính riêng $F_{1,1}, F_{1,2}, F_{1,3}$ bằng $\\frac{2TP_k}{\\text{Hàng}_k + \\text{Cột}_k}$ rồi lấy $(F_{1,1} + F_{1,2} + F_{1,3}) / 3$ — cực nhanh và chuẩn xác!",
      ],
      donts: [
        "Đừng tính `Macro-F1` bằng công thức $\\frac{2 P_{\\text{macro}} R_{\\text{macro}}}{P_{\\text{macro}} + R_{\\text{macro}}}$ (ra con số sai khác với trung bình cộng các $F_{1,k}$!).",
        "Đừng áp đẳng thức `Micro-F1 = Accuracy` sang bài toán **đa nhãn (`multi-label`)** (nơi 1 bức ảnh có thể gắn đồng thời nhiều thẻ nhãn) — đẳng thức đó chỉ đúng cho bài **đơn nhãn**!",
        "Đừng quên ghi rõ quy ước xử lý nếu trong một fold nhỏ có một lớp hiếm vô tình vắng mặt ($0$ mẫu thật).",
      ],
      oral: "Với bài nhiều lớp, ta coi lần lượt từng lớp k là dương để lấy TP_k (ô chéo), FP_k (tổng cột trừ TP_k) và FN_k (tổng hàng trừ TP_k). Macro tính chỉ số từng lớp rồi chia trung bình đều K lớp nên nhạy với lớp hiếm (Macro-F1 là trung bình các F1_k); Micro cộng số đếm toàn cục trước nên ở bài đơn nhãn micro-P, micro-R và micro-F1 đều bằng accuracy.",
    },
  },

  "duong-hoc": {
    intuition: {
      headline: "Đọc Đường cong học (Learning Curves) & Nguyên tắc Vàng của So sánh có kiểm soát",
      paragraphs: [
        "Mục cuối cùng của toàn bộ học phần rèn cho bạn tư duy đọc đồ thị thực nghiệm sắc sảo như một nhà nghiên cứu thực thụ. **Đường cong học (`Learning Curve`)** vẽ chất lượng mô hình (trục tung, ví dụ Accuracy $10$-fold CV) biến chuyển ra sao khi ta tăng dần **số lượng mẫu huấn luyện $n$** trên trục hoành.",
        "Nếu hai đường đã gần nhau và nằm ngang ở mức điểm thấp, hãy thử thay đặc trưng hoặc tăng độ linh hoạt của mô hình. Nếu điểm học cao còn điểm xác thực thấp và đang tăng ở phía phải, thu thêm dữ liệu cùng phân bố có thể giúp ích. Đây là dấu hiệu cần kiểm chứng bằng những lần chia khác, không bảo đảm lần học sau sẽ tốt hơn.",
        "Đặc biệt, khi đọc chùm đồ thị thí nghiệm phân loại văn bản trong slide cuối (1.135 bản tin, 25.199 chiều đặc trưng từ vựng, 10 lớp, chấm bằng 10-fold CV), có **3 cái bẫy đọc đồ thị** phải tỉnh táo tránh xa: (1) Đồ thị vẽ nhiều đường cấu hình (như so `SVM C=1` với `Random Forest 250 cây`, hay so `Linear` với `RBF`) thì **mỗi đường đều là điểm kiểm định 10-fold của một cấu hình riêng**, chứ KHÔNG phải cặp đường Train/Validation! (2) Muốn so hai đường, bắt buộc phải gióng thẳng đứng so tại **CÙNG MỘT HOÀNH ĐỘ cỡ mẫu $n$** (không lấy đầu mút của đường ngắn so với đầu mút đường dài!). (3) Thấy `Linear SVM` thắng `RBF` trên bộ tin tức nhiều chiều này thì chỉ được kết luận *“trong thí nghiệm và các cấu hình đã thử này Linear vượt RBF”*, tuyệt đối **không vơ đũa cả nắm** thành định luật cho mọi bài toán!",
      ],
    },
    visuals: [
      {
        kind: "cards",
        heading: "4 bước kiểm tra bắt buộc trước khi phát biểu bất kỳ câu nào về một đồ thị thực nghiệm",
        items: [
          { badge: "1. Đọc trục & Chú giải", title: "Trục tung là Loss hay Score?", text: "Loss (MSE) càng thấp càng tốt; Score (Accuracy/F1) càng cao càng tốt. Các đường trên hình là Train/Val hay là nhiều mô hình khác nhau?", tone: "blue" },
          { badge: "2. Giữ biến kiểm soát", title: "So tại CÙNG hoành độ n!", text: "Cùng cỡ mẫu train $n$, cùng cách chia 10-fold, cùng thước đo; mỗi thí nghiệm chỉ đổi đúng 1 yếu tố (như giữ Linear SVM đổi $C$, hoặc giữ $C=1$ đổi Kernel).", tone: "green" },
          { badge: "3. Xem độ dốc & Độ biến thiên", title: "Còn tăng hay đã bão hòa?", text: "Độ dốc ở vùng nhiều mẫu nhỏ dần báo hiệu lợi ích cận biên của việc thêm dữ liệu đang giảm dần.", tone: "amber" },
          { badge: "4. Khiêm tốn khoa học", title: "Tách Quan sát khỏi Khái quát quá mức", text: "Kết quả đúng trên bộ 1.135 tin tức 25.199 chiều không tự động đúng trên mọi tập dữ liệu ảnh hay bảng ít chiều!", tone: "red" },
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Độ chênh hiệu năng Delta tại cỡ mẫu n bằng điểm trên tập huấn luyện tại cỡ mẫu n trừ đi điểm trên tập kiểm định đo tại đúng cùng cỡ mẫu n đó.",
    anatomy: [
      { sym: "n\\ (\\text{Trục hoành})", role: "Kích thước tập Train", color: "blue", name: "Số lượng mẫu dùng để huấn luyện", desc: "Trong trang 28 của slide, thí nghiệm thay đổi cỡ tập tối đa nên các đường kết thúc ở các hoành độ khác nhau — tuyệt đối không so hai đầu mút lệch hoành độ!" },
      { sym: "\\Delta(n)", role: "Khe hở tại cùng cỡ n", color: "red", name: "Chênh lệch Train – Validation đồng hoành độ", desc: "Chỉ tính được khi đồ thị thực sự vẽ cả đường Train lẫn đường Validation dưới cùng một thước đo." },
      { sym: "d = 25.199,\\ N = 1.135", role: "Bối cảnh thí nghiệm slide", color: "green", name: "Dữ liệu văn bản số chiều rất cao (d ≫ N)", desc: "Giải thích vì sao trong thí nghiệm cụ thể này Linear Kernel ($C \\ge 1$) hoạt động rất mạnh và vượt cấu hình RBF đã thử." },
    ],
    simTitle: "Bác sĩ chẩn đoán Đường cong học: Khi nào nên chi tiền thu thập thêm dữ liệu?",
    simPrompt: "Chuyển đổi giữa 2 chế độ Variance cao (Quá khớp) và Bias cao (Thiếu khớp), đồng thời kéo thanh Cỡ mẫu train n từ 100 lên 1100 để đọc khoảng cách Δ(n) tại cùng một gióng thẳng đứng!",
    walkthrough: {
      title: "Thực hành đọc chuẩn 4 trang đồ thị thí nghiệm cuối Chương 8",
      setup: "Thí nghiệm phân loại văn bản gồm $1.135$ tin, $25.199$ chiều, $10$ lớp, đánh giá bằng $10$-fold CV qua các trang 25–28 của slide.",
      steps: [
        { title: "Đọc thí nghiệm thay đổi siêu tham số C (Trang 26) và đổi Kernel (Trang 27)", text: "Trang 26 giữ cùng họ SVM chỉ đổi $C$: đường $C = 0,1$ nằm thấp hơn hẳn nhóm $C \\ge 1$ (thiếu khớp do phạt quá mạnh). Trang 27 cho thấy cấu hình Linear vượt cấu hình RBF đã thử trên tập tin tức này.", calc: "So sánh có kiểm soát: mỗi lần **chỉ thay đổi 1 yếu tố**" },
        { title: "Đọc đường cong theo cỡ mẫu tối đa (Trang 28)", text: "Giữ cố định Linear Kernel và $C = 1$: đường dùng tối đa $1.135$ tin leo lên đạt khoảng $0,87$–$0,88$ ở đầu bên phải và độ dốc thoải dần so với vùng ít mẫu (lưu ý nêu rõ đây là con số đọc xấp xỉ từ đồ thị!).", calc: "Hiệu năng xấp xỉ $\\approx 0,87\\text{–}0,88$; độ dốc giảm dần khi $n$ lớn" },
      ],
    },
    summary: {
      dos: [
        "Luôn gióng thẳng đứng ở **cùng một kích thước tập train $n$** khi so sánh hai đường cong học hoặc khi tính khoảng cách train–validation $\\Delta(n)$.",
        "Kiểm tra chú giải xem đồ thị đang vẽ **Train vs Validation** của 1 mô hình, hay đang vẽ **Validation của nhiều cấu hình khác nhau**!",
        "Khi trích số liệu bằng mắt từ biểu đồ trong bài thi vấn đáp, luôn nói rõ “đọc xấp xỉ từ đồ thị khoảng...” và tách bạch mô tả quan sát thực nghiệm với kết luận tổng quát.",
      ],
      donts: [
        "Đừng lấy điểm đầu mút bên phải của một đường dừng ở $n = 300$ đem so trực tiếp với đầu mút bên phải của đường kéo dài tới $n = 1.135$ rồi quy hết chênh lệch cho thuật toán!",
        "Đừng nhìn đồ thị trang 27 rồi phát biểu “Linear SVM luôn tốt hơn RBF SVM cho mọi bài toán phân loại” (Định lý No Free Lunch: chỉ kết luận trong phạm vi dữ liệu và cấu hình đã thử!).",
        "Đừng khuyên thu thập thêm hàng vạn mẫu mới khi cả hai đường Train và Validation đã chụm sát nhau và nằm ngang ở mức điểm thấp.",
      ],
      oral: "Khi đọc learning curves cần kiểm tra tên trục, thước đo, giao thức chia và chú giải, đồng thời luôn so sánh ở cùng hoành độ cỡ mẫu train n. Khoảng cách train–val lớn gợi ý variance cao (thêm dữ liệu có thể giúp nếu đường val còn dốc lên), hai đường cùng thấp sát nhau gợi ý bias cao; kết quả so sánh cấu hình trên một tập dữ liệu không được khái quát mù quáng sang mọi bài toán.",
    },
  },
});
