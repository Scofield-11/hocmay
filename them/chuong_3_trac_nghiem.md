# Cẩm nang Trắc nghiệm & Vấn đáp Chuyên sâu — Chương 3: Gradient Descent và Thuật toán Perceptron

> **Cách xem đẹp nhất trong VS Code:** Mở tệp và nhấn `Ctrl + Shift + V` (Windows/Linux) hoặc `Cmd + Shift + V` (macOS) để bật chế độ **Markdown Preview** hiển thị sắc nét toàn bộ công thức toán LaTeX và bảng biểu.
>
> **Phạm vi:** Toàn bộ **20 câu trắc nghiệm Chương 3 (BT 3.1 – BT 3.20)** theo *Bài tập Học máy v6* (ĐH Thủy Lợi), khớp chính xác khóa đáp án trang 38–39. Mỗi câu gồm: **Lý thuyết chuyên sâu đáp án đúng**, **Giải phẫu chi tiết từng phương án sai**, **Ví dụ minh họa / Tính tay**, và **Câu hỏi xoáy thi vấn đáp**.

## Bảng tra nhanh Đáp án Chương 3 (20 câu)

| Câu | Đáp án | Chủ đề cốt lõi | Câu | Đáp án | Chủ đề cốt lõi |
| :--- | :---: | :--- | :--- | :---: | :--- |
| **3.1** | **B** | Gradient Descent: tối ưu hàm mục tiêu tìm cực trị | **3.11** | **C** | Mini-batch GD kết hợp Batch GD và SGD |
| **3.2** | **C** | $\eta$ (learning rate): kích thước bước cập nhật | **3.12** | **C** | Tác giả Perceptron: Frank Rosenblatt |
| **3.3** | **C** | Công thức cập nhật GD: $w \leftarrow w - \eta \nabla L(w)$ | **3.13** | **B** | Perceptron thiết kế cho phân lớp nhị phân |
| **3.4** | **A** | Điều kiện dừng GD: Gradient xấp xỉ bằng $0$ | **3.14** | **B** | Nhãn Perceptron dựa trên dấu của $w^T x$ |
| **3.5** | **B** | Learning rate quá nhỏ $\to$ hội tụ chậm | **3.15** | **D** | Cập nhật Perceptron khi sai: $w \leftarrow w + yx$ |
| **3.6** | **C** | Learning rate quá lớn $\to$ dao động / bỏ qua cực tiểu | **3.16** | **A** | Điều kiện hội tụ PLA: phân tách tuyến tính được |
| **3.7** | **C** | Batch GD dùng toàn bộ tập huấn luyện | **3.17** | **B** | Precision $= \frac{TP}{TP + FP}$ |
| **3.8** | **C** | Độ phức tạp 1 bước Batch GD: $O(N)$ | **3.18** | **A** | F1-score: trung bình điều hòa của Precision & Recall |
| **3.9** | **B** | SGD cập nhật dựa trên $1$ mẫu ngẫu nhiên | **3.19** | **D** | $50.000$ mẫu, online learning $\to$ SGD |
| **3.10** | **B** | Ưu điểm lớn nhất của SGD: chi phí cập nhật thấp | **3.20** | **D** | $N = 1.000, k = 50 \implies 1.000/50 = 20$ bước/epoch |

---

## Câu 3.1

> **Đề bài:** Gradient Descent là thuật toán được sử dụng chủ yếu để:
>
> * A. Giảm số chiều dữ liệu
> * **B. Tối ưu hàm mục tiêu bằng cách tìm cực trị**
> * C. Phân cụm dữ liệu
> * D. Trực quan hóa dữ liệu

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)

**Gradient Descent (Hạ gradient)** là thuật toán tối ưu hóa lặp bậc nhất quan trọng bậc nhất trong Học máy và Học sâu. Nhiệm vụ của nó là tìm bộ tham số $w^*$ sao cho **hàm mục tiêu (hàm mất mát)** $L(w)$ đạt giá trị cực tiểu (cực trị nhỏ nhất):

$$
w^* = \arg\min_w L(w)
$$

**Tại sao ta cần Gradient Descent thay vì giải phương trình đạo hàm bằng $0$?**
Ở Hồi quy tuyến tính đơn giản (Chương 2), ta giải được nghiệm đóng $w^* = (XX^T)^\dagger Xy$. Nhưng trong thực tế, đa số bài toán Học máy (Hồi quy Logistic, Mạng nơ-ron sâu hàng triệu tham số, hoặc khi số chiều $d$ quá lớn làm nghịch đảo ma trận $O(d^3)$ bất khả thi) **không có công thức nghiệm đóng** hoặc giải trực tiếp quá đắt đỏ. Gradient Descent giải quyết bằng cách xuất phát từ một điểm $w_0$ rồi **lặp đi lặp lại từng bước nhỏ đi xuống theo độ dốc** cho tới khi chạm đáy.

### 2. Giải phẫu chi tiết các phương án SAI

* **A. Giảm số chiều dữ liệu (Sai):** Là mục tiêu của các thuật toán như **PCA** (Phân tích thành phần chính), t-SNE, UMAP (Chương 6).
* **C. Phân cụm dữ liệu (Sai):** Phân cụm là một **nhiệm vụ học không giám sát** (như K-means, DBSCAN), còn Gradient Descent là **công cụ tối ưu hóa toán học**.
* **D. Trực quan hóa dữ liệu (Sai):** Gradient Descent trả về vector tham số tối ưu $w^*$, không phải công cụ vẽ biểu đồ dữ liệu.

---

## Câu 3.2

