# Cẩm nang Trắc nghiệm & Vấn đáp Siêu Chi tiết — Chương 6: Hồi quy Logistic & Máy Vector Hỗ trợ (SVM)

> **Cách xem đẹp nhất trong VS Code:** Mở tệp này và nhấn `Ctrl + Shift + V` (Windows/Linux) hoặc `Cmd + Shift + V` (macOS) để bật chế độ **Markdown Preview** hiển thị sắc nét toàn bộ công thức toán LaTeX và bảng biểu.
>
> **Phạm vi:** Toàn bộ **20 câu trắc nghiệm Chương 6 (BT 6.1 – BT 6.20)** theo *Bài tập Học máy v6* (ĐH Thủy Lợi), khớp chính xác khóa đáp án trang 40. Mỗi câu đều gồm: **Lý thuyết chuyên sâu đáp án đúng**, **Giải phẫu chi tiết từng phương án sai**, **Ví dụ minh họa / Tính tay**, và **Câu hỏi xoáy thi vấn đáp**.

## Bảng tra nhanh Đáp án Chương 6 (20 câu)

| Câu | Đáp án | Chủ đề cốt lõi | Câu | Đáp án | Chủ đề cốt lõi |
| :---: | :---: | :--- | :---: | :---: | :--- |
| **6.1** | **C** | Miền giá trị hàm Sigmoid: khoảng mở $(0, 1)$ | **6.11** | **B** | Vai trò Sigmoid: biến $z$ thành xác suất trong $(0, 1)$ |
| **6.2** | **B** | Hàm mất mát Logistic: Binary Cross-Entropy | **6.12** | **A** | Công thức BCE: $-[y_i \log \hat{y}_i + (1-y_i)\log(1-\hat{y}_i)]$ |
| **6.3** | **B** | Cross-Entropy Logistic là hàm lồi theo tham số | **6.13** | **C** | Gradient $\approx 0$ khi $\hat{y}_i \approx y_i$ (tự tin và đúng) |
| **6.4** | **C** | $\hat{y}_i \approx 1, y_i = 1 \implies$ đóng góp gradient $\approx 0$ | **6.14** | **A** | $x_{ij} = 0\ \forall i \implies \frac{\partial J}{\partial w_j} = 0$, $w_j$ không đổi |
| **6.5** | **B** | MLE: cực đại xác suất quan sát được dữ liệu train | **6.15** | **B** | Ít dùng MSE cho Logistic vì mất tính lồi |
| **6.6** | **C** | Margin toàn dải trong SVM tuyến tính: $2/\|w\|_2$ | **6.16** | **C** | Cực tiểu $\frac{1}{2}\|w\|_2^2$ để cực đại margin |
| **6.7** | **C** | Support vectors: các điểm có $\alpha_i > 0$ | **6.17** | **D** | $\alpha_i = 0$: điểm ngoài margin, đúng lớp, không ảnh hưởng |
| **6.8** | **B** | Tăng $C$ trong SVM lề mềm $\to$ margin hẹp, ít vi phạm | **6.18** | **B** | Vai trò $C$: đánh đổi độ rộng margin và mức phạt vi phạm |
| **6.9** | **B** | Bài toán đối ngẫu SVM có $N$ biến (bằng số mẫu) | **6.19** | **C** | Điểm phân lớp sai trong Soft-margin có $\xi_i > 1$ |
| **6.10** | **B** | Kernel trick KHÔNG ánh xạ tường minh (Sai) | **6.20** | **C** | Kernel trick ngầm ánh xạ lên cao chiều không cần tính $\phi$ |

---

## Câu 6.1

> **Đề bài:** Hàm sigmoid $\sigma(z) = \frac{1}{1 + e^{-z}}$ có giá trị đầu ra thuộc khoảng nào?
>
> * A. $[0, \infty)$
> * B. $(-1, 1)$
> * **C. $(0, 1)$**
> * D. $[0, 1]$

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)

Hàm Sigmoid (còn gọi là hàm Logistic) là cầu nối biến mọi điểm số tuyến tính $z = w^T x + b \in (-\infty, +\infty)$ thành một **xác suất hợp lệ** cho bài toán phân loại nhị phân:

$$\sigma(z) = \frac{1}{1 + e^{-z}}$$

**Chứng minh chặt chẽ miền giá trị là khoảng MỞ $(0, 1)$:**
* Với mọi số thực $z$ hữu hạn ($z \in \mathbb{R}$), hàm mũ $e^{-z}$ luôn **dương nghiêm ngặt** ($e^{-z} > 0$) và hữu hạn.
* Cộng thêm $1$ vào cả hai vế: mẫu số $1 + e^{-z} > 1$ (và hữu hạn).
* Nghịch đảo lại: $0 < \frac{1}{1 + e^{-z}} < 1$.
* Khi $z \to +\infty$ thì $e^{-z} \to 0^+ \implies \sigma(z) \to 1^-$; khi $z \to -\infty$ thì $e^{-z} \to +\infty \implies \sigma(z) \to 0^+$.

Do đó, với mọi $z$ hữu hạn, hàm Sigmoid **không bao giờ chạm đúng mốc $0$ hay đúng mốc $1$**, nên tập giá trị chính xác tuyệt đối là **khoảng mở $(0, 1)$**.

### 2. Giải phẫu chi tiết các phương án SAI

* **A. $[0, \infty)$ (Sai):** Đây là miền giá trị của hàm kích hoạt **ReLU** ($\max(0, z)$) hoặc các đại lượng không âm không bị chặn trên. Sigmoid luôn bị chặn trên nghiêm ngặt bởi $1$.
* **B. $(-1, 1)$ (Sai):** Đây là miền giá trị của hàm kích hoạt **$\tanh(z) = \frac{e^z - e^{-z}}{e^z + e^{-z}}$** (nhận cả giá trị âm). Sigmoid luôn dương nên không có phần âm.
* **D. $[0, 1]$ (Sai — BẪY KINH ĐIỂN):** Rất nhiều bạn chọn nhầm D vì nghĩ xác suất nằm trong đoạn đóng $[0, 1]$. Nhưng về mặt giải tích, phương trình $\frac{1}{1 + e^{-z}} = 0$ hay $= 1$ đều **vô nghiệm** trên $\mathbb{R}$, nên hai đầu mút $0$ và $1$ không thuộc tập giá trị!

