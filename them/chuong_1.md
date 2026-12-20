# Cẩm nang Trắc nghiệm & Vấn đáp Chuyên sâu — Chương 1: Giới thiệu về Học máy

> **Cách xem đẹp nhất trong VS Code:** Nhấn `Ctrl + Shift + V` (Windows/Linux) hoặc `Cmd + Shift + V` (macOS) để mở chế độ **Markdown Preview** hiển thị trọn vẹn công thức toán LaTeX và bảng biểu.
>
> **Phạm vi:** Toàn bộ **20 câu trắc nghiệm Chương 1 (BT 1.1 – BT 1.20)** theo *Bài tập Học máy v6* (ĐH Thủy Lợi), đối chiếu chính xác khóa đáp án trang 38–39. Mỗi câu đều có: **Phân tích chuyên sâu đáp án đúng**, **Giải phẫu toàn bộ phương án sai**, **Ví dụ minh họa / Tính tay**, và **Câu hỏi xoáy thi vấn đáp**.

---

## Bảng tra nhanh Đáp án Chương 1 (20 câu)

| Câu | Đáp án | Chủ đề cốt lõi | Câu | Đáp án | Chủ đề cốt lõi |
| :---: | :---: | :--- | :---: | :---: | :--- |
| **1.1** | **C** | Định nghĩa học máy của Tom Mitchell ($T, E, P$) | **1.11** | **B** | Hiện tượng quá khớp (Overfitting) |
| **1.2** | **C** | Hồi quy (Regression) — đầu ra số thực liên tục | **1.12** | **C** | Nhận diện thuật toán Học có giám sát |
| **1.3** | **B** | Cấu trúc dữ liệu Học có giám sát $(x_i, y_i)$ | **1.13** | **B** | Học bán giám sát (Semi-supervised Learning) |
| **1.4** | **C** | Bản chất Học không giám sát (Unsupervised) | **1.14** | **C** | Tích vô hướng (Dot product) & hình học góc |
| **1.5** | **C** | K-means thuộc Không giám sát — Phân cụm | **1.15** | **B** | Chuẩn $L_2$ (Độ dài Euclid) |
| **1.6** | **B** | Định lý Bayes & Xác suất hậu nghiệm | **1.16** | **C** | Đọc xác suất có điều kiện $P(\text{"mua"} \mid \text{Spam})$ |
| **1.7** | **C** | Tốc độ học $\eta$ trong Gradient Descent | **1.17** | **C** | Phân biệt ứng dụng Học máy vs Thủ công |
| **1.8** | **C** | Hàm mất mát MSE cho bài toán Hồi quy | **1.18** | **B** | Tác động khi tốc độ học $\eta$ quá lớn |
| **1.9** | **B** | Làm mượt Laplace (Laplace smoothing) | **1.19** | **B** | Mục tiêu của Giảm chiều dữ liệu |
| **1.10** | **A** | Kích thước ma trận dữ liệu $X \in \mathbb{R}^{m \times n}$ | **1.20** | **C** | Bản chất & giả định của Naive Bayes |

---

## Câu 1.1

> **Đề bài:** Theo Tom Mitchell, một chương trình được xem là “học” nếu nó cải thiện hiệu năng nhờ vào:
> - A. Tăng số lượng lõi CPU.
> - B. Tăng dung lượng RAM.
> - **C. Kinh nghiệm $E$ thu thập từ dữ liệu.**
> - D. Được lập trình thêm các câu lệnh if-else.

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)
Năm 1997, nhà khoa học máy tính **Tom Mitchell** đưa ra định nghĩa kinh điển và chặt chẽ nhất về Học máy (Machine Learning):
> *"Một chương trình máy tính được gọi là học từ **kinh nghiệm $E$** đối với một lớp **nhiệm vụ $T$** và **thước đo hiệu năng $P$**, nếu hiệu năng của nó trên các nhiệm vụ thuộc $T$, đo bằng $P$, **được cải thiện theo kinh nghiệm $E$**."*

Để khẳng định một hệ thống thực sự là Học máy, bạn **bắt buộc phải chỉ rõ được đủ bộ ba $(T, E, P)$**:
1. **Nhiệm vụ $T$ (Task):** Việc hệ thống cần thực hiện (ví dụ: nhận dạng chữ số viết tay $0$–$9$, lọc email rác, dự đoán giá nhà, chơi cờ vây).
2. **Kinh nghiệm $E$ (Experience):** Tập dữ liệu lịch sử hoặc các lượt tương tác mà hệ thống dùng để rút kinh nghiệm và tự điều chỉnh các tham số bên trong $\theta$ của mô hình $f_\theta(x)$.
3. **Thước đo hiệu năng $P$ (Performance measure):** Con số định lượng dùng để chấm điểm mức độ hoàn thành nhiệm vụ $T$ trên **dữ liệu mới chưa từng gặp** (ví dụ: tỷ lệ đoán đúng Accuracy, Precision/Recall, sai số MSE, hoặc tỷ lệ thắng ván cờ).

**Mô hình hóa toán học:**
$$\hat{y} = f_\theta(x), \qquad \hat{R}(f) = \frac{1}{N}\sum_{i=1}^N \ell(f_\theta(x_i), y_i)$$
Trong đó $\ell(\cdot)$ là hàm mất mát chấm lỗi trên từng mẫu. Quá trình "học" thực chất là dùng kinh nghiệm $E$ để tự động cập nhật bộ tham số $\theta$ sao cho rủi ro lỗi giảm dần và thước đo $P$ trên dữ liệu mới tăng lên.

**Ví dụ minh họa bộ ba $(T, E, P)$:**
* *Bài toán nhận dạng chữ số viết tay:* $T$ = gán nhãn $0$–$9$ cho ảnh chữ số; $E$ = kho $60.000$ ảnh chữ viết tay đã có nhãn chuẩn; $P$ = tỷ lệ đoán đúng trên $10.000$ ảnh của người viết mới. Khi tăng $E$ từ $100$ ảnh lên $50.000$ ảnh, $P$ tăng từ $65\%$ lên $98\%$ $\Rightarrow$ hệ thống đã **học**.
* *Bài toán lọc thư rác:* $T$ = phân loại email vào hộp thư đến hoặc thư rác; $E$ = các email người dùng đã gắn cờ Spam/Không phải Spam; $P$ = tỷ lệ phân loại đúng (hoặc F1-score) trên các email mới gửi tới.

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Tăng số lượng lõi CPU (Sai):** Nâng cấp CPU chỉ làm **tốc độ tính toán nhanh hơn** (giảm thời gian chạy chương trình), hoàn toàn không thay đổi quy tắc dự đoán hay làm cải thiện chất lượng $P$ trên nhiệm vụ $T$.
* **B. Tăng dung lượng RAM (Sai):** RAM lớn giúp máy tính chứa được nhiều dữ liệu hơn trong bộ nhớ tạm để tránh tràn bộ nhớ, nhưng bản thân việc cắm thêm RAM không phải là quá trình học từ dữ liệu.
* **D. Được lập trình thêm các câu lệnh if-else (Sai):** Đây là **lập trình truyền thống (Rule-based / Traditional Programming)** — con người tự nghĩ luật cứng rồi gõ vào máy. Trong trường hợp này, *con người* là người học và sửa code, chứ *máy tính* không tự cải thiện hiệu năng nhờ kinh nghiệm $E$.

