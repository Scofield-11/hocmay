# Cẩm nang Trắc nghiệm & Vấn đáp Chuyên sâu — Chương 2: Hồi quy Tuyến tính và Quá khớp

> **Cách xem đẹp nhất trong VS Code:** Mở tệp và nhấn `Ctrl + Shift + V` (Windows/Linux) hoặc `Cmd + Shift + V` (macOS) để bật chế độ **Markdown Preview** hiển thị sắc nét toàn bộ công thức toán LaTeX và bảng biểu.
>
> **Phạm vi:** Toàn bộ **20 câu trắc nghiệm Chương 2 (BT 2.1 – BT 2.20)** theo *Bài tập Học máy v6* (ĐH Thủy Lợi), khớp chính xác khóa đáp án trang 38–39. Mỗi câu gồm: **Lý thuyết chuyên sâu đáp án đúng**, **Giải phẫu chi tiết từng phương án sai**, **Ví dụ minh họa / Tính tay**, và **Câu hỏi xoáy thi vấn đáp**.

---

## Bảng tra nhanh Đáp án Chương 2 (20 câu)

| Câu | Đáp án | Chủ đề cốt lõi | Câu | Đáp án | Chủ đề cốt lõi |
| :---: | :---: | :--- | :---: | :---: | :--- |
| **2.1** | **B** | Mục tiêu Linear Regression: dự báo giá trị liên tục | **2.11** | **D** | Tăng độ phức tạp $\to$ Training error thường giảm |
| **2.2** | **B** | Hồi quy tuyến tính đơn: $y = wx + b$ | **2.12** | **D** | Validation đánh giá khả năng tổng quát hóa |
| **2.3** | **B** | $w$ là trọng số của các features (weight) | **2.13** | **C** | Validation set được tách từ Training set |
| **2.4** | **C** | $b$ là Bias (intercept / hệ số chặn) | **2.14** | **C** | Mô hình tốt có Validation error nhỏ nhất |
| **2.5** | **B** | Hàm mất mát phổ biến nhất: MSE | **2.15** | **C** | K-Fold CV chia dữ liệu thành $K$ phần bằng nhau |
| **2.6** | **A** | Mục tiêu huấn luyện: Tối thiểu hóa MSE | **2.16** | **B** | Mỗi lần lặp K-Fold: 1 fold dùng để validation |
| **2.7** | **A** | Training error là sai số trên tập huấn luyện | **2.17** | **B** | Cross-validation đặc biệt hữu ích khi dữ liệu ít |
| **2.8** | **C** | Test error được tính trên Test set | **2.18** | **B** | Regularization nhằm giảm độ phức tạp mô hình |
| **2.9** | **B** | Overfitting: Train error thấp, Test error cao | **2.19** | **D** | Early Stopping dừng khi Validation error có xu hướng tăng |
| **2.10** | **B** | Underfitting: Train error cao, Test error cao | **2.20** | **C** | Regularized loss tối thiểu đồng thời Loss và Regularization term |

---

## Câu 2.1

> **Đề bài:** Mục tiêu của Linear Regression là:
> * A. Phân loại dữ liệu
> * **B. Dự báo giá trị liên tục**
> * C. Giảm số lượng dữ liệu
> * D. Tăng số chiều dữ liệu

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
**Linear Regression (Hồi quy tuyến tính)** là thuật toán nền tảng thuộc nhánh **Học có giám sát (Supervised Learning)**. Mô hình xây dựng một tổ hợp tuyến tính giữa các đặc trưng đầu vào $x = [x_1, x_2, \dots, x_d]^T$ và bộ trọng số $w = [w_1, w_2, \dots, w_d]^T$ cộng với hệ số chặn $b$:
$$\hat{y} = f(x) = w_1 x_1 + w_2 x_2 + \dots + w_d x_d + b = w^T x + b$$

* **Bản chất đầu ra:** Vì các biến $x_j$ và tham số $w_j, b$ đều thuộc tập số thực $\mathbb{R}$, giá trị dự đoán $\hat{y}$ là một **đại lượng số thực liên tục** ($\hat{y} \in \mathbb{R}$), có thể nhận bất kỳ giá trị nào trong $(-\infty, +\infty)$.
* **Ý nghĩa hình học của chữ "Linear":**
  * Với $1$ đặc trưng ($x_1$): đồ thị là một **đường thẳng** trong mặt phẳng 2D.
  * Với $2$ đặc trưng ($x_1, x_2$): đồ thị là một **mặt phẳng** trong không gian 3D.
  * Với $d \ge 3$ đặc trưng: đồ thị là một **siêu phẳng (hyperplane)** trong không gian $(d+1)$ chiều.
* **Ví dụ ứng dụng thực tế:** Dự đoán giá nhà từ diện tích, số phòng ngủ, khoảng cách tới trung tâm (Slide 2.1 tr. 3–14); dự đoán cân nặng từ chiều cao (Slide 2.1 tr. 15–16); dự báo doanh thu, nhiệt độ, lưu lượng nước.

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Phân loại dữ liệu (Sai):** Phân loại (Classification) dự đoán **nhãn lớp rời rạc** (ví dụ: Có/Không, Chó/Mèo, $0$–$9$). Nếu cố dùng Linear Regression cho phân loại nhị phân $\{0, 1\}$, đầu ra $\hat{y}$ có thể âm (như $-1{,}5$) hoặc vượt quá $1$ (như $+3{,}2$) nên không diễn giải được thành xác suất và rất nhạy với điểm ngoại lai. Để phân loại, ta dùng **Logistic Regression**, **Perceptron**, **SVM** hoặc **Cây quyết định phân loại**.
* **C. Giảm số lượng dữ liệu (Sai):** Huấn luyện mô hình không nhằm xóa bớt số mẫu (hàng) dữ liệu. Ngược lại, có nhiều mẫu huấn luyện sạch giúp ước lượng trọng số $w$ chính xác hơn và giảm nguy cơ Overfitting.
* **D. Tăng số chiều dữ liệu (Sai):** Tăng số chiều (tạo thêm cột đặc trưng mới như $x^2, x^3, x_1 x_2$) thuộc bước **Kỹ thuật tạo đặc trưng (Feature Engineering)** trước khi đưa vào mô hình, không phải mục tiêu của Linear Regression.

