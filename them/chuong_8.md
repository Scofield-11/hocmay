# Cẩm nang Trắc nghiệm & Vấn đáp Siêu Chi tiết — Chương 8: Học kết hợp (Ensemble Learning)

> **Cách xem đẹp nhất trong VS Code:** Mở tệp này và nhấn `Ctrl + Shift + V` (Windows/Linux) hoặc `Cmd + Shift + V` (macOS) để bật chế độ **Markdown Preview** hiển thị sắc nét toàn bộ công thức toán LaTeX và bảng biểu.
>
> **Phạm vi:** Toàn bộ **20 câu trắc nghiệm Chương 8 (BT 8.1 – BT 8.20)** theo *Bài tập Học máy v6* (ĐH Thủy Lợi), khớp chính xác khóa đáp án trang 41. Mỗi câu đều gồm: **Lý thuyết chuyên sâu đáp án đúng**, **Giải phẫu chi tiết từng phương án sai**, **Ví dụ tính tay / Minh họa đời thường**, và **Câu hỏi xoáy thi vấn đáp**.

---

## Bảng tra nhanh Đáp án Chương 8 (20 câu)

| Câu | Đáp án | Chủ đề cốt lõi | Câu | Đáp án | Chủ đề cốt lõi |
| :---: | :---: | :--- | :---: | :---: | :--- |
| **8.1** | **B** | Ý tưởng Ensemble: kết hợp nhiều mô hình con | **8.11** | **B** | AdaBoost cập nhật **trọng số mẫu huấn luyện** |
| **8.2** | **B** | Bootstrapping: lấy mẫu **có hoàn lại** cùng kích thước $n$ | **8.12** | **B** | $\epsilon_t = 0{,}1 \implies \alpha_t = \frac{1}{2}\ln 9 \approx 1{,}1$ |
| **8.3** | **C** | Xác suất vắng mặt khỏi bootstrap: $e^{-1} \approx 0{,}368$ | **8.13** | **B** | Điều kiện thêm weak learner AdaBoost: $\epsilon_t < 0{,}5$ |
| **8.4** | **C** | Bagging: huấn luyện **độc lập** trên các mẫu bootstrap | **8.14** | **B** | Gradient Boosting tối ưu loss bằng cách **khớp phần dư** |
| **8.5** | **B** | Bagging giảm mạnh nhất **phương sai (variance)** | **8.15** | **C** | Squared loss $\implies$ cây mới khớp phần dư $y - F_{m-1}(x)$ |
| **8.6** | **B** | Random Forest chọn ngẫu nhiên biến để **giảm tương quan** | **8.16** | **B** | Rừng ít overfit hơn cây lẻ nhờ trung bình hóa & ngẫu nhiên hóa |
| **8.7** | **B** | Số đặc trưng mặc định mỗi nút RF phân loại: $\sqrt{p}$ | **8.17** | **C** | XGBoost là cải tiến của họ **Gradient Boosting** |
| **8.8** | **C** | OOB: đánh giá mẫu bằng các cây **không chứa mẫu đó** | **8.18** | **B** | Lỗi OOB có thể thay thế tập **validation/test nội bộ** |
| **8.9** | **B** | Bagging hồi quy gộp bằng **trung bình** các dự đoán | **8.19** | **C** | Tăng số cây RF $\implies$ lỗi tổng quát giảm rồi **bão hòa** |
| **8.10** | **C** | Boosting: huấn luyện **tuần tự**, mô hình sau sửa lỗi trước | **8.20** | **C** | Base learner bias thấp, variance cao $\implies$ Bagging **giảm variance, giữ bias** |

---

## Câu 8.1

> **Đề bài:** Ý tưởng chính của học kết hợp là gì?
> * A. Dùng một mô hình phức tạp duy nhất.
> * **B. Kết hợp nhiều mô hình con để đạt hiệu quả cao hơn.**
> * C. Tăng số đặc trưng để cải thiện dự đoán.
> * D. Giảm số mẫu huấn luyện để tránh overfitting.

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
**Học kết hợp (Ensemble Learning)** dựa trên nguyên lý **"Trí tuệ đám đông" (Wisdom of the Crowd)**: thay vì đặt toàn bộ niềm tin vào một mô hình đơn lẻ (vốn dễ mắc sai số ngẫu nhiên hoặc bỏ sót quy luật), ta huấn luyện **nhiều mô hình con** (gọi là *base learners* hoặc *weak learners*) rồi phối hợp đầu ra của chúng lại thành một dự đoán chung mạnh mẽ và ổn định hơn.

Ba gia tộc lớn của Học kết hợp:
1. **Bagging (Bootstrap Aggregating):** Huấn luyện nhiều mô hình **song song, độc lập** trên các túi bootstrap khác nhau rồi lấy trung bình / bỏ phiếu $\to$ giảm **Variance** (tiêu biểu: *Random Forest*).
2. **Boosting:** Huấn luyện các mô hình **tuần tự nối tiếp**, mô hình sau tập trung sửa sai cho tổ hợp các mô hình trước $\to$ giảm **Bias** (tiêu biểu: *AdaBoost, Gradient Boosting, XGBoost*).
3. **Stacking:** Huấn luyện nhiều họ mô hình khác nhau ở tầng dưới rồi dùng một mô hình tầng trên (*meta-model*) học cách phối hợp các dự đoán ngoài fold (*out-of-fold*).

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Dùng một mô hình phức tạp duy nhất (Sai):** Đây là cách làm truyền thống (single estimator), đối lập hoàn toàn với triết lý phối hợp nhiều mô hình của Ensemble.
* **C. Tăng số đặc trưng để cải thiện dự đoán (Sai):** Là kỹ thuật tạo đặc trưng (*Feature Engineering*), không phải định nghĩa của Ensemble.
* **D. Giảm số mẫu huấn luyện để tránh overfitting (Sai):** Cắt bớt dữ liệu huấn luyện thực chất còn làm *tăng* nguy cơ overfitting và giảm chất lượng mô hình.

