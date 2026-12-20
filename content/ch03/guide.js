COURSE[3].guide = {
  "lessons": {
    "gd": [
      "Đứng ở x = 3 trên đường cao x². Đi sang trái 0,1 thì lên hay xuống?",
      "Tính 3² = 9 và 2,9² = 8,41. Đi trái thì thấp hơn. Độ dốc trung bình là (8,41 − 9)/(2,9 − 3) = 5,9. Thu đoạn lại gần 0, độ dốc tiến tới 6. Trừ đi một phần của 6 giúp đi xuống.",
      "Vì sao đạo hàm của x² bằng 2x?",
      "Thêm h khác 0, bình phương tăng 2xh + h². Chia cho h được 2x + h. Cho h tiến về 0 còn 2x.",
      [
        "3.21",
        "3.23",
        "3.26"
      ]
    ],
    "batch": [
      "Có 5 trang lỗi, muốn sửa sau mỗi 2 trang. Cần dừng bút mấy lần?",
      "Gom (1,2), (3,4) và (5). Nếu giữ nhóm lẻ thì có ba lần sửa trong một lượt qua toàn bộ dữ liệu, gọi là epoch. Trung bình nhóm cuối chia cho 1 vì chỉ có một mẫu.",
      "Vì sao hai mẫu có thể bảo sửa theo hướng ngược nhau?",
      "Mỗi mẫu góp độ dốc riêng. Nếu hai giá trị là 3 và −1 thì trung bình là 1. Cập nhật theo riêng mẫu thứ hai đi ngược hướng trung bình.",
      [
        "3.22"
      ]
    ],
    "pla": [
      "Mẫu có x = 2 cần dấu cộng, nhưng w = −1 cho điểm −2. Thêm gì để điểm tăng?",
      "Với y = +1 và bước 1, cộng yx = 2 vào w, được 1. Điểm mới 2 đã dương. Trong nhiều chiều, tích có dấu trên chính mẫu tăng η‖x‖² nếu y là ±1.",
      "Vì sao sửa mẫu này có thể làm sai mẫu khác?",
      "Mọi điểm dùng chung w. Nếu mẫu khác cần dấu âm và x cũng dương thì đổi dấu w có thể làm mất dự đoán đúng cũ.",
      [
        "3.24",
        "3.27",
        "3.28",
        "3.29",
        "3.30"
      ]
    ],
    "mlp": [
      "Hai cảm biến lần lượt báo −2 và 3. Nếu chỉ giữ tín hiệu dương rồi cộng, kết quả có bằng cộng trước rồi chặn không?",
      "Chặn từng số bằng ReLU được 0 và 3, tổng là 3. Cộng trước được 1 rồi chặn vẫn là 1. Hàm phi tuyến ở giữa thay đổi phép tính mà tầng sau có thể biểu diễn.",
      "Với hai tầng đều chỉ nhân rồi cộng thì sao?",
      "Nếu h = 2x + 1 và y = 3h − 2, thế vào được 6x + 1. Hai tầng vẫn gộp thành một phép tuyến tính có hệ số chặn.",
      [
        "4.21",
        "4.26",
        "4.27",
        "4.28"
      ]
    ],
    "forward": [
      "Một cột có 2 số đi qua bảng 2 hàng, rồi qua bảng 1 hàng. Dự đoán cuối có mấy số?",
      "Hãy đặt hai kích thước sát nhau. (2 × 2)(2 × 1) có hai số ở giữa trùng nhau nên nhân được, còn 2 × 1. Lần sau (1 × 2)(2 × 1) còn 1 × 1. Bias cần một số cho mỗi hàng.",
      "Nếu đổi thứ tự hai bảng có gì hỏng?",
      "Ma trận 2 × 2 không thể nhân bên trái bảng 1 × 2. Hai chiều trong là 2 và 1, chưa khớp.",
      [
        "4.22",
        "4.24"
      ]
    ],
    "backprop": [
      "Máy đoán 3, đích 5. Nếu tăng dự đoán lên 3,1, nửa bình phương lỗi tăng hay giảm?",
      "Giá trị cũ 2, mới 1,805. Tốc độ thay đổi gần −2. Giữ đầu vào tầng cuối (1,2) cố định, tăng hệ số thứ hai một chút tác động gấp đôi hệ số thứ nhất, nên hai đạo hàm là −2 và −4.",
      "Đạo hàm âm có phải cập nhật giảm trọng số?",
      "Bước hạ gradient trừ đạo hàm. Trừ số âm làm trọng số tăng, từ đó nâng dự đoán về phía 5.",
      [
        "4.23",
        "4.25",
        "4.26"
      ]
    ]
  },
  "questions": {
    "1.7": [
      "Đọc mũi tên là thay giá trị cũ bằng kết quả bên phải. Hệ số đứng trước độ dốc điều chỉnh mức dịch chuyển.",
      "w = 3, độ dốc 4, η = 0,2 thì sao?",
      "Bước bằng 0,8 nên w mới là 2,2."
    ],
    "1.18": [
      "Với L = w², quy tắc là w mới = (1−2η)w. Chọn η = 1,2 được hệ số −1,4, vừa đảo dấu vừa tăng độ lớn.",
      "Vẫn với L = w², nếu bắt đầu tại 1 nhưng hạ η xuống 0,25 thì sau hai bước còn bao nhiêu?",
      "Hệ số mới là 1 − 2 × 0,25 = 0,5. Sau hai bước w lần lượt là 0,5 rồi 0,25, lỗi còn 0,25² = 0,0625."
    ],
    "3.1": [
      "Cần tìm vị trí có giá trị hàm nhỏ. Với (w−2)², ở 3 độ dốc dương nên lùi về phía 2.",
      "Bắt đầu ở 1 thì sao?",
      "Độ dốc −2. Trừ một phần của −2 làm w tăng, cũng về phía 2 khi bước đủ nhỏ."
    ],
    "3.2": [
      "Giữ gradient là 5. η từ 0,1 lên 0,2 làm độ dài bước từ 0,5 lên 1.",
      "Nếu độ dốc bằng 0?",
      "Tích bằng 0 bất kể η hữu hạn. Tốc độ học không phải độ dài thực tế."
    ],
    "3.3": [
      "Lấy w = 5, gradient = 2 và η = 0,1. Trừ đi 0,2 cho 4,8. Dấu cộng sẽ thành 5,2, còn bỏ w cũ sẽ nhảy tới 0,2.",
      "Vẫn bắt đầu tại 5 với η = 0,1 nhưng đổi hàm thành L = (w−6)². Đi về đâu?",
      "Độ dốc tại 5 là 2 × (5−6) = −2. Cập nhật 5 − 0,1 × (−2) = 5,2. Trên trục số ta đi sang phải, gần 6 hơn. Giá trị hàm giảm từ 1 xuống (5,2−6)² = 0,64."
    ],
    "3.4": [
      "Gradient rất nhỏ báo không còn hướng giảm mạnh ở gần. Đây là tiêu chí dừng thực dụng.",
      "Tại 0 của −w², độ dốc cũng bằng 0. Có cực tiểu không?",
      "Đó là cực đại. Ở hai phía, thay w bằng 0,1 hoặc −0,1 đều cho −0,01, thấp hơn giá trị 0 tại giữa. Độ dốc bằng 0 chỉ là dấu hiệu để kiểm tra tiếp."
    ],
    "3.5": [
      "Với độ dốc 2, η = 0,0001 chỉ dịch 0,0002 mỗi bước tại vị trí ấy.",
      "Nếu giữ độ dốc 2 trong 100 bước?",
      "Tổng dịch 0,02, nhỏ nhưng vẫn khác 0."
    ],
    "3.6": [
      "Với w², w = 1 và η = 1, bước đầu nhảy qua đáy 0 tới −1 rồi lại về 1.",
      "Đổi η thành 0,5?",
      "Trừ nửa của 2 được 0 ngay bước đầu. Giá trị tốt phụ thuộc hàm."
    ],
    "3.7": [
      "Batch ở đây nghĩa là toàn lô. Cộng độ dốc trên mọi dòng học tại cùng w, chia cho số dòng rồi mới cập nhật.",
      "30 dòng học, 10 test. Mẫu số?",
      "30. Không đưa 10 dòng kiểm tra vào gradient."
    ],
    "3.8": [
      "Mỗi dòng mất 2 phép tính thì N dòng mất 2N. Ký hiệu O(N) giữ tốc độ tăng theo N, bỏ hệ số cố định.",
      "Nếu gấp đôi số dòng?",
      "Một bước toàn lô tốn khoảng gấp đôi khi chi phí mỗi dòng giữ nguyên."
    ],
    "3.9": [
      "SGD cổ điển rút một mẫu để tính một bước, chẳng hạn chỉ dùng mẫu thứ 7 trong 100 mẫu.",
      "Dùng 10 mẫu một lần thì sao?",
      "Đã chuyển sang lô nhỏ. Trong thực tế người ta đôi khi cũng gọi rộng là SGD."
    ],
    "3.10": [
      "Đếm chi phí trước lần sửa đầu tiên. SGD có thể sửa sau một dòng thay vì chờ 1.000 dòng.",
      "Một lần sửa rẻ có chắc tổng thời gian ít hơn?",
      "Không. Độ dốc nhiễu có thể khiến cần nhiều lần sửa hơn."
    ],
    "3.11": [
      "Lô 16 trong 1.600 mẫu dùng trung bình như toàn lô nhưng cập nhật trước khi quét hết như SGD.",
      "Hai đầu của kích thước lô là gì?",
      "1 là từng mẫu. 1.600 là toàn lô."
    ],
    "3.12": [
      "Gắn tên người với đúng mô hình lịch sử. Perceptron của Frank Rosenblatt tạo quyết định hai lớp bằng tổng có trọng số và ngưỡng.",
      "Mô hình này có tự tạo nhiều tầng ẩn không?",
      "Bản nguyên thủy học một bộ phân lớp tuyến tính, khác mạng nhiều tầng."
    ],
    "3.13": [
      "Xét hai kết quả có thể của dấu, chẳng hạn chấp nhận hoặc từ chối. Đây là nhãn rời rạc.",
      "Dùng một perceptron hai nhãn để trả ba tên quả được không?",
      "Một dấu chỉ mã hóa hai phía. Cần mở rộng như một bộ cho mỗi lớp."
    ],
    "3.14": [
      "Sau khi gộp bias, nhân từng cặp w và x rồi cộng. Với (−3,2) và (1,2) được 1, dấu dương.",
      "Giữ trọng số (−3,2) nhưng đổi đầu vào mở rộng thành (1,3). Điểm số và nhãn là gì?",
      "Nhân rồi cộng được −3 × 1 + 2 × 3 = 3. Vì 3 dương, nhãn nhận được là +1."
    ],
    "3.15": [
      "Nếu y = −1, x = 2 và w = 1, cộng yx được −1. Điểm mới −2 đúng phía. Trừ yx lại thành 3.",
      "Nếu η = 0,25?",
      "w mới bằng 0,5. Điểm vẫn dương dù đã tiến đúng hướng."
    ],
    "3.16": [
      "Cần tồn tại một đường thẳng hoặc siêu phẳng tách hai lớp với lề dương trên tập hữu hạn.",
      "Thêm mẫu âm ở vị trí 3,5 vào ví dụ có hai mẫu dương ở 3 và 4. Một ngưỡng trên trục số còn đủ không?",
      "Không. Nếu 3 và 4 cùng ở một phía của ngưỡng, mọi điểm giữa chúng, kể cả 3,5, cũng nằm phía đó. Ta không thể gán riêng nhãn âm cho điểm nằm giữa bằng một ngưỡng."
    ],
    "3.19": [
      "Từ khóa là trực tuyến. Có thể dùng ngay dữ liệu vừa tới để cập nhật, không phải đợi đủ 50.000 dòng.",
      "Nếu đợi mỗi 32 dòng?",
      "Đó là cách xử lý trực tuyến theo lô nhỏ, có độ trễ trước lần cập nhật."
    ],
    "3.20": [
      "Một lần cập nhật dùng hết 50 mẫu. Cần tìm số nhóm, tức 1.000 chia 50. Nhân ngược 20 × 50 kiểm lại.",
      "1.003 mẫu, giữ lô cuối?",
      "20 lô đủ và 1 lô 3 mẫu, tổng 21."
    ],
    "4.1": [
      "Trong 2 × 7, nếu máy nhận số đo 7 và tự học hệ số 2 thì 7 là x, dữ liệu vào.",
      "Thay mẫu mới đo được 9 khi dự đoán?",
      "x đổi sang 9, trọng số 2 giữ nguyên."
    ],
    "4.2": [
      "Chỉ số i ghép wᵢ với đúng xᵢ. Ở 3x₁ − 2x₂, trọng số nối từ đầu vào thứ hai là −2.",
      "Nếu chỉ giảm x₂ từ 5 xuống 3 trong biểu thức 3x₁ − 2x₂ thì tổng thay đổi thế nào?",
      "x₂ giảm 2 nên tổng tăng (−2) × (−2) = 4. Với x₁ = 4, tổng đi từ 2 lên 6."
    ],
    "4.3": [
      "ReLU của 2x − 6 bắt đầu dương khi x vượt 3. Chính phần cộng −6 làm dịch ngưỡng.",
      "Bỏ bias thì ngưỡng nào?",
      "2x > 0 khi x > 0, ngưỡng trở về 0."
    ],
    "4.4": [
      "Lần theo dữ liệu từ ngoài vào. Ảnh 2 × 3 trải phẳng thành sáu giá trị đưa vào tầng đầu tiên.",
      "Ảnh xám 3 × 3 trải phẳng?",
      "9 số đầu vào, chưa nói số nơ-ron ẩn."
    ],
    "4.5": [
      "Với mạng 4 → 3 → 1, giá trị ở đầu phải là dự báo được so với đáp án thật.",
      "Nếu cần xác suất ba lớp theo softmax?",
      "Dùng ba đầu ra cho ba xác suất có tổng bằng 1."
    ],
    "4.6": [
      "Ở 2 → 5 → 3 → 1, bỏ hai đầu thì còn các tầng rộng 5 và 3.",
      "Mạng 2 → 1 có bao nhiêu tầng ẩn?",
      "Không còn tầng nào ở giữa."
    ],
    "4.7": [
      "Bảng học cho số đo và nhãn. Giá trị h = ReLU(Wx+b) do mạng tạo khi chạy, không có sẵn trong bảng.",
      "Có in được h ra không?",
      "Có. Ẩn chỉ nói vai trò trung gian, không có nghĩa là bí mật hay luôn bằng 0."
    ],
    "4.8": [
      "Một nơ-ron có thể phát hiện x₁ lớn hơn x₂ bằng ReLU(x₁−x₂). Tầng sau dùng đặc trưng đó.",
      "Nếu x₁ = 2, x₂ = 5?",
      "Chênh −3 bị chặn thành 0. Đây là biến đổi đặc trưng."
    ],
    "4.9": [
      "Đếm số phần tử trong ngoặc trước, đọc giá trị từng phần tử sau. Có hai độ rộng 3 rồi 2.",
      "Cấu hình (5,) khác gì?",
      "Chỉ một tầng ẩn rộng 5 dù tổng số nơ-ron ẩn cũng là 5."
    ],
    "4.10": [
      "Ghép các lần chặn và trộn tín hiệu tạo được nhiều vùng đáp ứng. Ví dụ ReLU(x) + ReLU(−x) cho hình chữ V.",
      "Thay tổng bằng hiệu ReLU(x) − ReLU(−x) thì còn hình chữ V không?",
      "Khi x dương, hiệu bằng x − 0. Khi x âm, hiệu bằng 0 − (−x). Cả hai cùng bằng x và tại 0 cũng khớp, nên đồ thị trở về đường thẳng."
    ],
    "4.11": [
      "Thay hai tầng vào nhau. 3(2x+1)+4 = 6x+7. Tăng số tầng kiểu này chưa tạo độ cong.",
      "Chèn ReLU giữa hai tầng?",
      "Với x nhỏ hơn −0,5, phần giữa bị chặn. Đồ thị có thể gãy tại −0,5."
    ],
    "4.12": [
      "Đề hỏi số dây nối. Bảng đặt 3 nguồn vào theo hàng và 5 nơ-ron theo cột. Mỗi ô biểu diễn một dây.",
      "Tính thêm bias?",
      "Thêm một hàng bias, mỗi cột thêm một số. Có 15 + 5 = 20 tham số."
    ],
    "4.13": [
      "Khi w đã biết, thế x để tính lần lượt giá trị ẩn rồi dự đoán. Chưa cần biết nhãn thật.",
      "Không có y thì dự đoán được chứ?",
      "Được. Chỉ thiếu căn cứ tính lỗi có giám sát."
    ],
    "4.14": [
      "Đoán 3 khi thật 5. Hàm nửa bình phương biến chênh 2 thành một mức phạt 2.",
      "Nếu đoán 4?",
      "Mức phạt bằng 0,5 vì chênh còn 1."
    ],
    "4.15": [
      "Đầu ra 3, đích 5. Đạo hàm lỗi theo dự đoán là −2. Nhân tiếp độ nhạy của từng kết nối để tìm gradient.",
      "Tính xong gradient thì w đã đổi chưa?",
      "Chưa. Cần bộ tối ưu thực hiện bước cập nhật."
    ],
    "4.16": [
      "Muốn biết tầng đầu ảnh hưởng lỗi thế nào, bắt đầu từ lỗi ở đầu ra và nhân ngược qua các tầng.",
      "Lượt nào cần chạy trước?",
      "Chạy xuôi để có tín hiệu từng tầng, lưu lại cho phép tính ngược."
    ],
    "4.17": [
      "Khi gradient bằng −4, w = 1 và η = 0,1, bước tối ưu cho 1 − 0,1 × (−4) = 1,4.",
      "Đặt η = 0?",
      "Trọng số đứng yên dù gradient vẫn âm."
    ],
    "4.18": [
      "Huấn luyện chọn tham số để dự đoán trả giá ít hơn theo loss đã định. Thêm tầng chỉ đổi tập mô hình có thể thử.",
      "Loss học giảm còn test tăng?",
      "Có thể quá khớp. Giảm mục tiêu huấn luyện chưa bảo đảm tổng quát hóa."
    ],
    "4.19": [
      "I₂ là bảng đơn vị, hai hàng lần lượt chọn 1 rồi 2. Cả hai qua ReLU giữ nguyên. Nhân hàng cuối [1,1] được 1 + 2 = 3.",
      "Đổi x thành (−1,2)ᵀ?",
      "Tầng ẩn trả (0,2)ᵀ nên dự đoán là 2."
    ],
    "4.20": [
      "Đạo hàm theo ŷ phải nhân thêm −1 do trong ngoặc là y−ŷ. Được ŷ−y = −2. Nhân hàng [1,2] giữ kích thước 1 × 2 của W².",
      "Nếu đích là 1?",
      "Đầu ra vẫn 3, sai lệch 2, gradient là [2,4]. Đây là tình huống A sẽ phù hợp."
    ]
  },
  "notes": {
    "1.18": {
      "C": "Trong thuật toán Gradient Descent cơ bản, $\\eta$ là hằng số cố định do người dùng đặt trước (muốn tự điều chỉnh phải dùng các thuật toán tối ưu nâng cao như AdaGrad, RMSProp, Adam hoặc dùng lịch giảm tốc độ học *learning rate schedule*).",
      "A": "Ví dụ w² với η = 1 dao động giữa hai phía cùng độ cao, đủ bác bỏ chữ giảm đều.",
      "D": "Một mô hình đủ khả năng khớp vẫn có thể nhảy qua nghiệm vì bước quá lớn."
    },
    "3.1": {
      "A": "Là mục tiêu của các thuật toán như **PCA** (Phân tích thành phần chính), t-SNE, UMAP (Chương 6).",
      "C": "Phân cụm là một **nhiệm vụ học không giám sát** (như K-means, DBSCAN), còn Gradient Descent là **công cụ tối ưu hóa toán học**.",
      "D": "Gradient Descent trả về vector tham số tối ưu $w^*$, không phải công cụ vẽ biểu đồ dữ liệu."
    },
    "3.2": {
      "B": "Thường ký hiệu là $T$, `max_iter` hoặc `epochs` (chỉ số bước hiện tại là $t$).",
      "D": "Là thước đo đánh giá hiệu năng (Accuracy) trên bài toán phân loại, không phải tham số của thuật toán tối ưu.",
      "A": "Cùng 100 dòng trong bảng, đổi η từ 0,1 thành 0,2 vẫn có 100 dòng."
    },
    "3.3": {
      "A": "Dấu cộng là thuật toán **Gradient Ascent (Leo dốc)** dùng để tìm **cực đại** (như cực đại hóa Log-Likelihood), không phải tìm cực tiểu.",
      "B": "w = 5 nhưng công thức này chỉ cho 0,2. Nó mất mốc xuất phát 5.",
      "D": "Nếu đã tới nghiệm w = 5 có độ dốc 0, gán như D sẽ nhảy khỏi nghiệm về 0."
    },
    "3.4": {
      "B": "Khi quét hết tập dữ liệu $1$ lượt (xong $1$ epoch), thuật toán vẫn tiếp tục lặp lại sang epoch thứ $2, 3, \\dots$ cho đến khi hội tụ.",
      "C": "Không có quy chuẩn nào bắt buộc sai số phải bằng $1$ (tùy bài toán và đơn vị đo, sai số tốt có thể là $0{,}001$ hoặc $50$).",
      "D": "Nếu đặt $\\eta = 0$ thì $w_{t+1} = w_t - 0 = w_t$ — mô hình đứng im tại chỗ ngay cả khi chưa hề chạm đáy cực tiểu."
    },
    "3.5": {
      "C": "Trên giấy, tích của hai số khác 0 vẫn khác 0. Nếu η = 0,0001 và độ dốc 2, ta vẫn trừ 0,0002. Hai trường hợp cho bước bằng 0 là η bằng 0 hoặc chính gradient bằng 0. Máy tính còn có thể làm tròn mất một bước cực nhỏ.",
      "D": "Với hàm không lồi có nhiều hố trũng, bước nhỏ chỉ giúp trượt êm vào hố gần điểm xuất phát nhất (có thể là cực tiểu địa phương) chứ không đảm bảo tìm ra cực tiểu toàn cục.",
      "A": "Ở w² với η = 0,001, mỗi bước nhân w với 0,998. Độ lớn giảm chậm chứ không lớn dần."
    },
    "3.6": {
      "A": "Với chính L = w², tăng η lên 1,5 thì w mới bằng w − 1,5 × 2w = −2w. Từ 1 ta đến −2 rồi 4. Lỗi đi từ 1 lên 4 rồi 16, tức là phân kỳ.",
      "B": "Thử so ba bước đầu cùng xuất phát tại w = 1. Với η bằng 0,5, 1 và 1,5, điểm đến lần lượt là 0, −1 và −2.",
      "D": "Gradient tại w = 1 bằng 2 cho cả ba cách chọn η. Chỉ sau khi di chuyển đến những vị trí khác nhau, ta mới nhận các gradient khác nhau."
    },
    "3.7": {
      "A": "Nếu tập học có 100 ảnh và cứ xem một ảnh ta sửa ngay, một lượt có 100 lần sửa. Đây là SGD cổ điển. Batch GD chỉ sửa một lần sau cả 100 ảnh.",
      "B": "Chia 100 ảnh thành lô 10 cho 10 lần cập nhật. Khi lô chứa đủ 100 ảnh thì mini-batch mới trùng cách tính toàn lô.",
      "D": "Mở test để tính gradient khiến đáp án kiểm tra tham gia học."
    },
    "3.8": {
      "A": "Đây là độ phức tạp theo $N$ cho $1$ bước cập nhật của **SGD** (chỉ đọc đúng $1$ mẫu nên không phụ thuộc vào tổng số mẫu $N$).",
      "B": "Thường gặp ở thuật toán tìm kiếm nhị phân hoặc cấu trúc cây cân bằng, không phải phép cộng gradient trên $N$ mẫu.",
      "D": "Nếu phải so từng mẫu với mọi mẫu mới có khoảng N² cặp. Ở đây chỉ cần cộng N đóng góp."
    },
    "3.9": {
      "C": "Là **Mini-batch GD** (tuy trong thư viện thực tế đôi khi gọi chung lớp tối ưu là `SGD`, nhưng về mặt lý thuyết phân biệt 3 biến thể thì SGD cổ điển dùng đúng $1$ mẫu).",
      "A": "Cộng cả 100 gradient rồi mới chỉnh một lần là toàn lô.",
      "D": "Dùng test để sửa trọng số sẽ biến dữ liệu kiểm tra thành dữ liệu học."
    },
    "3.10": {
      "C": "Vẫn phải chọn mức sửa. Với gradient mẫu bằng 3, tốc độ học 0,1 cho bước 0,3. Hạ tốc độ xuống 0,01 thì bước còn 0,03, dù vẫn chỉ dùng một mẫu.",
      "D": "Gradient $\\nabla \\ell(f_w(x_i), y_i)$ được tính trực tiếp từ chính mẫu dữ liệu $(x_i, y_i)$.",
      "A": "Ngay cả độ dốc tính chính xác cũng có thể dừng ở một cực tiểu cục bộ của hàm không lồi."
    },
    "3.11": {
      "A": "Là hai mô hình học máy có giám sát (phân loại/hồi quy), không phải thuật toán tối ưu hóa.",
      "B": "Cây quyết định (ID3, CART) dùng tiêu chí chia nhánh rời rạc (Entropy, Gini), không huấn luyện bằng Gradient Descent.",
      "D": "Là hai thuật toán Học không giám sát (giảm chiều và phân cụm)."
    },
    "3.13": {
      "A": "Hồi quy tuyến tính xuất ra con số thực liên tục $\\hat{y} = w^T x + b$ (dùng hàm đồng nhất), còn Perceptron áp thêm hàm bước nhảy lấy dấu $\\operatorname{sign}(\\cdot)$ để xuất ra nhãn rời rạc $\\pm 1$.",
      "C": "Phân cụm là học không giám sát (không có nhãn), còn Perceptron bắt buộc cần nhãn thật $y \\in \\{-1, +1\\}$ để biết mẫu nào bị đoán sai mà sửa $w$.",
      "D": "Giảm chiều biến nhiều tọa độ thành ít tọa độ. PLA dùng dấu để gán nhãn đã cho."
    },
    "3.14": {
      "A": "Khoảng cách luôn không âm ($\\ge 0$) nên không cho biết điểm nằm ở nửa không gian dương hay âm của siêu phẳng.",
      "C": "Hai điểm số −2 và 3 có trung bình 0,5. Perceptron gán nhãn riêng bằng dấu từng điểm, nên đầu ra là −1 và +1. Không cần tính trung bình lớp.",
      "D": "Hàm sigmoid $\\sigma(z) = \\frac{1}{1+e^{-z}}$ dùng trong **Hồi quy Logistic** (Chương 5) để biến điểm số thành xác suất thuộc $(0, 1)$, không phải hàm kích hoạt của Perceptron gốc."
    },
    "3.15": {
      "A": "Dấu trừ làm điểm có dấu **giảm thêm** $-\\|x\\|_2^2$, khiến mẫu đã sai lại càng sai nặng hơn.",
      "B": "Phép nhân $xw$ không hợp lệ về kích thước vector cột và không phải dạng cộng cập nhật của PLA.",
      "C": "Dùng chính ví dụ y = −1, w = 1 và x = 2. Công thức này cho 1 + (−1) × 1 = 0. Đổi x thành 10 vẫn ra 0 vì x vắng mặt. Cách sửa đúng phải tính đến mẫu vừa bị đoán sai.",
      "D": "Nhân điểm wx với y để kiểm dấu. Trước khi sửa có (−1) × 2 = −2, sau khi sửa có (−1) × (−2) = 2. Phần tăng bằng 4, đúng bằng x². Dấu dương của tích mới cho biết đã sửa đúng mẫu này."
    },
    "3.16": {
      "C": "Chuẩn hóa thang đo là phép biến đổi tuyến tính, không biến dữ liệu phi tuyến (như XOR) thành phân tách tuyến tính được.",
      "D": "Giảm $\\eta$ chỉ thay đổi tỉ lệ độ lớn vector $w$, không làm thay đổi bản chất siêu phẳng hay giúp PLA giải được dữ liệu không tách tuyến tính.",
      "B": "Hai nhóm điểm đối diện theo đường chéo của hình vuông có thể cân bằng 2–2 nhưng không tách được bằng một đường thẳng."
    },
    "3.19": {
      "A": "Một bước toàn lô cần đóng góp của cả 50.000 mẫu tại cùng bộ trọng số. Nếu yêu cầu là vừa nhận một dòng vừa cập nhật thì chờ gom toàn bộ sẽ làm chậm lần sửa đầu.",
      "B": "Đặt $\\eta = 0$ khiến $w_{\\text{mới}} = w + 0 \\cdot yx = w$ — trọng số bị đóng băng hoàn toàn, mô hình không học được gì cả.",
      "C": "Giải cả hệ phương trình theo lô đòi tổng hợp dữ liệu. Đề cần cập nhật khi từng mẫu tới."
    },
    "3.20": {
      "A": "Đây là kích thước của $1$ mini-batch ($k$), không phải số lần cập nhật.",
      "B": "Đây là số lần cập nhật trong $1$ epoch của **SGD** (khi $k = 1$).",
      "C": "Chỉ đúng nếu kích thước mini-batch là $k = 2$ ($1.000 / 2 = 500$)."
    },
    "1.7": {
      "A": "∇L còn phụ thuộc vị trí. Ở đáy nó có thể bằng 0 trong khi η vẫn bằng 0,1.",
      "B": "Chỉ số t tăng sau mỗi lần cập nhật, η có thể giữ nguyên suốt 100 vòng.",
      "D": "L có thể giảm liên tục trong khi η cố định. Hãy phân biệt đại lượng được đo và hệ số do ta đặt."
    },
    "3.12": {
      "A": "Hinton thường được nhắc khi học mạng sâu và lan truyền ngược. Câu hỏi đang hỏi nguồn gốc perceptron.",
      "B": "Tên LeCun thường gặp ở bài mạng tích chập xử lý ảnh, một kiến trúc khác.",
      "D": "Andrew Ng thường xuất hiện trong tài liệu giảng dạy môn học. Cần phân biệt người giảng và người đề xuất mô hình."
    },
    "4.1": {
      "A": "Trong 2 × 7 với x = 7, số 2 là trọng số học được, không phải số đo.",
      "C": "Đặt mọi đầu vào bằng 0 thì chỉ còn b, cho thấy b nằm ngoài các tích.",
      "D": "Đầu ra phải đợi cộng trọng số và qua kích hoạt. Số x₁ có ngay trước phép nhân."
    },
    "4.2": {
      "A": "Khi đưa hai mẫu khác nhau vào một mạng đã học, x có thể thay đổi còn w vẫn giữ nguyên.",
      "B": "Chưa biết đích vẫn đọc được w từ mô hình. Muốn tính lỗi có giám sát phải biết đích.",
      "D": "Trong y = 3x với x = 2, đầu ra 6 khác trọng số 3."
    },
    "4.3": {
      "A": "Thêm 1 vào tổng của mỗi dòng không tạo ra dòng quan sát mới.",
      "C": "Thay b từ −6 thành 0 vẫn dùng đúng một nơ-ron.",
      "D": "Trừ trung bình rồi chia độ lệch chuẩn thay cả tỷ lệ. Cộng b chỉ tịnh tiến tổng."
    },
    "4.4": {
      "A": "Với 2 → 5 → 1, năm nút nhận hai số đã qua giao diện đầu vào.",
      "B": "Trong mạng 3–2–1, ba giá trị ban đầu đi vào ba vị trí đầu. Nút cuối nhận hai tín hiệu đã xử lý từ tầng ẩn và trả một kết quả.",
      "D": "ReLU có thể đặt sau nhiều tầng. Tên này mô tả phép toán, không chỉ vị trí tiếp nhận dữ liệu."
    },
    "4.5": {
      "A": "Nếu đưa vào tuổi và cân nặng, hai số đó mô tả người cần dự đoán.",
      "B": "Một tầng ẩn có thể đưa ra hai số 1 và 2 trong khi đề cần một dự đoán. Hàng trọng số [1,1] ở tầng sau mới kết hợp thành 3.",
      "D": "Bias là phần cộng trong từng nơ-ron. Không cần một tầng bias riêng để xuất kết quả."
    },
    "4.6": {
      "B": "Hãy tìm chỗ lấy giá trị đem so với nhãn để tính lỗi. Đây là tầng ra. Tín hiệu tại tầng ẩn vẫn cần đi qua ít nhất một tầng nữa.",
      "C": "Trong 2 → 5 → 1, hai vị trí đầu nhận dữ liệu và năm nút kế tiếp mới là tầng ẩn.",
      "D": "Nếu chỉ chứa b cố định thì hai đầu vào bất kỳ cho cùng tín hiệu, mất khả năng trích đặc trưng."
    },
    "4.7": {
      "A": "Tầng ẩn rộng 5 có đúng năm nơ-ron dù tập dữ liệu không ghi năm giá trị này.",
      "C": "Với ReLU, tín hiệu vào 3 cho đầu ra 3. Chữ ẩn nói đến vai trò trung gian trong mạng. Ta vẫn có thể đọc giá trị này khi chạy chương trình.",
      "D": "Đổi một trọng số ẩn có thể đổi dự đoán cuối, vì vậy tầng ẩn tham gia trực tiếp phép tính."
    },
    "4.8": {
      "A": "Mạng giữ các tham số. Không cần lưu lại từng ảnh học để tính giá trị tầng ẩn cho ảnh mới.",
      "C": "Có thể chèn lớp chuẩn hóa, nhưng một tầng ẩn chỉ gồm phép nhân cộng và ReLU vẫn học được đặc trưng.",
      "D": "Tầng ẩn có thể tạo biểu diễn cho hồi quy mà không gán bất kỳ mã cụm nào."
    },
    "4.9": {
      "A": "3 + 2 đếm tổng số nút nhưng đánh mất thông tin tầng thứ hai nhận tín hiệu từ tầng thứ nhất.",
      "B": "Số đầu ra phụ thuộc bài toán. Hai số trong hidden_layer_sizes đều chỉ tầng ẩn.",
      "C": "Số 3 ở vị trí đầu là bề rộng của tầng thứ nhất. Đếm các vị trí chỉ có hai."
    },
    "4.10": {
      "B": "Thêm một tầng 4 → 4 đã tạo 16 kết nối học được nếu nối đầy đủ.",
      "C": "Một mạng lớn có thể nhớ cả nhãn nhập nhầm. Khả năng biểu diễn không tự lọc nhiễu.",
      "D": "Có thể cố ý tạo tầng hẹp để giảm số chiều, nhưng cũng có mạng biến hai đầu vào thành mười tín hiệu ẩn. Cả hai đều có thể học quan hệ phi tuyến."
    },
    "4.11": {
      "A": "Nếu bài toán cần hình chữ V, xếp thêm đường thẳng vẫn không đủ để khớp chính xác.",
      "B": "Hai phép nhân vô hướng có hai hệ số dù có thể gộp lại thành một khi dự đoán.",
      "C": "Mô hình tuyến tính nhiều biến vẫn có thể khớp nhiễu khi dữ liệu ít.",
      "D": "Affine nghĩa là nhân với một bảng hệ số rồi cộng một phần dịch cố định. Khai triển được (W₂W₁)x + (W₂b₁ + b₂). Hai ngoặc đóng vai trò của duy nhất một bảng trọng số và một vector dịch."
    },
    "4.12": {
      "A": "8 = 3 + 5 đếm hai nhóm nút. Mỗi nút ra cần nối với cả ba nút vào.",
      "B": "10 = 2 × 5 chỉ đủ hai dây vào mỗi nơ-ron. Vẽ thêm dây thứ ba cho từng nơ-ron thì cần thêm 5 dây, thành 15.",
      "D": "20 = (3 + 1) × 5 sẽ đúng khi thêm một bias cho mỗi nơ-ron."
    },
    "4.13": {
      "A": "Muốn tính đạo hàm của lỗi phải có dự đoán và tín hiệu đã lưu từ lượt xuôi trước.",
      "C": "Ở lúc dùng mạng để dự báo cho người mới vẫn chạy xuôi nhưng giữ mọi trọng số.",
      "D": "Trừ trung bình và chia độ lệch chuẩn biến đổi đầu vào. Chẳng hạn sau khi chuẩn hóa còn x = 2, mạng vẫn phải nhân w = 3, cộng b = 1 để được điểm 7 rồi áp dụng hàm kích hoạt."
    },
    "4.14": {
      "B": "Với y = 3 và ŷ = 1, lỗi bình phương bằng 4 còn lỗi tuyệt đối bằng 2. Đổi cách chấm không cần thêm một nơ-ron nào.",
      "C": "Một số đo lỗi có thể tóm tắt nhiều sai lệch nhưng không tạo đặc trưng đầu vào mới.",
      "D": "Có thể cộng mất mát trên 10 mẫu, số mẫu sau phép đo vẫn là 10."
    },
    "4.15": {
      "A": "Kết quả 3 ở mạng mẫu đã có sau lượt xuôi. Lượt ngược dùng 3 và đích 5 để tính độ nhạy.",
      "C": "Chia dữ liệu cho độ lệch chuẩn không cho biết thay w ảnh hưởng lỗi ra sao.",
      "D": "Gradient có cùng hình dạng với tham số cũ. Không cần thêm tầng mới để lưu nó.",
      "B": "Thử tăng riêng trọng số thứ hai của hàng cuối thêm 0,01. Vì nó nhân với 2, dự báo tăng 0,02. Loss giảm từ 2 còn 1,9602. Chia mức đổi −0,0398 cho 0,01 được −3,98, gần đạo hàm −4."
    },
    "4.16": {
      "A": "Mũi tên từ x tới ŷ mô tả luồng dự đoán. Đạo hàm bắt đầu ở loss cuối.",
      "B": "Từ input tới hidden chưa dùng thông tin nhãn nên chưa phản ánh lỗi đầu ra.",
      "D": "Mỗi đường truyền tuân theo quan hệ phụ thuộc của các phép nhân và hàm kích hoạt."
    },
    "4.17": {
      "B": "Có thể cập nhật 10 lần trên cùng một mẫu mà không thu thêm dòng dữ liệu.",
      "C": "Gán cụm trả lời mẫu thuộc nhóm nào. Gradient Descent trả lời phải đổi tham số bao nhiêu để hạ lỗi. Hồi quy một đường thẳng vẫn dùng được GD dù không có nhãn cụm.",
      "D": "Bước trừ η lần gradient áp dụng cho trọng số, không chia các cột cho độ lệch chuẩn."
    },
    "4.18": {
      "A": "Một mạng giữ nguyên hai tầng vẫn có thể giảm mất mát qua nhiều lượt.",
      "B": "Giữ nguyên 15 trọng số rồi chỉ sửa giá trị từng số đã có thể hạ lỗi. Muốn tăng số trọng số phải đổi kiến trúc, chẳng hạn thêm nơ-ron kết nối đầy đủ.",
      "D": "Tăng dữ liệu là cách hỗ trợ học. Mục tiêu số cần giảm trong mỗi bước vẫn là loss."
    },
    "4.19": {
      "A": "Nếu hàng cuối là [1,0] thì chỉ lấy số 1. Đề cho cả hai hệ số bằng 1.",
      "B": "Hàng [0,1] mới chỉ lấy số 2. Dùng [1,1] phải cộng thêm 1.",
      "D": "Hàng [2,1] sẽ cho 2 × 1 + 1 × 2 = 4. Đề không có hệ số 2 này."
    },
    "4.20": {
      "A": "Dùng y−ŷ = 2 mà quên đạo hàm của dấu trừ trước ŷ cho đúng hàng này.",
      "B": "[1,2] là đạo hàm của dự đoán theo hàng trọng số. Còn thiếu đạo hàm của lỗi theo dự đoán.",
      "C": "Kết quả này cần sai lệch −1, chẳng hạn y = 4. Hệ số 1/2 đã triệt với số 2 từ đạo hàm bình phương."
    }
  },
  "viva": {
    "gd": [
      "Đạo hàm bằng 0 có đủ để dừng và tuyên bố đã tìm được đáy?",
      "Với x³, độ dốc ở 0 bằng 0 nhưng đi sang trái vẫn hạ giá trị. Với −x² thì 0 lại là đỉnh. Nếu hàm khả vi và lồi trên toàn không gian, gradient bằng 0 mới bảo đảm đạt cực tiểu toàn cục."
    ],
    "batch": [
      "Hai lô 4 và 1 mẫu có thể lấy trung bình cộng hai gradient để thay gradient cả tập không?",
      "Nếu tính ở cùng w, lô lớn phải nặng gấp bốn. Trung bình hai lô lần lượt 2 và 7 cho gradient cả tập (4 × 2 + 7)/5 = 3. Nếu đã cập nhật w giữa hai lượt, phép gộp này cũng không còn tương đương."
    ],
    "pla": [
      "Tại sao một đường thẳng không giải được XOR?",
      "Bốn góc hình vuông có hai cặp đối diện cùng nhãn. Hai đoạn nối mỗi cặp cắt nhau ở tâm. Nếu tách đúng bằng một đường, mỗi đoạn phải nằm trọn một phía khác nhau, trái với việc chúng chung điểm."
    ],
    "mlp": [
      "Mạng nhiều lớp làm XOR bằng cách nào?",
      "Đặt s = x₁ + x₂ với hai bit. Tầng ẩn cho a = ReLU(s) và b = ReLU(s−1). Đầu ra a−2b lần lượt bằng 0, 1, 0 khi s là 0, 1, 2. Hai phép chặn đã tạo được chỗ gấp mà một đường thẳng thiếu."
    ],
    "forward": [
      "Đổi cách xếp mẫu thành hàng thì phải đổi gì?",
      "Nếu cột đầu vào được nhân bên trái bởi W, chuyển vị kết quả thành hàng cho xᵀWᵀ. Thử W có một hàng [2,3], x là cột [1,4]. Cả hai cách hợp lệ cùng cho 14."
    ],
    "backprop": [
      "Nếu ReLU nhận −3 thì điều gì xảy ra khi truyền ngược?",
      "Tại −3, thay đổi nhỏ vẫn cho đầu ra 0. Đạo hàm tại đây bằng 0, nên đường qua nút này không góp gradient cho mẫu đang xét. Backprop tính gradient. Bộ tối ưu mới dùng nó để đổi trọng số."
    ]
  },
  "python": {
    "3.29": "Lớp `Perceptron` gói các trọng số cùng cách học. `fit` đọc từng cặp đầu vào và nhãn để sửa hệ số. `predict` chỉ lấy dấu điểm sau khi học. Đọc dãy in ra theo thứ tự bốn hàng rồi so với `y`. Đây là kiểm tra trên các hàng đã học.",
    "3.30": "`y == 0` tạo dãy đúng hoặc sai. `astype(int)` đổi thành 1 hoặc 0, nên lớp 0 cũ thành lớp dương. Đổi lớp dương làm đổi ý nghĩa của Precision và Recall. `[:3]` chỉ lấy ba kết quả đầu từ bộ chỉ số.",
    "4.26": "`X.shape` cho biết số hàng và cột. Mỗi lần nhân ma trận biến một hàng đầu vào thành một hàng tín hiệu tầng sau. Khi phân loại, `np.eye(2)` tạo hai nhãn (1,0) và (0,1). Với đầu ra (0,2 ; 0,8), `argmax` chọn vị trí 1 vì Python bắt đầu đếm từ 0.",
    "4.27": "`X[:, 0]` lấy cột đầu của cả 160 hàng, `X[:, 1]` lấy cột kế. Một dòng (0,2) trước nhiễu có đích sin(0) + 0,5 × 2 = 1. `(12,)` mô tả một tầng ẩn gồm 12 nơ-ron. So lỗi trên phần giữ lại để đánh giá dự đoán.",
    "4.28": "`stratify` giúp giữ tỷ lệ loài hoa khi chia. `cv=3` cho mỗi cấu hình học và đo ba lượt. `f1_macro` lấy trung bình F1 từng loài với trọng số bằng nhau. Trong bảng cuối, `support` là số hoa thật của từng loài."
  },
  "checks": {
    "3.20": [
      "Mỗi lô gồm 50 mẫu theo thứ tự đã xếp",
      [
        "Cập nhật",
        "Mẫu đầu",
        "Mẫu cuối"
      ],
      [
        [
          1,
          1,
          50
        ],
        [
          2,
          51,
          100
        ],
        [
          "…",
          "…",
          "…"
        ],
        [
          20,
          951,
          1000
        ]
      ],
      "Đếm cả hai đầu của lô cuối. Có 1000 − 951 + 1 = 50 mẫu, nên không còn lô dư."
    ],
    "4.12": [
      "Một ô ứng với một trọng số",
      [
        "Nguồn",
        "Nút 1",
        "2",
        "3",
        "4",
        "5"
      ],
      [
        [
          "x₁",
          1,
          2,
          3,
          4,
          5
        ],
        [
          "x₂",
          6,
          7,
          8,
          9,
          10
        ],
        [
          "x₃",
          11,
          12,
          13,
          14,
          15
        ]
      ],
      "Các số chỉ thứ tự đếm dây. Mỗi cột có 3 dây. Thêm bias sẽ có thêm một hàng 5 ô nữa, thành 20."
    ],
    "3.3": [
      "Một bước trên hàm L = (w−4)²",
      [
        "Cách đi",
        "w mới",
        "L mới"
      ],
      [
        [
          "Đứng yên",
          5,
          1
        ],
        [
          "Trừ 0,2",
          "4,8",
          "0,64"
        ],
        [
          "Cộng 0,2",
          "5,2",
          "1,44"
        ],
        [
          "Chỉ lấy 0,2",
          "0,2",
          "14,44"
        ]
      ],
      "Độ dốc tại 5 bằng 2 × (5−4) = 2. Giữ tốc độ học 0,1 rồi so các dòng. Dịch ngược độ dốc giúp đi gần 4 hơn trong bước này. Với bước quá lớn, ta vẫn có thể vượt qua đáy."
    ],
    "3.15": [
      "Chấm lại mẫu x = 2, nhãn −1",
      [
        "Cách sửa",
        "w mới",
        "Điểm 2w",
        "Đúng?"
      ],
      [
        [
          "Giữ cũ",
          1,
          2,
          "Sai"
        ],
        [
          "Cộng yx",
          "−1",
          "−2",
          "Đúng"
        ],
        [
          "Trừ yx",
          3,
          6,
          "Sai"
        ]
      ],
      "Bắt đầu tại w = 1 và giữ hệ số chặn bằng 0. Mẫu âm cần điểm âm. Số yx bằng −2 nên cộng yx làm w giảm 2. Quy tắc này cải thiện điểm có dấu của mẫu, nhưng có thể cần nhiều lượt mới phân đúng."
    ],
    "4.9": [
      "Hai mạng cùng có năm nút ẩn",
      [
        "Cấu hình",
        "Luồng tín hiệu",
        "Dây nối"
      ],
      [
        [
          "(3, 2)",
          "4 → 3 → 2 → 1",
          "12 + 6 + 2"
        ],
        [
          "(5,)",
          "4 → 5 → 1",
          "20 + 5"
        ]
      ],
      "Giả sử đầu vào có 4 số, đầu ra 1 số, kết nối đầy đủ và chưa tính bias. Mỗi cặp tầng kề nhau có số dây bằng tích hai độ rộng. Cùng năm nút ẩn nhưng một mạng có 20 dây, mạng kia có 25."
    ],
    "4.11": [
      "Khi đầu vào tăng từng đơn vị",
      [
        "x",
        "h = 2x + 1",
        "3h + 4",
        "6x + 7"
      ],
      [
        [
          "−1",
          "−1",
          1,
          1
        ],
        [
          0,
          1,
          7,
          7
        ],
        [
          1,
          3,
          13,
          13
        ]
      ],
      "Hai cột cuối trùng nhau. Cột bên trái đi qua hai tầng, cột bên phải chỉ qua một phép nhân rồi cộng. Khai triển 3(2x + 1) + 4 giải thích vì sao chúng trùng nhau với mọi x."
    ]
  },
  "solutions": {
    "1.7": {
      "reason": "η đọc là ê-ta. Đây là **hệ số mình chọn để điều khiển mức sửa**. Gradient cho biết hàm thay đổi theo hướng nào và nhanh bao nhiêu ở vị trí hiện tại.",
      "work": "Giả sử w = 4, độ dốc bằng 3. Với η = 0,1 ta trừ 0,3 và được 3,7. Chỉ đổi η thành 0,5 thì trừ 1,5 và được 2,5. Cùng dữ liệu, cùng vị trí, bước thứ hai dài gấp năm.",
      "cases": {
        "A": "Trong phép tính này 3 mới là gradient. Nếu đổi vị trí w, độ dốc có thể thay đổi dù η vẫn giữ nguyên.",
        "B": "Muốn biết đã cập nhật bao lần, xem chỉ số vòng lặp t. Tốc độ học 0,1 vẫn dùng được ở vòng 1 hay vòng 100.",
        "C": "Bước thực tế còn phụ thuộc gradient. Dù η dương, nếu gradient bằng 0 thì tích vẫn bằng 0.",
        "D": "L(w) cho biết mức phạt tại vị trí hiện tại. Có thể tính nó trước cả khi quyết định sẽ bước bao xa."
      },
      "cues": {
        "A": "Gradient đã có mặt trong công thức ở ký hiệu ∇L(w). η đứng trước để nhân tất cả các thành phần của nó với cùng một số.",
        "B": "Số vòng đếm bao nhiêu lần ta thực hiện công thức. η vẫn có tác dụng ngay cả khi ta chỉ thực hiện một lần.",
        "D": "L(w) cho biết hiện tại sai bao nhiêu. η cho biết ta dùng bao nhiêu lần độ dốc để sửa w."
      }
    },
    "1.18": {
      "reason": "Hướng đi lúc đầu có thể đúng nhưng **bước dài quá** khiến trọng số vượt qua đáy và đi xa hơn cả lúc bắt đầu.",
      "work": "Với L = w², đạo hàm là 2w. Chọn η = 1,2 thì mỗi bước cho w − 1,2 × 2w = −1,4w. Bắt đầu w = 1, lỗi L = 1. Nhân liên tiếp với −1,4 cho w lần lượt −1,4 rồi 1,96. Bình phương được 1,96 rồi 3,8416. Dấu thay phiên còn độ lớn tăng nên quá trình đang rời xa đáy.",
      "cases": {
        "A": "Với chính hàm này, η = 0,25 cho w giảm một nửa sau mỗi bước. Đó là ví dụ giảm đều với bước vừa phải.",
        "B": "Phân kỳ nghĩa là không tiến về nghiệm. Chỉ đổi dấu chưa đủ kết luận phân kỳ, phải xem biên độ có nhỏ dần hay không.",
        "C": "Muốn tự giảm η khi lỗi tăng, thuật toán phải có quy tắc bổ sung. Thế w mới vào công thức cũ vẫn giữ nguyên η.",
        "D": "Dù hàm có nghiệm hoàn hảo tại 0, thuật toán vẫn có thể bỏ qua nó. Đây là vấn đề đi tìm nghiệm, khác với thiếu khả năng biểu diễn."
      },
      "cues": {
        "A": "Hướng đi xuống chỉ mô tả vùng sát điểm xuất phát. Đi quá xa theo hướng đó có thể đưa ta lên cao hơn ở sườn đối diện.",
        "C": "Công thức cập nhật w không chứa phép gán lại η. Nếu không đặt thêm quy tắc điều chỉnh, bước sau vẫn dùng cùng tốc độ học.",
        "D": "Bước quá dài có thể làm thuật toán bỏ qua nghiệm tốt dù mô hình đủ khả năng biểu diễn nghiệm ấy."
      }
    },
    "3.1": {
      "reason": "Gradient Descent đi tìm **tham số làm giá trị hàm mục tiêu nhỏ đi**. Gradient là độ dốc theo các biến, dấu trừ cho hướng đi xuống tại chỗ.",
      "work": "Lấy L = (w − 2)². Ở w = 3, đạo hàm 2(w − 2) bằng 2. Chọn tốc độ học 0,25, ta đi tới 3 − 0,25 × 2 = 2,5. Lỗi giảm từ 1 xuống 0,25.",
      "cases": {
        "A": "Trước và sau bước này ta vẫn giữ đúng một biến w. Giảm chiều phải làm số tọa độ dùng để biểu diễn mẫu giảm đi.",
        "B": "Ở w = 2, lỗi bằng 0 và không thể thấp hơn vì bình phương luôn không âm. Với hàm phức tạp hơn, đi xuống cục bộ chưa bảo đảm tìm đáy thấp nhất.",
        "C": "Một thuật toán phân cụm có thể dùng tối ưu, nhưng bài toán một biến vừa xét không hề gán nhãn cụm.",
        "D": "Vẽ đường đi giúp thấy lỗi giảm. Ngay khi không vẽ, phép cập nhật vẫn chạy được."
      },
      "cues": {
        "A": "Sau khi đi một bước, vector tham số vẫn có đủ các tọa độ ban đầu. Giá trị từng tọa độ mới là thứ được điều chỉnh.",
        "C": "Một bước theo gradient cần hướng làm giảm hàm mục tiêu. Nó không đòi hỏi gán mẫu nào vào một nhóm.",
        "D": "Ngay khi chỉ có một tham số và không vẽ hình, ta vẫn có thể dùng độ dốc để tìm giá trị tốt hơn."
      }
    },
    "3.2": {
      "reason": "η điều chỉnh **độ dài của một bước**. Trong một chiều, độ dài bằng η nhân trị tuyệt đối của đạo hàm khi η dương.",
      "work": "Tại w = 3, gradient bằng 5. Với η = 0,1, vị trí mới là 2,5. Với η = 0,2, vị trí mới là 2. Khoảng cách đến điểm xuất phát lần lượt 0,5 và 1. Hãy so hai lần từ cùng điểm xuất phát.",
      "cases": {
        "A": "Giữ nguyên toàn bộ dữ liệu vẫn thử được hai tốc độ học. Số mẫu do tập dữ liệu hoặc cách lấy lô quyết định.",
        "B": "Bước ngắn có thể cần nhiều lượt hơn, nhưng η không ấn định chính xác sẽ chạy mấy lượt.",
        "C": "Thay gradient 5 bằng −5 thì hướng dịch chuyển đảo lại. Với cùng η độ dài bước vẫn giữ nguyên.",
        "D": "Tăng η gấp đôi có thể nhảy qua nghiệm. Không có phép nhân nào làm tỷ lệ dự đoán đúng tăng gấp đôi theo η."
      },
      "cues": {
        "A": "Giữ nguyên tất cả các mẫu rồi tăng η gấp đôi. Độ dài của bước hiện tại thay đổi mà số mẫu không hề thay đổi.",
        "B": "Số vòng phụ thuộc vào điều kiện dừng. Hai lần chạy cùng số vòng có thể đi được những quãng đường khác nhau vì η khác nhau.",
        "D": "η lớn hơn làm bước hiện tại dài hơn nếu gradient khác 0. Đi xa hơn chưa cho biết dự báo đúng nhiều hơn hay ít hơn."
      }
    },
    "3.3": {
      "reason": "Một lần cập nhật cần giữ **vị trí cũ**, tính độ dời rồi đi **ngược gradient**. Từ bước t sang bước kế tiếp, công thức là $w_{t+1}=w_t-\\eta\\nabla L(w_t)$.",
      "work": "Với L = (w − 4)², tại w = 5 độ dốc là 2 × (5 − 4) = 2. Tốc độ học η = 0,1 cho bước 0,1 × 2 = 0,2. Lấy 5 − 0,2 = 4,8. Thay vào L được (4,8 − 4)² = 0,64, nhỏ hơn 1 ở vị trí cũ. Nếu cộng thì tới 5,2, lỗi tăng thành 1,44.",
      "cases": {
        "A": "Nếu bài yêu cầu tăng một hàm điểm thì đi cùng hướng gradient có thể phù hợp. Đề đang yêu cầu đi xuống.",
        "B": "0,2 trả lời phần phải trừ bằng bao nhiêu. Muốn biết còn lại bao nhiêu, phải biết cả điểm xuất phát 5.",
        "C": "Thử gradient bằng 0. Công thức trả về đúng w cũ. Đây là phép kiểm nhanh để phát hiện công thức làm mất vị trí cũ.",
        "D": "Nếu đề yêu cầu tính độ dốc tại điểm đang xét thì 2 là kết quả trung gian hợp lệ. Nó chưa phải tham số sau cập nhật."
      },
      "cues": {
        "A": "Cộng một bội dương của gradient là đi theo hướng tăng cục bộ. Mục tiêu ở đây là đi xuống.",
        "B": "η∇L cho biết lượng cần trừ. Công thức B dùng luôn lượng này làm vị trí mới nên đánh mất w ban đầu.",
        "D": "Gradient cho biết độ dốc tại chỗ đang đứng. Lấy độ dốc làm vị trí mới sẽ bỏ cả vị trí ban đầu lẫn độ dài bước mà ta muốn dùng."
      }
    },
    "3.4": {
      "reason": "Gradient gần 0 nghĩa là dịch một bước rất nhỏ theo bất kỳ hướng nào cũng khó giảm mạnh hàm theo xấp xỉ bậc nhất. Đây là dấu hiệu **có thể dừng**.",
      "work": "Ví dụ đặt ngưỡng 0,001. Đạo hàm −0,0004 có độ lớn 0,0004 nên đạt tiêu chí. Đạo hàm −3 tuy nhỏ hơn 0 về dấu nhưng độ lớn là 3, vẫn cần xem xét cập nhật.",
      "cases": {
        "A": "Không kết luận đây chắc chắn là đáy. Hàm −w² cũng có đạo hàm bằng 0 ở đỉnh w = 0. Nên theo dõi thêm giá trị lỗi.",
        "B": "Nếu mỗi lượt có 100 mẫu thì sau 3 lượt ta đã xử lý 300 lượt mẫu. Muốn hết lượt đầu là dừng, cần đặt giới hạn số epoch bằng 1.",
        "C": "Có thể đặt mức lỗi mục tiêu bằng 1 cho một bài cụ thể. Đổi đơn vị đo là ngưỡng ấy có thể mất ý nghĩa.",
        "D": "Ở w = 3 trên L = w², gradient là 6. Chọn η = 0 làm máy đứng yên dù lỗi bằng 9 và đáy ở 0."
      },
      "cues": {
        "B": "Dùng hết một lượt dữ liệu chỉ đánh dấu hết một epoch. Ta vẫn có thể đi qua cùng các mẫu ở lượt kế tiếp.",
        "C": "Giá trị 1 phụ thuộc cách đo lỗi. Nhân cả hàm lỗi với 100 làm mức ấy đổi ý nghĩa dù vị trí đáy không đổi.",
        "D": "Đặt η bằng 0 ép mọi bước đứng yên dù đang ở sườn rất dốc. Ta cần biết chính hàm lỗi còn dốc hay không."
      }
    },
    "3.5": {
      "reason": "Tốc độ học dương rất nhỏ làm **mức sửa mỗi bước rất nhỏ** nếu độ dốc hữu hạn và khác 0. Thuật toán vẫn có thể tiến được.",
      "work": "Với L = w² tại w = 1, gradient bằng 2. Chọn η = 0,0001 thì η nhân gradient bằng 0,0002. Bước đầu cho w mới = 1 − 0,0002 = 0,9998. Lỗi mới khoảng 0,9996, chỉ giảm khoảng 0,0004. Đây là lý do nhìn vài bước tưởng như máy chưa học.",
      "cases": {
        "A": "Với hàm vừa xét, mỗi bước nhân w với 0,9998. Độ lớn đang giảm, chưa có hiện tượng chạy xa đáy.",
        "B": "Nếu η = 0,1, cùng bước đầu sẽ đưa w tới 0,8. So ở cùng vị trí cho thấy bước quá nhỏ tốn nhiều lần cập nhật.",
        "C": "Có thể thực sự đứng yên khi gradient bằng 0, hoặc khi máy làm tròn mất mức thay đổi quá nhỏ. Chỉ biết η nhỏ chưa đủ kết luận đó.",
        "D": "Đi chậm trong một vùng trũng không giúp biết ở xa có vùng nào thấp hơn. Vị trí bắt đầu và hình dạng hàm vẫn quan trọng."
      },
      "cues": {
        "A": "Gần một đáy trơn, giảm η thường hạn chế việc nhảy quá đà. Với η rất nhỏ, điều dễ thấy hơn là mỗi lần chỉ tiến được một đoạn ngắn.",
        "C": "Tích của một số dương rất nhỏ với gradient khác 0 vẫn khác 0 trong phép tính chính xác. Hãy phân biệt bước ngắn với đứng yên.",
        "D": "Thu nhỏ bước không làm biến mất các đáy khác của hàm. Vị trí xuất phát vẫn ảnh hưởng đáy mà ta có thể đến."
      }
    },
    "3.6": {
      "reason": "Bước quá lớn có thể đưa tham số từ sườn bên này sang sườn bên kia. Đi đúng hướng ở đầu bước chưa bảo đảm **điểm đến gần đáy hơn**.",
      "work": "Đạo hàm của w² là 2w. Với η = 1, từ 1 trừ 2 được −1. Tại −1, đạo hàm thành −2 nên bước sau là −1 − (−2) = 1. Lỗi hai đầu đều bằng 1, dù giữa đường có điểm lỗi bằng 0.",
      "cases": {
        "A": "Hội tụ chậm thật sự xảy ra chẳng hạn khi η = 0,01. Vẫn với L = w², mỗi lượt giữ lại 1 − 2 × 0,01 = 0,98 lần w cũ. Sau hai bước từ 1 còn 0,9604. Ta tiến chậm nhưng có tiến.",
        "B": "Đổi η thành 0,5. Chỉ một bước từ 1 đã đến 0. Hai lựa chọn η tạo hành vi khác hẳn.",
        "C": "Nếu η = 0,75, w đổi dấu nhưng độ lớn giảm một nửa. Dao động có thể đi cùng hội tụ nên đề dùng chữ “có thể”.",
        "D": "Tại hai đầu 1 và −1, gradient lần lượt là 2 và −2. Chỉ tại đáy của ví dụ này nó mới bằng 0."
      },
      "cues": {
        "A": "Với lỗi L = w², một bước quá lớn có thể đưa w từ 1 sang −1 rồi quay lại 1. Khoảng cách đến đáy vẫn bằng 1 sau mỗi bước, nên không hề tiến gần nghiệm.",
        "B": "Từ cùng một vị trí, gradient giống nhau. Đổi số nhân η có thể khiến ta dừng ở đáy hoặc nhảy qua tận sườn bên kia.",
        "D": "Ta tính gradient ở vị trí hiện tại rồi mới nhân với η. Chọn số nhân lớn không biến một độ dốc khác 0 thành 0."
      }
    },
    "3.7": {
      "reason": "Một lần sửa của **Batch GD toàn lô** cần đóng góp từ tất cả mẫu huấn luyện. Trong lúc tính các đóng góp phải giữ cùng giá trị tham số.",
      "work": "Ba mẫu cho gradient 2, −1 và 5. Lấy (2 − 1 + 5)/3 = 2. Nếu η = 0,1, ta trừ 0,2 đúng một lần. Cập nhật ngay sau mẫu đầu sẽ làm mẫu sau được tính ở vị trí khác.",
      "cases": {
        "A": "Nếu ngẫu nhiên chỉ rút mẫu thứ hai thì gradient là −1. Đó là cách lấy một mẫu của SGD.",
        "B": "Chỉ dùng hai mẫu đầu sẽ cho (2 − 1)/2 = 0,5. Lô này còn thiếu mẫu thứ ba nên là lô nhỏ.",
        "C": "Mỗi lần quét đủ tập học cho đúng một cập nhật kiểu toàn lô. Lần tiếp theo phải tính lại gradient tại tham số mới.",
        "D": "Dùng nhãn của tập kiểm tra để đổi trọng số sẽ biến nó thành dữ liệu tham gia học."
      },
      "cues": {
        "A": "Dùng một mẫu rồi sửa ngay là cách cập nhật từng mẫu. Batch GD còn phải tính phần đóng góp của các mẫu còn lại tại cùng bộ tham số.",
        "B": "Nếu nhóm chỉ chứa một phần tập học thì còn mẫu bị bỏ ngoài phép tính hiện tại. Batch GD đòi hỏi một lô gồm toàn bộ tập học.",
        "D": "Dùng test để sửa trọng số sẽ khiến kết quả đánh giá cuối chịu ảnh hưởng của chính những mẫu cần giữ độc lập."
      }
    },
    "3.8": {
      "reason": "Một bước toàn lô đi qua N mẫu. Khi chi phí xử lý **mỗi mẫu cố định**, nhân đôi số mẫu sẽ nhân đôi phần công việc chính.",
      "work": "Giả sử mỗi dòng cần 2 phép tính. Với 100 mẫu, riêng phần xử lý từng dòng tốn 200 phép tính. Với 200 mẫu cần 400. Cộng các đóng góp cũng chỉ cần đi dọc danh sách một lượt. Tổng vẫn tăng tuyến tính.",
      "cases": {
        "A": "Chi phí một bước có thể không tăng theo N nếu chỉ rút đúng một mẫu và giữ kích thước đặc trưng cố định.",
        "B": "Chia đôi phạm vi tìm kiếm sau mỗi lần so sánh thường dẫn tới log N. Ở đây không được bỏ qua nửa số gradient.",
        "C": "Nếu mỗi mẫu có d đặc trưng và d cũng thay đổi, ta thường phải tính thêm d. Đề đã cố định phần chi phí ấy.",
        "D": "Bậc hai xuất hiện chẳng hạn khi so từng mẫu với mọi mẫu. Batch GD không cần lập đủ N × N cặp để lấy trung bình."
      },
      "cues": {
        "A": "Chi phí cố định là chi phí cho một mẫu. Một bước toàn lô phải trả khoản đó N lần.",
        "B": "Chia đôi danh sách có thể giúp tìm kiếm nhanh, nhưng không cho phép bỏ một nửa đóng góp khi tính gradient trung bình.",
        "D": "Mỗi mẫu chỉ cần đóng góp gradient của chính nó vào tổng. Không có vòng lặp qua N mẫu khác cho từng mẫu."
      }
    },
    "3.9": {
      "reason": "SGD cổ điển lấy **một mẫu** cho một bước sửa. Chữ “ngẫu nhiên” nói tới việc chọn mẫu nào để ước lượng hướng đi.",
      "work": "Giả sử hai mẫu cho gradient 6 và −2 tại cùng một vị trí. Chọn đều một trong hai, bước hiện tại nhận 6 hoặc −2. Trung bình theo xác suất chọn là 0,5 × 6 + 0,5 × (−2) = 2, đúng bằng gradient toàn lô.",
      "cases": {
        "A": "Tính cả hai đóng góp trước khi sửa sẽ luôn được 2. Đó là cách toàn lô.",
        "B": "Một lần rút có thể cho −2, ngược hướng so với 2. Điều này giải thích vì sao đường đi của SGD có thể rung.",
        "C": "Trong thực hành người ta cũng dùng tên SGD cho bộ tối ưu chạy với lô nhỏ. Từ “cổ điển” trong đề giới hạn ở một mẫu.",
        "D": "Rút ngẫu nhiên từ tập kiểm tra vẫn làm lộ thông tin kiểm tra. Nguồn rút phải là tập học."
      },
      "cues": {
        "A": "Chờ đến khi đã tính xong cả N đóng góp mới cập nhật là cách toàn lô. SGD cổ điển có thể bước ngay sau mẫu đầu.",
        "C": "Lấy trung bình vài mẫu trước khi bước giúp bớt dao động. Đề giới hạn ở SGD cổ điển, nơi mỗi bước chỉ rút một mẫu.",
        "D": "Nếu dùng nhãn kiểm tra để tính hướng sửa trọng số, các mẫu đó đã tham gia huấn luyện và không còn là phép thử độc lập."
      }
    },
    "3.10": {
      "reason": "SGD có thể thực hiện **một lần cập nhật với ít phép tính** vì cần gradient của một mẫu. Đơn vị so sánh là một lần sửa.",
      "work": "Nếu mỗi mẫu tốn 4 phép tính chính, với 1.000 mẫu, toàn lô cần khoảng 4.000 phép trước khi có đủ đóng góp. SGD có thể bắt đầu sau 4 phép cho một mẫu. Đó là lợi thế khi dữ liệu đến dần.",
      "cases": {
        "A": "Một bước rẻ vẫn có thể đi lệch hướng, đặc biệt khi gradient các mẫu khác nhau mạnh.",
        "B": "Để xử lý hết 1.000 dòng một lần, SGD cũng phải xem 1.000 dòng. Đề không hứa tổng thời gian đến nghiệm giảm 1.000 lần.",
        "C": "Sau khi có gradient một mẫu, vẫn cần hệ số quyết định đi xa bao nhiêu. Đó chính là η.",
        "D": "Nếu đổi mẫu nhận được, hướng và độ lớn gradient có thể thay đổi. Giá rẻ đến từ việc dùng ít dữ liệu mỗi bước."
      },
      "cues": {
        "A": "Một bước tính nhanh chưa cho biết sau nhiều bước ta sẽ đến đáy nào. Chẳng hạn một hàm có thể có nhiều cực tiểu.",
        "C": "Mẫu ngẫu nhiên cho biết hướng ước lượng. Ta vẫn phải quyết định dịch bao xa theo hướng ấy.",
        "D": "Ngay cùng một vị trí, hai mẫu có thể cho hai gradient trái dấu. Chọn mẫu nào trực tiếp ảnh hưởng lần sửa đó."
      }
    },
    "3.11": {
      "reason": "Hãy nhìn số mẫu đi vào **một lần tính gradient**. Một mẫu là SGD cổ điển, cả tập là Batch GD. Mini-batch chọn một số nằm giữa hai đầu đó.",
      "work": "Với 1.600 mẫu, SGD có 1.600 cập nhật mỗi lượt quét. Toàn lô có 1. Lấy 16 mẫu mỗi nhóm cho 1.600/16 = 100 lần sửa. Mỗi lần vẫn có nhiều quan sát để giảm ảnh hưởng của một mẫu bất thường.",
      "cases": {
        "A": "KNN quyết định bằng láng giềng, SVM tìm ranh giới phân lớp trong bài phân loại. Hai tên này không quy định kích thước lô.",
        "B": "Cây chia dữ liệu theo câu hỏi về đặc trưng. Chia lô tạm thời để tính một lần sửa không tạo ra nhánh cây.",
        "C": "Nếu đặt lô bằng 1 ta trở về đầu SGD. Tăng lô đến 1.600 thì trở về đầu toàn lô. Đây là cách kiểm tra trực tiếp hai phương pháp cần chọn.",
        "D": "PCA rồi K-means có thể là một quy trình nén và gom cụm. Lô nhỏ chỉ quyết định bao nhiêu mẫu cùng góp vào một bước."
      },
      "cues": {
        "A": "KNN và SVM là hai cách xây dựng dự đoán. Từ “batch” trong câu lại nói về số mẫu được gom trước mỗi lần chỉnh tham số.",
        "B": "SGD đúng là một đầu của phép so sánh. Đầu kia cần là cách tính gradient trên toàn bộ tập, còn cây dùng các phép chia nút.",
        "D": "PCA tìm hướng chiếu và K-means tìm nhóm. Cả hai tên đều không chỉ cách chọn bao nhiêu mẫu để ước lượng một gradient."
      }
    },
    "3.12": {
      "reason": "Tên cần ghép với **Perceptron nguyên thủy** là Frank Rosenblatt. Câu này kiểm tra người đề xuất mô hình, không hỏi tên người dạy hoặc phát triển những mạng ra đời sau.",
      "work": "Để ghi nhớ đúng đối tượng, hình dung một bộ chấm hai lớp. Nó nhân từng đầu vào với trọng số, cộng lại rồi so với ngưỡng. Nếu dự đoán sai thì dùng mẫu có nhãn ấy để sửa trọng số. Đây là mô hình đang được hỏi.",
      "cases": {
        "A": "Nếu câu hỏi nhắc tới việc phổ biến lan truyền ngược cho mạng nhiều tầng, đó mới là hướng liên hệ với Hinton.",
        "B": "Liên hệ LeCun với bài nhận dạng chữ số bằng mạng tích chập. Từ “mạng” xuất hiện ở cả hai bài nhưng mô hình cụ thể khác nhau.",
        "C": "Thử tự nói đủ một câu thay vì nhớ chữ C. Rosenblatt gắn với Perceptron, bộ phân lớp học bằng cách sửa khi đoán sai.",
        "D": "Phân biệt tác giả một bài giảng về thuật toán với người đề xuất thuật toán đó. Việc gặp tên trong học liệu chưa phải bằng chứng về nguồn gốc."
      },
      "cues": {
        "A": "Hinton gắn với nhiều công trình về mạng nơ-ron. Câu này cần tác giả của mô hình Perceptron ban đầu, không hỏi về sự phát triển mạng nhiều tầng.",
        "B": "Một hệ thống nhận dạng chữ số cũng có thể dùng các nơ-ron. Tên người phát triển hệ thống ấy chưa phải tên người đề xuất Perceptron.",
        "D": "Giảng giải một thuật toán trong khóa học và đề xuất ra thuật toán là hai vai trò khác nhau. Đề hỏi vai trò thứ hai."
      }
    },
    "3.13": {
      "reason": "Perceptron nguyên thủy lấy dấu của một điểm số để chọn **một trong hai nhãn**. Phép lấy dấu quyết định loại bài toán.",
      "work": "Giả sử điểm số là 2x − 3. Với x = 1 được −1, với x = 4 được 5. Hai điểm số này được đổi thành nhãn −1 và +1. Đầu ra cuối chỉ cần biết phía nào của ngưỡng 0.",
      "cases": {
        "A": "Nếu dừng tại 2x − 3 và dùng chính 5 làm dự báo số, ta mới có cách đọc gần với hồi quy.",
        "B": "Hai điểm có điểm số 1 và 100 vẫn nhận cùng nhãn dương. Mức chênh 99 bị bỏ qua khi quyết định lớp.",
        "C": "Phân cụm cũng có thể trả hai nhóm, nhưng không cần nhãn đúng cho từng mẫu để sửa lỗi phân lớp.",
        "D": "Việc tính một điểm từ nhiều đặc trưng chưa nói lên mục tiêu giảm chiều. Bước cuối ở đây dùng điểm đó để ra quyết định."
      },
      "cues": {
        "A": "Cả hai đều bắt đầu bằng một tổng có trọng số. Perceptron còn biến tổng đó thành một trong hai nhãn theo ngưỡng.",
        "C": "Mẫu bị phân sai được nhận biết nhờ đối chiếu với nhãn đã cho. Nếu chỉ tìm cụm thì ta không có sẵn đáp án lớp để làm bước đó.",
        "D": "Kết quả chỉ gồm một nhãn vì ta đang ra quyết định. Giảm chiều cần trả lại biểu diễn gọn hơn của từng điểm để còn dùng về sau."
      }
    },
    "3.14": {
      "reason": "Sau khi gộp hệ số chặn, giá trị cần so với 0 là **toàn bộ tích vô hướng**. Dấu cho biết mẫu nằm bên nào của ranh giới.",
      "work": "Lấy trọng số mở rộng (−3,2) và đầu vào (1,2). Số 1 ở đầu vector mở rộng luôn giữ nguyên để −3 × 1 đóng vai trò bias. Với đặc trưng bằng 2, tổng là −3 + 2 × 2 = 1. Thay đặc trưng bằng 1, tổng còn −1 nên nhãn đổi phía.",
      "cases": {
        "A": "Lấy đường x = 0 và hai điểm x = −2, x = 2. Độ xa đều là 2. Với w = 1, điểm số có dấu lại là −2 và +2, đủ phân hai lớp.",
        "B": "Nếu tổng bằng đúng 0, mẫu ở trên ranh giới. Khi ấy phải dùng quy ước xử lý hòa của bài thay vì đoán dấu.",
        "C": "Lấy trung bình điểm của hai người sẽ đánh mất quyết định riêng của mỗi người. Hãy tính tích cho từng mẫu.",
        "D": "Đặt ngưỡng 0,5 cho sigmoid cũng cho cùng phía ở các điểm khác 0, nhưng Perceptron không cần tính xác suất trung gian."
      },
      "cues": {
        "A": "Hai điểm ở hai phía có thể cách đường chia bằng nhau. Khoảng cách không dấu không cho biết cần trả nhãn nào.",
        "C": "Các thành phần đầu vào có thể mang trọng số khác nhau hoặc trái dấu. Lấy trung bình thường bỏ mất chính sự khác biệt này.",
        "D": "Sigmoid đổi điểm thành số nằm giữa 0 và 1. Perceptron đã đủ thông tin để ra quyết định ngay khi biết dấu của điểm."
      }
    },
    "3.15": {
      "reason": "Quy tắc sửa lỗi của PLA là **cộng vector mẫu đã nhân nhãn thật**. Nhãn +1 kéo điểm của mẫu lên, nhãn −1 kéo nó xuống.",
      "work": "Điểm cũ là wᵀx. Thay w bằng w + yx. Nhân từng tọa độ mới với tọa độ x tương ứng rồi cộng, ta có (w + yx)ᵀx = wᵀx + yxᵀx. Tổng xᵀx bằng tổng các bình phương tọa độ, tức ‖x‖². Vì bình phương độ dài luôn không âm, dấu y quyết định chiều dịch. Với w = 1, x = 2 và y = −1, điểm giảm 4, từ 2 xuống −2.",
      "cases": {
        "A": "Với nhãn âm, trừ yx lại thành cộng x. Điểm vốn đang dương càng dương nên càng xa phía cần đến.",
        "B": "Thử bắt đầu bằng w = 0. Nếu cứ nhân với trọng số cũ, ta vẫn được 0 dù mẫu sai và x khác 0.",
        "C": "Công thức này dùng w ở vị trí cần vector x. Hai mẫu có đặc trưng khác hẳn nhưng cùng nhãn sẽ khiến nó sửa y hệt nhau.",
        "D": "Nhân điểm với nhãn để kiểm tra. Kết quả dương báo hai dấu đã khớp. Một lần sửa làm kết quả tăng nhưng có thể chưa đủ để qua 0."
      },
      "cues": {
        "A": "Với mẫu âm đang bị đoán dương, ta cần hạ điểm. Trừ yx khi y = −1 lại cộng thêm x vào w và đẩy điểm của mẫu lên.",
        "B": "Phải có một phép cộng vào vector trọng số cũ. Tích yxw không chỉ rõ phép nhân giữa hai vector và không cho quy tắc cộng đó.",
        "C": "Khi y = −1 thì w + yw bằng 0 với mọi mẫu. Cách này xóa toàn bộ trọng số và bỏ qua việc mẫu nào đã bị phân sai."
      }
    },
    "3.16": {
      "reason": "Muốn bảo đảm Perceptron dừng sau hữu hạn lần sửa, phải **có sẵn một ranh giới tuyến tính có thể phân đúng tất cả mẫu**. Thuật toán mới có đích khả thi để tìm.",
      "work": "Trên trục số, nhãn âm ở 0 và 1, nhãn dương ở 3 và 4. Ngưỡng 2 tách đúng cả bốn. Ngược lại, nếu cùng tọa độ 1 lại có cả nhãn âm và dương, bất kỳ quy tắc xác định nào cũng trả cùng kết quả cho hai bản sao ấy.",
      "cases": {
        "A": "Khoảng cách từ ngưỡng 2 tới điểm gần nhất là 1. Khoảng trống dương ấy là hình dung đơn giản của lề phân cách.",
        "B": "Một lớp có một mẫu ở 0, lớp còn lại có cả trăm mẫu ở bên phải 2 vẫn tách được. Cân bằng số lượng không quyết định hình học.",
        "C": "Hai mẫu trùng tọa độ vẫn trùng nhau sau cùng phép chuẩn hóa. Xung đột nhãn chưa biến mất.",
        "D": "Bước nhỏ thay đổi mức dịch mỗi lần. Nó không tạo được đường thẳng phân đúng khi hai lớp không thể tách tuyến tính."
      },
      "cues": {
        "B": "Có đều hai lớp vẫn có thể gặp hai điểm cùng tọa độ mang nhãn trái nhau. Một đường chia không thể đặt chúng ở hai phía.",
        "C": "Đổi đơn vị đo không tách được hai điểm trùng nhau mang nhãn khác nhau. Định lý đòi hỏi tồn tại một đường chia đúng.",
        "D": "η là lựa chọn khi chạy thuật toán. Đề hỏi tính chất của dữ liệu, điều ta có thể kiểm tra trước khi chọn độ dài bước."
      }
    },
    "3.19": {
      "reason": "Trực tuyến nghĩa là **mẫu vừa đến đã có thể góp vào một lần sửa**. Trong bốn lựa chọn, SGD đáp ứng trực tiếp điều này.",
      "work": "Giả sử máy đã xử lý 50.000 mẫu và vừa nhận thêm một mẫu có nhãn. Nếu gradient của mẫu mới là 3, tốc độ học 0,01 thì máy có thể trừ ngay 0,03 khỏi tham số đang xét. Không cần tính lại đủ 50.000 đóng góp cũ.",
      "cases": {
        "A": "Toàn lô hợp lý khi muốn hướng đi tính từ toàn tập ở mỗi bước và có thể đợi xử lý đủ tập.",
        "B": "PLA với tốc độ học dương có thể học trực tuyến trong bài phù hợp. Chi tiết η = 0 làm phương án này mất khả năng sửa.",
        "C": "Với một số mô hình có cách giải tích, người ta có thể giải theo lô. Chỉ nêu điều kiện đạo hàm bằng 0 chưa cho quy tắc sửa theo mẫu mới.",
        "D": "50.000 là quy mô, không phải ngưỡng bắt buộc dùng SGD. Yêu cầu thời điểm cập nhật mới phân biệt các phương án."
      },
      "cues": {
        "A": "Batch GD gộp gradient của cả tập cho một lần cập nhật. Yêu cầu trực tuyến ưu tiên sửa được ngay khi chỉ vừa nhận một mẫu mới.",
        "B": "Với η = 0, dù máy vừa đoán sai thì phần cộng để sửa trọng số cũng bằng 0. Đọc từng mẫu mà không sửa được thì chưa đáp ứng yêu cầu.",
        "C": "Giải phương trình cho nghiệm trên một tập cố định có thể hữu ích. Phương án này chưa cho cách cập nhật sau từng mẫu mới đến."
      }
    },
    "3.20": {
      "reason": "Một epoch là một lượt qua toàn bộ mẫu. Mỗi nhóm 50 mẫu chỉ tạo **một** lần cập nhật. Vì vậy cần đếm số nhóm.",
      "work": "Mẫu 1 đến 50 tạo lần sửa thứ nhất. Mẫu 51 đến 100 tạo lần thứ hai. Sau 19 lần đã dùng 950 mẫu, còn đúng 50 cho lần cuối. Không có nhóm lẻ nên giữ hay bỏ nhóm thiếu đều cho cùng kết quả. Kiểm tra ngược bằng 20 lần × 50 mẫu mỗi lần = 1.000 mẫu.",
      "cases": {
        "A": "Muốn có 50 lần sửa từ 1.000 mẫu chia đều, mỗi nhóm phải có 1.000/50 = 20 mẫu. Đề cho 50 mẫu mỗi nhóm.",
        "B": "Số 1.000 phù hợp khi k = 1. Tăng k từ 1 lên 50 gộp mỗi 50 lần sửa cũ thành một lần tính trên cả nhóm, nên số lần sửa còn một phần năm mươi.",
        "C": "Nếu đổi cỡ lô thành 2, cứ hai mẫu có một lần cập nhật thì 1.000/2 = 500. Giữ cỡ lô 50 phải chạy đủ 25 epoch mới có 25 × 20 = 500 lần sửa.",
        "D": "Đơn vị tự kiểm là mẫu chia cho mẫu mỗi nhóm, kết quả ra nhóm. Nếu chạy 3 epoch cùng cách chia, tổng là 3 × 20 = 60 lần sửa."
      },
      "cues": {
        "A": "50 có đơn vị là mẫu mỗi lô. Câu hỏi lại cần số lô trong một lượt đi qua 1.000 mẫu.",
        "B": "Muốn có 1.000 lần sửa cho 1.000 mẫu, ta phải sửa sau từng mẫu. Đề cho phép tích lũy 50 mẫu mới sửa một lần.",
        "C": "Kiểm tra ngược, 500 lần sửa với 50 mẫu mỗi lần cần đến 25.000 lượt mẫu. Một epoch ở đây chỉ cho 1.000 lượt."
      }
    },
    "4.1": {
      "reason": "Chỉ số i chỉ **vị trí tín hiệu đi vào**. Nơ-ron nhận m giá trị x, mỗi giá trị được nhân với một hệ số tương ứng trước khi cộng.",
      "work": "Ví dụ nơ-ron nhận hai số 7 và 4. Với tổng 2 × 7 + 3 × 4 − 1 = 25, hai đầu vào là x₁ = 7 và x₂ = 4. Các hệ số 2, 3 và phần cộng −1 nằm sẵn trong nơ-ron.",
      "cases": {
        "A": "Nếu giữ nguyên nơ-ron và đổi mẫu, hệ số 2 có thể vẫn vậy trong khi số đo 7 thay đổi.",
        "B": "Ở tầng sau, xᵢ còn có thể là kết quả của nơ-ron tầng trước. Vai trò được xác định theo nơi đang nhận tín hiệu.",
        "C": "Trong ví dụ, −1 có mặt một lần dù có hai đầu vào. Đó là phần dịch chung của nơ-ron.",
        "D": "Nếu dùng ReLU, đầu ra bằng 25 vì tổng dương. Đây là kết quả đã kết hợp cả hai đầu vào."
      },
      "cues": {
        "A": "Trong tích wᵢxᵢ, ta đọc giá trị xᵢ từ mẫu rồi nhân nó với hệ số wᵢ của dây nối. Hai số đảm nhận hai vai trò riêng.",
        "C": "Bias được cộng một lần vào tổng. Dãy x₁,…,xₘ có m giá trị và mỗi giá trị được nhân với hệ số của nó.",
        "D": "Đầu ra chỉ xuất hiện sau khi gộp các tín hiệu và áp dụng hàm kích hoạt. Các xᵢ đã có trước cả hai bước ấy."
      }
    },
    "4.2": {
      "reason": "wᵢ là **hệ số nằm trên đường nối**. Nó quy định tín hiệu xᵢ được khuếch đại, giảm đi hay đổi dấu trước khi cộng.",
      "work": "Với x₁ = 4 và x₂ = 5, tổng 3x₁ − 2x₂ bằng 12 − 10 = 2. Tăng riêng x₂ lên 6 thì tổng thành 0. Tổng giảm 2 đúng bằng trọng số của đường thứ hai.",
      "cases": {
        "A": "Số đo 5 có thể thay thành 6 mà hệ số −2 vẫn nguyên. Tách số được nhân khỏi hệ số nhân.",
        "B": "Nếu dự đoán là 2 và nhãn là 7, phần chênh 5 chỉ có sau khi so với nhãn. Hệ số −2 đã tham gia từ trước.",
        "C": "Đặt w₂ = 0 thì đổi x₂ bao nhiêu cũng không làm đổi tổng qua đường nối ấy. Điều này giải thích nghĩa của trọng số bằng 0.",
        "D": "Kết quả 2 xuất hiện sau khi gộp cả hai tích. Chỉ đọc riêng một hệ số chưa biết kết quả."
      },
      "cues": {
        "A": "Thay mẫu mới làm xᵢ thay đổi. Nếu chưa huấn luyện thêm thì wᵢ vẫn là hệ số cũ trên cùng đường nối.",
        "B": "Muốn tính sai số phải biết máy dự đoán gì và đáp án thật là gì. Trọng số đã cần đến ngay khi tính dự đoán.",
        "D": "Một nơ-ron có thể có nhiều trọng số đầu vào cùng tạo ra một giá trị đầu ra. wᵢ chỉ ứng với một đường nối."
      }
    },
    "4.3": {
      "reason": "Bias là số được cộng vào trước hàm kích hoạt. Đổi số cộng này sẽ đổi **mức đầu vào cần đạt để nơ-ron bật**.",
      "work": "ReLU giữ số dương và đưa số âm về 0. Với 2x − 6, cần 2x > 6 nên x > 3. Thay −6 bằng −2, chỉ cần x > 1. Tại x = 2, đầu ra đổi từ 0 thành 2 dù hệ số nhân vẫn là 2.",
      "cases": {
        "A": "Nhập 10 dòng, thêm bias cho mỗi dòng vẫn nhận 10 kết quả. Muốn có thêm mẫu phải tạo hoặc thu thêm dòng.",
        "B": "Không có bias thì ngưỡng của 2x nằm ở 0. Bias âm trong ví dụ khiến đầu vào phải lớn hơn mới vượt ngưỡng.",
        "C": "Một nơ-ron đổi từ không hoạt động thành hoạt động vẫn là cùng một nơ-ron. Kiến trúc chưa đổi.",
        "D": "Trừ trung bình có thể dịch dữ liệu nhưng do thống kê của cả tập quyết định. Bias được học riêng cho nơ-ron theo mục tiêu dự đoán."
      },
      "cues": {
        "A": "Thêm một hằng số vào mỗi tổng giữ nguyên số hàng dữ liệu. Nó thay đổi mức đầu vào cần để nơ-ron bắt đầu cho tín hiệu.",
        "C": "Mỗi nơ-ron có thể đổi bias của riêng mình mà các nút và dây nối trong mạng vẫn giữ nguyên.",
        "D": "Cộng bias dịch tổng có trọng số cùng một lượng cho mọi mẫu. Chuẩn hóa thường còn phải điều chỉnh cả độ trải của từng cột."
      }
    },
    "4.4": {
      "reason": "Tầng đầu vào là nơi **biểu diễn mẫu ngay khi đưa vào mạng**. Hãy tìm các giá trị có thể đọc trực tiếp từ dữ liệu trước khi mạng tính toán.",
      "work": "Ví dụ ảnh xám hai hàng ba cột có các điểm ảnh 1, 0, 1 và 0, 1, 0. Trải thành một dòng được sáu số. Trong mạng 6 → 4 → 1, số 6 đếm các vị trí nhận sáu số ấy.",
      "cases": {
        "A": "Bốn vị trí tiếp theo lưu tín hiệu do mạng tính từ sáu số. Đó là tầng ẩn trong ví dụ này.",
        "B": "Vị trí cuối có thể cho điểm dự đoán ảnh có chứa chữ hay không. Nó đã qua xử lý.",
        "C": "Đổi sang ảnh khác cùng cỡ, sáu giá trị có thể thay nhưng vẫn cần sáu vị trí đầu vào.",
        "D": "Một phép kích hoạt có thể nằm ở nhiều vị trí. Biết tên phép biến đổi chưa xác định được nơi nhận ảnh."
      },
      "cues": {
        "A": "Tầng ẩn đầu tiên có thể nằm rất sát dữ liệu, nhưng các giá trị của nó đã được tính từ những vị trí đầu vào.",
        "B": "Tầng ra trả kết quả sau các phép biến đổi. Muốn biết chỗ nạp từng số đo ban đầu, hãy lần ngược về đầu mạng.",
        "D": "Hàm kích hoạt biến đổi một tín hiệu đã tính, ví dụ chặn phần âm. Tên tầng cần tìm mô tả nơi các số đo đi vào."
      }
    },
    "4.5": {
      "reason": "Tìm giá trị mạng giao cho người dùng hoặc đem so với nhãn. Nơi tạo **kết quả cuối của nhiệm vụ** là tầng đầu ra.",
      "work": "Ví dụ mạng dự đoán tiền thuê nhà từ 4 số đo. Ba nút giữa tạo ba tín hiệu rồi nút cuối tính 2 × 1 + 3 × 2 + 1 × 0 = 8. Nếu đơn vị là triệu đồng, 8 mới là dự báo cần trả.",
      "cases": {
        "A": "Diện tích và số phòng là thông tin đã biết. Giá thuê là thông tin cần suy ra.",
        "B": "Ba số 1, 2, 0 còn cần kết hợp mới ra 8. Từng số ở giữa chưa mang đơn vị tiền thuê theo yêu cầu.",
        "C": "Nếu bài có ba lớp, tầng cuối có thể cho ba điểm để chọn lớp. Chữ “cuối” nói về vị trí chứ không buộc có duy nhất một nút.",
        "D": "Cộng thêm bias 1 ở nút cuối có thể đổi 8 thành 9. Số 1 riêng lẻ vẫn chưa phải dự báo."
      },
      "cues": {
        "A": "Nếu đầu vào đã là dự báo cần tìm thì ta không cần đi qua mạng nữa. Đầu vào là các số đo dùng làm căn cứ dự báo.",
        "B": "Tầng ẩn cuối có thể ở ngay trước dự báo. Vẫn phải kết hợp các tín hiệu của nó thành kết quả có ý nghĩa theo đề.",
        "D": "Bias góp một số hạng vào phép tính ở nút. Một mình số hạng đó không đại diện cho kết quả của cả mạng."
      }
    },
    "4.6": {
      "reason": "Xác định tầng ẩn bằng **vị trí trên đường đi từ dữ liệu đến dự đoán**. Một mạng có thể có nhiều tầng ở giữa.",
      "work": "Với mạng 2 → 5 → 3 → 1, hai số đo ban đầu tạo năm tín hiệu. Năm tín hiệu đó lại tạo ba tín hiệu trước khi kết hợp thành một dự báo. Ta có hai tầng ẩn với tổng cộng 5 + 3 = 8 nút ẩn.",
      "cases": {
        "A": "Nếu nối thẳng 2 → 1 thì không còn tầng nào ở giữa. Đây là phép thử nhanh cho định nghĩa.",
        "B": "Nếu dừng mạng tại ba nút và dùng ba số đó làm dự đoán, vai trò của tầng ấy mới đổi thành đầu ra.",
        "C": "Tầng ẩn đầu tiên có thể nhận tín hiệu ngay từ các nút đầu vào. Điều này không biến nó thành nơi khai báo dữ liệu ban đầu.",
        "D": "Một tầng chỉ phát hằng số không thể phân biệt hai mẫu. Tầng ẩn thông thường kết hợp đầu vào với trọng số rồi mới cộng bias."
      },
      "cues": {
        "B": "Nếu một tầng trực tiếp trả dự báo cuối thì theo vai trò nó được gọi là tầng ra. Tầng ẩn còn gửi tín hiệu đi tiếp.",
        "C": "Tầng đầu tiên nhận các số đo được gọi là tầng vào. Tầng ẩn đầu tiên tạo ra các số mới từ những số đo ấy.",
        "D": "Một bias cố định không thể cho biết mẫu nào đang đi qua mạng. Nút ẩn còn phải nhận tín hiệu qua các dây có trọng số."
      }
    },
    "4.7": {
      "reason": "“Ẩn” nghĩa là **dữ liệu huấn luyện không cho sẵn giá trị trung gian cần đạt**. Ta vẫn xem được chúng khi chạy mạng.",
      "work": "Một dòng dữ liệu ghi x = 3, y = 7. Nếu nút giữa dùng h = max(0, 2x − 1), ta tính được h = 5. Dòng dữ liệu không hề ghi 5. Thay hệ số 2 bằng 3 thì h thành 8 trong khi x và y vẫn giữ nguyên.",
      "cases": {
        "A": "Có thể đếm số nút bằng số tín hiệu của tầng. Ví dụ có đúng một nút ẩn tạo h.",
        "B": "Dữ liệu cung cấp 3 và 7. Mạng tự tạo 5 làm bước trung gian để dự đoán 7. Đó là điểm phân biệt với nhãn thật.",
        "C": "Giá trị h = 5 đã đủ bác bỏ chữ “luôn”. Với x = 0 thì h = 0 nhưng chỉ ở mẫu này.",
        "D": "Nếu đầu ra là 2h thì thay h từ 5 thành 8 sẽ làm đầu ra đổi từ 10 thành 16. Tầng ẩn rõ ràng có tham gia."
      },
      "cues": {
        "A": "“Ẩn” mô tả việc dữ liệu không cho sẵn kết quả của nút giữa. Ta vẫn cần nơ-ron để tính ra kết quả ấy.",
        "C": "Không có cột h trong dữ liệu không có nghĩa là h bằng 0. Giá trị này được tính lúc chạy mạng.",
        "D": "Nếu tín hiệu ở giữa không tham gia, thay đổi nó sẽ không thể tác động đầu ra. Hãy thử tăng nó trên một dây có trọng số khác 0."
      }
    },
    "4.8": {
      "reason": "Tầng ẩn học cách **biến các số đầu vào thành tín hiệu hữu ích hơn** cho việc dự đoán cuối.",
      "work": "ReLU(x₁ − x₂) lấy phần dương của chênh lệch. Với (7,4), nó cho 3. Với (4,7), nó cho 0. Chỉ một nút đã biểu diễn được “số thứ nhất vượt số thứ hai bao nhiêu”, dù dữ liệu chỉ có hai số gốc.",
      "cases": {
        "A": "Lưu nguyên hai mẫu sẽ cần giữ từng cặp. Quy tắc vừa học còn xử lý ngay được cặp mới (9,5) để cho 4.",
        "B": "Một tầng sau có thể kết hợp nhiều đặc trưng như mức vượt ngưỡng, độ sáng và độ tương phản để đưa ra quyết định.",
        "C": "Chuẩn hóa thường dùng trung bình và độ lệch để đổi thang đo. Phép lấy phần dương ở đây tạo thông tin về quan hệ giữa hai số.",
        "D": "Nếu đề yêu cầu gom các mẫu giống nhau vào nhóm mới cần xét phân cụm. Đầu ra 3 ở ví dụ là mức chênh, không phải mã nhóm 3."
      },
      "cues": {
        "A": "Sau khi học, một tầng ẩn có thể xử lý mẫu chưa thấy chỉ bằng các hệ số đã học. Nó không cần đọc lại từng dòng tập train.",
        "C": "Một nút có thể kết hợp nhiều cột thành một đặc trưng mới. Đưa riêng từng cột về cùng thang đo chưa làm được việc kết hợp đó.",
        "D": "Tầng ẩn có thể tạo những số hữu ích cho việc phân nhóm. Bản thân việc tạo các số đó chưa gán mẫu vào cụm nào."
      }
    },
    "4.9": {
      "reason": "Trong hidden_layer_sizes, **mỗi vị trí là một tầng ẩn**. Con số tại vị trí đó cho biết tầng ấy có bao nhiêu nơ-ron.",
      "work": "Thêm 4 đầu vào và 1 đầu ra để nhìn cả đường truyền. Ta được 4 → 3 → 2 → 1. Các dây nối lần lượt là 4 × 3 = 12, 3 × 2 = 6 và 2 × 1 = 2. Tổng 20 dây chưa kể bias.",
      "cases": {
        "A": "Một tầng rộng 5 sẽ nối 4 → 5 → 1, dùng 20 + 5 = 25 dây. Cùng tổng nút ẩn vẫn là hai mạng khác nhau.",
        "B": "Dự đoán một giá trị vẫn có thể dùng cấu hình (3,2). Không thể suy số đầu ra từ hai số trong ngoặc.",
        "C": "Muốn có ba tầng ẩn cần ba phần tử, ví dụ (3,2,2).",
        "D": "Đổi thứ tự thành (2,3) vẫn có hai tầng ẩn nhưng tín hiệu phải qua hai nút trước rồi mới đến ba nút."
      },
      "cues": {
        "A": "Tổng 3 + 2 cho biết có bao nhiêu nút ẩn. Gộp lại thành một tầng sẽ làm mất các dây đi từ nhóm ba nút sang nhóm hai nút.",
        "B": "Tên hidden_layer_sizes chỉ liệt kê kích thước các tầng ẩn. Số đầu ra còn phụ thuộc nhiệm vụ mà mạng phải giải.",
        "C": "Số 3 nằm ở vị trí đầu tiên nên nó đếm nút của tầng ẩn đầu tiên. Hãy đếm số phần tử trong ngoặc để biết số tầng."
      }
    },
    "4.10": {
      "reason": "Kích hoạt phi tuyến cho phép mạng **đổi cách phản ứng theo vùng đầu vào**. Nhiều tầng có thể kết hợp các quy tắc đơn giản ấy thành quan hệ phức tạp.",
      "work": "ReLU giữ phần dương. Tại x = −2, hai nút ReLU(x) và ReLU(−x) cho 0 và 2. Tại 0 cả hai cho 0. Tại 2 chúng cho 2 và 0. Cộng lại được 2, 0, 2. Một đường thẳng không thể vừa đi xuống rồi đi lên như vậy. Thêm một tầng ẩn có nút ReLU(tổng − 1), ba giá trị ấy thành 1, 0, 1. Tầng sau đã dùng kết quả đo độ lớn ở tầng trước để chỉ báo phần vượt quá 1 ở cả hai phía.",
      "cases": {
        "A": "Ví dụ chữ V cho thấy vai trò của phi tuyến. Tầng tiếp theo còn có thể kết hợp nhiều chữ V với vị trí gấp khác nhau.",
        "B": "Muốn giảm trọng số có thể chủ động thu hẹp tầng hoặc cắt kết nối. Thêm tầng không tự thực hiện việc ấy.",
        "C": "Ngay hai mẫu giống hệt nhau nhưng nhãn trái ngược cũng không thể luôn được dự đoán đúng bằng cùng mạng xác định.",
        "D": "Nếu muốn nén dữ liệu có thể đặt một tầng chỉ còn ít nút. Mạng học quan hệ phi tuyến cũng có thể giữ nguyên độ rộng."
      },
      "cues": {
        "B": "Mỗi tầng mới cần kết nối với các tầng bên cạnh. Lý do thêm tầng là để kết hợp các tín hiệu theo nhiều bước.",
        "C": "Mạng có khả năng biểu diễn chi tiết cũng có thể khớp cả nhiễu của tập học. Thêm tầng không bảo đảm tách được tín hiệu khỏi nhiễu.",
        "D": "Tầng giữa có thể rộng hơn tầng trước và vẫn hữu ích. Điều cần xét là quan hệ mà mạng mô tả được sau nhiều lần biến đổi."
      }
    },
    "4.11": {
      "reason": "Hàm f(x) = x chuyển nguyên giá trị sang tầng sau. Mỗi tầng chỉ nhân rồi cộng. Gộp các phép nhân với nhau và gom phần cộng lại, ta vẫn có một phép nhân rồi cộng. Nếu tầng ra có hàm riêng thì phần trước hàm đó vẫn gộp được.",
      "work": "Xét hai tầng h = 2x + 1 và z = 3h + 4. Khi x lần lượt bằng −1, 0, 1 thì h bằng −1, 1, 3 và z bằng 1, 7, 13. Mỗi lần x tăng 1, z đều tăng 6. Đây chính là đường thẳng z = 6x + 7.",
      "cases": {
        "A": "Nếu đã phân loại đúng cả 10/10 mẫu thì thêm tầng cũng không thể nâng tỷ lệ lên hơn 100%. Chất lượng phải đo trên dữ liệu.",
        "B": "Gộp hai tầng sau khi học có thể tiết kiệm phép tính. Khi còn để riêng, ta vẫn lưu cả hai bộ hệ số.",
        "C": "Có thể giảm nguy cơ quá khớp bằng cách phạt trọng số lớn và kiểm tra trên dữ liệu riêng. Đặt f(x) = x không kiểm soát độ lớn của các hệ số.",
        "D": "Thử thay f bằng hàm giữ phần dương. Khi h âm, z đứng ở 4. Khi h dương, z tăng theo x. Chính chỗ đổi quy tắc ấy tạo ra điểm gấp mà f(x) = x không có."
      },
      "cues": {
        "A": "Nếu các tầng mới chỉ tạo lại được cùng một dạng đường thẳng, chúng không tự giải được những trường hợp cần ranh giới cong.",
        "B": "Hàm f(x) = x chỉ giữ nguyên tín hiệu đi qua. Các dây có trọng số nối hai tầng vẫn tồn tại.",
        "C": "Ghép được thành một phép biến đổi tuyến tính có cộng hằng số vẫn không bảo đảm khớp tốt dữ liệu mới. Số đặc trưng có thể lớn so với số mẫu."
      }
    },
    "4.12": {
      "reason": "Một trọng số thuộc về **một cặp đầu vào và nơ-ron nhận tín hiệu**. Mỗi đầu vào gửi tín hiệu tới cả 5 nơ-ron. Có 3 đầu vào nên cần 3 × 5 = 15 trọng số.",
      "work": "Nhìn cột Nút 1. Nút này tính tổng của ba tích, mỗi tích lấy một đầu vào nhân với hệ số của riêng dây đó. Ba hệ số là các ô 1, 6 và 11. Bốn cột còn lại mỗi cột lại cần ba hệ số, tổng cộng 3 + 4 × 3 = 15.",
      "cases": {
        "A": "Đổi từ 3 lên 4 đầu vào, số nút chỉ tăng 1 nhưng mỗi nút trong 5 nơ-ron đều nhận thêm một dây. Số trọng số tăng tới 5, từ 15 lên 20.",
        "B": "Giữ 3 đầu vào nhưng chỉ nối từng nơ-ron với hai trong ba đầu vào cũng cho 10. Điều đó vi phạm điều kiện kết nối đầy đủ.",
        "C": "Đếm theo chiều nào cũng được. Năm cột, mỗi cột 3 ô, cho cùng kết quả với ba hàng, mỗi hàng 5 ô. Không cần biết giá trị trong từng ô.",
        "D": "Bias là số cộng riêng sau khi tính tổng các tích. Khi đề loại bias, ta bỏ đúng 5 số cộng ấy và vẫn giữ đủ 15 hệ số nhân."
      },
      "cues": {
        "A": "3 + 5 = 8 đếm số nút ở hai phía. Đề lại hỏi số dây nối từng cặp nút.",
        "B": "10 dây chia đều cho 5 nơ-ron chỉ cho 2 dây mỗi nơ-ron. Còn thiếu kết nối với đầu vào thứ ba.",
        "D": "20 đã tính cả 5 số cộng riêng của các nơ-ron. Đề yêu cầu bỏ các số bias đó."
      }
    },
    "4.13": {
      "reason": "Lan truyền xuôi (forward propagation) trả lời câu hỏi **mạng hiện tại dự đoán bao nhiêu**. Giá trị vừa tính ở một tầng trở thành đầu vào của tầng tiếp theo. Đến tầng cuối, ta có dự đoán.",
      "work": "Cho đầu vào 2. Nút ẩn nhân với 3, cộng 1 được 7. ReLU chỉ chặn số âm nên vẫn cho 7. Nút ra nhân với 2 được 14. Ta vừa chạy xuôi với toàn bộ hệ số giữ nguyên, kể cả khi chưa biết đáp án thật.",
      "cases": {
        "A": "Nếu biết đích là 10 và cần biết tăng hệ số cuối sẽ làm lỗi đổi ra sao, ta mới cần đạo hàm của lỗi.",
        "B": "Có thể kiểm tra bằng cách đổi đầu vào thành 1. Lần này nút ẩn cho 4, đầu ra là 8. Dự đoán đã đổi dù mạng chưa học thêm.",
        "C": "Muốn thay hệ số 2 bằng giá trị tốt hơn phải có quy tắc học. Tính được 14 tự nó chưa chỉ ra hệ số mới.",
        "D": "Một tầng chuẩn hóa có thể nằm trong mạng. Dù có tầng đó, ta vẫn phải đi hết các tầng còn lại để trả về dự đoán."
      },
      "cues": {
        "A": "Tính gradient cần biết kết quả nhạy thế nào với từng tham số. Khi truyền xuôi, ta mới tính kết quả với tham số đang có.",
        "C": "Muốn biết cần sửa bao nhiêu, trước tiên ta cần dự báo hiện tại. Truyền xuôi làm bước dự báo khi trọng số còn nguyên.",
        "D": "Ngay cả với đầu vào đã chuẩn hóa, ta vẫn phải lần lượt tính các tín hiệu ẩn và tín hiệu ra để có dự báo."
      }
    },
    "4.14": {
      "reason": "Hàm mất mát (loss) quy định **cách phạt một dự đoán lệch mục tiêu**. Nó nhận dự đoán và giá trị thật, trả về một số để so sánh hai cách dự đoán trên cùng mẫu.",
      "work": "Với giá trị thật 5 và dự đoán 3, độ lệch là 3 − 5 = −2. Bình phương được 4, nhân ½ còn 2. Dự đoán 7 lệch về phía kia cũng bị phạt 2. Dự đoán đúng 5 được 0, mức nhỏ nhất của cách chấm này.",
      "cases": {
        "A": "Dấu âm cho biết đoán thấp. Bình phương làm hai hướng lệch đều bị phạt. Đổi sang lỗi tuyệt đối vẫn đo mức sai, nhưng cách tính mức phạt thay đổi.",
        "B": "Muốn thêm nơ-ron phải sửa cấu trúc mạng. Có thể chấm chính dự đoán 3 theo nhiều hàm khác nhau trong khi kiến trúc giữ nguyên.",
        "C": "Nén ảnh từ 100 điểm ảnh xuống 10 đặc trưng là nhiệm vụ của bộ mã hóa. Một con số phạt chưa phải 10 đặc trưng dùng để dựng lại ảnh.",
        "D": "Xoay một ảnh để tạo thêm mẫu huấn luyện là tăng cường dữ liệu. Đem từng ảnh đi tính loss chỉ cho biết máy dự đoán tốt đến đâu trên ảnh đó."
      },
      "cues": {
        "B": "Hai mạng có số nút bằng nhau vẫn có thể dự đoán khác nhau. Hàm mất mát cần phân biệt chất lượng hai dự báo đó.",
        "C": "Gộp các lỗi thành một số giúp so sánh mô hình. Các dòng dữ liệu đã dùng để tính số ấy vẫn còn đầy đủ.",
        "D": "Phải có sẵn một mẫu và dự báo trên mẫu đó trước khi chấm lỗi. Con số nhận được cho biết mức phạt của dự báo."
      }
    },
    "4.15": {
      "reason": "Lan truyền ngược (backpropagation) tính **độ nhạy của mất mát đối với từng tham số**. Muốn biết một trọng số làm lỗi đổi ra sao, nối hai tác động của nó qua dự đoán bằng phép nhân các đạo hàm.",
      "work": "Cho dự đoán bằng 1 × 1 + w × 2, hiện w = 1 nên kết quả là 3. Đích 5, mất mát bằng nửa bình phương độ lệch. Đạo hàm theo dự đoán là 3 − 5 = −2. Tăng w một chút làm dự đoán tăng gấp đôi mức tăng đó. Nhân −2 với 2 được đạo hàm −4 theo w.",
      "cases": {
        "A": "Nếu chỉ cần kết quả 3 để đem đi sử dụng thì dừng ở lượt xuôi. Lượt ngược trả thêm thông tin để học từ sai lệch.",
        "B": "Dấu âm cho biết tăng nhẹ w làm lỗi giảm khi các hệ số khác giữ nguyên. Độ lớn 4 là tốc độ thay đổi tại điểm đang xét. Việc chọn tăng bao nhiêu thuộc bộ tối ưu.",
        "C": "Chuẩn hóa nhằm đưa các đặc trưng về thang đo phù hợp. Hai mẫu có cùng đầu vào đã chuẩn hóa nhưng khác đích vẫn có thể cho gradient khác nhau.",
        "D": "Thêm tầng là một quyết định thiết kế. Có thể chạy ngược hàng nghìn lần trên cùng kiến trúc mà số tầng vẫn giữ nguyên."
      },
      "cues": {
        "A": "Khi bắt đầu lan truyền ngược, ta đã có đầu ra nhờ lượt truyền xuôi. Điều còn thiếu là từng trọng số ảnh hưởng mức lỗi bao nhiêu.",
        "C": "Đổi thang đo đầu vào chưa cho biết đạo hàm của lỗi theo một dây nối nằm sâu trong mạng. Cần lần qua những phép tính phụ thuộc dây ấy.",
        "D": "Tín hiệu được truyền ngược trên chính những dây đã tham gia lượt truyền xuôi. Không có nút hay tầng mới nào được thêm."
      }
    },
    "4.16": {
      "reason": "Muốn biết một nút ẩn đã ảnh hưởng đến lỗi cuối cùng bao nhiêu, trước tiên phải biết đầu ra ảnh hưởng đến lỗi thế nào. Vì vậy phép truyền đạo hàm bắt đầu ở mất mát, đi qua đầu ra rồi ngược dần về các tầng phía đầu vào.",
      "work": "Giả sử đầu ra bằng 3 lần giá trị ẩn h. Tại dự đoán đang xét, đạo hàm của lỗi theo đầu ra là −2. Đổi h một lượng nhỏ làm đầu ra đổi gấp 3 lần lượng ấy. Đạo hàm truyền về h là −2 × 3 = −6. Muốn đi tiếp, ta dùng chính −6 vừa tính.",
      "cases": {
        "A": "Chiều xuôi tính giá trị cần dự đoán. Nếu đổi nhãn thật nhưng giữ đầu vào và mạng, giá trị này vẫn như cũ trong khi tín hiệu lỗi có thể đổi dấu.",
        "B": "Đoạn này đủ để tính h. Muốn biết h có ích cho dự đoán đến đâu còn phải xét hệ số 3 ở tầng sau.",
        "C": "Cụm “về input” chỉ hướng lần ngược các phụ thuộc. Ta có thể dừng ở trọng số đầu tiên cần học, không bắt buộc sửa dữ liệu đầu vào.",
        "D": "Có thể xáo trộn thứ tự các mẫu huấn luyện. Trong một lần truyền ngược, mỗi nút vẫn phải nhận đủ đóng góp từ các đường phía sau nó."
      },
      "cues": {
        "A": "Từ đầu vào đến đầu ra là chiều tính dự báo. Muốn truy xem một tín hiệu trước đó làm lỗi thay đổi thế nào, ta lần theo chiều ngược.",
        "B": "Đường từ đầu vào đến tầng ẩn mới là đoạn đầu của quá trình dự báo. Tín hiệu lỗi chỉ có sau khi ta đã đi tới đầu ra.",
        "D": "Có thể bốc mẫu ngẫu nhiên để học. Nhưng sau khi chọn mẫu, đạo hàm ở tầng trước phải được tính từ các phép toán đã dùng ở tầng sau."
      }
    },
    "4.17": {
      "reason": "Backprop cho biết lỗi nhạy với trọng số ra sao. Gradient Descent (GD) dùng thông tin đó để **đổi giá trị trọng số**. Với tốc độ học η dương, lấy trọng số hiện tại trừ η lần đạo hàm của lỗi theo trọng số ấy.",
      "work": "Giữ nguyên các số khác trong dự đoán 1 + 2w, đích bằng 5. Tại w = 1, dự đoán là 3, nửa bình phương lỗi là 2 và đạo hàm là (3 − 5) × 2 = −4. Chọn η = 0,1 thì w mới bằng 1,4. Dự đoán lên 3,8 và lỗi còn ½ × 1,2² = 0,72.",
      "cases": {
        "A": "Trừ một số âm làm w tăng. Mục đích là giảm lỗi, nên có trọng số tăng và có trọng số giảm. Nếu bước quá dài còn có thể đi quá điểm tốt nhất.",
        "B": "Thu thập thêm mẫu có thể cải thiện việc học. Ở phép tính trên, ta dùng đúng một mẫu trước và sau cập nhật.",
        "C": "Một mô hình phân cụm cũng có thể cần tối ưu, nhưng trong ví dụ này không có thao tác gán nhóm nào mà GD vẫn làm được việc.",
        "D": "Ta có thể chuẩn hóa đầu vào trước khi học để các bước dễ chọn hơn. Sau cập nhật ở đây, hệ số w đổi, con số 2 ở đầu vào vẫn giữ nguyên."
      },
      "cues": {
        "B": "Ta có thể lặp lại nhiều bước trên đúng một mẫu. Mỗi lần học thay đổi hệ số trong mạng dù số mẫu giữ nguyên.",
        "C": "Gradient Descent có thể dùng ngay khi mỗi mẫu đã có đáp án. Công việc của nó là điều chỉnh tham số theo hàm lỗi đã chọn.",
        "D": "Đưa đầu vào về cùng thang đo có thể giúp việc tối ưu dễ hơn. Sau bước ấy ta vẫn cần cách thay đổi trọng số."
      }
    },
    "4.18": {
      "reason": "Ta cần một tiêu chí để biết bộ trọng số nào phù hợp hơn. Trong bài huấn luyện này, tiêu chí là **giá trị mất mát trên dữ liệu học**. Tối ưu tìm bộ tham số làm giá trị đó nhỏ đi.",
      "work": "Hai mạng cùng cấu trúc dự đoán lần lượt 3 và 4 cho mẫu có nhãn 5. Dùng nửa bình phương lỗi thì mạng thứ nhất chịu ½ × 2² = 2, mạng thứ hai chịu ½ × 1² = 0,5. Với mẫu này, bộ tham số thứ hai tốt hơn dù số tầng, số trọng số và số mẫu đều bằng nhau.",
      "cases": {
        "A": "Có thể thử mạng sâu hơn khi thiết kế kiến trúc. Muốn biết thêm tầng có giúp ích vẫn phải xem chất lượng dự đoán.",
        "B": "Hai mạng có cùng số trọng số nhưng cho hai mức lỗi khác nhau. Chính giá trị từng trọng số mới được điều chỉnh trong bước học này.",
        "C": "Với nhiều mẫu, tính mất mát trên từng mẫu rồi tổng hợp theo quy tắc của bài, chẳng hạn lấy trung bình. Một mẫu tốt lên chưa đủ kết luận cả tập tốt lên.",
        "D": "Nếu chỉ thu thêm mẫu mà giữ nguyên mạng thì dự đoán trên mẫu cũ vẫn vậy. Dữ liệu mới chỉ cung cấp thêm căn cứ để học."
      },
      "cues": {
        "A": "Có thể cố định số tầng trước khi bắt đầu học. Khi ấy ta vẫn đo được mạng tiến bộ bằng cách so lỗi trước và sau.",
        "B": "Ngay cả khi từng dây được giữ nguyên, thay giá trị trên một dây cũng có thể giúp dự báo sát hơn. Cần phân biệt số trọng số với giá trị của chúng.",
        "D": "Thu thêm mẫu là cách thay đổi tập huấn luyện. Khi tập này đã cố định, thuật toán vẫn phải tìm bộ tham số cho dự báo tốt hơn."
      }
    },
    "4.19": {
      "reason": "Ký hiệu 2–2–1 nghĩa là hai số vào, hai giá trị ẩn và một số ra. Phải tính đủ **hai giá trị ẩn** rồi mới ghép chúng bằng hàng trọng số cuối. Không có bias nên không cộng thêm hằng số.",
      "work": "Hàng đầu cho 1 × 1 + 0 × 2 = 1. Hàng sau cho 0 × 1 + 1 × 2 = 2. ReLU lấy số lớn hơn giữa đầu vào và 0, nên cả 1 và 2 đều đi tiếp. Hàng cuối [1,1] cho 1 × 1 + 1 × 2 = 3. Nếu áp dụng ReLU ở đầu ra thì 3 cũng giữ nguyên.",
      "cases": {
        "A": "Đó là đóng góp của nhánh thứ nhất. Với đầu vào (1,−2), ReLU sẽ chặn nhánh thứ hai và kết quả mới còn 1.",
        "B": "Số 2 là phần đóng góp của nhánh thứ hai. Nếu hàng cuối là [0,1] thì phần đầu bị nhân với 0 và kết quả sẽ là 2. Hàng [1,1] trong đề giữ cả hai nhánh.",
        "C": "Kiểm tra kích thước cho thấy hàng 1 × 2 nhân cột 2 × 1 phải cho một số. Mỗi thành phần đóng góp đúng một lần vì cả hai trọng số đều bằng 1.",
        "D": "Với hàng cuối vẫn là [1,1], đổi đầu vào thành (2,2) cũng cho 4. Đề gốc chỉ có một giá trị bằng 2 đi vào phép cộng cuối."
      },
      "cues": {
        "A": "Số 1 là tín hiệu ở nút ẩn thứ nhất. Hàng cuối [1,1] còn lấy cả tín hiệu của nút thứ hai, và tín hiệu ấy dương nên qua được ReLU.",
        "B": "Số 2 mới là phần đóng góp của nhánh thứ hai. Nhánh thứ nhất có hệ số 1 và giá trị 1 nên cũng phải được cộng vào.",
        "D": "Hàng cuối [1,1] chỉ lấy mỗi tín hiệu một lần. Dùng [2,1] mới cho 2 × 1 + 1 × 2 = 4."
      }
    },
    "4.20": {
      "reason": "Gọi hai trọng số cuối là a và b. Ma trận đơn vị giữ nguyên cột (1,2), ReLU giữ cả hai số dương. Dự đoán là a × 1 + b × 2. Tại a = b = 1 ta được 3. Câu hỏi cần **hai đạo hàm của lỗi**, một cho a và một cho b.",
      "work": "Với J = ½(5 − ŷ)², đạo hàm ngoài cho ½ × 2 × (5 − ŷ), nhân thêm −1 vì trong ngoặc có −ŷ. Tại ŷ = 3 ta được −2. Đổi a làm ŷ đổi theo hệ số 1, đổi b theo hệ số 2. Vậy hai đạo hàm lần lượt là −2 × 1 = −2 và −2 × 2 = −4.",
      "cases": {
        "A": "Nếu hỏi phải cộng vào trọng số một vector theo hướng nào để đi xuống, ta có thể dùng [2,4]. Đây là hướng ngược với gradient. Công thức w ← w − η∇J đã có dấu trừ nên phải đưa chính gradient [−2,−4] vào.",
        "B": "Nếu đề hỏi đạo hàm của riêng ŷ thì hàng này đủ. Khi ŷ vừa bằng đích, hàng [1,2] vẫn giữ nguyên nhưng gradient của lỗi phải bằng 0.",
        "C": "Thử thay hàm mất mát bằng ¼(5 − ŷ)² thì cả hai đạo hàm mới giảm một nửa. Với ½ trong đề, nhân thêm ½ một lần nữa là thừa.",
        "D": "Tăng riêng b từ 1 lên 1,01 làm dự đoán thành 3,02. Lỗi từ 2 xuống 1,9602. Lấy mức đổi −0,0398 chia 0,01 được −3,98, rất gần −4. Tỷ lệ hai độ nhạy cũng đúng bằng tỷ lệ 1 và 2 của hai đầu vào."
      },
      "cues": {
        "A": "Tăng một trọng số cuối làm dự báo 3 tiến gần đích 5. Lỗi phải giảm khi tăng nhẹ trọng số ấy, nên đạo hàm tương ứng phải âm.",
        "B": "Hàng [1,2] cho biết dự báo thay đổi thế nào. Đề hỏi lỗi J thay đổi thế nào nên còn thiếu hệ số từ đạo hàm của J theo dự báo.",
        "C": "Lấy đạo hàm bình phương tạo ra hệ số 2, vừa triệt tiêu ½. Giữ thêm một lần chia đôi sẽ thu được hai số chỉ bằng nửa gradient cần tìm."
      }
    }
  }
};