### 3. Câu hỏi xoáy khi thi vấn đáp
* *Hỏi:* Nếu mô hình có phương trình $\hat{y} = w_0 + w_1 x + w_2 x^2$ (vẽ ra đường cong Parabol), nó có còn là Linear Regression không?
* *Trả lời chốt:* **CÓ!** Chữ "Linear" trong Linear Regression là **tuyến tính theo các tham số trọng số $w$** (bậc nhất theo $w_0, w_1, w_2$), không bắt buộc tuyến tính theo biến gốc $x$. Chỉ cần coi $x^2$ là một đặc trưng mới, bài toán tối ưu theo $w$ vẫn hoàn toàn là Hồi quy tuyến tính!

---

## Câu 2.2

> **Đề bài:** Phương trình của mô hình hồi quy tuyến tính đơn có dạng:
> * A. $y = wx^2 + b$
> * **B. $y = wx + b$**
> * C. $y = \ln(x + b)$
> * D. $y = e^{wx + b}$

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
**Hồi quy tuyến tính đơn (Simple Linear Regression)** là trường hợp đơn giản nhất của Linear Regression khi chỉ có **đúng 1 biến độc lập (1 đặc trưng đầu vào)** $x$:
$$\hat{y} = wx + b$$
* $w$: **Hệ số góc (slope / weight)** — quyết định độ nghiêng của đường thẳng. Khi $x$ tăng thêm $1$ đơn vị thì $\hat{y}$ thay đổi đúng $w$ đơn vị ($w > 0$ đường dốc lên, $w < 0$ đường dốc xuống, $w = 0$ đường nằm ngang).
* $b$: **Hệ số chặn (intercept / bias)** — giao điểm của đường thẳng với trục tung $Oy$ (tại $x = 0$ thì $\hat{y} = b$).
* **Ví dụ Slide 2.1 (tr. 15–16):** Dự đoán cân nặng $y$ (kg) từ chiều cao $x$ (cm) thu được phương trình đường thẳng:
  $$\hat{y} = 0{,}55920496\, x - 33{,}73541021$$
  Với người cao $x = 155\text{ cm}$, cân nặng dự báo là $0{,}55920496 \times 155 - 33{,}73541021 \approx 52{,}94\text{ kg}$.

### 2. Giải phẫu chi tiết các phương án SAI
* **A. $y = wx^2 + b$ (Sai):** Đây là hàm **bậc hai theo $x$** (đồ thị là đường cong Parabol), không phải phương trình đường thẳng của hồi quy tuyến tính đơn.
* **C. $y = \ln(x + b)$ (Sai):** Hàm logarit không chỉ phi tuyến theo $x$ mà còn **phi tuyến theo chính tham số $b$** (vì $b$ nằm bên trong hàm $\ln$), đồng thời chỉ xác định khi $x + b > 0$.
* **D. $y = e^{wx + b}$ (Sai):** Hàm mũ tăng trưởng phi tuyến theo cả $x$ lẫn $(w, b)$, không phải đường thẳng.

---

## Câu 2.3

> **Đề bài:** Trong Linear Regression, $w$ thường biểu diễn:
> * A. Sai số mô hình
> * **B. Trọng số của các features (weight)**
> * C. Số lượng dữ liệu
> * D. Giá trị đầu ra

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
Trong mô hình tổng quát $\hat{y} = w_1 x_1 + w_2 x_2 + \dots + w_d x_d + b = w^T x + b$, vector $w = [w_1, w_2, \dots, w_d]^T \in \mathbb{R}^d$ là **vector trọng số (weight vector)** của các đặc trưng (features).
* **Vai trò diễn giải (Inference):**
  * **Dấu của $w_j$** cho biết chiều tác động: $w_j > 0$ (tỷ lệ thuận), $w_j < 0$ (tỷ lệ nghịch), $w_j = 0$ (đặc trưng thứ $j$ không ảnh hưởng đến dự báo).
  * **Độ lớn của $w_j$** cho biết mức thay đổi của $\hat{y}$ khi $x_j$ tăng thêm $1$ đơn vị **với điều kiện giữ cố định tất cả các đặc trưng còn lại** (*ceteris paribus*).
* **Ví dụ Slide 2.1 (tr. 14):** Bài toán giá nhà với 3 đặc trưng $(x_1\text{ diện tích}, x_2\text{ số phòng}, x_3\text{ khoảng cách trung tâm})$ có $w = \left[\frac{3}{70},\ \frac{46}{7},\ -\frac{4}{7}\right]^T$. Trọng số $w_3 = -\frac{4}{7} < 0$ phản ánh đúng thực tế: nhà càng xa trung tâm thêm $1\text{ km}$ thì giá giảm đi $\frac{4}{7}$ đơn vị.

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Sai số mô hình (Sai):** Sai số (phần dư — residual) ký hiệu là $e_i = y_i - \hat{y}_i$ (hoặc $\varepsilon_i$).
* **C. Số lượng dữ liệu (Sai):** Số lượng mẫu huấn luyện (số hàng) thường ký hiệu là $N$ (hoặc $m$).
* **D. Giá trị đầu ra (Sai):** Giá trị đầu ra thật ký hiệu là $y$, giá trị đầu ra mô hình dự đoán ký hiệu là $\hat{y}$.