### 3. Câu hỏi xoáy khi thi vấn đáp
* *Hỏi:* Nếu trong code Python tính `1 / (1 + np.exp(-1000))`, máy tính vẫn in ra đúng `1.0`. Vậy tại sao lý thuyết lại nói là khoảng mở $(0, 1)$?
* *Trả lời chốt:* Máy tính in `1.0` là do **làm tròn dấu phẩy động (floating-point precision)** vì $e^{-1000}$ quá nhỏ bị máy tính làm tròn thành $0$. Về bản chất toán học, $e^{-1000} > 0$ nên $\sigma(1000)$ vẫn nhỏ hơn $1$ một lượng cực nhỏ.

---

## Câu 6.2

> **Đề bài:** Trong logistic regression, hàm mất mát thường dùng là:
>
> * A. Mean Squared Error (MSE)
> * **B. Binary Cross-Entropy**
> * C. Hinge loss
> * D. Mean Absolute Error

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)

**Binary Cross-Entropy (BCE)** — còn gọi là **Log-Loss** — là hàm mất mát chuẩn của Hồi quy Logistic nhị phân:

$$J(w, b) = -\frac{1}{N}\sum_{i=1}^{N}\Big[y_i \ln(\hat{y}_i) + (1 - y_i)\ln(1 - \hat{y}_i)\Big]$$

Nó không phải công thức bịa ngẫu nhiên, mà xuất phát trực tiếp từ **Nguyên lý Hợp lý cực đại (MLE)** trên phân phối Bernoulli:
* Phạt cực nặng những dự đoán **sai mà còn tự tin** (ví dụ $y_i = 1$ mà đoán $\hat{y}_i = 0{,}01 \implies -\ln(0{,}01) \approx 4{,}605$).
* Kết hợp với Sigmoid tạo thành **hàm lồi toàn cục** và có gradient rút gọn cực đẹp là $\frac{1}{N}\sum (\hat{y}_i - y_i)x_i$.

### 2. Giải phẫu chi tiết các phương án SAI

* **A. Mean Squared Error (MSE — Sai):** Hàm mất mát chuẩn của **Hồi quy tuyến tính** (dự báo số thực liên tục). Nếu dùng MSE sau Sigmoid sẽ làm mất tính lồi (xem kỹ ở BT 6.15).
* **C. Hinge loss (Sai):** Có dạng $\max(0, 1 - y_i f(x_i))$ với nhãn $y_i \in \{-1, +1\}$, là hàm mất mát đặc trưng của **Soft-margin SVM**.
* **D. Mean Absolute Error (MAE — Sai):** Có dạng $\frac{1}{N}\sum |y_i - \hat{y}_i|$, dùng cho **Hồi quy** khi muốn bền vững với điểm ngoại lai (và bị gãy góc không khả vi tại $0$).

---

## Câu 6.3

> **Đề bài:** Điều nào sau đây đúng về hàm mất mát cross-entropy trong logistic regression?
>
> * A. Luôn có nghiệm dạng đóng
> * **B. Là hàm lồi theo tham số mô hình**
> * C. Không phân biệt được với MSE
> * D. Chỉ dùng cho bài toán đa lớp

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)

Hàm mất mát Binary Cross-Entropy kết hợp với mô hình tuyến tính qua Sigmoid $\hat{y}_i = \sigma(w^T x_i + b)$ là một **hàm lồi (convex function)** theo vector tham số $(w, b)$.

**Chứng minh nhanh bằng Ma trận Hessian (Đạo hàm bậc hai):**
* Đạo hàm bậc nhất theo $w$: $\nabla_w J = \frac{1}{N} X^T (\hat{y} - y)$ (với $X$ xếp mẫu theo hàng).
* Đạo hàm bậc hai (Ma trận Hessian):
  $$H = \nabla_w^2 J = \frac{1}{N} X^T D X$$
  trong đó $D$ là ma trận đường chéo có các phần tử $D_{ii} = \hat{y}_i (1 - \hat{y}_i) > 0$ (vì $0 < \hat{y}_i < 1$).
* Với mọi vector $v \in \mathbb{R}^d$, ta luôn có dạng toàn phương:
  $$v^T H v = \frac{1}{N} (Xv)^T D (Xv) = \frac{1}{N}\sum_{i=1}^{N} D_{ii}(Xv)_i^2 \ge 0$$
* Hessian nửa xác định dương mọi nơi $\implies$ $J(w, b)$ là **hàm lồi**!

**Ý nghĩa thực tế của tính lồi:** Đồ thị $J(w, b)$ có hình chiếc bát không có hố bẫy cục bộ. Mọi điểm cực tiểu địa phương tìm được đều là **cực tiểu toàn cục**, nên Gradient Descent (với $\eta$ phù hợp) không sợ bị kẹt ở nghiệm xấu!

### 2. Giải phẫu chi tiết các phương án SAI

* **A. Luôn có nghiệm dạng đóng (Sai):** Đây là điểm khác biệt lớn nhất so với Linear Regression! Khi đặt phương trình $\nabla_w J = \frac{1}{N}\sum (\sigma(w^T x_i + b) - y_i)x_i = 0$, tham số $w$ bị kẹt bên trong hàm phi tuyến $\sigma(\cdot)$ nên **không thể giải đại số một bước** như $(X^T X)^\dagger X^T y$, mà bắt buộc phải giải lặp (Gradient Descent, Newton-Raphson, L-BFGS).
* **C. Không phân biệt được với MSE (Sai):** BCE dùng logarit ($-\ln p$), còn MSE dùng bình phương $(y - p)^2$; hai hàm có đồ thị, đạo hàm và tính chất lồi hoàn toàn khác nhau.
* **D. Chỉ dùng cho bài toán đa lớp (Sai):** Cross-Entropy dùng cho **cả phân loại nhị phân** (Binary Cross-Entropy) **lẫn đa lớp** (Categorical Cross-Entropy với Softmax).