### 3. Câu hỏi xoáy khi thi vấn đáp
* *Hỏi:* Nếu tôi chạy một mô hình học máy trên tập huấn luyện và thấy Accuracy đạt $100\%$, có chắc chắn nó đã học tốt theo định nghĩa Tom Mitchell không?
* *Trả lời chốt:* Chưa chắc! Thước đo $P$ phải đánh giá khả năng **tổng quát hóa trên dữ liệu mới chưa từng gặp** (tập kiểm tra). Nếu chỉ đúng $100\%$ trên dữ liệu cũ thì có thể máy chỉ đang "học thuộc lòng" (Overfitting) chứ chưa thực sự rút ra quy luật.

---

## Câu 1.2

> **Đề bài:** Bài toán dự đoán giá cổ phiếu (một con số cụ thể) thuộc loại nào trong học có giám sát?
> - A. Phân loại nhị phân.
> - B. Phân loại đa lớp.
> - **C. Hồi quy.**
> - D. Phân cụm.

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)
Trong **Học có giám sát (Supervised Learning)**, dữ liệu huấn luyện có kèm cột đáp án mục tiêu $y$. Dựa vào **kiểu dữ liệu và bản chất toán học của $y$**, ta chia làm 2 nhánh lớn:
1. **Hồi quy (Regression):** Biến mục tiêu $y$ là một **số thực liên tục** ($y \in \mathbb{R}$), có ý nghĩa về độ lớn và khoảng cách số học (có thể cộng, trừ, so sánh sai lệch lớn hay nhỏ).
   * *Ví dụ:* Dự đoán giá cổ phiếu ($45.250$ VNĐ), dự đoán giá nhà ($3{,}45$ tỷ), dự đoán nhiệt độ ngày mai ($29{,}5^\circ\text{C}$), dự đoán lượng mưa (mm).
   * *Thuật toán tiêu biểu:* Hồi quy tuyến tính (Linear Regression), Hồi quy đa thức, Ridge, LASSO, Cây quyết định hồi quy (CART Regressor), Mạng nơ-ron hồi quy.
2. **Phân loại (Classification):** Biến mục tiêu $y$ là **nhãn lớp rời rạc / hạng mục** ($y \in \{c_1, c_2, \dots, c_K\}$).

Ở câu hỏi này, giá cổ phiếu là một **con số cụ thể liên tục**, sai số giữa dự đoán $45.000$ và giá thật $46.000$ có ý nghĩa khoảng cách rõ ràng ($1.000$ đồng) $\Rightarrow$ chắc chắn là **Hồi quy**.

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Phân loại nhị phân (Binary Classification — Sai):** Đầu ra chỉ có đúng **2 lớp** đối lập (ví dụ: Cổ phiếu ngày mai *Tăng* hay *Giảm*; Email *Rác* hay *Thường*; Bệnh nhân *Có bệnh* hay *Không bệnh*). Nếu đề hỏi "dự đoán ngày mai giá cổ phiếu tăng hay giảm" thì mới là phân loại nhị phân!
* **B. Phân loại đa lớp (Multi-class Classification — Sai):** Đầu ra thuộc một tập hữu hạn có từ **3 lớp trở lên** (ví dụ: nhận diện 10 chữ số $0$–$9$, phân loại 3 loài hoa Iris, phân loại tin tức vào 10 chủ đề).
* **D. Phân cụm (Clustering — Sai):** Phân cụm thuộc nhóm **Học không giám sát (Unsupervised Learning)**, hoàn toàn không có cột nhãn $y$ đầu ra, mục tiêu là tự gom các đối tượng giống nhau vào từng nhóm.

### 3. Bẫy kinh điển khi thi vấn đáp
* *Cảnh giác:* Nếu cột nhãn $y$ được lập trình viên mã hóa bằng các con số `0, 1, 2` (ví dụ `0` = Nguy cơ thấp, `1` = Trung bình, `2` = Cao), thì đó **vẫn là Phân loại** chứ không phải Hồi quy! Ta luôn phải nhìn vào **ý nghĩa thực tế** của $y$ (tên nhóm hay đại lượng đo đếm liên tục).

---

## Câu 1.3

> **Đề bài:** Trong học có giám sát, tập dữ liệu huấn luyện luôn bao gồm:
> - A. Chỉ các vector đặc trưng.
> - **B. Các cặp (đặc trưng, nhãn).**
> - C. Các nhãn được sinh ngẫu nhiên.
> - D. Không cần dữ liệu.

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
**Học có giám sát (Supervised Learning)** giống như việc học sinh làm bài tập có kèm "sách giải" do thầy giáo chấm. Tập dữ liệu huấn luyện có dạng:
$$\mathcal{D}_{\text{sup}} = \{(x_1, y_1), (x_2, y_2), \dots, (x_N, y_N)\}$$
Trong đó, mỗi dòng dữ liệu thứ $i$ là một **cặp đi đôi**:
* **$x_i \in \mathbb{R}^d$ (Vector đặc trưng / Input / Feature vector):** Chứa các thông tin quan sát được dùng để suy luận (ví dụ: diện tích, số phòng ngủ, khoảng cách tới trung tâm của căn nhà thứ $i$).
* **$y_i$ (Nhãn / Target / Output / Label):** Là đáp án thật tương ứng với $x_i$ đã được quan sát hoặc con người gán nhãn sẵn.

**Tại sao bắt buộc phải có cả $x_i$ và $y_i$?** Vì máy tính cần tính sai số $\ell(f_\theta(x_i), y_i)$ giữa dự đoán của mình và đáp án chuẩn $y_i$, từ đó mới biết mình đoán sai ở đâu để điều chỉnh tham số $\theta$. Trong Python (`scikit-learn`), điều này thể hiện rõ ở cú pháp gọi hàm: `model.fit(X_train, y_train)`.

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Chỉ các vector đặc trưng (Sai):** Tập dữ liệu chỉ có $\mathcal{D}_{\text{unsup}} = \{x_1, \dots, x_N\}$ (không có $y_i$) là đặc trưng của **Học không giám sát** (cú pháp `model.fit(X)`).
* **C. Các nhãn được sinh ngẫu nhiên (Sai):** Nếu nhãn $y_i$ bị gán bừa ngẫu nhiên không liên quan gì đến $x_i$, mô hình sẽ không thể học được quy luật có nghĩa nào (rác vào thì rác ra — *Garbage in, garbage out*).
* **D. Không cần dữ liệu (Sai):** Không có dữ liệu nghĩa là không có kinh nghiệm $E$, hoàn toàn trái với định nghĩa Học máy.

---

## Câu 1.4

> **Đề bài:** Phát biểu nào sau đây là đúng về học không giám sát?
> - A. Yêu cầu toàn bộ dữ liệu phải có nhãn.
> - B. Mục tiêu là dự đoán nhãn cho dữ liệu mới.
> - **C. Máy tự tìm cấu trúc ẩn bên trong dữ liệu không có nhãn.**
> - D. Luôn cho kết quả kém hơn học có giám sát.

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)
Trong **Học không giám sát (Unsupervised Learning)**, tập dữ liệu đầu vào chỉ gồm ma trận đặc trưng $\mathcal{D}_{\text{unsup}} = \{x_1, x_2, \dots, x_N\}$, hoàn toàn **không có cột đáp án $y$**. Không có "thầy giáo" chỉ đâu là đúng/sai, thuật toán phải tự khai phá các quy luật và cấu trúc ẩn bên trong chính phân bố của $X$.

