COURSE[7].guide = {
  "lessons": {
    "bootstrap": [
      "Hộp có bốn thẻ A, B, C, D. Rút bốn lần, mỗi lần ghi lại rồi trả thẻ vào. Có thể nhận A, A, D, B không?",
      "Có. Sau mỗi lần trả, thẻ A vẫn có cơ hội 1/4. Thẻ C vắng cả bốn lượt với xác suất (3/4)⁴ = 81/256. Bốn vị trí chỉ có ba thẻ khác nhau.",
      "Nếu không hoàn lại?",
      "Lấy đủ bốn lần sẽ có đủ cả bốn thẻ. Chỉ thứ tự thay đổi, không có mẫu vắng.",
      [
        "s8-b1"
      ]
    ],
    "ket-hop": [
      "Ba người dự đoán 8, 10 và 12 phút. Kết quả chung có nhất thiết tốt hơn từng người?",
      "Trung bình là 10. Nếu thực tế 10, hai sai lệch −2 và +2 triệt tiêu. Nếu cả ba đều chậm 2 phút vì cùng xem đồng hồ sai, lấy trung bình vẫn sai 2.",
      "Khi nào bỏ phiếu thay cho cộng rồi chia?",
      "Khi dự báo là tên lớp. Hai phiếu Có và một Không cho Có theo đa số. Nếu phiếu có trọng số cần cộng trọng số từng phía.",
      [
        "s8-b2",
        "s8-b5"
      ]
    ],
    "rung": [
      "Ba cây đoán cho khách A, nhưng hai cây đã xem A khi học. Dùng ai để ước lượng lỗi ngoài mẫu của A?",
      "Chỉ cây chưa gặp A. Với khách B, chọn lại nhóm cây đã bỏ B. Mỗi dòng có riêng một nhóm kiểm tra. Cách làm này tận dụng những dòng vắng sau khi lấy mẫu có hoàn lại.",
      "Nếu chưa cây nào bỏ A thì sao?",
      "Chưa có dự đoán OOB cho A. Cần thêm cây hoặc báo thiếu độ phủ, không tự coi A đúng.",
      [
        "s8-b3"
      ]
    ],
    "ada": [
      "Bốn bài có trọng số đều 1/4. Cây đầu sai đúng bài thứ tư. Vòng sau phải chú ý tới bài ấy bao nhiêu?",
      "Lỗi 1/4 cho α = ln(3)/2. Mẫu sai nhân √3, mỗi mẫu đúng chia √3. Lấy tỷ lệ được 1 : 1 : 1 : 3. Chia tổng 6 cho trọng số mới 1/6, 1/6, 1/6, 1/2.",
      "Nếu cây đầu đúng hết?",
      "Lỗi bằng 0 làm tỷ số trong log không hữu hạn. Dừng sớm khi đã dự đoán đúng hoàn toàn thay vì thực hiện phép chia cho 0.",
      [
        "s8-b4"
      ]
    ],
    "gradient-boost": [
      "Giá thật 12, dự báo hiện tại 9. Cây sau nên học số 12 hay số còn thiếu?",
      "Với nửa bình phương lỗi, đạo hàm theo dự báo là 9 − 12 = −3. Hướng âm của đạo hàm là 3. Nếu cây học đúng 3 nhưng chỉ thêm một nửa, dự báo mới là 10,5.",
      "Nếu dự đoán hiện tại bằng 15?",
      "Phần dư −3 báo cần hạ dự báo. Thêm một nửa phần dư cho 13,5.",
      [
        "s8-b5"
      ]
    ]
  },
  "questions": {
    "8.1": [
      "Ba máy bỏ phiếu A, B, A. Bộ kết hợp trả A. Điều cần tìm là cách tận dụng nhiều dự đoán.",
      "Ba máy sai giống hệt nhau có cứu được nhau?",
      "Không. Đa số tiếp tục lặp cùng lỗi."
    ],
    "8.2": [
      "Bắt đầu từ N dòng và rút N lần. Trả lại sau mỗi lần cho phép có dòng lặp và dòng vắng.",
      "Với 3 dòng, túi 2,2,2 hợp lệ không?",
      "Có. Xác suất của đúng chuỗi đó là (1/3)³ = 1/27."
    ],
    "8.3": [
      "Mỗi lượt tránh một mẫu cố định với xác suất 1−1/n. Nhân n lần độc lập được (1−1/n)ⁿ, tiến tới 0,368.",
      "Xác suất xuất hiện ít nhất một lần khi n lớn?",
      "Lấy phần bù 1−0,368 ≈ 0,632."
    ],
    "8.4": [
      "Cây thứ hai có thể bắt đầu ngay khi có túi mẫu riêng, không cần chờ cây đầu sai ở đâu.",
      "Hai túi có thể có chung dòng không?",
      "Có. Huấn luyện độc lập về quy trình không có nghĩa dữ liệu rời nhau."
    ],
    "8.5": [
      "Khi thay tập học làm dự báo dao động mạnh, trung bình nhiều dự báo có thể làm dịu dao động. Đó là phương sai.",
      "Bốn cây độc lập cùng phương sai 8 thì trung bình có phương sai nào?",
      "Tổng có phương sai 32, chia 4 làm phương sai chia 16, còn 2."
    ],
    "8.6": [
      "Một đặc trưng quá nổi bật có thể được mọi cây chọn ở gốc. Giới hạn ngẫu nhiên ứng viên tạo cơ hội cho cây đi đường khác.",
      "Có chắc từng cây mạnh hơn?",
      "Không. Một cây có thể yếu đi nhưng sai khác các cây khác, giúp tổ hợp."
    ],
    "8.7": [
      "Đây là quy tắc kinh nghiệm cho phân loại, lấy căn số cột, không lấy căn số mẫu.",
      "Có 81 thuộc tính và 1.600 dòng?",
      "Thử khoảng 9 cột tại một nút vì 9² = 81."
    ],
    "8.8": [
      "B chỉ mô tả tập dòng vắng. Để tính lỗi cần dự báo cho từng dòng bằng những cây bỏ dòng đó, rồi so nhãn thật.",
      "Đổi sang một rừng chỉ có ba cây. Cây 1 và 3 bỏ A, cây 2 dùng A. Lấy phiếu nào?",
      "Chỉ lấy 1 và 3 vì chưa cây nào trong hai cây này học từ A. Nếu một cây chọn Mua và cây kia chọn Không thì phải dùng quy tắc phá hòa đã chọn trước."
    ],
    "8.9": [
      "Đầu ra là lượng đo. Ba cây trả 2, 3 và 10. Cộng được 15, chia 3 được 5.",
      "Trung vị là bao nhiêu?",
      "3 là số giữa khi sắp xếp. Nó khác trung bình 5."
    ],
    "8.10": [
      "Cần dự đoán hiện tại để xác định chỗ phải sửa, nên thứ tự các vòng có ý nghĩa.",
      "Có thể huấn luyện cây thứ ba trước hai cây đầu không?",
      "Không theo quy trình boosting chuẩn vì mục tiêu phụ thuộc hai cây trước."
    ],
    "8.11": [
      "Mẫu bị sai trở nên quan trọng hơn tương đối. Nhãn không đổi, chỉ sức ảnh hưởng vào lần khớp sau đổi.",
      "Nhân mọi trọng số cùng một hằng số rồi chuẩn hóa?",
      "Tỷ lệ giữ nguyên, chưa tập trung thêm vào mẫu sai."
    ],
    "8.12": [
      "Tỷ lệ đúng trên sai là 0,9/0,1 = 9. ln 9 ≈ 2,197. Chia đôi được 1,099.",
      "Nếu ε = 0,5?",
      "Tỷ số bằng 1, ln 1 bằng 0 nên trọng số bằng 0."
    ],
    "8.13": [
      "Log dương khi số trong log lớn hơn 1. Với 0 < ε < 1 cần 1−ε > ε, tức ε < 1/2.",
      "ε = 0,6 cho dấu gì?",
      "0,4/0,6 nhỏ hơn 1 nên α âm. Lỗi 0 là trường hợp dừng riêng."
    ],
    "8.14": [
      "AdaBoost nhị phân thay trọng số quan sát. Gradient Boosting tổng quát đặt mục tiêu kế tiếp theo đạo hàm âm của mất mát.",
      "Nếu đổi mất mát sang trị tuyệt đối?",
      "Giả sử dự báo thấp hơn đích 2 hoặc 20 đơn vị. Với mất mát trị tuyệt đối, cả hai trường hợp đều cho hướng sửa +1. Với nửa bình phương, đích sửa lần lượt là +2 và +20. Tại phần dư bằng 0, trị tuyệt đối có góc gãy nên cần quy ước riêng."
    ],
    "8.15": [
      "Giá thật 7, dự đoán 9 thì phần dư 7−9 = −2. Cây mới phải kéo dự đoán xuống.",
      "Với tốc độ 0,1 và cây trả −2?",
      "9 + 0,1 × (−2) = 8,8."
    ],
    "8.16": [
      "Các cây sâu có thể nhạy với vài dòng cá biệt. Lấy mẫu và chọn biến khác nhau giúp các lỗi ít đồng loạt hơn.",
      "Nếu sao chép cùng một cây 100 lần?",
      "Trung bình giống hệt cây gốc, phương sai không giảm."
    ],
    "8.17": [
      "Xét cách thêm cây nối tiếp để giảm loss. XGBoost dùng cả độ dốc, độ cong và phạt độ phức tạp trong họ boosting theo gradient.",
      "Nếu mỗi cây học một bootstrap độc lập?",
      "Cách tổ chức đó gần bagging hơn."
    ],
    "8.18": [
      "Dự đoán OOB cho mỗi dòng được tạo từ cây chưa dùng dòng đó. So các dự đoán này với nhãn giúp ước lượng ngoài mẫu.",
      "Nếu dùng OOB chỉnh hàng trăm cấu hình?",
      "Có nguy cơ lạc quan khi báo điểm tốt nhất. Nên đánh giá cuối trên dữ liệu riêng."
    ],
    "8.19": [
      "Thêm cây giúp trung bình ổn định dần. Sai số chung của các cây vẫn còn, nên đường lỗi có thể tạo đoạn gần ngang.",
      "Lỗi có bắt buộc giảm sau từng cây?",
      "Không. Một phiếu mới có thể làm đổi dự đoán đúng sang sai."
    ],
    "8.20": [
      "Nếu dự báo quanh đích 10 dao động giữa 6 và 14, trung bình vẫn ở 10 nhưng bớt dao động khi các cây ít tương quan.",
      "Nếu mọi cây luôn trả 12?",
      "Độ lệch 2 vẫn còn. Bagging không tự sửa sai lệch chung."
    ]
  },
  "notes": {
    "8.1": {
      "A": "Một cây sâu có thể dùng hàng trăm câu hỏi để đưa ra một dự đoán. Để có một tổ hợp, ta cần nhiều mô hình cùng đưa dự đoán rồi dùng quy tắc kết hợp, chẳng hạn lấy phiếu đa số.",
      "C": "Là kỹ thuật tạo đặc trưng (*Feature Engineering*), không phải định nghĩa của Ensemble.",
      "D": "Một túi bootstrap có thể thiếu vài dòng nhưng vẫn có N lượt rút. Chỉ bớt dữ liệu của một mô hình chưa tạo ra tổ hợp."
    },
    "8.2": {
      "A": "Nếu rút đủ $n$ lần mà *không hoàn lại* từ $n$ mẫu gốc, bạn chỉ thu được đúng **một phép xáo trộn (hoán vị)** của chính tập dữ liệu ban đầu — mọi túi đều chứa y hệt nhau $100\\%$ dữ liệu.",
      "C": "Đây là kỹ thuật *Data Augmentation* (như xoay ảnh, thêm nhiễu Gaussian), không phải Bootstrapping.",
      "D": "Là bước tiền xử lý thang đo (`StandardScaler` / `MinMaxScaler`)."
    },
    "8.3": {
      "B": "Hai khả năng “vắng cả túi” và “có mặt ít nhất một lần” chia nhau toàn bộ trường hợp. Khi n lớn, số 0,632 xấp xỉ xác suất có mặt, là phần còn lại sau khi trừ xác suất vắng.",
      "A": "Nếu n = 2 thì xác suất vắng trong một lần rút là 1/2. Muốn vắng trong cả hai lần phải nhân tiếp 1/2, còn 1/4.",
      "D": "Với n = 10, số 0,1 là xác suất chọn trúng ở một lần. Xác suất tránh cả mười lần là 0,9¹⁰ ≈ 0,349."
    },
    "8.4": {
      "A": "Muốn biết cây đầu đoán sai dòng nào để tăng trọng số, ta phải chờ cây này học xong. Đó là quan hệ trước sau của AdaBoost. Hai túi mẫu của bagging có thể được rút trước khi học bất kỳ cây nào.",
      "B": "Nếu huấn luyện các cây quyết định tất định trên đúng *cùng một tập dữ liệu* y hệt nhau, cả $B$ cây sẽ giống nhau như đúc (hệ số tương quan $\\rho = 1$), lấy trung bình chẳng cải thiện được gì.",
      "D": "Mỗi mô hình con trong Bagging có bộ tham số/cấu trúc cây riêng biệt, không chia sẻ trọng số."
    },
    "8.5": {
      "D": "Bagging tác động chủ yếu vào Variance, hầu như không giảm Bias.",
      "A": "Nếu mọi dự báo lệch cao trung bình 2 đơn vị, lấy trung bình nhiều dự báo vẫn lệch cao 2. Cần thay cách khớp để sửa sai lệch chung.",
      "C": "Khi hai bản ghi có cùng đặc trưng nhưng kết quả khác nhau do yếu tố không đo được, lấy trung bình cây không bổ sung được thông tin bị thiếu."
    },
    "8.6": {
      "C": "Một rừng có thể giữ 100 cây trong khi số cột thử ở mỗi nút giảm từ 6 xuống 2. Hai con số điều khiển hai việc riêng.",
      "D": "Dù xét ít cột hơn có giúp tính toán nhanh hơn một chút như *lợi ích phụ*, nhưng **mục đích thống kê cốt lõi** của kỹ thuật này là **giảm tương quan $\\rho$ giữa các cây**.",
      "A": "Che đi đặc trưng tốt nhất tại một nút có thể khiến riêng cây đó chọn phép chia kém hơn. Lợi ích cần đo ở cả rừng."
    },
    "8.7": {
      "A": "Nếu p = 100 mà xét đủ 100 cột, mọi cây đều có cơ hội chọn cùng cột mạnh nhất ở gốc. Khi vẫn rút túi mẫu và các bước khác giữ như cây thường, cách làm này gần với bagging cây.",
      "C": "Là một tùy chọn thay thế (`max_features=\"log2\"`), không phải quy tắc mặc định phổ biến nhất.",
      "D": "Là quy tắc kinh nghiệm cổ điển thường được khuyên dùng cho bài toán **Hồi quy (Regression)** trong Random Forest, không phải phân loại."
    },
    "8.9": {
      "A": "Chỉ là biến thể tổng hợp bền vững trước ngoại lai, không phải quy tắc chuẩn của Bagging hồi quy.",
      "C": "Dùng cho bài toán **Phân loại**, không dùng cho số thực liên tục.",
      "D": "Nếu cây đầu trả 2, cây thứ hai trả 8, lấy riêng cây đầu sẽ bỏ mất ảnh hưởng của 8. Trung bình cho 5."
    },
    "8.10": {
      "D": "Boosting không định nghĩa bằng bootstrap (AdaBoost dùng toàn bộ dữ liệu kèm trọng số mẫu $D_i$).",
      "A": "Cây sau cần biết phần mà tổ hợp trước chưa giải thích được. Đảo thứ tự huấn luyện sẽ làm thay đổi dữ liệu mục tiêu.",
      "B": "Có thể xử lý nhiều dòng song song trong một vòng. Các vòng vẫn có quan hệ trước sau."
    },
    "8.11": {
      "A": "Nếu ảnh mèo bị đoán thành chó, nhãn học vẫn là mèo. Tăng trọng số khiến cây sau bị phạt nhiều hơn nếu lặp lại lỗi với ảnh này.",
      "D": "AdaBoost chuẩn tối ưu cố định hàm mất mát mũ (*exponential loss*).",
      "C": "Dữ liệu 100 hàng, 5 cột có thể giữ đủ 5 cột ở mọi lượt. Mỗi hàng mới là đối tượng nhận trọng số."
    },
    "8.12": {
      "A": "$\\alpha_t = 0$ chỉ xảy ra khi $\\epsilon_t = 0{,}5$ (vì $\\frac{1-0{,}5}{0{,}5} = 1 \\implies \\ln 1 = 0$).",
      "C": "$\\ln(9) \\approx 2{,}197 \\approx 2{,}2$ — nếu quên hệ số $\\frac{1}{2}$ phía trước sẽ khoanh nhầm ngay câu C.",
      "D": "Đây là ngưỡng lỗi đoán ngẫu nhiên, không phải giá trị $\\alpha_t$."
    },
    "8.13": {
      "A": "Khi $\\epsilon_t > 0{,}5$, cây đoán tệ hơn tung đồng xu và cho $\\alpha_t < 0$ (nếu đảo ngược dự đoán của nó thì lại thành lỗi $< 0{,}5$).",
      "D": "Thử ε = 0,25 rồi 0,75. Tỷ số (1−ε)/ε đổi từ 3 thành 1/3 nên log đổi dấu. Khi ε = 0, dùng quy tắc dừng với cây hoàn hảo để tránh chia cho 0.",
      "C": "Lỗi bằng 1 cho tỷ số 0/1. Log 0 không hữu hạn. Không thể coi đây là phiếu có trọng số dương cho cách đoán ấy."
    },
    "8.14": {
      "A": "Gradient Boosting vẫn là **Boosting tuần tự**, không phải Bagging song song.",
      "C": "Gradient Boosting có thể dùng bình phương lỗi cho hồi quy và mất mát log cho phân loại. Khi đổi hàm mất mát, phải tính lại hướng sửa ở mỗi vòng.",
      "D": "Nếu trọng số ở đây chỉ trọng số mẫu, một cách cài đặt Gradient Boosting có thể giữ chúng bằng nhau. Điều phân biệt là cách dựng đích cho cây kế tiếp. Với y = 7, F = 9 và nửa bình phương lỗi, đích mới là −2."
    },
    "8.15": {
      "A": "Nếu cây mới lại học nhãn gốc $y$, nó hoàn toàn bỏ qua phần kiến thức mà $F_{m-1}$ đã học được trước đó.",
      "B": "Trọng số mẫu là cơ chế của AdaBoost, không phải mục tiêu đích để khớp trong Gradient Boosting.",
      "D": "Đặc trưng là đầu vào $X$, không phải biến mục tiêu cần khớp.",
      "C": "Tạm xem F là số có thể dịch chuyển. Với F = 9, y = 7 thì tăng F thêm một chút làm lỗi tăng. Đạo hàm bằng 9−7 = 2 nên phải dịch theo chiều âm. Đích của cây mới là −2."
    },
    "8.16": {
      "C": "Random Forest chỉ dùng *tập con ngẫu nhiên* đặc trưng tại mỗi nút, không dùng toàn bộ.",
      "D": "Random Forest chuẩn thường dùng các **cây sâu không cắt tỉa** (bias thấp) rồi giảm phương sai bằng trung bình hóa tổ hợp.",
      "A": "Một cây sâu chỉ có một cách chia. Thêm nhiều cây với cách chia đa dạng mới cho cơ hội trung hòa biến động của nhau."
    },
    "8.17": {
      "D": "AdaBoost cập nhật trọng số mẫu theo hàm mất mát mũ, không dùng khung tối ưu đạo hàm bậc 1 & bậc 2 trên phần dư như XGBoost.",
      "A": "Rừng huấn luyện nhiều cây có thể tiến hành độc lập. XGBoost xây tiếp cây dựa trên dự báo hiện hành.",
      "B": "Bagging tổng hợp dự báo từ các mẫu rút lại. XGBoost có thể lấy mẫu con nhưng vẫn cập nhật theo gradient ở từng vòng."
    },
    "8.8": {
      "A": "Cây đã học thuộc dòng A có thể dự đoán đúng A rất dễ. Dùng cả cây đó để chấm sẽ đánh giá quá lạc quan.",
      "B": "Sau lần rút A, A, C từ ba dòng, B chính là mẫu OOB. Phải dự đoán B rồi so với nhãn mới có lỗi.",
      "D": "Lấy một số cột tại nút liên quan đến đặc trưng. OOB hỏi dòng nào vắng khi rút mẫu cho cây."
    },
    "8.18": {
      "A": "Nếu bỏ hết dữ liệu học thì không có cây để dự đoán OOB. Chỉ từng dòng được giữ ngoài một số cây.",
      "C": "Vẫn cần đặc trưng đầu vào để chạy các cây chưa gặp mẫu này và nhãn để đối chiếu.",
      "D": "Có thể lập ma trận nhầm lẫn từ chính các dự báo OOB. Một bên là cách lấy dự báo, một bên là cách tóm tắt lỗi."
    },
    "8.19": {
      "A": "Thêm cây khác với cho một cây mọc sâu thêm. Mỗi cây mới chỉ góp một phần trong phép tổng hợp.",
      "B": "Nếu cây mới sửa phiếu hòa thành đúng, lỗi có thể giảm. Một từ “luôn” đã loại bỏ trường hợp này.",
      "D": "Với các cây độc lập cùng phương sai, tăng số cây từ 10 lên 20 làm phương sai trung bình giảm một nửa."
    },
    "8.20": {
      "A": "Lấy trung bình các dự báo cùng kỳ vọng không thay đổi kỳ vọng. Sai lệch hệ thống vì thế có thể còn nguyên.",
      "B": "Ví dụ hai dự báo độc lập đều không lệch. Trung bình vẫn không lệch nhưng dao động ít hơn.",
      "D": "Lấy trung bình các cây không cùng sai một kiểu giúp giảm phân tán. Chẳng hạn 6 và 14 trung hòa quanh 10.",
      "C": "Mỗi máy đoán 6 hoặc 14 với khả năng ngang nhau. Sai lệch quanh 10 là ±4, phương sai 16. Hai máy độc lập có trung bình 6, 10 hoặc 14 với xác suất 1/4, 1/2, 1/4. Phương sai mới là 16/4 + 0 + 16/4 = 8."
    }
  },
  "viva": {
    "bootstrap": [
      "Hai lần rút từ hai thẻ có luôn bỏ sót thẻ nào không?",
      "Các kết quả AA, AB, BA, BB đồng khả năng. Hai kết quả giữa có đủ cả hai thẻ. Riêng A vắng chỉ khi BB, xác suất 1/4. Đừng áp tỷ lệ giới hạn 36,8% cho mọi túi."
    ],
    "ket-hop": [
      "Nếu năm cây giống hệt nhau thì bỏ phiếu giúp gì?",
      "Năm phiếu luôn trùng với một phiếu. Khi tất cả cùng sai, đa số cũng sai. Muốn giảm phương sai bằng trung bình cần tạo ra phần sai lệch không hoàn toàn trùng nhau."
    ],
    "rung": [
      "Một cây không lấy cột tuổi ở nút đầu thì khách A đã là OOB chưa?",
      "OOB xét hàng dữ liệu. Cây có thể học trên khách A bằng các cột khác. Việc rút cột ứng viên ở từng nút và rút hàng cho cả cây là hai thao tác riêng."
    ],
    "ada": [
      "Lỗi cây yếu đúng 0,5 làm gì với trọng số trong AdaBoost hai lớp?",
      "Tỷ số (1−ε)/ε bằng 1 nên ln của nó bằng 0. Hệ số bỏ phiếu bằng 0, cả hai hệ số nhân trọng số mẫu đều bằng 1. Vòng này không thêm thông tin."
    ],
    "gradient-boost": [
      "Có phải cây sau lúc nào cũng học y trừ dự đoán?",
      "Với nửa bình phương lỗi thì đúng, vì đạo hàm theo dự đoán là F−y và ta lấy hướng âm. Với lỗi tuyệt đối, khi F khác y, hướng âm chỉ còn dấu của y−F."
    ]
  },
  "python": {
    "s8-b1": "`choice` rút 2.000 hàng, mỗi hàng 10 số. `replace=True` cho phép rút lặp. Trung bình của 10 số ban đầu bằng 760/10 = 76. Hai đầu khoảng lấy theo phân vị của 2.000 trung bình mới, khác với phân vị của 10 số gốc.",
    "s8-b3": "`n_estimators=500` cho 500 cây. Điểm OOB chấm từng hàng bằng các cây không rút trúng nó. `cross_val_score` huấn luyện lại rừng ở từng lượt. Đọc cả năm điểm trước khi xem trung bình và độ lệch chuẩn.",
    "s8-b4": "`arange(1,9)` cho các số từ 1 tới 8. Ngưỡng 3,5 chia đúng ba nhãn âm và năm nhãn dương. Tổng trọng số mẫu sai bằng 0 nên dừng trước phép chia cho 0. Không cần ép máy in một hệ số vô hạn.",
    "s8-b5": "Tách hai cột kết quả. `model.score` là tỷ lệ đúng trên cùng phần giữ lại. `perf_counter` dùng tính khoảng thời gian huấn luyện bằng giây. Tốc độ có thể dao động khi chạy lại, vì thế nên đo nhiều lần trước khi kết luận."
  },
  "checks": {
    "8.12": [
      "Dùng log tự nhiên cho AdaBoost",
      [
        "Đại lượng",
        "Giá trị"
      ],
      [
        [
          "Tỷ lệ đúng",
          "1 − 0,1 = 0,9"
        ],
        [
          "Đúng chia sai",
          "0,9 / 0,1 = 9"
        ],
        [
          "Log",
          "ln 9 ≈ 2,1972"
        ],
        [
          "Hệ số",
          "2,1972 / 2 ≈ 1,0986"
        ]
      ],
      "Nếu dừng ở dòng thứ ba sẽ chọn nhầm 2,2. Kiểm tra ngược bằng e mũ (2 × 1,0986), được xấp xỉ 9."
    ],
    "8.3": [
      "Theo dõi một thẻ cố định",
      [
        "n",
        "Vắng một lượt",
        "Vắng cả túi"
      ],
      [
        [
          2,
          "1/2",
          "0,25"
        ],
        [
          4,
          "3/4",
          "≈ 0,316"
        ],
        [
          10,
          "9/10",
          "≈ 0,349"
        ],
        [
          100,
          "99/100",
          "≈ 0,366"
        ]
      ],
      "Mỗi lượt đều trả thẻ nên cơ hội vắng giữ nguyên. Nhân số ở cột giữa với chính nó đủ n thừa số để ra cột cuối. Khi n rất lớn, cột cuối gần 1/e ≈ 0,368."
    ],
    "8.8": [
      "Mỗi dòng có một nhóm cây được chấm",
      [
        "Dòng",
        "Vắng ở cây",
        "Dự báo OOB",
        "Thật"
      ],
      [
        [
          "A",
          "1, 3, 5",
          "Mua",
          "Mua"
        ],
        [
          "B",
          "2",
          "Mua",
          "Không"
        ],
        [
          "C",
          "1, 4, 5",
          "Không",
          "Không"
        ]
      ],
      "Giả sử đây là phiếu đa số của các cây đủ điều kiện ở mỗi hàng. Chỉ B bị đoán sai, lỗi ngoài túi là 1/3. Nếu một dòng chưa vắng ở cây nào, chưa có phiếu để chấm dòng ấy."
    ],
    "8.13": [
      "Đọc dấu của trọng số phiếu",
      [
        "Lỗi ε",
        "(1−ε)/ε",
        "α"
      ],
      [
        [
          "0,2",
          4,
          "≈ 0,693"
        ],
        [
          "0,5",
          1,
          0
        ],
        [
          "0,8",
          "1/4",
          "≈ −0,693"
        ]
      ],
      "ln 1 = 0. Tỷ số trên 1 cho log dương, dưới 1 cho log âm. Nếu ε bằng 0, phép chia không xác định. Hãy dừng ở bộ phân lớp đã đúng hết thay vì ép tính thêm một phiếu."
    ],
    "8.20": [
      "Bốn tình huống đồng khả năng",
      [
        "Máy 1",
        "Máy 2",
        "Trung bình",
        "Lệch²"
      ],
      [
        [
          6,
          6,
          6,
          16
        ],
        [
          6,
          14,
          10,
          0
        ],
        [
          14,
          6,
          10,
          0
        ],
        [
          14,
          14,
          14,
          16
        ]
      ],
      "Đích là 10. Từng máy luôn lệch 4 nên bình phương lỗi là 16. Sau khi lấy trung bình, có hai hàng trúng đích. Nếu hai máy luôn giống hệt nhau thì hai hàng giữa biến mất và lợi ích cũng mất."
    ],
    "8.11": [
      "Mỗi mẫu ảnh hưởng bao nhiêu ở vòng sau?",
      [
        "Mẫu",
        "Kết quả",
        "Trước",
        "Sau"
      ],
      [
        [
          "A",
          "Đúng",
          "1/4",
          "1/6"
        ],
        [
          "B",
          "Đúng",
          "1/4",
          "1/6"
        ],
        [
          "C",
          "Đúng",
          "1/4",
          "1/6"
        ],
        [
          "D",
          "Sai",
          "1/4",
          "3/6"
        ]
      ],
      "Cộng từng cột trọng số đều được 1. Sau cập nhật, chỉ một dòng D đã có sức nặng bằng cả ba dòng còn lại gộp lại."
    ],
    "8.19": [
      "Thêm một cây bỏ phiếu Không",
      [
        "Phiếu Có",
        "Số cây cũ",
        "Tỷ lệ trước",
        "Tỷ lệ sau"
      ],
      [
        [
          6,
          10,
          "60%",
          "54,55%"
        ],
        [
          600,
          1000,
          "60%",
          "59,94%"
        ]
      ],
      "Cả hai hàng đều giữ số phiếu Có và cộng một vào mẫu số. Độ thay đổi trong rừng lớn nhỏ hơn nhiều. Tỷ lệ phiếu này không phải tỷ lệ lỗi OOB."
    ]
  },
  "solutions": {
    "8.1": {
      "reason": "Học tổ hợp dùng nhiều bộ dự đoán cho cùng một đầu vào rồi ghép các kết quả thành một quyết định chung. Điều cần nhận ra là bước **kết hợp dự đoán**. Từng mô hình con có thể rất đơn giản.",
      "work": "Ba cây dự đoán A, B, A cho cùng một mẫu. Mỗi cây một phiếu thì A có hai phiếu, B có một. Nếu nhãn thật là A, hai cây đúng đã bù cho cây sai. Nếu nhãn thật là B, tổ hợp vẫn sai dù một cây đã đoán đúng.",
      "cases": {
        "A": "Một cây có 100 nút vẫn chỉ tạo một dự báo theo một đường đi. Muốn có tổ hợp cần nhiều bộ dự đoán và quy tắc ghép các đầu ra.",
        "B": "Không bắt buộc dùng biểu quyết. Với đại lượng số, ba dự báo 8, 10, 12 có thể được ghép bằng trung bình 10. Cả hai tình huống đều dùng thông tin từ nhiều mô hình.",
        "C": "Thêm cột tuổi vào dữ liệu có thể giúp một cây phân loại tốt hơn. Nếu vẫn chỉ có một cây, việc tăng số cột chưa tạo thành tổ hợp.",
        "D": "Chọn bớt dòng có thể tạo các tập khác nhau cho các mô hình con. Chỉ giữ một tập nhỏ rồi học một máy thì còn thiếu bước kết hợp."
      },
      "cues": {
        "A": "Một mô hình lớn vẫn chỉ đưa ra một dự báo riêng. Chưa có các dự báo thành phần để ghép.",
        "C": "Thêm cột vào dữ liệu có thể chỉ tạo thêm đầu vào cho cùng một mô hình. Để có tổ hợp còn cần nhiều dự báo thành phần và cách kết hợp chúng.",
        "D": "Rút bớt mẫu cho một mô hình không tự tạo ra các mô hình khác. Có tổ hợp còn dùng từng bộ dữ liệu con có số lượt rút bằng cả tập gốc."
      }
    },
    "8.2": {
      "reason": "Bootstrap chuẩn giữ nguyên số lần rút bằng số dòng gốc. Sau mỗi lần ghi lại mã dòng đã rút, trả dòng đó vào tập để lần sau vẫn có thể gặp nó. Do đó kích thước túi và số dòng khác nhau trong túi có thể khác nhau.",
      "work": "Có bốn thẻ A, B, C, D. Rút A, trả lại, rút tiếp A, D, B. Túi vẫn có bốn vị trí nhưng chỉ ba mã khác nhau. C vắng mặt vì cả bốn lượt đều không chọn nó.",
      "cases": {
        "A": "Nếu không trả lại A thì lần hai không thể có A nữa. Rút đủ bốn thẻ không hoàn lại chỉ đổi thứ tự của bốn mã ban đầu.",
        "B": "Mỗi lượt, xác suất gặp A vẫn là 1/4 bất kể lượt trước ra gì. Có hoàn lại cho phép lặp, chứ không bắt buộc mọi túi đều có mã lặp.",
        "C": "Hai lần A là hai bản của cùng dòng với số liệu giữ nguyên. Tạo ảnh mới bằng cách thêm nhiễu vào ảnh A là một thao tác tăng cường dữ liệu khác.",
        "D": "Chuẩn hóa thay giá trị trong các cột, ví dụ trừ đi trung bình. Bootstrap thay số lần xuất hiện của từng dòng mà không phải tính lại đơn vị đo."
      },
      "cues": {
        "A": "Rút N lần từ N phần tử mà không trả lại sẽ buộc mỗi dòng xuất hiện đúng một lần. Khi ấy không còn dòng nào vắng mặt để đánh giá ngoài túi.",
        "C": "Một dòng có thể được rút nhiều lần mà từng ô trong dòng vẫn y nguyên. Sự ngẫu nhiên nằm ở chỉ số dòng được rút.",
        "D": "Chuẩn hóa đổi giá trị trong các cột. Bootstrap cần thay đổi danh sách những dòng được dùng và số lần mỗi dòng xuất hiện."
      }
    },
    "8.3": {
      "reason": "Chọn trước một dòng cần theo dõi. Một lượt rút có n khả năng ngang nhau, chỉ một khả năng trúng dòng ấy. Muốn dòng đó vắng cả túi, phải tránh nó ở **tất cả n lần**. Vì có hoàn lại nên xác suất tránh ở mỗi lần vẫn là (n − 1)/n.",
      "work": "Với n = 4, mỗi lượt tránh được dòng ấy với xác suất 3/4. Nhân bốn lần được 81/256 ≈ 0,316. Khi n = 100, tính (99/100)¹⁰⁰ ≈ 0,366. Khi n tăng rất lớn, giới hạn của (1 − 1/n)ⁿ là 1/e ≈ 0,368.",
      "cases": {
        "A": "Ở n = 2, vắng trong một lượt có xác suất 0,5. Để vắng trong cả túi hai lượt, phải nhân tiếp 0,5, chỉ còn 0,25.",
        "B": "Lấy 1 trừ xác suất vắng sẽ được xác suất có mặt ít nhất một lần, khoảng 0,632. Hai số cộng bằng 1 vì một dòng hoặc vắng hoặc có mặt.",
        "C": "Đây là xác suất cho một dòng chỉ định. Nếu có nhiều dòng, trung bình khoảng 36,8% số dòng gốc vắng ở một túi lớn. Từng túi không nhất thiết có đúng tỷ lệ này.",
        "D": "Với 10 dòng, xác suất rút trúng một dòng chỉ định trong một lượt là 0,1. Vắng cả 10 lượt lại là 0,9¹⁰ ≈ 0,349."
      },
      "cues": {
        "A": "Hai khả năng có mặt và vắng mặt không mặc nhiên có xác suất bằng nhau. Cần vắng ở tất cả n lần rút mới được tính là vắng khỏi túi.",
        "B": "0,632 tính cả trường hợp xuất hiện một lần lẫn nhiều lần. Đề hỏi phần còn lại, những mẫu không xuất hiện lần nào.",
        "D": "Nếu có 10 dòng, 0,1 là xác suất rút trúng một dòng cụ thể trong một lần. Đề hỏi tránh dòng đó qua toàn bộ các lần rút."
      }
    },
    "8.4": {
      "reason": "Bagging rút riêng một túi bootstrap cho mỗi mô hình. Khi có túi của mình, mô hình có thể học ngay mà không cần xem mô hình trước dự đoán ra sao. Các dự báo chỉ được ghép lại sau bước học.",
      "work": "Tập gốc A, B, C, D cho túi thứ nhất A, A, C, D và túi thứ hai B, C, C, D. Cây đầu không thấy B, cây sau không thấy A. Cả hai cùng gặp C và D nhưng có thể bắt đầu huấn luyện cùng lúc.",
      "cases": {
        "A": "Nếu phải đợi cây trước dự đoán sai ở đâu mới chọn trọng tâm học tiếp thì đó là cơ chế nối tiếp của boosting.",
        "B": "Cùng nguồn dữ liệu không đồng nghĩa với cùng túi. Các túi tình cờ có thể giống nhau, nhưng quy trình phải rút riêng, không sao chép nguyên tập cho tất cả.",
        "C": "Độc lập ở đây chỉ trình tự huấn luyện. Các cây dùng chung một số mẫu nên dự báo của chúng vẫn có thể cùng đúng hoặc cùng sai.",
        "D": "Mỗi cây có thể chọn ngưỡng và nhánh riêng. Gộp các dự báo cuối không đòi hỏi hai cây cập nhật cùng một bộ trọng số trong lúc học."
      },
      "cues": {
        "A": "Chờ mô hình trước sai ở đâu rồi mới học bù sẽ tạo sự phụ thuộc giữa các lượt. Bagging có thể dựng từng mô hình ngay sau khi rút túi của nó.",
        "B": "“Độc lập” nói về việc không phải chờ kết quả của cây khác. Dữ liệu của mỗi cây còn được rút lại, nên số lần xuất hiện của một dòng có thể khác nhau.",
        "D": "Các cây có thể được dựng đồng thời nhưng mỗi cây có quyết định chia riêng. Bước chung là gộp dự đoán sau khi học."
      }
    },
    "8.5": {
      "reason": "Phương sai mô tả mức dự đoán dao động khi ta đổi tập huấn luyện nhưng hỏi lại cùng một đầu vào. Bagging lấy trung bình của nhiều mô hình. Nếu chúng dao động khác nhau, những lần dự báo cao và thấp có thể bù nhau.",
      "work": "Hai cây độc lập cùng có phương sai 8. Tổng dự báo có phương sai 8 + 8 = 16. Để lấy trung bình ta chia dự báo cho 2, nên phương sai phải chia cho 2² = 4, còn 4. Nếu hai cây luôn cho cùng kết quả, trung bình vẫn y như một cây.",
      "cases": {
        "A": "Nếu đích là 10 mà mọi cây trung bình đều dự đoán 12, lấy trung bình vẫn lệch cao 2. Đó là sai lệch có hệ thống, không tự mất khi thêm cây.",
        "B": "Lợi ích rõ nhất khi từng cây nhạy với mẫu học và các dao động không trùng nhau hoàn toàn. Đó là lý do bagging thường dùng với cây sâu.",
        "C": "Hai quan sát có cùng đầu vào có thể khác kết quả vì yếu tố không đo được. Lấy trung bình mô hình không bổ sung thông tin về yếu tố ẩn ấy.",
        "D": "Ví dụ hai cây có thể cùng không lệch ngay từ đầu và phương sai vẫn giảm từ 8 xuống 4. Không có quy tắc buộc hai thành phần giảm bằng nhau."
      },
      "cues": {
        "A": "Nếu mọi mô hình đều có xu hướng dự báo thấp hơn thực tế cùng một lượng, lấy trung bình vẫn giữ lại phần lệch chung ấy.",
        "C": "Nhiễu bất khả quy nằm trong kết quả cần dự đoán ngay cả khi đã biết các đặc trưng. Huấn luyện thêm cây không làm lộ thông tin còn thiếu.",
        "D": "Bias mô tả sai lệch có hệ thống, còn variance đo mức thay đổi theo tập học. Giảm dao động giữa các dự báo chưa buộc hai đại lượng bằng nhau."
      }
    },
    "8.6": {
      "reason": "Nếu một cột quá nổi bật và nút nào cũng được nhìn toàn bộ cột, các cây dễ chọn cùng câu hỏi và mắc cùng lỗi. Rút ngẫu nhiên một tập cột tại từng nút tạo cơ hội cho các cây dùng những cách chia khác nhau.",
      "work": "Có ba cột tuổi, thu nhập và thời gian sử dụng. Giả sử tuổi là lựa chọn mạnh nhất. Nếu mỗi nút thử hai trong ba cột, có một trong ba cặp không chứa tuổi. Cây nhận cặp ấy phải thử cách chia khác ngay ở gốc.",
      "cases": {
        "A": "Bỏ qua cột mạnh nhất ở một nút có thể làm riêng cây đó yếu đi. Độ đúng của từng cây không được bảo đảm tăng.",
        "B": "Nếu hai cây cùng sai trên một mẫu, bỏ phiếu thêm cho cùng lỗi ít giúp ích. Giảm tương quan hướng tới việc các cây ít lặp lại cùng một kiểu sai hơn.",
        "C": "Có thể giữ số cây bằng 100 và chỉ thay số cột ứng viên từ ba xuống hai. Hai tham số này được chọn riêng.",
        "D": "Xét ít cột có thể giảm việc tìm chỗ chia khi học. Khi dự đoán, mỗi nút đã có sẵn một phép thử, không rút lại cặp cột cho từng khách."
      },
      "cues": {
        "A": "Một cây có thể mất cơ hội dùng cột tốt nhất tại một nút. Lợi ích cần xét nằm ở việc nhiều cây có còn mắc cùng lỗi hay không.",
        "C": "Số cột được quyền xét ở một nút và số cây ta dựng là hai quyết định tách biệt. Đổi quyết định đầu vẫn có thể giữ quyết định sau.",
        "D": "Giới hạn cột diễn ra khi tìm cách chia lúc học. Khi dự báo, mỗi nút đã lưu câu hỏi và chỉ cần đọc đặc trưng được chọn."
      }
    },
    "8.7": {
      "reason": "Đề hỏi quy tắc kinh nghiệm cho **phân loại** tại một nút. p đếm số đặc trưng đầu vào. Lấy căn bậc hai của p để ước lượng số cột sẽ bốc thăm làm ứng viên xét chia tại nút ấy.",
      "work": "Với 100 đặc trưng, √100 = 10. Rút khoảng 10 cột, thử các phép chia trên chúng rồi chọn một phép tốt nhất. Sang nút con có thể rút 10 cột khác từ tập ban đầu. Không phải bỏ vĩnh viễn 90 cột còn lại.",
      "cases": {
        "A": "Thử cả 100 đặc trưng có thể dùng trong bagging cây thông thường. Khi ấy không còn yếu tố ngẫu nhiên do giới hạn số cột ở nút.",
        "B": "Tăng số dòng từ 500 lên 5.000 trong khi vẫn có 100 cột thì gợi ý vẫn là 10. Đây là điểm khởi đầu để thử, có thể điều chỉnh bằng xác thực.",
        "C": "Với 64 cột, log₂64 = 6 còn √64 = 8. Lấy log là một cách cài đặt có thể thử, nhưng chữ “luôn” loại bỏ các cách hợp lệ khác.",
        "D": "p/3 là gợi ý cổ điển cho một số thiết lập hồi quy. Với 100 cột, cách đó cho khoảng 33, khác con số 10 của quy tắc phân loại đang hỏi."
      },
      "cues": {
        "A": "Xét cả p cột có thể làm nhiều cây cùng chọn một cột rất mạnh. Câu hỏi muốn biết quy tắc thường dùng để giới hạn danh sách ứng viên.",
        "C": "log₂p có thể là một cấu hình thử nghiệm. Không có điều kiện nào bắt mọi rừng phân loại phải dùng đúng công thức đó.",
        "D": "Hãy chú ý chữ “phân loại”. Quy tắc một phần ba số biến thường được nhắc tới cho rừng hồi quy theo quy ước cổ điển."
      }
    },
    "8.8": {
      "reason": "Với **từng dòng cần chấm**, lọc những cây chưa từng rút dòng ấy vào túi học. Gộp dự đoán của các cây còn lại rồi mới so với nhãn thật. Mỗi dòng có thể có một nhóm cây đủ điều kiện khác nhau.",
      "work": "Theo bảng, A chỉ dùng cây 1, 3, 5 và được dự báo Mua, đúng nhãn. B chỉ dùng cây 2, dự báo Mua nhưng thật là Không. C dùng cây 1, 4, 5 và được dự báo Không, đúng nhãn. Có một dòng sai trên ba dòng chấm được, nên lỗi OOB là 1/3.",
      "cases": {
        "A": "Nếu tính cả cây đã thấy B, một số cây có thể nhớ nhãn của B. Đó là đánh giá trên dữ liệu từng dùng để học, không còn phép thử ngoài túi cho dòng này.",
        "B": "B trả lời những dòng nào bị bỏ ra khỏi một túi cụ thể. Danh sách ấy chưa có dự báo, nhãn đối chiếu hay số lần sai, nên chưa thể là cách tính lỗi.",
        "C": "B chỉ có một phiếu nhưng vẫn tính là một dòng khi lấy tỷ lệ lỗi, ngang A và C. Nếu chưa có cây nào bỏ một dòng, cần ghi nhận dòng đó chưa có dự đoán OOB.",
        "D": "Rút đặc trưng chọn cột để xây nút. Một cây không dùng cột tuổi vẫn có thể đã học từ dòng B, nên không thể dựa vào cột để xét phiếu OOB."
      },
      "cues": {
        "A": "Nếu dùng toàn bộ rừng, một số cây đã nhìn thấy chính dòng đang được chấm. Điểm cao khi ấy có thể do cây đã nhớ dòng này.",
        "B": "B mô tả những dòng vắng mặt với một cây. Để ra lỗi của rừng còn phải đảo cách nhìn, xét từng dòng được dự đoán bởi những cây nào rồi so với nhãn thật.",
        "D": "Không dùng một cột trong một nút khác với chưa từng dùng một dòng để học cả cây. OOB cần kiểm tra theo dòng."
      }
    },
    "8.9": {
      "reason": "Hồi quy yêu cầu một đại lượng số. Bagging thông thường cho mỗi mô hình con trọng lượng bằng nhau. Cộng các dự đoán của cùng một mẫu rồi chia cho số mô hình.",
      "work": "Ba cây trả 2, 3 và 10. Tổng 15 chia 3 được 5. Kiểm tra bằng cách lấy từng dự đoán trừ 5, ta có −3, −2, +5. Tổng bằng 0, đúng tính chất của trung bình.",
      "cases": {
        "A": "Trung vị ở đây là 3. Tăng riêng 10 thành 100 vẫn giữ trung vị 3 nhưng kéo trung bình lên 35. Trung vị phù hợp khi chủ động muốn giảm ảnh hưởng của giá trị cực đoan.",
        "B": "Mỗi cây đóng góp một phần ba. Tăng riêng dự đoán cuối thêm 3 sẽ làm kết quả chung tăng đúng 1. Kết quả không cần trùng dự đoán của bất kỳ cây nào.",
        "C": "Ba số đều khác nhau nên không có số nào giành đa số phiếu. Nếu chúng là nhãn lớp, ta có thể đếm phiếu và xử lý hòa theo quy tắc riêng.",
        "D": "Đổi thứ tự cây thành 10, 3, 2 sẽ làm cách D đổi từ 2 sang 10. Phép trung bình vẫn là 5 vì mọi cây đều được tính."
      },
      "cues": {
        "A": "Trung vị chỉ cần vị trí giữa sau khi sắp thứ tự. Bagging hồi quy thông thường cho mọi dự đoán tham gia vào một tổng với cùng hệ số.",
        "C": "Khi dự đoán là số thực, các cây có thể cho những giá trị rất gần nhau mà không có hai giá trị nào trùng hẳn để bỏ phiếu.",
        "D": "Thứ tự đánh số cây không cho biết cây nào đáng tin hơn. Lấy riêng cây đầu khiến mọi cây được thêm sau đều không có tác dụng."
      }
    },
    "8.10": {
      "reason": "Trong boosting, mô hình mới được giao nhiệm vụ dựa trên kết quả của cả tổ hợp hiện có. Chưa tính xong dự đoán hiện tại thì chưa biết phải sửa hướng nào và bao nhiêu. Vì thế các vòng phụ thuộc nhau theo thứ tự.",
      "work": "Với đích 10, tổ hợp đầu dự đoán 6 nên còn thiếu 4. Cây tiếp theo bù 3, kết quả chung lên 9. Nhiệm vụ kế tiếp chỉ còn bù 1. Nếu cây trước bù tới 5, nhiệm vụ ấy lại là bớt 1.",
      "cases": {
        "A": "Các cây bagging có thể học từ túi riêng một cách độc lập. Ở đây chỉ thay dự báo của cây trước đã làm đổi mục tiêu của cây sau.",
        "B": "Có thể song song hóa việc tính lỗi trên nhiều mẫu trong cùng vòng. Nhưng cần tổng hợp kết quả vòng đó mới xác định được việc của vòng tiếp.",
        "C": "Chữ “tổ hợp” quan trọng. Lấy đích 10 trừ riêng đóng góp 3 sẽ được 7, sai với phần còn thiếu là 10 − (6 + 3) = 1.",
        "D": "Có thể dùng toàn bộ dữ liệu ở mỗi vòng hoặc lấy mẫu theo biến thể. Không có yêu cầu tất cả các vòng phải học từ cùng một túi rút có hoàn lại."
      },
      "cues": {
        "A": "Muốn biết cần sửa phần nào, cây mới phải biết tổ hợp hiện tại đã dự đoán được gì. Đó là mối phụ thuộc giữa hai vòng.",
        "B": "Muốn chạy đồng thời toàn bộ các vòng, ta phải biết trước lỗi của những cây chưa huấn luyện xong. Đây chính là dữ kiện còn thiếu.",
        "D": "Kể cả khi hai lượt cùng nhìn những dòng gốc, trọng số hoặc đích cần khớp có thể đã đổi. Lấy lại đúng một túi bootstrap không phải điều kiện của boosting."
      }
    },
    "8.11": {
      "reason": "Trong AdaBoost nhị phân, mỗi dòng có một mức ảnh hưởng khi học cây tiếp theo. Cây hiện tại đoán sai dòng nào thì dòng ấy được tăng ảnh hưởng tương đối. Nhãn thật vẫn là chuẩn để xác định đúng sai ở mọi vòng.",
      "work": "Bốn mẫu ban đầu mỗi mẫu có trọng số 1/4. Nếu cây sai một mẫu, lỗi ε = 1/4. Theo quy tắc AdaBoost chuẩn, tỷ lệ trọng số mẫu sai so với từng mẫu đúng được nhân với (1 − ε)/ε = 3. Sau chuẩn hóa ta có 3/6 cho mẫu sai và 1/6 cho mỗi mẫu đúng, tổng bằng 1.",
      "cases": {
        "A": "Nếu sửa nhãn thật theo dự báo sai thì không còn căn cứ buộc cây sau sửa lỗi đó. Nhãn vẫn giữ nguyên, chỉ cái giá của việc đoán sai dòng ấy tăng lên.",
        "B": "Trước cập nhật, bỏ sót dòng khó chịu phạt 1/4. Sang vòng sau, bỏ sót cùng dòng phải chịu tới 1/2. Đó là tác động cụ thể của việc đổi trọng số.",
        "C": "Có thể giữ nguyên toàn bộ cột dữ liệu. Bốn trọng số trong ví dụ gắn với bốn dòng, không cho biết có bao nhiêu cột.",
        "D": "Giá trị mất mát có thể đổi khi dự báo đổi. Công thức mất mát mũ của AdaBoost vẫn giữ nguyên qua các vòng."
      },
      "cues": {
        "A": "Đổi nhãn thật theo dự báo của cây sẽ làm mất mốc dùng để phát hiện lỗi. AdaBoost giữ đáp án và đổi mức chú ý dành cho từng mẫu.",
        "C": "Một mẫu khó vẫn có thể có đúng các đặc trưng như trước. Thứ giúp nó ảnh hưởng mạnh hơn ở lượt kế là một hệ số gắn với dòng đó.",
        "D": "Có thể dùng cùng một tiêu chí xuyên suốt các lượt. Giá phải trả khi sai một mẫu thay đổi do hệ số của mẫu ấy được cập nhật."
      }
    },
    "8.12": {
      "reason": "ε là tỷ lệ lỗi có trọng số. Công thức cần tỷ lệ đúng chia tỷ lệ sai, rồi lấy **log tự nhiên và chia đôi**. Cả ba thao tác đều quan trọng, đặc biệt hệ số ½ nằm ngoài log.",
      "work": "Sai 0,1 thì đúng 1 − 0,1 = 0,9. Chia được 0,9/0,1 = 9. Vì 9 = 3² nên ½ ln 9 = ½ × 2 ln 3 = ln 3 ≈ 1,0986. Làm tròn đến một chữ số thập phân được 1,1.",
      "cases": {
        "A": "Để log bằng 0 thì tỷ số phải bằng 1, tức đúng và sai ngang nhau. Lỗi 10% trong đề thấp hơn 50% nên trọng số dương.",
        "B": "Kiểm tra ngược bằng e mũ hai lần hệ số. Với 1,1, ta có exp(2 × 1,1) xấp xỉ 9,03, gần tỷ lệ 9. Chênh lệch nhỏ do làm tròn.",
        "C": "Số này chính là ln 9 làm tròn. Nó sẽ phù hợp với công thức không có hệ số ½. Đề đã viết rõ ½ nên còn một bước chia.",
        "D": "Muốn α = 0,5 thì (1 − ε)/ε = e. Nhân với ε rồi thu các số hạng có ε về cùng phía, ta có 1 = (1 + e)ε. Lỗi phải xấp xỉ 1/3,718 = 0,269 thay vì 0,1."
      },
      "cues": {
        "A": "Muốn log bằng 0 thì đối số phải bằng 1. Với ε = 0,1, tỷ lệ đúng trên sai đang là 0,9/0,1 = 9.",
        "C": "ln 9 xấp xỉ 2,197. Đây mới là kết quả trong bước lấy log, còn hệ số ½ đứng ngoài phép tính.",
        "D": "½ là số nhân trước log. Kết quả chỉ bằng ½ nếu log bằng 1, tức tỷ số trong log bằng e, trong khi đề cho tỷ số 9."
      }
    },
    "8.13": {
      "reason": "Hệ số phiếu là ½ ln((1 − ε)/ε). Nhân với ½ không đổi dấu. Với lỗi nằm giữa 0 và 1, muốn log dương thì tỷ lệ đúng chia sai phải lớn hơn 1. Điều này có nghĩa tổng trọng số mẫu đúng lớn hơn tổng trọng số mẫu sai.",
      "work": "Từ (1 − ε)/ε > 1, nhân hai vế với ε dương được 1 − ε > ε. Chuyển vế thành 1 > 2ε rồi chia 2, thu được ε < 0,5. Thử ε = 0,2 thì tỷ số là 4, hệ số bằng ½ ln 4 ≈ 0,693.",
      "cases": {
        "A": "Nếu ε = 0,8 thì đúng chỉ còn 0,2. Tỷ số 1/4 làm log âm. Đảo dự báo nhị phân có thể cho bộ học khác với lỗi 0,2.",
        "B": "So với mốc một nửa bằng **lỗi có trọng số**. Ở đúng 0,5, hệ số bằng 0. Khi lỗi đúng bằng 0, cần xử lý trường hợp hoàn hảo riêng vì không thể chia cho 0.",
        "C": "Thử ε = 0,99 trước khi tới đầu mút 1. Khi ấy (1 − ε)/ε = 1/99 và α xấp xỉ −2,30. Càng tiến sát 1, hệ số càng âm.",
        "D": "Đổi ε từ 0,2 sang 0,8 đảo tỷ số từ 4 sang 1/4. Log của hai số nghịch đảo trái dấu, nên không thể bỏ qua ε."
      },
      "cues": {
        "A": "Sai nhiều hơn đúng làm tử 1 − ε nhỏ hơn mẫu ε. Logarit của tỷ số nằm giữa 0 và 1 sẽ âm.",
        "C": "Khi sai hết, phần đúng bằng 0. Ta không lấy được logarit hữu hạn của 0 để làm một trọng số dương.",
        "D": "Đổi ε làm tử số và mẫu số thay đổi ngược chiều. Khi hai số đổi thứ tự lớn bé, dấu của logarit cũng đổi."
      }
    },
    "8.14": {
      "reason": "Gradient Boosting hỏi tại dự đoán hiện tại, dịch chuyển đầu ra theo hướng nào thì mất mát giảm. Nó tạo đích cho cây mới từ **âm đạo hàm của mất mát theo dự đoán**. AdaBoost cơ bản diễn tả việc sửa lỗi bằng tăng trọng số tương đối cho mẫu bị phân loại sai.",
      "work": "Cho đích 7 và dự đoán F = 9. Với mất mát ½(7 − F)², đạo hàm theo F là F − 7 = 2. Lấy dấu ngược được −2. Cây mới học cách bớt đi 2 ở mẫu ấy. Nếu dự đoán cũ là 5 thì hướng cần học đổi thành +2.",
      "cases": {
        "A": "Cùng nhãn 7, nếu dãy cây trước cho F = 5 thì cần tăng 2, còn F = 9 lại cần giảm 2. Chỉ rút một túi mẫu mới không cho biết phải dùng dấu nào.",
        "B": "Phần dư xuất hiện vì dùng nửa bình phương. Đổi công thức mất mát sẽ đổi đạo hàm và có thể đổi cả độ lớn cần sửa dù nhãn thật giữ nguyên.",
        "C": "Với phân loại nhị phân và mất mát log, âm đạo hàm theo điểm tuyến tính có thể là y − p. Chẳng hạn y = 1, p = 0,8 cho tín hiệu +0,2.",
        "D": "Một cách cài đặt có thể không đổi trọng số các dòng như AdaBoost. Nhưng tổ hợp vẫn có hệ số đóng góp cho cây mới. Muốn phân biệt hai cách học, hãy xét đích mà cây mới cần khớp."
      },
      "cues": {
        "A": "Bagging có thể khớp các cây riêng biệt mà không cần biết tổ hợp hiện đang sai theo hướng nào. Gradient Boosting cần chính thông tin ấy.",
        "C": "Tên “gradient” nói về cách tìm hướng giảm lỗi. Bài toán phân loại cũng có thể xây hàm mất mát để lấy hướng giảm.",
        "D": "Không nói rõ trọng số nào sẽ dễ lẫn. Điểm quyết định là cây sau được giao học đại lượng gì từ lỗi của tổ hợp trước."
      }
    },
    "8.15": {
      "reason": "Cây mới được cộng vào dự đoán đang có. Với mất mát nửa bình phương, âm đạo hàm theo F là y − F. Đây là **phần còn thiếu có dấu**. Dự đoán thừa thì cây cần đóng góp số âm.",
      "work": "Giá thật 7, tổ hợp dự đoán 9. Phần dư bằng 7 − 9 = −2. Nếu cây khớp được −2 và dùng bước 1 thì 9 + (−2) = 7. Nếu nhầm dấu thành +2 thì thành 11, khoảng cách tới 7 tăng từ 2 lên 4.",
      "cases": {
        "A": "Chỉ khi dự báo đang bằng 0 thì phần dư mới bằng đúng nhãn. Cộng nguyên 7 vào 9 sẽ thành 16, đi xa đích.",
        "B": "Trọng số mẫu quy định mức quan trọng của một sai số trong lúc khớp. Giá trị cần dự báo ở ví dụ này là −2, một mức điều chỉnh có hướng.",
        "C": "Nếu viết lỗi bình phương không có ½ thì đạo hàm âm bằng hai lần phần dư. Hệ số chung có thể đưa vào độ dài bước, hướng và thông tin cần học vẫn do phần dư quyết định.",
        "D": "Có thể rút ngẫu nhiên cột để tìm chỗ chia cây. Các cột là thông tin đầu vào dùng để dự đoán mức sửa cho từng mẫu."
      },
      "cues": {
        "A": "Nếu tổ hợp đã đoán gần đúng, cây mới chỉ cần bổ sung một lượng nhỏ. Cộng lại cả nhãn gốc có thể đẩy kết quả đi quá đích.",
        "B": "Trọng số cho biết mẫu nào có ảnh hưởng mạnh. Cây hồi quy vẫn cần một giá trị có dấu để biết dự đoán cũ cần tăng hay giảm bao nhiêu.",
        "D": "Chọn vài cột ngẫu nhiên chỉ cho biết cây được phép nhìn thông tin gì. Phần dư mới cho biết nó phải học dự đoán điều gì."
      }
    },
    "8.16": {
      "reason": "Cây sâu có thể đổi dự báo mạnh khi thay vài dòng học. Rừng tạo các cây từ những túi mẫu và tập đặc trưng khác nhau, rồi gộp dự đoán. Nếu các cây không cùng dao động một kiểu, kết quả chung bớt nhạy với từng dòng cá biệt.",
      "work": "Tại cùng đầu vào có đích 10, ba cây dự báo 6, 11, 13. Trung bình là 30/3 = 10. Đổi vài dòng khiến cây đầu dự đoán 9 thay vì 6, hai cây sau giữ nguyên. Dự báo của cây đầu tăng 3 nhưng của rừng chỉ tăng 1.",
      "cases": {
        "A": "Một cây sâu đơn lẻ đã là trường hợp chỉ có một cây. Rừng giảm phụ thuộc vào quyết định riêng của nó bằng cách kết hợp thêm cây.",
        "B": "Nếu ba cây đều tăng cùng 3 thì trung bình cũng tăng 3. Vì vậy sự đa dạng do lấy mẫu và chọn cột có vai trò cùng với việc lấy trung bình.",
        "C": "Cho mọi cây luôn xét cột nổi bật nhất có thể khiến chúng chọn cùng câu hỏi đầu tiên. Chọn tập cột ngẫu nhiên giúp giảm tình trạng đó.",
        "D": "Tỉa cành có thể giảm độ phức tạp của một cây. Rừng vẫn có thể dùng nhiều cây sâu chưa tỉa và làm giảm dao động nhờ kết hợp chúng."
      },
      "cues": {
        "A": "Rừng có thể gồm hàng trăm cây. Muốn hiểu vì sao dự báo bớt dao động, hãy xét những sai lệch riêng của từng cây khi cộng lại.",
        "C": "Nếu mọi cây luôn được xét cùng cột tốt nhất, chúng dễ bắt đầu bằng cùng một phép chia. Rừng chủ động tạo khác biệt giữa các cây.",
        "D": "Cây thành phần vẫn có thể mọc rất sâu. Ta có thể làm tổ hợp ít nhạy với tập học ngay cả khi chưa bỏ một nhánh nào."
      }
    },
    "8.17": {
      "reason": "Điểm nhận diện XGBoost trong câu này là cách thêm cây dựa trên mất mát của dự báo hiện có. Nó thuộc họ Gradient Boosting, khai thác cả độ dốc và độ cong của mất mát, đồng thời tính chi phí cho độ phức tạp của cây.",
      "work": "Cho mất mát ½(F − 7)² tại F = 9. Đạo hàm bậc một là 2, bậc hai là 1. Thử thêm mức sửa t, mất mát mới bằng 2 + 2t + ½t². Khi t = −2, phần lỗi này về 0. Trong cả cây còn phải xét nhiều mẫu chung lá và khoản phạt.",
      "cases": {
        "A": "Random Forest có nhiều cây nhưng một cây không cần dự đoán hiện tại của cả rừng để xác định mục tiêu học. Đây là khác biệt về trình tự.",
        "B": "XGBoost có thể lấy mẫu bớt một số dòng. Việc đó chưa biến nó thành bagging vì cây sau vẫn phụ thuộc kết quả trước.",
        "C": "Nếu F thay đổi, đạo hàm bậc một cũng đổi và cây tiếp theo nhận bài toán mới. Tính phụ thuộc qua gradient là dấu hiệu chính để nhận ra họ thuật toán.",
        "D": "AdaBoost cũng ghép cây tuần tự, nhưng ở dạng nhị phân cơ bản ta theo dõi tỷ lệ sai có trọng số và tăng ảnh hưởng các dòng sai. Chỉ thấy nhiều vòng chưa đủ chọn D."
      },
      "cues": {
        "A": "Cả hai có thể dùng rất nhiều cây. Hãy xét cây tiếp theo có phải dựa vào đạo hàm lỗi của tổ hợp hiện tại để chọn cách sửa hay không.",
        "B": "Trong bagging có thể dựng từng cây mà không chờ cây trước. XGBoost phải có dự báo hiện tại để tính tín hiệu học cho vòng kế.",
        "D": "Cả hai đều thuộc boosting. Điểm giúp nhận ra nhánh cụ thể là XGBoost dùng đạo hàm của hàm mục tiêu để xây bước bổ sung."
      }
    },
    "8.18": {
      "reason": "Ước lượng ngoài túi dùng chính những lần một dòng vắng khỏi túi bootstrap của một cây. Đối với riêng cây ấy, dòng đó đóng vai trò dữ liệu chưa thấy. Gộp các dự đoán hợp lệ theo từng dòng giúp ước lượng lỗi ngoài mẫu.",
      "work": "Giả sử dòng A có nhãn Có. Cây 1 và 3 chưa học từ A, cùng dự đoán Không. Cây 2 đã học từ A và dự đoán Có. Gạt phiếu cây 2 ra, dự báo OOB cho A là Không, ghi một lỗi. Nếu ba dòng có phiếu còn lại đều đúng, ta có một lỗi trong bốn dòng đã chấm, tỷ lệ lỗi là 25%.",
      "cases": {
        "A": "Muốn biết cây nào không dùng A thì trước tiên phải có các túi học và cây đã huấn luyện. OOB không thay dữ liệu để học cây.",
        "B": "Một dòng có thể dùng để học cây này và kiểm tra cây khác. Khi dùng OOB nhiều lần để chọn cấu hình, vẫn nên giữ dữ liệu riêng cho lần báo cáo cuối.",
        "C": "Không có đặc trưng của A thì cây 1 và 3 không thể dự đoán cho A. Không có nhãn thật thì không xác định được dự báo ấy đúng hay sai.",
        "D": "Có thể ghi lỗi của A vào ô bỏ sót trong ma trận nhầm lẫn. OOB cho cách tạo dự đoán, ma trận cho cách phân loại và đếm các kết quả ấy."
      },
      "cues": {
        "A": "Các phiếu ngoài túi chỉ xuất hiện sau khi đã dùng tập train rút dữ liệu và dựng cây. Chúng không cung cấp nguyên liệu thay thế để học từ đầu.",
        "C": "Muốn tính lỗi trên một dòng vắng mặt, ta vẫn phải đưa đặc trưng dòng đó vào cây rồi so đầu ra với nhãn thật.",
        "D": "OOB quy định dự báo nào đủ điều kiện để chấm. Ma trận nhầm lẫn trả lời một câu khác, các nhãn thật đã bị nhầm sang nhãn nào."
      }
    },
    "8.19": {
      "reason": "Thêm cây làm trung bình hoặc tỷ lệ bỏ phiếu ổn định dần. Khi đã có nhiều cây, mỗi phiếu mới chỉ chiếm phần nhỏ. Sai lệch chung giữa các cây và nhiễu vẫn còn, nên lỗi ngoài mẫu thường giảm lúc đầu rồi tiến đến một vùng tương đối ổn định.",
      "work": "Có 6 trên 10 cây bỏ phiếu Có. Thêm một phiếu Không làm tỷ lệ từ 60% xuống 6/11 ≈ 54,55%. Với 600 trên 1.000 cây, cùng một phiếu Không chỉ kéo tỷ lệ xuống 600/1.001 ≈ 59,94%. Sức ảnh hưởng của một cây giảm rõ khi rừng lớn.",
      "cases": {
        "A": "Tăng độ sâu một cây có thể làm nó nhớ mẫu học chi tiết hơn. Thêm cây vào rừng không tự thay đổi độ sâu hay các nhánh của những cây đã có.",
        "B": "Với một mẫu thật sự thuộc lớp Có, giả sử đang có 2 phiếu Có và 3 phiếu Không ngoài túi. Sau hai cây mới đều bỏ mẫu đó khi học và đều đoán Có, tỷ số thành 4 so với 3. Lỗi của mẫu này chuyển từ 1 về 0.",
        "C": "Ổn định là xu hướng, không đòi mọi bước đều cải thiện. Các mẫu sát mức hòa vẫn có thể đổi nhãn khi thêm vài cây.",
        "D": "Nếu các dự báo độc lập cùng phương sai 12, trung bình 3 cây có phương sai 4 và trung bình 12 cây có phương sai 1. Tương quan dương làm lợi ích nhỏ đi, không buộc phương sai tăng mạnh."
      },
      "cues": {
        "A": "Thêm một cây vào trung bình khác với cho cây cũ mọc sâu thêm để khớp từng ngoại lệ. Mỗi cây mới chỉ mang một phần nhỏ tổng phiếu.",
        "B": "Một cây mới có thể bỏ qua dòng đang xét khi học và bỏ phiếu đúng cho nó lúc chấm. Lỗi ngoài túi có thể giảm ở bước ấy.",
        "D": "Khi có thêm cây, ta chia tổng cho một số lớn hơn. Các dao động riêng có thể bù nhau thay vì tích lũy như khi cộng thẳng."
      }
    },
    "8.20": {
      "reason": "Bias thấp nghĩa là trung bình dự báo qua nhiều tập học đã gần đích. Variance cao nghĩa là từng lần học còn dao động mạnh quanh mức đó. Bagging lấy trung bình để giảm phần dao động, trong khi mức dự báo trung tâm thường thay đổi ít.",
      "work": "Đích là 10. Hai máy độc lập, mỗi máy có thể trả 6 hoặc 14 với xác suất ngang nhau. Một máy luôn lệch 4 nên lỗi bình phương là 16. Trung bình hai máy có bốn khả năng đồng xác suất là 6, 10, 10, 14. Lỗi bình phương trung bình còn (16 + 0 + 0 + 16)/4 = 8.",
      "cases": {
        "A": "Trước và sau khi gộp, kỳ vọng dự báo đều bằng 10 nên bias đều bằng 0. Phần giảm từ 16 xuống 8 không thể do giảm bias.",
        "B": "Đánh đổi bằng cách làm từng mô hình đơn giản hơn có thể tăng bias. Phép trung bình trong ví dụ giữ nguyên cả hai máy và không buộc bias tăng.",
        "C": "Hai dự báo lệch về hai phía bù được cho nhau ở hai hàng giữa của bảng. Nếu các máy luôn sai giống hệt nhau thì lợi ích này mất đi.",
        "D": "Ví dụ đã cho bias giữ nguyên và variance giảm một nửa. Không có cơ chế nào trong việc lấy trung bình bắt buộc cả hai cùng tăng."
      },
      "cues": {
        "A": "Đề đã nói sai lệch trung bình thấp. Phần còn lớn là mức thay đổi của mô hình khi ta thay tập huấn luyện.",
        "B": "Ta có thể giữ nguyên độ phức tạp của từng mô hình rồi gộp dự báo của chúng. Không có điều kiện nào bắt buộc phải tăng lệch hệ thống.",
        "D": "Nếu hai mô hình thường dao động về hai phía của cùng một giá trị, lấy trung bình có thể cho kết quả ổn định hơn rất nhiều."
      }
    }
  }
};