---

## Câu 6.4

> **Đề bài:** Đạo hàm của $J$ theo $w_j$ trong logistic regression có dạng $\frac{1}{N}\sum_{i}(\hat{y}_i - y_i)x_{ij}$. Vậy tại điểm dữ liệu được dự đoán đúng với xác suất rất cao ($\hat{y}_i \approx 1$ và $y_i = 1$), gradient đóng góp:
>
> * A. Lớn âm
> * B. Lớn dương
> * **C. Gần bằng $0$**
> * D. Bằng $1$

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)

Xét phần đóng góp của riêng mẫu thứ $i$ vào đạo hàm $\frac{\partial J}{\partial w_j}$ là $\frac{1}{N}(\hat{y}_i - y_i)x_{ij}$.
Khi mô hình dự đoán đúng với xác suất rất cao ($\hat{y}_i \approx 1$, ví dụ $\hat{y}_i = 0{,}999$) và nhãn thật $y_i = 1$:
* Hiệu số sai lệch xác suất là $\hat{y}_i - y_i = 0{,}999 - 1 = -0{,}001 \approx 0$.
* Với đặc trưng $x_{ij}$ hữu hạn cố định (ví dụ $x_{ij} = 2$), tích $(\hat{y}_i - y_i)x_{ij} = -0{,}002 \approx 0$ (còn chia thêm $N$ lại càng bé nữa!).

**Trực giác học máy:** Mẫu nào mô hình đã đoán rất đúng và rất tự tin rồi thì không cần phải kéo trọng số $w_j$ sửa đổi vì nó nữa — toàn bộ lực kéo của gradient được dồn cho những mẫu đang bị đoán sai hoặc còn lấp lửng quanh $0{,}5$!

### 2. Giải phẫu chi tiết các phương án SAI

* **A. Lớn âm (Sai):** Chỉ xảy ra khi $y_i = 1$ nhưng máy đoán **sai tự tin** $\hat{y}_i \approx 0$ (khi đó $\hat{y}_i - y_i \approx -1$, kết hợp $x_{ij} > 0$ mới tạo đóng góp âm lớn).
* **B. Lớn dương (Sai):** Vì $\hat{y}_i < 1$ và $y_i = 1$ nên $\hat{y}_i - y_i$ luôn âm (không thể dương).
* **D. Bằng $1$ (Sai):** Đoán đúng không làm gradient bằng $1$; nếu bằng $1$ thì thuật toán sẽ mãi không bao giờ dừng lại được!

---

## Câu 6.5

> **Đề bài:** Mục tiêu của nguyên lý hợp lý cực đại (MLE) trong logistic regression là gì?
>
> * A. Cực tiểu khoảng cách hình học
> * **B. Cực đại xác suất quan sát được dữ liệu huấn luyện**
> * C. Cực đại margin
> * D. Cực tiểu số lượng tham số

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)

**Nguyên lý Hợp lý cực đại (Maximum Likelihood Estimation — MLE)** là nền tảng thống kê suy diễn ra hàm mất mát của Logistic Regression:
* Mỗi mẫu $(x_i, y_i)$ có xác suất xuất hiện đúng nhãn thật $y_i \in \{0, 1\}$ theo phân phối Bernoulli là $P(y_i \mid x_i; w) = \hat{y}_i^{y_i}(1 - \hat{y}_i)^{1 - y_i}$.
* Giả sử $N$ mẫu độc lập có điều kiện, xác suất quan sát được toàn bộ tập nhãn huấn luyện là **hàm hợp lý (Likelihood)**:
  $$L(w) = \prod_{i=1}^{N} \hat{y}_i^{y_i}(1 - \hat{y}_i)^{1 - y_i}$$
* **Mục tiêu của MLE:** Tìm bộ tham số $w^*$ làm **cực đại hóa $L(w)$** — tức làm cho tập dữ liệu huấn luyện ta đang thấy ngoài đời trở nên "hợp lý nhất / có xác suất xảy ra cao nhất" dưới mô hình!
* Khi lấy $-\frac{1}{N}\ln L(w)$, bài toán cực đại hóa Likelihood biến đổi tương đương thành bài toán **cực tiểu hóa Binary Cross-Entropy**.

### 2. Giải phẫu chi tiết các phương án SAI

* **A. Cực tiểu khoảng cách hình học (Sai):** Đây là góc nhìn hình học của bình phương tối thiểu hoặc phân cụm, không phải định nghĩa của MLE.
* **C. Cực đại margin (Sai):** Đây là nguyên lý cốt lõi của **Máy Vector Hỗ trợ (SVM)**.
* **D. Cực tiểu số lượng tham số (Sai):** MLE tối ưu *giá trị* của các tham số $w$, không thay đổi *số lượng* tham số của mô hình.

---

## Câu 6.6

> **Đề bài:** Trong SVM tuyến tính, margin được tính bằng:
>
> * A. $\|w\|$
> * B. $1 / \|w\|$
> * **C. $2 / \|w\|$**
> * D. $\|w\|^2$

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)

Trong SVM lề cứng, sau khi chuẩn hóa tỉ lệ $(w, b)$ để hai siêu phẳng đỡ (hai mép vỉa hè) đi qua các điểm gần nhất mang giá trị $+1$ và $-1$:
* Siêu phẳng đỡ Dương: $w^T x + b = +1$.
* Siêu phẳng quyết định (tim đường): $w^T x + b = 0$.
* Siêu phẳng đỡ Âm: $w^T x + b = -1$.

Khoảng cách hình học giữa hai siêu phẳng song song $w^T x + b = +1$ và $w^T x + b = -1$ (toàn bộ bề rộng đại lộ) là:

$$\mathrm{Margin} = \frac{|(+1) - (-1)|}{\|w\|_2} = \frac{2}{\|w\|_2}$$