---

## Câu 2.4

> **Đề bài:** Trong Linear Regression, $b$ thường được gọi là:
> * A. Weight
> * B. Learning rate
> * **C. Bias (intercept)**
> * D. Loss function

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)
Trong phương trình $\hat{y} = w^T x + b$, tham số vô hướng $b$ được gọi là **Bias (hệ số tự do)** hay **Intercept (hệ số chặn / tung độ gốc)**.
* **Tại sao bắt buộc cần $b$?** Nếu bỏ $b$ (tức ép $b = 0$), phương trình chỉ còn $\hat{y} = w^T x$, nghĩa là khi $x = 0$ thì bắt buộc $\hat{y} = 0$ — đường thẳng/siêu phẳng bị **đóng đinh đi qua gốc tọa độ $(0, 0)$**. Thêm $b$ giúp đường hồi quy tự do tịnh tiến lên/xuống để ôm sát dữ liệu thực tế (ví dụ cước mở cửa taxi khi chưa đi km nào, hoặc $b \approx -33{,}74$ trong bài toán chiều cao–cân nặng).
* **Thủ thuật Bias Trick (Slide 2.1 tr. 17–18):** Để không phải tính đạo hàm tách rời cho $b$, ta gắn thêm một đặc trưng hằng luôn bằng $1$ ($x_0 = 1$) vào vector đầu vào và gộp $b$ vào vector trọng số:
  $$\bar{x} = [1, x_1, \dots, x_d]^T, \qquad \bar{w} = [b, w_1, \dots, w_d]^T \implies \hat{y} = \bar{x}^T \bar{w}$$
  Nhờ đó toàn bộ công thức nghiệm ma trận vẫn dùng nguyên vẹn: $\bar{w}^* = (\bar{X}\bar{X}^T)^\dagger \bar{X}y$.

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Weight (Sai):** Là các hệ số $w_1, \dots, w_d$ nhân với từng đặc trưng $x_1, \dots, x_d$.
* **B. Learning rate (Sai):** Tốc độ học ký hiệu là $\eta$, điều khiển độ dài bước cập nhật trong Gradient Descent (Chương 3).
* **D. Loss function (Sai):** Hàm mất mát ký hiệu là $\mathcal{L}(w)$ hoặc $J(w)$, dùng đo sai lệch của mô hình trên tập dữ liệu.

### 3. Câu hỏi xoáy khi thi vấn đáp
* *Hỏi:* Khi dùng Bias Trick, lúc dự đoán cho một căn nhà mới ở tập Test, nếu tôi quên thêm số $1$ vào vector $x_{\text{test}}$ thì sao?
* *Trả lời chốt:* Phép nhân ma trận sẽ **báo lỗi lệch kích thước ngay lập tức** (vì $\bar{w}$ có $d + 1$ phần tử còn $x_{\text{test}}$ chỉ có $d$ phần tử). Luôn phải thêm đúng đặc trưng hằng $1$ ở cùng vị trí quy ước cho cả tập Train lẫn tập Test.

---

## Câu 2.5

> **Đề bài:** Hàm mất mát phổ biến nhất trong Linear Regression là:
> * A. Cross-Entropy
> * **B. Mean Squared Error (MSE)**
> * C. Accuracy
> * D. Hinge Loss

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
**Mean Squared Error (MSE)** — sai số bình phương trung bình — đo trung bình cộng của bình phương phần dư trên toàn bộ $N$ mẫu:
$$\mathrm{MSE}(w) = \frac{1}{N}\sum_{i=1}^{N}(y_i - \hat{y}_i)^2$$
Trong Slide 2.1 (tr. 9–11), hàm mất mát viết thêm hệ số $\frac{1}{2}$ (nửa MSE):
$$\mathcal{L}(w) = \frac{1}{2N}\sum_{i=1}^{N}(y_i - x_i^T w)^2 = \frac{1}{2N}\|y - X^T w\|_2^2$$

**Tại sao phải bình phương sai số $e_i = y_i - \hat{y}_i$?**
1. **Tránh triệt tiêu dấu âm dương:** Nếu cộng thô $\sum e_i$, lỗi $+10$ và $-10$ cộng lại bằng $0$. Hơn nữa nếu tối thiểu hóa $e_i$ trực tiếp thì cho $\hat{y}_i \to +\infty$ sẽ đẩy $e_i \to -\infty$ (vô nghĩa).
2. **Trơn, khả vi mọi nơi và lồi toàn cục:** Đồ thị $\mathcal{L}(w)$ có dạng chiếc bát parabol nhiều chiều, có đạo hàm tại mọi $w$ nên đặt đạo hàm bằng $0$ giải thẳng ra nghiệm tối ưu toàn cục.
3. **Hệ số $\frac{1}{2}$:** Chỉ là hằng số dương giúp triệt tiêu số $2$ khi đạo hàm bậc hai, hoàn toàn không làm thay đổi nghiệm $w^*$.