Các bài toán chính của Học không giám sát gồm:
1. **Phân cụm (Clustering):** Tự động gom các mẫu có đặc trưng gần giống nhau thành từng cụm (ví dụ: phân nhóm khách hàng theo thói quen chi tiêu, gom nhóm bài báo theo chủ đề). Thuật toán tiêu biểu: **K-means**, **DBSCAN**, Phân cụm phân cấp.
2. **Giảm chiều dữ liệu (Dimensionality Reduction):** Tìm hệ trục tọa độ ít chiều hơn nhưng giữ lại tối đa thông tin quan trọng để nén dữ liệu, giảm nhiễu hoặc trực quan hóa 2D/3D. Thuật toán tiêu biểu: **PCA (Phân tích thành phần chính)**.
3. **Phát hiện bất thường (Anomaly Detection) & Luật kết hợp (Association Rules):** Tìm các giao dịch dị biệt hoặc các mặt hàng hay được mua cùng nhau trong siêu thị.

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Yêu cầu toàn bộ dữ liệu phải có nhãn (Sai):** Đây là yêu cầu của **Học có giám sát đầy đủ**.
* **B. Mục tiêu là dự đoán nhãn cho dữ liệu mới (Sai):** Dự đoán nhãn đích $y$ là mục tiêu của Học có giám sát (Phân loại).
* **D. Luôn cho kết quả kém hơn học có giám sát (Sai):** Hai nhánh này giải quyết **hai loại bài toán hoàn toàn khác nhau** nên không thể so sánh hơn kém tuyệt đối. Hơn nữa, trong thực tế, học không giám sát (như PCA hoặc phân cụm) thường được dùng làm bước tiền xử lý cực kỳ hiệu quả để hỗ trợ cho học có giám sát.

---

## Câu 1.5

> **Đề bài:** Thuật toán K-means thuộc nhóm:
> - A. Học có giám sát - hồi quy.
> - B. Học có giám sát - phân loại.
> - **C. Học không giám sát - phân cụm.**
> - D. Học tăng cường.

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)
**K-means** là thuật toán kinh điển nhất của nhóm **Học không giám sát — Phân cụm (Clustering)**.
* **Đầu vào:** Chỉ gồm tập dữ liệu không nhãn $X = \{x_1, \dots, x_N\}$ và số lượng cụm $K$ do người dùng chọn trước.
* **Cơ chế hoạt động (thuật toán Lloyd):** Lặp đi lặp lại 2 bước cho đến khi ổn định:
  1. *Bước gán cụm:* Mỗi điểm $x_i$ đo khoảng cách Euclid tới $K$ tâm cụm $\mu_1, \dots, \mu_K$ và gia nhập vào cụm có tâm gần nhất.
  2. *Bước cập nhật tâm:* Dời mỗi tâm cụm $\mu_k$ về đúng **trung bình cộng tọa độ** của tất cả các điểm đang thuộc cụm $k$.
* **Hàm mục tiêu:** Cực tiểu hóa tổng bình phương khoảng cách nội cụm (WCSS / Inertia):
  $$J = \sum_{k=1}^K \sum_{i : c_i = k} \|x_i - \mu_k\|_2^2$$

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Học có giám sát - hồi quy (Sai):** K-means không có biến mục tiêu liên tục $y$ để khớp đường hồi quy.
* **B. Học có giám sát - phân loại (Sai):** Đây là **bẫy rất hay gặp**! Nhiều bạn thấy sau khi chạy K-means xong máy trả về các mã số cụm `0, 1, 2` nên tưởng là Phân loại có giám sát. Phải nhớ: lúc đưa vào huấn luyện (`fit(X)`), hoàn toàn không có nhãn nào; mã `0, 1, 2` chỉ là tên nhóm do máy tự đánh số sau khi gom cụm (đổi tên cụm 0 thành cụm 2 không làm thay đổi bản chất phân cụm).
* **D. Học tăng cường (Reinforcement Learning — Sai):** Học tăng cường dùng tác tử (agent) tương tác với môi trường qua hành động và nhận điểm thưởng/phạt (reward), không liên quan đến K-means.

---

## Câu 1.6

> **Đề bài:** Định lý Bayes được dùng để:
> - A. Tính khoảng cách Euclid giữa hai điểm.
> - **B. Ước lượng xác suất hậu nghiệm dựa trên bằng chứng mới.**
> - C. Tối thiểu hóa hàm mất mát MSE.
> - D. Nhân hai ma trận lớn.

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
**Định lý Bayes** là nền tảng của học máy xác suất, cho phép ta **cập nhật niềm tin ban đầu** sau khi quan sát thêm **bằng chứng mới** (lật ngược chiều xác suất có điều kiện):

$$P(c \mid x) = \frac{P(x \mid c)\, P(c)}{P(x)}$$

**Giải phẫu 4 thành phần cốt lõi:**
1. **$P(c)$ — Xác suất tiên nghiệm (Prior):** Niềm tin ban đầu về tỷ lệ xuất hiện của lớp $c$ *trước khi* thấy dữ liệu $x$ (ví dụ: tỷ lệ thư rác nền trong hộp thư là $20\%$).
2. **$P(x \mid c)$ — Hàm hợp lý (Likelihood):** Xác suất quan sát được bằng chứng $x$ *nếu biết trước* mẫu thuộc lớp $c$ (ví dụ: trong kho thư rác, xác suất xuất hiện từ “khuyến mãi” là $60\%$).
3. **$P(x)$ — Xác suất biên của bằng chứng (Evidence):** Hằng số chuẩn hóa bằng $\sum_k P(x \mid k)P(k)$, đảm bảo tổng xác suất hậu nghiệm của mọi lớp cộng lại đúng bằng $1$.
4. **$P(c \mid x)$ — Xác suất hậu nghiệm (Posterior):** Xác suất mẫu thuộc lớp $c$ *sau khi* đã quan sát bằng chứng $x$ — đây chính là thứ ta cần ước lượng để ra quyết định!

**Ví dụ tính tay kinh điển:**
Hộp thư có $20\%$ thư rác ($P(\text{R}) = 0{,}2$) và $80\%$ thư thường ($P(\text{T}) = 0{,}8$). Từ “mua” xuất hiện trong thư rác với xác suất $P(\text{mua} \mid \text{R}) = 0{,}6$ và trong thư thường với xác suất $P(\text{mua} \mid \text{T}) = 0{,}1$. Khi nhận được một email có chữ “mua”, xác suất nó là thư rác là:
$$P(\text{mua}) = 0{,}6 \times 0{,}2 + 0{,}1 \times 0{,}8 = 0{,}12 + 0{,}08 = 0{,}20$$
$$P(\text{R} \mid \text{mua}) = \frac{0{,}6 \times 0{,}2}{0{,}20} = \frac{0{,}12}{0{,}20} = 0{,}60 \ (60\%)$$
Nhờ bằng chứng từ “mua”, niềm tin email là thư rác đã tăng gấp 3 lần (từ tiên nghiệm $20\%$ lên hậu nghiệm $60\%$).

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Tính khoảng cách Euclid giữa hai điểm (Sai):** Khoảng cách Euclid dùng chuẩn $L_2$ của hiệu hai vector: $\|x - z\|_2 = \sqrt{\sum_j (x_j - z_j)^2}$ (Đại số tuyến tính / Hình học).
* **C. Tối thiểu hóa hàm mất mát MSE (Sai):** Dùng đạo hàm giải phương trình chuẩn hoặc thuật toán tối ưu Gradient Descent (Chương 2 & 3).
* **D. Nhân hai ma trận lớn (Sai):** Thuộc phép toán Đại số tuyến tính cơ bản, không phải định lý xác suất.

