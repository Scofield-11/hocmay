COURSE[8].guide = {
  "lessons": {
    "chia": [
      "Có 100 ảnh, chỉ 5 ảnh thuộc nhóm hiếm. Cất 20 ảnh ngẫu nhiên có chắc nhìn thấy nhóm hiếm?",
      "Không chắc. Chia phân tầng lấy khoảng 20% của từng lớp. Nhóm hiếm góp 1, nhóm thường góp 19, tổng 20. Không dùng lại ảnh này khi học.",
      "Nếu nhiều ảnh chụp cùng đối tượng?",
      "Giữ các ảnh cùng đối tượng ở một phía nếu mục tiêu là nhận diện đối tượng mới. Chỉ cân bằng tỷ lệ chưa ngăn rò rỉ.",
      [
        "eval-tl3"
      ]
    ],
    "chon": [
      "Chạy 30 cấu hình rồi công bố điểm cao nhất trên đề thi cuối. Vì sao điểm ấy có thể lạc quan?",
      "Mỗi lần nhìn điểm để đổi cấu hình, thông tin từ đề thi đi vào lựa chọn. Dành một tập validation để thử, chốt cấu hình, học lại trên phần phát triển rồi mở test đúng mục đích đánh giá.",
      "Dữ liệu ít thì có cách tách vai trò không?",
      "Dùng kiểm định chéo lồng nhau. Vòng trong chọn cấu hình. Vòng ngoài chấm cả quy trình lựa chọn.",
      [
        "eval-tl3"
      ]
    ],
    "nham-lan": [
      "Trong thư mục rác có 24 thư nhưng người dùng nói có tới 30 thư rác. Hai người có thể cùng đếm đúng không?",
      "Một người nhìn quyết định của máy, người kia nhìn sự thật. Gạch dưới cụm đứng sau chữ “trong”. Trong số thư bị đánh dấu, 18/24 là rác. Trong số rác thật, 18/30 được tìm ra. Hai tỷ số trả lời hai câu khác nhau.",
      "Nếu máy không báo thư nào là rác?",
      "Precision có mẫu số 0 nên không xác định nếu chưa quy ước. Recall bằng 0 khi vẫn có thư rác thật.",
      [
        "eval-tl1",
        "3.25"
      ]
    ],
    "f1": [
      "Hệ thống chỉ gửi một cảnh báo và đúng, trong khi có 10 ca cần tìm. Có nên hài lòng với 100% cảnh báo đúng?",
      "Precision bằng 1, recall chỉ 0,1. F1 lấy 2 × 1 × 0,1 chia (1 + 0,1) ≈ 0,182. Trung bình điều hòa kéo kết quả về phía yếu, giúp nhận ra còn bỏ sót nhiều.",
      "Thêm 100 thư thường xử lý đúng thì F1 dương đổi không?",
      "Không. TP, FP và FN đều giữ nguyên. Accuracy có thể tăng vì có thêm TN.",
      [
        "eval-tl1",
        "3.25"
      ]
    ],
    "macro": [
      "Lớp lớn tìm đúng 90/100, lớp nhỏ 1/10. Nếu cho hai lớp tiếng nói ngang nhau thì mức tìm đúng là bao nhiêu?",
      "Tính từng tỷ lệ trước được 0,9 và 0,1. Trung bình đều là 0,5. Nếu gộp các ca đúng và tổng trước thì có 91/110 ≈ 0,827. Kết quả sau chịu ảnh hưởng nhiều hơn của lớp lớn.",
      "Có nên lấy trung bình precision và recall chung rồi gọi là macro-F1?",
      "Thông thường phải tính F1 riêng từng lớp rồi lấy trung bình. Phép chia trong F1 làm thứ tự tính có ý nghĩa.",
      [
        "eval-tl2"
      ]
    ],
    "duong-hoc": [
      "Tăng từ 50 lên 500 mẫu, điểm học từ 100% xuống 94% còn điểm xác thực từ 60% lên 88%. Máy tệ đi chăng?",
      "So trên cùng cách chia và thước đo. Khoảng cách giảm từ 40 xuống 6 điểm phần trăm, điểm trên dữ liệu mới tốt hơn. Đề học nhiều mẫu đa dạng hơn có thể khó thuộc hơn.",
      "Nếu cả hai đứng ở 60%?",
      "Xem lại biểu diễn, nhãn và khả năng mô hình. Thử một thay đổi rồi đo lại cùng quy trình.",
      [
        "eval-tl4"
      ]
    ]
  },
  "questions": {
    "3.17": [
      "Mở thư mục bị máy đánh dấu rác. Precision hỏi trong chính nhóm ấy, bao nhiêu thư là rác thật. TP là số bắt đúng, FP là số báo nhầm, cộng lại mới đủ mẫu số.",
      "Máy báo 20 thư, đúng 15. Thực tế có 50 thư rác. Tính cả hai tỷ lệ.",
      "Precision = 15/20 = 75%. Recall = 15/50 = 30%. Hãy đọc tên từng nhóm trước khi chia."
    ],
    "3.18": [
      "Lấy nghịch đảo hai tỷ lệ dương, tính trung bình rồi đảo lại. Rút gọn được 2PR/(P+R).",
      "P = 1, R = 1/3 thì sao?",
      "Hai nghịch đảo 1 và 3 trung bình bằng 2. Đảo lại được 1/2, thấp hơn trung bình cộng 2/3."
    ],
    "dg01": [
      "30 báo dương có 24 đúng nên còn 6 báo nhầm. 40 dương thật đã tìm 24, còn 16 bỏ sót.",
      "Nếu phát hiện thêm 4 dương thật, không đổi báo nhầm?",
      "TP = 28, FN = 12, FP = 6 và báo dương 34."
    ],
    "dg02": [
      "Nối hai ô đúng trên đường chéo. 18 đúng dương + 64 đúng âm = 82 trên 100.",
      "Nếu 6 âm đúng chuyển sang báo nhầm?",
      "Chỉ còn 18 + 58 = 76 đúng, accuracy 76%."
    ],
    "dg03": [
      "Bỏ sót là FN. Giữ tất cả ca dương thật ở mẫu số rồi theo dõi phần bắt được.",
      "Bắt đúng 45 trong 50 ca thì sao?",
      "Recall 90%, bỏ sót 5. Chưa biết có bao nhiêu báo nhầm."
    ],
    "dg04": [
      "Tử 2 × 0,8 × 0,5 = 0,8. Mẫu 0,8 + 0,5 = 1,3. Chia được 0,61538.",
      "Hoán đổi precision và recall?",
      "Cả tích và tổng giữ nguyên nên F1 không đổi."
    ],
    "dg05": [
      "Luôn báo âm cho TN = 990, FN = 10, TP = FP = 0. Đúng 990 trên 1.000 nhưng tìm được 0 trên 10.",
      "Precision có bằng 99%?",
      "Không có dự báo dương nên mẫu số bằng 0. Phải nêu quy ước xử lý."
    ],
    "dg06": [
      "Gộp số đếm rồi chia. Với hai nhóm báo dương 8/10 và 1/2, micro là 9/12.",
      "Nếu lớp A có thêm hai dự báo đúng và lớp B giữ nguyên, micro-precision mới bằng bao nhiêu?",
      "Tổng TP từ 9 lên 11, tổng FP vẫn là 3. Chia 11 cho 11 + 3 được 11/14 ≈ 78,57%."
    ],
    "dg07": [
      "Mỗi lớp một phiếu. Cộng 0,9 với 0,3 rồi chia 2 = 0,6.",
      "Nhân đôi số mẫu lớp lớn nhưng giữ từng tỷ lệ?",
      "Macro vẫn bằng 0,6, vì mỗi lớp vẫn nhận nửa trọng số."
    ],
    "dg08": [
      "Mỗi dự báo sai cộng một FP cho lớp đoán và một FN cho lớp thật. Tổng dự báo và tổng nhãn đều là N, nên P và R micro cùng bằng số đúng chia N.",
      "Nếu 18 trong 20 mẫu đúng?",
      "P = R = 0,9 nên F1 micro cũng bằng 0,9."
    ],
    "dg09": [
      "25% là một phần tư. Lấy 200 chia 4 cho 50 mẫu test. Phần còn lại 150 để học.",
      "Nếu đổi test thành 30%?",
      "200 × 30/100 = 60. Còn 140 mẫu học."
    ],
    "dg10": [
      "Phân tầng bảo toàn gần đúng tỷ lệ chứ không tạo thêm ca hiếm. Trong 200 mẫu có 10 dương, lấy 20% test gồm khoảng 2 dương.",
      "Nếu chỉ có một ca dương?",
      "Không thể đưa ca đó vào cả hai tập độc lập. Cần báo hạn chế."
    ],
    "dg11": [
      "Mỗi lần chia giữ lại ngẫu nhiên bắt đầu lại từ toàn bộ dữ liệu, nên một dòng có thể được kiểm tra nhiều lần.",
      "Xác suất được chọn test cả hai lượt độc lập, mỗi lượt 20%?",
      "0,2 × 0,2 = 0,04. K-fold một vòng không có sự chồng đó."
    ],
    "dg12": [
      "Mỗi phần 120/6 = 20. Cất một phần, còn năm phần học nên có 100 train.",
      "Một quan sát được học mấy lần?",
      "Có mặt trong 5 lượt train và 1 lượt validation."
    ],
    "dg13": [
      "Mỗi lượt cất đúng một dòng và học lại trên 39 dòng. Có 40 cách chọn dòng cất.",
      "Nếu có 3 cấu hình?",
      "3 × 40 = 120 lần khớp, chưa kể huấn luyện lại cuối."
    ],
    "dg14": [
      "C là mức phạt cần chọn. So trên validation bên trong phần học để test không tham gia lựa chọn.",
      "Chọn xong có thể dùng lại validation để khớp không?",
      "Có thể khớp trên train cộng validation với cấu hình đã khóa rồi đo test riêng."
    ],
    "dg15": [
      "Bộ chuẩn hóa cũng học trung bình và độ lệch. Nếu train là 0 và 2, trung bình 1. Thêm validation 10 sẽ kéo tâm thành 4.",
      "Biến đổi 10 với tâm 1 và độ lệch chuẩn 1?",
      "Dùng (10−1)/1 = 9. Không học lại tâm riêng cho validation."
    ],
    "dg16": [
      "Selection trả lời nên dùng cấu hình nào. Assessment hỏi quy trình đã chọn đạt mức nào trên dữ liệu độc lập.",
      "Trong CV lồng nhau vòng nào làm gì?",
      "Vòng trong chọn, vòng ngoài ước lượng. Tập ngoài không hướng dẫn chọn tham số."
    ],
    "dg17": [
      "Đọc riêng hai đường. Ví dụ 99% và 65% cách 34 điểm, sau thêm mẫu còn 95% và 85% cách 10 điểm. Phương sai cao là giả thuyết phù hợp.",
      "Có kết luận mọi lần thêm mẫu đều tốt hơn?",
      "Không. Cần thử nhiều lần chia, kiểm tra tính đại diện và độ biến động."
    ],
    "dg18": [
      "Khi cả hai đường đều thấp và phẳng, dữ liệu học hiện tại cũng chưa khớp tốt. Thử đặc trưng mang thêm thông tin hoặc mô hình linh hoạt hơn.",
      "Nếu train tăng mạnh nhưng validation đứng yên?",
      "Năng lực mới có thể chủ yếu giúp ghi nhớ. Đánh giá lại khoảng cách và mức phạt."
    ]
  },
  "notes": {
    "3.17": {
      "A": "Mẫu số 18 + 12 gồm mọi thư rác thật. Kết quả 60% giúp đo bỏ sót.",
      "B": "Mẫu số 18 + 6 là thư bị máy gắn nhãn rác. Kết quả 75% trả lời độ tin cậy của cảnh báo.",
      "C": "Tính thêm 64 thư thường loại đúng. 82/100 đo tỷ lệ đúng toàn bộ hộp thư.",
      "D": "Xét 70 thư thường. 64/70 ≈ 91,43% là phần thư thường được giữ đúng."
    },
    "3.18": {
      "B": "Trung bình hình học của hai tỷ lệ là căn bậc hai của tích. Với 0,75 và 0,60, nó gần 0,671, khác 0,667. Trong phân loại cần nêu rõ hai tỷ lệ đem nhân.",
      "C": "Là $\\frac{P + R}{2}$, quá dễ dãi khi một trong hai chỉ số rất thấp.",
      "D": "F1-score là điểm đánh giá phân loại (càng gần $1$ càng tốt), không phải sai số hồi quy (như MAE, MSE)."
    },
    "dg01": {
      "A": "16 là 40 − 24, đếm dương thật bị bỏ sót. 6 mới là 30 − 24, đếm báo nhầm. A đảo thứ tự FP và FN.",
      "B": "6 đúng cho FP, còn 24 là phần giao TP. Muốn ra FN phải lấy 40 trừ đi phần giao này.",
      "D": "30 và 40 là số đếm nguyên cột và nguyên hàng, cả hai đều chứa 24 ca được nhận đúng."
    },
    "dg02": {
      "B": "18/24 = 0,75 chỉ hỏi độ tin cậy của cảnh báo dương, chưa đếm các âm đúng.",
      "C": "18/30 = 0,60 đo khả năng tìm lại ca dương, chưa xét hàng âm.",
      "D": "64/100 = 0,64 đếm mỗi TN. Còn 18 ca dương đúng cũng phải cộng vào tử."
    },
    "dg03": {
      "A": "Hệ thống báo đúng 1 ca duy nhất trong 100 ca thật có precision 100% nhưng vẫn bỏ sót 99 ca.",
      "C": "Biết 5 trong 100 người thuộc lớp dương chưa cho biết máy tìm được mấy người trong 5 người đó.",
      "D": "Hai máy cùng dùng 8 cột vẫn có thể lần lượt bỏ sót 1 và 10 ca. Số cột không đo được bỏ sót."
    },
    "dg04": {
      "A": "Cộng hai tỷ lệ rồi chia 2 cho 0,65. Đây là trung bình cộng, chưa tăng ảnh hưởng của tỷ lệ thấp.",
      "B": "0,8 × 0,5 = 0,4 chỉ là tích. Tiếp tục nhân 2 rồi chia 1,3 mới xong.",
      "D": "Nếu cả hai tỷ lệ cùng là 0,8 thì F1 cũng bằng 0,8. Ở đây recall thấp hơn nên phải kéo kết quả xuống."
    },
    "dg05": {
      "A": "Recall bằng 1 cần bắt đủ cả 10 ca dương. Máy không bắt được ca nào.",
      "B": "FP đòi máy phải báo dương. Cả 10 lỗi ở đây đều có dự báo âm nên nằm ở ô FN.",
      "C": "10/1.000 là tỷ lệ sai 1%. Phải lấy phần bù để được tỷ lệ đúng."
    },
    "dg06": {
      "B": "Nếu một lớp có 100 dự báo dương và lớp kia chỉ 1, cách này vẫn cho hai lớp trọng lượng bằng nhau. Đó là macro.",
      "C": "Tách riêng lớp hiếm rất hữu ích khi cần theo dõi nó, nhưng micro cần số đếm của mọi lớp.",
      "D": "Hai lớp cùng đạt 0,8 sẽ có micro bằng 0,8, trong khi nhân cho 0,64."
    },
    "dg07": {
      "A": "90% là kết quả lớp thứ nhất. Nó bỏ qua lớp chỉ tìm được 30%.",
      "C": "0,9 × 0,3 cho 0,27, thấp hơn cả hai tỷ lệ. Trung bình với trọng số dương phải nằm giữa chúng.",
      "D": "Cần quy mô lớp khi tính trung bình theo số mẫu. Ở đây mỗi lớp đã nhận cùng trọng số 1/2."
    },
    "dg08": {
      "A": "Lớp ít mẫu có thể làm macro-F1 giảm mạnh dù tổng số mẫu sai rất ít. Chẳng hạn sai hết 1 ca hiếm trong 100 mẫu nhưng đúng cả 99 ca còn lại.",
      "B": "Giữ hai lớp và mười mẫu, dự đoán đúng 2 hoặc đúng 9 vẫn có cùng số lớp chia số mẫu. Tỷ lệ ấy không phản ánh dự báo.",
      "D": "Chỉ cần sai một trong mười mẫu thì TP tổng còn 9 và micro-F1 xuống 0,9."
    },
    "dg09": {
      "B": "150 = 200 × 0,75 là phần học. Kiểm tra lại bằng phép trừ 200 − 150 = 50, đúng kích thước phần được cất đi.",
      "C": "25% tương ứng 25 mẫu khi toàn tập có 100. Ở đây có hai nhóm 100, mỗi nhóm lấy 25.",
      "D": "75 là tỷ lệ phần trăm học đã bỏ dấu phần trăm, không phải số mẫu kiểm tra."
    },
    "dg10": {
      "A": "Muốn tỷ lệ 50% phải cân bằng lại hoặc chọn mẫu có chủ ý. Chia phân tầng ở đây giữ tỷ lệ gốc 5%.",
      "B": "Đưa cùng dòng vào cả hai phía gây rò rỉ. Phân tầng chỉ đòi cùng tỷ lệ gần đúng, không đòi cùng người.",
      "D": "10 dương chia 8 và 2 vẫn tổng cộng 10. Không có mẫu dương mới nào được tạo."
    },
    "dg11": {
      "A": "Mỗi lần lặp vẫn có bước chia, học trên phần này rồi chấm trên phần khác.",
      "B": "Mỗi mẫu làm test đúng một lượt là tính chất của một vòng K-fold rời nhau. Hai lần chia ngẫu nhiên có thể đều bỏ qua cùng một mẫu.",
      "C": "Hai lần được 0,8 và 0,9 vẫn tính được trung bình 0,85. Tập kiểm tra chồng nhau chỉ khiến cần thận trọng khi suy ra độ bất định."
    },
    "dg12": {
      "A": "20 là một phần được cất, còn 100 thuộc năm phần ghép lại để học. A đảo vai trò.",
      "C": "120 + 20 vượt số mẫu sẵn có. Nếu học cả 120 thì 20 dòng đo cũng đã được nhìn thấy.",
      "D": "6 là số phần. Muốn đổi ra số mẫu mỗi phần cần lấy 120 chia 6."
    },
    "dg13": {
      "B": "39 đếm số dòng dùng học trong một lượt. Có 40 cách chọn người bị giữ lại.",
      "C": "Chỉ khớp một lần thì mới giữ riêng một người. Còn 39 người chưa lần lượt đóng vai kiểm tra.",
      "D": "40 × 40 không phải số mô hình. Trong một lượt, cả 39 dòng được dùng chung để khớp một mô hình duy nhất."
    },
    "dg14": {
      "A": "Ngay cả khi các C tốt ngang nhau, chọn điểm cao nhất trên test có thể chọn trúng lần may mắn. Điểm đó không còn độc lập.",
      "C": "Nếu quyết định còn chịu ảnh hưởng của điểm test từng xem thì việc rút ngẫu nhiên sau cùng không khôi phục tính độc lập.",
      "D": "Trung bình và độ lệch chuẩn trên cả tập đã chứa thông tin test. Phải học chúng bên trong từng phần train."
    },
    "dg15": {
      "A": "Nếu validation có một giá trị cực lớn, chuẩn hóa trước khi chia sẽ đổi cả tọa độ những điểm học trong lượt ấy.",
      "B": "Thống kê của validation không phải thống kê mà mô hình sẽ có khi gặp từng mẫu mới.",
      "D": "Nếu mỗi phía có một tâm riêng thì cùng một giá trị gốc có thể được đưa tới hai tọa độ khác nhau. Mô hình cần cùng phép biến đổi."
    },
    "dg16": {
      "A": "Điểm train cao chỉ chứng minh khớp được các dòng đã thấy. Cả chọn và đánh giá đều cần thông tin ngoài phần dùng khớp.",
      "B": "Đánh giá cuối yêu cầu quy trình đã được chốt. Nếu dùng điểm ấy chọn mô hình sau đó thì phải có phép đánh giá độc lập khác.",
      "C": "Chọn độ sâu cây 3 hay 5 trên cùng 200 mẫu vẫn là lựa chọn mô hình, không thay số mẫu."
    },
    "dg17": {
      "A": "Trục ngang là số mẫu. Không có thí nghiệm giữ nguyên mẫu và thay η để quy lỗi cho tốc độ học.",
      "C": "Điểm xác thực còn thấp cho biết người học vẫn phải xem lỗi dự đoán trên dữ liệu mới.",
      "D": "Nếu dữ liệu thêm bị sai nhãn hoặc khác nguồn, khoảng cách có thể không giảm. Kết quả chỉ hỗ trợ giả thuyết trong điều kiện đang xét."
    },
    "dg18": {
      "B": "Nếu đường thẳng đã quá đơn giản để bám dữ liệu cong, ép thành đường ngang càng khó khớp ngay cả tập học.",
      "C": "Chọn theo test có thể làm điểm báo cáo đẹp lên mà không sửa được biểu diễn đầu vào.",
      "D": "Nếu hai lớp có đầu vào giống hệt nhau, thu thêm bản sao vẫn không tạo dấu hiệu để phân biệt."
    }
  },
  "viva": {
    "chia": [
      "Chia phân tầng đã ngăn được việc cùng một người xuất hiện ở cả hai tập chưa?",
      "Chưa. Phân tầng chỉ giữ tỷ lệ nhãn. Với nhiều ảnh của một người, cần chia theo mã người nếu đích là dự báo cho người mới."
    ],
    "chon": [
      "Nếu trừ trung bình của cả bảng trước khi chia, nhãn chưa hề được dùng. Có rò rỉ không?",
      "Có. Dù không xem nhãn, trung bình đã chứa thông tin của các dòng sắp dùng để đo. Trong từng lượt hãy tính trung bình trên phần học rồi dùng chính số đó biến đổi phần đo."
    ],
    "nham-lan": [
      "Máy báo tất cả 100 thư là rác, trong đó có 30 thư rác thật. Chỉ số nào đạt 100%?",
      "Recall bằng 30/30 vì không sót thư rác. Precision chỉ bằng 30/100. Nếu máy không hề báo rác, Precision có mẫu số 0 nên phải nêu quy ước xử lý."
    ],
    "f1": [
      "Có thể tăng số âm đúng để tăng F1 lớp dương không?",
      "Nếu giữ TP, FP, FN cố định thì không. Công thức 2TP/(2TP+FP+FN) không chứa TN. Thêm các ca âm dễ có thể tăng Accuracy trong khi F1 lớp dương không đổi."
    ],
    "macro": [
      "Vì sao micro-F1 bằng Accuracy khi mỗi mẫu chỉ có một nhãn thật và một dự đoán?",
      "Mỗi mẫu đúng cộng một TP. Mỗi mẫu sai thêm một FP cho lớp đoán và một FN cho lớp thật. Tổng TP+FP và TP+FN đều bằng số mẫu. Gộp đủ lớp thì cả Precision và Recall cùng bằng Accuracy."
    ],
    "duong-hoc": [
      "Hai đường kết thúc tại 500 và 1.000 mẫu. So điểm cuối để chọn mô hình được không?",
      "Nếu muốn tách hiệu ứng thuật toán khỏi số mẫu, hãy so tại cùng số mẫu, cùng cách chia và thước đo. Nên lặp lại để biết chênh lệch có lớn hơn dao động do lấy mẫu không."
    ]
  },
  "python": {
    "eval-tl2": "`diagonal()` lấy 8, 3, 3. `sum(axis=1)` cộng từng hàng thật. Với lớp đầu, có 10 mẫu thật nhưng 11 dự đoán lớp này. Precision = 8/11 và Recall = 8/10. Gộp ba lớp có 14 dự đoán đúng trên 20, tức 70%."
  },
  "checks": {
    "dg01": [
      "Chỉ điền các ô đề cho phép xác định",
      [
        "Thật ↓",
        "Báo dương",
        "Báo âm"
      ],
      [
        [
          "Dương",
          "24 TP",
          "40 − 24 = 16 FN"
        ],
        [
          "Âm",
          "30 − 24 = 6 FP",
          "Chưa biết TN"
        ]
      ],
      "Đọc FP trước rồi FN. Chưa biết tổng số mẫu nên không tự điền 0 vào ô TN."
    ],
    "dg03": [
      "Hai máy cùng xét 50 ca dương",
      [
        "Máy",
        "TP",
        "FN",
        "Recall"
      ],
      [
        [
          "I",
          45,
          5,
          "90%"
        ],
        [
          "II",
          40,
          10,
          "80%"
        ]
      ],
      "Muốn giảm bỏ sót trên cùng nhóm này thì ưu tiên I. Muốn biết có bao nhiêu báo nhầm phải xem thêm nhóm âm."
    ],
    "dg05": [
      "Máy luôn báo âm",
      [
        "Thật ↓",
        "Báo dương",
        "Báo âm"
      ],
      [
        [
          "Dương",
          0,
          "10 FN"
        ],
        [
          "Âm",
          0,
          "990 TN"
        ]
      ],
      "Cột báo dương rỗng. Đường chéo đúng có 990 mẫu, nhưng toàn bộ 10 mẫu cần tìm đều nằm ở ô bỏ sót."
    ],
    "dg12": [
      "Một lượt trong sáu lượt",
      [
        "Phần",
        "I–V",
        "VI"
      ],
      [
        [
          "Vai trò",
          "Học",
          "Xác thực"
        ],
        [
          "Số mẫu",
          "5 × 20 = 100",
          "20"
        ]
      ],
      "Hai phần không giao nhau nên phải cộng được 120. Đổi phần được giữ lại mà không đổi kích thước."
    ],
    "dg15": [
      "Giữ riêng dòng có giá trị 10",
      [
        "Dùng để tính tâm",
        "Tâm",
        "10 sau khi trừ tâm"
      ],
      [
        [
          "0 và 2",
          1,
          9
        ],
        [
          "0, 2 và 10",
          4,
          6
        ]
      ],
      "Ở dòng dưới chính điểm cần đánh giá đã kéo tâm về gần nó. Trước cả bước chia độ lệch chuẩn, dữ liệu đã bị rò rỉ."
    ],
    "dg04": [
      "Tính F1 bằng số đếm",
      [
        "Nhóm",
        "Tìm đúng",
        "Tổng",
        "Tỷ lệ"
      ],
      [
        [
          "Máy báo",
          4,
          5,
          "4/5"
        ],
        [
          "Dương thật",
          4,
          8,
          "4/8"
        ]
      ],
      "Một ví dụ có precision 0,8 và recall 0,5. Đếm được FP = 5 − 4 = 1 và FN = 8 − 4 = 4. F1 = 2 × 4/(2 × 4 + 1 + 4) = 8/13, khớp với cách tính bằng tỷ lệ."
    ],
    "dg06": [
      "Gộp số đếm trước khi chia",
      [
        "Lớp",
        "TP",
        "FP",
        "Máy báo"
      ],
      [
        [
          "A",
          8,
          2,
          10
        ],
        [
          "B",
          1,
          1,
          2
        ],
        [
          "Tổng",
          9,
          3,
          12
        ]
      ],
      "Đi xuống hàng tổng rồi mới chia. Precision micro bằng 9/(9 + 3) = 0,75. Lớp A có nhiều dự báo hơn nên đóng góp nhiều hơn. Nếu lấy trung bình đều 8/10 và 1/2 sẽ được 0,65."
    ],
    "dg08": [
      "Một lỗi tác động đến hai lớp",
      [
        "Thật ↓",
        "Đoán A",
        "Đoán B"
      ],
      [
        [
          "A",
          6,
          1
        ],
        [
          "B",
          0,
          3
        ]
      ],
      "Ô có 1 là một mẫu thật A bị đoán B. Lớp A ghi một FN, lớp B ghi một FP. Gộp cả hai lớp có TP = 9, FP = FN = 1. Precision, recall và F1 micro cùng bằng 9/10, trùng accuracy."
    ],
    "dg17": [
      "Khi thêm dữ liệu học",
      [
        "Số mẫu",
        "Học",
        "Xác thực",
        "Cách nhau"
      ],
      [
        [
          50,
          "99%",
          "65%",
          "34 điểm"
        ],
        [
          500,
          "95%",
          "85%",
          "10 điểm"
        ]
      ],
      "Mỗi cột điểm đo tỷ lệ dự báo đúng. Kiểm tra cả hai cột. Ở đây khoảng cách giảm chủ yếu vì điểm xác thực tăng. Nếu chỉ điểm học giảm thì khoảng cách cũng hẹp lại mà dự báo ngoài mẫu chưa tốt hơn."
    ],
    "dg10": [
      "Kiểm tra tỷ lệ sau khi chia phân tầng",
      [
        "Phần",
        "Dương",
        "Âm",
        "Tổng"
      ],
      [
        [
          "Học",
          8,
          152,
          160
        ],
        [
          "Test",
          2,
          38,
          40
        ],
        [
          "Ban đầu",
          10,
          190,
          200
        ]
      ],
      "Chia số dương cho tổng của chính hàng đó. Cả ba hàng cùng đạt 5%. Cộng dọc hai hàng đầu để kiểm tra không mất hoặc thêm mẫu."
    ],
    "dg11": [
      "Mỗi dòng có thể được giữ lại mấy lần?",
      [
        "Lượt",
        "Học",
        "Kiểm tra"
      ],
      [
        [
          1,
          "C, D, E, F",
          "A, B"
        ],
        [
          2,
          "A, C, E, F",
          "B, D"
        ]
      ],
      "Trong một hàng, không có mã nào nằm ở cả hai phía. Đọc dọc cột kiểm tra lại thấy B hai lần. Đây là hai kiểu đối chiếu khác nhau."
    ]
  },
  "solutions": {
    "3.17": {
      "reason": "Precision hỏi **trong những thư máy báo rác, bao nhiêu thư thật sự là rác**. Vì vậy hãy mở đúng thư mục máy đã đánh dấu trước. Thư rác bị bỏ sót nằm ngoài thư mục ấy nên không được cộng vào mẫu số.",
      "work": "Xét 100 thư, chọn thư rác là lớp dương. Máy bắt đúng 18 thư rác (TP), báo nhầm 6 thư thường (FP), bỏ sót 12 thư rác (FN) và giữ đúng 64 thư thường (TN). Thư mục bị đánh dấu có 18 + 6 = 24 thư. Chỉ 18 thư trong đó thật sự là rác, nên Precision = 18/24 = 75%.",
      "cases": {
        "A": "Để đo Recall, tìm lại cả những thư rác còn nằm trong hộp thư đến. Cộng 18 thư đã bắt được với 12 thư còn sót, ta có 30 thư rác thật. Tỷ lệ tìm được là 18/30 = 60%.",
        "B": "Đọc 75% thành lời, cứ 4 thư trong thư mục rác thì trung bình có 3 thư bị đánh dấu đúng. Nếu tìm thêm được 6 thư rác từng bị bỏ sót mà không báo nhầm thêm, ta có 24 thư đúng trong 30 cảnh báo, đạt 80%.",
        "C": "Nếu được hỏi máy phân loại đúng bao nhiêu phần trăm trong cả hộp thư, lấy 18 thư rác nhận đúng cộng 64 thư thường giữ đúng. Kết quả là (18 + 64)/100 = 82%.",
        "D": "Thử đổi câu hỏi thành “Bao nhiêu phần trăm thư thường không bị đẩy nhầm vào thư mục rác?”. Có 6 + 64 = 70 thư thường, máy giữ đúng 64 nên tỷ lệ là 64/70 ≈ 91,43%."
      },
      "cues": {
        "A": "Cả A và B đều đếm số lần phát hiện đúng. Điểm khác nhau là ta đang chia cho nhóm nào? A lấy tất cả thư rác thật, kể cả thư bị bỏ sót (FN). Đó là Recall. B bắt đầu từ những thư bị máy đánh dấu, kể cả thư báo nhầm (FP).",
        "C": "C đo Accuracy vì nó tính cả những lần máy nhận đúng thư thường (TN) trong tổng số thư. Khi mở riêng thư mục máy báo rác, ta không gặp thư nào thuộc ô TN.",
        "D": "D đo Specificity, tức trong số thư thường thật có bao nhiêu thư được giữ đúng. Đề lại muốn biết khi máy đã báo rác thì cảnh báo ấy đáng tin đến đâu."
      }
    },
    "3.18": {
      "reason": "F1 kết hợp Precision P và Recall R bằng trung bình điều hòa. Với P và R dương, lấy trung bình của hai nghịch đảo rồi đảo kết quả lại. Tỷ lệ nhỏ có nghịch đảo lớn nên kéo điểm chung về phía nó.",
      "work": "Nếu máy báo 24 thư rác, đúng 18 và có tất cả 30 thư rác thật, thì P = 18/24 và R = 18/30. Hai nghịch đảo là 24/18 và 30/18. Trung bình bằng 27/18, đảo lại được 18/27 = 2/3 ≈ 0,667.",
      "cases": {
        "A": "Quy đồng 1/P và 1/R cho tổng (P + R)/(PR). Chia 2 rồi đảo được 2PR/(P + R). Nếu chỉ một tỷ lệ bằng 0 và tỷ lệ kia dương, công thức này cho F1 bằng 0.",
        "B": "Thử P = 1 và R = 0,25 để thấy rõ hơn. Căn của tích bằng 0,5, còn F1 bằng 2 × 0,25/1,25 = 0,4.",
        "C": "Trung bình cộng của 0,75 và 0,60 bằng 0,675. Hai kết quả gần nhau vì hai tỷ lệ gần nhau. Khi P = 1 và R = 0,25, trung bình cộng lên 0,625 còn F1 chỉ 0,4.",
        "D": "Một máy hoàn hảo có P = R = 1 nên F1 bằng 1. Nếu đo tỷ lệ sai trên cùng dữ liệu thì kết quả phải bằng 0. Hai chỉ số tăng theo hướng trái nhau."
      },
      "cues": {
        "B": "Trung bình hình học lấy căn của tích. F1 phải phạt mạnh khi một trong hai tỷ lệ rất thấp nên dùng một phép trung bình khác.",
        "C": "Nếu mô hình chỉ tìm được một phần rất nhỏ trong số ca cần tìm, Precision cao vẫn có thể kéo trung bình cộng lên gần một nửa. F1 phải bộc lộ rõ điểm yếu ấy.",
        "D": "Chỉ số F1 càng cao càng tốt. Một mô hình có Precision và Recall cùng bằng 1 đạt F1 bằng 1 dù không còn lỗi nào trên các mẫu này."
      }
    },
    "dg01": {
      "reason": "Hãy tách hai nhóm giao nhau ở **24 mẫu dương được tìm đúng**. FP là phần máy báo dương nhưng thực tế âm. FN là phần dương thật mà máy không báo. Đề yêu cầu viết số báo nhầm trước, số bỏ sót sau.",
      "work": "Từ 30 mẫu máy báo dương, bỏ 24 mẫu đúng, còn 30 − 24 = 6 báo nhầm. Từ 40 mẫu dương thật, bỏ 24 mẫu đã tìm thấy, còn 40 − 24 = 16 bị bỏ sót. Cặp theo thứ tự FP, FN là (6,16).",
      "cases": {
        "A": "Cả hai số đều có trong bảng nhưng thứ tự này trả lời FN rồi FP. Nếu nhận FP = 16 thì máy phải báo tới 24 + 16 = 40 mẫu, trái với số 30.",
        "B": "Số đầu đúng. Số 24 là phần đã tìm thấy, không thể đồng thời là phần chưa tìm thấy. Nếu FN cũng là 24 thì tổng dương thật thành 48.",
        "C": "Ghép ngược từng số với 24. Ta nhận lại đúng 6 + 24 = 30 dự báo dương và 16 + 24 = 40 dương thật. Không cần biết có bao nhiêu âm đúng.",
        "D": "Đây là tổng cột báo dương và tổng hàng dương thật. Cả hai đều chứa phần giao 24, nên muốn lấy riêng hai loại lỗi phải trừ phần giao ở từng nhóm."
      },
      "cues": {
        "A": "16 là số dương thật bị bỏ sót. Đề yêu cầu FP trước, nên phải bắt đầu từ các mẫu máy đã báo dương nhưng thực tế là âm.",
        "B": "24 mẫu đã được xác nhận đúng thuộc cả hai nhóm. FN cần đếm những mẫu dương thật nằm ngoài nhóm máy báo dương.",
        "D": "30 và 40 là số lượng của hai nhóm trước khi gỡ phần trùng. Lỗi nằm ở những mẫu chỉ thuộc đúng một nhóm."
      }
    },
    "dg02": {
      "reason": "Accuracy đo số quyết định đúng trong **toàn bộ mẫu**. Máy đoán đúng theo hai cách, dương thật được báo dương và âm thật được báo âm. Phải cộng cả TP và TN ở tử số.",
      "work": "Tổng mẫu là 18 + 6 + 12 + 64 = 100. Hai ô đúng cho 18 + 64 = 82. Chia 82 cho 100 được 0,82. Hai ô sai cộng lại 6 + 12 = 18, đúng bằng số mẫu còn lại.",
      "cases": {
        "A": "Có thể kiểm tra bằng phần bù. Tỷ lệ sai là 18/100 = 0,18 nên tỷ lệ đúng bằng 1 − 0,18 = 0,82.",
        "B": "Đây là 18/(18 + 6) = 0,75. Mẫu số chỉ chứa 24 trường hợp máy báo dương. Phép tính đó trả lời Precision, bỏ qua 64 quyết định âm đúng.",
        "C": "Lấy 18/(18 + 12) cho 0,60. Đây là Recall của 30 mẫu dương thật. Muốn biết tỷ lệ đúng chung còn phải xét 70 mẫu âm.",
        "D": "Số 0,64 là phần âm đúng trên toàn bộ mẫu. Mẫu số đã đúng nhưng tử số còn thiếu 18 dương đúng, tức thiếu 0,18."
      },
      "cues": {
        "B": "Nếu chỉ tính 18 trong 24 cảnh báo đúng, ta đã giới hạn phép đo vào nhóm máy báo dương. Accuracy phải tính cả các quyết định âm.",
        "C": "18 trên 30 là phần dương thật tìm được. Câu hỏi cần tính đúng trên toàn bộ dữ liệu, kể cả 70 mẫu thực sự âm.",
        "D": "64 mẫu âm được nhận diện đúng chỉ là một phần số lần máy làm đúng. Còn phải cộng những lần báo dương đúng."
      }
    },
    "dg03": {
      "reason": "Muốn giảm bỏ sót, hãy bắt đầu từ **tất cả các trường hợp dương thật**, bao gồm cả những ca máy không tìm ra. Recall bằng số tìm đúng chia cho tổng số dương thật. Phần còn lại chính là tỷ lệ bỏ sót.",
      "work": "Cùng 50 ca dương, máy I tìm 45 nên bỏ 5, máy II tìm 40 nên bỏ 10. Recall lần lượt là 45/50 = 90% và 40/50 = 80%. Tỷ lệ bỏ sót lần lượt là 10% và 20%.",
      "cases": {
        "A": "Giả sử cả hai máy đều không báo nhầm. Precision cùng bằng 100% trong khi máy II bỏ sót gấp đôi máy I. Chỉ nhìn Precision không phát hiện được sự khác biệt.",
        "B": "Khi số dương thật cố định, tìm thêm một ca làm FN giảm một và TP tăng một. Trên 50 ca, Recall tăng 1/50, tức 2 điểm phần trăm. Muốn xem báo nhầm còn phải xét thêm lớp âm.",
        "C": "Tỷ lệ dương trong dữ liệu cho biết quy mô nhóm cần tìm. Cả hai máy cùng xét một tập nên tỷ lệ ấy giống nhau dù có số ca bỏ sót khác nhau.",
        "D": "Hai máy có thể đọc cùng số cột nhưng đặt ngưỡng cảnh báo khác nhau. Đếm cột không cho biết bao nhiêu ca thật đã được phát hiện."
      },
      "cues": {
        "A": "Precision chỉ tính trên những ca máy đã báo. Ca bị bỏ sót không hề xuất hiện trong mẫu số ấy.",
        "C": "Tỷ lệ bệnh cho biết trong nhóm được xét có bao nhiêu người bệnh. Nó vẫn vậy nếu ta thay máy phát hiện tốt bằng máy bỏ sót hết.",
        "D": "Số chiều đếm lượng thông tin đầu vào trên mỗi người. Để biết có bỏ sót hay không ta còn phải so kết quả dự đoán với nhãn thật."
      }
    },
    "dg04": {
      "reason": "F1 là trung bình điều hòa của Precision và Recall. Công thức lấy hai lần tích chia tổng. Khi hai tỷ lệ khác nhau, F1 nằm giữa chúng và nghiêng về tỷ lệ thấp hơn, nên cần kết quả trên 0,5 nhưng dưới trung bình cộng 0,65.",
      "work": "Tính tích 0,8 × 0,5 = 0,4. Nhân đôi thành 0,8. Mẫu số bằng 0,8 + 0,5 = 1,3. Chia 0,8 cho 1,3 cũng là chia 8 cho 13, được 0,61538… Chọn giá trị gần nhất 0,615.",
      "cases": {
        "A": "Cộng rồi chia đôi cho đúng 0,65. Cách này tính trung bình cộng, chưa tính trung bình của hai nghịch đảo theo định nghĩa F1.",
        "B": "Số 0,40 là kết quả nhân hai tỷ lệ. Nó còn nhỏ hơn cả 0,50 nên không thể là trung bình điều hòa của hai số dương đó.",
        "C": "Kiểm tra bằng số mẫu. Nếu báo 5, đúng 4 và thực tế có 8 dương, ta có 1 FP và 4 FN. Công thức đếm cho 2 × 4/(2 × 4 + 1 + 4) = 8/13.",
        "D": "Giữ Precision bằng 0,8. Nếu Recall cũng bằng 0,8 thì F1 bằng 0,8. Với Recall chỉ 0,5, ta đã bỏ sót một nửa số dương thật nên mức chung thấp hơn."
      },
      "cues": {
        "A": "0,65 nằm chính giữa 0,8 và 0,5. Trung bình điều hòa nghiêng về phía tỷ lệ nhỏ hơn khi hai số khác nhau.",
        "B": "0,8 × 0,5 = 0,4 mới là tích của hai tỷ lệ. F1 còn phải chuẩn hóa tích này bằng trung bình cộng của chúng.",
        "D": "Nếu giữ Precision ở 0,8 nhưng để Recall giảm dần về 0, đáp án này vẫn đứng yên. F1 phải phản ánh cả việc bỏ sót."
      }
    },
    "dg05": {
      "reason": "Vì máy luôn báo âm, mọi mẫu âm thật đều được đoán đúng và mọi mẫu dương thật đều bị bỏ sót. Accuracy nhìn cả tập nên bị chi phối bởi 990 mẫu âm. Recall dương chỉ xét 10 mẫu cần tìm.",
      "work": "Điền cột báo dương bằng 0 cho cả hai hàng. Cột báo âm có 10 FN và 990 TN. Tỷ lệ đúng chung là (0 + 990)/1.000 = 99%. Tỷ lệ tìm được dương thật là 0/(0 + 10) = 0%.",
      "cases": {
        "A": "Muốn Recall dương bằng 1 phải tìm được cả 10 dương thật. Máy này chỉ đạt mức 1 nếu xét tỷ lệ nhận ra lớp âm, vì nó nhận đủ 990 âm.",
        "B": "FP là trường hợp báo dương nhầm. Máy chưa hề báo dương, nên FP bằng 0. Có đúng 10 lỗi nhưng chúng đều là FN.",
        "C": "0,01 là 10/1.000, vừa là tỷ lệ lớp dương vừa là tỷ lệ sai của máy luôn báo âm. Đổi sang tỷ lệ đúng cần lấy 1 trừ số ấy.",
        "D": "Hai kết quả cùng đúng vì chúng trả lời về hai nhóm khác nhau. Chỉ báo 99% có thể che mất việc không tìm thấy bất cứ mẫu dương nào."
      },
      "cues": {
        "A": "Để tính Recall dương, chỉ nhìn 10 mẫu dương thật. Máy gọi tất cả là âm, nên tử số trong nhóm ấy bằng 0.",
        "B": "Muốn có báo động giả, trước tiên máy phải báo dương. Ở đây toàn bộ dự đoán đều âm nên không có lần nào như vậy.",
        "C": "10/1.000 đo phần bị phân loại nhầm. Muốn ra Accuracy, ta cần tỷ lệ của 990 mẫu còn lại được gọi đúng."
      }
    },
    "dg06": {
      "reason": "Micro-precision cho mỗi lượt dự đoán cùng trọng lượng. Hãy gộp số dự báo đúng của các lớp làm tử số và gộp toàn bộ dự báo, đúng lẫn nhầm, làm mẫu số. Chỉ chia sau khi cộng xong.",
      "work": "Lớp A có 8 đúng, 2 nhầm trong 10 lần máy báo A. Lớp B có 1 đúng, 1 nhầm trong 2 lần máy báo B. Tổng đúng 9, tổng nhầm 3. Micro-precision bằng 9/(9 + 3) = 0,75.",
      "cases": {
        "A": "Tương đương lấy 0,8 nhân 10 và 0,5 nhân 2, cộng rồi chia 12. Trọng số là số lần dự đoán vào mỗi lớp, nên lớp A có sức nặng gấp năm lớp B.",
        "B": "Mỗi lớp một phiếu cho (0,8 + 0,5)/2 = 0,65. Đó là macro-precision. Cách ấy cho hai dự báo B sức nặng tổng cộng ngang mười dự báo A.",
        "C": "Theo dõi riêng lớp B cho 1/2 = 0,5. Đây là thông tin hữu ích về lớp đó nhưng đã bỏ qua cả mười dự báo A.",
        "D": "Tích 0,8 × 0,5 bằng 0,4, thấp hơn cả hai tỷ lệ thành phần. Một tỷ lệ gộp từ hai nhóm có mẫu số dương phải nằm giữa hai tỷ lệ đó."
      },
      "cues": {
        "B": "Lấy trung bình sau khi tính riêng tỷ lệ cho từng lớp sẽ cho mỗi lớp cùng trọng lượng. Micro cho mỗi lượt báo dương cùng trọng lượng.",
        "C": "Theo dõi một lớp hiếm có thể cần thiết. Khi tính micro, những lần báo dương cho các lớp khác vẫn phải góp vào tổng.",
        "D": "Thử thêm một lớp có Precision bằng 0. Tích sẽ bằng 0 ngay cả khi các lớp khác đã có nhiều dự đoán dương đúng."
      }
    },
    "dg07": {
      "reason": "Macro-recall coi mỗi lớp quan trọng ngang nhau. Vì đề đã cho Recall của từng lớp, chỉ cần cộng hai tỷ lệ rồi chia số lớp. Không cần dựng lại ma trận nhầm lẫn.",
      "work": "Lớp một tìm được 90% số mẫu thật của nó, lớp hai tìm được 30%. Mỗi lớp có trọng số 1/2, nên kết quả là 0,5 × 0,90 + 0,5 × 0,30 = 0,45 + 0,15 = 0,60.",
      "cases": {
        "A": "Kết quả này chỉ báo cáo lớp đầu. Nếu cả lớp thứ hai cũng đạt 0,90 thì trung bình mới giữ ở 0,90.",
        "B": "Trên trục số, 0,60 cách 0,30 và 0,90 cùng 0,30. Đó là kiểm tra nhanh cho trung bình đều hai số.",
        "C": "0,27 sẽ là xác suất cả hai phép thử cùng thành công nếu chúng độc lập và có xác suất thành công 0,90 và 0,30. Macro-recall hỏi mức trung bình khi mỗi lớp được tính một lần.",
        "D": "Nếu hỏi tỷ lệ tìm đúng trên toàn bộ mẫu, cần biết số mẫu mỗi lớp. Chẳng hạn 90 mẫu lớp đầu và 10 mẫu lớp sau cho (81 + 3)/100 = 0,84, trong khi macro vẫn là 0,60."
      },
      "cues": {
        "A": "0,90 chỉ phản ánh khả năng tìm ra mẫu của lớp đầu tiên. Macro buộc cả lớp có Recall thấp cũng góp một phần ngang bằng.",
        "C": "Nhân hai tỷ lệ cho một kết quả còn nhỏ hơn cả mức thấp nhất là 0,30. Trung bình của hai lớp phải nằm giữa hai giá trị.",
        "D": "Số mẫu cần khi mỗi lớp đóng góp theo quy mô. Trong macro-recall mỗi lớp có đúng một lượt góp vào phép tính, bất kể số mẫu."
      }
    },
    "dg08": {
      "reason": "Mỗi mẫu có đúng một nhãn thật và nhận đúng một dự đoán. Đoán đúng tạo một TP cho lớp ấy. Đoán sai tạo một FP ở lớp đoán nhầm và một FN ở lớp thật. Vì gộp toàn bộ lớp, hai loại lỗi có tổng bằng nhau.",
      "work": "Trong bảng 10 mẫu, 6 A và 3 B được đoán đúng, 1 A bị đoán B. Tổng TP = 9, FP = 1 và FN = 1. Precision micro và Recall micro đều là 9/10. Trung bình điều hòa của hai số bằng nhau vẫn bằng 9/10, đúng bằng Accuracy.",
      "cases": {
        "A": "Tính riêng từng lớp trong bảng, F1 của A là 12/13, của B là 6/7. Trung bình đều khoảng 0,890, khác kết quả micro 0,9.",
        "B": "Có hai lớp và mười mẫu nên tỷ lệ này luôn là 0,2 kể cả khi sửa đúng lỗi cuối. Một chỉ số đo kết quả phải phản ánh việc vừa sửa đó.",
        "C": "Tổng quát nếu đúng m trên N mẫu thì cả hai tỷ lệ micro đều là m/N. Nếu cho phép dự đoán nhiều nhãn hoặc bỏ một số lớp khi gộp, lập luận đếm mỗi mẫu đúng một lần không còn bảo đảm.",
        "D": "Với 10 mẫu, để đạt 1 phải có đủ 10 dự đoán khớp nhãn. Đổi dự báo nhầm duy nhất từ B về A thì TP tăng từ 9 lên 10, cả FP lẫn FN giảm về 0. Lúc đó micro-F1 mới bằng 1."
      },
      "cues": {
        "A": "Micro cộng các lần đúng và nhầm trước, còn macro tính F1 từng lớp rồi mới chia đều cho số lớp. Hai cách có thể đặt trọng lượng khác nhau lên lớp hiếm.",
        "B": "Giữ nguyên số mẫu và số lớp rồi đảo hết dự đoán đúng thành sai. Phép chia này vẫn giữ nguyên dù chất lượng đã thay đổi.",
        "D": "“Đúng một lớp” trong đề nghĩa là chỉ đưa ra một nhãn cho mỗi mẫu. Nhãn duy nhất đó vẫn có thể khác nhãn thật."
      }
    },
    "dg09": {
      "reason": "Cần tìm số dòng trong phần kiểm tra. 25% nghĩa là cứ 100 dòng lấy 25 dòng để kiểm tra, tương đương lấy một phần tư dữ liệu. Tổng có 200 dòng nên có hai nhóm 100.",
      "work": "Tính 200 × 25/100 = 2 × 25 = 50 mẫu test. Phần học có 200 × 75/100 = 150 mẫu. Kiểm tra lại 50 + 150 = 200 và số mẫu học gấp ba số mẫu kiểm tra, đúng tỷ lệ 75 so với 25.",
      "cases": {
        "A": "Chia ngược 50 cho 200 được 0,25, tức 25%. Đây là số mẫu cần đếm, không còn là số phần trăm.",
        "B": "150 trả lời câu hỏi về train. Nếu đã tính được 150 trước, chỉ cần lấy 200 trừ đi phần đó để tìm test.",
        "C": "25 mẫu sẽ đúng nếu toàn tập có 100 dòng. Trong 200 dòng, 25 mẫu chỉ tương ứng 12,5%, bằng nửa yêu cầu.",
        "D": "Nếu giữ 25% làm test, cần 75/0,25 = 300 mẫu gốc mới thu được 75 mẫu test. Với 200 mẫu, lấy 75 sẽ chiếm 37,5%."
      },
      "cues": {
        "B": "150 chiếm ba phần tư tập dữ liệu. Đó là phần để học, còn câu hỏi yêu cầu phần giữ lại để kiểm tra.",
        "C": "25% nghĩa là lấy 25 trên mỗi 100 mẫu. Tập gốc ở đây chứa đến hai nhóm 100 mẫu.",
        "D": "75 là số phần trăm ở phía train. Ngay cả khi cần đếm mẫu train ta vẫn phải nhân tỷ lệ ấy với 200."
      }
    },
    "dg10": {
      "reason": "Chia phân tầng cố giữ tỷ lệ từng lớp gần với dữ liệu ban đầu ở cả hai phần. Với lớp dương hiếm, mục tiêu là tránh tình cờ dồn gần hết các mẫu dương vào một phía, khiến phía còn lại khó học hoặc khó đánh giá.",
      "work": "Trong 200 mẫu có 5% × 200 = 10 dương và 190 âm. Nếu lấy 20% làm test, lấy khoảng 2 dương và 38 âm, còn 8 dương và 152 âm để học. Kiểm tra 2/40 = 8/160 = 5%.",
      "cases": {
        "A": "Muốn 50% trên 40 mẫu test phải có 20 dương, nhiều hơn cả 10 mẫu dương gốc. Cân bằng lớp là yêu cầu khác với giữ tỷ lệ hiện có.",
        "B": "Hai phần có cùng tỷ lệ nhưng dùng các dòng khác nhau. Đưa lại đúng mẫu test vào train sẽ để máy học từ chính dữ liệu cần kiểm tra.",
        "C": "Dùng chữ “gần” vì số mẫu là số nguyên. Nếu test chỉ có 30 dòng, 5% là 1,5 dòng, nên phải phân bổ thành một số nguyên phù hợp.",
        "D": "Sau khi chia, tổng dương vẫn bằng 2 + 8 = 10. Tạo thêm hoặc nhân bản mẫu dương là một bước xử lý tập học riêng."
      },
      "cues": {
        "A": "Giữ cơ cấu lớp có nghĩa là cứ khoảng 100 mẫu có 5 dương như ban đầu. Đưa lên một nửa sẽ đổi hẳn tỷ lệ gốc.",
        "B": "Cần giữ gần nhau về tỷ lệ nhãn, không cần lặp lại chính người hay bản ghi đã dùng để học.",
        "D": "Chia phân tầng chỉ quyết định những mẫu dương đang có sẽ đi về phía nào. Muốn tăng số mẫu cần một bước khác."
      }
    },
    "dg11": {
      "reason": "Repeated hold-out tạo lại phép chia ngẫu nhiên ở mỗi lượt. Một dòng đã vào test ở lượt trước vẫn có cơ hội vào test ở lượt sau. K-fold chuẩn trong một vòng chia sẵn các phần rời nhau rồi lần lượt cất từng phần.",
      "work": "Có 6 mẫu A đến F. Lượt đầu giữ A,B để test. Lượt sau rút lại có thể giữ B,D. B được kiểm tra hai lần, C chưa lần nào. Với 3-fold chia thành AB, CD, EF thì mỗi mẫu chỉ nằm trong đúng một phần được giữ.",
      "cases": {
        "A": "Mỗi lượt vẫn cần tách phần học và phần kiểm tra. Được phép trùng giữa hai lượt không có nghĩa một dòng được dùng ở cả hai phía trong cùng lượt.",
        "B": "K-fold mới đặt mỗi dòng vào một phần duy nhất và luân phiên giữ từng phần. Trong bảng hai lượt hold-out, B được kiểm tra hai lần trong khi C chưa được kiểm tra lần nào.",
        "C": "Chẳng hạn điểm hai lượt là 0,8 và 0,9 thì trung bình là (0,8 + 0,9)/2 = 0,85. Nếu có mẫu khó ở cả hai lượt, mẫu ấy có thể làm giảm cả hai điểm.",
        "D": "Từ khóa “có thể” cho phép cả trường hợp không trùng. Nếu lượt hai giữ C,D thì hai tập test rời nhau, nhưng quy trình không bắt buộc phải rời nhau."
      },
      "cues": {
        "A": "Chữ “lặp” chỉ việc thực hiện lại phép tách. Muốn đo hiệu quả trên phần chưa thấy, trong mỗi lượt vẫn cần giữ riêng một nhóm.",
        "B": "Sau khi chia xong một lượt, hold-out lặp không gạch tên các mẫu đã được dùng để kiểm tra. Chúng vẫn có thể được chọn lại.",
        "C": "Hai tập kiểm tra có thể trùng vài mẫu mà ta vẫn tính được trung bình số học. Sự trùng nhau ảnh hưởng cách diễn giải độ tin cậy của kết quả."
      }
    },
    "dg12": {
      "reason": "K = 6 là số phần bằng nhau. Một lượt kiểm định chéo giữ một phần để xác thực, ghép năm phần còn lại để học. Đề hỏi số mẫu của **một lượt**, theo thứ tự train rồi validation.",
      "work": "Chia 120 dòng thành 6 phần được 20 dòng mỗi phần. Giữ phần VI có 20 dòng. Ghép I đến V được 5 × 20 = 100 dòng học. Sang lượt sau đổi phần được giữ lại, hai kích thước vẫn như cũ.",
      "cases": {
        "A": "Cặp này vẫn cộng bằng 120 nhưng đảo vai trò. Dùng một phần để học và năm phần để xác thực không phải cách chạy 6-fold thông thường.",
        "B": "Kiểm tra bằng hai phép tính khác nhau. Train bằng 120 − 20 = 100 và cũng bằng 5/6 × 120 = 100. Validation chiếm 1/6 còn lại.",
        "C": "Có thể học lại trên cả 120 mẫu sau khi chọn cấu hình. Trong lượt đang đánh giá, dùng cả 120 sẽ gồm luôn 20 mẫu cần giữ riêng.",
        "D": "Số 6 đếm số phần và cũng là số lượt trong một vòng. Số mẫu của một phần là 20. Nếu chỉ giữ 6 cùng 100 dòng học thì còn 14 dòng chưa được tính."
      },
      "cues": {
        "A": "20 là số mẫu trong một phần. Mỗi lượt chỉ giữ một phần để đánh giá và dùng năm phần còn lại để học. A đã đảo hai vai trò.",
        "C": "120 + 20 = 140 vượt tổng số mẫu. Trong cùng một lượt, 20 dòng dành để chấm không được có mặt trong phần dùng học.",
        "D": "6 có đơn vị là số phần. Muốn biết số mẫu trong một phần phải chia tổng số mẫu cho số phần đó."
      }
    },
    "dg13": {
      "reason": "LOOCV nghĩa là mỗi lượt để riêng đúng một quan sát và huấn luyện lại bằng tất cả các quan sát khác. Đổi dòng bị giữ lại là đổi tập học, nên trong quy trình chuẩn phải tính một lần khớp cho mỗi lựa chọn dòng.",
      "work": "Đánh số từ 1 đến 40. Lượt 1 học trên 2 đến 40, chấm dòng 1. Lượt 2 đưa dòng 1 trở lại và giữ dòng 2. Tiếp tục đến khi giữ dòng 40. Có 40 lượt, mỗi lượt dùng 39 dòng để học.",
      "cases": {
        "A": "Đếm theo số dự báo ngoài mẫu cần tạo. Mỗi lượt chỉ tạo một dự báo cho dòng giữ riêng, nên phải có đủ 40 lượt để mỗi dòng được chấm một lần.",
        "B": "Đánh số mẫu từ 1 đến 40. Nếu dừng sau khi lần lượt giữ các mẫu từ 1 đến 39, mẫu thứ 40 vẫn chưa một lần được chấm ngoài tập học.",
        "C": "Một lần khớp đủ cho hold-out với một cách chia cố định. Nó chưa xoay vòng qua tất cả các lựa chọn dòng cần giữ.",
        "D": "40 × 40 chỉ phù hợp nếu chẳng hạn có 40 cấu hình, mỗi cấu hình cần 40 lượt. Ở đây chỉ có một cấu hình và một lần học cho cả nhóm 39 mẫu trong mỗi lượt."
      },
      "cues": {
        "B": "Bỏ một trong 40 mẫu đúng là còn 39. Đây là kích thước dữ liệu đưa vào một lần fit. Đề hỏi phải lặp thao tác ấy bao nhiêu lần.",
        "C": "Chữ “một” trong leave-one-out chỉ số mẫu được giữ ở mỗi lượt. Mỗi mẫu còn phải có cơ hội làm mẫu được giữ đó.",
        "D": "Có 40 cách chọn mẫu giữ lại. Mỗi cách chỉ cần khớp một mô hình cho cấu hình đã cho, không cần khớp lại cho từng dòng."
      }
    },
    "dg14": {
      "reason": "C là mức phạt vi phạm của SVM. Thử nhiều C rồi chọn giá trị tốt nhất đã là một phần của quá trình học. Muốn điểm test phản ánh khả năng dự đoán dữ liệu mới, cần giữ test ngoài cả quyết định chọn C.",
      "work": "Giả sử ba giá trị C là 0,1, 1 và 10, đạt điểm xác thực trung bình 80%, 86%, 83% trong phần train. Chọn C = 1, khóa cả cách tiền xử lý và cấu hình, học lại trên phần phát triển rồi mới đo trên test. Nếu test đạt 82% thì báo 82%.",
      "cases": {
        "A": "Điểm cao nhất trên test có thể thuộc cấu hình tình cờ hợp với vài mẫu khó của chính tập đó. Dùng nó để chọn rồi báo lại cùng điểm sẽ dễ lạc quan.",
        "B": "Có thể thay một lần chia validation bằng nhiều lượt CV trong train. Trong mỗi lượt, cả phép chuẩn hóa cũng phải học từ phần học của lượt đó.",
        "C": "Bốc thăm sau khi xem điểm không bảo đảm rằng các lựa chọn trước đó, chẳng hạn phạm vi C còn giữ lại, chưa bị test ảnh hưởng. Hãy khóa quy tắc trước khi xem test.",
        "D": "Dù chưa dùng nhãn, trung bình và độ lệch chuẩn toàn tập đã chứa thông tin từ test. Cần tách tập rồi mới học phép chuẩn hóa trên phần thích hợp."
      },
      "cues": {
        "A": "Chọn mức C theo điểm test cao nhất đã đưa thông tin của test vào quyết định. Báo lại điểm thắng cuộc dễ đánh giá quá cao kết quả trên dữ liệu mới.",
        "C": "Yếu tố ngẫu nhiên không bảo đảm độc lập nếu đã xem lỗi test rồi mới quyết định cách chọn. Cần tách việc thử C khỏi phép đo cuối.",
        "D": "Bộ chuẩn hóa cũng học tham số từ dữ liệu. Dù chưa huấn luyện SVM, dùng cả test để tìm tâm và độ lệch chuẩn đã làm rò rỉ thông tin."
      }
    },
    "dg15": {
      "reason": "StandardScaler học hai số cho từng cột, trung bình và độ lệch chuẩn. Ở mỗi lượt K-fold, chỉ dùng phần train của lượt đó để tìm hai số. Sau đó dùng **cùng hai số** biến đổi cả train lẫn validation.",
      "work": "Cho train là 0 và 2, validation là 10. Trung bình train bằng 1. Độ lệch chuẩn theo cách chia cho 2 là căn của (1² + 1²)/2, bằng 1. Hai dòng học thành −1 và 1. Mẫu cần chấm thành (10 − 1)/1 = 9.",
      "cases": {
        "A": "Gộp cả 10 để tính trước thì trung bình thành (0 + 2 + 10)/3 = 4. Chính dòng đang kiểm tra đã kéo tâm mà mô hình dùng khi học từ 1 lên 4.",
        "B": "Nếu chỉ lấy 10 làm tâm thì trừ xong được 0, làm mất thông tin rằng giá trị ấy cách rất xa nhóm 0 và 2 dùng để học.",
        "C": "Đến lượt khác, dòng 10 có thể nằm trong train. Khi ấy được phép dùng nó để tính lại thống kê mới. Mỗi lượt có một bộ chuẩn hóa riêng.",
        "D": "Dùng hai tâm khác nhau làm tọa độ mất cùng ý nghĩa. Số 0 sau chuẩn hóa ở train chỉ giá trị gốc 1, còn ở validation lại chỉ 10."
      },
      "cues": {
        "A": "Một dòng được giữ để chấm vẫn có thể kéo trung bình của cả cột nếu fit trước khi chia. Như thế ngay dữ liệu học đã chịu ảnh hưởng của dòng ấy.",
        "B": "Khi triển khai, ta phải biến đổi dữ liệu mới bằng các thống kê đã có lúc học. Không thể giả sử có sẵn cả nhóm mẫu sắp được kiểm tra để học lại thang đo.",
        "D": "Mô hình đã học ý nghĩa của một đơn vị trên thang train. Đổi tâm và độ dài đơn vị khi chấm khiến cùng tọa độ có thể mang nghĩa khác."
      }
    },
    "dg16": {
      "reason": "Chọn mô hình (selection) trả lời nên dùng cấu hình nào. Đánh giá (assessment) ước lượng quy trình đã chọn sẽ đạt mức nào trên dữ liệu mới. Muốn trả lời câu thứ hai đáng tin, dữ liệu chấm cuối phải nằm ngoài việc chọn.",
      "work": "So cây sâu 3 và sâu 5 bằng validation được 82% và 86%, nên chọn sâu 5. Sau khi khóa cách học, chấm trên test độc lập được 83%. Số 86% giải thích lựa chọn, còn 83% là ước lượng hiệu năng cuối.",
      "cases": {
        "A": "Một cây có thể nhớ 100% dữ liệu học nhưng chỉ đúng 70% khi gặp mẫu mới. Điểm train cao không trả lời đủ hai câu hỏi trên.",
        "B": "Nếu xem kết quả test để quyết định dùng cây sâu 3 hay 5, test đã làm nhiệm vụ lựa chọn. Cần dữ liệu độc lập khác để kiểm tra lựa chọn đó.",
        "C": "Hai cây có thể được huấn luyện trên cùng số mẫu. Ta vẫn đang chọn mô hình vì độ sâu, mức phạt hoặc tập đặc trưng đều có thể là một phần cấu hình.",
        "D": "Trong kiểm định chéo lồng nhau, các lượt bên trong chọn cấu hình. Phần được giữ ở vòng ngoài đo kết quả của toàn bộ cách chọn và học ấy trên dữ liệu chưa dùng."
      },
      "cues": {
        "A": "Một điểm cao trên dữ liệu đã thấy chưa cho biết cấu hình nào dự báo tốt ngoài mẫu, cũng chưa đo được hiệu năng sau khi lựa chọn.",
        "B": "Muốn chấm trung thực một quy trình, ta phải xác định trước quy trình sẽ được chấm. Dùng điểm test để quyết định sau đó làm test mất vai trò độc lập.",
        "C": "Giữ nguyên số mẫu rồi thử thay độ sâu cây là đã có hai cấu hình cần so sánh. Như vậy phạm vi lựa chọn rộng hơn đếm số dòng."
      }
    },
    "dg17": {
      "reason": "Train rất cao cho thấy mô hình khớp tốt các mẫu đã thấy. Validation thấp cho thấy nhiều quyết định chưa áp dụng tốt cho mẫu mới. Nếu có thêm dữ liệu mà mức chênh giảm cùng lúc điểm validation tăng, giả thuyết mô hình nhạy với tập học là hợp lý.",
      "work": "Với 50 mẫu, hai điểm 99% và 65% cách nhau 34 điểm phần trăm. Với 500 mẫu, 95% và 85% cách nhau 10 điểm. Khoảng cách hẹp đi 24 điểm, trong đó validation tăng 20 còn train giảm 4. Như vậy ngoài việc hai đường gần nhau, kết quả trên mẫu riêng cũng tốt lên.",
      "cases": {
        "A": "Trục ngang trong đề biểu diễn số mẫu, không cho biết đã thay tốc độ học ra sao. Không thể đọc ra giá trị bằng 0 từ hai đường này.",
        "B": "Nếu mô hình quá nhạy với từng dòng, thêm dữ liệu đại diện có thể làm các quy luật ổn định hơn. Nên lặp phép chia và xem mức dao động để kiểm tra giả thuyết.",
        "C": "Ngay ở mức 85% vẫn có khoảng 15 lỗi trên mỗi 100 trường hợp xác thực. Điểm train cao chưa đồng nghĩa dự báo hoàn hảo ở ngoài mẫu.",
        "D": "Chênh lệch cũng có thể giảm nếu train tụt còn validation đứng yên. Hơn nữa dữ liệu bổ sung khác nguồn có thể cho kết quả khác, nên đồ thị không chứng minh quy luật cho mọi tập."
      },
      "cues": {
        "A": "Khoảng cách giữa hai đường cho biết mức chênh hiệu quả trên dữ liệu cũ và mới. Không có thông tin trực tiếp về giá trị tốc độ học.",
        "C": "Điểm train cao chỉ mô tả những mẫu mô hình đã thấy. Điểm validation thấp cho thấy vẫn có nhiều quyết định sai trên mẫu giữ lại.",
        "D": "Đường cong mô tả một quy trình trên dữ liệu cụ thể. Nếu mẫu mới chỉ lặp lại những gì máy đã biết, khoảng cách giữa hai đường ở bài khác có thể không thu hẹp."
      }
    },
    "dg18": {
      "reason": "Hai đường gần nhau chỉ nói chênh lệch nhỏ. Vì cả hai đều thấp và đã gần như nằm ngang, mô hình còn chưa mô tả tốt cả dữ liệu học. Hãy kiểm tra chất lượng dữ liệu, đặc trưng và thử một mô hình đủ linh hoạt hơn, rồi đối chiếu trên validation.",
      "work": "Ví dụ cần nhận ra các điểm có x gần 0. Hai đầu x = −2 và 2 đều là lớp 0, giữa x = 0 là lớp 1. Một ngưỡng trên x không thể tách riêng phần giữa. Thêm x² cho ba giá trị 4, 0, 4. Một ngưỡng x² < 1 nay tách được cả ba. Cần thử trên mẫu mới để biết cách này có dùng được lâu dài không.",
      "cases": {
        "A": "Giữ nguyên cách chia khi so lần đầu để xem thay đổi nào có tác dụng. Nếu train lẫn validation cùng tăng, đó là bằng chứng ủng hộ đặc trưng hoặc mô hình mới.",
        "B": "Giảm năng lực thường đáng thử khi train đã rất cao mà validation kém. Ở đây ngay cả train cũng thấp nên siết thêm có thể làm mô hình bỏ lỡ nhiều quy luật hơn.",
        "C": "So các phương án trên validation. Liên tục dùng test để chọn sẽ làm mất tính độc lập của lần đánh giá cuối mà chưa giải quyết được nguyên nhân điểm thấp.",
        "D": "Thêm nhiều bản sao của ba điểm vẫn không làm một ngưỡng trên x tách được phần giữa. Nếu thiếu thông tin hoặc có nhiễu nhãn, càng không thể bảo đảm 100%."
      },
      "cues": {
        "B": "Hai tập đều có điểm thấp nên ngay cả mẫu đã thấy mô hình cũng làm chưa tốt. Giảm khả năng biểu diễn thêm có thể làm vấn đề nặng hơn.",
        "C": "Xem đi xem lại kết quả test không thay đổi cách mô hình biểu diễn dữ liệu. Nó còn làm phép chấm cuối mất tính độc lập.",
        "D": "Đường đã gần ngang nghĩa là những lần thêm mẫu gần đây giúp rất ít. Không thể từ đó suy ra một mức hoàn hảo chắc chắn sẽ đến."
      }
    }
  }
};
