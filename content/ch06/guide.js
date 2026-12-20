COURSE[6].guide = {
  "lessons": {
    "kmeans": [
      "Hai xe đón khách ở km 0 và 10, có khách tại 1, 3, 8, 10. Mỗi khách tới xe gần nhất. Nên dời hai xe về đâu?",
      "Gán 1 và 3 cho xe trái, 8 và 10 cho xe phải. Đặt lại tại (1+3)/2 = 2 và (8+10)/2 = 9. Bốn khoảng cách đều bằng 1 nên tổng bình phương bằng 4. Gán lại không ai đổi xe, có thể dừng.",
      "Vì sao không nhất thiết dừng ở nhà một hành khách?",
      "Trung bình 2 và 9 đều không trong danh sách. K-means cho phép tâm mới miễn làm nhỏ tổng bình phương khoảng cách của nhóm.",
      [
        "s7-b1",
        "s7-b2",
        "s7-b4"
      ]
    ],
    "hoi-tu": [
      "Chọn hai điểm xuất phát để gom 0, 1, 9, 10. Nếu chọn cả hai ở đầu trái, lượt đầu xảy ra gì?",
      "Tâm 0 và 1 cho nhóm {0} và {1,9,10}. Tâm phải dời tới 20/3. Lượt sau 1 gần 0 hơn, nên tách thành hai cặp và cập nhật về 0,5 và 9,5. Bắt đầu bằng 0 và 10 đã có hai cặp đúng ngay lượt đầu.",
      "Chạy nhiều lần rồi chọn thế nào?",
      "Giữ K và thang đo cố định rồi so WCSS. Cách này giảm rủi ro chọn nghiệm xấu, không chứng minh đã tìm được tối ưu toàn cục.",
      [
        "s7-b3",
        "s7-b5"
      ]
    ],
    "dbscan": [
      "Có bốn nhà tại km 0, 1, 2 và 9. Trong bán kính 1 km, nhà nào thấy ít nhất 3 nhà tính cả mình?",
      "Nhà 1 thấy 0, 1, 2 nên là lõi. Nhà 0 và 2 chỉ thấy hai nhà nhưng ở gần lõi, là biên. Nhà 9 chỉ thấy chính nó và xa mọi lõi nên là nhiễu. Khoảng cách đúng bằng bán kính được tính.",
      "Nếu nâng yêu cầu lên 4 nhà?",
      "Không còn lõi nào. Cả bốn bị đánh dấu nhiễu theo cấu hình mới.",
      [
        "s7-b6",
        "s7-b7",
        "s7-b8"
      ]
    ],
    "pca-co-so": [
      "Hai điểm (2,4) và (4,8) cùng đi xa gốc. Muốn biết hai đại lượng thay đổi cùng hay ngược chiều thì nhìn gì?",
      "Tâm là (3,6). Trừ tâm được (−1,−2) và (1,2). Nhân từng cặp độ lệch rồi lấy trung bình được (2+2)/2 = 2. Đây là một ô ngoài đường chéo của bảng hiệp phương sai.",
      "Cộng 100 vào mọi số ở cột thứ nhất có đổi kết quả?",
      "Tâm cột cũng tăng 100 nên các độ lệch không thay đổi.",
      [
        "pca-t1"
      ]
    ],
    "pca-pho": [
      "Ba trục vuông góc có lượng biến thiên 6, 3 và 1. Chỉ cất được hai trục, giữ bao nhiêu phần trăm?",
      "Tổng là 10. Chọn hai phần lớn nhất 6 và 3, giữ 9/10 = 90%. Trị riêng là mức phương sai trên hướng riêng đơn vị tương ứng. Xếp giảm dần giúp lấy nhiều nhất với số trục cố định.",
      "Nếu muốn ít nhất 91%?",
      "Hai trục thiếu 1 điểm phần trăm, vẫn phải lấy cả ba. Không làm tròn xuống.",
      [
        "pca-t2"
      ]
    ],
    "pca-chieu": [
      "Điểm (4,2) cách tâm (2,1) bao xa theo phương ngang? Nếu quên phương dọc thì dựng lại ở đâu?",
      "Trừ tâm còn (2,1). Nhân với hướng (1,0) lấy 2. Đặt lại 2 bước ngang từ tâm đến (4,1). Đoạn mất đi dọc dài 1. Vì hình chiếu vuông góc nên đây là điểm gần nhất trên đường ngang qua tâm.",
      "Đổi hướng sang (−1,0) thì sao?",
      "Tọa độ thành −2, nhân trở lại với (−1,0) vẫn cho (2,0). Cộng tâm được cùng điểm.",
      [
        "pca-t1",
        "pca-t3"
      ]
    ]
  },
  "questions": {
    "7.1": [
      "Tìm xem máy có được cho biết nhóm đúng từng dòng hay không. K-means chỉ nhận đặc trưng và tự gán nhóm.",
      "Với ba số 0, 1, 9, người dạy yêu cầu chia hai nhóm. Người dạy đã cho nhãn chưa?",
      "Chưa. Có thể chia {0, 1} với {9} hoặc {0} với {1, 9}. Cả hai đều có hai nhóm. Biết K = 2 chưa cho biết cách nào đúng cho từng dòng."
    ],
    "7.2": [
      "Với 0, 2, 10, trung bình là 4, còn trung vị là 2. K-means cần đại diện giảm tổng bình phương.",
      "Thêm một điểm 0 vào cụm {0, 2, 10}. Tâm K-means và trung vị mới bằng bao nhiêu?",
      "Trung bình là (0 + 0 + 2 + 10)/4 = 3. Hai số ở giữa sau khi sắp xếp là 0 và 2 nên trung vị thường dùng là 1. Tại 3, tổng bình phương là 9 + 9 + 1 + 49 = 68. Tại 1 tổng này là 1 + 1 + 1 + 81 = 84."
    ],
    "7.3": [
      "Đo mỗi điểm tới chính tâm được gán, bình phương rồi cộng. Hai điểm 1 và 5 quanh 3 cho 4+4 = 8.",
      "Dời tâm về 1?",
      "0+16 = 16, cụm kém gọn hơn."
    ],
    "7.4": [
      "Gán tâm gần nhất không tăng lỗi. Lấy trung bình cũng không tăng lỗi. Số cách gán hữu hạn và phá hòa cố định giúp đạt điểm ổn định.",
      "Có thể dừng ở hai cách chia khác nhau với 0, 4, 5, 9 và K = 2 không?",
      "Có. Chia {0} và {4,5,9} cho tâm 0 và 6, ranh giới 3. Gán lại vẫn thế, WCSS = 4 + 1 + 9 = 14. Chia {0,4} và {5,9} cho tâm 2 và 7, ranh giới 4,5. Gán lại cũng không đổi nhưng WCSS = 4 + 4 + 4 + 4 = 16. Cách thứ hai ổn định mà chưa tốt nhất."
    ],
    "7.5": [
      "Cộng riêng từng tọa độ rồi chia số điểm. (1,4) và (5,2) có tâm (3,3).",
      "Thêm (3,9)?",
      "Tâm là (9/3,15/3) = (3,5)."
    ],
    "7.6": [
      "Tâm đầu quyết định lượt gán đầu. Những nhóm khác nhau kéo trung bình theo các phía khác nhau.",
      "So hai lần cùng K có WCSS 18 và 12?",
      "Giữ lần 12 theo mục tiêu K-means nếu cùng dữ liệu và thang đo."
    ],
    "7.7": [
      "Bình phương khoảng cách tới tâm gần nhất đã chọn để tạo trọng số rút. Khoảng cách 1 và 3 cho trọng số 1 và 9.",
      "Điểm xa chắc chắn được chọn?",
      "Chỉ với xác suất 9/10 nếu còn đúng hai ứng viên ấy."
    ],
    "7.8": [
      "Mỗi điểm so với K tâm, mỗi lần so đọc d tọa độ. N = 10, K = 3, d = 2 cần 60 cặp tọa độ.",
      "Chạy 5 vòng cùng kích thước?",
      "Phần tính khoảng cách xét khoảng 300 cặp."
    ],
    "7.9": [
      "Thêm một tâm vẫn có thể giữ nguyên mọi tâm cũ. Khoảng cách tới tâm gần nhất không thể lớn hơn trước. Nếu cần cụm không rỗng, tách nhóm rồi tối ưu lại cũng không làm tăng tổng.",
      "Dữ liệu 2, 2, 9, 9. Từ hai lên ba cụm có giảm nghiêm ngặt?",
      "Hai cụm đã cho 0. Tách hai số 2 thành hai nhóm cùng tâm vẫn được 0. Một lần chạy Lloyd chưa chắc đạt tối ưu ấy."
    ],
    "7.10": [
      "Vùng gần một tâm hơn các tâm còn lại có biên thẳng. Cụm cong ôm nhau khó tái hiện với mỗi cụm một tâm.",
      "Dữ liệu hai vầng trăng nên thử gì?",
      "Thử nối các vùng đủ dày bằng DBSCAN và kiểm tra tham số lân cận."
    ],
    "7.11": [
      "Điểm 4 tới tâm 1 và 6 có khoảng cách 3 và 2. Bình phương thành 9 và 4 vẫn giữ thứ tự.",
      "Điểm 3,5 thì sao?",
      "Cả hai cách 2,5. Cần quy tắc phá hòa cố định."
    ],
    "7.12": [
      "Trung bình đi với tổng bình phương Euclid. Đổi sang tổng trị tuyệt đối thì trung vị có thể tốt hơn.",
      "Nếu cụm trên trục số gồm 0, 0, 12, trung bình và trung vị khác nhau thế nào khi đo tổng khoảng cách tuyệt đối?",
      "Trung bình 4 cho tổng 4 + 4 + 8 = 16. Trung vị 0 chỉ cho 0 + 0 + 12 = 12. Trung vị vẫn thắng theo cách đo này."
    ],
    "7.13": [
      "WCSS theo K = 1,2,3,4 là 100, 35, 30, 28. Lợi ích giảm mạnh sau lần tách đầu.",
      "Nếu dãy WCSS tại K = 1, 2, 3, 4 là 100, 65, 32, 30 thì nên thử khuỷu nào?",
      "Mức giảm lần lượt là 35, 33 và 2. Sau K = 3, lợi ích mới giảm rõ rệt nên 3 là giá trị đáng thử."
    ],
    "7.14": [
      "Hai vòng đồng tâm có thể cùng trung bình. Đường trung trực giữa hai tâm khác nhau không bao kín vòng trong.",
      "Nếu thêm đặc trưng bán kính?",
      "Khoảng cách tới gốc có thể tách hai vòng bằng một ngưỡng."
    ],
    "7.15": [
      "Inertia cộng bình phương, không lấy căn hay chia số mẫu. Khoảng cách 3 và 4 cho 9+16 = 25.",
      "Trung bình bình phương tương ứng?",
      "25/2 = 12,5, khác tổng mà thuộc tính inertia báo."
    ],
    "7.16": [
      "Không điểm nào về cụm thì mẫu số cập nhật tâm bằng 0. Cần chính sách xử lý riêng.",
      "Muốn vẫn đủ K tâm?",
      "Có thể đặt lại tâm tại một điểm có lỗi lớn rồi gán lại."
    ],
    "7.17": [
      "Nhóm gồm hai khách ở 0 và 6. K-means đặt tâm 3. Medoid buộc phải là khách có thật.",
      "Medoid nào được chọn?",
      "0 hoặc 6 đều đạt tổng khoảng cách 6, cần phá hòa."
    ],
    "7.18": [
      "Điểm cố định nghĩa là áp dụng lại phép gán và cập nhật vẫn ra cùng trạng thái với cùng quy tắc.",
      "Nếu chỉ dừng vì hết giới hạn vòng?",
      "Chưa chắc cố định. Chạy thêm vẫn có thể đổi nhóm."
    ],
    "7.19": [
      "Gán nhóm rồi ước lượng lại tâm giống hai pha của EM. Gaussian cầu cùng phương sai và trọng số bằng nhau ưu tiên tâm gần nhất.",
      "Khác gì với EM mềm?",
      "EM có thể chia trách nhiệm 0,7 và 0,3. Lloyd chọn hẳn một cụm."
    ],
    "7.20": [
      "Chênh 1 triệu đồng ghi bằng đồng đóng góp 10¹² vào khoảng cách bình phương. Chênh 10 tuổi chỉ góp 100.",
      "Nếu đã ghi thu nhập theo triệu?",
      "Kiểm tra độ trải và ý nghĩa trước. Chuẩn hóa hữu ích khi muốn cân bằng ảnh hưởng, không phải quy luật bắt buộc."
    ],
    "7.21": [
      "Đọc theo ý nghĩa. Density là mật độ, Spatial là không gian, Noise là các điểm không ghép được vào vùng đủ dày.",
      "Chữ N trong DBSCAN nhắc ta kiểm tra điều gì ở một điểm đứng một mình?",
      "N là Noise, tức nhiễu. Với minPts bằng 3, một điểm cách mọi điểm khác xa hơn ε chỉ đếm được chính mình. Nó không đủ làm lõi và cũng không ở cạnh lõi nào nên là nhiễu."
    ],
    "7.22": [
      "Chọn cách đo, bán kính ε và số điểm tối thiểu. Sau khi nối vùng lõi mới đếm được số cụm.",
      "Nếu không có lõi?",
      "Có thể kết thúc với 0 cụm và mọi mẫu là nhiễu."
    ],
    "7.23": [
      "Đặt vòng tròn quanh chính điểm xét, tính cả tâm và vành. Đủ minPts thì là lõi.",
      "minPts = 4, có 3 hàng xóm khác?",
      "Cộng chính nó thành 4, vừa đủ."
    ],
    "7.24": [
      "Kiểm hai điều kiện theo thứ tự. Không đủ đông để là lõi, nhưng có một lõi cách không quá ε.",
      "Nếu đủ minPts và nằm sát mép hình?",
      "Vẫn là lõi theo số đếm, bất kể trông giống điểm biên."
    ],
    "7.25": [
      "Có thể đi xa hơn ε nhờ chuỗi các lõi kế tiếp cách nhau không quá ε. Mở rộng đến khi không thêm được điểm nào.",
      "Một điểm biên có tiếp tục mở rộng không?",
      "Không, chỉ lõi mới mở rộng lân cận."
    ],
    "7.26": [
      "Sau khi duyệt hết, điểm không là lõi và không tới được từ lõi được xem là nhiễu.",
      "Đánh dấu nhiễu ban đầu có thể đổi không?",
      "Có. Khi tìm thấy lõi gần bên, điểm có thể nhận vai trò biên."
    ],
    "7.27": [
      "Mật độ nối các đoạn cong và cho phép để riêng điểm lẻ. Không cần khai báo số nhóm trước.",
      "Có nghĩa là khỏi chỉnh tham số?",
      "Vẫn phải chọn ε, minPts và cách đo."
    ],
    "7.28": [
      "Một bán kính nhỏ đủ cho vùng dày nhưng cắt vụn vùng thưa. Bán kính lớn lại nối nhầm hai vùng dày.",
      "Nên kiểm tra độ nhạy thế nào?",
      "Giữ minPts, thay ε quanh giá trị đang dùng và so số cụm cùng tỷ lệ nhiễu."
    ],
    "7.29": [
      "Tăng bán kính làm nhiều điểm lọt vào cùng lân cận và có thể hình thành cầu lõi nối hai cụm.",
      "ε phủ toàn tập và minPts ≤ N?",
      "Mọi điểm là lõi, cùng một cụm."
    ],
    "7.30": [
      "Cố định lân cận. Điểm có 4 hàng xóm tính cả mình qua ngưỡng 4 nhưng trượt ngưỡng 5. Điểm đã trượt không thể đỗ lại khi nâng chuẩn.",
      "Nếu mọi lân cận có 6 điểm?",
      "Tăng từ 4 lên 5 không làm mất lõi nào."
    ],
    "pca01": [
      "Hai quan sát 101 và 103 có tâm 102. Trừ tâm được −1 và 1, thấy rõ độ trải thay vì khoảng cách rất lớn đến 0.",
      "Trừ tâm có tự đưa phương sai về 1?",
      "Không. Dữ liệu 100,104 cho độ lệch ±2 và phương sai 4 theo 1/N."
    ],
    "pca02": [
      "Mỗi cột là mẫu. Ghép (d × N)(N × d) để còn d × d, rồi chia N. Ô (i,j) lấy trung bình tích độ lệch hai hàng.",
      "d = 3, N = 10. Nhân ngược được gì?",
      "Ma trận 10 × 10 so các mẫu, khác bảng 3 × 3 so các đặc trưng."
    ],
    "pca03": [
      "Đặt x lần lượt bằng −1, 0, 1. Đặt y gốc = x², rồi trừ trung bình 2/3 để được cột đã định tâm. Biết x xác định chính xác y, nhưng các tích trái dấu trong bảng triệt tiêu nhau.",
      "Nếu x = 0, y gốc và y sau khi trừ trung bình bằng bao nhiêu?",
      "Bình phương 0 được y gốc = 0, rồi trừ 2/3 được −2/3. Chỉ cần biết x, ta xác định được cả hai giá trị. Hiệp phương sai bằng 0 vẫn có thể đi cùng quan hệ cong này."
    ],
    "pca04": [
      "Chiếu bằng uᵀx, bình phương rồi lấy trung bình các mẫu đã định tâm. Gom phần x xᵀ ở giữa được uᵀSu.",
      "S chéo (4,1), u = (0,1)?",
      "Chỉ lấy phần tử thứ hai, phương sai 1. Tổng hai phương sai là 5."
    ],
    "pca05": [
      "Cộng tất cả trị riêng làm mẫu số. Trục lớn nhất giữ 8/(8+2+0) = 80%.",
      "Giữ hai trục?",
      "10/10 = 100%, vì trục cuối không có biến thiên."
    ],
    "pca06": [
      "Tổng 16. Cần ít nhất 12,8. Một trục cho 9, hai trục cho 13, vượt mốc lần đầu.",
      "Nếu đòi 90%?",
      "Cần 14,4. Lấy ba trục được 15."
    ],
    "pca07": [
      "Trừ tâm trước. (4,2) − (2,1) = (2,1). Nhân với (1,0) được 2 × 1 + 1 × 0.",
      "Đổi sang hướng (0,1)?",
      "Tọa độ là 1, tức độ lệch dọc."
    ],
    "pca08": [
      "Nhân tọa độ 2 với trục ngang được (2,0). Cộng tâm (2,1) để quay lại hệ gốc.",
      "Nếu z = 0?",
      "Dựng lại đúng tâm (2,1)."
    ],
    "pca09": [
      "u đổi dấu khiến z đổi dấu. Trong tích uz, hai dấu âm nhân nhau thành dương.",
      "Nếu điểm số ban đầu bằng 3?",
      "Điểm số mới −3 và bình phương vẫn bằng 9."
    ],
    "pca10": [
      "Giữ 5 và 3, bỏ 1. Tổng trị riêng bị bỏ là sai số bình phương trung bình, chưa chia tổng phương sai lần nữa.",
      "Chỉ giữ trục đầu?",
      "Sai số là 3 + 1 = 4. Tỷ lệ mất mới là 4/9."
    ],
    "pca11": [
      "Đổi mét sang cm nhân độ lệch với 100, phương sai với 10.000. Hướng lớn nhất có thể đổi chỉ do cách ghi.",
      "Tính hệ số chuẩn hóa ở đâu?",
      "Dùng train, giữ cố định để biến đổi dữ liệu mới, tránh nhìn trước test."
    ],
    "pca12": [
      "Trải ảnh thành một cột cường độ sáng. Một hướng riêng mô tả các pixel thường thay đổi cùng nhau quanh ảnh trung bình.",
      "Hệ số chiếu bằng 0 trên mọi hướng giữ lại?",
      "Tái tạo ra khuôn mặt trung bình, chưa chắc trùng ảnh thật."
    ]
  },
  "notes": {
    "7.1": {
      "C": "Kết hợp một phần nhỏ mẫu có nhãn với phần lớn mẫu chưa có nhãn. K-means gốc không dùng nhãn nào.",
      "D": "Tác tử tương tác với môi trường nhận phần thưởng/phạt (reward) để học chính sách hành động.",
      "A": "Hai điểm 2 và 3 có thể được gán vào cùng một cụm mà không có cột đáp án nào cho biết trước điều đó."
    },
    "7.2": {
      "B": "Dùng trung vị (median) từng tọa độ là thuật toán **K-medians** (tối ưu khoảng cách Manhattan $L_1$, bền với ngoại lai hơn).",
      "D": "Medoid là mẫu thật có tổng độ bất tương đồng tới các mẫu trong cụm nhỏ nhất. Nói chung cần xét tổng ấy thay vì chỉ tìm mẫu sát trung bình.",
      "A": "Với 0, 2, 10, lấy điểm 10 làm tâm cho tổng 100 + 64 + 0 = 164. Dùng trung bình 4 chỉ còn 56."
    },
    "7.3": {
      "C": "Silhouette là chỉ số dùng để *đánh giá* chất lượng phân cụm sau khi chạy xong (chạy từ $-1$ đến $+1$), không phải hàm mục tiêu mà thuật toán Lloyd tối ưu trực tiếp.",
      "D": "Là hàm mục tiêu cần *cực đại hóa* trong các mô hình xác suất như Logistic Regression hoặc mô hình hỗn hợp Gaussian (GMM / EM).",
      "A": "Nếu chỉ giảm khoảng cách giữa các tâm thì cho chúng trùng nhau đã đạt 0, dù các điểm vẫn có thể cách tâm rất xa."
    },
    "7.4": {
      "B": "Cố định cách phá hòa. Mỗi lần dời một tâm khác trung bình về đúng trung bình của cụm không rỗng, WCSS giảm nghiêm ngặt. Số phân hoạch hữu hạn. Nếu các tâm không đổi thì phép gán tiếp theo cũng giữ nguyên.",
      "D": "Điểm nhiễu/ngoại lai làm kéo lệch tâm cụm (kết quả xấu đi), nhưng thuật toán vẫn dừng bình thường sau hữu hạn bước.",
      "A": "Với 0, 4, 10 và hai tâm 0, 7, hai nhóm {0} và {4,10} đã ổn định, tổng là 18. Chọn hai tâm 2, 10 lại được tổng 8."
    },
    "7.5": {
      "A": "Cụm có các điểm 0, 4, 5 và tâm cũ 0. Lấy điểm gần tâm cũ nhất giữ nguyên 0, tổng bình phương lỗi 41. Lấy trung bình 3 cho 9 + 1 + 4 = 14.",
      "B": "Dùng cho K-medians (tối ưu khoảng cách $L_1$), không phải K-means ($L_2^2$).",
      "D": "Vì có ngay công thức nghiệm đóng (trung bình cộng) cực nhanh nên K-means cơ bản (Lloyd) không cần chạy lặp Gradient Descent ở bước cập nhật tâm."
    },
    "7.6": {
      "D": "Khoảng cách Euclid không hề loại bỏ được các cực tiểu cục bộ của bài toán phân hoạch.",
      "A": "Thử cùng tập 0, 4, 10 với hai cặp tâm 0, 7 và 2, 10. Mỗi cặp đều tự giữ nhóm của nó khi gán lại, nhưng cách gom khác nhau.",
      "C": "Hai cặp tâm trên đều có thể dừng ngay sau khi kiểm tra lại nhóm. Tuy số lượt như nhau, lỗi 18 lớn hơn 8."
    },
    "7.7": {
      "A": "Đó là khởi tạo ngẫu nhiên thông thường (`init=\"random\"`), không phải K-means++.",
      "B": "Tâm đầu được rút từ chính các mẫu. Với dữ liệu 5, 6, 8 thì gốc 0 không có trong danh sách để rút.",
      "D": "Chưa biết biên thật của các nhóm lúc khởi tạo. Đại lượng tính được là khoảng cách đến tâm đã lấy gần nhất."
    },
    "7.8": {
      "A": "Mới chỉ tính chi phí của riêng Pha 2 (cập nhật tâm), bỏ quên việc phải so từng điểm với $K$ tâm ở Pha 1.",
      "D": "Là độ phức tạp của thuật toán sắp xếp (như Merge Sort / Quick Sort), không phải K-means.",
      "C": "K² gợi việc so mọi cặp tâm. Bước tốn công ở đây là so từng điểm dữ liệu với mọi tâm. Giữ K và tăng N thì chi phí vẫn tăng."
    },
    "7.10": {
      "A": "K-means vẫn tính được khoảng cách Euclid trong không gian nhiều chiều (như $d = 100$ hay $1000$).",
      "C": "Nếu cố định bộ tâm khởi đầu (`random_state`) và quy tắc phá hòa, K-means cho ra kết quả giống hệt nhau $100\\%$.",
      "D": "K-means có độ phức tạp $O(NKd)$ tuyến tính theo $N$ nên chạy cực tốt trên hàng triệu điểm.",
      "B": "Vùng Voronoi của một tâm là tất cả vị trí gần tâm ấy nhất. Trên thước có tâm 0 và 10, vạch 5 chia hai vùng. Trong mặt phẳng, vạch đó thành đường thẳng. Một vòng tròn ôm quanh vòng nhỏ cần ranh giới khác."
    },
    "7.11": {
      "A": "Điểm 2 cách tâm 1 một đơn vị, cách tâm 8 sáu đơn vị. Gán về tâm xa làm đóng góp vào WCSS là 36 thay vì 1. Khi hai khoảng cách bằng nhau thì hai cách cùng chi phí.",
      "C": "Gom nhóm theo mật độ là cơ chế của **DBSCAN**, không phải K-means.",
      "D": "K-means không tối ưu trực tiếp chỉ số Silhouette ở từng bước gán."
    },
    "7.13": {
      "B": "Phân cụm là học không giám sát (không có nhãn thật $y$) nên không tính được Accuracy phân lớp.",
      "C": "Thường dùng cho mô hình GMM (kết hợp tiêu chí AIC / BIC), không phải đồ thị Elbow của K-means.",
      "D": "K điểm đại diện ổn định chỉ nói thuật toán đã dừng tại K đang thử. Ta còn phải so lỗi ở nhiều K để chọn số cụm."
    },
    "7.14": {
      "A": "Không thể tách 2 vòng đồng tâm bằng đường thẳng trung trực.",
      "C": "Tăng $K$ chỉ chia 2 vòng tròn thành nhiều mảnh bánh pizza nhỏ rời rạc chứ không gom được thành đúng 2 vòng.",
      "D": "K-means vẫn chạy bình thường và vẫn trả về kết quả phân hoạch (chỉ là kết quả đó bị sai cấu trúc thật)."
    },
    "7.15": {
      "A": "Thiếu chữ **\"bình phương\"**. Ví dụ điểm cách tâm $3$ đơn vị đóng góp $3^2 = 9$ vào `inertia_`, không phải $3$.",
      "C": "`n_iter_` đếm số vòng lặp. `inertia_` là tổng bình phương khoảng cách cuối. Hai lần chạy cùng ba vòng vẫn có thể dừng ở hai bộ tâm có lỗi khác nhau.",
      "D": "Học không giám sát không có nhãn thật nên không có khái niệm đếm điểm gán sai."
    },
    "7.16": {
      "A": "Không cần phải dừng ngang thuật toán khi vẫn có thể tái khởi tạo tâm để tối ưu tiếp.",
      "D": "Ví dụ hai cụm ở 0 và 10 đang có sai số 0. Gộp mọi điểm 0, 10 vào một cụm thì tâm 5 cho WCSS = 25 + 25 = 50 và các cụm khác lại rỗng. Cách này chưa giải quyết được yêu cầu giữ đủ nhóm.",
      "B": "Giữ tâm cũ là một cách xử lý, nhưng nếu các tâm khác không đổi thì nó có thể tiếp tục không nhận điểm nào."
    },
    "7.17": {
      "A": "Đây là đặc điểm của **k-medoids**, bị nói ngược sang K-means.",
      "C": "K-means chuẩn dùng khoảng cách Euclid, không bắt buộc dùng Mahalanobis.",
      "D": "Cả K-means lẫn k-medoids đều bắt buộc phải chỉ định trước số cụm $K$."
    },
    "7.22": {
      "A": "ε là bán kính cần chọn. Ví dụ hai điểm cách 1,5 sẽ ở ngoài lân cận của nhau nếu ε = 1 và nằm trong nếu ε = 2.",
      "B": "Số lượng điểm tối thiểu phải có trong bán kính $\\varepsilon$ để một điểm được công nhận là **Điểm lõi (Core point)**.",
      "D": "Đổi cách đo có thể làm đổi cả tập hàng xóm. Từ (0,0) tới (1,1) dài √2 theo Euclid nhưng dài 2 theo Manhattan."
    },
    "7.23": {
      "A": "Một điểm ở rìa cụm nhưng vẫn đứng cạnh đủ $\\text{minPts}$ điểm khác vẫn là core point. Không cần nằm ở tâm hình học.",
      "C": "Chỉ cần có đủ $\\text{minPts}$ điểm trong bán kính $\\varepsilon$, hoàn toàn không cần cách *mọi điểm trong cả bộ dữ liệu* $\\le \\varepsilon$.",
      "D": "Với minPts = 3, một điểm cô lập chỉ đếm được 1. Trường hợp đặc biệt minPts = 1 mới cho phép nó tự làm lõi."
    },
    "7.24": {
      "A": "Tên “biên” ở đây được xác định bằng số hàng xóm. Một điểm nằm ngoài cùng bên trái vẫn có thể là lõi nếu đủ nhiều điểm sát bên phải của nó.",
      "C": "Với các điểm 0, 1, 2 và ε = 1, minPts = 3, điểm 0 chỉ thấy hai điểm nhưng nằm cạnh lõi 1. Nó vào cụm nhờ lõi nên là biên.",
      "D": "Nếu có đủ $\\text{minPts}$ điểm trong $\\varepsilon$-lân cận (tính cả chính nó) thì nó đã là **core point** rồi."
    },
    "7.25": {
      "D": "K-means và DBSCAN là hai thuật toán độc lập với tiêu chí gom cụm khác hẳn nhau.",
      "A": "Với chuỗi điểm cách nhau 1 và ε = 1, minPts = 2, các điểm đầu và cuối có thể cách nhau rất xa nhưng vẫn cùng cụm.",
      "C": "Bốn điểm ở 0, 1, 2, 3 nối thành chuỗi với ε = 1 và minPts = 2. Một quả cầu bán kính 1 chỉ có đường kính 2, không thể chứa cả hai đầu cách nhau 3."
    },
    "7.26": {
      "B": "Đã là nhiễu thì bị tách hẳn ra ngoài cụm, và DBSCAN không dùng tâm.",
      "C": "Đặt ba điểm ở 0 rồi 0,1 rồi 0,2. Với ε = 0,3 và minPts = 3, mỗi điểm nhìn thấy cả ba. Cụm này chỉ có lõi, không có điểm biên và cũng không có nhiễu.",
      "D": "Nếu số đếm lớn nhất đã đủ ngưỡng thì điểm đó là lõi. Nếu mọi số đếm đều dưới ngưỡng thì toàn bộ tập đều là nhiễu. Chỉ xếp hạng mật độ không đủ."
    },
    "7.27": {
      "A": "Nếu có N điểm và quét toàn bộ, mỗi điểm phải so với cả N điểm. Khoảng cách Euclid cần d tọa độ nên chi phí cỡ N²d. Thời gian so với K-means còn tùy K, số vòng lặp và cách tìm lân cận.",
      "C": "Không cần K nhưng vẫn phải chọn ε và minPts. Chẳng hạn hai vòng có thể bị nhập thành một nếu tăng ε đến mức có chuỗi điểm lõi nối hai vòng.",
      "D": "Thêm nhiều cột không mang thông tin có thể khiến khoảng cách giữa các điểm khó phân biệt. Cần xem lại thang đo và đặc trưng."
    },
    "7.28": {
      "C": "Các vùng gán theo tâm của K-means dễ cắt ngang một vành tròn. DBSCAN có thể lần theo vành nếu các lân cận đủ dày và tách được hai vùng.",
      "D": "Nếu hai trục ngang và dọc đều đo bằng mét trên mặt phẳng, khoảng cách Euclid có sẵn ý nghĩa. Chuẩn hóa riêng từng trục có thể làm sai ý nghĩa của bán kính đo bằng mét.",
      "A": "Thử 1.001 điểm nằm gần nhau. Điều kiện đếm lõi vẫn hoàn toàn xác định. Chi phí bộ nhớ và thời gian mới là giới hạn thực tế."
    },
    "7.9": {
      "A": "Với 0, 2, một tâm tại 1 cho lỗi 2. Đặt hai tâm lên hai điểm cho lỗi 0, bác bỏ xu hướng luôn tăng.",
      "C": "Chính cặp 0 và 2 cũng cho ví dụ giảm thật sự. Chỉ khi thêm tâm không giúp rút ngắn khoảng cách thì mới giữ nguyên.",
      "D": "Một đồ thị nhô lên có thể do lần chạy sau khởi tạo kém. Không được lấy một lần chạy làm giá trị nhỏ nhất của mọi cách đặt tâm."
    },
    "7.12": {
      "B": "Với 0, 0, 9, trung vị 0 cho tổng khoảng cách Manhattan 9, còn trung bình 3 cho 12. Hai mục tiêu không dùng chung nghiệm nói chung.",
      "C": "Để dùng một độ đo khác, phải tìm đại diện làm nhỏ tổng chi phí theo độ đo ấy. Không thể giữ công thức trung bình vô điều kiện.",
      "D": "Hai vector (1,0) và (100,0) cùng hướng nên cosine của góc giữa chúng bằng 1, nhưng khoảng cách Euclid lại là 99."
    },
    "7.18": {
      "A": "Khi danh sách thành viên không đổi, cộng lại cùng các số và chia cùng mẫu số phải được tâm cũ.",
      "B": "Mỗi điểm vẫn thấy cùng bộ khoảng cách. Nếu cách phá hòa cố định, không có lý do đổi nhãn.",
      "D": "Thay lại cùng tâm và cùng nhóm vào tổng bình phương sẽ ra cùng một giá trị."
    },
    "7.19": {
      "A": "Boosting cộng một mô hình sửa sai vào tổ hợp. K-means thay tâm và nhóm, không cộng cây dự báo mới.",
      "C": "SVM dùng nhãn để tìm mặt phân cách lề lớn. Một cụm Gaussian mô tả cách các điểm phân bố quanh tâm.",
      "D": "Logistic ước lượng xác suất một nhãn đã biết. Trong phân cụm, danh tính thành phần sinh ra mỗi mẫu lại chưa quan sát được.",
      "B": "Với hai tâm cách điểm lần lượt 1 và 3 đơn vị, mô hình hai đám mây tròn, cùng độ trải và trọng số sẽ ưu tiên tâm gần hơn. Thu hẹp cả hai đám mây làm ưu thế này rõ dần. Khi không có hòa, giới hạn gán hẳn vào tâm gần hơn giải thích mối liên hệ với K-means."
    },
    "7.20": {
      "A": "Không chuẩn hóa có thể hợp lý nếu cách đo hiện tại phản ánh đúng mức quan trọng mong muốn. Muốn cân bằng hai biến, cần xem cả đơn vị lẫn độ trải.",
      "C": "Thêm tâm không đổi phép cộng hai bình phương. Cột thang lớn vẫn có thể chi phối từng lần gán.",
      "D": "Cosine chủ yếu so hướng. Hai khách có cả tuổi và thu nhập gấp đôi nhau có thể cùng hướng dù rất xa nhau về mức tuyệt đối."
    },
    "7.21": {
      "B": "Sampling nghĩa là lấy mẫu. DBSCAN kiểm tra mật độ quanh điểm, không cần rút một tập mẫu đại diện.",
      "C": "Distance có tham gia phép đo lân cận nhưng chữ D trong tên chỉ Density. Hai điểm gần nhau chưa đủ để thành một lõi nếu ngưỡng là 5.",
      "D": "Network gợi mô hình học trọng số kết nối. Ở đây N chỉ Noise, tức những điểm có thể nằm ngoài mọi cụm."
    },
    "7.29": {
      "A": "Nhiều cụm nhỏ thường xuất hiện khi bán kính quá hẹp, làm đứt đường nối giữa các lõi.",
      "C": "Với 5 điểm, minPts = 3 và bán kính phủ cả tập, mỗi điểm thấy 5 điểm, đủ làm lõi.",
      "D": "Hai nhóm cách nhau 10 có thể rời nhau ở ε = 1 nhưng nối khi ε vượt mọi khoảng cách trong tập."
    },
    "7.30": {
      "A": "Điểm có 3 láng giềng tính cả mình không thể từ trượt ngưỡng 4 sang đạt ngưỡng 5.",
      "C": "Nếu một lân cận có đúng 4 điểm thì tăng ngưỡng từ 4 lên 5 làm mất ít nhất một lõi.",
      "D": "Giữ nguyên bán kính chỉ giữ số đếm. Đổi số tối thiểu vẫn đổi phép so sánh quyết định."
    },
    "pca01": {
      "A": "Với 0 và 10, trừ trung bình còn −5 và 5. Phương sai theo 1/N vẫn là 25. Muốn đưa về 1 cần chia thêm cho độ lệch chuẩn 5.",
      "C": "Hai cột y = 2x vẫn giữ quan hệ này sau khi cùng trừ trung bình tương ứng. Chúng vẫn phụ thuộc hoàn toàn.",
      "D": "Trừ cùng một tâm là tịnh tiến mọi điểm. Khoảng cách giữa điểm xa nhất và các điểm khác không bị rút ngắn."
    },
    "pca02": {
      "A": "Với 3 đặc trưng, 10 mẫu, phép này cho ô so mẫu thứ i với mẫu thứ j. Có 10 × 10 ô.",
      "B": "Hai bảng 3 × 10 đặt cạnh nhau có số cột 10 không khớp số hàng 3 của bảng sau. Chưa nhân được.",
      "D": "Chỉ đổi hàng và cột của 3 × 10 được 10 × 3. Chưa có tích của hai độ lệch để đo sự cùng biến thiên."
    },
    "pca03": {
      "A": "Độc lập đòi hỏi biết x không giúp suy ra y. Ở ví dụ bình phương, biết x xác định hẳn y.",
      "B": "Nếu nhân cột thứ hai với 10, hiệp phương sai bằng 0 vẫn bằng 0 nhưng phương sai của cột đó tăng 100 lần khi nó có biến thiên.",
      "C": "Ba điểm (−1,1), (0,0), (1,1) tạo chữ V. Trừ tâm y chỉ dịch cả hình nên vẫn không thẳng hàng.",
      "D": "Nếu cả hai phương sai đều dương, chia hiệp phương sai cho tích hai độ lệch chuẩn sẽ được hệ số tương quan bằng 0. Nếu một cột là hằng số, hệ số này không xác định dù hiệp phương sai vẫn bằng 0."
    },
    "pca04": {
      "B": "Tự nhân hướng đơn vị cho 1 dù dữ liệu trải rộng hay thu hẹp. Biểu thức này không hề dùng S.",
      "C": "Trace cộng phương sai trên cả bộ trục vuông góc. Với hai trục có phương sai 4 và 1, tổng 5 không phải giá trị của từng trục.",
      "D": "Với S chéo 4 và 1, tích hai trị riêng là 4 bất kể chọn trục nào. Dọc trục thứ hai chỉ đo được 1."
    },
    "pca05": {
      "A": "2 chia 10 cho 20%. Đó là phần của trục thứ hai chứ không phải trục dẫn đầu.",
      "C": "Chỉ khi tổng trị riêng còn lại bằng 0 thì một trục mới chứa toàn bộ biến thiên. Ở đây còn 2.",
      "D": "Số 8 là lượng phương sai. Viết 8% tức chia cho 100 trong khi tổng thực chỉ bằng 10."
    },
    "pca06": {
      "A": "9/16 = 56,25%, còn cách yêu cầu 80% tới 23,75 điểm phần trăm.",
      "B": "15/16 = 93,75% đủ ngưỡng, nhưng bỏ trục thứ ba vẫn còn 13/16 = 81,25%.",
      "D": "16/16 giữ hết nhưng chưa giảm chiều nào. Từ cần chú ý là “nhỏ nhất”."
    },
    "pca07": {
      "B": "4 là tọa độ ngang đo từ gốc cũ. Tâm nằm ở x = 2 nên từ tâm chỉ cần đi thêm 2.",
      "C": "Độ lệch dọc là 2 − 1 = 1. Hướng đề cho lại không có thành phần dọc.",
      "D": "Kết quả 0 cần điểm nằm thẳng phía trên hoặc dưới tâm, tức hoành độ bằng 2."
    },
    "pca08": {
      "A": "Đây là bước đi từ tâm, chưa phải điểm đến. Đặt đuôi mũi tên tại (2,1) thay vì gốc (0,0).",
      "C": "Tọa độ dọc 2 của điểm ban đầu đã bị loại. Mọi điểm (4,y) đều cho cùng mã 2 nên không thể suy ngược y cụ thể.",
      "D": "Kết quả này ứng với đi hai đơn vị ngược chiều trục, tức z = −2 nếu u = (1,0)."
    },
    "pca09": {
      "A": "Các điểm số 2 và −2 có cùng bình phương là 4, nên tổng bình phương các điểm số không đổi.",
      "B": "Nếu uᵀv = 0 thì (−u)ᵀv = −0 = 0. Hai hướng vẫn vuông góc.",
      "C": "Chỉ đổi hướng mà quên đổi dấu tọa độ mới làm điểm phản xạ. Khi tính lại z, hai dấu âm triệt tiêu."
    },
    "pca10": {
      "A": "5 + 3 = 8 là phần đã giữ. Muốn đo lỗi lấy tổng 9 trừ phần này.",
      "B": "9 là tổng ban đầu, cũng là lỗi nếu chỉ dựng lại bằng trung bình và bỏ hết các trục.",
      "D": "1/9 trả lời câu hỏi mất bao nhiêu phần của tổng biến thiên. Đề hỏi giá trị tuyệt đối theo đơn vị bình phương."
    },
    "pca11": {
      "A": "Một cột đổi từ mét sang cm có phương sai gấp 10.000. Hai cột có thể đảo thứ tự mức biến thiên.",
      "C": "Nếu biết cả trung bình test lúc huấn luyện thì quy trình đã dùng thông tin chưa có ở thời điểm dự báo thực.",
      "D": "Mọi dòng đều thành (0,0), hiệp phương sai bằng 0. Dữ liệu không còn hướng biến thiên để chọn."
    },
    "pca12": {
      "B": "PCA chỉ cần các vector điểm ảnh. Không cần biết người trong ảnh tên gì để tìm một hướng phương sai lớn.",
      "C": "Một hướng có thể chứa phần tử âm mô tả độ lệch tối đi so với ảnh trung bình, không cần là ảnh thật.",
      "D": "Mỗi ảnh có thể dùng nhiều hướng với các hệ số khác nhau. Không có bước gán một ảnh cho một nhóm người."
    }
  },
  "viva": {
    "kmeans": [
      "Vì sao tâm có thể không phải khách hàng thật?",
      "Tâm tối thiểu hóa tổng bình phương khoảng cách. Hai khách ở 1 và 3 cho tâm 2 dù không có khách ở đó. Nếu phải chọn một khách làm đại diện thì cần ràng buộc khác, chẳng hạn k-medoids."
    ],
    "hoi-tu": [
      "Hai lần chạy K = 2 và K = 3 cho lỗi 12 và 15. Đã bác bỏ tính không tăng chưa?",
      "Đó là hai kết quả chạy. Với nghiệm tốt nhất, có thể thêm tâm thứ ba vào cách chia cũ rồi chọn tâm gần nhất, không điểm nào buộc đi xa hơn. Nếu cần cụm không rỗng, tách một nhóm còn nhiều phần tử khi K nhỏ hơn số mẫu."
    ],
    "dbscan": [
      "Nếu A và B đều là điểm biên và ở gần nhau, có dùng chúng nối hai vùng lõi được không?",
      "Chỉ điểm lõi mới mở rộng vùng. Một điểm biên thuộc lân cận hai vùng lõi có thể được gán tùy thứ tự duyệt. Riêng việc hai điểm biên gần nhau không nối được hai vùng."
    ],
    "pca-co-so": [
      "Trừ trung bình từng cột có làm mất thông tin không?",
      "Nếu lưu trung bình thì cộng lại được. Với giá 10, 14 sau khi trừ 12 còn −2, 2. Không lưu 12 sẽ không biết cặp gốc là 10,14 hay 110,114. Giảm chiều là bước khác."
    ],
    "pca-pho": [
      "Đổi dấu vector riêng có đổi lượng phương sai không?",
      "Chiếu lên hướng ngược làm mọi tọa độ đổi dấu. Bình phương giữ nguyên nên phương sai như cũ. Khi dựng lại, tọa độ và vector cùng đổi dấu, hai dấu âm triệt tiêu."
    ],
    "pca-chieu": [
      "Tại sao giữ 99% phương sai vẫn có thể phân loại kém?",
      "Giả sử chiều rộng ảnh dao động rất mạnh theo ánh sáng, còn một nét nhỏ phân biệt hai chữ. PCA không nhìn nhãn nên có thể bỏ chính hướng chứa nét ấy. Cần đo lại chất lượng phân loại sau chiếu."
    ]
  },
  "python": {
    "s7-b2": "Trong `fit`, so khoảng cách mỗi hàng với K tâm rồi lấy tâm gần nhất. Bước kia gom các hàng cùng nhãn và lấy trung bình từng cột. Rand index so các cặp có cùng nhóm hay khác nhóm. Đảo tên hai cụm không đổi phép so cặp.",
    "s7-b3": "`centers` cho năm tâm dùng để sinh dữ liệu. Thuật toán chỉ thấy tọa độ. Danh sách `wcss` lưu một số cho mỗi K. Từ K = 4 sang 5, lỗi mẫu giảm từ 3971 xuống 476. Đối chiếu mức giảm khi tăng tiếp một cụm để đọc điểm khuỷu.",
    "s7-b4": "`[::4, ::4]` lấy cách bốn hàng và bốn cột. `reshape(-1,3)` xếp các điểm ảnh thành bảng ba cột đỏ, lục, lam. Mỗi điểm nhận màu của tâm gần nhất. 9371/16 so số màu, chưa tính số byte lưu bảng màu và chỉ mục.",
    "s7-b5": "Mỗi lần khởi tạo cho một số `inertia` cuối. Biểu đồ đếm số lần rơi vào từng khoảng lỗi, nên cần dùng chung các mốc. So cả độ trải và mức nhỏ nhất trong 20 lần. Hai lần cùng WCSS không nhất thiết cùng nhãn số.",
    "s7-b7": "Cả hai cách chạy đều dùng bán kính 0,8 và ngưỡng 5. `ref < 0` cho biết từng dòng có bị coi là nhiễu không. `array_equal` so hai dãy dấu này. ARI bằng 1 cho thấy các nhóm trùng nhau kể cả khi đổi tên.",
    "s7-b8": "`make_circles` tạo hai vòng có nhiễu. Đọc bốn cột in ra theo thứ tự ε, minPts, số cụm và số điểm nhiễu. Khi giữ minPts = 5, tăng ε từ 0,2 lên 0,5 nối hai vòng thành một cụm ở lần sinh này.",
    "pca-t3": "Một ảnh 2 × 2 trở thành hàng bốn số. `mean(0)` lấy trung bình theo cột, tức cùng vị trí ảnh. `variance[1:]` bỏ trục đầu tiên khỏi danh sách rồi cộng phần còn lại. So với lỗi tái tạo bằng `isclose` vì máy có sai số làm tròn."
  },
  "checks": {
    "7.7": [
      "Lượt chọn sau tâm đầu tiên",
      [
        "Điểm",
        "D",
        "D²",
        "Xác suất"
      ],
      [
        [
          "A",
          1,
          1,
          "1/10"
        ],
        [
          "B",
          3,
          9,
          "9/10"
        ]
      ],
      "Chuẩn hóa bằng tổng bình phương khoảng cách 1 + 9. B có cơ hội cao gấp chín lần A nhưng A vẫn có thể được rút."
    ],
    "7.9": [
      "Đếm WCSS tối ưu trên ba mẫu 0, 0 và 3",
      [
        "K",
        "Tâm có thể dùng",
        "WCSS"
      ],
      [
        [
          1,
          "1",
          "1 + 1 + 4 = 6"
        ],
        [
          2,
          "0 và 3",
          0
        ],
        [
          3,
          "0, 0 và 3",
          0
        ]
      ],
      "Cho phép hai nhóm khác nhau có tâm trùng vì hai mẫu giống nhau. Tăng từ hai lên ba cụm không thể hạ dưới 0. Vì thế không được đòi giảm nghiêm ngặt."
    ],
    "pca06": [
      "Cộng từ trị riêng lớn nhất",
      [
        "K",
        "Cộng dồn",
        "Phần giữ lại"
      ],
      [
        [
          1,
          9,
          "56,25%"
        ],
        [
          2,
          13,
          "81,25%"
        ],
        [
          3,
          15,
          "93,75%"
        ],
        [
          4,
          16,
          "100%"
        ]
      ],
      "Dừng ở hàng đầu tiên đạt 80%. K bằng 3 hoặc 4 cũng đạt nhưng dùng nhiều chiều hơn cần thiết."
    ],
    "pca10": [
      "Đọc phần bị bỏ",
      [
        "Trục",
        1,
        2,
        3
      ],
      [
        [
          "Phương sai",
          5,
          3,
          1
        ],
        [
          "Quyết định",
          "Giữ",
          "Giữ",
          "Bỏ"
        ]
      ],
      "8 là phần giữ lại, 9 là tổng và 1/9 là tỷ lệ bỏ. Câu hỏi cần lượng bị bỏ nên chỉ cộng trị riêng cột cuối."
    ],
    "7.13": [
      "Thêm một cụm giảm được bao nhiêu?",
      [
        "K",
        "WCSS",
        "Giảm thêm"
      ],
      [
        [
          1,
          100,
          "—"
        ],
        [
          2,
          35,
          65
        ],
        [
          3,
          30,
          5
        ],
        [
          4,
          28,
          2
        ]
      ],
      "Từ hàng thứ hai, lấy số ngay trên trừ số hiện tại. Sau K = 2, mức cải thiện từ 65 rơi xuống 5. Khuỷu ở 2 là một gợi ý. Dữ liệu khác có thể không có chỗ gãy rõ."
    ],
    "7.24": [
      "Bán kính 1, cần ít nhất 3 điểm",
      [
        "Điểm",
        "Nhìn thấy",
        "Vai trò"
      ],
      [
        [
          0,
          "0, 1",
          "Biên"
        ],
        [
          1,
          "0, 1, 2",
          "Lõi"
        ],
        [
          2,
          "1, 2",
          "Biên"
        ],
        [
          9,
          "9",
          "Nhiễu"
        ]
      ],
      "Cột giữa đếm cả điểm đang xét. Hàng 0 và 2 đều có điểm 1 là lõi ở bên cạnh. Hàng 9 chỉ có chính nó, nên thiếu cả điều kiện làm lõi lẫn điều kiện làm biên."
    ],
    "7.30": [
      "Vẫn bốn điểm 0, 1, 2 và 9 với ε = 1",
      [
        "minPts",
        "Điểm lõi",
        "Số lõi"
      ],
      [
        [
          2,
          "0, 1, 2",
          3
        ],
        [
          3,
          "1",
          1
        ],
        [
          4,
          "Không có",
          0
        ],
        [
          5,
          "Không có",
          0
        ]
      ],
      "Các lân cận lần lượt có 2, 3, 2, 1 điểm. Mỗi lần tăng ngưỡng, chỉ có thể mất lõi hoặc giữ nguyên. Hai hàng cuối cùng cho thấy vì sao không thể khẳng định luôn giảm."
    ],
    "pca03": [
      "Quan hệ chữ V sau khi trừ tâm",
      [
        "x",
        "x²",
        "y đã trừ tâm",
        "Tích"
      ],
      [
        [
          "−1",
          1,
          "1/3",
          "−1/3"
        ],
        [
          0,
          0,
          "−2/3",
          0
        ],
        [
          1,
          1,
          "1/3",
          "1/3"
        ]
      ],
      "Nhân cột đầu với cột thứ ba. Tổng cột cuối bằng 0. Chia 3 vẫn là 0. Cả hai cột dùng trong tích đều có trung bình 0, đúng điều kiện để tính hiệp phương sai theo cách này."
    ],
    "7.2": [
      "So ba tâm cho cùng cụm 0, 2, 10",
      [
        "Tâm",
        "Khoảng cách",
        "Tổng thường",
        "Tổng bình phương"
      ],
      [
        [
          2,
          "2, 0, 8",
          10,
          68
        ],
        [
          4,
          "4, 2, 6",
          12,
          56
        ],
        [
          10,
          "10, 8, 0",
          18,
          164
        ]
      ],
      "So từng cột. Nếu cộng khoảng cách thì 10 nhỏ nhất, thuộc hàng tâm 2. Khi bình phương từng khoảng cách, 56 nhỏ nhất, thuộc hàng tâm 4."
    ],
    "7.6": [
      "Hai lần chạy trên cùng ba điểm 0, 4, 10",
      [
        "Bắt đầu",
        "Điểm 4 về cùng",
        "Tâm cuối",
        "WCSS"
      ],
      [
        [
          "0 và 4",
          10,
          "0 và 7",
          18
        ],
        [
          "0 và 10",
          0,
          "2 và 10",
          8
        ]
      ],
      "Đọc theo từng hàng rồi gán lại điểm 4. Ở hàng đầu nó cách 7 gần hơn 0. Ở hàng sau nó cách 2 gần hơn 10. Vì thế cả hai kết quả đều đứng yên."
    ]
  },
  "solutions": {
    "7.1": {
      "reason": "Đề chỉ cho máy các đặc trưng và số nhóm muốn tìm. Không có cột nào ghi mẫu nào đáng lẽ thuộc nhóm nào. Chính thuật toán tự tạo nhãn cụm bằng cách so khoảng cách, nên đây là học không giám sát.",
      "work": "Ba khách mua 0, 1 và 9 món. Đặt hai tâm 0 và 9. Khách mua 1 món cách hai tâm lần lượt 1 và 8, nên được ghép với khách mua 0 món. Ta vừa gán nhóm mà không cần ai cung cấp nhóm đúng của khách đó.",
      "cases": {
        "A": "Nếu hồ sơ cũ ghi sẵn ai đã rời dịch vụ và mục tiêu là dự đoán nhãn rời hay ở lại, ta có bài toán có giám sát.",
        "B": "K = 2 là số nhóm, chưa hề chỉ rõ nhóm của khách mua 1 món. Đổi tên hai cụm cho nhau cũng không làm khoảng cách thay đổi.",
        "C": "Muốn gọi là bán giám sát phải có một phần nhãn thật được dùng cùng dữ liệu chưa gắn nhãn. Tự gán cụm ở lượt đầu không tạo ra nhãn thật.",
        "D": "Nếu có hệ thống tự chọn ưu đãi rồi nhận thưởng dựa trên phản hồi của khách, ta mới có vòng hành động và phần thưởng đặc trưng cho học tăng cường."
      },
      "cues": {
        "A": "Số K cho biết cần bao nhiêu nhóm. Nó không cho biết một điểm cụ thể phải thuộc nhóm nào để máy đối chiếu dự đoán.",
        "C": "Học bán giám sát cần ít nhất một phần dữ liệu có nhãn để hướng dẫn việc học. Chọn sẵn vài tâm ban đầu chưa cấp nhãn đúng cho mẫu.",
        "D": "Việc lặp đi lặp lại không đủ để gọi là học tăng cường. Các bước gán và tính trung bình không cần phần thưởng từ môi trường."
      }
    },
    "7.2": {
      "reason": "K-means chọn tâm làm nhỏ nhất **tổng bình phương khoảng cách**. Với 0, 2, 10, trung bình là (0 + 2 + 10)/3 = 4. Trung vị là số đứng giữa sau khi sắp xếp, tức 2. Hai con số trả lời hai cách tính lỗi khác nhau.",
      "work": "Tại 4, các khoảng cách là 4, 2, 6. Tổng bình phương bằng 16 + 4 + 36 = 56. Tại 2, các khoảng cách là 2, 0, 8, tổng bình phương bằng 4 + 0 + 64 = 68. Nếu chỉ cộng khoảng cách, tại 4 được 12, tại 2 được 10. Bình phương làm khoảng cách 8 bị phạt tới 64 nên kết quả so sánh đảo chiều.",
      "cases": {
        "A": "Điểm 10 xa tâm 4 nhất. Lấy chính 10 làm đại diện khiến riêng điểm 0 đã chịu phạt 100, lớn hơn cả tổng 56. Điểm ở xa có thể hữu ích khi tìm tâm ban đầu cho cụm khác.",
        "B": "Trung vị thắng khi cộng khoảng cách tuyệt đối. Đây là lý do k-medians có thể chọn 2. K-means bình phương từng khoảng cách trước khi cộng, nên phải so 68 với 56.",
        "C": "Có thể kiểm tra cả những tâm khác. Với tâm c, tổng bình phương bằng c² + (2 − c)² + (10 − c)² = 3c² − 24c + 104 = 56 + 3(c − 4)². Phần cộng thêm nhỏ nhất bằng 0 tại 4.",
        "D": "Trong ba mẫu, 2 nằm gần trung bình 4 nhất. Nhưng K-means cho phép chọn 4 dù không có mẫu nào tại đó. K-medoids mới yêu cầu mẫu thật và xét tổng khoảng cách tới cả nhóm, chứ không chỉ đo khoảng cách tới trung bình."
      },
      "cues": {
        "A": "Điểm xa nhất cho biết một cực của cụm. Chọn nó làm tâm sẽ khiến các điểm phía đối diện phải trả khoảng cách bình phương rất lớn.",
        "B": "Trung vị làm nhỏ tổng khoảng cách tuyệt đối. K-means lại bình phương từng khoảng cách trước khi cộng, nên phải kiểm tra cả điểm nằm xa nhất.",
        "D": "Tìm mẫu gần tâm đòi hỏi ta đã biết tâm ở đâu. K-means dùng trực tiếp tâm tính được, kể cả khi không có điểm nào đúng tại đó."
      }
    },
    "7.3": {
      "reason": "WCSS là tổng bình phương khoảng cách **trong từng cụm**. Với mỗi điểm, chỉ lấy khoảng cách tới tâm mà nó được gán. Bình phương, cộng theo từng nhóm rồi cộng tiếp các nhóm. Tổng nhỏ nghĩa là các điểm tập trung sát tâm.",
      "work": "Cụm thứ nhất gồm 1 và 5 có tâm 3, đóng góp (1 − 3)² + (5 − 3)² = 8. Cụm thứ hai gồm 9 và 11 có tâm 10, đóng góp 1 + 1 = 2. WCSS của cả hai là 10.",
      "cases": {
        "A": "Hai tâm cách nhau 7, bình phương là 49. Dời cả cụm thứ hai cùng tâm đi thêm 100 làm khoảng cách giữa tâm tăng vọt, nhưng WCSS vẫn là 10.",
        "B": "Dời riêng tâm 3 về 2 trong khi giữ nhóm, phần đầu thành 1 + 9 = 10, tổng lên 12. Hàm mục tiêu phát hiện ngay cụm đầu kém gọn hơn.",
        "C": "Silhouette còn hỏi mỗi điểm cách nhóm khác gần nhất bao xa. Nó hữu ích để đánh giá độ tách biệt, nhưng bước cập nhật trung bình không trực tiếp tối ưu chỉ số này.",
        "D": "Log-likelihood cần mô hình xác suất cho dữ liệu, chẳng hạn hỗn hợp Gaussian. Ở phép tính trên ta chỉ cần tọa độ và tâm, không cần xác suất."
      },
      "cues": {
        "A": "Nếu chỉ nhìn khoảng cách giữa các tâm, ta không biết từng thành viên có gần tâm của mình không. Hai cụm có thể giữ nguyên tâm mà các điểm tản ra xa hơn.",
        "C": "Silhouette xét cả quan hệ với cụm bên cạnh. Khi cập nhật một tâm, K-means chỉ cần biết các điểm đã được gán vào cụm ấy.",
        "D": "Log-likelihood cần một mô hình gán xác suất hoặc mật độ cho dữ liệu. K-means chuẩn có thể so hai cách chia chỉ bằng khoảng cách."
      }
    },
    "7.4": {
      "reason": "Bước gán chọn tâm gần nhất nên mỗi điểm chỉ giữ hoặc giảm phần lỗi. Bước cập nhật chọn trung bình nên lỗi của từng cụm cũng không tăng. Có hữu hạn cách gán và mỗi cách cho một bộ trung bình. Khi phá hòa nhất quán, không còn cách cứ đổi qua lại giữa các phương án ngang nhau.",
      "work": "Cho 0, 4, 10 và K = 2. Với tâm 0 và 7, điểm 4 cách 0 là 4 đơn vị và cách 7 chỉ 3 đơn vị, hai nhóm là {0} và {4,10}. Lấy trung bình lại được 0 và 7, nên dừng với lỗi 9 + 9 = 18. Nhưng tâm 2 và 10 cũng ổn định, cho nhóm {0,4} và {10} với lỗi 4 + 4 = 8.",
      "cases": {
        "A": "Nghiệm có lỗi 18 đã đứng yên dù tồn tại nghiệm lỗi 8. Chỉ cần một lần dừng như vậy đã bác bỏ chữ “luôn”.",
        "B": "Một điểm cách đều hai tâm có thể đổi nhãn nếu mỗi lượt ta tùy ý chọn bên khác. Giả thiết phá hòa cố định loại bỏ nguyên nhân dao động ấy.",
        "C": "Ổn định cục bộ nghĩa là áp dụng lại hai bước của Lloyd không cải thiện được nữa. Muốn tìm kết quả tốt hơn có thể chạy lại từ các tâm khác và so WCSS.",
        "D": "Một điểm rất xa có thể kéo tâm đi lệch. Với K = 1 và các số 0, 1, 101, tâm vẫn ổn định ở 34 sau bước lấy trung bình dù chịu ảnh hưởng mạnh của 101."
      },
      "cues": {
        "A": "Dừng lại chỉ xác nhận hai bước gán và cập nhật đã ổn định từ khởi đầu này. Còn phải so với các cách chia khác mới biết có tốt nhất hay không.",
        "B": "Muốn quay lại trạng thái cũ mà lỗi không tăng, từng bước trong chu kỳ đều phải giữ nguyên lỗi. Quy tắc phá hòa cố định ngăn đổi bên tùy ý.",
        "D": "Nhiễu có thể làm cụm cuối khác mong muốn. Hai bước gán gần nhất và tính trung bình vẫn giảm hoặc giữ nguyên tổng lỗi."
      }
    },
    "7.5": {
      "reason": "Sau khi gán xong, giữ cố định danh sách thành viên của từng cụm. Tâm mới là trung bình **theo từng tọa độ**. Không đưa vị trí cũ của tâm vào như một mẫu nữa.",
      "work": "Cụm có (1,4) và (5,2). Hoành độ mới là (1 + 5)/2 = 3. Tung độ mới là (4 + 2)/2 = 3. Tại (3,3), hai bình phương khoảng cách đều bằng 2² + 1² = 5. Nếu lấy luôn điểm đầu làm tâm, tổng tăng từ 10 lên 0 + 4² + 2² = 20.",
      "cases": {
        "A": "Khi tâm cũ trùng điểm đầu, chọn gần nó nhất chỉ trả lại điểm đầu. Kết quả 20 cho thấy cách đó đã bỏ qua tác động của điểm thứ hai.",
        "B": "Hai mẫu có thể chưa làm lộ khác biệt. Thêm (3,9), trung vị theo tọa độ là (3,4) còn trung bình là (3,5). K-means dùng giá trị sau.",
        "C": "Mỗi tọa độ có thể tính riêng vì bình phương khoảng cách Euclid là tổng các bình phương theo từng trục. Điểm làm nhỏ nhất trên mỗi trục là trung bình của trục ấy.",
        "D": "Có thể lặp theo gradient để tìm cực tiểu, nhưng phép cộng rồi chia đã cho tâm tối ưu của nhóm cố định trong một bước. Không cần chọn tốc độ học."
      },
      "cues": {
        "A": "Lấy điểm gần tâm cũ nhất khóa tâm mới vào một quan sát và bỏ qua mức kéo của các điểm còn lại. Cần tối ưu cho cả cụm.",
        "B": "Trung vị cân bằng số điểm hai phía. Khi bình phương khoảng cách, một điểm ở xa có sức kéo lớn hơn một điểm ở gần.",
        "D": "Giữ nguyên thành viên cụm thì đã tính trực tiếp được tâm tốt nhất. Không bắt buộc phải dò từng bước theo đạo hàm."
      }
    },
    "7.6": {
      "reason": "Cặp tâm ban đầu xác định ranh giới gán nhóm lần đầu. Danh sách thành viên lại quyết định tâm mới. Khác biệt ở lần gán đầu có thể làm thay đổi cả số lượt cần chạy và cách chia khi dừng.",
      "work": "Trên 0, 4, 10, bắt đầu tại 0 và 4 thì điểm 10 về cùng 4. Tâm mới là 0 và 7, lỗi cuối 18. Bắt đầu tại 0 và 10 thì điểm 4 về cùng 0. Tâm mới là 2 và 10, lỗi cuối 8. Hai kết quả đều ổn định sau khi gán lại.",
      "cases": {
        "A": "Với K = 1 mọi điểm vào cùng một nhóm nên tâm cuối giống nhau. Không thể suy rộng trường hợp đó cho K = 2 như ví dụ.",
        "B": "Nếu bắt đầu ngay tại 2 và 10, lần cập nhật đầu đã thấy tâm đứng yên. Nếu bắt đầu tại 0 và 10, còn phải dịch tâm 0 sang 2. Đây là ảnh hưởng lên tốc độ.",
        "C": "Hai cách khởi tạo trong phép tính đều chỉ cần dời tâm một lần, nhưng lỗi cuối chênh 10. So số vòng thôi sẽ bỏ qua chất lượng.",
        "D": "Mọi khoảng cách vừa tính đều là Euclid trên trục số. Cùng một thước đo vẫn có thể cho hai cách chia vì vị trí các mốc đo khác nhau."
      },
      "cues": {
        "A": "Ngay bước đầu, một điểm có thể gần tâm bên trái hơn hoặc bên phải hơn tùy nơi đặt hai tâm. Cách gán đó quyết định lần lấy trung bình kế tiếp.",
        "C": "Số vòng cho biết thời gian chạy. Muốn kiểm tra chữ “chỉ”, hãy so thêm tổng lỗi của hai kết quả sau khi cùng dừng.",
        "D": "Euclid cho cách đo giữa điểm và tâm. Chưa có vị trí tâm thì vẫn chưa biết lấy khoảng cách tới đâu để gán lượt đầu."
      }
    },
    "7.7": {
      "reason": "K-means++ chọn tâm đầu ngẫu nhiên từ dữ liệu. Mỗi lượt tiếp theo, tìm khoảng cách D của từng điểm tới **tâm gần nhất đã chọn**. Lấy D² làm trọng số bốc thăm, nhờ đó vùng ở xa các tâm hiện có dễ được đại diện hơn.",
      "work": "Còn hai ứng viên A và B cách tâm gần nhất lần lượt 1 và 3. Trọng số là 1² = 1 và 3² = 9. Chia cho tổng 10 được xác suất 10% và 90%. Có thể hình dung một phiếu A cùng chín phiếu B trong hộp.",
      "cases": {
        "A": "Rút đều chỉ đúng ở lượt đầu hoặc khi mọi ứng viên có cùng trọng số dương. Rút đều giữa A và B sẽ cho 50% mỗi bên, sai với 1 và 9 phiếu.",
        "B": "Gốc có thể được chọn nếu nó là một mẫu và được rút trúng. Dịch toàn bộ dữ liệu đi 100 đơn vị không thay đổi khoảng cách tương đối hoặc quy tắc chọn.",
        "C": "Ưu tiên không có nghĩa là chắc chắn. Nếu rút trúng A, phải tính lại khoảng cách gần nhất của các điểm còn lại tới cả tâm cũ lẫn A trước khi rút tiếp.",
        "D": "Ở bước này chưa có ranh giới phân nhóm cuối cùng. Một điểm xa tâm cũ có thể nằm sâu trong một nhóm chưa được đại diện."
      },
      "cues": {
        "A": "Tâm đầu có thể rút đều. Từ tâm thứ hai, xác suất chọn một điểm còn phụ thuộc vào khoảng cách tới tâm đã chọn gần nó nhất.",
        "B": "Tâm đầu được rút trong các điểm dữ liệu. Nếu dữ liệu không hề chứa gốc tọa độ thì quy tắc này không thể luôn chọn gốc.",
        "D": "Ta đang chọn vị trí đại diện trước khi có biên phân cụm cuối. Đại lượng đo được lúc này là khoảng cách tới các tâm đã có."
      }
    },
    "7.8": {
      "reason": "Một vòng Lloyd chuẩn xét N điểm. Với mỗi điểm, lần lượt so K tâm. Mỗi lần so phải đọc d cặp tọa độ để trừ, bình phương rồi cộng. Ba lượt lặp lồng nhau cho bậc N × K × d.",
      "work": "Có 10 điểm, 3 tâm và 2 chiều. Một điểm cần 3 khoảng cách, mỗi khoảng cách dùng 2 hiệu tọa độ. Cả lượt có 10 × 3 × 2 = 60 hiệu. Cập nhật tâm chỉ cần gom các tổng theo nhóm, đọc lại khoảng 10 × 2 tọa độ rồi chia.",
      "cases": {
        "A": "Nếu K được xem như hằng số thì có thể rút gọn về bậc này theo N và d. Nhưng đề yêu cầu biểu diễn cả sự phụ thuộc vào K.",
        "B": "Tăng riêng số tâm từ 3 lên 6 làm phần tính khoảng cách tăng từ 60 lên 120 hiệu. B phản ánh đúng sự thay đổi ấy cho một vòng.",
        "C": "So mọi cặp tâm với nhau mới xuất hiện K². Ở đây giữ nguyên ba tâm nhưng thêm một nghìn điểm thì số phép tính vẫn tăng.",
        "D": "Sắp xếp N phần tử thường tốn bậc N log N. Để tìm tâm gần nhất, chỉ cần giữ khoảng cách nhỏ nhất đã gặp khi duyệt các tâm."
      },
      "cues": {
        "A": "Nd chỉ tính đủ một lượt so N điểm với một tâm trong d chiều. Mỗi điểm còn phải tìm tâm gần nhất trong K ứng viên.",
        "C": "K² đếm cặp tâm với tâm. Bước gán cần so mỗi điểm dữ liệu với từng tâm, nên phải có cả N lẫn K.",
        "D": "Lloyd không cần sắp thứ tự N điểm. Với mỗi điểm, ta chỉ cần giữ lại khoảng cách nhỏ nhất trong K lần so."
      }
    },
    "7.9": {
      "reason": "Thêm một tâm cho mỗi điểm thêm một lựa chọn. Giữ các tâm cũ thì điểm vẫn có thể ở nguyên chỗ hoặc tìm được tâm gần hơn. Tối ưu lại trên tập lựa chọn rộng hơn không thể làm giá trị tốt nhất tăng.",
      "work": "Với 0, 0, 3 và một tâm tại 1, WCSS bằng 1 + 1 + 4 = 6. Hai tâm 0 và 3 cho lỗi 0. Với ba nhóm, tách hai mẫu 0 ra riêng, hai tâm trùng nhau ở 0. Lỗi vẫn bằng 0 vì không thể tốt hơn khớp hoàn toàn.",
      "cases": {
        "A": "Từ một lên hai tâm, ví dụ giảm từ 6 xuống 0 ngay trên cùng ba mẫu. Số cụm tăng không phải một khoản phạt được cộng vào WCSS.",
        "B": "Nếu yêu cầu các nhóm không rỗng, tách một nhóm có từ hai mẫu thành hai phần. Đặt cả hai tâm ở vị trí cũ giữ nguyên chi phí, rồi tính trung bình riêng chỉ có thể giữ hoặc giảm nó.",
        "C": "Đoạn từ hai lên ba tâm đúng là giữ nguyên. Đoạn từ một lên hai lại giảm rõ rệt, nên một ví dụ bằng nhau chưa đủ cho chữ “luôn”.",
        "D": "Các lần chạy riêng lẻ có thể dừng ở nghiệm kém do khởi tạo. Nếu quan sát thấy đường nhô lên, hãy kiểm tra chất lượng các lần chạy trước khi suy ra quy luật của nghiệm tối ưu."
      },
      "cues": {
        "A": "Thêm một tâm không ép điểm nào phải đi xa hơn. Ta có thể giữ cách phục vụ của các tâm cũ rồi xem tâm mới giúp được điểm nào.",
        "C": "Nếu hai vùng cách xa đang chung một tâm, đặt thêm một tâm có thể rút ngắn khoảng cách thật sự. Chữ “luôn” bỏ qua khả năng ấy.",
        "D": "Đề hỏi giá trị tốt nhất có thể đạt với từng K. Một lần chạy kém hơn khi tăng K chưa chứng minh giá trị tối ưu tăng."
      }
    },
    "7.10": {
      "reason": "K-means cần biết số tâm từ trước. Mỗi điểm được gán theo khoảng cách tới một tâm, nên thuật toán hợp với nhóm gọn quanh một vị trí. Hai nhóm uốn cong ôm nhau có thể ở gần cùng một tâm dù mắt tách được chúng.",
      "work": "Với hai tâm tại (−1,0) và (1,0), mọi điểm bên trái trục dọc gần tâm trái hơn, bên phải gần tâm phải hơn. Nếu dữ liệu gồm hai vòng tròn cùng gốc, bán kính 1 và 3, cách chia này cắt cả hai vòng thành hai nửa thay vì giữ nguyên từng vòng.",
      "cases": {
        "A": "Khoảng cách ở 100 chiều vẫn tính được bằng cách cộng 100 bình phương chênh lệch. Nhiều chiều có thể khiến các khoảng cách khó phân biệt, nhưng phép tính vẫn xác định.",
        "B": "Ngay khi đoán đúng K = 2 cho hai vòng, ranh giới giữa hai tâm vẫn là đường thẳng. Chọn đúng số cụm chưa đủ bảo đảm đúng hình dạng.",
        "C": "Trên ba điểm 0, 4, 10, lặp lại với cùng hai tâm 0 và 10 sẽ lại ghép 4 với 0. Nếu bắt đầu bằng 0 và 4, lần này 4 lại ghép với 10.",
        "D": "Thêm điểm thứ 1.001 chỉ khiến ta phải so thêm một điểm với các tâm. Không có điều kiện nào trong công thức đặt trần 1.000 mẫu."
      },
      "cues": {
        "A": "Thêm chiều chỉ thêm thành phần vào bình phương khoảng cách. Khó khăn chính ở đây là loại ranh giới tạo ra khi so với các tâm.",
        "C": "Các lần khởi tạo khác nhau có thể cho kết quả khác. Nếu khởi tạo, dữ liệu và cách phá hòa giống nhau thì các bước có thể lặp lại y hệt.",
        "D": "Không có điều kiện N < 1.000 trong công thức gán điểm hay tính trung bình. Số điểm ảnh hưởng chi phí tính toán."
      }
    },
    "7.11": {
      "reason": "Trong bước gán, tạm giữ nguyên mọi tâm. Mỗi điểm đóng góp bình phương khoảng cách tới tâm của nó. Chọn khoảng cách nhỏ nhất sẽ làm khoản đóng góp này nhỏ nhất vì bình phương giữ nguyên thứ tự các số không âm.",
      "work": "Đặt điểm tại 4, hai tâm ở 1 và 6. Khoảng cách lần lượt là 4 − 1 = 3 và 6 − 4 = 2. Gán về tâm 6 chỉ tốn 2² = 4 thay vì 3² = 9. Các điểm khác chưa đổi nên tổng lỗi giảm được 5 nếu chuyển từ tâm 1 sang 6.",
      "cases": {
        "A": "Điểm xa tâm có thể đáng xem xét khi chọn vị trí cho một tâm mới. Khi gán vào hai tâm đã có, chọn tâm xa lại làm lỗi tăng.",
        "B": "Điểm ở 3,5 cách mỗi tâm 2,5. Khi đó cả hai lựa chọn cho cùng lỗi 6,25. Cần một quy tắc phá hòa nhất quán.",
        "C": "Dù có một trăm mẫu quanh tâm 1 và chỉ vài mẫu quanh 6, khoảng cách từ 4 tới hai tâm vẫn là 3 và 2. Mật độ không tham gia bước gán này.",
        "D": "Silhouette cần khoảng cách tới các thành viên của nhóm để đánh giá mức phù hợp. Chỉ hai vị trí tâm đã đủ giải bài này."
      },
      "cues": {
        "A": "Giữ các tâm đứng yên thì phần lỗi một điểm đóng góp tăng theo bình phương khoảng cách. Chọn xa nhất sẽ làm phần ấy lớn nhất.",
        "C": "Bước gán không đếm số hàng xóm quanh điểm. Một cụm thưa vẫn nhận điểm nếu tâm của nó gần hơn.",
        "D": "Cần một cách chia để tính Silhouette. Trong lượt gán, thuật toán chỉ so khoảng cách từ điểm đang xét đến từng tâm."
      }
    },
    "7.12": {
      "reason": "Có hai phép tính cần khớp nhau. Chọn tâm gần nhất theo Euclid cũng chọn được bình phương khoảng cách nhỏ nhất. Khi cập nhật, chính trung bình cộng làm tổng các **bình phương Euclid** nhỏ nhất.",
      "work": "Xét 0, 0, 9. Trung bình là 3. Tại 3, tổng bình phương bằng 9 + 9 + 36 = 54. Tại trung vị 0, tổng là 81. Nếu thay bằng tổng khoảng cách tuyệt đối thì tại 3 được 3 + 3 + 6 = 12, tại 0 chỉ còn 9.",
      "cases": {
        "A": "Trong nhiều chiều, bình phương Euclid cộng phần phạt của từng tọa độ. Vì vậy có thể tìm trung bình riêng trên từng trục rồi ghép thành tâm.",
        "B": "Với khoảng cách Manhattan, cập nhật từ 0 sang trung bình 3 ở ví dụ làm tổng tăng từ 9 lên 12. Muốn bảo đảm giảm tổng ấy, dùng trung vị theo từng tọa độ.",
        "C": "Chỉ cần trường hợp Manhattan thất bại là đủ bác bỏ “bất kỳ”. Khi thay thước đo, cần kiểm tra lại cách chọn đại diện của nhóm.",
        "D": "Hai vector (1,0) và (100,0) có cùng hướng nhưng cách nhau 99 theo Euclid. Nếu chỉ quan tâm hướng có thể xét phân cụm theo cosine với quy tắc chuẩn hóa thích hợp."
      },
      "cues": {
        "B": "Cùng hai điểm có thể xếp gần xa theo cả hai thước đo. Nhưng tâm tốt nhất cho tổng khoảng cách Manhattan nói chung là trung vị từng tọa độ.",
        "C": "Chọn thước đo cũng là chọn hàm cần tối ưu. Không có lý do để cùng một phép trung bình tối ưu mọi cách phạt khoảng cách.",
        "D": "Cosine so hướng của hai vector. K-means chuẩn còn quan tâm đến chênh lệch độ dài ngay cả khi hai vector cùng hướng."
      }
    },
    "7.13": {
      "reason": "Elbow tìm chỗ mà việc tăng số cụm bắt đầu đem lại ít lợi ích hơn rõ rệt. Trục ngang ghi K, trục dọc ghi tổng bình phương khoảng cách trong cụm. Cần so **mức giảm giữa hai giá trị K kế tiếp**.",
      "work": "Đọc dãy 100, 35, 30, 28. Tăng từ 1 lên 2 cụm tiết kiệm 65. Từ 2 lên 3 chỉ tiết kiệm 5, rồi thêm một cụm chỉ tiết kiệm 2. Đường dốc mạnh trước K = 2 và thoải hơn nhiều sau đó, nên thử K = 2.",
      "cases": {
        "A": "Nếu chỉ chọn WCSS nhỏ nhất trong bảng thì sẽ chọn 4. Khuỷu nhằm cân nhắc lợi ích của mỗi cụm thêm vào, nên có thể dừng ở 2 dù còn giảm được 7.",
        "B": "Accuracy cần nhãn thật và quy tắc ghép nhãn dự đoán với nhãn thật. Bốn giá trị WCSS có thể tính khi chưa có bất kỳ nhãn chuẩn nào.",
        "C": "Log-likelihood thích hợp để đánh giá mô hình xác suất. Dãy ở đây được tính bằng bình phương khoảng cách, không có bước gán xác suất.",
        "D": "Có thể chạy tới khi các tâm đứng yên cho cả bốn giá trị K. Điều này xác nhận mỗi lần chạy đã dừng, chưa chỉ ra lần nào đáng chọn."
      },
      "cues": {
        "B": "Có thể dùng elbow khi chưa ai cung cấp nhãn thật. Lúc ấy không có đáp án lớp để tính tỷ lệ phân loại đúng.",
        "C": "Đồ thị cần cho thấy thêm một tâm tiết kiệm được bao nhiêu sai lệch bình phương. Log-likelihood đòi hỏi ta chọn thêm mô hình xác suất.",
        "D": "Tất cả các tâm có thể đã đứng yên ở rất nhiều giá trị K. Điều này chưa giúp so lợi ích của việc thêm tâm tiếp theo."
      }
    },
    "7.14": {
      "reason": "Một vòng nằm trọn trong vòng kia. Để giữ nguyên hai vòng, ranh giới cần bao quanh vòng trong. Với hai tâm khác nhau, đường cách đều chúng là đường thẳng, nên cách gán gần nhất không tạo được đường bao đó.",
      "work": "Lấy hai vòng bán kính 1 và 3. Với tâm trái (−1,0), tâm phải (1,0), cả (1,0) và (3,0) đều gần tâm phải hơn dù thuộc hai vòng khác nhau. Trong khi hai điểm cùng vòng (1,0) và (−1,0) lại bị tách ra.",
      "cases": {
        "A": "Nếu dữ liệu được đổi thành một đặc trưng là bán kính, hai vòng thành hai nhóm ở 1 và 3. Khi ấy mới dễ tách bằng một ngưỡng tại 2.",
        "B": "Ngay cả gán đúng từng vòng ban đầu cũng có khó khăn. Với các điểm đối xứng đều, trung bình của mỗi vòng đều là gốc, khiến hai tâm trùng nhau.",
        "C": "Thử K = 4 với bốn tâm đặt về bốn hướng. Các điểm phía đông của cả hai vòng cùng có thể vào một cụm. Muốn trả đúng hai vòng vẫn cần cách ghép lại các phần theo bán kính.",
        "D": "Giữ hai tâm ở (−1,0) và (1,0). Điểm (3,0) cách chúng lần lượt 4 và 2. Máy đã có đủ dữ kiện để gán nó sang phải, dù việc gom tất cả điểm vòng ngoài mới là điều ta mong muốn."
      },
      "cues": {
        "A": "Muốn tách trọn hai vòng, các điểm cùng bán kính ở hai phía đối diện phải đi chung nhóm. Quy tắc tâm gần nhất có thể tách chính cặp đó.",
        "C": "Nếu đặt K lớn hơn 2, ta đang yêu cầu nhiều hơn hai cụm. Mỗi cung ngắn có thể gần một tâm riêng mà vẫn chưa được ghép thành vòng.",
        "D": "Dữ liệu vòng tròn vẫn có tọa độ, khoảng cách và trung bình. Điều cần phân biệt là máy có dừng được và nhóm nhận được có trùng hai vòng hay không."
      }
    },
    "7.15": {
      "reason": "Inertia cộng bình phương khoảng cách từ mỗi điểm tới tâm đã gán. Ở bài không có trọng số mẫu, đó là WCSS của phân hoạch cuối. Không chia cho số điểm và không lấy căn của tổng.",
      "work": "Hai điểm có khoảng cách tới tâm lần lượt 3 và 4. Hai phần đóng góp là 9 và 16, nên inertia bằng 25. Nếu chia cho hai sẽ được 12,5, là trung bình bình phương khoảng cách của hai điểm, một đại lượng khác.",
      "cases": {
        "A": "Cộng thẳng được 7. Thử tăng khoảng cách thứ hai từ 4 lên 5, tổng thường chỉ tăng 1, còn inertia tăng 25 − 16 = 9.",
        "B": "Nếu nhân mọi tọa độ và tâm với 2, hai khoảng cách thành 6 và 8. Inertia mới là 36 + 64 = 100, gấp bốn lần. Đây là cách kiểm tra có bình phương hay chưa.",
        "C": "Hai lần khởi tạo có thể đi qua số vòng khác nhau rồi đến cùng bộ tâm. Khi ấy số vòng khác nhau nhưng inertia giống nhau.",
        "D": "Không cần biết nhóm thật vẫn tính được 25. Muốn đếm sai phải có thêm một phân nhóm tham chiếu và cách đối chiếu nhãn."
      },
      "cues": {
        "A": "Phương án này thiếu bước bình phương. Một điểm cách tâm 3 đơn vị phải đóng góp 9 vào inertia.",
        "C": "Số lần lặp cho biết đã cập nhật bao lâu. Inertia đo các điểm còn tản ra bao xa quanh tâm ở một kết quả cụ thể.",
        "D": "K-means vẫn tính được inertia ngay cả khi ta không có bất kỳ nhãn chuẩn nào để xác định điểm nào bị gán sai."
      }
    },
    "7.16": {
      "reason": "Công thức cập nhật lấy tổng các điểm trong nhóm chia cho số thành viên. Cụm rỗng làm mẫu số bằng 0. Thuật toán cần một quy tắc bổ sung, và quy tắc ấy phụ thuộc vào việc có bắt buộc giữ đủ K cụm hay không.",
      "work": "Đặt ba tâm 0, 10, 100 cho dữ liệu 0, 2, 10. Không điểm nào gần 100 nhất. Nếu muốn ba cụm, có thể đặt lại tâm ấy ở 2 rồi gán lại. Ba điểm nay có ba tâm trùng vị trí, tổng lỗi bằng 0.",
      "cases": {
        "A": "Cụm rỗng chỉ làm công thức trung bình của riêng cụm đó chưa dùng được. Ví dụ vẫn có thể tiếp tục sau khi đặt lại tâm.",
        "B": "Giữ tâm 100 là một quy ước có thể chọn. Nếu vẫn không có điểm nào gần 100, lượt sau lại gặp cùng vấn đề, nên đây không phải quy tắc bắt buộc.",
        "C": "Bỏ cụm chấp nhận giảm số nhóm thực tế. Khởi tạo lại tìm cách giữ ba nhóm. Kiểm tra yêu cầu đầu ra trước khi quyết định cách nào phù hợp.",
        "D": "Chuyển cả ba điểm sang một cụm sẽ để hai cụm kia rỗng. Muốn lấp chỗ trống, có thể tách một điểm từ nhóm đang có nhiều thành viên."
      },
      "cues": {
        "A": "Vấn đề phát sinh ở phép lấy trung bình vì mẫu số của cụm này bằng 0. Vẫn có thể xử lý riêng cụm rỗng để tiếp tục.",
        "B": "Giữ tâm cũ là một cách xử lý có thể chọn. Chữ “luôn” bỏ qua các cách khác như chuyển tâm đến một điểm chưa được đại diện tốt.",
        "D": "Chuyển tất cả các điểm vào một cụm chỉ làm các cụm khác rỗng khi K lớn hơn 1. Ta cần xử lý sao cho các cụm còn lại cũng có thành viên."
      }
    },
    "7.17": {
      "reason": "K-means cho phép tâm là một vị trí tính ra bằng trung bình. K-medoids buộc đại diện nằm trong những mẫu quan sát thật và tìm mẫu có tổng độ bất tương đồng tới các thành viên nhỏ nhất.",
      "work": "Hai khách ở vị trí 0 và 6. Tâm trung bình bằng 3, cho tổng bình phương 9 + 9 = 18. Nếu chỉ được chọn khách thật thì có hai ứng viên 0 và 6. Với khoảng cách thông thường cả hai đều có tổng 6, nên cần phá hòa.",
      "cases": {
        "A": "Nếu nhiệm vụ là chọn một người thật để phỏng vấn đại diện thì medoid có ích. Vị trí trung bình 3 ở ví dụ không thuộc khách nào.",
        "B": "Tâm cũng có thể tình cờ trùng mẫu. Thêm khách tại 3, trung bình vẫn bằng 3 và nay có khách thật ở đó. Từ khóa đúng là “có thể”.",
        "C": "Chỉ dùng khoảng cách trên trục số đã thấy khác biệt giữa hai cách chọn đại diện. Không cần đưa ma trận hiệp phương sai vào để phân biệt.",
        "D": "Cả hai phương pháp đều cần biết phải tìm bao nhiêu đại diện. Nếu không muốn cho số cụm từ đầu, có thể xét phương pháp dựa trên mật độ."
      },
      "cues": {
        "A": "Điều kiện đại diện phải là một mẫu có thật chính là đặc trưng của k-medoids. Trung bình hai mẫu có thể nằm ở giữa mà không trùng mẫu nào.",
        "C": "Điểm khác biệt vẫn xuất hiện ngay khi chỉ dùng dữ liệu một chiều và khoảng cách Euclid. Không cần đổi sang một thước đo phức tạp hơn.",
        "D": "Cả tên K-means lẫn k-medoids đều có K để chỉ số đại diện. Điều cần phân biệt là những vị trí nào được phép làm đại diện."
      }
    },
    "7.18": {
      "reason": "Điểm cố định là trạng thái mà thực hiện trọn một vòng gán và cập nhật sẽ nhận lại chính trạng thái đó. Giả sử dữ liệu, cách tính và quy tắc phá hòa đều giữ nguyên.",
      "work": "Cho 0, 2, 8, 10 và hai tâm 1, 9. Hai số đầu gần 1, hai số sau gần 9. Cập nhật được (0 + 2)/2 = 1 và (8 + 10)/2 = 9. Chạy thêm một lần vẫn nhận cùng bốn khoảng cách tới tâm được gán đều bằng 1.",
      "cases": {
        "A": "Nếu tâm xuất phát là 0 và 10 thì lượt đầu còn dịch về 1 và 9. Đó là trạng thái trước khi đạt điểm cố định.",
        "B": "Nhãn có thể đổi khi tâm dịch qua ranh giới hoặc nếu thay quy tắc phá hòa. Cả hai điều kiện ấy đều không xảy ra trong ví dụ.",
        "C": "Kiểm tra cả hai phần. Gán lại phải được đúng danh sách thành viên cũ và tính lại trung bình phải được đúng các tâm cũ.",
        "D": "WCSS trước và sau đều bằng 1 + 1 + 1 + 1 = 4. Muốn thử một nghiệm tốt hơn, có thể cần khởi tạo lại thay vì lặp tiếp tại cùng trạng thái."
      },
      "cues": {
        "A": "Nếu gán lại vẫn là cùng tập thành viên, ta cộng cùng các số và chia cho cùng số điểm. Trung bình không thể tự thay đổi.",
        "B": "Ở điểm cố định, bước tính lại trung bình đã giữ nguyên tâm. Với cách phá hòa cũ, mỗi điểm cũng gặp đúng các lựa chọn cũ.",
        "D": "WCSS là tổng các khoảng cách bình phương. Cùng một điểm, cùng tâm được gán thì từng số hạng của tổng vẫn y nguyên."
      }
    },
    "7.19": {
      "reason": "K-means luân phiên xác định mẫu thuộc nhóm nào và ước lượng lại tâm nhóm. EM cho hỗn hợp Gaussian cũng xen kẽ hai việc đó, nhưng thường dùng mức độ thuộc về từng nhóm thay cho việc gán hẳn một nhãn.",
      "work": "Xét hai nhóm cùng tỷ trọng, phân bố tròn đều với cùng phương sai, tâm ở 0 và 6. Điểm 2 cách hai tâm lần lượt 2 và 4. Nhóm thứ nhất có mật độ tại điểm này cao hơn. K-means giao trọn điểm cho nhóm đầu, EM mềm vẫn có thể dành một phần trọng số cho nhóm sau.",
      "cases": {
        "A": "Boosting tạo mô hình tiếp theo để sửa sai cho tổ hợp cũ. Không có bước thay đại diện mỗi nhóm bằng trung bình thành viên.",
        "B": "Khi buộc mỗi mẫu chỉ thuộc một nhóm theo xác suất lớn nhất với các giả thiết trên, bước gán trở thành chọn tâm gần nhất. Cập nhật trung bình sau đó khớp với Lloyd.",
        "C": "SVM dùng nhãn đã biết để chọn ranh giới có lề lớn. K-means phải tự xác định nhóm cho điểm 2 mà không có nhãn giám sát.",
        "D": "Logistic cũng có thể cho xác suất, nhưng xác suất ấy ứng với nhãn mục tiêu đã xác định. Trong EM của bài này, danh tính nhóm sinh ra mẫu là thông tin còn ẩn."
      },
      "cues": {
        "A": "Gradient boosting thêm mô hình mới để bù lỗi còn lại. K-means giữ số tâm và luân phiên ước lượng thành viên với vị trí đại diện.",
        "C": "SVM dùng nhãn để tìm đường phân cách có lề. Việc K-means tạo được một đường chia giữa hai tâm không có nghĩa nó đang tối đa lề.",
        "D": "Logistic regression học từ nhãn quan sát. Liên hệ trong câu này cần một mô hình mà nhóm của mỗi mẫu còn chưa được biết."
      }
    },
    "7.20": {
      "reason": "Khoảng cách Euclid cộng bình phương chênh lệch từng cột. Nếu dùng đồng và tuổi, chỉ riêng đơn vị tiền có thể làm tuổi gần như mất tác dụng. Trước khi phân cụm, cần chọn thang đo sao cho khoảng cách thể hiện đúng mức quan trọng mong muốn.",
      "work": "Hai khách lệch 10 tuổi và 1 triệu đồng. Ghi bằng đồng, hai phần đóng góp là 100 và 1.000.000.000.000. Ghi theo triệu thì chúng là 100 và 1. Nếu chia lần lượt cho khoảng 100 tuổi và 100 triệu, hai chênh lệch trở thành 0,1 và 0,01, độc lập với cách ghi đơn vị ban đầu.",
      "cases": {
        "A": "Có thể giữ nguyên nếu hai cột đã được đưa về thang phù hợp và có lý do để giữ đúng trọng số ấy. Chỉ thấy hai cận trên đều viết 100 chưa đủ kết luận.",
        "B": "Có thể trừ trung bình rồi chia độ lệch chuẩn từng cột có độ trải khác 0. Khi ấy lệch một độ lệch chuẩn ở mỗi cột đóng góp như nhau. Chọn cách này nếu đó là ý nghĩa muốn dùng.",
        "C": "Nhân đôi số tâm vẫn giữ nguyên phép cộng giữa 100 và một nghìn tỷ. Mô hình có thêm nhóm nhưng vấn đề đơn vị vẫn còn.",
        "D": "So góc cho hai khách (20,10) và (40,20) cùng hướng, dù tuổi và thu nhập đều gấp đôi. Cách đo ấy phù hợp khi chỉ quan tâm tỷ lệ tương đối."
      },
      "cues": {
        "A": "Thử ghi cùng một khoản thu nhập bằng đồng rồi bằng triệu đồng. Nếu điểm gần nhất thay đổi chỉ vì cách ghi đơn vị, ta cần xem lại thang đo.",
        "C": "K chỉ thay đổi số đại diện. Đổi K không thay đổi cách tuổi và thu nhập đóng góp vào khoảng cách tới từng đại diện.",
        "D": "Đo góc sẽ thay câu hỏi về mức chênh lệch thành câu hỏi về hướng. Hơn nữa, đổi đơn vị riêng cột tiền cũng có thể làm góc thay đổi."
      }
    },
    "7.21": {
      "reason": "Tách tên theo các chữ đầu. D và B là Density-Based, dựa trên mật độ. S và C là Spatial Clustering, phân cụm trong không gian. A là Applications. N là Noise, phần nhiễu có thể nằm ngoài mọi cụm.",
      "work": "Đặt bốn điểm ở 0, 1, 2, 9. Với bán kính 1 và cần ít nhất 3 điểm kể cả chính mình, điểm 1 thấy đủ 0, 1, 2. Ba điểm này tạo thành một cụm. Điểm 9 đứng riêng nên là nhiễu. Mật độ và nhiễu đều hiện diện trong tên thuật toán.",
      "cases": {
        "A": "Đọc cả cụm “Density-Based Spatial Clustering of Applications with Noise”. Hai từ nối of và with không góp chữ vào DBSCAN.",
        "B": "Sampling là lấy mẫu, chẳng hạn rút 3 dòng từ 10 dòng. Ở ví dụ, ta giữ cả bốn điểm để xét lân cận. Chữ S chỉ không gian đặt các điểm.",
        "C": "Khoảng cách giúp xác định ai nằm trong bán kính, sau đó còn phải đếm có đủ đông không. D nhắc đến mật độ. Cụm từ ở C còn thiếu ý nhiễu.",
        "D": "Network thường chỉ mạng lưới. Trong ví dụ không có bước huấn luyện trọng số kết nối. Chữ N nhắc ta rằng điểm 9 có thể đứng ngoài mọi nhóm."
      },
      "cues": {
        "B": "Hai chữ đầu DB là Density-Based, tức dựa trên mật độ. Thuật toán đếm xem một vùng đủ đông hay chưa, không rút mẫu theo một phân bố.",
        "C": "Khoảng cách dùng để tìm hàng xóm. Điều quyết định có mở rộng cụm là số điểm nằm trong vùng ấy, nên chữ D chỉ mật độ.",
        "D": "Hãy đối chiếu chữ N cuối với các điểm bị bỏ ngoài cụm. N là Noise, tức nhiễu. DBSCAN không cần huấn luyện mạng."
      }
    },
    "7.22": {
      "reason": "Đề hỏi đại lượng **không phải đặt trước**. Ta cần quy tắc đo khoảng cách, bán kính ε và ngưỡng đủ đông minPts để nhận diện lõi. Số cụm xuất hiện sau khi nối các vùng lõi với nhau.",
      "work": "Trên 0, 1, 2, 9, 10, 11, dùng khoảng cách trên trục số, ε = 1 và minPts = 3 tính cả mình. Điểm 1 và 10 là hai lõi cách xa nhau. Mỗi lõi kéo theo hai điểm cạnh nó. Kết quả có hai cụm dù chưa hề yêu cầu số 2.",
      "cases": {
        "A": "Giảm bán kính xuống 0,5 làm mỗi điểm chỉ thấy chính mình. Cùng dữ liệu nay không còn lõi. Bán kính là đầu vào quyết định lân cận.",
        "B": "Giữ bán kính 1 nhưng tăng minPts lên 4 thì ngay cả hai điểm đông nhất cũng không đủ chuẩn. Ngưỡng này cần có để kiểm tra từng điểm.",
        "C": "K là số tâm cần cấp trước cho K-means. Với DBSCAN, có thể nhận 0, 1 hoặc nhiều cụm tùy mức độ kết nối mà dữ liệu tạo ra.",
        "D": "Một phần mềm có thể mặc định dùng Euclid. Mặc định vẫn là một lựa chọn cách đo, vì nó quyết định cặp điểm nào được tính là hàng xóm."
      },
      "cues": {
        "A": "Muốn đếm điểm nào đủ gần, ta phải ấn định khoảng cách xa nhất còn được tính là gần. Đó chính là ε, một đầu vào.",
        "B": "Có danh sách hàng xóm rồi vẫn phải biết bao nhiêu mới là đủ đông. minPts đặt điều kiện ấy trước khi tìm lõi.",
        "D": "Ngay cả khi đã ấn định bán kính, ta vẫn phải xác định khoảng cách được đo bằng cách nào. Đó là một lựa chọn đầu vào."
      }
    },
    "7.23": {
      "reason": "Điểm lõi phải có đủ số điểm trong vùng cách nó **không quá ε**. Theo quy ước ở đây, điểm đang xét cách chính nó 0 nên được tính một lần. Điều kiện là lớn hơn hoặc bằng minPts.",
      "work": "Có các điểm 0, 1, 2, 9, bán kính 1 và minPts = 3. Đứng tại 1, đếm được 0 cách 1, chính 1 cách 0, và 2 cách 1. Vừa đủ 3 nên 1 là lõi. Đứng tại 0 chỉ đếm được 0 và 1 nên chưa đủ.",
      "cases": {
        "A": "Không cần tìm tâm trung bình của nhóm trước khi xét lõi. Một vùng rất đông có thể có nhiều lõi dù chỉ có một điểm chính giữa.",
        "B": "Hai điểm đúng trên mép bán kính vẫn được tính. Nếu bỏ chúng hoặc quên chính điểm 1 sẽ làm sai số đếm ở trường hợp vừa đủ.",
        "C": "Điểm 9 cách 1 tới 8 đơn vị, nhưng sự có mặt của nó không hủy tư cách lõi của 1. Chỉ cần đủ điểm ở gần.",
        "D": "Điểm đứng một mình chỉ có số đếm 1. Nó chỉ đủ làm lõi trong trường hợp đặc biệt cho phép minPts = 1, không đáp ứng quy tắc tổng quát."
      },
      "cues": {
        "A": "Một cụm uốn cong có thể có rất nhiều điểm lõi dọc theo đường cong. Không cần xác định một vị trí trung tâm duy nhất.",
        "C": "Một điểm chỉ cần đủ nhiều hàng xóm gần. Những điểm ở xa, thậm chí thuộc cụm khác, không bắt buộc nằm trong bán kính của nó.",
        "D": "Một điểm đứng một mình chỉ đếm được chính nó. Với ngưỡng lớn hơn 1, điểm ấy chưa thể trở thành lõi."
      }
    },
    "7.24": {
      "reason": "Phải kiểm tra hai việc riêng. Trước hết, điểm đang xét **chưa đủ đông để là lõi**. Tiếp theo, nó có nằm trong bán kính của ít nhất một điểm đã đủ đông không? Nếu có thì nó được nhận vào nhóm với vai trò điểm biên.",
      "work": "Với 0, 1, 2, 9, bán kính 1 và ngưỡng 3, điểm 0 chỉ thấy 0 và 1 nên thiếu một điểm. Nhưng 1 thấy 0, 1, 2 nên là lõi. Vì khoảng cách từ 0 đến 1 vừa bằng bán kính, 0 thuộc cụm của 1. Điểm 9 cũng thiếu hàng xóm nhưng lại không gần lõi nào.",
      "cases": {
        "A": "Hạ ngưỡng xuống 2, điểm 0 vẫn nằm ở ngoài cùng trên hình nhưng nay đã là lõi. Vị trí sát mép không quyết định tên gọi.",
        "B": "Điểm 2 cũng giống điểm 0. Cả hai được lõi 1 nhận vào cụm nhưng không tự mở rộng cụm sang vùng tiếp theo.",
        "C": "Điểm 9 mới thỏa điều kiện nhiễu. Khác biệt giữa 9 và 0 là 9 không có lõi nào đủ gần để nhận nó.",
        "D": "Đổi minPts từ 3 thành 4. Điểm 1 vẫn thấy ba điểm nhưng mất tư cách lõi. Lúc này cả bốn điểm đều thành nhiễu vì không còn một lõi nào để nhận điểm biên."
      },
      "cues": {
        "A": "Hãy đếm hàng xóm trước khi nhìn vị trí ngoài rìa hình vẽ. Nếu đạt ngưỡng lõi thì điểm đó được xếp là lõi.",
        "C": "Thiếu hàng xóm chỉ đủ kết luận điểm không phải lõi. Phải kiểm tra tiếp xem có lõi nào đủ gần để nhận nó vào cụm hay không.",
        "D": "Dấu trong điều kiện lõi là “ít nhất”. Đúng bằng ngưỡng đã đủ đạt chuẩn, trong khi điểm biên còn thiếu điều kiện này."
      }
    },
    "7.25": {
      "reason": "Một cụm được mở rộng từ lõi qua các lõi kế cận, rồi nhận cả các điểm biên đủ gần. “Tối đại” nghĩa là đã lấy hết những điểm có thể nối tới theo quy tắc mật độ ấy. Có thể còn cụm khác lớn hơn về số điểm.",
      "work": "Đặt 0, 1, 2, 3, 4 trên trục, ε = 1 và minPts = 3. Các điểm 1, 2, 3 đều là lõi. Từ 1 đi tới 2 rồi 3, hai đầu 0 và 4 được nhận làm biên. Như vậy 0 và 4 cách nhau 4 lần bán kính mà vẫn cùng cụm.",
      "cases": {
        "A": "Tâm gần nhất phù hợp với bước gán của K-means. Trong chuỗi trên, ta chưa hề chọn tâm mà vẫn xác định được nhóm.",
        "B": "Nếu chỉ giữ 0, 1, 2 thì lõi 2 còn nối được đến 3. Phải nhận tiếp 3 và điểm biên 4 mới không bỏ sót phần nối được.",
        "C": "Một quả cầu bán kính 1 trên trục là một đoạn dài 2. Nó không thể chứa cùng lúc 0 và 4. Bán kính giới hạn từng bước mở rộng.",
        "D": "K-means có thể bị yêu cầu chia năm số đó thành hai nhóm. DBSCAN vẫn có một chuỗi lõi nối liền, không cần đọc nhãn từ thuật toán khác."
      },
      "cues": {
        "A": "DBSCAN không bắt đầu bằng danh sách tâm để đem so. Ta mở rộng từ các vùng đủ đông và thu cả những điểm nối được qua nhiều lượt.",
        "C": "ε giới hạn một bước tìm hàng xóm. Nhiều bước liên tiếp qua các điểm lõi có thể đi xa hơn ε rất nhiều.",
        "D": "DBSCAN phải xác định được cụm ngay cả khi chưa hề chạy K-means. Hai cách chia có thể khác nhau trên cùng tọa độ."
      }
    },
    "7.26": {
      "reason": "Sau khi xét hết các lõi, một điểm không đủ làm lõi và cũng không nằm trong lân cận của lõi nào sẽ không được cụm nào nhận. DBSCAN gọi điểm ấy là nhiễu.",
      "work": "Với 0, 1, 2, 9, ε = 1 và minPts = 3, lõi 1 nhận được 0 và 2. Điểm 9 chỉ đếm được chính nó. Khoảng cách tới lõi 1 bằng 8, lớn hơn 1, nên 9 cũng không thể là điểm biên.",
      "cases": {
        "A": "Cần đợi kết quả cuối. Nếu duyệt 0 trước, nó có thể bị đánh dấu tạm là nhiễu. Khi mở rộng từ 1, ta nhận ra 0 thực ra là biên.",
        "B": "Một đầu của cụm dài vẫn có thể cách phần giữa rất xa nhưng nối được theo mật độ. Khoảng cách tới tâm không phải phép thử nhiễu ở đây.",
        "C": "Ba điểm tại các vị trí 0 rồi 0,1 rồi 0,2 với bán kính 0,3 và ngưỡng 3 đều là lõi. Cụm này vẫn hợp lệ dù không cần điểm biên nào.",
        "D": "Nếu số đếm lớn nhất đạt ngưỡng thì điểm đông nhất là lõi. Nếu cả tập đều dưới ngưỡng thì mọi điểm là nhiễu, không riêng điểm đông nhất."
      },
      "cues": {
        "B": "Một điểm ở xa phần giữa của cụm vẫn có thể nối với cụm qua một dãy lõi. DBSCAN không dùng độ xa tâm để loại điểm.",
        "C": "Điểm lõi đã đủ hàng xóm để thuộc cụm. Không có điểm biên kề bên chỉ cho biết vai trò của những hàng xóm quanh nó.",
        "D": "Với cùng ε, nơi đông nhất thường dễ đạt ngưỡng lõi nhất. Muốn xét nhiễu phải kiểm tra cả việc thiếu hàng xóm và thiếu lõi ở gần."
      }
    },
    "7.27": {
      "reason": "DBSCAN không cần đặt trước số tâm. Nó lần theo vùng đủ dày nên có thể giữ các nhóm cong, đồng thời để những điểm không tới được từ lõi ở ngoài mọi cụm.",
      "work": "Hình dung hai hàng điểm uốn theo hai bờ sông. Dọc mỗi bờ, cứ cách 1 m có một điểm. Hai bờ luôn cách nhau hơn 3 m. Với ε = 1,1 m và minPts = 3, các điểm giữa nối dọc từng bờ. Một điểm cách cả hai bờ 10 m được để riêng.",
      "cases": {
        "A": "Nếu mỗi lần tìm hàng xóm phải quét toàn bộ dữ liệu, chi phí có thể cao. Tốc độ còn phụ thuộc số chiều và cách lập chỉ mục tìm kiếm.",
        "B": "Hai bờ tạo hai cụm nhờ kết nối tại chỗ. Không phải khai báo con số 2 và cũng không buộc gán điểm lẻ cho bờ gần hơn.",
        "C": "Giảm ε xuống 0,5 m trong ví dụ sẽ cắt đứt các liên kết. Không cần K vẫn phải chọn bán kính, ngưỡng số điểm và cách đo.",
        "D": "Thêm nhiều chiều nhiễu có thể làm các hàng xóm thật bị đẩy ra ngoài bán kính. Cần kiểm tra đặc trưng và thang đo khi khoảng cách khó phân biệt."
      },
      "cues": {
        "A": "Không phải chọn K trước không đồng nghĩa tìm hàng xóm sẽ nhanh. Chi phí của từng truy vấn lân cận có thể lớn.",
        "C": "DBSCAN suy ra số cụm từ dữ liệu, nhưng vẫn cần ta nói thế nào là ở gần và bao nhiêu điểm mới đủ đông.",
        "D": "Thêm nhiều cột không liên quan có thể làm điểm gần và xa khó phân biệt. Khi đó đếm hàng xóm theo một bán kính cũng bị ảnh hưởng."
      }
    },
    "7.28": {
      "reason": "DBSCAN chuẩn dùng chung một bán kính và một ngưỡng mật độ. Khi các nhóm có độ dày rất khác nhau, bán kính vừa đủ nối nhóm thưa có thể đã lớn đến mức nối nhầm hai nhóm dày.",
      "work": "Trên trục số có ba nhóm mong muốn {0,1,2}, {5,6,7}, {20,24,28}. Với minPts = 3 và ε = 1, hai nhóm đầu có lõi, nhóm sau thành nhiễu. Tăng ε lên 4 cứu được nhóm cuối, nhưng khoảng trống từ 2 tới 5 chỉ dài 3 nên hai nhóm đầu nhập lại.",
      "cases": {
        "A": "Mốc 1.000 không xuất hiện trong điều kiện kiểm tra lõi. Dữ liệu lớn có thể tốn thời gian và bộ nhớ tìm hàng xóm nhưng không có ngưỡng dừng này.",
        "B": "Tăng minPts còn khiến vùng thưa khó đạt chuẩn hơn. Nên so cả số cụm lẫn số điểm bị để ngoài khi thử nhiều cặp tham số.",
        "C": "Mỗi lân cận Euclid có dạng tròn trong mặt phẳng. Ghép nhiều vùng tròn dọc một đường cong lại có thể tạo cả một vòng, nên cụm không bắt buộc có dạng cầu.",
        "D": "Chuẩn hóa đáng cân nhắc khi dùng tuổi và thu nhập, vì đổi đơn vị tiền có thể lấn át tuổi. Nếu bán kính đã được định nghĩa là 100 mét trên bản đồ phẳng, ta lại muốn giữ khoảng cách ấy."
      },
      "cues": {
        "A": "Ngưỡng minPts áp dụng cho số hàng xóm để xét lõi. Không có dòng nào trong định nghĩa đặt trần 1.000 mẫu cho toàn bộ dữ liệu.",
        "C": "Một lân cận Euclid có thể có hình cầu. Hợp của hàng loạt lân cận nối nhau lại có thể là một dải cong dài.",
        "D": "Nếu hai tọa độ đều đo bằng mét và khoảng cách thực là điều cần giữ, chuẩn hóa từng trục thậm chí có thể làm sai ý nghĩa bán kính."
      }
    },
    "7.29": {
      "reason": "Khi bán kính tăng, một điểm giữ mọi hàng xóm cũ và có thể nhận thêm hàng xóm mới. Những lõi từng nằm ở hai vùng tách biệt có thể nối thành một chuỗi. Kết quả thường là ít cụm hơn khi ε quá lớn.",
      "work": "Lấy 0, 1, 2 và 8, 9, 10 với minPts = 3. Ở ε = 1, lõi 1 và 9 tạo hai nhóm. Tăng ε lên 6, hai điểm 2 và 8 đều đủ lõi và cách nhau đúng 6. Cầu nối này gộp hai nhóm thành một.",
      "cases": {
        "A": "Khi ε nhỏ, một chuỗi có thể bị đứt thành nhiều đoạn. Khi tăng ε, các liên kết đã tồn tại không mất đi nếu giữ dữ liệu và cách đo.",
        "B": "Nếu ε phủ cả 6 điểm, mỗi điểm thấy đủ 6, vượt ngưỡng 3. Từ bất kỳ điểm nào cũng tới được mọi điểm còn lại.",
        "C": "Không có lõi khi minPts vượt số mẫu hoặc lân cận quá thưa. Mở rộng bán kính với ngưỡng cố định chỉ làm điều kiện đếm dễ đạt hơn.",
        "D": "Một thay đổi nhỏ có thể không vượt qua khoảng cách nào giữa các mẫu. Khi bán kính đạt 6 trong ví dụ, cặp 2 và 8 đã đổi từ không nối được sang nối được."
      },
      "cues": {
        "A": "Tăng ε mở thêm đường nối giữa các vùng lõi. Khi bán kính đủ lớn, hai nhóm trước kia tách biệt có thể nhìn thấy nhau.",
        "C": "Với cùng minPts, mở rộng bán kính không làm điểm nào mất hàng xóm. Vì thế các điểm đã là lõi không tự biến thành nhiễu.",
        "D": "Mỗi cặp điểm vừa lọt vào bán kính có thể làm thay đổi số đếm hoặc nối hai vùng. Cần xét ε so với khoảng cách thực của dữ liệu."
      }
    },
    "7.30": {
      "reason": "Giữ nguyên dữ liệu và ε thì danh sách hàng xóm của từng điểm cố định. Tăng minPts chỉ nâng mức tối thiểu để được coi là lõi. Mọi điểm đạt mức mới chắc chắn đã đạt mức cũ, nên không thể có thêm lõi.",
      "work": "Với 0, 1, 2, 9 và ε = 1, ta đếm được lần lượt 2, 3, 2, 1 điểm. Ngưỡng 2 cho ba lõi. Ngưỡng 3 chỉ còn điểm 1. Ngưỡng 4 không còn lõi. Tăng tiếp lên 5 vẫn là 0.",
      "cases": {
        "A": "Nếu đồng thời tăng bán kính, số hàng xóm có thể tăng và tạo thêm lõi. Câu hỏi đã giữ cố định bán kính nên không có tác động ấy.",
        "B": "Muốn biết có giảm thật hay không, tìm điểm đã đủ chuẩn cũ nhưng chưa đạt chuẩn mới. Nếu không có điểm nào như thế, số lõi giữ nguyên.",
        "C": "Đổi ngưỡng từ 2 lên 3 loại hai điểm có số đếm đúng 2. Như vậy có trường hợp giảm thật sự dù không đổi vị trí bất kỳ điểm nào.",
        "D": "Số hàng xóm không phụ thuộc minPts khi ε cố định. Tư cách lõi lại phụ thuộc trực tiếp vào phép so số đếm đó với minPts."
      },
      "cues": {
        "A": "Hãy lấy một điểm thiếu một hàng xóm ở mức cũ. Nâng yêu cầu trong khi giữ nguyên bán kính chỉ làm điểm ấy thiếu nhiều hơn.",
        "C": "Một điểm vừa đủ ngưỡng cũ sẽ mất tư cách lõi ngay khi ngưỡng tăng, dù không điểm nào di chuyển.",
        "D": "Danh sách hàng xóm chỉ do dữ liệu, cách đo và ε quyết định. Tên gọi “lõi” còn phải qua phép so với minPts."
      }
    },
    "pca01": {
      "reason": "PCA cần biết đám điểm trải rộng theo hướng nào quanh vị trí trung bình. Trừ vector trung bình tương đương dời gốc tọa độ đến giữa đám điểm. Mỗi tọa độ mới cho biết mẫu cao hơn hay thấp hơn mức điển hình bao nhiêu.",
      "work": "Hai số 101 và 103 có trung bình 102. Trừ 102 còn −1 và 1, bình phương rồi lấy trung bình được 1. Nếu bình phương ngay hai số gốc rồi lấy trung bình sẽ được 10.405. Phần chênh 10.404 chính là 102², phản ánh vị trí gốc cũ chứ không phải độ trải.",
      "cases": {
        "A": "Ở ví dụ này phương sai tình cờ bằng 1. Với 100 và 104, trừ tâm còn −2 và 2, phương sai là 4. Muốn phương sai 1 còn phải chia cho độ lệch chuẩn 2.",
        "B": "Cộng 1.000 vào mọi quan sát, tâm cũng tăng 1.000. Mỗi độ lệch giữ nguyên, đúng với ý muốn giữ cách đám điểm trải ra khi chỉ dời vị trí.",
        "C": "Hai cột (1,2,3) và (2,4,6) sau định tâm thành (−1,0,1) và (−2,0,2). Cột sau vẫn gấp đôi cột trước.",
        "D": "Một điểm cách các điểm còn lại 100 đơn vị vẫn cách chúng 100 sau khi dời gốc. Phép trừ cùng một vector không xóa dòng nào."
      },
      "cues": {
        "A": "Trừ cùng một số trên cả cột kéo trung bình về 0 nhưng giữ nguyên mọi hiệu giữa hai quan sát. Độ trải của cột chưa thay đổi.",
        "C": "Nếu hai cột giống hệt nhau trước khi trừ tâm, chúng vẫn giống hệt nhau sau khi trừ tâm. Không thể từ đó kết luận độc lập.",
        "D": "Mỗi hàng vẫn còn nguyên trong bảng sau khi trừ tâm. Một giá trị rất xa những giá trị khác còn có thể kéo cả trung bình về phía nó."
      }
    },
    "pca02": {
      "reason": "Mỗi hàng của X̂ là một đặc trưng, mỗi cột là một mẫu. Muốn đo hai đặc trưng cùng biến thiên thế nào, nhân hai hàng tương ứng theo từng mẫu, cộng N tích rồi chia N. Phải chuyển vị bảng thứ hai để hàng của nó trở thành cột.",
      "work": "Thử hai hàng đã trừ tâm (−1,0,1) và (−2,0,2). Ô hàng 1 cột 2 là [(−1)(−2) + 0 × 0 + 1 × 2]/3 = 4/3. Có hai đặc trưng nên kết quả phải là bảng 2 × 2 dù có tới ba mẫu.",
      "cases": {
        "A": "Nhân theo thứ tự này cho bảng 3 × 3 ở ví dụ, mỗi ô so hai mẫu. Nếu ngay từ đầu mỗi hàng chứa một mẫu thì thứ tự này mới cho bảng theo đặc trưng.",
        "B": "Ghép hai bảng 2 × 3 không thực hiện được vì 3 cột ở bảng trái khác 2 hàng ở bảng phải. Trùng kích thước khi d = N cũng không biến phép nhân này thành tích giữa các hàng.",
        "C": "Kích thước là (d × N)(N × d). Hai số N ở giữa khớp nhau và chính là số tích được cộng trong mỗi ô. Hai số d phía ngoài cho đúng số hàng và số cột cần tìm.",
        "D": "Chuyển vị riêng chỉ đổi chỗ hàng và cột. Chia cho N vẫn chưa có bước nhân độ lệch của hai đặc trưng trên cùng một mẫu."
      },
      "cues": {
        "A": "Hàng của X̂ᵀ là các mẫu. Nhân X̂ᵀ với X̂ sẽ tạo một ô cho mỗi cặp mẫu, còn ta cần một ô cho mỗi cặp đặc trưng.",
        "B": "Kích thước đang là (d × N) nhân (d × N). Hai chiều ở giữa không khớp khi N khác d, nên công thức không dùng được tổng quát.",
        "D": "Chuyển vị và chia N chỉ sắp lại rồi co từng giá trị. Ta còn thiếu phép nhân các độ lệch của hai đặc trưng trên cùng mẫu trước khi cộng."
      }
    },
    "pca03": {
      "reason": "Hiệp phương sai bằng 0 nghĩa là các tích độ lệch cộng lại bằng 0. Đóng góp dương và âm có thể triệt tiêu dù biến này xác định hoàn toàn biến kia theo một đường cong. Vì vậy chỉ kết luận được không có tương quan tuyến tính theo nghĩa hiệp phương sai.",
      "work": "Xét x bằng −1, 0, 1. Giá trị gốc x² là 1, 0, 1 có trung bình 2/3. Trừ tâm được y bằng 1/3, −2/3, 1/3. Nhân từng cặp x và y rồi cộng, ta có −1/3 + 0 + 1/3 = 0. Chia 3 vẫn bằng 0.",
      "cases": {
        "A": "Biết x = 0 thì chắc chắn y = −2/3, trong khi chưa biết x thì chỉ một trong ba mẫu có y như thế. Thông tin về x làm thay đổi dự đoán về y nên hai biến không độc lập.",
        "B": "Theo cách chia cho 3, phương sai x bằng 2/3 còn phương sai y bằng (1/9 + 4/9 + 1/9)/3 = 2/9. Chúng khác nhau dù tích chéo trung bình bằng 0.",
        "C": "Nối hai điểm ngoài cùng được đường ngang y = 1/3. Điểm giữa có y = −2/3 nằm lệch hẳn xuống dưới. Ba điểm không thẳng hàng.",
        "D": "Nếu cả hai độ lệch chuẩn dương, hệ số tương quan Pearson là hiệp phương sai chia tích hai độ lệch chuẩn nên cũng bằng 0. Nếu một biến hằng, không được chia cho độ lệch chuẩn 0."
      },
      "cues": {
        "A": "Độc lập có nghĩa là biết một biến không giúp đoán biến kia. Tích chéo trung bình bằng 0 vẫn cho phép biết chính xác biến kia qua một hàm cong.",
        "B": "Hiệp phương sai lấy tích giữa hai biến. Muốn biết độ trải riêng của từng biến phải tính bình phương độ lệch của chính nó.",
        "C": "Tổng tích bằng 0 có thể do nhiều tích trái dấu bù nhau. Điều ấy không bắt buộc từng cặp tọa độ thỏa một phương trình đường thẳng."
      }
    },
    "pca04": {
      "reason": "Với mỗi mẫu đã trừ tâm x, tọa độ dọc hướng đơn vị u là số uᵀx. Muốn biết các tọa độ này phân tán bao nhiêu, bình phương từng số rồi lấy trung bình vì tâm của chúng đã bằng 0.",
      "work": "Một bình phương viết thành (uᵀx)(xᵀu) = uᵀ(xxᵀ)u. Hướng u giữ cố định cho mọi mẫu. Lấy trung bình các bảng xxᵀ ở giữa được ma trận hiệp phương sai S theo quy ước 1/N. Vậy kết quả là uᵀSu.",
      "cases": {
        "A": "Thử S có đường chéo 4 và 1, hai ô khác bằng 0. Với u = (1,0), Su = (4,0), nhân tiếp với hàng (1,0) được 4, đúng phương sai ngang.",
        "B": "Tích uᵀu chỉ đo bình phương độ dài của hướng. Nó luôn bằng 1 với vector đơn vị, dù dữ liệu dọc trục đó trải rộng gấp bao nhiêu lần.",
        "C": "Trace cộng các ô trên đường chéo. Trong ví dụ nó bằng 5, là tổng của hai trục, còn chọn riêng trục ngang hoặc dọc cho 4 hoặc 1.",
        "D": "Định thức ở ví dụ bằng 4 × 1 = 4, tình cờ trùng phương sai ngang. Xoay u sang dọc, kết quả cần là 1 nhưng định thức vẫn bằng 4."
      },
      "cues": {
        "B": "Biểu thức này không chứa S. Thay cả tập dữ liệu bằng các điểm cách tâm xa gấp đôi vẫn cho cùng một số, trong khi phương sai phải tăng gấp bốn.",
        "C": "Vết của S cộng độ trải trên mọi trục của một hệ trực chuẩn. Câu hỏi chỉ giữ phần biến thiên nhìn thấy theo một hướng u.",
        "D": "Định thức hoàn toàn không đổi khi ta chỉ xoay hướng quan sát u. Với một đám điểm dài và hẹp, nhìn dọc và nhìn ngang lại cho độ trải khác nhau."
      }
    },
    "pca05": {
      "reason": "Mỗi trị riêng cho biết lượng phương sai trên một trục chính. Muốn tính tỷ lệ của trục thứ nhất, lấy trị riêng lớn nhất chia tổng tất cả trị riêng, kể cả những trục sẽ bỏ.",
      "work": "Tổng phương sai là 8 + 2 + 0 = 10. Trục đầu giữ 8 trong 10 phần. Chia được 0,8 rồi nhân 100 để viết thành 80%. Phần còn lại là 2 trong 10, tức 20%.",
      "cases": {
        "A": "Đây là phần của trục thứ hai và cũng là phần mất khi bỏ cả hai trục sau. Đề hỏi phần được giữ bởi trục đầu.",
        "B": "Kiểm tra bằng phép nhân ngược. 80% của 10 bằng 8. Nhân tất cả trị riêng với cùng một hệ số dương vẫn giữ nguyên tỷ lệ này.",
        "C": "Trục cuối bằng 0 nhưng trục thứ hai vẫn còn 2. Giữ cả hai trục đầu mới thu đủ 10 phần.",
        "D": "Số 8 đang là lượng phương sai. Nếu tổng là 100 thì mới được 8%. Ở đây 8% của tổng 10 chỉ là 0,8."
      },
      "cues": {
        "A": "Phải lấy trị riêng lớn nhất cho thành phần đầu. 20% tương ứng phần nhỏ còn lại sau khi bỏ thành phần ấy khỏi tổng.",
        "C": "Trị riêng 0 chỉ cho biết có một hướng không chứa biến thiên. Ngoài hướng chính đầu tiên vẫn còn hướng có trị riêng dương.",
        "D": "8 là lượng phương sai theo trục đầu. Để thành phần trăm phải so với tổng phương sai, chứ chưa thể gắn ngay dấu %."
      }
    },
    "pca06": {
      "reason": "Đề có hai điều kiện. Phải giữ **ít nhất 80%**, đồng thời phải dùng **ít trục nhất**. Cộng từ trị riêng lớn nhất để mỗi lần thêm trục đều lấy được phần lớn nhất còn lại.",
      "work": "Tổng là 9 + 4 + 2 + 1 = 16. Mốc cần đạt bằng 0,8 × 16 = 12,8. Một trục tốt nhất chỉ có 9. Thêm trục thứ hai được 9 + 4 = 13, đã vượt mốc. Hai trục đủ và một trục không thể đủ.",
      "cases": {
        "A": "Dù chọn trục tốt nhất cũng chỉ giữ được 9/16 = 56,25%. Nếu hạ ngưỡng xuống 50% thì một trục sẽ là lựa chọn tối thiểu.",
        "B": "Ba trục giữ 15/16 = 93,75%. Đây là số trục tối thiểu nếu yêu cầu 90%. Với yêu cầu hiện tại, bỏ trục thứ ba vẫn đủ.",
        "C": "Chữ C ghi giá trị 2. Lấy 13/16 = 81,25%, vượt mốc 1,25 điểm phần trăm. Không cần cố tìm tổ hợp bằng đúng 80%.",
        "D": "Cả bốn trục giữ 100% nhưng không giảm số chiều. Có thể cần bốn trục khi ngưỡng cao hơn 93,75%, chẳng hạn 95%."
      },
      "cues": {
        "A": "Trục đầu giữ 9 trong tổng 16. Một nửa của 16 là 8, nên 9 chỉ nhỉnh hơn một nửa, còn cách xa mức 80%.",
        "B": "Ba trục có thể vượt 80%. Chữ “nhỏ nhất” đòi hỏi kiểm tra xem bỏ trục thứ ba đi có còn đủ không.",
        "D": "Giữ cả bốn chắc chắn bảo toàn dữ liệu theo các trục đó. Điều cần tìm lại là thời điểm vừa đủ vượt ngưỡng, để bỏ được nhiều trục nhất."
      }
    },
    "pca07": {
      "reason": "Tọa độ chiếu đo độ dịch chuyển từ **tâm dữ liệu** theo hướng u. Trước khi lấy tích vô hướng, phải chuyển gốc từ (0,0) tới trung bình (2,1).",
      "work": "Từ tâm (2,1) đến x = (4,2) cần đi sang phải 4 − 2 = 2 và lên 2 − 1 = 1. Hướng u = (1,0) chỉ đo phần ngang. Tích vô hướng bằng 1 × 2 + 0 × 1 = 2.",
      "cases": {
        "A": "Dấu dương cho biết đi cùng chiều u. Đặt chân hình chiếu ở (4,1) thì đoạn từ tâm đến đó dài đúng 2, còn một đơn vị phía trên bị bỏ qua.",
        "B": "Số 4 đo vị trí theo trục ngang cũ. Nếu trung bình có hoành độ 0 thì phép trừ sẽ giữ lại 4, nhưng ở đây đã có sẵn 2 đơn vị từ gốc tới tâm.",
        "C": "Độ dịch theo phương đứng đúng là 1. Nếu u = (0,1) thì ta sẽ nhân nó với 1 và bỏ độ dịch ngang.",
        "D": "Một điểm như (2,9) nằm ngay trên đường thẳng đứng qua tâm. Độ dịch ngang của nó bằng 0. Điểm (4,2) lại lệch sang phải."
      },
      "cues": {
        "B": "4 đo từ gốc tọa độ ban đầu. Trục PCA ở đây lấy vị trí trung bình làm gốc mới, nên phải trừ hoành độ 2 trước.",
        "C": "Sau khi trừ tâm, độ lệch theo trục đứng đúng là 1. Thành phần đứng của u bằng 0 nên phần lệch này không góp vào điểm chiếu.",
        "D": "Thành phần thứ hai bằng 0 chỉ chặn tín hiệu dọc trục đứng. Độ lệch theo trục ngang vẫn nhân với 1."
      }
    },
    "pca08": {
      "reason": "z là số bước có dấu dọc trục u, tính từ trung bình μ. Để trở về tọa độ ban đầu, tạo vector dịch chuyển bằng u nhân z rồi cộng vào điểm xuất phát μ.",
      "work": "Hướng (1,0) nghĩa là đi sang phải một đơn vị và không đi lên. Với z = 2, độ dịch bằng (2,0). Bắt đầu tại (2,1), cộng từng tọa độ được (2 + 2, 1 + 0) = (4,1).",
      "cases": {
        "A": "Đây là tọa độ trong hệ đã dời gốc về tâm. Nếu đề chỉ hỏi vector dịch chuyển hoặc nếu tâm ban đầu bằng (0,0), kết quả này sẽ đủ.",
        "B": "Kiểm tra bằng cách chiếu lại. Lấy (4,1) trừ (2,1) được (2,0), nhân với (1,0) trả về z = 2 như đề.",
        "C": "Điểm này có thể là điểm gốc trước khi nén. Tọa độ chiếu ngang không lưu phần lệch dọc từ 1 lên 2 nên không thể tự thêm lại phần ấy.",
        "D": "Từ (2,1) đến (0,1) phải đi sang trái 2 bước. Với hướng u vẫn chỉ sang phải, điều này đòi hỏi z = −2."
      },
      "cues": {
        "A": "Lấy z nhân u cho đúng vector (2,0). Đó là độ dời từ trung bình. Đề hỏi tọa độ điểm sau khi đặt vector ấy trở lại hệ gốc.",
        "C": "Muốn đi từ tung độ trung bình 1 tới 2 cần thêm một bước theo chiều dọc. Hướng được giữ lại chỉ cho phép đi ngang.",
        "D": "Hoành độ 0 xuất hiện nếu đi từ tâm 2 sang trái 2 đơn vị. Với z dương và u hướng sang phải, ta phải đi theo chiều ngược lại."
      }
    },
    "pca09": {
      "reason": "Đảo u là đảo chiều dương trên cùng một đường trục. Cùng một điểm được đo theo chiều ngược sẽ có tọa độ đổi dấu. Khi dựng lại, nhân hướng mới với tọa độ mới nên hai dấu âm triệt tiêu.",
      "work": "Cho điểm đã trừ tâm là (3,2). Dùng u = (1,0) được z = 3 và điểm chiếu (3,0). Dùng −u = (−1,0) được z mới bằng −3. Nhân −3 với (−1,0) lại được (3,0). Điểm trên hình chưa hề di chuyển.",
      "cases": {
        "A": "Phương sai dùng bình phương tọa độ đã định tâm. Cả 3² lẫn (−3)² đều là 9. Đảo hướng không nhân đôi bất cứ phần đóng góp nào.",
        "B": "Nếu hướng v vuông góc với u thì tích vô hướng bằng 0. Đảo u chỉ đổi dấu tích đó, mà âm của 0 vẫn bằng 0.",
        "C": "Giữ nguyên z = 3 rồi nhân với hướng mới mới cho (−3,0). Làm như thế đã quên tính lại tọa độ của cùng điểm theo trục vừa đổi chiều.",
        "D": "Tổng quát, tọa độ mới bằng −z và (−u)(−z) = uz. Khi cộng lại cùng vector trung bình, hai kết quả trong hệ gốc vẫn trùng nhau."
      },
      "cues": {
        "A": "Đổi hướng làm từng điểm chiếu đổi dấu. Khi bình phương để đo độ trải, dấu âm biến mất, không xuất hiện hệ số 2.",
        "B": "Hai đường vuông góc vẫn tạo góc vuông dù ta quay đầu mũi tên trên một đường. Hãy kiểm tra bằng tích vô hướng.",
        "C": "Phản xạ chỉ xảy ra nếu ta đổi dấu một trong hai thừa số. Khi tính lại đúng, cả điểm số và vector hướng đều đổi dấu."
      }
    },
    "pca10": {
      "reason": "Sai số tái tạo là phần bị bỏ khi chiếu xuống ít chiều hơn. Các trục chính vuông góc nên bình phương phần sai bằng tổng bình phương các tọa độ bị bỏ. Trung bình mỗi bình phương theo 1/N chính là trị riêng tương ứng.",
      "work": "Ba trục mang phương sai 5, 3 và 1. Dựng lại từ hai trục đầu giữ nguyên tọa độ thứ nhất và thứ hai, đặt tọa độ thứ ba về 0 trong hệ đã trừ tâm. Chỉ phần thứ ba góp lỗi, nên trung bình bình phương khoảng cách còn 1.",
      "cases": {
        "A": "Cộng 5 và 3 được 8, là lượng giữ lại. Nếu đề hỏi lượng phương sai được bảo toàn thì chọn số này.",
        "B": "Cộng cả ba được 9. Đây sẽ là lỗi khi bỏ hết các trục và chỉ dùng điểm trung bình để đại diện cho mọi mẫu.",
        "C": "Kiểm tra bằng phép bù. Tổng 9 trừ phần giữ lại 8 bằng 1. Trị riêng đã dùng hệ số 1/N nên không chia thêm cho số mẫu.",
        "D": "Chia 1 cho 9 cho tỷ lệ phương sai bị mất, khoảng 11,11%. Đề hỏi lượng lỗi trung bình trên mỗi mẫu, chưa yêu cầu quy về tỷ lệ."
      },
      "cues": {
        "A": "Hai trị riêng lớn mô tả phần ta còn dựng lại được. Sai số phải lấy từ phần không còn nằm trên hai trục giữ lại.",
        "B": "Cộng cả ba trị riêng cho độ biến thiên trước nén. Hai trục đã tái tạo được không cần trả vào khoản lỗi.",
        "D": "Câu hỏi đã yêu cầu trung bình theo mẫu và ma trận đã dùng hệ số 1/N. Chia thêm cho tổng phương sai sẽ đổi đại lượng sang tỷ lệ."
      }
    },
    "pca11": {
      "reason": "PCA ưu tiên hướng có phương sai lớn. Phương sai phụ thuộc bình phương đơn vị đo. Nếu muốn tiền và độ dài có cơ hội đóng góp tương đương, có thể chuẩn hóa từng cột bằng trung bình và độ lệch chuẩn của tập huấn luyện.",
      "work": "Giả sử hai cột có độ lệch chuẩn 1.000.000 đồng và 2 mét. Một mẫu cao hơn trung bình đúng 1.000.000 đồng và 2 mét sẽ có giá trị chuẩn hóa (1,1). Đổi 2 mét thành 200 cm cũng đổi mẫu số thành 200 cm nên kết quả vẫn là 1.",
      "cases": {
        "A": "Nếu chỉ đổi mét thành cm, riêng phương sai cột chiều dài sẽ nhân 10.000. Thứ tự các hướng chính có thể đảo dù vật đo không thay đổi.",
        "B": "Học các hệ số trên train, dùng nguyên chúng cho dữ liệu mới và cho test. Nếu độ lớn theo đơn vị gốc chính là điều cần bảo toàn thì có thể chủ động giữ thang đó.",
        "C": "Dùng trung bình hay độ lệch chuẩn của test khi học đã cho quy trình nhìn thấy phân bố của tập dùng để đánh giá. Phải tách tập trước rồi mới tính thống kê.",
        "D": "Nhân 0 làm mọi mẫu trùng ở gốc. Hai chiều lúc đó có phương sai bằng nhau vì đều bằng 0, nhưng không còn khác biệt nào để PCA tìm hướng."
      },
      "cues": {
        "A": "Đổi đồng thành triệu đồng làm phương sai của cột tiền giảm một nghìn tỷ lần. Vì PCA nhìn vào phương sai, hướng ưu tiên có thể đổi.",
        "C": "Ngay cả khi giấu nhãn, dùng test tính trung bình và độ lệch chuẩn vẫn để số đo của mẫu kiểm tra tác động vào cách học.",
        "D": "Lúc đó các điểm hoàn toàn trùng nhau. Không còn độ trải theo bất kỳ hướng nào để PCA tìm ra hướng đáng giữ."
      }
    },
    "pca12": {
      "reason": "Trải ảnh thành một vector, mỗi tọa độ là độ sáng một pixel. Trừ ảnh trung bình rồi tìm các hướng có phương sai lớn. Khi xếp một hướng ấy lại thành hình ảnh, ta thấy một eigenface, mô tả cách nhiều pixel thường cùng thay đổi.",
      "work": "Thu nhỏ bài toán còn hai pixel với độ sáng trung bình (100,100). Giả sử biến thiên chính làm pixel đầu sáng hơn và pixel sau tối đi cùng lượng. Hướng tương ứng tỷ lệ với (1,−1). Đi thêm (10,−10) từ trung bình cho ảnh (110,90). Đi ngược lại cho (90,110).",
      "cases": {
        "A": "Một hướng dùng được cho nhiều ảnh. Hệ số chiếu cho biết một ảnh mang kiểu biến thiên ấy nhiều hay ít, cùng chiều hay ngược chiều.",
        "B": "Ta có thể tính trung bình và hiệp phương sai mà chưa biết ảnh thuộc về ai. Muốn dự đoán danh tính cần thêm bước nhận dạng dựa trên dữ liệu hoặc nhãn phù hợp.",
        "C": "Hướng trong ví dụ có thành phần âm, biểu diễn tối đi so với mức nền. Nó không buộc phải là một ảnh gốc có cường độ pixel không âm.",
        "D": "Một cụm là tập nhiều quan sát được ghép với nhau. Eigenface là một hướng tọa độ, và một ảnh có thể dùng đồng thời nhiều hướng khi tái tạo."
      },
      "cues": {
        "B": "Ta có thể che toàn bộ tên người mà vẫn tìm được hướng các pixel cùng thay đổi mạnh nhất. Nhãn người không tham gia phép tính PCA.",
        "C": "Xếp một vector riêng thành hình chữ nhật giúp ta nhìn được hướng biến thiên. Hình trông giống khuôn mặt chưa chứng minh nó là một bức ảnh đã chụp.",
        "D": "Một thành phần PCA cho mỗi ảnh một hệ số chiếu. Nó không đưa ra danh sách thành viên của một nhóm người."
      }
    }
  }
};