---

## Câu 8.2

> **Đề bài:** Bootstrapping là kỹ thuật:
> * A. Lấy mẫu ngẫu nhiên không hoàn lại.
> * **B. Lấy mẫu ngẫu nhiên có hoàn lại cùng kích thước với mẫu gốc.**
> * C. Tăng cường dữ liệu bằng nhiễu.
> * D. Chuẩn hóa dữ liệu.

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
**Bootstrapping** (do nhà thống kê Bradley Efron đề xuất năm 1979) là kỹ thuật tái lấy mẫu (*resampling*) từ tập dữ liệu gốc gồm $n$ quan sát $\{x_1, x_2, \dots, x_n\}$:
* Ta rút ngẫu nhiên $1$ mẫu từ tập gốc, ghi nhận nó vào túi bootstrap, rồi **thả trả mẫu đó quay lại tập gốc (có hoàn lại — with replacement)**.
* Lặp lại thao tác rút đó đúng **$n$ lần độc lập** để thu được một mẫu bootstrap mới có **kích thước bằng đúng $n$** (cùng kích thước với mẫu gốc).
* **Hệ quả quan trọng:** Trong một mẫu bootstrap kích thước $n$, có những quan sát gốc xuất hiện lặp lại $2, 3$ lần, và ngược lại có một phần quan sát gốc **không xuất hiện lần nào** (gọi là mẫu *Out-of-Bag*).

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Lấy mẫu ngẫu nhiên không hoàn lại (Sai):** Nếu rút đủ $n$ lần mà *không hoàn lại* từ $n$ mẫu gốc, bạn chỉ thu được đúng **một phép xáo trộn (hoán vị)** của chính tập dữ liệu ban đầu — mọi túi đều chứa y hệt nhau $100\%$ dữ liệu!
* **C. Tăng cường dữ liệu bằng nhiễu (Sai):** Đây là kỹ thuật *Data Augmentation* (như xoay ảnh, thêm nhiễu Gaussian), không phải Bootstrapping.
* **D. Chuẩn hóa dữ liệu (Sai):** Là bước tiền xử lý thang đo (`StandardScaler` / `MinMaxScaler`).

---

## Câu 8.3

> **Đề bài:** Xác suất một quan sát không xuất hiện trong một mẫu bootstrap (kích thước $n$) xấp xỉ:
> * A. $0{,}5$
> * B. $0{,}632$
> * **C.** $0{,}368$
> * D. $0{,}1$

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)
Xét một quan sát cụ thể $x_i$ trong tập gốc gồm $n$ mẫu:
* Ở **1 lượt rút**, xác suất rút trúng $x_i$ là $\frac{1}{n}$, nên xác suất **bốc trượt (không rút trúng)** $x_i$ là $1 - \frac{1}{n}$.
* Vì $n$ lượt rút là **độc lập và có hoàn lại**, xác suất bốc trượt $x_i$ trong **cả $n$ lượt liên tiếp** là:
  $$P(x_i \notin B) = \left(1 - \frac{1}{n}\right)^n$$
* Khi $n$ lớn ($n \to \infty$), theo giới hạn giải tích kinh điển:
  $$\lim_{n \to \infty} \left(1 - \frac{1}{n}\right)^n = e^{-1} = \frac{1}{e} \approx \mathbf{0{,}367879 \approx 0{,}368\ (36{,}8\%)}$$

**Hệ quả đi kèm:** Tỷ lệ kỳ vọng các mẫu gốc phân biệt **có xuất hiện** (ít nhất 1 lần) trong túi bootstrap là $1 - e^{-1} \approx 0{,}632$ ($63{,}2\%$). Phần $36{,}8\%$ bị bỏ lại ngoài túi chính là nguồn dữ liệu miễn phí cho **đánh giá Out-of-Bag (OOB)**!

* **Ví dụ khi $n$ nhỏ (cẩn thận khi làm bài tính tay!):** Với $n = 4$, xác suất vắng mặt chính xác là $\left(1 - \frac{1}{4}\right)^4 = \left(\frac{3}{4}\right)^4 = \frac{81}{256} \approx 0{,}3164$ (chỉ khi $n$ lớn mới dùng xấp xỉ $0{,}368$).

### 2. Giải phẫu chi tiết các phương án SAI
* **B.** $0{,}632$ **(Sai — BẪY ĐỌC NHẦM ĐỀ):** $0{,}632$ là xác suất một quan sát **CÓ xuất hiện** ít nhất 1 lần trong mẫu bootstrap, còn đề đang hỏi xác suất **KHÔNG xuất hiện**!
* **A ($0{,}5$) & D ($0{,}1$) (Sai):** Không khớp công thức giới hạn $e^{-1}$.

---

## Câu 8.4

