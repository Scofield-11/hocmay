COURSE[7].theory = [
  {
    "id": "bootstrap",
    "title": "Lấy mẫu có hoàn lại",
    "slides": [
      [
        12,
        1,
        8
      ]
    ],
    "ext": true,
    "body": [
      "Từ n quan sát, rút n lần độc lập có hoàn lại để tạo một mẫu bootstrap. Cùng một điểm có thể xuất hiện nhiều lần. Mẫu có cùng kích thước n nhưng thường chỉ có khoảng 63,2% quan sát gốc phân biệt. Phần còn lại là ngoài túi đối với lần rút đó.",
      "Tính thống kê quan tâm trên nhiều mẫu bootstrap để ước lượng sự biến thiên. Ví dụ với trung bình, lấy các phân vị 2,5% và 97,5% của các trung bình bootstrap làm khoảng percentile 95%. Việc tái lấy mẫu cần phản ánh cấu trúc lấy mẫu ban đầu, dữ liệu phụ thuộc thời gian cần cách lấy theo khối phù hợp."
    ],
    "formula": "P(i\\notin B)=\\left(1-\\frac1n\\right)^n\\longrightarrow e^{-1}\\approx0.368",
    "example": "Với n=4, xác suất không rút một điểm cụ thể trong cả 4 lần là (3/4)⁴=81/256≈0,3164. Con số 0,368 là giới hạn khi n lớn.",
    "trap": "Mỗi bootstrap có n lượt rút. Số quan sát phân biệt thường ít hơn n, không phải cố định đúng 0,632n.",
    "recall": "Xác suất vắng sau n lượt là $(1-1/n)^n\\to e^{-1}$.",
    "condition": "Các lần rút độc lập, đều xác suất và có hoàn lại từ cùng n quan sát.",
    "book": [
      [
        "cau-chuyen",
        "Một mẫu khảo sát",
        "Nếu gặp mười bạn khác, điểm trung bình có đổi?",
        "Bạn khảo sát mười sinh viên và tính được điểm trung bình 76. Muốn biết con số này nhạy ra sao với những người tình cờ có mặt, ta thử tạo nhiều lớp giả lập từ danh sách đang có. Mỗi lớp giả lập có bạn xuất hiện vài lần và có bạn vắng mặt.",
        [
          "drawing",
          "bootstrap"
        ]
      ],
      [
        "cong-thuc",
        "Cách lấy mẫu",
        "Rút một dòng, ghi lại rồi trả về",
        "**Một túi.** Viết mã mỗi người lên một thẻ. Rút ngẫu nhiên một thẻ, ghi mã rồi trả thẻ về trước lượt tiếp theo. Với bootstrap chuẩn của lớp mười người, làm mười lượt. Mỗi lần gặp một mã, chép cả dòng dữ liệu của người đó vào túi, kể cả nhãn nếu có.",
        "**Nhiều túi.** Làm lại từ danh sách gốc. Với mỗi túi, tính lại đại lượng muốn khảo sát. Nếu muốn xem điểm trung bình dao động ra sao, mỗi túi đóng góp một số trung bình. Nếu muốn tạo nhiều cây cho bagging, dùng mỗi túi để học một cây."
      ],
      [
        "thu-nghiem",
        "Thử rút",
        "Theo dõi một mã từ đầu đến cuối",
        [
          "lab",
          "bootstrap"
        ],
        "Nhìn hàng dưới và đếm số lần mã 3 xuất hiện. Tìm một mã ở hàng trên chưa có tên ở hàng dưới. Bấm rút lại và theo dõi hai mã vừa chọn. Mỗi túi ứng với một danh sách người vắng riêng."
      ],
      [
        "tinh-tay",
        "Tính một túi",
        "Vì sao vẫn bốn lượt mà trung bình thay đổi?",
        "A, B, C, D có điểm 2, 4, 6, 8, trung bình bằng 5. Túi A, A, D, B cho 2, 2, 8, 4, trung bình bằng 4. Một chỗ vốn dành cho điểm 6 nay dành cho điểm 2. Nếu chỉ xáo thứ tự bốn thẻ, trung bình vẫn là 5.",
        "Trên slide, năm quả bóng được rút 12 lượt để minh họa thao tác hoàn lại. Trong bài điểm thi, mỗi túi có mười lượt cho mười sinh viên gốc. Với 2.000 túi, lấy hai mốc bao quanh 95% trung bình ở giữa cho khoảng xấp xỉ từ 69,3 đến 82,7 điểm."
      ],
      [
        "van-dap",
        "Vấn đáp",
        "Đọc đúng đơn vị trên biểu đồ",
        [
          "oral",
          "Một túi có thể gặp đủ tất cả mọi người không?",
          "Có. Cũng có thể gặp một người nhiều lần. Khi kích thước mẫu lớn và mỗi túi rút đủ số lượt bằng số dòng, trung bình khoảng 63% mã xuất hiện và 37% mã vắng."
        ],
        [
          "oral",
          "Rút nhiều túi có sửa được việc chỉ khảo sát nhóm đứng đầu lớp không?",
          "Mọi lượt rút đều xuất phát từ nhóm đứng đầu. Để hiểu cả lớp, em cần cải thiện cách chọn người cho mẫu ban đầu."
        ]
      ],
      [
        "luyen",
        "Tự luyện",
        "Đọc biểu đồ của bài điểm thi",
        [
          "ask",
          "Một cột cao ở gần 76 cho biết điều gì?",
          "Nhiều túi cho trung bình gần 76. Muốn biết bao nhiêu sinh viên được 76 điểm, phải quay lại bảng điểm từng người."
        ]
      ]
    ]
  },
  {
    "id": "ket-hop",
    "title": "Bagging, boosting và stacking",
    "slides": [
      [
        12,
        9,
        14
      ]
    ],
    "ext": false,
    "body": [
      "Bagging fit các mô hình độc lập về quy trình trên các mẫu bootstrap. Hồi quy lấy trung bình, phân loại thường bỏ phiếu hoặc trung bình xác suất. Với các mô hình có variance σ² và tương quan cặp ρ, tăng số mô hình làm giảm phần nhiễu riêng nhưng còn phần tương quan chung.",
      "Boosting xây mô hình theo chuỗi, mô hình mới học cách sửa sai của tổ hợp hiện tại. Dự đoán cuối dùng tổ hợp các thành phần; với AdaBoost là tổng phiếu có trọng số. Stacking dùng một mô hình tầng trên học cách tổng hợp dự đoán tầng dưới. Dùng dự đoán ngoài fold để huấn luyện tầng trên nhằm hạn chế rò rỉ."
    ],
    "formula": "\\operatorname{Var}(\\bar f)=\\sigma^2\\!\\left(\\rho+\\frac{1-\\rho}{B}\\right)",
    "example": "Nếu ba cây hồi quy cho 8,10,12 thì bagging dự đoán 10. Nếu các cây luôn dự đoán giống hệt nhau (ρ=1), thêm cây sao chép không giảm variance.",
    "trap": "Đừng trả lời rằng boosting luôn lấy riêng cây cuối. Mỗi thành phần bổ sung vào bộ dự đoán tích lũy.",
    "table": [
      "So sánh ba cách kết hợp",
      [
        "Phương pháp",
        "Cách fit",
        "Kết hợp"
      ],
      [
        "Bagging",
        "Song song trên bootstrap",
        "Mean/vote"
      ],
      [
        "Boosting",
        "Tuần tự theo lỗi",
        "Tổng có trọng số"
      ],
      [
        "Stacking",
        "Base models và dự đoán ngoài fold",
        "Meta-model"
      ]
    ],
    "recall": "Bagging hồi quy cho $\\hat y=\\sum_t h_t(x)/T$. Độ tương quan sai số thấp giúp giảm variance.",
    "condition": "Các dự đoán phải cùng nhãn, cùng đơn vị. Học meta-model trên đầu ra ngoài fold.",
    "extension": {
      "title": "Vì sao trung bình nhiều cây giúp giảm variance",
      "body": [
        "Giả sử T cây có cùng phương sai dự đoán $\\sigma^2$ và cùng tương quan từng cặp $\\rho$. Phương sai trung bình bằng $\\sigma^2[\\rho+(1-\\rho)/T]$. Với ρ=0,2 và T=10, tỷ lệ còn 0,28. Sai số hệ thống chung vẫn tồn tại sau khi lấy trung bình."
      ]
    },
    "book": [
      [
        "cau-chuyen",
        "Bài toán",
        "Có ba dự báo, dùng chúng thế nào?",
        "Ba người ước lượng một chuyến đi mất 8, 10, 12 phút. Lấy trung bình được 10 phút. Khi chuyến đi thực tế mất 8 phút, người đầu đã đoán đúng. Nhưng trước khi đi ta chưa biết tin ai. Điều ta cần là một cách phối hợp dùng được cho chuyến kế tiếp.",
        [
          "drawing",
          "ket-hop"
        ]
      ],
      [
        "cong-thuc",
        "Ba cách tổ chức",
        "Máy thứ hai nhận bài tập từ đâu?",
        "**Bagging.** Rút một túi cho mỗi máy rồi cho chúng học riêng. Khi có chuyến mới, đưa cùng thông tin chuyến đi cho mọi máy. Với thời gian, lấy trung bình. Với nhãn như “trễ” hoặc “đúng giờ”, có thể đếm phiếu. Cách này hợp khi chỉ thay vài dòng học cũng đủ làm một cây đổi dự báo đáng kể.",
        "**Boosting.** Học máy đầu rồi xem tổ hợp hiện tại sai ở đâu. Giao việc sửa cho máy kế tiếp. Ví dụ tổ hợp đang báo 6 phút, một cây bổ sung 3 phút, nay tổ hợp báo 9 phút. Để dự báo chuyến mới, giữ mọi bước đã học và cộng các đóng góp của chúng.",
        "**Stacking.** Với mỗi chuyến, ghi dự báo của cây, mô hình tuyến tính và các máy khác thành một hàng. Huấn luyện một máy tầng hai nhận hàng dự báo đó và dự báo kết quả cuối. Nó học được máy nào hay đúng trong các kiểu bất đồng từng gặp."
      ],
      [
        "thu-nghiem",
        "Thử bagging",
        "Khi nào thêm cây giúp dự báo ổn định?",
        [
          "lab",
          "ket-hop"
        ],
        "Giữ độ tương quan thấp rồi tăng số cây. Thanh phương sai ngắn đi vì dao động riêng của nhiều cây bù cho nhau. Kéo độ tương quan lên 1. Nếu mọi dự báo luôn dao động cùng nhau, lấy trung bình giữ nguyên dao động ấy."
      ],
      [
        "tinh-tay",
        "Theo dõi dữ liệu",
        "Cách tạo một hàng huấn luyện cho stacking",
        "Có sáu chuyến A đến F. Giữ A và B ra ngoài, cho hai máy cơ sở học từ C đến F. Giả sử chúng báo A mất 9 và 12 phút. Ghi hai số vào dòng A, kèm thời gian thật 10 làm đáp án cho tầng hai. Lặp lại với C, D rồi E, F được giữ ra. Cuối cùng mỗi dòng có dự báo từ các máy chưa từng học đáp án của dòng ấy.",
        "Khi triển khai, học lại các máy cơ sở trên cả sáu chuyến. Chuyến G đi qua hai máy để tạo hai số đầu vào cho tầng hai đã học. Nếu dùng dự báo của cây vừa học thuộc A để lập dòng A, tầng hai dễ tin quá mức vào cây ấy."
      ],
      [
        "van-dap",
        "Vấn đáp",
        "Phân biệt bỏ phiếu và học cách gộp",
        [
          "oral",
          "Ba máy cho xác suất trễ 51%, 51%, 1%. Vì sao hai cách gộp ra hai nhãn?",
          "Đếm nhãn ở ngưỡng 50% có hai phiếu trễ. Lấy trung bình xác suất chỉ được khoảng 34%, nên chọn đúng giờ. Cần biết hệ thống gộp nhãn hay xác suất."
        ],
        [
          "oral",
          "Cách nào cho nhiều cây bắt đầu học ngay cùng lúc?",
          "Trong bagging, mỗi cây chỉ cần túi của mình. Trong boosting, nhiệm vụ hiện tại phụ thuộc kết quả của vòng trước."
        ]
      ],
      [
        "luyen",
        "Tự luyện",
        "Đi theo một hành khách qua ba cây",
        [
          "ask",
          "Ba cây dự báo 2, 3, 10 phút. Bagging hồi quy trả bao nhiêu?",
          "Cộng ba thời gian được 15 rồi chia 3, kết quả 5 phút. Đây là đầu ra của cả nhóm."
        ],
        "Trong bài ba cây một nút, thử cho cùng một giá trị x đi qua từng cây, ghi ba phiếu rồi mới chọn nhãn."
      ]
    ]
  },
  {
    "id": "rung",
    "title": "Random Forest, chọn biến và OOB",
    "slides": [],
    "ext": true,
    "body": [
      "Mỗi cây thường dùng bootstrap và chỉ thử một tập con đặc trưng ngẫu nhiên tại từng nút. Hai nguồn ngẫu nhiên giúp giảm tương quan giữa cây. Với p biến ở bài phân loại, quy tắc thường dùng là khoảng √p ứng viên mỗi nút.",
      "Với mẫu i, gom dự đoán từ chính các cây mà bootstrap của chúng bỏ i. So kết quả tổng hợp với nhãn thật để ước lượng lỗi OOB. Một cây không có quyền bỏ phiếu OOB cho các mẫu đã thấy. Khi rừng còn nhỏ, một số mẫu có thể chưa có cây ngoài túi.",
      "Số cây tăng làm kết quả ổn định, nhưng không chữa được thiên lệch hệ thống, rò rỉ đặc trưng hoặc lệch phân bố. Nếu đã dùng OOB nhiều lần để chọn cấu hình, báo cáo ngoài mẫu cuối cần độc lập."
    ],
    "formula": "\\mathcal T_i=\\{t:i\\notin B_t\\},\\qquad \\hat y_i^{\\rm OOB}=\\operatorname{vote}\\{h_t(x_i):t\\in\\mathcal T_i\\}",
    "example": "Rừng 500 cây, kỳ vọng khoảng 500×0,368≈184 cây bỏ một mẫu cụ thể khỏi bootstrap khi n lớn. Chỉ những cây này tham gia dự đoán OOB của mẫu đó.",
    "trap": "Phân biệt mẫu ngoài túi của một cây với điểm OOB của toàn rừng. Mỗi nút chọn lại tập ứng viên đặc trưng.",
    "recall": "Phân loại thường thử khoảng $\\sqrt p$ đặc trưng mỗi nút. Với T cây, khoảng 0,368T cây OOB cho một mẫu khi n lớn.",
    "condition": "Cần bật bootstrap để tính OOB. Mỗi mẫu được dự đoán bởi đúng các cây chưa dùng mẫu ấy.",
    "book": [
      [
        "cau-chuyen",
        "Vì sao cần rừng?",
        "Nếu cây nào cũng hỏi tuổi ngay từ đầu?",
        "Một cửa hàng có ba thông tin về khách gồm tuổi, thu nhập và thời gian dùng dịch vụ. Nếu tuổi rất dễ dùng để chia khách trong tập học, nhiều cây đều có thể bám vào tuổi. Khi tuổi gây hiểu lầm cho một nhóm khách, nhiều cây sẽ sai cùng lúc.",
        [
          "drawing",
          "rung"
        ]
      ],
      [
        "cong-thuc",
        "Cách trồng rừng",
        "Rút dòng cho cây và chọn cột cho từng nút",
        "**Trước khi trồng cây**, rút một túi khách có hoàn lại. **Khi đặt câu hỏi ở một nút**, chọn ngẫu nhiên vài cột được thử. Nếu lần này chỉ có thu nhập và thời gian dùng dịch vụ, cây thử các ngưỡng trên hai cột rồi chọn câu hỏi làm hai nhánh rõ nhãn nhất.",
        "**Xuống nút con**, chọn lại các cột ứng viên. Tuổi có thể trở lại. Lặp quá trình đến khi đạt điều kiện dừng, chẳng hạn một lá chỉ còn khách cùng nhãn. Khi có khách mới, mỗi cây lần theo câu trả lời của khách đến một lá. Rừng gộp phiếu hoặc xác suất của các lá để đưa ra dự báo."
      ],
      [
        "thu-nghiem",
        "Thử chấm OOB",
        "Đứng ở vị trí một khách đã có trong bảng học",
        [
          "lab",
          "rung"
        ],
        "Chọn mẫu số 1. Gạch các cây từng nhìn thấy người này khi học. Chỉ đọc phiếu của cây 2, 4, 5. Đổi sang mẫu số 2 và quan sát danh sách được bỏ phiếu thay đổi. Đây là cách dùng các dòng ngoài túi để ước lượng khả năng dự báo trên dữ liệu chưa gặp."
      ],
      [
        "tinh-tay",
        "Một lượt chấm",
        "Khi cả rừng và các cây ngoài túi bất đồng",
        "Khách A đã vào túi cây 1 và 2. Hai cây ấy nói Mua. Cây 3 chưa gặp A và nói Không mua. Khi chấm OOB cho A, dự báo là Không mua. Nếu nhãn thật là Mua thì ghi một lỗi. Lặp lại riêng cho từng khách rồi đếm số khách sai trong số khách có phiếu hợp lệ.",
        "Với khách mới đến ngày mai, ta dùng cả rừng. Trong bài ảnh chữ số, cùng một ảnh được mô tả bằng 64 mức sáng. Với quy tắc căn bậc hai, mỗi nút thử khoảng 8 cột. Rừng 500 cây có thể dùng các cây ngoài túi để chấm từng ảnh, sau đó đối chiếu với kiểm định chéo 5 phần."
      ],
      [
        "van-dap",
        "Vấn đáp",
        "Lúc nào nên thêm cây?",
        [
          "oral",
          "Nếu một khách chưa có cây nào đủ điều kiện chấm OOB thì sao?",
          "Tạm ghi khách ấy chưa có dự báo OOB. Thêm cây sẽ tăng cơ hội tìm được cây chưa gặp khách này."
        ],
        [
          "oral",
          "Vì sao thêm cây thường chỉ giúp ít dần?",
          "Với 10 cây, một phiếu còn ảnh hưởng rõ đến tỷ lệ chung. Với 1.000 cây, một phiếu thay đổi tỷ lệ rất ít. Những lỗi mà phần lớn cây cùng mắc vẫn có thể tồn tại."
        ]
      ],
      [
        "luyen",
        "Tự luyện",
        "Chọn đúng cây được phép chấm",
        [
          "ask",
          "Dòng A ở trong túi 1 và 3, vắng ở túi 2 và 4. Cây nào được chấm A?",
          "Chỉ cây 2 và 4. Nếu dùng phiếu cứng và hai cây bất đồng, áp dụng quy tắc phá hòa đã định trước."
        ]
      ]
    ]
  },
  {
    "id": "ada",
    "title": "AdaBoost và sai số có trọng số",
    "slides": [],
    "ext": true,
    "body": [
      "Khởi tạo Dᵢ=1/N. Fit weak learner để giảm tổng trọng số mẫu sai. Với nhãn ±1, tính ε là tổng Dᵢ của các mẫu sai. Một weak learner có ε<0,5 nhận phiếu dương. Chuẩn hóa lại trọng số sau mỗi vòng.",
      "Mẫu đúng có yᵢhₜ(xᵢ)=1 nên nhân exp(−αₜ), mẫu sai nhân exp(+αₜ). Tỷ lệ trọng số sai/đúng tăng. Dự đoán cuối theo dấu tổng phiếu. Khi ε=0, stump phân loại hoàn hảo và cần xử lý dừng sớm thay vì lấy log chia 0."
    ],
    "formula": "\\alpha_t=\\tfrac12\\ln\\frac{1-\\epsilon_t}{\\epsilon_t},\\quad D_i'\\propto D_i e^{-\\alpha_t y_i h_t(x_i)},\\quad H(x)=\\operatorname{sign}\\sum_t\\alpha_t h_t(x)",
    "example": "ε=0,1 cho α≈1,099. Một mẫu sai nhân khoảng 3, một mẫu đúng nhân khoảng 1/3 trước chuẩn hóa. Tỷ lệ tương đối tăng 9 lần.",
    "trap": "Dùng lỗi theo trọng số hiện tại, không chỉ đếm mẫu sai. ε=0,5 cho α=0. Nhiễu nhãn có thể bị tăng trọng số liên tục.",
    "recall": "$\\alpha_t=\\tfrac12\\ln((1-\\epsilon_t)/\\epsilon_t)$.",
    "condition": "Với nhãn ±1, muốn trọng số hữu hạn dương cần $0<\\epsilon_t<0.5$. Dừng riêng khi lỗi bằng 0.",
    "book": [
      [
        "cau-chuyen",
        "Ý tưởng",
        "Một khách liên tục bị đoán sai",
        "Một cây chỉ hỏi một câu để phân loại bốn khách. Nó đúng A, B, C và sai D. Nếu giao nguyên bài cho cùng cách học, cây tiếp theo rất dễ lặp lại câu hỏi cũ. AdaBoost thay đổi mức quan trọng của từng khách để cây sau có lý do thử một câu hỏi khác.",
        [
          "drawing",
          "ada"
        ]
      ],
      [
        "cong-thuc",
        "Một vòng AdaBoost",
        "Chọn câu hỏi, đổi trọng số, giữ lại lá phiếu",
        "**Ban đầu** chia đều trọng số cho các dòng. Thử nhiều cây đơn giản, chẳng hạn các câu hỏi “tuổi dưới ngưỡng này không?”. Với mỗi câu hỏi, cộng trọng số của những người bị đoán sai. Chọn cây có tổng lỗi nhỏ nhất.",
        "**Sau khi chọn**, ghi lại cây và trọng lượng lá phiếu của nó. Một cây có lỗi có trọng số thấp sẽ được tiếng nói lớn hơn. Tăng phần trọng số dành cho những dòng nó vừa sai, giảm phần dành cho những dòng nó đúng rồi chuẩn hóa để tổng vẫn bằng một.",
        "**Ở vòng sau**, thử lại các câu hỏi trên bảng trọng số mới. Khi dự báo một người mới, lấy nhãn của từng cây và cộng sức nặng phiếu theo lớp. Trọng số của người dùng lúc học và trọng số của cây dùng lúc bỏ phiếu có hai vai trò riêng."
      ],
      [
        "thu-nghiem",
        "Thử mức lỗi",
        "Cây đúng rõ rệt và cây chỉ vừa hơn đoán ngẫu nhiên",
        [
          "lab",
          "ada"
        ],
        "Bắt đầu ở lỗi 10%, quan sát trọng lượng phiếu và hai hệ số điều chỉnh. Kéo lỗi về gần 50%. Cây chỉ nhỉnh hơn đoán ngẫu nhiên trong bài nhị phân nên nó đóng góp ít vào quyết định cuối."
      ],
      [
        "tinh-tay",
        "Theo hai vòng",
        "Vì sao sai hai người vẫn có thể tốt hơn sai một người?",
        "Bốn khách ban đầu đều nặng một phần tư. Cây đầu chỉ sai D. Sau cập nhật AdaBoost nhị phân chuẩn, riêng D nặng một nửa, A, B, C mỗi người nặng một phần sáu. Lặp lại cây cũ sẽ mất một nửa vì vẫn sai D.",
        "Giả sử một câu hỏi khác làm sai A và B nhưng đúng C và D. Tổng lỗi chỉ là hai phần sáu, tức một phần ba. Ở vòng này câu hỏi mới tốt hơn câu hỏi cũ. Khi bỏ phiếu cuối cùng, cây đầu vẫn góp ý vì nó từng xử lý tốt những trường hợp khác."
      ],
      [
        "van-dap",
        "Vấn đáp",
        "Khi nào dừng sớm?",
        [
          "oral",
          "Đề yêu cầu tối đa ba vòng nhưng một ngưỡng phân loại đúng hết ngay vòng đầu?",
          "Trong bài có tám dòng, ba dòng đầu âm và năm dòng sau dương. Ngưỡng 3,5 đã tách đúng cả tám. Có thể dừng ngay với cây ấy."
        ],
        [
          "oral",
          "Nếu D bị ghi nhãn nhầm thì sao?",
          "Mỗi lần sai D, thuật toán lại dành thêm trọng số cho D. Chuỗi cây có thể cố sửa một lỗi ghi dữ liệu. Em kiểm tra nhãn và dùng kết quả trên tập xác thực để chọn số vòng."
        ]
      ],
      [
        "luyen",
        "Tự luyện",
        "Tách vai trò của người và cây",
        [
          "ask",
          "Đổi một nhãn của bài tám dòng, chẳng hạn dòng 6 sang âm. Ngưỡng 3,5 còn hoàn hảo không?",
          "Cây nay sai dòng 6. Ban đầu chỉ mất một phần tám, nhưng sau cập nhật dòng 6 nặng một nửa. Lần chọn cây sau phải đặc biệt chú ý đến nó."
        ]
      ]
    ]
  },
  {
    "id": "gradient-boost",
    "title": "Gradient Boosting và XGBoost",
    "slides": [],
    "ext": true,
    "body": [
      "Khởi tạo F₀ bằng dự đoán hằng tối ưu. Mỗi vòng tính âm đạo hàm loss theo dự đoán hiện tại cho từng điểm. Fit một cây mới theo các giá trị này rồi cộng với tốc độ học ν. Với squared loss, âm gradient chính là y−F. Với các loss khác, phải tính pseudo-residual theo đúng đạo hàm.",
      "XGBoost mở rộng boosting cây bằng xấp xỉ Taylor bậc hai và phạt độ phức tạp. Mỗi mẫu có gradient g và Hessian h theo dự đoán cũ. Với tổng G,H trong lá, nghiệm trọng số lá có dạng −G/(H+λ). Thêm lá chỉ khi mức giảm mục tiêu đủ bù chi phí phạt γ.",
      "Shrinkage, độ sâu cây, số vòng và lấy mẫu ảnh hưởng đến mức khớp. Theo dõi validation để chọn số vòng. Các cây trong boosting có phụ thuộc theo thứ tự."
    ],
    "formula": "r_{im}=-\\frac{\\partial\\ell(y_i,F_i)}{\\partial F_i},\\quad F_m=F_{m-1}+\\nu h_m,\\quad w_{\\rm leaf}^*=-\\frac{\\sum g_i}{\\sum h_i+\\lambda}",
    "example": "Với y=(5,8), F=(4,6), phần dư là (1,2). Cây mới dự đoán đúng phần dư, ν=0,1 cho F mới=(4,1;6,2). Với XGBoost, G=−6,H=3,λ=1 cho trọng số lá 1,5.",
    "trap": "Gradient Boosting có thể giải phân loại. XGBoost thuộc họ gradient boosting. Random Forest thuộc họ bagging và có thể huấn luyện các cây song song.",
    "recall": "Squared loss cho mục tiêu mới $r_i=y_i-F(x_i)$. Lá XGBoost có trọng số $-G/(H+\\lambda)$ với phạt L2.",
    "condition": "Cần đạo hàm theo dự đoán cho boosting gradient. Công thức lá giả thiết tổng Hessian cộng λ dương.",
    "book": [
      [
        "cau-chuyen",
        "Câu hỏi của cây mới",
        "Đã báo 9 phút, thực tế mất 12 phút",
        "Một đơn hàng mất 12 phút, mô hình đang báo 9. Cây tiếp theo cần học cách bù thêm 3 phút cho loại đơn này. Với đơn khác mất 7 phút nhưng cũng đang được báo 9, cây cần học cách bớt đi 2 phút. Dấu của phần thiếu cho cây biết hướng phải sửa.",
        [
          "drawing",
          "gradient-boost"
        ]
      ],
      [
        "cong-thuc",
        "Một vòng học",
        "Giữ dự báo cũ và học thêm phần sửa",
        "**Khởi đầu.** Với hồi quy dùng bình phương sai số, báo cùng một thời gian cho mọi đơn bằng trung bình thời gian trong tập học. Lúc này máy chưa phân biệt đơn gần với đơn xa.",
        "**Giao nhiệm vụ cho cây.** Với từng dòng, lấy thời gian thật trừ thời gian đang báo. Dùng đặc trưng như quãng đường và số món để học một cây dự báo phần chênh lệch ấy. Mỗi lá gom một nhóm đơn và đề xuất một mức sửa chung cho nhóm.",
        "**Cập nhật.** Cộng một phần mức sửa của cây vào dự báo cũ. Tỷ lệ đem cộng gọi là tốc độ học. Tính lại phần còn thiếu rồi mới huấn luyện cây tiếp theo. Khi có đơn mới, bắt đầu từ mức trung bình ban đầu, cho đơn qua từng cây và cộng các mức sửa đã học."
      ],
      [
        "thu-nghiem",
        "Thử nhiều vòng",
        "Dự đoán vòng sau trước khi kéo thanh",
        [
          "lab",
          "gradient-boost"
        ],
        "Giữ đích 100, bắt đầu ở 50, tốc độ học 0,4. Vòng đầu thêm 20, thành 70. Vòng hai lấy 40% của 30 còn thiếu, thêm 12 và được 82. Thử vòng ba rồi đối chiếu với 89,2. Trong mô phỏng cây biết đúng phần thiếu, còn cây thật phải ước lượng nó từ dữ liệu."
      ],
      [
        "tinh-tay",
        "Một lá có nhiều đơn",
        "Vì sao cây thường chỉ sửa được một phần?",
        "Hai đơn gần mất 4 và 6 phút. Hai đơn xa mất 10 và 12 phút. Mức báo ban đầu cho cả bốn đơn là 8. Nhóm gần cần sửa −4 và −2, nên lá gần đề xuất −3. Nhóm xa cần sửa +2 và +4, nên lá xa đề xuất +3.",
        "Nếu chỉ cộng nửa mức sửa, hai đơn gần cùng được báo 6,5 phút, hai đơn xa cùng được báo 9,5 phút. Đơn gần đầu tiên giờ còn cần bớt 2,5 phút. Cây sau có thể tìm một đặc điểm khác giúp phân biệt hai đơn gần. Người học hãy theo dõi dự báo tích lũy sau mỗi vòng để thấy mỗi cây đã đóng góp gì."
      ],
      [
        "van-dap",
        "So sánh",
        "Gradient Boosting, AdaBoost và XGBoost",
        [
          "oral",
          "Từ “gradient” bổ sung điều gì ngoài bài toán thời gian giao hàng?",
          "Khi đổi cách đo lỗi, thuật toán dùng độ dốc của mức phạt để xác định mỗi dự báo nên tăng hay giảm. Với phân loại, một ca thật sự thuộc lớp 1 mà máy đang cho xác suất rất thấp sẽ gửi tín hiệu tăng điểm mạnh. Với bình phương sai số, tín hiệu sửa chính là phần dư vừa tính."
        ],
        [
          "oral",
          "AdaBoost và Gradient Boosting giao việc khác nhau thế nào?",
          "AdaBoost rời rạc giữ nhãn và thay mức quan trọng của từng dòng. Gradient Boosting tính cho từng dòng một mục tiêu sửa mới rồi học cây dự báo mục tiêu đó."
        ],
        [
          "oral",
          "XGBoost quyết định tách lá ra sao?",
          "Nó ước lượng mức giảm mất mát nếu hai nhóm được nhận hai mức sửa riêng. Nó dùng cả độ dốc và độ cong của mất mát, đồng thời tính chi phí tăng độ phức tạp của cây. Nếu lợi ích quá nhỏ, giữ một lá là hợp lý."
        ]
      ],
      [
        "luyen",
        "Tự luyện",
        "Đọc kết quả của cả tổ hợp",
        [
          "ask",
          "Đang báo 15 phút, cây mới trả −4, tốc độ học 0,25. Khách nhận dự báo bao nhiêu?",
          "Máy bớt một phần tư của 4 phút, còn 14 phút. Giá trị âm của cây diễn đạt một yêu cầu điều chỉnh xuống."
        ],
        "Trong bài so sánh bốn thuật toán, dùng cùng tập kiểm tra cho cả bốn. Quan sát cả dự báo đúng và thời gian học. Một kết quả trên một phép chia chỉ mô tả lần so sánh ấy."
      ]
    ]
  }
];