---

## Câu 1.7

> **Đề bài:** Trong công thức cập nhật của gradient descent: $w := w - \eta L(w)$, $\eta$ là:
> - A. Gradient của hàm mất mát.
> - B. Số vòng lặp hiện tại.
> - **C. Tốc độ học (learning rate).**
> - D. Giá trị hàm mất mát hiện tại.

**Đáp án đúng: C**

> **Lưu ý đính chính cực quan trọng trong đề gốc:** Bản in trong sách bài tập bị gõ thiếu ký hiệu toán tử gradient $\nabla$ trước $L(w)$. Công thức đúng về mặt toán học bắt buộc phải là:
> $$w := w - \eta \nabla L(w)$$
> (Nếu trừ trực tiếp giá trị vô hướng $L(w)$ vào vector $w$ là sai cả bản chất lẫn kích thước vector!). Khi thi vấn đáp, bạn nhớ chỉ ra chi tiết này để ghi điểm tuyệt đối.

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)
Trong thuật toán **Hạ gradient (Gradient Descent)**, để tìm đáy thấp nhất của hàm mất mát $L(w)$, ta di chuyển ngược hướng độ dốc tăng nhanh nhất $\nabla L(w)$:
$$w_{t+1} = w_t - \eta \nabla L(w_t)$$
Tham số **$\eta > 0$ (đọc là eta — Learning rate / Tốc độ học)** là một **siêu tham số** do người dùng chọn, có vai trò **điều khiển kích thước (độ dài) của mỗi bước cập nhật**:
* **$\eta$ quá nhỏ:** Mỗi bước nhích đi quá ngắn $\Rightarrow$ thuật toán **hội tụ rất chậm**, tốn nhiều vòng lặp.
* **$\eta$ vừa phải:** Hàm mất mát giảm đều đặn và hội tụ nhanh về đáy cực tiểu.
* **$\eta$ quá lớn:** Bước nhảy vượt qua đáy thung lũng sang bờ đối diện $\Rightarrow$ **dao động mạnh hoặc phân kỳ** (lỗi tăng vọt ra vô cực).

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Gradient của hàm mất mát (Sai):** Gradient là vector đạo hàm riêng $\nabla L(w)$, chỉ hướng tăng nhanh nhất của hàm mất mát.
* **B. Số vòng lặp hiện tại (Sai):** Số vòng lặp thường ký hiệu là chỉ số $t$ (iteration) hoặc `epoch`.
* **D. Giá trị hàm mất mát hiện tại (Sai):** Giá trị hàm mất mát là con số vô hướng $L(w)$.

---

## Câu 1.8

> **Đề bài:** Hàm mất mát nào thường được dùng cho bài toán hồi quy?
> - A. Cross-entropy.
> - B. Hinge loss.
> - **C. Mean Squared Error (MSE).**
> - D. Accuracy.

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)
**Mean Squared Error (MSE)** — sai số bình phương trung bình — được định nghĩa:
$$\mathrm{MSE} = \frac{1}{N}\sum_{i=1}^N (y_i - \hat{y}_i)^2$$
(Trong thực tế còn dùng bản nửa MSE $\frac{1}{2N}\sum (y_i - \hat{y}_i)^2$ để triệt tiêu số $2$ khi đạo hàm, hoặc lấy căn bậc hai thành $\mathrm{RMSE} = \sqrt{\mathrm{MSE}}$ để đưa về cùng đơn vị đo với $y$).

**Tại sao MSE là lựa chọn số 1 cho hồi quy?**
1. **Khử dấu âm dương:** Nếu cộng trực tiếp $(y_i - \hat{y}_i)$, sai số $+5$ và $-5$ sẽ triệt tiêu thành $0$. Bình phương biến mọi sai lệch thành số không âm.
2. **Trơn và khả vi mọi nơi:** Khác với sai số tuyệt đối MAE ($\frac{1}{N}\sum |y_i - \hat{y}_i|$) bị gãy góc nhọn tại $0$, hàm bình phương khả vi trơn mượt và lồi toàn cục trên hồi quy tuyến tính, giúp tìm được nghiệm dạng đóng.
3. **Phạt nặng sai số lớn:** Lỗi tăng gấp đôi thì mức phạt tăng gấp 4 lần (đổi lại, MSE nhạy với điểm ngoại lai — outliers).

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Cross-entropy (Sai):** Hàm mất mát của bài toán **Phân loại xác suất** (Logistic Regression, Mạng nơ-ron phân lớp), phạt cực nặng những dự đoán sai mà tự tin ($-\ln p$).
* **B. Hinge loss (Sai):** Có dạng $\max(0, 1 - y_i f(x_i))$, là hàm mất mát của bài toán **Phân loại SVM lề mềm** (phạt các điểm lấn vào trong dải lề hoặc nằm sai phía).
* **D. Accuracy (Sai):** Là **thước đo đánh giá** (không phải hàm mất mát khả vi) dành riêng cho bài toán **Phân loại** (tỷ lệ mẫu đoán đúng nhãn trên tổng số mẫu).

---

## Câu 1.9

> **Đề bài:** Làm mượt Laplace (Laplace smoothing) trong Naive Bayes nhằm mục đích:
> - A. Tăng tốc độ huấn luyện.
> - **B. Tránh xác suất bằng 0 cho các từ chưa từng xuất hiện trong một lớp.**
> - C. Giảm số chiều của vector đặc trưng.
> - D. Chuẩn hóa dữ liệu về dạng phân phối chuẩn.

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
Trong bộ phân loại văn bản **Naive Bayes**, ta tính điểm cho lớp $c$ bằng cách nhân xác suất các từ xuất hiện trong văn bản:
$$P(c)\prod_{j} P(x_j \mid c)$$
**Thảm họa số 0 (Zero-frequency problem):** Giả sử một email lừa đảo chứa đầy từ đáng ngờ như *“trúng thưởng”, “chuyển khoản”*, nhưng lại vô tình chứa thêm $1$ từ mới tinh (ví dụ *“siêu_ưu_đãi_2026”*) chưa từng xuất hiện trong kho thư rác lúc huấn luyện. Khi đó ước lượng tần suất thô cho $P(\text{"siêu\_ưu\_đãi\_2026"} \mid \text{Spam}) = \frac{0}{N_{\text{Spam}}} = 0$. Đem nhân số $0$ này vào cả tích xác suất sẽ làm **toàn bộ xác suất Spam sập về đúng $0$**!

**Giải pháp Làm mượt Laplace (Add-one smoothing):** Tặng sẵn cho mỗi từ trong từ điển $V$ một lần xuất hiện giả ($+1$ ở tử số). Để tổng xác suất của cả từ điển vẫn đúng bằng $1$, ta bắt buộc phải cộng kích thước từ vựng $|V|$ (số lượng từ **phân biệt** trong từ điển chung) vào mẫu số:
$$P_{\text{Laplace}}(t \mid c) = \frac{n_{t,c} + 1}{N_c + |V|}$$
Trong đó $n_{t,c}$ là số lần từ $t$ xuất hiện trong lớp $c$, và $N_c$ là tổng số lượt từ (tokens) trong lớp $c$.