**Ví dụ tính tay nhanh:** Hai mẫu có sai số lần lượt là $+1\text{ kg}$ và $-3\text{ kg}$:
$$\mathrm{MSE} = \frac{1^2 + (-3)^2}{2} = \frac{1 + 9}{2} = 5\ (\text{kg}^2) \implies \mathrm{RMSE} = \sqrt{5} \approx 2{,}236\text{ kg}$$
*(Lấy căn bậc hai ra RMSE giúp đưa sai số về lại đúng đơn vị đo gốc là kg!)*

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Cross-Entropy (Sai):** Hàm mất mát của bài toán **Phân loại xác suất** (Logistic Regression, Mạng nơ-ron phân lớp), đo khoảng cách giữa xác suất dự đoán $p \in (0, 1)$ và nhãn $y \in \{0, 1\}$.
* **C. Accuracy (Sai):** Là **thước đo đánh giá** tỷ lệ đoán đúng nhãn trong **Phân loại**, không dùng cho hồi quy và không khả vi.
* **D. Hinge Loss (Sai):** Có dạng $\max(0, 1 - y_i f(x_i))$, là hàm mất mát của **Soft-margin SVM** (Chương 5) để phạt vi phạm lề phân loại.

---

## Câu 2.6

> **Đề bài:** Mục tiêu của quá trình huấn luyện Linear Regression là:
> * **A. Tối thiểu hóa MSE**
> * B. Tối đa hóa MSE
> * C. Tăng số lượng feature
> * D. Giảm kích thước dữ liệu

**Đáp án đúng: A**

### 1. Lý thuyết chuyên sâu về đáp án đúng (A)
Huấn luyện (training / fitting) Linear Regression chính là bài toán tối ưu tìm bộ trọng số $w^*$ sao cho hàm mất mát MSE (hoặc $\mathcal{L}(w)$) đạt giá trị **nhỏ nhất**:
$$w^* = \arg\min_w \mathcal{L}(w) = \arg\min_w \frac{1}{2N}\|y - X^T w\|_2^2$$

**Con đường tìm nghiệm dạng đóng (Slide 2.1 tr. 12–13):**
* Tính đạo hàm (gradient) theo $w$ (theo quy ước Slide xếp mỗi mẫu là 1 cột, $X \in \mathbb{R}^{d \times N}$):
  $$\frac{\nabla \mathcal{L}(w)}{\nabla w} = \frac{1}{N} X(X^T w - y)$$
* Cho đạo hàm bằng $0$ thu được **Phương trình chuẩn (Normal Equation)**:
  $$XX^T w = Xy$$
* **Nghiệm tối ưu:**
  * Nếu $XX^T$ khả nghịch ($\det(XX^T) \ne 0$): nghiệm duy nhất $w^* = (XX^T)^{-1}Xy$.
  * Tổng quát (kể cả khi $XX^T$ suy biến do đa cộng tuyến hoặc $N < d$): dùng **giả nghịch đảo Moore–Penrose** $w^* = (XX^T)^\dagger Xy$.
  *(Lưu ý: Nếu xếp mỗi mẫu là 1 hàng như trong Python/NumPy thì phương trình chuẩn là $X^T X w = X^T y$ và $w^* = (X^T X)^\dagger X^T y$.)*

### 2. Giải phẫu chi tiết các phương án SAI
* **B. Tối đa hóa MSE (Sai):** Làm MSE lớn nhất là cố tình đẩy đường dự báo đi xa nhất có thể khỏi các điểm dữ liệu (sai hoàn toàn).
* **C. Tăng số lượng feature (Sai):** Số đặc trưng là đầu vào cố định của dữ liệu, không phải mục tiêu tối ưu của quá trình huấn luyện.
* **D. Giảm kích thước dữ liệu (Sai):** Huấn luyện là học tham số $w$, không phải xóa bớt mẫu.

---

## Câu 2.7

> **Đề bài:** Training error là gì?
> * **A. Sai số trên tập huấn luyện**
> * B. Sai số trên tập kiểm tra
> * C. Sai số trên validation set
> * D. Sai số trung bình của toàn bộ dữ liệu

**Đáp án đúng: A**

### 1. Lý thuyết chuyên sâu về đáp án đúng (A)
**Training error** là mức độ sai khác giữa giá trị thật $y$ và giá trị dự đoán $\hat{y}$ (thường tính bằng hàm mất mát MSE) đo **trực tiếp trên chính tập dữ liệu huấn luyện (Training set)** đã dùng để tìm $w$:
$$\text{Train Error} = \frac{1}{N_{\text{train}}}\sum_{i \in \text{Train}} \|y_i - \hat{y}_i\|_2^2$$
* **Ý nghĩa:** Cho biết mô hình có đủ năng lực để học quy luật trên dữ liệu đã thấy hay không. Nếu ngay cả Training error cũng rất cao $\Rightarrow$ cảnh báo **Underfitting** hoặc tối ưu chưa hội tụ.
* **Giới hạn:** Training error rất thấp (thậm chí bằng $0$) **không đảm bảo** mô hình tốt, vì mô hình có thể đang học vẹt cả nhiễu (**Overfitting**).

### 2. Giải phẫu chi tiết các phương án SAI
* **B. Sai số trên tập kiểm tra (Sai):** Đó là **Test error**.
* **C. Sai số trên validation set (Sai):** Đó là **Validation error**.
* **D. Sai số trung bình của toàn bộ dữ liệu (Sai):** Tuyệt đối không trộn chung dữ liệu đã học (Train) với dữ liệu chưa học (Validation/Test) thành một con số duy nhất.

---

## Câu 2.8