**Ví dụ tính tay:** Cho siêu phẳng chuẩn hóa $3x_1 + 4x_2 - 10 = 0$. Ta có $w = (3, 4)^T \implies \|w\|_2 = \sqrt{3^2 + 4^2} = 5$. Vậy toàn bộ bề rộng dải lề là $\frac{2}{5} = 0{,}4$ (mỗi bên vỉa hè rộng $\frac{1}{5} = 0{,}2$).

### 2. Giải phẫu chi tiết các phương án SAI & Lưu ý quy ước

* **A. $\|w\|$ (Sai):** Độ rộng lề tỷ lệ **nghịch** với $\|w\|_2$, không phải tỷ lệ thuận.
* **B. $1 / \|w\|$ (Sai theo quy ước BT 6.6):** Đây là khoảng cách **một phía** (từ mặt quyết định $0$ tới một trong hai mặt đỡ $\pm 1$). *(Lưu ý: Slide 5.2 có chỗ gọi khoảng cách 1 phía là margin, nhưng Sách bài tập BT 6.6 quy ước margin là **toàn bộ bề rộng giữa hai mặt đỡ** $\implies$ chọn **C**).*
* **D. $\|w\|^2$ (Sai):** Đại lượng $\frac{1}{2}\|w\|_2^2$ là hàm mục tiêu cần *cực tiểu hóa* để làm margin $2/\|w\|_2$ đạt cực đại, không phải công thức tính margin.

---

## Câu 6.7

> **Đề bài:** Support vectors là những điểm:
>
> * A. Nằm sai phía siêu phẳng
> * B. Nằm đúng siêu phẳng
> * **C. Có $\alpha_i > 0$ trong bài toán đối ngẫu**
> * D. Có khoảng cách đến siêu phẳng nhỏ hơn $1$

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)

Khi chuyển bài toán SVM sang dạng **Đối ngẫu (Dual problem)** bằng nhân tử Lagrange, mỗi mẫu huấn luyện thứ $i$ gắn với một hệ số $\alpha_i \ge 0$, và vector pháp tuyến biểu diễn thành:

$$w = \sum_{i=1}^{N} \alpha_i y_i x_i$$

* Mọi điểm nằm an toàn ngoài vỉa hè đều có $\alpha_i = 0$ (không tham gia vào công thức $w$).
* Chỉ những mẫu có **$\alpha_i > 0$** mới thực sự tham gia quyết định siêu phẳng phân cách — chúng được định nghĩa chính xác là các **Support Vectors (Vector hỗ trợ)**:
  * Trong Hard-margin: chúng nằm trên hai siêu phẳng đỡ ($y_i f(x_i) = 1$).
  * Trong Soft-margin: chúng gồm cả các điểm nằm trên hai mặt đỡ ($0 < \alpha_i < C$) lẫn các điểm vi phạm lề / sai lớp ($\alpha_i = C$).

### 2. Giải phẫu chi tiết các phương án SAI

* **A. Nằm sai phía siêu phẳng (Sai):** Sai vì đa số Support Vectors vẫn được phân loại **đúng phía** (nằm trên hai vỉa hè $\pm 1$ hoặc trong dải lề nhưng đúng bên).
* **B. Nằm đúng siêu phẳng (Sai — BẪY HAY GẶP):** Siêu phẳng quyết định là mặt $w^T x + b = 0$ ở chính giữa. Trong Hard-margin không có bất kỳ điểm nào nằm trên mặt $0$ này; các support vectors nằm trên hai **siêu phẳng đỡ** $w^T x + b = \pm 1$.
* **D. Có khoảng cách đến siêu phẳng nhỏ hơn $1$ (Sai):** Khoảng cách hình học tới mặt đỡ là $\frac{1}{\|w\|_2}$ (có thể lớn hơn $1$ nếu $\|w\|_2 < 1$, ví dụ $\|w\|_2 = 0{,}5$ thì khoảng cách tới mặt đỡ là $2 > 1$!). Đừng nhầm khoảng cách hình học $\frac{|f(x)|}{\|w\|_2}$ với lề chức năng $|f(x)| = 1$.

---

## Câu 6.8

> **Đề bài:** Trong SVM lề mềm, tham số $C$ lớn dẫn đến:
>
> * A. Margin rộng hơn, chấp nhận nhiều điểm vi phạm
> * **B. Margin hẹp hơn, hạn chế điểm vi phạm**
> * C. Tăng số lượng support vectors
> * D. Bỏ qua hoàn toàn dữ liệu nhiễu

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)

Hàm mục tiêu của Soft-margin SVM là:

$$\min_{w, b, \xi} \ \frac{1}{2}\|w\|_2^2 + C \sum_{i=1}^{N} \xi_i$$

Tham số $C > 0$ là **đơn giá tiền phạt** cho mỗi đơn vị vi phạm lề $\xi_i$.
* Khi **$C$ lớn** (ví dụ $C = 1000$): Tiền phạt quá đắt đỏ, buộc bài toán tối ưu phải dồn mọi nỗ lực để ép tổng vi phạm $\sum \xi_i$ xuống nhỏ nhất có thể (**hạn chế tối đa điểm vi phạm trên tập Train**).
* Để lách né các điểm gần biên/nhiễu, hệ thống phải chấp nhận tăng $\|w\|_2^2$ lên $\implies$ bề rộng đại lộ $\frac{2}{\|w\|_2}$ bị **co hẹp lại** (tiến gần về Hard-margin, dễ dẫn đến Overfitting).

### 2. Giải phẫu chi tiết các phương án SAI

* **A. Margin rộng hơn, chấp nhận nhiều điểm vi phạm (Sai):** Đây là tác động khi **$C$ nhỏ** (tiền phạt rẻ nên máy ưu tiên mở rộng margin).
* **C. Tăng số lượng support vectors (Sai):** Thực tế khi tăng $C$ làm dải lề hẹp lại, số điểm rơi vào bên trong dải lề thường có xu hướng **giảm đi** (như thí nghiệm Bài 4 trên Breast Cancer: $C = 0{,}1 \to 1 \to 10$ làm số support vectors giảm $54 \to 34 \to 29$), và nhìn chung không có quy luật luôn tăng.
* **D. Bỏ qua hoàn toàn dữ liệu nhiễu (Sai):** Ngược lại, $C$ càng lớn thì mô hình càng **nhạy cảm** với điểm nhiễu (vì bỏ qua 1 điểm nhiễu sẽ bị phạt số tiền $C \xi_i$ cực lớn!).