> **Đề bài:** Trong Gradient Descent, tham số $\eta$ (learning rate) có ý nghĩa là:
>
> * A. Số lượng dữ liệu huấn luyện
> * B. Số vòng lặp
> * **C. Kích thước bước cập nhật tham số**
> * D. Độ chính xác của mô hình

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)

Trong công thức cập nhật $w_{t+1} = w_t - \eta \nabla L(w_t)$, tham số $\eta > 0$ (đọc là **eta** — **learning rate / tốc độ học**) là một **siêu tham số** do người dùng chọn trước khi huấn luyện.

* **Ý nghĩa hình học:** Vector $-\nabla L(w_t)$ chỉ **hướng đi xuống** dốc nhất, còn $\eta$ quyết định **độ dài sải chân (kích thước bước cập nhật)** theo hướng đó. Độ dời thực tế của tham số sau 1 bước là:
  $$
  \|w_{t+1} - w_t\|_2 = \eta \, \|\nabla L(w_t)\|_2
  $$
* Nếu nhân $\eta$ lên gấp đôi (tại cùng vị trí $w_t$), bước nhảy sẽ dài gấp đôi.

### 2. Giải phẫu chi tiết các phương án SAI

* **A. Số lượng dữ liệu huấn luyện (Sai):** Thường ký hiệu là $N$ (hoặc $m$).
* **B. Số vòng lặp (Sai):** Thường ký hiệu là $T$, `max_iter` hoặc `epochs` (chỉ số bước hiện tại là $t$).
* **D. Độ chính xác của mô hình (Sai):** Là thước đo đánh giá hiệu năng (Accuracy) trên bài toán phân loại, không phải tham số của thuật toán tối ưu.

---

## Câu 3.3

> **Đề bài:** Công thức cập nhật tham số trong Gradient Descent là:
>
> * A. $w \leftarrow w + \eta \nabla L(w)$
> * B. $w \leftarrow \eta \nabla L(w)$
> * **C.** $w \leftarrow w - \eta \nabla L(w)$
> * D. $w \leftarrow \nabla L(w)$

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)

Theo giải tích nhiều biến, tại điểm $w_t$, vector **Gradient** $\nabla L(w_t)$ luôn chỉ theo **hướng làm hàm $L(w)$ TĂNG nhanh nhất**.
Vì mục tiêu của ta là làm hàm mất mát $L(w)$ **GIẢM nhanh nhất**, ta bắt buộc phải đi theo **hướng ngược lại** là $-\nabla L(w_t)$ (mang **dấu trừ**):

$$
w_{t+1} = w_t - \eta \nabla L(w_t)
$$

**Chứng minh nhanh bằng khai triển Taylor bậc nhất:**
Khi bước đủ nhỏ ($\Delta w = -\eta \nabla L(w_t)$), sự thay đổi của hàm mất mát là:

$$
L(w_{t+1}) \approx L(w_t) + \nabla L(w_t)^T (-\eta \nabla L(w_t)) = L(w_t) - \eta \|\nabla L(w_t)\|_2^2 \le L(w_t)
$$

Vì $\eta > 0$ và $\|\nabla L(w_t)\|_2^2 \ge 0$, hàm mất mát chắc chắn giảm sau mỗi bước!

**Ví dụ tính tay (BT 3.26):** Cho $f(x) = x^2 - 4x + 5 \implies f'(x) = 2x - 4$. Xuất phát tại $x_0 = 5$, $\eta = 0{,}2$:
* $f'(5) = 2(5) - 4 = 6$.
* Bước 1: $x_1 = 5 - 0{,}2 \times 6 = 3{,}8$ (giá trị hàm giảm mạnh từ $f(5) = 10$ xuống $f(3{,}8) = 4{,}24$).

### 2. Giải phẫu chi tiết các phương án SAI

* **A.** $w \leftarrow w + \eta \nabla L(w)$ **(Sai):** Dấu cộng là thuật toán **Gradient Ascent (Leo dốc)** dùng để tìm **cực đại** (như cực đại hóa Log-Likelihood), không phải tìm cực tiểu.
* **B.** $w \leftarrow \eta \nabla L(w)$ **(Sai):** Vừa quên vị trí hiện tại $w$, vừa sai dấu.
* **D.** $w \leftarrow \nabla L(w)$ **(Sai):** Gán trực tiếp vector độ dốc cho trọng số là sai hoàn toàn về bản chất.

---

## Câu 3.4

> **Đề bài:** Điều kiện dừng thường dùng của Gradient Descent là:
>
> * **A. Gradient xấp xỉ bằng 0**
> * B. Dữ liệu huấn luyện hết
> * C. Sai số bằng 1
> * D. Learning rate bằng 0

**Đáp án đúng: A**

### 1. Lý thuyết chuyên sâu về đáp án đúng (A)

Tại điểm cực tiểu của một hàm khả vi trơn, tiếp tuyến nằm ngang nên đạo hàm (gradient) bằng đúng $0$. Trong tính toán số trên máy tính, vì sai số dấu phẩy động, gradient hiếm khi chạm đúng $0$ tuyệt đối mà tiến sát về $0$. Do đó điều kiện dừng tiêu chuẩn là khi **chuẩn của gradient nhỏ hơn một ngưỡng $\varepsilon$ rất bé** (ví dụ $\varepsilon = 10^{-5}$):

$$
\|\nabla L(w_t)\|_2 < \varepsilon
$$

Ngoài ra, trong thực tế lập trình người ta thường kết hợp thêm 2 điều kiện dừng phụ để tránh chạy mãi không dừng:
1. Mức giảm hàm mất mát giữa hai bước liên tiếp quá nhỏ: $|L(w_{t+1}) - L(w_t)| < \varepsilon$.
2. Đạt đến số vòng lặp tối đa cho phép (`max_iter` / `max_epochs`).

