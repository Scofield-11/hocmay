# Lý thuyết chi tiết & Bài tập Mục 3.2 – 3.3: Biến thể Gradient Descent & Thuật toán Perceptron (PLA)

---

## Phần 1: Mục 3.2 — Batch, Stochastic và Mini-batch Gradient Descent

### 1.1. Bối cảnh & Trực giác: Tại sao cần chia lô dữ liệu?

Trong thuật toán Hạ gradient (Gradient Descent), để giảm hàm mất mát $J(w)$, máy tính phải lặp đi lặp lại việc tính vector độ dốc (gradient) rồi bước ngược chiều dốc đó. Khi tập dữ liệu chỉ có vài trăm mẫu, ta có thể đọc hết toàn bộ dữ liệu cho mỗi bước. Nhưng khi tập dữ liệu có hàng trăm nghìn hoặc hàng triệu mẫu, một câu hỏi thực tế đặt ra: **mỗi lần nhích 1 bước cập nhật trọng số $w$, ta nên dùng bao nhiêu mẫu để tính độ dốc?**

Ba biến thể **Batch GD**, **Stochastic GD** và **Mini-batch GD** chỉ khác nhau ở kích thước lô mẫu $\vert B \vert$ dùng cho mỗi lần tính gradient:

* **Batch GD (Full-batch):** Hỏi ý kiến *toàn bộ* $N$ mẫu rồi mới bước $1$ bước $\to$ hướng đi chuẩn xác, mượt mà nhưng cực kỳ chậm và tốn bộ nhớ khi $N$ lớn.
* **Stochastic GD (SGD):** Hỏi ý kiến *đúng $1$ mẫu ngẫu nhiên* rồi bước ngay $\to$ bước đi siêu nhanh, học trực tuyến được nhưng đường đi zíc-zắc nhiễu mạnh.
* **Mini-batch GD (MBGD):** Hỏi ý kiến *một nhóm nhỏ* $B$ mẫu (thường $32, 64, 128$) rồi bước $\to$ vừa đủ đông để triệt tiêu bớt nhiễu, vừa đủ gọn để tính song song cực nhanh trên GPU.

### 1.2. Công thức thống nhất & Hai khái niệm cốt lõi

Cả ba biến thể đều tuân theo cùng một quy tắc cập nhật trên tập chỉ số lô $B$ có kích thước $\vert B \vert$:

$$
g_B = \frac{1}{\vert B \vert}\sum_{i \in B} \nabla \ell\big(f_{w_t}(x_i), y_i\big), \qquad w_{t+1} = w_t - \eta \, g_B
$$

Trong đó:
* $\vert B \vert = N$: **Batch GD**
* $\vert B \vert = 1$: **Stochastic GD (SGD)**
* $1 < \vert B \vert < N$: **Mini-batch GD (MBGD)**

**Phân biệt hai từ khóa hay nhầm:**
* **1 Epoch (1 kỷ nguyên):** Là khi thuật toán đã duyệt qua **trọn vẹn toàn bộ $N$ mẫu** của tập huấn luyện đúng $1$ lượt.
* **1 Iteration / Step (1 bước cập nhật):** Là **$1$ lần** trọng số $w$ được cập nhật bằng phép trừ $w_{t+1} = w_t - \eta g_B$ trên $1$ batch.

> **Kỷ luật xáo trộn (`shuffle`):** Trước mỗi epoch của SGD và Mini-batch GD, cần xáo trộn ngẫu nhiên thứ tự các mẫu (trừ dữ liệu chuỗi thời gian đặc thù) để mỗi batch có phân bố đại diện, tránh trường hợp một batch chứa toàn mẫu của cùng một lớp làm lệch hướng gradient.

### 1.3. Cơ chế chi tiết từng thuật toán

#### 1. Batch Gradient Descent (BGD)
* **Quy trình:** Ở mỗi bước, duyệt hết cả $N$ mẫu $\to$ tính tổng và trung bình gradient $\to$ cập nhật $w$ đúng **$1$ lần / epoch**.
* **Độ phức tạp 1 bước:** $O(N)$ theo số mẫu (tính đủ $d$ đặc trưng là $O(Nd)$).
* **Ưu điểm:** Ước lượng gradient chính xác tuyệt đối trên tập train; quỹ đạo hội tụ êm, ít dao động.
* **Nhược điểm:** Chậm và tốn RAM khi dữ liệu lớn; không phù hợp khi dữ liệu mới chảy về liên tục (online learning).