> **Đề bài:** Test error được tính trên tập dữ liệu nào?
> * A. Training set
> * B. Validation set
> * **C. Test set**
> * D. Toàn bộ dữ liệu

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)
**Test error** được tính trên **Test set** — tập dữ liệu độc lập được tách riêng và "khóa kín" ngay từ đầu:
$$\text{Test Error} = \frac{1}{N_{\text{test}}}\sum_{i \in \text{Test}} \|y_i - \hat{y}_i\|_2^2$$
* **Kỷ luật sắt của Test set:** Test set **không tham gia** vào việc học trọng số $w$, **không tham gia** vào việc chọn siêu tham số (bậc đa thức, $\lambda$), và **không tham gia** vào việc fit bước tiền xử lý (`StandardScaler`, `PCA`). Nó chỉ được mở ra chấm đúng **1 lần cuối cùng** sau khi mọi quyết định đã chốt để ước lượng khách quan khả năng tổng quát hóa của mô hình ngoài thực tế.

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Training set (Sai):** Dùng để học trọng số $w$ (cho ra Training error).
* **B. Validation set (Sai):** Dùng để chọn mô hình/siêu tham số (cho ra Validation error).
* **D. Toàn bộ dữ liệu (Sai):** Gộp cả Train vào Test làm rò rỉ dữ liệu, khiến con số báo cáo bị lạc quan giả tạo.

---

## Câu 2.9

> **Đề bài:** Một mô hình được xem là overfitting khi:
> * A. Training error cao, test error thấp
> * **B. Training error thấp, test error cao**
> * C. Training error cao, test error cao
> * D. Training error thấp, test error thấp

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
**Overfitting (Quá khớp)** xảy ra khi mô hình khớp quá chặt vào từng chi tiết và cả **nhiễu ngẫu nhiên** trong tập huấn luyện, dẫn đến mất khả năng tổng quát hóa trên dữ liệu mới (Slide 2.2 tr. 6–10).
* **Dấu hiệu định lượng:** Training error rất thấp (có thể sát $0$), nhưng Test error (hoặc Validation error) lại rất cao $\implies$ khoảng cách tổng quát hóa $\Delta_{\text{gen}} = E_{\text{test}} - E_{\text{train}}$ rất lớn.
* **Ví dụ kinh điển (Slide 2.2 tr. 4–5):** Dùng đa thức nội suy Lagrange bậc $8$ hoặc bậc $16$ cho $30$ điểm dữ liệu có nhiễu: đường cong uốn lượn gắt đi qua sát mọi điểm đỏ (Train), nhưng vọt mạnh lên xuống ở vùng điểm vàng (Test).
* **Hai nguyên nhân chính (Slide 2.2 tr. 8):** (1) Lượng dữ liệu huấn luyện quá nhỏ; hoặc (2) Độ phức tạp mô hình quá cao.

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Training error cao, test error thấp (Sai):** Slide 2.2 trang 10 lưu ý trường hợp này **hiếm khi xảy ra** (thường chỉ do tập Test quá nhỏ và vô tình gặp toàn mẫu dễ).
* **C. Training error cao, test error cao (Sai):** Đây là dấu hiệu của **Underfitting (Thiếu khớp)**.
* **D. Training error thấp, test error thấp (Sai):** Đây là trạng thái lý tưởng **Good Fit (Khớp tốt)**.

---

## Câu 2.10

> **Đề bài:** Một mô hình được xem là underfitting khi:
> * A. Training error thấp, test error cao
> * **B. Training error cao, test error cao**
> * C. Training error thấp, test error thấp
> * D. Training error cao, test error thấp

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
**Underfitting (Thiếu khớp)** xảy ra khi mô hình quá đơn giản (độ phức tạp quá thấp, ví dụ dùng đường thẳng bậc 1 cho dữ liệu cong bậc 3, hoặc vặn hệ số phạt $\lambda$ quá lớn ép mọi trọng số về $0$). Vì không đủ linh hoạt để nắm bắt ngay cả quy luật chính của dữ liệu, mô hình sai nhiều trên **cả tập Train lẫn tập Test**.
* **Cách khắc phục Underfitting:** Tăng độ phức tạp mô hình (tăng bậc đa thức, thêm tầng/nơ-ron), bổ sung thêm đặc trưng có ích, giảm bớt mức phạt điều chuẩn $\lambda$, hoặc huấn luyện đủ số vòng lặp.

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Training error thấp, test error cao (Sai):** Dấu hiệu của **Overfitting**.
* **C. Training error thấp, test error thấp (Sai):** Dấu hiệu của **Good Fit**.
* **D. Training error cao, test error thấp (Sai):** Trường hợp hiếm gặp, không phải Underfitting.

### 3. Câu hỏi xoáy khi thi vấn đáp
* *Hỏi:* Mô hình A có $E_{\text{train}} = 24$, $E_{\text{val}} = 25$ (chênh lệch chỉ bằng $1$). Có kết luận được mô hình A tốt không?
* *Trả lời chốt:* **Không!** Chênh lệch $\Delta_{\text{gen}}$ nhỏ là điều kiện cần nhưng **chưa đủ**. Vì bản thân cả hai lỗi $24$ và $25$ đều ở mức rất cao nên mô hình A đang bị **Underfitting nặng**. Phải đọc đồng thời cả mức lỗi tuyệt đối lẫn khoảng cách chênh lệch.

---

## Câu 2.11

> **Đề bài:** Khi độ phức tạp của mô hình tăng lên, training error thường:
> * A. Không đổi
> * B. Dao động ngẫu nhiên
> * C. Tăng
> * **D. Giảm**

**Đáp án đúng: D**