**Ví dụ tính tay:** Kho thư rác có tổng cộng $N_{\text{Spam}} = 100$ lượt từ, bộ từ điển chung có $|V| = 20$ từ phân biệt. Một từ mới chưa từng xuất hiện trong thư rác ($n = 0$) sẽ nhận xác suất Laplace là:
$$P_{\text{Laplace}}(\text{từ mới} \mid \text{Spam}) = \frac{0 + 1}{100 + 20} = \frac{1}{120} \approx 0{,}0083 > 0$$

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Tăng tốc độ huấn luyện (Sai):** Cộng thêm số đếm giả không nhằm tăng tốc độ tính toán mà nhằm xử lý ước lượng xác suất thống kê.
* **C. Giảm số chiều của vector đặc trưng (Sai):** Kích thước bộ từ vựng $|V|$ (số chiều) hoàn toàn không thay đổi.
* **D. Chuẩn hóa dữ liệu về dạng phân phối chuẩn (Sai):** Đưa dữ liệu về phân phối chuẩn (trung bình $0$, độ lệch chuẩn $1$) là phép chuẩn hóa Z-score (`StandardScaler`), không phải Laplace smoothing.

---

## Câu 1.10

> **Đề bài:** Ma trận $X \in \mathbb{R}^{m \times n}$ có nghĩa là:
> - **A. $m$ mẫu, mỗi mẫu có $n$ đặc trưng.**
> - B. $n$ mẫu, mỗi mẫu có $m$ đặc trưng.
> - C. $m$ đặc trưng và $n$ nhãn.
> - D. $m$ lớp và $n$ mẫu.

**Đáp án đúng: A**

### 1. Lý thuyết chuyên sâu về đáp án đúng (A)
Ký hiệu $X \in \mathbb{R}^{m \times n}$ trong toán học có nghĩa là ma trận số thực $X$ gồm **$m$ hàng và $n$ cột**.
Theo **quy ước chuẩn phổ biến nhất trong bảng dữ liệu (Excel, Pandas, NumPy, scikit-learn)** và quy ước của sách bài tập:
* **Mỗi hàng (ngang)** biểu diễn **1 mẫu dữ liệu (1 quan sát / 1 đối tượng)** $\Rightarrow m$ hàng là $m$ mẫu.
* **Mỗi cột (dọc)** biểu diễn **1 đặc trưng (1 thuộc tính / 1 biến đầu vào)** $\Rightarrow n$ cột là $n$ đặc trưng.
* Phần tử $x_{ij}$ nằm ở hàng $i$, cột $j$ là giá trị đặc trưng thứ $j$ của mẫu thứ $i$.

### 2. Giải phẫu chi tiết các phương án SAI & Lưu ý quy ước Slide
* **B. $n$ mẫu, mỗi mẫu có $m$ đặc trưng (Sai theo quy ước đề, nhưng cần biết khi đọc Slide):** Trong một số slide lý thuyết (như Slide Chương 2.1 Linear Regression và Chương 6.2 PCA), tác giả lại xoay ma trận lại đặt **mỗi mẫu là 1 cột** ($X \in \mathbb{R}^{d \times N}$). Tuy nhiên, trong câu trắc nghiệm 1.10 này, đề dùng quy ước chuẩn của lập trình và bảng dữ liệu là **hàng = mẫu, cột = đặc trưng** $\Rightarrow$ chọn **A**.
* **C. $m$ đặc trưng và $n$ nhãn (Sai):** Ma trận đặc trưng $X$ chỉ chứa các biến đầu vào; vector nhãn đích $y$ (cỡ $m \times 1$) được tách riêng khỏi $X$.
* **D. $m$ lớp và $n$ mẫu (Sai):** Kích thước của $X$ không trực tiếp biểu diễn số lượng lớp phân loại.

---

## Câu 1.11

> **Đề bài:** Overfitting xảy ra khi:
> - A. Mô hình quá đơn giản, không nắm được quy luật dữ liệu.
> - **B. Mô hình học cả nhiễu trong tập huấn luyện, dự đoán kém trên dữ liệu mới.**
> - C. Tập huấn luyện quá nhỏ nên không thể học.
> - D. Tốc độ học quá cao khiến mô hình phân kỳ.

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
**Overfitting (Quá khớp / Học vẹt)** là căn bệnh phổ biến nhất trong Học máy. Dữ liệu huấn luyện luôn chứa **Quy luật thật (Signal) + Nhiễu ngẫu nhiên (Noise)**. Khi mô hình quá phức tạp (ví dụ đa thức bậc 16 cho 30 điểm, hoặc cây quyết định mọc quá sâu không cắt tỉa), nó cố gắng uốn lượn để đi xuyên qua từng điểm nhiễu một.
* **Dấu hiệu nhận biết:** Lỗi trên tập huấn luyện ($E_{\text{train}}$) **rất thấp** (thậm chí sát $0$), nhưng lỗi trên tập kiểm định / kiểm tra ($E_{\text{val}} / E_{\text{test}}$) lại **rất cao**, làm khoảng cách tổng quát hóa $\Delta_{\text{gen}} = E_{\text{val}} - E_{\text{train}}$ phình to.
* **Cách khắc phục:** Thu thập thêm dữ liệu, giảm độ phức tạp mô hình, dùng **Regularization** (LASSO L1, Ridge L2, Early Stopping), cắt tỉa cây (Pruning), hoặc dùng Ensemble (Bagging / Random Forest).

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Mô hình quá đơn giản, không nắm được quy luật dữ liệu (Sai):** Đây là định nghĩa chính xác của **Underfitting (Thiếu khớp)** — khi đó cả lỗi Train lẫn lỗi Test đều cao.
* **C. Tập huấn luyện quá nhỏ nên không thể học (Sai):** Dữ liệu ít là một *nguyên nhân* làm tăng nguy cơ Overfitting, nhưng mô hình vẫn học được (thậm chí càng dễ học thuộc lòng tập ít mẫu đó!).
* **D. Tốc độ học quá cao khiến mô hình phân kỳ (Sai):** Đây là lỗi mất ổn định của thuật toán tối ưu Gradient Descent, khiến lỗi tăng vọt ngay trên chính tập Train.

---

## Câu 1.12

> **Đề bài:** Thuật toán nào dưới đây là học có giám sát?
> - A. K-means.
> - B. PCA.
> - **C. Cây quyết định (Decision Tree).**
> - D. DBSCAN.

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)
**Cây quyết định (Decision Tree — như ID3, C4.5, CART)** là thuật toán **Học có giám sát** tiêu biểu, giải được cả hai bài toán:
* **Phân loại (Classification Tree):** Dùng nhãn lớp $y$ để tính **Entropy / Information Gain** (ID3) hoặc **chỉ số Gini** (CART) nhằm chọn câu hỏi phân nhánh làm các nút con thuần khiết nhất.
* **Hồi quy (Regression Tree):** Dùng giá trị đích số thực $y$ để tính **mức giảm phương sai (Reduction in Variance / SSE)** và dự đoán trung bình cộng của $y$ tại nút lá.
Vì mọi bước chọn nhánh chia đều bắt buộc phải nhìn vào cột nhãn $y$ nên Cây quyết định chắc chắn là học có giám sát.