---

## Câu 6.9

> **Đề bài:** Bài toán đối ngẫu của SVM có bao nhiêu biến?
>
> * A. Bằng số chiều của dữ liệu
> * **B. Bằng số mẫu huấn luyện $N$**
> * C. Luôn bằng $2$
> * D. Bằng số support vectors

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)

Trong bài toán Gốc (Primal), mỗi mẫu huấn luyện $i \in \{1, \dots, N\}$ sinh ra đúng $1$ ràng buộc bất đẳng thức $y_i(w^T x_i + b) \ge 1 - \xi_i$. Khi lập hàm Lagrange để chuyển sang **Bài toán Đối ngẫu (Dual)**, mỗi ràng buộc tương ứng với đúng **1 nhân tử Lagrange $\alpha_i$**.

Do đó, bài toán đối ngẫu SVM luôn có đúng **$N$ biến tối ưu $(\alpha_1, \alpha_2, \dots, \alpha_N)$**, bằng chính **số mẫu huấn luyện $N$**.

### 2. Giải phẫu chi tiết các phương án SAI

* **A. Bằng số chiều của dữ liệu (Sai):** Số chiều đặc trưng $d$ là số biến của vector trọng số $w$ trong **Bài toán Gốc (Primal)**, không phải bài toán Đối ngẫu.
* **C. Luôn bằng $2$ (Sai):** Phân loại nhị phân có $2$ lớp nhưng không liên quan đến số lượng biến đối ngẫu.
* **D. Bằng số support vectors (Sai — BẪY TƯ DUY):** Trước khi giải bài toán đối ngẫu, ta **chưa biết** điểm nào sẽ là support vector ($\alpha_i > 0$) và điểm nào có $\alpha_i = 0$! Ta vẫn phải đặt đủ $N$ biến $\alpha_i$ để giải tối ưu, rồi *sau khi giải xong* mới lọc ra các support vectors.

---

## Câu 6.10

> **Đề bài:** Khi sử dụng kernel trick trong SVM, dữ liệu được ánh xạ tường minh lên không gian đặc trưng.
>
> * A. Đúng
> * **B. Sai**

**Đáp án đúng: B (Sai)**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)

Chữ **"Trick" (Thủ thuật đi đường tắt)** trong **Kernel Trick** mang ý nghĩa hoàn toàn ngược lại với "ánh xạ tường minh":
* Nếu ta tính tường minh vector tọa độ $\phi(x)$ trong không gian đặc trưng mới (có thể lên tới hàng triệu chiều hoặc **vô hạn chiều** như nhân RBF), máy tính sẽ tràn bộ nhớ hoặc không thể tính nổi.
* Nhờ bài toán đối ngẫu chỉ cần tích vô hướng $\langle \phi(x), \phi(z) \rangle$, Kernel Trick dùng trực tiếp hàm $K(x, z)$ tính ngay trên không gian gốc $x, z$ (ví dụ $K_{\text{RBF}}(x, z) = e^{-\gamma \|x - z\|_2^2}$) mà **không bao giờ cần tính hay lưu trữ tường minh vector $\phi(x)$**!

### 2. Tại sao câu A (Đúng) là SAI?
Ánh xạ tường minh $\phi(x)$ chỉ là cách ta *diễn giải về mặt khái niệm toán học* (giúp ta hiểu vì sao nhát cắt phẳng ở cao chiều thành đường cong ở 2D), còn khi thuật toán SVM thực thi với Kernel Trick thì **không tính tường minh $\phi(x)$**.

---

## Câu 6.11

> **Đề bài:** Mô hình logistic regression dùng hàm sigmoid để làm gì?
>
> * A. Biến đổi đầu ra thành một số thực bất kỳ.
> * **B. Biến đổi tổ hợp tuyến tính $z$ thành một giá trị trong khoảng $(0, 1)$ để biểu diễn xác suất.**
> * C. Tạo ra một đường thẳng phân cách hai lớp.
> * D. Tính khoảng cách từ điểm dữ liệu đến đường biên.

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)

Tổ hợp tuyến tính $z = w^T x + b$ nhận mọi giá trị trong $(-\infty, +\infty)$. Hàm Sigmoid $\sigma(z) = \frac{1}{1 + e^{-z}}$ đóng vai trò **hàm nén đơn điệu tăng** ép $z$ vào khoảng mở $(0, 1)$ để diễn giải trực tiếp thành **xác suất hậu nghiệm** $P(y = 1 \mid x)$, từ đó áp ngưỡng $\tau$ (mặc định $0{,}5$) để quyết định lớp $0$ hay $1$.

### 2. Giải phẫu chi tiết các phương án SAI

* **A. Biến đổi đầu ra thành một số thực bất kỳ (Sai):** Chính bản thân $z = w^T x + b$ đã là số thực bất kỳ rồi; Sigmoid làm việc ngược lại là *thu hẹp* nó vào $(0, 1)$.
* **C. Tạo ra một đường thẳng phân cách hai lớp (Sai):** Đường thẳng phân cách $w^T x + b = 0$ đến từ phần tuyến tính $z$ và ngưỡng cắt, không phải do hình chữ S của Sigmoid tạo ra đường thẳng.
* **D. Tính khoảng cách từ điểm dữ liệu đến đường biên (Sai):** Khoảng cách hình học tới đường biên là $\frac{|w^T x + b|}{\|w\|_2}$, không phải $\sigma(z)$.

---

## Câu 6.12

> **Đề bài:** Hàm mất mát Binary Cross-Entropy cho một mẫu $(x_i, y_i)$ với dự đoán $\hat{y}_i$ là:
>
> * **A. $-[y_i \log \hat{y}_i + (1 - y_i)\log(1 - \hat{y}_i)]$**
> * B. $(y_i - \hat{y}_i)^2$
> * C. $|y_i - \hat{y}_i|$
> * D. $\max(0, 1 - y_i \hat{y}_i)$

