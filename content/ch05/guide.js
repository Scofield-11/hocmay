COURSE[5].guide = {
  "lessons": {
    "sigmoid": [
      "Bạn ôn 3 giờ, máy tính z = 2 × 3 − 5 = 1. Liệu có thể báo 100% đậu chỉ vì z bằng 1?",
      "z là điểm có thể âm. Hãy hình dung cứ 1 phần trượt có e¹ ≈ 2,718 phần đậu. Cộng hai phần thành 3,718 rồi lấy 2,718/3,718 ≈ 0,731. Chia cả trên và dưới cho 2,718 cho ra dạng 1/(1 + e⁻¹).",
      "Vẫn ôn 3 giờ nhưng yêu cầu xác suất từ 80% mới báo đậu. Máy đổi điều gì?",
      "Điểm 1 và xác suất 73,1% giữ nguyên. Vì 73,1 < 80, nhãn đổi từ đậu ở ngưỡng 50% sang trượt. Mô hình chưa hề học lại.",
      [
        "s6-b1",
        "s6-b2"
      ]
    ],
    "bce": [
      "Hai dự báo mưa 60% và 99% cùng vượt ngưỡng 50%. Nếu trời nắng, có nên phạt như nhau?",
      "Với nhãn thật y = 0, xác suất dành cho nắng lần lượt là 1 − 0,60 và 1 − 0,99. Log tự nhiên ln hỏi phải nâng e ≈ 2,718 lên mũ nào để ra số đó. Vì hai số nhỏ hơn 1 nên log âm. Đổi dấu cho ra mức phạt dương 0,916 và 4,605.",
      "Giữ nhãn nắng và x = 2, xác suất mưa 0,6. Hệ số w nên tăng hay giảm?",
      "Giữ b cố định. Đạo hàm theo w bằng (0,6 − 0) × 2 = 1,2. Tăng w một chút làm mất mát tăng. Trừ 0,1 × 1,2 làm w giảm 0,12 nên điểm mưa cũng giảm.",
      [
        "s6-b1",
        "s6-b2"
      ]
    ],
    "hard": [
      "Hai điểm x = 1 và x = 3 ở hai lớp khác nhau. Vạch x = 2 cách mỗi điểm bao xa? Cả khoảng giữa hai điểm dài bao nhiêu?",
      "Đặt f(x) = x − 2. Hai điểm có điểm số −1 và +1. Nhân cả hàm với 10 giữ nguyên vạch giữa nhưng đổi điểm số, nên phải ấn định hai mức đỡ ±1 trước khi đo. Trong mặt phẳng, đường vuông góc ngắn nhất vì đi xiên thêm một cạnh ngang làm cạnh huyền dài hơn. Một bước đơn vị theo w/‖w‖ làm điểm số tăng wᵀw/‖w‖ = ‖w‖.",
      "Vì sao nhân đôi cả w và b của cùng một bộ phân lớp không thực sự thu hẹp khoảng trống giữa hai lớp?",
      "Hai điểm chạm cũ bây giờ đạt ±2. Chênh lệch điểm số và độ dài pháp tuyến cùng nhân đôi. Phải chia cả hai cho 2 để trở lại chuẩn ±1 trước khi dùng 2/‖w‖.",
      [
        "s6-b3",
        "s6-b5"
      ]
    ],
    "soft": [
      "Một điểm dương có điểm số 0,4. Đã đúng dấu, tại sao vẫn chịu phạt?",
      "Đích tối thiểu là +1 theo hướng của nhãn. Điểm này thiếu 1 − 0,4 = 0,6 đơn vị điểm số. Biến bù ξ ghi phần thiếu ấy. Nếu vượt đích ta chặn ở 0 để không lấy phần dư bù lỗi của điểm khác.",
      "Với điểm âm có f = 0,4, C = 5, khoản phạt tăng thành bao nhiêu?",
      "Nhân y = −1 trước nên yf = −0,4. Thiếu 1,4, tiền phạt trong mục tiêu là 5 × 1,4 = 7, so với 3 khi y dương.",
      [
        "s6-b4"
      ]
    ],
    "dual": [
      "Lớp có 30 hồ sơ, mỗi hồ sơ 4 chỉ số. Muốn ghi riêng mức tham gia của mỗi hồ sơ cần bao nhiêu ô?",
      "Đặt một số α cho từng điều kiện của từng mẫu. Có 30 ô dù w chỉ có 4 tọa độ. Sau tối ưu, mẫu có α = 0 đóng góp vector 0, nên có thể bỏ khỏi tổng dự đoán.",
      "Nếu hai điểm giống hệt cùng nhãn chạm lề, phải giữ cả hai hệ số dương chứ?",
      "Với lề cứng, hai hạng giống nhau có thể gộp trọng số vào một hạng. Tổng và ràng buộc cân bằng vẫn giữ nguyên. Chạm lề là điều kiện cần nhưng có thể chưa đủ.",
      [
        "s6-b3",
        "s6-b5"
      ]
    ],
    "kernel": [
      "Trên trục số, hai điểm −2 và +2 cùng lớp, điểm 0 khác lớp. Một nhát cắt duy nhất tách nổi không?",
      "Dù đặt ngưỡng ở bên nào của 0, một điểm ngoài sẽ cùng phía với 0. Đổi tọa độ thành x² được 4, 4 và 0. Ngưỡng 2 đủ tách. Trong cách biểu diễn này tích của hai tọa độ mới bằng (xz)².",
      "Nếu hai điểm −2 và +2 cần nhãn đối lập thì sao?",
      "Bình phương xóa dấu, cả hai thành 4 nên mô hình chỉ nhìn x² không thể phân biệt. Có thể giữ thêm x, khi đó tích mới là xz + (xz)².",
      [
        "s6-b4"
      ]
    ]
  },
  "questions": {
    "6.1": [
      "Thử mốc 0 trước, rồi xét hai đầu. e⁰ = 1 cho p = 1/2. Với z hữu hạn, e⁻ᶻ luôn dương nên mẫu số lớn hơn 1 và hữu hạn. Dấu ngoặc tròn loại hai đầu mút.",
      "Máy in 1,000 khi z = 10. Có bác bỏ kết quả không?",
      "Giá trị thật khoảng 0,999955. Làm tròn ba chữ số đã che mất phần thiếu."
    ],
    "6.2": [
      "Nhãn chỉ có hai khả năng. Nếu y = 1, p = 0,8 thì phạt theo xác suất là −ln 0,8 ≈ 0,223. Bình phương sai khác cho 0,04, còn trị tuyệt đối cho 0,2.",
      "Với nhãn thật 0, nếu mô hình hạ p từ 0,8 xuống 0,2 thì tiền phạt thay đổi thế nào?",
      "Xác suất dành cho nhãn thật tăng từ 0,2 lên 0,8. Phạt giảm từ −ln(0,2) ≈ 1,609 còn −ln(0,8) ≈ 0,223."
    ],
    "6.3": [
      "Cố định dữ liệu và thay đổi trọng số. Dọc bất kỳ hướng v, độ cong là trung bình các số p(1−p)(xᵀv)². Bình phương không âm và 0 < p < 1, nên không hướng nào cong xuống.",
      "Nếu có một cột x toàn 0 thì có lồi nghiêm ngặt không?",
      "Không. Đi dọc trọng số của cột ấy không đổi dự đoán. Hàm có thể phẳng mà vẫn lồi."
    ],
    "6.4": [
      "Đọc i là dòng dữ liệu, j là cột đặc trưng. Tính chênh lệch trước. Với p = 0,999, y = 1, ta được −0,001. Nhân x = 2 cho −0,002.",
      "Nếu p = 0,9999 và x = −2 thì đóng góp của mẫu có y = 1 bằng bao nhiêu?",
      "Hiệu p − y bằng −0,0001. Nhân với −2 được +0,0002. Dấu dương do nhân hai số âm, độ lớn bằng một phần mười kết quả ở p = 0,999."
    ],
    "6.5": [
      "Giữ hai nhãn quan sát (1,0). Dự báo (0,8, 0,3) gán xác suất 0,8 cho nhãn đầu và 0,7 cho nhãn sau. Với các quan sát độc lập có điều kiện, hợp lý bằng 0,8 × 0,7 = 0,56.",
      "Bộ dự báo (0,9, 0,5) tốt hơn theo hợp lý không?",
      "Tích mới 0,9 × 0,5 = 0,45 nhỏ hơn. Cải thiện mẫu đầu chưa bù được mẫu sau."
    ],
    "6.6": [
      "Đọc hai đầu đoạn cần đo. Sách chỉ ghi margin và khóa chọn toàn dải. Slide 5.2 trang 19 đo từ mẫu gần nhất đến mặt quyết định. Với w = (3,4), độ dài là √(9+16) = 5. Một phía dài 1/5 = 0,2 và toàn dải 2/5 = 0,4.",
      "Nếu ‖w‖ = 8 sau chuẩn hóa, hai cách báo kết quả là gì?",
      "0,125 từ mặt giữa tới một mặt đỡ. Cộng hai nửa được 0,25 giữa hai mặt đỡ."
    ],
    "6.7": [
      "Kiểm tra mẫu có thực sự tham gia tổng tạo w hay không. Với α = (0, 2, 2), chỉ hai hạng sau còn lại. Vị trí hình học một mình có thể gây nhầm khi có điểm trùng.",
      "Mẫu có α = 0 nằm sát lề có đóng góp vào dự đoán không?",
      "Không. Dù tích kernel lớn, nhân với 0 vẫn cho 0."
    ],
    "6.8": [
      "So hai nghiệm ứng viên có (nửa chuẩn bình phương, tổng vi phạm) bằng (1,2) và (4,0). Chi phí là 1 + 2C và 4. Với C = 1, nghiệm đầu rẻ hơn.",
      "Nếu chỉ có hai ứng viên trong bảng và C = 2, chọn ứng viên nào?",
      "Ứng viên đầu tốn 1 + 2 × 2 = 5. Ứng viên sau tốn 4 vì không vi phạm. Chọn ứng viên sau dù chuẩn của nó lớn hơn."
    ],
    "6.9": [
      "Một mẫu tạo một bất đẳng thức về lề, mỗi bất đẳng thức có một hệ số α. Đếm số dòng trước khi tối ưu.",
      "12 dòng, 5 đặc trưng, 3 hệ số dương. Có bao nhiêu biến α?",
      "12 biến, 5 thành phần w trong không gian gốc và 3 điểm đỡ theo hệ số."
    ],
    "6.10": [
      "Từ quyết định là “bắt buộc”. Chỉ cần một ví dụ tính được tích mà không dựng các tọa độ mới. Với K(x,z) = (xz+1)² ta nhân, cộng rồi bình phương trực tiếp.",
      "Với x = 2 và z = 3, kiểm tra bằng cách khai triển.",
      "(6+1)² = 49. Khai triển thành 2²×3² + 2×2×3 + 1 cũng được 36+12+1 = 49."
    ],
    "6.11": [
      "Tách ba bước. z = 0 là điểm thô, σ(0) = 0,5 là xác suất, áp dụng quy tắc ≥ 0,5 mới ra nhãn 1.",
      "Dời ngưỡng lên 0,6 có làm σ(0) đổi không?",
      "Không. Xác suất vẫn là 0,5 nhưng nhãn chuyển sang 0."
    ],
    "6.12": [
      "Thay lần lượt y = 1 và y = 0. Hai hệ số y và 1−y đóng vai trò công tắc để chỉ giữ log của xác suất dành cho nhãn thật.",
      "Khi p = 0,5, nhãn nào bị phạt nặng hơn?",
      "Cả hai nhận −ln 0,5 ≈ 0,693 vì 1−0,5 cũng là 0,5."
    ],
    "6.13": [
      "Xét phần đóng góp trước khi nhân tốc độ học. Với x = 3 và p = 0,99, nhãn 1 cho −0,03 còn nhãn 0 cho +2,97. Cùng xa biên vẫn có hai kết quả rất khác.",
      "Ngoài dự đoán sát nhãn, còn cách nào để tích bằng 0?",
      "Riêng tọa độ có x = 0 thì tích luôn bằng 0, dù p sai xa."
    ],
    "6.14": [
      "Viết hai mẫu với chênh lệch 0,7 và −0,4. Cột j toàn 0 nên trung bình (0,7 × 0 − 0,4 × 0)/2 = 0. Đổi wⱼ không làm điểm nào đổi.",
      "Nếu thêm khoản phạt λwⱼ²/2 thì sao?",
      "Đạo hàm thêm λwⱼ. Với λ = 0,1 và wⱼ = 2, gradient tổng là 0,2."
    ],
    "6.15": [
      "Phân biệt bình phương theo p với bình phương sau khi thay p bằng sigmoid của z. Khi y = 1 và p lần lượt 0,01 rồi 0,1, đạo hàm 2(p−1)p(1−p) giảm từ −0,0196 xuống −0,162 khi z tăng. Đạo hàm của hàm lồi không thể giảm như vậy.",
      "Với BCE, cũng tại hai điểm này, đạo hàm đổi ra sao?",
      "p−1 tăng từ −0,99 lên −0,9. Ngay cả khi dự báo sai rất tự tin, tín hiệu sửa vẫn lớn."
    ],
    "6.16": [
      "Trong các nghiệm đã tách đúng và đạt mức ±1, chuẩn 2 cho dải rộng 1, chuẩn 4 cho dải rộng 0,5. Nửa bình phương chuẩn là 2 và 8. Chọn giá trị nhỏ hơn mở rộng dải.",
      "Bỏ ràng buộc rồi chọn w = 0 có được không?",
      "Mục tiêu bằng 0 nhưng hàm chỉ còn b cố định nên không phân biệt được hai lớp."
    ],
    "6.17": [
      "Viết tích αᵢ(yᵢfᵢ−1+ξᵢ) = 0. Đúng phía, ngoài hẳn lề nghĩa là yf > 1, ξ tối thiểu bằng 0. Thừa số trong ngoặc dương, nên α buộc bằng 0.",
      "Nếu yf = 1 và ξ = 0?",
      "Tích trở thành α × 0. Chỉ riêng phương trình này chưa xác định được α."
    ],
    "6.18": [
      "C nhân tổng phần thiếu. Nếu tổng bằng 0,3 thì C = 2 tạo chi phí 0,6, C = 20 tạo chi phí 6 cho cùng một bộ tham số.",
      "Nếu giữ nguyên w, b và chỉ đổi C, nhãn dự đoán lập tức đổi không?",
      "Không. C tác động khi giải lại bài toán tối ưu, còn dấu của f hiện tại giữ nguyên."
    ],
    "6.19": [
      "Sai dấu nghiêm ngặt nghĩa là yf < 0. Chuyển vế yf ≥ 1−ξ được ξ ≥ 1−yf. Trừ một số âm là cộng thêm, nên vượt 1.",
      "Nếu yf = 0 thì sao?",
      "Điểm nằm đúng trên biên và cần ξ tối thiểu bằng 1. Đề loại trường hợp hòa này."
    ],
    "6.20": [
      "Công thức dự đoán dùng các tích giữa mẫu huấn luyện và điểm mới. Kernel thay mỗi tích trong không gian biến đổi bằng một phép tính từ dữ liệu gốc.",
      "K(x,z) = xz + (xz)² ứng với hai đặc trưng nào?",
      "Vector (x,x²) nhân vô hướng với (z,z²) cho xz + x²z². Cách tính trực tiếp cho cùng kết quả."
    ]
  },
  "notes": {
    "6.6": {
      "A": "Với chuẩn 5, A cho 5. Đây là độ tăng điểm số mỗi đơn vị đi vuông góc.",
      "B": "Đoạn B trên thước là 1 khi chuẩn bằng 1. Đây chính là cách dùng từ margin ở slide 5.2 trang 19.",
      "C": "Kiểm tra ngược bằng cách nhân 0,4 với 5. Điểm số tăng 2, vừa đủ từ −1 đến +1.",
      "D": "3² + 4² = 25. Chia đôi được 12,5 là số cần tối thiểu hóa khi huấn luyện."
    },
    "6.1": {
      "A": "Đây là miền giá trị của hàm kích hoạt **ReLU** ($\\max(0, z)$) hoặc các đại lượng không âm không bị chặn trên. Sigmoid luôn bị chặn trên nghiêm ngặt bởi $1$.",
      "B": "Đây là miền giá trị của hàm kích hoạt **$\\tanh(z) = \\frac{e^z - e^{-z}}{e^z + e^{-z}}$** (nhận cả giá trị âm). Sigmoid luôn dương nên không có phần âm.",
      "D": "Xác suất nói chung có thể là 0 hoặc 1. Riêng biểu thức sigmoid muốn bằng 1 cần e⁻ᶻ = 0, điều không xảy ra tại z hữu hạn."
    },
    "6.2": {
      "A": "Với nhãn 1, so p = 0,8 và p = 0,01. Bình phương lỗi tăng từ 0,04 lên 0,9801. Âm log xác suất đúng tăng từ 0,223 lên 4,605. Hình phạt cho dự đoán sai rất tự tin khác hẳn nhau.",
      "C": "Có dạng $\\max(0, 1 - y_i f(x_i))$ với nhãn $y_i \\in \\{-1, +1\\}$, là hàm mất mát đặc trưng của **Soft-margin SVM**.",
      "D": "MAE lấy trung bình độ lệch tuyệt đối. Khi y = 1, giảm p từ 0,2 xuống 0,1 làm phần phạt tăng 0,1. Với BCE, phần phạt tăng ln 2 ≈ 0,693 do xác suất đúng giảm một nửa."
    },
    "6.3": {
      "C": "BCE dùng logarit ($-\\ln p$), còn MSE dùng bình phương $(y - p)^2$. Hai hàm có đồ thị, đạo hàm và tính chất lồi hoàn toàn khác nhau.",
      "D": "Cross-Entropy dùng cho **cả phân loại nhị phân** (Binary Cross-Entropy) **lẫn đa lớp** (Categorical Cross-Entropy với Softmax).",
      "A": "Trong hồi quy tuyến tính bình phương, phương trình đạo hàm bằng 0 là hệ tuyến tính. Ở đây w còn nằm trong số mũ của sigmoid, nên tính lồi không cho sẵn một công thức nghiệm."
    },
    "6.4": {
      "D": "Giữ x = 1, y = 1 và cho p = 0,999. Đóng góp cho hệ số là −0,001. Số 1 ở đây là nhãn thật, không phải giá trị đạo hàm.",
      "A": "Nếu x dương và p gần 0 khi y = 1 thì p−y mới gần −1. Đề cho p gần 1 nên hệ số này rất nhỏ.",
      "B": "Dấu còn phụ thuộc x. Chẳng hạn x = −2 cho đóng góp dương 0,002 trước khi chia N, nhưng độ lớn vẫn gần 0."
    },
    "6.5": {
      "D": "Ở hai dự báo trong ví dụ, cùng dùng một trọng số và một hệ số chặn vẫn có thể đạt hai tích xác suất khác nhau. Đếm số hệ số sẽ không chọn được giữa chúng.",
      "A": "Trong bài khớp đường, có thể đo độ lệch từ điểm quan sát tới dự đoán. Với nhãn 0 hay 1, MLE hỏi xác suất nào được gán cho chính nhãn quan sát.",
      "C": "Hai bộ phân lớp có thể đặt cùng vạch z = 0 nhưng cho xác suất 0,6 và 0,9 ở một mẫu dương. MLE phân biệt hai mức tin cậy đó."
    },
    "6.7": {
      "B": "Siêu phẳng quyết định là mặt $w^T x + b = 0$ ở chính giữa. Trong Hard-margin không có bất kỳ điểm nào nằm trên mặt $0$ này. Các support vectors nằm trên hai **siêu phẳng đỡ** $w^T x + b = \\pm 1$.",
      "A": "Trong bài lề cứng tách được hoàn toàn, vẫn có điểm đỡ dù không hề có mẫu bị phân sai.",
      "D": "Khi chuẩn là 0,5, một điểm chạm mặt đỡ cách mặt giữa 2. Nó vẫn có thể có α dương dù khoảng cách vượt 1."
    },
    "6.8": {
      "A": "Thử hạ C xuống 0,1. Tổng vi phạm 2 chỉ tốn 0,2. Lúc ấy nghiệm có chuẩn nhỏ có thể thắng dù còn vi phạm.",
      "D": "Giữ độ vi phạm ξ = 0,3. Nâng C từ 1 lên 10 làm phần phạt tăng từ 0,3 lên 3. Vì thế mô hình có thể nhạy hơn với mẫu nhiễu.",
      "C": "Nếu cả hai giá trị C đều đủ lớn để cho cùng nghiệm lề cứng, số mẫu có α dương có thể giữ nguyên."
    },
    "6.9": {
      "A": "Số chiều đặc trưng $d$ là số biến của vector trọng số $w$ trong **Bài toán Gốc (Primal)**, không phải bài toán Đối ngẫu.",
      "D": "Trước khi giải bài toán đối ngẫu, ta **chưa biết** điểm nào sẽ là support vector ($\\alpha_i > 0$) và điểm nào có $\\alpha_i = 0$. Ta vẫn phải đặt đủ $N$ biến $\\alpha_i$ để giải tối ưu, rồi *sau khi giải xong* mới lọc ra các support vectors.",
      "C": "Hai là số nhãn. Có 100 dòng thuộc hai nhãn vẫn cần 100 bất đẳng thức mức mẫu trước khi giải đối ngẫu."
    },
    "6.11": {
      "A": "Thử z = −2. Điểm thô âm nhưng xác suất 1/(1 + e²) ≈ 0,119 vẫn dương. Đổi sang z = 2 cho khoảng 0,881, vẫn dưới 1.",
      "C": "Với hai đầu vào, điểm x₁ + x₂ − 4 bằng 0 dọc đường x₁ + x₂ = 4. Tại mọi điểm trên đường này, sigmoid trả 0,5. Đổi ngưỡng sẽ chọn một đường mức khác.",
      "D": "Khoảng cách hình học tới đường biên là $\\frac{|w^T x + b|}{\\|w\\|_2}$, không phải $\\sigma(z)$."
    },
    "6.12": {
      "B": "Thử y = 1 và p = 0,5. Bình phương cho (1 − 0,5)² = 0,25. BCE cho −ln(0,5) ≈ 0,693. Hai hàm cùng phạt dự báo lệch đích, nhưng mức phạt khác nhau.",
      "C": "Đây là độ lệch tuyệt đối. Thử y = 1 và p = 0,5. Độ lệch là 0,5 còn BCE bằng −ln 0,5 ≈ 0,693. Hai số không trùng.",
      "D": "Biểu thức phạt lề dùng nhãn ±1 và điểm số có dấu. Thay thẳng y = 0 vào max(0,1−yp) sẽ luôn cho 1, trong khi BCE phải phân biệt p = 0,1 với p = 0,9."
    },
    "6.13": {
      "A": "Sai tự tin làm |p−y| gần 1. Còn phải nhân với x. Nếu x = 0,001 thì độ lớn đóng góp cho trọng số này chỉ cỡ 0,001.",
      "B": "Xa biên có thể là p gần 0 hoặc gần 1. Với y = 1, cùng x = 3, hai phía lần lượt cho đóng góp gần −3 và gần 0. Khoảng cách chưa cho biết phía nào đúng.",
      "D": "Đặt η bằng 0 giữ nguyên trọng số vì bước sửa bằng 0. Đạo hàm của mất mát tại điểm hiện tại vẫn là (p−y)x, có thể khác 0."
    },
    "6.14": {
      "B": "Với p = 0,999 và y = 0, nhân 0,999 với xⱼ = 0 vẫn bằng 0. Mọi số hạng đều như vậy, nên chia tổng cho số mẫu dương cũng được 0.",
      "C": "Nếu gộp bias vào bảng dữ liệu thì cột tương ứng phải luôn bằng 1 để đóng góp b × 1 = b. Một cột toàn 0 chỉ cho wⱼ × 0 = 0.",
      "D": "Thứ nhất, $z_i = \\sum_{k} w_k x_{ik} + b$ vẫn còn các cột đặc trưng khác ($k \\ne j$) và bias $b$. Thứ hai, ngay cả khi $z_i = 0$ thì $\\sigma(0) = \\mathbf{0{,}5}$ chứ không phải $0$."
    },
    "6.15": {
      "A": "Bình phương một số thực luôn không âm. Chẳng hạn (0,1 − 1)² = 0,81. Tính không âm không quyết định độ cong khi thay xác suất bằng sigmoid của điểm tuyến tính.",
      "C": "Giữ y cố định. Đạo hàm theo p của (p−y)² là 2(p−y). Nhân thêm p(1−p) khi đi qua sigmoid vẫn cho số hữu hạn tại mọi z hữu hạn.",
      "D": "Lá cây hồi quy có hai giá 1 và 3 tỷ, dự báo trung bình 2 tỷ. Tính được MSE = (1² + 1²)/2 = 1 ngay cả với mô hình cây."
    },
    "6.16": {
      "A": "Hai nghiệm cùng chuẩn 5 có cùng mục tiêu 25/2. Đếm số mẫu chạm lề không xuất hiện trong phép tính này.",
      "B": "Giữ w cố định rồi thay b. Đường giữa dịch chuyển, bề rộng 2/‖w‖ vẫn thế. Cần kiểm tra lại các ràng buộc sau khi dịch.",
      "D": "Việc đảm bảo mọi điểm phân loại đúng là nhiệm vụ của **các điều kiện ràng buộc** $y_i(w^T x_i + b) \\ge 1$, không phải của hàm mục tiêu $\\frac{1}{2}\\|w\\|_2^2$ (nếu không có ràng buộc thì $\\min \\frac{1}{2}\\|w\\|_2^2$ sẽ cho ngay $w = 0$)."
    },
    "6.17": {
      "B": "Lấy yf = 0,6. Biến bù nhỏ nhất là 0,4. Ở nghiệm lề mềm chuẩn, (C−α)ξ = 0. Vì 0,4 khác 0 nên α = C khi C dương.",
      "C": "Nếu yf = −0,2 thì cần ξ ít nhất 1,2. Tích (C−α)ξ phải bằng 0 nên α = C trong bài toán lề mềm chuẩn với C dương.",
      "A": "Một điểm tham gia tổng với trọng số α dương không thể đồng thời có α bằng 0. Điểm chỉ chạm lề chưa chắc đã tham gia, như khi hai mẫu trùng nhau."
    },
    "6.18": {
      "A": "Cho mỗi mẫu hai tọa độ và dùng kernel tuyến tính. Đổi C từ 1 lên 10 vẫn có đúng hai tọa độ. C chỉ làm đắt hơn một đơn vị vi phạm lề.",
      "C": "η điều chỉnh độ dài một bước tìm nghiệm. C thì nằm ngay trong bài toán cần giải. Dù dùng bộ giải không có bước học η, lề mềm vẫn cần tham số phạt C.",
      "D": "Vẫn so điểm f(x) với 0 để chọn lớp. Đổi C có thể làm đường học được dịch chuyển vì w và b thay đổi, nhưng quy tắc so dấu giữ nguyên."
    },
    "6.19": {
      "A": "Thay ξ = 0 vào yf ≥ 1−ξ. Điều kiện trở thành yf ≥ 1, nằm trên mặt đỡ đúng lớp hoặc xa hơn về phía đúng.",
      "B": "Thử ξ nhỏ nhất bằng 0,6. Khi đó yf = 1 − 0,6 = 0,4 vẫn dương. Mẫu đã lọt vào dải lề nhưng chưa vượt qua đường quyết định.",
      "D": "Nếu thay ξ = −0,2 thì vế phải 1−ξ lên tới 1,2. Điều kiện còn chặt hơn trước. Biến bù chỉ được nhận giá trị từ 0 trở lên."
    },
    "6.20": {
      "A": "Ma trận Gram Kernel vẫn có kích thước $N \\times N$ trên toàn bộ $N$ mẫu huấn luyện.",
      "B": "Đọc lướt rất dễ nhầm B với C. Điểm sai của B là phủ nhận vai trò của không gian đặc trưng (\"không cần ánh xạ đặc trưng\"). Thực chất Kernel trick *vẫn dựa trên ánh xạ ngầm* $\\phi$ lên không gian đặc trưng (chỉ là *không cần tính tường minh* $\\phi$ mà thôi).",
      "D": "Kernel thay cách so hai đầu vào. Chọn RBF có γ lớn và mức phạt C lớn có thể làm biên bám sát cả nhiễu."
    },
    "6.10": {
      "A": "Viết ánh xạ ra giấy giúp kiểm tra ý nghĩa tích. Khi tính bằng máy, chỉ cần thay số vào công thức K. Từ “bắt buộc” làm phát biểu sai."
    }
  },
  "viva": {
    "sigmoid": [
      "Ngưỡng từ 0,5 lên 0,8 thì đường biên có xoay không?",
      "Giữ w và b cố định, biên thỏa wᵀx+b = ln(τ/(1−τ)). Vế phải đổi từ 0 lên ln 4 ≈ 1,386. Với w khác 0, hai mặt song song. Nếu máy tính làm tròn sigmoid thành 1 thì điều đó vẫn không thay đổi miền giá trị toán học."
    ],
    "bce": [
      "Hai máy đều đoán đúng một ca dương, lần lượt cho 0,99 và 0,52. Máy nào chịu phạt ít hơn?",
      "Ngưỡng 0,5 cho hai nhãn đúng. BCE của ca dương là −ln p, xấp xỉ 0,010 và 0,654. Máy thứ nhất dành nhiều xác suất hơn cho kết quả thật. Để so cả hai mô hình phải xét thêm các mẫu còn lại."
    ],
    "hard": [
      "Cùng có thể vẽ đường thẳng, vậy Logistic và SVM học khác nhau ở đâu?",
      "Logistic điều chỉnh xác suất nhằm giảm log-loss. SVM lề cứng tìm dải phân tách rộng khi tách được. Một điểm đi xa hơn về phía đúng vẫn thay đổi log-loss, trong khi hinge loss đã về 0 từ mức yf = 1."
    ],
    "soft": [
      "Nếu phần bù tối thiểu bằng 0,6 thì mẫu có sai lớp không?",
      "Vì 1 − yf = 0,6 nên yf = 0,4 dương. Nhãn đúng nhưng chưa đạt lề. Với C = 10, riêng phần phạt là 6. Phải có yf âm mới sai phía một cách nghiêm ngặt."
    ],
    "dual": [
      "Biết một điểm nằm đúng mặt đỡ đã đủ biết α dương chưa?",
      "Chưa đủ trong trường hợp suy biến. Hai mẫu trùng có thể chia nhau một tổng hệ số cố định. Một mẫu có thể nhận 0 mà vẫn nằm trên mặt đỡ. Chiều chắc chắn trong lề cứng là α dương kéo theo chạm lề."
    ],
    "kernel": [
      "RBF có bắt buộc dùng đúng StandardScaler không?",
      "Không. RBF phụ thuộc khoảng cách. Chênh 1.000 đồng đóng góp một triệu vào khoảng cách bình phương, còn chênh 2 tuổi chỉ góp 4. Cần chọn thang đo có ý nghĩa. Nếu chuẩn hóa, chỉ học thang từ phần huấn luyện."
    ]
  },
  "python": {
    "s6-b2": "Tự cài Logistic trên Iris bằng NumPy và Matplotlib, không dùng scikit-learn. Chuẩn hóa X, tính sigmoid và BCE ổn định bằng logaddexp, dùng X.T để gom gradient, rồi so ba tốc độ học trong 200 epoch.",
    "s6-b4": "`StandardScaler` học mốc từ phần học. So hai dòng Linear với C bằng 0,1 và 1. Số điểm đỡ đổi từ 54 thành 34 trong kết quả mẫu dù điểm kiểm tra bằng nhau. Khi đọc các dòng RBF, giữ C cố định trước khi so γ."
  },
  "checks": {
    "6.4": [
      "Giữ nhãn 1, xác suất 0,999",
      [
        "x",
        "p − y",
        "(p − y)x"
      ],
      [
        [
          2,
          "−0,001",
          "−0,002"
        ],
        [
          0,
          "−0,001",
          0
        ],
        [
          "−2",
          "−0,001",
          "+0,002"
        ]
      ],
      "Dấu có thể đổi theo x. Với x cố định, khi p tiến về 1, độ lớn của đóng góp tiến về 0."
    ],
    "6.13": [
      "Giữ x = 3 và p = 0,99",
      [
        "Nhãn",
        "p − y",
        "Đóng góp"
      ],
      [
        [
          1,
          "−0,01",
          "−0,03"
        ],
        [
          0,
          "0,99",
          "2,97"
        ]
      ],
      "Hai dòng có cùng điểm số nên cùng khoảng cách đến biên. Khi đổi nhãn, thừa số p − y đổi hẳn. Khoảng cách chưa đủ để trả lời."
    ],
    "6.19": [
      "Qua đường quyết định ở đâu?",
      [
        "yf",
        "ξ nhỏ nhất",
        "Vị trí"
      ],
      [
        [
          "1,3",
          "0",
          "Đạt lề"
        ],
        [
          "0,4",
          "0,6",
          "Đúng, thiếu lề"
        ],
        [
          0,
          1,
          "Trên biên"
        ],
        [
          "−0,2",
          "1,2",
          "Sai phía"
        ]
      ],
      "Đi từ trên xuống. Lúc ξ bằng 1, điểm mới đến đường quyết định. Để thực sự sang phía sai, ξ phải vượt 1. Ở hàng đầu, dù 1−1,3 âm, ξ vẫn phải từ 0 trở lên."
    ],
    "6.3": [
      "Nhìn độ cong trên một trục",
      [
        "p",
        "1−p",
        "p(1−p)"
      ],
      [
        [
          "0,1",
          "0,9",
          "0,09"
        ],
        [
          "0,5",
          "0,5",
          "0,25"
        ],
        [
          "0,9",
          "0,1",
          "0,09"
        ]
      ],
      "Với một đầu vào bằng 1 và giữ b cố định, đạo hàm BCE theo w là p−y. Đạo hàm thêm một lần được p(1−p). Độ dốc tăng dần vì số này dương. Với đầu vào khác, ta nhân thêm bình phương nên dấu không đổi, trừ khi tích về 0."
    ],
    "6.5": [
      "Chọn đúng xác suất cho từng nhãn",
      [
        "Mẫu",
        "y",
        "p cho lớp 1",
        "Cho nhãn thật"
      ],
      [
        [
          1,
          1,
          "0,8",
          "0,8"
        ],
        [
          2,
          0,
          "0,3",
          "1−0,3 = 0,7"
        ]
      ],
      "Nhìn cột y trước. Ở hàng 2, kết quả thật là 0 nên phải lấy phần bù của p. Nhân cột cuối được 0,56. Lấy âm log tích cho đúng tổng hai khoản phạt BCE trước khi chia cho 2."
    ],
    "6.8": [
      "Đổi C khi so cùng hai nghiệm",
      [
        "C",
        "1 + 2C",
        "4 + 0C",
        "Chọn"
      ],
      [
        [
          "0,1",
          "1,2",
          4,
          "Đầu"
        ],
        [
          1,
          3,
          4,
          "Đầu"
        ],
        [
          "1,5",
          4,
          4,
          "Hòa"
        ],
        [
          3,
          7,
          4,
          "Sau"
        ]
      ],
      "Cột thứ hai phạt thêm 2 cho mỗi đơn vị tăng của C. Cột thứ ba đứng yên vì không có vi phạm. Điểm hòa tìm được từ 1 + 2C = 4. Đây là so sánh giữa hai ứng viên, nghiệm tối ưu còn phụ thuộc toàn bộ tập khả thi."
    ],
    "6.2": [
      "Một dự báo, hai khả năng của nhãn thật",
      [
        "Nhãn",
        "Xác suất dành cho nhãn",
        "Phạt theo log",
        "Bình phương"
      ],
      [
        [
          1,
          "0,8",
          "0,223",
          "0,04"
        ],
        [
          0,
          "0,2",
          "1,609",
          "0,64"
        ]
      ],
      "Giữ p = 0,8 cho lớp 1. Hai cột cuối chấm cùng một dự báo bằng hai công thức khác nhau. Chỉ cột phạt theo log dùng âm logarit xác suất của nhãn quan sát."
    ]
  },
  "solutions": {
    "6.1": {
      "reason": "Sigmoid lấy 1 chia cho 1 + e⁻ᶻ. Với mọi z hữu hạn, phần mũ là số dương hữu hạn. Mẫu số luôn lớn hơn 1 nên thương nhỏ hơn 1. Tử số dương và mẫu hữu hạn nên thương cũng lớn hơn 0.",
      "work": "Thử z = −ln 3, 0 và ln 3. Phần mũ tương ứng là 3, 1 và 1/3. Kết quả là 1/4, 1/2 và 3/4. Muốn nhận bất kỳ p nằm giữa 0 và 1, chọn z = ln(p/(1 − p)). Cả tử và mẫu trong log đều dương nên z hữu hạn.",
      "cases": {
        "A": "ReLU có thể cho 0 khi đầu vào âm và cho 3 khi đầu vào là 3. Sigmoid không thể cho cả hai giá trị ấy. Hàm chỉnh lưu ReLU lấy giá trị lớn hơn giữa 0 và z. Đó mới là phép biến đổi có miền A.",
        "B": "Hàm tanh có thể nhận số âm. Với sigmoid, kể cả z = −100 thì mẫu số chỉ rất lớn, thương vẫn dương về mặt toán học. Muốn có khoảng B, dùng $2\\sigma(2z)-1$, tức tanh. Tại z = 0 nó trả 0, trong khi sigmoid trả 1/2.",
        "C": "Ngoặc tròn ở hai đầu có ý nghĩa. Cho z giảm mãi, kết quả tiến sát 0. Cho z tăng mãi, nó tiến sát 1. Cả hai chỉ là giới hạn. Chọn thử số khó hơn là 0,02. Lấy z bằng ln(1/49), ta được 1/(1+49). Không có chỗ trống nào bên trong khoảng.",
        "D": "Đây là khoảng cho xác suất nói chung. Để sigmoid đúng bằng 1 thì e⁻ᶻ phải bằng 0. Số hiển thị 1 do làm tròn không thỏa điều kiện toán học này. Nếu cần xuất đúng 0 và 1, một bước so ngưỡng sau sigmoid có thể trả hai nhãn đó. Đề chỉ hỏi hàm trước bước so."
      },
      "cues": {
        "A": "Sigmoid bị chặn phía trên. Mẫu số 1 + e⁻ᶻ lớn hơn 1 nên kết quả không thể tăng tùy ý khi z tăng.",
        "B": "Kể cả khi z âm, tử và mẫu của sigmoid đều dương. Đầu ra có thể rất nhỏ nhưng không thể âm.",
        "D": "Ngoặc vuông cho phép lấy đúng 0 và 1. Với z hữu hạn, e⁻ᶻ vẫn dương và hữu hạn, nên cả hai đầu mút đều chỉ là giới hạn."
      },
      "tutorial": {
        "lead": "Từ khóa là **miền giá trị chính xác**. Tìm tất cả đầu ra có thể đạt, kể cả việc có lấy được hai mốc 0 và 1 hay không. Ký hiệu $\\sigma$ đọc là sigma, còn z là điểm đưa vào.",
        "eq": "$$\\sigma(z)=1/(1+e^{-z})$$",
        "why": "Muốn bằng 0 thì một phân số có mẫu hữu hạn phải có tử bằng 0. Ở đây tử luôn là 1. Muốn bằng 1 thì mẫu phải là 1, tức hàm mũ phải nhận giá trị 0.",
        "question": "Có khoảng nào khác cũng chứa mọi kết quả không?",
        "reply": "Có. Chẳng hạn [0,1] chứa mọi kết quả, nhưng chứa thừa hai đầu mút. Em chọn C vì đề hỏi tập chính xác. Nếu chỉ hỏi một chặn trên và dưới, bất đẳng thức không nghiêm vẫn đúng.",
        "more": "Máy in 1 ở z = 1000 thì có mâu thuẫn không?",
        "answer": "Không. Máy có thể làm tròn số mũ rất nhỏ về 0 hoặc làm tròn tổng 1 cộng số rất nhỏ về 1. Trong số thực, số mũ vẫn dương.",
        "pic": "scores"
      }
    },
    "6.2": {
      "reason": "Hồi quy logistic nhị phân cho p là xác suất của nhãn 1. Cách chấm thông dụng lấy âm logarit của **xác suất dành cho nhãn thật**. Trung bình khoản phạt này trên các mẫu chính là binary cross-entropy (BCE).",
      "work": "Giữ p = 0,8. Nếu thực tế là 1, mô hình dành 80% cho kết quả đúng, phạt −ln(0,8) ≈ 0,223. Nếu thực tế là 0, mô hình chỉ dành 20% cho kết quả đúng, phạt −ln(0,2) ≈ 1,609. Tự tin nhầm bị phạt nhiều hơn.",
      "cases": {
        "A": "Thử y = 1 và p = 0,01. Bình phương sai số là 0,99² = 0,9801 còn −ln(0,01) ≈ 4,605. Khi p giảm tiếp về 0, chỉ khoản phạt log tăng không giới hạn. MSE là trung bình bình phương sai số. Nó cũng dùng được để đánh giá dự báo xác suất, nhưng ghép vào sigmoid còn nhân đạo hàm với $2p(1-p)$.",
        "B": "Nhân các xác suất của nhãn thật để đo mức phù hợp chung. Log biến tích thành tổng, dấu âm biến mục tiêu cực đại thành cực tiểu. Đó là lý do dùng BCE khi học theo hợp lý cực đại. Với p bằng 0,8 và y bằng 1, đạo hàm theo điểm là −0,2. Dù nhãn đã đúng, mô hình vẫn có tín hiệu để điều chỉnh.",
        "C": "Với nhãn +1, cả hai điểm số 1 và 2 đều đã đạt lề 1 nên hinge loss bằng 0. Qua sigmoid, chúng cho xác suất lần lượt khoảng 0,73 và 0,88, nên BCE vẫn phân biệt được hai dự báo. Hinge chấm mức thiếu so với lề bằng $\\max(0,1-tz)$ cho nhãn t bằng ±1. Đầu vào z là điểm có dấu.",
        "D": "MAE lấy trung bình trị tuyệt đối. Với nhãn 1, hạ p từ 0,9 xuống 0,8 làm MAE tăng 0,1 và BCE tăng ln(0,9/0,8) ≈ 0,118. Nếu hạ từ 0,2 xuống 0,1, MAE vẫn tăng 0,1 còn BCE tăng ln 2 ≈ 0,693. Chọn MAE khi muốn đo độ lệch tuyệt đối."
      },
      "cues": {
        "A": "Bình phương sai số vẫn đo được chênh lệch giữa xác suất và nhãn. Đề hỏi hàm thường dùng khi học xác suất từ nhãn nhị phân theo hợp lý cực đại.",
        "C": "Hinge loss dùng điểm có dấu và yêu cầu về lề. Logistic regression cần chấm xác suất mà mô hình dành cho nhãn thật.",
        "D": "Một dự báo xác suất sát 0 có thể chỉ lệch thêm 0,1 nhưng làm xác suất của nhãn thật giảm một nửa. Hãy xem cách chấm nào phân biệt được hai tình huống."
      },
      "tutorial": {
        "lead": "Đề hỏi cách chấm **thường dùng** trong Logistic nhị phân. Một cách chấm tính được bằng số chưa chắc là cách học theo xác suất. Gọi p là xác suất lớp 1 và y là nhãn đã quan sát.",
        "eq": "$$q=p^y(1-p)^{1-y},\\quad\\ell=-\\ln q$$",
        "why": "Thay y bằng 1, thừa số sau có mũ 0 nên bằng 1. Thay y bằng 0 thì chỉ còn 1 − p. Trên các mẫu độc lập có điều kiện, nhân các q là tính xác suất của cả dãy kết quả.",
        "question": "Dùng MSE vẫn tính được số, tại sao chọn B?",
        "reply": "Em muốn tìm tham số khiến dãy nhãn quan sát có xác suất lớn. Log biến tích xác suất thành tổng. Đổi dấu để cần giảm tổng rồi lấy trung bình, em thu đúng BCE.",
        "more": "Nếu chỉ được biết nhãn dự báo thì có tính lại được BCE?",
        "answer": "Em cần xác suất. Cùng báo 1 có thể do p bằng 0,51 hoặc 0,99. Khi y bằng 1, hai mức phạt là 0,673 và 0,010.",
        "pic": "loss80"
      }
    },
    "6.3": {
      "reason": "Lồi nghĩa là khi đi dọc một hướng trong không gian tham số, độ dốc không giảm. Với điểm tuyến tính z, xác suất p = sigmoid(z) và mất mát BCE, đạo hàm theo z là p − y. Khi z tăng thì p tăng còn nhãn y cố định, nên độ dốc này tăng.",
      "work": "Với một mẫu có x = 2, z = 2w + b. Khi w tăng một lượng nhỏ, z tăng gấp đôi lượng ấy nên đạo hàm theo w là 2(p − y). Vì đạo hàm của sigmoid theo z là p(1 − p), lấy đạo hàm theo w thêm lần nữa được 2 × 2p(1 − p) = 4p(1 − p). Biểu thức không âm vì 0 < p < 1. Với nhiều cột, thay 2 bằng mức thay đổi của z theo hướng đang xét. Bình phương mức ấy vẫn không âm. Lấy trung bình trên các mẫu giữ nguyên dấu.",
      "cases": {
        "A": "Lồi giúp loại bỏ cực tiểu cục bộ kém hơn, nhưng phương trình p phụ thuộc vào hàm mũ của tham số. Thường vẫn phải lặp để tìm nghiệm. Chỉ có b và hai lớp xuất hiện với tỉ lệ 3 đối 1 là trường hợp đặc biệt có thể giải b = ln 3. Từ “luôn” trong A đòi hỏi nhiều hơn trường hợp này.",
        "B": "Có thể xuất hiện đoạn phẳng. Nếu một cột luôn bằng 0, thay trọng số cột đó không làm z đổi. Độ cong bằng 0 vẫn phù hợp với tính lồi. Nếu các cột độc lập tuyến tính thì mọi hướng khác 0 làm ít nhất một điểm thay đổi. Khi đó độ cong dương theo mọi hướng khác 0 ở tham số hữu hạn.",
        "C": "Với y = 1 và p = 0,5, BCE bằng 0,693 còn bình phương bằng 0,25. Đạo hàm theo z của bình phương còn có thêm thừa số 2p(1 − p). Cho p giảm từ 0,1 về 0,01 với y bằng 1. BCE tăng thêm ln 10, còn bình phương chỉ tăng từ 0,81 lên 0,9801.",
        "D": "Chỉ hai nhãn 0 và 1 đã đủ viết hai khoản phạt −ln(1 − p) và −ln p. Bài này chính là trường hợp nhị phân. Với nhiều lớp loại trừ nhau, người ta thường dùng softmax để cho ra nhiều xác suất có tổng 1 rồi tính entropy chéo. Đó là phiên bản khác của cùng nguyên tắc."
      },
      "cues": {
        "A": "Tính lồi giúp biết một cực tiểu cục bộ là cực tiểu toàn cục. Nó không cho sẵn công thức tính các trọng số chỉ trong một bước.",
        "C": "Cho nhãn 1 và xác suất gần 0. Lỗi bình phương gần 1, trong khi âm log xác suất có thể lớn tùy ý. Hai cách phạt khác nhau.",
        "D": "Chỉ với hai nhãn 0 và 1 ta đã dùng được cross-entropy. Hai xác suất cần thiết là p và 1 − p."
      },
      "tutorial": {
        "lead": "Xác định biến đang thay đổi. Mẫu và nhãn được giữ cố định. Ta thay các trọng số của điểm tuyến tính, qua sigmoid để được p, rồi tính BCE. Hỏi về độ cong theo **tham số**.",
        "eq": "$$\\ell=-y\\ln p-(1-y)\\ln(1-p)$$",
        "why": "Đạo hàm theo p bằng $(p-y)/(p(1-p))$. Nhân với $dp/dz=p(1-p)$ còn $p-y$. Đạo hàm thêm theo z cho $p(1-p)$. Dấu không âm của độ cong phải được giữ khi đổi từ z sang trọng số.",
        "question": "Lồi có đồng nghĩa tìm được trọng số hữu hạn tốt nhất không?",
        "reply": "Em thử hai điểm x bằng −1 và 1, nhãn lần lượt 0 và 1, b bằng 0. Với w dương, tăng w mãi làm cả hai mức phạt tiến về 0. Không w hữu hạn nào đạt 0. Lồi vẫn có thể không đạt cực tiểu.",
        "more": "Có cách kiểm tra đồng thời mọi trọng số và b không?",
        "answer": "Em thêm cột 1 vào X cho b, gọi ma trận mới là A. Theo hướng v, mẫu i có độ cong $p_i(1-p_i)(Av)_i^2$. Cộng các số không âm rồi chia N vẫn không âm. Đây là phép kiểm tra Hessian nửa xác định dương.",
        "pic": "-"
      }
    },
    "6.4": {
      "reason": "Cần tính phần một mẫu đóng góp cho đạo hàm theo trọng số thứ j. Thừa số quyết định là **sai lệch dự đoán trừ nhãn**. Khi hai số cùng tiến sát 1 thì hiệu tiến sát 0. Nhân với đặc trưng hữu hạn giữ cố định vẫn cho giới hạn 0.",
      "work": "Giữ x = 2, y = 1. Tăng xác suất từ 0,9 lên 0,99 rồi 0,999. Các tích lần lượt là −0,2, −0,02, −0,002. Mỗi lần giảm phần thiếu xuống mười lần, độ lớn đóng góp cũng giảm mười lần.",
      "cases": {
        "A": "Nếu p = 0,001 và x = 2 thì tích bằng −1,998. Dấu âm cũng có thể xuất hiện trong đề gốc, nhưng độ lớn khác hẳn. Đổi p từ 0,001 thành 0,999 trong khi giữ x bằng 2, dấu âm giữ nguyên nhưng trị tuyệt đối giảm 999 lần.",
        "B": "Đổi x thành −2 làm tích dương. Để được gần +2 khi y = 1, p phải gần 0. Chỉ xét dấu của x chưa đủ xác định độ lớn. Nếu x âm và p tiến dần về 1, số dương ấy cũng tiến về 0. Phương án B cần thêm điều kiện về độ lớn.",
        "C": "Đây là kết luận khi tiến tới giới hạn với x cố định. Với x rất lớn, vẫn phải thay số để xem p đã đủ sát 1 hay chưa. Với N bằng 10 và x bằng 2, mức −0,002 trước chia chỉ còn −0,0002 trong trung bình. Dòng khác có thể đóng góp lớn hơn.",
        "D": "Số 1 là giá trị nhãn. Với x = 1, chính nhãn đó còn phải bị trừ khỏi p, nên kết quả gần 0. Nếu đổi y thành 0 thì mới gần 1. Có thể tạo tích đúng 1 bằng cách chọn x = −1000, p = 0,999 và y = 1. Đó là một giá trị riêng, không phải giới hạn khi cố định x."
      },
      "cues": {
        "A": "Nếu xᵢⱼ dương, tích có thể âm. Để biết có âm lớn hay không, còn phải xem ŷ cách 1 bao xa.",
        "B": "Đặc trưng âm có thể đổi dấu của tích thành dương. Nhưng độ lớn của ŷ − 1 vẫn thu nhỏ khi dự đoán tiến sát 1.",
        "D": "Thay ngay ŷ và y bằng 1 trong phép tính giới hạn, ta có (1 − 1)xᵢⱼ = 0. Tích không giữ nguyên giá trị của nhãn."
      },
      "tutorial": {
        "lead": "Đề hỏi **phần của một dòng**, chưa cộng các dòng khác. Chỉ số i chỉ mẫu, j chỉ cột. Ký hiệu $\\hat y_i$ trong đề là xác suất p trước ngưỡng. Đọc “gần 1” thành “còn thiếu một lượng nhỏ”.",
        "eq": "$$g_{ij}=(p_i-y_i)x_{ij}$$",
        "why": "Với BCE, lấy đạo hàm theo điểm cho p trừ y. Trọng số cột j làm điểm thay đổi theo hệ số $x_{ij}$ nên ta nhân hệ số ấy. Để tính phần trong trung bình J còn phải chia N.",
        "question": "Có thể khẳng định đóng góp âm khi y = 1 không?",
        "reply": "Hiệu p trừ 1 âm. Em còn phải xem dấu của x. Với x bằng −2 và p bằng 0,999, tích là +0,002. Kết luận về độ lớn khác với kết luận về dấu.",
        "more": "Xác suất 0,999 đã đủ để xem gradient nhỏ chưa?",
        "answer": "Nếu x bằng một triệu, tích là −1000. Khi giữ x hữu hạn rồi cho p tiến dần tới 1 thì tích mới tiến về 0. Với một p cụ thể, em sẽ kiểm tra đơn vị và độ lớn x.",
        "pic": "-"
      }
    },
    "6.5": {
      "reason": "Giữ nguyên các đầu vào và nhãn đã quan sát. Hợp lý cực đại so các bộ tham số bằng cách hỏi **bộ nào gán xác suất lớn hơn cho đúng dãy nhãn đó**. Với các mẫu độc lập khi biết đầu vào và tham số, ta nhân xác suất từng kết quả thật.",
      "work": "Hai nhãn là 1 rồi 0. Mô hình thứ nhất cho xác suất lớp 1 lần lượt 0,8 và 0,3. Tích cần so là 0,8 × (1 − 0,3) = 0,56. Mô hình thứ hai cho 0,9 và 0,4, tích bằng 0,9 × 0,6 = 0,54. Cả hai cùng đoán trúng hai nhãn ở ngưỡng 0,5 nhưng mô hình đầu được ưu tiên.",
      "cases": {
        "A": "Khoảng cách hình học cần một thước đo trong không gian đầu vào. Ở đây biết hai xác suất và hai nhãn đã đủ xếp hạng mà chưa cần tọa độ từng mẫu. Hai điểm có cùng khoảng cách tuyệt đối tới biên nhưng thuộc hai phía khác nhau. Nếu cùng mang nhãn 1, hai xác suất dành cho nhãn thật có thể khác nhau.",
        "B": "Dòng thứ hai là chỗ phải đổi sang phần bù. Nhân thẳng 0,8 với 0,3 lại tính xác suất của dãy 1 rồi 1, sai dữ kiện quan sát. Ta chỉ thay đổi mô hình trong lúc so sánh. Chọn lại nhãn sao cho tích lớn sẽ làm thay đổi bài toán ban đầu.",
        "C": "Cực đại lề là cách chọn ranh giới của SVM. Hai mô hình có thể cùng đường phân chia nhưng gán xác suất khác nhau và có hợp lý khác nhau. Nhân cả trọng số và b với hai giữ nguyên biên 0,5 nhưng đổi xác suất 0,75 thành 0,9. Tích hợp lý có thể thay đổi trên cùng biên.",
        "D": "Dùng cùng một số hệ số vẫn có thể thu được hai tích khác nhau như trên. Muốn ưu tiên ít hệ số cần thêm quy tắc chọn hoặc phạt mô hình. Đặt một hệ số thành 0 bằng điều chuẩn có thể làm mô hình đơn giản hơn. Tiêu chí ưu tiên tính đơn giản ấy là một lựa chọn bổ sung."
      },
      "cues": {
        "A": "Khoảng cách cho biết điểm ở gần biên đến đâu. Hợp lý cực đại cần biết mô hình gán xác suất bao nhiêu cho nhãn thật của điểm ấy.",
        "C": "Tìm dải phân cách rộng là tiêu chí của SVM. Với logistic, hai mô hình chia đúng như nhau vẫn có thể gán xác suất rất khác nhau.",
        "D": "Hai bộ trọng số có cùng số thành phần vẫn có thể cho xác suất quan sát nhãn rất khác nhau. Chỉ đếm số tham số không phân biệt được chúng."
      },
      "tutorial": {
        "lead": "Ở bài toán này ta đã biết đặc trưng và nhãn. Việc còn lại là so **giá trị tham số**. Xác suất ghi bên cạnh mỗi mẫu là xác suất lớp 1. Cần chọn đúng phần ứng với nhãn thật trước khi nhân.",
        "eq": "$$L(w,b)=\\prod_i p_i^{y_i}(1-p_i)^{1-y_i}$$",
        "why": "Dấu tích yêu cầu nhân qua các dòng. Điều kiện để làm vậy là độc lập có điều kiện khi đã biết đầu vào và tham số. Mỗi thừa số là xác suất của một biến Bernoulli nhận đúng kết quả đã ghi.",
        "question": "Tại sao chương trình lại tìm giá trị nhỏ nhất nếu đề nói cực đại?",
        "reply": "Vì em đã đổi mục tiêu sang âm log của tích. Log giữ thứ tự, dấu âm đảo thứ tự. Với hai tích 0,56 và 0,54, BCE trung bình lần lượt là 0,290 và 0,308, vẫn chọn mô hình đầu.",
        "more": "Hàm hợp lý bằng 0,56 nghĩa là mô hình chắc chắn đúng 56%?",
        "answer": "Đó là xác suất của dãy nhãn cụ thể dưới tham số đang thử. Nếu cả hai nhãn được dự đoán đúng, accuracy có thể là 100% dù tích chỉ bằng 0,56.",
        "pic": "-"
      }
    },
    "6.6": {
      "reason": "Hai mặt đỡ có điểm số −1 và +1. Đi từ mặt này đến mặt kia, điểm số phải tăng **2 đơn vị**. Đường vuông góc ngắn nhất vì mọi đoạn đi xiên còn có thêm phần dịch song song, mà đi song song không làm đổi điểm số. Dọc hướng tăng vuông góc, mỗi đơn vị độ dài làm điểm tăng ‖w‖. Do đó độ dài cần đi là 2/‖w‖.",
      "work": "Đếm trên thước trước. Từ 1 đến 2 dài 1, đi tiếp tới 3 thêm 1. Trong mặt phẳng với w = (3,4), ta có ‖w‖ = √(3² + 4²) = 5. Một bước đơn vị theo hướng (3/5,4/5) làm điểm tăng 3 × 3/5 + 4 × 4/5 = 5. Tăng 1 điểm cần đi 0,2. Tăng 2 điểm cần đi 0,4.",
      "cases": {
        "A": "Chuẩn 5 cho biết điểm thay đổi nhanh thế nào theo phương vuông góc. Nếu tốc độ tăng điểm gấp đôi thì quãng đường cần đi giảm một nửa. Lấy thẳng chuẩn sẽ cho xu hướng ngược.",
        "B": "Slide 5.2 trang 19 dùng cách đo một phía. Với ‖w‖ = 5, B cho 1/5 = 0,2 từ mặt f = 0 đến mặt f = +1. Cộng cả đoạn 0,2 từ f = −1 tới f = 0 thì được 0,4 đúng theo yêu cầu của đề.",
        "C": "Thử đi 0,4 theo hướng vuông góc. Điểm số tăng 5 × 0,4 = 2, vừa đến mặt đối diện. Hệ số 2 phụ thuộc vào việc đã chuẩn hóa hai mức thành −1 và +1.",
        "D": "Bình phương chuẩn bằng 25. SVM dùng một nửa số đó trong mục tiêu tối ưu. Nó tăng khi chuẩn tăng, còn bề rộng thực lại giảm."
      },
      "cues": {
        "A": "‖w‖ cho biết điểm số tăng bao nhiêu trên mỗi đơn vị đường đi vuông góc. Muốn tìm quãng đường, ta phải chia mức tăng cần có cho con số ấy.",
        "B": "Trên thước, đoạn B chỉ đi từ đường giữa đến một mặt đỡ. Đề hỏi khoảng cách từ mặt đỡ này đến mặt đỡ kia.",
        "D": "‖w‖² được dùng khi viết hàm mục tiêu. Nếu lấy nó làm độ rộng thì tăng chuẩn lại làm dải rộng thêm, trái với khoảng cách đo giữa hai mặt đỡ."
      }
    },
    "6.7": {
      "reason": "Trong dạng đối ngẫu, mỗi mẫu có một hệ số α không âm quyết định mức tham gia của mẫu vào bộ phân lớp. Nếu α bằng 0, toàn bộ số hạng của mẫu bị triệt tiêu. Các mẫu có α dương là những điểm đỡ của nghiệm đang xét.",
      "work": "Giả sử ba hệ số là 0, 2, 2 và các nhãn tương ứng là +1, −1, +1. Khi tính w bằng tổng α nhân nhãn rồi nhân vector mẫu, ta được 0 × x₁ − 2x₂ + 2x₃. Chỉ mẫu thứ hai và thứ ba góp vào tổng.",
      "cases": {
        "A": "Ngay cả khi tách đúng hoàn toàn, hai điểm sát dải lề vẫn có thể là điểm đỡ. Phân sai không phải điều kiện bắt buộc.",
        "B": "Mặt quyết định có điểm số 0. Với lề cứng, điểm đỡ có thể ở hai mặt điểm số −1 và +1, cách hẳn mặt giữa.",
        "C": "Dùng hệ số còn xử lý được trường hợp hai mẫu trùng vị trí. Chúng có thể chia nhau hệ số hoặc một mẫu nhận 0. Chỉ nhìn tọa độ chưa biết nghiệm đã phân bổ thế nào.",
        "D": "Khoảng cách hình học tới mặt đỡ tính từ mặt giữa là 1/‖w‖. Nếu chuẩn bằng 0,5 thì khoảng cách là 2. Mốc 1 trong ràng buộc là mốc điểm số."
      },
      "cues": {
        "A": "Điểm đỡ có thể quyết định vị trí đường phân cách ngay cả khi không có mẫu nào bị phân sai. Hãy nghĩ tới bài toán tách được hai lớp hoàn toàn.",
        "B": "Mặt quyết định nằm ở giữa dải. Một mẫu có thể giữ cho mép dải chạm đúng vị trí của nó mà vẫn cách đường giữa một đoạn dương.",
        "D": "Số 1 trong điều kiện lề đo điểm số đã chuẩn hóa. Muốn đổi nó thành khoảng cách còn phải chia cho độ dài vector pháp tuyến."
      }
    },
    "6.8": {
      "reason": "Mục tiêu SVM lề mềm gồm nửa bình phương chuẩn của w cộng C lần tổng mức vi phạm. Tăng C làm mỗi đơn vị thiếu lề phải trả giá đắt hơn. Nghiệm mới có thể chấp nhận chuẩn lớn hơn để bớt vi phạm, khiến lề hẹp đi.",
      "work": "Ứng viên X có chi phí 1 + 2C, ứng viên Y có chi phí 4 vì không vi phạm. Khi C = 1, X tốn 3 còn Y tốn 4. Khi C = 3, X tốn 7 còn Y vẫn 4. Y thắng ở lần so sau dù nửa bình phương chuẩn của nó lớn gấp bốn.",
      "cases": {
        "A": "Giảm C làm phần phạt nhẹ hơn. Khi đó mô hình có thể giữ chuẩn nhỏ, lề rộng và chấp nhận một số mẫu lọt vào dải.",
        "B": "Chữ “có thể” rất quan trọng. Nếu cùng một nghiệm đã tốt nhất ở cả hai mức C thì đường phân chia và lề không cần đổi.",
        "C": "C không đếm mẫu có α dương. Một vài vi phạm có thể giảm độ sâu mà số điểm đỡ không đổi, nên không suy ra số đó luôn tăng.",
        "D": "Một mẫu nhiễu thiếu lề 2 đơn vị sẽ bị tính 2 khi C = 1 và 6 khi C = 3. Tăng C còn có thể khiến mô hình cố khớp mẫu nhiễu hơn."
      },
      "cues": {
        "A": "Khi C tăng, cùng một vi phạm sẽ tốn nhiều hơn trong hàm mục tiêu. Vì thế ta có ít lý do để chấp nhận thêm vi phạm chỉ để mở rộng lề.",
        "C": "C thay đổi mức phạt cho từng đơn vị thiếu lề. Điều này không quy định có bao nhiêu mẫu cuối cùng sẽ mang hệ số α dương.",
        "D": "Nếu một điểm nhiễu vi phạm lề rất nhiều, nhân phần vi phạm ấy với C lớn sẽ làm chi phí của nó nổi bật hơn."
      }
    },
    "6.9": {
      "reason": "Viết một dòng ràng buộc lề cho mỗi mẫu huấn luyện. Khi lập bài toán đối ngẫu, gắn một biến α vào mỗi dòng ấy. Có N dòng thì phải tìm N giá trị, kể cả những giá trị cuối cùng bằng 0.",
      "work": "Chẳng hạn 4 mẫu, mỗi mẫu có 2 tọa độ. Ta có w₁, w₂ ở bài toán gốc, còn đối ngẫu có α₁, α₂, α₃, α₄. Nếu nghiệm là (0,2,2,0) thì đã xác định đủ 4 số, trong đó có 2 số dương.",
      "cases": {
        "A": "Thêm một cột vào mỗi mẫu làm w có thêm một thành phần. Bốn mẫu vẫn cho bốn ràng buộc nên số α giữ nguyên.",
        "B": "Thêm một mẫu có cùng hai đặc trưng làm số α tăng lên 5. Dùng phép thử thêm dòng này để phân biệt N với d.",
        "C": "Ví dụ hai mẫu dương và ba mẫu âm cho hai lớp nhưng cần năm hệ số α. Hai biến chỉ đúng trong trường hợp tập học có đúng hai mẫu.",
        "D": "Sau khi giải, có thể bỏ các số hạng bằng 0 lúc dự đoán để tiết kiệm tính toán. Đó là số hạng còn dùng, khác với số biến phải tìm ban đầu."
      },
      "cues": {
        "A": "d đếm số hệ số của w trong không gian đầu vào của SVM tuyến tính. Đề hỏi biến đối ngẫu, mỗi biến gắn với một ràng buộc trên một mẫu.",
        "C": "Hai lớp chỉ cho biết có hai giá trị nhãn. Trong mỗi lớp có thể có nhiều mẫu phải kiểm tra lề riêng.",
        "D": "Chỉ sau khi giải mới biết hệ số nào bằng 0. Đếm các điểm đỡ lúc đó sẽ bỏ sót những biến đã có mặt trong bài toán ban đầu."
      }
    },
    "6.10": {
      "reason": "Phát biểu có chữ **bắt buộc** nên chỉ cần chỉ ra một cách tính không cần tạo các tọa độ mới. Kernel cho thẳng kết quả tích vô hướng trong không gian đặc trưng từ hai đầu vào ban đầu.",
      "work": "Xét K(x,z) = (xz + 1)². Với x = 1 và z = 2, tính trực tiếp được 9. Để kiểm tra, thử viết ánh xạ ba tọa độ (x², √2 × x, 1). Nhân từng cặp tọa độ rồi cộng cho 1 × 4 + √2 × 2√2 + 1 = 9. Cách đầu đã xong trước khi ta viết bất kỳ vector ba chiều nào.",
      "cases": {
        "A": "Ta **có thể** viết tọa độ để chứng minh đẳng thức hoặc dùng một mô hình làm việc trực tiếp với đặc trưng mới. Chuyển từ “có thể” sang “bắt buộc” làm phát biểu sai.",
        "B": "Kết quả bằng nhau vì khai triển (xz + 1)² được x²z² + 2xz + 1. Ba hạng đúng bằng ba tích vừa cộng. Chọn Sai vì công thức gọn đã thực hiện được phép tính cần thiết."
      },
      "cues": {
        "A": "Viết ra các tọa độ có thể giúp ta hiểu kernel đại diện cho phép tính gì. Chỉ cần tìm được một cách tính cùng kết quả mà bỏ qua bước ấy là bác bỏ được chữ “bắt buộc”."
      }
    },
    "6.11": {
      "reason": "Tách việc cho điểm, đổi điểm thành xác suất và quyết định nhãn. Phép nhân trọng số với đặc trưng rồi cộng bias cho điểm z. Sigmoid nhận đúng một số z và trả về p = 1/(1 + e⁻ᶻ), xác suất mô hình gán cho lớp 1.",
      "work": "Một mẫu có z = ln 3. Phần mũ bằng 1/3 nên p = 1/(1 + 1/3) = 0,75. Nếu ngưỡng là 0,5 thì chọn lớp 1. Đặt ngưỡng 0,8 lại cho lớp 0. Trong cả hai lần, đầu ra của sigmoid vẫn là 0,75.",
      "cases": {
        "A": "Điểm z có thể bằng −2 hoặc 5. Xác suất sau sigmoid luôn nằm giữa 0 và 1 nên không thể nhận mọi số thực. Nếu giữ nguyên đầu ra z để dự báo một đại lượng liên tục, ta đang dùng đầu ra tuyến tính. Câu hỏi yêu cầu bước tiếp theo.",
        "B": "Thử z = 0, hai lớp cùng nhận 0,5. Khi z tăng, phần mũ ở mẫu giảm, do đó p tăng. Sigmoid giữ thứ tự điểm và đổi thang biểu diễn. Để tự kiểm, tính logit của 0,75. Kết quả ln(0,75/0,25) = ln 3 khớp điểm xuất phát.",
        "C": "Ranh giới ở ngưỡng 0,5 là nơi z = 0. Hình dạng đường thẳng đến từ công thức tuyến tính của z. Sigmoid riêng nó có đồ thị chữ S theo z. Khi nâng ngưỡng lên 0,8, ta tìm các đầu vào cho z bằng ln 4. Đường mức dời đi dù công thức sigmoid giữ nguyên.",
        "D": "Ngay trên biên z = 0, khoảng cách tới biên bằng 0 nhưng sigmoid lại trả 0,5. Hai đại lượng khác nhau ngay tại mốc dễ kiểm tra nhất. Ở ngưỡng 0,5, khoảng cách trong không gian đầu vào là trị tuyệt đối của z chia cho độ dài vector w khác 0. Đây là phép đo có đơn vị của tọa độ."
      },
      "cues": {
        "A": "Điểm z đã có thể là một số thực bất kỳ trước khi đi qua sigmoid. Việc còn thiếu là chuyển điểm đó về thang xác suất.",
        "C": "Mốc phân chia phụ thuộc vào biểu thức tuyến tính và ngưỡng ta chọn. Sigmoid cho một xác suất ngay cả khi ta chưa đặt ngưỡng phân lớp.",
        "D": "Khoảng cách hình học cần biết cả độ dài vector pháp tuyến. Sigmoid chỉ nhận một điểm số z rồi biến đổi số ấy."
      },
      "tutorial": {
        "lead": "Hãy xem đầu vào và đầu ra của **riêng hàm sigmoid**. Có ba công việc nối tiếp. Tính điểm bằng đặc trưng và trọng số, tính xác suất lớp 1 rồi mới quyết định nhãn.",
        "eq": "$$z=w^\\top x+b,\\quad p=\\sigma(z)$$",
        "why": "Ở đây $w^\\top x$ là tổng các tích hệ số với đặc trưng. Hàm sigmoid cho xác suất tăng liên tục vì khi z tăng, $e^{-z}$ giảm và mẫu số nhỏ lại.",
        "question": "Tại sao hình sigmoid cong nhưng biên phân lớp lại thẳng?",
        "reply": "Trục ngang của chữ S là điểm z. Còn trên mặt phẳng hai đặc trưng, giữ p bằng 0,5 nghĩa là giữ $w_1x_1+w_2x_2+b=0$. Đó là đường thẳng nếu hai trọng số không cùng bằng 0.",
        "more": "Cùng khoảng cách tới biên thì có cùng p không?",
        "answer": "Em thử w = 1, b = 0. Hai điểm x = −1 và x = 1 cùng cách biên 1 đơn vị. Xác suất là 0,269 và 0,731. Khoảng cách tuyệt đối bỏ mất phía của điểm.",
        "pic": "scores"
      }
    },
    "6.12": {
      "reason": "p là xác suất cho lớp 1, còn 1 − p dành cho lớp 0. Ta cần lấy âm log của đúng phần mà mô hình dành cho kết quả thực tế. Nhân với y và 1 − y giúp giữ đúng một trong hai số hạng.",
      "work": "Thế y = 1 vào A, phần sau nhân 0 nên còn −log p. Thế y = 0, phần đầu mất đi nên còn −log(1 − p). Thử p = 0,9 với log tự nhiên, hai mức phạt là 0,105 và 2,303. Phạt lớn hơn khi nhãn thật nhận ít xác suất hơn.",
      "cases": {
        "A": "Dấu âm biến log của một xác suất nhỏ hơn 1 thành khoản phạt dương. Khi xác suất dành cho nhãn thật tiến đến 1, log tiến về 0 nên phạt cũng tiến về 0. Thay y bằng 0 và p bằng 0,9. Xác suất dành cho nhãn thật là 0,1. Log tự nhiên âm nên cần dấu âm để nhận phạt 2,303.",
        "B": "Với p = 0,9 và y = 0, bình phương sai số là 0,81. Đây là cách chấm bình phương trên một mẫu, không cho mức phạt log 2,303. Nếu chia trung bình các số hạng B cho nhiều mẫu thì được MSE. Mỗi số hạng bị chặn trên bởi 1 với p trong khoảng từ 0 đến 1.",
        "C": "Cùng trường hợp đó, trị tuyệt đối cho 0,9. Dùng cách này, tăng p thêm 0,01 luôn tăng phạt thêm 0,01 khi y = 0, khác độ nhạy của log. Tại p bằng 0,9 nếu tăng lên 0,91 với nhãn 0, BCE tăng khoảng 0,105. Độ thay đổi lớn hơn nhiều so với 0,01 ở C.",
        "D": "Hinge loss thường dùng điểm có dấu và nhãn ±1. Với nhãn 0 của bài, biểu thức D luôn cho 1 bất kể p, nên không phân biệt dự báo 0,1 và 0,9. Muốn dùng hinge đúng quy ước, đổi nhãn bằng t = 2y − 1 và thay p bằng điểm có dấu z. Khi đó mẫu âm mới thực sự ảnh hưởng tới mức phạt qua z."
      },
      "cues": {
        "B": "Nếu y = 1 và p rất gần 0, bình phương sai số gần 1. Cross-entropy còn tăng vượt 1 vì mô hình gần như phủ nhận nhãn thật.",
        "C": "Với y = 1 và p = 0,5, trị tuyệt đối bằng 0,5 còn −ln(0,5) xấp xỉ 0,693. Chỉ một lần thay số đã phân biệt được hai công thức.",
        "D": "Thử y = 0. Biểu thức này luôn cho 1 bất kể p là bao nhiêu. Một hàm chấm xác suất cần phân biệt p = 0,01 với p = 0,99 khi nhãn là 0."
      },
      "tutorial": {
        "lead": "Từ khóa là **một mẫu**. Không cần cộng qua dữ liệu. Hãy kiểm tra cả hai nhãn vì một biểu thức tình cờ cho kết quả đúng với y bằng 1 có thể sai ở y bằng 0.",
        "eq": "$$\\ell=-\\ln\\big(p^y(1-p)^{1-y}\\big)$$",
        "why": "Khai triển log của tích thành tổng, hạ số mũ xuống trước mỗi log, giữ dấu trừ bên ngoài cả ngoặc. Đề viết log, ở đây ta tính với cơ số e.",
        "question": "Nếu bỏ dấu trừ ngoài ngoặc thì tối ưu thế nào?",
        "reply": "Lúc đó em được log của xác suất nhãn thật. Phải tối đa hóa nó. Nếu vẫn tối thiểu hóa, em sẽ ưu tiên xác suất gần 0 cho chính điều đã xảy ra.",
        "more": "Đổi từ ln sang log cơ số 2 có đổi mô hình tối ưu không?",
        "answer": "Mọi mức phạt được chia cho ln 2, một số dương. Với bài toán không phạt thêm, tập nghiệm giữ nguyên. Trị số loss và độ lớn gradient sẽ đổi.",
        "pic": "loss90"
      }
    },
    "6.13": {
      "reason": "Đóng góp của một mẫu vào gradient theo trọng số là (p − y)x. Với x cố định, khi xác suất p tiến sát nhãn y, thừa số p − y tiến về 0 và kéo tích về 0. Cần xét cả xác suất lẫn nhãn thật.",
      "work": "Giữ x = 3 và p = 0,99. Nếu y = 1, ta có (0,99 − 1) × 3 = −0,03. Nếu y = 0, cùng dự đoán đó cho (0,99 − 0) × 3 = 2,97. Đổi nhãn đã làm độ lớn tăng 99 lần.",
      "cases": {
        "A": "Khi p gần 1 nhưng y bằng 0 thì hệ số nhân x gần 1, vì thế đóng góp còn gần nguyên x. Nếu x rất nhỏ cần xét thêm thang đo của x. Với x = 3 và y = 1, dự báo 0,01 cho tích −2,97. Tự tin sai về lớp còn lại cũng không khiến độ dốc nhỏ đi.",
        "B": "Xa biên có thể đồng nghĩa với tự tin đúng hoặc tự tin sai. Hai dòng cùng p ở ví dụ giữ nguyên khoảng cách nhưng gradient rất khác nhau. Ở cùng khoảng cách, nhân w và b với số dương lớn hơn 1 cũng có thể làm xác suất tiến gần đầu mút hơn.",
        "C": "Điều này đúng cả cho lớp 0. Với y = 0, p = 0,001 và x = 3, tích chỉ còn 0,003. Đây là một cách làm tích nhỏ, không phải cách duy nhất. Nếu đổi cách ghi nhãn để xét lớp 0, điều kiện vẫn hoạt động vì chính trị tuyệt đối của p trừ y quyết định phần sai lệch.",
        "D": "Tốc độ học η chỉ được nhân vào sau khi có gradient. Với η = 0 và gradient 2,97 thì bước cập nhật bằng 0 còn gradient vẫn là 2,97. Thử thay η bằng 0,1 mà giữ nguyên dữ liệu và tham số. Bước đi trở thành −0,297, còn độ dốc 2,97 vẫn vậy."
      },
      "cues": {
        "A": "Nếu p rất gần đầu mút đối diện nhãn thật, độ lớn của p − y gần 1. Khi đó nhân với x gần như giữ nguyên độ lớn của x.",
        "B": "Đứng rất xa biên cho biết mô hình tự tin. Còn thiếu thông tin quan trọng là điểm ấy ở đúng phía hay sai phía so với nhãn thật.",
        "D": "Có thể ép trọng số đứng yên bằng cách đặt η bằng 0. Làm thế không thay đổi độ dốc của hàm mất mát ở vị trí hiện tại."
      },
      "tutorial": {
        "lead": "Gạch dưới chữ **gradient**. Đạo hàm mô tả độ dốc trước khi chọn độ dài bước. Giả sử mô hình dùng BCE với sigmoid, dữ liệu giữ cố định và đang xét một mẫu.",
        "eq": "$$g_w=(p-y)x,\\quad\\Delta w=-\\eta g_w$$",
        "why": "Số thứ nhất đo sự nhạy của phạt với trọng số. Số thứ hai là lượng thay đổi định áp dụng trong một bước GD. Chỉ biểu thức thứ hai chứa tốc độ học.",
        "question": "Chỉ biết mẫu nằm xa đường biên có đủ không?",
        "reply": "Em cần biết nó nằm về phía nhãn nào. Nếu ở phía lớp 1 và p gần 1 nhưng nhãn thật là 0, hiệu p trừ y gần 1. Chính dữ kiện bị thiếu này khiến B không đủ.",
        "more": "Khi cả vector x bằng 0 thì mẫu bị bỏ qua hoàn toàn à?",
        "answer": "Mọi đạo hàm theo w đều bằng 0, nhưng đạo hàm theo b vẫn là p trừ y. Chẳng hạn p bằng 0,9 và y bằng 0 còn cho 0,9 ở bias.",
        "pic": "-"
      }
    },
    "6.14": {
      "reason": "Trọng số wⱼ chỉ đi vào điểm số qua tích wⱼxⱼ. Nếu cả cột xⱼ đều bằng 0 thì đổi wⱼ không làm thay đổi dự đoán trên bất cứ dòng nào. Khi không có phần phạt riêng, mất mát phẳng theo hướng đó.",
      "work": "Giả sử hai mẫu có p − y bằng 0,7 và −0,4. Gradient trung bình theo wⱼ là (0,7 × 0 + (−0,4) × 0)/2 = 0. Nếu wⱼ khởi đầu bằng 5, bước GD với η = 0,1 cho 5 − 0,1 × 0 = 5.",
      "cases": {
        "A": "Đừng đặt wⱼ bằng 0 chỉ vì đạo hàm bằng 0. Nó giữ giá trị ban đầu, có thể khác 0. Thêm phạt bình phương sẽ thay đổi kết luận. Nếu tất cả dữ liệu huấn luyện đều có cột này bằng 0, giá trị hệ số trên mẫu mới có cột khác 0 chưa được dữ liệu huấn luyện xác định.",
        "B": "Công thức nhân với 0, không chia cho 0. Mỗi mẫu cho đúng một số hạng bằng 0 dù mô hình đang sai nhiều. Chỉ có N ở mẫu số, N là số hàng và được giả sử dương. Không có phép nghịch đảo nào theo x.",
        "C": "Muốn một cột đại diện cho hệ số chặn thì cột đó phải chứa toàn số 1, để mỗi dòng nhận thêm đúng cùng một lượng wⱼ. Thử wⱼ bằng 5. Cột toàn 1 cộng 5 vào từng điểm còn cột toàn 0 cộng đúng 0, cho hai tác động khác nhau.",
        "D": "Ngay khi mọi tích đều bằng 0 và bias cũng bằng 0, điểm z = 0 cho sigmoid bằng 0,5. Các cột khác còn có thể làm xác suất tăng hoặc giảm. Đặt b bằng ln 3 và mọi đầu vào bằng 0. Điểm là ln 3, cho p bằng 0,75. Một ví dụ đã đủ loại kết luận luôn bằng 0."
      },
      "cues": {
        "B": "Cột bằng 0 xuất hiện dưới dạng thừa số trong đạo hàm. Không có bước nào chia cho phần tử 0 của cột ấy.",
        "C": "Muốn một hệ số luôn được cộng vào điểm số, ta nhân nó với cột toàn 1. Nhân với cột toàn 0 lại xóa đóng góp của hệ số.",
        "D": "Một cột bằng 0 chỉ loại một số hạng trong z. Ngay cả khi cả tổng z bằng 0 thì sigmoid vẫn cho 1/2."
      },
      "tutorial": {
        "lead": "Cố định **một cột j trên mọi hàng i**. Đề đang dùng GD thuần và chỉ lấy đạo hàm của mất mát dữ liệu. Đừng thay tất cả trọng số hay tất cả các cột còn lại bằng 0.",
        "eq": "$$g_j=\\frac1N\\sum_i(p_i-y_i)x_{ij}$$",
        "why": "Mỗi trọng số nhận một tổng riêng. Trong tổng của cột j, số nhân bên phải luôn bằng 0. Đổi wⱼ từ 5 sang 500 vẫn để mọi điểm của tập học như cũ.",
        "question": "Một dòng có x bằng 0 đã đủ làm trọng số đứng yên chưa?",
        "reply": "Em cần xem các dòng khác. Nếu mẫu sau có x bằng 2, sai lệch −0,4, gradient trung bình của hai dòng là −0,4. Với η bằng 0,1 thì w tăng 0,04.",
        "more": "Nếu cột toàn số 1 thì sao?",
        "answer": "Đạo hàm cột ấy bằng trung bình p trừ y, giống đạo hàm theo b. Nếu đã có b, chuyển một lượng từ hệ số này sang b và giữ tổng có thể cho cùng mọi điểm.",
        "pic": "zeroColumn"
      }
    },
    "6.15": {
      "reason": "Bình phương sai số là hàm lồi theo xác suất p. Nhưng khi học, ta đổi trọng số để p chạy qua đường cong sigmoid. Phép ghép này có thể làm mất tính lồi theo trọng số, đồng thời làm tín hiệu sửa rất yếu khi dự đoán sai với độ tự tin cao.",
      "work": "Giữ x = 1, b = 0, y = 1. Đạo hàm của (p − 1)² theo trọng số là 2(p − 1)p(1 − p). Khi tăng trọng số để p từ 0,01 lên 0,1, đạo hàm từ −0,0196 xuống −0,162. Độ dốc giảm khi đi sang phải là phản ví dụ cho tính lồi.",
      "cases": {
        "A": "Với nhãn nhị phân và sigmoid hữu hạn, bình phương lỗi dương, nhưng BCE cũng dương. Dấu của giá trị hàm không phân biệt được độ khó khi tối ưu. Một hàm lồi như $w^2+1$ dương ở mọi điểm. Dời đồ thị lên một đơn vị giữ nguyên độ cong.",
        "B": "Ở p = 0,01, mô hình dự đoán rất sai. BCE cho đạo hàm −0,99 trong khi đạo hàm bình phương chỉ khoảng −0,0196 do còn nhân hệ số nhỏ p(1 − p). Đề in nhắc nguy cơ gặp cực tiểu địa phương kém. Điều được chứng minh bởi hai độ dốc là mất bảo đảm lồi, chưa phải mọi lần chạy đều mắc kẹt.",
        "C": "Chính phép tính ở trên cho ta hai giá trị đạo hàm cụ thể. Tại p = 0,1, thay số được 2 × (−0,9) × 0,1 × 0,9 = −0,162. Đây là một đạo hàm hữu hạn. Ngay cả khi hai dự báo trùng nhau, bình phương chênh lệch vẫn có đạo hàm bằng 0 theo sai lệch. Góc gãy tại 0 là tính chất của trị tuyệt đối.",
        "D": "Ta có thể dùng MSE để chấm mạng dự báo nhiệt độ hoặc một cây hồi quy. Đáp án này giới hạn quá mức các mô hình dùng được sai số bình phương. Điểm mấu chốt là đầu ra phụ thuộc thế nào vào tham số. Với dự báo trực tiếp z = wx + b thì đạo hàm bậc hai của bình phương theo w là 2x², luôn không âm."
      },
      "cues": {
        "A": "Mức phạt dương không giải thích khó khăn khi học. Cần xem độ dốc thay đổi thế nào khi đổi trọng số.",
        "C": "Bình phương có đạo hàm cả tại sai lệch 0 và sigmoid cũng trơn. Vấn đề là độ cong sau khi ghép, không nằm ở việc có tính được đạo hàm hay không.",
        "D": "Chỉ cần có đích và dự báo dạng số là đã tính được bình phương chênh lệch. Điều phải xét là tối ưu hàm ấy theo trọng số có thuận lợi hay không."
      },
      "tutorial": {
        "lead": "Đề hỏi trở ngại **khi học trọng số**. Hãy giữ nhãn và đầu vào cố định rồi xem độ dốc thay đổi ra sao khi tăng trọng số. Đây là cách phân biệt lồi với khả vi.",
        "eq": "$$\\frac{d(p-y)^2}{dz}=2(p-y)p(1-p)$$",
        "why": "Đạo hàm của bình phương theo p là hai lần sai lệch. Đạo hàm sigmoid theo z bằng p nhân phần bù. Nhân hai tốc độ thay đổi giữ lại một hệ số rất nhỏ ở hai đuôi.",
        "question": "Không lồi có chắc chắn sinh ra nhiều cực tiểu không?",
        "reply": "Không. Với một mẫu x bằng 1, y bằng 1, b bằng 0, tăng w mãi vẫn giảm bình phương sai số. Hàm này không lồi trên toàn trục nhưng chẳng có cực tiểu hữu hạn. Điểm chính là mất bảo đảm của bài toán lồi.",
        "more": "Tại sao BCE không bị nghẽn như vậy khi sai tự tin?",
        "answer": "Đạo hàm BCE theo p là $(p-y)/(p(1-p))$. Qua sigmoid ta nhân lại với chính mẫu số ấy nên còn p trừ y. Với nhãn 1 và p sát 0, kết quả sát −1.",
        "pic": "slopes"
      }
    },
    "6.16": {
      "reason": "Lề cứng yêu cầu mọi điểm ở đúng phía và đạt mức điểm có dấu ít nhất 1. Khi đã cố định thang điểm ấy, bề rộng dải bằng 2/‖w‖. Làm nửa bình phương chuẩn nhỏ đi sẽ làm chuẩn nhỏ đi và dải rộng lên.",
      "work": "So hai nghiệm đều thỏa ràng buộc. Chuẩn bằng 2 thì mục tiêu ½ × 2² = 2 và dải rộng 2/2 = 1. Chuẩn bằng 4 thì mục tiêu 8 và dải chỉ rộng 0,5. Nghiệm có mục tiêu nhỏ hơn cho dải rộng gấp đôi.",
      "cases": {
        "A": "Chuyển một mẫu xa lề đến chạm lề có thể đổi tập điểm tiếp xúc. Công thức mục tiêu vẫn chỉ nhìn vào độ dài w, không đếm các điểm ấy.",
        "B": "Bias dịch chuyển vị trí mặt giữa khi w cố định. Chỉ tăng bias không làm 2/‖w‖ tăng, thậm chí còn có thể đẩy mẫu sang phía sai.",
        "C": "Hệ số ½ giúp đạo hàm của nửa bình phương đơn giản. Bỏ riêng ½ vẫn chọn cùng nghiệm vì mọi giá trị mục tiêu được nhân cùng một số dương.",
        "D": "Nếu chỉ cực tiểu mục tiêu thì w = 0 cho giá trị thấp nhất, nhưng điểm mọi mẫu khi ấy đều bằng b. Chính các ràng buộc loại nghiệm đó khi có cả hai lớp."
      },
      "cues": {
        "A": "Trong ½‖w‖² ta cộng bình phương các thành phần của w. Không có số hạng nào tính mỗi điểm đỡ là một đơn vị chi phí.",
        "B": "Giữ w, thay bias b sẽ dịch chuyển cả hai mặt cùng nhau. Chiều rộng giữa chúng và giá trị ½‖w‖² đều giữ nguyên.",
        "D": "Nếu bỏ hết ràng buộc, w = 0 đã cho mục tiêu nhỏ nhất. Khi đó mô hình chỉ còn một hằng số và không thể tách hai lớp."
      }
    },
    "6.17": {
      "reason": "Điểm đúng phía và nằm hẳn ngoài dải đã vượt yêu cầu lề. Điều kiện bù trừ nói hệ số α nhân với phần vượt yêu cầu phải bằng 0. Nếu phần vượt dương, chỉ còn cách đặt α bằng 0.",
      "work": "Gọi f là điểm số, y là nhãn ±1. Lấy y = −1 và f = −1,6, ta có yf = 1,6. Không cần bù thiếu nên ξ = 0. Tích α(yf − 1 + ξ) = 0 trở thành α × 0,6 = 0. Chia hai vế cho 0,6 được α = 0.",
      "cases": {
        "A": "Thử lấy hệ số 2, nhãn −1 và tọa độ 3. Mẫu đóng góp 2 × (−1) × 3 = −6. Nếu đặt hệ số về 0, phần này biến mất, nên không còn là điểm đỡ của nghiệm ấy.",
        "B": "Nếu yf = 0,6, ta cần bù ξ = 0,4. Phần trong ngoặc bằng 0 nên chưa thể chia cho nó. Với lề mềm chuẩn và C dương, ξ dương còn buộc α = C.",
        "C": "Điểm sai phía có yf âm nên cần ξ lớn hơn 1. Trong SVM lề mềm chuẩn, điều kiện (C − α)ξ = 0 cho α bằng C, không bằng 0.",
        "D": "Chữ “hẳn” loại trường hợp chạm đúng mặt đỡ. Khi yf = 1, phép tính chỉ cho α × 0 = 0. Phương trình đó đúng với nhiều giá trị α."
      },
      "cues": {
        "A": "Trong tổng tạo nên bộ phân lớp, mỗi điểm đỡ được nhân với α của nó. Hệ số 0 sẽ làm mẫu mất hẳn đóng góp đang được giả thiết.",
        "B": "Ở trong dải, điểm chưa đạt yêu cầu lề. Sau khi bù phần thiếu, ràng buộc vừa khít nên không thể suy ra α bằng 0 từ phần dư dương.",
        "C": "Điểm sai phía cần bù một lượng dương để thỏa ràng buộc. Đó là trường hợp đang phải trả chi phí vi phạm."
      }
    },
    "6.18": {
      "reason": "Trong mục tiêu ½‖w‖² + C∑ξᵢ, phần đầu ưu tiên chuẩn nhỏ để lề rộng. Mỗi ξᵢ đo phần thiếu lề của mẫu i. C quy định ta sẵn lòng trả thêm bao nhiêu chi phí để chấp nhận từng đơn vị thiếu.",
      "work": "Xét cách thứ nhất có phần đầu bằng 1 và thiếu tổng cộng 0,3. Cách thứ hai có phần đầu bằng 2 và không thiếu. Nếu C = 2 thì so 1,6 với 2, cách thứ nhất thắng. Nếu C = 20 thì so 7 với 2, cách thứ hai thắng.",
      "cases": {
        "A": "Một ảnh biểu diễn bằng 100 số vẫn có 100 đầu vào khi đổi C. Thay cách tạo đặc trưng mới có thể đổi số chiều.",
        "B": "Một mẫu ở đúng phía nhưng chưa đủ xa vẫn bị phạt. Vì thế C điều chỉnh cả vi phạm bên trong lề, không đơn thuần đếm số nhãn sai.",
        "C": "Tốc độ học điều khiển độ dài bước của một thuật toán tìm nghiệm. Ngay cả khi so hai nghiệm bằng tay, không hề thực hiện bước lặp, C vẫn quyết định chi phí.",
        "D": "Sau khi đã có w và b, ta xét dấu điểm số để dự đoán. Đổi C trên giấy mà chưa huấn luyện lại sẽ không làm điểm hiện tại đổi dấu."
      },
      "cues": {
        "A": "Có thể giữ nguyên toàn bộ cột đặc trưng rồi tăng C. Thứ thay đổi ngay là chi phí khi một mẫu thiếu lề.",
        "C": "Tốc độ học điều chỉnh bước của thuật toán tìm nghiệm. C đã có trong hàm cần tối ưu trước cả khi chọn thuật toán đó.",
        "D": "C có thể làm đường chia học được đổi vị trí. Khi cần dự đoán, ta vẫn xét dấu của điểm số quanh mốc 0."
      }
    },
    "6.19": {
      "reason": "Nhãn y bằng +1 hoặc −1. Nếu dự đoán sai phía một cách nghiêm ngặt thì điểm f trái dấu y, tức yf < 0. Để thỏa yf ≥ 1 − ξ, phải lấy ξ ít nhất bằng 1 − yf. Trừ một số âm làm kết quả lớn hơn 1.",
      "work": "Thử y = +1, f = −0,2. Nếu ξ bằng 1 thì vế phải là 0, chưa đủ để −0,2 ≥ 0. Nâng ξ lên 1,2 cho vế phải −0,2, vừa đủ. Đổi sang y = −1 và f = +0,2 cũng cho tích −0,2.",
      "cases": {
        "A": "Chẳng hạn y = −1 và f = −1,5 cho yf = 1,5. Mẫu này đúng phía và vượt mặt đỡ nên mức bù nhỏ nhất là 0. Đổi f thành +1,5 thì cần bù tới 2,5.",
        "B": "Giá trị nhỏ nhất trong khoảng này ứng với 0 < yf < 1. Mẫu đúng dấu nhưng đứng gần đường quyết định hơn mức mong muốn.",
        "C": "Hình dung đi từ mặt đỡ đúng tới mặt giữa đã dùng hết 1 đơn vị bù. Sang phía sai dù chỉ một chút cũng cần thêm một lượng dương.",
        "D": "Slack theo định nghĩa không âm. Nếu 1 − yf âm, ta lấy 0 làm mức tối thiểu. Trường hợp đó chỉ xảy ra khi mẫu vượt lề đúng phía."
      },
      "cues": {
        "A": "Nếu không cho bù chút nào, mẫu phải thỏa yf ≥ 1. Một mẫu phân sai lại có nhãn y và điểm f trái dấu, nên tích của chúng âm.",
        "B": "Khi ξ còn dưới 1, vế phải 1 − ξ vẫn dương. Không có giá trị yf âm nào đạt được mức đó.",
        "D": "Thay một ξ âm vào 1 − ξ sẽ nâng yêu cầu lên cao hơn cả 1. Muốn chấp nhận mẫu sai phía ta cần nới yêu cầu theo chiều ngược lại."
      }
    },
    "6.20": {
      "reason": "Trong công thức đối ngẫu, SVM chỉ cần biết tích vô hướng của hai mẫu sau biến đổi. Hàm nhân K trả đúng số ấy khi nhận hai đầu vào gốc. Vì vậy mô hình tận dụng được các đặc trưng mới dù không lập bảng tọa độ mới.",
      "work": "Ví dụ ánh xạ x thành (x,x²). Với x = 2 và z = 3, hai vector là (2,4) và (3,9), tích bằng 2 × 3 + 4 × 9 = 42. Tính thẳng K = xz + (xz)² cũng được 6 + 36 = 42. Tích thông thường trên hai số gốc chỉ là 6.",
      "cases": {
        "A": "Nếu có 100 mẫu thì vẫn phải xét các mẫu đó. Có thể chỉ dùng điểm đỡ lúc dự đoán, nhưng đó là do một số hệ số bằng 0 sau khi học.",
        "B": "Phần đầu đúng ở chỗ công thức nhận x và z gốc. Phần sau sai vì số 36 xuất hiện chính nhờ đặc trưng bình phương. Bỏ vai trò ánh xạ sẽ không giải thích được nó.",
        "C": "Điều được thay thế là cách tính tích. Trong ví dụ, tọa độ thứ hai mang thông tin phi tuyến, dù ta không hề lưu riêng cột các bình phương.",
        "D": "Một nhãn ghi sai vẫn có mặt khi tính kernel và huấn luyện. Muốn bớt ảnh hưởng của nó phải xem lại dữ liệu hoặc điều chỉnh mức phạt vi phạm."
      },
      "cues": {
        "A": "Mỗi mẫu vẫn có ràng buộc riêng khi huấn luyện. Bước được tiết kiệm là tạo các tọa độ mới cho từng mẫu.",
        "B": "B đúng ở chỗ ta đưa hai mẫu gốc vào hàm. Phần sai là bỏ vai trò của ánh xạ, vì giá trị nhận được chính là tích vô hướng sau ánh xạ.",
        "D": "Hai mẫu nhiễu vẫn có giá trị kernel với những mẫu còn lại. Kernel cho cách đo quan hệ giữa các mẫu, không tự quyết định loại dòng nào."
      }
    }
  }
};
