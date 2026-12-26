# CHƯƠNG 3: THUẬT TOÁN GRADIENT DESCENT, PERCEPTRON (PLA) & ĐÁNH GIÁ MÔ HÌNH PHÂN LỚP — CẨM NANG SIÊU CHI TIẾT

## MỤC LỤC CHƯƠNG 3

1. [Bức tranh tổng quan: Tại sao cần Gradient Descent?](#1-bức-tranh-tổng-quan-tại-sao-cần-gradient-descent)
2. [Giải phẫu Gradient Descent cho hàm 1 biến & Ví dụ chạy tay](#2-giải-phẫu-gradient-descent-cho-hàm-1-biến--ví-dụ-chạy-tay)
3. [Gradient Descent cho hàm nhiều biến & Ứng dụng cho Hồi quy Tuyến tính](#3-gradient-descent-cho-hàm-nhiều-biến--ứng-dụng-cho-hồi-quy-tuyến-tính)
4. [Tốc độ học (Learning Rate $\eta$) & Điều kiện dừng của thuật toán](#4-tốc-độ-học-learning-rate-eta--điều-kiện-dừng-của-thuật-toán)
5. [So sánh 3 biến thể kinh điển: BGD, SGD và Mini-batch GD](#5-so-sánh-3-biến-thể-kinh-điển-bgd-sgd-và-mini-batch-gd)
6. [Thuật toán Perceptron (PLA) — Cha đẻ của Mạng Nơ-ron Nhân tạo](#6-thuật-toán-perceptron-pla--cha-đẻ-của-mạng-nơ-ron-nhân-tạo)
7. [Hàm mất mát, Quy tắc cập nhật & Giới hạn của Perceptron](#7-hàm-mất-mát-quy-tắc-cập-nhật--giới-hạn-của-perceptron)
8. [Ví dụ chạy tay từng bước Thuật toán Perceptron (PLA)](#8-ví-dụ-chạy-tay-từng-bước-thuật-toán-perceptron-pla)
9. [Các độ đo đánh giá mô hình Phân lớp (Confusion Matrix, Accuracy, Precision, Recall, F1)](#9-các-độ-đo-đánh-giá-mô-hình-phân-lớp)
10. [Cài đặt Gradient Descent & Perceptron từ con số 0 bằng Python](#10-cài-đặt-gradient-descent--perceptron-từ-con-số-0-bằng-python)
11. [Giải chi tiết bài tập Trắc nghiệm (3.7 – 3.13) & Tự luận (3.21 – 3.25) Chương 3](#11-giải-chi-tiết-bài-tập-trắc-nghiệm--tự-luận-chương-3)

---

## 1. BỨC TRANH TỔNG QUAN: TẠI SAO CẦN GRADIENT DESCENT?

### 1.1. Khi phương pháp giải toán cấp 3 "bó tay"

Ở bậc phổ thông, khi muốn tìm **giá trị nhỏ nhất (Global Minimum)** của một hàm số $f(x)$, bạn luôn làm theo 2 bước:
1. Tính đạo hàm $f'(x)$.
2. Giải phương trình $f'(x) = 0$ để tìm các điểm cực trị, rồi lập bảng biến thiên.

Tuy nhiên, trong **Học máy (Machine Learning)**, phương pháp giải phương trình đạo hàm bằng $0$ thường **bất khả thi** vì **3 lý do chí mạng**:
1. **Dạng đạo hàm quá phức tạp:** Nhiều hàm mất mát (như Hồi quy Logistic hay Mạng Nơ-ron) chứa hàm mũ $e$, logarit, hàm lồng nhau $\implies$ Không có công thức nghiệm dạng đóng để giải $f'(x) = 0$.
2. **Số chiều dữ liệu quá lớn:** Một mô hình AI hiện đại có thể có hàng triệu, thậm chí hàng tỷ tham số ($w_1, w_2, \dots, w_{1.000.000}$) $\implies$ Không thể giải hệ 1 triệu phương trình hay tính ma trận nghịch đảo.
3. **Quá nhiều điểm dữ liệu:** Tập dữ liệu lên tới hàng chục triệu mẫu $\implies$ Không đủ RAM để nạp toàn bộ vào 1 phép tính đại số duy nhất.

$\implies$ Vì vậy, thay vì cố gắng "nhảy 1 phát tới ngay đích", ta chấp nhận **đi bộ từng bước nhỏ** để tiến dần về điểm cực tiểu. Đó chính là triết lý của thuật toán lặp **Hạ Gradient (Gradient Descent - GD)**!

---

## 2. GIẢI PHẪU GRADIENT DESCENT CHO HÀM 1 BIẾN & VÍ DỤ CHẠY TAY

### 2.1. Trực giác từ đồ thị Parabol $f(x) = \frac{1}{2}(x - 1)^2 - 2$

Hãy quan sát hàm số $f(x) = \frac{1}{2}(x - 1)^2 - 2$. Điểm cực tiểu (đáy parabol) nằm tại $x^* = 1$ (có $f'(1) = 0$).
Bây giờ hãy để ý **dấu của đạo hàm** $f'(x) = x - 1$ ở hai bên đáy $x^* = 1$:

* **Nếu ta đang đứng ở BÊN TRÁI đáy** (ví dụ $x_t = -1 < 1$):
  * Đường tiếp tuyến đang **dốc xuống** $\implies$ Đạo hàm mang dấu **ÂM** ($f'(-1) = -2 < 0$).
  * Để tiến về đáy $x^* = 1$, ta cần **TĂNG $x_t$ lên** (đi sang phải).
* **Nếu ta đang đứng ở BÊN PHẢI đáy** (ví dụ $x_t = 3 > 1$):
  * Đường tiếp tuyến đang **dốc lên** $\implies$ Đạo hàm mang dấu **DƯƠNG** ($f'(3) = +2 > 0$).
  * Để tiến về đáy $x^* = 1$, ta cần **GIẢM $x_t$ xuống** (đi sang trái).

**Quy luật vàng rút ra:**
* Khi $f'(x_t) < 0 \implies$ cần **cộng thêm** một lượng dương để đi sang phải.
* Khi $f'(x_t) > 0 \implies$ cần **trừ đi** một lượng dương để đi sang trái.

$\implies$ Cả 2 trường hợp gộp lại thành **DUY NHẤT 1 CÔNG THỨC**:

$$
x_{t+1} = x_t - \eta \cdot f'(x_t)
$$

*(Dấu **TRỪ ($-$)** chính là bí quyết giúp thuật toán luôn tự động đi **NGƯỢC CHIỀU ĐẠO HÀM** — tức là luôn trượt xuống dốc về phía đáy!)*

### 2.2. Ví dụ chạy tay từng bước (Từ Slide bài giảng)

**Đề bài:** Tìm cực tiểu của hàm số $f(x) = x^2 + 5\sin(x)$ bằng Gradient Descent.
* Đạo hàm: $f'(x) = 2x + 5\cos(x)$.
* Công thức cập nhật: $x_{t+1} = x_t - \eta (2x_t + 5\cos(x_t))$.
* Giả sử khởi tạo $x_0 = 5$, chọn tốc độ học $\eta = 0.1$.

**Chạy từng bước:**
* **Vòng lặp 1 ($t = 0$):**
  * $f'(5) = 2(5) + 5\cos(5) \approx 10 + 5(0.2837) = 11.418$.
  * $x_1 = 5 - 0.1 \times 11.418 = \mathbf{3.858}$.
* **Vòng lặp 2 ($t = 1$):**
  * $f'(3.858) = 2(3.858) + 5\cos(3.858) \approx 7.716 + 5(-0.753) = 3.951$.
  * $x_2 = 3.858 - 0.1 \times 3.951 = \mathbf{3.463}$.
* **Vòng lặp 3 ($t = 2$):**
  * $f'(3.463) = 2(3.463) + 5\cos(3.463) \approx 6.926 + 5(-0.948) = 2.186$.
  * $x_3 = 3.463 - 0.1 \times 2.186 = \mathbf{3.244}$.

*(Cứ tiếp tục chạy khoảng 15–20 vòng, $x_t$ sẽ hội tụ êm ái về điểm cực tiểu địa phương $x^* \approx -1.11$ với đạo hàm $|f'(x^*)| < 10^{-3}$!).*

> **Cảnh báo quan trọng:** Với các hàm **không lồi** như $f(x) = x^2 + 5\sin(x)$ (có nhiều thung lũng lồi lõm), điểm hội tụ phụ thuộc vào **điểm khởi tạo $x_0$**. Nếu khởi tạo không tốt, GD có thể dừng ở **cực tiểu địa phương (Local Minimum)** thay vì cực tiểu toàn cục (Global Minimum).

---

## 3. GRADIENT DESCENT CHO HÀM NHIỀU BIẾN & ỨNG DỤNG CHO HỒI QUY TUYẾN TÍNH

### 3.1. Mở rộng sang không gian nhiều chiều

Trong thực tế, hàm mất mát phụ thuộc vào một **vector trọng số** $\mathbf{w} = [w_0, w_1, \dots, w_d]^T$.
Lúc này, đạo hàm của hàm nhiều biến $f(\mathbf{w})$ là một **vector các đạo hàm riêng**, gọi là **Gradient**, ký hiệu là $\nabla_{\mathbf{w}} f(\mathbf{w})$:

$$
\nabla_{\mathbf{w}} f(\mathbf{w}) = \begin{bmatrix} \frac{\partial f}{\partial w_0} \\ \frac{\partial f}{\partial w_1} \\ \vdots \\ \frac{\partial f}{\partial w_d} \end{bmatrix}
$$

* **Ý nghĩa hình học:** Vector Gradient $\nabla_{\mathbf{w}} f(\mathbf{w})$ luôn chỉ theo **hướng làm hàm số tăng nhanh nhất** (hướng leo dốc thẳng đứng nhất).
* Do đó, hướng ngược lại $-\nabla_{\mathbf{w}} f(\mathbf{w})$ là **hướng làm hàm số giảm nhanh nhất** (hướng tụt dốc nhanh nhất).

**Công thức cập nhật Gradient Descent cho hàm nhiều biến:**

$$
\mathbf{w}_{t+1} = \mathbf{w}_t - \eta \nabla_{\mathbf{w}} f(\mathbf{w}_t)
$$

### 3.2. Áp dụng cho bài toán Hồi quy Tuyến tính (Linear Regression)

* **Hàm mất mát MSE:**
  $$
  \mathcal{L}(\mathbf{w}) = \frac{1}{2N} \|\mathbf{y} - \mathbf{X}\mathbf{w}\|_2^2
  $$
* **Gradient của hàm mất mát:**
  $$
  \nabla_{\mathbf{w}} \mathcal{L}(\mathbf{w}) = \frac{1}{N} \mathbf{X}^T (\mathbf{X}\mathbf{w} - \mathbf{y})
  $$
* **Quy tắc cập nhật ở mỗi vòng lặp:**
  $$
  \mathbf{w}_{t+1} = \mathbf{w}_t - \frac{\eta}{N} \mathbf{X}^T (\mathbf{X}\mathbf{w}_t - \mathbf{y})
  $$

---

## 4. TỐC ĐỘ HỌC (LEARNING RATE $\eta$) & ĐIỀU KIỆN DỪNG CỦA THUẬT TOÁN

### 4.1. Ảnh hưởng sống còn của Learning Rate ($\eta$)

Learning rate $\eta > 0$ quyết định **độ dài bước nhảy** ở mỗi lần cập nhật. Hãy xét ví dụ hàm $f(x) = x^2$ (đáy tại $x^* = 0$, đạo hàm $f'(x) = 2x$), bắt đầu từ $x_0 = 4$:

1. **Trường hợp 1: $\eta$ QUÁ NHỎ (ví dụ $\eta = 0.001$):**
   * $x_1 = 4 - 0.001(8) = 3.992$, $x_2 = 3.984 \dots$
   * **Hậu quả:** Thuật toán tiến về đáy cực kỳ chậm chạp, tốn hàng nghìn vòng lặp (tốn thời gian, tài nguyên tính toán), và dễ bị dừng sớm trước khi kịp tới đáy.

2. **Trường hợp 2: $\eta$ QUÁ LỚN (ví dụ $\eta = 1.1$):**
   * $x_1 = 4 - 1.1(8) = -4.8$ *(nhảy vọt qua đáy $0$ sang tận $-4.8$!)*
   * $x_2 = -4.8 - 1.1(-9.6) = +5.76$ *(càng ngày càng xa đáy!)*
   * $x_3 = -6.912 \to +\infty$
   * **Hậu quả:** Hàm mất mát **dao động dữ dội hoặc phân kỳ (tăng vọt ra vô cùng / tràn số `NaN`)**, không bao giờ hội tụ.

3. **Trường hợp 3: $\eta$ HỢP LÝ (ví dụ $\eta = 0.2$):**
   * $x_1 = 4 - 0.2(8) = 2.4 \to x_2 = 1.44 \to x_3 = 0.864 \to \dots \to 0$.
   * **Kết quả:** Hàm mất mát giảm nhanh, mượt mà và hội tụ ổn định về đúng đáy $x^* = 0$.

### 4.2. Điều kiện dừng của thuật toán Gradient Descent

Thuật toán sẽ dừng lại khi thỏa mãn **một trong các điều kiện** sau:
1. **Độ lớn Gradient đủ nhỏ:** $\|\nabla f(\mathbf{w}_t)\|_2 < \epsilon$ (ví dụ $\epsilon = 10^{-5}$), chứng tỏ mặt đất đã phẳng lì (đã tới cực tiểu).
2. **Độ thay đổi của trọng số hoặc hàm mất mát quá nhỏ:** $|f(\mathbf{w}_{t+1}) - f(\mathbf{w}_t)| < \epsilon$ hoặc $\|\mathbf{w}_{t+1} - \mathbf{w}_t\|_2 < \epsilon$.
3. **Đạt số vòng lặp tối đa (Max Epochs / Iterations):** Ví dụ chạy tối đa $1.000$ vòng lặp để tránh vòng lặp vô hạn.

---

## 5. SO SÁNH 3 BIẾN THỂ KINH ĐIỂN: BGD, SGD VÀ MINI-BATCH GD

Khi tập dữ liệu có $N$ mẫu, việc tính Gradient ở mỗi bước có 3 chiến lược khác nhau (Đây là câu hỏi cực kỳ hay ra thi tự luận & trắc nghiệm!):

| Tiêu chí so sánh | Batch Gradient Descent (BGD) | Stochastic Gradient Descent (SGD) | Mini-batch Gradient Descent (MBGD) |
| :--- | :--- | :--- | :--- |
| **Dữ liệu cho mỗi lần cập nhật** | **Toàn bộ $N$ mẫu** trong tập huấn luyện. | **Chỉ 1 mẫu duy nhất** (chọn ngẫu nhiên). | **Một nhóm nhỏ $B$ mẫu** (mini-batch, thường $B = 32, 64, 128$). |
| **Độ phức tạp 1 lần cập nhật** | **$O(N)$** — Rất lớn nếu $N$ lên tới hàng triệu. | **$O(1)$** — Cực kỳ thấp, siêu nhanh. | **$O(B)$** — Nhỏ, tối ưu tốt cho song song hóa trên GPU/CPU. |
| **Tốc độ hội tụ & Đường đi** | Chậm theo thời gian thực nhưng đường đi **rất mượt**, hướng thẳng về đáy. | Cập nhật rất nhanh nhưng đường đi **nhiễu, dao động zíc-zắc** quanh đáy (khó đứng yên hẳn tại đáy). | **Nhanh và ổn định**, cân bằng hoàn hảo giữa BGD và SGD. |
| **Ưu điểm lớn nhất** | Ổn định, ít nhiễu, đảm bảo hội tụ mượt với hàm lồi. | **Chi phí cập nhật thấp**, tốn ít RAM; tính nhiễu đôi khi giúp **thoát khỏi cực tiểu địa phương**. | Kết hợp ưu điểm của cả BGD và SGD; tận dụng tối đa sức mạnh tính toán ma trận song song. |
| **Nhược điểm** | Quá chậm và tốn RAM với dữ liệu lớn (Big Data). | Quá nhiễu, cần giảm dần learning rate để hội tụ. | Phải chọn thêm 1 siêu tham số là kích thước batch ($B$). |
| **Trường hợp áp dụng** | Tập dữ liệu nhỏ (vài nghìn mẫu). | Dữ liệu khổng lồ hoặc học trực tuyến (Online Learning — dữ liệu đến liên tục). | **Lựa chọn mặc định** trong hầu hết các bài toán Học máy hiện đại và Deep Learning. |

---

## 6. THUẬT TOÁN PERCEPTRON (PLA) — CHA ĐẺ CỦA MẠNG NƠ-RON NHÂN TẠO

### 6.1. Lịch sử & Bài toán giải quyết

* **Tác giả:** Được đề xuất bởi **Frank Rosenblatt** vào năm **1957** (mô phỏng hoạt động của một tế bào thần kinh sinh học).
* **Bài toán:** **Phân lớp nhị phân (Binary Classification)** — phân chia các điểm dữ liệu thành 2 lớp có nhãn là **$y_i = +1$ (Lớp 1)** và **$y_i = -1$ (Lớp 2)**.
  *(Lưu ý: Perceptron dùng nhãn $+1 / -1$, khác với Logistic Regression dùng nhãn $1 / 0$).*

### 6.2. Khái niệm Siêu phẳng phân tách (Separating Hyperplane)

Giả sử dữ liệu nằm trong không gian $d$ chiều. Perceptron đi tìm một **đường biên phân tách tuyến tính (Siêu phẳng)** có phương trình:

$$
f_{\mathbf{w}}(\mathbf{x}) = w_1 x_1 + w_2 x_2 + \dots + w_d x_d + w_0 = 0
$$

Áp dụng **Bias Trick** (thêm $x_0 = 1$ vào $\mathbf{x}$ và $w_0$ vào $\mathbf{w}$), phương trình siêu phẳng viết gọn thành:

$$
\mathbf{w}^T \mathbf{x} = 0
$$

* Trong không gian 2D ($d=2$): Siêu phẳng là một **đường thẳng** $w_1 x_1 + w_2 x_2 + w_0 = 0$ chia mặt phẳng thành 2 nửa:
  * Một nửa làm cho $\mathbf{w}^T \mathbf{x} > 0$ (nửa dương $+$).
  * Nửa còn lại làm cho $\mathbf{w}^T \mathbf{x} < 0$ (nửa âm $-$).

### 6.3. Cách dự đoán nhãn của một mẫu mới $\mathbf{x}$

Khi đã tìm được bộ trọng số $\mathbf{w}$, để dự đoán nhãn cho một điểm mới $\mathbf{x}$, ta tính $\mathbf{w}^T \mathbf{x}$ rồi đưa qua **hàm dấu $\text{sgn}(\cdot)$ (ngưỡng cứng)**:

$$
\hat{y} = \text{label}(\mathbf{x}) = \text{sgn}(\mathbf{w}^T \mathbf{x}) = \begin{cases} +1 & \text{nếu } \mathbf{w}^T \mathbf{x} \ge 0 \\ -1 & \text{nếu } \mathbf{w}^T \mathbf{x} < 0 \end{cases}
$$

---

## 7. HÀM MẤT MÁT, QUY TẮC CẬP NHẬT & GIỚI HẠN CỦA PERCEPTRON

### 7.1. Tại sao không đếm số điểm bị phân lớp sai?

Gọi $M$ là tập hợp các điểm bị phân lớp sai (misclassified). Một điểm $(\mathbf{x}_i, y_i)$ bị phân lớp sai khi dấu của $\mathbf{w}^T \mathbf{x}_i$ **ngược** với nhãn thật $y_i$, tức là:

$$
y_i \cdot (\mathbf{w}^T \mathbf{x}_i) < 0 \iff -y_i \cdot (\mathbf{w}^T \mathbf{x}_i) > 0
$$

* **Ý tưởng 1 (Thất bại):** Đếm số điểm sai bằng hàm $J_1(\mathbf{w}) = \sum_{\mathbf{x}_i \in M} (-y_i \text{sgn}(\mathbf{w}^T \mathbf{x}_i))$.
  * *Nhược điểm:* Hàm này là **hàm rời rạc (bậc thang)** $\implies$ **Không tính được đạo hàm** theo $\mathbf{w}$, nên không dùng được Gradient Descent!

* **Ý tưởng 2 (Thành công — Hàm mất mát Perceptron):** Bỏ hàm $\text{sgn}$ đi, chỉ xét độ lệch tuyến tính trên các điểm bị phân lớp sai:
  $$
  J(\mathbf{w}) = \sum_{\mathbf{x}_i \in M} (-y_i \mathbf{w}^T \mathbf{x}_i)
  $$
  * *Ý nghĩa cực hay:* Điểm nào bị đoán sai càng nằm sâu sang phía đối diện (lệch càng xa đường biên), giá trị $-y_i \mathbf{w}^T \mathbf{x}_i$ càng lớn $\implies$ bị phạt càng nặng!
  * *Tính đạo hàm (Gradient) cho 1 điểm bị sai $\mathbf{x}_i \in M$:*
    $$
    \nabla_{\mathbf{w}} J(\mathbf{w}, \mathbf{x}_i, y_i) = -y_i \mathbf{x}_i
    $$

### 7.2. Quy tắc cập nhật trọng số của Perceptron (PLA)

Áp dụng **Stochastic Gradient Descent (SGD)** với điểm bị phân lớp sai $\mathbf{x}_i$:

$$
\mathbf{w}_{\text{mới}} = \mathbf{w}_{\text{cũ}} - \eta \cdot (-y_i \mathbf{x}_i) = \mathbf{w}_{\text{cũ}} + \eta \cdot y_i \mathbf{x}_i
$$

*(Trong phiên bản kinh điển của PLA, người ta thường chọn $\eta = 1$, nên công thức cực gọn: $\mathbf{w} := \mathbf{w} + y_i \mathbf{x}_i$).*

**Kiểm chứng sự thông minh của quy tắc cập nhật này:**
* Nếu điểm $\mathbf{x}_i$ bị đoán **ĐÚNG**: Không làm gì cả!
* Nếu điểm $\mathbf{x}_i$ bị đoán **SAI** (ví dụ $y_i = +1$ nhưng $\mathbf{w}^T \mathbf{x}_i < 0$):
  Sau khi cập nhật $\mathbf{w}_{\text{mới}} = \mathbf{w} + y_i \mathbf{x}_i$, ta tính lại tích vô hướng với chính điểm $\mathbf{x}_i$ đó:
  $$
  \mathbf{w}_{\text{mới}}^T \mathbf{x}_i = (\mathbf{w} + y_i \mathbf{x}_i)^T \mathbf{x}_i = \mathbf{w}^T \mathbf{x}_i + y_i \|\mathbf{x}_i\|_2^2
  $$
  * Vì $y_i = +1$, đại lượng $\mathbf{w}^T \mathbf{x}_i$ được **cộng thêm** $\|\mathbf{x}_i\|_2^2 > 0$, kéo nó tiến về phía dương (đúng phía)!
  * Tương tự nếu $y_i = -1$, nó bị **trừ đi** $\|\mathbf{x}_i\|_2^2$, kéo về phía âm (đúng phía)!

### 7.3. Điều kiện hội tụ & Điểm yếu chí mạng của Perceptron

* **Định lý hội tụ Perceptron:** Nếu dữ liệu là **tách biệt tuyến tính (Linearly Separable)** — tức là tồn tại ít nhất 1 đường thẳng/siêu phẳng chia tách hoàn toàn 2 lớp không lẫn lộn — thì thuật toán PLA **CHẮC CHẮN HỘI TỤ** sau một số hữu hạn bước!
* **Điểm yếu chí mạng:**
  1. Nếu dữ liệu **KHÔNG tách biệt tuyến tính** (có nhiễu lẫn lộn, hoặc bài toán phi tuyến như cổng **XOR**), thuật toán PLA sẽ **chạy mãi mãi không bao giờ dừng** (vì lúc nào cũng có điểm bị phân lớp sai). Khi đó bắt buộc phải đặt giới hạn số vòng lặp tối đa.
  2. Dù hội tụ, PLA chỉ dừng lại ở **bất kỳ** đường thẳng nào chia đúng 2 lớp (có thể nằm sát rạt vào 1 lớp), chứ không tìm đường thẳng tối ưu nằm chính giữa như **SVM**.

---

## 8. VÍ DỤ CHẠY TAY TỪNG BƯỚC THUẬT TOÁN PERCEPTRON (PLA)

**Đề bài:** Cho 3 điểm dữ liệu trong không gian 2D (đã thêm $x_0 = 1$ theo Bias Trick):
* Điểm 1: $\mathbf{x}_1 = [1, 1, 2]^T$, nhãn $y_1 = +1$
* Điểm 2: $\mathbf{x}_2 = [1, 2, 1]^T$, nhãn $y_2 = +1$
* Điểm 3: $\mathbf{x}_3 = [1, -1, -1]^T$, nhãn $y_3 = -1$

Khởi tạo ban đầu: $\mathbf{w} = [0, 0, 0]^T$, tốc độ học $\eta = 1$.

### Vòng lặp 1 (Epoch 1):
1. **Xét Điểm 1 ($\mathbf{x}_1 = [1, 1, 2]^T, y_1 = +1$):**
   * Tính $\mathbf{w}^T \mathbf{x}_1 = 0(1) + 0(1) + 0(2) = 0 \implies \text{sgn}(0) = +1 = y_1$ *(Đoán ĐÚNG $\rightarrow$ Giữ nguyên $\mathbf{w}$).*
2. **Xét Điểm 2 ($\mathbf{x}_2 = [1, 2, 1]^T, y_2 = +1$):**
   * Tính $\mathbf{w}^T \mathbf{x}_2 = 0 \implies \text{sgn}(0) = +1 = y_2$ *(Đoán ĐÚNG $\rightarrow$ Giữ nguyên $\mathbf{w}$).*
3. **Xét Điểm 3 ($\mathbf{x}_3 = [1, -1, -1]^T, y_3 = -1$):**
   * Tính $\mathbf{w}^T \mathbf{x}_3 = 0 \implies \text{sgn}(0) = +1 \neq y_3$ (**ĐOÁN SAI!**)
   * **Cập nhật trọng số:**
     $$
     \mathbf{w}_{\text{mới}} = \mathbf{w} + y_3 \mathbf{x}_3 = [0, 0, 0]^T + (-1) \cdot [1, -1, -1]^T = \mathbf{[-1, 1, 1]^T}
     $$

### Vòng lặp 2 (Epoch 2) — Kiểm tra lại toàn bộ 3 điểm với $\mathbf{w} = [-1, 1, 1]^T$:
1. **Điểm 1:** $\mathbf{w}^T \mathbf{x}_1 = (-1)(1) + (1)(1) + (1)(2) = +2 \ge 0 \implies \hat{y}_1 = +1$ (**ĐÚNG!**)
2. **Điểm 2:** $\mathbf{w}^T \mathbf{x}_2 = (-1)(1) + (1)(2) + (1)(1) = +2 \ge 0 \implies \hat{y}_2 = +1$ (**ĐÚNG!**)
3. **Điểm 3:** $\mathbf{w}^T \mathbf{x}_3 = (-1)(1) + (1)(-1) + (1)(-1) = -3 < 0 \implies \hat{y}_3 = -1$ (**ĐÚNG!**)

$\implies$ **KHÔNG CÒN ĐIỂM NÀO BỊ PHÂN LỚP SAI! Thuật toán DỪNG LẠI.**
Đường thẳng phân tách tìm được là: $x_1 + x_2 - 1 = 0$.

---

## 9. CÁC ĐỘ ĐO ĐÁNH GIÁ MÔ HÌNH PHÂN LỚP

Để đánh giá một mô hình phân lớp nhị phân (như Perceptron, Logistic Regression, SVM...), ta lập **Ma trận nhầm lẫn (Confusion Matrix)**:

| | Dự đoán Dương ($\hat{y} = +1$) | Dự đoán Âm ($\hat{y} = -1$) |
| :--- | :---: | :---: |
| **Thực tế Dương ($y = +1$)** | **TP** *(True Positive - Đúng dương)* | **FN** *(False Negative - Bỏ sót)* |
| **Thực tế Âm ($y = -1$)** | **FP** *(False Positive - Báo động giả)* | **TN** *(True Negative - Đúng âm)* |

Từ 4 chỉ số trên, ta có **4 độ đo quan trọng nhất**:

1. **Accuracy (Độ chính xác tổng thể):**
   $$
   \text{Accuracy} = \frac{TP + TN}{TP + TN + FP + FN}
   $$
   *Ý nghĩa:* Tỷ lệ số mẫu được dự đoán đúng trên tổng số mẫu. Chỉ tốt khi dữ liệu **cân bằng** giữa các lớp.

2. **Precision (Độ chuẩn xác):**
   $$
   \text{Precision} = \frac{TP}{TP + FP}
   $$
   *Ý nghĩa:* Trong tất cả các mẫu mà mô hình dự đoán là **Dương**, có bao nhiêu phần trăm **thực sự là Dương**? (Phản ánh mức độ tránh *Báo động giả - FP*).

3. **Recall (Độ phủ / Độ nhạy / Sensitivity):**
   $$
   \text{Recall} = \frac{TP}{TP + FN}
   $$
   *Ý nghĩa:* Trong tất cả các mẫu **thực sự là Dương**, mô hình phát hiện được bao nhiêu phần trăm? (Phản ánh mức độ tránh *Bỏ sót - FN*).

4. **F1-score:**
   $$
   \text{F1-score} = \frac{2 \cdot \text{Precision} \cdot \text{Recall}}{\text{Precision} + \text{Recall}}
   $$
   *Ý nghĩa:* Trung bình điều hòa giữa Precision và Recall. F1 chỉ cao khi **cả Precision và Recall đều cao**.

> **Câu hỏi kinh điển (Câu 3.25): Trong phát hiện bệnh hiểm nghèo (ung thư) hoặc phát hiện gian lận giao dịch, độ đo nào quan trọng hơn Accuracy? Tại sao?**
> * **Trả lời:** **Recall** (và **F1-score**) quan trọng hơn **Accuracy** rất nhiều!
> * **Lý do 1 (Dữ liệu mất cân bằng - Imbalanced Data):** Trong $10.000$ giao dịch chỉ có $10$ giao dịch gian lận ($0.1\%$). Một mô hình vô dụng luôn đoán "không gian lận" vẫn đạt $\text{Accuracy} = 99.9\%$, nhưng $\text{Recall} = 0\%$.
> * **Lý do 2 (Hậu quả của việc bỏ sót - False Negative):** Bỏ sót một bệnh nhân ung thư (đoán nhầm là khỏe mạnh) có thể dẫn đến tử vong; bỏ sót giao dịch gian lận gây thiệt hại tài chính nặng nề. Do đó, ta ưu tiên tối đa hóa **Recall** để giảm thiểu tối đa số ca bỏ sót (FN).

---

## 10. CÀI ĐẶT GRADIENT DESCENT & PERCEPTRON TỪ CON SỐ 0 BẰNG PYTHON

```python
import numpy as np

# =====================================================================
# PHẦN 1: GRADIENT DESCENT CHO HÀM 1 BIẾN f(x) = x^2 + 5*sin(x)
# =====================================================================
def grad_f(x):
    return 2 * x + 5 * np.cos(x)

def gradient_descent_1d(x0, eta=0.1, max_iter=100, tol=1e-3):
    x = x0
    for it in range(max_iter):
        g = grad_f(x)
        x_new = x - eta * g
        if abs(grad_f(x_new)) < tol:
            return x_new, it + 1
        x = x_new
    return x, max_iter

x_min, iters = gradient_descent_1d(x0=5.0, eta=0.1)
print(f"[GD 1D] Hội tụ tại x* = {x_min:.4f} sau {iters} vòng lặp.\n")

# =====================================================================
# PHẦN 2: THUẬT TOÁN PERCEPTRON (PLA) TỪ CON SỐ 0
# =====================================================================
def train_perceptron(X, y, eta=1.0, max_epochs=100):
    """
    X: ma trận (N, d) đã thêm cột 1 (Bias Trick)
    y: vector nhãn (N,) nhận giá trị +1 hoặc -1
    """
    N, d = X.shape
    w = np.zeros(d)

    for epoch in range(max_epochs):
        misclassified = 0
        for i in range(N):
            # Dự đoán nhãn: +1 nếu w^T x >= 0, ngược lại -1
            y_pred = 1 if np.dot(w, X[i]) >= 0 else -1
            if y_pred != y[i]:
                # Cập nhật trọng số theo quy tắc PLA
                w = w + eta * y[i] * X[i]
                misclassified += 1

        print(f"Epoch {epoch + 1}: Số điểm đoán sai = {misclassified}, w = {w}")
        if misclassified == 0:
            print("=> PLA đã hội tụ hoàn toàn!")
            break
    return w

# Chạy thử với ví dụ ở Mục 8
X_pla = np.array([
    [1,  1,  2],
    [1,  2,  1],
    [1, -1, -1]
])
y_pla = np.array([1, 1, -1])

w_pla = train_perceptron(X_pla, y_pla, eta=1.0)
print("Trọng số cuối cùng của Perceptron:", w_pla)
```

---

## 11. GIẢI CHI TIẾT BÀI TẬP TRẮC NGHIỆM & TỰ LUẬN CHƯƠNG 3

### A. Giải chi tiết Trắc nghiệm (Trang 10)

**Câu 3.7:** Batch Gradient Descent sử dụng:
* A. Một mẫu dữ liệu mỗi lần cập nhật
* B. Một mini-batch dữ liệu
* **C. Toàn bộ tập huấn luyện**
* D. Chỉ dữ liệu kiểm tra
* **Giải thích:** BGD tính trung bình Gradient trên toàn bộ $N$ mẫu của tập huấn luyện trước khi thực hiện 1 bước cập nhật trọng số.

**Câu 3.8:** Độ phức tạp tính toán cho mỗi lần cập nhật của Batch Gradient Descent là:
* A. $O(1)$
* B. $O(\log N)$
* **C. $O(N)$**
* D. $O(N^2)$
* **Giải thích:** Để tính tổng Gradient trên toàn bộ $N$ mẫu, thuật toán phải duyệt qua cả $N$ mẫu $\implies$ độ phức tạp tuyến tính theo $N$, tức $O(N)$.

**Câu 3.9:** Stochastic Gradient Descent cập nhật trọng số dựa trên:
* A. Toàn bộ dữ liệu
* **B. Một mẫu dữ liệu ngẫu nhiên**
* C. Một mini-batch
* D. Tập kiểm tra
* **Giải thích:** SGD chọn ngẫu nhiên đúng 1 mẫu $(\mathbf{x}_i, y_i)$ để tính Gradient xấp xỉ và cập nhật ngay lập tức.

**Câu 3.10:** Ưu điểm lớn nhất của SGD là:
* A. Luôn hội tụ tối ưu toàn cục
* **B. Chi phí cập nhật thấp**
* C. Không cần learning rate
* D. Không phụ thuộc dữ liệu
* **Giải thích:** Vì mỗi bước chỉ xử lý 1 mẫu ($O(1)$), SGD cực nhanh và tốn rất ít bộ nhớ so với BGD.

**Câu 3.11:** Mini-batch Gradient Descent kết hợp ưu điểm của:
* A. KNN và SVM
* B. SGD và Decision Tree
* **C. Batch GD và SGD**
* D. PCA và K-Means
* **Giải thích:** MBGD vừa có tốc độ cập nhật nhanh như SGD, vừa có sự ổn định, ít nhiễu gần giống BGD.

**Câu 3.12:** Thuật toán Perceptron được đề xuất bởi:
* A. Geoffrey Hinton
* B. Yann LeCun
* **C. Frank Rosenblatt**
* D. Andrew Ng
* **Giải thích:** Nhà tâm lý học/khoa học máy tính Frank Rosenblatt đề xuất Perceptron vào năm 1957.

**Câu 3.13:** Perceptron được thiết kế cho bài toán:
* A. Hồi quy tuyến tính
* **B. Phân lớp nhị phân**
* C. Phân cụm
* D. Giảm chiều dữ liệu
* **Giải thích:** Perceptron sử dụng siêu phẳng $\mathbf{w}^T\mathbf{x} = 0$ và hàm dấu $\text{sgn}$ để phân chia dữ liệu thành 2 lớp ($+1$ và $-1$).

### B. Hướng dẫn trả lời chuẩn điểm tối đa cho Tự luận (Trang 12)

* **Câu 3.21 (Ý tưởng Gradient Descent):** Xem chi tiết tại **Mục 2, Mục 3 và Mục 4** (nhấn mạnh: Gradient chỉ hướng tăng nhanh nhất nên đi ngược dấu để giảm hàm mất mát; vai trò độ dài bước nhảy của $\eta$; 3 điều kiện dừng).
* **Câu 3.22 (So sánh BGD, SGD, MBGD):** Kẻ nguyên bảng so sánh 6 tiêu chí ở **Mục 5**.
* **Câu 3.23 (Ảnh hưởng của Learning Rate):** Trình bày đủ 3 trường hợp (quá nhỏ, quá lớn, hợp lý) kèm ví dụ chạy tay trên hàm $f(x) = x^2$ tại **Mục 4.1**.
* **Câu 3.24 (Nguyên lý hoạt động Perceptron):** Trình bày đủ 4 ý tại **Mục 6 & Mục 7** (phân lớp nhị phân $+1/-1$; siêu phẳng $\mathbf{w}^T\mathbf{x}=0$; dự đoán $\text{sgn}(\mathbf{w}^T\mathbf{x})$; quy tắc cập nhật $\mathbf{w} := \mathbf{w} + \eta y_i \mathbf{x}_i$ cho điểm bị đoán sai).
* **Câu 3.25 (Độ đo đánh giá phân lớp):** Trình bày công thức và ý nghĩa của 4 độ đo tại **Mục 9**, sau đó giải thích rõ vì sao **Recall** (và **F1-score**) quan trọng hơn **Accuracy** trong chẩn đoán bệnh và phát hiện gian lận.