### 2. Giải phẫu chi tiết các phương án SAI
* **A. K-means (Sai):** Học không giám sát — Phân cụm dựa trên khoảng cách Euclid tới tâm cụm.
* **B. PCA — Principal Component Analysis (Sai):** Học không giám sát — Giảm chiều dữ liệu bằng cách tìm các hướng có phương sai lớn nhất của $X$ (không hề dùng nhãn $y$).
* **D. DBSCAN (Sai):** Học không giám sát — Phân cụm dựa trên mật độ điểm trong bán kính $\varepsilon$ và ngưỡng `minPts`, tự động phát hiện điểm nhiễu.

---

## Câu 1.13

> **Đề bài:** Học bán giám sát phù hợp nhất khi:
> - A. Tất cả dữ liệu đã có nhãn đầy đủ.
> - **B. Chỉ một phần nhỏ dữ liệu có nhãn, phần lớn không nhãn.**
> - C. Hoàn toàn không có dữ liệu có nhãn.
> - D. Máy học bằng cách thử và sai với môi trường.

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
**Học bán giám sát (Semi-supervised Learning)** nằm ở giữa Học có giám sát và Học không giám sát. Trong thực tế, việc thu thập dữ liệu thô ($X$) thường rất rẻ và nhanh (hàng triệu bức ảnh X-quang, hàng triệu văn bản web), nhưng việc **thuê chuyên gia gán nhãn ($y$)** lại cực kỳ đắt đỏ và tốn thời gian.
* **Bối cảnh phù hợp:** Có một tập nhỏ dữ liệu đã gán nhãn $\mathcal{D}_L = \{(x_i, y_i)\}$ (ví dụ $100$ ảnh đã được bác sĩ chẩn đoán) kết hợp với một kho khổng lồ dữ liệu chưa gán nhãn $\mathcal{D}_U = \{x_j\}$ (ví dụ $10.000$ ảnh thô).
* **Cách hoạt động:** Dùng phần có nhãn để định hướng ranh giới lớp, đồng thời tận dụng cấu trúc phân bố/cụm tự nhiên của phần chưa có nhãn (ví dụ kỹ thuật tự gán nhãn giả — *pseudo-labeling*) để tinh chỉnh ranh giới phân loại sắc nét hơn.
* **Lưu ý giới hạn:** Nếu các cụm tự nhiên trong $X$ không khớp với ranh giới lớp thật, việc gán nhãn giả sai có thể làm mô hình tệ đi.

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Tất cả dữ liệu đã có nhãn đầy đủ (Sai):** Khi đã có đủ nhãn cho $100\%$ mẫu, ta dùng thẳng **Học có giám sát** đầy đủ.
* **C. Hoàn toàn không có dữ liệu có nhãn (Sai):** Khi không có bất kỳ nhãn nào, ta phải dùng **Học không giám sát**.
* **D. Máy học bằng cách thử và sai với môi trường (Sai):** Đây là định nghĩa của **Học tăng cường (Reinforcement Learning)** — học chính sách hành động qua phần thưởng/phạt tích lũy (ví dụ: chơi cờ vây AlphaGo, điều khiển robot).

---

## Câu 1.14

> **Đề bài:** Tích vô hướng của hai vector càng lớn khi chúng:
> - A. Càng khác hướng.
> - B. Vuông góc.
> - **C. Càng cùng hướng và có độ lớn lớn.**
> - D. Một trong hai là vector không.

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)
Cho hai vector cùng số chiều $x, z \in \mathbb{R}^d$. **Tích vô hướng (Dot product / Inner product)** có hai cách viết tương đương — đại số và hình học:

$$x^T z = \sum_{j=1}^d x_j z_j = \|x\|_2 \, \|z\|_2 \, \cos\theta$$

Trong đó $\theta \in [0^\circ, 180^\circ]$ là góc hợp bởi hai mũi tên $x$ và $z$. Nhìn vào vế phải $\|x\|_2 \|z\|_2 \cos\theta$, ta thấy tích vô hướng phụ thuộc đồng thời vào **hai yếu tố**:
1. **Hướng ($\cos\theta$):** Khi hai vector càng cùng hướng ($\theta \to 0^\circ$), $\cos\theta$ tiến tới giá trị cực đại là $+1$.
2. **Độ dài ($\|x\|_2$ và $\|z\|_2$):** Độ dài hai vector càng lớn thì tích $\|x\|_2 \|z\|_2$ càng lớn.

$\Rightarrow$ Do đó, tích vô hướng nhận giá trị dương càng lớn khi hai vector **càng cùng hướng VÀ có độ lớn càng lớn**.

**Ứng dụng trong Học máy:** Tích vô hướng là phép tính lõi của Hồi quy tuyến tính ($w^T x + b$), Perceptron, SVM, Mạng nơ-ron và đo độ tương đồng góc Cosine ($\cos\theta = \frac{x^T z}{\|x\|_2 \|z\|_2}$).

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Càng khác hướng (Sai):** Khi góc $\theta$ mở rộng tiến về $180^\circ$ (ngược hướng), $\cos\theta$ giảm dần từ $+1$ xuống $-1$, khiến tích vô hướng giảm xuống âm.
* **B. Vuông góc (Sai):** Khi hai vector vuông góc ($\theta = 90^\circ$), $\cos 90^\circ = 0 \Rightarrow x^T z = 0$. *(Ví dụ:* $x = (3, 4)^T$ *và* $z = (4, -3)^T$ *có* $x^T z = 3(4) + 4(-3) = 0$*).*
* **D. Một trong hai là vector không (Sai):** Nếu $x = 0$ hoặc $z = 0$ thì $\|x\|_2 = 0$ (hoặc $\|z\|_2 = 0$), dẫn tới $x^T z = 0$.

---

## Câu 1.15

> **Đề bài:** Chuẩn $L_2$ của một vector dùng để đo:
> - A. Tổng các phần tử của vector.
> - **B. Độ dài Euclid của vector.**
> - C. Phần tử lớn nhất.
> - D. Số phần tử khác 0.

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
**Chuẩn $L_2$ (hay Chuẩn Euclid — Euclidean norm)** của vector $x = [x_1, x_2, \dots, x_d]^T \in \mathbb{R}^d$ được định nghĩa là căn bậc hai của tổng bình phương các tọa độ (mở rộng định lý Pythagore sang $d$ chiều):

$$\|x\|_2 = \sqrt{x^T x} = \sqrt{x_1^2 + x_2^2 + \dots + x_d^2}$$

* **Ý nghĩa hình học:** Đo **độ dài thẳng (độ dài Euclid)** của mũi tên nối từ gốc tọa độ $0$ tới điểm $x$. Từ chuẩn $L_2$ ta suy ra khoảng cách Euclid giữa hai mẫu $x$ và $z$ là $\|x - z\|_2$.
* **Ví dụ tính tay:** Cho $x = (3, -4)^T$. Ta bình phương từng tọa độ trước khi cộng: $\|x\|_2 = \sqrt{3^2 + (-4)^2} = \sqrt{9 + 16} = \sqrt{25} = 5$.
* **Vai trò trong Học máy:** Xuất hiện trong hàm mất mát MSE ($\|Xw - y\|_2^2$), phạt điều chuẩn Ridge ($\lambda \|w\|_2^2$), độ rộng lề SVM ($2 / \|w\|_2$), và khoảng cách K-means / DBSCAN.