### 2. Giải phẫu chi tiết các phương án SAI

* **B. Dữ liệu huấn luyện hết (Sai):** Khi quét hết tập dữ liệu $1$ lượt (xong $1$ epoch), thuật toán vẫn tiếp tục lặp lại sang epoch thứ $2, 3, \dots$ cho đến khi hội tụ.
* **C. Sai số bằng 1 (Sai):** Không có quy chuẩn nào bắt buộc sai số phải bằng $1$ (tùy bài toán và đơn vị đo, sai số tốt có thể là $0{,}001$ hoặc $50$).
* **D. Learning rate bằng 0 (Sai):** Nếu đặt $\eta = 0$ thì $w_{t+1} = w_t - 0 = w_t$ — mô hình đứng im tại chỗ ngay cả khi chưa hề chạm đáy cực tiểu!

### 3. Câu hỏi xoáy khi thi vấn đáp

* *Hỏi:* Khi thuật toán dừng vì $\nabla L(w) = 0$, ta có chắc chắn $100\%$ đó là cực tiểu toàn cục không?
* *Trả lời chốt:* Chỉ chắc chắn nếu hàm $L(w)$ là **hàm lồi** (như MSE của Hồi quy tuyến tính hay BCE của Logistic Regression). Với **hàm không lồi** (như $x^2 + 5\sin x$ trong Slide 3.1 hoặc Mạng nơ-ron sâu), điểm có $\nabla L(w) = 0$ còn có thể là **cực tiểu địa phương** hoặc **điểm yên ngựa (saddle point)**.

---

## Câu 3.5

> **Đề bài:** Nếu learning rate quá nhỏ thì:
>
> * A. Thuật toán phân kỳ
> * **B. Hội tụ chậm**
> * C. Không cập nhật trọng số
> * D. Luôn tìm được nghiệm tối ưu toàn cục

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)

Khi $\eta > 0$ nhưng quá nhỏ (ví dụ $\eta = 10^{-6}$), ở mỗi vòng lặp trọng số $w$ chỉ nhích về phía đáy một quãng cực kỳ ngắn. Hậu quả là hàm mất mát giảm rất từ từ, thuật toán **hội tụ cực kỳ chậm**, tốn rất nhiều vòng lặp và thời gian tính toán (thậm chí chưa kịp xuống tới đáy đã hết giới hạn `max_iter`).

* *Ví dụ số:* Với $f(x) = x^2$ ($x_0 = 1$), bước lặp là $x_{t+1} = (1 - 2\eta)x_t$. Nếu $\eta = 0{,}01$ thì $x_1 = 0{,}98 \to x_2 = 0{,}9604 \dots$ phải mất hàng trăm bước mới tiến gần $0$ (trong khi $\eta = 0{,}25$ chỉ vài bước đã sát $0$).

### 2. Giải phẫu chi tiết các phương án SAI

* **A. Thuật toán phân kỳ (Sai):** Phân kỳ xảy ra khi $\eta$ **quá lớn**, không phải quá nhỏ.
* **C. Không cập nhật trọng số (Sai):** Miễn là $\eta > 0$ và $\nabla L(w_t) \ne 0$, trọng số vẫn có thay đổi (chỉ là thay đổi rất ít). Chỉ khi $\eta = 0$ mới hoàn toàn không cập nhật.
* **D. Luôn tìm được nghiệm tối ưu toàn cục (Sai):** Với hàm không lồi có nhiều hố trũng, bước nhỏ chỉ giúp trượt êm vào hố gần điểm xuất phát nhất (có thể là cực tiểu địa phương) chứ không đảm bảo tìm ra cực tiểu toàn cục.

---

## Câu 3.6

> **Đề bài:** Nếu learning rate quá lớn thì:
>
> * A. Hội tụ chậm
> * B. Không ảnh hưởng kết quả
> * **C. Có thể dao động lớn và bỏ qua điểm tối ưu**
> * D. Gradient luôn bằng 0

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)

Khi $\eta$ quá lớn, sải bước $-\eta \nabla L(w_t)$ vượt xa phạm vi mà xấp xỉ tuyến tính bậc nhất còn đúng. Viên bi sẽ **nhảy vọt thẳng qua đáy thung lũng** sang vách núi đối diện, gây ra hai kịch bản:

1. **Dao động zíc-zắc mạnh:** Nhảy qua nhảy lại hai bên sườn thung lũng.
2. **Phân kỳ (Divergence):** Điểm mới còn cao hơn điểm cũ $\implies$ độ dốc mới càng lớn $\implies$ bước sau văng xa hơn nữa và giá trị loss nổ tung ra $+\infty$!

**Chứng minh điều kiện hội tụ trên hàm parabol $f(x) = x^2$:**
Ta có $x_{t+1} = (1 - 2\eta)x_t$. Muốn $|x_{t+1}| < |x_t|$ để tiến về $0$, bắt buộc phải thỏa:

$$
|1 - 2\eta| < 1 \iff 0 < \eta < 1
$$

* Nếu $\eta = 1{,}1 > 1$ (từ $x_0 = 1$): $x_1 = -1{,}2 \to x_2 = +1{,}44 \to x_3 = -1{,}728 \dots$ (dao động ngày càng lớn và phân kỳ!).

### 2. Giải phẫu chi tiết các phương án SAI

