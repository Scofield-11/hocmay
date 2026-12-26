COURSE[5].theory = [
  {
    "id": "sigmoid",
    "title": "Hồi quy Logistic và hàm sigmoid",
    "slides": [
      [
        8,
        1,
        12
      ],
      [
        8,
        18,
        18
      ]
    ],
    "ext": false,
    "body": [
      "Hồi quy tuyến tính có thể cho đầu ra nằm ngoài [0,1]. Với phân loại nhị phân, đặt log-odds là một hàm affine của x. Giải ngược phương trình log-odds cho hàm sigmoid. Khi một đặc trưng tăng 1 và các biến khác giữ nguyên, odds nhân với exp(wⱼ).",
      "Ngưỡng p=0,5 tương đương z=0. Thay ngưỡng dịch mặt quyết định và thay đổi trade-off giữa bỏ sót với báo động giả. Đầu ra xác suất cần được đánh giá trên dữ liệu đại diện."
    ],
    "formula": "z=w^\\top x+b,\\quad p=\\sigma(z)=\\frac1{1+e^{-z}},\\quad \\log\\frac p{1-p}=z",
    "example": "Với z=0, p=1/2. Khi z=ln3, odds bằng 3, p=3/(1+3)=0,75. Dùng ngưỡng 0,8 sẽ cho lớp 0 dù p lớn hơn 0,5.",
    "trap": "Miền giá trị chính xác là khoảng mở (0,1). Điểm tuyến tính có dấu chưa phải khoảng cách hình học nếu chưa chia chuẩn w.",
    "recall": "$p/(1-p)=e^z$, nên z=0 cho p=0,5, z=ln3 cho p=0,75.",
    "condition": "Với z hữu hạn, $0<p<1$. Muốn thành nhãn cần chọn ngưỡng.",
    "book": [
      [
        "cau-chuyen",
        "Bắt đầu từ dữ liệu",
        "Hai bạn cùng ôn 1 giờ 45 phút, vì sao kết quả khác nhau?",
        "Trong hình, mỗi chấm là một sinh viên. Hãy nhìn đúng vị trí 1 giờ 45 phút. Một bạn đỗ, một bạn trượt. Nếu một bạn mới báo cũng ôn từng ấy giờ, ta dựa vào đâu để trả lời?",
        [
          "plot",
          "hours"
        ],
        "Ta còn có kết quả của những bạn ôn ít hơn và nhiều hơn. Nhìn toàn bộ lớp, thời gian ôn dài thường đi cùng tỷ lệ đỗ cao hơn. Hồi quy Logistic học xu hướng chung ấy để ước lượng xác suất đỗ cho bạn mới. Các khác biệt về kiến thức ban đầu hoặc cách ôn có thể khiến hai người có cùng dự báo nhận kết quả khác nhau."
      ],
      [
        "cong-thuc",
        "Cách dự đoán",
        "Theo một sinh viên đi qua mô hình",
        "**1. Đọc đặc trưng.** Lúc học, mỗi dòng có số giờ ôn và kết quả thi. Lúc dự báo, ta chỉ cần số giờ ôn của bạn mới. Cột kết quả đỗ hoặc trượt đã giúp máy học trước đó.",
        "**2. Tính điểm.** Giả sử máy đã học quy tắc lấy số giờ nhân 2 rồi trừ 3. Một bạn ôn 2 giờ được 1 điểm. Hệ số 2 cho biết thêm một giờ làm điểm tăng 2. Số trừ 3 đặt mốc xuất phát. Các số này là ví dụ về một mô hình đã học.",
        "**3. Đổi điểm thành xác suất.** Hàm sigmoid đưa điểm 0 về 50%, điểm 1 về khoảng 73%, điểm −1 về khoảng 27%. Đường chữ S giữ đúng thứ tự giữa các bạn. Ở hai đầu, tăng thêm một điểm chỉ làm xác suất nhích nhẹ.",
        [
          "plot",
          "scores"
        ],
        "**4. Ra quyết định.** Với quy ước từ 50% trở lên chọn đỗ, bạn có xác suất 73% được xếp vào nhóm đỗ. Bạn có thể giữ lại con số 73% nếu công việc tiếp theo cần xếp thứ tự để tư vấn."
      ],
      [
        "thu-nghiem",
        "Thử đổi ngưỡng",
        "Cùng một sinh viên, hai quyết định",
        [
          "lab",
          "sigmoid"
        ],
        "Giữ cố định đầu vào và hệ số. Đưa ngưỡng từ thấp lên cao, vượt qua xác suất đang hiển thị. Hãy nhìn thời điểm nhãn đổi. Điểm và xác suất của sinh viên giữ nguyên trong suốt thao tác.",
        "Bây giờ giữ ngưỡng và thay hệ số của đầu vào. Lần này chính đường dự báo đổi. Khi hệ số dương, tăng số giờ đẩy điểm lên. Nếu hệ số âm, tác động đảo chiều."
      ],
      [
        "tinh-tay",
        "Dùng dự báo",
        "Chọn ai để mời học phụ đạo?",
        "Giả sử ba sinh viên có xác suất đỗ lần lượt 35%, 55% và 80%. Muốn mời những bạn dưới ngưỡng 50% đi phụ đạo, ta mời bạn đầu. Nâng ngưỡng lên 60% thì bạn thứ hai cũng nhận lời mời. Trước khi đổi ngưỡng, người phụ trách nên cân nhắc chỗ trống và hậu quả khi bỏ sót một bạn cần hỗ trợ.",
        "Nếu cần đánh giá mô hình, hãy giữ ra một nhóm sinh viên lúc huấn luyện. So dự báo của nhóm đó với kết quả thật. Một dự báo 80% vẫn có thể đi cùng một lần trượt. Muốn kiểm tra ý nghĩa của con số 80%, hãy xem trong nhiều bạn được dự báo gần 80% có khoảng bao nhiêu bạn đỗ."
      ],
      [
        "van-dap",
        "Vấn đáp",
        "Giải thích ba đại lượng bằng lời",
        [
          "oral",
          "Máy báo điểm âm. Em sẽ nói gì với sinh viên?",
          "Điểm âm đặt bạn ở phía dưới mốc giữa của sigmoid. Sau khi đổi sang xác suất, em mới so với ngưỡng mà lớp đang dùng."
        ],
        [
          "oral",
          "Thêm một giờ ôn có bảo đảm xác suất tăng đúng cùng một lượng cho mọi người?",
          "Trong ví dụ này điểm tăng cùng một lượng. Đường sigmoid dốc nhất quanh điểm 0, nên xác suất thay đổi nhiều nhất quanh vùng giữa. Dữ liệu quan sát cũng chỉ cho thấy mối liên hệ giữa giờ ôn và kết quả."
        ]
      ],
      [
        "luyen",
        "Tự luyện",
        "Dự báo trước khi xem đáp án",
        [
          "ask",
          "Một bạn ôn 1 giờ. Theo quy tắc trên, nếu ngưỡng đỗ là 25% thì máy chọn gì?",
          "Điểm bằng 2 nhân 1 trừ 3, tức −1. Xác suất khoảng 27%, đủ vượt ngưỡng nên máy chọn đỗ."
        ],
        "Sang bài tiếp theo, ta bỏ giả thiết đã biết hệ số và theo dõi cách máy tự điều chỉnh chúng."
      ]
    ]
  },
  {
    "id": "bce",
    "title": "Học trọng số bằng BCE và gradient",
    "slides": [
      [
        8,
        13,
        17
      ],
      [
        8,
        19,
        20
      ]
    ],
    "ext": false,
    "body": [
      "Nhãn y=1 có xác suất p; nhãn 0 có xác suất 1−p. Giả sử các quan sát độc lập có điều kiện theo đặc trưng, nhân các xác suất quan sát để có likelihood. Lấy âm log biến tích thành tổng dễ tối ưu và phạt mạnh dự đoán sai tự tin.",
      "Đạo hàm sigmoid là p(1−p). Khi đạo hàm BCE qua sigmoid, các thừa số rút gọn còn p−y. Nếu đặc trưng j luôn bằng 0 thì gradient dữ liệu theo wⱼ bằng 0. Hessian có dạng Xᵀdiag(pᵢ(1−pᵢ))X/N nên loss lồi. MSE đặt sau sigmoid thiếu tính lồi tổng quát này."
    ],
    "formula": "J=-\\frac1N\\sum_i[y_i\\ln p_i+(1-y_i)\\ln(1-p_i)],\\qquad \\nabla_wJ=\\frac1N\\sum_i(p_i-y_i)x_i",
    "example": "Với nhãn 1 và p=0,9, BCE≈0,105. Nếu p=0,01, BCE≈4,605. Đây là lý do nói sai một cách tự tin bị phạt nặng. Gradient bias là trung bình p−y.",
    "trap": "Loss đo mức phù hợp xác suất, accuracy chỉ xét lớp sau ngưỡng. η=0 làm bước cập nhật bằng 0 nhưng gradient vẫn có thể khác 0.",
    "recall": "Một mẫu cho gradient $(p-y)x$. Nhãn 1 trả loss $-\\ln p$, nhãn 0 trả $-\\ln(1-p)$.",
    "condition": "Công thức gradient này dùng sigmoid kết hợp BCE và vector đặc trưng hữu hạn.",
    "extension": {
      "title": "Tính lồi và gradient theo từng đặc trưng",
      "body": [
        "Với ma trận X theo hàng và p là xác suất dự đoán, Hessian của BCE trung bình theo w là $X^\\top D X/N$, trong đó $D_{ii}=p_i(1-p_i)\\ge0$. Dạng toàn phương luôn không âm nên hàm lồi. Tính lồi không bảo đảm nghiệm hữu hạn nếu hai lớp phân tách hoàn hảo mà không phạt.",
        "Mẫu i đóng góp $(p_i-y_i)x_{ij}/N$ vào gradient của hệ số j. Nếu đặc trưng bằng 0 trên mọi mẫu, đạo hàm phần dữ liệu theo hệ số đó bằng 0. Nếu dự đoán gần nhãn thật thì đóng góp gần 0 với x hữu hạn. MSE ghép sigmoid còn thêm hệ số $p_i(1-p_i)$ và không có cùng bảo đảm lồi."
      ]
    },
    "book": [
      [
        "cau-chuyen",
        "Máy cần học gì?",
        "Hai dự báo cùng sai, lần nào cần sửa mạnh hơn?",
        "Một bông hoa thuộc lớp 1. Máy A cho lớp ấy 49%, máy B chỉ cho 1%. Với ngưỡng 50%, cả hai cùng đoán nhầm. Nếu chỉ đếm số câu đúng, hai máy nhận cùng điểm. Nhưng máy B đã gần như loại bỏ lớp thật. Ta muốn phản hồi khi học ghi nhận được khác biệt này.",
        [
          "plot",
          "penalty"
        ],
        "Binary cross-entropy (BCE) chấm xác suất máy dành cho **lớp thật**. Xác suất ấy càng nhỏ thì mức phạt càng lớn. Khi nhãn thật là 0 và máy dự báo lớp 1 với xác suất 90%, phần dành cho lớp thật chỉ còn 10%. Hãy tìm con số dành cho lớp thật trước khi đọc đồ thị."
      ],
      [
        "cong-thuc",
        "Một vòng học",
        "Dự báo, nhìn lỗi, chỉnh hệ số rồi thử lại",
        "**Khởi đầu.** Mỗi bông hoa có số đo và nhãn. Chọn một lớp làm 1, lớp kia làm 0. Giữ riêng một nhóm hoa để đánh giá. Máy có thể bắt đầu với mọi hệ số bằng 0, khi ấy mọi bông đều được dự báo 50%.",
        "**Dự báo.** Cho từng dòng huấn luyện đi qua bước tính điểm và sigmoid. Giữ lại xác suất để học. Nếu đổi ngay thành nhãn cứng, máy sẽ đánh mất sự khác nhau giữa 49% và 1%.",
        "**Nhìn hướng sai.** Một bông thuộc lớp 1 mà máy chỉ cho 20% cần được tăng điểm. Một bông thuộc lớp 0 mà máy lại cho 80% cần giảm điểm. Độ chênh giữa dự báo và nhãn cho biết hướng và độ lớn của tín hiệu sửa.",
        "**Chỉnh quy tắc chung.** Máy xem mỗi đặc trưng đã góp bao nhiêu vào các dự báo vừa sai. Nó gộp tín hiệu của cả nhóm rồi điều chỉnh từng hệ số một bước nhỏ. Vì mọi bông dùng chung hệ số, một bước có thể giúp nhiều bông nhưng làm một bông khác kém đi. Ta theo dõi mức phạt trung bình.",
        "**Lặp và đánh giá.** Tính lại xác suất bằng hệ số mới, tiếp tục cho đến khi đạt điều kiện dừng. Khi gặp bông hoa mới, dùng bộ hệ số đã học để dự báo một lần. Nhãn thật chỉ cần khi học hoặc đánh giá."
      ],
      [
        "thu-nghiem",
        "Thử mức phạt",
        "Khi nào máy sai mà vẫn gần đáp án?",
        [
          "lab",
          "bce"
        ],
        "Chọn nhãn thật là 1. So sánh dự báo gần 0,5 với dự báo gần 0 rồi đổi nhãn thật sang 0. Đầu có mức phạt lớn đổi phía vì lớp đúng đã đổi. Giữ cùng ngưỡng và thử hai xác suất cùng một phía để thấy mức phạt vẫn thay đổi khi nhãn dự báo giống nhau."
      ],
      [
        "tinh-tay",
        "Ví dụ từng bước",
        "Hai bông hoa kéo hệ số theo chiều nào?",
        "Giả sử chỉ dùng chiều dài cánh. Lấy mỗi số đo trừ đi mốc 4 cm. Bông dài 5 cm có đầu vào +1 và nhãn 1. Bông dài 3 cm có đầu vào −1 và nhãn 0. Ban đầu hệ số và độ lệch đều bằng 0, nên cả hai cùng được dự báo 50%.",
        "Thử tăng hệ số chiều dài từ 0 lên 1 và giữ độ lệch ở 0. Bông dài có điểm +1, xác suất lớp 1 lên 73%. Bông ngắn có điểm −1, xác suất lớp 1 xuống 27%. Cả hai đều nhận khoảng 73% cho lớp thật. Ta vừa tìm được một chiều sửa có lợi cho cả hai.",
        "Thử chỉ tăng độ lệch. Cả hai điểm đều tăng, nên giúp bông dài và hại bông ngắn. Đây là lý do máy cần tín hiệu riêng cho từng hệ số. Trong chương trình Iris, phép gộp qua các dòng tìm chiều sửa ấy, còn tốc độ học quy định đi bao xa trong một lượt."
      ],
      [
        "van-dap",
        "Vấn đáp",
        "Đọc đường học khi chạy Python",
        [
          "oral",
          "Độ chính xác đứng yên qua vài vòng. Máy vẫn học được gì?",
          "Một bông có thể tăng từ 55% lên 70% cho lớp thật. Cả hai lần đều chọn đúng, trong khi mức phạt giảm. Em nhìn thêm BCE để thấy thay đổi."
        ],
        [
          "oral",
          "Nếu mất mát huấn luyện giảm còn kết quả trên nhóm giữ ra xấu đi?",
          "Máy đang khớp các bông đã gặp kỹ hơn, nhưng dự báo kém đi trên nhóm kia. Em dùng tập xác thực để chọn thời điểm dừng hoặc điều chỉnh mức ràng buộc hệ số, rồi đánh giá lần cuối trên nhóm kiểm tra."
        ]
      ],
      [
        "luyen",
        "Tự luyện",
        "Đọc bài Iris theo đường đi của một bông hoa",
        [
          "ask",
          "Một bông lớp 0 được báo 10% cho lớp 1. Bông khác thuộc lớp 1 được báo 80% cho lớp 1. Bông nào chịu phạt cao hơn?",
          "Hai xác suất dành cho lớp thật lần lượt là 90% và 80%. Bông thứ hai chịu phạt cao hơn dù cả hai đều được xếp đúng lớp ở ngưỡng 50%."
        ],
        "Trong bài Python, lần theo một dòng từ số đo, điểm, xác suất đến nhãn. Sau đó tìm vòng lặp cập nhật hệ số và xác định đoạn nào chỉ chạy trong lúc huấn luyện."
      ]
    ]
  },
  {
    "id": "hard",
    "title": "Siêu phẳng, khoảng cách và lề cứng",
    "slides": [
      [
        9,
        1,
        20
      ]
    ],
    "ext": false,
    "body": [
      "Vô số đường có thể tách hai lớp. SVM tìm mặt quyết định có khoảng cách nhỏ nhất đến mẫu gần nhất lớn nhất. Nhân w và b cùng một số dương không đổi mặt quyết định nên phải chuẩn hóa điểm chức năng để xác định lề.",
      "Chọn chuẩn yᵢ(wᵀxᵢ+b)≥1. Hai siêu phẳng đỡ có điểm ±1, cách mặt quyết định 1/‖w‖ mỗi bên. Cực tiểu ½‖w‖² dưới các ràng buộc sẽ cực đại độ rộng toàn dải. Lề cứng yêu cầu tập phân tách tuyến tính."
    ],
    "formula": "d(x,H)=\\frac{|w^\\top x+b|}{\\|w\\|_2},\\quad \\min_{w,b}\\tfrac12\\|w\\|_2^2,\\quad y_i(w^\\top x_i+b)\\ge1",
    "example": "Mặt x₁=2 có thể viết bằng w=(1,0), b=−2. Hai mặt đỡ x₁=1 và x₁=3 tạo dải rộng 2. Điểm x₁=5 cách mặt quyết định 3.",
    "trap": "Trong slide margin có thể chỉ một phía. BT 6.6 chọn toàn bộ dải 2/‖w‖. Luôn nêu quy ước trước khi cho kết quả.",
    "recall": "Một phía $1/\\|w\\|$, toàn dải $2/\\|w\\|$.",
    "condition": "Công thức lề này dùng chuẩn hóa $y_if(x_i)\\ge1$ cho dữ liệu phân tách tuyến tính."
  },
  {
    "id": "soft",
    "title": "Lề mềm và biến bù",
    "slides": [],
    "ext": true,
    "body": [
      "Khi có ngoại lai hoặc chồng lấn, chấp nhận vi phạm qua ξᵢ≥0. Chi phí gồm chuẩn trọng số và tổng slack nhân C. C lớn ưu tiên giảm vi phạm trên train, có thể làm biên nhạy với nhiễu. C nhỏ ưu tiên lề rộng.",
      "Tại slack nhỏ nhất, ξ=0 cho điểm đạt lề, 0<ξ<1 cho điểm đúng phía nhưng trong lề, ξ=1 ở mặt quyết định, ξ>1 ở phía sai. Dạng tương đương có loss hinge."
    ],
    "formula": "\\min\\ \\frac12\\|w\\|^2+C\\sum_i\\xi_i,\\qquad y_if(x_i)\\ge1-\\xi_i,\\quad \\xi_i=\\max(0,1-y_if(x_i))\\ \\text{ở tối ưu}",
    "example": "Với y=−1, f(x)=0,4, tích có dấu −0,4 nên ξ tối thiểu là 1,4. Nếu C=10, đóng góp slack vào mục tiêu là 14.",
    "trap": "C là mức phạt, khác learning rate. Một điểm trong dải lề chưa chắc bị phân loại sai.",
    "table": [
      "Lề cứng và lề mềm",
      [
        "Đặc điểm",
        "Hard-margin",
        "Soft-margin"
      ],
      [
        "Dữ liệu",
        "Phải tách được",
        "Cho phép nhiễu"
      ],
      [
        "Ràng buộc",
        "yf≥1",
        "yf≥1−ξ"
      ],
      [
        "Điều chỉnh",
        "Chuẩn w",
        "Chuẩn w và CΣξ"
      ]
    ],
    "recall": "$\\xi_i^{\\min}=\\max(0,1-y_if(x_i))$.",
    "condition": "Lớp sai dấu cho slack lớn hơn 1. Điểm ở đúng mặt giữa có slack tối thiểu bằng 1."
  },
  {
    "id": "dual",
    "title": "Đối ngẫu và support vectors",
    "slides": [],
    "ext": true,
    "body": [
      "Gắn một nhân tử αᵢ với mỗi ràng buộc mẫu. Điều kiện dừng theo w cho w là tổng có trọng số của các xᵢ. Theo b ta được Σαᵢyᵢ=0. Trong soft-margin có 0≤αᵢ≤C.",
      "Điểm ngoài dải lề đúng phía có α=0 và không đóng góp vào dự đoán. Điểm có 0<α<C nằm trên biên đỡ. Mẫu vi phạm lề có α=C ở nghiệm chuẩn. Trong tình huống suy biến, một điểm trên biên vẫn có thể có α=0."
    ],
    "formula": "w=\\sum_i\\alpha_i y_i x_i,\\quad \\max_\\alpha\\sum_i\\alpha_i-\\tfrac12\\sum_{ij}\\alpha_i\\alpha_j y_i y_j x_i^\\top x_j",
    "example": "N=100 mẫu trong 2D cho 100 biến α, còn w có hai tọa độ. Nếu chỉ 5 hệ số khác 0 thì chỉ 5 mẫu có mặt trong tổng dự đoán.",
    "trap": "Phân biệt điểm nằm trên mặt quyết định, điểm nằm trên mặt đỡ và support vector có hệ số khác 0.",
    "recall": "$\\alpha_i>0$ là tiêu chuẩn nhận diện support vector theo nghiệm đối ngẫu. Có N hệ số α cho N mẫu.",
    "condition": "Điểm ngoài lề có α=0. Trong trường hợp suy biến, điểm chạm lề có thể có α=0."
  },
  {
    "id": "kernel",
    "title": "Kernel trick và đường biên phi tuyến",
    "slides": [],
    "ext": true,
    "body": [
      "Trong đối ngẫu, dữ liệu chỉ xuất hiện qua tích vô hướng. Kernel hợp lệ cho biết tích vô hướng sau ánh xạ φ mà có thể tính ngay từ x,z. Nhờ vậy, siêu phẳng trong không gian đặc trưng có thể tương ứng với đường cong trong không gian ban đầu.",
      "Kernel tuyến tính trả xᵀz. RBF giảm theo khoảng cách bình phương. γ lớn cho phạm vi ảnh hưởng hẹp, có thể tạo các vùng quyết định rất nhỏ. Chuẩn hóa đặc trưng trên train và chọn C,γ qua validation."
    ],
    "formula": "K(x,z)=\\langle\\phi(x),\\phi(z)\\rangle,\\qquad f(x)=\\sum_i\\alpha_i y_iK(x_i,x)+b,\\quad K_{\\rm RBF}=e^{-\\gamma\\|x-z\\|^2}",
    "example": "Nếu hai điểm cách nhau 2 và γ=0,5 thì K=exp(−2)≈0,1353. Hai điểm trùng nhau cho K=1. Khi tăng γ ảnh hưởng của điểm xa giảm.",
    "trap": "Kernel không tự xóa mẫu nhiễu. Kernel trick tính tích trong không gian đặc trưng mà không cần tạo vector φ tường minh.",
    "recall": "$K(x,z)=\\phi(x)^\\top\\phi(z)$. RBF tại x=z bằng 1.",
    "condition": "Kernel đối xứng nửa xác định dương để diễn giải như tích vô hướng. Thang đo đặc trưng ảnh hưởng mạnh tới RBF."
  }
];