### 1. Lý thuyết chuyên sâu về đáp án đúng (D)
Khi tăng độ phức tạp mô hình (ví dụ tăng bậc đa thức $d$ từ $1 \to 2 \to 4 \to 8 \to 16$), lớp hàm mới chứa trọn lớp hàm cũ (mọi đường thẳng đều là đa thức bậc $2$ có $w_2 = 0$). Do đó, mô hình phức tạp hơn có nhiều "bậc tự do" hơn để uốn lượn bám sát các điểm dữ liệu huấn luyện $\implies$ **Training error có xu hướng giảm dần** (theo định lý nội suy Lagrange, với $N$ điểm phân biệt, đa thức bậc $N - 1$ có thể đẩy Training error về đúng $0$).
* **So sánh 2 đường lỗi trên đồ thị Slide 2.2 trang 14:**
  * **Đường Training error:** Giảm dần khi bậc đa thức tăng.
  * **Đường Validation / Test error:** Có dạng **hình chữ U** — ban đầu giảm cùng Training error (thoát khỏi vùng Underfitting), chạm đáy ở vùng Good Fit (bậc 3–4 trên hình slide), rồi quay đầu tăng vọt lên (rơi vào vùng Overfitting).

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Không đổi (Sai):** Chỉ xảy ra trong trường hợp đặc biệt lỗi Train đã chạm $0$ từ trước; thông thường tăng độ phức tạp làm giảm Training error.
* **B. Dao động ngẫu nhiên (Sai):** Khi tối ưu chính xác trên cùng tập Train, xu hướng của Training error là giảm đơn điệu chứ không dao động ngẫu nhiên.
* **C. Tăng (Sai):** Ngược hoàn toàn với bản chất toán học của việc mở rộng lớp hàm.

---

## Câu 2.12

> **Đề bài:** Validation được sử dụng để:
> * A. Giảm số lượng feature
> * B. Chuẩn hóa dữ liệu
> * C. Tăng kích thước dữ liệu
> * **D. Đánh giá khả năng tổng quát hóa của mô hình**

**Đáp án đúng: D**

### 1. Lý thuyết chuyên sâu về đáp án đúng (D)
Trong quá trình xây dựng mô hình, ta chỉ được phép nhìn dữ liệu huấn luyện (không được chạm Test set). Vậy làm sao biết mô hình bậc 2, bậc 4 hay bậc 8 sẽ hoạt động tốt nhất ngoài thực tế?
Ta dùng **Validation set** như một **"đề thi thử"** độc lập với tập Train dùng để học $w$:
* Đánh giá khả năng **tổng quát hóa (generalization)** của từng mô hình ứng viên trên dữ liệu chưa dùng để fit.
* Làm cơ sở khách quan để **chọn mô hình & siêu tham số** (bậc đa thức $d$, hệ số điều chuẩn $\lambda$, thời điểm dừng Early Stopping).

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Giảm số lượng feature (Sai):** Là vai trò của chọn lọc đặc trưng (LASSO) hoặc giảm chiều (PCA).
* **B. Chuẩn hóa dữ liệu (Sai):** Là bước tiền xử lý và các thống kê $(\mu, \sigma)$ phải học từ **Training set**, không phải Validation set.
* **C. Tăng kích thước dữ liệu (Sai):** Validation chỉ là tách một phần dữ liệu có sẵn ra để kiểm định, không tạo thêm mẫu mới.

---

## Câu 2.13

> **Đề bài:** Validation set được lấy từ đâu?
> * A. Test set
> * B. Toàn bộ dữ liệu
> * **C. Training set**
> * D. Dữ liệu mới

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)
Theo đúng sơ đồ chia 3 tập chuẩn (Slide 2.2 tr. 11–12):
1. Từ kho dữ liệu ban đầu, tách riêng **Test set** và khóa kín lại.
2. Lấy **Training set ban đầu ($X$)** chia thành 2 tập không giao nhau:
   * **Validation set ($Y$):** một tập con nhỏ trích từ $X$ (ví dụ trong Slide 2.2 tr. 14: từ 30 điểm Train ban đầu, lấy ngẫu nhiên 10 điểm làm Validation).
   * **Training set mới ($Z = X \setminus Y$):** phần còn lại (20 điểm) để học các hệ số $w$.

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Test set (Sai):** Tuyệt đối cấm đụng vào Test set vì sẽ gây rò rỉ thông tin đánh giá cuối cùng.
* **B. Toàn bộ dữ liệu (Sai):** Toàn bộ dữ liệu bao gồm cả Test set; nếu lấy chung sẽ phá vỡ tính độc lập của Test set.
* **D. Dữ liệu mới (Sai):** Không bắt buộc phải thu thập thêm dữ liệu mới ngoài đời mới có tập Validation.

---

## Câu 2.14

> **Đề bài:** Mô hình tốt thường là mô hình có:
> * A. Validation error lớn nhất
> * B. Training error lớn nhất
> * **C. Validation error nhỏ nhất**
> * D. Test error lớn nhất

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)
Khi thử nghiệm lần lượt nhiều mô hình ứng viên từ đơn giản đến phức tạp trên tập Train mới $Z$, ta tính Validation error của từng mô hình trên tập Validation $Y$. Mô hình đạt **Validation error nhỏ nhất** (đồng thời có Training error thấp) được chọn làm mô hình tốt nhất vì nó cho dự báo chính xác nhất trên dữ liệu chưa dùng để huấn luyện (Slide 2.2 tr. 13).
* **Chú ý chiều tối ưu:** Nếu thước đo là **sai số / hàm mất mát** (MSE, RMSE, MAE) $\to$ chọn **nhỏ nhất** ($\arg\min$). Nếu thước đo là **điểm thưởng** ($R^2$, NSE, Accuracy, F1) $\to$ chọn **lớn nhất** ($\arg\max$).

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Validation error lớn nhất (Sai):** Lỗi kiểm định lớn nhất nghĩa là mô hình dự đoán tệ nhất trên dữ liệu mới.
* **B. Training error lớn nhất (Sai):** Lỗi lớn nhất ngay trên tập học là mô hình chưa học được gì (Underfitting nặng).
* **D. Test error lớn nhất (Sai):** Vừa sai về chiều (lỗi lớn là kém), vừa sai nguyên tắc (không dùng Test set để chọn mô hình).