> **Đề bài:** Trong bagging, các mô hình con được huấn luyện:
> * A. Tuần tự, mỗi mô hình dựa vào lỗi mô hình trước.
> * B. Độc lập trên cùng một tập dữ liệu.
> * **C. Độc lập trên các mẫu bootstrap khác nhau.**
> * D. Đồng thời chia sẻ trọng số.

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)
**Bagging** là từ ghép của **B**ootstrap **Agg**regating:
1. Từ tập huấn luyện gốc, tạo ra $B$ mẫu bootstrap khác nhau $D_1, D_2, \dots, D_B$ bằng cách lấy mẫu có hoàn lại.
2. Huấn luyện $B$ mô hình con $h_1, h_2, \dots, h_B$ **hoàn toàn độc lập với nhau** trên từng mẫu bootstrap tương ứng.
3. Nhờ tính độc lập này, $B$ mô hình trong Bagging có thể được **huấn luyện song song (parallel)** trên nhiều lõi CPU cùng lúc, rất nhanh!

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Tuần tự, mỗi mô hình dựa vào lỗi mô hình trước (Sai):** Đây là định nghĩa chính xác của **Boosting** (như AdaBoost, Gradient Boosting), hoàn toàn ngược với Bagging.
* **B. Độc lập trên cùng một tập dữ liệu (Sai):** Nếu huấn luyện các cây quyết định tất định trên đúng *cùng một tập dữ liệu* y hệt nhau, cả $B$ cây sẽ giống nhau như đúc (hệ số tương quan $\rho = 1$), lấy trung bình chẳng cải thiện được gì!
* **D. Đồng thời chia sẻ trọng số (Sai):** Mỗi mô hình con trong Bagging có bộ tham số/cấu trúc cây riêng biệt, không chia sẻ trọng số.

---

## Câu 8.5

> **Đề bài:** Bagging giúp giảm loại sai số nào hiệu quả nhất?
> * A. Độ lệch (bias)
> * **B. Phương sai (variance)**
> * C. Nhiễu không thể giảm
> * D. Cả bias và variance như nhau

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
Trong phân tích **Đánh đổi Bias–Variance**, sai số kỳ vọng của mô hình tách thành 3 thành phần: $\text{Error} = \text{Bias}^2 + \text{Variance} + \text{Irreducible Noise}$.

Giả sử ta có $B$ mô hình con cùng phương sai $\sigma^2$ và hệ số tương quan từng cặp giữa dự đoán của chúng là $\rho \in [0, 1]$. Khi lấy trung bình $\bar{f} = \frac{1}{B}\sum_{t=1}^B h_t(x)$, toán học chứng minh được:

$$\mathrm{Var}(\bar{f}) = \sigma^2 \left(\rho + \frac{1 - \rho}{B}\right)$$

* Khi tăng số lượng mô hình $B$ và giữ độ tương quan $\rho$ thấp, **phương sai (Variance) giảm mạnh** vì các dao động nhiễu ngẫu nhiên của từng mô hình con tự triệt tiêu nhau.
* Trong khi đó, **độ lệch (Bias)** của trung bình các mô hình gần như **giữ nguyên** bằng bias của từng mô hình đơn lẻ.
* Vì vậy, Bagging phát huy sức mạnh lớn nhất khi ghép với các mô hình con có **Bias thấp nhưng Variance cao** (tiêu biểu là **Cây quyết định sâu không cắt tỉa**!).

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Độ lệch (bias) (Sai):** Giảm Bias là thế mạnh chính của **Boosting** (ghép nối tiếp các mô hình yếu như decision stump).
* **C. Nhiễu không thể giảm (Sai):** *Irreducible noise* bắt nguồn từ bản thân quá trình sinh dữ liệu ngoài tự nhiên; không một thuật toán học máy nào xóa được nó.
* **D. Cả bias và variance như nhau (Sai):** Bagging tác động chủ yếu vào Variance, hầu như không giảm Bias.

---

## Câu 8.6

> **Đề bài:** Trong Random Forest, mục đích của việc chọn ngẫu nhiên tập con đặc trưng tại mỗi nút là gì?
> * A. Tăng độ chính xác của từng cây.
> * **B. Giảm tương quan giữa các cây.**
> * C. Giảm số lượng cây cần dùng.
> * D. Giúp mỗi cây nhanh hơn.

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
Nhìn lại công thức phương sai của Bagging: $\mathrm{Var}(\bar{f}) = \sigma^2 \left(\rho + \frac{1 - \rho}{B}\right)$. Khi $B \to \infty$, phương sai không thể giảm về $0$ mà bị chặn lại ở **sàn tương quan $\sigma^2 \rho$**!

* **Điểm yếu của Bagging cây thông thường:** Nếu bảng dữ liệu có 1–2 cột đặc trưng quá mạnh (ví dụ cột `Diện tích` trong bài toán giá nhà), thì dù bạn rút $500$ túi bootstrap khác nhau, cả $500$ cái cây đều chọn ngay cột `Diện tích` làm nút gốc $\implies$ cấu trúc các cây na ná giống nhau ($\rho$ cao), làm sàn phương sai $\sigma^2 \rho$ vẫn lớn.
* **Đột phá của Random Forest (Leo Breiman):** Tại **mỗi nút chia nhánh**, cây chỉ được phép xét một tập con ngẫu nhiên gồm $m < p$ đặc trưng ứng viên. Những lúc cột mạnh nhất không lọt vào rổ bốc thăm, cây buộc phải khai phá các cột khác $\implies$ các cây trong rừng trở nên đa dạng, **giảm mạnh hệ số tương quan $\rho$**, kéo phương sai toàn rừng xuống sâu hơn hẳn Bagging thường!

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Tăng độ chính xác của từng cây (Sai):** Ngược lại! Vì bị bịt mắt bớt đặc trưng ở mỗi nút, độ chính xác của *từng cây đơn lẻ* thậm chí có thể hơi yếu đi một chút, nhưng *tổng hợp cả khu rừng* lại mạnh hơn nhiều nhờ $\rho$ thấp.
* **C. Giảm số lượng cây cần dùng (Sai):** Số cây $T$ là siêu tham số riêng do người dùng chọn.
* **D. Giúp mỗi cây nhanh hơn (Sai):** Dù xét ít cột hơn có giúp tính toán nhanh hơn một chút như *lợi ích phụ*, nhưng **mục đích thống kê cốt lõi** của kỹ thuật này là **giảm tương quan $\rho$ giữa các cây**.

