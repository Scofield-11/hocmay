COURSE[5].practice = [
  {
    "id": "s6-b1",
    "label": "Sách Ch.6 · Bài 1",
    "title": "Một bước học logistic bằng tay",
    "prompt": "Ba mẫu (1,0), (2,0), (4,1), w=0,5 và b=−1,5. Tính xác suất, BCE trung bình, gradient và cập nhật full batch với η=0,5.",
    "steps": [
      "Tính z=wx+b được (−1;−0,5;0,5). Áp dụng sigmoid lần lượt được p=(0,268941;0,377541;0,622459).",
      "Loss từng mẫu là −ln(1−0,268941)=0,313262; −ln(1−0,377541)=0,474077; −ln(0,622459)=0,474077. Trung bình J=1,261416/3≈0,420472.",
      "Vector p−y=(0,268941;0,377541;−0,377541). Gradient bias bằng tổng/3≈0,089647. Gradient w=(0,268941×1+0,377541×2−0,377541×4)/3≈−0,162047.",
      "Cập nhật đồng thời với η = 0,5 và số chưa làm tròn được w ≈ 0,581023 và b ≈ −1,544824. Tính lại BCE được 0,406888."
    ],
    "page": 28,
    "hint": "Lập bảng gồm x, y, z, p và p−y. Cộng đóng góp của mọi dòng trước khi cập nhật.",
    "tutorial": [
      "Theo mỗi dòng dữ liệu qua ba bước. Từ đặc trưng, máy tính điểm và xác suất. Từ nhãn thật, máy biết cần tăng hay giảm điểm. Cuối cùng nó gộp tín hiệu của cả nhóm rồi cập nhật các hệ số cùng lúc.",
      [
        "ask",
        "Xem bảng tính từng bước của đề",
        "Sách Ch.6, tr. PDF 28 cho ba cặp (x, y) là (1, 0), (2, 0) và (4, 1). Ta dùng $w=0{,}5$, $b=-1{,}5$ và tốc độ học $\\eta=0{,}5$. Một epoch ở đây dùng cả ba mẫu để cập nhật một lần. Trước khi đọc tiếp, thử đoán hệ số nào phải tăng.",
        [
          "h",
          "a · Truyền xuôi từ x đến p"
        ],
        "Tính $z=0{,}5x-1{,}5$, đổi dấu rồi lấy mũ, cộng 1 và lấy nghịch đảo. Mỗi dòng dùng cùng w và b.",
        [
          "grid",
          "Chỉ làm tròn khi ghi ra bảng",
          [
            "x",
            "Thay số tính z",
            "exp(−z)",
            "p"
          ],
          [
            "1",
            "0,5 − 1,5 = −1",
            "2,718282",
            "0,268941"
          ],
          [
            "2",
            "1 − 1,5 = −0,5",
            "1,648721",
            "0,377541"
          ],
          [
            "4",
            "2 − 1,5 = 0,5",
            "0,606531",
            "0,622459"
          ]
        ],
        "Dòng đầu cho $1/(1+2{,}718282)\\approx0{,}268941$. Dòng cuối có điểm dương nên xác suất phải vượt 1/2. Với ngưỡng 0,5, nhãn dự đoán lần lượt là 0, 0, 1. Đúng cả ba chưa làm mất mát bằng 0.",
        [
          "h",
          "b · Chọn đúng xác suất rồi lấy âm log"
        ],
        [
          "grid",
          "Phạt theo nhãn quan sát",
          [
            "x",
            "y",
            "Xác suất nhãn thật",
            "Mức phạt"
          ],
          [
            "1",
            "0",
            "1 − 0,268941",
            "0,313262"
          ],
          [
            "2",
            "0",
            "1 − 0,377541",
            "0,474077"
          ],
          [
            "4",
            "1",
            "0,622459",
            "0,474077"
          ]
        ],
        "Ở x bằng 1 ta tính $-\\ln(0{,}731059)$. Ở x bằng 2 và 4, nhãn trái nhau nhưng nhận cùng xác suất đúng 0,622459. Vì thế hai mức phạt bằng nhau. Cộng ba khoản rồi chia 3 được $J\\approx1{,}261416/3\\approx0{,}420472$ nat mỗi mẫu.",
        [
          "h",
          "c · Hai cột cộng cho hai đạo hàm"
        ],
        "Viết $r=p-y$. Tăng b một chút đẩy cả ba điểm lên cùng lượng, nên dùng r cho b. Tăng w một chút làm điểm ở x bằng 4 đổi gấp bốn lần ở x bằng 1, nên dùng $rx$ cho w.",
        [
          "grid",
          "Các đóng góp trước khi lấy trung bình",
          [
            "x",
            "r = p − y",
            "r nhân x"
          ],
          [
            "1",
            "+0,268941",
            "+0,268941"
          ],
          [
            "2",
            "+0,377541",
            "+0,755081"
          ],
          [
            "4",
            "−0,377541",
            "−1,510163"
          ],
          [
            "Tổng",
            "+0,268941",
            "−0,486140"
          ]
        ],
        "Cột r có hai số cuối triệt tiêu. Cột rx thì không, vì hệ số nhân khác nhau. Chia cho số mẫu, ta được",
        [
          "math",
          "$$g_b\\approx0{,}268941/3=0{,}089647$$"
        ],
        [
          "math",
          "$$g_w\\approx-0{,}486140/3\\approx-0{,}162047$$"
        ],
        [
          "h",
          "d · Trừ đồng thời, chưa tính lại p giữa hai phép trừ"
        ],
        "Vì $g_w$ âm, trừ đi một số âm làm w tăng. Vì $g_b$ dương, b giảm. Dùng các số chưa làm tròn trong máy tính.",
        [
          "math",
          "$$w'=0{,}5-0{,}5g_w\\approx0{,}581023$$"
        ],
        [
          "math",
          "$$b'=-1{,}5-0{,}5g_b\\approx-1{,}544824$$"
        ],
        [
          "plot",
          "step"
        ],
        "**Kiểm tra ngược.** Ở x bằng 4, điểm mới là $4w'+b'\\approx0{,}77927$. Ba xác suất mới xấp xỉ 0,276118, 0,405457 và 0,685523. Tính lại âm log của 0,723882, 0,594543 và 0,685523 rồi lấy trung bình được **0,406888**. Hai dòng đầu kém đi, nhưng mức cải thiện ở dòng cuối đủ bù. GD dùng cả lô nhắm vào trung bình.",
        [
          "ask",
          "Nếu quên chia 3 ở cả hai đạo hàm thì chuyện gì xảy ra?",
          "Với cùng η, bước đi dài gấp ba. Nếu chủ ý dùng mất mát tổng thì chọn η bằng 0,5 chia 3 để tái tạo đúng bước của đề. Đừng chia thêm lần nữa nếu đã dùng phép lấy trung bình trong mã."
        ]
      ]
    ]
  },
  {
    "id": "s6-b2",
    "label": "Sách Ch.6 · Bài 2",
    "title": "Logistic từ đầu trên hai lớp Iris",
    "prompt": "Tự cài Gradient Descent cho Setosa và Versicolor với hai thuộc tính đầu của Iris, không dùng scikit-learn. Vẽ loss theo epoch, vẽ đường biên và so sánh ít nhất ba tốc độ học.",
    "steps": [
      "Đọc 100 mẫu Iris và chuẩn hóa hai số đo của đài hoa.",
      "Tính gradient trên toàn bộ dữ liệu và cập nhật 200 lần từ 0 với từng tốc độ.",
      "Vẽ mất mát theo epoch và ba đường biên ở ngưỡng 0,5."
    ],
    "page": 28,
    "code": "import numpy as np\nimport matplotlib.pyplot as plt\n\nsamples = \"\"\"5.1 3.5 0   4.9 3.0 0   4.7 3.2 0   4.6 3.1 0   5.0 3.6 0\n5.4 3.9 0   4.6 3.4 0   5.0 3.4 0   4.4 2.9 0   4.9 3.1 0\n5.4 3.7 0   4.8 3.4 0   4.8 3.0 0   4.3 3.0 0   5.8 4.0 0\n5.7 4.4 0   5.4 3.9 0   5.1 3.5 0   5.7 3.8 0   5.1 3.8 0\n5.4 3.4 0   5.1 3.7 0   4.6 3.6 0   5.1 3.3 0   4.8 3.4 0\n5.0 3.0 0   5.0 3.4 0   5.2 3.5 0   5.2 3.4 0   4.7 3.2 0\n4.8 3.1 0   5.4 3.4 0   5.2 4.1 0   5.5 4.2 0   4.9 3.1 0\n5.0 3.2 0   5.5 3.5 0   4.9 3.6 0   4.4 3.0 0   5.1 3.4 0\n5.0 3.5 0   4.5 2.3 0   4.4 3.2 0   5.0 3.5 0   5.1 3.8 0\n4.8 3.0 0   5.1 3.8 0   4.6 3.2 0   5.3 3.7 0   5.0 3.3 0\n7.0 3.2 1   6.4 3.2 1   6.9 3.1 1   5.5 2.3 1   6.5 2.8 1\n5.7 2.8 1   6.3 3.3 1   4.9 2.4 1   6.6 2.9 1   5.2 2.7 1\n5.0 2.0 1   5.9 3.0 1   6.0 2.2 1   6.1 2.9 1   5.6 2.9 1\n6.7 3.1 1   5.6 3.0 1   5.8 2.7 1   6.2 2.2 1   5.6 2.5 1\n5.9 3.2 1   6.1 2.8 1   6.3 2.5 1   6.1 2.8 1   6.4 2.9 1\n6.6 3.0 1   6.8 2.8 1   6.7 3.0 1   6.0 2.9 1   5.7 2.6 1\n5.5 2.4 1   5.5 2.4 1   5.8 2.7 1   6.0 2.7 1   5.4 3.0 1\n6.0 3.4 1   6.7 3.1 1   6.3 2.3 1   5.6 3.0 1   5.5 2.5 1\n5.5 2.6 1   6.1 3.0 1   5.8 2.6 1   5.0 2.3 1   5.6 2.7 1\n5.7 3.0 1   5.7 2.9 1   6.2 2.9 1   5.1 2.5 1   5.7 2.8 1\"\"\"\ndata = np.fromstring(samples, sep=\" \").reshape(-1, 3)\nX, y = data[:, :2], data[:, 2]\nn, d = X.shape\n\nmu, sd = X.mean(axis=0), X.std(axis=0)\nX = (X - mu) / sd\n\ndef sigmoid(z):\n    return np.exp(-np.logaddexp(0, -z))\n\ndef bce(z, y):\n    signed = (1 - 2*y) * z\n    return np.logaddexp(0, signed).mean()\n\ndef fit(rate, epochs=200):\n    w, b = np.zeros(d), 0.0\n    history = []\n    for step in range(epochs + 1):\n        z = X @ w + b\n        history.append(bce(z, y))\n        if step == epochs:\n            break\n\n        error = sigmoid(z) - y\n        dw = X.T @ error / n\n        db = error.mean()\n        w -= rate * dw\n        b -= rate * db\n    return w, b, history\n\nruns = {}\nfor rate in (0.01, 0.1, 1.0):\n    w, b, history = fit(rate)\n    runs[rate] = (w, b, history)\n    p = sigmoid(X @ w + b)\n    correct = np.sum((p >= 0.5) == y)\n    print(rate, round(float(history[-1]), 5), correct)\n    print(w.round(4), round(float(b), 4))\n\nstyles = [\"-\", \"--\", \"-.\"]\ncolors = [\"#1d4ed8\", \"#b45309\", \"#08755b\"]\nfig, ax = plt.subplots(figsize=(6, 4), layout=\"constrained\")\nfor i, (rate, (_, _, loss)) in enumerate(runs.items()):\n    ax.plot(loss, styles[i], color=colors[i], lw=2,\n            label=f\"η = {rate}\")\nax.set(xlabel=\"Epoch\", ylabel=\"BCE trung bình (nat)\",\n       xlim=(0, 200), ylim=(0, 0.72))\nax.grid(alpha=0.2)\nax.legend()\n\nfig2, ax = plt.subplots(figsize=(6, 4.8), layout=\"constrained\")\nfor k, name in enumerate([\"Setosa\", \"Versicolor\"]):\n    group = X[y == k]\n    ax.scatter(*group.T, marker=[\"o\", \"^\"][k], s=26,\n               color=[\"#475569\", \"#a21caf\"][k], label=name)\nxs = np.array([-3, 3])\nfor i, (rate, (w, b, _)) in enumerate(runs.items()):\n    ys = -(w[0]*xs + b) / w[1]\n    ax.plot(xs, ys, styles[i], color=colors[i], lw=2,\n            label=f\"η = {rate}\")\nax.set(xlim=(-3, 3), ylim=(-3, 3),\n       xlabel=\"Chiều dài đài hoa (chuẩn hóa)\",\n       ylabel=\"Chiều rộng đài hoa (chuẩn hóa)\")\nax.grid(alpha=0.2)\nax.legend(ncol=3, fontsize=9, loc=\"upper center\",\n          bbox_to_anchor=(0.5, 1.25))\nplt.show()",
    "output": "0.01 0.39356 99\n[ 0.5564 -0.525 ] 0.0009\n0.1 0.10468 99\n[ 2.0856 -1.8795] 0.0931\n1.0 0.02625 100\n[ 4.8023 -3.6601] 0.5795",
    "hint": "Thử đoán trước khi chạy. Nếu hai lần học đều đúng 99 bông, hai đường BCE có bắt buộc trùng nhau?",
    "tutorial": [
      "Chọn một bông hoa trong bảng và lần theo hai số đo của nó. Chương trình đưa các số đo về cùng thang, nhân với hệ số rồi đổi điểm thành xác suất. Trong vòng học, máy so xác suất với nhãn của từng bông và điều chỉnh hệ số dựa trên cả nhóm.",
      "Ba lần chạy bắt đầu ở cùng điều kiện và dùng tốc độ học khác nhau. Trên đồ thị, hãy so mức phạt ban đầu, tốc độ giảm và ranh giới cuối cùng. Sau đó thay số đo một bông để xem ba mô hình phân loại nó ra sao.",
      [
        "ask",
        "Đi qua từng chặng mã Python",
        [
          "h",
          "1 · Từ hai số đo đến một câu hỏi"
        ],
        "Mỗi bông Iris có hai số đo bằng cm, chiều dài và chiều rộng **đài hoa**. Ta giữ hai loài, 50 Setosa mang nhãn 0 và 50 Versicolor mang nhãn 1. Máy cần ước lượng xác suất là Versicolor. Dòng đầu dài 5,1 cm, rộng 3,5 cm và thật sự là Setosa. Hãy theo dõi xem xác suất của bông này đi về phía nào sau một bước.",
        "Để chạy, cài hai thư viện bằng `python -m pip install numpy matplotlib`. Dùng nút sao chép phía trên, lưu thành `iris.py` rồi chạy `python iris.py`. Mã đã mang theo toàn bộ 100 dòng từ `van_dap/chuong_6/iris.csv` trong kho, không cần tải dữ liệu, đọc tệp rời hay nhập scikit-learn. Hình và kết quả dưới đây lấy từ chính lần chạy mã này.",
        [
          "code",
          0
        ],
        "`import` nạp công cụ. Ta gọi NumPy bằng tên ngắn `np` để tính trên cả cột số, gọi phần vẽ của Matplotlib là `plt`. Mọi bước học đều do ta viết.",
        [
          "code",
          1
        ],
        "`samples` chứa các bộ ba theo thứ tự dài, rộng, nhãn. Xuống dòng và khoảng trắng đều ngăn cách các số. `fromstring` đọc một dãy 300 số. `reshape(-1, 3)` giữ 3 cột và tự tính số hàng bằng 300 chia 3. Dữ liệu mẫu được xếp nhiều bộ ba trên một dòng văn bản cho gọn.",
        "Python đếm từ 0. Trong `data[:, :2]`, dấu hai chấm đầu lấy mọi hàng, phần sau lấy từ cột 0 đến trước cột 2. `data[:, 2]` lấy riêng cột nhãn. `X.shape` trả về hai kích thước. Gán lần lượt cho n và d được 100 mẫu, 2 đặc trưng.",
        [
          "grid",
          "Đối chiếu đối tượng trong bộ nhớ",
          [
            "Tên",
            "Kích thước",
            "Nội dung"
          ],
          [
            "data",
            "100 × 3",
            "Hai số đo và nhãn"
          ],
          [
            "X",
            "100 × 2",
            "Hai số đo"
          ],
          [
            "y",
            "100 phần tử",
            "Nhãn 0 hoặc 1"
          ]
        ],
        [
          "ask",
          "Vì sao không để cột nhãn trong X?",
          "Khi gặp hoa mới ta chỉ có hai số đo. Cho nhãn vào X lúc học sẽ tiết lộ đáp án. Một kiểm tra khác là `y.shape` phải là `(100,)`. Cắt `data[:, 2:3]` cho mảng (100, 1). Trừ mảng (100,) cho nó có thể tạo bảng 100 × 100 do NumPy tự mở rộng chiều."
        ],
        [
          "h",
          "2 · Dùng cùng thang đo"
        ],
        [
          "code",
          2
        ],
        "`axis=0` đi dọc 100 bông, cho mỗi cột một trung bình mu và một độ lệch chuẩn sd. `std` ở đây lấy căn trung bình bình phương độ lệch so với mu, chia cho 100 bên trong căn. Dòng thứ hai trừ rồi chia từng cột bằng đúng cặp số của cột ấy.",
        [
          "grid",
          "Kiểm tra dòng đầu trước và sau chuẩn hóa",
          [
            "Số đo",
            "Trừ trung bình",
            "Chia độ lệch chuẩn"
          ],
          [
            "Dài",
            "5,1 − 5,471",
            "−0,371 ÷ 0,638482 ≈ −0,581066"
          ],
          [
            "Rộng",
            "3,5 − 3,099",
            "0,401 ÷ 0,476339 ≈ 0,841837"
          ]
        ],
        "Số âm cho biết ngắn hơn trung bình, chiều dài thật vẫn dương. Chuẩn hóa giúp hai cột có thang biến thiên gần nhau khi dùng cùng tốc độ học. Nếu sd bằng 0 thì cột cố định, cần bỏ hoặc xử lý trước khi chia.",
        "Bài này khảo sát quá trình học trên cả 100 dòng. Khi đánh giá dự báo trên hoa mới, chia tập trước rồi chỉ tính mu và sd từ phần huấn luyện. Giữ chúng để biến đổi cả tập kiểm tra và các mẫu đến sau.",
        [
          "h",
          "3 · Tính sigmoid và BCE kể cả khi điểm rất lớn"
        ],
        [
          "code",
          3
        ],
        "`def` đặt tên hàm, phần thụt vào là thân hàm. `return` trả kết quả cho nơi gọi. Đối số z có thể là cả 100 điểm. `np.logaddexp(a, b)` tính $\\ln(e^a+e^b)$ theo cách tránh phải tạo số mũ quá lớn. Đặt a bằng 0 và b bằng −z, đổi dấu log rồi lấy exp tức lấy nghịch đảo của $1+e^{-z}$.",
        [
          "math",
          "$$e^{-\\ln(1+e^{-z})}=\\sigma(z)$$"
        ],
        "Với z bằng 0, hàm trong cho ln 2 nên đầu ra là 1/2. Với z bằng −2, mẫu là $1+e^2\\approx8{,}389$, xác suất khoảng 0,1192. Khi z bằng 2, kết quả là phần bù 0,8808.",
        [
          "code",
          4
        ],
        "`signed` nhân từng điểm với $1-2y$. Nhãn 1 đổi dấu z, nhãn 0 giữ nguyên z. Để kiểm tra, dùng $-\\ln p=\\ln(1+e^{-z})$ cho nhãn 1. Với nhãn 0, $1-p=1/(1+e^z)$, nên phạt là $\\ln(1+e^z)$. `mean()` cộng phạt mọi bông rồi chia n.",
        [
          "ask",
          "Tại sao hàm bce nhận điểm z trong khi công thức dùng p?",
          "Thử z bằng 1000 nhưng nhãn thật bằng 0. Máy có thể làm tròn sigmoid thành 1. Khi ấy lấy log của 1 trừ p là log của 0. Tính trực tiếp `np.logaddexp(0, 1000)` cho xấp xỉ 1000. Dùng điểm giữ được mức phạt rất lớn của một dự báo sai."
        ],
        [
          "h",
          "4 · Viết một vòng học, xác định đúng lúc ghi lỗi"
        ],
        [
          "code",
          5
        ],
        "`fit` nhận tốc độ học và mặc định 200 lần sửa. Hàm đọc X, y, n và d từ dữ liệu đã chuẩn hóa phía trên. Mỗi lần gọi, `np.zeros(d)` tạo hai trọng số mới bằng 0, b bằng 0 và `history` là danh sách rỗng. Đặt lại như vậy để lần chạy sau không thừa hưởng kết quả trước.",
        "`range(epochs + 1)` cho các mốc 0 đến 200. Phép `@` nhân ma trận 100 × 2 với vector hai trọng số. Cộng b vào từng kết quả cho z dài 100. `append` ghi một số BCE. Khi `step == epochs`, `break` thoát vòng lặp ngay sau khi ghi mốc cuối, trước khi sửa thêm.",
        "Ở mốc 0, dòng đầu cho $(-0{,}581066)0+(0{,}841837)0+0=0$. Cả 100 dòng có p bằng 0,5. Cả hai nhãn đều nhận cùng mức phạt $-\\ln0{,}5\\approx0{,}693147$. `history[0]` phải khớp số này.",
        [
          "h",
          "5 · Cộng đóng góp của từng bông"
        ],
        "Đoạn sau nối tiếp bên trong hàm. Năm lệnh đầu còn nằm trong vòng lặp. Dòng trả kết quả được lùi ra một mức, nên chỉ chạy sau khi vòng lặp kết thúc.",
        [
          "code",
          6
        ],
        "`error` là p trừ y, dùng xác suất chưa cắt ngưỡng. Ở mốc 0 có 50 số +0,5 ứng với Setosa, 50 số −0,5 ứng với Versicolor. `db` lấy trung bình của chúng, bằng 0. `X.T` chuyển vị thành bảng 2 × 100. Hàng trên là 100 chiều dài đã chuẩn hóa, hàng dưới là 100 chiều rộng. Nhân với 100 sai lệch rồi chia n cho hai đạo hàm.",
        [
          "math",
          "$$dw_j=\\frac1{100}\\sum_{i=1}^{100}X_{ij}(p_i-y_i)$$"
        ],
        "Dòng đầu đóng góp vào tổng chiều dài $-0{,}581066\\times0{,}5=-0{,}290533$ và tổng chiều rộng $0{,}841837\\times0{,}5\\approx0{,}420919$. Muốn kiểm tra cả 100 dòng bằng tay, có thể gom theo loài.",
        [
          "grid",
          "Lượt 0 · Tổng cột theo loài trước khi nhân sai lệch",
          [
            "Nhóm",
            "Dài",
            "Rộng"
          ],
          [
            "50 Setosa",
            "−36,4145",
            "+34,5342"
          ],
          [
            "50 Versicolor",
            "+36,4145",
            "−34,5342"
          ]
        ],
        "Hai tổng mỗi cột đối nhau vì dữ liệu đã trừ trung bình. Nhân hàng đầu bằng 0,5 và hàng sau bằng −0,5 rồi cộng và chia 100. Kết quả $dw\\approx(-0{,}364145,0{,}345342)^\\top$. Dấu của hai thành phần khác nhau dù db bằng 0.",
        "`-=` lấy giá trị cũ trừ đi tích bên phải. Cả dw và db đã tính xong trước khi sửa. Với tốc độ 0,1, w mới bằng (0,036415, −0,034534), b mới vẫn bằng 0. `return` trả hai tham số và lịch sử khi đủ lượt.",
        "**Kiểm tra lại bông đầu.** Nhân từng số đo đã chuẩn hóa với trọng số mới rồi cộng, $z\\approx-0{,}02116-0{,}02907=-0{,}05023$. Xác suất Versicolor giảm từ 0,5 xuống 0,487445. Ở ngưỡng 0,5, dự đoán chuyển về Setosa. BCE cả tập xuống 0,66834 sau đúng một bước.",
        [
          "h",
          "6 · So sánh ba tốc độ học"
        ],
        [
          "code",
          7
        ],
        "`runs` là từ điển tra kết quả theo tốc độ học. Vòng `for` gọi fit độc lập ba lần. Mỗi lần lưu bộ ba w, b và lịch sử. Tính lại xác suất từ tham số cuối. `p >= 0.5` trả mảng đúng hoặc sai. So với y rồi dùng `sum` đếm số lần khớp vì đúng được đếm là 1.",
        "Hai lệnh `print` in tốc độ, mất mát cuối, số mẫu đúng rồi đến trọng số và hệ số chặn. `history[-1]` lấy phần tử cuối. `float` chuyển về số thực Python. `round` chỉ làm tròn khi báo cáo, không đưa các số này vào bước học.",
        [
          "h",
          "7 · Đọc hình trước khi kết luận"
        ],
        [
          "code",
          8
        ],
        "`styles` và `colors` ấn định kiểu nét và màu cho ba tốc độ. `subplots` tạo tờ hình fig và hệ trục ax. `figsize` dùng inch, `layout` chừa khoảng cho chữ. `runs.items()` trả từng cặp khóa và kết quả. `enumerate` đánh số i từ 0 để chọn kiểu nét. Hai dấu gạch dưới là chỗ nhận w, b mà ta không dùng ở hình này.",
        "`plot` nối 201 giá trị, tự đánh số từ 0 trên trục ngang. `lw` chỉnh bề dày nét. `label` ghi tốc độ bằng chuỗi có chèn giá trị rate. `set` đặt tên và giới hạn trục, `grid` thêm lưới mờ, `legend` vẽ chú giải.",
        [
          "code",
          9
        ],
        "Khởi tạo hình thứ hai với hệ trục mới. Biến k lần lượt bằng 0 và 1. `X[y == k]` giữ các bông thuộc loài k. `*group.T` tách bảng chuyển vị thành hai dãy tọa độ cho `scatter`. Dùng tròn và tam giác để vẫn đọc được khi mất màu, s điều khiển kích thước điểm.",
        "Tại p bằng 0,5, ta có $w_1x_1+w_2x_2+b=0$. Trừ $w_1x_1+b$ ở hai vế rồi chia cho $w_2$.",
        [
          "math",
          "$$x_2=-\\frac{w_1x_1+b}{w_2}$$"
        ],
        "`xs` chứa hai hoành độ −3 và 3. Trong vòng lặp, lấy w và b của từng lần chạy rồi dùng `w[0]` cho hệ số thứ nhất và `w[1]` cho hệ số thứ hai để tính hai tung độ. Nối hai điểm là đủ vẽ đường thẳng. `set` giới hạn vùng nhìn, `ncol` chia chú giải thành ba cột, `bbox_to_anchor` dời chú giải lên trên. `show` hiển thị cả hai hình.",
        [
          "ask",
          "Nếu w[1] bằng 0 thì vẽ thế nào?",
          "Cả ba kết quả chạy ở đây đều có hệ số thứ hai khác 0. Nếu hệ số này bằng 0 nhưng hệ số đầu khác 0, thay phép chia bằng `ax.axvline(-b/w[0])`. Nếu cả hai bằng 0 thì mọi điểm có cùng xác suất, không có đường chia duy nhất."
        ]
      ],
      [
        "result",
        "Các đường bắt đầu cùng 0,69315. Đọc tại cùng một hoành độ. Sau 200 lượt, nét gạch chấm ở thấp nhất.",
        "BCE trung bình theo epoch của ba tốc độ học",
        "Hai loài Iris và ba đường phân lớp sau 200 lượt",
        "Tròn là Setosa, tam giác là Versicolor. Hai đường ứng với 0,01 và 0,1 gần chồng nhau. Theo dõi chấm tròn thấp nhất bên trái."
      ],
      [
        "grid",
        "Cùng 100 mẫu và cùng điểm khởi tạo",
        [
          "η",
          "BCE lượt 10",
          "Lượt 50",
          "Lượt 200"
        ],
        [
          "0,01",
          "0,66867",
          "0,58421",
          "0,39356"
        ],
        [
          "0,1",
          "0,50110",
          "0,24409",
          "0,10468"
        ],
        [
          "1",
          "0,15305",
          "0,05924",
          "0,02625"
        ]
      ],
      "**Vì sao có hai kết quả 99/100?** Kiểm tra bằng `np.flatnonzero((p >= 0.5) != y)` trong vòng so sánh. Cả hai lần đều sai tại chỉ số 41, tức bông thứ 42. Đài hoa 4,5 cm × 2,3 cm, Setosa thật. Hai xác suất Versicolor là 0,50883 và 0,51850. Với tốc độ 1, xác suất còn 0,35791, về đúng phía.",
      "Với tốc độ 0,1, thử kiểm tra một điểm trên đường biên. Đặt chiều dài chuẩn hóa bằng 0, ta được chiều rộng $-0{,}0931/(-1{,}8795)\\approx0{,}0495$. Bên dưới đường này, giảm chiều rộng làm điểm tăng vì hệ số thứ hai âm. Đó là phía lớp Versicolor.",
      [
        "h",
        "9 · Thay số đo, giữ nguyên ba mô hình"
      ],
      "Hãy đoán trước khi kéo. Giữ chiều dài và tăng chiều rộng của bông thứ 42. Xác suất Versicolor ở cả ba mô hình sẽ tăng hay giảm? Thử nhập lại 5,1 cm và 3,5 cm của bông đầu.",
      [
        "iris",
        "Đối chiếu dự báo sau 200 lượt"
      ],
      "Vạch đứt đánh dấu ngưỡng 0,5. Hệ số của chiều rộng âm trong cả ba lần chạy. Khi tăng chiều rộng mà giữ nguyên chiều dài, điểm giảm nên xác suất cũng giảm. Chỉ hai số đo chưa cho biết nhãn thật của một bông mới.",
      [
        "oral",
        "Hai lần cùng sai một bông, sao BCE lần thứ hai lại thấp hơn?",
        "Bông bị sai thực ra còn bị phạt nặng hơn một chút ở tốc độ 0,1. Nhưng bông đầu nhận xác suất Versicolor từ 0,31771 xuống 0,06291. Những thay đổi trên cả 100 xác suất quyết định trung bình, trong khi số nhãn đúng bỏ qua độ lớn các thay đổi."
      ],
      [
        "oral",
        "Có nên chọn tốc độ 1 cho mọi bộ dữ liệu?",
        "Em chỉ biết trong ba mức này, với bảng đã chuẩn hóa và 200 lượt, mức 1 có BCE huấn luyện nhỏ nhất. Đổi thang đo hay tốc độ có thể làm bước quá dài. Muốn chọn để dùng cho hoa mới em sẽ so trên tập xác thực."
      ],
      [
        "oral",
        "Đúng hết rồi, vì sao đường mất mát vẫn giảm?",
        "Hai lớp trong mẫu đã được tách bằng một đường thẳng. Điểm càng xa 0 về đúng phía thì xác suất dành cho nhãn thật càng gần 1. Nếu tiếp tục học không phạt, chuẩn trọng số có thể còn tăng. Em sẽ theo dõi lỗi xác thực hoặc thêm phạt L2."
      ],
      [
        "ask",
        "Tự kiểm tra trên bông đầu với tốc độ 0,1. Nếu ngưỡng là 0,05, kết quả cuối còn đúng không?",
        "Xác suất Versicolor cuối bằng khoảng 0,06291. Nó vượt 0,05, nên máy báo Versicolor và sai. Xác suất cùng BCE vẫn giữ nguyên vì chỉ đổi bước quyết định."
      ]
    ],
    "fitted": {
      "mu": [
        5.471000000000003,
        3.099
      ],
      "sd": [
        0.6384817930058776,
        0.4763391648814948
      ],
      "models": [
        [
          0.01,
          0.5563878127118208,
          -0.5249673967295451,
          0.0009037801410506855
        ],
        [
          0.1,
          2.0856054100321426,
          -1.8795367072729374,
          0.09313424600107925
        ],
        [
          1.0,
          4.802304471384927,
          -3.660123777747631,
          0.5794774890633965
        ]
      ]
    }
  },
  {
    "id": "s6-b3",
    "label": "Sách Ch.6 · Bài 3",
    "title": "Dựng lề cứng từ hai đoạn thẳng",
    "prompt": "Lớp + gồm (0,0),(1,0). Lớp − gồm (2,1),(3,1). Tìm siêu phẳng, w,b, support vectors và margin bằng hình học.",
    "steps": [
      "Bao lồi mỗi lớp là đoạn nằm ngang. Cặp gần nhất là P=(1,0), Q=(2,1), khoảng cách √2. Trung điểm M=(1,5;0,5). Mặt quyết định vuông góc PQ và đi qua M.",
      "Chọn pháp tuyến hướng từ lớp − về + là (−1,−1). Từ wᵀM+b=0 có b=2. Mặt quyết định x₁+x₂=2.",
      "Điểm chức năng của bốn mẫu theo thứ tự là 2,1,−1,−2. Hai mẫu P và Q chạm biên, có hệ số đối ngẫu dương; hai mẫu còn lại ở ngoài.",
      "Chuẩn w=√2, khoảng cách một phía 1/√2, toàn dải 2/√2=√2. Hai bao lồi chạm hai mặt đỡ tại cặp gần nhất, nên đạt lề tối đa."
    ],
    "page": 28,
    "hint": "Nối hai bao lồi bằng đoạn vuông góc ngắn nhất rồi tìm đường trung trực."
  },
  {
    "id": "s6-b4",
    "label": "Sách Ch.6 · Bài 4",
    "title": "So C, γ và số support vectors",
    "prompt": "Trên Breast Cancer, so SVM tuyến tính C=0,1;1;10 theo số support vectors và accuracy test. Thử RBF với C,γ khác nhau và vẽ biên trên hai chiều.",
    "steps": [
      "Tách phân tầng và chuẩn hóa theo train. Dùng toàn bộ đặc trưng để so ba mô hình tuyến tính, in cả số support vectors và độ chính xác.",
      "Với trực quan RBF, dùng đúng hai đặc trưng đầu đã chuẩn hóa để mặt cắt 2D thể hiện trực tiếp mô hình đã fit. So lưới hai giá trị C và hai giá trị γ.",
      "Quan sát đường cong và khoảng cách accuracy train/test. γ lớn và C lớn có thể tạo biên ngoằn ngoèo; số support vectors và test accuracy phải đọc theo số liệu, không có quan hệ đơn điệu bắt buộc."
    ],
    "page": 28,
    "code": "# Chọn đặc trưng và chuẩn hóa trước khi so các cấu hình lề và kernel.\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.svm import SVC\n\nX, y = load_breast_cancer(return_X_y=True)\nxt, xv, yt, yv = train_test_split(X,y,stratify=y,random_state=9)\nscaler = StandardScaler().fit(xt)\nxt, xv = scaler.transform(xt), scaler.transform(xv)\nfor C in [.1, 1, 10]:\n    m = SVC(C=C, kernel=\"linear\").fit(xt,yt)\n    print(\"Linear\", C, m.n_support_.sum(), m.score(xv,yv))\na,b = np.meshgrid(np.linspace(-3,4,100),np.linspace(-3,4,100))\ngrid = np.column_stack((a.ravel(),b.ravel()))\nfig, axes = plt.subplots(2,2)\nfor ax,(C,gamma) in zip(axes.flat,[(.1,.1),(.1,4),(10,.1),(10,4)]):\n    m = SVC(C=C,gamma=gamma).fit(xt[:,:2],yt)\n    ax.contour(a,b,m.decision_function(grid).reshape(a.shape),levels=[0])\n    ax.scatter(*xt[:,:2].T,c=yt,s=3)\n    ax.set_title(f\"C={C}, γ={gamma}\")\n    print(\"RBF\",C,gamma,m.score(xt[:,:2],yt),m.score(xv[:,:2],yv))\nplt.tight_layout()\nplt.show()",
    "output": "Linear 0.1 54 0.972027972027972\nLinear 1 34 0.972027972027972\nLinear 10 29 0.972027972027972\nRBF 0.1 0.1 0.8826291079812206 0.9020979020979021\nRBF 0.1 4 0.9107981220657277 0.8741258741258742\nRBF 10 0.1 0.9014084507042254 0.8951048951048951\nRBF 10 4 0.9248826291079812 0.8671328671328671",
    "hint": "Cố định phép chia. Ghi riêng C, γ, điểm train/test và số điểm đỡ để so sánh."
  },
  {
    "id": "s6-b5",
    "label": "Sách Ch.6 · Bài 5",
    "title": "Một điểm chạm lề có luôn cần cho nghiệm?",
    "prompt": "A=(1,1), B=(2,2) thuộc +1; C=(2,0) thuộc −1. Tìm nghiệm hard-margin, kiểm tra riêng vai trò của B.",
    "steps": [
      "Đoạn AB có hướng (1,1). Vector từ C đến A là (−1,1), vuông góc với AB. Hình chiếu gần nhất của C lên đoạn là A, nên khoảng cách hai bao lồi bằng √2.",
      "Trung điểm của CA là (1,5;0,5). Chọn w=(−1,1) và b=1. Khi đó f(A)=1, f(B)=1, f(C)=−1 và mặt quyết định −x₁+x₂+1=0. Toàn dải 2/√2=√2, một phía 1/√2.",
      "Về hình học, cả A,B,C đều nằm trên mặt đỡ. Để xét đóng góp đối ngẫu, điều kiện cân bằng cho αC=αA+αB. Thay vào w=αA A+αB B−αC C cho w=(−αA,αA+2αB).",
      "So với (−1,1) suy ra αA=1, αB=0, αC=1. Vậy A,C là support vectors theo quy ước α>0 của BT 6.7. B chạm lề nhưng bỏ B vẫn giữ nguyên nghiệm. Nêu rõ quy ước nếu gọi mọi điểm chạm lề là điểm đỡ hình học."
    ],
    "page": 28,
    "hint": "Phân biệt nằm trên siêu phẳng đỡ với có hệ số đối ngẫu dương. Thử bỏ từng điểm khỏi bài toán."
  }
];