---

## Câu 2.15

> **Đề bài:** Trong K-Fold Cross Validation, dữ liệu được chia thành:
> * A. 2 phần
> * B. 3 phần
> * **C. K phần bằng nhau**
> * D. N phần ngẫu nhiên

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)
Trong **K-Fold Cross-Validation** (Slide 2.2 tr. 16), tập huấn luyện $X$ (sau khi đã tách riêng Test set) được chia thành **$K$ tập con (fold) không giao nhau và có kích thước bằng nhau** (hoặc gần bằng nhau, chênh tối đa 1 mẫu nếu $N$ không chia hết cho $K$):
$$X = \{X_1, X_2, \dots, X_K\}$$
* Thông thường chọn $K = 5$ hoặc $K = 10$.
* Ví dụ: Tập phát triển có $100$ mẫu và $K = 5 \implies$ chia thành $5$ fold rời nhau, mỗi fold đúng $20$ mẫu.

### 2. Giải phẫu chi tiết các phương án SAI
* **A. 2 phần (Sai):** Chỉ là trường hợp riêng $K = 2$, không phải định nghĩa tổng quát.
* **B. 3 phần (Sai):** Chỉ là trường hợp riêng $K = 3$.
* **D. N phần ngẫu nhiên (Sai):** Trường hợp $K = N$ (mỗi fold đúng 1 mẫu) là biến thể đặc biệt gọi là **LOOCV (Leave-One-Out Cross-Validation)**, và cách chia mỗi mẫu 1 phần là xác định chứ không phải "ngẫu nhiên".

---

## Câu 2.16

> **Đề bài:** Trong K-Fold Cross Validation, ở mỗi lần lặp:
> * A. Tất cả dữ liệu đều dùng để train
> * **B. Một fold dùng để validation**
> * C. Một fold dùng để test
> * D. Không cần validation

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
Thuật toán K-Fold xoay vòng qua đúng $K$ lần lặp. Tại lần lặp thứ $k$ ($k = 1, 2, \dots, K$):
* Giữ đúng **1 fold ($X_k$) làm Validation set** để chấm lỗi $E_k$.
* Gộp **$K - 1$ fold còn lại ($X \setminus X_k$) làm Training set** để huấn luyện mô hình mới $M_k$ từ đầu.
* Cuối cùng tính lỗi trung bình của cấu hình:
  $$\bar{E}_{\mathrm{CV}} = \frac{1}{K}\sum_{k=1}^{K} E_k$$

**Ví dụ tính tay:** Tập phát triển $100$ mẫu, $K = 5$, thử $H = 3$ cấu hình $\lambda$. Mỗi lượt học trên $80$ mẫu (4 fold) và chấm trên $20$ mẫu (1 fold). Nếu 5 lỗi của cấu hình 1 là $2, 3, 4, 2, 4$ thì $\bar{E}_{\mathrm{CV}} = 15/5 = 3{,}0$. Tổng số lượt `fit` để chọn là $K \times H = 15$ lượt (cộng thêm $1$ lượt `fit` chốt cấu hình thắng cuộc trên cả $100$ mẫu thành $16$ lượt).

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Tất cả dữ liệu đều dùng để train (Sai):** Nếu train hết cả $K$ fold thì không còn dữ liệu độc lập nào để tính lỗi kiểm định.
* **C. Một fold dùng để test (Sai):** Các fold xoay vòng phục vụ việc chọn mô hình/siêu tham số nên đóng vai trò **Validation**; **Test set** cuối cùng phải giữ riêng ngoài vòng K-Fold.
* **D. Không cần validation (Sai):** Trái hoàn toàn với mục đích của K-Fold CV.

---

## Câu 2.17

> **Đề bài:** Cross-validation đặc biệt hữu ích khi:
> * A. Có rất nhiều dữ liệu
> * **B. Dữ liệu ít**
> * C. Không có nhiễu
> * D. Chỉ có một feature

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
Theo Slide 2.2 trang 15, khi **dữ liệu ít**, việc cắt cố định một tập Validation duy nhất (Hold-out) gặp thế kẹt:
* Nếu cắt Validation lớn $\to$ tập Train còn lại quá ít, mô hình không đủ mẫu để học tốt.
* Nếu cắt Validation quá nhỏ $\to$ điểm đánh giá rất nhạy với may rủi (hên xui), dễ chọn nhầm mô hình chỉ khớp ảo vào vài điểm Validation đó.

**K-Fold Cross-Validation** giải quyết triệt để vấn đề này: mọi mẫu trong tập phát triển đều được dùng để học ($K-1$ lần) và đều được đánh giá kiểm định ($1$ lần), tận dụng tối đa từng mẫu dữ liệu và cho điểm trung bình ổn định hơn nhiều.

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Có rất nhiều dữ liệu (Sai):** Khi có hàng trăm nghìn / hàng triệu mẫu, một lần cắt Hold-out đã đủ lớn và ổn định, còn chạy K-Fold sẽ tốn thời gian huấn luyện gấp $K$ lần (nhược điểm Slide 2.2 tr. 17).
* **C. Không có nhiễu (Sai):** Cross-validation hoạt động trên dữ liệu thực tế có nhiễu bình thường.
* **D. Chỉ có một feature (Sai):** Cross-validation chia theo **số lượng mẫu (hàng)**, không phụ thuộc số lượng đặc trưng (cột).

---

## Câu 2.18