---

## Câu 8.7

> **Đề bài:** Giá trị mặc định của số đặc trưng xét tại mỗi nút cho bài toán phân loại trong Random Forest thường là:
> * A. $p$
> * **B.** $\sqrt{p}$
> * C. $\log_2 p$
> * D. $p/3$

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
Với bảng dữ liệu có tổng cộng $p$ đặc trưng đầu vào, quy tắc kinh nghiệm tiêu chuẩn của Leo Breiman (và là giá trị mặc định `max_features="sqrt"` trong `RandomForestClassifier` của `scikit-learn`) cho bài toán **Phân loại** là chọn ngẫu nhiên khoảng:

$$m \approx \sqrt{p} \quad \text{đặc trưng tại mỗi nút chia}$$

* **Ví dụ:** Tập dữ liệu có $p = 36$ đặc trưng $\implies$ tại mỗi nút chia, Random Forest bốc ngẫu nhiên $\sqrt{36} = 6$ đặc trưng ra so Gini/Entropy rồi chọn nhánh tốt nhất trong 6 cột đó. *(Lưu ý: mỗi nút chia đều bốc lại một tập $\sqrt{p}$ mới, không khóa cố định cho cả cây!)*

### 2. Giải phẫu chi tiết các phương án SAI
* **A.** $p$ **(Sai):** Xét tất cả $p$ đặc trưng tại mỗi nút thì không còn tính ngẫu nhiên theo cột nữa — thuật toán suy biến về **Bagging cây thông thường**.
* **C.** $\log_2 p$ **(Sai):** Là một tùy chọn thay thế (`max_features="log2"`), không phải quy tắc mặc định phổ biến nhất.
* **D.** $p/3$ **(Sai):** Là quy tắc kinh nghiệm cổ điển thường được khuyên dùng cho bài toán **Hồi quy (Regression)** trong Random Forest, không phải phân loại.

---

## Câu 8.8

> **Đề bài:** Out-of-bag (OOB) là gì?
> * A. Lỗi trên tập huấn luyện.
> * B. Tập dữ liệu không được dùng trong bootstrap.
> * **C. Phương pháp đánh giá mô hình dùng chính các mẫu không có trong mẫu bootstrap cho mỗi quan sát.**
> * D. Kỹ thuật chọn đặc trưng.

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)
Nhớ lại Câu 8.3: mỗi cây thứ $t$ trong Random Forest được huấn luyện trên túi bootstrap $B_t$, và bỏ sót khoảng $36{,}8\%$ mẫu gốc ngoài túi.
**Phương pháp đánh giá Out-of-Bag (OOB)** tận dụng ngay những mẫu bị bỏ sót này để chấm điểm khu rừng mà không cần cắt riêng tập Validation:
1. Với mỗi mẫu dữ liệu $x_i$ ($i = 1, \dots, n$), ta lọc ra **tập hội đồng cây sạch $\mathcal{T}_i = \{t : i \notin B_t\}$** — chỉ gồm đúng những cây **chưa từng nhìn thấy $x_i$** lúc huấn luyện (với rừng $T = 500$ cây khi $n$ lớn, mỗi mẫu có kỳ vọng $500 \times 0{,}368 \approx 184$ cây trong $\mathcal{T}_i$).
2. Cho các cây trong $\mathcal{T}_i$ bỏ phiếu (phân loại) hoặc lấy trung bình (hồi quy) để ra dự đoán $\hat{y}_i^{\mathrm{OOB}}$.
3. So sánh $\hat{y}_i^{\mathrm{OOB}}$ với nhãn thật $y_i$ trên toàn bộ $n$ mẫu để tính **OOB score / OOB error**.

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Lỗi trên tập huấn luyện (Sai):** Lỗi train có sự tham gia của các cây *đã học thuộc* chính mẫu đó (rò rỉ), hoàn toàn khác với OOB.
* **B. Tập dữ liệu không được dùng trong bootstrap (Sai — BẪY ĐỌC LƯỚT):** Câu B chỉ mới mô tả *tập mẫu ngoài túi của một lần bootstrap lẻ*, chưa mô tả đầy đủ cơ chế đánh giá OOB cho từng quan sát của toàn bộ khu rừng như câu C (khóa sách chọn C).
* **D. Kỹ thuật chọn đặc trưng (Sai):** OOB liên quan đến việc lấy mẫu *quan sát (hàng)*, không phải chọn đặc trưng (cột).

---

## Câu 8.9

> **Đề bài:** Trong bagging, dự đoán cuối cùng cho hồi quy là:
> * A. Trung vị các dự đoán thành phần.
> * **B. Trung bình các dự đoán thành phần.**
> * C. Biểu quyết đa số.
> * D. Dự đoán của cây đầu tiên.

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
Sau khi huấn luyện xong $B$ mô hình con $h_1, h_2, \dots, h_B$, Bagging tổng hợp (*aggregating*) kết quả dự đoán cho mẫu mới $x$ theo loại bài toán:
* **Bài toán Hồi quy (đầu ra số thực liên tục):** Lấy **trung bình cộng** tất cả $B$ dự đoán thành phần:
  $$\hat{y}(x) = \frac{1}{B}\sum_{t=1}^{B} h_t(x)$$
  *Ví dụ:* 3 cây hồi quy đoán giá nhà lần lượt là $8$, $10$, $12$ tỷ $\implies$ Bagging chốt $\frac{8 + 10 + 12}{3} = 10$ tỷ.