#### 2. Stochastic Gradient Descent (SGD)
* **Quy trình:** Xáo trộn dữ liệu $\to$ lấy từng mẫu $(x_i, y_i)$ một $\to$ tính gradient trên riêng mẫu đó $\to$ cập nhật $w$ ngay lập tức. Sau $1$ epoch thực hiện **$N$ lần cập nhật**.
* **Độ phức tạp 1 bước:** $O(1)$ theo $N$ (đủ chiều là $O(d)$) — cực kỳ rẻ.
* **Ưu điểm:** Cập nhật tức thì, rất phù hợp cho **học trực tuyến theo thời gian thực (online learning)** và tập dữ liệu khổng lồ. Độ nhiễu ngẫu nhiên còn giúp thoát khỏi các hố cực tiểu cục bộ nông.
* **Nhược điểm:** Đường đi rung lắc mạnh; hàm loss toàn cục có thể giật tăng nhẹ ở từng bước lẻ (điều này là bình thường ở SGD) và thường dao động quanh đáy chứ khó đứng yên nếu không giảm dần tốc độ học $\eta$.

#### 3. Mini-batch Gradient Descent (MBGD)
* **Quy trình:** Xáo trộn dữ liệu $\to$ chia $N$ mẫu thành các bó nhỏ cỡ $B$ $\to$ lần lượt tính gradient trung bình trên từng bó để cập nhật $w$. Sau $1$ epoch thực hiện **$\lceil N / B \rceil$ lần cập nhật** (nếu giữ lại bó lẻ cuối cùng).
* **Ưu điểm:** Kết hợp ưu điểm của cả BGD và SGD: giảm mạnh phương sai nhiễu so với SGD, cập nhật nhanh hơn hẳn BGD và tận dụng tối đa phép nhân ma trận song song (vector hóa) trên CPU/GPU. Đây là **chuẩn mặc định** trong Học máy và Học sâu hiện đại.
* **Nhược điểm:** Phát sinh thêm siêu tham số `batch_size` $B$ cần chọn phù hợp với bộ nhớ phần cứng.

### 1.4. Bảng so sánh tổng hợp (Chuẩn khung BT 3.22)

| Tiêu chí | Batch GD (BGD) | Stochastic GD (SGD) | Mini-batch GD (MBGD) |
| :--- | :--- | :--- | :--- |
| **Số mẫu / 1 bước** | Toàn bộ $N$ mẫu | $1$ mẫu ngẫu nhiên | Lô $B$ mẫu ($1 < B < N$) |
| **Số bước / 1 Epoch** | $1$ lần | $N$ lần | $\lceil N / B \rceil$ lần (giữ lô lẻ) |
| **Chi phí / 1 bước** | $O(N)$ (đủ chiều: $O(Nd)$) | $O(1)$ theo $N$ (rất rẻ) | $O(B)$ theo $N$ (tối ưu GPU) |
| **Đường đi & Hội tụ** | Mượt, ổn định nhưng chậm khi $N$ lớn | Tiến nhanh ban đầu nhưng zíc-zắc nhiễu | Khá ổn định và hội tụ nhanh thực tế |
| **Trường hợp áp dụng** | Dữ liệu nhỏ, vừa bộ nhớ | Dữ liệu rất lớn, **online learning** | **Chuẩn mặc định** cho ML / Deep Learning |

### 1.5. Bài tập đi kèm Mục 3.2

* **BT 3.19 (Online learning):** Tập dữ liệu có $50.000$ mẫu, cần huấn luyện theo thời gian thực (**online learning**) $\Rightarrow$ Chọn **SGD (Đáp án D)** vì cập nhật ngay khi có từng mẫu mới mà không cần đọc lại toàn bộ $50.000$ mẫu cũ.
* **BT 3.20 (Đếm số bước cập nhật):** Tập dữ liệu có $N = 1.000$ mẫu, mini-batch kích thước $k = 50$. Số lần cập nhật trọng số trong $1$ epoch là:
  $$
  \frac{1.000}{50} = 20 \text{ lần} \quad (\text{Đáp án D})
  $$
* **Bẫy chia có dư:** Nếu $N = 1.003$, $B = 50$ và giữ lại lô lẻ cuối ($3$ mẫu), số bước trong $1$ epoch là $\lceil 1.003 / 50 \rceil = \mathbf{21}$ lần. Huấn luyện $10$ epoch sẽ có $21 \times 10 = \mathbf{210}$ lần cập nhật (nếu bật bỏ lô lẻ `drop_last=True` thì chỉ còn $\lfloor 1.003 / 50 \rfloor = 20$ lần/epoch).

---