**Đáp án đúng: A**

### 1. Lý thuyết chuyên sâu về đáp án đúng (A)

Công thức BCE cho $1$ mẫu hoạt động như một **công tắc hai nhánh**:
* Khi $y_i = 1$: nhánh sau triệt tiêu, còn $-\log \hat{y}_i$ (muốn loss nhỏ thì $\hat{y}_i$ phải tiến về $1$).
* Khi $y_i = 0$: nhánh đầu triệt tiêu, còn $-\log(1 - \hat{y}_i)$ (muốn loss nhỏ thì $\hat{y}_i$ phải tiến về $0$).

*(Lưu ý: dấu trừ ở ngoài cùng là bắt buộc vì với $0 < \hat{y}_i < 1$ thì $\log \hat{y}_i < 0$, có dấu trừ mới biến mất mát thành số dương!)*

### 2. Giải phẫu chi tiết các phương án SAI

* **B. $(y_i - \hat{y}_i)^2$ (Sai):** Là **Squared Error** (thành phần của MSE trong Hồi quy tuyến tính).
* **C. $|y_i - \hat{y}_i|$ (Sai):** Là **Absolute Error** (thành phần của MAE trong Hồi quy).
* **D. $\max(0, 1 - y_i \hat{y}_i)$ (Sai):** Là **Hinge Loss** của SVM (dùng nhãn $y_i \in \{-1, +1\}$ và điểm thô $f(x_i)$).

---

## Câu 6.13

> **Đề bài:** Khi nào gradient của logistic regression đối với một mẫu gần bằng $0$?
>
> * A. Khi mẫu đó bị phân lớp sai hoàn toàn.
> * B. Khi mẫu đó ở rất xa đường biên.
> * **C. Khi dự đoán $\hat{y}_i$ rất gần với nhãn thật $y_i$ (mô hình tự tin và đúng).**
> * D. Khi learning rate bằng $0$.

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)

Đóng góp gradient của mẫu thứ $i$ là $(\hat{y}_i - y_i)x_i$. Với vector đặc trưng $x_i$ hữu hạn, đóng góp này tiến về $0$ khi và chỉ khi thừa số $(\hat{y}_i - y_i) \to 0$, tức **xác suất dự đoán $\hat{y}_i$ rất sát nhãn thật $y_i$** (hoặc $y_i = 1, \hat{y}_i \approx 1$; hoặc $y_i = 0, \hat{y}_i \approx 0$).

### 2. Giải phẫu chi tiết các phương án SAI

* **A. Khi mẫu đó bị phân lớp sai hoàn toàn (Sai):** Lúc đó $|\hat{y}_i - y_i| \approx 1$ (đạt mức tối đa!), tạo ra gradient rất lớn để kéo mạnh trọng số sửa sai.
* **B. Khi mẫu đó ở rất xa đường biên (Sai — BẪY TINH VI):** Một điểm ở rất xa đường biên nhưng nằm ở **phía SAI** thì $\hat{y}_i$ tiến sát nhãn ngược lại $\implies |\hat{y}_i - y_i| \approx 1$ và gradient vẫn rất lớn! Phải xa đường biên ở **đúng phía** thì mới cho $\hat{y}_i \approx y_i$.
* **D. Khi learning rate bằng $0$ (Sai — BẪY CỰC HAY GẶP):** Đặt $\eta = 0$ làm **bước cập nhật** $\eta \nabla J = 0$, nhưng bản thân vector **gradient $\nabla J$** không phụ thuộc vào $\eta$ nên nó vẫn khác $0$ bình thường!

---

## Câu 6.14

> **Đề bài:** Trong logistic regression, đạo hàm $\frac{\partial J}{\partial w_j} = \frac{1}{N}\sum_{i}(\hat{y}_i - y_i)x_{ij}$. Điều gì xảy ra nếu tất cả $x_{ij}$ đều bằng $0$?
>
> * **A. Gradient bằng $0$, trọng số $w_j$ không thay đổi.**
> * B. Gradient bằng vô cùng.
> * C. Mô hình tự động thêm bias.
> * D. Hàm sigmoid trả về $0$.

**Đáp án đúng: A**

### 1. Lý thuyết chuyên sâu về đáp án đúng (A)

Nếu cột đặc trưng thứ $j$ có $x_{ij} = 0$ trên mọi mẫu $i = 1, \dots, N$ (và không có phạt điều chuẩn L1/L2), thay thẳng vào công thức đạo hàm:

$$\frac{\partial J}{\partial w_j} = \frac{1}{N}\sum_{i=1}^{N} (\hat{y}_i - y_i) \cdot 0 = 0$$

Khi chạy Gradient Descent: $w_j^{(t+1)} = w_j^{(t)} - \eta \cdot 0 = w_j^{(t)}$. Vậy trọng số $w_j$ đứng yên bất động ở giá trị khởi tạo ban đầu. Điều này hoàn toàn hợp lý: một cột dữ liệu toàn số $0$ không mang bất kỳ thông tin phân biệt nào nên mô hình không cần học gì từ nó.

### 2. Giải phẫu chi tiết các phương án SAI

* **B. Gradient bằng vô cùng (Sai):** Tổng của các số $0$ bằng $0$, hoàn toàn hữu hạn.
* **C. Mô hình tự động thêm bias (Sai):** Gradient bằng $0$ không làm thay đổi kiến trúc mô hình.
* **D. Hàm sigmoid trả về $0$ (Sai):** Thứ nhất, $z_i = \sum_{k} w_k x_{ik} + b$ vẫn còn các cột đặc trưng khác ($k \ne j$) và bias $b$. Thứ hai, ngay cả khi $z_i = 0$ thì $\sigma(0) = \mathbf{0{,}5}$ chứ không phải $0$!

---

## Câu 6.15