* **A. Hội tụ chậm (Sai):** Đó là hệ quả của $\eta$ quá nhỏ.
* **B. Không ảnh hưởng kết quả (Sai):** $\eta$ là siêu tham số nhạy cảm nhất của Gradient Descent, quyết định trực tiếp việc thuật toán hội tụ nhanh, chậm hay phân kỳ.
* **D. Gradient luôn bằng 0 (Sai):** Gradient phụ thuộc vào dạng hàm $L$ và vị trí $w_t$, không tự nhiên bằng $0$ khi tăng $\eta$.

---

## Câu 3.7

> **Đề bài:** Batch Gradient Descent sử dụng:
>
> * A. Một mẫu dữ liệu mỗi lần cập nhật
> * B. Một mini-batch dữ liệu
> * **C. Toàn bộ tập huấn luyện**
> * D. Chỉ dữ liệu kiểm tra

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)

**Batch Gradient Descent (BGD / Full-batch GD)** tính gradient trung bình trên **toàn bộ $N$ mẫu của tập huấn luyện** trước khi thực hiện **1 lần cập nhật trọng số**:

$$
g = \frac{1}{N}\sum_{i=1}^{N} \nabla \ell(f_{w_t}(x_i), y_i), \qquad w_{t+1} = w_t - \eta g
$$

* **Đặc điểm:** $1$ epoch chỉ có đúng **$1$ lần cập nhật trọng số**. Đường đi hướng về cực tiểu rất mượt và ổn định, nhưng mỗi bước tốn nhiều thời gian và bộ nhớ khi $N$ lớn.

### 2. Giải phẫu chi tiết các phương án SAI

* **A. Một mẫu dữ liệu mỗi lần cập nhật (Sai):** Đây là **Stochastic Gradient Descent (SGD)**.
* **B. Một mini-batch dữ liệu (Sai):** Đây là **Mini-batch Gradient Descent (MBGD)**.
* **D. Chỉ dữ liệu kiểm tra (Sai):** Tập kiểm tra (Test set) tuyệt đối không được dùng để huấn luyện hay tính gradient (gây rò rỉ dữ liệu nghiêm trọng).

---

## Câu 3.8

> **Đề bài:** Độ phức tạp tính toán cho mỗi lần cập nhật của Batch Gradient Descent là:
>
> * A. $O(1)$
> * B. $O(\log N)$
> * **C.** $O(N)$
> * D. $O(N^2)$

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)

Để thực hiện đúng $1$ lần cập nhật trọng số $w$, Batch GD phải duyệt qua từng mẫu trong cả $N$ mẫu huấn luyện để tính $\nabla \ell_i(w)$ rồi cộng dồn lại. Với chi phí xử lý mỗi mẫu cố định (số đặc trưng $d$ cố định), tổng chi phí thời gian tỷ lệ thuận bậc nhất với số lượng mẫu $N$:

$$
\text{Độ phức tạp 1 bước BGD} = O(N) \qquad (\text{viết đầy đủ cả số chiều } d \text{ là } O(Nd))
$$

### 2. Giải phẫu chi tiết các phương án SAI

* **A.** $O(1)$ **(Sai):** Đây là độ phức tạp theo $N$ cho $1$ bước cập nhật của **SGD** (chỉ đọc đúng $1$ mẫu nên không phụ thuộc vào tổng số mẫu $N$).
* **B.** $O(\log N)$ **(Sai):** Thường gặp ở thuật toán tìm kiếm nhị phân hoặc cấu trúc cây cân bằng, không phải phép cộng gradient trên $N$ mẫu.
* **D.** $O(N^2)$ **(Sai):** Chỉ xảy ra khi phải so sánh mọi cặp mẫu với nhau (ví dụ tính ma trận khoảng cách $N \times N$ trong DBSCAN ngây thơ hoặc ma trận Gram Kernel SVM).

---

## Câu 3.9

> **Đề bài:** Stochastic Gradient Descent cập nhật trọng số dựa trên:
>
> * A. Toàn bộ dữ liệu
> * **B. Một mẫu dữ liệu ngẫu nhiên**
> * C. Một mini-batch
> * D. Tập kiểm tra

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)

**Stochastic Gradient Descent (SGD cổ điển)** không chờ đọc hết cả tập dữ liệu mà chọn ngẫu nhiên **đúng $1$ mẫu dữ liệu $(x_i, y_i)$**, tính gradient trên riêng mẫu đó rồi cập nhật trọng số ngay lập tức:

$$
w_{t+1} = w_t - \eta \nabla \ell\big(f_{w_t}(x_i), y_i\big)
$$

* Trong $1$ epoch (đi hết $N$ mẫu), SGD thực hiện tới **$N$ lần cập nhật trọng số**.
* Chữ **"Stochastic" (Ngẫu nhiên)** xuất phát từ việc thứ tự mẫu được xáo trộn ngẫu nhiên: gradient của $1$ mẫu lẻ là một ước lượng ngẫu nhiên (không chệch) của gradient toàn tập, có nhiễu nên đường đi zíc-zắc nhưng tiến rất nhanh lúc đầu.

### 2. Giải phẫu chi tiết các phương án SAI

* **A. Toàn bộ dữ liệu (Sai):** Là **Batch GD**.
* **C. Một mini-batch (Sai):** Là **Mini-batch GD** (tuy trong thư viện thực tế đôi khi gọi chung lớp tối ưu là `SGD`, nhưng về mặt lý thuyết phân biệt 3 biến thể thì SGD cổ điển dùng đúng $1$ mẫu).
* **D. Tập kiểm tra (Sai):** Tập kiểm tra chỉ dùng đánh giá cuối cùng.

---

## Câu 3.10