> **Đề bài:** Regularization nhằm mục đích chính là:
> * A. Tăng số lượng dữ liệu
> * **B. Giảm độ phức tạp mô hình**
> * C. Tăng số lượng tham số
> * D. Loại bỏ training set

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
**Regularization (Điều chuẩn)** là tập hợp các kỹ thuật (như Early Stopping, LASSO L1, Ridge L2) nhằm **giảm độ phức tạp hiệu dụng của mô hình** (kìm không cho các trọng số $w_j$ phình quá to để bám theo nhiễu), từ đó **tránh Overfitting** và nâng cao khả năng tổng quát hóa trên dữ liệu mới (Slide 2.2 tr. 18).
* **Triết lý đánh đổi:** Regularization chủ động *chấp nhận hy sinh một chút độ chính xác trên Training set* (Training error có thể tăng nhẹ) để đổi lấy *Validation/Test error giảm xuống*.

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Tăng số lượng dữ liệu (Sai):** Tăng dữ liệu là Data Collection / Data Augmentation, không phải Regularization.
* **C. Tăng số lượng tham số (Sai):** Regularization làm giảm độ lớn tham số, thậm chí LASSO còn ép nhiều trọng số về đúng $0$ (giảm số tham số hoạt động).
* **D. Loại bỏ training set (Sai):** Vẫn luôn cần Training set để tính hàm mất mát dữ liệu $f(w)$.

---

## Câu 2.19

> **Đề bài:** Trong Early Stopping, khi nào quá trình huấn luyện nên dừng?
> * A. Khi test error giảm
> * B. Khi số epoch bằng 0
> * C. Khi training error tăng
> * **D. Khi validation error có xu hướng tăng**

**Đáp án đúng: D**

### 1. Lý thuyết chuyên sâu về đáp án đúng (D)
**Early Stopping (Dừng sớm)** theo dõi song song hai đường lỗi theo từng vòng lặp (epoch) trong quá trình tối ưu (Slide 2.2 tr. 19–20):
* Lúc đầu: cả Training error và Validation error cùng giảm.
* Đến điểm quá khớp: Training error tiếp tục giảm, nhưng **Validation error chạm đáy rồi bắt đầu có xu hướng tăng lên**.
* **Hành động chuẩn:** Dừng huấn luyện (thực tế thường kèm tham số `patience` chờ thêm vài epoch để tránh nhiễu nhất thời) và **khôi phục lại bộ trọng số tại đúng epoch có Validation error nhỏ nhất** (checkpoint tốt nhất).
* **Tại sao Early Stopping là một dạng Regularization?** Vì dừng sớm khi trọng số xuất phát gần $0$ sẽ giới hạn phạm vi dịch chuyển của $w$, không cho trọng số kịp phình to để học thuộc nhiễu.

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Khi test error giảm (Sai):** Vừa sai nguyên tắc (cấm nhìn Test set khi huấn luyện), vừa sai logic (lỗi đang giảm tức là mô hình đang học tốt lên).
* **B. Khi số epoch bằng 0 (Sai):** Epoch 0 là lúc mới khởi tạo, mô hình chưa học gì cả.
* **C. Khi training error tăng (Sai):** Trên tập Train, lỗi thường tiếp tục giảm ngay cả khi đã quá khớp nặng; tín hiệu bắt bệnh phải đọc trên **Validation error**.

---

## Câu 2.20

> **Đề bài:** Mục tiêu của regularized loss function là:
> * A. Chỉ tối thiểu hóa training error
> * B. Chỉ tối thiểu hóa regularization term
> * **C. Đồng thời tối thiểu hóa loss và regularization term**
> * D. Tăng số lượng feature

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)
Hàm mất mát có điều chuẩn (Regularized Loss Function) có dạng tổng quát (Slide 2.2 tr. 21–24):
$$f_{\text{reg}}(w) = \underbrace{f(w)}_{\text{Loss dữ liệu}} + \lambda \underbrace{R(w)}_{\text{Regularization term}}$$
Tối thiểu hóa $f_{\text{reg}}(w)$ đồng nghĩa với việc **cân bằng để đồng thời làm nhỏ cả lỗi khớp dữ liệu $f(w)$ lẫn độ phức tạp trọng số $R(w)$**, điều tiết bởi siêu tham số $\lambda > 0$:
* **LASSO (L1):** $R(w) = \|w\|_1 = \sum_{j=1}^d |w_j|$ — miền ràng buộc **hình thoi** có đỉnh nhọn trên trục tọa độ $\implies$ dễ ép nhiều $w_j = 0$ (**chọn lọc đặc trưng**).
* **Ridge (L2):** $R(w) = \|w\|_2^2 = \sum_{j=1}^d w_j^2$ — miền ràng buộc **hình tròn trơn** $\implies$ co đều các trọng số nhỏ về gần $0$, rất ổn định khi các biến tương quan cao (đa cộng tuyến) và giữ được nghiệm đóng $(XX^T + 2N\lambda I)^{-1}Xy$ luôn khả nghịch.
* **Kỷ luật thực hành:** Phải **chuẩn hóa đặc trưng** trước khi chạy LASSO/Ridge và thường **miễn phạt hệ số chặn $b$**.

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Chỉ tối thiểu hóa training error (Sai):** Ứng với $\lambda = 0$ (không có điều chuẩn), dễ gây Overfitting.
* **B. Chỉ tối thiểu hóa regularization term (Sai):** Ứng với $\lambda \to \infty$, ép mọi trọng số $w = 0$ dẫn đến **Underfitting nặng**.
* **D. Tăng số lượng feature (Sai):** Hàm mục tiêu chỉ tối ưu giá trị của vector trọng số $w$, không tăng số đặc trưng.