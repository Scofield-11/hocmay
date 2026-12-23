# Cẩm nang Siêu Chi tiết Mục 5.1: Hồi quy Logistic (Logistic Regression)

> **Cách xem đẹp nhất trong VS Code:** Mở tệp và nhấn `Ctrl + Shift + V` (Windows/Linux) hoặc `Cmd + Shift + V` (macOS) để bật **Markdown Preview**.
>
> **Phạm vi:** Toàn bộ **Mục 5.1 (Slide Chapter 5.1-Logistic Regression-sv)** và phần Hồi quy Logistic trong **Chương 6 Sách Bài tập Học máy v6** (10 câu trắc nghiệm **BT 6.1–6.5, 6.11–6.15** + **Bài tập tính tay Bài 1** + **Thực hành Python Bài 2**).

## Mục lục

1. [Mở đầu: Tại sao tên là "Hồi quy" nhưng lại dùng để "Phân loại"?](#1-mo-dau)
2. [Ống nắn chữ S (Hàm Sigmoid) & Khái niệm Tỷ lệ cược (Odds)](#2-sigmoid-odds)
3. [Nguyên lý Hợp lý cực đại (MLE) & Hàm mất mát Binary Cross-Entropy (BCE)](#3-mle-bce)
4. [Phép rút gọn kỳ diệu của Gradient & Vì sao KHÔNG dùng MSE cho Logistic?](#4-gradient-loi)
5. [Giải chi tiết Bài tập tính tay (Sách Ch.6 · Bài 1)](#5-bai-tap-tinh-tay)
6. [Giải phẫu 10 câu Trắc nghiệm Hồi quy Logistic (BT 6.1–6.5, 6.11–6.15)](#6-trac-nghiem)
7. [Câu hỏi xoáy thi Vấn đáp & Bảng công thức chốt nhanh](#7-van-dap)

---

## 1. Mở đầu: Tại sao tên là "Hồi quy" nhưng lại dùng để "Phân loại"? {#1-mo-dau}

### 1.1. Ví dụ đời thường: Số giờ ôn thi và kết quả Đậu / Trượt (Slide 5.1 tr. 7–8)

Giả sử bạn khảo sát 20 sinh viên về **số giờ ôn thi** ($x$) và kết quả **Đậu ($y = 1$) hay Trượt ($y = 0$)**. Quan sát thực tế cho thấy:
* Người ôn rất ít ($0{,}5$–$1$ giờ) hầu như trượt ($y = 0$).
* Người ôn rất nhiều ($4$–$5$ giờ) hầu như đậu ($y = 1$).
* Nhưng ở vùng giữa ($2$–$3$ giờ), có người đậu, có người trượt xen kẽ nhau!

Nếu ta dùng các mô hình đã học ở chương trước thì gặp ngay 2 vấn đề:
1. **Dùng Hồi quy tuyến tính ($\hat{y} = w^T x + b$):** Đầu ra là một con số chạy từ $-\infty$ đến $+\infty$. Sinh viên ôn $10$ giờ có thể cho ra $\hat{y} = +2{,}8$, sinh viên không ôn cho ra $\hat{y} = -0{,}9$ — những con số nằm tít ngoài khoảng $[0, 1]$ nên **không thể gọi là xác suất**!
2. **Dùng Perceptron (hàm bước nhảy $\operatorname{sign}$):** Chỉ phán cứng $0$ hoặc $1$, không cho biết mức độ tự tin (đậu chắc $99\%$ hay chỉ nhỉnh hơn $51\%$), lại bị gãy bậc thang nên không lấy đạo hàm để tối ưu mượt mà được.

**Giải pháp — Hồi quy Logistic (Logistic Regression):**
Ta vẫn bắt đầu từ điểm số tuyến tính $z = w^T x + b$, nhưng sau đó cho $z$ chạy qua một **"ống nắn hình chữ S"** tên là **hàm Sigmoid** để ép mượt mọi con số về đúng khoảng xác suất $(0, 1)$!

> **Ghi nhớ chống bẫy:** Dù trong tên có chữ *"Regression"* (vì bên trong nó hồi quy đại lượng *log-odds* liên tục), **Hồi quy Logistic là thuật toán PHÂN LOẠI (Classification)**, chuyên dự đoán xác suất cho bài toán phân loại nhị phân ($y \in \{0, 1\}$)!

---

## 2. Ống nắn chữ S (Hàm Sigmoid) & Khái niệm Tỷ lệ cược (Odds) {#2-sigmoid-odds}

### 2.1. Công thức hàm Sigmoid và giải phẫu từng ký hiệu

$$
z = w^T x + b, \qquad p = \hat{y} = \sigma(z) = \frac{1}{1 + e^{-z}}
$$

* **Đọc công thức thành lời:** *Tính điểm tuyến tính $z = w^T x + b$, sau đó đưa qua hàm Sigmoid $\sigma(z)$ bằng $1$ chia cho $(1 + e^{-z})$ để thu về xác suất $p$ thuộc lớp dương ($y = 1$).*
* **Tại sao $p$ luôn nằm trong khoảng mở $(0, 1)$? (BT 6.1):**
  Với mọi số thực $z$ hữu hạn (dù $z = -1000$ hay $z = +1000$), lũy thừa $e^{-z}$ luôn là một số **dương nghiêm ngặt** ($e^{-z} > 0$).
  * Do đó mẫu số $1 + e^{-z}$ luôn **lớn hơn $1$** và hữu hạn.
  * Lấy $1$ chia cho một số lớn hơn $1$ luôn cho kết quả **nhỏ hơn $1$ và lớn hơn $0$**:
    $$0 < \sigma(z) < 1 \quad \text{với mọi } z \in \mathbb{R}$$
  * **Cảnh giác bẫy trắc nghiệm:** Tập giá trị chính xác là **khoảng mở $(0, 1)$**, KHÔNG phải đoạn đóng $[0, 1]$! Hai đầu mút $0$ và $1$ chỉ đạt được theo giới hạn khi $z \to -\infty$ hoặc $z \to +\infty$.

### 2.2. Ba mốc vàng trên đường cong Sigmoid cần thuộc lòng

| Điểm tuyến tính $z$ | Tính $e^{-z}$ | Xác suất $p = \sigma(z)$ | Ý nghĩa trực quan |
| :---: | :---: | :---: | :--- |
| **$z \to -\infty$** | $e^{-z} \to +\infty$ | $p \to 0^+$ | Cực kỳ chắc chắn thuộc **Lớp $0$** |
| **$z < 0$** (vd $z = -\ln 3$) | $e^{-z} > 1$ ($= 3$) | $p < 0{,}5$ ($= 0{,}25$) | Nghiêng về **Lớp $0$** |
| **$z = 0$** | $e^0 = 1$ | **$p = 0{,}5$ ($50\%$)** | **Ranh giới cân bằng 50–50** (điểm uốn đối xứng) |
| **$z > 0$** (vd $z = +\ln 3$) | $e^{-z} < 1$ ($= 1/3$) | $p > 0{,}5$ ($= 0{,}75$) | Nghiêng về **Lớp $1$** |
| **$z \to +\infty$** | $e^{-z} \to 0^+$ | $p \to 1^-$ | Cực kỳ chắc chắn thuộc **Lớp $1$** |

### 2.3. Tỷ lệ cược (Odds) và Log-odds (Logit) là gì?

Để hiểu sâu công thức Sigmoid từ đâu chui ra, hãy nghĩ tới **tỷ lệ cược trong bóng đá**:
* Nếu xác suất trời mưa là $p = 0{,}75$ ($75\%$), thì xác suất không mưa là $1 - p = 0{,}25$ ($25\%$).
* **Tỷ lệ cược (Odds)** là tỷ số giữa khả năng xảy ra và khả năng không xảy ra:
  $$\mathrm{Odds} = \frac{p}{1 - p} = \frac{0{,}75}{0{,}25} = 3 \quad (\text{tức } 3 \text{ ăn } 1)$$
* Lấy logarit tự nhiên của Odds ta được **Log-odds (hay Logit)**:
  $$\ln\left(\frac{p}{1 - p}\right) = z = w^T x + b \iff \frac{p}{1 - p} = e^z \iff p = \frac{e^z}{1 + e^z} = \frac{1}{1 + e^{-z}}$$

> **Ý nghĩa của trọng số $w_j$ trong Logistic Regression (rất hay hỏi vấn đáp):**
> Khi tăng đặc trưng $x_j$ thêm $1$ đơn vị (giữ các biến khác cố định):
> * **Log-odds ($z$)** cộng thêm đúng $w_j$.
> * **Odds ($\frac{p}{1-p}$)** được **nhân với $e^{w_j}$**.
> * *(Đừng nói nhầm là xác suất $p$ cộng thêm $w_j$ — vì $p$ biến đổi phi tuyến qua Sigmoid!)*

### 2.4. Từ xác suất $p$ sang nhãn quyết định $0 / 1$ (Ngưỡng cắt $\tau$)

Sau khi có xác suất $p \in (0, 1)$, ta chọn một **ngưỡng quyết định $\tau$** (mặc định $\tau = 0{,}5$, ứng với đúng siêu phẳng $z = w^T x + b = 0$):
* Nếu $p \ge \tau \implies$ gán **Lớp $1$** (Dương).
* Nếu $p < \tau \implies$ gán **Lớp $0$** (Âm).
* **Sức mạnh của việc đổi ngưỡng $\tau$:** Không cần huấn luyện lại $w$, ta chỉ cần dời ngưỡng $\tau$ tùy bài toán! Ví dụ tầm soát bệnh hiểm nghèo sợ bỏ sót thì hạ ngưỡng xuống $\tau = 0{,}2$; còn ngân hàng muốn thật chắc chắn mới khóa thẻ khách hàng thì nâng ngưỡng lên $\tau = 0{,}85$.

---

## 3. Nguyên lý Hợp lý cực đại (MLE) & Hàm mất mát Binary Cross-Entropy (BCE) {#3-mle-bce}

### 3.1. Phân phối Bernoulli & Nguyên lý Hợp lý cực đại (MLE — BT 6.5)

Với mỗi mẫu $(x_i, y_i)$ có nhãn thật $y_i \in \{0, 1\}$ và xác suất máy đoán cho lớp $1$ là $p_i = \sigma(w^T x_i + b)$:
* Nếu sự thật $y_i = 1$, xác suất máy gán cho đúng sự thật đó là $p_i$.
* Nếu sự thật $y_i = 0$, xác suất máy gán cho đúng sự thật đó là $1 - p_i$.

Ta gộp gọn cả hai trường hợp thành một công thức duy nhất (**xác suất Bernoulli**):

$$
P(y_i \mid x_i; w) = p_i^{y_i} (1 - p_i)^{1 - y_i}
$$

*(Thử kiểm tra: thay $y_i = 1$ ra $p_i^1 (1-p_i)^0 = p_i$; thay $y_i = 0$ ra $p_i^0 (1-p_i)^1 = 1 - p_i$!)*

**Nguyên lý Hợp lý cực đại (Maximum Likelihood Estimation — MLE):**
Giả sử $N$ mẫu huấn luyện độc lập có điều kiện với nhau, xác suất quan sát được đồng thời toàn bộ $N$ nhãn thật là tích:

$$
L(w) = \prod_{i=1}^{N} p_i^{y_i} (1 - p_i)^{1 - y_i}
$$

Mục tiêu của MLE là **tìm bộ trọng số $w$ làm cực đại xác suất quan sát được dữ liệu huấn luyện** (BT 6.5).

### 3.2. Biến đổi sang Hàm mất mát Binary Cross-Entropy (BCE — BT 6.2, 6.12)

Nhân hàng nghìn số nhỏ trong $(0, 1)$ rất dễ gây tràn số dưới (làm tròn về $0$) và rất khó đạo hàm. Ta thực hiện 2 bước quen thuộc:
1. **Lấy logarit tự nhiên ($\ln$):** Biến dấu tích $\prod$ thành dấu tổng $\sum$ và hạ số mũ xuống.
2. **Đặt dấu trừ ($-$) và chia $N$:** Đổi bài toán *tìm cực đại* thành bài toán *tìm cực tiểu* hàm mất mát trung bình — thu được **Binary Cross-Entropy (BCE / Log-Loss)**:

$$
J(w, b) = -\frac{1}{N}\sum_{i=1}^{N} \Big[ y_i \ln(p_i) + (1 - y_i)\ln(1 - p_i) \Big]
$$

**Giải phẫu "công tắc 2 nhánh" của BCE cho $1$ mẫu:**
* Khi $y_i = 1$: nhánh sau tắt ($1 - 1 = 0$), chỉ còn $\ell_i = -\ln(p_i)$.
  * Máy đoán đúng tự tin ($p_i = 0{,}99$): $\ell_i = -\ln(0{,}99) \approx 0{,}01$ (phạt cực nhẹ).
  * Máy đoán **sai mà còn tự tin** ($p_i = 0{,}01$): $\ell_i = -\ln(0{,}01) \approx \mathbf{4{,}605}$ (phạt cực nặng, tiến ra $+\infty$ khi $p_i \to 0$!).
* Khi $y_i = 0$: nhánh đầu tắt, chỉ còn $\ell_i = -\ln(1 - p_i)$.
  * Đoán $p_i \to 0$ thì phạt $\to 0$; đoán sai tự tin $p_i \to 1$ thì phạt vọt lên $+\infty$!

---

## 4. Phép rút gọn kỳ diệu của Gradient & Vì sao KHÔNG dùng MSE cho Logistic? {#4-gradient-loi}

### 4.1. Đạo hàm cực đẹp của Sigmoid và BCE

Hàm Sigmoid có một tính chất đạo hàm tuyệt đẹp:

$$
\sigma'(z) = \sigma(z)\big(1 - \sigma(z)\big) = p(1 - p)
$$

*(Nhận xét: tại $z = 0 \implies p = 0{,}5$, độ dốc đạt cực đại $\sigma'(0) = 0{,}25$; ở hai đuôi $z \to \pm\infty$, độ dốc bẹt dí tiến về $0$).*

Bây giờ áp dụng quy tắc dây chuyền để đạo hàm hàm mất mát BCE $\ell = -[y\ln p + (1-y)\ln(1-p)]$ theo $z$:
* $\frac{\partial \ell}{\partial p} = -\frac{y}{p} + \frac{1 - y}{1 - p} = \frac{-y(1-p) + (1-y)p}{p(1-p)} = \frac{p - y}{p(1 - p)}$
* Nhân với $\frac{\partial p}{\partial z} = p(1 - p)$: **tử số và mẫu số $p(1 - p)$ triệt tiêu sạch sẽ!**
  $$\frac{\partial \ell}{\partial z} = \frac{p - y}{\cancel{p(1 - p)}} \cdot \cancel{p(1 - p)} = p - y$$

Từ đó suy ra công thức Gradient trên toàn bộ $N$ mẫu cực kỳ gọn gàng:

$$
\frac{\partial J}{\partial w_j} = \frac{1}{N}\sum_{i=1}^{N}(p_i - y_i) x_{ij}, \qquad \frac{\partial J}{\partial b} = \frac{1}{N}\sum_{i=1}^{N}(p_i - y_i)
$$

* **Ba hệ quả cực hay ra trắc nghiệm (BT 6.4, 6.13, 6.14):**
  1. **Khi dự đoán rất gần nhãn thật ($p_i \approx y_i$):** Thừa số $(p_i - y_i) \approx 0 \implies$ đóng góp vào gradient **gần bằng $0$** (mô hình không cần sửa nhiều cho mẫu đã đoán rất đúng!).
  2. **Khi đặc trưng thứ $j$ bằng $0$ trên mọi mẫu ($x_{ij} = 0\ \forall i$) và không có regularization:** Mọi số hạng $(p_i - y_i)x_{ij}$ đều bằng $0 \implies$ **gradient theo $w_j$ bằng $0$**, nên $w_j$ đứng yên không thay đổi khi chạy Gradient Descent!
  3. **Khác với Linear Regression:** Đặt gradient bằng $0$ tạo ra phương trình chứa hàm phi tuyến Sigmoid nên **không có nghiệm dạng đóng**, bắt buộc phải giải bằng thuật toán lặp như **Gradient Descent** (hoặc L-BFGS / Newton):
     $$w \leftarrow w - \eta \nabla_w J, \qquad b \leftarrow b - \eta \frac{\partial J}{\partial b}$$

### 4.2. Tính lồi của BCE & Vì sao ít dùng MSE cho Logistic Regression? (BT 6.3, 6.15)

* **BCE + Sigmoid là HÀM LỒI (Convex) theo $(w, b)$:**
  Ma trận đạo hàm bậc hai (Hessian) của $J$ có dạng $H = \frac{1}{N} X^T D X$, với $D$ là ma trận đường chéo chứa các phần tử $D_{ii} = p_i(1 - p_i) > 0$. Với mọi vector $v$, dạng toàn phương $v^T H v \ge 0$ (nửa xác định dương) $\implies$ $J(w, b)$ là **hàm lồi** (chỉ có một vùng đáy toàn cục, không lo mắc kẹt cực tiểu địa phương!).
  *(Lưu ý nâng cao: nếu hai lớp tách rời tuyến tính hoàn hảo và không có phạt L2, nghiệm cực tiểu BCE sẽ đẩy $\|w\| \to \infty$ để ép $p$ tiến sát $0$ và $1$).*
* **Tại sao KHÔNG dùng MSE $\frac{1}{N}\sum(\sigma(w^T x_i + b) - y_i)^2$ cho Logistic Regression? (BT 6.15):**
  1. **Mất tính lồi:** Khi lồng hàm bình phương ra ngoài đường cong chữ S (Sigmoid), hàm mất mát trở nên uốn lượn **không lồi**, dễ làm Gradient Descent kẹt ở các cực tiểu địa phương xấu.
  2. **Bão hòa đạo hàm (Vanishing gradient):** Đạo hàm của MSE giữ nguyên thừa số $p_i(1 - p_i)$ không bị triệt tiêu! Khi máy đoán sai tự tin ($y = 1, p = 0{,}001$), thừa số $p(1-p) \approx 0{,}001$ cực nhỏ khiến gradient bé tí, máy sửa sai chậm như rùa!

---

## 5. Giải chi tiết Bài tập tính tay (Sách Ch.6 · Bài 1) {#5-bai-tap-tinh-tay}

> **Đề bài:** Cho tập dữ liệu $3$ điểm: $(x_1 = 1,\ y_1 = 0)$, $(x_2 = 2,\ y_2 = 0)$, $(x_3 = 4,\ y_3 = 1)$. Giả sử mô hình Logistic Regression đang có $w = 0{,}5$ và $b = -1{,}5$.
> * a) Tính xác suất dự đoán $p_i = \hat{y}_i$ cho từng điểm.
> * b) Tính giá trị hàm mất mát Binary Cross-Entropy trung bình trên $3$ điểm.
> * c) Tính gradient của $w$ và $b$ trên toàn bộ tập dữ liệu.
> * d) Với tốc độ học $\eta = 0{,}5$, hãy cập nhật $w, b$ sau $1$ epoch (full-batch).

### Lời giải từng bước chuẩn xác

#### Bước 1 — Câu (a): Tính $z_i = w x_i + b$ và $p_i = \frac{1}{1 + e^{-z_i}}$

* **Mẫu 1 ($x_1 = 1, y_1 = 0$):**
  $$z_1 = 0{,}5(1) - 1{,}5 = -1{,}0 \implies p_1 = \frac{1}{1 + e^{1}} = \frac{1}{1 + 2{,}718282} \approx \mathbf{0{,}268941}$$
* **Mẫu 2 ($x_2 = 2, y_2 = 0$):**
  $$z_2 = 0{,}5(2) - 1{,}5 = -0{,}5 \implies p_2 = \frac{1}{1 + e^{0{,}5}} = \frac{1}{1 + 1{,}648721} \approx \mathbf{0{,}377541}$$
* **Mẫu 3 ($x_3 = 4, y_3 = 1$):**
  $$z_3 = 0{,}5(4) - 1{,}5 = +0{,}5 \implies p_3 = \frac{1}{1 + e^{-0{,}5}} = \frac{1}{1 + 0{,}606531} \approx \mathbf{0{,}622459}$$

#### Bước 2 — Câu (b): Tính hàm mất mát BCE trung bình trên $N = 3$ mẫu

* Mẫu 1 ($y_1 = 0$): $\ell_1 = -\ln(1 - p_1) = -\ln(1 - 0{,}268941) = -\ln(0{,}731059) \approx 0{,}313262$
* Mẫu 2 ($y_2 = 0$): $\ell_2 = -\ln(1 - p_2) = -\ln(1 - 0{,}377541) = -\ln(0{,}622459) \approx 0{,}474077$
* Mẫu 3 ($y_3 = 1$): $\ell_3 = -\ln(p_3) = -\ln(0{,}622459) \approx 0{,}474077$
* **BCE trung bình:**
  $$J = \frac{0{,}313262 + 0{,}474077 + 0{,}474077}{3} = \frac{1{,}261416}{3} \approx \mathbf{0{,}420472}$$

#### Bước 3 — Câu (c): Tính Gradient $\frac{\partial J}{\partial w}$ và $\frac{\partial J}{\partial b}$

Lập bảng sai số $(p_i - y_i)$:
* $p_1 - y_1 = 0{,}268941 - 0 = +0{,}268941$
* $p_2 - y_2 = 0{,}377541 - 0 = +0{,}377541$
* $p_3 - y_3 = 0{,}622459 - 1 = -0{,}377541$

Áp dụng công thức gradient trung bình ($N = 3$):
* **Gradient theo $b$:**
  $$\frac{\partial J}{\partial b} = \frac{0{,}268941 + 0{,}377541 + (-0{,}377541)}{3} = \frac{0{,}268941}{3} \approx \mathbf{+0{,}089647}$$
* **Gradient theo $w$:**
  $$\frac{\partial J}{\partial w} = \frac{0{,}268941(1) + 0{,}377541(2) + (-0{,}377541)(4)}{3} = \frac{0{,}268941 - 0{,}755082}{3} = \frac{-0{,}486141}{3} \approx \mathbf{-0{,}162047}$$

#### Bước 4 — Câu (d): Cập nhật $w, b$ với $\eta = 0{,}5$

$$
w_{\text{mới}} = 0{,}5 - 0{,}5 \times (-0{,}162047) = 0{,}5 + 0{,}081024 = \mathbf{0{,}581024}
$$

$$
b_{\text{mới}} = -1{,}5 - 0{,}5 \times (0{,}089647) = -1{,}5 - 0{,}044824 = \mathbf{-1{,}544824}
$$

*(Nhận xét kiểm chứng: $w$ tăng từ $0{,}5$ lên $0{,}581$ giúp đường chữ S dốc hơn, tách rõ hơn mẫu $x=4$ (lớp 1) khỏi các mẫu $x=1, 2$ (lớp 0)!)*

---

## 6. Giải phẫu 10 câu Trắc nghiệm Hồi quy Logistic (BT 6.1–6.5, 6.11–6.15) {#6-trac-nghiem}

| Câu | Đáp án | Giải thích cốt lõi & Bẫy cần tránh |
| :---: | :---: | :--- |
| **6.1** | **C** | Miền giá trị của Sigmoid với $z$ hữu hạn là **khoảng mở $(0, 1)$**. Bẫy: câu D là đoạn đóng $[0, 1]$ (sai vì không bao giờ chạm đúng $0$ hay $1$ với $z$ hữu hạn). |
| **6.2** | **B** | Hàm mất mát chuẩn của Logistic Regression là **Binary Cross-Entropy** (xuất phát từ MLE Bernoulli). Loại MSE (hồi quy), Hinge loss (SVM), MAE. |
| **6.3** | **B** | Cross-entropy của Logistic Regression tuyến tính là **hàm lồi theo tham số mô hình** (Hessian nửa xác định dương). Bẫy: câu A nói "luôn có nghiệm dạng đóng" là SAI (phải giải lặp bằng GD). |
| **6.4** | **C** | Với $\hat{y}_i \approx 1$ và $y_i = 1$, thừa số $(\hat{y}_i - y_i) \approx 0 \implies$ đóng góp gradient **gần bằng $0$**. |
| **6.5** | **B** | Mục tiêu của MLE (Hợp lý cực đại) là **cực đại xác suất quan sát được dữ liệu huấn luyện** $\prod p_i^{y_i}(1-p_i)^{1-y_i}$. |
| **6.11** | **B** | Hàm Sigmoid dùng để **biến đổi tổ hợp tuyến tính $z$ thành giá trị trong khoảng $(0, 1)$ để biểu diễn xác suất**. |
| **6.12** | **A** | Công thức BCE cho $1$ mẫu là **$-[y_i \log \hat{y}_i + (1 - y_i)\log(1 - \hat{y}_i)]$**. Loại $(y-\hat{y})^2$ (MSE), $|y-\hat{y}|$ (MAE), $\max(0, 1-y\hat{y})$ (Hinge). |
| **6.13** | **C** | Đóng góp gradient của $1$ mẫu gần bằng $0$ khi **dự đoán $\hat{y}_i$ rất gần nhãn thật $y_i$** (mô hình tự tin và đúng). Bẫy: câu D ($\eta = 0$) chỉ làm *bước cập nhật* bằng $0$, chứ bản thân *gradient* vẫn khác $0$! |
| **6.14** | **A** | Nếu $x_{ij} = 0$ trên mọi mẫu (và không có regularization), mọi số hạng $(\hat{y}_i - y_i)x_{ij} = 0 \implies$ **Gradient bằng $0$, trọng số $w_j$ không thay đổi**. |
| **6.15** | **B** | Ít dùng MSE cho Logistic Regression vì **MSE kết hợp Sigmoid làm bài toán không lồi, dễ kẹt cực tiểu địa phương** (đồng thời gây bão hòa đạo hàm). |

---

## 7. Câu hỏi xoáy thi Vấn đáp & Bảng công thức chốt nhanh {#7-van-dap}

1. **Hỏi:** *Hai mô hình Logistic Regression cùng đạt Accuracy $= 100\%$ trên tập kiểm tra (với ngưỡng $0{,}5$), nhưng Mô hình A đoán $p = 0{,}99$ cho lớp $1$ còn Mô hình B chỉ đoán $p = 0{,}52$. Mô hình nào tốt hơn theo BCE?*
   * **Trả lời:** **Mô hình A tốt hơn hẳn!** Accuracy chỉ chấm nhãn cứng sau ngưỡng nên không phân biệt được $0{,}99$ với $0{,}52$; còn **BCE chấm trực tiếp chất lượng xác suất**: $-\ln(0{,}99) \approx 0{,}01$ thấp hơn rất nhiều so với $-\ln(0{,}52) \approx 0{,}65$.
2. **Hỏi:** *Mặt quyết định của Logistic Regression với ngưỡng $\tau = 0{,}5$ có hình dạng gì? Nếu đổi ngưỡng sang $\tau = 0{,}8$ thì đường biên thay đổi thế nào?*
   * **Trả lời:** Với $\tau = 0{,}5$, ta có $\sigma(z) = 0{,}5 \iff z = w^T x + b = 0$ — đây là một **đường thẳng / siêu phẳng tuyến tính**. Khi đổi ngưỡng sang $\tau = 0{,}8$, phương trình trở thành $w^T x + b = \ln\left(\frac{0{,}8}{0{,}2}\right) = \ln 4 \approx 1{,}386$, tức là **tịnh tiến song song** mặt quyết định sang phía lớp $1$ (khắt khe hơn khi báo lớp $1$, giúp tăng Precision nhưng có thể giảm Recall).

### Bảng công thức chốt nhanh Mục 5.1

| Thành phần | Công thức chuẩn |
| :--- | :--- |
| **Hàm Sigmoid & Log-odds** | $p = \sigma(z) = \frac{1}{1 + e^{-z}} \in (0, 1), \qquad \ln\frac{p}{1 - p} = z = w^T x + b$ |
| **Đạo hàm Sigmoid** | $\sigma'(z) = \sigma(z)\big(1 - \sigma(z)\big) = p(1 - p)$ |
| **Binary Cross-Entropy (BCE)** | $J(w, b) = -\frac{1}{N}\sum_{i=1}^{N}\big[y_i \ln p_i + (1 - y_i)\ln(1 - p_i)\big]$ |
| **Gradient theo $w$ và $b$** | $\nabla_w J = \frac{1}{N}\sum_{i=1}^{N}(p_i - y_i)x_i, \qquad \frac{\partial J}{\partial b} = \frac{1}{N}\sum_{i=1}^{N}(p_i - y_i)$ |