> **Đề bài:** Ưu điểm lớn nhất của SGD là:
>
> * A. Luôn hội tụ tối ưu toàn cục
> * **B. Chi phí cập nhật thấp**
> * C. Không cần learning rate
> * D. Không phụ thuộc dữ liệu

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)

Vì mỗi lần cập nhật chỉ cần tính đạo hàm trên **đúng $1$ mẫu duy nhất** (chi phí $O(1)$ theo $N$, hay $O(d)$ theo số chiều), **chi phí tính toán và bộ nhớ cho mỗi bước cập nhật của SGD cực kỳ thấp**.
Từ ưu điểm này sinh ra 2 lợi thế thực chiến rất lớn:
1. Chạy được trên những tập dữ liệu khổng lồ (hàng triệu mẫu) không nhét vừa RAM.
2. Hỗ trợ **học trực tuyến (online learning)**: cứ có $1$ mẫu dữ liệu mới chảy về theo thời gian thực là mô hình cập nhật ngay được.

### 2. Giải phẫu chi tiết các phương án SAI

* **A. Luôn hội tụ tối ưu toàn cục (Sai):** Trên hàm không lồi, SGD vẫn có thể rơi vào cực tiểu cục bộ; hơn nữa do nhiễu từng mẫu, nếu không giảm dần $\eta$ thì SGD chỉ dao động quanh đáy chứ không đứng yên tuyệt đối.
* **C. Không cần learning rate (Sai):** SGD vẫn bắt buộc cần $\eta$ (thậm chí còn nhạy với $\eta$ hơn BGD và thường phải giảm dần $\eta$ theo thời gian).
* **D. Không phụ thuộc dữ liệu (Sai):** Gradient $\nabla \ell(f_w(x_i), y_i)$ được tính trực tiếp từ chính mẫu dữ liệu $(x_i, y_i)$.

---

## Câu 3.11

> **Đề bài:** Mini-batch Gradient Descent kết hợp ưu điểm của:
>
> * A. KNN và SVM
> * B. SGD và Decision Tree
> * **C. Batch GD và SGD**
> * D. PCA và K-Means

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)

**Mini-batch Gradient Descent (MBGD)** chia $N$ mẫu thành các bó nhỏ kích thước $B$ (thường $B = 32, 64, 128, 256$), tính trung bình gradient trên từng bó để cập nhật trọng số:

$$
g_B = \frac{1}{|B|}\sum_{i \in B} \nabla \ell_i(w_t), \qquad w_{t+1} = w_t - \eta g_B
$$

Nó là giải pháp dung hòa hoàn hảo giữa hai thái cực:
* **Lấy ưu điểm của Batch GD:** Trung bình hóa $B$ mẫu giúp triệt tiêu bớt nhiễu ngẫu nhiên nên hướng đi ổn định hơn SGD, đồng thời tận dụng tối đa phép nhân ma trận song song (vector hóa) trên CPU/GPU.
* **Lấy ưu điểm của SGD:** Không phải chờ đọc hết cả $N$ mẫu nên cập nhật nhanh hơn hẳn Batch GD và tốn ít RAM hơn nhiều.

### 2. Giải phẫu chi tiết các phương án SAI

* **A. KNN và SVM (Sai):** Là hai mô hình học máy có giám sát (phân loại/hồi quy), không phải thuật toán tối ưu hóa.
* **B. SGD và Decision Tree (Sai):** Cây quyết định (ID3, CART) dùng tiêu chí chia nhánh rời rạc (Entropy, Gini), không huấn luyện bằng Gradient Descent.
* **D. PCA và K-Means (Sai):** Là hai thuật toán Học không giám sát (giảm chiều và phân cụm).

---

## Câu 3.12

> **Đề bài:** Thuật toán Perceptron được đề xuất bởi:
>
> * A. Geoffrey Hinton
> * B. Yann LeCun
> * **C. Frank Rosenblatt**
> * D. Andrew Ng

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)

**Frank Rosenblatt** (nhà tâm lý học và khoa học máy tính người Mỹ) đã đề xuất mô hình **Perceptron** và thuật toán học Perceptron (PLA) vào năm **1957** tại Phòng thí nghiệm Hàng không Cornell. Đây được coi là viên gạch đặt nền móng cho kỷ nguyên **Mạng nơ-ron nhân tạo (Artificial Neural Networks)**.

### 2. Giải phẫu chi tiết các phương án SAI (Nhận diện các nhân vật lớn của AI)

* **A. Geoffrey Hinton (Sai):** "Bố già của Deep Learning" (giải Turing 2018, Nobel Vật lý 2024), nổi tiếng với việc phổ biến thuật toán **Backpropagation**, máy Boltzmann và mạng sâu.
* **B. Yann LeCun (Sai):** Đồng giải Turing 2018, nổi tiếng là cha đẻ của **Mạng nơ-ron tích chập (CNN — LeNet)** cho nhận dạng ảnh.
* **D. Andrew Ng (Sai):** Giáo sư đại học Stanford, nhà giáo dục AI nổi tiếng (đồng sáng lập Coursera, Google Brain), không phải tác giả của Perceptron.

---

## Câu 3.13

> **Đề bài:** Perceptron được thiết kế cho bài toán:
>
> * A. Hồi quy tuyến tính
> * **B. Phân lớp nhị phân**
> * C. Phân cụm
> * D. Giảm chiều dữ liệu

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)

