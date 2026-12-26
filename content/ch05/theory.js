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
        "Hai kết quả",
        "Ôn 1 giờ 45 phút thì đỗ hay trượt?",
        "Trong nhóm 20 sinh viên, có hai bạn cùng ôn đúng 1,75 giờ. Nếu chỉ được biết số giờ ôn, bạn sẽ dự đoán thế nào cho hai bạn ấy? Thử chọn một trong ba câu trả lời trước khi xem hình. Cả hai đỗ, cả hai trượt, hay chưa đủ thông tin để khẳng định?",
        [
          "plot",
          "hours"
        ],
        "Dóng thẳng lên từ 1,75. Bạn gặp cả hai nhãn. Mọi quy tắc chỉ nhận số giờ và luôn cho một nhãn cố định ở mỗi đầu vào đều sai ít nhất một trong hai trường hợp. Thêm một chữ số sau dấu phẩy cho thời gian cũng không phân biệt được hai dòng giống nhau trong bảng.",
        [
          "ask",
          "Xem đủ 20 quan sát và thử đếm theo nhóm",
          "**Trượt** ở 0,5 · 0,75 · 1 · 1,25 · 1,5 · 1,75 · 2 · 2,5 · 3 · 3,5 giờ.",
          "**Đỗ** ở 1,75 · 2,25 · 2,75 · 3,25 · 4 · 4,25 · 4,5 · 4,75 · 5 · 5,5 giờ.",
          "Dưới 2 giờ có 1/7 đỗ. Từ 2 đến dưới 4 có 3/7 đỗ. Từ 4 trở lên có 6/6 đỗ. Ranh nhóm do ta chọn. Sáu lần đỗ chưa đủ để hứa mọi người học 4 giờ đều đỗ."
        ],
        "Gọi $x$ là số giờ ôn, $y$ là kết quả đã quan sát, với 1 là đỗ và 0 là trượt. Mỗi cặp $(x,y)$ là một mẫu. **Phân loại nhị phân** (binary classification) là chọn một trong hai nhãn đó cho một mẫu mới.",
        "Trước khi chọn, ta hỏi một câu khác. Trong những bạn có cùng thông tin đầu vào, tỉ lệ đỗ dự kiến là bao nhiêu? Viết $p=P(Y=1\\mid x)$, đọc là xác suất đỗ khi đã biết $x$. Chữ hoa $Y$ chỉ kết quả còn chưa biết. Dấu gạch đứng nhắc ta đang xét điều kiện nào. Từ hai dòng tại 1,75 giờ ta đếm được 1/2, nhưng ước lượng cho người tiếp theo còn có thể dùng thông tin của các giờ lân cận.",
        [
          "h",
          "Thử một đường thẳng trên chính 20 dòng"
        ],
        "Hồi quy tuyến tính (linear regression) dự báo một số. Nếu khớp đường thẳng bằng cách làm nhỏ tổng bình phương sai số trên bảng này, ta được gần đúng $0{,}2346x-0{,}1539$. Đây là phép tính thêm từ dữ liệu slide. Thử hai đầu của khoảng 0 đến 6 giờ.",
        [
          "grid",
          "Đọc đầu ra như xác suất thì vướng ở đâu?",
          [
            "Giờ",
            "Thay số",
            "Cách hiểu"
          ],
          [
            "0",
            "−0,1539",
            "Xác suất âm"
          ],
          [
            "3",
            "0,7038 − 0,1539 ≈ 0,55",
            "Hợp lệ ở điểm này"
          ],
          [
            "6",
            "1,4076 − 0,1539 ≈ 1,25",
            "Vượt 100%"
          ]
        ],
        [
          "ask",
          "Tự tìm hệ số của đường thẳng",
          "Trung bình giờ ôn là $55{,}75/20=2{,}7875$, trung bình nhãn là $10/20=0{,}5$. Cộng bình phương số giờ được 198,5625. Tổng $xy$ chỉ cộng giờ của 10 bạn đỗ nên bằng 38.",
          "Với đường bình phương tối thiểu có hệ số chặn, độ dốc bằng tổng tích hai độ lệch chia cho tổng bình phương độ lệch của x. Tử bằng $38-55{,}75\\times0{,}5=10{,}125$. Mẫu bằng $198{,}5625-55{,}75\\times2{,}7875=43{,}159375$. Chia được khoảng 0,2346. Đường đi qua hai giá trị trung bình nên hệ số chặn bằng $0{,}5-0{,}2346\\times2{,}7875$."
        ],
        "Cắt mọi giá trị vượt 1 về 1 sẽ gộp 1,25 và 2 vào cùng một dự báo chắc chắn. Khi thay trọng số một chút mà vẫn vượt 1, đầu ra bị cắt cũng đứng yên. Còn thuật toán Perceptron (PLA) trên slide 4–5 dùng dấu của điểm để chọn −1 hoặc +1. Đổi tên hai nhãn thành 0 và 1 vẫn chưa cho biết mức chênh giữa một dự báo 51% và một dự báo 99%.",
        [
          "h",
          "Giữ phép tính điểm, đổi cách đọc điểm"
        ],
        "Trong Hồi quy Logistic (Logistic Regression), ta tính một **điểm** $z=wx+b$ rồi đổi nó thành **xác suất** qua hàm chữ S. Cuối cùng mới chọn **nhãn**. Tên “hồi quy” đến từ việc mô hình hóa một đại lượng liên tục. Bài toán dùng đại lượng đó để phân lớp.",
        [
          "plot",
          "scores"
        ],
        "Theo trục ngang, tăng điểm từ rất âm đến rất dương. Đường cong tăng nhanh ở giữa và gần như nằm ngang ở hai đầu. Slide 10 còn có đường $e^s/(e^s+e^{-s})$. Chia cả tử và mẫu cho $e^s$ cho $1/(1+e^{-2s})$, tức cùng dạng nhưng chạy nhanh gấp đôi theo điểm. Vì sao lại có số mũ âm trong mẫu?"
      ],
      [
        "cong-thuc",
        "Từ odds đến sigmoid",
        "Đi ngược từ ba bạn đỗ và một bạn trượt",
        "Ví dụ tự đặt. Trong bốn bạn có cùng đầu vào, ba bạn đỗ. Có hai phép chia hợp lý. Chia 3 cho **cả 4 bạn** để được xác suất thực nghiệm 0,75. Chia 3 cho **1 bạn trượt** để được tỷ lệ cược (odds) bằng 3. Ta vừa đổi mẫu số.",
        [
          "ask",
          "Ôn tỷ lệ cược và phép đổi ngược",
          "Với 2 bạn đỗ, 8 bạn trượt, $p=2/10=0{,}2$ và odds bằng $2/8=0{,}25$. Chia cả hai số đếm cho 10 cho ta cùng tỷ lệ $p/(1-p)$. Nếu chỉ biết odds bằng 3, hãy đếm 3 phần đỗ và 1 phần trượt. Trong tổng 4 phần, phần đỗ chiếm $3/(3+1)$.",
          "Khi cả nhóm đều đỗ, mẫu số đếm người trượt bằng 0. Đó là giới hạn của phép tính trên tần số, chưa phải xác suất mô hình với tham số hữu hạn."
        ],
        [
          "ask",
          "Ôn hàm mũ và cách dùng phím exp",
          "Cơ số $e$ xấp xỉ 2,71828. Tăng số mũ thêm 1 làm kết quả nhân với $e$. Ta có $e^0=1$, $e^1=e$ và $e^{-1}=1/e$ xấp xỉ 0,368. Số mũ âm làm lấy nghịch đảo. Kết quả vẫn dương.",
          "Hàm exp nhận cả số không nguyên. Với $z=0{,}5$, tính $e^{-z}=1/\\sqrt e$ được 0,606531. Trên máy tính dùng phím $e^x$ với đối số −0,5. Trong NumPy dùng `np.exp(-0.5)`."
        ],
        [
          "ask",
          "Ôn logarit tự nhiên ln",
          "Câu hỏi “nâng e lên bao nhiêu để được 3?” có đáp án $\\ln 3\\approx1{,}0986$. Do đó $e^{\\ln 3}=3$ và $\\ln(e^z)=z$. Chỉ lấy ln của số dương trong bài này. $\\ln 1=0$, $\\ln(1/3)=-\\ln 3$.",
          "Vì $e^a e^b=e^{a+b}$, lấy ln của một tích hai số dương sẽ cho tổng hai log. Chẳng hạn $\\ln(2\\times3)=\\ln 2+\\ln 3$. Quy tắc này sẽ thay hàng nghìn phép nhân bằng các phép cộng ở bài BCE."
        ],
        [
          "h",
          "Đại lượng nào có thể nhận cả số âm lẫn số dương?"
        ],
        "Xác suất nằm trong đoạn từ 0 đến 1. Odds có thể vượt 1 nhưng vẫn dương với $0<p<1$. Lấy ln của odds, ta được **log-odds** hay **logit**. Ba lần trượt trên một lần đỗ cho logit âm, số đỗ bằng số trượt cho 0, còn ba lần đỗ trên một lần trượt cho logit dương.",
        [
          "grid",
          "Ba cách mô tả cùng tỉ lệ",
          [
            "p",
            "Odds",
            "Logit"
          ],
          [
            "0,25",
            "1 ÷ 3",
            "−1,099"
          ],
          [
            "0,50",
            "1 ÷ 1",
            "0"
          ],
          [
            "0,75",
            "3 ÷ 1",
            "+1,099"
          ]
        ],
        "Đặt logit bằng điểm tuyến tính là **giả thiết mô hình**. Đó là một lựa chọn về cách liên hệ xác suất và đầu vào. Chỉ từ yêu cầu đầu ra trong (0,1) ta còn nhiều cách chọn khác.",
        [
          "math",
          "$$\\ln\\frac{p}{1-p}=z=w^\\top x+b$$"
        ],
        "Với $d$ đặc trưng, $x$ và $w$ là hai cột dài $d$. Dấu chuyển vị $^\\top$ xoay cột $w$ thành hàng để nhân từng cặp cùng vị trí rồi cộng. Điểm $z$ là một số. Hệ số chặn (bias) $b$ là điểm khi mọi đầu vào bằng 0. Slide 18 viết $w_0$ cho $b$, tương đương thêm một tọa độ luôn bằng 1.",
        "Ví dụ hai đặc trưng đã quy về cùng thang. Với $x=(2,1)^\\top$, $w=(0{,}5,-1)^\\top$ và $b=0$, tích hàng với cột bằng $0{,}5\\times2+(-1)\\times1=0$. Hai phần triệt tiêu nên odds bằng 1, tức $p=1/2$.",
        [
          "h",
          "Giải phương trình để lấy lại p"
        ],
        "**1. Khử ln.** Lấy mũ cơ số e ở hai vế. Giữ ví dụ $z=\\ln3$ bên cạnh để kiểm tra mỗi phép biến đổi.",
        [
          "math",
          "$$\\frac{p}{1-p}=e^z\\quad\\longrightarrow\\quad\\frac{p}{1-p}=3$$"
        ],
        "**2. Khử mẫu.** Vì $p<1$ nên có thể nhân với $1-p$. Sau đó phân phối phép nhân vào ngoặc.",
        [
          "math",
          "$$p=e^z-pe^z\\quad\\longrightarrow\\quad p=3-3p$$"
        ],
        "**3. Gom p.** Cộng $pe^z$ vào hai vế và lấy p làm thừa số chung.",
        [
          "math",
          "$$p(1+e^z)=e^z\\quad\\longrightarrow\\quad 4p=3$$"
        ],
        "**4. Chia.** Mẫu $1+e^z$ dương. Chia thêm cả tử và mẫu của phân số thu được cho $e^z$ để tử còn 1.",
        [
          "math",
          "$$p=\\frac{e^z}{1+e^z}=\\frac{1}{1+e^{-z}}=\\sigma(z)$$"
        ],
        "Đây là **hàm sigmoid** trên slide 12, với $s$ ở slide đóng vai trò $z$. Thay $z=\\ln3$ được $1/(1+1/3)=3/4$. Dấu trừ trong số mũ đến từ nghịch đảo. Nếu viết nhầm thành $e^z$ ở mẫu dưới tử 1, ta nhận 1/4, tức xác suất của lớp còn lại.",
        [
          "aside",
          "**Kiểm tra hai đầu mút.** Với $z$ hữu hạn, $e^{-z}$ dương và hữu hạn. Chia 1 cho số hữu hạn lớn hơn 1 cho kết quả dương và nhỏ hơn 1. Ngược lại, mỗi $p$ bên trong khoảng đều cho một logit hữu hạn. Hai chiều này xác định đúng miền giá trị $(0,1)$."
        ],
        [
          "h",
          "Thêm một giờ làm xác suất tăng bao nhiêu?"
        ],
        "Giữ các đặc trưng khác cố định và tăng riêng $x_j$ một đơn vị. Trong tổng tính điểm chỉ có $w_jx_j$ đổi thành $w_jx_j+w_j$. Logit cộng $w_j$, odds nhân với $e^{w_j}$ do $e^{z+w_j}=e^ze^{w_j}$. Gọi hệ số nhân đó là $r$. Đổi odds mới về xác suất rồi nhân tử và mẫu với $1-p$ cho",
        [
          "math",
          "$$p'=\\frac{rp}{1-p+rp}$$"
        ],
        [
          "grid",
          "Cùng một hệ số wⱼ = ln 2",
          [
            "p cũ",
            "Odds cũ → mới",
            "p mới"
          ],
          [
            "0,50",
            "1 → 2",
            "2 ÷ 3 ≈ 0,667"
          ],
          [
            "0,80",
            "4 → 8",
            "8 ÷ 9 ≈ 0,889"
          ]
        ],
        "Hai lần cùng nhân đôi odds nhưng xác suất chỉ tăng lần lượt 16,7 và 8,9 **điểm phần trăm**. Nếu $w_j=-\\ln2$, odds giảm một nửa. Nếu thay đổi $k$ đơn vị, hệ số nhân là $e^{kw_j}$. Đổi giờ sang phút thì hệ số theo phút phải chia 60 để cùng thời lượng vẫn cho cùng điểm. Quan hệ học từ bảng quan sát chưa chứng minh học thêm là nguyên nhân làm thay đổi kết quả."
      ],
      [
        "thu-nghiem",
        "Ngưỡng và đường biên",
        "Khi nào 62% lại được xếp vào lớp trượt?",
        "Dùng mô hình của Bài 1, sách Ch.6 tr. PDF 28. Ta mượn đơn vị giờ cho $x$ để dễ hình dung. Các hệ số $w=0{,}5$, $b=-1{,}5$ do đề cho, chưa khớp trên bảng 20 bạn ở slide.",
        "Với 4 giờ, $z=0{,}5\\times4-1{,}5=0{,}5$. Khi đó $p=1/(1+0{,}606531)\\approx0{,}622459$. Ngưỡng quyết định (threshold) $\\tau$ là mức xác suất tối thiểu ta yêu cầu để báo lớp 1. Nâng từ 50% lên 80% đổi nhãn mà không cần học lại.",
        [
          "aside",
          "**Khi bằng ngưỡng.** Web dùng $p\\ge\\tau$. Slide 18 dùng $p>0{,}5$. Tại 3 giờ, $z=0$ và $p=0{,}5$. Web báo 1 khi $\\tau=0{,}5$, slide báo 0. Cả hai cách đều đặt biên ở cùng vị trí."
        ],
        [
          "h",
          "Nhìn một điểm trên hai hình"
        ],
        "Hình đầu vẽ xác suất theo giờ, đường đứt ngang là ngưỡng. Hình sau thêm đặc trưng $u$ có trọng số 1, ví dụ điểm luyện tập đã trừ trung bình. Điểm tổng bây giờ là $wx+b+u$. Chấm ở $u=0$ biểu diễn đúng người đang xét ở hình đầu.",
        "Thử nâng ngưỡng lên 0,8 rồi đặt lại. Sau đó chỉ đổi $b$ thành −1. Đoán xem đường biên sẽ trượt song song hay xoay. Cuối cùng cho $w$ qua 0 để xem phía nào được báo đỗ.",
        [
          "lab",
          "sigmoid"
        ],
        [
          "h",
          "Đọc vị trí đường cắt bằng tay"
        ],
        "Vì sigmoid tăng nghiêm ngặt, so sánh p với ngưỡng trong $(0,1)$ tương đương so sánh điểm với logit của ngưỡng. Trên đường biên ta có",
        [
          "math",
          "$$wx+b+u=\\ln\\frac{\\tau}{1-\\tau}$$"
        ],
        "Ở ngưỡng 0,5, vế phải bằng 0. Với $u=0$, giải $0{,}5x-1{,}5=0$ được 3 giờ. Tăng b thêm 0,5, ta chỉ cần 2 giờ. Tăng ngưỡng lên 0,8 với b ban đầu, vế phải là $\\ln4\\approx1{,}386$, nên $x=(1{,}386+1{,}5)/0{,}5\\approx5{,}772$ giờ.",
        "Với hai đặc trưng, viết lại $u=\\ln(\\tau/(1-\\tau))-b-wx$. Đổi b hoặc ngưỡng chỉ đổi phần hằng số. Đổi w làm thay đổi độ dốc $-w$ của đường thẳng. Trong nhiều chiều, tập điểm có cùng điểm số là một siêu phẳng nếu vector trọng số khác 0.",
        "Nếu chỉ có x và $w=0$, tất cả nhận $p=\\sigma(b)$. Lúc ấy phép chia cho w để tìm điểm cắt vô nghĩa. Nếu $w<0$, chia bất đẳng thức cho nó phải đảo chiều. Hãy thử $w=-1,b=2$ tại ngưỡng 0,5. Các giá trị $x\\le2$ mới được báo lớp 1.",
        "Tăng ngưỡng chỉ có thể thu hẹp tập được báo đỗ. Ta có thể bớt báo nhầm đỗ và cũng có thể bỏ sót người thực sự đỗ. Tỉ lệ đúng trong nhóm báo đỗ chưa chắc tăng. Ví dụ hai bạn nhận 0,7 và 0,9 nhưng chỉ bạn đầu đỗ. Nâng ngưỡng từ 0,5 lên 0,8 làm tỉ lệ này giảm từ 1/2 xuống 0/1."
      ],
      [
        "tinh-tay",
        "Độ dốc và tính tay",
        "Vì sao đường chữ S phẳng ở hai đầu?",
        "Giữ $w,b$ cố định. Đạo hàm đo tốc độ thay đổi tức thời của đầu ra khi ta nhích đầu vào. Tại $z=0$, tăng điểm lên 0,01 làm p từ 0,5 lên khoảng 0,5025. Lấy chênh lệch 0,0025 chia cho 0,01 được độ dốc xấp xỉ 0,25.",
        [
          "ask",
          "Ôn đạo hàm hàm hợp và hai dấu trừ",
          "Nếu $u$ tăng khoảng 3 lần mức tăng của x, còn đầu ra tăng khoảng 2 lần mức tăng của u, đầu ra tăng khoảng 6 lần mức tăng của x. Ở giới hạn bước rất nhỏ, ta nhân hai đạo hàm. Đó là quy tắc dây chuyền (chain rule).",
          "Với $u=1+e^{-z}$, đạo hàm của 1 bằng 0. Đạo hàm hàm mũ giữ nguyên hàm mũ rồi nhân đạo hàm số mũ −1. Vì vậy $u'=-e^{-z}$. Với $u^{-1}$, quy tắc lũy thừa hạ số mũ xuống trước và bớt 1 ở mũ, được $-u^{-2}$."
        ],
        "Đặt $u=1+e^{-z}$ tạm thời trong phép tính đạo hàm. Hàm ngoài là nghịch đảo. Nhân tốc độ thay đổi của hàm ngoài với tốc độ thay đổi của mẫu số. Hai dấu âm nhân nhau cho dấu dương.",
        [
          "math",
          "$$\\frac{dp}{dz}=\\frac{-1}{u^2}(-e^{-z})=\\frac{e^{-z}}{(1+e^{-z})^2}$$"
        ],
        "Tách mẫu bình phương thành hai thừa số. Thừa số đầu $1/(1+e^{-z})$ là p. Thừa số kia bằng phần còn lại vì $1-p=(1+e^{-z}-1)/(1+e^{-z})$.",
        [
          "math",
          "$$\\sigma'(z)=p(1-p)=\\tfrac14-(p-\\tfrac12)^2$$"
        ],
        "Một bình phương không âm, nên độ dốc lớn nhất là 1/4 khi $p=1/2$. Tại $p=0{,}99$ chỉ còn $0{,}99\\times0{,}01=0{,}0099$. Theo giờ ôn, nhân thêm $dz/dx=w$ nên độ dốc theo giờ là $wp(1-p)$. Đây là thay đổi cục bộ. Tăng hẳn 1 giờ thì dùng công thức odds ở trên.",
        [
          "h",
          "Tự làm ba dòng của đề trước khi sang bài học trọng số"
        ],
        [
          "grid",
          "Bài 1a · Tính theo cột từ trái sang phải",
          [
            "x",
            "z = 0,5x − 1,5",
            "exp(−z)",
            "p"
          ],
          [
            "1",
            "−1",
            "2,718282",
            "0,268941"
          ],
          [
            "2",
            "−0,5",
            "1,648721",
            "0,377541"
          ],
          [
            "4",
            "+0,5",
            "0,606531",
            "0,622459"
          ]
        ],
        "Hai điểm cuối cách 0 cùng một khoảng nhưng trái dấu. Đổi dấu z đảo odds nên đổi chỗ xác suất đỗ và trượt. Hai số cuối cột p cộng thành 1. Nếu chúng bằng nhau, hãy kiểm tra dấu ở số mũ.",
        "Đề cho nhãn thật lần lượt 0, 0, 1. Cả ba đều đúng theo ngưỡng 0,5. Liệu có còn gì để học? Ở mục BCE ta sẽ dùng đúng ba dòng này để tính mức phạt, độ dốc và bước sửa đầu tiên.",
        [
          "ask",
          "Xem trước một bước học với riêng dòng x = 4, y = 1",
          "Với xác suất 0,622459, phạt âm log của xác suất nhãn thật là 0,474077. Mục kế sẽ chứng minh độ dốc theo điểm bằng p trừ y, ở đây là −0,377541. Nhân 4 được độ dốc theo w xấp xỉ −1,510163, còn độ dốc theo b là −0,377541.",
          "Trừ 0,5 lần từng độ dốc vào tham số cũ. Ta được w ≈ 1,255081 và b ≈ −1,311230. Đây là cách cập nhật từng mẫu ở slide 19. Đề yêu cầu cả lô nên còn phải tính hai mẫu kia ở tham số cũ trước khi đi một bước."
        ]
      ],
      [
        "van-dap",
        "Bẫy và vấn đáp",
        "Phân biệt điểm, xác suất và quyết định",
        [
          "traps",
          "Đổi một chi tiết, kết luận nào còn đúng?",
          [
            "Dễ lẫn",
            "Phép thử"
          ],
          [
            "Linear và Logistic",
            "Điểm 2 có thể là dự báo số của Linear. Logistic cho σ(2) ≈ 0,881."
          ],
          [
            "z = 0 và p = 0,5",
            "Cùng một vị trí trên hai thang. Nhãn tại đó còn tùy ngưỡng và quy ước dấu bằng."
          ],
          [
            "(0,1) và [0,1]",
            "Xác suất nói chung cho phép hai đầu mút. Sigmoid với điểm hữu hạn chỉ tiến sát chúng."
          ],
          [
            "Tăng w và tăng b",
            "Với x âm, tăng w làm z giảm. Tăng b luôn cộng cùng lượng vào mọi điểm."
          ]
        ],
        [
          "oral",
          "Nếu sigmoid cong, tại sao đường phân lớp lại thẳng?",
          "Em đang xem hai hệ trục. Trên trục điểm và xác suất, em thấy chữ S. Trên mặt phẳng hai đặc trưng, mọi điểm đạt cùng ngưỡng đều có cùng tổng có trọng số. Đó là phương trình đường thẳng nếu có ít nhất một trọng số khác 0."
        ],
        [
          "oral",
          "Nhân cả w và b với 2 thì có gì đổi?",
          "Ở ngưỡng 0,5, dấu điểm được giữ nguyên. Nhưng điểm ln 3 thành ln 9. Xác suất tăng từ 3/4 lên 9/10 nên nếu ngưỡng là 0,8, nhãn có thể đổi."
        ],
        [
          "oral",
          "Mô hình báo 80% có nghĩa là cứ năm bạn sẽ đỗ đúng bốn?",
          "Em sẽ kiểm tra trên nhiều người mới có dự báo gần 80%. Nếu xác suất được hiệu chỉnh tốt, tỉ lệ đỗ quan sát ở nhóm đó sẽ gần 80%. Một nhóm năm người riêng lẻ vẫn có thể đỗ cả năm."
        ]
      ],
      [
        "luyen",
        "Tự kiểm tra",
        "Bạn có thể giải ngược từ xác suất?",
        [
          "ask",
          "Một mô hình báo p = 0,2. Tăng x thêm 1 với w = ln 4. Ở ngưỡng 0,6 có đổi nhãn?",
          "Odds ban đầu là 0,2/0,8 = 1/4. Nhân 4 được 1, nên p mới là 1/2. Cả hai vẫn dưới ngưỡng 0,6. Nếu dùng ngưỡng 0,5 trên web thì nhãn đổi."
        ]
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
        "Chấm xác suất",
        "Cùng đoán sai, nên phạt như nhau?",
        "Hai mô hình dự báo một bạn sẽ đỗ với xác suất 60% và 99%. Cả hai đều báo đỗ ở ngưỡng 50%. Bạn ấy trượt. Trước khi tính, hãy thử chọn dự báo mà bạn muốn sửa mạnh hơn.",
        [
          "plot",
          "penalty"
        ],
        "Độ chính xác phân lớp (accuracy) đếm số nhãn đúng chia cho số mẫu. Cả hai nhận 0/1. Muốn phân biệt mức tự tin khi sai, ta cần một **hàm mất mát** (loss), tức quy tắc đổi dự báo và kết quả thật thành một con số để giảm trong lúc học.",
        "Trong bài này $y$ là nhãn thật 0 hoặc 1. Ta tính $z=wx+b$ từ đặc trưng $x$, trọng số $w$ và hệ số chặn $b$. Hàm sigmoid $p=1/(1+e^{-z})$ trả xác suất lớp 1. Nếu là một vector, thay $wx$ bằng tổng các tích $w_jx_j$. Mọi phép tính học dưới đây dùng p trước khi đặt ngưỡng.",
        [
          "h",
          "Thử chấm bằng bình phương"
        ],
        "Sai số bình phương trung bình (Mean Squared Error, MSE) lấy trung bình các số $(p-y)^2$. Khi y bằng 0, hai dự báo đầu bài trả 0,36 và 0,9801. Vậy cách này có phân biệt mức tự tin. Vấn đề xuất hiện khi cần sửa điểm z.",
        [
          "ask",
          "Ôn độ dốc và hàm hợp trong một phút",
          "Một đạo hàm đo thay đổi đầu ra trên mỗi đơn vị tăng rất nhỏ của đầu vào. Dấu âm nghĩa là tăng đầu vào một chút làm đầu ra giảm. Nếu điểm thay đổi rồi mới tới xác suất, nhân hai tốc độ thay đổi liên tiếp.",
          "Đặt $u=1+e^{-z}$. Ta có $du/dz=-e^{-z}$ và $d(1/u)/du=-1/u^2$. Nhân được $e^{-z}/u^2$. Vì $p=1/u$ và $1-p=e^{-z}/u$, kết quả là $p(1-p)$. Đạo hàm này dương, nhưng rất nhỏ khi p sát 0 hoặc 1."
        ],
        "Với một mẫu cố định, lấy đạo hàm bình phương theo p được $2(p-y)$. Để tính theo z, nhân thêm tốc độ đổi của p. Thử y bằng 1 và p bằng 0,001. Mô hình sai gần hết mà đạo hàm lại chỉ xấp xỉ −0,002.",
        [
          "math",
          "$$\\frac{d(p-y)^2}{dz}=2(p-y)p(1-p)$$"
        ],
        "Đây là **bão hòa**. Điểm ở xa về phía sai, đường sigmoid gần nằm ngang. Tăng z một chút chỉ làm p nhích rất ít. Phép bình phương không đủ bù phần độ dốc bị mất.",
        [
          "plot",
          "slopes"
        ],
        "Hãy xét nét đứt trước. Khi p tăng từ 0,01 lên 0,1 thì z tăng, nhưng đạo hàm lại từ $2(-0{,}99)(0{,}01)(0{,}99)\\approx-0{,}0196$ xuống $2(-0{,}9)(0{,}1)(0{,}9)=-0{,}162$. Với hàm lồi khả vi trên một đường, độ dốc không được giảm khi đi sang phải. Chỉ cần chọn $x=1,b=0$ để $z=w$ là có ngay một phản ví dụ về tính lồi theo w.",
        "**MSE vẫn lồi theo p.** Chính việc thay p bằng sigmoid của điểm làm mất bảo đảm lồi theo tham số. Phản ví dụ trên chưa chứng minh mọi bộ dữ liệu đều có nhiều cực tiểu. Ta sẽ tìm quy tắc chấm tạo ra đường liền trong hình bằng cách quay về xác suất của kết quả đã xảy ra."
      ],
      [
        "cong-thuc",
        "Bernoulli và BCE",
        "Mô hình nào giải thích hai nhãn tốt hơn?",
        "Ví dụ tự đặt. Hai bạn có kết quả lần lượt đỗ và trượt. Mô hình A dự báo xác suất đỗ 0,8 và 0,3. Với bạn thứ hai, câu hỏi là xác suất **trượt**. Do đó hai số ta cần là 0,8 và $1-0{,}3=0{,}7$.",
        [
          "grid",
          "Hai mô hình đều đoán đúng cả hai nhãn",
          [
            "Mô hình",
            "Đỗ ở dòng 1",
            "Trượt ở dòng 2",
            "Tích"
          ],
          [
            "A",
            "0,8",
            "0,7",
            "0,56"
          ],
          [
            "B",
            "0,9",
            "0,6",
            "0,54"
          ]
        ],
        "Nếu hai kết quả độc lập khi biết các đầu vào và tham số, ta nhân hai xác suất. Mô hình B dành nhiều xác suất hơn cho nhãn đầu nhưng ít hơn cho nhãn sau. Tích nhỏ hơn nên khi chỉ so hai ứng viên, ta chọn A. Nếu ghi cùng một bạn hai lần thì việc coi hai dòng đó là hai bằng chứng độc lập cần xem lại.",
        [
          "h",
          "Nén hai trường hợp vào một dòng"
        ],
        "Một biến nhận 1 với xác suất p và 0 với xác suất $1-p$ có phân phối Bernoulli. Đặt $q_i$ là xác suất mô hình gán cho nhãn đã thấy ở dòng i. Với xác suất nằm trong khoảng mở, nâng lên mũ 0 cho 1, còn mũ 1 giữ nguyên giá trị.",
        [
          "math",
          "$$q_i=p_i^{y_i}(1-p_i)^{1-y_i}$$"
        ],
        "Khi $y_i=1$, ta có $p_i^1(1-p_i)^0=p_i$. Khi $y_i=0$, ta có $p_i^0(1-p_i)^1=1-p_i$. Thử nhân thẳng 0,8 với 0,3 sẽ ra 0,24. Đó là xác suất cả hai đỗ, sai dãy quan sát.",
        [
          "aside",
          "**Đọc cùng slide 13–16.** Slide 14 gọi xác suất sau hàm kích hoạt là $z_i$. Ở đây nó là $p_i$ hay $\\hat y_i$ trong đề. Ký hiệu $z_i$ trên web dành cho điểm trước sigmoid. Slide 15 xếp N mẫu theo cột, kích thước $d\\times N$. Code xếp mỗi mẫu một hàng, kích thước $N\\times d$."
        ],
        [
          "h",
          "Từ hai ứng viên tới việc học trọng số"
        ],
        "Giữ các cặp dữ liệu $(x_i,y_i)$ cố định, thay đổi tham số để xem xác suất của cả dãy nhãn biến thiên ra sao. Hàm này gọi là **hàm hợp lý** (likelihood). Dấu tích chạy từ dòng 1 đến dòng N.",
        [
          "math",
          "$$L(w,b)=\\prod_{i=1}^N q_i$$"
        ],
        "Ước lượng hợp lý cực đại (Maximum Likelihood Estimation, MLE) tìm bộ tham số làm L lớn nhất nếu có. Cùng một biểu thức có hai cách đọc. Cố định tham số, ta tính xác suất dãy nhãn. Cố định dữ liệu, ta so các bộ tham số. Giá trị 0,56 ở trên không cho biết xác suất mô hình A đúng.",
        [
          "ask",
          "Ôn ln, tích và tổng bằng hai lần gieo đồng xu",
          "Hàm $\\ln t$ trả số mũ phải đặt lên e để nhận t. $\\ln1=0$, $\\ln(1/2)\\approx-0{,}693$. Vì $e^ae^b=e^{a+b}$ nên $\\ln(ab)=\\ln a+\\ln b$ với a, b dương.",
          "Hai lần tung độc lập đồng xu cân đối cho xác suất cả hai ngửa bằng $0{,}5^2=0{,}25$. Log của tích bằng $2\\ln(0{,}5)\\approx-1{,}386$. Dấu $\\prod$ nhân từng số, dấu $\\sum$ cộng từng số. Chiều so sánh giữ nguyên vì ln tăng trên các số dương."
        ],
        [
          "h",
          "Vì sao lấy âm log rồi chia N?"
        ],
        "**Lấy log.** Một nghìn xác suất 0,1 nhân nhau thành $10^{-1000}$, dễ bị máy làm tròn thành 0. Cộng một nghìn log cho khoảng −2302,585, vẫn biểu diễn được. Ta lấy log từng thừa số trước khi cộng.",
        [
          "math",
          "$$\\ln L=\\sum_{i=1}^N\\ln q_i$$"
        ],
        "**Hạ số mũ.** Dùng $\\ln(a^k)=k\\ln a$. Hai số mũ của Bernoulli trở thành hệ số của hai nhánh. Đổi dấu để giá trị tốt hơn ứng với mất mát nhỏ hơn. Mức phạt một mẫu là",
        [
          "math",
          "$$\\ell_i=-[y_i\\ln p_i+(1-y_i)\\ln(1-p_i)]$$"
        ],
        "**Lấy trung bình.** Slide 17 dùng tổng $-\\ln L$. Sách Ch.6 Bài 1 yêu cầu chia N. Đây là entropy chéo nhị phân (Binary Cross-Entropy, BCE), còn gọi là log-loss. Dùng ln thì đơn vị thông tin là nat.",
        [
          "math",
          "$$J(w,b)=\\frac{1}{N}\\sum_{i=1}^N\\ell_i=-\\frac{\\ln L}{N}$$"
        ],
        "Với A, $J=-(\\ln0{,}8+\\ln0{,}7)/2\\approx0{,}2899$. Với B, $J=-\\ln(0{,}54)/2\\approx0{,}3081$. Thứ tự ưu tiên vẫn là A. Chia N giữ nghiệm của bài toán không phạt, nhưng cũng chia độ dốc cho N. Nếu dùng tổng mà muốn đi cùng bước thì chia tốc độ học cho N."
      ],
      [
        "thu-nghiem",
        "Mức phạt và đạo hàm",
        "Tại sao sai tự tin bị phạt rất nặng?",
        "Giữ nhãn thật là 1. Dự báo p giảm từ 0,1 xuống 0,01 rồi 0,001. Mức phạt $-\\ln p$ tăng từ 2,303 lên 4,605 rồi 6,908. Mỗi lần xác suất nhãn thật giảm mười lần, mức phạt tăng thêm $\\ln10$. Không có mức trần hữu hạn.",
        "Thử kéo p về gần 0 rồi đổi nhãn. Khi $y=0$, mép dựng đứng sẽ chuyển sang bên nào? Phím Home và End đưa thanh trượt đến hai đầu. Phạm vi vẽ từ 0,001 đến 0,999 để mọi phép log đều có nghĩa.",
        [
          "lab",
          "bce"
        ],
        "Trở lại câu đầu, y bằng 0. Mức phạt của dự báo 60% là $-\\ln0{,}4\\approx0{,}916$. Dự báo 99% chịu $-\\ln0{,}01\\approx4{,}605$. Phần dốc đứng ở mép phải là độ dốc **theo p**. Độ dốc **theo z** lại luôn nằm giữa −1 và 1. Muốn hiểu vì sao, hãy theo hai phép nhân dưới đây.",
        [
          "h",
          "Đạo hàm đi qua ba đại lượng nào?"
        ],
        "Khi thay đổi riêng trọng số $w_j$, giữ dữ liệu, nhãn, hệ số chặn và mọi trọng số khác cố định. Trọng số thay đổi điểm, điểm thay đổi xác suất, xác suất thay đổi phạt. Ta đi ngược thứ tự đó để nhân các đạo hàm.",
        [
          "ask",
          "Ôn đạo hàm log và ký hiệu ∂",
          "Đạo hàm $\\ln u$ theo u là $1/u$. Với hàm bên trong $u=1-p$ còn phải nhân với $-1$. Ký hiệu $\\partial$ nhắc ta đang lấy đạo hàm riêng theo một biến của hàm nhiều biến. Khi chỉ xét một đầu vào, có thể viết d.",
          "Thử y = 0. Phạt bằng $-\\ln(1-p)$. Dấu trừ bên ngoài và dấu trừ do đạo hàm $1-p$ triệt tiêu. Đạo hàm theo p bằng $1/(1-p)$ dương, đúng với việc tăng p khiến phạt tăng."
        ],
        "**Từ phạt về p.** Bỏ chỉ số i cho gọn. Đạo hàm nhánh đầu là $-y/p$. Nhánh sau có hai dấu trừ như trên. Quy đồng để nhìn rõ phần sẽ rút gọn.",
        [
          "math",
          "$$\\frac{\\partial\\ell}{\\partial p}=-\\frac y p+\\frac{1-y}{1-p}$$"
        ],
        [
          "math",
          "$$=\\frac{-y(1-p)+(1-y)p}{p(1-p)}$$"
        ],
        "Khai triển tử thành $-y+yp+p-yp=p-y$. **Từ p về z**, nhân với đạo hàm sigmoid. Với điểm hữu hạn, $p(1-p)>0$ nên được phép chia và rút gọn.",
        [
          "math",
          "$$\\frac{\\partial\\ell}{\\partial z}=\\frac{p-y}{p(1-p)}\\,p(1-p)=p-y$$"
        ],
        "Thay $y=1,p=0{,}01$. Đạo hàm theo p là −100, theo z là $-100\\times0{,}0099=-0{,}99$. Đây là lý do đường liền trên hình độ dốc còn giữ tín hiệu sửa khi sai tự tin. Khi đúng tự tin, chẳng hạn p bằng 0,999, đạo hàm chỉ còn −0,001.",
        "**Từ z về tham số.** Trong tổng $z_i=b+\\sum_j w_jx_{ij}$, chỉ có một số hạng chứa $w_j$. Đạo hàm theo $w_j$ là $x_{ij}$, theo b là 1. Nhân chúng với $p_i-y_i$ rồi lấy trung bình.",
        [
          "math",
          "$$\\frac{\\partial J}{\\partial w_j}=\\frac1N\\sum_{i=1}^N(p_i-y_i)x_{ij}$$"
        ],
        [
          "math",
          "$$\\frac{\\partial J}{\\partial b}=\\frac1N\\sum_{i=1}^N(p_i-y_i)$$"
        ],
        "Ghép d đạo hàm theo các cột thành một vector gọi là gradient. Với ma trận X xếp theo hàng, $X^\\top$ cỡ $d\\times N$ nhân cột sai lệch dài N, cho d số. Mỗi hàng của $X^\\top$ gom đóng góp của một đặc trưng.",
        [
          "math",
          "$$\\nabla_w J=\\frac1N\\sum_{i=1}^N(p_i-y_i)x_i$$"
        ],
        [
          "math",
          "$$=\\frac{X^\\top(p-y)}{N}$$"
        ],
        [
          "h",
          "Một mẫu, một lần sửa"
        ],
        "Ví dụ tự đặt. Cho $x=2,y=1,w=b=0$. Truyền xuôi (forward) cho $z=0,p=0{,}5$. Phạt là 0,693. Gradient theo w bằng $(0{,}5-1)2=-1$, theo b bằng −0,5. Dấu âm báo tăng từng tham số một chút sẽ giảm phạt.",
        "Hạ gradient (Gradient Descent, GD) đi ngược chiều gradient. Tốc độ học (learning rate) $\\eta$ điều chỉnh độ dài bước. Với $\\eta=0{,}1$, lấy w cũ trừ $0{,}1(-1)$ được 0,1. Lấy 0 trừ 0,1 × (−0,5) cho b mới bằng 0,05. Tính lại $z=0{,}25$, $p\\approx0{,}5622$, phạt còn 0,5759.",
        [
          "math",
          "$$w'=w-\\eta\\nabla_w J,\\quad b'=b-\\eta\\frac{\\partial J}{\\partial b}$$"
        ],
        "Slide 19 viết $w\\leftarrow w+\\eta(y_i-p_i)x_i$. Đổi thứ tự phép trừ biến dấu cộng thành dấu trừ trước gradient. Slide đang xét một dòng. Với cả lô (full batch), ta lấy trung bình tất cả đóng góp tại **cùng bộ tham số cũ** rồi mới sửa một lần."
      ],
      [
        "tinh-tay",
        "Ba mẫu và một bước GD",
        "Làm trọn Bài 1 như khi thi",
        [
          "batch",
          "s6-b1"
        ],
        [
          "h",
          "Chạy lại bảng 20 sinh viên của slide 20"
        ],
        "Ở $w=b=0$, mọi p bằng 0,5 nên $J=\\ln2$. Có 10 bạn đỗ trong 20 người, do đó gradient b bằng $0{,}5-10/20=0$. Tổng số giờ cả nhóm là 55,75, tổng giờ những bạn đỗ là 38. Nhân 0,5 với 55,75 được 27,875 rồi trừ 38 trước khi chia 20.",
        [
          "math",
          "$$g_w=\\frac{27{,}875-38}{20}=-0{,}50625$$"
        ],
        "Chọn thêm $\\eta=0{,}1$. Sau bước đầu w bằng 0,050625, b vẫn bằng 0. Gradient theo b có thể bằng 0 ngay cả khi mọi dự báo đều khác nhãn. Các sai lệch trái dấu đã triệt tiêu trên cột hằng 1 nhưng chưa triệt tiêu khi nhân số giờ.",
        [
          "h",
          "Bước tiếp theo và điều kiện dừng"
        ],
        "Tính lại mọi điểm với tham số mới, rồi lặp chu trình. Một lượt qua hết dữ liệu gọi là epoch. Với full batch, một epoch ứng với một lần cập nhật. Nếu chia thành bốn lô và cập nhật sau mỗi lô, một epoch có bốn bước.",
        "Đặt trước giới hạn số lượt, theo dõi J và độ lớn gradient. Nếu mất mát tăng hoặc dao động mạnh, thử giảm tốc độ học và kiểm tra thang đặc trưng. Khi mục tiêu là dự đoán ngoài mẫu, có thể dừng lúc lỗi xác thực không còn cải thiện và giữ tham số ở lượt tốt nhất."
      ],
      [
        "van-dap",
        "Tính lồi và L2",
        "Hàm lồi có chắc tìm được một đáy duy nhất?",
        "Một hàm lồi có đồ thị không vượt lên trên đoạn nối hai điểm bất kỳ của đồ thị. Trên mỗi đường thẳng theo tham số, đạo hàm bậc hai không âm là đủ để kiểm tra tính lồi ở đây. Ta bắt đầu với một trọng số.",
        "Với $x=2$ và giữ b, đạo hàm đầu là $2(p-y)$. Lấy thêm một lần theo w, số 2 vẫn ở ngoài, y cố định, còn p sinh ra $p(1-p)\\times2$. Tích $4p(1-p)$ không âm. Nếu x âm, hai lần nhân x vẫn cho bình phương.",
        "Một trường hợp đơn giản là khi chỉ có một hệ số chặn. Nếu tỉ lệ nhãn 1 là 3/4, đạo hàm theo b là p trừ 3/4. Muốn nó bằng 0, ta chọn b bằng ln 3. Khi có nhiều đặc trưng, xác suất mỗi dòng phụ thuộc một tổ hợp khác nhau của các hệ số, nên thường phải tìm bằng thuật toán lặp.",
        [
          "h",
          "Từ một ô đến cả ma trận Hessian"
        ],
        "Gộp b vào đầu vector tham số $\\theta=(b,w_1,\\ldots,w_d)^\\top$. Thêm cột toàn 1 vào đầu X được ma trận $A$ kích thước $N\\times(d+1)$. Ký hiệu $a_{ij}$ là ô dòng i, cột j của A, đánh số cột từ 0. Đạo hàm theo $\\theta_j$ lấy trung bình $(p_i-y_i)a_{ij}$.",
        "Lấy tiếp theo $\\theta_k$. Chỉ p đổi, sinh thêm $p_i(1-p_i)a_{ik}$. Mỗi cặp cột cho một ô của ma trận đạo hàm bậc hai (Hessian).",
        [
          "math",
          "$$H_{jk}=\\frac1N\\sum_i a_{ij}p_i(1-p_i)a_{ik}$$"
        ],
        "Đặt D là ma trận $N\\times N$ chỉ có các phần tử trên đường chéo $D_{ii}=p_i(1-p_i)$ khác 0. Nhân D với A để nhân mỗi hàng bởi đúng độ dốc của nó. Nhân trái với $A^\\top$ để cộng theo mẫu, được $H=A^\\top DA/N$ cỡ $(d+1)\\times(d+1)$.",
        "Kiểm tra trên ba mẫu $x=1,2,4$ lúc **khởi tạo lại bằng 0**. Mỗi độ dốc bằng 1/4. Ô theo w hai lần bằng $(1^2+2^2+4^2)/12=1{,}75$. Ô chéo giữa b và w bằng $(1+2+4)/12=7/12$.",
        "Để kiểm tra mọi hướng, chọn vector v dài $d+1$, đi từ $\\theta$ đến $\\theta+tv$. Tốc độ đổi điểm ở mẫu i theo t là $(Av)_i$. Độ cong dọc hướng này là",
        [
          "math",
          "$$v^\\top Hv=\\frac1N\\sum_i D_{ii}(Av)_i^2\\ge0$$"
        ],
        "Mỗi số hạng là một số dương nhân với bình phương. Hessian **nửa xác định dương** và BCE lồi theo tham số của mô hình điểm tuyến tính. Cực tiểu địa phương nếu có cũng là cực tiểu toàn cục. Nếu A có các cột độc lập tuyến tính thì mọi hướng khác 0 làm ít nhất một điểm đổi, cho tính lồi chặt ở tham số hữu hạn.",
        [
          "h",
          "Hai phản ví dụ cần nhớ"
        ],
        "**Cột toàn số 0.** Đổi trọng số của cột đó không thay đổi bất kỳ điểm nào. Hướng ấy có độ cong 0. Có thể nhiều bộ trọng số cho cùng dự báo tối ưu. GD thuần không phạt giữ nguyên trọng số đó ở giá trị khởi tạo.",
        "**Tách hoàn hảo.** Cho hai điểm $(-1,0),(1,1)$ với b bằng 0. Tăng w dương luôn đẩy cả hai xác suất về đúng phía. Cả hai cùng chịu phạt $\\ln(1+e^{-w})$. Không có w hữu hạn nào cho 0 dù có thể tiến sát 0 tùy ý.",
        [
          "grid",
          "Giữ nguyên cả hai nhãn dự đoán",
          [
            "w",
            "BCE",
            "BCE cộng phạt L2 với λ = 0,1"
          ],
          [
            "1",
            "0,3133",
            "0,3633"
          ],
          [
            "3",
            "0,0486",
            "0,4986"
          ],
          [
            "6",
            "0,0025",
            "1,8025"
          ]
        ],
        "Trong trường hợp tổng quát, nếu một bộ tham số cho điểm dương ở mọi mẫu 1 và âm ở mọi mẫu 0, nhân cả bộ với một số ngày càng lớn có cùng hiệu ứng. Accuracy đã đạt 100% trong khi chuẩn trọng số còn tăng.",
        "**Điều chuẩn L2** (L2 regularization) thêm $\\lambda\\lVert w\\rVert_2^2/2$ vào J, với $\\lambda>0$ và bình phương chuẩn là tổng các $w_j^2$. Ở hàng w bằng 3, cộng $0{,}1\\times9/2=0{,}45$. Gradient theo w thêm $\\lambda w$. Khi chuẩn tăng mãi, khoản phạt tăng mãi, nên việc đẩy hệ số ra vô cực không còn có lợi.",
        "Ở đây ta để b ngoài phần phạt. Với cả hai lớp hiện diện, b cũng không thể đi ra vô cực khi w bị chặn mà lỗi vẫn nhỏ. Nếu chỉ có nhãn 1, b có thể tăng mãi dù w bằng 0. Khi đó cần xem lại dữ liệu hoặc ràng buộc cả b. Khi đổi từ BCE trung bình sang tổng, cần nhân cả khoản phạt với N để giữ cùng tương quan.",
        [
          "traps",
          "Ba kiểm tra trước khi kết luận",
          [
            "Dễ lẫn",
            "Thử thay số"
          ],
          [
            "BCE và accuracy",
            "Nhãn 1, p bằng 0,52 và 0,99 đều đúng. Mức phạt là 0,654 và 0,010."
          ],
          [
            "Gradient và bước đi",
            "η bằng 0 làm bước đi bằng 0 dù gradient là 2."
          ],
          [
            "Lồi và nghiệm dạng đóng",
            "Đặt gradient bằng 0 vẫn còn sigmoid của trọng số trong tổng. Thường phải giải lặp."
          ]
        ],
        [
          "oral",
          "Nếu đoán sai rất tự tin, gradient có vô hạn như loss?",
          "Em tách hai trục. Với nhãn 1, phạt theo p là âm log nên tăng vô hạn khi p về 0. Theo điểm z, đạo hàm là p trừ 1 nên chỉ tiến về −1. Theo trọng số còn nhân với đặc trưng."
        ],
        [
          "oral",
          "Hạ ngưỡng có giảm lỗi BCE đang đo được không?",
          "Nếu em giữ nguyên xác suất từng mẫu, BCE giữ nguyên. Hạ ngưỡng chỉ có thể đổi các nhãn quyết định và những chỉ số tính từ chúng."
        ],
        [
          "oral",
          "Nhãn cân bằng, gradient b ở bước đầu bằng 0. Có thể bỏ b luôn không?",
          "Không thể kết luận từ một bước. Khi trọng số thay đổi, trung bình xác suất có thể lệch khỏi tỉ lệ nhãn 1. Khi đó gradient b sẽ khác 0. Em sẽ kiểm tra ví dụ Iris ngay sau đây."
        ]
      ],
      [
        "luyen",
        "Tự kiểm tra",
        "Thử đổi dấu một đặc trưng",
        [
          "ask",
          "Với một mẫu x = −2, y = 1, w = b = 0 và η = 0,1, w mới có dương không?",
          "Điểm ban đầu bằng 0, nên p bằng 0,5. Đạo hàm theo w bằng (−0,5)(−2) = 1, theo b bằng −0,5. Vậy w mới bằng −0,1 và b mới bằng 0,05. Điểm tăng lên 0,25 dù trọng số giảm. Phạt giảm từ 0,6931 xuống 0,5759."
        ]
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