* **Bài toán Phân loại (đầu ra nhãn lớp):** Dùng **biểu quyết đa số (majority voting)** hoặc lấy trung bình xác suất dự đoán.

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Trung vị (Sai):** Chỉ là biến thể tổng hợp bền vững trước ngoại lai, không phải quy tắc chuẩn của Bagging hồi quy.
* **C. Biểu quyết đa số (Sai):** Dùng cho bài toán **Phân loại**, không dùng cho số thực liên tục.
* **D. Dự đoán của cây đầu tiên (Sai):** Bỏ phí hoàn toàn $B - 1$ mô hình còn lại.

---

## Câu 8.10

> **Đề bài:** Trong boosting, các mô hình con được huấn luyện:
> * A. Độc lập.
> * B. Song song.
> * **C. Tuần tự, mô hình sau tập trung sửa lỗi của mô hình trước.**
> * D. Trên cùng một mẫu bootstrap.

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)
**Boosting** hoạt động như một **đội chạy tiếp sức tuần tự**:
* Mô hình số $1$ ($h_1$) được huấn luyện trước.
* Mô hình số $2$ ($h_2$) nhìn vào những chỗ $h_1$ làm sai (trong AdaBoost là tăng trọng số các mẫu bị đoán sai; trong Gradient Boosting là học trực tiếp phần dư $y - F_1(x)$) để tập trung sửa chữa.
* Mô hình số $3$ tiếp tục sửa lỗi cho tổ hợp $(h_1 + h_2)$, cứ thế lặp lại qua $T$ vòng.
* **Chú ý bẫy vấn đáp:** Dự đoán cuối cùng của Boosting là **tổ hợp tích lũy có trọng số của TẤT CẢ các mô hình** (ví dụ $\operatorname{sign}\sum_{t=1}^T \alpha_t h_t(x)$), tuyệt đối không phải chỉ lấy riêng mô hình cuối cùng!

### 2. Giải phẫu chi tiết các phương án SAI
* **A (Độc lập) & B (Song song) (Sai):** Đây là đặc trưng của **Bagging / Random Forest**. Trong Boosting, cây thứ $t$ phụ thuộc trực tiếp vào kết quả của cây thứ $t - 1$ nên không thể huấn luyện song song độc lập được.
* **D. Trên cùng một mẫu bootstrap (Sai):** Boosting không định nghĩa bằng bootstrap (AdaBoost dùng toàn bộ dữ liệu kèm trọng số mẫu $D_i$).

---

## Câu 8.11

> **Đề bài:** AdaBoost cập nhật điều gì sau mỗi vòng lặp?
> * A. Nhãn của dữ liệu.
> * **B. Trọng số của các mẫu huấn luyện.**
> * C. Số đặc trưng.
> * D. Hàm mất mát.

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
Trong **AdaBoost (Adaptive Boosting)** với nhãn $y_i \in \{-1, +1\}$, mỗi mẫu huấn luyện $i$ được gắn một **trọng số chú ý $D_i$** (vòng $1$ khởi tạo đều $D_i = \frac{1}{N}$, tổng $\sum D_i = 1$). Sau mỗi vòng $t$:
1. Tính lỗi có trọng số của bộ phân loại yếu $h_t$: $\epsilon_t = \sum_{h_t(x_i) \ne y_i} D_i$.
2. Tính trọng số lá phiếu của cây $h_t$: $\alpha_t = \frac{1}{2}\ln\frac{1 - \epsilon_t}{\epsilon_t}$.
3. **Cập nhật trọng số từng mẫu huấn luyện** cho vòng $t + 1$:
   $$D_i^{(t+1)} = \frac{D_i^{(t)} \exp\big(-\alpha_t y_i h_t(x_i)\big)}{Z_t}$$
   * Nếu mẫu đoán **ĐÚNG** ($y_i h_t(x_i) = +1$): nhân với $e^{-\alpha_t} < 1$ $\to$ **giảm trọng số**.
   * Nếu mẫu đoán **SAI** ($y_i h_t(x_i) = -1$): nhân với $e^{+\alpha_t} > 1$ $\to$ **phóng to trọng số** để ép cây vòng sau phải tập trung sửa đúng mẫu khó này!
   * Chia cho hằng số chuẩn hóa $Z_t$ để tổng trọng số mới lại bằng $1$.

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Nhãn của dữ liệu (Sai):** Nhãn thật $y_i$ luôn cố định, không bao giờ bị sửa đổi.
* **C. Số đặc trưng (Sai):** Chiều dữ liệu đầu vào $X$ giữ nguyên.
* **D. Hàm mất mát (Sai):** AdaBoost chuẩn tối ưu cố định hàm mất mát mũ (*exponential loss*).

---

## Câu 8.12

> **Đề bài:** Công thức tính trọng số của weak learner thứ $t$ trong AdaBoost: $\alpha_t = \frac{1}{2}\ln\left(\frac{1 - \epsilon_t}{\epsilon_t}\right)$. Khi $\epsilon_t = 0{,}1$ thì $\alpha_t$ xấp xỉ:
> * A. $0{,}0$
> * **B.** $1{,}1$
> * C. $2{,}2$
> * D. $0{,}5$

**Đáp án đúng: B**

### 1. Lý thuyết & Tính tay từng bước
Thay $\epsilon_t = 0{,}1$ vào công thức:
1. Tính tỷ số trong dấu $\ln$: $\frac{1 - 0{,}1}{0{,}1} = \frac{0{,}9}{0{,}1} = 9$.
2. Tính logarit tự nhiên: $\ln(9) = \ln(3^2) = 2\ln(3) \approx 2 \times 1{,}0986 = 2{,}1972$.
3. Nhân với $\frac{1}{2}$:
   $$\alpha_t = \frac{1}{2}\ln(9) = \ln(3) \approx \mathbf{1{,}0986 \approx 1{,}1}$$

