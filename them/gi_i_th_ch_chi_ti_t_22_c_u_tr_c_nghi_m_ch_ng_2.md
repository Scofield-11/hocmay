# Giải thích chuyên sâu 22 câu Trắc nghiệm Chương 2: Hồi quy Tuyến tính & Quá khớp

> **Hướng dẫn xem trong VS Code:** Mở tệp này và nhấn `Ctrl + Shift + V` (Windows/Linux) hoặc `Cmd + Shift + V` (macOS) để bật chế độ **Markdown Preview**. Toàn bộ công thức toán LaTeX (`$...$`, `$$...$$`) và bảng biểu sẽ hiển thị sắc nét.

---

## Mục lục nhanh

1. [Nhóm 1: Mô hình Hồi quy Tuyến tính & Tham số (BT 2.1 – BT 2.4)](#nhom-1)
2. [Nhóm 2: Hàm mất mát MSE & Mục tiêu huấn luyện (BT 1.8, BT 2.5, BT 2.6)](#nhom-2)
3. [Nhóm 3: Tập lỗi, Quá khớp & Thiếu khớp (BT 1.11, BT 2.7 – BT 2.11)](#nhom-3)
4. [Nhóm 4: Tập Validation & K-Fold Cross-Validation (BT 2.12 – BT 2.17)](#nhom-4)
5. [Nhóm 5: Điều chuẩn Regularization & Early Stopping (BT 2.18 – BT 2.20)](#nhom-5)

---

<a id="nhom-1"></a>
## Nhóm 1: Mô hình Hồi quy Tuyến tính & Tham số

### BT 2.1: Mục tiêu của Linear Regression là gì?
* A. Phân loại dữ liệu
* **B. Dự báo giá trị liên tục**
* C. Giảm số lượng dữ liệu
* D. Tăng số chiều dữ liệu

**Đáp án đúng: B**

#### Giải thích bản chất đáp án đúng
Trong Học có giám sát (Supervised Learning), ta chia bài toán dựa trên bản chất của đầu ra $y$. **Hồi quy tuyến tính (Linear Regression)** dùng một hàm bậc nhất theo các tham số:
$$\hat{y} = w_1 x_1 + w_2 x_2 + \dots + w_d x_d + b$$
Vì các đặc trưng $x_j$ và trọng số $w_j$ đều là số thực, kết quả $\hat{y}$ có thể nhận **mọi giá trị số thực liên tục** trong khoảng $(-\infty, +\infty)$. Do đó, Linear Regression sinh ra để dự báo các đại lượng đo đếm liên tục như: giá nhà ($3{,}45$ tỷ), cân nặng ($52{,}94\text{ kg}$), nhiệt độ ($28{,}6^\circ\text{C}$), doanh thu bán hàng.

#### Giải phẫu từng phương án SAI
* **A. Phân loại dữ liệu (Sai):** Phân loại (Classification) yêu cầu đầu ra là nhãn lớp rời rạc (ví dụ: Thư rác / Thư thường, hoặc 10 chữ số $0$–$9$). Nếu dùng thẳng Linear Regression để phân loại nhị phân (0 và 1), đầu ra $\hat{y}$ có thể vọt ra ngoài đoạn $[0, 1]$ (như $-2{,}5$ hay $+4{,}1$) nên không biểu diễn được xác suất. Để phân loại, ta phải dùng Logistic Regression, Perceptron, SVM hoặc Cây quyết định phân loại.
* **C. Giảm số lượng dữ liệu (Sai):** Giảm số lượng mẫu (hàng) không phải mục tiêu của việc huấn luyện mô hình dự báo; ngược lại, trong học máy ta thường muốn có thêm dữ liệu chất lượng để giảm quá khớp.
* **D. Tăng số chiều dữ liệu (Sai):** Tăng số chiều (thêm cột đặc trưng, ví dụ tạo thêm $x^2, x^3$ trong hồi quy đa thức) là bước **tiền xử lý / kỹ thuật tạo đặc trưng (Feature Engineering)** diễn ra *trước* khi đưa vào mô hình, không phải mục tiêu của bản thân Linear Regression.

> **Mẹo nhớ thi vấn đáp:** Thấy chữ **Regression (Hồi quy)** $\Rightarrow$ đầu ra $y \in \mathbb{R}$ (con số liên tục).

---

### BT 2.2: Phương trình của mô hình hồi quy tuyến tính đơn có dạng:
* A. $y = wx^2 + b$
* **B. $y = wx + b$**
* C. $y = \ln(x + b)$
* D. $y = e^{wx + b}$

**Đáp án đúng: B**

#### Giải thích bản chất đáp án đúng
Chữ **"đơn" (Simple Linear Regression)** có nghĩa là chỉ có **1 biến đầu vào duy nhất $x$** (1 đặc trưng). Trong mặt phẳng tọa độ 2 chiều $(x, y)$, phương trình bậc nhất biểu diễn mối quan hệ tuyến tính giữa $x$ và $y$ chính là phương trình đường thẳng quen thuộc:
$$y = wx + b$$
trong đó $w$ là hệ số góc (độ dốc) và $b$ là tung độ gốc (hệ số chặn).

#### Giải phẫu từng phương án SAI
* **A. $y = wx^2 + b$ (Sai):** Đây là hàm **bậc hai theo $x$** (đồ thị là đường cong Parabol), không phải hồi quy tuyến tính đơn theo $x$. *(Lưu ý nâng cao: nếu coi $z = x^2$ là một đặc trưng mới thì đây là một trường hợp đặc biệt của hồi quy đa thức, nhưng theo biến gốc $x$ nó không phải đường thẳng).*
* **C. $y = \ln(x + b)$ (Sai):** Hàm logarit vừa phi tuyến theo $x$ vừa **phi tuyến theo tham số $b$** (vì $b$ nằm kẹt bên trong dấu $\ln$), lại đòi hỏi điều kiện $x + b > 0$.
* **D. $y = e^{wx + b}$ (Sai):** Hàm mũ tăng trưởng phi tuyến theo cả $x$ lẫn tham số $(w, b)$, đồ thị là đường cong dốc đứng chứ không phải đường thẳng.

---

### BT 2.3: Trong Linear Regression, $w$ thường biểu diễn:
* A. Sai số mô hình
* **B. Trọng số của các features (weight)**
* C. Số lượng dữ liệu
* D. Giá trị đầu ra

**Đáp án đúng: B**

#### Giải thích bản chất đáp án đúng
$w = [w_1, w_2, \dots, w_d]^T$ là **vector trọng số (weight vector)**, còn gọi là các hệ số hồi quy. Mỗi con số $w_j$ đo **mức độ và chiều hướng ảnh hưởng** của đặc trưng thứ $j$ lên đầu ra $\hat{y}$:
* $w_j > 0$: đặc trưng $x_j$ tăng thì dự báo $\hat{y}$ tăng (ví dụ: diện tích nhà càng lớn giá càng cao).
* $w_j < 0$: đặc trưng $x_j$ tăng thì dự báo $\hat{y}$ giảm (ví dụ: nhà càng xa trung tâm giá càng thấp).
* Về định lượng: khi tăng $x_j$ thêm $1$ đơn vị và **giữ cố định mọi đặc trưng khác**, giá trị dự báo $\hat{y}$ thay đổi đúng một lượng $w_j$.

#### Giải phẫu từng phương án SAI
* **A. Sai số mô hình (Sai):** Sai số (phần dư) thường ký hiệu là $e$ hoặc $\varepsilon$, được tính bằng $e_i = y_i - \hat{y}_i$.
* **C. Số lượng dữ liệu (Sai):** Số lượng mẫu (số hàng dữ liệu) thường ký hiệu là $N$ hoặc $m$.
* **D. Giá trị đầu ra (Sai):** Giá trị đầu ra thật ký hiệu là $y$, còn giá trị đầu ra mô hình dự đoán ký hiệu là $\hat{y}$ (y-mũ).

---

### BT 2.4: Trong Linear Regression, $b$ thường được gọi là:
* A. Weight
* B. Learning rate
* **C. Bias (intercept)**
* D. Loss function

**Đáp án đúng: C**

#### Giải thích bản chất đáp án đúng
Trong phương trình $\hat{y} = w^T x + b$, tham số $b$ là **Bias (hệ số tự do)** hay **Intercept (tung độ gốc / hệ số chặn)**. Khi tất cả đặc trưng đầu vào bằng $0$ ($x = 0$), mô hình trả về đúng $\hat{y} = b$.
* Về hình học: $b$ giúp đường thẳng (hoặc mặt phẳng) **tịnh tiến lên hoặc xuống** tự do mà không bị ép phải đi qua gốc tọa độ $(0, 0)$.
* Trong **Bias Trick**: ta gộp $b$ vào chung vector trọng số $\bar{w} = [b, w_1, \dots, w_d]^T$ bằng cách chèn thêm đặc trưng hằng $x_0 = 1$.

#### Giải phẫu từng phương án SAI
* **A. Weight (Sai):** Weight là các trọng số $w_j$ nhân trực tiếp với đặc trưng $x_j$.
* **B. Learning rate (Sai):** Tốc độ học ký hiệu là $\eta$ (eta) hoặc $\alpha$, là siêu tham số điều khiển độ dài bước nhảy trong thuật toán tối ưu Gradient Descent (Chương 3).
* **D. Loss function (Sai):** Hàm mất mát thường ký hiệu là $\mathcal{L}(w)$ hoặc $J(w)$, dùng để đo tổng mức sai lệch của mô hình trên tập dữ liệu.

---

<a id="nhom-2"></a>
## Nhóm 2: Hàm mất mát MSE & Mục tiêu huấn luyện

### BT 1.8: Hàm mất mát nào thường được dùng cho bài toán hồi quy?
* A. Cross-entropy
* B. Hinge loss
* **C. Mean Squared Error (MSE)**
* D. Accuracy

**Đáp án đúng: C**

#### Giải thích bản chất đáp án đúng
**Mean Squared Error (MSE)** — sai số bình phương trung bình — có công thức:
$$\mathrm{MSE} = \frac{1}{N}\sum_{i=1}^{N}(y_i - \hat{y}_i)^2$$
Nó được dùng phổ biến nhất cho hồi quy vì 3 lý do:
1. **Khử dấu âm/dương:** Bình phương biến mọi sai lệch âm dương thành số không âm, tránh hiện tượng lỗi $+5$ và $-5$ triệt tiêu nhau.
2. **Đo đúng bản chất khoảng cách số thực:** Lệch càng xa thì phạt càng nặng theo bậc hai.
3. **Trơn và lồi:** Khả vi tại mọi điểm $w$, cho phép giải nghiệm đóng bằng phương trình chuẩn hoặc tối ưu dễ dàng bằng Gradient Descent.

#### Giải phẫu từng phương án SAI
* **A. Cross-entropy (Sai):** Là hàm mất mát dành cho **Phân loại** (như Logistic Regression, Mạng nơ-ron phân lớp), dùng để đo sai lệch giữa phân phối xác suất dự đoán $p \in (0, 1)$ và nhãn lớp $y \in \{0, 1\}$.
* **B. Hinge loss (Sai):** Có dạng $\max(0, 1 - y_i f(x_i))$, là hàm mất mát đặc trưng của thuật toán phân loại **Soft-margin SVM** (Chương 5) để phạt các điểm vi phạm lề.
* **D. Accuracy (Sai):** Là **thước đo đánh giá** tỷ lệ đoán đúng trong bài toán **Phân loại** ($\frac{\text{Số mẫu đúng}}{N}$), vừa không dùng cho hồi quy (số thực rất hiếm khi bằng khít tuyệt đối) vừa không phải hàm mất mát khả vi.

---

### BT 2.5: Hàm mất mát phổ biến nhất trong Linear Regression là:
* A. Cross-Entropy
* **B. Mean Squared Error (MSE)**
* C. Accuracy
* D. Hinge Loss

**Đáp án đúng: B**

#### Giải thích bản chất đáp án đúng
Đây là câu củng cố trực tiếp cho BT 1.8 ngay trong Chương 2. Trong Slide 2.1, hàm mất mát của Linear Regression được viết dưới dạng nửa MSE:
$$\mathcal{L}(w) = \frac{1}{2N}\sum_{i=1}^{N}(y_i - x_i^T w)^2 = \frac{1}{2N}\|y - X^T w\|_2^2$$
Nhân thêm hằng số dương $\frac{1}{2}$ hoàn toàn không làm thay đổi nghiệm tối ưu $w^*$, mà chỉ giúp triệt tiêu hệ số $2$ khi lấy đạo hàm bình phương.

#### Giải phẫu từng phương án SAI
* **A. Cross-Entropy (Sai):** Dùng cho bài toán phân loại xác suất (Logistic Regression, Softmax).
* **C. Accuracy (Sai):** Chỉ dùng đếm tỷ lệ đúng nhãn lớp trong phân loại.
* **D. Hinge Loss (Sai):** Dùng cho bài toán phân loại biên lề SVM.

---

### BT 2.6: Mục tiêu của quá trình huấn luyện Linear Regression là:
* **A. Tối thiểu hóa MSE**
* B. Tối đa hóa MSE
* C. Tăng số lượng feature
* D. Giảm kích thước dữ liệu

**Đáp án đúng: A**

#### Giải thích bản chất đáp án đúng
MSE đo **mức độ sai lệch** giữa dự đoán $\hat{y}_i$ và sự thật $y_i$. Mô hình càng khớp tốt với dữ liệu huấn luyện thì sai lệch càng nhỏ, tức MSE càng gần $0$. Do đó, quá trình huấn luyện Linear Regression chính là bài toán tối ưu tìm vector trọng số tối ưu:
$$w^* = \arg\min_w \mathcal{L}(w) = \arg\min_w \frac{1}{2N}\|y - X^T w\|_2^2$$
Khi đặt đạo hàm bằng $0$, ta giải ra phương trình chuẩn $XX^T w = Xy$ (theo quy ước Slide) và thu được nghiệm $w^* = (XX^T)^\dagger Xy$.

#### Giải phẫu từng phương án SAI
* **B. Tối đa hóa MSE (Sai):** Làm MSE lớn nhất nghĩa là cố tình tìm đường thẳng đoán **sai bét nhất có thể** (tiến ra $\pm \infty$).
* **C. Tăng số lượng feature (Sai):** Số lượng đặc trưng $d$ là cố định của bảng dữ liệu đầu vào khi đưa vào huấn luyện, không phải biến tối ưu của thuật toán.
* **D. Giảm kích thước dữ liệu (Sai):** Huấn luyện mô hình là học bộ tham số $w$, không phải cắt bỏ bớt mẫu dữ liệu.

---

<a id="nhom-3"></a>
## Nhóm 3: Tập lỗi, Quá khớp (Overfitting) & Thiếu khớp (Underfitting)

### BT 1.11: Overfitting xảy ra khi:
* A. Mô hình quá đơn giản, không nắm được quy luật dữ liệu.
* **B. Mô hình học cả nhiễu trong tập huấn luyện, dự đoán kém trên dữ liệu mới.**
* C. Tập huấn luyện quá nhỏ nên không thể học.
* D. Tốc độ học quá cao khiến mô hình phân kỳ.

**Đáp án đúng: B**

#### Giải thích bản chất đáp án đúng
Dữ liệu thực tế luôn gồm hai phần: **Quy luật thật (Signal)** + **Nhiễu ngẫu nhiên (Noise)**. Khi mô hình quá linh hoạt (ví dụ đa thức bậc 16 cho chỉ 30 điểm dữ liệu), nó cố gắng uốn lượn để đi xuyên qua từng hạt nhiễu riêng lẻ của tập Train. Hậu quả là trên tập Train lỗi gần bằng $0$, nhưng sang tập Test (nơi nhiễu khác hoàn toàn) thì đường cong vọt lên tụt xuống dữ dội, dự đoán rất tệ — mất khả năng **tổng quát hóa (Generalization)**.

#### Giải phẫu từng phương án SAI
* **A. Mô hình quá đơn giản, không nắm được quy luật dữ liệu (Sai):** Đây là định nghĩa chính xác của **Underfitting (Thiếu khớp)**, đối lập hoàn toàn với Overfitting.
* **C. Tập huấn luyện quá nhỏ nên không thể học (Sai):** Ít dữ liệu là một *nguyên nhân* dễ dẫn tới Overfitting, chứ không phải định nghĩa của Overfitting (và mô hình vẫn học được, thậm chí học thuộc lòng rất nhanh tập nhỏ đó!).
* **D. Tốc độ học quá cao khiến mô hình phân kỳ (Sai):** Đây là sự cố của **thuật toán tối ưu hóa Gradient Descent** (lỗi tăng vọt lên vô cực ngay trên tập Train), không phải Overfitting.

---

### BT 2.7: Training error là gì?
* **A. Sai số trên tập huấn luyện**
* B. Sai số trên tập kiểm tra
* C. Sai số trên validation set
* D. Sai số trung bình của toàn bộ dữ liệu

**Đáp án đúng: A**

#### Giải thích bản chất đáp án đúng
**Training error** là giá trị của hàm mất mát (ví dụ MSE) được tính ngay trên chính các mẫu thuộc **Training set** — tập dữ liệu mà mô hình vừa dùng để tìm trọng số $w$:
$$\text{Train Error} = \frac{1}{N_{\text{train}}}\sum_{i \in \text{Train}} (y_i - \hat{y}_i)^2$$
Nó phản ánh mô hình đã "thuộc bài cũ" tốt đến mức nào, nhưng **không đủ** để kết luận mô hình có giỏi trên dữ liệu mới hay không.

#### Giải phẫu từng phương án SAI
* **B. Sai số trên tập kiểm tra (Sai):** Đây là định nghĩa của **Test error**.
* **C. Sai số trên validation set (Sai):** Đây là định nghĩa của **Validation error**.
* **D. Sai số trung bình của toàn bộ dữ liệu (Sai):** Nếu gộp chung cả Train, Validation và Test lại để tính một con số trung bình sẽ làm mất hoàn toàn ý nghĩa đánh giá khả năng tổng quát hóa ngoài mẫu.

---

### BT 2.8: Test error được tính trên tập dữ liệu nào?
* A. Training set
* B. Validation set
* **C. Test set**
* D. Toàn bộ dữ liệu

**Đáp án đúng: C**

#### Giải thích bản chất đáp án đúng
**Test error** được tính trên **Test set** — tập dữ liệu hoàn toàn độc lập, được khóa kín ngay từ đầu và **chỉ mở ra chấm đúng 1 lần cuối cùng** sau khi đã hoàn tất việc huấn luyện trọng số $w$ và chọn xong siêu tham số (bậc đa thức, $\lambda$). Nó là ước lượng khách quan nhất cho hiệu năng của mô hình khi triển khai ngoài thực tế.

#### Giải phẫu từng phương án SAI
* **A. Training set (Sai):** Đã tham gia trực tiếp vào việc học trọng số $w$, chấm trên đây cho ra Training error.
* **B. Validation set (Sai):** Đã tham gia vào việc chọn siêu tham số/mô hình, chấm trên đây cho ra Validation error.
* **D. Toàn bộ dữ liệu (Sai):** Trộn lẫn dữ liệu đã học vào dữ liệu kiểm tra sẽ gây rò rỉ dữ liệu (Data Leakage), làm kết quả sai lệch lạc quan giả tạo.

---

### BT 2.9: Một mô hình được xem là overfitting khi:
* A. Training error cao, test error thấp
* **B. Training error thấp, test error cao**
* C. Training error cao, test error cao
* D. Training error thấp, test error thấp

**Đáp án đúng: B**

#### Giải thích bản chất đáp án đúng
Dấu hiệu nhận diện kinh điển của **Overfitting (học vẹt)** là sự chênh lệch lớn giữa hai tập lỗi ($\Delta_{\text{gen}} = E_{\text{test}} - E_{\text{train}}$ lớn):
* **Training error thấp** (thậm chí sát $0$): vì mô hình đã nhớ thuộc lòng các điểm Train.
* **Test error cao:** vì sang dữ liệu mới mô hình không khái quát được.
* *Ví dụ số:* $E_{\text{train}} = 0{,}1$, $E_{\text{test}} = 30{,}0$.

#### Giải phẫu từng phương án SAI
* **A. Training error cao, test error thấp (Sai):** Slide 2.2 trang 10 ghi rõ trường hợp này **hiếm khi xảy ra** (thường chỉ do tập Test quá nhỏ và vô tình rơi vào toàn mẫu dễ, hoặc lỗi chia tập).
* **C. Training error cao, test error cao (Sai):** Đây là dấu hiệu của **Underfitting (Thiếu khớp)**.
* **D. Training error thấp, test error thấp (Sai):** Đây là trạng thái lý tưởng **Good Fit (Khớp tốt)** mà mọi kỹ sư học máy đều hướng tới.

---

### BT 2.10: Một mô hình được xem là underfitting khi:
* A. Training error thấp, test error cao
* **B. Training error cao, test error cao**
* C. Training error thấp, test error thấp
* D. Training error cao, test error thấp

**Đáp án đúng: B**

#### Giải thích bản chất đáp án đúng
**Underfitting (Thiếu khớp / học lướt)** xảy ra khi mô hình quá cứng nhắc, quá đơn giản (ví dụ dùng đường thẳng bậc 1 để khớp dữ liệu có hình parabol). Vì không đủ năng lực biểu diễn ngay cả quy luật chính của dữ liệu, nó làm bài cũ (Train) cũng sai nhiều mà thi đề mới (Test) cũng sai nhiều.
* *Ví dụ số:* $E_{\text{train}} = 24{,}0$, $E_{\text{test}} = 26{,}0$. *(Cẩn thận bẫy: dù hiệu số $26 - 24 = 2$ nhỏ, nhưng cả hai mức lỗi đều quá cao nên vẫn là Underfitting!)*

#### Giải phẫu từng phương án SAI
* **A. Training error thấp, test error cao (Sai):** Dấu hiệu của **Overfitting**.
* **C. Training error thấp, test error thấp (Sai):** Dấu hiệu của **Good Fit**.
* **D. Training error cao, test error thấp (Sai):** Trường hợp hiếm gặp, không phải Underfitting.

---

### BT 2.11: Khi độ phức tạp của mô hình tăng lên, training error thường:
* A. Không đổi
* B. Dao động ngẫu nhiên
* C. Tăng
* **D. Giảm**

**Đáp án đúng: D**

#### Giải thích bản chất đáp án đúng
Khi tăng độ phức tạp mô hình theo kiểu lồng nhau — ví dụ tăng bậc đa thức từ bậc $1 \to 2 \to 4 \to 8 \to 16$ — tập hợp các đường cong bậc thấp luôn nằm gọn bên trong tập hợp các đường cong bậc cao (mọi đường thẳng đều là trường hợp đặc biệt của parabol khi $w_2 = 0$). Do đó, mô hình phức tạp hơn **luôn có thể bám sát các điểm Train ít nhất bằng hoặc tốt hơn** mô hình đơn giản hơn $\Rightarrow$ **Training error có xu hướng giảm dần** (thậm chí về đúng $0$ khi bậc đạt $N - 1$ theo định lý Lagrange).

*(Trong khi đó, Validation/Test error lại có đồ thị hình chữ U: ban đầu giảm theo Training error, nhưng vượt qua điểm tối ưu sẽ quay đầu tăng vọt do Overfitting!)*

#### Giải phẫu từng phương án SAI
* **A. Không đổi (Sai):** Chỉ bằng nhau trong trường hợp đặc biệt mô hình cũ đã khớp tuyệt đối $0$ lỗi rồi; thông thường thêm tham số sẽ làm giảm lỗi Train.
* **B. Dao động ngẫu nhiên (Sai):** Khi giải tối ưu chính xác trên cùng một tập Train, xu hướng của Training error là giảm đơn điệu, không dao động ngẫu nhiên.
* **C. Tăng (Sai):** Ngược hoàn toàn với bản chất toán học của việc mở rộng không gian giả thuyết.

---

<a id="nhom-4"></a>
## Nhóm 4: Tập Validation & K-Fold Cross-Validation

### BT 2.12: Validation được sử dụng để:
* A. Giảm số lượng feature
* B. Chuẩn hóa dữ liệu
* C. Tăng kích thước dữ liệu
* **D. Đánh giá khả năng tổng quát hóa của mô hình**

**Đáp án đúng: D**

#### Giải thích bản chất đáp án đúng
Trong lúc phát triển mô hình, ta không được phép chạm vào tập Test. **Validation set** đóng vai trò là "bộ đề thi thử" thay mặt cho tập Test để:
1. Đánh giá khả năng tổng quát hóa của từng mô hình ứng viên trên dữ liệu chưa dùng để học $w$.
2. So sánh và chọn ra cấu hình tốt nhất (bậc đa thức $d$, hệ số phạt $\lambda$, thời điểm dừng Early Stopping).

#### Giải phẫu từng phương án SAI
* **A. Giảm số lượng feature (Sai):** Việc bỏ bớt cột đặc trưng là nhiệm vụ của chọn lọc đặc trưng (như LASSO) hoặc giảm chiều (PCA).
* **B. Chuẩn hóa dữ liệu (Sai):** Chuẩn hóa (`StandardScaler`) là bước tiền xử lý và các tham số $(\mu, \sigma)$ của nó phải được tính trên **Training set**, tuyệt đối không tính trên Validation set.
* **C. Tăng kích thước dữ liệu (Sai):** Chia tập dữ liệu không sinh thêm bất kỳ mẫu mới nào (ngược lại còn trích bớt mẫu từ tập huấn luyện ban đầu).

---

### BT 2.13: Validation set được lấy từ đâu?
* A. Test set
* B. Toàn bộ dữ liệu
* **C. Training set**
* D. Dữ liệu mới

**Đáp án đúng: C**

#### Giải thích bản chất đáp án đúng
Theo đúng quy trình chuẩn trong Slide 2.2 trang 11: sau khi đã tách riêng **Test set** khóa kín, ta lấy **Training set ban đầu ($X$)** chia thành 2 phần rời nhau:
* **Validation set ($Y$):** một tập con nhỏ của $X$ dùng để đánh giá và chọn cấu hình.
* **Training set mới ($Z = X \setminus Y$):** phần còn lại dùng để huấn luyện trọng số $w$.

#### Giải phẫu từng phương án SAI
* **A. Test set (Sai):** Lấy từ Test set sẽ phá hỏng tính độc lập của tập kiểm tra cuối cùng (Data Leakage).
* **B. Toàn bộ dữ liệu (Sai):** Toàn bộ dữ liệu bao gồm cả Test set; nếu trộn vào lấy chung sẽ mất tập Test độc lập.
* **D. Dữ liệu mới (Sai):** Không bắt buộc phải đi thu thập thêm dữ liệu mới ngoài đời; ta tách trực tiếp từ chính dữ liệu huấn luyện đang có.

---

### BT 2.14: Mô hình tốt thường là mô hình có:
* A. Validation error lớn nhất
* B. Training error lớn nhất
* **C. Validation error nhỏ nhất**
* D. Test error lớn nhất

**Đáp án đúng: C**

#### Giải thích bản chất đáp án đúng
Khi huấn luyện nhiều mô hình ứng viên (ví dụ đa thức bậc $1, 2, 3, 4, 5, 8$) trên tập Train mới $Z$, ta đem tất cả chấm điểm trên cùng một tập Validation $Y$. Mô hình đạt **Validation error nhỏ nhất** (đồng thời có Training error thấp) là mô hình có khả năng tổng quát hóa tốt nhất và được chọn (Slide 2.2 tr. 13).

*(Lưu ý khi thi: nếu thước đo là **Loss** như MSE thì chọn nhỏ nhất; nếu thước đo là **Score** như $R^2$, Accuracy thì chọn lớn nhất!)*

#### Giải phẫu từng phương án SAI
* **A. Validation error lớn nhất (Sai):** Sai số càng lớn chứng tỏ mô hình dự đoán càng tệ trên dữ liệu mới.
* **B. Training error lớn nhất (Sai):** Lỗi lớn nhất ngay trên tập học nghĩa là mô hình hoàn toàn không học được gì (Underfitting cực nặng).
* **D. Test error lớn nhất (Sai):** Vừa sai vì lỗi lớn là mô hình kém, vừa sai nguyên tắc vì không được dùng Test set để chọn mô hình.

---

### BT 2.15: Trong K-Fold Cross Validation, dữ liệu được chia thành:
* A. 2 phần
* B. 3 phần
* **C. K phần bằng nhau**
* D. N phần ngẫu nhiên

**Đáp án đúng: C**

#### Giải thích bản chất đáp án đúng
Trong **K-Fold Cross-Validation**, tập huấn luyện $X$ được chia thành **$K$ tập con (fold) không giao nhau và có kích thước bằng nhau** (hoặc gần bằng nhau, chênh tối đa 1 mẫu nếu $N$ không chia hết cho $K$):
$$X = \{X_1, X_2, \dots, X_K\}$$
Thông thường $K$ được chọn là $5$ hoặc $10$.

#### Giải phẫu từng phương án SAI
* **A. 2 phần (Sai):** Chỉ là trường hợp đặc biệt $K = 2$ (hoặc chia Hold-out 1 lần), không phải định nghĩa tổng quát của K-Fold.
* **B. 3 phần (Sai):** Chỉ là trường hợp đặc biệt $K = 3$ (hoặc chia 3 tập Train / Val / Test), không phải tổng quát.
* **D. N phần ngẫu nhiên (Sai):** Khi $K = N$ (mỗi fold đúng 1 mẫu) ta gọi là trường hợp đặc biệt **LOOCV (Leave-One-Out Cross-Validation)**, và cách chia mỗi mẫu 1 fold là xác định chứ không phải "ngẫu nhiên".

---

### BT 2.16: Trong K-Fold Cross Validation, ở mỗi lần lặp:
* A. Tất cả dữ liệu đều dùng để train
* **B. Một fold dùng để validation**
* C. Một fold dùng để test
* D. Không cần validation

**Đáp án đúng: B**

#### Giải thích bản chất đáp án đúng
K-Fold Cross-Validation xoay vòng đúng $K$ lần lặp. Ở lần lặp thứ $k$ ($k = 1, \dots, K$):
* Lấy đúng **1 fold ($X_k$) làm Validation set** để tính lỗi $E_k$.
* Gộp **$K - 1$ fold còn lại ($X \setminus X_k$) làm Training set** để huấn luyện một mô hình mới từ đầu.
Sau $K$ lượt, mỗi mẫu dữ liệu đều đóng vai Validation đúng $1$ lần và đóng vai Train đúng $K - 1$ lần.

#### Giải phẫu từng phương án SAI
* **A. Tất cả dữ liệu đều dùng để train (Sai):** Nếu dùng hết tất cả để train thì không còn dữ liệu độc lập nào để tính lỗi kiểm định $E_k$.
* **C. Một fold dùng để test (Sai):** Các fold xoay vòng dùng để chọn siêu tham số/mô hình nên đóng vai trò **Validation**; còn **Test set** cuối cùng phải giữ tách biệt hoàn toàn bên ngoài.
* **D. Không cần validation (Sai):** Mục đích tồn tại của K-Fold chính là tạo ra $K$ lượt validation luân phiên.

---

### BT 2.17: Cross-validation đặc biệt hữu ích khi:
* A. Có rất nhiều dữ liệu
* **B. Dữ liệu ít**
* C. Không có nhiễu
* D. Chỉ có một feature

**Đáp án đúng: B**

#### Giải thích bản chất đáp án đúng
Khi **dữ liệu ít** (ví dụ chỉ có $50$–$200$ mẫu), việc cắt cố định một tập Validation duy nhất gặp hai rủi ro: nếu cắt Validation lớn thì tập Train còn lại quá ít không đủ học; nếu cắt Validation quá nhỏ thì điểm đánh giá dao động mạnh theo may rủi. **Cross-validation** hóa giải vấn đề này bằng cách cho mọi mẫu đều lần lượt vừa tham gia huấn luyện vừa tham gia kiểm định, tận dụng tối đa từng mẫu dữ liệu quý giá (Slide 2.2 tr. 15).

#### Giải phẫu từng phương án SAI
* **A. Có rất nhiều dữ liệu (Sai):** Khi có hàng trăm nghìn hay hàng triệu mẫu, chỉ cần cắt 1 tập Validation cố định (Hold-out) đã đủ lớn và ổn định, lại nhanh hơn chạy K-Fold gấp $K$ lần.
* **C. Không có nhiễu (Sai):** Dữ liệu thực tế luôn có nhiễu và Cross-validation không yêu cầu dữ liệu sạch nhiễu mới chạy được.
* **D. Chỉ có một feature (Sai):** Cross-validation chia theo **số mẫu (hàng)** chứ không phụ thuộc vào số đặc trưng (cột) là 1 hay 1.000.

---

<a id="nhom-5"></a>
## Nhóm 5: Điều chuẩn Regularization & Early Stopping

### BT 2.18: Regularization nhằm mục đích chính là:
* A. Tăng số lượng dữ liệu
* **B. Giảm độ phức tạp mô hình**
* C. Tăng số lượng tham số
* D. Loại bỏ training set

**Đáp án đúng: B**

#### Giải thích bản chất đáp án đúng
Theo Slide 2.2 trang 18, mục đích chính của **Regularization (Điều chuẩn)** là **giảm độ phức tạp hiệu dụng của mô hình** (kìm không cho các trọng số $w_j$ phình quá to để bám theo nhiễu), từ đó **tránh Overfitting** và giữ được tính tổng quát trên dữ liệu mới — chấp nhận hy sinh một phần nhỏ độ chính xác trên tập Train.

#### Giải phẫu từng phương án SAI
* **A. Tăng số lượng dữ liệu (Sai):** Regularization chỉ thêm số hạng phạt vào hàm mất mát hoặc dừng sớm, không hề sinh thêm mẫu dữ liệu mới (việc sinh thêm mẫu gọi là Data Augmentation).
* **C. Tăng số lượng tham số (Sai):** Ngược lại, Regularization kìm hãm độ lớn tham số, thậm chí LASSO còn ép nhiều tham số về $0$ để giảm số tham số hoạt động.
* **D. Loại bỏ training set (Sai):** Vẫn bắt buộc cần Training set để tính hàm mất mát gốc $f(w)$ trong công thức $f_{\text{reg}}(w) = f(w) + \lambda R(w)$.

---

### BT 2.19: Trong Early Stopping, khi nào quá trình huấn luyện nên dừng?
* A. Khi test error giảm
* B. Khi số epoch bằng 0
* C. Khi training error tăng
* **D. Khi validation error có xu hướng tăng**

**Đáp án đúng: D**

#### Giải thích bản chất đáp án đúng
Trong quá trình huấn luyện lặp, khi **Training error vẫn đang giảm** nhưng **Validation error chạm đáy và bắt đầu có xu hướng tăng lên**, đó là tín hiệu rõ ràng nhất cho thấy mô hình đã bắt đầu bước vào vùng **Overfitting** (học vẹt nhiễu của tập Train). Ta dừng sớm (thường kết hợp tham số chờ `patience`) và **khôi phục lại bộ trọng số tại epoch có Validation error nhỏ nhất** (Slide 2.2 tr. 19–20).

#### Giải phẫu từng phương án SAI
* **A. Khi test error giảm (Sai):** Tuyệt đối không được nhìn Test set trong lúc huấn luyện để quyết định dừng; hơn nữa nếu lỗi đang giảm nghĩa là mô hình đang tốt lên chứ không phải lúc dừng.
* **B. Khi số epoch bằng 0 (Sai):** Ở epoch 0 mô hình mới khởi tạo ngẫu nhiên, chưa học được bất kỳ thông tin nào từ dữ liệu.
* **C. Khi training error tăng (Sai):** Trên tập Train, lỗi thường tiếp tục giảm dài dài ngay cả khi mô hình đã quá khớp nặng; tín hiệu bắt bệnh Overfitting phải đọc từ **Validation error**.

---

### BT 2.20: Mục tiêu của regularized loss function là:
* A. Chỉ tối thiểu hóa training error
* B. Chỉ tối thiểu hóa regularization term
* **C. Đồng thời tối thiểu hóa loss và regularization term**
* D. Tăng số lượng feature

**Đáp án đúng: C**

#### Giải thích bản chất đáp án đúng
Hàm mất mát có điều chuẩn có dạng:
$$f_{\text{reg}}(w) = \underbrace{f(w)}_{\text{Loss dữ liệu}} + \lambda \underbrace{R(w)}_{\text{Regularization term}}$$
Tối thiểu hóa tổng $f_{\text{reg}}(w)$ đồng nghĩa với việc **tìm điểm cân bằng tối ưu để đồng thời làm nhỏ cả lỗi khớp dữ liệu $f(w)$ lẫn độ phức tạp trọng số $R(w)$**, với hệ số $\lambda > 0$ điều chỉnh tỷ trọng giữa hai mục tiêu này (Slide 2.2 tr. 21–22).

#### Giải phẫu từng phương án SAI
* **A. Chỉ tối thiểu hóa training error (Sai):** Tương ứng $\lambda = 0$ (không có điều chuẩn), dễ dẫn tới Overfitting.
* **B. Chỉ tối thiểu hóa regularization term (Sai):** Tương ứng $\lambda \to \infty$; nếu chỉ làm nhỏ $R(w)$ thì nghiệm tầm thường là $w = 0$ (mọi trọng số bằng $0$), mô hình đoán sai hoàn toàn (Underfitting nặng).
* **D. Tăng số lượng feature (Sai):** Hàm mất mát tối ưu giá trị của vector trọng số $w$, không làm tăng số lượng đặc trưng đầu vào.

---

## Bảng tra nhanh Đáp án 22 câu Chương 2

| Câu | Đáp án | Từ khóa chốt nhanh | Câu | Đáp án | Từ khóa chốt nhanh |
| :---: | :---: | :--- | :---: | :---: | :--- |
| **1.8** | **C** | Hồi quy $\to$ MSE | **2.10** | **B** | Underfitting: Train cao, Test cao |
| **1.11** | **B** | Overfitting: học cả nhiễu | **2.11** | **D** | Tăng độ phức tạp $\to$ Train error giảm |
| **2.1** | **B** | Linear Regression $\to$ số liên tục | **2.12** | **D** | Validation $\to$ đánh giá tổng quát hóa |
| **2.2** | **B** | Tuyến tính đơn: $y = wx + b$ | **2.13** | **C** | Validation lấy từ Training set |
| **2.3** | **B** | $w$: trọng số (weights) | **2.14** | **C** | Chọn Validation error nhỏ nhất |
| **2.4** | **C** | $b$: Bias (intercept) | **2.15** | **C** | K-Fold chia $K$ phần bằng nhau |
| **2.5** | **B** | Loss Linear Regression: MSE | **2.16** | **B** | Mỗi lượt 1 fold làm Validation |
| **2.6** | **A** | Huấn luyện: tối thiểu hóa MSE | **2.17** | **B** | Cross-validation hữu ích khi dữ liệu ít |
| **2.7** | **A** | Training error trên tập Train | **2.18** | **B** | Regularization: giảm độ phức tạp |
| **2.8** | **C** | Test error trên Test set | **2.19** | **D** | Early Stopping: Val error có xu hướng tăng |
| **2.9** | **B** | Overfitting: Train thấp, Test cao | **2.20** | **C** | Tối thiểu đồng thời Loss và Regularization |