## Phần 2: Mục 3.3 — Thuật toán Perceptron (PLA)

### 2.1. Bài toán & Trực giác hình học

* **Tác giả & Bài toán:** Do **Frank Rosenblatt** đề xuất năm 1957 (tổ tiên của mạng nơ-ron nhân tạo), thiết kế cho bài toán **phân lớp nhị phân** với hai lớp được gán nhãn đối xứng $y \in \{-1, +1\}$.
* **Siêu phẳng phân tách (Hyperplane):** Sau khi dùng **Bias trick** (gộp hệ số chặn $b$ vào vector trọng số $w$ và chèn thêm tọa độ hằng $1$ vào vector đặc trưng $x$), phương trình mặt phân cách giữa hai lớp là:
  $$
  w^T x = 0
  $$
  Trong không gian 2D đây là một đường thẳng, trong 3D là một mặt phẳng, chia không gian thành hai nửa: nửa dương ($w^T x > 0$) cho lớp $+1$ và nửa âm ($w^T x < 0$) cho lớp $-1$.
* **Quy tắc dự đoán:** Dựa vào dấu của tích vô hướng:
  $$
  \hat{y} = \operatorname{sign}(w^T x) = \begin{cases} +1 & \text{nếu } w^T x \ge 0 \\ -1 & \text{nếu } w^T x < 0 \end{cases}
  $$
  *(Lưu ý: tại đúng đường biên $w^T x = 0$, slide quy ước gán $+1$; khi kiểm tra lỗi để cập nhật, ta xét cả trường hợp chạm biên $y w^T x \le 0$.)*

### 2.2. Hàm mất mát Perceptron & Ý nghĩa toán học của bước cập nhật

Tại sao khi gặp mẫu sai ta lại **cộng** $\eta y x$ vào $w$?

* **Kiểm tra đúng/sai bằng tích có dấu $y (w^T x)$:**
  * Nếu mẫu được phân loại **ĐÚNG** ($y$ và $w^T x$ cùng dấu) $\Rightarrow y (w^T x) > 0$. Perceptron **bỏ qua**, không sửa $w$.
  * Nếu mẫu bị phân loại **SAI** (hoặc nằm đè lên biên) $\Rightarrow y (w^T x) \le 0$.
* **Hàm mất mát Perceptron:** Chỉ cộng phạt trên tập các mẫu bị phân loại sai $\mathcal{M}$:
  $$
  J(w) = \sum_{i \in \mathcal{M}} \big(-y_i w^T x_i\big)
  $$
  Với $1$ mẫu sai $(x_i, y_i)$, đạo hàm của mất mát theo $w$ là $\nabla_w (-y_i w^T x_i) = -y_i x_i$. Áp dụng bước Hạ gradient $w \leftarrow w - \eta \nabla_w J$, hai dấu trừ triệt tiêu thành **dấu cộng**:
  $$
  w_{\text{mới}} = w + \eta \, y_i x_i \qquad (\text{với } \eta = 1:\ w_{\text{mới}} = w + y_i x_i)
  $$
* **Chứng minh bước cập nhật luôn sửa lỗi đúng hướng:**
  Tính lại điểm có dấu của chính mẫu $x_i$ sau khi cập nhật (lưu ý $y_i \in \{-1, +1\}$ nên $y_i^2 = 1$):
  $$
  y_i (w_{\text{mới}}^T x_i) = y_i (w + \eta y_i x_i)^T x_i = y_i (w^T x_i) + \eta y_i^2 \|x_i\|_2^2 = y_i (w^T x_i) + \eta \|x_i\|_2^2
  $$
  Vì $\eta \|x_i\|_2^2 > 0$, điểm có dấu của mẫu vừa sai **luôn tăng lên**, tức đường biên $w^T x = 0$ vừa xoay về phía giúp phân loại đúng mẫu $x_i$!

### 2.3. Quy trình thuật toán PLA từng bước

1. **Khởi tạo:** Chọn một vector trọng số ban đầu $w^{(0)}$ (thường là vector $0$ hoặc ngẫu nhiên nhỏ).
2. **Lặp qua các epoch:** Duyệt lần lượt qua từng mẫu $(x_i, y_i)$ trong tập huấn luyện:
   * Tính tích có dấu $s_i = y_i (w^T x_i)$.
   * Nếu $s_i > 0$: mẫu đã đúng phía $\to$ giữ nguyên $w$.
   * Nếu $s_i \le 0$: mẫu bị sai $\to$ cập nhật $w \leftarrow w + \eta y_i x_i$.