* **Ý nghĩa kèm theo:** Khi $\alpha_t = \ln 3$, mẫu bị đoán sai sẽ nhân với $e^{\ln 3} = 3$ và mẫu đoán đúng nhân với $e^{-\ln 3} = \frac{1}{3}$ $\implies$ tỷ lệ trọng số Sai/Đúng tăng vọt gấp **$9$ lần**!

### 2. Giải phẫu chi tiết các phương án SAI
* **A ($0{,}0$) (Sai):** $\alpha_t = 0$ chỉ xảy ra khi $\epsilon_t = 0{,}5$ (vì $\frac{1-0{,}5}{0{,}5} = 1 \implies \ln 1 = 0$).
* **C ($2{,}2$) (Sai — BẪY QUÊN NHÂN $\frac{1}{2}$):** $\ln(9) \approx 2{,}197 \approx 2{,}2$ — nếu quên hệ số $\frac{1}{2}$ phía trước sẽ khoanh nhầm ngay câu C!
* **D ($0{,}5$) (Sai):** Đây là ngưỡng lỗi đoán ngẫu nhiên, không phải giá trị $\alpha_t$.

---

## Câu 8.13

> **Đề bài:** Điều kiện để AdaBoost tiếp tục thêm weak learner?
> * A. $\epsilon_t > 0{,}5$
> * **B.** $\epsilon_t < 0{,}5$ **(tốt hơn đoán ngẫu nhiên).**
> * C. $\epsilon_t = 1$
> * D. Không phụ thuộc $\epsilon_t$.

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
Trong phân loại nhị phân, tung đồng xu đoán bừa đã đạt tỷ lệ sai $50\%$ ($\epsilon = 0{,}5$). Một bộ phân loại yếu (*weak learner* — thường là *decision stump*, cây quyết định độ sâu $1$) chỉ mang lại thông tin có ích và nhận được trọng số phiếu bầu **dương** ($\alpha_t > 0$) khi nó đoán **tốt hơn đoán ngẫu nhiên** theo phân bố trọng số hiện tại:

$$0 < \epsilon_t < 0{,}5 \iff \frac{1 - \epsilon_t}{\epsilon_t} > 1 \iff \alpha_t = \frac{1}{2}\ln\frac{1 - \epsilon_t}{\epsilon_t} > 0$$

*(Trường hợp biên $\epsilon_t = 0$: cây yếu đã phân loại đúng $100\%$ nên mẫu số bằng $0$, $\alpha_t \to +\infty$; khi cài đặt phải dừng sớm và lấy luôn cây hoàn hảo đó).*

### 2. Giải phẫu chi tiết các phương án SAI
* **A ($\epsilon_t > 0{,}5$) (Sai):** Khi $\epsilon_t > 0{,}5$, cây đoán tệ hơn tung đồng xu và cho $\alpha_t < 0$ (nếu đảo ngược dự đoán của nó thì lại thành lỗi $< 0{,}5$).
* **C ($\epsilon_t = 1$) (Sai):** Đoán sai toàn bộ $100\%$ mẫu.
* **D (Sai):** $\alpha_t$ phụ thuộc trực tiếp vào $\epsilon_t$.

---

## Câu 8.14

> **Đề bài:** Gradient Boosting khác AdaBoost cơ bản ở điểm nào?
> * A. Dùng bagging thay vì boosting.
> * **B. Tối ưu hóa trực tiếp hàm mất mát bằng cách khớp phần dư.**
> * C. Chỉ dùng cho hồi quy.
> * D. Không điều chỉnh trọng số.

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
Cả AdaBoost và Gradient Boosting đều thuộc họ **Boosting** (huấn luyện tuần tự), nhưng khác nhau hoàn toàn ở **cơ chế sửa lỗi**:
* **AdaBoost cơ bản:** Giữ nguyên nhãn $y_i$, chỉ **thay đổi trọng số $D_i$ của các mẫu** (phóng to mẫu bị đoán sai) và tối ưu cố định hàm mất mát mũ (*exponential loss*).
* **Gradient Boosting:** Tổng quát hơn nhiều — cho phép dùng **bất kỳ hàm mất mát khả vi $\ell(y_i, F_i)$ nào** (MSE, MAE, Huber cho hồi quy; Log-loss cho phân loại). Ở mỗi vòng $m$, thuật toán tính **âm đạo hàm của hàm mất mát theo dự đoán hiện tại** (gọi là *pseudo-residual* / phần dư giả):
  $$r_{im} = -\frac{\partial \ell(y_i, F_{m-1}(x_i))}{\partial F_{m-1}(x_i)}$$
  rồi huấn luyện một cây hồi quy mới $h_m(x)$ **khớp trực tiếp vào phần dư đó** và cộng tích lũy với tốc độ học $\nu$ (*shrinkage*): $F_m(x) = F_{m-1}(x) + \nu h_m(x)$.

### 2. Giải phẫu chi tiết các phương án SAI
* **A (Sai):** Gradient Boosting vẫn là **Boosting tuần tự**, không phải Bagging song song.
* **C (Sai — BẪY HAY GẶP):** Gradient Boosting giải được **cả Hồi quy lẫn Phân loại** (chỉ cần đổi hàm loss sang Binary/Categorical Cross-Entropy là giải mượt bài phân loại!).
* **D (Sai):** Cách diễn đạt mơ hồ, bỏ qua bản chất cốt lõi là hạ gradient trong không gian hàm.

---

## Câu 8.15