### 2. Giải phẫu chi tiết các phương án SAI (Các loại chuẩn khác hay hỏi thi!)
* **A. Tổng các phần tử của vector (Sai):** Tổng thô $\sum x_j$ có thể bị âm dương triệt tiêu thành $0$ dù vector khác $0$ (ví dụ $(2, -2)^T$ có tổng bằng $0$ nhưng độ dài là $\sqrt{8}$). Nếu lấy tổng **trị tuyệt đối** $\sum |x_j|$ thì đó là **Chuẩn $L_1$** (dùng trong LASSO).
* **C. Phần tử lớn nhất (Sai):** Nếu lấy trị tuyệt đối lớn nhất $\max_j |x_j|$ thì đó là **Chuẩn $L_\infty$ (Chuẩn vô cùng / Max norm)**.
* **D. Số phần tử khác 0 (Sai):** Đếm số tọa độ khác $0$ gọi là **giả chuẩn $L_0$** ($\|x\|_0$), dùng để đo độ thưa (sparsity) của vector.

---

## Câu 1.16

> **Đề bài:** Trong bài toán lọc spam, ký hiệu $P(\text{“mua”} \mid \text{Spam})$ biểu thị:
> - A. Xác suất một email là spam.
> - B. Xác suất từ “mua” xuất hiện trong bất kỳ email nào.
> - **C. Xác suất từ “mua” xuất hiện với điều kiện email đó là spam.**
> - D. Xác suất email là spam khi thấy từ “mua”.

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)
Trong ký hiệu xác suất có điều kiện $P(A \mid B)$:
* Dấu gạch đứng `|` đọc là **"với điều kiện đã biết..."** (given).
* **Quy tắc vàng không bao giờ đọc ngược:** Luôn đọc **vế bên phải dấu `|` trước** (đó là giả thiết đã biết chắc chắn), rồi mới đọc **vế bên trái** (đó là sự kiện đang hỏi xác suất).

Áp dụng vào $P(\text{“mua”} \mid \text{Spam})$:
* Vế phải (`Spam`): Ta **đã biết chắc chắn** email này nằm trong nhóm thư rác.
* Vế trái (`“mua”`): Ta hỏi xác suất xuất hiện của từ “mua” trong nhóm thư rác đó.
* Trong Định lý Bayes và Naive Bayes, đại lượng này chính là **Hợp lý (Likelihood)**, được ước lượng bằng cách đếm tần suất từ “mua” trong tập các email Spam lúc huấn luyện.

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Xác suất một email là spam (Sai):** Ký hiệu đúng là $P(\text{Spam})$ — đây là **xác suất tiên nghiệm (Prior)**.
* **B. Xác suất từ “mua” xuất hiện trong bất kỳ email nào (Sai):** Ký hiệu đúng là $P(\text{“mua”})$ — đây là **xác suất biên (Marginal probability / Evidence)**.
* **D. Xác suất email là spam khi thấy từ “mua” (Sai):** Đây là chiều điều kiện **ngược lại**, ký hiệu đúng phải là $P(\text{Spam} \mid \text{“mua”})$ — đây là **xác suất hậu nghiệm (Posterior)** cần tính bằng Định lý Bayes!

---

## Câu 1.17

> **Đề bài:** Ứng dụng nào sau đây không điển hình cho học máy?
> - A. Nhận dạng khuôn mặt trong ảnh.
> - B. Dịch tự động văn bản.
> - **C. Biên dịch tài liệu bằng cách tra từ điển thủ công.**
> - D. Phát hiện giao dịch gian lận.

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)
Học máy chỉ thực sự cần thiết và phát huy sức mạnh khi bài toán **quá phức tạp để con người viết hết luật cứng**, hoặc quy luật thay đổi liên tục theo thời gian, buộc máy tính phải tự rút ra mẫu hình (patterns) từ dữ liệu lớn.

**Biên dịch tài liệu bằng cách tra từ điển thủ công** hoàn toàn do con người thực hiện theo quy tắc tra cứu có sẵn (1-1), không có mô hình toán học nào được huấn luyện từ dữ liệu và không có quá trình máy tự cải thiện hiệu năng $P$ nhờ kinh nghiệm $E$ $\Rightarrow$ không phải ứng dụng của Học máy.

### 2. Giải phẫu chi tiết các phương án SAI (3 ứng dụng kinh điển của Học máy)
* **A. Nhận dạng khuôn mặt trong ảnh (Đúng là ML):** Ảnh khuôn mặt có hàng chục nghìn pixel biến đổi theo ánh sáng, góc nghiêng, biểu cảm — không thể viết lệnh `if-else` thủ công; máy phải học đặc trưng (như Eigenfaces/PCA hoặc mạng CNN) từ kho ảnh mẫu.
* **B. Dịch tự động văn bản (Đúng là ML):** Ngôn ngữ tự nhiên giàu ngữ cảnh và ẩn dụ; các hệ thống dịch máy hiện đại (Neural Machine Translation / Transformer) học từ hàng triệu cặp câu song ngữ.
* **D. Phát hiện giao dịch gian lận (Đúng là ML):** Thủ đoạn gian lận thẻ tín dụng biến hóa liên tục; hệ thống dùng Học có giám sát (Phân loại) hoặc Phát hiện bất thường để học từ lịch sử giao dịch đã xác minh.

---

## Câu 1.18

> **Đề bài:** Nếu tốc độ học $\eta$ quá lớn, điều gì thường xảy ra với hạ gradient?
> - A. Hàm mất mát giảm đều và ổn định.
> - **B. Hàm mất mát dao động mạnh hoặc phân kỳ.**
> - C. Mô hình tự điều chỉnh $\eta$.
> - D. Mô hình chuyển sang trạng thái underfitting.

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
Trong Gradient Descent, bước cập nhật là $w_{t+1} = w_t - \eta \nabla L(w_t)$. Công thức này dựa trên xấp xỉ tuyến tính cục bộ (khai triển Taylor bậc nhất), vốn chỉ đảm bảo làm giảm hàm mất mát khi bước nhảy $\eta$ đủ nhỏ.

**Chứng minh trực quan bằng ví dụ tính tay:**
Xét hàm parabol đơn giản $f(x) = x^2$ (đáy cực tiểu duy nhất tại $x^* = 0$), có đạo hàm $f'(x) = 2x$. Bước lặp Gradient Descent là:
$$x_{t+1} = x_t - \eta (2x_t) = (1 - 2\eta) x_t$$
Xuất phát từ $x_0 = 2$:
* Nếu chọn **$\eta = 0{,}8$** (hơi lớn, $0{,}5 < \eta < 1$): $x_1 = -1{,}2 \to x_2 = +0{,}72 \to x_3 = -0{,}432$ (**dao động zíc-zắc** qua lại hai bờ đáy).
* Nếu chọn **$\eta = 1{,}5$** (quá lớn, $\eta > 1$): $x_1 = -4 \to x_2 = +8 \to x_3 = -16 \dots$ giá trị $f(x_t) = x_t^2$ bùng nổ $4 \to 16 \to 64 \to 256 \to +\infty$ (**phân kỳ hoàn toàn!**).

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Hàm mất mát giảm đều và ổn định (Sai):** Chỉ xảy ra khi chọn tốc độ học $\eta$ dương và **đủ nhỏ hợp lý** trên hàm trơn.
* **C. Mô hình tự điều chỉnh $\eta$ (Sai):** Trong thuật toán Gradient Descent cơ bản, $\eta$ là hằng số cố định do người dùng đặt trước (muốn tự điều chỉnh phải dùng các thuật toán tối ưu nâng cao như AdaGrad, RMSProp, Adam hoặc dùng lịch giảm tốc độ học *learning rate schedule*).
* **D. Mô hình chuyển sang trạng thái underfitting (Sai):** Underfitting là lỗi do *kiến trúc mô hình quá đơn giản*, còn $\eta$ quá lớn là lỗi *mất ổn định của quá trình tối ưu hóa*.