> **Đề bài:** Vì sao hàm mất mát Mean Squared Error ít được dùng cho logistic regression?
>
> * A. Vì MSE luôn dương.
> * **B. Vì MSE làm cho bài toán không lồi, dễ kẹt cực tiểu địa phương.**
> * C. Vì MSE không khả vi.
> * D. Vì MSE chỉ dùng cho hồi quy tuyến tính.

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)

Nếu dùng MSE cho Logistic Regression: $J_{\text{MSE}}(w) = \frac{1}{N}\sum_{i=1}^{N}\big(\sigma(w^T x_i + b) - y_i\big)^2$, ta gặp 2 nhược điểm chí mạng:
1. **Mất tính lồi (Non-convex):** Phép lồng hàm bình phương ra ngoài hàm phi tuyến chữ S làm bề mặt hàm mất mát uốn lượn gồ ghề, sinh ra nhiều **cực tiểu địa phương** khiến Gradient Descent dễ mắc kẹt ở nghiệm xấu.
2. **Bão hòa đạo hàm (Vanishing gradient):** Đạo hàm của $J_{\text{MSE}}$ chứa thừa số $\sigma'(z_i) = \hat{y}_i(1 - \hat{y}_i)$ không bị triệt tiêu. Khi máy đoán sai tự tin ($\hat{y}_i \to 0$ hoặc $1$), thừa số này tiến về $0$ khiến quá trình học bị đứng khựng lại.

Ngược lại, **Binary Cross-Entropy** vừa triệt tiêu sạch $\hat{y}_i(1 - \hat{y}_i)$ vừa đảm bảo **tính lồi toàn cục**!

### 2. Giải phẫu chi tiết các phương án SAI

* **A. Vì MSE luôn dương (Sai):** MSE luôn không âm ($\ge 0$, có thể bằng $0$), và tính không âm là đặc điểm bình thường của mọi hàm mất mát (BCE cũng luôn dương!).
* **C. Vì MSE không khả vi (Sai):** Hàm bình phương kết hợp Sigmoid đều trơn và khả vi mọi nơi.
* **D. Vì MSE chỉ dùng cho hồi quy tuyến tính (Sai):** MSE dùng được cho rất nhiều mô hình hồi quy khác (đa thức, mạng nơ-ron hồi quy, cây hồi quy CART).

---

## Câu 6.16

> **Đề bài:** Trong SVM tuyến tính (lề cứng), chúng ta cực tiểu $\frac{1}{2}\|w\|^2$ nhằm mục đích gì?
>
> * A. Giảm số lượng support vectors.
> * B. Tăng bias của mô hình.
> * **C. Cực đại margin giữa hai lớp.**
> * D. Đảm bảo mọi điểm đều được phân đúng.

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)

Với ràng buộc chuẩn hóa $y_i(w^T x_i + b) \ge 1$, bề rộng dải lề giữa hai siêu phẳng đỡ là $\mathrm{Margin} = \frac{2}{\|w\|_2}$.
Để cực đại hóa $\frac{2}{\|w\|_2}$, ta cần cực tiểu hóa mẫu số $\|w\|_2$. Việc chuyển sang $\min \frac{1}{2}\|w\|_2^2$ (bỏ dấu căn bậc hai và thêm $\frac{1}{2}$) **giữ nguyên hoàn toàn nghiệm tối ưu** nhưng biến bài toán thành quy hoạch bậc hai lồi trơn rất dễ giải.

### 2. Giải phẫu chi tiết các phương án SAI

* **A. Giảm số lượng support vectors (Sai):** Hàm mục tiêu $\frac{1}{2}\|w\|_2^2$ đo độ dài vector pháp tuyến, không đếm số lượng support vectors.
* **B. Tăng bias của mô hình (Sai):** Tham số $b$ thậm chí không xuất hiện trong biểu thức $\frac{1}{2}\|w\|_2^2$.
* **D. Đảm bảo mọi điểm đều được phân đúng (Sai — BẪY):** Việc đảm bảo mọi điểm phân loại đúng là nhiệm vụ của **các điều kiện ràng buộc** $y_i(w^T x_i + b) \ge 1$, không phải của hàm mục tiêu $\frac{1}{2}\|w\|_2^2$ (nếu không có ràng buộc thì $\min \frac{1}{2}\|w\|_2^2$ sẽ cho ngay $w = 0$!).

---

## Câu 6.17

> **Đề bài:** Trong bài toán đối ngẫu của SVM, những mẫu nào có $\alpha_i = 0$?
>
> * A. Các support vectors.
> * B. Các điểm nằm trong margin.
> * C. Các điểm bị phân lớp sai.
> * **D. Các điểm nằm ngoài margin, được phân lớp đúng và không ảnh hưởng đến siêu phẳng.**

**Đáp án đúng: D**

### 1. Lý thuyết chuyên sâu về đáp án đúng (D)

Theo điều kiện bù trừ KKT (*Complementary Slackness*):

$$\alpha_i \Big[y_i(w^T x_i + b) - 1 + \xi_i\Big] = 0$$

Với mọi điểm nằm an toàn hẳn **ngoài dải lề** và đúng lớp, ta có $y_i(w^T x_i + b) > 1$ (và $\xi_i = 0$), tức biểu thức trong ngoặc vuông **dương nghiêm ngặt** ($> 0$). Để tích bằng $0$, bắt buộc **$\alpha_i = 0$**. Khi thay vào $w = \sum \alpha_i y_i x_i$, các điểm này đóng góp đúng $0$ nên **hoàn toàn không ảnh hưởng đến siêu phẳng quyết định**.

### 2. Giải phẫu chi tiết các phương án SAI

* **A. Các support vectors (Sai):** Được định nghĩa bởi $\alpha_i > 0$.
* **B. Các điểm nằm trong margin (Sai):** Trong Soft-margin, các điểm nằm trong dải lề có $\xi_i > 0$ và nhận giá trị kịch trần $\alpha_i = C > 0$.
* **C. Các điểm bị phân lớp sai (Sai):** Có $\xi_i > 1$ và cũng nhận $\alpha_i = C > 0$ (là support vectors vi phạm lề).