> **Đề bài:** Trong Gradient Boosting với squared loss, mỗi cây mới khớp với:
> * A. Nhãn gốc $y$.
> * B. Trọng số mẫu.
> * **C. Phần dư $y - F_{m-1}(x)$**
> * D. Đặc trưng ngẫu nhiên.

**Đáp án đúng: C**

### 1. Lý thuyết & Chứng minh 2 dòng
Với hàm mất mát bình phương (*squared loss*) $\ell(y_i, F_i) = \frac{1}{2}(y_i - F_i)^2$, lấy đạo hàm riêng theo dự đoán hiện tại $F_i$:

$$\frac{\partial \ell}{\partial F_i} = -(y_i - F_i) = F_i - y_i$$

Do đó, **âm đạo hàm (pseudo-residual)** mà cây mới $h_m(x)$ cần học khớp chính là **phần dư thông thường**:

$$r_{im} = -\frac{\partial \ell}{\partial F_i} = y_i - F_{m-1}(x_i)$$

* **Ví dụ tính tay:** Giá nhà thật $y = 8$ tỷ, tổ hợp hiện tại đoán $F_{m-1} = 6$ tỷ $\implies$ phần dư còn thiếu là $r = 8 - 6 = +2$ tỷ. Cây mới $h_m$ sẽ học đoán con số $+2$ tỷ này; với tốc độ học $\nu = 0{,}1$, dự đoán mới nhích lên $F_m = 6 + 0{,}1 \times 2 = 6{,}2$ tỷ.

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Nhãn gốc $y$ (Sai):** Nếu cây mới lại học nhãn gốc $y$, nó hoàn toàn bỏ qua phần kiến thức mà $F_{m-1}$ đã học được trước đó.
* **B. Trọng số mẫu (Sai):** Trọng số mẫu là cơ chế của AdaBoost, không phải mục tiêu đích để khớp trong Gradient Boosting.
* **D. Đặc trưng ngẫu nhiên (Sai):** Đặc trưng là đầu vào $X$, không phải biến mục tiêu cần khớp.

---

## Câu 8.16

> **Đề bài:** Tại sao Random Forest thường ít overfitting hơn một cây quyết định đơn lẻ?
> * A. Vì số cây ít hơn.
> * **B. Vì tính trung bình của nhiều cây và ngẫu nhiên hóa giảm phương sai.**
> * C. Vì dùng toàn bộ đặc trưng.
> * D. Vì cắt tỉa tất cả các cây.

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
Một cây quyết định sâu đơn lẻ có **phương sai (variance) rất cao**: chỉ cần đổi vài mẫu dữ liệu train là cái cây mọc lệch sang cấu trúc khác hẳn, rất dễ học vẹt nhiễu (overfitting).
**Random Forest** triệt tiêu căn bệnh này bằng 2 lớp bảo vệ đồng thời:
1. **Hai tầng ngẫu nhiên hóa** (rút bootstrap theo hàng + chọn ngẫu nhiên $\sqrt{p}$ đặc trưng theo cột ở từng nút) làm các cây trong rừng **ít tương quan nhau** ($\rho$ nhỏ).
2. **Lấy trung bình / bỏ phiếu** qua hàng trăm cây giúp sai số học vẹt ngẫu nhiên của từng cây tự triệt tiêu nhau, kéo mạnh **phương sai** xuống theo công thức $\sigma^2(\rho + \frac{1-\rho}{B})$.

### 2. Giải phẫu chi tiết các phương án SAI
* **A (Sai):** Ngược — Random Forest có hàng trăm cây, nhiều hơn hẳn $1$ cây đơn lẻ.
* **C (Sai):** Ngược — Random Forest chỉ dùng *tập con ngẫu nhiên* đặc trưng tại mỗi nút, không dùng toàn bộ.
* **D (Sai):** Random Forest chuẩn thường dùng các **cây sâu không cắt tỉa** (bias thấp) rồi giảm phương sai bằng trung bình hóa tổ hợp.

---

## Câu 8.17

> **Đề bài:** XGBoost là một cải tiến của:
> * A. Random Forest
> * B. Bagging
> * **C. Gradient Boosting**
> * D. AdaBoost

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)
**XGBoost** viết tắt của **eXtreme Gradient Boosting** (do Tianqi Chen phát triển), là bản nâng cấp tối ưu hàng đầu của họ **Gradient Boosting** (cây tuần tự) với các cải tiến vượt trội:
1. **Dùng khai triển Taylor bậc hai:** Sử dụng cả đạo hàm bậc nhất ($g_i$) lẫn độ cong đạo hàm bậc hai ($h_i$ — Hessian) giúp bước tối ưu chuẩn xác hơn.
2. **Tích hợp sẵn điều chuẩn (Regularization) vào cấu trúc cây:** Cộng trực tiếp phạt số lượng lá ($\gamma T$) và phạt chuẩn $L_2$ trọng số lá ($\frac{1}{2}\lambda \sum w_j^2$), cho công thức trọng số lá tối ưu cực gọn:
   $$w_{\mathrm{leaf}}^* = -\frac{\sum g_i}{\sum h_i + \lambda}$$
3. **Tối ưu kỹ thuật hệ thống:** Tự xử lý giá trị thiếu (*sparsity-aware*), hỗ trợ tính toán song song khi tìm ngưỡng chia trên từng nút và tối ưu bộ nhớ đệm.

### 2. Giải phẫu chi tiết các phương án SAI
* **A (Random Forest) & B (Bagging) (Sai):** Thuộc họ cây độc lập song song giảm Variance; XGBoost thuộc họ tuần tự giảm Bias.
* **D (AdaBoost) (Sai):** AdaBoost cập nhật trọng số mẫu theo hàm mất mát mũ, không dùng khung tối ưu đạo hàm bậc 1 & bậc 2 trên phần dư như XGBoost.

