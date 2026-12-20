# Giải thích chi tiết Mục 3.4 – 3.6 (Hết Chương 3): Mạng Nơ-ron Nhân tạo (MLP), Lan truyền Xuôi & Lan truyền Ngược

> **Cách xem trong VS Code:** Mở tệp và nhấn `Ctrl + Shift + V` (Windows/Linux) hoặc `Cmd + Shift + V` (macOS) để bật **Markdown Preview** hiển thị trọn vẹn công thức toán LaTeX và ma trận.
>
> **Phạm vi:** Trọn bộ nửa sau Chương 3 của giáo trình (**Mục 3.4 Kiến trúc MLP & ReLU**, **Mục 3.5 Lan truyền xuôi**, **Mục 3.6 Lan truyền ngược**), tương ứng toàn bộ **Chương 4 (BT 4.1 – BT 4.28)** trong sách *Bài tập Học máy v6*.

---

## Mục lục nhanh

1. [Mục 3.4: Kiến trúc Mạng nhiều lớp (MLP) & Hàm kích hoạt ReLU](#muc-34)
2. [Mục 3.5: Lan truyền xuôi (Forward Propagation) & Kích thước ma trận](#muc-35)
3. [Mục 3.6: Quy tắc dây chuyền & Lan truyền ngược (Backpropagation)](#muc-36)
4. [Giải chi tiết 4 bài toán tính tay kinh điển (BT 4.19, 4.20, 4.24, 4.25)](#bai-tap-tinh-tay)
5. [Giải thích nhanh trọn bộ 20 câu Trắc nghiệm (BT 4.1 – BT 4.20)](#trac-nghiem)
6. [Câu hỏi xoáy thi Vấn đáp & Bảng công thức chốt nhanh](#van-dap)

---

<a id="muc-34"></a>
## 1. Mục 3.4: Kiến trúc Mạng nhiều lớp (MLP) & Hàm kích hoạt ReLU

### 1.1. Tại sao cần Mạng nhiều lớp (MLP)?

Ở Mục 3.3, một **Perceptron** đơn lẻ chỉ vẽ được đúng **1 đường thẳng** (hoặc 1 siêu phẳng) để cắt không gian thành 2 nửa. Vì vậy, nó hoàn toàn bất lực trước những bài toán phi tuyến như cổng logic **XOR** (2 điểm chéo nhau cùng màu).

**Mạng nơ-ron nhiều lớp (MLP — Multi-Layer Perceptron)** giải quyết bức tường đó bằng cách ghép nhiều nơ-ron thành **nhiều tầng nối tiếp nhau**. Mỗi nơ-ron ở tầng sau kết hợp đầu ra của các nơ-ron ở tầng trước để tạo ra những đường biên gấp khúc, uốn lượn cực kỳ linh hoạt.

### 1.2. Cấu tạo bên trong 1 Nơ-ron nhân tạo

Một nơ-ron đơn lẻ làm đúng **2 việc liên tiếp**:
1. **Bước tuyến tính (Tiền kích hoạt — Pre-activation):** Nhận các đầu vào $x_1, x_2, \dots, x_m$, nhân với trọng số kết nối $w_1, w_2, \dots, w_m$, cộng dồn lại rồi cộng thêm hệ số chặn **bias** $b$:
   $$z = w_1 x_1 + w_2 x_2 + \dots + w_m x_m + b = w^T x + b$$
2. **Bước phi tuyến (Kích hoạt — Activation):** Cho tổng $z$ đi qua một hàm phi tuyến $\phi(\cdot)$ (phổ biến nhất là **ReLU**) để xuất ra tín hiệu kích hoạt $a = \phi(z)$.

* **Vai trò của từng thành phần:**
  * $x_1, \dots, x_m$: Các giá trị đầu vào (đặc trưng của mẫu hoặc tín hiệu từ tầng trước).
  * $w_i$: Trọng số kết nối, đo mức độ quan trọng và chiều tác động của đầu vào thứ $i$.
  * $b$ (**Bias**): Dịch chuyển ngưỡng kích hoạt sang trái/phải khỏi gốc tọa độ $0$ (nếu không có $b$, mọi nơ-ron ReLU đều bị ép bẻ góc đúng tại $w^T x = 0$).

### 1.3. Ba khu vực trong một mạng MLP kết nối đầy đủ (Dense / Fully-connected)

| Khu vực | Vai trò chính | Có trọng số & bias không? |
| :--- | :--- | :--- |
| **1. Tầng đầu vào (Input Layer)** | Tiếp nhận trực tiếp vector đặc trưng $x \in \mathbb{R}^d$ từ bên ngoài đưa vào mạng. | **KHÔNG** (chỉ là nơi đặt dữ liệu đầu vào $a^{(0)} = x$). |
| **2. Các tầng ẩn (Hidden Layers)** | Nằm giữa Input và Output. Tự học cách **trích xuất và kết hợp đặc trưng** trung gian ở nhiều mức độ trừu tượng. | **CÓ** ($W^{(l)}, b^{(l)}$). |
| **3. Tầng đầu ra (Output Layer)** | Tổng hợp biểu diễn từ tầng ẩn cuối để tạo ra **dự đoán cuối cùng** $\hat{y}$ (số thực hoặc xác suất lớp). | **CÓ** ($W^{(L)}, b^{(L)}$). |

* **Tại sao gọi là "Tầng ẩn" (Hidden Layer)?** Vì người dùng chỉ quan sát trực tiếp được đầu vào $x$ và nhãn thật $y$ trong bảng dữ liệu; còn các giá trị trung gian $a^{(l)}$ ở tầng ẩn là biểu diễn nội bộ do mạng tự tính ra (không có nhãn quan sát trực tiếp đi kèm).
* **Đọc đúng cấu hình `hidden_layer_sizes` trong `scikit-learn` (BT 4.9):**
  * Khai báo `hidden_layer_sizes=(3, 2)` có nghĩa là mạng có **2 tầng ẩn**: tầng ẩn thứ nhất gồm $3$ nơ-ron, tầng ẩn thứ hai gồm $2$ nơ-ron (chưa tính tầng Input và tầng Output).

### 1.4. Công thức đếm số tham số học được của một tầng kết nối đầy đủ

Xét một tầng kết nối đầy đủ (Dense) nhận **$m$ đầu vào** từ tầng liền trước và có **$h$ nơ-ron** ở tầng hiện tại:
* Mỗi trong $h$ nơ-ron đều nối dây tới đủ cả $m$ đầu vào $\Rightarrow$ số trọng số trong ma trận $W$ là phép **nhân**:
  $$\text{Số trọng số } W = m \times h$$
* Mỗi nơ-ron có $1$ hệ số chặn riêng $\Rightarrow$ số bias là $h$ (nếu mạng có dùng bias).
* **Tổng số tham số của tầng:** $m \times h + h$ (có bias) hoặc $m \times h$ (không bias).

> **Ví dụ đếm tham số nhanh (BT 4.12 & mở rộng):**
> * *BT 4.12:* Tầng ẩn có $h = 5$ nơ-ron nhận từ $m = 3$ đầu vào, **không tính bias** $\Rightarrow$ số trọng số là $3 \times 5 = \mathbf{15}$ (cẩn thận bẫy cộng $3 + 5 = 8$, hoặc cộng thêm 5 bias ra $20$ khi đề bảo không tính bias!).
> * *Mạng nhiều tầng:* Đầu vào $4$ đặc trưng, `hidden_layer_sizes=(3, 2)`, đầu ra $1$ nơ-ron (có bias):
>   * Tầng ẩn 1 ($4 \to 3$): $4 \times 3 + 3 = 15$ tham số.
>   * Tầng ẩn 2 ($3 \to 2$): $3 \times 2 + 2 = 8$ tham số.
>   * Tầng Output ($2 \to 1$): $2 \times 1 + 1 = 3$ tham số.
>   * **Tổng toàn mạng:** $15 + 8 + 3 = \mathbf{26}$ tham số (tầng Input không tính tham số!).

### 1.5. Phép màu của hàm kích hoạt phi tuyến & Van một chiều ReLU

**Bẫy toán học kinh điển (BT 4.11):** Điều gì xảy ra nếu ta xếp chồng $10$ tầng ẩn liên tiếp nhưng tất cả đều dùng hàm kích hoạt tuyến tính $f(z) = z$?
Hãy thử ghép 2 tầng không có phi tuyến:
$$y = W^{(2)}\big(W^{(1)}x + b^{(1)}\big) + b^{(2)} = \underbrace{\big(W^{(2)}W^{(1)}\big)}_{W_{\text{gộp}}} x + \underbrace{\big(W^{(2)}b^{(1)} + b^{(2)}\big)}_{b_{\text{gộp}}}$$
Toàn bộ mạng sâu lập tức **sụp đổ thành đúng 1 phép biến đổi affine (tuyến tính) duy nhất** — thêm bao nhiêu tầng cũng không tăng thêm chút khả năng biểu diễn phi tuyến nào!

**Giải pháp — Hàm kích hoạt ReLU (Rectified Linear Unit):**
$$\operatorname{ReLU}(z)_j = \max(0, z_j) = \begin{cases} z_j & \text{nếu } z_j > 0 \\ 0 & \text{nếu } z_j \le 0 \end{cases}$$
* **Trực giác chiếc van một chiều:** Số dương đi qua nguyên vẹn, số âm bị khóa chặt về $0$.
* Nhờ nhát bẻ góc tại mốc $0$ đó, mỗi nơ-ron chia không gian thành 2 miền bật/tắt; ghép nhiều nơ-ron qua nhiều tầng tạo thành **hàm tuyến tính từng khúc (piecewise linear)** có thể xấp xỉ mọi đường cong phức tạp và giải dễ dàng bài toán XOR.

---

<a id="muc-35"></a>
## 2. Mục 3.5: Lan truyền xuôi (Forward Propagation) & Kích thước ma trận

### 2.1. Bản chất của Lan truyền xuôi

**Lan truyền xuôi (Forward Propagation / Forward Pass)** là quá trình truyền tín hiệu một chiều từ trái sang phải (từ Input qua các tầng ẩn tới Output) để **tính ra đầu ra dự đoán $\hat{y}$** với bộ trọng số hiện tại.

Hai nguyên tắc cần nhớ:
1. Trong suốt lượt lan truyền xuôi, toàn bộ trọng số $W^{(l)}, b^{(l)}$ **đứng yên không thay đổi** (chưa học hay cập nhật gì cả).
2. Mạng phải **lưu tạm** các giá trị trung gian $z^{(l)}$ và $a^{(l)}$ của từng tầng vào bộ nhớ đệm, vì lát nữa lượt lan truyền ngược sẽ dùng lại chính chúng để tính đạo hàm.

### 2.2. Công thức đệ quy từng tầng

Đặt $a^{(0)} = x$. Với mỗi tầng $l = 1, 2, \dots, L$:
$$z^{(l)} = W^{(l)} a^{(l-1)} + b^{(l)}, \qquad a^{(l)} = \phi_l\big(z^{(l)}\big)$$
Đầu ra cuối cùng của mạng là $\hat{y} = a^{(L)}$.

### 2.3. Kiểm tra kích thước ma trận (Tránh nhân ngược chiều!)

* **Quy ước vector cột (dùng trong công thức lý thuyết & đề thi BT 4.19, 4.24):**
  * $a^{(l-1)}$ có kích thước $(h_{l-1} \times 1)$.
  * $W^{(l)}$ có kích thước $(h_l \times h_{l-1})$ — **số hàng bằng số nơ-ron tầng mới, số cột bằng số nơ-ron tầng cũ**.
  * Phép nhân $W^{(l)} a^{(l-1)}$ có kích thước $(h_l \times h_{l-1}) \cdot (h_{l-1} \times 1) = (h_l \times 1)$ $\Rightarrow$ khớp hoàn toàn với $b^{(l)}$ và $z^{(l)}$!
* **Quy ước lập trình theo lô (NumPy / PyTorch):** Khi gom $N$ mẫu xếp theo hàng thành ma trận $A^{(l-1)}$ cỡ $(N \times h_{l-1})$, phép nhân sẽ đổi vế và chuyển vị:
  $$Z^{(l)} = A^{(l-1)} \big(W^{(l)}\big)^T + b^{(l)T}$$

### 2.4. Chọn hàm kích hoạt $\phi_L$ ở Tầng đầu ra (Output Layer)

| Bài toán | Hàm kích hoạt tầng Output $\phi_L$ | Ý nghĩa đầu ra $\hat{y}$ |
| :--- | :--- | :--- |
| **Hồi quy (Regression)** | Tuyến tính (Identity): $\hat{y} = z^{(L)}$ | Mọi số thực $(-\infty, +\infty)$ không bị chặn trần/sàn. |
| **Phân loại nhị phân (2 lớp)** | Sigmoid: $\sigma(z) = \frac{1}{1 + e^{-z}}$ | Xác suất thuộc lớp dương trong khoảng $(0, 1)$. |
| **Phân loại đa lớp ($C$ lớp)** | Softmax: $\frac{e^{z_k}}{\sum_j e^{z_j}}$ | Vector $C$ xác suất dương có tổng bằng $1$. |

*(Chú ý khi làm bài thi viết tay: luôn đọc kỹ đề bài xem tầng Output có áp ReLU hay để tuyến tính — ví dụ ở BT 4.19 và 4.24 đề quy định dùng ReLU cho cả mạng).*

---

<a id="muc-36"></a>
## 3. Mục 3.6: Quy tắc dây chuyền & Lan truyền ngược (Backpropagation)

### 3.1. Phân biệt rạch ròi 3 khái niệm hay bị đánh đồng (BT 4.14 – 4.18, 4.23)

1. **Hàm mất mát (Loss Function $J$):** Biến sai lệch giữa dự đoán $\hat{y}$ và nhãn thật $y$ thành **1 con số vô hướng** (ví dụ $J = \frac{1}{2}(y - \hat{y})^2$).
2. **Lan truyền ngược (Backpropagation):** Là thuật toán áp dụng **quy tắc dây chuyền (Chain Rule)** đi ngược từ **Output $\to$ Input** để **TÍNH GRADIENT** (đạo hàm riêng của $J$ theo từng trọng số $W^{(l)}$ và bias $b^{(l)}$). Backprop **chỉ tính đạo hàm**, chưa sửa trọng số!
3. **Gradient Descent (Optimizer):** Mới là thuật toán **dùng gradient do Backprop tính ra** để cập nhật trọng số nhằm giảm $J$:
   $$W^{(l)} \leftarrow W^{(l)} - \eta \, \nabla_{W^{(l)}} J, \qquad b^{(l)} \leftarrow b^{(l)} - \eta \, \nabla_{b^{(l)}} J$$

### 3.2. Công thức cốt lõi của Lan truyền ngược

Tại mỗi tầng $l$, ta định nghĩa **tín hiệu lỗi (error signal)** là đạo hàm của hàm mất mát theo tiền kích hoạt $z^{(l)}$:
$$\delta^{(l)} = \frac{\partial J}{\partial z^{(l)}} \in \mathbb{R}^{h_l \times 1}$$

Dòng tín hiệu lỗi $\delta$ truyền ngược từ tầng cuối $L$ về tầng $1$ theo **3 bước lặp lại**:

1. **Khởi tạo tại tầng đầu ra $L$:**
   $$\delta^{(L)} = \frac{\partial J}{\partial a^{(L)}} \odot \phi_L'\big(z^{(L)}\big)$$
   * Với hàm mất mát $J = \frac{1}{2}(y - \hat{y})^2 = \frac{1}{2}(\hat{y} - y)^2$, ta luôn có $\frac{\partial J}{\partial \hat{y}} = \hat{y} - y$ (**chú ý đúng dấu: dự đoán trừ nhãn thật!**).
2. **Tính Gradient cho trọng số và bias tại tầng $l$:**
   $$\nabla_{W^{(l)}} J = \delta^{(l)} \big(a^{(l-1)}\big)^T, \qquad \nabla_{b^{(l)}} J = \delta^{(l)}$$
   * **Trực giác cực dễ nhớ:** *Trách nhiệm của 1 sợi dây = (Lỗi tại nút đích $\delta$) $\times$ (Tín hiệu đi tới từ nút nguồn $a_{\text{trước}}$)*.
   * **Kiểm tra kích thước:** Cột $(h_l \times 1)$ nhân hàng $(1 \times h_{l-1})$ tạo ra ma trận $(h_l \times h_{l-1})$ **trùng khít từng ô với $W^{(l)}$**!
3. **Truyền ngược tín hiệu lỗi về tầng liền trước $l - 1$:**
   $$\delta^{(l-1)} = \Big(\big(W^{(l)}\big)^T \delta^{(l)}\Big) \odot \phi_{l-1}'\big(z^{(l-1)}\big)$$
   * Ký hiệu $\odot$ là phép nhân từng cặp phần tử tương ứng (Hadamard product).
   * **Cánh cổng đạo hàm của ReLU:**
     $$\operatorname{ReLU}'(z_j) = \begin{cases} 1 & \text{nếu } z_j > 0 \text{ (van mở $\to$ lỗi đi qua nguyên vẹn)} \\ 0 & \text{nếu } z_j < 0 \text{ (van đóng $\to$ chặn đứng lỗi về } 0\text{!)} \end{cases}$$
     *(Tại đúng điểm gãy $z_j = 0$, ReLU không khả vi trơn nên ta quy ước chọn dưới đạo hàm bằng $0$).*

> **Kỷ luật sắt khi cập nhật:** Phải giữ nguyên toàn bộ bộ trọng số cũ của lượt xuôi để tính xong gradient cho **mọi tầng** rồi mới đồng loạt cập nhật trọng số. Tuyệt đối không vừa sửa $W^{(2)}$ xong đã lấy $W^{(2)}$ mới đi nhân truyền ngược về tầng 1!

---

<a id="bai-tap-tinh-tay"></a>
## 4. Giải chi tiết 4 bài toán tính tay kinh điển (BT 4.19, 4.20, 4.24, 4.25)

Cả 4 bài toán này dùng chung một cấu trúc mạng **2–2–1** (2 input, 1 tầng ẩn 2 nơ-ron, 1 output), không có bias ($b = 0$), dùng kích hoạt **ReLU**, với:
$$x = \begin{bmatrix} 1 \\ 2 \end{bmatrix}, \qquad W^{(1)} = I_2 = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}, \qquad W^{(2)} = \begin{bmatrix} 1 & 1 \end{bmatrix}$$

> **CẢNH BÁO BẪY KINH ĐIỂN:** $W^{(1)} = I_2 = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$ là **ma trận đơn vị** (đường chéo bằng 1, ngoài đường chéo bằng 0). Rất nhiều bạn đọc nhầm thành ma trận toàn số 1 $\begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}$ dẫn đến tính sai toàn bộ bài!

### Bài 1: Lan truyền xuôi (BT 4.19 & BT 4.24)

**Yêu cầu:** Tính $z^{(1)}, a^{(1)}, z^{(2)}, a^{(2)}$ và đầu ra cuối cùng $\hat{y}$ của mạng.

* **Bước 1 — Tầng ẩn 1 ($W^{(1)}$ cỡ $2\times 2$ nhân $x$ cỡ $2\times 1$):**
  $$z^{(1)} = W^{(1)} x = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 1 \\ 2 \end{bmatrix} = \begin{bmatrix} 1\cdot 1 + 0\cdot 2 \\ 0\cdot 1 + 1\cdot 2 \end{bmatrix} = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$$
* **Bước 2 — Kích hoạt ReLU tại tầng ẩn 1:**
  Vì cả $1 > 0$ và $2 > 0$ nên ReLU giữ nguyên:
  $$a^{(1)} = \operatorname{ReLU}\big(z^{(1)}\big) = \begin{bmatrix} \max(0, 1) \\ \max(0, 2) \end{bmatrix} = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$$
* **Bước 3 — Tầng đầu ra 2 ($W^{(2)}$ cỡ $1\times 2$ nhân $a^{(1)}$ cỡ $2\times 1$):**
  $$z^{(2)} = W^{(2)} a^{(1)} = \begin{bmatrix} 1 & 1 \end{bmatrix}\begin{bmatrix} 1 \\ 2 \end{bmatrix} = 1\cdot 1 + 1\cdot 2 = 3$$
* **Bước 4 — Kích hoạt ReLU tại tầng đầu ra:**
  $$\hat{y} = a^{(2)} = \operatorname{ReLU}(3) = \mathbf{3}$$
  $\Rightarrow$ **Đáp án BT 4.19 là C (3).**

---

### Bài 2: Lan truyền ngược tính $\frac{\partial J}{\partial W^{(2)}}$ và $\frac{\partial J}{\partial W^{(1)}}$ (BT 4.20 & BT 4.25)

**Dữ kiện bổ sung:** Nhãn thật $y = 5$, hàm mất mát $J = \frac{1}{2}(y - \hat{y})^2$.

* **Bước 1 — Tính Loss và tín hiệu lỗi $\delta^{(2)}$ tại đầu ra:**
  $$J = \frac{1}{2}(5 - 3)^2 = \frac{1}{2}(4) = 2$$
  Đạo hàm của $J = \frac{1}{2}(\hat{y} - y)^2$ theo $\hat{y}$ là $\hat{y} - y = 3 - 5 = -2$. Vì $z^{(2)} = 3 > 0$ nên $\operatorname{ReLU}'(3) = 1$:
  $$\delta^{(2)} = (\hat{y} - y) \cdot \operatorname{ReLU}'(z^{(2)}) = (-2) \times 1 = \mathbf{-2}$$

* **Bước 2 — Tính gradient tầng 2: $\frac{\partial J}{\partial W^{(2)}}$ (Giải BT 4.20):**
  Áp dụng $\nabla_{W^{(2)}} J = \delta^{(2)} \big(a^{(1)}\big)^T$ (cỡ $1\times 1$ nhân $1\times 2$ ra $1\times 2$, khớp với $W^{(2)}$):
  $$\frac{\partial J}{\partial W^{(2)}} = (-2) \cdot \begin{bmatrix} 1 & 2 \end{bmatrix} = \mathbf{\begin{bmatrix} -2 & -4 \end{bmatrix}}$$
  $\Rightarrow$ **Đáp án BT 4.20 là D ($[-2, -4]$).** *(Bẫy hay gặp: đảo dấu thành $y - \hat{y} = +2$ sẽ chọn nhầm A là $[2, 4]$!)*

* **Bước 3 — Truyền ngược tín hiệu lỗi về tầng ẩn $\delta^{(1)}$:**
  Áp dụng $\delta^{(1)} = \big((W^{(2)})^T \delta^{(2)}\big) \odot \operatorname{ReLU}'(z^{(1)})$. Vì cả hai phần tử của $z^{(1)} = [1, 2]^T$ đều dương nên $\operatorname{ReLU}'(z^{(1)}) = [1, 1]^T$:
  $$\delta^{(1)} = \begin{bmatrix} 1 \\ 1 \end{bmatrix}(-2) \odot \begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} -2 \\ -2 \end{bmatrix}$$

* **Bước 4 — Tính gradient tầng 1: $\frac{\partial J}{\partial W^{(1)}}$ (Giải BT 4.25):**
  Áp dụng tích ngoài $\nabla_{W^{(1)}} J = \delta^{(1)} \big(a^{(0)}\big)^T = \delta^{(1)} x^T$ (cỡ $2\times 1$ nhân $1\times 2$ ra ma trận $2\times 2$, khớp đúng kích thước $W^{(1)}$):
  $$\frac{\partial J}{\partial W^{(1)}} = \begin{bmatrix} -2 \\ -2 \end{bmatrix} \begin{bmatrix} 1 & 2 \end{bmatrix} = \begin{bmatrix} (-2)\cdot 1 & (-2)\cdot 2 \\ (-2)\cdot 1 & (-2)\cdot 2 \end{bmatrix} = \mathbf{\begin{bmatrix} -2 & -4 \\ -2 & -4 \end{bmatrix}}$$

---

<a id="trac-nghiem"></a>
## 5. Giải thích nhanh trọn bộ 20 câu Trắc nghiệm (BT 4.1 – BT 4.20)

| Câu | Đáp án | Chốt ý đúng & Lý do loại bẫy |
| :---: | :---: | :--- |
| **4.1** | **B** | $x_1, \dots, x_m$ là **đầu vào** (khác trọng số $w_i$ và bias $b$). |
| **4.2** | **C** | $w_i$ là **trọng số kết nối**, nhân với $x_i$ để điều chỉnh mức ảnh hưởng. |
| **4.3** | **B** | Bias dùng để **dịch chuyển hàm kích hoạt** (ngưỡng kích hoạt) khỏi gốc $0$. |
| **4.4** | **C** | **Input Layer** nhận dữ liệu trực tiếp từ bên ngoài. |
| **4.5** | **C** | **Output Layer** tạo ra kết quả dự đoán cuối cùng. |
| **4.6** | **A** | **Hidden Layer** nằm giữa tầng đầu vào và tầng đầu ra. |
| **4.7** | **B** | Gọi là "tầng ẩn" vì giá trị trung gian **không quan sát trực tiếp** từ dữ liệu vào/ra. |
| **4.8** | **B** | Vai trò chính của tầng ẩn là **trích xuất và học các đặc trưng** từ dữ liệu. |
| **4.9** | **D** | `hidden_layer_sizes=(3, 2)` nghĩa là **2 tầng ẩn**, lần lượt có $3$ và $2$ nơ-ron. |
| **4.10** | **A** | Dùng nhiều tầng ẩn (kèm kích hoạt phi tuyến) để **học quan hệ phi tuyến phức tạp hơn**. |
| **4.11** | **D** | Nếu mọi tầng dùng $f(x) = x$ (tuyến tính), thêm tầng **không tăng khả năng biểu diễn phi tuyến**. |
| **4.12** | **C** | $3$ đầu vào, $5$ nơ-ron, không bias $\Rightarrow 3 \times 5 = \mathbf{15}$ trọng số. |
| **4.13** | **B** | **Forward propagation** tính đầu ra của mạng từ dữ liệu đầu vào. |
| **4.14** | **A** | **Loss function** đo mức độ sai khác giữa dự đoán và giá trị thật. |
| **4.15** | **B** | **Backpropagation** dùng để **tính gradient của hàm mất mát** theo tham số. |
| **4.16** | **C** | Trong lan truyền ngược, tín hiệu sai số truyền theo hướng **Output $\to$ Input**. |
| **4.17** | **A** | **Gradient Descent** cập nhật trọng số nhằm giảm hàm mất mát. |
| **4.18** | **C** | Mục tiêu cuối cùng của quá trình huấn luyện mạng là **giảm giá trị hàm mất mát**. |
| **4.19** | **C** | Mạng 2–2–1 với $x=[1,2]^T, W^{(1)}=I_2, W^{(2)}=[1,1]$ cho đầu ra $\hat{y} = \mathbf{3}$. |
| **4.20** | **D** | Với $y=5, J=\frac{1}{2}(y-\hat{y})^2$, ta có $\delta^{(2)} = 3 - 5 = -2 \Rightarrow \frac{\partial J}{\partial W^{(2)}} = \mathbf{[-2, -4]}$. |

---

<a id="van-dap"></a>
## 6. Câu hỏi xoáy thi Vấn đáp & Bảng công thức chốt nhanh

1. **Hỏi:** *Tại sao mạng nơ-ron nhiều tầng lại giải được bài toán XOR còn Perceptron đơn lẻ thì không?*
   * **Trả lời:** Perceptron chỉ tạo 1 siêu phẳng tuyến tính duy nhất. MLP có tầng ẩn kết hợp hàm kích hoạt phi tuyến (như ReLU) giúp biến đổi không gian đầu vào thành biểu diễn mới tách tuyến tính được, tạo ra ranh giới quyết định phi tuyến từng khúc.
2. **Hỏi:** *Backpropagation có phải là thuật toán cập nhật trọng số không?*
   * **Trả lời:** **Không!** Backpropagation chỉ là thuật toán áp dụng quy tắc dây chuyền để **tính gradient** $\nabla_W J, \nabla_b J$ một cách hiệu quả. Việc **cập nhật trọng số** là nhiệm vụ của thuật toán tối ưu như Gradient Descent, SGD hay Adam.
3. **Hỏi:** *Nếu trong lượt lan truyền xuôi, một nơ-ron ReLU có tiền kích hoạt $z_j = -3 < 0$, thì trong lượt lan truyền ngược điều gì xảy ra với nơ-ron đó?*
   * **Trả lời:** Vì $z_j < 0$, đạo hàm $\operatorname{ReLU}'(z_j) = 0$. Khi nhân vào công thức $\delta$, tín hiệu lỗi truyền ngược qua nơ-ron này bị chặn về $0$ (đây cũng là nguyên nhân của hiện tượng *Dying ReLU* nếu nơ-ron luôn âm trên mọi mẫu).

### Bảng công thức cốt lõi Mục 3.4 – 3.6

| Nội dung | Công thức chuẩn (Vector cột) |
| :--- | :--- |
| **Số tham số 1 tầng Dense ($m \to h$)** | $m \times h$ (không bias) &nbsp;/&nbsp; $m \times h + h$ (có bias) |
| **Hàm kích hoạt ReLU & Đạo hàm** | $\operatorname{ReLU}(z) = \max(0, z)$, &nbsp; $\operatorname{ReLU}'(z) = \mathbb{I}(z > 0)$ |
| **Lan truyền xuôi (tầng $l$)** | $z^{(l)} = W^{(l)} a^{(l-1)} + b^{(l)}, \quad a^{(l)} = \phi_l(z^{(l)})$ |
| **Lan truyền ngược — Tín hiệu lỗi** | $\delta^{(l)} = \big((W^{(l+1)})^T \delta^{(l+1)}\big) \odot \phi_l'(z^{(l)})$ |
| **Lan truyền ngược — Gradient** | $\nabla_{W^{(l)}} J = \delta^{(l)} \big(a^{(l-1)}\big)^T, \quad \nabla_{b^{(l)}} J = \delta^{(l)}$ |