---

## Câu 6.18

> **Đề bài:** Vai trò của tham số $C$ trong SVM lề mềm là gì?
>
> * A. Quyết định số chiều của không gian đặc trưng.
> * **B. Đánh đổi giữa độ rộng margin và mức phạt đối với các điểm vi phạm margin.**
> * C. Xác định tốc độ học của thuật toán tối ưu.
> * D. Là ngưỡng để quyết định lớp của một điểm.

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)

Trong hàm mục tiêu Soft-margin SVM: $\min \frac{1}{2}\|w\|_2^2 + C \sum_{i=1}^N \xi_i$, siêu tham số $C > 0$ là trọng số cân bằng giữa:
* **Số hạng 1 ($\frac{1}{2}\|w\|_2^2$):** Muốn mở rộng độ rộng margin tối đa để tăng khả năng tổng quát hóa.
* **Số hạng 2 ($C \sum \xi_i$):** Muốn phạt nặng và giảm thiểu các điểm vi phạm lề trên tập huấn luyện.

$C$ lớn nghiêng về ít lỗi trên Train (margin hẹp, dễ Overfit); $C$ nhỏ nghiêng về margin rộng thoáng (chấp nhận vi phạm, tránh Overfit nhưng quá nhỏ sẽ Underfit).

### 2. Giải phẫu chi tiết các phương án SAI

* **A. Quyết định số chiều của không gian đặc trưng (Sai):** Do dữ liệu đầu vào hoặc loại hàm Kernel quyết định.
* **C. Xác định tốc độ học của thuật toán tối ưu (Sai):** Đó là learning rate $\eta$ trong Gradient Descent.
* **D. Là ngưỡng để quyết định lớp của một điểm (Sai):** SVM phân lớp theo dấu của $w^T x + b$ (ngưỡng $0$).

---

## Câu 6.19

> **Đề bài:** Một điểm dữ liệu bị phân lớp sai trong SVM lề mềm sẽ có:
>
> * A. $\xi_i = 0$
> * B. $0 < \xi_i < 1$
> * **C. $\xi_i > 1$**
> * D. $\xi_i < 0$

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)

Với nhãn $y_i \in \{-1, +1\}$ và hàm quyết định $f(x_i) = w^T x_i + b$, một điểm bị **phân lớp sai** nghĩa là dự đoán $f(x_i)$ và nhãn thật $y_i$ **trái dấu nhau**, tức $y_i f(x_i) < 0$.
Từ ràng buộc lề mềm $y_i f(x_i) \ge 1 - \xi_i$, chuyển vế ta được:

$$\xi_i \ge 1 - y_i f(x_i) > 1 - 0 = 1 \implies \mathbf{\xi_i > 1}$$

**Ví dụ tính tay:** Mẫu có nhãn thật $y_i = -1$, máy tính ra $f(x_i) = +0{,}4$ (đoán nhầm thành $+1$). Tích có dấu $y_i f(x_i) = -0{,}4 < 0 \implies$ biến bù tối thiểu $\xi_i = 1 - (-0{,}4) = \mathbf{1{,}4} > 1$.

### 2. Giải phẫu chi tiết các phương án SAI

* **A. $\xi_i = 0$ (Sai):** Điểm nằm an toàn ngoài lề (hoặc trên mặt đỡ $\pm 1$), phân loại **đúng**.
* **B. $0 < \xi_i < 1$ (Sai — BẪY KINH ĐIỂN):** Điểm lấn vào bên trong dải lề nhưng có $0 < y_i f(x_i) < 1$ nên **vẫn nằm đúng phía tim đường (phân loại ĐÚNG)**!
* **D. $\xi_i < 0$ (Sai):** Vi phạm điều kiện bắt buộc $\xi_i \ge 0$ của biến bù trong bài toán SVM.

---

## Câu 6.20

> **Đề bài:** Kernel trick trong SVM cho phép:
>
> * A. Giảm số lượng mẫu huấn luyện.
> * B. Tính toán trực tiếp trong không gian đầu vào mà không cần ánh xạ đặc trưng.
> * **C. Ngầm ánh xạ dữ liệu lên không gian đặc trưng nhiều chiều hơn mà không cần tính tường minh ánh xạ.**
> * D. Loại bỏ các điểm nhiễu.

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)

Trong công thức đối ngẫu SVM, dữ liệu chỉ xuất hiện qua tích vô hướng $x_i^T x_j$. Bằng cách thay thế nó bằng hàm nhân đối xứng nửa xác định dương (thỏa điều kiện Mercer):

$$K(x_i, x_j) = \langle \phi(x_i), \phi(x_j) \rangle$$

SVM tìm được siêu phẳng lề cực đại trong một **không gian đặc trưng nhiều chiều (thậm chí vô hạn chiều như RBF)** tương ứng với **đường biên cong phi tuyến** ở không gian đầu vào — hoàn toàn **ngầm định mà không bao giờ phải tính tường minh vector $\phi(x)$**!

### 2. Giải phẫu chi tiết các phương án SAI

* **A. Giảm số lượng mẫu huấn luyện (Sai):** Ma trận Gram Kernel vẫn có kích thước $N \times N$ trên toàn bộ $N$ mẫu huấn luyện.
* **B. Tính toán trực tiếp trong không gian đầu vào mà không cần ánh xạ đặc trưng (Sai — BẪY DIỄN ĐẠT):** Đọc lướt rất dễ nhầm B với C! Điểm sai của B là phủ nhận vai trò của không gian đặc trưng ("không cần ánh xạ đặc trưng"). Thực chất Kernel trick *vẫn dựa trên ánh xạ ngầm* $\phi$ lên không gian đặc trưng (chỉ là *không cần tính tường minh* $\phi$ mà thôi).
* **D. Loại bỏ các điểm nhiễu (Sai):** Kernel chỉ giúp tạo biên phi tuyến; nó không tự nhận diện hay xóa nhiễu (thậm chí chọn RBF với $\gamma$ lớn và $C$ lớn còn dễ học thuộc lòng $100\%$ nhiễu!).