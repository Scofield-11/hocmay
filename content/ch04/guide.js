COURSE[4].guide = {
  "lessons": {
    "entropy": [
      "Hộp thứ nhất có 10 bi xanh, hộp thứ hai có 5 xanh và 5 đỏ. Đoán màu trước khi rút ở hộp nào khó hơn?",
      "Hộp đầu chắc chắn nên lượng bất ngờ bằng 0. Ở hộp sau mỗi màu có xác suất 1/2. Vì 2 mũ −1 bằng 1/2 nên log₂(1/2) = −1. Đổi dấu rồi lấy trung bình hai khả năng cho 1 bit.",
      "Nếu dùng ln thay cho log₂?",
      "Kết quả cùng hộp cân bằng là ln 2 ≈ 0,693 nat. Chia cho ln 2 mới được số bit. Xếp hạng các phép chia giữ nguyên khi dùng cùng cơ số.",
      [
        "5.21"
      ]
    ],
    "gain": [
      "Bốn ngày có hai ngày đi chơi. Hỏi “trời mưa không” mà trả lời xong biết chắc có đi thì đã bớt bao nhiêu bất định?",
      "Trước khi hỏi là 1 bit. Nếu mỗi nhánh chỉ có một nhãn, sau hỏi còn 0. Lấy trước trừ sau được 1 bit. Nếu cả hai nhánh vẫn nửa đi nửa nghỉ, hỏi xong vẫn cần 1 bit, lợi ích bằng 0.",
      "Vì sao phải nhân theo số ngày trong nhánh?",
      "Một nhánh chỉ gặp 1 trong 10 ngày thì chỉ đóng góp 1/10 mức bất định của nó. Cho hai nhánh trọng số ngang nhau sẽ làm quá vai trò của nhóm hiếm.",
      [
        "5.21",
        "5.22",
        "buys-computer"
      ]
    ],
    "dung-cay": [
      "Nút có 9 khách mua và 1 khách không. Có nên thêm nhánh chỉ để nhớ mã của vị khách thứ mười?",
      "Lỗi huấn luyện có thể về 0 nhưng mã mới chưa từng xuất hiện. Một lá dự đoán đa số sai 1 trên 10. Giữ lá hay chia tiếp còn phụ thuộc chi phí độ phức tạp và lỗi xác thực.",
      "Nếu yêu cầu mỗi lá có ít nhất 2 mẫu?",
      "Phép chia 9 và 1 bị chặn trước khi cây mọc. Đó là tiền cắt tỉa.",
      [
        "5.22",
        "5.25"
      ]
    ],
    "cart": [
      "Có 3 bi A và 1 bi B. Rút một viên, trả lại, rút tiếp. Xác suất hai lần khác màu là bao nhiêu?",
      "A rồi B cho 3/4 × 1/4. B rồi A cho 1/4 × 3/4. Cộng được 6/16 = 0,375. Đó là Gini, cũng bằng 1 trừ xác suất trùng màu.",
      "Nếu không trả viên đầu về hộp?",
      "Rút A trước thì chỉ còn 3 viên, trong đó 1 viên B. Tổng hai thứ tự là 1/2. Thay đổi cách lấy mẫu đã đổi bài toán.",
      [
        "5.23",
        "5.25"
      ]
    ],
    "phuong-sai": [
      "Ba nhà trong một lá giá 1, 1 và 7 tỷ. Một con số đại diện nào làm tổng bình phương sai số nhỏ nhất?",
      "Trung bình m = 3. Mọi dự đoán c cho tổng (1−c)² + (1−c)² + (7−c)² = 24 + 3(c−3)². Phần sau không âm và bằng 0 đúng tại 3. Với n số, hạng chéo mất đi vì tổng độ lệch quanh trung bình bằng 0.",
      "Nếu dùng tổng sai số tuyệt đối?",
      "Dự đoán 1 chịu 0 + 0 + 6 = 6, nhỏ hơn 2 + 2 + 4 = 8 tại 3. Trung vị mới phù hợp.",
      [
        "5.24"
      ]
    ]
  },
  "questions": {
    "5.1": [
      "Vì tính theo bit, dùng log₂. Hai phần đóng góp là −0,7 × (−0,5146) và −0,3 × (−1,7370). Cộng 0,3602 với 0,5211 được 0,8813.",
      "Đảo hai màu có làm thay đổi entropy?",
      "Không. Hai số hạng đổi chỗ, tổng giữ nguyên."
    ],
    "5.2": [
      "Đề yêu cầu tìm phát biểu sai. Nếu trước 1 bit và sau 0,25 bit thì giảm 0,75 bit. B tính ngược ra −0,75. C ưu tiên mức giảm nhỏ nhất nên cũng sai.",
      "Hai ứng viên giảm 0,2 và 0,6 bit. ID3 chọn gì?",
      "Chọn 0,6 vì giữ lại ít bất định hơn. Nếu mọi nhánh có tỷ lệ như cha thì mức giảm là 0."
    ],
    "5.3": [
      "Gini bằng xác suất hai lượt rút có hoàn lại khác lớp. Chỉ một màu thì không có cách nào rút khác nhau.",
      "Hộp trống có thuần theo công thức không?",
      "Không xác định được tỷ lệ khi mẫu số bằng 0. Đề yêu cầu nút khác rỗng."
    ],
    "5.4": [
      "Một lá chứa riêng một bản ghi có thể nhớ lỗi nhập liệu. Gộp lại có thể tăng lỗi học nhưng giảm lỗi trên mẫu mới.",
      "Cắt tới chỉ còn gốc?",
      "Có thể thiếu khớp vì mọi người cùng nhận một dự báo."
    ],
    "5.5": [
      "Với lá 1, 1, 7, chọn 1 cho tổng lỗi bình phương 36. Chọn trung bình 3 chỉ còn 4 + 4 + 16 = 24.",
      "Thay 7 bằng 10?",
      "Trung bình mới là 12/3 = 4, trong khi trung vị vẫn bằng 1."
    ],
    "5.6": [
      "Cây chuẩn đưa mọi giá trị vượt ngưỡng cuối vào cùng một lá. Dù x tăng xa hơn, dự báo lá vẫn cố định.",
      "Lá ngoài cùng có y = 8 và 12, đoán cho x gấp đôi ngưỡng?",
      "Vẫn là trung bình 10 nếu đường đi không đổi."
    ],
    "5.7": [
      "ID3 gốc so độ giảm entropy của nhãn. Với cha 1 bit, hai thuộc tính còn lại 0,8 và 0,3, gain là 0,2 và 0,7.",
      "Thuộc tính thứ hai có ba giá trị được không?",
      "Có. ID3 có thể tạo ba nhánh và chọn nó vì gain 0,7 lớn hơn."
    ],
    "5.8": [
      "Mã sinh viên riêng cho từng dòng tạo toàn lá một người, entropy sau chia bằng 0, dù không giúp dự đoán sinh viên mới.",
      "Mã có gain cao có chắc hữu ích?",
      "Không. Hãy thử trên mã mới chưa xuất hiện khi học."
    ],
    "5.9": [
      "Chữ R trong Classification and Regression Trees là hồi quy. Tạo hai lá dự đoán giá trung bình là phản ví dụ trực tiếp cho C.",
      "Cắt tại x = 4 với đích số có còn là cây nhị phân?",
      "Có. Hai nhánh x ≤ 4 và x > 4, mỗi lá trả một số."
    ],
    "5.10": [
      "Giá 1, 3, 9, 11 có trung bình 6 và phương sai (25+9+9+25)/4 = 17. Tách đôi còn 1 tại mỗi nhánh, giảm 16.",
      "Đổi mọi giá thêm 5 thì sao?",
      "Trung bình cũng tăng 5, các độ lệch giữ nguyên nên mức giảm vẫn là 16."
    ],
    "5.11": [
      "Một lớp có xác suất 1 nên −1 × log₂ 1 = 0. Lớp vắng dùng giới hạn 0 log 0 bằng 0.",
      "Nếu cả hai lớp đều có 5 mẫu thì sao?",
      "Mỗi lớp đóng góp 0,5 bit, tổng 1 bit."
    ],
    "5.12": [
      "Nút thuần không còn bất định. Nếu vẫn lẫn nhãn nhưng đã hết thuộc tính, ID3 gốc cũng không còn câu hỏi để chia.",
      "Còn 3 Có và 2 Không mà hết thuộc tính?",
      "Tạo lá dự đoán Có theo đa số."
    ],
    "5.13": [
      "Xét 8 mẫu, gồm 4 Có và 4 Không. Trước khi chia, hai nhãn ngang nhau nên entropy bằng 1 bit. Hỏi màu, ta nhận được ba nhánh như bảng dưới. Chỉ nhánh xanh còn lẫn hai nhãn. Gặp màu xanh trong 6 trên 8 lần, ta còn trung bình 6/8 × 1 = 0,75 bit. Câu hỏi đã giúp giảm 1 − 0,75 = 0,25 bit.",
      "Nếu nhánh xanh còn 2 Có và 2 Không, hai nhánh đỏ và vàng mỗi nhánh vẫn có một mẫu như cũ, Gain bằng bao nhiêu?",
      "Cha có 3 Có và 3 Không, entropy vẫn là 1 bit. Nhánh xanh chiếm 4/6 và có entropy 1 bit. Đỏ, vàng thuần. Mức giảm là 1 − 4/6 = 1/3 bit."
    ],
    "5.14": [
      "Từ 6 và 4 chia 10 được 0,6 và 0,4. Tính −0,6 log₂ 0,6 − 0,4 log₂ 0,4 ≈ 0,4422 + 0,5288.",
      "Đổi thành 12 Có và 8 Không?",
      "Cùng tỷ lệ nên vẫn khoảng 0,971 bit."
    ],
    "5.15": [
      "Nếu ghi tuổi theo ngày, hàng trăm người có thể mang hàng trăm giá trị khác nhau. Dùng mỗi tuổi làm tên một nhánh sẽ để lại ít người trong mỗi nhóm. Với ID3 gốc, có thể chia tuổi thành vài khoảng trước khi dựng cây.",
      "Gom tuổi dưới 18 và từ 18 trở lên gọi là gì?",
      "Rời rạc hóa. Chuẩn hóa thang đo không tạo hai nhóm đó."
    ],
    "5.16": [
      "Tính xác suất trùng màu trước. 9/16 + 1/16 = 10/16. Phần bù 6/16 cho 0,375.",
      "Nếu cân bằng 2 và 2?",
      "1 − 1/4 − 1/4 = 0,5, cao hơn vì nhãn khó đoán hơn."
    ],
    "5.17": [
      "Giả sử 2 mẫu A ở trái, 2 A và 4 B ở phải. Cha cân bằng có Gini 0,5. Sau chia còn 2/8 × 0 + 6/8 × 4/9 = 1/3.",
      "Hai nhánh cùng tỷ lệ với cha?",
      "Trung bình vẫn 0,5 nên phép chia không cải thiện."
    ],
    "5.18": [
      "Ba cách phân đôi không tính đổi bên là X với YZ, Y với XZ và Z với XY. Mỗi lần chỉ tạo hai con.",
      "Với 4 hạng mục có bao nhiêu cách phân đôi?",
      "Có 16 tập con, bỏ rỗng và toàn bộ còn 14. Mỗi cặp bị đếm hai lần nên còn 7."
    ],
    "5.19": [
      "Chỉ dùng các giá trị đã tới lá đó. Với 2, 2, 8, trung bình 4 làm tổng độ lệch có dấu bằng 0.",
      "Nếu thêm một mẫu 8 vào lá?",
      "Tổng 20 chia 4 cho dự đoán 5."
    ],
    "5.20": [
      "Với cùng phương sai cha, muốn phần giảm lớn phải làm trung bình có trọng số của phương sai con nhỏ nhất. B diễn tả xu hướng, vẫn phải xét kích thước nhánh.",
      "Hai nhánh đều có phương sai 0 thì sao?",
      "Không còn sai số trong từng lá, nên giảm được toàn bộ phương sai cha."
    ]
  },
  "notes": {
    "5.1": {
      "A": "Chỉ bằng $0$ khi hộp bi **thuần $100\\%$ một màu** ($100\\% / 0\\%$). Ở đây vẫn còn $30\\%$ lớp kia nên vẫn có độ hỗn loạn.",
      "B": "Một bit ứng với hai khả năng ngang nhau, như 5 bi xanh và 5 đỏ. Ở tỷ lệ 7 và 3 đã có một màu dễ đoán hơn.",
      "D": "Thử tỷ lệ 9 và 1. Entropy khoảng 0,469 bit, mới gần nửa bit. Với 7 và 3, riêng lớp thiểu số đã đóng góp khoảng 0,521 bit."
    },
    "5.3": {
      "B": "Với hai lớp ngang nhau, hai lượt rút khác màu có xác suất 1/2. Đây là Gini lớn nhất khi chỉ có hai lớp.",
      "C": "Ví dụ có 3 mẫu thuộc 3 lớp khác nhau (1 Đỏ, 1 Xanh, 1 Vàng) $\\implies G = 1 - 3(1/3)^2 = 2/3 \\approx 0{,}667 \\ne 0$.",
      "D": "Không có mẫu nào ($N = 0$) thì phép chia $p_k = n_k / 0$ **không xác định**, không tính được Gini."
    },
    "5.4": {
      "A": "Hậu cắt tỉa (Post-pruning) còn phải dựng xong cả cây lớn rồi mới chạy thêm một bước duyệt cắt ngược lại, nên không nhằm tăng tốc huấn luyện.",
      "C": "Thay một nút có hai lá con bằng một lá dự báo theo đa số. Ta đếm được ít hơn một lá sau lần cắt này.",
      "D": "Việc một vài thuộc tính bị bỏ bớt chỉ là *hệ quả phụ* có thể xảy ra sau khi cắt cành, không phải mục tiêu chính."
    },
    "5.5": {
      "A": "Dùng cho **Cây phân loại** (bầu chọn nhãn lớp chiếm đa số phiếu), không dùng cho số thực liên tục.",
      "D": "Chọn số lớn nhất sẽ gây sai số rất lớn cho các mẫu giá thấp trong cùng lá.",
      "B": "Với 1, 1, 7, trung vị 1 cho tổng trị tuyệt đối 6, tốt hơn 8 ở trung bình 3. Đổi sang bình phương thì thứ tự đảo lại."
    },
    "5.6": {
      "A": "Ghép nhiều nhát cắt song song trục tạo ra các ranh giới bậc thang xấp xỉ rất tốt các miền phi tuyến (giải được cả bài toán XOR).",
      "B": "Khi thiếu diện tích, một cây có thể dùng câu hỏi dự phòng về số phòng nếu câu hỏi ấy thường chia khách giống cách chia theo diện tích. Khả năng xử lý ô trống phụ thuộc cách dựng và dùng cây.",
      "D": "Chỉ cần một nút có hai lá dự báo 2 tỷ và 5 tỷ theo diện tích là đã có ví dụ cây hồi quy."
    },
    "5.7": {
      "A": "Hỏi thời tiết và nhận ba giá trị nắng, mưa, râm. ID3 có thể tạo ngay ba nhánh. CART đặt câu hỏi có hai ngả ở từng nút.",
      "B": "Gini thường dùng trong CART phân loại. Với hai nhãn ngang nhau, Gini là 0,5 còn entropy là 1 bit. ID3 so độ giảm của đại lượng thứ hai.",
      "C": "ID3 gốc chỉ chia được thuộc tính rời rạc. Gặp số liên tục bắt buộc phải rời rạc hóa (chia khoảng) trước."
    },
    "5.8": {
      "C": "Cây quyết định **không cần chuẩn hóa dữ liệu** (vì chỉ đếm tần suất và so sánh thứ tự).",
      "D": "ID3 gốc chỉ áp dụng cho **phân loại**, không làm được hồi quy.",
      "A": "Chia theo màu có ba giá trị đỏ, vàng, xanh có thể tạo ba nhánh ngay. Vấn đề của ID3 là dễ thích thuộc tính có quá nhiều nhánh."
    },
    "5.12": {
      "B": "`max_depth = 3` chỉ là ngưỡng tiền cắt tỉa *tùy chọn* do người dùng cài thêm, không phải luật mặc định của ID3.",
      "C": "Nếu chia làm entropy giảm từ 1 xuống 0,6 bit thì còn lợi ích 0,4 bit. Gain dương tự nó chưa phải lý do dừng. Quy tắc giới hạn độ sâu có thể ngăn một phép chia vẫn có lợi trên tập học.",
      "D": "Bốn mẫu cũng có thể cần chia. Ví dụ hai đỏ đều Có và hai xanh đều Không. Hỏi màu làm mất hết bất định."
    },
    "5.2": {
      "A": "Giữ cùng nút cha, gain càng lớn thì sau câu hỏi còn càng ít bất định về nhãn trên tập học. Điều đó chưa bảo đảm đúng trên người mới, nhất là khi chia theo mã riêng.",
      "D": "Chia 4 Có và 4 Không thành hai nhánh mỗi nhánh 2 Có và 2 Không. Trước và sau đều 1 bit nên mức giảm đúng bằng 0."
    },
    "5.9": {
      "A": "Một câu hỏi x ≤ 4 tạo hai hướng Có và Không. Với thuộc tính hạng mục, ta cũng có thể hỏi giá trị có thuộc một nhóm hay không.",
      "B": "Ở nút gồm 3 A và 1 B, có thể tính 1 − (3/4)² − (1/4)² để chọn chỗ chia. CART phân loại cũng có biến thể dùng tiêu chí khác.",
      "D": "Sắp các giá trị khác nhau 1, 3, 9 cho hai ứng viên giữa chúng là 2 và 6. Chia ở đâu trong cùng khoảng cũng cho cùng hai nhóm trên tập học."
    },
    "5.10": {
      "A": "Information Gain theo entropy nhãn thường gặp ở phân loại. Nếu mã hóa 1 và 100 thành hai nhãn, ta mất thông tin khoảng chênh 99.",
      "B": "Hai giá 1, 2 và hai giá 1, 100 cùng có hai giá trị khác nhau. Đếm nhãn theo Gini cho cùng kết quả dù độ phân tán giá rất khác.",
      "D": "Đổi đơn vị từ tỷ sang triệu không đổi tỷ lệ từng nhãn, nhưng lỗi bình phương tăng một triệu lần. Đề đang tối ưu độ lệch số."
    },
    "5.11": {
      "A": "Muốn được 1 bit với hai lớp cần tỷ lệ 1/2 và 1/2. Ở đây đã biết chắc nhãn ngay trước khi rút.",
      "C": "Nửa bit vẫn mô tả một mức bất định. Nếu rút viên nào cũng cùng màu thì không còn bất định để đo.",
      "D": "Không tính log 0 riêng rẽ. Bỏ qua số hạng lớp vắng theo quy ước giới hạn và tính lớp có xác suất 1."
    },
    "5.13": {
      "A": "Giả sử hai con có entropy 1 và 0. Tổng bằng 1 dù con đầu chỉ chiếm 1% hay 99%. Muốn biết mức giảm cần cả trọng số và entropy cha.",
      "C": "Một thuộc tính biến thiên nhiều vẫn có thể chẳng giúp đoán nhãn. Thuộc tính cân bằng nhưng độc lập với nhãn cho gain bằng 0.",
      "D": "Accuracy đếm quyết định đúng sau khi gán nhãn. Gain đo biến đổi độ bất định trước cả bước quyết định."
    },
    "5.14": {
      "A": "Làm tròn đến số nguyên có thể ra 1. Khi đáp án cho hai chữ số thập phân, 0,97 sát kết quả hơn.",
      "C": "Đổi thành 7 Có và 3 Không mới cho khoảng 0,881 bit. 6 và 4 gần cân bằng hơn nên entropy cao hơn.",
      "D": "Tỷ lệ khoảng 89% và 11% mới cho khoảng 0,5 bit. Độ lệch 60% và 40% nhỏ hơn nhiều."
    },
    "5.15": {
      "A": "Biến thời tiết có ba hạng mục có thể rẽ thành ba nhánh trong ID3 gốc.",
      "C": "Nếu ngay câu hỏi đầu chia thành các nhóm thuần, cây chỉ sâu một mức.",
      "D": "Đưa tuổi từ năm về đoạn 0 đến 1 vẫn có rất nhiều giá trị. Cần nhóm khoảng tuổi hoặc dùng thuật toán biết chọn ngưỡng."
    },
    "5.16": {
      "B": "Gini 0,5 ứng với 2 A và 2 B. Ở đây rút được A dễ hơn nên mức lẫn lộn nhỏ hơn.",
      "C": "1/4 chỉ là tỷ lệ của B. Để đếm hai lần khác màu còn phải tính xác suất của A và xét cả hai thứ tự.",
      "D": "Rút A rồi B có xác suất 3/16 dương nên biến cố khác màu không thể có xác suất 0."
    },
    "5.17": {
      "A": "Nếu Gini cha 0,5 mà trung bình con 0,6 thì mức giảm là −0,1. Với chia đúng trên cùng tập, đây còn là dấu hiệu nên kiểm lại phép tính.",
      "C": "Chia đều mà hai con vẫn đều 50% A, 50% B thì không giảm chút bất định nào.",
      "D": "Với hai lớp, Gini 0,5 là mức lẫn cao nhất. Nếu cả hai con cùng đạt 0,5 thì nút cha cũng cân bằng, mức giảm bằng 0. Với nhiều lớp hơn, cần biết thêm Gini cha. Riêng hai số 0,5 chưa đủ kết luận."
    },
    "5.18": {
      "A": "Ba nhánh là cách có thể gặp trong ID3. CART cần một câu hỏi có hai kết quả tại mỗi nút.",
      "B": "Thử riêng “có phải X” sẽ bỏ lỡ trường hợp tách Y cho hai nhóm thuần hơn. Với ba hạng mục cần so đủ các cách.",
      "D": "Ở dạng thuật toán, xét tập con được ngay. Một số thư viện yêu cầu mã hóa cột trước khi huấn luyện."
    },
    "5.19": {
      "A": "Với 2, 2, 8, giá trị 2 hay gặp nhất nhưng sai số bình phương là 36. Dự báo 4 chỉ mất 24.",
      "B": "Trung vị của 2, 2, 8 là 2. Nó làm nhỏ tổng trị tuyệt đối, một tiêu chí khác.",
      "D": "Nếu luôn đoán 8 cho ba số 2, 2, 8, hai sai số −6 góp đến 72."
    },
    "5.20": {
      "A": "Cha có phương sai 10, hai con đều 9 thì chỉ giảm 1. Nếu hai con đều 2 thì giảm được 8.",
      "C": "Phần sau lớn hơn phần trước sẽ cho hiệu âm. Đó không phải hướng cần tối ưu.",
      "D": "Nếu lá thuần chỉ có một mẫu trong 100, lá còn lại vẫn có trọng số 99/100. Ví dụ phương sai lá đó là 10 thì sau chia còn 9,9. Hai lá cùng có phương sai 6 sẽ cho mức giảm lớn hơn từ cùng nút cha."
    }
  },
  "viva": {
    "entropy": [
      "Ghi 0,65 và 0,94 cho cùng hộp 9 bi xanh, 5 đỏ có mâu thuẫn không?",
      "Hãy hỏi đơn vị. Dùng ln được khoảng 0,6518 nat. Chia cho ln 2 ≈ 0,6931 được 0,9403 bit. Không trừ entropy tính bằng bit với entropy tính bằng nat."
    ],
    "gain": [
      "Cột mã khách hàng cho từng nhánh thuần. Vì sao chưa nên chọn?",
      "Mỗi mã có một mẫu nên entropy con bằng 0 ngay cả khi mã không liên quan đến nhãn. Với khách chưa gặp, nhánh cũ không giúp dự đoán. Hãy kiểm tra khả năng áp dụng quy tắc cho khách mới."
    ],
    "dung-cay": [
      "Trong ví dụ mua máy tính, biết khách trẻ đã đủ dự đoán chưa?",
      "Với nhánh trẻ của bảng 14 mẫu, còn cả hai lớp. Hỏi tiếp có phải sinh viên không. Hai sinh viên mua và ba người còn lại không mua, nên sau câu hỏi này mỗi lá thuần trên bảng học."
    ],
    "cart": [
      "Với X, Y, Z, vì sao chỉ có ba cách chia nhị phân không rỗng?",
      "Mỗi giá trị có hai phía, tạo 2³ = 8 phép gán. Bỏ hai cách để trống một phía, còn 6. Đổi trái và phải cho cùng phép chia nên chia 2, còn 3."
    ],
    "phuong-sai": [
      "Cắt sát một điểm để tạo lá có phương sai 0 có chắc tốt?",
      "Còn phải cân theo số mẫu. Một lá 1 mẫu có phương sai 0, lá 9 mẫu có phương sai 10, tổng có trọng số là 9. Hai lá đều có phương sai 6 tốt hơn."
    ]
  },
  "python": {
    "5.22": "`split()` tách từng dòng thành các ô. `r[-1]` là nhãn ở cuối hàng. Với `col` bằng 0, đọc ô đầu là tuổi, theo nhánh tương ứng rồi lặp lại đến lá. `assert all` kiểm đủ 14 dòng cũ. Hãy thử một giá trị chưa có nhánh và xem nhãn dự phòng.",
    "5.23": "Mỗi hình từ `plot_tree` là một cây. Bắt đầu ở nút trên cùng. So đúng cột và ngưỡng, điều kiện đúng đi trái. `None` ở đầu dòng kết quả nghĩa là chưa đặt giới hạn độ sâu. Điểm học 1 vẫn có thể đi cùng điểm kiểm tra dưới 1.",
    "5.24": "`linspace` tạo 50 hoành độ cách đều. `[:, None]` biến dãy đó thành bảng một cột. Mỗi đoạn ngang trên hình là các điểm đi đến cùng lá. So ba dòng RMSE trên cùng tập kiểm tra. Số nhỏ hơn tương ứng dự đoán gần giá trị thật hơn theo thước đo này.",
    "5.25": "`DataFrame` là bảng, mỗi dòng ứng với một khách giả lập. Mã tạo thư mục tạm rồi ghi và đọc CSV. Tìm tên cột đích trước khi xem cây để tránh dùng chính kết quả làm đầu vào. Điểm quan trọng của một cột đo đóng góp trong cây đã học, không chứng minh quan hệ nhân quả."
  },
  "checks": {
    "5.1": [
      "Đổi tỷ lệ thành lượng bất định",
      [
        "Tỷ lệ p",
        "−log₂p",
        "−p log₂p"
      ],
      [
        [
          "0,7",
          "0,5146",
          "0,3602"
        ],
        [
          "0,3",
          "1,7370",
          "0,5211"
        ]
      ],
      "Cộng cột cuối được khoảng 0,8813 bit. Tính với ln thì được khoảng 0,6109 nat. Cùng một mức bất định nhưng hai đơn vị khác nhau."
    ],
    "5.2": [
      "So hai thuộc tính của cùng nút cha",
      [
        "Hỏi theo",
        "H trước",
        "H sau",
        "Gain"
      ],
      [
        [
          "X",
          "1",
          "0,25",
          "0,75"
        ],
        [
          "Y",
          "1",
          "0,80",
          "0,20"
        ]
      ],
      "Đơn vị là bit. Trừ theo chiều ngược sẽ ra số âm như B. Chọn mức giảm nhỏ nhất như C sẽ giữ lại 0,80 bit thay vì 0,25 bit."
    ],
    "5.14": [
      "Cộng hai phần entropy theo bit",
      [
        "Nhãn",
        "p",
        "−log₂p",
        "Tích"
      ],
      [
        [
          "Có",
          "0,6",
          "0,7370",
          "0,4422"
        ],
        [
          "Không",
          "0,4",
          "1,3219",
          "0,5288"
        ]
      ],
      "Hai phần cộng lại xấp xỉ 0,9710 bit. Kiểm tra bằng cách so với trường hợp 5 và 5 cho đúng 1 bit."
    ],
    "5.18": [
      "Các nhát cắt không trùng khi đổi bên",
      [
        "Cách",
        "Trái",
        "Phải"
      ],
      [
        [
          1,
          "X",
          "Y, Z"
        ],
        [
          2,
          "Y",
          "X, Z"
        ],
        [
          3,
          "Z",
          "X, Y"
        ]
      ],
      "Xét từng hàng như một ứng viên. Khi chọn xong chỉ giữ một hàng và hai nút con."
    ],
    "5.13": [
      "Đếm lại số mẫu ở ba nhánh ID3",
      [
        "Màu",
        "Có",
        "Không",
        "H (bit)"
      ],
      [
        [
          "Đỏ",
          1,
          0,
          0
        ],
        [
          "Vàng",
          0,
          1,
          0
        ],
        [
          "Xanh",
          3,
          3,
          1
        ]
      ],
      "Cộng dọc được 4 Có và 4 Không như ở nút cha. Cộng ngang hai cột nhãn được 1, 1 và 6 mẫu. Đó là lý do ba trọng số lần lượt là 1/8, 1/8 và 6/8."
    ],
    "5.17": [
      "Từ hai con trở lại nút cha",
      [
        "Nút",
        "A",
        "B",
        "Gini"
      ],
      [
        [
          "Cha",
          4,
          4,
          "1/2"
        ],
        [
          "Trái",
          2,
          0,
          "0"
        ],
        [
          "Phải",
          2,
          4,
          "4/9"
        ]
      ],
      "Ở bên phải có 6 mẫu. Tỷ lệ A bằng 1/3, B bằng 2/3. Gini là 1 − 1/9 − 4/9 = 4/9. Nhân với 6/8 được 1/3. Bên trái góp 0. Mức giảm là 1/2 − 1/3 = 1/6."
    ],
    "5.5": [
      "So ba dự báo cho cùng lá gồm 1, 1, 7",
      [
        "Dự báo",
        "Lệch tuyệt đối",
        "Tổng độ lệch",
        "Tổng bình phương"
      ],
      [
        [
          1,
          "0, 0, 6",
          6,
          36
        ],
        [
          3,
          "2, 2, 4",
          8,
          24
        ],
        [
          7,
          "6, 6, 0",
          12,
          72
        ]
      ],
      "Cột thứ ba cộng trực tiếp các độ lệch. Cột cuối bình phương từng số trước khi cộng. Đề yêu cầu chọn hàng nhỏ nhất ở cột cuối."
    ],
    "5.9": [
      "Một cây hai lá dự báo giá",
      [
        "Điều kiện",
        "Giá đã gặp",
        "Trung bình lá"
      ],
      [
        [
          "x ≤ 4",
          "2 và 4",
          3
        ],
        [
          "x > 4",
          "8 và 10",
          9
        ]
      ],
      "Đi theo đúng một nhánh. Hai hướng đi không giới hạn kiểu đầu ra, vì mỗi lá ở đây trả về một mức giá."
    ]
  },
  "solutions": {
    "5.1": {
      "reason": "Entropy đo mức khó đoán nhãn. Nếu rút ngẫu nhiên một mẫu, gặp lớp 30% bất ngờ hơn gặp lớp 70%, nhưng ít xảy ra hơn. Muốn lấy trung bình, phải nhân độ bất ngờ của từng lớp với chính tỷ lệ gặp lớp đó.",
      "work": "Với tỷ lệ p, độ bất ngờ theo bit là −log₂(p). Trong 10 lượt có 7 lần gặp lớp phổ biến và 3 lần gặp lớp hiếm, tổng là 7 × 0,5146 + 3 × 1,7370 ≈ 8,8132 bit. Chia 10 được khoảng 0,8813 bit mỗi lượt.",
      "cases": {
        "A": "Nếu chỉ có một lớp thì đoán trước được mọi nhãn. Ở đây cứ 10 mẫu vẫn có 3 mẫu khác lớp đa số, nên chưa thể chắc chắn.",
        "B": "Chuyển 2 mẫu từ nhóm 7 sang nhóm 3 sẽ cho 5 và 5. Khi đó cả hai kết quả đều có độ bất ngờ 1 bit.",
        "C": "Thử đổi chỗ tên hai lớp. Cả tỷ lệ và độ bất ngờ đi theo từng lớp nên kết quả tổng hợp vẫn bằng 0,88 bit.",
        "D": "Một mình lớp 30% đã đóng góp khoảng 0,5211 bit. Còn phải cộng phần dương của lớp 70%, nên nửa bit thiếu gần 0,4 bit."
      },
      "cues": {
        "A": "Entropy bằng 0 khi biết chắc nhãn trước khi rút. Ở đây vẫn có 30% khả năng gặp lớp ít hơn.",
        "B": "Một bit là mức cao nhất cho hai lớp. Với tỷ lệ 70/30, đoán lớp đông hơn đã có lợi thế so với chọn ngẫu nhiên đều.",
        "D": "30% là xác suất của một lớp. Muốn đo độ bất định theo bit còn phải tính độ bất ngờ của cả hai lớp bằng log cơ số 2."
      }
    },
    "5.2": {
      "reason": "Có **hai phát biểu sai**. B đảo chiều phép trừ, C đảo chiều chọn thuộc tính. Entropy đo độ khó đoán nhãn. Gain đo phần độ khó giảm đi sau khi chia. ID3 chọn câu hỏi giúp bớt nhiều nhất tại nút đang xét.",
      "work": "Cùng xuất phát từ 1 bit, hỏi X còn 0,25 bit nên thu được 1 − 0,25 = 0,75 bit. Hỏi Y còn 0,80 bit nên chỉ thu được 0,20 bit. Cách B cho X mức âm dù ta biết thêm thông tin. Cách C chọn Y dù Y để lại nhiều bất định hơn.",
      "cases": {
        "A": "Giới hạn của A nằm ở cụm “có ích”. Trên tập học, mã riêng của từng mẫu có thể cho gain cao vì mỗi nhánh chỉ còn một nhãn. Khi gặp mã mới, cây lại không có quy luật dự báo đáng tin.",
        "B": "Đổi thứ tự trong B sẽ được công thức đúng. Lấy entropy trước chia trừ trung bình entropy sau chia, trong đó mỗi nhánh mang trọng số bằng tỷ lệ mẫu đi vào nhánh ấy. Với X, cách viết của B cho −0,75 bit dù phép chia đã giảm bất định.",
        "C": "C cũng đáp ứng yêu cầu tìm lỗi. Từ “nhỏ nhất” chỉ hợp nếu ta so **entropy còn lại** giữa các phép chia của cùng nút cha. So gain thì phải chọn lớn nhất.",
        "D": "Thử hỏi một thuộc tính có cùng giá trị cho mọi mẫu. Biết câu trả lời không giúp đoán nhãn tốt hơn, nên giảm đúng 0 bit. Đây là tình huống hợp lệ."
      },
      "cues": {
        "A": "Đề yêu cầu tìm phát biểu sai. Với cùng nút cha, gain lớn hơn nghĩa là sau khi chia, trung bình ta còn ít phân vân về nhãn hơn. Vì vậy A đúng theo tiêu chí đang xét.",
        "D": "Nếu trước và sau khi hỏi một thuộc tính, ta vẫn khó đoán nhãn như nhau thì hiệu hai entropy đúng bằng 0. D mô tả một khả năng có thật nên không thỏa yêu cầu tìm lỗi."
      }
    },
    "5.3": {
      "reason": "Ở nút có mẫu, Gini đo mức độ lẫn nhãn. Rút một mẫu, trả lại rồi rút lần nữa. Nếu chỉ có một lớp, hai lần luôn cùng nhãn. Chỉ cần có hai lớp hiện diện, vẫn có cơ hội rút được hai nhãn khác nhau.",
      "work": "Cho 4 mẫu A. Tỷ lệ A bằng 1, nên Gini = 1 − 1² = 0. Đổi đúng một A thành B thì có 3/4 A và 1/4 B. Gini tăng thành 1 − 9/16 − 1/16 = 6/16. Một mẫu khác lớp đã đủ làm kết quả dương.",
      "cases": {
        "A": "Dù nút có 1 hay 1.000 mẫu, nếu mọi nhãn đều là A thì phép rút lần hai vẫn chắc chắn trùng nhãn lần đầu.",
        "B": "Với hai A và hai B, lần hai có tới một nửa khả năng khác lần đầu. Phân bố đều làm khó đoán nhất với số lớp cố định.",
        "C": "Hai mẫu thuộc hai lớp thỏa điều kiện số lượng của C nhưng có Gini 0,5. Cần đếm số mẫu ở từng lớp mới kết luận được.",
        "D": "Nút rỗng không cung cấp mẫu để rút. Một thuật toán có thể bỏ qua nhánh rỗng khi tính tổng có trọng số, điều ấy không biến nó thành nút thuần có mẫu."
      },
      "cues": {
        "B": "Nếu có hai lớp ngang nhau, sau khi rút một nhãn vẫn có tới một nửa khả năng rút trúng nhãn kia ở lần kế tiếp. Mức lẫn này chưa thể bằng 0.",
        "C": "Hai mẫu thuộc hai lớp khác nhau cho số mẫu bằng số lớp. Nhưng một lần rút vẫn có thể gặp một trong hai nhãn.",
        "D": "Đề đã giới hạn ở nút khác rỗng. Với 0 mẫu, ta thậm chí không thể chia số đếm từng lớp cho tổng số mẫu để tính tỷ lệ."
      }
    },
    "5.4": {
      "reason": "Cây càng sâu càng có thể tạo ra quy tắc riêng cho một vài ngoại lệ. Cắt tỉa thay cả nhánh bằng một lá đơn giản hơn khi phần phức tạp thêm không giúp dự đoán đủ tốt trên mẫu mới.",
      "work": "Giả sử một nút có 9 Có và 1 Không do ghi nhầm. Hỏi mã dòng có thể tách đúng bản ghi lỗi, đạt 10/10 khi học. Gộp thành lá Có chỉ đúng 9/10. Nếu 5 mẫu mới đều là Có và một mẫu đi vào nhánh ngoại lệ, cây cũ đúng 4/5, cây đã tỉa đúng 5/5.",
      "cases": {
        "A": "Giới hạn độ sâu ngay từ đầu có thể tiết kiệm thời gian dựng cây. Nếu tỉa sau khi đã dựng xong thì chi phí tạo nhánh đã phát sinh.",
        "B": "Phải kiểm tra trên dữ liệu riêng. Nếu nhóm ngoại lệ là một quy luật có thật thường lặp lại thì tỉa nó đi có thể làm kết quả xấu hơn.",
        "C": "Muốn tăng số lá, hãy tách một lá thành hai. Tỉa thực hiện chiều ngược lại, hai lá con trong ví dụ chỉ còn một lá.",
        "D": "Một thuộc tính dùng ở nhiều chỗ vẫn có thể còn lại sau khi tỉa. Muốn giới hạn các cột được phép dùng cần quy tắc chọn đặc trưng."
      },
      "cues": {
        "A": "Cắt tỉa sau khi dựng cây còn cần thời gian so sánh các nhánh. Lợi ích cần xét là dự báo trên trường hợp chưa gặp.",
        "C": "Thay một nhánh có nhiều lá bằng một lá chung làm số lá giảm. Ta bỏ bớt các quyết định quá chi tiết.",
        "D": "Sau khi bỏ một nhánh, thuộc tính trên nhánh ấy vẫn có thể được hỏi ở chỗ khác. Số cột ban đầu cũng không đổi."
      }
    },
    "5.5": {
      "reason": "Cả lá phải dùng **một dự báo chung**. Ví dụ lá có ba giá trị thật là 1, 1 và 7. Lệch 6 bị phạt 36, gấp bốn lần khi lệch 3. Chọn đúng hai số 1 chưa chắc có tổng phạt thấp nhất. Trung bình cộng cân bằng độ lệch ở hai phía và làm tổng bình phương nhỏ nhất.",
      "work": "Gọi dự đoán là c. Tổng phạt cho 1, 1, 7 là (1 − c)² + (1 − c)² + (7 − c)². Khai triển được 3c² − 18c + 51 = 24 + 3(c − 3)². Bình phương nhỏ nhất bằng 0 tại c = 3, đúng bằng (1 + 1 + 7)/3.",
      "cases": {
        "A": "Nếu 1 và 7 là tên hai lớp và mỗi lần đoán nhầm bị phạt một điểm, chọn nhãn 1 sẽ sai ít nhất. Ở đây khoảng cách từ 1 đến 7 làm thay đổi mức phạt.",
        "B": "Giữ c = 1 làm hai mẫu khớp hẳn, mẫu còn lại lệch 6. Tổng lệch tuyệt đối là 6, nhưng bình phương đã thành 36, lớn hơn 24.",
        "C": "Chọn 3 làm hai mẫu đầu mỗi mẫu lệch 2 và mẫu cuối lệch 4. Kiểm lại 4 + 4 + 16 = 24. Lá được phép dự đoán cả giá trị chưa từng xuất hiện.",
        "D": "Nếu muốn báo mức cao nhất từng thấy thì dùng 7. Dùng nó dự đoán chung khiến hai mẫu 1 chịu phạt 36 mỗi mẫu, tổng tới 72."
      },
      "cues": {
        "A": "Giá trị xuất hiện nhiều nhất giúp khớp đúng nhiều mẫu. Đề lại phạt theo bình phương khoảng cách nên một mẫu xa cũng có thể làm thay đổi lựa chọn.",
        "B": "Trung vị giúp giảm tổng độ lệch tuyệt đối. Khi bình phương từng độ lệch, một giá trị nằm xa sẽ có sức nặng lớn hơn.",
        "D": "Lấy số lớn nhất chỉ bảo đảm trúng mẫu cao nhất. Mỗi mẫu thấp hơn đều phải chịu phần phạt theo bình phương khoảng cách lên mức ấy."
      }
    },
    "5.6": {
      "reason": "Một lá chuẩn lưu một dự báo cố định. Khi đầu vào đã vượt mọi ngưỡng trên đường đi, tăng tiếp đầu vào đó cũng không tạo câu hỏi mới. Vì vậy cây khó kéo dài một xu hướng ra ngoài vùng đã học.",
      "work": "Giả sử x lớn nhất lúc học là 6. Lá ngoài cùng nhận mọi x > 4, có hai giá trị đích 8 và 12 nên dự báo 10. Dù cho x = 7 hay 70, kết quả vẫn là 10. Nếu quan hệ thật là y = 2x, hai giá trị đáng lẽ là 14 và 140.",
      "cases": {
        "A": "Hỏi x > 1 rồi x ≤ 3 sẽ nhận ra vùng ở giữa và tách khỏi cả hai phía. Nhiều nhát cắt còn tạo được ranh giới bậc thang trong mặt phẳng.",
        "B": "Có cách xử lý dữ liệu thiếu bằng phép chia dự phòng hoặc gán hướng đi. Cần kiểm tra phiên bản cụ thể trước khi kết luận nó hỗ trợ cách nào.",
        "C": "Cây vẫn trả lời cho x = 70. Điểm yếu là dự báo bị giữ ở mức của lá. Muốn dự báo tiếp theo xu hướng, có thể dùng mô hình tuyến tính trong lá.",
        "D": "Chính việc dự đoán trung bình 10 cho một đại lượng số là hồi quy. Phân loại sẽ trả nhãn hoặc tỷ lệ lớp ở lá."
      },
      "cues": {
        "A": "Nhiều câu hỏi nối tiếp nhau tạo được một ranh giới có góc gấp. Cây không bị giới hạn ở một đường thẳng duy nhất.",
        "B": "Chữ “không thể” bao trùm cả những cây có quy tắc riêng khi thiếu giá trị, chẳng hạn dùng một câu hỏi khác thay thế.",
        "D": "Lá có thể lưu một giá trị trung bình. Vấn đề là dự báo trong lá ấy có thay đổi khi đầu vào tiếp tục tăng vượt vùng từng học hay không."
      }
    },
    "5.7": {
      "reason": "ID3 gốc đặt từng câu hỏi về thuộc tính rời rạc rồi xem câu nào giúp đoán nhãn dễ hơn nhiều nhất. Thước đo là Information Gain, tức entropy nhãn trước chia trừ entropy trung bình còn lại.",
      "work": "Cha có entropy 1 bit. Hỏi thời tiết còn 0,8 bit, hỏi loại vé còn 0,3 bit. Mức giảm lần lượt là 0,2 và 0,7 bit. Chọn loại vé vì giảm nhiều hơn 0,5 bit, dù chưa chắc phân loại đúng hết.",
      "cases": {
        "A": "Khi thuộc tính chỉ có Có và Không thì nút đó chia hai nhánh. Nếu có ba loại vé thì ID3 có thể tạo ba nhánh, nên từ “luôn” sai.",
        "B": "Cùng tỷ lệ nhãn 1/2 và 1/2 cho Gini 0,5 nhưng entropy 1 bit. Nếu đề hỏi CART phân loại thì Gini là tiêu chí thường gặp.",
        "C": "Với nhiệt độ liên tục, có thể tạo các nhóm lạnh, vừa và nóng trước. Tự tìm ngưỡng trên số thực đòi hỏi một cách xử lý mở rộng.",
        "D": "Tại cùng nút cha, số bị trừ ban đầu cố định. Vì thế chọn gain lớn nhất cũng chính là chọn phần bất định còn lại nhỏ nhất."
      },
      "cues": {
        "A": "Một thuộc tính có ba hạng mục khác nhau có thể tạo ba nhánh ngay tại một nút ID3. Không có yêu cầu mọi phép chia đều làm đôi.",
        "B": "Gini cũng đo độ lẫn nhãn nên dễ nhầm. ID3 gốc đánh giá phần giảm của đại lượng có logarit là entropy.",
        "C": "Với dữ liệu số, ta còn phải quyết định những giá trị nào nên nằm chung khoảng. ID3 gốc nhận sẵn các hạng mục để tách nhánh."
      }
    },
    "5.8": {
      "reason": "Thuộc tính có nhiều giá trị khác nhau có thể chia dữ liệu thành rất nhiều nhóm nhỏ. Một nhóm chỉ có một người luôn thuần nhãn, kể cả khi câu hỏi dùng để tách nhóm hoàn toàn vô ích cho người mới.",
      "work": "Có 4 sinh viên, 2 đỗ và 2 trượt. Entropy ban đầu là 1 bit. Chia theo bốn mã riêng, mỗi nhánh có đúng một nhãn nên còn 0 bit. Gain bằng 1 bit, mức cao nhất có thể. Mã thứ năm chưa từng thấy lại không có nhánh riêng để tra.",
      "cases": {
        "A": "Chính khả năng tạo bốn nhánh cho bốn mã đã làm phát sinh ví dụ này. Giới hạn mỗi nút ở hai nhánh là đặc trưng của CART.",
        "B": "Từ “thiên về” diễn tả một nguy cơ. Nếu một cột ít giá trị cũng chia hoàn toàn đúng thì nó có thể đạt gain bằng mã, nên nhiều giá trị không bảo đảm luôn thắng.",
        "C": "Đổi mã 100, 200, 300, 400 thành 1, 2, 3, 4 vẫn tạo bốn nhóm giống hệt. Co thang số không khắc phục được việc mỗi người một nhóm.",
        "D": "Đỗ và trượt là hai nhãn phân loại. Nếu cần dự báo điểm số liên tục bằng giá trị trung bình ở lá thì chuyển sang cây hồi quy."
      },
      "cues": {
        "A": "ID3 có thể tạo một nhánh cho mỗi giá trị. Chính khả năng chia thành quá nhiều nhánh nhỏ mới có thể khiến nó đánh giá nhầm một thuộc tính.",
        "C": "Đổi tên các hạng mục từ chữ sang số không thay đổi số mẫu thuộc từng lớp ở mỗi nhánh. Gain dùng các số đếm đó.",
        "D": "ID3 gốc đếm nhãn lớp để tính entropy. Chỉ cần ví dụ cây dự báo Có hoặc Không là đã bác bỏ chữ “chỉ”."
      }
    },
    "5.9": {
      "reason": "CART là cây **phân loại và hồi quy**. Chỉ cần dựng được một cây CART có lá trả số là đủ bác bỏ C. Đề yêu cầu tìm phát biểu sai nên chọn chính câu phủ nhận khả năng hồi quy.",
      "work": "Sắp x thành 1, 3, 5, 7 với giá tương ứng 2, 4, 8, 10. Cắt tại 4 tạo hai nhánh. Nhánh trái dự đoán (2 + 4)/2 = 3, nhánh phải dự đoán (8 + 10)/2 = 9. Dữ liệu mới x = 6 nhận giá 9. Đây là một dự báo số.",
      "cases": {
        "A": "Câu hỏi “x ≤ 4 hay không?” luôn có hai hướng. Lá trả số hay trả tên lớp đều không thay đổi số hướng của phép chia.",
        "B": "Với nhãn phân loại, Gini đo mức lẫn giữa các lớp. Khi thay nhãn bằng giá như trong ví dụ, ta chuyển sang xét sai số của dự báo số.",
        "C": "Muốn sửa C, hãy nói CART có thể hồi quy bằng cách chọn phép chia làm giảm tổng bình phương sai số và dự đoán trung bình trong từng lá.",
        "D": "Với dãy trên, các ngưỡng 2, 4 và 6 đại diện cho ba cách tách khác nhau. Một ngưỡng khác nằm giữa 3 và 5 vẫn cho cùng hai nhóm trên tập học."
      },
      "cues": {
        "A": "Mỗi câu hỏi chia ở CART đưa mẫu sang đúng một trong hai phía. A mô tả đúng cách chia, trong khi đề yêu cầu tìm phát biểu sai.",
        "B": "Gini là tiêu chí CART có thể dùng để phân lớp. Đây là một phát biểu đúng, còn đề yêu cầu tìm câu sai.",
        "D": "Xếp các giá trị theo thứ tự cho biết chỗ nào có thể đặt ngưỡng để đổi nhóm mẫu. D mô tả đúng một bước khi tìm ngưỡng, nên không chọn D."
      }
    },
    "5.10": {
      "reason": "Một lá dự báo trung bình của nó. Phương sai trong lá chính là trung bình bình phương khoảng cách tới mức dự báo đó. Muốn giảm lỗi sau khi tách lá, hãy chọn cách chia làm giảm nhiều nhất phương sai trung bình có trọng số.",
      "work": "Với 1, 3, 9, 11, dự báo chung là 6. Tổng bình phương lỗi bằng 25 + 9 + 9 + 25 = 68. Tách thành (1,3) và (9,11) thì dự báo là 2 và 10. Mỗi mẫu chỉ lệch 1, tổng lỗi còn 4. Chia cho 4 mẫu, lỗi trung bình từ 17 xuống 1, giảm 16.",
      "cases": {
        "A": "Gain tính bằng entropy lớp phù hợp khi mục tiêu là phân biệt nhãn. Giá 9 gần 11 hơn 1, thông tin khoảng cách đó sẽ mất nếu chỉ đếm tên nhãn.",
        "B": "Gini của hai giá trị khác biệt xuất hiện ngang nhau luôn bằng 0,5 khi coi chúng là hai lớp, dù khoảng cách giữa chúng là 2 hay 200.",
        "C": "Giảm tổng lỗi được 64 và giảm phương sai được 16. Hai cách xếp hạng trùng nhau vì mọi cách chia ở nút này đều có cùng 4 mẫu.",
        "D": "Nếu coi mỗi giá là một nhãn thì ghép (1,11) hay (1,3) đều cho hai nhãn ngang nhau. Trong hồi quy, ghép 1 với 11 lại chịu lỗi lớn hơn nhiều."
      },
      "cues": {
        "A": "Information Gain trong ID3 đo bất định của nhãn lớp. Với đích số, ta còn cần biết hai giá trị thực cách nhau bao xa.",
        "B": "Gini chỉ phân biệt trùng và khác nhãn. Hai cặp giá trị (1,2) và (1,100) đều có hai giá trị khác nhau nhưng gây lỗi hồi quy rất khác.",
        "D": "Nếu chỉ xem mỗi giá trị đích như một tên lớp để tính entropy, ta mất đơn vị đo và không còn thấy mức lệch quanh trung bình."
      }
    },
    "5.11": {
      "reason": "Entropy đo lượng bất định về nhãn trước khi nhìn mẫu. Khi mọi mẫu cùng mang một nhãn, chỉ cần biết mình đang ở nút này là đoán chắc nhãn. Không cần hỏi thêm câu nào để phân biệt.",
      "work": "Giả sử có 10 mẫu đều là Có. Xác suất Có bằng 10/10 = 1. Vì 2⁰ = 1 nên log₂(1) = 0. Phần đóng góp của Có là −1 × 0 = 0. Nhãn Không vắng mặt nên không đóng góp gì vào trung bình.",
      "cases": {
        "A": "Một câu hỏi có hai kết quả ngang nhau mang 1 bit bất định. Ở đây chỉ một kết quả có thể xuất hiện, dù tên nhãn là Có hoặc Không.",
        "B": "Thêm 90 mẫu Có vào 10 mẫu trên làm số mẫu tăng gấp mười nhưng tỷ lệ Có vẫn bằng 1. Entropy vẫn bằng 0.",
        "C": "Khi còn một nhóm thiểu số, chẳng hạn 11 mẫu Không trong 100 mẫu, entropy mới xấp xỉ 0,5 bit. Một lớp duy nhất không có nhóm thiểu số.",
        "D": "Tập rỗng mới khiến tỷ lệ không xác định. Nút thuần có mẫu, nên tính được tỷ lệ. Ta bỏ qua lớp xác suất 0 vì tích −p log₂p tiến tới 0 khi p giảm về 0."
      },
      "cues": {
        "A": "Một bit diễn tả hai khả năng ngang nhau. Ở nút này, rút bao nhiêu lần ta cũng chỉ gặp cùng một nhãn.",
        "C": "Kết quả dương đòi hỏi còn bất định. Ở đây chỉ có một xác suất khác 0, nó bằng 1 và log₂(1) bằng 0.",
        "D": "Khó khăn chỉ nằm ở hạng của lớp vắng mặt. Theo quy ước entropy, khi p tiến về 0 thì −p log₂p cũng tiến về 0."
      }
    },
    "5.12": {
      "reason": "Muốn tách tiếp cần cả lý do để tách lẫn thuộc tính để hỏi. Nút đã thuần thì không cần phân biệt nhãn. Khi hết thuộc tính mà nhãn còn lẫn, thuật toán không còn câu hỏi mới để tách.",
      "work": "Xét 3 Có và 2 Không, chỉ còn thuộc tính màu. Nếu cả 3 Có đều đỏ và cả 2 Không đều xanh, hỏi màu xong được hai lá thuần. Nếu cả 5 cùng đỏ, sau khi dùng hết thuộc tính vẫn còn 3 Có và 2 Không. Lá đó dự báo Có theo đa số.",
      "cases": {
        "A": "Hai điều kiện nối bằng “hoặc”. Chỉ cần một điều kiện xảy ra là đủ. Nút có một lớp vẫn dừng dù còn tới mười thuộc tính.",
        "B": "Độ sâu 3 chỉ là giới hạn khi người thiết kế chủ động đặt. Ví dụ tách theo màu có thể dừng ngay ở độ sâu 1.",
        "C": "Gain dương cho biết còn một phép chia làm giảm bất định. Nếu vẫn còn thuộc tính và nhãn chưa thuần, đó là lý do để tiếp tục.",
        "D": "Nếu cài ngưỡng số mẫu tối thiểu là 100 thì cây có thể dừng sớm. Quy tắc gốc vẫn cho phép tách 5 mẫu trong ví dụ."
      },
      "cues": {
        "B": "Độ sâu chỉ đếm số lần đã hỏi. Chừng ấy chưa cho biết các mẫu ở nút còn khác nhãn hay còn thuộc tính để hỏi hay không.",
        "C": "Nếu gain dương thì câu hỏi tương ứng vẫn giúp giảm bất định. Vì sao lại dừng khi vẫn còn cách phân biệt nhãn tốt hơn?",
        "D": "Ít hơn 100 mẫu vẫn có thể gồm hai lớp được tách chính xác bằng một câu hỏi. ID3 gốc không bắt buộc dừng ở số lượng này."
      }
    },
    "5.13": {
      "reason": "Gain(S,A) hỏi **biết giá trị A giúp giảm bao nhiêu bất định về nhãn trong tập S**. Sau khi hỏi A, mỗi mẫu chỉ đi vào một nhánh. Nhánh chứa nhiều mẫu ảnh hưởng nhiều hơn tới mức bất định còn lại.",
      "work": "Ban đầu có 4 Có, 4 Không nên entropy bằng 1 bit. Hỏi màu, đỏ và vàng mỗi nhánh giải quyết được một mẫu. Xanh có 3 Có, 3 Không nên vẫn còn 1 bit cho 6 mẫu. Bình quân còn (1 × 0 + 1 × 0 + 6 × 1)/8 = 0,75 bit. Ta đã bớt 1 − 0,75 = 0,25 bit.",
      "cases": {
        "A": "Cộng thẳng 0 + 0 + 1 bỏ qua số người đi mỗi nhánh. Kể cả lấy trung bình đều ba nhánh cũng sai vì xác suất đi vào xanh là 6/8, lớn hơn 1/3.",
        "B": "Thử tưởng tượng chia được cả tám mẫu vào những nhánh thuần. Khi ấy phần còn lại bằng 0, nên gain phải đạt trọn 1 bit của nút cha.",
        "C": "Nếu hỏi màu nào sẽ xuất hiện, ta xét tỷ lệ 1/8, 1/8, 6/8 của màu. Đề hỏi điều màu cho biết về nhãn Có hay Không nên phải đếm nhãn trong từng màu.",
        "D": "Dự đoán nhãn đa số mỗi nhánh cho đúng 1 + 1 + 3 = 5 mẫu, tức 62,5%. Kết quả ấy có đơn vị tỷ lệ đúng, còn mức giảm trong đề là 0,25 bit."
      },
      "cues": {
        "A": "Cộng thẳng khiến một nhánh có một mẫu nặng ngang với nhánh có cả trăm mẫu. Sau khi cân theo cỡ nhánh còn phải lấy mức ban đầu trừ đi phần còn lại.",
        "C": "Biết các giá trị A xuất hiện đồng đều chưa cho biết A giúp phân biệt nhãn hay không. Cần xem nhãn đi kèm từng giá trị.",
        "D": "Đếm số dự đoán đúng cần một quy tắc ra nhãn. Gain vẫn tính được từ phân bố nhãn ngay cả khi chưa chọn nhãn dự báo cho mỗi nhánh."
      }
    },
    "5.14": {
      "reason": "Đổi số đếm thành tỷ lệ trước. Mỗi nhãn đóng góp bằng xác suất gặp nó nhân với độ bất ngờ khi gặp, đo bằng −log₂ của xác suất. Hai tỷ lệ 60% và 40% gần ngang nhau nên kết quả phải gần 1 bit.",
      "work": "Có 10 mẫu. Với Có, tính 6/10 = 0,6 rồi nhân 0,6 với 0,7370 được 0,4422. Với Không, tính 4/10 = 0,4 rồi nhân 0,4 với 1,3219 được 0,5288. Tổng bằng 0,9710 bit, gần 0,97 nhất.",
      "cases": {
        "A": "Lệch so với 1 khoảng 0,029 bit, còn lệch so với 0,97 chỉ 0,001 bit. Hãy giữ chữ số thập phân đến khi so xong.",
        "B": "Tỷ lệ Không nhỏ hơn nhưng độ bất ngờ lớn hơn. Vì vậy đóng góp 0,5288 lớn hơn 0,4422 vẫn hợp lý.",
        "C": "Chuyển thêm một Không thành Có mới được 7 và 3. Khi một nhãn dễ đoán hơn, entropy giảm xuống gần 0,88 bit.",
        "D": "Riêng phần của Không đã vượt 0,5 bit. Không thể bỏ qua 6 trường hợp Có khi tính mức trung bình."
      },
      "cues": {
        "A": "6 và 4 khá gần nhau nên entropy gần 1. Nhưng hai tỷ lệ chưa bằng nhau, và đề có một lựa chọn gần kết quả tính hơn.",
        "C": "Mức 0,88 bit ứng với hai lớp lệch nhau nhiều hơn. Hãy tính lại tỷ lệ từ 6 và 4 trên tổng 10 trước khi thay vào log.",
        "D": "Tỷ lệ lớp và số bit là hai đại lượng khác nhau. Với hai lớp gần cân bằng, độ khó đoán vẫn gần mức tối đa là 1 bit."
      }
    },
    "5.15": {
      "reason": "ID3 gốc tạo nhánh theo từng giá trị hạng mục. Với một số đo liên tục, mục tiêu thường là tìm một mốc để các số gần nhau có thể cùng đi một nhánh. Việc tự tìm mốc không nằm trong quy tắc gốc ấy.",
      "work": "Cho tuổi 16,5 và 17,8 mang nhãn Chưa đủ, tuổi 18,2 và 22 mang nhãn Đủ. Coi tuổi là tên riêng sẽ tạo bốn nhánh, không có nhánh cho 19. Nếu rời rạc hóa theo mốc 18 trước thì chỉ có hai nhóm và biết ngay 19 đi vào nhóm nào.",
      "cases": {
        "A": "Chia tuổi thành ba khoảng từ trước thì thuộc tính mới có ba giá trị. ID3 có thể mở đủ ba nhánh.",
        "B": "Điểm mấu chốt nằm ở chữ “trực tiếp”. Số liên tục vẫn sử dụng được nếu ta tạo khoảng trước hoặc bổ sung quy tắc tìm ngưỡng.",
        "C": "Hai nhóm tuổi trong ví dụ đều thuần sau một câu hỏi. Cây sâu là nguy cơ trên một số dữ liệu, không phải kết quả bắt buộc.",
        "D": "Chia mọi tuổi cho 100 vẫn để lại bốn giá trị khác nhau. Đổi đơn vị không cho ta biết nên ghép 16,5 với 17,8."
      },
      "cues": {
        "A": "Với ba giá trị màu khác nhau, ID3 gốc có thể cho ba nhánh. Khó khăn ở đây là phải xử lý một cột có rất nhiều giá trị số riêng biệt.",
        "C": "Một thuộc tính đủ tách sạch hai lớp có thể cho cây chỉ sâu một mức. Độ sâu còn tùy dữ liệu.",
        "D": "Đổi số đo từ 0–100 thành 0–1 vẫn giữ nguyên số giá trị khác nhau. Ta chưa hề xác định ranh giới các khoảng."
      }
    },
    "5.16": {
      "reason": "Từ 3 A và 1 B suy ra tỷ lệ 3/4 và 1/4. Gini bằng 1 trừ tổng bình phương các tỷ lệ. Tổng bị trừ là xác suất hai lượt rút có hoàn lại trùng nhãn.",
      "work": "Có 4 cách rút lượt đầu và 4 cách rút lượt sau, tức 16 cặp có thứ tự. Có 3 × 3 = 9 cặp A–A và 1 cặp B–B. Còn lại 16 − 9 − 1 = 6 cặp khác nhãn. Vậy Gini bằng 6/16 = 0,375.",
      "cases": {
        "A": "Đếm từ phía khác nhãn cũng ra 3 cách A–B và 3 cách B–A. Hai cách tính độc lập đều cho đúng 6 cặp.",
        "B": "Để có 8/16 cặp khác nhãn, cần 2 A và 2 B. Khi đó mỗi chiều có 2 × 2 = 4 cặp.",
        "C": "Đây là xác suất rút B trong một lượt. Nếu lượt đầu đã là A thì khả năng lượt sau khác nó cũng bằng 1/4, nhưng lượt đầu còn có thể là B.",
        "D": "Khi cả bốn đều là A mới có đủ 16 cặp trùng nhãn. Chỉ một mẫu B trong đề đã tạo ra sáu cặp khác nhãn."
      },
      "cues": {
        "B": "0,5 là mức lẫn lớn nhất cho hai lớp. Ở đây một lớp chiếm tới ba phần tư nên hai lần rút có xu hướng gặp cùng nhãn hơn.",
        "C": "Một phần tư chỉ là xác suất rút trúng B trong một lần. Gini cần xác suất hai lần rút có hoàn lại khác nhãn.",
        "D": "Nhãn B dù chỉ có một mẫu vẫn cho phép rút được A rồi B. Chỉ cần khả năng ấy dương thì Gini đã khác 0."
      }
    },
    "5.17": {
      "reason": "Gini càng nhỏ thì nhãn càng ít lẫn. Phải so độ lẫn trước chia với độ lẫn trung bình mà **một mẫu** gặp sau chia. Vì mỗi mẫu đi đúng một nhánh, trọng số của nhánh bằng số mẫu ở đó chia tổng số mẫu.",
      "work": "Trong 8 mẫu có 4 A, 4 B, Gini cha bằng 1/2. Bên trái 2 A nên Gini bằng 0. Bên phải có 2 A và 4 B nên Gini bằng 1 − (2/6)² − (4/6)² = 4/9. Bình quân còn 2/8 × 0 + 6/8 × 4/9 = 1/3, giảm được 1/6.",
      "cases": {
        "A": "Nếu kết quả trung bình lớn hơn cha, cần kiểm tra lại số đếm và trọng số. Với cùng mẫu và đúng công thức Gini, mức giảm không âm.",
        "B": "Khi so nhiều cách tách ở cùng cha, ưu tiên cách cho trung bình nhỏ nhất. Một nhánh riêng lẻ có thể còn lẫn, miễn lợi ích chung đủ lớn.",
        "C": "Thử chia đều thành hai nhóm đều có 2 A, 2 B. Mỗi nhóm còn Gini 1/2. Hai nhánh cân bằng về kích thước nhưng không giúp tách nhãn.",
        "D": "Thử chia 4 Có và 4 Không thành hai nhóm cùng có 2 Có và 2 Không. Gini sau chia bằng ½ × 0,5 + ½ × 0,5 = 0,5, nên mức giảm là 0."
      },
      "cues": {
        "A": "Mức giảm tính bằng cha trừ trung bình có trọng số của con. Tăng phần còn lại sẽ đi ngược mục tiêu làm nhãn dễ đoán hơn.",
        "C": "Hai nhánh có thể đông bằng nhau nhưng đều chứa một nửa Có, một nửa Không. Chia như vậy chưa giúp dự đoán nhãn.",
        "D": "Ở bài hai lớp, Gini 0,5 cho biết nhãn còn lẫn nhiều nhất. Nếu cả hai nhánh đều như vậy, biết nhánh cũng chưa giúp chọn lớp."
      }
    },
    "5.18": {
      "reason": "CART cần một câu hỏi chỉ có hai câu trả lời. Với hạng mục, có thể hỏi **giá trị có thuộc nhóm đã chọn không**. Thay nhóm sẽ thay cách chia mẫu, sau đó dùng tiêu chí của cây để chọn nhóm tốt nhất.",
      "work": "Giả sử X và Z mỗi loại có 2 Có, Y có 2 Không. Thử tách X thì phía Y,Z lẫn 2 Có và 2 Không. Tách Y thì một phía toàn Không, phía kia toàn Có. Tách Z lại còn lẫn. Do đó chọn Y đối diện nhóm X,Z.",
      "cases": {
        "A": "Một nhánh cho từng giá trị sẽ tạo ba con ngay ở nút đầu. Quy tắc đó phù hợp với thuộc tính hạng mục của ID3.",
        "B": "Với ba giá trị, mỗi phép chia có thể viết dưới dạng so bằng một giá trị. Chỗ sai là cố định giá trị đó từ đầu. Nếu chỉ thử X thì bỏ lỡ cách tốt nhất là Y.",
        "C": "Đổi vị trí hai bên không làm thay đổi các mẫu chung nhóm. Vì thế “thuộc Y” và “thuộc X hoặc Z” chỉ là hai cách hỏi của cùng một cách chia.",
        "D": "Tên nhóm không cần có thứ tự lớn bé để hỏi có thuộc nhóm hay không. Yêu cầu đổi tên thành số ở một phần mềm là vấn đề biểu diễn đầu vào."
      },
      "cues": {
        "A": "Ba tên hạng mục chỉ cho biết có ba giá trị đầu vào. CART phải chuyển chúng thành một câu hỏi có hai hướng trả lời.",
        "B": "Thử riêng “có phải X không?” có thể bỏ lỡ cách tách Y ra riêng vốn cho hai nhóm thuần hơn. Cần so các ứng viên.",
        "D": "Không cần sắp tên hạng mục theo độ lớn. Ta vẫn có thể kiểm tra giá trị có thuộc một tập tên đã chỉ định hay không."
      }
    },
    "5.19": {
      "reason": "Hãy khoanh đúng các mẫu đã đi tới lá cần dự báo. Mỗi lá được chọn một con số riêng. Để tổng lỗi bình phương trong lá nhỏ nhất, chọn số làm các độ lệch có dấu trong lá cộng lại bằng 0.",
      "work": "Lá có 2, 2, 8. Nếu cùng đoán c thì tổng lệch là 2 − c + 2 − c + 8 − c = 12 − 3c. Đặt bằng 0 được c = 4. Thay 4 bằng 4 + d thì tổng bình phương tăng từ 24 lên 24 + 3d², nên đi về phía nào cũng không thể tốt hơn.",
      "cases": {
        "A": "Chọn 2 vì xuất hiện hai lần sẽ đúng nhiều mẫu nhất nếu chỉ đếm số lần khớp hoàn toàn. Đánh giá bằng bình phương còn phạt rất nặng lần lệch 6.",
        "B": "Sắp ba giá trị, lấy số giữa được 2. Tổng trị tuyệt đối khi ấy bằng 6, nhỏ hơn 8 tại dự đoán 4. Kết quả đảo chiều khi bình phương.",
        "C": "Một mẫu giá 100 nằm ở lá khác sẽ không làm 4 thay đổi. Đưa nó vào cùng lá mới làm trung bình tăng thành 112/4 = 28.",
        "D": "Số lớn nhất hữu ích nếu muốn báo đỉnh từng quan sát. Dùng nó làm dự báo ở đây khiến cả hai mẫu nhỏ đều lệch 6."
      },
      "cues": {
        "A": "Tần suất bỏ qua độ xa giữa các giá trị. Với bình phương sai lệch, một giá trị xuất hiện ít nhưng rất xa vẫn ảnh hưởng dự báo ở lá.",
        "B": "Trung vị quan tâm đến vị trí khi sắp thứ tự. Lỗi bình phương còn thay đổi mạnh khi kéo riêng một giá trị ở xa ra xa hơn.",
        "D": "Thử tăng một giá trị nhỏ hơn cực đại mà vẫn để nó dưới cực đại. Tổng độ lệch đã thay đổi nhưng cách chọn D sẽ không phản ứng."
      }
    },
    "5.20": {
      "reason": "Mức giảm bằng phương sai cha trừ phần còn lại ở hai con. Vì các lựa chọn dùng cùng cha, muốn giảm nhiều nhất phải tìm **trung bình có trọng số nhỏ nhất**. B diễn tả đúng hướng, khi tính cụ thể còn cần kích thước từng nhánh.",
      "work": "Cho đích 0, 2, 8, 10. Trung bình 5 và phương sai cha là (25 + 9 + 9 + 25)/4 = 17. Tách (0,2) với (8,10) thì hai phương sai đều 1, giảm 16. Tách (0,8) với (2,10) thì cả hai bằng 16, chỉ giảm 1.",
      "cases": {
        "A": "Nếu tìm cách tách giữ lại nhiều độ phân tán bên trong nhóm thì cặp phương sai lớn mới phù hợp. Với lỗi bình phương, đó là phần lỗi còn phải chịu.",
        "B": "Nếu cả hai con đều có phương sai 0, mọi mẫu khớp đúng trung bình lá. Đây là mức giảm tối đa có thể có. Nếu chưa đạt, hãy cân theo số mẫu để so tiếp.",
        "C": "Giữ nguyên dự báo của cha luôn là một phương án hợp lệ cho cả hai con. Khi được chọn trung bình riêng để giảm lỗi, hai con không thể làm tổng bình phương lỗi tệ hơn phương án đó.",
        "D": "Nếu nhánh thuần chỉ chiếm 1/10 và nhánh kia có phương sai bằng cha, ta vẫn giữ 9/10 phương sai ban đầu. Bởi vậy một nhánh thuần chưa bảo đảm giảm nhiều nhất."
      },
      "cues": {
        "A": "Phương sai ở con là phần biến động còn chưa giải thích được sau chia. Giữ lại nhiều thì phần giảm từ cùng mức ban đầu sẽ ít.",
        "C": "Lấy phương sai cha trừ một số lớn hơn nó sẽ ra mức giảm âm. Kiểm tra lại trọng số và cách tính phương sai nếu gặp kết quả ấy.",
        "D": "Còn phải biết nhánh có phương sai bằng 0 chứa bao nhiêu mẫu. Nếu nhánh đó rất nhỏ, gần như toàn bộ sai số ban đầu vẫn còn."
      }
    }
  }
};