**Perceptron** nguyên thủy là một bộ **phân lớp nhị phân tuyến tính (linear binary classifier)** với hai nhãn lớp quy ước đối xứng là $y \in \{-1, +1\}$.
Về hình học, Perceptron tìm một **siêu phẳng phân tách** $w^T x = 0$ (đã gộp bias) để cắt không gian đặc trưng thành đúng 2 nửa không gian riêng biệt: một nửa gán nhãn $+1$, nửa còn lại gán nhãn $-1$.

### 2. Giải phẫu chi tiết các phương án SAI

* **A. Hồi quy tuyến tính (Sai):** Hồi quy tuyến tính xuất ra con số thực liên tục $\hat{y} = w^T x + b$ (dùng hàm đồng nhất), còn Perceptron áp thêm hàm bước nhảy lấy dấu $\operatorname{sign}(\cdot)$ để xuất ra nhãn rời rạc $\pm 1$.
* **C. Phân cụm (Sai):** Phân cụm là học không giám sát (không có nhãn), còn Perceptron bắt buộc cần nhãn thật $y \in \{-1, +1\}$ để biết mẫu nào bị đoán sai mà sửa $w$.
* **D. Giảm chiều dữ liệu (Sai):** Là nhiệm vụ của PCA, không phải Perceptron.

---

## Câu 3.14

> **Đề bài:** Trong Perceptron, nhãn của một mẫu $x$ được xác định dựa trên:
>
> * A. Khoảng cách Euclid
> * **B. Dấu của $w^T x$**
> * C. Giá trị trung bình
> * D. Hàm sigmoid

**Đáp án đúng: B**

*(Lưu ý đính chính in ấn: Bản PDF bị lỗi OCR thành $w^2 x$, công thức chuẩn toán học là tích vô hướng $w^T x$ với bias đã gộp vào $x$).*

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)

Với vector đầu vào $x$ đã bổ sung tọa độ hằng $1$ (bias trick) và vector trọng số $w$, Perceptron tính điểm tuyến tính $s = w^T x$ rồi lấy **dấu** của nó:

$$
\hat{y} = \operatorname{sign}(w^T x) = \begin{cases} +1 & \text{nếu } w^T x \ge 0 \\ -1 & \text{nếu } w^T x < 0 \end{cases}
$$

* **Ví dụ tính tay (BT 3.27):** Cho $w = [1, 2, -10]^T$, $x = [3, 4, 1]^T$.
  Ta có $w^T x = 1(3) + 2(4) + (-10)(1) = 3 + 8 - 10 = +1 > 0 \implies$ dự đoán nhãn $\hat{y} = +1$.

### 2. Giải phẫu chi tiết các phương án SAI

* **A. Khoảng cách Euclid (Sai):** Khoảng cách luôn không âm ($\ge 0$) nên không cho biết điểm nằm ở nửa không gian dương hay âm của siêu phẳng.
* **C. Giá trị trung bình (Sai):** Perceptron không so sánh mẫu với trung bình lớp.
* **D. Hàm sigmoid (Sai):** Hàm sigmoid $\sigma(z) = \frac{1}{1+e^{-z}}$ dùng trong **Hồi quy Logistic** (Chương 5) để biến điểm số thành xác suất thuộc $(0, 1)$, không phải hàm kích hoạt của Perceptron gốc.

---

## Câu 3.15

> **Đề bài:** Quy tắc cập nhật trọng số của Perceptron là:
>
> * A. $w \leftarrow w - yx$
> * B. $w \leftarrow yxw$
> * C. $w \leftarrow w + yw$
> * **D.** $w \leftarrow w + yx$

**Đáp án đúng: D**

### 1. Lý thuyết chuyên sâu về đáp án đúng (D)

Perceptron Learning Algorithm (PLA) chỉ cập nhật trọng số khi gặp một **mẫu bị phân loại sai** (hoặc nằm đè lên đường biên), tức thỏa mãn $y(w^T x) \le 0$. Với nhãn $y \in \{-1, +1\}$ và tốc độ học $\eta = 1$, quy tắc cập nhật Rosenblatt là:

$$
w_{\text{mới}} = w + yx \qquad (\text{tổng quát với } \eta:\ w_{\text{mới}} = w + \eta yx)
$$

**Chứng minh vì sao dấu CỘNG luôn sửa lỗi đúng hướng:**
Xét tích có dấu của chính mẫu $x$ sau khi cập nhật (lưu ý $y^2 = (\pm 1)^2 = 1$):

$$
y(w_{\text{mới}}^T x) = y(w + yx)^T x = y(w^T x) + y^2 \|x\|_2^2 = y(w^T x) + \|x\|_2^2
$$

Vì $\|x\|_2^2 > 0$, điểm có dấu của mẫu bị sai **tăng lên đúng một lượng $\|x\|_2^2$**, kéo đường biên $w^T x = 0$ xoay sang phía phân loại đúng mẫu đó!

* **Ví dụ tính tay (BT 3.28):** $w = [-2, 1, 0]^T$, $x = [2, 3, 1]^T$, $y = +1$.
  * Điểm cũ: $w^T x = -4 + 3 + 0 = -1 < 0$ (Sai!).
  * Cập nhật: $w_{\text{mới}} = [-2, 1, 0]^T + (+1)[2, 3, 1]^T = [0, 4, 1]^T$.
  * Điểm mới: $w_{\text{mới}}^T x = 0(2) + 4(3) + 1(1) = +13 > 0$ (Đúng! Tăng đúng $14 = 2^2 + 3^2 + 1^2$).

### 2. Giải phẫu chi tiết các phương án SAI