---

## Câu 8.18

> **Đề bài:** Lỗi OOB trong Random Forest có thể thay thế cho:
> * A. Tập huấn luyện
> * **B. Tập kiểm tra (validation/test) để ước lượng sai số tổng quát.**
> * C. Tập dữ liệu thô
> * D. Ma trận nhầm lẫn

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
Vì mỗi mẫu $x_i$ trong đánh giá OOB **chỉ được dự đoán bởi những cây hoàn toàn chưa từng thấy $x_i$ lúc học**, nên **lỗi OOB (OOB error)** đóng vai trò như một **ước lượng sai số ngoài mẫu nội bộ** (tương đương một tập Validation miễn phí hay K-Fold CV mà không tốn công cắt bớt dữ liệu train!).

* **Lưu ý chuẩn khoa học khi vấn đáp:** Nếu bạn dùng OOB để dò chọn siêu tham số nhiều lần (như chọn `max_features`, `max_depth`), thì OOB đã đóng vai trò **Validation** — bạn vẫn nên giữ một tập **Test** độc lập bên ngoài để báo cáo kết quả cuối cùng hoàn toàn khách quan.

### 2. Giải phẫu chi tiết các phương án SAI
* **A (Tập huấn luyện) & C (Tập dữ liệu thô) (Sai):** Vẫn bắt buộc cần tập huấn luyện để dựng các cây trong rừng.
* **D (Ma trận nhầm lẫn) (Sai):** Ma trận nhầm lẫn là *bảng thống kê kết quả* (thậm chí ta có thể lập ma trận nhầm lẫn từ chính các dự đoán OOB), không phải thứ bị thay thế bởi OOB.

---

## Câu 8.19

> **Đề bài:** Khi tăng số lượng cây trong Random Forest (số cây lớn), điều gì thường xảy ra?
> * A. Mô hình nhanh chóng overfit.
> * B. Lỗi OOB tăng lên.
> * **C. Lỗi tổng quát giảm dần rồi bão hòa, không tăng.**
> * D. Phương sai của ensemble tăng mạnh.

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)
Theo **Định lý hội tụ của Leo Breiman** (dựa trên Luật số lớn) và công thức $\mathrm{Var}(\bar{f}) = \sigma^2 \left(\rho + \frac{1 - \rho}{B}\right)$:
* Khi tăng số cây $B$, số hạng $\frac{1 - \rho}{B} \to 0$ làm phương sai giảm dần và dự đoán ngày càng ổn định.
* Đến khi $B$ đủ lớn (ví dụ vài trăm đến vài nghìn cây), lỗi tổng quát tiến dần về một giới hạn cố định (**bão hòa**) chứ **không bị overfitting chỉ vì trồng thêm quá nhiều cây**!
* *(Cẩn thận phân biệt với Boosting: trong **Gradient Boosting / XGBoost**, trồng quá nhiều cây tuần tự CÓ THỂ gây Overfitting vì các cây sau bắt đầu học đuổi theo nhiễu phần dư!)*

### 2. Giải phẫu chi tiết các phương án SAI
* **A (Nhanh chóng overfit) & B (Lỗi OOB tăng) (Sai):** Ngược hoàn toàn với tính chất hội tụ ổn định của Random Forest (đây là bẫy hay nhầm sang Boosting).
* **D (Phương sai tăng mạnh) (Sai):** Lấy trung bình nhiều cây làm phương sai *giảm* dần về $\sigma^2 \rho$, không bao giờ tăng.

---

## Câu 8.20

> **Đề bài:** Trong bagging, nếu base learner có độ lệch thấp và phương sai cao, bagging có tác dụng gì?
> * A. Giảm độ lệch.
> * B. Tăng độ lệch, giảm phương sai.
> * **C. Giảm phương sai, giữ nguyên độ lệch.**
> * D. Tăng cả phương sai và độ lệch.

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)
Đây là câu tổng kết bản chất thống kê của **Bagging**:
* Gọi $h_t(x)$ là dự đoán của mô hình con thứ $t$ với cùng kỳ vọng $\mathbb{E}[h_t(x)] = \mu(x)$ (nên **Bias** $= \mu(x) - f_{\text{thật}}(x)$).
* Khi lấy trung bình $\bar{f}(x) = \frac{1}{B}\sum_{t=1}^B h_t(x)$:
  1. **Kỳ vọng (và Bias) giữ nguyên:** $\mathbb{E}[\bar{f}(x)] = \frac{1}{B}\sum_{t=1}^B \mathbb{E}[h_t(x)] = \mu(x) \implies$ **Độ lệch (Bias) hầu như không đổi**.
  2. **Phương sai (Variance) giảm mạnh:** $\mathrm{Var}(\bar{f}(x)) = \sigma^2\left(\rho + \frac{1 - \rho}{B}\right) < \sigma^2$ (với $\rho < 1$).
* Đó chính là lý do cặp bài trùng kinh điển nhất của Bagging là dùng **Cây quyết định sâu** (vốn có **Bias thấp, Variance cao**): Bagging giữ nguyên ưu điểm Bias thấp và gọt sạch nhược điểm Variance cao!

### 2. Giải phẫu chi tiết các phương án SAI
* **A (Giảm độ lệch) (Sai):** Phép lấy trung bình không làm dịch chuyển kỳ vọng $\mathbb{E}[\bar{f}]$, nên không giảm được Bias (muốn giảm Bias phải dùng **Boosting**).
* **B (Tăng độ lệch) & D (Tăng cả hai) (Sai):** Sai hoàn toàn về mặt toán học của phép tính kỳ vọng và phương sai trung bình mẫu.