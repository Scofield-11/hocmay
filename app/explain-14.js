window.EXPLAINERS = window.EXPLAINERS || {};

Object.assign(window.EXPLAINERS, {
  hoc: {
    intuition: {
      headline: "Học máy khác gì lập trình truyền thống?",
      paragraphs: [
        "Ở lập trình cổ điển, con người phải tự nghĩ ra mọi luật cứng (ví dụ: “nếu nét mực cong tròn khép kín thì đó là số 0”) rồi gõ thành mã lệnh. Cách này lập tức bế tắc khi gặp chữ viết tay nghiêng ngả của hàng nghìn người khác nhau vì không ai liệt kê hết luật được.",
        "Học máy đảo ngược hoàn toàn quy trình đó: ta không chép luật sẵn mà đưa cho máy một kho ảnh chữ viết kèm đáp án thật. Máy tự thử đoán, tự chấm xem mình trật ở đâu, rồi tự vặn lại các nút chỉnh bên trong (tham số $\\theta$) để lần sau đoán chuẩn hơn trên chữ viết của người mới chưa từng gặp.",
        "Theo định nghĩa kinh điển của Tom Mitchell, một hệ thống chỉ thực sự “học” khi xác định đủ 3 trụ cột: Nhiệm vụ $T$ (việc cần làm), Kinh nghiệm $E$ (dữ liệu dùng để rút kinh nghiệm) và Thước đo hiệu quả $P$ (điểm số đo trên mẫu mới, cải thiện dần nhờ $E$).",
      ],
    },
    visuals: [
      {
        kind: "flow",
        heading: "Sơ đồ dòng chảy của một hệ thống Học máy",
        items: [
          { badge: "Kinh nghiệm E", title: "Kho ví dụ cũ $(x_i, y_i)$", text: "Hàng nghìn ảnh chữ số đã có người gán sẵn nhãn thật $0$–$9$.", tone: "blue" },
          { badge: "Quá trình Học", title: "Chỉnh tham số $\\theta$", text: "Máy tự vặn $\\theta$ trong hàm $f_\\theta(x)$ để giảm tổng lỗi đoán sai.", tone: "amber" },
          { badge: "Nhiệm vụ T", title: "Đoán mẫu mới $\\hat y$", text: "Nhận ảnh của người viết mới chưa từng gặp và xuất dự đoán $\\hat y$.", tone: "green" },
          { badge: "Thước đo P", title: "Chấm điểm độc lập", text: "Đếm tỷ lệ đoán đúng (Accuracy) hoặc rủi ro lỗi trung bình $\\hat R(f)$.", tone: "blue" },
        ],
      },
      {
        kind: "cards",
        heading: "Phân biệt hai mục đích sử dụng mô hình",
        items: [
          { badge: "Dự đoán (Prediction)", title: "Cần đáp án chuẩn trên ca mới", text: "Ví dụ: nhận diện biển số xe ngoài bãi đỗ — chỉ cần đoán trúng biển số mới càng cao càng tốt.", tone: "green" },
          { badge: "Suy diễn (Inference)", title: "Cần hiểu mối liên hệ nhân tố", text: "Ví dụ: hỏi xem diện tích hay khoảng cách ảnh hưởng mạnh thế nào tới giá nhà. Lưu ý: tương quan chưa phải nhân quả!", tone: "amber" },
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Dự đoán y-mũ bằng hàm f mang bộ nút chỉnh θ tác động lên đầu vào x; còn rủi ro thực nghiệm R-mũ là trung bình cộng mức lỗi ℓ giữa dự đoán f(xᵢ) và đáp án thật yᵢ trên toàn bộ N mẫu.",
    anatomy: [
      { sym: "x_i,\\ y_i", role: "Dữ liệu cố định", color: "blue", name: "Đầu vào & Nhãn thật của mẫu thứ i", desc: "$x_i$ là thông tin quan sát được (như bức ảnh), còn $y_i$ là đáp án chuẩn đi kèm mẫu đó." },
      { sym: "f_\\theta(x)", role: "Mô hình & Tham số", color: "green", name: "Công thức dự đoán gắn bộ nút vặn θ", desc: "$\\theta$ là các con số bên trong mà máy tự động tinh chỉnh trong lúc học từ kinh nghiệm $E$." },
      { sym: "\\hat y", role: "Đầu ra máy đoán", color: "amber", name: "Giá trị dự đoán (đọc là y-mũ)", desc: "Trong học máy, ký hiệu dấu mũ $\\hat{\\ }$ luôn chỉ con số do máy ước lượng/đoán ra để phân biệt với sự thật $y$." },
      { sym: "\\ell(f(x_i), y_i)", role: "Chấm lỗi 1 mẫu", color: "red", name: "Hàm mất mát (Loss function)", desc: "Đo mức thiệt hại trên một mẫu đơn lẻ: đoán đúng thì $\\ell = 0$, đoán trật thì $\\ell > 0$." },
      { sym: "\\frac{1}{N}\\sum_{i=1}^N", role: "Gộp toàn tập", color: "blue", name: "Rủi ro thực nghiệm trung bình", desc: "Cộng dồn lỗi của cả $N$ mẫu rồi chia đều cho $N$ để so sánh công bằng giữa các tập dữ liệu lớn nhỏ khác nhau." },
    ],
    simTitle: "Thử nghiệm: Kinh nghiệm E làm thước đo P tăng lên thế nào?",
    simPrompt: "Hãy kéo thanh trượt Lượng kinh nghiệm E từ 20 ảnh lên 2000 ảnh: quan sát 20 thẻ chữ viết mới chuyển từ Đỏ (Sai) sang Xanh (Đúng) và rủi ro lỗi trung bình giảm xuống.",
    walkthrough: {
      title: "Tính tay Accuracy và Rủi ro thực nghiệm 0–1",
      setup: "Giả sử bạn đem bộ nhận dạng chữ số đi chấm trên $N = 100$ bức ảnh của người viết mới và dùng hàm mất mát đếm lỗi $\\ell = 0$ nếu đoán đúng, $\\ell = 1$ nếu đoán sai. Máy đoán trúng $92$ ảnh và đoán trật $8$ ảnh.",
      steps: [
        { title: "Xác định T, E, P rõ ràng", text: "Nhiệm vụ $T$: gán nhãn $0$–$9$ cho ảnh chữ số; Kinh nghiệm $E$: bộ ảnh huấn luyện đã học; Thước đo $P$: tỷ lệ đúng (Accuracy) trên $100$ ảnh mới.", calc: "$N = 100$ mẫu kiểm thử độc lập" },
        { title: "Cộng tổng hàm mất mát trên 100 mẫu", text: "Có $92$ mẫu đúng đóng góp lỗi $0$, và $8$ mẫu sai mỗi mẫu đóng góp lỗi $1$.", calc: "$\\sum_{i=1}^{100} \\ell(f(x_i), y_i) = 92 \\times 0 + 8 \\times 1 = 8$" },
        { title: "Tính rủi ro thực nghiệm và Accuracy", text: "Chia tổng lỗi cho $N = 100$ để ra rủi ro lỗi trung bình; phần bù với $1$ chính là Accuracy.", calc: "$\\hat R(f) = \\frac{8}{100} = 0,08 \\quad\\Rightarrow\\quad \\mathrm{Accuracy} = \\frac{92}{100} = 0,92\\ (92\\%)$" },
      ],
    },
    summary: {
      dos: [
        "Luôn chỉ rõ bộ ba $T$ (nhiệm vụ), $E$ (kinh nghiệm), $P$ (thước đo) trước khi chọn thuật toán.",
        "Đo chất lượng dự đoán trên tập dữ liệu mới chưa từng xuất hiện lúc học và giữ nguyên cùng một giao thức đo khi so sánh trước/sau.",
        "Tách quy trình thực nghiệm chuẩn: đặt mục tiêu → lấy mẫu → chia tập → học tham số $\\theta$ → đánh giá.",
      ],
      donts: [
        "Đừng nhầm việc nâng cấp CPU/GPU giúp chạy nhanh hơn với việc “máy có học”: máy chỉ học khi kinh nghiệm $E$ làm thước đo $P$ thay đổi trên $T$.",
        "Đừng suy diễn tương quan thành nhân quả (ví dụ ngày bán nhiều kem cũng có nhiều ca đuối nước là do mùa hè nắng nóng, không phải kem gây đuối nước).",
        "Đừng chấm điểm $P$ ngay trên chính các ảnh cũ máy đã học thuộc lòng.",
      ],
      oral: "Một hệ thống được gọi là học máy khi nó dùng kinh nghiệm dữ liệu E để cập nhật tham số mô hình, làm cải thiện thước đo hiệu năng P trên nhiệm vụ T đối với các mẫu dữ liệu mới chưa gặp.",
    },
  },

  "kieu-hoc": {
    intuition: {
      headline: "Nhìn bảng dữ liệu làm sao biết thuộc kiểu học nào?",
      paragraphs: [
        "Hãy mở một bảng Excel dữ liệu ra và đặt đúng một câu hỏi đầu tiên: “Trong lúc huấn luyện, ta có đưa kèm cột đáp án mẫu $y$ cho máy học theo không?”. Nếu CÓ cột đáp án $y$, đó là **Học có giám sát** (Supervised Learning) — giống như học sinh làm bài có sách giải đối chiếu từng câu.",
        "Bên trong học có giám sát lại tách làm hai nhánh tùy bản chất của cột $y$: nếu $y$ là con số đo đếm liên tục (giá nhà $3,25$ tỷ, nhiệt độ $28,6^\\circ\\text{C}$) thì gọi là **Hồi quy**; còn nếu $y$ là tên nhóm/danh mục (Thư rác / Thư thường, Chó / Mèo — kể cả khi người lập trình gõ tắt thành mã số $0, 1, 2$) thì gọi là **Phân loại**.",
        "Ngược lại, nếu bảng Excel hoàn toàn KHÔNG có cột đáp án $y$ mà chỉ có các cột đặc trưng $X$, máy phải tự mò cấu trúc ẩn (gom khách hàng giống nhau thành cụm với K-means/DBSCAN, hoặc nén bớt cột dư với PCA) — đó là **Học không giám sát**. Ngoài ra còn có **Bán giám sát** (ít nhãn + rất nhiều mẫu chưa nhãn) và **Học tăng cường** (học cách chọn hành động qua điểm thưởng/phạt tích lũy).",
      ],
    },
    visuals: [
      {
        kind: "cards",
        heading: "Bản đồ 4 kiểu học máy nhìn từ tín hiệu cung cấp",
        items: [
          { badge: "Có nhãn y đầy đủ", title: "Có giám sát (Supervised)", text: "$y$ là số liên tục → **Hồi quy**. $y$ là nhãn lớp → **Phân loại**.", tone: "blue" },
          { badge: "Chỉ có X, không có y", title: "Không giám sát (Unsupervised)", text: "Gom nhóm theo độ gần (**Phân cụm**) hoặc nén hệ trục giữ biến thiên (**PCA**).", tone: "green" },
          { badge: "Ít nhãn + Nhiều mẫu trống", title: "Bán giám sát (Semi-supervised)", text: "Tiết kiệm chi phí thuê người gán nhãn (ví dụ $100$ ảnh có nhãn + $10.000$ ảnh thô).", tone: "amber" },
          { badge: "Tương tác & Phần thưởng", title: "Học tăng cường (Reinforcement)", text: "Tác tử chơi cờ, điều khiển robot thử-sai để tối đa hóa tổng thưởng dài hạn.", tone: "red" },
        ],
      },
      {
        kind: "flow",
        heading: "Cùng một bảng giao dịch ngân hàng X nhưng đổi câu hỏi là đổi kiểu học",
        items: [
          { badge: "Câu hỏi 1", title: "Tháng tới chi bao nhiêu tiền?", text: "Đầu ra số tiền liên tục → **Hồi quy**.", tone: "blue" },
          { badge: "Câu hỏi 2", title: "Giao dịch này có gian lận không?", text: "Đầu ra 2 lớp Có/Không → **Phân loại**.", tone: "amber" },
          { badge: "Câu hỏi 3", title: "Có mấy tệp khách hàng tiêu dùng?", text: "Chưa có nhãn sẵn → **Phân cụm**.", tone: "green" },
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Tập dữ liệu có giám sát D_sup gồm N cặp đi đôi (đặc trưng xᵢ, đáp án yᵢ); trong khi tập không giám sát D_unsup chỉ gồm N vector đặc trưng xᵢ đứng một mình.",
    anatomy: [
      { sym: "\\mathcal D_{\\rm sup}", role: "Tập có thầy chấm", color: "blue", name: "Dữ liệu học có giám sát", desc: "Mỗi dòng thứ $i$ đều bắt cặp đủ đầu vào $x_i$ và mục tiêu chuẩn $y_i$ cung cấp ngay lúc gọi hàm `fit`." },
      { sym: "y_i \\in \\mathbb R", role: "Mục tiêu Hồi quy", color: "green", name: "Nhãn dạng số thực liên tục", desc: "Có ý nghĩa độ lớn và khoảng cách số học (như tiền lương, cân nặng, doanh thu)." },
      { sym: "y_i \\in \\{1,\\dots,C\\}", role: "Mục tiêu Phân loại", color: "amber", name: "Nhãn dạng lớp / hạng mục", desc: "Dù mã hóa thành $0, 1, 2$ thì con số đó chỉ là thẻ tên lớp chứ lớp $2$ không hề “gấp đôi” lớp $1$." },
      { sym: "\\mathcal D_{\\rm unsup}=\\{x_i\\}", role: "Tập tự khám phá", color: "red", name: "Dữ liệu không giám sát", desc: "Chỉ đưa ma trận $X$ vào thuật toán; mọi mã cụm sinh ra sau đó là sản phẩm đầu ra, không phải nhãn giám sát." },
    ],
    simTitle: "Khám phá 4 kiểu học trên bảng dữ liệu trực quan",
    simPrompt: "Bấm chuyển qua lại giữa 4 nút bên dưới để xem bảng dữ liệu thay đổi cột cuối ra sao và hình thù kết quả máy xuất ra khác nhau thế nào.",
    walkthrough: {
      title: "Cách định danh đúng bài toán trong 3 bước kiểm tra",
      setup: "Đề bài cho bảng dữ liệu bệnh nhân gồm huyết áp, nhịp tim, tuổi. Hãy phân loại 3 yêu cầu thực tế sau:",
      steps: [
        { title: "Yêu cầu A: Dự đoán nồng độ đường huyết (mg/dL)", text: "Có cột đường huyết thật trong lịch sử để học, và giá trị cần đoán là con số đo liên tục.", calc: "Có $y$ liên tục $\\Rightarrow$ **Học có giám sát · Hồi quy**" },
        { title: "Yêu cầu B: Dự đoán mức nguy cơ mã hóa 0 (Thấp), 1 (Vừa), 2 (Cao)", text: "Đừng bị các chữ số $0, 1, 2$ đánh lừa! Đây là 3 nhóm phân loại rời rạc chứ không phải đại lượng liên tục.", calc: "Có $y$ hạng mục $\\Rightarrow$ **Học có giám sát · Phân loại**" },
        { title: "Yêu cầu C: Chạy K-means chia bệnh nhân thành 3 nhóm rồi đặt tên cụm 0, 1, 2", text: "Lúc đưa dữ liệu vào `fit(X)` hoàn toàn chưa có cột nhãn nào; các số $0, 1, 2$ là do K-means tự gán sau khi gom khoảng cách.", calc: "Chỉ đưa $X$ lúc học $\\Rightarrow$ **Học không giám sát · Phân cụm**" },
      ],
    },
    summary: {
      dos: [
        "Kiểm tra chính xác tín hiệu nào được truyền vào lúc huấn luyện (`fit(X, y)` hay `fit(X)`).",
        "Dựa vào ý nghĩa thực tế của $y$ (con số đo đếm hay tên nhóm) để tách Hồi quy với Phân loại.",
        "Nhớ rằng giảm chiều bằng PCA có thể vô tình làm rơi mất một chiều biến thiên nhỏ nhưng lại chứa tín hiệu phân lớp quý giá.",
      ],
      donts: [
        "Đừng thấy cột $y$ viết bằng số $0, 1, 2$ (như mã loài hoa, mã chữ số $0$–$9$) mà phán nhầm thành Hồi quy.",
        "Đừng gọi K-means là học có giám sát chỉ vì sau khi chạy xong nó xuất ra mảng nhãn cụm `labels_`.",
        "Trong bán giám sát, đừng quên rằng nếu các cụm tự nhiên của $X$ lệch với ranh giới lớp thật, gán nhãn giả sai có thể làm mô hình tệ đi.",
      ],
      oral: "Kiểu học được quyết định bởi tín hiệu cung cấp khi huấn luyện: có cặp (x, y) là có giám sát (y liên tục dùng hồi quy, y thuộc tập lớp dùng phân loại); chỉ có X là không giám sát; ít nhãn kết hợp nhiều mẫu chưa nhãn là bán giám sát; học qua thưởng phạt tương tác là học tăng cường.",
    },
  },

  vector: {
    intuition: {
      headline: "Biến dòng bảng Excel thành mũi tên hình học trong không gian",
      paragraphs: [
        "Với người mới, từ “vector” và “ma trận” nghe rất toán học, nhưng thực chất cực kỳ gần gũi: một **vector** $x$ đơn giản là một danh sách các con số mô tả một đối tượng (ví dụ căn hộ có diện tích $60$, số phòng $2$, tuổi nhà $5$), còn **ma trận** $X$ chỉ là toàn bộ bảng Excel xếp $N$ căn hộ chồng lên nhau.",
        "Điều kỳ diệu xảy ra khi ta vẽ danh sách con số ấy lên hệ trục tọa độ: một dòng dữ liệu lập tức biến thành một điểm (hoặc một mũi tên nối từ gốc $0$ tới điểm đó). Nhờ vậy, câu hỏi trừu tượng “hai khách hàng này giống nhau cỡ nào?” biến thành phép đo hình học cụ thể: đo khoảng cách thẳng giữa hai đầu mũi tên hoặc đo góc hợp bởi hai mũi tên!",
        "Trong slide và sách Học máy có hai thói quen xếp bảng cần đặc biệt để ý: hầu hết thư viện Python (`NumPy`, `scikit-learn`) xếp **mỗi mẫu là một hàng** ($X$ có $N$ hàng, $d$ cột), nhưng một số slide lý thuyết lại đặt **mỗi mẫu là một cột** ($d$ hàng, $N$ cột). Chỉ cần ghi kích thước `(hàng × cột)` ra nháp trước khi nhân là bạn không bao giờ bị nhầm!",
      ],
    },
    visuals: [
      {
        kind: "table",
        heading: "Từ bảng dữ liệu thực tế sang Ma trận X (N hàng × d cột)",
        headers: ["Mẫu thứ i", " Cột 1: Diện tích ($x_{i1}$)", "Cột 2: Số phòng ($x_{i2}$)", "Viết dạng Vector cột"],
        rows: [
          ["Nhà 1", "$50$", "$2$", "$x_1 = [50,\\ 2]^\\top$"],
          ["Nhà 2", "$80$", "$3$", "$x_2 = [80,\\ 3]^\\top$"],
        ],
        note: "Ký hiệu chữ T nhỏ trên đầu ($^\\top$ — chuyển vị) chỉ là thao tác xoay ngang thành dọc hoặc dọc thành ngang để ghép khớp chiều nhân ma trận.",
      },
      {
        kind: "cards",
        heading: "Ba thước đo hình học dùng xuyên suốt cả môn Học máy",
        items: [
          { badge: "Độ dài mũi tên", title: "Chuẩn Euclid $\\|x\\|_2$", text: "Bình phương từng tọa độ, cộng lại rồi khai căn (định lý Pythagore) — luôn không âm.", tone: "blue" },
          { badge: "Khoảng cách 2 điểm", title: "Hiệu chuẩn $\\|x - z\\|_2$", text: "Đo hai mẫu cách xa nhau bao nhiêu (nền tảng của K-means, KNN, DBSCAN, nhân RBF).", tone: "green" },
          { badge: "Độ cùng hướng", title: "Tích vô hướng $x^\\top z$", text: "Dương là cùng phía, bằng $0$ là vuông góc $90^\\circ$, âm là ngược hướng (nền tảng của Hồi quy, SVM, Mạng nơ-ron).", tone: "amber" },
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Tích vô hướng x-chuyển-vị nhân z bằng tổng các tích từng cặp tọa độ tương ứng, và về hình học bằng độ dài x nhân độ dài z nhân cosin góc xen giữa; còn chuẩn bậc hai của x bằng căn bậc hai tổng bình phương các tọa độ.",
    anatomy: [
      { sym: "x^\\top z", role: "Phép nhân gộp", color: "blue", name: "Tích vô hướng (Dot product)", desc: "Xoay $x$ nằm ngang ($1 \\times d$) nhân với cột $z$ ($d \\times 1$) để gom thành **một con số duy nhất** $\\sum_j x_j z_j$." },
      { sym: "\\cos\\theta", role: "Hướng thuần túy", color: "green", name: "Cosin góc giữa hai vector", desc: "Bằng $\\frac{x^\\top z}{\\|x\\|_2\\|z\\|_2}$. Khi $\\theta = 90^\\circ$ (vuông góc) thì $\\cos\\theta = 0$; lưu ý tích $x^\\top z$ lớn có thể chỉ vì một vector rất dài chứ góc không đổi!" },
      { sym: "\\|x\\|_2", role: "Độ dài hình học", color: "amber", name: "Chuẩn Euclid (L2 norm)", desc: "Phải **bình phương từng tọa độ trước** khi cộng ($x_1^2 + x_2^2$) để tọa độ âm không triệt tiêu tọa độ dương." },
      { sym: "X w", role: "Nhân cả lô mẫu", color: "red", name: "Nhân ma trận với vector", desc: "Nếu $X$ có cỡ $(10 \\times 2)$ và $w$ có cỡ $(2 \\times 1)$, hai số bên trong $(2 = 2)$ khớp nhau cho ra vector kết quả $(10 \\times 1)$." },
    ],
    simTitle: " Bàn vẽ hình học Vector 2D tương tác",
    simPrompt: "Kéo 4 thanh tọa độ của vector x (xanh dương) và z (xanh lá): thử tìm các vị trí làm hai mũi tên vuông góc (xᵀz = 0) hoặc ngược hướng nhau!",
    walkthrough: {
      title: "Tính tay độ dài, tích vô hướng và khoảng cách từ A đến Z",
      setup: "Cho hai vector hai chiều trong ví dụ slide: $x = (3, 4)^\\top$ và $z = (4, -3)^\\top$.",
      steps: [
        { title: "Tính tích vô hướng để kiểm tra góc", text: "Nhân tọa độ thứ nhất với nhau, nhân tọa độ thứ hai với nhau rồi cộng lại:", calc: "$x^\\top z = 3 \\times 4 + 4 \\times (-3) = 12 - 12 = 0 \\Rightarrow$ Hai vector **vuông góc** ($90^\\circ$)" },
        { title: "Tính chuẩn Euclid (độ dài) của từng vector", text: "Bình phương từng số hạng (chú ý $(-3)^2 = +9$ chứ không phải $-9$!) rồi lấy căn bậc hai:", calc: "$\\|x\\|_2 = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = 5; \\qquad \\|z\\|_2 = \\sqrt{4^2 + (-3)^2} = 5$" },
        { title: "Tính khoảng cách giữa hai điểm x và z", text: "Lấy hiệu từng tọa độ $x - z = (3-4,\\ 4-(-3))^\\top = (-1,\\ 7)^\\top$ rồi tính độ dài (hoặc dùng hằng đẳng thức $\\|x\\|^2 + \\|z\\|^2 - 2x^\\top z$):", calc: "$\\|x - z\\|_2 = \\sqrt{(-1)^2 + 7^2} = \\sqrt{1 + 49} = \\sqrt{50} \\approx 7,071$" },
      ],
    },
    summary: {
      dos: [
        "Luôn viết kích thước `(số hàng × số cột)` ngay dưới chân mỗi ma trận trước khi nhân: $(N \\times d) \\cdot (d \\times 1) \\to (N \\times 1)$.",
        "Bình phương từng tọa độ trước khi cộng khi tính chuẩn $\\|x\\|_2$.",
        "Nhớ ma trận đơn vị $I$ có đường chéo bằng $1$, ngoài đường chéo bằng $0$ và giữ nguyên mọi vector ($Ix = x$).",
      ],
      donts: [
        "Đừng nhầm tổng các tọa độ $\\sum x_j = 0$ với vector không: ví dụ $x = (2, -2)^\\top$ có tổng tọa độ bằng $0$ nhưng độ dài $\\|x\\|_2 = \\sqrt{8} > 0$!",
        "Đừng lấy nghịch đảo $A^{-1}$ cho ma trận chữ nhật hoặc ma trận vuông suy biến (các cột phụ thuộc nhau).",
        "Đừng quên chia chuẩn độ dài nếu muốn đo độ tương đồng góc Cosine (cần cả hai vector có độ dài dương).",
      ],
      oral: "Mỗi mẫu dữ liệu d đặc trưng được biểu diễn bằng một vector trong không gian d chiều. Chuẩn Euclid đo độ dài và khoảng cách giữa hai mẫu, còn tích vô hướng kết hợp cả độ dài lẫn cosin góc để đo mức thẳng hàng và tính tổ hợp tuyến tính.",
    },
  },

  bayes: {
    intuition: {
      headline: "Cập nhật niềm tin từ bằng chứng & Cứu nguy xác suất bằng Laplace",
      paragraphs: [
        "Định lý Bayes mô phỏng chính xác cách con người suy luận hằng ngày: trước khi mở một email mới, bạn đã có sẵn một ước lượng nền gọi là **tiên nghiệm** $P(c)$ (ví dụ bình thường hộp thư của bạn có khoảng $20\\%$ thư rác và $80\\%$ thư công việc).",
        "Khi mở email ra và bắt gặp chữ “khuyến mãi”, bạn tra thống kê cũ xem chữ ấy hay xuất hiện trong thư rác gấp mấy lần thư thường — đó là **hợp lý của bằng chứng** $P(x \\mid c)$. Định lý Bayes ghép tỷ lệ nền ban đầu với sức nặng bằng chứng mới để lật ngược chiều điều kiện, tìm ra $P(c \\mid x)$: xác suất email này là rác *sau khi* đã đọc nội dung!",
        "Khi email có hàng trăm từ, thống kê xác suất tất cả các từ xuất hiện cùng lúc là bất khả thi. **Naive Bayes** đưa ra giả thiết “ngây thơ” nhưng cực hiệu quả: khi đã biết nhãn lớp $c$, coi mỗi từ xuất hiện độc lập với nhau để chỉ việc nhân xác suất từng từ lẻ lại. Và để tránh thảm họa chỉ một từ mới tinh chưa từng gặp ($P = 0$) nhân làm bay màu toàn bộ tích về $0$, kỹ thuật **làm mượt Laplace** tặng sẵn cho mọi từ trong từ điển $1$ lần xuất hiện khởi điểm!",
      ],
    },
    visuals: [
      {
        kind: "flow",
        heading: "Ba bước suy luận từ Tiên nghiệm đến Quyết định phân lớp",
        items: [
          { badge: "1. Tiên nghiệm P(c)", title: "Niềm tin trước khi đọc", text: "Tỷ lệ nền vốn có của từng lớp (ví dụ $20\\%$ Rác, $80\\%$ Thường).", tone: "blue" },
          { badge: "2. Hợp lý P(x | c)", title: "Sức nặng bằng chứng", text: "Nhân xác suất các từ xuất hiện trong từng lớp: $\\prod_j P(x_j \\mid c)$.", tone: "amber" },
          { badge: "3. Hậu nghiệm P(c | x)", title: "Chốt lớp thắng cuộc", text: "So sánh tổng điểm log giữa các lớp, chọn lớp có điểm cao nhất!", tone: "green" },
        ],
      },
      {
        kind: "cards",
        heading: "Hai thủ thuật sống còn khi lập trình Naive Bayes cho văn bản",
        items: [
          { badge: "Chống tràn số dưới (Underflow)", title: "Lấy Log đổi Nhân thành Cộng", text: "Nhân $500$ số nhỏ cỡ $0,01$ trên máy tính sẽ bị làm tròn thành $0$. Đổi sang $\\log P(c) + \\sum_j \\log P(x_j\\mid c)$ vừa an toàn vừa giữ nguyên thứ tự lớn bé!", tone: "blue" },
          { badge: "Chống bẫy nhân số 0", title: "Làm mượt Laplace $(n + 1)/(N + |V|)$", text: "Cộng $1$ vào tử số của mỗi từ thì mẫu số bắt buộc phải cộng $|V|$ (số từ phân biệt trong từ điển) để tổng xác suất cả từ điển vẫn đúng bằng $1$.", tone: "green" },
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Xác suất thuộc lớp c khi biết bằng chứng x bằng xác suất gặp x trong lớp c nhân tỷ lệ nền của lớp c rồi chia cho xác suất chung của x; khi phân loại Naive Bayes, ta chọn lớp c làm tích giữa tiên nghiệm và các xác suất đặc trưng theo lớp đạt lớn nhất.",
    anatomy: [
      { sym: "P(c)", role: "Tiên nghiệm (Prior)", color: "blue", name: "Tỷ lệ lớp trước khi thấy mẫu", desc: "Đếm xem trong tập huấn luyện lớp $c$ chiếm bao nhiêu phần trăm." },
      { sym: "P(x \\mid c)", role: "Hợp lý (Likelihood)", color: "amber", name: "Xác suất bằng chứng sinh ra từ lớp c", desc: "Đọc vế bên phải dấu gạch đứng trước: *Giả sử đã ở trong lớp $c$*, khả năng gặp mẫu $x$ là bao nhiêu." },
      { sym: "P(x)", role: "Hằng số chuẩn hóa", color: "red", name: "Xác suất biên của bằng chứng", desc: "Bằng $\\sum_k P(x\\mid k)P(k)$. Khi so sánh xem lớp nào lớn hơn trên cùng một mẫu $x$, mẫu số $P(x)$ giống hệt nhau nên có thể bỏ qua!" },
      { sym: "\\prod_j P(x_j \\mid c)", role: "Giả thiết Naive", color: "green", name: "Tích độc lập có điều kiện theo lớp", desc: "Ký hiệu $\\prod$ là phép nhân liên tiếp qua từng đặc trưng $x_j$ (khi lấy $\\log$ sẽ biến thành dấu tổng $\\sum \\log$)." },
    ],
    simTitle: "Bộ lọc Thư rác tương tác & Thử nghiệm bẫy từ lạ Laplace",
    simPrompt: "Bấm bật thêm từ “từ_lạ_mới” rồi bấm TẮT Làm mượt Laplace: bạn sẽ thấy thanh xác suất Thư rác sập về 0% ngay lập tức dù có bao nhiêu từ đáng ngờ khác! Sau đó bật lại Laplace để xem cách sửa.",
    walkthrough: {
      title: "Tính tay Định lý Bayes & Làm mượt Laplace như đề thi",
      setup: "Hộp thư có $20\\%$ thư rác ($P(\\text{R})=0,2$) và $80\\%$ thư thường ($P(\\text{T})=0,8$). Từ “mua” xuất hiện với $P(\\text{mua}\\mid\\text{R})=0,6$ và $P(\\text{mua}\\mid\\text{T})=0,1$. Kho thư rác có tổng cộng $N_{\\text{R}}=100$ từ (token) trên bộ từ vựng chung $|V|=20$ từ.",
      steps: [
        { title: "Tính tử số Bayes cho từng lớp khi gặp từ “mua”", text: "Nhân hợp lý của từ “mua” trong từng lớp với tiên nghiệm của lớp đó:", calc: "Điểm Rác $= 0,6 \\times 0,2 = 0,12$; $\\quad$ Điểm Thường $= 0,1 \\times 0,8 = 0,08$" },
        { title: "Tính mẫu số chung P(mua) và xác suất hậu nghiệm", text: "Cộng hai điểm lại làm mẫu số $P(\\text{mua}) = 0,12 + 0,08 = 0,20$, rồi chia để chuẩn hóa thành phần trăm:", calc: "$P(\\text{Rác}\\mid\\text{mua}) = \\frac{0,12}{0,20} = 0,60\\ (60\\%)$ — tăng gấp 3 lần so với tiên nghiệm $20\\%$!" },
        { title: "Tính xác suất Laplace cho một từ mới chưa gặp ở lớp Rác (n = 0)", text: "Cộng $1$ ở tử số và cộng $|V| = 20$ vào tổng số token $N_{\\text{R}} = 100$ ở mẫu số:", calc: "$P_{\\text{Laplace}}(\\text{từ mới}\\mid\\text{Rác}) = \\frac{0 + 1}{100 + 20} = \\frac{1}{120} \\approx 0,0083$" },
      ],
    },
    summary: {
      dos: [
        "Luôn đọc vế sau dấu điều kiện `|` trước để không bao giờ viết ngược $P(c\\mid x)$ với $P(x\\mid c)$.",
        "Dùng tổng logarit $\\log P(c) + \\sum_j \\log P(x_j\\mid c)$ khi tính nhiều đặc trưng để tránh tràn số dưới về $0$.",
        "Khi cộng $\\alpha$ cho mỗi từ trong Laplace/Lidstone smoothing, nhớ cộng đúng $\\alpha |V|$ dưới mẫu số.",
      ],
      donts: [
        "Đừng nhầm “độc lập có điều kiện khi biết lớp $c$” với “độc lập tuyệt đối ngoài đời”.",
        "Đừng cộng tổng token $N_c$ vào mẫu số hai lần: $|V|$ là số lượng từ **khác nhau** trong từ điển chung, còn $N_c$ là tổng số lượt từ xuất hiện trong lớp $c$.",
        "Đừng áp dụng công thức Bayes khi xác suất của bằng chứng $P(x) = 0$.",
      ],
      oral: "Định lý Bayes kết hợp tiên nghiệm P(c) với hợp lý P(x|c) để suy ra xác suất hậu nghiệm P(c|x). Naive Bayes giả sử các đặc trưng độc lập có điều kiện khi biết lớp để nhân các xác suất thành phần, kết hợp lấy log chống tràn số và làm mượt Laplace để xử lý từ chưa xuất hiện.",
    },
  },

  "tuyen-tinh": {
    intuition: {
      headline: "Công thức tính giá nhà giống hệt bảng tính hóa đơn cộng dồn",
      paragraphs: [
        "Hồi quy tuyến tính là mô hình dễ hiểu nhất trong toàn bộ Học máy: nó dự đoán một con số thực liên tục $\\hat y$ bằng cách lấy một mức nền ban đầu $b$, rồi cộng (hoặc trừ) phần đóng góp tỷ lệ thuận với từng đặc trưng đầu vào.",
        "Hãy liên tưởng tới cách định giá một căn hộ chung cư: mức giá nền cơ bản là $b$; cứ thêm $1\\text{ m}^2$ diện tích thì cộng thêm $w_1$ triệu đồng; thêm $1$ phòng ngủ cộng thêm $w_2$ triệu; còn cách xa trung tâm thêm $1\\text{ km}$ thì bị trừ đi (tức $w_3$ mang dấu âm). Trong hình học 2D (1 đặc trưng), công thức này vẽ nên một **đường thẳng**; lên 3D (2 đặc trưng), nó căng thành một **mặt phẳng nghiêng**; lên nhiều chiều hơn, người ta gọi chung là **siêu phẳng**.",
        "Để máy tính nhân cả bảng hàng nghìn căn nhà trong một dòng lệnh duy nhất mà không phải viết tách rời `+ b` ở đuôi, các kỹ sư dùng một mẹo nhỏ rất khéo: chèn thêm một cột toàn số $1$ cố định vào đầu bảng dữ liệu. Khi nhân cột số $1$ ấy với $b$, kết quả vẫn đúng là $+ b$ nhưng toàn bộ công thức thu gọn đẹp thành một phép nhân ma trận $Xw$!",
      ],
    },
    visuals: [
      {
        kind: "flow",
        heading: "Cỗ máy pha trộn tuyến tính từ đặc trưng ra con số dự báo",
        items: [
          { badge: "Đặc trưng x", title: "Diện tích, Số phòng, Khoảng cách", text: "Các con số đo đếm thực tế của ngôi nhà: $x = (50,\\ 2,\\ 8)^\\top$.", tone: "blue" },
          { badge: "Nhân trọng số w", title: "Độ quan trọng & Chiều tác động", text: "$w_j > 0$ kéo dự báo tăng, $w_j < 0$ kéo giảm, $w_j = 0$ là không ảnh hưởng.", tone: "amber" },
          { badge: "Cộng mức nền b", title: "Hệ số chặn (Bias / Intercept)", text: "Dịch chuyển toàn bộ đường/mặt dự báo lên hoặc xuống tại gốc $x = 0$.", tone: "green" },
        ],
      },
      {
        kind: "table",
        heading: "Mẹo ghép thêm số 1 để gộp Bias b vào chung Vector trọng số",
        headers: ["Dạng viết tách rời", "Vector đặc trưng mở rộng $\\tilde x$", "Vector trọng số gộp $\\tilde w$", "Kết quả nhân vô hướng"],
        rows: [
          ["$b + w_1 x_1 + w_2 x_2$", "$[1,\\ x_1,\\ x_2]^\\top$", "$[b,\\ w_1,\\ w_2]^\\top$", "$1\\cdot b + w_1 x_1 + w_2 x_2 = \\hat y$"],
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Giá trị dự báo y-mũ bằng tích vô hướng giữa trọng số w và đặc trưng x cộng với hệ số chặn b; có thể viết gọn thành phép nhân một hàng [b, wᵀ] với một cột [1, x]ᵀ.",
    anatomy: [
      { sym: "x = [x_1,\\dots,x_d]^\\top", role: "Đầu vào mẫu", color: "blue", name: "Vector đặc trưng d chiều", desc: "Chứa $d$ thông số đầu vào của một mẫu dữ liệu cần dự báo." },
      { sym: "w = [w_1,\\dots,w_d]^\\top", role: "Độ dốc (Weights)", color: "green", name: "Vector hệ số góc / trọng số", desc: "Khi $x_j$ tăng thêm $1$ đơn vị và **giữ cố định mọi biến khác**, dự báo $\\hat y$ thay đổi đúng một lượng $w_j$." },
      { sym: "b", role: "Mức nền (Bias)", color: "amber", name: "Hệ số chặn (Intercept)", desc: "Giá trị dự báo tại gốc tọa độ $x = 0$; giúp đường hồi quy không bị ép phải đi qua gốc $(0,0)$." },
      { sym: "[1,\\ x]^\\top", role: "Thủ thuật đại số", color: "red", name: "Đặc trưng hằng 1 giả (Dummy feature)", desc: "Phải thêm đúng quy ước (ở cột đầu hoặc cột cuối) đồng nhất giữa lúc học (`train`) và lúc dự báo (`test`)." },
    ],
    simTitle: "Thử vặn Độ dốc w và Hệ số chặn b của đường hồi quy",
    simPrompt: "Kéo thanh Độ dốc w để xoay nghiêng đường thẳng, kéo thanh Hệ số chặn b để nâng/hạ toàn bộ đường thẳng, và thay đổi diện tích x để xem giá nhà ŷ được cộng từ hai phần ra sao.",
    walkthrough: {
      title: "Tính tay dự báo giá nhà từ 3 đặc trưng trong slide",
      setup: "Slide cho mô hình giá nhà không có bias riêng với vector hệ số $w = (\\frac{3}{70},\\ \\frac{46}{7},\\ -\\frac{4}{7})^\\top$ ứng với 3 cột: diện tích ($50\\text{ m}^2$), số phòng ngủ ($2$ phòng) và khoảng cách tới trung tâm ($8\\text{ km}$).",
      steps: [
        { title: "Nhân từng đặc trưng với trọng số tương ứng", text: "Chú ý dấu trừ ở trọng số thứ ba: nhà càng xa trung tâm thì giá càng bị trừ bớt.", calc: "Diện tích: $\\frac{3}{70} \\times 50 = \\frac{15}{7}$; $\\quad$ Phòng: $\\frac{46}{7} \\times 2 = \\frac{92}{7}$; $\\quad$ Xa tâm: $-\\frac{4}{7} \\times 8 = -\\frac{32}{7}$" },
        { title: "Cộng tất cả các thành phần lại thành dự báo ŷ", text: "Ba phân số đã cùng mẫu số $7$ nên cộng trừ trực tiếp tử số:", calc: "$\\hat y = \\frac{15 + 92 - 32}{7} = \\frac{75}{7} \\approx 10,71$ (đơn vị giá của bảng dữ liệu)" },
      ],
    },
    summary: {
      dos: [
        "Nhớ chữ “tuyến tính” trong Hồi quy tuyến tính nghĩa là **tuyến tính theo các tham số $w, b$** (dù bạn đưa đặc trưng $x^2$ vào thì $w_1 x + w_2 x^2 + b$ vẫn là hồi quy tuyến tính theo $w$!).",
        "Khi giải thích ý nghĩa $w_j$, luôn kèm câu điều kiện “khi các đặc trưng khác giữ cố định”.",
        "Kiểm tra bảng $X$ xếp mẫu theo hàng ($Xw$) hay theo cột ($w^\\top X$) trước khi viết công thức ma trận.",
      ],
      donts: [
        "Đừng nhầm tác dụng hình học: $w$ xoay góc nghiêng, còn $b$ tịnh tiến song song mặt phẳng.",
        "Đừng quên chèn cột số $1$ cho mẫu mới lúc dự đoán nếu lúc huấn luyện đã gộp $b$ vào vector $w$.",
        "Đừng dùng trực tiếp đầu ra $w^\\top x + b$ làm xác suất phân loại vì nó có thể âm hoặc vượt quá $1$.",
      ],
      oral: "Hồi quy tuyến tính dự báo đại lượng số thực liên tục bằng tổ hợp affine ŷ = wᵀx + b, trong đó wⱼ đo mức thay đổi của dự báo khi đặc trưng j tăng 1 đơn vị (giữ các biến khác cố định), còn b là mức dự báo tại gốc tọa độ và có thể gộp vào w bằng cách thêm đặc trưng hằng 1.",
    },
  },

  "binh-phuong": {
    intuition: {
      headline: "Tại sao phải BÌNH PHƯƠNG sai số và tìm đường khớp nhất bằng cách nào?",
      paragraphs: [
        "Khi đặt một đường thẳng đi qua đám điểm thực tế, mỗi điểm thứ $i$ sẽ lệch khỏi đường thẳng một đoạn gọi là **phần dư** $e_i = \\hat y_i - y_i$. Có điểm nằm thấp hơn đường ($e_i > 0$), có điểm nằm cao hơn đường ($e_i < 0$). Nếu bạn chỉ cộng đơn thuần $\\sum e_i$, một lỗi $+10$ và một lỗi $-10$ sẽ triệt tiêu nhau bằng $0$, khiến một đường thẳng sai bét vẫn tưởng là hoàn hảo!",
        "Đem **bình phương** từng phần dư lên ($e_i^2$) giải quyết một công đôi việc: mọi độ lệch âm dương đều biến thành diện tích hình vuông dương, đồng thời hàm bậc hai có đồ thị hình chiếc bát trơn nhẵn (khả vi mọi nơi) giúp ta lấy đạo hàm bằng $0$ để giải thẳng ra bộ trọng số tối ưu $w^*$ chỉ bằng một công thức đại số tuyến tính!",
        "Tuy nhiên, chính phép bình phương cũng mang một con dao hai lưỡi: một điểm bình thường lệch $1$ chỉ chịu phạt $1^2 = 1$, nhưng một điểm ngoại lai (nhập nhầm số liệu) lệch $10$ sẽ chịu phạt tới $10^2 = 100$ — tạo sức kéo khổng lồ bẻ lệch đường hồi quy về phía nó.",
      ],
    },
    visuals: [
      {
        kind: "cards",
        heading: "So sánh trực quan 3 cách xử lý dấu của sai số",
        items: [
          { badge: "Cộng trực tiếp Σeᵢ", title: "SAI: Âm dương tự triệt tiêu", text: "Hai lỗi $+3$ và $-3$ cộng lại bằng $0$ — không đo được độ sai lệch thật!", tone: "red" },
          { badge: "Trị tuyệt đối MAE", title: "Bền với ngoại lai nhưng gãy góc", text: "$|1| + |-3| = 4$, chia đôi ra $2$. Ít sợ điểm dị biệt nhưng đạo hàm bị gãy nhọn tại $0$.", tone: "amber" },
          { badge: "Bình phương MSE", title: "Trơn khả vi & Có nghiệm đóng", text: "$(1^2 + (-3)^2)/2 = 5$. Lấy căn ra $\\text{RMSE} = \\sqrt{5}$ có cùng đơn vị đo với $y$!", tone: "green" },
        ],
      },
      {
        kind: "flow",
        heading: "Con đường giải trực tiếp nghiệm Bình phương tối thiểu (Least Squares)",
        items: [
          { badge: "Hàm mất mát", title: "$J(w) = \\frac{1}{2N}\\|Xw - y\\|_2^2$", text: "Chiếc bát parabol lồi nhiều chiều.", tone: "blue" },
          { badge: "Cho đạo hàm = 0", title: "$X^\\top X w = X^\\top y$", text: "Phương trình chuẩn (Normal Equation).", tone: "amber" },
          { badge: "Nghiệm tổng quát", title: "$w^* = X^\\dagger y$", text: "Dùng giả nghịch đảo an toàn kể cả khi cột trùng lặp!", tone: "green" },
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Hàm mục tiêu J(w) bằng tổng bình phương khoảng cách giữa cột dự báo Xw và cột thật y chia cho 2N; đạo hàm của nó bằng X-chuyển-vị nhân sai số chia N; và nghiệm tối ưu w-sao bằng giả nghịch đảo của X nhân với y.",
    anatomy: [
      { sym: "Xw - y", role: "Vector phần dư", color: "red", name: "Danh sách N độ lệch có dấu", desc: "Lấy dự đoán của cả $N$ hàng trừ đi cột đáp án thật $y$. Đổi thứ tự thành $y - Xw$ khi bình phương vẫn ra y hệt, nhưng nhớ giữ đúng dấu khi tính gradient!" },
      { sym: "\\frac{1}{2N}", role: "Hệ số quy ước", color: "amber", name: "Một nửa trung bình mẫu", desc: "MSE chuẩn chỉ chia $N$; viết thêm số $2$ dưới mẫu ($2N$) là mẹo để khi đạo hàm bậc hai rớt số $2$ xuống tự rút gọn hết, hoàn toàn **không làm đổi nghiệm $w^*$**." },
      { sym: "\\nabla J = \\frac{X^\\top(Xw-y)}{N}", role: "Vector độ dốc", color: "blue", name: "Gradient theo trọng số w", desc: "$X^\\top$ cỡ $(d \\times N)$ nhân vector lỗi $(N \\times 1)$ trả về đúng vector độ dốc cỡ $(d \\times 1)$ khớp với $w$." },
      { sym: "X^\\dagger", role: "Giả nghịch đảo", color: "green", name: "Ma trận Moore–Penrose Pseudoinverse", desc: "Nếu $X$ đủ hạng cột thì $X^\\dagger = (X^\\top X)^{-1} X^\\top$; nếu $X$ có cột phụ thuộc tuyến tính làm $X^\\top X$ không nghịch đảo được thì $X^\\dagger$ (tính qua SVD) vẫn luôn tồn tại!" },
    ],
    simTitle: "Thấy tận mắt “Hình vuông phần dư” và sức kéo của điểm ngoại lai",
    simPrompt: "Kéo độ dốc w để tự tay thu nhỏ diện tích các hình vuông màu đỏ, bấm nút Nhảy tới nghiệm tối ưu w*, rồi thử BẬT 1 điểm ngoại lai để xem ô vuông đỏ khổng lồ kéo lệch đường xanh thế nào!",
    walkthrough: {
      title: "Tính tay MSE, RMSE và Dự báo chiều cao – cân nặng",
      setup: "Phần 1: Hai mẫu kiểm tra có sai số lần lượt là $+1\\text{ kg}$ và $-3\\text{ kg}$. Phần 2: Mô hình cân nặng theo chiều cao trong slide tìm được $b \\approx -33,7354$ và $w \\approx 0,5592$; hãy dự báo cho người cao $155\\text{ cm}$.",
      steps: [
        { title: "Tính MSE và RMSE từ hai sai số 1 và −3", text: "Bình phương từng lỗi, cộng lại chia cho $N = 2$ để được MSE, rồi lấy căn bậc hai để về lại đơn vị kilôgam:", calc: "$\\mathrm{MSE} = \\frac{1^2 + (-3)^2}{2} = \\frac{1 + 9}{2} = 5\\ (\\text{kg}^2); \\qquad \\mathrm{RMSE} = \\sqrt{5} \\approx 2,236\\text{ kg}$" },
        { title: "Thay chiều cao x = 155 cm vào đường hồi quy tối ưu", text: "Nhân chiều cao với độ dốc $w$ rồi cộng hệ số chặn $b$:", calc: "$\\hat y = -33,7354 + 0,559205 \\times 155 \\approx 52,94\\text{ kg}$" },
      ],
    },
    summary: {
      dos: [
        "Lấy căn bậc hai của MSE (ra RMSE) khi muốn báo cáo sai số trung bình có cùng đơn vị đo với biến đích $y$.",
        "Dùng giả nghịch đảo `np.linalg.pinv` hoặc hàm `lstsq` thay vì nghịch đảo trực tiếp `(XᵀX)⁻¹` để không bị sập khi các cột đặc trưng phụ thuộc tuyến tính.",
        "Hiểu bản chất hình học: $Xw^*$ chính là hình chiếu vuông góc của vector $y$ lên không gian các cột của $X$.",
      ],
      donts: [
        "Đừng quên rằng nhân hàm mất mát với một hằng số dương (như $1/2$) giữ nguyên nghiệm $w^*$, nhưng làm thay đổi độ lớn của gradient (nên phải chỉnh lại bước học $\\eta$ nếu chạy GD).",
        "Đừng đồng nhất giả nghịch đảo $X^\\dagger$ với nghịch đảo ma trận vuông $X^{-1}$.",
        "Đừng bỏ qua bước rà soát điểm ngoại lai vì hàm bậc hai rất nhạy với sai số cực lớn.",
      ],
      oral: "Bình phương tối thiểu chọn trọng số cực tiểu hóa tổng bình phương phần dư để khử dấu âm dương và tạo hàm khả vi lồi. Cho gradient bằng 0 dẫn tới phương trình chuẩn XᵀXw = Xᵀy, giải tổng quát bằng giả nghịch đảo w* = X†y tương ứng phép chiếu vuông góc y lên không gian cột của X.",
    },
  },

  khop: {
    intuition: {
      headline: "Bắt bệnh Thiếu khớp (Học lướt) và Quá khớp (Học vẹt)",
      paragraphs: [
        "Mục tiêu tối thượng của Học máy KHÔNG phải là đạt $0$ lỗi trên dữ liệu cũ, mà là đoán chuẩn trên dữ liệu mới chưa gặp (khả năng **tổng quát hóa**). Hai căn bệnh đối lập luôn rình rập mọi mô hình là **Thiếu khớp** (`Underfitting`) và **Quá khớp** (`Overfitting`).",
        "Khi bạn dùng một đường thẳng bậc $1$ quá cứng nhắc để khớp dữ liệu vốn có xu hướng uốn cong hình parabol, đường thẳng không đủ độ dẻo để bám theo quy luật thật: làm bài tập cũ (`train`) cũng sai nhiều mà thi đề mới (`validation`) cũng sai nhiều — đó là **Thiếu khớp**.",
        "Ngược lại, nếu bạn dùng đa thức bậc $15$ cực kỳ uốn éo cho chỉ chục điểm dữ liệu có lẫn nhiễu đo đạc, đường cong sẽ luồn lách đi xuyên qua từng hạt nhiễu một! Khi ấy lỗi trên tập `train` sập về sát $0$, nhưng ở khoảng trống giữa các điểm thì đường cong vọt lên tụt xuống điên loạn khiến lỗi trên tập `validation` nổ tung — đó là **Quá khớp** (học thuộc lòng cả rác nhiễu).",
      ],
    },
    visuals: [
      {
        kind: "table",
        heading: "Bảng chẩn đoán nhanh 3 trạng thái từ cặp lỗi Train & Validation",
        headers: ["Mô hình", "Lỗi học $E_{\\rm train}$", "Lỗi thi thử $E_{\\rm val}$", "Độ chênh $\\Delta_{\\rm gen}$", "Chẩn đoán & Hướng chữa"],
        rows: [
          ["Mô hình A (Bậc 1)", "$24$ (Cao)", "$26$ (Cao)", "$2$ (Nhỏ!)", "**Thiếu khớp** → Tăng bậc / thêm đặc trưng"],
          ["Mô hình B (Bậc 2)", "$4$ (Thấp)", "$5$ (Thấp)", "$1$ (Nhỏ)", "**Khớp tốt** → Mức phức tạp phù hợp"],
          ["Mô hình C (Bậc 9)", "$0,1$ (Rất thấp)", "$30$ (Rất cao)", "$29,9$ (Rất lớn!)", "**Quá khớp** → Thêm dữ liệu / phạt điều chuẩn / giảm bậc"],
        ],
        note: "Cẩn thận bẫy ở Mô hình A: khoảng cách Δ_gen = 2 rất nhỏ nhưng cả hai lỗi đều ở mức cao 24–26 nên mô hình vẫn đang thiếu khớp nặng!",
      },
    ],
    formulaRead: "Đọc thành lời: Khoảng cách tổng quát hóa Delta-gen bằng lỗi đo trên tập kiểm định chưa học trừ đi lỗi đo trên tập huấn luyện.",
    anatomy: [
      { sym: "E_{\\rm train}", role: "Điểm bài cũ", color: "blue", name: "Lỗi trên tập huấn luyện", desc: "Khi mở rộng bậc đa thức (lớp hàm cũ nằm trong lớp hàm mới), lỗi train tối ưu chỉ có giảm hoặc giữ nguyên chứ không tăng." },
      { sym: "E_{\\rm val}", role: "Điểm đề thi thử", color: "green", name: "Lỗi trên tập kiểm định độc lập", desc: "Lúc đầu giảm cùng lỗi train, nhưng khi mô hình quá phức tạp bắt đầu học nhiễu thì $E_{\\rm val}$ quay đầu tăng vọt lên (hình chữ U)." },
      { sym: "\\Delta_{\\rm gen}", role: "Độ hở học vẹt", color: "red", name: "Khoảng cách tổng quát hóa", desc: "$\\Delta_{\\rm gen}$ phình to cảnh báo mô hình đang nhớ máy móc tập train mà không khái quát được sang mẫu mới." },
    ],
    simTitle: "Kéo bậc đa thức xem đường cong chuyển từ Cứng nhắc sang Học vẹt",
    simPrompt: "Dữ liệu mô phỏng riêng gồm năm mẫu học và bốn mẫu xác thực. Hãy đoán xem khi tăng bậc từ 1 lên 2 rồi 4, lỗi trên vòng rỗng có giảm cùng lỗi trên chấm đặc không.",
    walkthrough: {
      title: "Đọc bảng lỗi để bắt đúng bệnh trong đề trắc nghiệm",
      setup: "Ba mô hình cùng dự báo một bài toán với đơn vị lỗi MSE: A có $(E_{\\text{train}}=24, E_{\\text{val}}=26)$; B có $(4, 5)$; C có $(0,1; 30)$.",
      steps: [
        { title: "Kiểm tra điều kiện so sánh hợp lệ", text: "Xác nhận cả 3 mô hình đều đo bằng cùng thước đo MSE trên cùng hai tập train và validation đại diện.", calc: "Cùng đơn vị MSE $\\checkmark$" },
        { title: "Xét cả mức độ lớn tuyệt đối lẫn hiệu số Δ_gen", text: "A có $\\Delta = 2$ nhỏ nhưng bản thân $24$ và $26$ quá cao (thiếu khớp). C có lỗi train $0,1$ cực nhỏ nhưng $\\Delta = 29,9$ quá lớn (quá khớp).", calc: "$\\Delta_A = 2$ (lỗi nền cao) · $\\Delta_B = 1$ (lỗi nền thấp) · $\\Delta_C = 29,9$" },
        { title: "Kết luận chọn mô hình", text: "Chọn mô hình B vì có lỗi kiểm định $E_{\\text{val}} = 5$ thấp nhất và khoảng cách tổng quát hóa nhỏ.", calc: "Chọn **Mô hình B**" },
      ],
    },
    summary: {
      dos: [
        "Đọc đồng thời **hai thông tin**: mức cao/thấp tuyệt đối của lỗi VÀ độ chênh $E_{\\text{val}} - E_{\\text{train}}$.",
        "Đo $E_{\\text{train}}$ và $E_{\\text{val}}$ bằng đúng cùng một hàm đo lỗi và cùng quy trình tiền xử lý.",
        "Dùng tập `validation` để dò bậc đa thức phù hợp, giữ nguyên tập `test` ở ngoài.",
      ],
      donts: [
        "Đừng kết luận “khoảng cách train–val nhỏ nghĩa là mô hình tốt” (vì đoán bừa một hằng số cũng cho hai lỗi cao bằng nhau, khoảng cách gần $0$!).",
        "Đừng đem tập `test` cuối cùng ra thử hàng chục bậc đa thức rồi chọn bậc tốt nhất trên `test`.",
        "Đừng nghĩ tăng độ phức tạp mô hình lúc nào cũng làm giảm lỗi ngoài mẫu.",
      ],
      oral: "Thiếu khớp xảy ra khi mô hình quá đơn giản khiến cả lỗi train lẫn lỗi validation đều cao. Quá khớp xảy ra khi mô hình quá phức tạp bám theo cả nhiễu của tập train, làm lỗi train rất thấp nhưng lỗi validation vọt cao khiến khoảng cách tổng quát hóa lớn.",
    },
  },

  validation: {
    intuition: {
      headline: "Ba ngăn dữ liệu & Chiến thuật chia 5 sẻ 7 (K-Fold Cross-Validation)",
      paragraphs: [
        "Nếu bạn chỉ chia dữ liệu làm 2 phần (`Train` để học và `Test` để thi), rồi bạn thử $20$ cấu hình bậc đa thức khác nhau trên tập `Test` để nhặt ra cấu hình điểm cao nhất, thì vô tình tập `Test` đã bị biến thành tài liệu ôn tập! Điểm số báo cáo lúc ấy sẽ đẹp một cách giả tạo vì bạn đã chọn cấu hình “hợp vía” với riêng đề `Test` đó.",
        "Quy tắc vàng của thực nghiệm Học máy là chia kho dữ liệu thành **3 ngăn rạch ròi**: (1) `Train` = sách bài tập làm hằng ngày để máy tìm trọng số $w$; (2) `Validation` = bộ đề thi thử cuối tuần để người kỹ sư chọn siêu tham số (bậc đa thức, hệ số phạt $\\lambda$); và (3) `Test` = phong bì đề thi quốc gia khóa kín trong két sắt, chỉ xé niêm phong đúng **một lần duy nhất** sau khi mọi lựa chọn đã chốt xong!",
        "Khi dữ liệu phát triển (Train + Validation) hơi ít — ví dụ chỉ có $100$ mẫu — cắt cố định $20$ mẫu làm Validation thì hơi run vì nhỡ $20$ mẫu ấy toàn ca quá dễ hoặc quá khó. **Kiểm định chéo $K$-fold** hóa giải nỗi lo này bằng cách chia $100$ mẫu thành $K = 5$ phần đều nhau ($20$ mẫu/phần), rồi xoay vòng $5$ lượt: mỗi lượt lấy $1$ phần làm đề thi thử Validation và $4$ phần kia làm Train, cuối cùng cộng trung bình $5$ điểm thi thử lại!",
      ],
    },
    visuals: [
      {
        kind: "flow",
        heading: "Quy trình chuẩn từ Chia dữ liệu đến Báo cáo cuối cùng",
        items: [
          { badge: "Bước 1", title: "Cất riêng tập Test 🔒", text: "Tách rời Test ngay từ đầu, không nhìn, không chuẩn hóa chung.", tone: "red" },
          { badge: "Bước 2", title: "Chạy K-fold chọn cấu hình", text: "Thử $H$ cấu hình trên $K$ lượt ($H \\times K$ lần fit) để chọn $\\bar E_{\\rm CV}$ tốt nhất.", tone: "blue" },
          { badge: "Bước 3", title: "Fit chốt & Mở Test 1 lần", text: "Huấn luyện lại cấu hình thắng cuộc trên toàn tập phát triển, rồi đo Test 1 lần.", tone: "green" },
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Lỗi kiểm định chéo trung bình E-ngang-CV bằng tổng các lỗi kiểm định E_k của từng lượt từ 1 đến K rồi chia đều cho K lượt.",
    anatomy: [
      { sym: "K", role: "Số phần chia", color: "blue", name: "Số túi dữ liệu (Folds)", desc: "Thường chọn $K = 5$ hoặc $K = 10$. Mỗi mẫu trong tập phát triển được đóng vai kiểm định đúng $1$ lần và đóng vai huấn luyện $K - 1$ lần." },
      { sym: "E_k", role: "Điểm thi thử lượt k", color: "amber", name: "Lỗi đo trên Fold thứ k", desc: "Đo bằng mô hình chỉ được học (và chuẩn hóa) trên $K - 1$ fold còn lại của lượt $k$." },
      { sym: "\\bar E_{\\rm CV}", role: "Thước đo chọn cấu hình", color: "green", name: "Điểm trung bình K lượt", desc: "Nếu $E_k$ là hàm mất mát (MSE, BCE) thì chọn cấu hình có $\\bar E_{\\rm CV}$ **nhỏ nhất**; nếu là Accuracy/F1 thì chọn cấu hình **lớn nhất**." },
    ],
    simTitle: "Mô phỏng xoay vòng 5-Fold Cross-Validation",
    simPrompt: "Bấm lần lượt các nút Lượt 1 đến Lượt 5 để xem ô màu vàng (Validation) chạy luân phiên qua 5 phần dữ liệu trong khi két sắt TEST RIÊNG bên phải luôn được khóa kín.",
    walkthrough: {
      title: "Tính tay điểm CV trung bình và Đếm tổng số lượt Fit",
      setup: "Tập phát triển có $100$ mẫu, chạy $K = 5$ fold để chọn giữa $H = 3$ cấu hình hệ số phạt $\\lambda$. Với cấu hình thứ nhất, lỗi MSE ở 5 lượt lần lượt là $2, 3, 4, 2, 4$.",
      steps: [
        { title: "Tính cỡ tập Train và Validation ở mỗi lượt", text: "Chia $100$ mẫu thành $5$ phần bằng nhau, mỗi phần $20$ mẫu:", calc: "Mỗi lượt: **Validation = $20$ mẫu** (1 fold) và **Train = $80$ mẫu** (4 fold kia)" },
        { title: "Tính lỗi kiểm định chéo trung bình của cấu hình 1", text: "Cộng 5 lỗi kiểm định rồi chia cho $5$:", calc: "$\\bar E_{\\rm CV} = \\frac{2 + 3 + 4 + 2 + 4}{5} = \\frac{15}{5} = 3,0$" },
        { title: "Đếm tổng số lần gọi hàm huấn luyện (fit)", text: "Mỗi cấu hình phải fit $5$ lần cho $5$ lượt; thử $3$ cấu hình tốn $3 \\times 5 = 15$ lần, cộng thêm $1$ lần fit chốt cấu hình thắng trên cả $100$ mẫu:", calc: "Số lượt fit chọn $= K \\times H = 15$ lượt; $\\quad$ Tính cả fit cuối $= 15 + 1 = 16$ lượt" },
      ],
    },
    summary: {
      dos: [
        "Đặt mọi bước biến đổi học từ dữ liệu (chuẩn hóa `StandardScaler`, điền khuyết, `PCA`) vào **bên trong** $K-1$ fold train của từng lượt.",
        "Chia theo nhóm (`GroupKFold`) nếu một bệnh nhân có nhiều bản ghi, và chia theo trật tự thời gian nếu dự báo tương lai.",
        "Phân biệt rõ: Loss chọn nhỏ nhất, còn Score/Accuracy chọn lớn nhất.",
      ],
      donts: [
        "Đừng bao giờ gộp tập `Test` vào vòng chia K-fold dùng để dò siêu tham số.",
        "Đừng giữ nguyên trọng số từ Lượt 1 mang sang học tiếp ở Lượt 2 — mỗi lượt trong K-fold phải khởi tạo và huấn luyện lại mô hình mới từ đầu!",
        "Đừng chuẩn hóa toàn bộ $100$ mẫu trước rồi mới cắt thành $5$ fold (gây rò rỉ thống kê giữa các fold).",
      ],
      oral: "Ta giữ riêng tập test để đánh giá cuối cùng, còn dữ liệu phát triển chia thành train và validation (hoặc xoay vòng K-fold) để học tham số và chọn siêu tham số theo trung bình lỗi K lượt, với nguyên tắc mọi bước tiền xử lý cũng phải fit riêng bên trong phần train của mỗi lượt.",
    },
  },

  phat: {
    intuition: {
      headline: "Ba chiếc dây cương kìm mô hình không cho học vẹt: LASSO, Ridge và Dừng sớm",
      paragraphs: [
        "Khi một mô hình đa thức hoặc nhiều biến cố tình học vẹt cả nhiễu, dấu hiệu rõ nhất là các trọng số $w_j$ của nó phình lên rất to (ví dụ $+12.500$ ở cột này rồi $-12.498$ ở cột kế bên để uốn lượn gắt). **Điều chuẩn** (`Regularization`) trị tận gốc thói này bằng cách cộng thêm một “khoản thuế đánh vào độ lớn trọng số” ngay trong hàm mục tiêu: muốn đẩy $w_j$ lên to thì phải chứng minh nó giúp giảm lỗi dữ liệu nhiều hơn tiền thuế phải đóng!",
        "Có hai sắc thuế nổi tiếng nhất khác nhau ở hình dáng hình học: **LASSO (phạt L1)** tính thuế theo tổng trị tuyệt đối $\\sum |w_j|$ tạo ra miền giới hạn hình thoi có **4 góc nhọn nằm đúng trên các trục tọa độ** — nhờ góc nhọn ấy, những biến râu ria dễ bị ép về **đúng số $0$** (tự động loại bỏ cột thừa!). Trong khi đó, **Ridge (phạt L2)** tính thuế theo tổng bình phương $\\sum w_j^2$ tạo ra miền **hình tròn trơn** — nó ép tất cả các hệ số co nhỏ đều và mượt về gần $0$, cực hợp khi nhiều cột tương quan cùng mang thông tin có ích.",
        "Cách thứ ba không cần cộng thuế vào công thức mà can thiệp theo thời gian học gọi là **Early Stopping (Dừng sớm)**: vừa cho mô hình học trên tập Train qua từng vòng (`epoch`), vừa liếc bảng điểm thi thử `Validation`; hễ thấy lỗi Validation chạm đáy rồi bắt đầu ngóc đầu tăng lên là rút phích cắm dừng lại và khôi phục bộ trọng số ở đúng vòng chạm đáy đó!",
      ],
    },
    visuals: [
      {
        kind: "cards",
        heading: "Đặt lên bàn cân 3 kỹ thuật khống chế quá khớp",
        items: [
          { badge: "LASSO (Phạt L1)", title: "Hình thoi góc nhọn → Nghiệm thưa", text: "Cộng $\\lambda \\sum |w_j|$. Có thể gạt hẳn nhiều $w_j = 0$, giúp **chọn lọc đặc trưng** tự động.", tone: "blue" },
          { badge: "Ridge (Phạt L2)", title: "Hình tròn biên trơn → Co đều ổn định", text: "Cộng $\\lambda \\sum w_j^2$. Co nhỏ các trọng số về gần $0$, rất bền khi các biến đầu vào tương quan nhau.", tone: "green" },
          { badge: "Early Stopping", title: "Canh đỉnh điểm trên Validation", text: "Lưu lại bản sao trọng số tại `epoch` có lỗi validation thấp nhất (thường kèm `patience` chờ thêm vài vòng chống nhiễu).", tone: "amber" },
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Tìm bộ trọng số w làm nhỏ nhất tổng của lỗi khớp dữ liệu gốc J(w) cộng với hệ số điều tiết lambda nhân tổng độ lớn các trọng số (dùng trị tuyệt đối cho LASSO hoặc bình phương cho Ridge).",
    anatomy: [
      { sym: "J(w)", role: "Lỗi khớp dữ liệu", color: "blue", name: "Hàm mất mát gốc (như MSE, BCE)", desc: "Muốn kéo mô hình bám sát dữ liệu huấn luyện." },
      { sym: "\\lambda \\ge 0", role: "Nút vặn mức thuế", color: "amber", name: "Siêu tham số điều chuẩn", desc: "$\\lambda = 0$ là không phạt; $\\lambda$ vừa phải giúp chống quá khớp; nhưng $\\lambda$ **quá lớn** sẽ bóp nghẹt mọi trọng số về $0$ gây **thiếu khớp**!" },
      { sym: "\\sum_j |w_j|", role: "Chuẩn L1 (LASSO)", color: "green", name: "Tổng trị tuyệt đối các trọng số", desc: "Đạo hàm của $|w_j|$ có lực kéo hằng số không giảm khi tiến gần $0$, nên đẩy tuột biến yếu chạm hẳn mốc $0$." },
      { sym: "\\sum_j w_j^2", role: "Chuẩn L2² (Ridge)", color: "red", name: "Tổng bình phương các trọng số", desc: "Phạt rất gắt trọng số quá lớn nhưng khi $w_j$ đã nhỏ sát $0$ thì lực kéo ($2w_j$) nhẹ dần nên giữ hệ số khác $0$. Lưu ý: **thường miễn phạt hệ số chặn $b$**!" },
    ],
    simTitle: "Tại sao Hình thoi LASSO lại cho nghiệm bằng 0 còn Hình tròn Ridge thì không?",
    simPrompt: "Thử λ bằng 0,6 rồi 0,8 ở cả hai cách phạt. Trước khi đổi, hãy đoán khi nào chấm vàng chạm trục dọc. Mô phỏng dùng cùng một hàm lỗi gốc cho cả hai cách.",
    walkthrough: {
      title: "Chọn Epoch tối ưu với Early Stopping và So mức phạt",
      setup: "Bạn huấn luyện mạng qua 5 epoch, ghi nhận lỗi Validation lần lượt là: Epoch 1: $8,0$ → Epoch 2: $5,0$ → Epoch 3: $3,0$ → Epoch 4: $3,4$ → Epoch 5: $4,0$ (trong khi lỗi Train vẫn giảm đều từ $7,5$ xuống $0,8$).",
      steps: [
        { title: "Phát hiện thời điểm bắt đầu quá khớp", text: "Từ Epoch 1 đến 3 cả lỗi Train và Validation cùng giảm; từ Epoch 4 trở đi lỗi Train giảm tiếp nhưng lỗi Validation bật tăng ($3,0 \\to 3,4 \\to 4,0$).", calc: "Đáy thấp nhất của Validation đạt tại **Epoch 3** ($E_{\\text{val}} = 3,0$)" },
        { title: "Khôi phục bộ trọng số lưu trữ (Checkpoint)", text: "Dù với `patience = 2` máy chạy tới hết Epoch 5 mới quyết định dừng, trọng số lấy ra sử dụng phải là bản lưu ở Epoch 3 chứ không phải Epoch 5!", calc: "Chốt trọng số của **Epoch 3**" },
      ],
    },
    summary: {
      dos: [
        "Bắt buộc **chuẩn hóa thang đo đặc trưng** (ví dụ đưa về trung bình $0$, độ lệch chuẩn $1$) trước khi áp dụng LASSO hay Ridge để thuế phạt đối xử công bằng giữa cột đơn vị mét và cột đơn vị triệu đồng.",
        "Miễn phạt cho hệ số chặn $b$ để không làm chệch mức trung bình chung của dự báo.",
        "Chọn $\\lambda$ hoặc epoch dừng bằng tập `validation`, không chọn bằng tập `test`.",
      ],
      donts: [
        "Đừng vặn $\\lambda$ lên cực đại với suy nghĩ “càng phạt mạnh càng tốt” — $\\lambda$ quá lớn sẽ gây thiếu khớp nặng.",
        "Đừng dùng trọng số ở epoch cuối cùng sau khi hết thời gian chờ `patience`; phải khôi phục lại đúng epoch tốt nhất.",
        "Đừng nhầm: Ridge co nhỏ trọng số chứ hầu như không tự gạt hệ số về đúng số $0$ như LASSO.",
      ],
      oral: "Regularization cộng thêm chi phí phạt độ lớn trọng số điều khiển bởi λ (trên các đặc trưng đã chuẩn hóa, miễn phạt bias): LASSO phạt L1 hình thoi dễ tạo nghiệm thưa bằng 0 để chọn biến, Ridge phạt L2 bình phương co đều và ổn định nghiệm, còn Early stopping lưu trọng số tại epoch có lỗi validation tốt nhất.",
    },
  },

  gd: {
    intuition: {
      headline: "Tìm đường xuống đáy thung lũng giữa màn sương mù dày đặc",
      paragraphs: [
        "Ở Chương 2, đường hồi quy tuyến tính đơn giản có thể giải phương trình một bước ra ngay đáy bát. Nhưng sang mạng nơ-ron sâu hàng triệu tham số hay hàm mất mát phức tạp, không có công thức giải thẳng nào cả! Máy tính phải tự dò đường tìm đáy thấp nhất của hàm lỗi $J(w)$ bằng thuật toán **Gradient Descent (Hạ gradient)**.",
        "Hãy tưởng tượng bạn đứng trên triền núi mù sương, tầm nhìn chỉ thấy mảnh đất ngay dưới mũi giày. Muốn xuống thung lũng, bạn lấy mũi chân rà một vòng xem hướng nào mặt đất **dốc lên gắt nhất** — hướng dốc lên mạnh nhất đó trong toán học gọi là vector **Gradient** $\\nabla J(w)$. Vậy muốn đi xuống cho nhanh nhất, bạn chỉ cần quay lưng bước ngược lại đúng hướng ấy (mang dấu trừ $-\\nabla J(w)$)!",
        "Nhưng bước sải chân dài bao nhiêu lại là cả một nghệ thuật được điều khiển bởi **tốc độ học** $\\eta$ (`learning rate`): bước rón rén quá nhỏ ($\\eta$ bé tí) thì trời tối vẫn chưa bò tới chân đồi; còn bước vội quá dài ($\\eta$ quá to) thì một cú nhảy vọt thẳng qua đáy thung lũng đập sang vách núi đối diện còn cao hơn chỗ đứng ban đầu, cứ thế văng ra vô cực!",
      ],
    },
    visuals: [
      {
        kind: "flow",
        heading: "Vòng lặp 4 nhịp của thuật toán Hạ Gradient",
        items: [
          { badge: "1. Khởi tạo", title: "Chọn điểm đứng đầu $w_0$", text: "Đặt một bộ trọng số xuất phát ban đầu.", tone: "blue" },
          { badge: "2. Đo độ dốc", title: "Tính Gradient $g_t = \\nabla J(w_t)$", text: "Tìm hướng làm hàm mất mát tăng nhanh nhất tại chỗ đang đứng.", tone: "amber" },
          { badge: "3. Bước ngược dốc", title: "$w_{t+1} = w_t - \\eta g_t$", text: "Lùi một bước cỡ $\\eta$ theo chiều ngược lại để giảm lỗi.", tone: "green" },
          { badge: "4. Kiểm tra dừng", title: "Đủ phẳng hoặc hết vòng?", text: "Dừng khi $\\|g_t\\|$ đủ sát $0$, lỗi hết giảm hoặc chạm trần số vòng.", tone: "blue" },
        ],
      },
      {
        kind: "cards",
        heading: "Chuyện gì xảy ra khi đạo hàm bằng 0 ở hàm nhiều chiều phức tạp?",
        items: [
          { badge: "Hàm lồi (Chiếc bát)", title: "Cực tiểu toàn cục duy nhất", text: "Như MSE tuyến tính hay BCE logistic: hễ dừng ở đâu có $\\nabla J = 0$ là yên tâm đã chạm đáy sâu nhất!", tone: "green" },
          { badge: "Hàm không lồi (Mạng sâu)", title: "Đáy cục bộ & Điểm yên ngựa", text: "Chỗ đất phẳng $\\nabla J = 0$ có thể chỉ là hố trũng nhỏ trên lưng chừng đồi, hoặc **điểm yên ngựa** (chiều này trũng xuống nhưng chiều kia lại vồng lên).", tone: "amber" },
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Trọng số ở bước kế tiếp w_{t+1} bằng trọng số hiện tại w_t trừ đi tốc độ học eta nhân với vector độ dốc gradient của hàm mất mát tính tại w_t.",
    anatomy: [
      { sym: "w_t \\to w_{t+1}", role: "Cập nhật lặp", color: "blue", name: "Vector tham số cũ và mới", desc: "Cả $w_t$, $w_{t+1}$ và $\\nabla J(w_t)$ đều là vector có **cùng số chiều** với nhau." },
      { sym: "-\\nabla J(w_t)", role: "Hướng đi xuống", color: "red", name: "Âm Gradient (Ngược hướng tăng nhanh nhất)", desc: "Với bước đủ nhỏ, khai triển bậc nhất cho thấy hàm lỗi giảm một lượng xấp xỉ $-\\eta \\|\\nabla J\\|_2^2 \\le 0$." },
      { sym: "\\eta > 0", role: "Cỡ sải chân", color: "amber", name: "Learning rate (Độ dài bước)", desc: "Với hàm parabol $f(x) = x^2$ (đạo hàm $2x$), bước lặp là $x_{t+1} = (1 - 2\\eta)x_t$; muốn hội tụ cần $|1 - 2\\eta| < 1 \\iff 0 < \\eta < 1$!" },
      { sym: "f'(x) = 2x + 5\\cos x", role: "Ví dụ 1 biến slide", color: "green", name: "Đạo hàm của $x^2 + 5\\sin x$", desc: "Đạo hàm của $x^2$ là $2x$, đạo hàm của $5\\sin x$ là $5\\cos x$ (tính bằng đơn vị **radian**!)." },
    ],
    simTitle: "Thả bi xuống thung lũng: Thử sải bước η vừa, η zíc-zắc và η nổ tung!",
    simPrompt: "Bấm Bước 1 bước với η = 0.25 để xem bi trượt êm xuống đáy; sau đó kéo η lên 0.80 (nhảy zíc-zắc hai bờ) rồi kéo lên 1.05 để tận mắt thấy viên bi văng bổng lên cao mất kiểm soát!",
    walkthrough: {
      title: "Tính tay 2 bước Gradient Descent trên hàm slide f(x) = x² + 5 sin(x)",
      setup: "Xuất phát tại $x_0 = 0$ với tốc độ học $\\eta = 0,1$ (lưu ý góc lượng giác trong giải tích luôn tính theo **radian**).",
      steps: [
        { title: "Tính đạo hàm tại điểm xuất phát x₀ = 0", text: "Thay $x_0 = 0$ vào công thức đạo hàm $f'(x) = 2x + 5\\cos x$, nhớ $\\cos(0) = 1$:", calc: "$f'(0) = 2(0) + 5\\cos(0) = 5$" },
        { title: "Bước thứ nhất sang x₁", text: "Lấy vị trí cũ trừ đi $\\eta$ nhân đạo hàm (tuyệt đối không trừ giá trị $f(0)$!):", calc: "$x_1 = x_0 - \\eta f'(0) = 0 - 0,1 \\times 5 = -0,5$" },
        { title: "Tính đạo hàm mới tại x₁ = −0,5 rad và bước sang x₂", text: "Với $\\cos(-0,5\\text{ rad}) = \\cos(0,5) \\approx 0,8776$, ta có $f'(-0,5) \\approx 2(-0,5) + 5(0,8776) = 3,388$:", calc: "$x_2 = -0,5 - 0,1 \\times 3,388 = -0,8388 \\approx -0,839$" },
      ],
    },
    summary: {
      dos: [
        "Luôn trừ tích `η × đạo hàm` vào trọng số $w$, và nhớ đổi máy tính bỏ túi sang chế độ **Radian** khi hàm có $\\sin, \\cos$.",
        "Kiểm tra điều kiện hội tụ trên parabol mẫu $f(x) = \\frac{a}{2}(x - x^*)^2$: cần $0 < \\eta < 2/a$ (riêng $f(x)=x^2$ có $a=2$ nên cần $0 < \\eta < 1$).",
        "Nếu hàm trơn có hằng số Lipschitz $L$, chọn bước nhỏ cỡ $\\eta = 1/L$ bảo đảm mỗi bước đều làm giảm hàm mất mát.",
      ],
      donts: [
        "Đừng bao giờ viết nhầm $w_{t+1} = w_t - \\eta J(w_t)$ (lấy giá trị loss trừ vào vector $w$ là sai cả bản chất lẫn chiều vector!).",
        "Đừng kết luận hễ $\\nabla J(w) = 0$ thì chắc chắn là cực tiểu cho mọi hàm — ở hàm không lồi đó còn có thể là cực đại hoặc điểm yên ngựa.",
        "Đừng chọn $\\eta$ quá lớn khiến xấp xỉ bậc nhất mất hiệu lực làm thuật toán phân kỳ.",
      ],
      oral: "Gradient chỉ hướng tăng nhanh nhất của hàm mất mát, nên Gradient Descent cập nhật tham số ngược hướng đó theo quy tắc w_{t+1} = w_t − η∇J(w_t). Tốc độ học η quá nhỏ làm hội tụ chậm, quá lớn gây dao động hoặc phân kỳ; với hàm lồi điểm dừng là cực tiểu toàn cục.",
    },
  },

  batch: {
    intuition: {
      headline: "Mỗi bước đi nên hỏi ý kiến cả triệu mẫu, 1 mẫu lẻ hay một nhóm nhỏ?",
      paragraphs: [
        "Giả sử kho dữ liệu huấn luyện của bạn có $N = 1.000.000$ bức ảnh. Nếu dùng công thức Gradient Descent nguyên bản (**Full-Batch GD**), để nhích được đúng **1 bước chân**, máy tính phải mở đọc hết cả $1$ triệu bức ảnh, tính trung bình đạo hàm rồi mới được cập nhật trọng số một lần — hướng đi thì cực kỳ đầm và chuẩn, nhưng quá ì ạch và tốn bộ nhớ!",
        "Thái cực ngược lại là **Stochastic GD (SGD)**: bốc đúng **1 bức ảnh**, tính đạo hàm của riêng ảnh đó rồi bước chân ngay lập tức! Trong cùng thời gian quét hết kho dữ liệu (`1 epoch`), SGD đã kịp bước tới $1$ triệu bước và học trực tuyến (`online`) rất lanh lẹ; đổi lại vì mỗi bức ảnh kéo một phách nên đường đi rung lắc dữ dội và hàm loss có lúc giật tăng lên ở từng mẫu lẻ.",
        "Giải pháp vàng thống trị Học sâu hiện đại là **Mini-batch GD**: cắt kho dữ liệu thành từng bó nhỏ cỡ $B = 32, 64$ hay $128$ ảnh. Mỗi bó vừa đủ đông để trung bình hóa bớt nhiễu ngẫu nhiên, vừa nhét vừa khít bộ nhớ GPU để nhân ma trận song song cực nhanh!",
      ],
    },
    visuals: [
      {
        kind: "cards",
        heading: "Đặt 3 chiến thuật lấy Gradient cạnh nhau (trên tập N mẫu)",
        items: [
          { badge: "Batch GD (|B| = N)", title: "1 cập nhật / Epoch", text: "Đọc toàn bộ $N$ mẫu cho 1 bước. Đường đi êm và chắc chắn nhất nhưng mỗi bước đắt đỏ $O(Nd)$.", tone: "blue" },
          { badge: "Stochastic GD (|B| = 1)", title: "N cập nhật / Epoch", text: "Mỗi bước 1 mẫu, cực rẻ, thoát hố nông tốt và học online được, nhưng nhiều nhiễu rung lắc.", tone: "amber" },
          { badge: "Mini-batch GD (|B| = B)", title: "⌈N / B⌉ cập nhật / Epoch", text: "Chuẩn mực thực tế: cân bằng hoàn hảo giữa độ ổn định hướng đi, RAM và tốc độ vector hóa song song.", tone: "green" },
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Gradient ước lượng trên lô B bằng trung bình cộng các đạo hàm sai số của từng mẫu nằm trong lô B đó, sau đó dùng nó để bước cập nhật trọng số w.",
    anatomy: [
      { sym: "B,\\ |B|", role: "Lô mẫu nhỏ", color: "blue", name: "Tập chỉ số Mini-batch & Kích thước lô", desc: "$|B|$ (batch size) là số mẫu gom vào một lượt tính gradient: $|B|=1$ là SGD, $1 < |B| < N$ là Mini-batch, $|B|=N$ là Full-batch." },
      { sym: "g_B", role: "Độ dốc xấp xỉ", color: "green", name: "Gradient trung bình trên lô B", desc: "Là ước lượng không chệch của gradient toàn tập khi lô $B$ được lấy ngẫu nhiên đều, với phương sai nhiễu giảm dần khi tăng $|B|$." },
      { sym: "\\lceil N / B \\rceil", role: "Đếm số bước/epoch", color: "amber", name: "Hàm trần (Làm tròn lên)", desc: "Nếu $N$ không chia hết cho $B$ và ta **giữ lại lô lẻ cuối cùng**, số bước cập nhật trong $1$ epoch là thương số làm tròn lên!" },
    ],
    simTitle: "So sánh đường đi và số bước cập nhật trong 1 Epoch",
    simPrompt: "Bấm chuyển giữa Batch GD, Mini-batch và Stochastic GD để quan sát quỹ đạo tiến về tâm elip xanh lá khác nhau thế nào giữa đường thẳng mượt và đường zíc-zắc nhanh.",
    walkthrough: {
      title: "Đếm chính xác số lần cập nhật trọng số trong 1 Epoch (Bẫy chia dư!)",
      setup: "Tập huấn luyện có $N = 1.003$ mẫu, bạn cài đặt Mini-batch với `batch_size` $B = 50$ và giữ lại cả nhóm mẫu lẻ cuối cùng (không bỏ `drop_last`). Huấn luyện trong $10$ epoch.",
      steps: [
        { title: "Chia N cho B để xem có dư nhóm lẻ không", text: "Lấy $1003$ chia $50$ được $20$ lô đầy (gồm $20 \\times 50 = 1000$ mẫu) và còn dư ra $3$ mẫu cuối tạo thành lô thứ $21$:", calc: "$\\lceil 1003 / 50 \\rceil = \\lceil 20,06 \\rceil = 21$ bước cập nhật / 1 epoch" },
        { title: "Nhân với tổng số Epoch", text: "Sau $10$ vòng quét qua toàn bộ tập dữ liệu, tổng số lần trọng số $w$ được cập nhật là:", calc: "$21 \\times 10 = 210$ lần cập nhật (so với BGD chỉ $10$ lần, còn SGD là $10.030$ lần)" },
      ],
    },
    summary: {
      dos: [
        "Phân biệt rạch ròi hai từ khóa: **1 Epoch** = quét hết toàn bộ $N$ mẫu một lượt; **1 Iteration (Step)** = cập nhật trọng số $w$ một lần trên 1 batch.",
        "Xáo trộn ngẫu nhiên thứ tự mẫu (`shuffle`) trước mỗi epoch (trừ dữ liệu chuỗi thời gian đặc thù) để mỗi mini-batch không bị gom toàn mẫu cùng một lớp.",
        "Ghi rõ cách xử lý lô lẻ cuối (giữ lại $\\lceil N/B \\rceil$ hay bỏ đi $\\lfloor N/B \\rfloor$) khi báo cáo số bước.",
      ],
      donts: [
        "Đừng kỳ vọng hàm mất mát toàn cục phải giảm đơn điệu sau **từng bước lẻ** của SGD — chuyện loss nhấp nhô lên xuống nhẹ ở SGD là hoàn toàn bình thường!",
        "Đừng so tốc độ hội tụ giữa BGD và SGD chỉ bằng cách đếm số epoch mà quên xét thời gian chạy thực tế và chi phí tính toán mỗi bước.",
        "Đừng chọn cỡ batch vượt quá dung lượng bộ nhớ khả dụng của máy.",
      ],
      oral: "Batch GD tính gradient trên toàn bộ N mẫu (1 cập nhật/epoch, hướng ổn định nhưng nặng); SGD dùng 1 mẫu mỗi bước (N cập nhật/epoch, rẻ, hợp online nhưng nhiễu); Mini-batch lấy trung bình nhóm B mẫu (⌈N/B⌉ cập nhật/epoch), cân bằng giữa nhiễu, bộ nhớ và tính toán song song.",
    },
  },

  pla: {
    intuition: {
      headline: "Perceptron: Tổ tiên của mạng nơ-ron học bằng cách “Sai đâu đẩy thước sửa đó”",
      paragraphs: [
        "Năm 1957, Frank Rosenblatt giới thiệu **Perceptron** — mô hình mở màn cho kỷ nguyên mạng nơ-ron nhân tạo. Nhiệm vụ của nó rất rõ ràng: cho hai đám điểm mang nhãn $+1$ (Xanh) và $-1$ (Đỏ), hãy tìm một vạch thẳng (hoặc mặt phẳng $w^\\top x = 0$ khi đã gộp bias vào $x$) cắt đôi không gian sao cho Xanh ở một bên, Đỏ ở một bên.",
        "Cách học của Perceptron (`PLA` — Perceptron Learning Algorithm) giản dị đến bất ngờ: nó hoàn toàn **làm ngơ những mẫu đã đoán đúng**, chỉ đi săn tìm một mẫu đang bị đoán sai (tức nhãn thật $y$ và điểm máy tính ra $w^\\top x$ mang dấu ngược nhau, hay chạm ngay vạch biên $y w^\\top x \\le 0$).",
        "Hễ bắt gặp một mẫu bị sai như vậy, PLA liền cộng thẳng tích $\\eta y x$ vào vector trọng số $w$: nếu mẫu nhãn $+1$ mà điểm đang âm, nó cộng thêm $+\\eta x$ vào $w$; nếu mẫu nhãn $-1$ mà điểm đang dương, nó trừ bớt $\\eta x$ khỏi $w$. Về toán học, cú hích ấy làm điểm có dấu $y w^\\top x$ của chính mẫu vừa sai tăng vọt thêm đúng $\\eta \\|x\\|_2^2 > 0$, tức kéo ranh giới xoay về phía phân loại đúng mẫu đó!",
      ],
    },
    visuals: [
      {
        kind: "flow",
        heading: "Cơ chế tự sửa lỗi từng mẫu của Perceptron (PLA)",
        items: [
          { badge: "Kiểm tra dấu", title: "Tính $y_i (w^\\top x_i)$", text: "Nếu $> 0$: cùng dấu (đã đúng phía) → giữ nguyên $w$, đi xem mẫu kế!", tone: "blue" },
          { badge: "Bắt gặp lỗi", title: "Khi $y_i (w^\\top x_i) \\le 0$", text: "Mẫu bị nằm sai phía hoặc nằm đè ngay lên mặt biên $0$.", tone: "red" },
          { badge: "Xoay vạch biên", title: "$w \\leftarrow w + \\eta y_i x_i$", text: "Điểm có dấu mới tăng thêm $\\eta\\|x_i\\|^2 > 0$, kéo mẫu về phía đúng!", tone: "green" },
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Nhãn dự đoán y-mũ bằng dấu (+1 hoặc −1) của tích vô hướng wᵀx; hễ gặp mẫu có tích y nhân wᵀx nhỏ hơn hoặc bằng 0 thì cập nhật w mới bằng w cũ cộng eta nhân nhãn y nhân chính vector mẫu x.",
    anatomy: [
      { sym: "y \\in \\{-1, +1\\}", role: "Quy ước nhãn ±1", color: "blue", name: "Nhãn âm dương đối xứng", desc: "Chú ý PLA dùng nhãn $-1$ và $+1$ (chứ không dùng $0$ và $1$) để phép nhân $y \\cdot (w^\\top x)$ kiểm tra cùng dấu hay trái dấu cực gọn!" },
      { sym: "\\operatorname{sign}(w^\\top x)", role: "Hàm bước nhảy", color: "amber", name: "Hàm lấy dấu", desc: "Trả về $+1$ nếu tổng dương, $-1$ nếu tổng âm (tại đúng điểm hòa $0$, slide quy ước gán $+1$)." },
      { sym: "y w^\\top x \\le 0", role: "Điều kiện kích hoạt sửa", color: "red", name: "Biên độ có dấu không dương", desc: "Chỉ những mẫu thỏa điều kiện lỗi này mới kích hoạt bước cập nhật; mẫu đúng ($>0$) đóng góp cập nhật bằng $0$." },
      { sym: "w + \\eta y x", role: "Quy tắc Rosenblatt", color: "green", name: "Bước dưới đạo hàm Hinge-0", desc: "Thử nhân lại với $y$ và $x$: $y(w + \\eta y x)^\\top x = y w^\\top x + \\eta y^2 \\|x\\|^2 = y w^\\top x + \\eta \\|x\\|^2$ (vì $y^2 = (\\pm 1)^2 = 1$!)." },
    ],
    simTitle: "Bấm nút xem vạch biên Perceptron xoay sang cứu điểm bị phân loại sai",
    simPrompt: "Điểm có vòng tròn viền vàng đang bị nằm nhầm phía! Hãy bấm nút Cập nhật w ← w + yx từng lần một để thấy đường biên màu xanh xoay dần cho tới khi tách sạch hai màu.",
    walkthrough: {
      title: "Tính tay 1 bước cập nhật Perceptron (Chuẩn đề thi)",
      setup: "Đã gộp bias vào tọa độ cuối của $x$. Cho trọng số hiện tại $w = (-2, 1, 0)^\\top$, tốc độ học $\\eta = 1$, xét mẫu $x = (2, 3, 1)^\\top$ có nhãn thật $y = +1$.",
      steps: [
        { title: "Tính điểm tuyến tính wᵀx hiện tại", text: "Nhân từng cặp tọa độ của $w$ và $x$ rồi cộng lại:", calc: "$w^\\top x = (-2)\\times 2 + 1\\times 3 + 0\\times 1 = -4 + 3 + 0 = -1$" },
        { title: "Kiểm tra đúng/sai qua tích có dấu y(wᵀx)", text: "Nhãn thật $y = +1$ nhưng điểm âm $-1$, tích bằng $(+1)(-1) = -1 \\le 0$ nên mẫu này đang bị phân loại SAI!", calc: "$y w^\\top x = -1 \\le 0 \\Rightarrow$ **Phải cập nhật $w$!**" },
        { title: "Áp dụng công thức cập nhật và kiểm tra lại điểm mới", text: "Cộng $\\eta y x = 1 \\times (+1) \\times (2, 3, 1)^\\top$ vào $w = (-2, 1, 0)^\\top$:", calc: "$w_{\\text{mới}} = (-2+2,\\ 1+3,\\ 0+1)^\\top = (0, 4, 1)^\\top \\Rightarrow$ Điểm mới $= 0(2)+4(3)+1(1) = +13 > 0$ (Đã đúng!)" },
      ],
    },
    summary: {
      dos: [
        "Định lý hội tụ Novikoff: Nếu tập dữ liệu hữu hạn **phân tách tuyến tính được** với lề dương, PLA chắc chắn dừng sau hữu hạn lần sửa lỗi.",
        "Nhớ kiểm tra kỹ xem đề bài đã gộp số $1$ của bias vào vector $x$ chưa, và nhãn âm đang ký hiệu là $-1$ hay $0$ (nếu đề cho $0$ phải đổi về $-1$ trước khi dùng $w + \\eta y x$!).",
        "Khi dữ liệu thực tế có nhiễu không tách sạch được, phải đặt trần số epoch hoặc dùng thuật toán Pocket giữ lại bộ $w$ ít lỗi nhất.",
      ],
      donts: [
        "Đừng cập nhật trọng số trên mẫu đã phân loại đúng ($y w^\\top x > 0$).",
        "Đừng dùng 1 Perceptron đơn lẻ để giải bài toán **XOR** (2 điểm chéo nhau cùng màu): không một đường thẳng nào cắt tách được XOR nên PLA gốc sẽ chạy vòng lặp vô tận!",
        "Đừng nhầm giá trị thô $|w^\\top x|$ với khoảng cách hình học nếu chưa chia cho độ dài $\\|w\\|_2$ (không tính thành phần bias).",
      ],
      oral: "Perceptron phân loại nhị phân với nhãn ±1 bằng dấu của wᵀx. Khi gặp mẫu sai có ywᵀx ≤ 0, thuật toán cộng ηyx vào w làm điểm có dấu của mẫu tăng thêm η‖x‖². Nếu tập hữu hạn tách tuyến tính được, PLA hội tụ sau hữu hạn bước; ngược lại với nhiễu hoặc XOR thì không tự dừng.",
    },
  },

  mlp: {
    intuition: {
      headline: "Ghép nhiều nơ-ron thành nhiều tầng & Phép màu bẻ góc của van ReLU",
      paragraphs: [
        "Một Perceptron lẻ loi không giải nổi bài toán XOR vì nó chỉ vẽ được đúng một đường thẳng. Để vượt qua bức tường đó, **Mạng nơ-ron nhiều lớp (MLP — Multi-Layer Perceptron)** xếp nhiều nơ-ron thành từng tầng nối tiếp nhau: **Tầng đầu vào (Input)** đưa đặc trưng thô vào → một hoặc nhiều **Tầng ẩn (Hidden layers)** tự học cách kết hợp tạo ra các đặc trưng trung gian → **Tầng đầu ra (Output)** tổng hợp chốt kết quả cuối cùng.",
        "Nhưng có một bí mật toán học sống còn mà người mới rất hay sập bẫy: nếu bạn xếp chồng $10$ tầng nhân ma trận liên tiếp nhau mà **không có hàm phi tuyến** ở giữa (tức chỉ nhân cộng thuần túy), thì $W^{(2)}(W^{(1)}x + b^{(1)}) + b^{(2)}$ rút gọn lại vẫn chỉ là $W_{\\text{gộp}}x + b_{\\text{gộp}}$ — chẳng khác gì một mô hình tuyến tính 1 tầng duy nhất!",
        "Chìa khóa mở khóa sức mạnh vạn năng của mạng sâu chính là đặt ở đầu ra mỗi tầng ẩn một **hàm kích hoạt phi tuyến** nhẹ nhàng như **ReLU**: $\\max(0, z)$. ReLU hoạt động giống hệt chiếc van một chiều: số dương giữ nguyên cho đi qua, số âm khóa chặt về $0$. Chỉ một nhát bẻ gãy đơn giản tại mốc $0$ ấy, khi ghép hàng chục nơ-ron ở nhiều tầng lại, sẽ tạo thành đường gấp khúc uốn lượn xấp xỉ được mọi hình thù phức tạp!",
      ],
    },
    visuals: [
      {
        kind: "flow",
        heading: "Ba khu vực trong một mạng MLP kết nối đầy đủ (Dense / Fully-connected)",
        items: [
          { badge: "Tầng Input", title: "$d$ đặc trưng đầu vào", text: "Chỉ chuyển dữ liệu $x$ vào mạng, **không có trọng số hay bias nào** tại đây!", tone: "blue" },
          { badge: "Các tầng Hidden", title: "Tạo biểu diễn ẩn $a^{(l)}$", text: "Nhân $W$, cộng $b$ rồi bẻ góc qua $\\text{ReLU}(z) = \\max(0, z)$. Giá trị ẩn do máy tự học, không có nhãn sẵn.", tone: "amber" },
          { badge: "Tầng Output", title: "Xuất dự đoán $\\hat y$", text: "Chọn kích hoạt theo mục tiêu bài toán (tuyến tính, sigmoid hoặc softmax).", tone: "green" },
        ],
      },
      {
        kind: "table",
        heading: "Công thức đếm nhanh số tham số học được của một tầng Dense",
        headers: ["Tầng đang xét", "Số đầu vào nhận ($m$)", "Số nơ-ron tầng này ($h$)", "Số trọng số $W$", "Số Bias $b$", "Tổng tham số tầng"],
        rows: [
          ["Ví dụ tổng quát", "$m$", "$h$", "$m \\times h$", "$h$", "$mh + h$"],
          ["Ví dụ cụ thể", "$3$ đặc trưng", "$5$ nơ-ron", "$3 \\times 5 = 15$", "$5$", "$15 + 5 = 20$"],
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Tiền kích hoạt z bằng ma trận trọng số W nhân tín hiệu tầng trước a rồi cộng độ lệch b; sau đó hàm kích hoạt ReLU tại mỗi nơ-ron j giữ lại số lớn hơn giữa 0 và zⱼ.",
    anatomy: [
      { sym: "W", role: "Bảng dây nối", color: "blue", name: "Ma trận trọng số kết nối ($h \\times m$)", desc: "Mỗi trong $h$ nơ-ron mới nối dây tới đủ cả $m$ đầu vào cũ, nên số dây trọng số là **tích** $h \\times m$ (không phải tổng!)." },
      { sym: "b", role: "Ngưỡng riêng từng nơ-ron", color: "amber", name: "Vector độ lệch ($h$ phần tử)", desc: "Mỗi nơ-ron sở hữu $1$ giá trị bias riêng để dịch điểm bẻ góc của ReLU sang trái/phải khỏi gốc $0$." },
      { sym: "z = Wa + b", role: "Tiền kích hoạt", color: "green", name: "Tổng có trọng số trước khi qua van", desc: "Còn gọi là `pre-activation`: bước tính thuần túy tuyến tính bên trong mỗi nơ-ron." },
      { sym: "\\max(0, z_j)", role: "Cơ chế phi tuyến", color: "red", name: "Hàm kích hoạt ReLU", desc: "Biến mạng nhiều tầng thành hàm **tuyến tính từng khúc** (piecewise linear), giải được XOR và các biên cong phức tạp." },
    ],
    simTitle: "Máy đếm tham số trực quan & Kiểm thử chiếc van một chiều ReLU",
    simPrompt: "Kéo thanh Số đặc trưng đầu vào d và Số nơ-ron tầng ẩn h để đếm trực tiếp các sợi dây kết nối trên sơ đồ, đồng thời kéo thử z âm/dương qua đồ thị van gãy góc ReLU bên phải.",
    walkthrough: {
      title: "Đếm tổng số tham số của mạng MLP có cấu hình tầng ẩn (3, 2)",
      setup: "Một bài toán có $4$ đặc trưng đầu vào, đi qua hai tầng ẩn cấu hình `(3, 2)` (tức tầng ẩn một có $3$ nơ-ron, tầng ẩn hai có $2$ nơ-ron) và tầng đầu ra có $1$ nơ-ron dự báo giá nhà (mọi tầng đều dùng bias).",
      steps: [
        { title: "Tầng ẩn 1: nối từ 4 đầu vào sang 3 nơ-ron", text: "Nhân $4 \\times 3$ dây trọng số, cộng thêm $3$ hệ số bias cho $3$ nơ-ron:", calc: "Tầng 1 $= 4 \\times 3 + 3 = 15$ tham số" },
        { title: "Tầng ẩn 2: nối từ 3 nơ-ron ẩn 1 sang 2 nơ-ron ẩn 2", text: "Nhân $3 \\times 2$ dây trọng số, cộng thêm $2$ bias:", calc: "Tầng 2 $= 3 \\times 2 + 2 = 8$ tham số" },
        { title: "Tầng Output: nối từ 2 nơ-ron ẩn 2 sang 1 đầu ra và Cộng tổng", text: "Tầng cuối có $2 \\times 1 + 1 = 3$ tham số. Cộng cả ba tầng lại:", calc: "Tổng tham số toàn mạng $= 15 + 8 + 3 = 26$ tham số" },
      ],
    },
    summary: {
      dos: [
        "Đếm trọng số giữa hai tầng kế tiếp bằng phép **nhân** số nút hai bên rồi cộng số nút của tầng đích (nếu có bias).",
        "Hiểu rõ ký hiệu `hidden_layer_sizes=(3, 2)` trong thư viện có nghĩa là **2 tầng ẩn** (tầng đầu 3 nút, tầng sau 2 nút), chưa tính tầng input và output.",
        "Nhớ rằng bắt buộc phải có kích hoạt phi tuyến (như ReLU, tanh, sigmoid) ở tầng ẩn thì tăng chiều sâu mới mở rộng khả năng biểu diễn.",
      ],
      donts: [
        "Đừng cộng thêm số tham số cho tầng Input — tầng Input chỉ là nơi đặt vector đặc trưng $x$.",
        "Đừng lấy $m + h$ khi đếm trọng số của tầng dense (phải là $m \\times h$).",
        "Đừng gọi giá trị tầng ẩn là “nhãn quan sát được” — đó là biểu diễn trung gian do mạng tự học.",
      ],
      oral: "MLP ghép nối tiếp tầng input, các tầng ẩn và tầng output; tầng kết nối đầy đủ nhận m đầu vào sang h nơ-ron cần mh trọng số và h bias. Nhờ hàm kích hoạt phi tuyến như ReLU(z)=max(0,z), mạng nhiều tầng biểu diễn được hàm phi tuyến từng miền thay vì suy biến về một phép affine đơn lẻ.",
    },
  },

  forward: {
    intuition: {
      headline: "Lan truyền xuôi: Dây chuyền nhà máy biến nguyên liệu x thành dự đoán ŷ",
      paragraphs: [
        "**Lan truyền xuôi** (`Forward propagation` / `Forward pass`) đơn giản là quá trình mạng nơ-ron **đưa ra lời dự đoán** từ trái sang phải: bạn bỏ nguyên liệu thô $x$ vào cửa trước, từng tầng lần lượt nhân ma trận, cộng bias rồi qua hàm kích hoạt để trao sản phẩm trung gian cho tầng đứng ngay sau nó, cho tới khi tầng cuối cùng nhả ra kết quả $\\hat y$.",
        "Có hai chi tiết cực kỳ quan trọng cần ghim vào đầu: thứ nhất, trong suốt lượt đi xuôi này, mọi ma trận trọng số $W^{(l)}$ và $b^{(l)}$ **đứng yên không đổi** (chỉ đem ra nhân, chưa học hay sửa gì hết!). Thứ hai, toàn bộ các con số trung gian vừa tính được ở mỗi tầng ($z^{(l)}$ và $a^{(l)}$) không được vứt đi ngay mà phải **cất tạm vào bộ nhớ đệm**, vì lát nữa lượt đi ngược (backprop) sẽ cần dùng lại chính những con số ấy để tính đạo hàm!",
        "Riêng ở trạm cuối cùng (tầng Output), ta phải lắp loại vòi đầu ra khớp với câu hỏi bài toán: giữ nguyên không bóp méo (**tuyến tính**) nếu đoán giá nhà âm dương tùy ý; lắp vòi **Sigmoid** ép về $(0,1)$ nếu đoán xác suất 2 lớp; hoặc lắp bộ chia **Softmax** nếu cần bộ xác suất nhiều lớp cộng lại đúng bằng $100\\%$.",
      ],
    },
    visuals: [
      {
        kind: "flow",
        heading: "Nhịp điệu lặp lại y hệt nhau tại mỗi tầng thứ l",
        items: [
          { badge: "Đầu vào tầng l", title: "Nhận $a^{(l-1)}$", text: "Ở tầng 1 thì $a^{(0)}$ chính là đặc trưng gốc $x$.", tone: "blue" },
          { badge: "Bước Tuyến tính", title: "$z^{(l)} = W^{(l)}a^{(l-1)} + b^{(l)}$", text: "Nhân ma trận trọng số và cộng vector bias.", tone: "amber" },
          { badge: "Bước Kích hoạt", title: "$a^{(l)} = \\phi_l(z^{(l)})$", text: "Qua hàm $\\phi_l$ (như ReLU) và lưu cả $(z^{(l)}, a^{(l)})$ lại cho lượt ngược.", tone: "green" },
        ],
      },
      {
        kind: "cards",
        heading: "Chọn đúng hàm kích hoạt ở Tầng cuối cùng (Output Layer)",
        items: [
          { badge: "Hồi quy số thực", title: "Tuyến tính (Identity)", text: "$\\hat y = z^{(L)}$ — cho phép xuất mọi số thực âm dương không bị chặn trần.", tone: "blue" },
          { badge: "Phân loại nhị phân", title: "Sigmoid $\\sigma(z)$", text: "Ép $1$ đầu ra về khoảng xác suất $(0, 1)$ cho lớp dương.", tone: "green" },
          { badge: "Phân loại C lớp", title: "Softmax", text: "Biến $C$ điểm logit thành $C$ xác suất dương có tổng đúng bằng $1$.", tone: "amber" },
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Ở tầng thứ l, tổng tiền kích hoạt z^(l) bằng ma trận trọng số W^(l) nhân với vector kích hoạt tầng liền trước a^(l-1) cộng độ lệch b^(l); sau đó kích hoạt tầng l là a^(l) thu được khi áp hàm phi tuyến φ_l lên từng phần tử của z^(l).",
    anatomy: [
      { sym: "a^{(0)} = x", role: "Điểm khởi đầu", color: "blue", name: "Kích hoạt tầng 0 chính là đầu vào", desc: "Quy ước đặt tên thống nhất giúp công thức đệ quy chạy mượt từ $l = 1$ đến tầng cuối $L$." },
      { sym: "W^{(l)}", role: "Ma trận cỡ (h_l × h_{l-1})", color: "green", name: "Bảng trọng số của tầng l (theo cột)", desc: "Khi biểu diễn 1 mẫu là **vector cột**, số hàng của $W^{(l)}$ bằng số nơ-ron tầng mới $h_l$, số cột bằng số nơ-ron tầng cũ $h_{l-1}$." },
      { sym: "\\phi_l(\\cdot)", role: "Kích hoạt từng tầng", color: "amber", name: "Hàm phi tuyến áp theo từng phần tử", desc: "Các tầng ẩn thường dùng ReLU; tầng cuối cùng $\\phi_L$ phải kiểm tra kỹ đề bài xem có dùng ReLU, tuyến tính hay Sigmoid!" },
      { sym: "X (W^{(l)})^\\top", role: "Quy ước lập trình lô", color: "red", name: "Khi gom N mẫu xếp theo hàng (NumPy)", desc: "Nếu bảng dữ liệu $X$ cỡ $(N \\times h_{l-1})$ xếp mẫu theo hàng, phép nhân cả lô sẽ đảo sang phải và chuyển vị: $A^{(l-1)} (W^{(l)})^\\top + b^\\top$." },
    ],
    simTitle: "Chạy thử dòng tín hiệu Lan truyền xuôi (Đúng số liệu BT 4.19)",
    simPrompt: "Thử thay đổi x₁ và x₂ sang cả số dương lẫn số âm trên sơ đồ mạng 2 tầng bên dưới: theo dõi cách ma trận đơn vị I₂, van ReLU và tầng gộp W⁽²⁾=[1, 1] tính ra dự đoán cuối ŷ.",
    walkthrough: {
      title: "Giải chi tiết BT 4.19: Tính tay Lan truyền xuôi không sai một dấu",
      setup: "Cho mạng 2 tầng không có bias ($b = 0$), kích hoạt ReLU ở cả hai tầng: đầu vào $x = \\begin{bmatrix}1\\\\2\\end{bmatrix}$, tầng 1 có ma trận đơn vị $W^{(1)} = I_2 = \\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}$, tầng 2 có $W^{(2)} = \\begin{bmatrix}1&1\\end{bmatrix}$.",
      steps: [
        { title: "Tính tầng ẩn 1: nhân W⁽¹⁾ với x rồi qua ReLU", text: "Cẩn thận bẫy đọc nhầm $I_2$: ma trận đơn vị $I_2$ có đường chéo bằng $1$, hai góc kia bằng $0$ (KHÔNG phải ma trận toàn số $1$!). Nhân $I_2 x$ giữ nguyên $x$:", calc: "$z^{(1)} = \\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}\\begin{bmatrix}1\\\\2\\end{bmatrix} = \\begin{bmatrix}1\\\\2\\end{bmatrix} \\xrightarrow{\\text{ReLU}} a^{(1)} = \\begin{bmatrix}\\max(0,1)\\\\\\max(0,2)\\end{bmatrix} = \\begin{bmatrix}1\\\\2\\end{bmatrix}$" },
        { title: "Kiểm tra khớp kích thước và nhân tầng 2", text: "$W^{(2)}$ cỡ $(1 \\times 2)$ nhân cột $a^{(1)}$ cỡ $(2 \\times 1)$ khớp số $2$ ở giữa, trả ra $(1 \\times 1)$:", calc: "$z^{(2)} = \\begin{bmatrix}1&1\\end{bmatrix}\\begin{bmatrix}1\\\\2\\end{bmatrix} = 1\\times 1 + 1\\times 2 = 3$" },
        { title: "Áp kích hoạt tầng cuối để chốt dự đoán ŷ", text: "Đề bài dùng ReLU ở cả tầng đầu ra, vì $3 > 0$ nên ReLU giữ nguyên giá trị $3$:", calc: "$\\hat y = a^{(2)} = \\operatorname{ReLU}(3) = 3$" },
      ],
    },
    summary: {
      dos: [
        "Ghi nhớ ma trận đơn vị $I_2 = \\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}$ giữ nguyên mọi vector 2 chiều.",
        "Viết rõ kích thước `(hàng × cột)` ở từng tầng và đọc kỹ đề bài xem tầng cuối cùng có áp hàm kích hoạt hay để tuyến tính.",
        "Lưu lại các vector trung gian $z^{(l)}, a^{(l)}$ để sẵn sàng cho bài toán lan truyền ngược đi kèm.",
      ],
      donts: [
        "Tuyệt đối đừng đọc nhầm $I_2$ thành ma trận toàn số $1$ $\\begin{bmatrix}1&1\\\\1&1\\end{bmatrix}$ (lỗi kinh điển khiến tính ra $3+3=6$ thay vì $3$!).",
        "Đừng cập nhật hay trừ đạo hàm vào trọng số trong bước lan truyền xuôi.",
        "Đừng nhân nhầm thứ tự $a^{(l-1)} W^{(l)}$ khi $a^{(l-1)}$ đang viết dạng vector cột.",
      ],
      oral: "Lan truyền xuôi truyền dữ liệu từ a⁽⁰⁾ = x qua từng tầng theo hai bước z⁽ˡ⁾ = W⁽ˡ⁾a⁽ˡ⁻¹⁾ + b⁽ˡ⁾ và a⁽ˡ⁾ = φ_l(z⁽ˡ⁾) với bộ tham số hiện tại cố định, vừa xuất dự đoán cuối ŷ vừa lưu các kích hoạt trung gian phục vụ bước lan truyền ngược.",
    },
  },

  backprop: {
    intuition: {
      headline: "Lan truyền ngược: Truy tìm “thủ phạm” gây lỗi từ cuối dây chuyền về đầu",
      paragraphs: [
        "Sau lượt lan truyền xuôi, giả sử mạng đoán $\\hat y = 3$ trong khi đáp án thật là $y = 5$ (bị hụt mất $2$ đơn vị, hàm lỗi $J = \\frac{1}{2}(3-5)^2 = 2$). Hàng nghìn trọng số $W$ ở các tầng sâu bên trong đều tự hỏi: “Tôi phải chỉnh tăng hay giảm bao nhiêu để sửa cái lỗi này?”. **Lan truyền ngược (`Backpropagation`)** chính là thuật toán dùng **quy tắc dây chuyền đạo hàm** (`Chain rule`) truyền bản tin báo lỗi ngược từ đầu ra về từng tầng để trả lời câu hỏi đó chỉ trong một lượt quét!",
        "Hãy hiểu công thức đạo hàm của một sợi dây trọng số qua quy tắc cực kỳ trực giác: **Mức trách nhiệm của một sợi dây = (Tín hiệu lỗi truyền ngược về nút đích $\\delta$) $\\times$ (Độ lớn tín hiệu lúc đi xuôi qua sợi dây ấy $a_{\\text{trước}}$)**. Nghĩa là nếu lúc đi xuôi một nơ-ron gửi tín hiệu $a = 2$ gấp đôi nơ-ron bên cạnh ($a = 1$), thì khi đầu ra bị lỗi, sợi dây nối từ anh $a = 2$ cũng có độ dốc trách nhiệm lớn gấp đôi!",
        "Còn khi dòng lỗi $\\delta$ muốn lùi tiếp qua một chiếc van ReLU để về tầng trước? Rất công bằng: nếu lúc đi xuôi chiếc van ấy **đang mở** ($z > 0$, đạo hàm $\\text{ReLU}' = 1$) thì dòng lỗi đi lọt qua nguyên vẹn; còn nếu lúc đi xuôi chiếc van **đã đóng chặt ở $0$** ($z < 0$, đạo hàm $\\text{ReLU}' = 0$) thì nó vô can, dòng lỗi bị chặn đứng thành $0$ ngay tại cửa van!",
      ],
    },
    visuals: [
      {
        kind: "flow",
        heading: "Chiều đi ngược của tín hiệu lỗi δ (từ Phải sang Trái)",
        items: [
          { badge: "1. Tại hàm Loss", title: "Tính lỗi gốc $\\delta^{(L)}$", text: "Ví dụ với $J = \\frac{1}{2}(\\hat y - y)^2$ và đầu ra dương thì $\\delta = \\hat y - y$.", tone: "red" },
          { badge: "2. Chốt đạo hàm W, b", title: "$\\nabla_W J = \\delta (a_{\\rm trước})^\\top$", text: "Nhân lỗi tại tầng này với kích hoạt đi tới đã lưu từ lượt xuôi; còn $\\nabla_b J = \\delta$.", tone: "amber" },
          { badge: "3. Lùi về tầng trước", title: "Nhân $(W)^\\top$ & Qua cửa $\\phi'$", text: "$\\delta_{\\rm trước} = (W^\\top \\delta) \\odot \\phi'(z_{\\rm trước})$: chỗ nào ReLU âm ($z<0$) bị khóa về $0$!", tone: "blue" },
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Tín hiệu lỗi delta ở tầng l bằng ma trận trọng số tầng sau chuyển vị nhân lỗi tầng sau, rồi nhân từng phần tử với đạo hàm kích hoạt tại z^(l); từ đó gradient theo ma trận W^(l) bằng cột lỗi delta^(l) nhân hàng kích hoạt tầng trước (a^(l-1))ᵀ.",
    anatomy: [
      { sym: "\\delta^{(l)} = \\frac{\\partial J}{\\partial z^{(l)}}", role: "Tín hiệu lỗi tầng l", color: "red", name: "Độ nhạy của Loss theo tiền kích hoạt z^(l)", desc: "Cùng kích thước $(h_l \\times 1)$ với số nơ-ron của tầng $l$, đồng thời chính là gradient theo bias $\\nabla_{b^{(l)}} J = \\delta^{(l)}$." },
      { sym: "(W^{(l+1)})^\\top \\delta^{(l+1)}", role: "Chia phần trách nhiệm", color: "amber", name: "Nhân ma trận chuyển vị ngược chiều", desc: "Lượt xuôi nhân $W$, lượt ngược nhân $W^\\top$: sợi dây nào lúc đi xuôi có trọng số lớn thì lúc đi ngược cũng truyền nhiều tín hiệu lỗi về hơn." },
      { sym: "\\odot\\ \\phi_l'(z^{(l)})", role: "Cổng gác kích hoạt", color: "blue", name: "Nhân từng vị trí với đạo hàm kích hoạt", desc: "Ký hiệu $\\odot$ là nhân từng cặp phần tử tương ứng (Hadamard). Với ReLU: nhân $1$ nếu $z > 0$, nhân $0$ nếu $z < 0$ (tại $z = 0$ quy ước chọn dưới đạo hàm bằng $0$)." },
      { sym: "\\delta^{(l)} (a^{(l-1)})^\\top", role: "Tích ngoài ra ma trận", color: "green", name: "Gradient khớp đúng kích thước của W^(l)", desc: "Cột $(h_l \\times 1)$ nhân hàng $(1 \\times h_{l-1})$ tạo ra ma trận $(h_l \\times h_{l-1})$ trùng khít từng ô với $W^{(l)}$!" },
    ],
    simTitle: "Mô phỏng dòng lỗi đỏ truyền ngược & Cánh cổng chặn của ReLU",
    simPrompt: "Ở trạng thái mặc định (z₁ = 1, y = 5) bạn thấy đúng đáp số BT 4.20. Sau đó hãy kéo thử z₁ xuống số âm (−1): xem cánh cổng ReLU của Nơ-ron 1 đóng sập làm nhánh lỗi trên đứt thành δ₁ = 0 thế nào!",
    walkthrough: {
      title: "Giải chi tiết BT 4.20: Tính tay Gradient nối tiếp từ BT 4.19",
      setup: "Tiếp nối kết quả lượt xuôi BT 4.19: $x = [1, 2]^\\top$, $a^{(1)} = [1, 2]^\\top$ (với $z^{(1)} = [1, 2]^\\top > 0$), $W^{(2)} = [1, 1]$, dự đoán $\\hat y = 3$ (với $z^{(2)} = 3 > 0$). Nhãn thật $y = 5$, dùng hàm mất mát $J = \\frac{1}{2}(\\hat y - y)^2$.",
      steps: [
        { title: "Tính Loss và lỗi δ⁽²⁾ tại đầu ra", text: "Đạo hàm của $\\frac{1}{2}(\\hat y - y)^2$ theo $\\hat y$ là $\\hat y - y = 3 - 5 = -2$. Vì $z^{(2)} = 3 > 0$ nên $\\text{ReLU}'(3) = 1$:", calc: "$J = \\frac{1}{2}(3 - 5)^2 = 2; \\qquad \\delta^{(2)} = (3 - 5) \\times 1 = -2$" },
        { title: "Tính Gradient đối với trọng số tầng 2: ∂J / ∂W⁽²⁾", text: "Lấy $\\delta^{(2)} = -2$ nhân với hàng $(a^{(1)})^\\top = [1,\\ 2]$ (phải ra kích thước $1 \\times 2$ khớp với $W^{(2)}$!):", calc: "$\\nabla_{W^{(2)}} J = -2 \\times \\begin{bmatrix}1 & 2\\end{bmatrix} = \\begin{bmatrix}-2 & -4\\end{bmatrix}$" },
        { title: "Truyền ngược tín hiệu lỗi về hai nơ-ron tầng ẩn δ⁽¹⁾", text: "Nhân $(W^{(2)})^\\top = [1, 1]^\\top$ với $\\delta^{(2)} = -2$, và vì cả hai thành phần $z^{(1)} = [1, 2]^\\top$ đều dương nên $\\text{ReLU}' = [1, 1]^\\top$:", calc: "$\\delta^{(1)} = \\begin{bmatrix}1\\\\1\\end{bmatrix}(-2) \\odot \\begin{bmatrix}1\\\\1\\end{bmatrix} = \\begin{bmatrix}-2\\\\-2\\end{bmatrix}$" },
      ],
    },
    summary: {
      dos: [
        "Phân biệt rõ vai trò: **Backpropagation** là thuật toán **tính đạo hàm (gradient)**, còn **Gradient Descent / Adam** mới là thuật toán dùng gradient đó để cập nhật trọng số!",
        "Luôn kiểm tra kích thước của $\\nabla_{W^{(l)}} J$ phải bằng đúng kích thước của chính $W^{(l)}$.",
        "Giữ cố định toàn bộ trọng số cũ của lượt xuôi để tính hết gradient cho mọi tầng xong xuôi rồi mới đồng loạt cập nhật trọng số.",
      ],
      donts: [
        "Đừng vừa tính xong gradient tầng cuối đã vội sửa ngay $W^{(2)}$ rồi mới lấy $W^{(2)}$ mới đi nhân truyền ngược về tầng 1 (làm sai đạo hàm dây chuyền!).",
        "Đừng quên nhân đạo hàm kích hoạt $\\phi'(z)$ — đặc biệt là quên cho $\\delta_j = 0$ ở những nơ-ron ReLU có $z_j < 0$.",
        "Đừng nhầm dấu giữa $\\hat y - y$ và $y - \\hat y$ (với $\\hat y = 3, y = 5$ thì $\\hat y - y = -2$ mang dấu âm!).",
      ],
      oral: "Lan truyền ngược áp dụng quy tắc dây chuyền truyền tín hiệu lỗi δ từ hàm mất mát lùi qua các tầng bằng chuyển vị trọng số và đạo hàm kích hoạt, từ đó tính gradient mỗi tầng theo công thức ∇_W J = δ·a_trướcᵀ trên bộ tham số cố định của lượt xuôi trước khi cập nhật.",
    },
  },

  entropy: {
    intuition: {
      headline: "Entropy: Con số đo mức độ “hỗn loạn & khó đoán” trong một chiếc hộp",
      paragraphs: [
        "Trước khi xây được một cây quyết định thông minh, máy tính cần một chiếc nhiệt kế đo xem một nhóm dữ liệu đang **thuần khiết** (dễ kết luận) hay đang **pha trộn lộn xộn** (khó đoán). Chiếc nhiệt kế bắt nguồn từ Lý thuyết Thông tin của Claude Shannon ấy mang tên là **Entropy** $H(S)$.",
        "Hãy tưởng tượng bạn bốc thăm từ ba chiếc hộp đựng 14 viên bi Xanh và Đỏ: Hộp 1 chứa toàn $14$ bi Xanh ($100\\%$ Xanh) — bạn chưa thò tay vào đã biết chắc kết quả, không có bất kỳ sự bất ngờ nào nên **Entropy = 0** (thuần khiết tuyệt đối). Hộp 2 có $13$ bi Xanh và $1$ bi Đỏ — khá dễ đoán là Xanh nên Entropy nhỏ. Còn Hộp 3 có đúng $7$ bi Xanh và $7$ bi Đỏ ($50\\%$ – $50\\%$) — lúc này bạn phân vân tột độ, khả năng đoán trúng thấp nhất nên **Entropy đạt đỉnh cực đại**!",
        "Một chi tiết cực hay gặp trong bài thi môn này là **cơ số của hàm logarit**: sách quốc tế hay dùng $\\log_2$ (đơn vị gọi là **bit**, đỉnh cân bằng 2 lớp bằng đúng $1\\text{ bit}$), trong khi slide bài giảng trên lớp lại tính mẫu bằng logarit tự nhiên $\\ln$ cơ số $e$ (đơn vị gọi là **nat**, đỉnh cân bằng 2 lớp bằng $\\ln 2 \\approx 0,6931\\text{ nat}$). Thực chất hai con số ấy chỉ khác nhau phép chia hằng số $\\ln 2$, giống hệt đo chiều cao bằng mét hay bằng xăng-ti-mét!",
      ],
    },
    visuals: [
      {
        kind: "bars",
        heading: "Trực quan 3 mức độ hỗn loạn của hộp 2 lớp (đo theo đơn vị bit - log₂)",
        items: [
          { label: "Thuần 100% (14 Yes, 0 No)", pct: 2, val: "H = 0,0000 bit", fill: "green" },
          { label: "Lệch nhẹ (9 Yes, 5 No)", pct: 94, val: "H = 0,9403 bit (0,6518 nat)", fill: "amber" },
          { label: "Chia đôi 50–50 (7 Yes, 7 No)", pct: 100, val: "H = 1,0000 bit (Cực đại 2 lớp)", fill: "red" },
        ],
      },
      {
        kind: "cards",
        heading: "Quy tắc đổi qua lại cực nhanh giữa hai đơn vị bit và nat",
        items: [
          { badge: "Dùng log₂ → Đơn vị BIT", title: "$H_2(S) = -\\sum p_k \\log_2 p_k$", text: "Trên máy tính Casio không có phím $\\log_2$ riêng hoặc trong Python: lấy $\\ln(p_k) / \\ln(2)$.", tone: "blue" },
          { badge: "Dùng ln → Đơn vị NAT", title: "$H_e(S) = -\\sum p_k \\ln p_k$", text: "Đổi sang bit: $H_2 = H_e / \\ln 2$. Đổi từ bit về nat: $H_e = H_2 \\times \\ln 2$ (với $\\ln 2 \\approx 0,6931$).", tone: "green" },
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Entropy cơ số b của tập mẫu S bằng dấu trừ của tổng trên mọi lớp có xác suất dương: lấy tỷ lệ lớp p_k nhân với logarit cơ số b của chính p_k.",
    anatomy: [
      { sym: "p_k = \\frac{n_k}{N}", role: "Tỷ lệ lớp thứ k", color: "blue", name: "Xác suất thực nghiệm trong nút", desc: "Đếm số mẫu thuộc lớp $k$ chia tổng số mẫu trong nút đó (tổng mọi $p_k$ luôn cộng lại bằng $1$)." },
      { sym: "-\\log_b p_k", role: "Độ bất ngờ (Lượng tin)", color: "amber", name: "Lượng thông tin của sự kiện lớp k", desc: "Vì $0 < p_k \\le 1$ nên $\\log p_k \\le 0$; gắn dấu trừ biến nó thành số dương: sự kiện càng hiếm ($p_k$ nhỏ) thì khi xảy ra càng gây bất ngờ lớn!" },
      { sym: "p_k = 0 \\Rightarrow 0", role: "Quy ước giới hạn", color: "red", name: "Bỏ qua lớp vắng mặt (0 log 0 = 0)", desc: "Khi một lớp có $0$ mẫu trong nút, giới hạn $\\lim_{p\\to 0^+} p\\log p = 0$ nên lớp đó đóng góp $0$ vào tổng." },
      { sym: "H_2 = H_e / \\ln 2", role: "Đổi thang đơn vị", color: "green", name: "Chỉ nhân/chia hằng số dương", desc: "Không bao giờ làm đảo thứ tự so sánh thuộc tính nào tốt hơn, miễn là bạn dùng **một cơ số thống nhất** từ đầu tới cuối bài!" },
    ],
    simTitle: "Bốc bi thử nghiệm đường cong vòm Entropy (bit & nat)",
    simPrompt: "Kéo thanh Số bi Xanh từ 0 sang 7 rồi lên 14 và bấm nút đổi đơn vị bit / nat: xem chấm vàng leo lên đỉnh vòm ở mốc 7/14 và chạm đáy 0 ở hai đầu thuần khiết.",
    walkthrough: {
      title: "Tính tay Entropy bảng thời tiết 14 ngày (Ra khớp cả slide lẫn sách)",
      setup: "Tập dữ liệu gốc chơi thể thao có $N = 14$ ngày, gồm $9$ ngày `Yes` và $5$ ngày `No`.",
      steps: [
        { title: "Tính tỷ lệ xác suất của từng lớp trong nút", text: "Kiểm tra tổng hai phân số phải bằng $1$ ($9/14 + 5/14 = 14/14 = 1$):", calc: "$p_{\\text{Yes}} = \\frac{9}{14}; \\qquad p_{\\text{No}} = \\frac{5}{14}$" },
        { title: "Tính theo cơ số e (ln) như con số in trong slide", text: "Bấm máy tính với phím `ln` và nhớ đặt dấu trừ phía trước:", calc: "$H_e(S) = -\\frac{9}{14}\\ln\\frac{9}{14} - \\frac{5}{14}\\ln\\frac{5}{14} \\approx 0,2842 + 0,3676 = 0,6518\\text{ nat}$" },
        { title: "Đổi sang cơ số 2 (bit) bằng một phép chia cho ln 2", text: "Chia kết quả trên cho $\\ln 2 \\approx 0,693147$:", calc: "$H_2(S) = \\frac{0,651757}{0,693147} \\approx 0,9403\\text{ bit}$" },
      ],
    },
    summary: {
      dos: [
        "Ghi rõ cơ số log và tên đơn vị (`bit` với $\\log_2$, `nat` với $\\ln$) ngay dòng đầu khi trình bày tự luận hoặc vấn đáp.",
        "Nhớ nhanh hai mốc kiểm tra nhẩm: nút chỉ còn 1 lớp thì $H = 0$; nút 2 lớp chia đều $50/50$ thì $H_2 = 1\\text{ bit}$ ($H_e \\approx 0,693\\text{ nat}$).",
        "Với $C$ lớp phân bố đều ($p_k = 1/C$), giá trị cực đại của entropy là $\\log_b C$ (nên với 4 lớp đều nhau, entropy lên tới $\\log_2 4 = 2\\text{ bit}$!).",
      ],
      donts: [
        "Đừng khẳng định “Entropy không bao giờ vượt quá 1 bit” cho mọi bài toán — mốc $1\\text{ bit}$ chỉ là trần cực đại khi có **2 lớp**!",
        "Đừng quên dấu trừ phía trước tổng (entropy luôn không âm $H \\ge 0$, nếu tính ra số âm là bạn quên đổi dấu!).",
        "Đừng trộn lẫn nút cha tính bằng $\\log_2$ rồi nút con lại bấm phím $\\ln$ trong cùng một phép trừ Gain.",
      ],
      oral: "Entropy H_b(S) = −Σ p_k log_b(p_k) đo độ bất định trung bình của nhãn trong một nút: đạt 0 khi nút thuần một lớp và đạt cực đại khi các lớp phân bố đều. Đổi giữa ln (nat) và log₂ (bit) chỉ nhân chia hằng số ln 2 nên giữ nguyên thứ tự chọn thuộc tính.",
    },
  },

  gain: {
    intuition: {
      headline: "ID3 chọn câu hỏi hay nhất ở đỉnh cây bằng Độ lợi thông tin (Information Gain)",
      paragraphs: [
        "Khi xây cây quyết định bằng thuật toán **ID3**, đứng trước một bảng có $4$ cột thuộc tính (`Outlook`, `Temperature`, `Humidity`, `Wind`), máy phải chọn cột nào đặt lên đỉnh cây hỏi trước để chia dữ liệu gọn nhất?",
        "Nguyên lý của **Information Gain (Độ lợi thông tin)** giống hệt việc dọn phòng: trước khi hỏi, căn phòng cha $S$ đang có độ bừa bộn $H(S)$. Khi bạn thử chia căn phòng thành các góc nhỏ $S_v$ theo từng giá trị của câu hỏi $A$ (ví dụ chia $14$ ngày thành 3 nhóm: `Sunny`, `Overcast`, `Rainy`), bạn đo lại độ bừa bộn trung bình của các góc nhỏ ấy (nhớ nhân tỷ trọng số mẫu vì góc nào chứa đông ngày hơn phải có sức nặng lớn hơn!).",
        "**Độ bừa bộn giảm đi được bao nhiêu** ($H_{\\text{trước}} - H_{\\text{trung bình sau}}$) chính là `Information Gain` của câu hỏi đó! Câu hỏi nào quét dọn được nhiều sự hỗn loạn nhất (`Gain` **lớn nhất**) sẽ thắng cuộc trở thành nút chia, rồi lặp lại đệ quy xuống từng nhánh con chưa thuần.",
      ],
    },
    visuals: [
      {
        kind: "flow",
        heading: "Phép trừ trực quan tính Information Gain của thuộc tính Outlook",
        items: [
          { badge: "Trước khi chia", title: "Nút cha $S$ (14 ngày)", text: "9 Yes, 5 No → Hỗn loạn gốc $H(S) = 0,6518\\text{ nat}$ ($0,9403\\text{ bit}$).", tone: "amber" },
          { badge: "Chia 3 nhánh con", title: "Sunny(5) · Overcast(4) · Rainy(5)", text: "Riêng nhánh **Overcast** có 4 Yes / 0 No thuần 100% ($H = 0$)!", tone: "blue" },
          { badge: "Hiệu số thu được", title: "$\\text{Gain} = 0,6518 - 0,4807$", text: "Giảm được **$0,1711\\text{ nat}$** ($0,2467\\text{ bit}$) — cao nhất trong 4 cột!", tone: "green" },
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Độ lợi thông tin Gain của thuộc tính A trên tập mẫu S bằng Entropy ban đầu của nút cha S trừ đi tổng có trọng số theo tỷ lệ mẫu của Entropy các nút con S_v ứng với từng giá trị v của A.",
    anatomy: [
      { sym: "H(S)", role: "Hỗn loạn ban đầu", color: "amber", name: "Entropy của nút cha đang xét", desc: "Lưu ý ở các tầng dưới của cây, $S$ chỉ là **tập mẫu đi tới nút con đang chia** chứ không lấy lại cả $14$ mẫu ban đầu ở gốc!" },
      { sym: "\\frac{|S_v|}{|S|}", role: "Trọng số quy mô", color: "blue", name: "Tỷ lệ mẫu rơi vào nhánh v", desc: "Nhánh $5$ mẫu trên tổng $14$ mẫu mang trọng số $5/14$; các trọng số cộng lại luôn bằng $1$." },
      { sym: "\\sum_v \\frac{|S_v|}{|S|} H(S_v)", role: "Hỗn loạn còn lại", color: "red", name: "Entropy kỳ vọng sau khi biết A", desc: "Con số này càng nhỏ nghĩa là các nhánh con sau chia càng thuần khiết." },
      { sym: "\\arg\\max_A \\operatorname{Gain}(S,A)", role: "Quy tắc chọn ID3", color: "green", name: "Chọn thuộc tính có Gain LỚN NHẤT", desc: "Vì $H(S)$ giống nhau cho mọi ứng viên tại cùng nút, cực đại hóa Gain cũng tương đương cực tiểu hóa Entropy sau chia!" },
    ],
    simTitle: "Thử chia nhánh ID3: So sánh Outlook, Wind và Bẫy cột Mã số ID!",
    simPrompt: "Bấm lần lượt 3 nút thuộc tính bên dưới: xem vì sao Outlook thắng Wind, và đặc biệt bấm nút thứ 3 (Mã số ngày) để thấy tận mắt cái bẫy khiến ID3 mê mẩn các cột mã định danh vô dụng!",
    walkthrough: {
      title: "Tính tay Gain(S, Outlook) theo chuẩn ln trong slide (và đổi ra bit)",
      setup: "Nút gốc $S$ có $14$ ngày ($9$ Yes, $5$ No) với $H_e(S) = 0,6518\\text{ nat}$. Thuộc tính `Outlook` chia $14$ ngày thành: `Sunny` ($5$ ngày: $2$ Yes, $3$ No), `Overcast` ($4$ ngày: $4$ Yes, $0$ No), `Rainy` ($5$ ngày: $3$ Yes, $2$ No).",
      steps: [
        { title: "Tính Entropy từng nhánh con (lưu ý đính chính lỗi gõ ở slide trang 22)", text: "`Overcast` thuần nên $H = 0$. Cả `Sunny` ($2/5, 3/5$) và `Rainy` ($3/5, 2/5$) đều có đúng một tỷ lệ $2/5$ và một tỷ lệ $3/5$:", calc: "$H_e(\\text{Sunny}) = H_e(\\text{Rainy}) = -\\frac{2}{5}\\ln\\frac{2}{5} - \\frac{3}{5}\\ln\\frac{3}{5} \\approx 0,6730\\text{ nat}$" },
        { title: "Tính tổng Entropy sau chia có nhân tỷ trọng số mẫu", text: "Nhân từng entropy với $5/14$, $4/14$, $5/14$ rồi cộng lại:", calc: "$H_{\\text{sau}} = \\frac{5}{14}(0,6730) + \\frac{4}{14}(0) + \\frac{5}{14}(0,6730) = \\frac{10 \\times 0,6730}{14} \\approx 0,4807\\text{ nat}$" },
        { title: "Lấy Entropy cha trừ đi Entropy sau chia", text: "Hiệu số luôn không âm ($\\text{Gain} \\ge 0$):", calc: "$\\operatorname{Gain}_e(S, \\text{Outlook}) = 0,6518 - 0,4807 = 0,1711\\text{ nat} \\quad (\\div \\ln 2 \\approx 0,2467\\text{ bit})$" },
      ],
    },
    summary: {
      dos: [
        "Nhớ đúng chiều phép trừ: `Gain = H(cha) − H_trọng_số(các con)` và ID3 luôn chọn thuộc tính có **Gain lớn nhất**.",
        "Loại bỏ ngay các cột mã định danh duy nhất (ID khách hàng, số căn cước, STT) trước khi chạy ID3 vì chúng tạo toàn lá $1$ mẫu làm Gain cao ảo nhưng không khái quát được.",
        "Nhớ rằng ID3 nguyên bản chỉ chia theo thuộc tính rời rạc (hạng mục); gặp biến số liên tục phải rời rạc hóa hoặc dùng thuật toán chọn ngưỡng nhị phân (như C4.5 / CART).",
      ],
      donts: [
        "Đừng quên nhân trọng số $|S_v|/|S|$ cho từng nút con (cộng trung bình cộng chia $3$ đều nhau là sai!).",
        "Đừng đảo dấu thành `H(con) − H(cha)` hay nói “chọn Gain nhỏ nhất” (chú ý ở BT 5.2 trong đề gốc cả hai phương án B và C đều là phát biểu sai nên hệ thống chấp nhận cả B lẫn C).",
        "Khi xuống tầng con (ví dụ nhánh `Sunny` chỉ có $5$ mẫu), mẫu số trọng số phải là $5$ chứ không còn là $14$ nữa!",
      ],
      oral: "ID3 chọn thuộc tính phân nhánh tại mỗi nút bằng cách cực đại hóa Information Gain = H(S) − Σ(|S_v|/|S|)H(S_v), tức mức giảm entropy kỳ vọng của nhãn. Vì Gain thiên vị thuộc tính có quá nhiều mức giá trị riêng biệt nên cần loại bỏ cột mã định danh trước khi huấn luyện.",
    },
  },

  "dung-cay": {
    intuition: {
      headline: "Cây mọc tới đâu thì dừng, lá phán quyết thế nào và cắt tỉa cành thừa ra sao?",
      paragraphs: [
        "Khi một bản ghi khách hàng mới đi vào cây quyết định để dự đoán, nó đi y hệt trò thả bi qua các chốt rẽ nhánh: bắt đầu từ câu hỏi ở nút gốc trên cùng, trả lời khớp nhánh nào thì rẽ xuống nhánh đó cho tới khi chạm tới điểm tận cùng gọi là **nút lá** (`leaf`). Tại chiếc lá ấy, nếu là bài phân loại thì lớp nào chiếm **đa số phiếu** trong lá sẽ trở thành kết quả dự đoán!",
        "Nhưng trong lúc huấn luyện, nếu bạn cứ để mặc cây chia nhánh mãi cho tới khi mọi chiếc lá đều thuần $100\\%$, cây sẽ mọc sâu hun hút, đẻ ra hàng trăm chiếc lá tí hon mà mỗi lá chỉ phục vụ đúng $1$ ca nhiễu cá biệt trong dữ liệu cũ — đó chính là bệnh **quá khớp** của cây quyết định.",
        "Để kìm cây gọn khỏe, ta có hai nhóm kéo cắt cành: (1) **Tiền cắt tỉa (`Pre-pruning`)** — đặt luật cấm ngay trong lúc cây đang mọc (như khóa chiều sâu tối đa `max_depth`, bắt mỗi lá phải có ít nhất `min_samples_leaf` mẫu); và (2) **Hậu cắt tỉa (`Post-pruning`)** — cứ cho cây mọc đầy đủ trước, sau đó xét từng nhánh con xem nếu thu gọn nhánh ấy thành 1 lá thì lỗi tăng thêm có nhỏ hơn tiền phạt số lá $\\alpha |\\mathrm{leaves}(T)|$ hay không.",
      ],
    },
    visuals: [
      {
        kind: "cards",
        heading: "Bốn tình huống khiến một nút trong cây ngừng chia nhánh và trở thành Lá",
        items: [
          { badge: "Tự nhiên 1", title: "Nút đã thuần 100%", text: "Tất cả mẫu trong nút cùng chung 1 nhãn ($H = 0$) — không cần hỏi thêm gì nữa!", tone: "green" },
          { badge: "Tự nhiên 2", title: "Đã hết sạch thuộc tính để hỏi", text: "Hoặc các mẫu còn lại trùng hệt giá trị mọi cột $X$ dù khác nhãn $y$ → đành bầu đa số tại lá.", tone: "blue" },
          { badge: "Nhánh trống", title: "Gặp giá trị chưa từng có ở nút", text: "Chuẩn bị sẵn nhãn đa số của nút cha làm phương án dự phòng an toàn.", tone: "amber" },
          { badge: "Tiền cắt tỉa", title: "Chạm trần thiết lập của người dùng", text: "Đạt `max_depth`, thiếu mẫu `min_samples_leaf` hoặc mức giảm lỗi `min_impurity_decrease` quá bé.", tone: "red" },
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Nhãn dự đoán tại lá phân loại là lớp c có số lượng mẫu n_c đông nhất trong lá đó; còn hàm chi phí – độ phức tạp khi cắt tỉa cây T bằng lỗi của cây R(T) cộng hệ số phạt alpha nhân tổng số lá của cây.",
    anatomy: [
      { sym: "\\arg\\max_c n_c", role: "Bầu đa số tại lá", color: "green", name: "Lớp chiếm số đếm cao nhất", desc: "Ngoài nhãn cứng, lá còn có thể xuất xác suất ước lượng của từng lớp theo tỷ lệ $n_c / \\sum_k n_k$ (ví dụ $7/9$ Có, $2/9$ Không)." },
      { sym: "|\\mathrm{leaves}(T)|", role: "Thước đo độ rườm rà", color: "amber", name: "Tổng số nút lá của cây T", desc: "Cây càng rẽ nhiều cành nhỏ thì số lượng lá càng lớn." },
      { sym: "\\alpha \\ge 0", role: "Đơn giá phạt mỗi lá", color: "red", name: "Hệ số phạt độ phức tạp (ccp_alpha)", desc: "$\\alpha$ càng lớn thì kéo cắt cành càng mạnh tay, gộp các nhánh ít tác dụng lại thành cây nông gọn." },
    ],
    simTitle: "Quan sát cây mọc quá sâu gây Quá khớp và tác dụng Cắt tỉa độ sâu",
    simPrompt: "Kéo thanh Giới hạn độ sâu cây từ Độ sâu 1 → Độ sâu 2 → Độ sâu 3: xem số lượng nút lá tăng gấp đôi sau mỗi tầng và so sánh điểm Validation đạt đỉnh ở Độ sâu 2 rồi tụt dốc ở Độ sâu 3 thế nào.",
    walkthrough: {
      title: "Dự đoán tại lá và Cân nhắc cắt tỉa cành bằng chi phí α",
      setup: "Một nút cha đang có lỗi $R(\\text{gộp thành 1 lá}) = 0,20$. Nếu tách nút này thành một nhánh con có thêm $3$ lá (tức tổng số lá của cây tăng thêm $+2$ lá), lỗi trên tập giảm nhẹ xuống $R(\\text{tách}) = 0,18$. Hệ số phạt được chọn là $\\alpha = 0,02$ cho mỗi lá.",
      steps: [
        { title: "So sánh mức giảm lỗi với tiền phạt tăng thêm 2 lá", text: "Tách nhánh giúp lỗi giảm được $0,20 - 0,18 = 0,02$, nhưng số lá tăng thêm $2$ lá tốn thêm tiền phạt $2 \\times \\alpha = 2 \\times 0,02 = 0,04$:", calc: "Lợi ích giảm lỗi ($0,02$) $<$ Chi phí phạt thêm lá ($0,04$)" },
        { title: "Ra quyết định Hậu cắt tỉa (Post-pruning)", text: "Vì tổng chi phí $R_\\alpha$ khi tách cao hơn khi gộp, thuật toán cắt bỏ nhánh con đó, giữ lại 1 nút lá đơn giản (bầu đa số) để chống quá khớp!", calc: "Quyết định: **Cắt tỉa gộp lại thành 1 lá**" },
      ],
    },
    summary: {
      dos: [
        "Luôn dự phòng nhãn đa số của nút cha cho tình huống mẫu mới rơi vào một giá trị thuộc tính chưa từng có mẫu huấn luyện nào đi qua (nhánh rỗng).",
        "Phân biệt: thuần khiết hoặc hết thuộc tính là điều kiện dừng gốc của ID3; còn `max_depth` là siêu tham số tiền cắt tỉa do người dùng cài thêm.",
        "Ghi nhớ điểm yếu chí mạng của **cây hồi quy** khi ngoại suy: vì mọi lá chỉ trả về trung bình các $y$ đã thấy trong train, cây hồi quy **không bao giờ dự đoán được con số vượt ra ngoài miền $[y_{\\min}, y_{\\max}]$** của tập train!",
      ],
      donts: [
        "Đừng dùng cây quyết định đơn lẻ để dự báo xu hướng tăng trưởng vượt trần trong tương lai (như giá cổ phiếu lập đỉnh mới ngoài miền lịch sử) — đường dự báo của cây sẽ bị bẹt ngang như bậc thang cuối!",
        "Đừng nghĩ lá có tỷ lệ $7/9$ đồng nghĩa xác suất đúng ngoài thực tế chắc chắn $77,8\\%$ nếu lá chỉ có lèo tèo vài mẫu.",
        "Đừng chọn siêu tham số cắt tỉa $\\alpha$ hay `max_depth` dựa trên lỗi tập `train` (trên train thì cây không cắt tỉa luôn thắng!).",
      ],
      oral: "Cây quyết định dẫn mẫu từ gốc tới lá theo điều kiện rẽ nhánh và trả về nhãn đa số tại lá (hoặc trung bình với hồi quy, nên không ngoại suy vượt khoảng dữ liệu train được). Để chống quá khớp, ta dùng tiền cắt tỉa (max_depth, min_samples_leaf) hoặc hậu cắt tỉa phạt theo số lá R(T) + α|leaves(T)|.",
    },
  },

  cart: {
    intuition: {
      headline: "CART & Chỉ số Gini: Mọi câu hỏi đều chẻ đôi Trái – Phải nhanh gọn",
      paragraphs: [
        "Nếu ID3 gặp thuộc tính “Tỉnh/Thành phố” có $63$ tỉnh sẽ xòe một phát ra $63$ nhánh con lởm chởm (mỗi nhánh còn lèo tèo vài mẫu làm cây nát vụn rất nhanh), thì thuật toán **CART** (`Classification And Regression Trees` — thuật toán cốt lõi chạy bên dưới `DecisionTreeClassifier` của `scikit-learn`) đặt ra một kỷ luật sắt: **Mọi nút chia trong CART luôn luôn chỉ tách thành ĐÚNG 2 NHÁNH (Nhị phân Trái / Phải)**!",
        "Làm sao chẻ đôi được mọi loại cột dữ liệu? Với cột con số liên tục (như `Tuổi`), CART sắp thứ tự rồi thử các vạch ngăn ở giữa kiểu “`Tuổi ≤ 28` sang Trái, `> 28` sang Phải”. Với cột chữ hạng mục (như `{Nắng, Âm u, Mưa}`), CART gom thành hai rổ con kiểu “Thuộc `{Âm u}` sang Trái, thuộc `{Nắng, Mưa}` sang Phải”.",
        "Và để chấm độ vẩn đục của nút cực nhanh mà không tốn chu kỳ CPU tính hàm logarit như Entropy, CART phân loại dùng **chỉ số Gini**: $G(S) = 1 - \\sum p_k^2$. Ý nghĩa xác suất của nó đẹp như một trò chơi: nếu bạn bốc ngẫu nhiên một mẫu trong nút rồi đoán nhãn của nó theo đúng tỷ lệ các lớp trong nút ấy, xác suất bạn đoán trật (hai lần bốc độc lập lệch màu nhau) chính là Gini!",
      ],
    },
    visuals: [
      {
        kind: "cards",
        heading: "Ba điểm khác biệt cốt tử giữa ID3 và CART rất hay hỏi thi",
        items: [
          { badge: "Số nhánh mỗi nút", title: "ID3: Nhiều nhánh · CART: Đúng 2 nhánh", text: "ID3 chẻ theo toàn bộ số giá trị của thuộc tính; CART chuẩn luôn chẻ nhị phân Trái ($L$) và Phải ($R$).", tone: "blue" },
          { badge: "Thước đo phân loại", title: "ID3: Gain lớn nhất · CART: Gini nhỏ nhất", text: "Gini $1 - \\sum p_k^2$ không cần tính $\\log$, đạt $0$ khi nút thuần và đạt $0,5$ khi 2 lớp chia đều $50$–$50$.", tone: "green" },
          { badge: "Đầu ra Hồi quy", title: "ID3 gốc: Không · CART: Có luôn!", text: "Chữ R trong CART là Regression — đổi tiêu chí sang giảm phương sai (SSE/MSE) là giải mượt bài toán đích số thực.", tone: "amber" },
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Độ vẩn đục Gini của nút S bằng 1 trừ đi tổng bình phương tỷ lệ các lớp trong nút; độ vẩn đục của một nhát cắt nhị phân G_split bằng trung bình có trọng số theo số mẫu giữa Gini nhánh Trái và Gini nhánh Phải.",
    anatomy: [
      { sym: "1 - \\sum_k p_k^2", role: "Độ vẩn đục 1 nút", color: "blue", name: "Chỉ số Gini Impurity", desc: "Nút thuần 1 lớp ($p_1 = 1$) cho $1 - 1^2 = 0$; nút 2 lớp bằng nhau ($0,5$ và $0,5$) cho $1 - (0,25 + 0,25) = 0,5$." },
      { sym: "\\frac{n_L}{n_L + n_R},\\ \\frac{n_R}{n_L + n_R}", role: "Tỷ trọng hai nhánh", color: "amber", name: "Trọng số kích thước nhánh Trái và Phải", desc: "Ngăn không cho phép chia ăn gian kiểu tách $1$ mẫu lẻ ra một bên thuần $G=0$ còn dồn $99$ mẫu lộn xộn sang bên kia!" },
      { sym: "\\min G_{\\rm split}", role: "Quy tắc chọn CART", color: "green", name: "Chọn nhát cắt có G_split NHỎ NHẤT", desc: "Tương đương với việc cực đại hóa mức giảm Gini $\\Delta G = G(S) - G_{\\rm split}$." },
    ],
    simTitle: "Tự tay kéo nhát dao cắt nhị phân CART tìm Gini nhỏ nhất",
    simPrompt: "Kéo thanh trượt Vị trí nhát cắt nhị phân qua dãy 6 mẫu [A, A, A, B, B, A]: tìm xem đặt nhát dao vàng ở khe nào làm G_split có trọng số tụt xuống thấp nhất!",
    walkthrough: {
      title: "Tính tay Gini trước chia, sau chia và Mức giảm Gini",
      setup: "Xét nút cha $S$ có $4$ mẫu gồm $3$ mẫu lớp A và $1$ mẫu lớp B. Thử phép chia nhị phân tách nhánh Trái $L$ gồm $(2\\text{A}, 0\\text{B})$ và nhánh Phải $R$ gồm $(1\\text{A}, 1\\text{B})$.",
      steps: [
        { title: "Tính Gini ban đầu của nút cha S (3A, 1B)", text: "Tỷ lệ hai lớp là $p_A = 3/4$ và $p_B = 1/4$:", calc: "$G(S) = 1 - \\left(\\frac{3}{4}\\right)^2 - \\left(\\frac{1}{4}\\right)^2 = 1 - \\frac{9}{16} - \\frac{1}{16} = \\frac{6}{16} = 0,375$" },
        { title: "Tính Gini của từng nhánh con L và R", text: "Nhánh $L$ ($2$ mẫu toàn A) thuần nên $G(L) = 0$; nhánh $R$ ($2$ mẫu chia đều 1A, 1B) có $G(R) = 0,5$:", calc: "$G(L) = 1 - 1^2 = 0; \\qquad G(R) = 1 - 0,5^2 - 0,5^2 = 0,5$" },
        { title: "Tính Gini sau chia có trọng số và mức giảm ΔG", text: "Mỗi nhánh đều giữ $2/4 = 1/2$ tổng số mẫu:", calc: "$G_{\\rm split} = \\frac{2}{4}(0) + \\frac{2}{4}(0,5) = 0,25 \\quad\\Rightarrow\\quad \\Delta G = 0,375 - 0,25 = 0,125$" },
      ],
    },
    summary: {
      dos: [
        "Nhớ 2 từ khóa nhận diện CART chuẩn: **Chia nhị phân đúng 2 phía không rỗng** và chọn ứng viên có **$G_{\\text{split}}$ nhỏ nhất**.",
        "Với biến số liên tục có $m$ giá trị phân biệt đã sắp tăng dần, CART chỉ cần thử $m - 1$ điểm ngưỡng nằm giữa hai giá trị kế tiếp.",
        "Lưu ý chi tiết trong slide 4.2 trên lớp: slide có một ví dụ tính Gini có trọng số trên 3 mức nhiệt độ để minh họa công thức trung bình trọng số, nhưng khi dựng cây CART chuẩn thì thuộc tính hạng mục vẫn được gom thành 2 tập con nhị phân.",
      ],
      donts: [
        "Đừng quên bình phương từng xác suất $p_k^2$ trong công thức $1 - \\sum p_k^2$ (nếu không bình phương thì $1 - \\sum p_k$ luôn bằng $0$!).",
        "Đừng chọn nhát cắt có $G_{\\text{split}}$ lớn nhất (Gini là độ bẩn/vẩn đục nên càng nhỏ càng sạch!).",
        "Đừng lấy trung bình cộng đơn thuần $(G(L) + G(R))/2$ khi hai nhánh $L, R$ có số lượng mẫu khác nhau.",
      ],
      oral: "CART xây dựng cây nhị phân cho cả phân loại và hồi quy. Ở bài phân loại, CART đo độ không thuần bằng chỉ số Gini G(S) = 1 − Σp_k² và duyệt các phép chia hai nhánh (ngưỡng với biến số, tách tập con với biến hạng mục) để chọn phép chia có Gini trung bình trọng số nhỏ nhất.",
    },
  },

  "phuong-sai": {
    intuition: {
      headline: "CART Hồi quy: Khi đáp án là con số, chia nhánh sao cho mỗi nhóm “ít chênh giá nhất”",
      paragraphs: [
        "Khi dùng cây quyết định để dự đoán **giá nhà** (con số thực liên tục), trong nút không còn các nhãn lớp A, B để đếm tỷ lệ tính Gini hay Entropy nữa. Vậy CART Hồi quy lấy gì làm thước đo xem một chiếc lá đã “thuần” hay chưa?",
        "Câu trả lời vô cùng tự nhiên: một chiếc lá được gọi là đồng nhất (thuần) nếu các căn nhà rơi vào lá đó có **mức giá xấp xỉ ngang nhau** — tức độ phân tán quanh mức giá trung bình của lá (**Phương sai — Variance**) thật nhỏ! Ngược lại, nếu trong cùng một lá vừa có nhà cấp bốn $1$ tỷ vừa có biệt thự $11$ tỷ, lá phải lấy trung bình cộng đoán chung là $6$ tỷ thì đoán cho ai cũng trật xa lắc!",
        "Vì sao dự đoán của lá lại lấy **trung bình cộng** các giá trị $y_i$ trong lá? Bởi vì nếu ta muốn chọn một con số đại diện $a$ làm tổng bình phương sai số $\\sum (y_i - a)^2$ nhỏ nhất, lấy đạo hàm theo $a$ cho bằng $0$ sẽ giải ra ngay $a = \\bar y$ (trung bình cộng)! Và khi thay $a = \\bar y$ vào, tổng bình phương sai số của nhánh ấy bằng đúng **số mẫu nhân với Phương sai** của nhánh!",
      ],
    },
    visuals: [
      {
        kind: "flow",
        heading: "Tư duy chia nhánh giảm phương sai (Reduction in Variance)",
        items: [
          { badge: "Trước khi chia", title: "4 căn nhà: {1, 3, 9, 11} tỷ", text: "Đoán chung trung bình $\\bar y = 6$ tỷ → Phương sai rất to $V(S) = 17$.", tone: "red" },
          { badge: "Chẻ nhị phân tối ưu", title: "Trái {1, 3} · Phải {9, 11}", text: "Lá Trái đoán $2$ tỷ ($V_L = 1$); Lá Phải đoán $10$ tỷ ($V_R = 1$).", tone: "blue" },
          { badge: "Mức giảm phương sai", title: "$\\Delta V = 17 - 1 = 16$", text: "Sai số trong từng lá sụt giảm tới $94\\%$ — nhát cắt tuyệt đẹp!", tone: "green" },
        ],
      },
    ],
    formulaRead: "Đọc thành lời: Mức giảm phương sai Delta-V bằng phương sai nút cha V(S) trừ đi tổng phương sai hai nút con Trái và Phải đã nhân tỷ trọng số mẫu tương ứng; trong đó phương sai nút S là trung bình bình phương độ lệch của các yᵢ so với trung bình nút.",
    anatomy: [
      { sym: "\\bar y_S = \\frac{1}{n}\\sum_{i\\in S} y_i", role: "Dự đoán tại lá", color: "green", name: "Trung bình cộng mục tiêu trong nút", desc: "Là hằng số tối ưu duy nhất cực tiểu hóa tổng bình phương sai số $\\sum (y_i - a)^2$ trên nút đó." },
      { sym: "V(S)", role: "Độ tản mạn nút S", color: "amber", name: "Phương sai mẫu chia cho n", desc: "Lưu ý trong cây CART, tổng bình phương sai số $\\mathrm{SSE}(S) = n \\cdot V(S)$, nên phải chia đúng cho số mẫu $n$ của nút đó (không chia $n-1$)." },
      { sym: "\\frac{n_L}{n}V(L) + \\frac{n_R}{n}V(R)", role: "Phương sai sau chia", color: "red", name: "Trung bình trọng số phương sai hai con", desc: "Nhân cả biểu thức với $n$ chính là tổng $\\mathrm{SSE}(L) + \\mathrm{SSE}(R)$ của hai nhánh cộng lại!" },
      { sym: "\\max \\Delta V", role: "Tiêu chí chọn ngưỡng", color: "blue", name: "Cực đại hóa mức giảm phương sai", desc: "Hoàn toàn tương đương với việc chọn ngưỡng chia làm tổng bình phương sai số $\\mathrm{SSE}(L) + \\mathrm{SSE}(R)$ nhỏ nhất." },
    ],
    simTitle: "Thử 3 vị trí cắt cho 4 ngôi nhà (1, 3, 9, 11 tỷ) xem bậc thang lá khớp thế nào",
    simPrompt: "Kéo thanh Điểm cắt qua 3 vị trí (1|3, 2|2 và 3|1): nhìn hai bậc thang ngang màu xanh lá (giá trị dự đoán trung bình của 2 lá) và các đoạn đứt màu đỏ (sai số còn lại) co ngắn tối đa ở vị trí giữa!",
    walkthrough: {
      title: "Tính tay Reduction in Variance cho dãy đích (1, 3, 9, 11)",
      setup: "Nút cha $S$ gồm $n = 4$ mẫu có giá trị đích $y$ lần lượt là $(1, 3, 9, 11)$. Xét ngưỡng chia tách nhánh Trái $L = (1, 3)$ và nhánh Phải $R = (9, 11)$.",
      steps: [
        { title: "Tính trung bình và phương sai V(S) của nút cha", text: "Trung bình cha $\\bar y_S = (1+3+9+11)/4 = 6$. Bình phương độ lệch từng điểm tới $6$ là $25, 9, 9, 25$:", calc: "$V(S) = \\frac{(1-6)^2 + (3-6)^2 + (9-6)^2 + (11-6)^2}{4} = \\frac{25 + 9 + 9 + 25}{4} = 17$" },
        { title: "Tính trung bình và phương sai của hai nhánh con L và R", text: "Nhánh $L$ ($n_L=2$) có $\\bar y_L = 2$; nhánh $R$ ($n_R=2$) có $\\bar y_R = 10$:", calc: "$V(L) = \\frac{(1-2)^2 + (3-2)^2}{2} = 1; \\qquad V(R) = \\frac{(9-10)^2 + (11-10)^2}{2} = 1$" },
        { title: "Tính mức giảm phương sai ΔV", text: "Nhân tỷ trọng $2/4 = 0,5$ cho mỗi con rồi lấy phương sai cha trừ đi:", calc: "$\\Delta V = 17 - \\left(\\frac{2}{4}\\times 1 + \\frac{2}{4}\\times 1\\right) = 17 - 1 = 16$" },
      ],
    },
    summary: {
      dos: [
        "Nhớ cặp đi đôi không tách rời: tối ưu **sai số bình phương (MSE)** → lá dự đoán bằng **trung bình cộng (mean)**; còn nếu tối ưu **sai số tuyệt đối (MAE)** → lá dự đoán bằng **trung vị (median)**!",
        "Giữ thống nhất quy ước chia mẫu số $n$ (cỡ nút) khi tính phương sai để khớp với $\\mathrm{SSE}/n$.",
        "Hình dung hàm dự đoán của cây hồi quy luôn là một **hàm bậc thang hằng từng vùng** (piecewise constant).",
      ],
      donts: [
        "Đừng quên nhân trọng số $n_L/n$ và $n_R/n$ khi trừ phương sai hai nhánh con khỏi phương sai nút cha.",
        "Đừng dùng Entropy hay Gini nguyên bản trên các con số mục tiêu liên tục chưa phân lớp.",
        "Đừng kỳ vọng cây hồi quy đoán được giá trị cao hơn $\\max(y_{\\text{train}})$ hay thấp hơn $\\min(y_{\\text{train}})$.",
      ],
      oral: "Trong CART hồi quy với hàm mất mát bình phương, dự đoán hằng tối ưu tại mỗi lá là trung bình các giá trị y trong lá. Thuật toán duyệt các ngưỡng chia nhị phân để cực đại hóa mức giảm phương sai ΔV = V(S) − (n_L/n)V(L) − (n_R/n)V(R), tương đương cực tiểu hóa tổng SSE sau chia.",
    },
  },
});