* **A.** $w \leftarrow w - yx$ **(Sai):** Dấu trừ làm điểm có dấu **giảm thêm** $-\|x\|_2^2$, khiến mẫu đã sai lại càng sai nặng hơn!
* **B.** $w \leftarrow yxw$ **(Sai):** Phép nhân $xw$ không hợp lệ về kích thước vector cột và không phải dạng cộng cập nhật của PLA.
* **C.** $w \leftarrow w + yw$ **(Sai):** Hoàn toàn thiếu thông tin của vector đặc trưng $x$.

---

## Câu 3.16

> **Đề bài:** Điều kiện để Perceptron đảm bảo hội tụ là:
>
> * **A. Dữ liệu phân tách tuyến tính được**
> * B. Dữ liệu cân bằng lớp
> * C. Dữ liệu chuẩn hóa
> * D. Learning rate nhỏ

**Đáp án đúng: A**

### 1. Lý thuyết chuyên sâu về đáp án đúng (A)

Theo **Định lý hội tụ Perceptron (Novikoff, 1962)**: Nếu tập dữ liệu huấn luyện hữu hạn **phân tách tuyến tính được (linearly separable)** — nghĩa là tồn tại ít nhất một siêu phẳng cắt tách hoàn toàn hai lớp $+1$ và $-1$ với khoảng lề dương — thì thuật toán PLA **chắc chắn dừng sau một số hữu hạn lần cập nhật** và tìm được một siêu phẳng phân loại đúng $100\%$ tập huấn luyện.

* **Điều gì xảy ra nếu vi phạm điều kiện này?** Trên dữ liệu có nhiễu chồng lấn hoặc dữ liệu phi tuyến như cổng **XOR**, không tồn tại đường thẳng nào tách được 2 lớp nên PLA gốc sẽ **lặp vô tận**. Khi đó ta phải đặt giới hạn `max_epochs`, dùng thuật toán **Pocket** (giữ lại bộ $w$ ít lỗi nhất), hoặc chuyển sang **MLP** / **Kernel SVM**.

### 2. Giải phẫu chi tiết các phương án SAI

* **B. Dữ liệu cân bằng lớp (Sai):** Dữ liệu XOR có đúng 2 điểm $+1$ và 2 điểm $-1$ (cân bằng $50$–$50$ tuyệt đối) nhưng vẫn không tách tuyến tính được nên PLA không hội tụ.
* **C. Dữ liệu chuẩn hóa (Sai):** Chuẩn hóa thang đo là phép biến đổi tuyến tính, không biến dữ liệu phi tuyến (như XOR) thành phân tách tuyến tính được.
* **D. Learning rate nhỏ (Sai):** Giảm $\eta$ chỉ thay đổi tỉ lệ độ lớn vector $w$, không làm thay đổi bản chất siêu phẳng hay giúp PLA giải được dữ liệu không tách tuyến tính.

---

## Câu 3.17

> **Đề bài:** Precision được tính bằng:
>
> * A. $TP / (TP + FN)$
> * **B.** $TP / (TP + FP)$
> * C. $(TP + TN) / N$
> * D. $TN / (TN + FP)$

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)

Trong ma trận nhầm lẫn nhị phân ($2 \times 2$), ta có 4 ô đếm:
* $TP$ (*True Positive*): Dương thật, máy đoán đúng là Dương.
* $FP$ (*False Positive*): Âm thật, nhưng máy **báo động giả** thành Dương.
* $FN$ (*False Negative*): Dương thật, nhưng máy **bỏ sót** đoán thành Âm.
* $TN$ (*True Negative*): Âm thật, máy loại đúng là Âm.

**Precision (Độ chuẩn xác của lời cảnh báo)** trả lời câu hỏi: *"Trong tổng số tất cả các ca máy hô là Dương ($TP + FP$), có bao nhiêu phần trăm thực sự là Dương?"*

$$
\mathrm{Precision} = \frac{TP}{TP + FP}
$$

* **Khi nào ưu tiên Precision?** Khi lỗi **báo động giả ($FP$)** gây hậu quả lớn hoặc phiền phức (ví dụ: lọc email rác — nếu báo nhầm email công việc quan trọng thành rác thì rất nguy hiểm; hoặc tự động khóa thẻ ngân hàng của khách hàng vô tội).

### 2. Giải phẫu chi tiết các phương án SAI (4 công thức cốt lõi cần thuộc!)

* **A.** $\frac{TP}{TP + FN}$ **(Sai):** Đây là **Recall (Độ phủ / Độ nhạy — Sensitivity)**, đo tỷ lệ ca Dương thật mà máy bắt được (ưu tiên khi sợ **bỏ sót $FN$** như tầm soát ung thư, phát hiện gian lận).
* **C.** $\frac{TP + TN}{N}$ **(Sai):** Đây là **Accuracy (Độ chính xác chung)**, dễ gây đánh lừa khi dữ liệu mất cân bằng lớp nghiêm trọng.
* **D.** $\frac{TN}{TN + FP}$ **(Sai):** Đây là **Specificity (Độ đặc hiệu)**, đo tỷ lệ ca Âm thật được nhận diện đúng là Âm.

---

## Câu 3.18

> **Đề bài:** F1-score là:
>
> * **A. Trung bình điều hòa của Precision và Recall**
> * B. Trung bình hình học của Precision và Recall
> * C. Trung bình cộng của Precision và Recall
> * D. Sai số trung bình

**Đáp án đúng: A**

### 1. Lý thuyết chuyên sâu về đáp án đúng (A)

**F1-score** gộp cả Precision ($P$) và Recall ($R$) thành một chỉ số duy nhất bằng **trung bình điều hòa (Harmonic Mean)**:

$$
F_1 = \frac{2}{\frac{1}{P} + \frac{1}{R}} = \frac{2PR}{P + R} = \frac{2TP}{2TP + FP + FN}
$$