3. **Điều kiện dừng:** Dừng lại khi đi trọn một vòng qua tất cả $N$ mẫu mà **không còn bất kỳ mẫu nào bị phân loại sai** (hoặc khi chạm giới hạn số vòng lặp `max_epochs`).

### 2.4. Định lý hội tụ & Giới hạn chí mạng

* **Định lý hội tụ (Novikoff):** Nếu tập dữ liệu hữu hạn **phân tách tuyến tính được** (tức tồn tại ít nhất một siêu phẳng cắt tách sạch hai lớp với lề dương), thuật toán PLA **chắc chắn hội tụ và dừng sau hữu hạn bước cập nhật**.
* **Giới hạn chí mạng:**
  * Nếu dữ liệu có nhiễu chồng lấn hoặc không phân tách tuyến tính được (kinh điển nhất là bài toán cổng logic **XOR** — 2 điểm chéo nhau cùng màu không thể cắt bằng 1 đường thẳng), PLA gốc sẽ **lặp vô tận** không bao giờ dừng.
  * **Hướng xử lý:** Đặt trần `max_epochs`, dùng thuật toán **Pocket** (lưu lại bộ $w$ cho ít lỗi nhất từ trước đến nay), hoặc nâng cấp lên **Mạng nơ-ron nhiều lớp (MLP)** ở phần sau.

---

### 2.5. Bài tập tính tay đi kèm Mục 3.3

#### BT 3.27 — Kiểm tra dự đoán và phát hiện mẫu phân loại sai
> **Đề bài:** Cho $w = [1, 2, -10]^T$, $x = [3, 4, 1]^T$ (đã thêm bias), nhãn thật $y = -1$. Tính $w^T x$, xác định nhãn dự đoán và kiểm tra mẫu có bị phân sai không.

* **Bước 1:** Tính $w^T x = 1 \times 3 + 2 \times 4 + (-10) \times 1 = 3 + 8 - 10 = \mathbf{1}$.
* **Bước 2:** Vì $w^T x = 1 > 0 \Rightarrow$ nhãn dự đoán là $\hat{y} = \mathbf{+1}$.
* **Bước 3:** Nhãn thật $y = -1 \ne +1$ (hoặc kiểm tra $y w^T x = (-1)(1) = -1 \le 0$) $\Rightarrow$ **Mẫu bị phân loại SAI**.

#### BT 3.28 — Thực hiện 1 bước cập nhật Perceptron
> **Đề bài:** Cho $w = [-2, 1, 0]^T$, $x = [2, 3, 1]^T$ (đã thêm bias), nhãn thật $y = +1$, $\eta = 1$. Kiểm tra lỗi, cập nhật $w$ và tính lại $w^T x$.

* **Bước 1 (Kiểm tra lỗi):** $w^T x = (-2)(2) + 1(3) + 0(1) = -4 + 3 + 0 = \mathbf{-1} < 0 \Rightarrow \hat{y} = -1 \ne +1$ (Phân loại **SAI**).
* **Bước 2 (Cập nhật $w \leftarrow w + y x$):**
  $$
  w_{\text{mới}} = \begin{bmatrix} -2 \\ 1 \\ 0 \end{bmatrix} + (+1)\begin{bmatrix} 2 \\ 3 \\ 1 \end{bmatrix} = \begin{bmatrix} 0 \\ 4 \\ 1 \end{bmatrix}
  $$
* **Bước 3 (Tính lại điểm sau cập nhật):**
  $$
  w_{\text{mới}}^T x = 0(2) + 4(3) + 1(1) = \mathbf{13} > 0 \quad (\text{Đã phân loại ĐÚNG!})
  $$
  *(Kiểm chứng công thức lý thuyết: điểm có dấu tăng từ $-1$ lên $13$, mức tăng là $14$, bằng đúng $\|x\|_2^2 = 2^2 + 3^2 + 1^2 = 14$!)*

### 2.6. Chốt nhanh trắc nghiệm & Vấn đáp (BT 3.12 – 3.16)

* **BT 3.12:** Tác giả Perceptron $\to$ **Frank Rosenblatt (C)**.
* **BT 3.13:** Bài toán của Perceptron $\to$ **Phân lớp nhị phân (B)**.
* **BT 3.14:** Nhãn xác định theo $\to$ **Dấu của $w^T x$ (B)**.
* **BT 3.15:** Cập nhật khi sai ($\eta = 1, y \in \{-1, +1\}$) $\to$ **$w \leftarrow w + y x$ (D)**.
* **BT 3.16:** Điều kiện hội tụ $\to$ **Dữ liệu phân tách tuyến tính được (A)**.