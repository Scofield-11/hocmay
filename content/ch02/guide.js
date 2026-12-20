COURSE[2].guide = {
  "lessons": {
    "tuyen-tinh": [
      "Xe thu 10 nghìn lúc mở cửa và 3 nghìn mỗi km. Đi 2 km trả bao nhiêu?",
      "Tách phần luôn trả 10 và phần đổi theo quãng đường 3 × 2. Tổng 16 nghìn là giá dự đoán. Mỗi km thêm vào làm giá tăng đúng 3 nghìn, nên nối các điểm giá bằng đường thẳng.",
      "Gộp phí mở cửa vào vector thế nào?",
      "Viết hàng [10,3] nhân cột [1,2] được 10 × 1 + 3 × 2. Số 1 giữ phần phí cố định khi quãng đường thay đổi.",
      [
        "2.25"
      ]
    ],
    "binh-phuong": [
      "Đoán thừa 2 kg ở một người và thiếu 2 kg ở người khác. Sai số trung bình bằng 0 có đáng mừng?",
      "Hai dấu đối nhau triệt tiêu. Bình phương từng sai lệch trước khi cộng cho 4 + 4. Chia 2 được MSE bằng 4 kg². Lấy căn lại được 2 kg. Hệ số 1/2 đôi khi thêm trước MSE chỉ để triệt số 2 khi đạo hàm.",
      "Tại sao một lỗi 4 kg đắt hơn hai lỗi 2 kg?",
      "Với cùng hai người, cặp 4 và 0 có tổng bình phương 16. Cặp 2 và 2 chỉ cho 8. Bình phương đặt trọng lượng lớn lên sai lệch lớn.",
      [
        "2.25"
      ]
    ],
    "khop": [
      "Ba bạn sai lần lượt 15, 3 và 0 câu trên đề cũ, rồi sai 16, 4 và 12 trên đề mới cùng độ khó. Bạn chọn ai?",
      "Bạn đầu còn bỏ sót quy luật. Bạn cuối rất khớp đề cũ nhưng lỗi tăng 12. Bạn giữa giữ lỗi thấp ở cả hai. Cần đọc cả độ lớn và khoảng cách giữa hai lỗi.",
      "Lỗi đều 20% có chứng minh thiếu khớp?",
      "Cần mốc đối chiếu. Nếu dữ liệu chứa nhãn nhiễu không đoán được, 20% có thể đã gần mức tốt nhất.",
      [
        "2.21"
      ]
    ],
    "validation": [
      "Có 12 bài đã chấm và muốn thử 3 lượt, sao cho mỗi bài được dùng kiểm tra đúng một lần. Chia thế nào?",
      "Đánh số từ 1 đến 12, chia ba nhóm bốn bài. Lượt đầu cất nhóm 1–4 để đo, học trên 5–12. Lượt sau cất 5–8, cuối cùng cất 9–12. Huấn luyện lại từ đầu mỗi lượt.",
      "Có được chuẩn hóa cả 12 trước khi chia?",
      "Không nên. Trung bình cả 12 mang thông tin từ nhóm được cất. Mỗi lượt chỉ tính trung bình và độ lệch trên 8 bài học rồi dùng cho 4 bài đo.",
      [
        "2.22"
      ]
    ],
    "phat": [
      "Hai đường khớp gần như nhau nhưng một đường cần hệ số 10, đường kia chỉ cần 2. Khi cùng thang đo, làm sao ưu tiên đường ít nhạy hơn?",
      "Với cùng mất mát 1, thêm 0,1 lần bình phương hệ số cho 11 và 1,4. Phương án sau có giá trị mục tiêu nhỏ hơn. Hệ số λ đứng trước khoản phạt kiểm soát sức ép này.",
      "Nếu đổi mét thành cm mà không chuẩn hóa?",
      "Hệ số theo cm nhỏ đi 100 lần để giữ dự báo. Phạt bình phương nhỏ đi 10.000 lần dù quan hệ cũ vẫn vậy.",
      [
        "2.23",
        "2.24"
      ]
    ]
  },
  "questions": {
    "1.8": [
      "Dự báo 10 thay vì 13 tạo sai số 3, bình phương thành 9. MSE lấy trung bình những diện tích như vậy.",
      "Nếu sai 6 thay vì 3?",
      "Bình phương tăng từ 9 lên 36, gấp bốn."
    ],
    "1.11": [
      "Máy thuộc cả lỗi ghi nhầm trong bảng cũ. Dấu hiệu là lỗi học thấp nhưng lỗi trên mẫu mới cùng nguồn cao.",
      "Cả hai lỗi đều cao thì sao?",
      "Nên kiểm tra thiếu khớp, tối ưu và chất lượng dữ liệu trước."
    ],
    "2.1": [
      "Giá nhà hay cân nặng cho phép lấy hiệu có nghĩa. Mô hình học giá trị dự kiến từ thông tin đã cho.",
      "Dự đoán nhà thuộc quận nào?",
      "Quận là tên lớp dù được mã hóa bằng số."
    ],
    "2.2": [
      "Thử x tăng 0, 1, 2. Với 3x + 1 nhận 1, 4, 7. Mỗi bước tăng cùng 3 nên đường thẳng.",
      "Dùng x² có còn tuyến tính theo w?",
      "Có nếu coi x² là đặc trưng mới, nhưng theo x ban đầu đồ thị đã cong khi w khác 0."
    ],
    "2.3": [
      "Giữ các cột khác cố định và tăng xⱼ một đơn vị. Hiệu hai dự báo đúng bằng wⱼ vì b và các hạng khác triệt tiêu.",
      "wⱼ = −2, tăng xⱼ thêm 3?",
      "Dự báo thay đổi −2 × 3 = −6."
    ],
    "2.4": [
      "Thay x = 0. Mọi tích bằng 0 nên dự báo chỉ còn b, tung độ cắt trục đứng.",
      "Nếu ép b = 0?",
      "Đường thẳng buộc qua gốc, không thể biểu diễn phí mở cửa khác 0."
    ],
    "2.5": [
      "Sai 1 và 3 đơn vị cho trung bình bình phương (1 + 9)/2 = 5. Đây là đại lượng cần giảm.",
      "Nếu chấm đường thứ nhất bằng trung bình sai số tuyệt đối thì được bao nhiêu?",
      "Hai sai số là 1 và −3. Lấy trị tuyệt đối thành 1 và 3, cộng rồi chia 2 được 2. Còn bình phương từng sai số rồi lấy trung bình thì được 5."
    ],
    "2.6": [
      "Giữ cố định dữ liệu. Mô hình A có phần dư 1 và −1, B có 0 và 2. MSE là 1 và 2, nên chọn A.",
      "Đổi MSE thành tổng bình phương?",
      "Vẫn chọn A vì nhân hai kết quả với cùng số mẫu dương."
    ],
    "2.7": [
      "Xác định các dòng từng dùng chỉnh trọng số. Chấm lại ngay trên những dòng đó cho lỗi huấn luyện.",
      "Sai 5 trên 100 dòng học, 3 trên 20 dòng mới?",
      "Training error là 5%, còn lỗi mới là 15%."
    ],
    "2.8": [
      "Tập test được giữ riêng để ước lượng lần cuối sau khi cố định mọi lựa chọn.",
      "Dùng test để chọn số tầng rồi báo chính điểm ấy?",
      "Đã dùng nó làm validation. Cần tập độc lập để ước lượng khách quan."
    ],
    "2.9": [
      "So hai tỷ lệ, chẳng hạn 1% khi học và 23% khi kiểm tra. Chênh 22 điểm phần trăm gợi ý quá khớp.",
      "Nếu test đến từ nơi có điều kiện khác hẳn?",
      "Có thể phân bố đã đổi. Chỉ dựa vào khoảng cách lỗi chưa phân biệt được nguyên nhân."
    ],
    "2.10": [
      "Ví dụ đường ngang bỏ lỡ xu hướng tăng nên ngay trên dữ liệu cũ đã sai nhiều và sang dữ liệu mới vẫn sai nhiều.",
      "Hai lỗi 1% và 2% có giống vậy?",
      "Chênh nhỏ nhưng cả hai thấp. Không đủ dấu hiệu thiếu khớp."
    ],
    "2.11": [
      "Nếu lớp mô hình lớn chứa cả mô hình cũ, ta luôn có thể dùng lại nghiệm cũ. Lỗi học tối ưu vì thế không tăng.",
      "Thêm cột toàn 0 thì sao?",
      "Không đổi dự báo nào. Lỗi có thể giữ nguyên thay vì giảm nghiêm ngặt."
    ],
    "2.12": [
      "Dùng train để khớp từng ứng viên. Chấm chúng trên cùng validation để chọn độ phức tạp.",
      "Nếu chỉ chọn theo train?",
      "Dễ thiên về ứng viên học thuộc. Cần dữ liệu chưa dùng chỉnh trọng số."
    ],
    "2.13": [
      "Từ 100 mẫu đã cất 20 làm test, còn 80. Lấy 1/4 của 80 làm validation được 20 và còn 60 để khớp.",
      "Nếu lấy 10% của 80?",
      "Có 8 validation, 72 huấn luyện và vẫn 20 test."
    ],
    "2.14": [
      "Nếu đang đo lỗi, 0,12 tốt hơn 0,18 vì sai ít hơn trên cùng tập chọn.",
      "Đổi tiêu chí thành accuracy?",
      "Lúc này chọn số lớn hơn, chẳng hạn 88% thay vì 82%."
    ],
    "2.15": [
      "K là số phần. Chia 11 mẫu vào 3 phần gần bằng nhau thì 11 = 3 × 3 + 2.",
      "Nếu chia 14 mẫu thành 4 phần cân bằng nhất, mỗi phần có mấy mẫu?",
      "14 = 4 × 3 + 2. Mỗi phần nhận 3 mẫu, rồi hai phần đầu nhận thêm mỗi phần một mẫu. Kích thước là 4, 4, 3, 3."
    ],
    "2.16": [
      "Trong 5 phần, giữ một phần đo, ghép bốn phần học. Đổi phần đo sau mỗi lượt.",
      "Một dòng được dùng học mấy lần trong 5 lượt?",
      "Bốn lần học, một lần đo. Test cuối vẫn nằm riêng."
    ],
    "2.17": [
      "Với ít dữ liệu, cất vĩnh viễn một phần lớn để chọn mô hình rất tốn mẫu. Luân phiên cho từng mẫu cơ hội được đo.",
      "Đổi lại phải trả chi phí gì?",
      "K = 5 cần khớp 5 lần mỗi cấu hình, chưa kể lần khớp cuối."
    ],
    "2.18": [
      "Phạt hệ số lớn làm mô hình bớt nhạy với biến động nhỏ. Số cột ban đầu có thể giữ nguyên.",
      "Phạt quá mạnh thì sao?",
      "Các hệ số gần 0 có thể làm dự báo gần hằng số, gây thiếu khớp."
    ],
    "2.19": [
      "Lỗi validation lần lượt 5, 3, 2, 3, 4. Nếu chờ hai lần không cải thiện, dừng sau lượt 5 và phục hồi lượt 3.",
      "Vì sao không lấy lượt 5?",
      "Lượt 3 cho lỗi xác thực nhỏ nhất. Hai lượt sau chỉ giúp xác nhận xu hướng."
    ],
    "2.20": [
      "Cộng cả hai giá. A có lỗi 1 và phạt 3, B có lỗi 2 và phạt 1. Tổng 4 so với 3 nên chọn B.",
      "Nếu bỏ phạt hoàn toàn?",
      "Chỉ so 1 với 2 nên A thắng. Đó là ảnh hưởng của λ."
    ]
  },
  "notes": {
    "1.8": {
      "A": "Là hàm mất mát dành cho **Phân loại** (như Logistic Regression, Mạng nơ-ron phân lớp), dùng để đo sai lệch giữa phân phối xác suất dự đoán $p \\in (0, 1)$ và nhãn lớp $y \\in \\{0, 1\\}$.",
      "B": "Có dạng $\\max(0, 1 - y_i f(x_i))$, là hàm mất mát đặc trưng của thuật toán phân loại **Soft-margin SVM** (Chương 5) để phạt các điểm vi phạm lề.",
      "D": "Đoán giá 99 và 20 khi giá thật là 100 đều không khớp chính xác. Tỷ lệ khớp bỏ mất độ lớn sai lệch."
    },
    "1.11": {
      "A": "Ví dụ giá tăng theo diện tích nhưng mô hình chỉ dự đoán một mức giá cho mọi nhà. Nó bỏ lỡ quy luật ngay trên tập đã học. Đó là thiếu khớp.",
      "D": "Dùng bước quá lớn có thể làm lỗi trên chính tập học tăng sau mỗi lần sửa. Khi quá khớp, lỗi học thường đã xuống rất thấp.",
      "C": "Vài điểm vẫn đủ học một đường thẳng đơn giản. Ít mẫu làm tăng rủi ro nhưng không tự quyết định mức khớp."
    },
    "2.1": {
      "D": "Tăng số chiều (thêm cột đặc trưng, ví dụ tạo thêm $x^2, x^3$ trong hồi quy đa thức) là bước **tiền xử lý / kỹ thuật tạo đặc trưng (Feature Engineering)** diễn ra *trước* khi đưa vào mô hình, không phải mục tiêu của bản thân Linear Regression.",
      "A": "“Giá cao hay thấp” là phân loại, còn “giá bao nhiêu” cần lượng đo.",
      "C": "Giảm số dòng là lấy mẫu. Khi hồi quy, có thể giữ nguyên cả nghìn dòng để ước lượng một đường."
    },
    "2.2": {
      "A": "Đây là hàm **bậc hai theo $x$** (đồ thị là đường cong Parabol), không phải hồi quy tuyến tính đơn theo $x$. *(Lưu ý nâng cao: nếu coi $z = x^2$ là một đặc trưng mới thì đây là một trường hợp đặc biệt của hồi quy đa thức, nhưng theo biến gốc $x$ nó không phải đường thẳng).*",
      "C": "Hàm logarit không chỉ phi tuyến theo $x$ mà còn **phi tuyến theo chính tham số $b$** (vì $b$ nằm bên trong hàm $\\ln$), đồng thời chỉ xác định khi $x + b > 0$.",
      "D": "Hàm mũ tăng trưởng phi tuyến theo cả $x$ lẫn tham số $(w, b)$, đồ thị là đường cong dốc đứng chứ không phải đường thẳng."
    },
    "2.3": {
      "A": "Sai số (phần dư) thường ký hiệu là $e$ hoặc $\\varepsilon$, được tính bằng $e_i = y_i - \\hat{y}_i$.",
      "C": "Số lượng mẫu huấn luyện (số hàng) thường ký hiệu là $N$ (hoặc $m$).",
      "D": "Giá trị đầu ra thật ký hiệu là $y$, còn giá trị đầu ra mô hình dự đoán ký hiệu là $\\hat{y}$ (y-mũ)."
    },
    "2.4": {
      "A": "Là các hệ số $w_1, \\dots, w_d$ nhân với từng đặc trưng $x_1, \\dots, x_d$.",
      "B": "Tốc độ học ký hiệu là $\\eta$ (eta) hoặc $\\alpha$, là siêu tham số điều khiển độ dài bước nhảy trong thuật toán tối ưu Gradient Descent (Chương 3).",
      "D": "Hàm mất mát thường ký hiệu là $\\mathcal{L}(w)$ hoặc $J(w)$, dùng để đo tổng mức sai lệch của mô hình trên tập dữ liệu."
    },
    "2.5": {
      "A": "Hàm mất mát của bài toán **Phân loại xác suất** (Logistic Regression, Mạng nơ-ron phân lớp), đo khoảng cách giữa xác suất dự đoán $p \\in (0, 1)$ và nhãn $y \\in \\{0, 1\\}$.",
      "C": "Là **thước đo đánh giá** tỷ lệ đoán đúng nhãn trong **Phân loại**, không dùng cho hồi quy và không khả vi.",
      "D": "Có dạng $\\max(0, 1 - y_i f(x_i))$, là hàm mất mát của **Soft-margin SVM** (Chương 5) để phạt vi phạm lề phân loại."
    },
    "2.6": {
      "C": "Số lượng đặc trưng $d$ là cố định của bảng dữ liệu đầu vào khi đưa vào huấn luyện, không phải biến tối ưu của thuật toán.",
      "D": "Huấn luyện mô hình là học bộ tham số $w$, không phải cắt bỏ bớt mẫu dữ liệu.",
      "B": "Lệch 10 đơn vị đóng góp 100 vào tổng bình phương. Lệch 1 đơn vị chỉ đóng góp 1. Tối đa hóa MSE sẽ ưu tiên dự báo xa giá thật hơn."
    },
    "2.7": {
      "D": "Nếu gộp chung cả Train, Validation và Test lại để tính một con số trung bình sẽ làm mất hoàn toàn ý nghĩa đánh giá khả năng tổng quát hóa ngoài mẫu.",
      "B": "Để riêng 20 dòng từ đầu rồi chấm trên đó mới là lỗi kiểm tra. Cùng sai 2 dòng, nếu chấm trên 80 dòng đã học thì lỗi học là 2/80, không phải 2/20.",
      "C": "Nếu 20 dòng được dùng để quyết định độ phức tạp, lỗi trên chúng là lỗi xác thực."
    },
    "2.8": {
      "A": "Đã tham gia trực tiếp vào việc học trọng số $w$, chấm trên đây cho ra Training error.",
      "B": "Đã tham gia vào việc chọn siêu tham số/mô hình, chấm trên đây cho ra Validation error.",
      "D": "Trộn lẫn dữ liệu đã học vào dữ liệu kiểm tra sẽ gây rò rỉ dữ liệu (Data Leakage), làm kết quả sai lệch lạc quan giả tạo."
    },
    "2.9": {
      "C": "Nếu ngay cả dữ liệu đã nhìn thấy mà mô hình vẫn sai nhiều, hãy kiểm tra thiếu khớp, chất lượng dữ liệu và cách tối ưu. Quá khớp điển hình lại có lỗi học nhỏ.",
      "D": "Đây là trạng thái lý tưởng **Good Fit (Khớp tốt)** mà mọi kỹ sư học máy đều hướng tới.",
      "A": "Ví dụ train chứa nhiều mẫu khó hơn test. Cần kiểm tra cách chia trước khi kết luận."
    },
    "2.10": {
      "D": "Ví dụ bộ học gồm nhiều ca khó trong khi 10 ca kiểm tra đều dễ. Có thể gặp cặp lỗi này do cách chia. Hãy kiểm tra hai nhóm có cùng phân bố trước khi kết luận.",
      "A": "Đã khớp tốt dữ liệu cũ nên vấn đề nằm ở chuyển sang dữ liệu mới.",
      "C": "Đường vừa khớp tốt vừa dự đoán tốt chưa cho thấy mô hình quá đơn giản."
    },
    "2.11": {
      "B": "Khi giải tối ưu chính xác trên cùng một tập Train, xu hướng của Training error là giảm đơn điệu, không dao động ngẫu nhiên.",
      "A": "Có thể bằng nhau nếu thêm biến không chứa tín hiệu mới. Đây không phải khả năng duy nhất.",
      "C": "Tăng có thể gặp khi thuật toán chưa tối ưu xong. Với tập nghiệm lồng nhau, vẫn còn nghiệm cũ để so."
    },
    "2.12": {
      "A": "Chọn một số cột để giữ hoặc chiếu dữ liệu lên ít trục hơn bằng PCA đều có thể giảm chiều. Validation giúp so điểm giữa các cách đó. Chính thao tác chấm điểm không xóa cột.",
      "C": "Chia tập dữ liệu không sinh thêm bất kỳ mẫu mới nào (ngược lại còn trích bớt mẫu từ tập huấn luyện ban đầu).",
      "B": "Tính tâm và thang đo trên train rồi áp dụng cho validation. Không lấy validation làm nguồn thống kê chuẩn hóa."
    },
    "2.13": {
      "A": "Lấy từ Test set sẽ phá hỏng tính độc lập của tập kiểm tra cuối cùng (Data Leakage).",
      "B": "Toàn bộ dữ liệu bao gồm cả Test set. Nếu lấy chung sẽ phá vỡ tính độc lập của Test set.",
      "D": "Không bắt buộc phải đi thu thập thêm dữ liệu mới ngoài đời. Ta tách trực tiếp từ chính dữ liệu huấn luyện đang có."
    },
    "2.14": {
      "B": "Hai máy sai 1 và 2 trong 100 mẫu học. Máy thứ hai có lỗi học lớn hơn nhưng vẫn đúng 98 mẫu. Chưa thể kết luận máy nào tốt trên mẫu mới cho đến khi so lỗi xác thực.",
      "A": "Trong hai lỗi 10% và 30%, chọn lớn nhất tức chấp nhận thêm 20 lỗi trên 100 mẫu.",
      "D": "Ngay cả bỏ qua việc chọn ngược chiều, dùng test để chọn cũng làm mất phép đo độc lập."
    },
    "2.15": {
      "A": "Chỉ là trường hợp đặc biệt $K = 2$ (hoặc chia Hold-out 1 lần), không phải định nghĩa tổng quát của K-Fold.",
      "B": "Chỉ là trường hợp đặc biệt $K = 3$ (hoặc chia 3 tập Train / Val / Test), không phải tổng quát.",
      "D": "Trường hợp $K = N$ (mỗi fold đúng 1 mẫu) là biến thể đặc biệt gọi là **LOOCV (Leave-One-Out Cross-Validation)**, và cách chia mỗi mẫu 1 phần là xác định chứ không phải \"ngẫu nhiên\"."
    },
    "2.16": {
      "A": "Nếu dùng hết tất cả để train thì không còn dữ liệu độc lập nào để tính lỗi kiểm định $E_k$.",
      "C": "Các fold xoay vòng dùng để chọn siêu tham số/mô hình nên đóng vai trò **Validation**. Còn **Test set** cuối cùng phải giữ tách biệt hoàn toàn bên ngoài.",
      "D": "Mục đích tồn tại của K-Fold chính là tạo ra $K$ lượt validation luân phiên."
    },
    "2.17": {
      "A": "Khi có hàng trăm nghìn hay hàng triệu mẫu, chỉ cần cắt 1 tập Validation cố định (Hold-out) đã đủ lớn và ổn định, lại nhanh hơn chạy K-Fold gấp $K$ lần.",
      "D": "Cross-validation chia theo **số mẫu (hàng)** chứ không phụ thuộc vào số đặc trưng (cột) là 1 hay 1.000.",
      "C": "Không cần dữ liệu sạch tuyệt đối để luân phiên chia tập. Nhiễu vẫn xuất hiện trong điểm đo."
    },
    "2.18": {
      "D": "Vẫn bắt buộc cần Training set để tính hàm mất mát gốc $f(w)$ trong công thức $f_{\\text{reg}}(w) = f(w) + \\lambda R(w)$.",
      "A": "N mẫu trước và sau khi cộng λ‖w‖² vẫn là N mẫu.",
      "C": "Cùng một vector 10 hệ số có thể bị phạt mạnh hoặc nhẹ mà không thêm tham số mô hình."
    },
    "2.19": {
      "A": "Tập test cần được giữ riêng để đo lần cuối. Nếu cứ theo dõi nó sau mỗi lượt để chốt thời điểm dừng, ta đã dùng nó như một tập xác thực.",
      "B": "Lượt 0 là điểm xuất phát. Một giá trị lỗi đơn lẻ chưa cho biết những lần cập nhật có cải thiện kết quả hay không. Muốn dừng theo xu hướng, hãy so với các lượt sau.",
      "C": "Khi lỗi học bắt đầu tăng, có thể bước cập nhật quá lớn. Ở bảng trên, lỗi học vẫn giảm qua cả năm lượt. Chỉ nhìn hàng này sẽ bỏ qua hai lượt dự báo trên phần xác thực ngày càng tệ hơn."
    },
    "2.20": {
      "A": "Tương ứng $\\lambda = 0$ (không có điều chuẩn), dễ dẫn tới Overfitting.",
      "D": "Hàm mất mát tối ưu giá trị của vector trọng số $w$, không làm tăng số lượng đặc trưng đầu vào.",
      "B": "Chỉ tối thiểu λ‖w‖² với λ dương đưa w về 0 bất kể dự đoán sai bao nhiêu.",
      "C": "λ đọc là lambda, dùng để đổi mức coi trọng khoản phạt. Ω đọc là ô-mê-ga, đo độ phức tạp đã chọn, chẳng hạn tổng bình phương hệ số. L + λΩ là giá cuối để so hai ứng viên."
    }
  },
  "viva": {
    "tuyen-tinh": [
      "Đường ŷ = w₀ + w₁x + w₂x² cong. Còn gọi là hồi quy tuyến tính được không?",
      "Có. Cố định một mẫu x = 3 thì dự báo là w₀ + 3w₁ + 9w₂, tuyến tính theo các tham số. Nếu gộp hệ số chặn, mẫu phải là (1,3,9). Bỏ số 1 khiến phép nhân sai kích thước hoặc mất w₀."
    ],
    "binh-phuong": [
      "Khi nào đường đi qua trung bình dữ liệu?",
      "Với bình phương tối thiểu có hệ số chặn tự do, đạo hàm theo b bằng 0 buộc tổng phần dư bằng 0. Lấy trung bình hai vế được ȳ = w x̄ + b. Ép b = 0 có thể làm tính chất này mất đi."
    ],
    "khop": [
      "Lỗi học 24, lỗi xác thực 25. Chênh một đơn vị đã đủ để chọn chưa?",
      "Em cần biết mức lỗi chấp nhận được. Nếu cách đơn giản chỉ đoán trung bình cũng có lỗi 24 thì chênh ít chưa thuyết phục. Hãy so mô hình linh hoạt hơn trên cùng các phần chia."
    ],
    "validation": [
      "Nếu 5 lượt lần nào cũng có 80 mẫu học, có phải ta có 400 mẫu khác nhau?",
      "Không. Với 100 mẫu chia đều, mỗi mẫu xuất hiện bốn lần ở vai trò học và một lần ở vai trò đo. 400 là số lượt sử dụng, không tăng số quan sát độc lập."
    ],
    "phat": [
      "Vì sao đổi mét thành cm có thể làm đổi nghiệm có phạt?",
      "Hệ số 2 cho mỗi mét chỉ còn 0,02 cho mỗi cm để giữ nguyên dự đoán. Bình phương của nó nhỏ đi 10.000 lần. Chuẩn hóa các cột trên tập học giúp so mức phạt công bằng hơn."
    ]
  },
  "python": {
    "2.25": "Đọc `xt, yt` là bảng và đích để học, `xv, yv` là phần giữ lại. `GridSearchCV` thử mức phạt trên dữ liệu học. Với hai phần dư −1, 3, `abs` cho 1 và 3, `mean` cho MAE = 2. Bình phương rồi lấy trung bình và căn cho RMSE = √5. Trong bài này R² và NSE cùng cách tính."
  },
  "checks": {
    "2.15": [
      "Chia 11 mẫu vào 3 phần",
      [
        "Phần",
        "Mã mẫu",
        "Số lượng"
      ],
      [
        [
          "I",
          "1–4",
          4
        ],
        [
          "II",
          "5–8",
          4
        ],
        [
          "III",
          "9–11",
          3
        ]
      ],
      "Mỗi phần nhận ba mẫu trước. Hai mẫu dư được chia cho hai phần đầu. Chênh lệch kích thước lớn nhất là một."
    ],
    "2.19": [
      "Theo dõi lỗi sau mỗi lượt học",
      [
        "Lượt",
        1,
        2,
        3,
        4,
        5
      ],
      [
        [
          "Học",
          5,
          3,
          2,
          1,
          0
        ],
        [
          "Xác thực",
          5,
          3,
          2,
          3,
          4
        ]
      ],
      "Đọc hàng xác thực. Lượt 3 đạt mức thấp nhất. Lỗi học vẫn giảm ở hai lượt tiếp theo nhưng lỗi xác thực lại tăng. Ta dừng ở lượt 5 và khôi phục trọng số của lượt 3."
    ],
    "2.6": [
      "Vì sao không cộng thẳng các phần dư?",
      [
        "Máy",
        "Phần dư",
        "Tổng",
        "MSE"
      ],
      [
        [
          "A",
          "1, −1",
          0,
          1
        ],
        [
          "B",
          "0, 2",
          2,
          2
        ],
        [
          "C",
          "4, −4",
          0,
          16
        ]
      ],
      "A và C cùng có tổng phần dư bằng 0. Ở máy C, mỗi dự báo vẫn lệch đến 4 đơn vị. Phép bình phương giữ lại cả hai sai lệch, (16 + 16)/2 = 16."
    ],
    "2.9": [
      "Chấm trên hai tập cùng có 100 mẫu",
      [
        "Máy",
        "Sai khi học",
        "Sai trên mẫu mới"
      ],
      [
        [
          "I",
          1,
          23
        ],
        [
          "II",
          22,
          24
        ],
        [
          "III",
          2,
          3
        ]
      ],
      "Máy I và II sai gần bằng nhau trên mẫu mới. Điểm phân biệt là máy I đã làm rất tốt trên mẫu cũ. Với cùng nguồn dữ liệu và cách chấm, khoảng cách 22 điểm phần trăm là tín hiệu cần kiểm tra quá khớp."
    ],
    "2.20": [
      "Hai máy đổi thứ tự khi thêm phạt",
      [
        "Máy",
        "L",
        "Ω",
        "L + Ω"
      ],
      [
        [
          "A",
          1,
          3,
          4
        ],
        [
          "B",
          2,
          1,
          3
        ]
      ],
      "Đọc cột L khi λ = 0. Đọc cột cuối khi λ = 1. A có lỗi nhỏ hơn một đơn vị nhưng khoản phạt lớn hơn hai đơn vị nên B thắng ở cột cuối. Với λ = 1/2, cả hai cùng đạt 2,5."
    ],
    "2.12": [
      "Một cây đứng đầu khi học, cây kia đứng đầu khi xác thực",
      [
        "Cây",
        "Sai trên 100 mẫu học",
        "Sai trên 20 mẫu chọn"
      ],
      [
        [
          "Nông",
          4,
          2
        ],
        [
          "Sâu",
          0,
          5
        ]
      ],
      "Đổi số lỗi ở cột cuối thành tỷ lệ. Hai lỗi trên 20 là 10%, còn năm lỗi trên 20 là 25%. Cây sâu thắng ở cột học nhưng thua ở cột dùng để chọn."
    ]
  },
  "solutions": {
    "1.8": {
      "reason": "Với hồi quy, sai 3 đơn vị cần được phân biệt với sai 1 đơn vị. **Mean Squared Error** nghĩa là trung bình của các sai số đã bình phương.",
      "work": "Hai lần dự báo đều bằng 10, giá trị thật là 13 và 9. Hiệu dự đoán trừ thực tế là −3 và 1. Bình phương cho 9 và 1, lấy trung bình được 5. Phải bình phương từng hiệu trước khi cộng để hai dấu không bù trừ.",
      "cases": {
        "A": "Khi dự đoán xác suất thuộc lớp và muốn phạt nặng trường hợp rất tự tin vào lớp sai, hãy nghĩ tới cross-entropy.",
        "B": "Trong phân loại theo lề, một điểm đúng phía nhưng sát đường chia vẫn có thể bị phạt. Đề không đặt đường chia lớp.",
        "C": "Thử sửa dự đoán thứ nhất thành 12. Hai sai lệch cùng độ lớn 1, MSE giảm từ 5 xuống 1. Đây là cách thấy sai số lớn chi phối kết quả.",
        "D": "Chấm đúng hay sai tuyệt đối sẽ coi 12,99 và 3 đều sai khi đáp án là 13. Accuracy làm mất mức chênh lệch cần quan tâm."
      },
      "cues": {
        "A": "Cross-entropy dùng xác suất gán cho kết quả thật. Dự báo giá trị 10 tự nó không cho biết xác suất nào.",
        "B": "Hinge loss cần biết mẫu có nằm đúng phía và đủ xa ranh giới phân lớp không. Đề hồi quy cần đo mức lệch của hai số.",
        "D": "Muốn tính Accuracy, trước hết phải biến mỗi dự báo thành đúng hoặc sai. Khi đó ta mất thông tin về độ lớn của sai số."
      }
    },
    "1.11": {
      "reason": "Quá khớp xảy ra khi mô hình học cả những chi tiết tình cờ của tập học. Chúng giúp trả lời bài cũ nhưng không còn hữu ích trên mẫu mới.",
      "work": "Ví dụ một cột mã hồ sơ phân biệt từng người. Cây có thể ghi nhớ đúng cả 100 hồ sơ nhờ mã. Khi gặp mã chưa từng xuất hiện, mẹo đó không giúp suy ra nhãn. Lỗi tăng dù cách thu dữ liệu không đổi.",
      "cases": {
        "A": "Một quy tắc quá đơn giản thường đã sai nhiều trên chính tập học. Đó là dấu hiệu cần kiểm tra thiếu khớp.",
        "B": "Tự kiểm tra bằng hai con số đo cùng loại lỗi. Sai 1/100 ở tập học và 25/100 trên mẫu mới cùng nguồn đáng lo hơn sai 1/100 và 2/100.",
        "C": "Ít mẫu làm tăng nguy cơ học thuộc nhưng không phải bằng chứng. Một quy luật đơn giản vẫn có thể học tốt từ vài điểm sạch.",
        "D": "Nếu bước nhảy quá lớn, lỗi ngay trong quá trình học có thể tăng vọt. Khi quá khớp, lỗi học còn có thể tiếp tục giảm."
      },
      "cues": {
        "A": "Nếu mô hình quá đơn giản đến mức bỏ lỡ quy luật, ngay dữ liệu đã học nó cũng làm kém. Đó là thiếu khớp.",
        "C": "Số mẫu cho biết ta có bao nhiêu ví dụ. Để kết luận quá khớp còn phải so kết quả trên mẫu cũ với mẫu mới.",
        "D": "Phân kỳ nghĩa là quá trình tối ưu không đến được nghiệm. Mô hình quá khớp lại có thể đã giải rất tốt bài toán trên tập học."
      }
    },
    "2.1": {
      "reason": "Linear Regression học cách dùng các đặc trưng để ước lượng **một đại lượng có độ lớn**. “Tuyến tính” mô tả cách kết hợp đầu vào.",
      "work": "Ví dụ mỗi chuyến xe thu 10 nghìn tiền mở cửa và 3 nghìn mỗi km. Công thức 10 + 3x trả 16 nghìn khi x = 2 và 17,5 nghìn khi x = 2,5. Những số giữa hai mức vẫn có ý nghĩa.",
      "cases": {
        "A": "Nếu chỉ cần biết chuyến xe có vượt 50 nghìn hay không, đầu ra trở thành hai nhãn.",
        "B": "Hãy hỏi kết quả có đơn vị gì. Ở ví dụ này sai số tính bằng nghìn đồng, nên việc dự báo sát giá thật có ý nghĩa.",
        "C": "Chọn bớt số dòng để học nhanh hơn là lấy mẫu. Sau khi lấy mẫu vẫn phải học mô hình dự đoán giá.",
        "D": "Có thể tạo thêm cột trước khi học. Tạo cột là bước chuẩn bị, giá cần dự đoán vẫn chỉ là một số."
      },
      "cues": {
        "A": "Nhãn “đắt” hay “rẻ” không cho biết phải trả bao nhiêu tiền. Hồi quy tuyến tính giữ lại mức chênh lệch giữa các giá.",
        "C": "Dựng một đường thẳng từ nhiều điểm giúp tóm tắt xu hướng. Kết quả ta dùng là giá trị trên đường đó ở một đầu vào mới.",
        "D": "Một biến x đã đủ để lập dự báo bằng wx + b. Số cột đầu vào không cần tăng sau khi học."
      }
    },
    "2.2": {
      "reason": "Trong đường thẳng theo x, tăng x thêm một đơn vị luôn làm dự báo thay đổi cùng lượng w. Giá trị tại x = 0 là b.",
      "work": "Với hai đầu vào liền nhau x và x + 1, dự đoán thứ hai trừ dự đoán thứ nhất bằng w(x + 1) + b − (wx + b) = w. Hai số b triệt tiêu. Lấy w = 3, b = 1. Tại x = 0, 1, 2 ta được 1, 4, 7. Cả hai lần tăng đều bằng 3.",
      "cases": {
        "A": "Nếu dùng 3x² + 1 tại 0, 1, 2 ta được 1, 4, 13. Bước tăng từ 3 thành 9. Biểu thức tuyến tính theo hệ số nhưng cong theo x.",
        "B": "Khi w âm, cùng một phép thử cho mức giảm đều. Đường đi xuống vẫn là đường thẳng.",
        "C": "Với b = 1, ln(x + 1) cho ln1, ln2, ln3. Hai bước tăng là ln2 và ln(3/2), khác nhau.",
        "D": "Nếu w = ln2, b = 0, hàm mũ cho 1, 2, 4. Nó nhân đôi sau mỗi bước thay vì cộng một lượng cố định."
      },
      "cues": {
        "A": "Với w khác 0, thay x bằng −x vẫn cho cùng kết quả vì cả hai đều được bình phương. Một đường thẳng có độ dốc khác 0 không có tính chất đó.",
        "C": "Khi x tăng một đơn vị, mức tăng của logarit còn tùy điểm xuất phát. Đường thẳng đòi hỏi cùng một độ dốc.",
        "D": "Biểu thức bên trong hàm mũ là đường thẳng. Sau khi lấy mũ, bước tăng đều của x tạo tỷ lệ nhân cố định cho y."
      }
    },
    "2.3": {
      "reason": "w cho biết **mỗi đặc trưng đóng góp bao nhiêu** vào dự đoán. Với nhiều đặc trưng, mỗi đặc trưng có một hệ số riêng.",
      "work": "Ví dụ tiền xe tính bằng nghìn đồng là 3 × số km + 2 × số phút chờ + 10. Đi thêm 1 km, giữ số phút chờ, giá tăng 3. Chờ thêm 1 phút, giữ số km, giá tăng 2. Vậy w gồm 3 và 2.",
      "cases": {
        "A": "Nếu xe dự báo 20 nhưng thu 21, phần dư là 1. Hai trọng số 3 và 2 vẫn thế.",
        "B": "Hệ số có thể âm. Chẳng hạn hệ số −2 nghĩa là tăng đầu vào đó một đơn vị làm số dự báo giảm 2 khi các đầu vào kia giữ nguyên.",
        "C": "Ghi thêm 100 chuyến làm số dòng tăng 100. Nếu mỗi chuyến vẫn có hai đặc trưng, số hệ số của chúng vẫn là hai.",
        "D": "Giữ số phút chờ bằng 0. Chuyến 2 km giá 3 × 2 + 10 = 16 nghìn, chuyến 5 km giá 3 × 5 + 10 = 25 nghìn. Hệ số 3 nghìn mỗi km được giữ nguyên."
      },
      "cues": {
        "A": "w đã tham gia tính dự báo khi ta chưa biết giá thật. Muốn đo sai số, ta còn phải chờ giá thật để so.",
        "C": "Thêm một chuyến xe làm số dòng tăng một. Số hệ số trong w phụ thuộc vào số đại lượng đo trên mỗi chuyến.",
        "D": "Cùng w có thể cho hai giá xe khác nhau khi quãng đường khác nhau. Đầu ra phải tính sau khi đưa dữ liệu chuyến đi vào."
      }
    },
    "2.4": {
      "reason": "Trong ŷ = wx + b, **b là phần cộng sẵn**. Vì vậy đồ thị cắt trục dọc tại độ cao b khi trục ngang x bằng 0.",
      "work": "Phí mở cửa taxi là 10 nghìn, mỗi km thêm 3 nghìn. Khi đi 2 km, giá là 3 × 2 + 10 = 16. Tăng phí mở cửa lên 12 thì mọi chuyến đều tăng 2 nghìn dù đi xa hay gần.",
      "cases": {
        "A": "Đổi giá mỗi km từ 3 lên 4 sẽ làm chuyến 2 km tăng 2, chuyến 5 km tăng 5. Đó là thay w.",
        "B": "Tốc độ học có thể ảnh hưởng cách tìm b trong lúc huấn luyện. Nó không được cộng vào hóa đơn khi dự đoán.",
        "C": "“Bias” ở đây là hệ số chặn. Giá trị 10 là điểm xuất phát của đường giá, kể cả khi một chuyến thực tế luôn dài hơn 0 km.",
        "D": "Nếu giá thật là 18 còn dự báo 16, lỗi bình phương là 4. Số đó chấm chất lượng dự báo, còn b vẫn là 10."
      },
      "cues": {
        "A": "Trong wx + b, đặt x = 0 thì phần wx mất đi, còn b vẫn ở đó. Đó là cách nhận ra hệ số chặn.",
        "B": "Đổi tốc độ học ảnh hưởng bước cập nhật tham số. Đổi b làm thay đổi luôn dự báo dù không huấn luyện thêm.",
        "D": "Biết b vẫn chưa biết mô hình sai bao nhiêu. Để tính loss còn cần đối chiếu dự báo với giá trị thật."
      }
    },
    "2.5": {
      "reason": "Hồi quy tuyến tính theo bình phương tối thiểu chọn đường dự đoán có **trung bình bình phương độ lệch** nhỏ nhất trên tập học.",
      "work": "Hai điểm có giá trị thật 4 và 8. Đường thứ nhất dự báo 5 và 5, sai lệch 1 và −3 nên MSE bằng 5. Đường thứ hai dự báo 5 và 7, sai lệch 1 và −1 nên MSE bằng 1. Đường thứ hai thắng theo tiêu chí này.",
      "cases": {
        "A": "Một dự đoán bằng 7 là số hợp lệ ở đây. Để dùng nó làm xác suất của một lớp ta phải thay cách biểu diễn đầu ra.",
        "B": "MSE là lựa chọn phổ biến. Nếu muốn giảm ảnh hưởng của những sai số quá lớn, ta cũng có thể xét trung bình sai số tuyệt đối.",
        "C": "Cả hai đường đều không trúng chính xác điểm nào. Đếm số lần trúng sẽ không thể hiện đường thứ hai gần hơn.",
        "D": "Khi quan tâm khoảng cách tới ranh giới phân lớp, hãy nghĩ đến hinge loss. Bài này so độ lệch tới giá trị thật."
      },
      "cues": {
        "A": "Đầu ra của đường thẳng có thể âm hoặc lớn hơn 1. Cross-entropy cho phân lớp cần một cách chuyển đầu ra thành xác suất lớp.",
        "C": "Nếu chỉ đếm dự báo khớp hẳn, sai 1 hay sai 3 đều mất một lần đúng. Bình phương tối thiểu cần phân biệt hai mức lệch ấy.",
        "D": "Hinge loss so điểm phân lớp với một mức lề yêu cầu. Trong bài này đích là số thực mà đường hồi quy cần đi sát."
      }
    },
    "2.6": {
      "reason": "“Tối thiểu” nghĩa là tìm tham số làm **lỗi nhỏ nhất**. Chữ “bình phương” cho biết phải biến đổi từng phần dư trước khi so.",
      "work": "Ở mô hình A, (1² + (−1)²)/2 = 1. Ở mô hình B, (0² + 2²)/2 = 2. B trúng hẳn một điểm nhưng điểm kia lệch 2 nên đóng góp tới 4 vào tổng. Nếu cộng phần dư có dấu, hai lỗi của A lại triệt tiêu.",
      "cases": {
        "A": "Tổng bình phương là 2 và 4. Cùng chia cho số mẫu dương là 2 vẫn giữ thứ tự. Vì vậy có thể tối thiểu hóa tổng hoặc trung bình trên cùng tập.",
        "B": "Thử đẩy đường dự báo rất xa dữ liệu. Lỗi càng lớn thì cách B càng ưu tiên đường ấy, trái mục đích khớp dữ liệu.",
        "C": "Thêm cột đôi khi giúp giảm lỗi nhưng ta vẫn giải được bài toán với đúng một cột x. Số cột không phải đại lượng đang tối ưu.",
        "D": "Chỉ cần bỏ điểm sai nhất là bảng nhỏ đi và lỗi có thể giảm. Cách đó đã đổi dữ liệu thay vì tìm đường tốt cho dữ liệu ban đầu."
      },
      "cues": {
        "B": "Từng bình phương bằng 0 khi đoán trúng và tăng khi dự đoán đi xa. Tìm giá trị lớn nhất sẽ ưu tiên đường dự báo có tổng sai lệch bình phương lớn.",
        "C": "Thêm cột tạo ra một tập đặc trưng khác. Ở đây các cột đầu vào đã cho sẵn, đại lượng cần chọn là hệ số của từng cột và hệ số chặn.",
        "D": "Đổi số mẫu là đổi dữ liệu dùng để học. Ở đây phải giữ dữ liệu cố định và điều chỉnh tham số dự đoán."
      }
    },
    "2.7": {
      "reason": "Chữ **training** chỉ nơi đo lỗi. Lấy mô hình đã khớp dự báo lại trên chính tập đã dùng để tìm tham số.",
      "work": "Giả sử 60 mẫu dùng để học, 20 để chọn mô hình, 20 để kiểm tra cuối. Máy sai tương ứng 3, 4 và 5 mẫu. Training error theo tỷ lệ sai chỉ lấy 3/60 = 5%. Mẫu số phải cùng tập với tử số.",
      "cases": {
        "A": "Lỗi 5% mô tả khả năng khớp 60 mẫu đã thấy. Nó chưa cho biết chắc lỗi trên mẫu mới.",
        "B": "5/20 = 25% thuộc tập kiểm tra cuối. Đó là kết quả cần báo khi hỏi test error.",
        "C": "4/20 = 20% là lỗi trên tập chọn mô hình. Ta có thể dùng số này khi so hai cấu hình.",
        "D": "(3 + 4 + 5)/100 = 12% gộp cả ba vai trò. Nó không cho biết riêng mức khớp trên 60 mẫu học."
      },
      "cues": {
        "B": "Để chấm test, ta cố ý dùng các mẫu không tham gia tìm trọng số. Đề hỏi lỗi trên chính những mẫu đã dùng tìm trọng số.",
        "C": "Một mẫu dùng để chọn giữa hai mô hình có thể chưa từng được dùng để khớp trọng số của mô hình nào.",
        "D": "Nếu gộp mọi dòng để tính trung bình, cả những mẫu máy chưa hề học cũng có thể làm thay đổi training error được báo."
      }
    },
    "2.8": {
      "reason": "Muốn biết mô hình đã chốt xử lý mẫu mới ra sao, cần một tập **được giữ ngoài cả việc học lẫn việc chọn mô hình**. Đó là test set.",
      "work": "Ví dụ chia 100 mẫu thành 60 train, 20 validation và 20 test. Học các ứng viên trên 60 mẫu, dùng 20 mẫu validation để chọn một ứng viên. Nếu ứng viên đó sai 3 trong 20 mẫu test thì test error theo tỷ lệ sai là 15%.",
      "cases": {
        "A": "Nếu lấy 60 mẫu đã dùng để tìm tham số, ta đang hỏi mô hình nhớ bài cũ tốt thế nào.",
        "B": "Nếu dùng 20 mẫu để chọn độ sâu cây rồi lại báo điểm trên chính 20 mẫu ấy, ta chỉ biết cây nào thắng vòng chọn. Cần 20 mẫu test khác để đo kết quả sau lựa chọn.",
        "C": "Có thể tự hỏi liệu kết quả trên nhóm này từng khiến ta đổi cấu hình chưa. Nếu có, nên giữ một nhóm độc lập khác để đánh giá cuối.",
        "D": "Gộp cả 100 mẫu đưa 60 mẫu đã học trở lại phép đo. Khi ấy tỷ lệ sai phản ánh cả dữ liệu quen lẫn dữ liệu mới."
      },
      "cues": {
        "A": "Các dự đoán trên train đã được dùng để chỉnh mô hình. Kết quả tốt trên đó có thể chỉ phản ánh việc nhớ mẫu.",
        "B": "Validation có thể gồm toàn mẫu chưa dùng để khớp, nhưng kết quả trên đó đã giúp quyết định giữ mô hình nào.",
        "D": "Tính trên toàn bộ dữ liệu làm các mẫu đã thấy và chưa thấy cùng góp vào điểm. Khi đó ta không biết riêng hiệu quả trên mẫu mới."
      }
    },
    "2.9": {
      "reason": "Dấu hiệu quá khớp là **làm rất tốt trên mẫu đã học nhưng kém hẳn trên mẫu mới tương đương**. Cần xem đồng thời cả hai cột.",
      "work": "Cho hai máy làm đề cũ và đề mới cùng độ khó, mỗi đề 100 câu. Nếu chỉ biết hai máy sai lần lượt 23 và 24 câu trên đề mới, ta khó phân biệt nguyên nhân. Nhìn đề cũ, một máy sai 1 câu còn máy kia sai 22. Chỉ máy đầu cho thấy lợi thế rất lớn trên những gì nó từng thấy.",
      "cases": {
        "A": "Nếu đề học khó hơn đề kiểm tra, có thể thấy cặp lỗi này. Cần xem lại hai tập có so sánh được không.",
        "B": "Chênh lệch 23% − 1% = 22 điểm phần trăm là tín hiệu. Hãy kiểm tra thêm độ khó và nguồn lấy mẫu trước khi quy hết cho mô hình.",
        "C": "Máy II trong bảng sai nhiều ngay trên bài cũ. Nếu dữ liệu đáng tin và mức lỗi ấy cao, hãy kiểm tra xem mô hình có quá đơn giản không.",
        "D": "Máy III sai 2 và 3. Mức thấp ở cả hai tập gợi ý đã học được quy luật dùng được cho mẫu mới."
      },
      "cues": {
        "A": "Nếu đã học thuộc dữ liệu cũ, ta kỳ vọng ít sai trên chính dữ liệu ấy. Phương án này cho chiều chênh lệch ngược lại.",
        "C": "Hai lỗi cùng cao gợi ý máy gặp khó ngay cả ở dữ liệu đã thấy. Hãy kiểm tra nó đã nắm được quy luật cơ bản chưa.",
        "D": "Ít sai cả trên các mẫu giữ riêng cho thấy dự báo vẫn tốt khi rời tập học. Dấu hiệu sa sút trên dữ liệu mới còn thiếu."
      }
    },
    "2.10": {
      "reason": "Thiếu khớp nghĩa là mô hình **chưa nắm được quy luật ngay trên tập học**. Vì thế thường sai nhiều cả khi gặp lại mẫu cũ lẫn khi dự đoán mẫu mới.",
      "work": "Giả sử giá trị thật tăng lần lượt 2, 4, 6 khi x tăng từ 1 tới 3. Mô hình chỉ được phép trả một số cố định là 4. Nó sai ở cả hai đầu. Thêm các điểm mới theo cùng quy luật vẫn không giúp đường ngang biểu diễn độ dốc.",
      "cases": {
        "A": "Học rất tốt trên mẫu cũ rồi sai nhiều ở mẫu mới gợi ý quá khớp nếu hai tập tương đương.",
        "B": "Đổi sang đường ŷ = 2x sẽ khớp cả ba điểm. Đây là cách thử xem giới hạn hình dạng có thực sự gây lỗi hay không.",
        "C": "Nếu cả hai lỗi đã thấp so với mục tiêu, chưa có dấu hiệu rõ rằng mô hình bỏ sót quy luật.",
        "D": "Có thể tập mới dễ hơn bất thường. Hãy kiểm tra cách lấy mẫu trước khi diễn giải sự đảo chiều này."
      },
      "cues": {
        "A": "Lỗi train thấp cho thấy máy có thể khớp được dữ liệu đã học. Vấn đề ở đây xuất hiện khi chuyển sang mẫu mới.",
        "C": "Để nghi mô hình bỏ lỡ quy luật chính, ta cần thấy lỗi đáng kể ngay trên dữ liệu đã học. Hai tập đều ít sai.",
        "D": "Nếu thiếu khả năng biểu diễn cùng một quy luật ở cả hai tập, vì sao máy lại làm tốt trên tập chưa thấy? Cần kiểm tra hai tập có cùng độ khó không."
      }
    },
    "2.11": {
      "reason": "Thêm khả năng biểu diễn cho mô hình thường giúp khớp dữ liệu học sát hơn. Mấu chốt là **mô hình mới còn dùng được mọi cách dự báo cũ**.",
      "work": "Chuyển từ đường ax + b sang ax + b + cx². Đặt c = 0 thì được đúng đường cũ. Nếu có giá trị c tốt hơn, ta dùng nó. Nếu không có, vẫn giữ được mức lỗi tối ưu trước đó.",
      "cases": {
        "A": "Trường hợp bằng nhau có thật. Nếu đường cũ đã khớp mọi điểm với lỗi 0 thì không còn gì để giảm.",
        "B": "Các lần huấn luyện có thể khác do khởi tạo hay thứ tự lấy mẫu. Hãy tách dao động khi chạy khỏi khả năng tốt nhất của lớp mô hình.",
        "C": "Lỗi trên mẫu mới có thể tăng do quá khớp. Điều đó không bắt buộc lỗi học tối ưu tăng.",
        "D": "Chữ “thường” cho phép trường hợp bằng nhau. Lập luận này cần cùng tập học, cùng thước đo và tìm được nghiệm tối ưu."
      },
      "cues": {
        "A": "Giữ nguyên lỗi có thể xảy ra khi không còn gì để cải thiện. Đề hỏi xu hướng khi mô hình có thêm cách khớp dữ liệu.",
        "B": "Mỗi lần huấn luyện có thể chịu ảnh hưởng khởi tạo. Điều đó không xóa lợi thế có thêm cách biểu diễn khi so các nghiệm tốt nhất.",
        "C": "Nếu mô hình mới làm được mọi điều mô hình cũ làm được, ta luôn có thể chọn lại dự báo cũ để tránh lỗi học cao hơn."
      }
    },
    "2.12": {
      "reason": "Validation giống một lần thi thử giữa các mô hình. Kết quả giúp **quyết định giữ ứng viên nào** trước khi đánh giá cuối.",
      "work": "Cây nông sai 4/100 mẫu học, cây sâu sai 0/100. Trên 20 mẫu validation, cây nông sai 2 còn cây sâu sai 5. Nếu muốn ít sai trên mẫu chưa gặp, ta chọn cây nông vì 10% thấp hơn 25%.",
      "cases": {
        "A": "Có thể dùng điểm validation để quyết định giữ bao nhiêu cột. Bản thân tập validation không tự xóa cột.",
        "B": "Trung bình và độ lệch dùng chuẩn hóa được học từ train rồi áp dụng sang validation. Đó là bước biến đổi dữ liệu.",
        "C": "Giữ 20 mẫu để so sánh làm số mẫu dùng khớp mỗi ứng viên ít đi. Không có mẫu mới nào được sinh ra.",
        "D": "Vì điểm validation đã quyết định chọn cây nông, cần một phép đo độc lập nếu muốn báo cáo cuối cùng ít thiên lệch."
      },
      "cues": {
        "A": "Validation có thể giúp quyết định giữ bộ cột nào cho kết quả tốt hơn. Việc xóa một cột cần một thao tác riêng.",
        "B": "Nếu dùng các dòng validation để tìm trung bình và độ lệch chuẩn, dữ liệu dành để chấm đã ảnh hưởng cách xử lý tập học.",
        "C": "Giữ riêng một phần để chấm chỉ đổi vai trò của một số mẫu. Tổng số quan sát ban đầu vẫn vậy."
      }
    },
    "2.13": {
      "reason": "Sau khi cất riêng test, ta chỉ được chia tiếp **phần còn dành cho phát triển mô hình**. Đề gọi phần ấy là training set ban đầu.",
      "work": "Ví dụ có 100 mẫu và dành riêng 20 mẫu cho test. 100 − 20 = 80 mẫu có thể dùng để phát triển. Lấy 25% × 80 = 20 để chọn cấu hình. Còn 80 − 20 = 60 để khớp. Kiểm lại 60 + 20 + 20 = 100.",
      "cases": {
        "A": "Nếu mượn test để chọn mô hình, test mất vai trò kiểm tra độc lập dù sau đó ta đổi tên nó.",
        "B": "Có thể lên kế hoạch chia cả ba tập ngay từ đầu. Đề đã khóa nhóm test, nên rút lại từ toàn bộ sẽ có nguy cơ chồng mẫu.",
        "C": "Cùng chữ train có hai nghĩa theo thời điểm. Trước chia là 80 mẫu, sau chia là 60 mẫu dùng tìm trọng số.",
        "D": "Một đợt thu thập mới có thể hữu ích nếu thiếu dữ liệu đại diện. Từ “bắt buộc” sai vì 80 mẫu sẵn có vẫn chia được."
      },
      "cues": {
        "A": "Nếu lấy từ test để chọn mô hình rồi lại chấm trên cả test, một số mẫu đã tác động đến quyết định chọn.",
        "B": "Điều kiện “sau khi giữ riêng test” thu hẹp ngay tập được phép lấy. Bốc từ tất cả các mẫu có thể lấy trúng phần đã giữ.",
        "D": "Từ “bắt buộc” quá mạnh. Ta có thể đổi vai trò một phần các mẫu đang định dùng để huấn luyện."
      }
    },
    "2.14": {
      "reason": "Hãy kiểm tra đang đo **lỗi** hay **điểm đúng**. Trong các ứng viên cùng điều kiện đánh giá, ta ưu tiên lỗi validation thấp nhất.",
      "work": "Với cùng 100 mẫu chọn mô hình, ứng viên X sai 12, Y sai 18. Chọn X giảm 6 lỗi. Nếu đổi sang tỷ lệ đúng, X đạt 88% còn Y đạt 82%. Cùng một quyết định nhưng chiều so sánh đảo lại.",
      "cases": {
        "A": "Giá trị lớn hơn có ích khi đại lượng là tỷ lệ đúng. Đổi tên thước đo mà quên đổi chiều so sánh sẽ chọn nhầm Y.",
        "B": "Sai nhiều trên bài đã học không bảo đảm làm tốt trên bài mới. Cả đường dự báo hoàn toàn vô ích cũng có thể sai rất nhiều.",
        "C": "Giữ nguyên tập và cách tính lỗi cho hai ứng viên. Nếu một mô hình gặp toàn mẫu dễ hơn, phép so không còn công bằng.",
        "D": "Ngay cả khi sửa “lớn nhất” thành “nhỏ nhất”, dùng test để chọn vẫn khiến kết quả đánh giá cuối chịu ảnh hưởng của việc lựa chọn."
      },
      "cues": {
        "A": "Đại lượng đang so là tỷ lệ sai. Đổi sang tìm giá trị lớn nhất chỉ hợp với một thước đo mà tăng lên nghĩa là tốt hơn.",
        "B": "Nhiều lỗi trên mẫu đã học không bảo đảm ít lỗi trên mẫu mới. Tiêu chí này vừa dùng sai tập, vừa ưu tiên sai nhiều.",
        "D": "Đưa test vào bước chọn sẽ làm mất phép đánh giá độc lập. Ngay cả trên tập thích hợp, nhiều lỗi hơn cũng là kết quả kém hơn."
      }
    },
    "2.15": {
      "reason": "K trong K-fold cho biết **số nhóm cần chia**, còn N là số mẫu đem chia. Mỗi mẫu thuộc một nhóm trong lần chia đó.",
      "work": "Thử chia 11 mẫu thành K = 3 nhóm. Phát lần lượt 3 mẫu cho mỗi nhóm thì dùng 9 trong 11 mẫu. Còn 2 mẫu, đưa mỗi mẫu vào một nhóm khác nhau. Ba nhóm có 4, 4 và 3 mẫu. Không cần bỏ hai mẫu dư.",
      "cases": {
        "A": "Phương án này mô tả đúng số nhóm khi K = 2. Mỗi lượt sẽ dùng một nửa để học nếu N chẵn.",
        "B": "K = 3 đúng trong ví dụ minh họa. Đề hỏi quy tắc cho mọi K nên một con số cụ thể không đủ.",
        "C": "Tự kiểm bằng hai điều kiện. Cộng các kích thước phải được N. Chia đều nhất thì hai nhóm bất kỳ chênh tối đa 1 mẫu.",
        "D": "Nếu K = N, mỗi nhóm chỉ có một mẫu. Đó là trường hợp đặc biệt bỏ lần lượt từng mẫu, không cần có yếu tố ngẫu nhiên."
      },
      "cues": {
        "A": "Chữ K cho phép chọn số phần. Chia đôi chỉ đáp ứng yêu cầu khi K đúng bằng 2.",
        "B": "Ba phần phù hợp khi K = 3. Nếu K = 5, cần đủ năm phần để mỗi lượt có một phần khác nhau đem chấm.",
        "D": "N đếm số mẫu và K đếm số phần. Chỉ khi đặt K bằng N thì mỗi phần mới giữ đúng một mẫu."
      }
    },
    "2.16": {
      "reason": "Mỗi lượt giữ **một phần làm validation**, ghép K − 1 phần còn lại để huấn luyện một mô hình mới cho lượt đó.",
      "work": "Gọi năm phần là A, B, C, D, E. Lượt đầu chấm trên A, học trên B đến E. Lượt sau chấm trên B, học trên A, C, D, E. Sau năm lượt, mỗi mẫu đã được chấm đúng một lần ngoài tập học của lượt đó.",
      "cases": {
        "A": "Có thể học lại trên toàn bộ phần phát triển sau khi đã chọn cấu hình. Làm vậy trong từng lượt sẽ khiến phần cần chấm bị lộ.",
        "B": "Nếu mỗi phần có 20 mẫu, một lượt học 80 và đo 20. Cả 5 lượt tạo 5 kết quả để tổng hợp.",
        "C": "Một số tài liệu gọi phần giữ lại là test fold. Trong bài chọn cấu hình, điểm của nó tham gia lựa chọn nên chưa phải điểm kiểm tra cuối.",
        "D": "Nếu không giữ phần nào ngoài lúc khớp, ta chỉ biết mức khớp trên dữ liệu đã thấy."
      },
      "cues": {
        "A": "Dùng cả K phần để khớp ngay trong lượt này sẽ không còn phần nào để chấm độc lập trong lượt ấy.",
        "C": "Điểm của phần giữ lại giúp ta chọn cấu hình. Tập test cuối phải còn nguyên cho lúc đã chọn xong.",
        "D": "Điểm khác biệt giữa các cấu hình cần được đo trên những mẫu không dùng khớp trong lượt đó. Bỏ validation sẽ mất phép so này."
      }
    },
    "2.17": {
      "reason": "Khi ít mẫu, giữ cố định một nhóm để chấm có thể làm mất nhiều cơ hội học. K-fold cho từng nhóm **luân phiên học và kiểm tra**.",
      "work": "Với 20 mẫu chia 5 phần, mỗi lần học 16 và đo 4. Qua 5 lần, mỗi mẫu đã được đo một lần và góp vào 4 tập học. Ta không còn phụ thuộc hoàn toàn vào đúng 4 mẫu được chọn ban đầu.",
      "cases": {
        "A": "Dữ liệu lớn vẫn dùng được K-fold, nhưng việc huấn luyện K lần có thể tốn kém trong khi một tập giữ riêng đã đủ lớn.",
        "B": "Lợi ích là tận dụng dữ liệu cho cả hai vai trò ở các lượt khác nhau. Từng lần chấm vẫn phải tránh đưa mẫu cần đo vào lúc học.",
        "C": "Có nhiễu vẫn có thể thực hiện chia lượt. Việc đo nhiều lượt không tự sửa nhãn sai.",
        "D": "Số đặc trưng đếm cột, số mẫu đếm hàng. Tập chỉ có một cột vẫn có thể có hàng triệu dòng."
      },
      "cues": {
        "A": "Dữ liệu lớn vẫn có thể chia nhiều lượt. Lợi ích tận dụng từng mẫu thường rõ hơn khi dành riêng một tập để chấm sẽ làm tập học còn quá nhỏ.",
        "C": "Nhiễu ảnh hưởng mức lỗi đo được. Ta vẫn có thể luân phiên giữ lại từng nhóm mẫu dù một số nhãn bị sai.",
        "D": "Một cột hay hàng trăm cột đều có thể chia theo hàng. Điều quan trọng ở đây là có bao nhiêu hàng để học và kiểm tra."
      }
    },
    "2.18": {
      "reason": "Regularization thêm chi phí cho nghiệm quá phức tạp. Nhờ vậy một cải thiện rất nhỏ trên tập học chưa chắc đáng để đổi lấy hệ số rất lớn.",
      "work": "Ví dụ dự đoán wx. Nếu x đo lệch 0,01, với w = 100 dự đoán lệch 1, còn w = 2 chỉ lệch 0,02. Khi hai nghiệm khớp gần như nhau, phạt độ lớn hệ số có thể giúp ưu tiên nghiệm ít nhạy hơn.",
      "cases": {
        "A": "Tạo thêm ảnh xoay hoặc thu thêm dữ liệu là cách tăng số mẫu. Thêm một hạng vào hàm mục tiêu vẫn dùng từng ấy dòng.",
        "B": "“Hiệu dụng” nghĩa là mô hình bị hạn chế cách dùng tham số. Ridge có thể giữ đủ mọi hệ số nhưng kéo chúng về gần 0.",
        "C": "Thêm tầng có thể tăng số tham số. Điều chuẩn còn áp dụng được cho chính kiến trúc cũ mà không thêm tầng.",
        "D": "Nếu bỏ hoàn toàn lỗi trên train và chỉ phạt bình phương các hệ số, nghiệm mọi hệ số bằng 0 sẽ thắng dù dự báo tệ."
      },
      "cues": {
        "A": "Thêm một số hạng vào hàm mất mát không tạo ra một dòng dữ liệu mới. Nó đổi cách ta đánh giá một bộ trọng số.",
        "C": "Có thể phạt các hệ số lớn mà giữ từng cột đầu vào như cũ. Độ phức tạp thay đổi ngay cả khi số hệ số vẫn vậy.",
        "D": "Nếu bỏ tập học, ta có thể tìm hệ số rất nhỏ nhưng không biết nó dự đoán có sát dữ liệu không."
      }
    },
    "2.19": {
      "reason": "Dừng sớm theo dõi **khả năng dự đoán trên phần giữ lại**. Đợi đủ số lần không cải thiện để tránh dừng vì một dao động nhỏ.",
      "work": "Lỗi xác thực qua năm lượt là 5, 3, 2, 3, 4. Quy định chờ hai lượt liên tiếp không cải thiện. Mức tốt nhất là 2 ở lượt 3. Lượt 4 có lỗi 3, bộ đếm chờ là 1. Lượt 5 có lỗi 4, bộ đếm đạt 2. Ta dừng ở lượt 5 nhưng dùng lại tham số đã lưu ở lượt 3.",
      "cases": {
        "A": "Nếu kiểm tra test mỗi lượt để chọn thời điểm dừng, ta đã dùng test như validation. Điểm cuối sẽ không còn độc lập.",
        "B": "Lượt 0 là mốc trước khi học. Chỉ biết số lượt chưa cho biết dự đoán đã tốt hơn hay xấu đi.",
        "C": "Lỗi học tăng có thể do bước cập nhật quá mạnh. Khi mô hình bắt đầu học thuộc, lỗi học lại thường tiếp tục giảm.",
        "D": "Nếu lượt 5 đạt 1 thay vì 4 thì đã có kỷ lục mới. Bộ đếm trở về 0 và ta chưa dừng."
      },
      "cues": {
        "A": "Đợi đến khi thấy lỗi test giảm đòi hỏi xem test trong lúc học. Tập dùng để theo dõi từng lượt cần tách khỏi test cuối.",
        "B": "Ở lượt 0 chưa có hai thời điểm để so. Không thể kết luận lỗi đã ngừng cải thiện từ một lần đo.",
        "C": "Điều cần phát hiện là khi học thêm không còn giúp dự báo mẫu mới. Lỗi trên mẫu cũ có thể vẫn giảm trong lúc đó."
      }
    },
    "2.20": {
      "reason": "Mỗi ứng viên phải trả **hai khoản**. Một khoản cho những dự báo sai và một khoản cho độ phức tạp của mô hình.",
      "work": "Viết J = L + λΩ. L đo lỗi khớp dữ liệu, Ω đo độ phức tạp, λ điều chỉnh sức phạt. Khi λ = 1, máy A có J = 1 + 3 = 4. Máy B có J = 2 + 1 = 3. B chịu thêm 1 đơn vị lỗi nhưng bớt 2 đơn vị phạt nên tổng giảm 1.",
      "cases": {
        "A": "Khi λ = 0, chỉ còn L. Đó là trường hợp tắt tác dụng của điều chuẩn.",
        "B": "Nếu chỉ nhìn Ω, mô hình có thể chọn mọi trọng số bằng 0 để tránh bị phạt. Nó chưa hề được yêu cầu dự báo chính xác.",
        "C": "Với cùng hai ứng viên, giảm một nửa các khoản phạt sẽ cho 1 + 1,5 = 2,5 và 2 + 0,5 = 2,5. Sức phạt có thể đổi thứ tự ưu tiên.",
        "D": "Số đặc trưng mô tả kích thước đầu vào. Ta vẫn có thể so hai nghiệm trên cùng tập đặc trưng bằng J."
      },
      "cues": {
        "A": "Hai mô hình có cùng lỗi học nhưng trọng số rất khác nhau sẽ hòa nếu chỉ xét training error. Số hạng phạt giúp phân biệt chúng.",
        "B": "Chỉ phạt độ lớn trọng số sẽ thích mọi trọng số bằng 0 ngay cả khi đầu ra phải thay đổi theo đầu vào.",
        "D": "Số cột có thể giữ nguyên từ đầu đến cuối. Ta cần chọn hệ số sao cho cả sai số lẫn độ phức tạp được tính vào quyết định."
      }
    }
  }
};