**Tại sao dùng Trung bình điều hòa mà không dùng Trung bình cộng?**
Vì trung bình điều hòa luôn bị **kéo ghì về phía con số nhỏ hơn**. Nếu một mô hình gian lận bằng cách đoán tất cả mọi người đều bị bệnh ($R = 100\%$, $P = 2\%$), trung bình cộng vẫn cho điểm đẹp ảo $(100\% + 2\%)/2 = 51\%$, còn **F1-score kéo tụt thẳng xuống còn $\approx 3{,}9\%$**! Muốn đạt $F_1$ cao, mô hình bắt buộc phải giữ **cả $P$ lẫn $R$ cùng cao đồng đều**.

* **Ví dụ tính tay:** Với $P = 0{,}8$ và $R = 0{,}5$:
  $$
  F_1 = \frac{2 \times 0{,}8 \times 0{,}5}{0{,}8 + 0{,}5} = \frac{0{,}8}{1{,}3} \approx 0{,}6154
  $$
  (Nhỏ hơn trung bình cộng $0{,}65$ và luôn nằm giữa $\min(P, R)$ và $\max(P, R)$).

### 2. Giải phẫu chi tiết các phương án SAI

* **B. Trung bình hình học (Sai):** Trung bình hình học là $\sqrt{PR}$ (còn gọi là chỉ số G-mean trong một số tài liệu), không phải F1-score.
* **C. Trung bình cộng (Sai):** Là $\frac{P + R}{2}$, quá dễ dãi khi một trong hai chỉ số rất thấp.
* **D. Sai số trung bình (Sai):** F1-score là điểm đánh giá phân loại (càng gần $1$ càng tốt), không phải sai số hồi quy (như MAE, MSE).

---

## Câu 3.19

> **Đề bài:** Một tập dữ liệu có $50.000$ mẫu. Để huấn luyện mô hình theo thời gian thực (online learning), phương pháp nào phù hợp nhất?
>
> * A. Batch Gradient Descent
> * B. Perceptron với learning rate bằng 0
> * C. Phương pháp giải đạo hàm bằng 0
> * **D. Stochastic Gradient Descent**

**Đáp án đúng: D**

### 1. Lý thuyết chuyên sâu về đáp án đúng (D)

**Học trực tuyến (Online Learning)** là kịch bản dữ liệu mới chảy về liên tục từng mẫu một theo thời gian thực (ví dụ: luồng giao dịch thẻ tín dụng, luồng lượt click quảng cáo) và mô hình cần cập nhật ngay lập tức mà không thể dừng hệ thống để học lại từ đầu trên toàn bộ $50.000$ mẫu cũ.

**Stochastic Gradient Descent (SGD)** cập nhật trọng số dựa trên **từng mẫu đơn lẻ** với chi phí $O(1)$ theo $N$, nên là lựa chọn phù hợp nhất cho bài toán này.

### 2. Giải phẫu chi tiết các phương án SAI

* **A. Batch Gradient Descent (Sai):** Mỗi bước cập nhật bắt buộc phải đọc lại toàn bộ $50.000$ mẫu, quá chậm và không thể cập nhật tức thì theo luồng mẫu mới.
* **B. Perceptron với learning rate bằng 0 (Sai):** Đặt $\eta = 0$ khiến $w_{\text{mới}} = w + 0 \cdot yx = w$ — trọng số bị đóng băng hoàn toàn, mô hình không học được gì cả!
* **C. Phương pháp giải đạo hàm bằng 0 (Sai):** Giải nghiệm đóng $(XX^T)^\dagger Xy$ đòi hỏi gom toàn bộ ma trận dữ liệu vào bộ nhớ và tính lại từ đầu mỗi khi có mẫu mới, hoàn toàn không phù hợp cho online learning.

---

## Câu 3.20

> **Đề bài:** Giả sử một mini-batch có kích thước $k = 50$ và tập dữ liệu có $N = 1.000$ mẫu. Một epoch của Mini-batch Gradient Descent thực hiện xấp xỉ bao nhiêu lần cập nhật trọng số?
>
> * A. $50$
> * B. $1.000$
> * C. $500$
> * **D.** $20$

**Đáp án đúng: D**

### 1. Lý thuyết chuyên sâu về đáp án đúng (D)

**1 Epoch** là $1$ lượt quét hết trọn vẹn $N$ mẫu huấn luyện. Khi chia $N = 1.000$ mẫu thành các mini-batch có kích thước $k = 50$ mẫu, số nhóm (và cũng chính là số lần cập nhật trọng số) trong $1$ epoch là:

$$
\text{Số lần cập nhật / epoch} = \left\lceil \frac{N}{k} \right\rceil = \frac{1.000}{50} = 20 \text{ lần}
$$

*(Chú ý công thức tổng quát dùng hàm trần $\lceil N/k \rceil$ khi $N$ không chia hết cho $k$ và ta giữ lại lô lẻ cuối cùng; ví dụ $N = 1.003, k = 50 \implies \lceil 20{,}06 \rceil = 21$ lần/epoch).*

### 2. Giải phẫu chi tiết các phương án SAI

* **A.** $50$ **(Sai):** Đây là kích thước của $1$ mini-batch ($k$), không phải số lần cập nhật.
* **B.** $1.000$ **(Sai):** Đây là số lần cập nhật trong $1$ epoch của **SGD** (khi $k = 1$).
* **C.** $500$ **(Sai):** Chỉ đúng nếu kích thước mini-batch là $k = 2$ ($1.000 / 2 = 500$).