---

## Câu 1.19

> **Đề bài:** Mục tiêu chính của giảm chiều dữ liệu là:
> - A. Tăng số lượng đặc trưng.
> - **B. Giảm số chiều nhưng vẫn giữ được thông tin quan trọng, giảm nhiễu.**
> - C. Gom dữ liệu thành các cụm.
> - D. Chuyển bài toán hồi quy thành phân loại.

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
**Giảm chiều dữ liệu (Dimensionality Reduction)** — tiêu biểu là thuật toán **PCA** (Chương 6) — biến đổi dữ liệu từ không gian gốc có rất nhiều đặc trưng $D$ chiều (ví dụ ảnh khuôn mặt $116 \times 98 = 11.368$ pixel) xuống một không gian mới gọn hơn chỉ có $K$ chiều ($K \ll D$, ví dụ $K = 100$).

**Bốn lợi ích cốt lõi của giảm chiều dữ liệu:**
1. **Giữ lại thông tin quan trọng nhất:** Loại bỏ các chiều dư thừa, trùng lặp hoặc tương quan mạnh nhau (trong PCA là giữ lại các trục có tổng phương sai lớn nhất).
2. **Giảm nhiễu (Denoising):** Các chiều có phương sai cực nhỏ thường chứa nhiễu đo đạc; bỏ chúng đi giúp mô hình phía sau tổng quát hóa tốt hơn.
3. **Tiết kiệm bộ nhớ và tăng tốc huấn luyện:** Giảm mạnh chi phí tính toán và tránh "lời nguyền số chiều" (*Curse of Dimensionality*).
4. **Trực quan hóa dữ liệu:** Nén dữ liệu nhiều chiều xuống 2D hoặc 3D để con người quan sát được bằng mắt.

*(Lưu ý khi thi vấn đáp: Giảm chiều không giám sát như PCA không nhìn nhãn $y$, nên đôi khi có thể vô tình bỏ mất một chiều biến thiên nhỏ nhưng lại chứa tín hiệu phân lớp quan trọng!)*

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Tăng số lượng đặc trưng (Sai):** Đây là chiều biến đổi ngược lại (ví dụ tạo thêm đặc trưng đa thức $x^2, x^3$ trong Polynomial Regression).
* **C. Gom dữ liệu thành các cụm (Sai):** Đây là mục tiêu của bài toán **Phân cụm (Clustering)** (như K-means, DBSCAN), gán nhãn nhóm chứ không nhất thiết giảm số tọa độ của mẫu.
* **D. Chuyển bài toán hồi quy thành phân loại (Sai):** Giảm chiều chỉ biến đổi ma trận đầu vào $X$, không thay đổi bản chất biến mục tiêu $y$.

---

## Câu 1.20

> **Đề bài:** Phát biểu nào đúng về Naive Bayes?
> - A. Nó giả định các đặc trưng phụ thuộc lẫn nhau.
> - B. Nó không thể dùng cho dữ liệu văn bản.
> - **C. Nó dựa trên Định lý Bayes và giả định các đặc trưng độc lập có điều kiện với lớp.**
> - D. Nó là thuật toán học không giám sát.

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)
**Naive Bayes** là một bộ phân loại xác suất thuộc nhóm **Học có giám sát**, xây dựng trực tiếp từ **Định lý Bayes**.

Tại sao lại có chữ **“Naive” (Ngây thơ)** trong tên gọi?
Khi mẫu $x = (x_1, x_2, \dots, x_d)$ có hàng trăm đặc trưng (ví dụ hàng trăm từ trong một email), việc ước lượng xác suất đồng thời $P(x_1, x_2, \dots, x_d \mid c)$ là bất khả thi vì số tổ hợp bùng nổ theo hàm mũ. Naive Bayes đưa ra **giả định "ngây thơ"**: *khi đã biết nhãn lớp $c$, các đặc trưng $x_1, \dots, x_d$ xuất hiện **độc lập có điều kiện** với nhau*. Nhờ đó, xác suất đồng thời tách gọn thành tích các xác suất thành phần:

$$P(x_1, x_2, \dots, x_d \mid c) = \prod_{j=1}^d P(x_j \mid c)$$

Từ đó, quy tắc dự đoán lớp $\hat{c}$ của Naive Bayes là:
$$\hat{c} = \arg\max_c \, P(c) \prod_{j=1}^d P(x_j \mid c) \iff \hat{c} = \arg\max_c \left[ \log P(c) + \sum_{j=1}^d \log P(x_j \mid c) \right]$$

*(Lấy $\log$ để đổi phép nhân thành phép cộng, tránh lỗi tràn số dưới — underflow — khi nhân hàng trăm xác suất nhỏ trên máy tính, đồng thời kết hợp làm mượt Laplace để tránh nhân với số $0$).*

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Nó giả định các đặc trưng phụ thuộc lẫn nhau (Sai):** Ngược hoàn toàn với giả định cốt lõi của Naive Bayes (giả định **độc lập có điều kiện** khi biết lớp $c$).
* **B. Nó không thể dùng cho dữ liệu văn bản (Sai):** Trái lại, phân loại văn bản (lọc email Spam, phân loại tin tức, phân tích cảm xúc) là **ứng dụng kinh điển và thành công nhất** của Multinomial Naive Bayes!
* **D. Nó là thuật toán học không giám sát (Sai):** Naive Bayes là thuật toán **Học có giám sát**, vì lúc huấn luyện nó cần nhãn lớp $y_i$ để đếm tỷ lệ tiên nghiệm $P(c)$ và xác suất đặc trưng theo từng lớp $P(x_j \mid c)$.

### 3. Câu hỏi xoáy khi thi vấn đáp
* *Hỏi:* Ngoài đời thực, các từ trong câu (ví dụ "trúng" và "thưởng") rõ ràng có phụ thuộc nhau, vậy tại sao giả định "độc lập có điều kiện" của Naive Bayes sai mà thuật toán vẫn lọc thư rác rất tốt?
* *Trả lời chốt:* Vì mục tiêu phân loại chỉ cần **thứ tự xếp hạng lớp nào có điểm cao nhất** ($\arg\max_c$) chứ không cần con số xác suất hậu nghiệm phải chính xác tuyệt đối. Dù giả định bị vi phạm làm xác suất hơi lệch, lớp đúng thường vẫn giữ nguyên vị trí dẫn đầu, trong khi mô hình lại cực nhanh, ít tham số và ít bị quá khớp.