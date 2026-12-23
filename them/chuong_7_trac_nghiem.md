# Cẩm nang Trắc nghiệm & Vấn đáp Siêu Chi tiết — Chương 7: Học không giám sát (K-means & DBSCAN)

> **Cách xem đẹp nhất trong VS Code:** Mở tệp này và nhấn `Ctrl + Shift + V` (Windows/Linux) hoặc `Cmd + Shift + V` (macOS) để bật chế độ **Markdown Preview** hiển thị sắc nét toàn bộ công thức toán LaTeX và bảng biểu.
>
> **Phạm vi:** Toàn bộ **30 câu trắc nghiệm Chương 7 (BT 7.1 – BT 7.30)** theo *Bài tập Học máy v6* (ĐH Thủy Lợi), khớp chính xác khóa đáp án trang 40:
> * **Phần 1 — K-means (20 câu):** BT 7.1 – BT 7.20.
> * **Phần 2 — DBSCAN (10 câu):** BT 7.21 – BT 7.30.
>
> Mỗi câu gồm: **Lý thuyết chuyên sâu đáp án đúng**, **Giải phẫu chi tiết từng phương án sai**, **Ví dụ tính tay / Minh họa đời thường**, và **Câu hỏi xoáy thi vấn đáp**.

---

## Bảng tra nhanh Đáp án Chương 7 (30 câu)

| Câu | Đáp án | Chủ đề cốt lõi | Câu | Đáp án | Chủ đề cốt lõi |
| :---: | :---: | :--- | :---: | :---: | :--- |
| **7.1** | **B** | K-means thuộc **Học không giám sát** | **7.16** | **C** | Cụm rỗng $\to$ khởi tạo lại hoặc loại bỏ |
| **7.2** | **C** | Đại diện cụm K-means: **Trung bình (mean)** | **7.17** | **B** | K-means dùng mean (có thể không là mẫu thật) |
| **7.3** | **B** | Hàm mục tiêu K-means: **WCSS** | **7.18** | **C** | Sau hội tụ, chạy thêm vòng $\to$ tâm & nhãn giữ nguyên |
| **7.4** | **C** | Hội tụ đến **cực tiểu cục bộ** sau hữu hạn bước | **7.19** | **B** | K-means là trường hợp đặc biệt của **EM (GMM cầu)** |
| **7.5** | **C** | Cập nhật tâm K-means bằng **trung bình** các điểm | **7.20** | **B** | Thang đo lệch lớn $\to$ **Chuẩn hóa dữ liệu** trước |
| **7.6** | **B** | Khởi tạo tâm ảnh hưởng tốc độ & chất lượng cuối | **7.21** | **A** | DBSCAN: *Density-Based Spatial Clustering of Applications with Noise* |
| **7.7** | **C** | K-means++ chọn tâm xa nhau với xác suất cao ($\propto D(x)^2$) | **7.22** | **C** | **Số cụm $K$** KHÔNG phải tham số đầu vào DBSCAN |
| **7.8** | **B** | Độ phức tạp 1 vòng K-means: $O(N \cdot K \cdot d)$ | **7.23** | **B** | Core point: có ít nhất $\text{minPts}$ điểm trong $\varepsilon$-lân cận |
| **7.9** | **B** | Tăng $K \implies$ WCSS **giảm** *(không tăng ở tối ưu)* | **7.24** | **B** | Border point: không là core, nằm trong lân cận core |
| **7.10** | **B** | Nhược điểm: cần biết trước $K$, giả định cụm hình cầu | **7.25** | **B** | Cụm DBSCAN: tập tối đại các điểm *density-connected* |
| **7.11** | **B** | Bước gán nhãn: chọn tâm gần nhất theo **Euclid** | **7.26** | **A** | Noise: điểm không thuộc bất kỳ cụm nào |
| **7.12** | **A** | K-means chuẩn (cập nhật mean) dùng **Euclid** | **7.27** | **B** | Ưu điểm DBSCAN: không cần $K$, lọc nhiễu, cụm hình bất kỳ |
| **7.13** | **A** | Elbow: vẽ đồ thị **WCSS theo $K$**, tìm điểm khuỷu tay | **7.28** | **B** | Hạn chế: nhạy $\varepsilon, \text{minPts}$, khó khi mật độ chênh lệch lớn |
| **7.14** | **B** | Cụm không lồi (vòng tròn đồng tâm) $\to$ K-means phân sai | **7.29** | **B** | $\varepsilon$ quá lớn $\to$ hợp nhất thành $1$ hoặc rất ít cụm |
| **7.15** | **B** | `inertia_` trong scikit-learn chính là **WCSS** | **7.30** | **B** | Tăng $\text{minPts} \implies$ số core point **giảm đi** *(không tăng)* |

---

# PHẦN 1: THUẬT TOÁN K-MEANS (BT 7.1 – BT 7.20)

---

## Câu 7.1

> **Đề bài:** K-means thuộc loại học nào?
> * A. Học có giám sát
> * **B. Học không giám sát**
> * C. Học bán giám sát
> * D. Học tăng cường

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
**K-means** là thuật toán tiêu biểu nhất của **Học không giám sát (Unsupervised Learning)** — nhánh **Phân cụm (Clustering)**.
* Khi huấn luyện K-means (`kmeans.fit(X)`), ta **chỉ đưa vào ma trận đặc trưng $X = \{x_1, x_2, \dots, x_N\}$**, hoàn toàn **không có cột nhãn đáp án $y$**.
* Thuật toán tự dựa vào khoảng cách hình học giữa các điểm dữ liệu để gom những điểm gần nhau thành $K$ nhóm (cụm).

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Học có giám sát (Sai):** Yêu cầu dữ liệu có đủ cặp $(x_i, y_i)$ lúc huấn luyện (như Hồi quy tuyến tính, Cây quyết định, SVM). *Bẫy hay gặp:* Sau khi chạy K-means xong máy xuất ra mảng mã cụm `0, 1, 2` (`labels_`), nhưng đó là **sản phẩm đầu ra** do máy tự đặt tên nhóm chứ không phải nhãn giám sát lúc học!
* **C. Học bán giám sát (Sai):** Kết hợp một phần nhỏ mẫu có nhãn với phần lớn mẫu chưa có nhãn; K-means gốc không dùng nhãn nào.
* **D. Học tăng cường (Sai):** Tác tử tương tác với môi trường nhận phần thưởng/phạt (reward) để học chính sách hành động.

---

## Câu 7.2

> **Đề bài:** Trong K-means, mỗi cụm được đại diện bởi:
> * A. Điểm xa nhất trong cụm
> * B. Trung vị của các điểm trong cụm
> * **C. Trung bình của các điểm trong cụm**
> * D. Điểm gần tâm nhất

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)
Trong K-means, mỗi cụm thứ $k$ ($k = 1, \dots, K$) được đại diện bởi một **tâm cụm (centroid)** ký hiệu là $\mu_k \in \mathbb{R}^d$, được tính bằng **trung bình cộng theo từng tọa độ** của tất cả các điểm đang thuộc cụm đó:

$$\mu_k = \frac{1}{|C_k|} \sum_{x_i \in C_k} x_i$$

* **Ví dụ:** Cụm $1$ gồm 3 điểm 2D là $(2, 5)$, $(3, 2)$, $(4, 4)$. Tâm cụm đại diện là:
  $$\mu_1 = \left(\frac{2+3+4}{3},\ \frac{5+2+4}{3}\right) = \left(3,\ \frac{11}{3}\right) \approx (3;\ 3{,}67)$$
* Chính tên gọi **K-means** đã nói lên điều này: *$K$ giá trị trung bình (means)*!

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Điểm xa nhất trong cụm (Sai):** Chọn điểm ở rìa xa nhất sẽ làm tổng bình phương khoảng cách tới các điểm khác tăng vọt.
* **B. Trung vị của các điểm trong cụm (Sai):** Dùng trung vị (median) từng tọa độ là thuật toán **K-medians** (tối ưu khoảng cách Manhattan $L_1$, bền với ngoại lai hơn).
* **D. Điểm gần tâm nhất (Sai):** Chọn một điểm quan sát có thật trong tập dữ liệu làm đại diện là thuật toán **K-medoids (PAM)**, không phải K-means.

---

## Câu 7.3

> **Đề bài:** Hàm mục tiêu mà K-means cố gắng tối thiểu là:
> * A. Tổng bình phương khoảng cách giữa các cụm
> * **B. Tổng bình phương khoảng cách nội cụm (WCSS)**
> * C. Chỉ số silhouette
> * D. Log-likelihood

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
Mục tiêu của K-means là làm cho các điểm trong **cùng một cụm** đứng tụm lại càng khít quanh tâm của nó càng tốt. Độ loãng bên trong các cụm được đo bằng **WCSS (Within-Cluster Sum of Squares — Tổng bình phương khoảng cách nội cụm)**:

$$J = \mathrm{WCSS} = \sum_{k=1}^{K} \sum_{x_i \in C_k} \|x_i - \mu_k\|_2^2$$

* **Chú ý dấu bình phương:** Trong công thức WCSS là **bình phương khoảng cách Euclid** $\|x_i - \mu_k\|_2^2$ (bỏ dấu căn bậc hai!).
* **Ví dụ tính tay:** Cụm $1 = \{0, 2\}$ có tâm $\mu_1 = 1$; Cụm $2 = \{8, 10\}$ có tâm $\mu_2 = 9$. Mỗi điểm cách tâm của nó đúng $1$ đơn vị $\implies \mathrm{WCSS} = 1^2 + 1^2 + 1^2 + 1^2 = 4$.

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Tổng bình phương khoảng cách giữa các cụm (Sai):** Giữa các cụm ta muốn chúng cách *xa* nhau ra (cực đại hóa), chứ không phải cực tiểu hóa!
* **C. Chỉ số silhouette (Sai):** Silhouette là chỉ số dùng để *đánh giá* chất lượng phân cụm sau khi chạy xong (chạy từ $-1$ đến $+1$), không phải hàm mục tiêu mà thuật toán Lloyd tối ưu trực tiếp.
* **D. Log-likelihood (Sai):** Là hàm mục tiêu cần *cực đại hóa* trong các mô hình xác suất như Logistic Regression hoặc mô hình hỗn hợp Gaussian (GMM / EM).

---

## Câu 7.4

> **Đề bài:** Phát biểu nào về sự hội tụ của K-means là đúng?
> * A. Luôn hội tụ đến cực tiểu toàn cục của hàm mất mát
> * B. Có thể dao động không hội tụ
> * **C. Hội tụ đến cực tiểu cục bộ sau số hữu hạn bước**
> * D. Không bao giờ hội tụ nếu dữ liệu nhiễu

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)
Thuật toán K-means (Lloyd) đảm bảo **chắc chắn hội tụ (dừng lại) sau hữu hạn bước**, nhưng chỉ đảm bảo đạt **cực tiểu cục bộ (local minimum)** chứ không đảm bảo cực tiểu toàn cục!

**Chứng minh trực quan cực hay cho thi vấn đáp:**
1. Với $N$ điểm và $K$ cụm, số cách chia $N$ điểm vào $K$ rổ là một con số **hữu hạn** (không quá $K^N$).
2. Ở **Pha 1 (Gán điểm):** Mỗi điểm chuyển sang tâm gần nó hơn $\implies$ WCSS chỉ có **giảm hoặc giữ nguyên**.
3. Ở **Pha 2 (Cập nhật tâm):** Dời tâm về trung bình cộng làm tổng bình phương khoảng cách của từng cụm đạt đáy $\implies$ WCSS chỉ có **giảm hoặc giữ nguyên**.
4. Vì WCSS giảm đơn điệu trên một tập phân hoạch hữu hạn (với quy tắc phá hòa nhất quán), thuật toán không thể quay lại phân hoạch cũ nên **chắc chắn dừng sau hữu hạn bước**. Tuy nhiên, vì bài toán tối ưu đồng thời cả $(C_k, \mu_k)$ là **không lồi (non-convex)**, nếu tâm đầu gieo xấu thì thuật toán dễ mắc kẹt ở một **cực tiểu cục bộ**!

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Luôn hội tụ đến cực tiểu toàn cục (Sai):** Tìm cực tiểu toàn cục của K-means là bài toán khó **NP-hard**. Tùy vào vị trí tâm khởi tạo ban đầu mà K-means có thể dừng ở các nghiệm cục bộ có WCSS khác hẳn nhau.
* **B. Có thể dao động không hội tụ (Sai):** Với quy tắc phá hòa cố định khi khoảng cách bằng nhau, WCSS không bao giờ tăng nên không dao động vô hạn.
* **D. Không bao giờ hội tụ nếu dữ liệu nhiễu (Sai):** Điểm nhiễu/ngoại lai làm kéo lệch tâm cụm (kết quả xấu đi), nhưng thuật toán vẫn dừng bình thường sau hữu hạn bước.

---

## Câu 7.5

> **Đề bài:** Trong thuật toán K-means cơ bản, tâm cụm được cập nhật như thế nào?
> * A. Bằng điểm dữ liệu gần nhất với tâm cũ
> * B. Bằng trung vị các điểm trong cụm
> * **C. Bằng trung bình các điểm trong cụm**
> * D. Bằng cách gradient descent

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)
Khi đã cố định danh sách thành viên $C_k$ của cụm $k$, ta cần tìm vị trí tâm $\mu_k$ mới sao cho $\sum_{x_i \in C_k} \|x_i - \mu_k\|_2^2$ nhỏ nhất. Lấy đạo hàm theo $\mu_k$ và cho bằng $0$:

$$\nabla_{\mu_k} \sum_{x_i \in C_k} \|x_i - \mu_k\|_2^2 = 2\sum_{x_i \in C_k} (\mu_k - x_i) = 0 \iff |C_k|\mu_k = \sum_{x_i \in C_k} x_i \iff \mu_k = \frac{1}{|C_k|}\sum_{x_i \in C_k} x_i$$

Vậy **trung bình cộng** chính là nghiệm dạng đóng chính xác ở Pha 2!

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Bằng điểm dữ liệu gần nhất với tâm cũ (Sai):** Hoàn toàn bỏ qua thông tin của các điểm khác trong cụm.
* **B. Bằng trung vị các điểm trong cụm (Sai):** Dùng cho K-medians (tối ưu khoảng cách $L_1$), không phải K-means ($L_2^2$).
* **D. Bằng cách gradient descent (Sai):** Vì có ngay công thức nghiệm đóng (trung bình cộng) cực nhanh nên K-means cơ bản (Lloyd) không cần chạy lặp Gradient Descent ở bước cập nhật tâm.

---

## Câu 7.6

> **Đề bài:** Khởi tạo tâm trong K-means có ảnh hưởng gì?
> * A. Không ảnh hưởng gì vì luôn hội tụ cùng kết quả
> * **B. Ảnh hưởng đến tốc độ hội tụ và chất lượng phân cụm cuối cùng**
> * C. Chỉ ảnh hưởng đến số vòng lặp, không ảnh hưởng đến kết quả
> * D. Ảnh hưởng nhưng có thể bỏ qua nếu dùng Euclidean

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
Vì hàm mục tiêu WCSS không lồi (có nhiều hố cực tiểu cục bộ), vị trí gieo $K$ tâm ban đầu quyết định trực tiếp 2 thứ:
1. **Chất lượng phân cụm cuối cùng:** Nếu lỡ gieo 2 tâm chụm vào cùng 1 cụm thật và bỏ trống 1 cụm khác, K-means có thể kẹt ở cách chia sai lệch có WCSS cao.
2. **Tốc độ hội tụ:** Gieo tâm trải đều gần các vùng đông điểm giúp thuật toán chỉ cần rất ít vòng lặp để dừng.

**Giải pháp thực tế:** Dùng khởi tạo thông minh **K-means++** kết hợp chạy lặp nhiều lần với các bộ tâm đầu khác nhau (`n_init = 10` trong `scikit-learn`) rồi chọn lần chạy có WCSS nhỏ nhất!

### 2. Giải phẫu chi tiết các phương án SAI
* **A & C (Sai):** Đều sai vì nhầm tưởng K-means luôn hội tụ về cùng một kết quả duy nhất bất chấp tâm khởi đầu.
* **D (Sai):** Khoảng cách Euclid không hề loại bỏ được các cực tiểu cục bộ của bài toán phân hoạch.

---

## Câu 7.7

> **Đề bài:** K-means++ khác gì so với khởi tạo ngẫu nhiên thông thường?
> * A. Chọn các tâm ban đầu hoàn toàn ngẫu nhiên
> * B. Chọn tâm đầu tiên là gốc tọa độ
> * **C. Chọn các tâm sao cho chúng ở xa nhau với xác suất cao**
> * D. Chọn tâm là các điểm gần biên nhất

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)
**K-means++** (Arthur & Vassilvitskii, 2007 — mặc định trong `scikit-learn`) khắc phục nhược điểm gieo tâm chụm cục bằng quy trình rải tâm cực thông minh:
1. Chọn tâm đầu tiên $\mu_1$ **ngẫu nhiên đều** từ tập dữ liệu.
2. Với mỗi điểm $x_i$ còn lại, tính khoảng cách $D(x_i)$ từ $x_i$ tới **cái tâm gần nó nhất** trong số các tâm đã chọn.
3. Bốc thăm ngẫu nhiên điểm $x_i$ làm tâm kế tiếp với xác suất **tỷ lệ thuận với bình phương khoảng cách $D(x_i)^2$**:
   $$P(x_i \text{ được chọn}) = \frac{D(x_i)^2}{\sum_{j=1}^{N} D(x_j)^2}$$
4. Lặp lại bước 2–3 cho tới khi đủ $K$ tâm.

* **Ví dụ tính tay:** Điểm $A$ cách tâm đầu $D(A) = 1$, điểm $B$ cách $D(B) = 3$. Khi đó $D(A)^2 = 1$, $D(B)^2 = 9 \implies P(A) = \frac{1}{10} = 10\%$, còn $P(B) = \frac{9}{10} = \mathbf{90\%}$! Điểm ở xa có cơ hội trúng làm tâm mới cao gấp bội.

> **Bẫy thi vấn đáp:** K-means++ chọn **ngẫu nhiên có trọng số xác suất $\propto D(x)^2$**, chứ **KHÔNG** chọn cứng 100% điểm xa nhất tuyệt đối (vì chọn cứng điểm xa nhất sẽ rất dễ vớ phải một điểm nhiễu ngoại lai!).

### 2. Giải phẫu chi tiết các phương án SAI
* **A (Sai):** Đó là khởi tạo ngẫu nhiên thông thường (`init="random"`), không phải K-means++.
* **B (Sai):** Tâm đầu tiên của K-means++ phải lấy ngẫu nhiên từ một mẫu dữ liệu thật, không phải gốc tọa độ $(0, 0)$.
* **D (Sai):** Lúc mới khởi tạo chưa hề có biên cụm nào cả.

---

## Câu 7.8

> **Đề bài:** Độ phức tạp của một vòng lặp K-means với $N$ điểm, $K$ cụm, $d$ chiều là:
> * A. $O(Nd)$
> * **B. $O(NK \cdot d)$**
> * C. $O(K^2 \cdot d)$
> * D. $O(N \log N)$

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
Hãy đếm trực tiếp chi phí tính toán của **1 vòng lặp** thuật toán Lloyd:
* **Pha 1 (Gán nhãn):** Có $N$ điểm dữ liệu; mỗi điểm phải đo khoảng cách Euclid tới đủ $K$ tâm cụm $\implies$ có tất cả $N \times K$ phép đo khoảng cách. Mỗi phép đo trên vector $d$ chiều phải trừ và bình phương qua $d$ tọa độ (tốn $O(d)$) $\implies$ tổng chi phí Pha 1 là **$O(N \cdot K \cdot d)$**.
* **Pha 2 (Cập nhật tâm):** Cộng tọa độ của $N$ điểm trong $d$ chiều rồi chia cho kích thước cụm $\implies$ tốn $O(N \cdot d)$.
* Gộp hai pha lại, số hạng trội là **$O(N \cdot K \cdot d)$**. *(Nếu chạy $T$ vòng lặp thì tổng chi phí là $O(T \cdot N \cdot K \cdot d)$ — tuyến tính theo $N$ nên K-means chạy rất nhanh!).*

### 2. Giải phẫu chi tiết các phương án SAI
* **A. $O(Nd)$ (Sai):** Mới chỉ tính chi phí của riêng Pha 2 (cập nhật tâm), bỏ quên việc phải so từng điểm với $K$ tâm ở Pha 1.
* **C. $O(K^2 d)$ (Sai):** Không phụ thuộc vào số điểm $N$ là vô lý (phải duyệt qua cả $N$ điểm).
* **D. $O(N \log N)$ (Sai):** Là độ phức tạp của thuật toán sắp xếp (như Merge Sort / Quick Sort), không phải K-means.

---

## Câu 7.9

> **Đề bài:** Khi số cụm $K$ tăng, WCSS (inertia) thường:
> * A. Luôn tăng
> * **B. Luôn giảm**
> * C. Giữ nguyên
> * D. Tăng rồi giảm

**Đáp án đúng: B** *(Lưu ý chuẩn xác khi vấn đáp: ở nghiệm tối ưu toàn cục, WCSS **giảm hoặc giữ nguyên — không tăng**!)*

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
Khi tăng số cụm từ $K$ lên $K + 1$, ta có thêm một tâm cụm mới để đặt vào chia nhỏ một cụm lớn thành 2 cụm gọn hơn, giúp các điểm đứng gần tâm hơn $\implies$ WCSS giảm xuống.
* Ở cực biên khi $K = N$ (mỗi điểm tự làm 1 tâm riêng cho chính mình), khoảng cách từ mọi điểm tới tâm đều bằng $0 \implies \mathrm{WCSS} = 0$!
* **Chính vì WCSS luôn giảm khi tăng $K$**, ta **KHÔNG ĐƯỢC** chọn $K$ theo tiêu chí "WCSS nhỏ nhất" (vì sẽ luôn chọn $K = N$ vô nghĩa!), mà phải dùng phương pháp **Elbow (Khuỷu tay)** ở Câu 7.13!

*(Chi tiết ghi điểm vấn đáp: Nếu dữ liệu đã đạt $\mathrm{WCSS} = 0$ từ trước — ví dụ chỉ có 3 điểm phân biệt mà tăng $K = 3 \to 4$ — thì WCSS giữ nguyên bằng $0$, nên phát biểu chặt chẽ nhất về mặt toán học là "không tăng ở nghiệm tối ưu").*

### 2. Giải phẫu chi tiết các phương án SAI
* **A, C, D (Sai):** Đều trái với tính chất đơn điệu giảm của hàm mục tiêu WCSS khi mở rộng số tâm cụm $K$.

---

## Câu 7.10

> **Đề bài:** Nhược điểm cơ bản của K-means là gì?
> * A. Không thể xử lý dữ liệu nhiều chiều
> * **B. Cần biết trước số cụm $K$ và giả định cụm hình cầu**
> * C. Luôn cho kết quả khác nhau
> * D. Chỉ chạy được trên dữ liệu số ít hơn $1000$ điểm

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
Bốn nhược điểm cố hữu nổi tiếng nhất của K-means:
1. **Phải ấn định trước số cụm $K$:** Người dùng phải tự đoán hoặc dò $K$ bằng Elbow/Silhouette (khác với DBSCAN tự tìm số cụm).
2. **Giả định các cụm có dạng hình cầu (lồi), kích thước và mật độ tương đương nhau:** Vì K-means gán điểm theo khoảng cách Euclid tới tâm gần nhất, ranh giới giữa các cụm là các đường trung trực phẳng tạo thành **miền Voronoi lồi** $\implies$ phân sai hoàn toàn trên cụm hình vòng tròn đồng tâm hay hình trăng khuyết.
3. **Nhạy cảm với điểm ngoại lai (outliers):** Do bình phương khoảng cách, 1 điểm ở rất xa sẽ kéo lệch tâm trung bình.
4. **Nhạy cảm với tâm khởi tạo và thang đo đặc trưng.**

### 2. Giải phẫu chi tiết các phương án SAI
* **A (Sai):** K-means vẫn tính được khoảng cách Euclid trong không gian nhiều chiều (như $d = 100$ hay $1000$).
* **C (Sai):** Nếu cố định bộ tâm khởi đầu (`random_state`) và quy tắc phá hòa, K-means cho ra kết quả giống hệt nhau $100\%$.
* **D (Sai):** K-means có độ phức tạp $O(NKd)$ tuyến tính theo $N$ nên chạy cực tốt trên hàng triệu điểm!

---

## Câu 7.11

> **Đề bài:** Trong bước gán nhãn, một điểm được gán vào cụm có:
> * A. Tâm xa nhất
> * **B. Tâm gần nhất theo khoảng cách Euclid**
> * C. Mật độ cao nhất
> * D. Chỉ số silhouette cao nhất

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
Ở Pha 1 (Bước gán nhãn — Assignment step), với $K$ tâm $\mu_1, \dots, \mu_K$ cố định, mỗi điểm $x_i$ chọn cụm $c_i$ thỏa:

$$c_i = \arg\min_{k \in \{1, \dots, K\}} \|x_i - \mu_k\|_2^2$$

Vì hàm bình phương đồng biến trên số không âm, cực tiểu hóa bình phương khoảng cách Euclid cũng hoàn toàn tương đương với chọn **tâm có khoảng cách Euclid ngắn nhất**, đảm bảo WCSS giảm tối đa ở Pha 1.

### 2. Giải phẫu chi tiết các phương án SAI
* **A (Sai):** Gán về tâm xa nhất sẽ làm WCSS *tăng cực đại*.
* **C (Sai):** Gom nhóm theo mật độ là cơ chế của **DBSCAN**, không phải K-means.
* **D (Sai):** K-means không tối ưu trực tiếp chỉ số Silhouette ở từng bước gán.

---

## Câu 7.12

> **Đề bài:** K-means có thể áp dụng với độ đo khoảng cách nào?
> * **A. Chỉ Euclidean**
> * B. Euclidean và Manhattan
> * C. Bất kỳ metric nào
> * D. Chỉ Cosine similarity

**Đáp án đúng: A**

### 1. Lý thuyết chuyên sâu về đáp án đúng (A)
Trong thuật toán **K-means chuẩn (Lloyd)**, bước cập nhật tâm luôn dùng **trung bình cộng (mean)**. Trung bình cộng **chỉ là nghiệm tối ưu** (đảm bảo WCSS giảm và thuật toán hội tụ) khi hàm mục tiêu là **tổng bình phương khoảng cách Euclid**!
* Nếu bạn đổi sang khoảng cách **Manhattan ($L_1$)** mà vẫn cập nhật tâm bằng mean, hàm mục tiêu có thể *tăng lên* làm mất bảo đảm hội tụ — muốn dùng Manhattan phải đổi sang thuật toán **K-medians** (cập nhật bằng trung vị).
* Nếu muốn dùng **bất kỳ metric nào** (kể cả khoảng cách phi số học), phải đổi sang **K-medoids (PAM)**.

### 2. Giải phẫu chi tiết các phương án SAI
* **B, C, D (Sai):** Đều bỏ qua sự gắn kết toán học bắt buộc giữa *bước cập nhật tâm bằng trung bình (mean)* của K-means chuẩn với *bình phương khoảng cách Euclid*.

---

## Câu 7.13

> **Đề bài:** Để chọn $K$, phương pháp "elbow" dựa trên:
> * **A. Đồ thị WCSS theo $K$, tìm điểm khuỷu tay**
> * B. Độ chính xác phân lớp
> * C. Giá trị log-likelihood
> * D. Số tâm hội tụ

**Đáp án đúng: A**

### 1. Lý thuyết chuyên sâu về đáp án đúng (A)
**Phương pháp Khuỷu tay (Elbow Method)** là kỹ thuật trực quan phổ biến nhất để chọn số cụm $K$ hợp lý:
1. Chạy K-means lần lượt cho $K = 1, 2, 3, \dots, 10$ và ghi lại giá trị WCSS (`inertia_`) tương ứng.
2. Vẽ đồ thị với trục hoành là $K$ và trục tung là WCSS.
3. Khi $K$ còn nhỏ hơn số cụm thật, mỗi lần tăng thêm 1 cụm thì WCSS **rơi tự do cực mạnh**. Khi $K$ vừa chạm đúng số cụm thật, việc đẻ thêm cụm mới chỉ còn là chia vụn các cụm đã gọn nên đường cong **bẻ gập nằm ngang thoải dần** — tạo thành hình **khớp khuỷu tay (elbow)**. Ta chọn $K$ ngay tại điểm gập đó!

### 2. Giải phẫu chi tiết các phương án SAI
* **B. Độ chính xác phân lớp (Sai):** Phân cụm là học không giám sát (không có nhãn thật $y$) nên không tính được Accuracy phân lớp.
* **C. Giá trị log-likelihood (Sai):** Thường dùng cho mô hình GMM (kết hợp tiêu chí AIC / BIC), không phải đồ thị Elbow của K-means.
* **D. Số tâm hội tụ (Sai):** Số tâm là tham số $K$ do ta đặt trước.

---

## Câu 7.14

> **Đề bài:** Khi hai cụm thực sự có hình dạng không lồi (ví dụ vòng tròn đồng tâm), K-means sẽ:
> * A. Phân tách hoàn hảo
> * **B. Gặp khó khăn và thường phân sai**
> * C. Chỉ cần tăng $K$ là được
> * D. Không hoạt động

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
Với hai vòng tròn đồng tâm (vòng nhỏ bên trong, vành khuyên lớn bao bọc bên ngoài), **tâm hình học của cả hai vòng đều trùng nhau tại gốc $(0, 0)$!**
Trong khi đó, K-means chia mặt phẳng thành các **miền Voronoi lồi** ngăn cách bằng đường thẳng trung trực giữa hai tâm $\mu_1, \mu_2$. Một đường thẳng cắt qua giữa sẽ **chặt đôi cả vòng trong lẫn vòng ngoài** (nửa trái vòng trong + nửa trái vòng ngoài bị gộp chung thành Cụm 1!) $\implies$ **phân sai hoàn toàn cấu trúc thật**.
* **Giải pháp:** Dùng **DBSCAN** (gom theo mật độ liên thông) hoặc Spectral Clustering!

### 2. Giải phẫu chi tiết các phương án SAI
* **A (Sai):** Không thể tách 2 vòng đồng tâm bằng đường thẳng trung trực.
* **C (Sai):** Tăng $K$ chỉ băm 2 vòng tròn thành nhiều mảnh bánh pizza nhỏ rời rạc chứ không gom được thành đúng 2 vòng.
* **D (Sai):** K-means vẫn chạy bình thường và vẫn trả về kết quả phân hoạch (chỉ là kết quả đó bị sai cấu trúc thật).

---

## Câu 7.15

> **Đề bài:** Thuật ngữ "inertia" trong scikit-learn tương ứng với:
> * A. Tổng khoảng cách từ điểm đến tâm
> * **B. Tổng bình phương khoảng cách đến tâm (WCSS)**
> * C. Số vòng lặp cần để hội tụ
> * D. Số điểm bị gán sai

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
Trong thư viện `scikit-learn` của Python, sau khi chạy `kmeans.fit(X)`, thuộc tính **`kmeans.inertia_`** lưu chính xác giá trị hàm mục tiêu **WCSS**:

$$\text{inertia\_} = \sum_{i=1}^{N} \|x_i - \mu_{c_i}\|_2^2$$

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Tổng khoảng cách từ điểm đến tâm (Sai — BẪY QUÊN BÌNH PHƯƠNG):** Thiếu chữ **"bình phương"**! Ví dụ điểm cách tâm $3$ đơn vị đóng góp $3^2 = 9$ vào `inertia_`, không phải $3$.
* **C. Số vòng lặp cần để hội tụ (Sai):** Trong `scikit-learn` đó là thuộc tính `kmeans.n_iter_`.
* **D. Số điểm bị gán sai (Sai):** Học không giám sát không có nhãn thật nên không có khái niệm đếm điểm gán sai.

---

## Câu 7.16

> **Đề bài:** Điều gì xảy ra nếu trong quá trình chạy, một cụm trở thành rỗng?
> * A. Thuật toán dừng ngay
> * B. Tâm cụm đó được giữ nguyên
> * **C. Tâm cụm đó có thể được khởi tạo lại hoặc bị loại bỏ**
> * D. Tất cả các điểm được gán lại vào cụm đó

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)
Khi một cụm $k$ không có điểm nào được gán vào ($|C_k| = 0$), phép tính trung bình $\mu_k = \frac{1}{0}\sum x_i$ bị **lỗi chia cho $0$ (không xác định)**. Do đó khi cài đặt K-means bắt buộc phải xử lý tình huống biên này theo 1 trong 2 cách:
1. **Khởi tạo lại tâm (phổ biến nhất để giữ đủ $K$ cụm):** Chọn điểm dữ liệu đang có sai số khoảng cách tới tâm của nó lớn nhất (điểm đang bị mô tả kém nhất) làm tâm mới cho cụm rỗng đó.
2. **Loại bỏ cụm rỗng:** Chấp nhận giảm số cụm thực tế xuống còn $K - 1$.

### 2. Giải phẫu chi tiết các phương án SAI
* **A (Sai):** Không cần phải dừng ngang thuật toán khi vẫn có thể tái khởi tạo tâm để tối ưu tiếp.
* **B (Sai):** Giữ nguyên tâm cũ ở vị trí không có điểm nào sẽ khiến cụm đó tiếp tục rỗng ở các vòng sau (vô ích).
* **D (Sai):** Gán hết mọi điểm vào cụm rỗng sẽ phá hủy toàn bộ các cụm khác và làm WCSS nổ tung.

---

## Câu 7.17

> **Đề bài:** So với k-medoids (PAM), K-means khác ở:
> * A. Dùng điểm thực làm đại diện (medoid)
> * **B. Dùng trung bình (mean) có thể không trùng điểm dữ liệu nào**
> * C. Sử dụng khoảng cách Mahalanobis
> * D. Không cần chỉ định $K$

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
* **K-means:** Tâm cụm $\mu_k$ là **trọng tâm hình học (mean)** lơ lửng chính giữa đám điểm — thường **không trùng với bất kỳ mẫu dữ liệu thực tế nào** (ví dụ cụm $\{0, 2\}$ có tâm $\mu = 1$ không nằm trong tập).
* **K-medoids (PAM — Partitioning Around Medoids):** Bắt buộc chọn **một mẫu dữ liệu có thật** trong cụm làm đại diện (gọi là *medoid*), nhờ đó bền vững hơn với điểm ngoại lai và dùng được cho mọi hàm khoảng cách bất kỳ.

### 2. Giải phẫu chi tiết các phương án SAI
* **A (Sai):** Đây là đặc điểm của **k-medoids**, bị nói ngược sang K-means.
* **C (Sai):** K-means chuẩn dùng khoảng cách Euclid, không bắt buộc dùng Mahalanobis.
* **D (Sai):** Cả K-means lẫn k-medoids đều bắt buộc phải chỉ định trước số cụm $K$.

---

## Câu 7.18

> **Đề bài:** Sau khi K-means hội tụ, nếu ta tiếp tục chạy thêm vòng lặp thì:
> * A. Các tâm tiếp tục thay đổi
> * B. Gán nhãn có thể khác nếu tâm thay đổi
> * **C. Các tâm và nhãn không thay đổi (dừng)**
> * D. $J$ tiếp tục giảm

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)
Hội tụ trong K-means nghĩa là thuật toán đã chạm **điểm cố định (fixed point)**:
* Khi gán lại toàn bộ $N$ điểm về tâm gần nhất, **không có bất kỳ điểm nào đổi cụm** (nhãn giữ nguyên).
* Vì danh sách thành viên trong từng cụm không đổi, khi tính lại trung bình cộng của từng cụm thì **tọa độ các tâm $\mu_k$ cũng giữ nguyên y hệt**, và hàm mục tiêu $J$ (WCSS) đứng im!

### 2. Giải phẫu chi tiết các phương án SAI
* **A, B, D (Sai):** Đều mâu thuẫn trực tiếp với định nghĩa của trạng thái đã hội tụ tại điểm cố định.

---

## Câu 7.19

> **Đề bài:** Ý tưởng chính của K-means có thể xem như trường hợp đặc biệt của thuật toán nào?
> * A. Gradient boosting
> * **B. Kỳ vọng - cực đại hóa (EM) cho Gaussian mixture với hiệp phương sai cầu**
> * C. Support vector machine
> * D. Hồi quy logistic

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
**Mô hình Hỗn hợp Gaussian (GMM — Gaussian Mixture Model)** giả sử dữ liệu được sinh ra từ $K$ phân phối chuẩn (Gaussian) và giải bằng thuật toán **EM (Expectation–Maximization)** gồm 2 bước lặp:
* **E-step (Kỳ vọng):** Tính xác suất mềm (*soft assignment*) để mỗi điểm thuộc về từng cụm Gaussian.
* **M-step (Cực đại hóa):** Cập nhật lại tâm trung bình $\mu_k$ và ma trận hiệp phương sai $\Sigma_k$ của từng cụm.

Khi ta ép mọi cụm Gaussian có **hiệp phương sai hình cầu bằng nhau** ($\Sigma_k = \sigma^2 I$) và cho phương sai $\sigma^2 \to 0^+$:
* Xác suất mềm ở E-step biến thành **gán cứng (hard assignment)** về tâm gần nhất (Pha 1 K-means).
* M-step biến thành cập nhật **trung bình cộng** (Pha 2 K-means)!

### 2. Giải phẫu chi tiết các phương án SAI
* **A, C, D (Sai):** Gradient Boosting, SVM và Logistic Regression đều là các thuật toán **Học có giám sát**, không có cấu trúc E-step / M-step không giám sát như K-means.

---

## Câu 7.20

> **Đề bài:** Khi tập dữ liệu có các đặc trưng với thang đo rất khác biệt (tuổi từ $0$–$100$, thu nhập từ $0$–$100$ triệu), bạn nên làm gì trước khi áp dụng K-means?
> * A. Không cần làm gì
> * **B. Chuẩn hóa dữ liệu (standardize / normalize)**
> * C. Tăng $K$ lên gấp đôi
> * D. Đổi sang độ đo cosine

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
Khoảng cách Euclid trong K-means cực kỳ nhạy cảm với đơn vị đo:
* Chênh lệch $50$ tuổi đóng góp vào bình phương khoảng cách: $50^2 = 2.500$.
* Chênh lệch chỉ $1$ triệu đồng thu nhập đóng góp: $1.000.000^2 = 10^{12}$ (lớn gấp **400 triệu lần** cột Tuổi!).
* Nếu không chuẩn hóa, cột Thu nhập sẽ nuốt chửng hoàn toàn cột Tuổi — K-means gần như chỉ phân cụm theo đúng 1 cột Thu nhập!
* **Giải pháp:** Dùng **chuẩn hóa dữ liệu** (`StandardScaler` đưa về trung bình $0$, độ lệch chuẩn $1$; hoặc `MinMaxScaler` đưa về $[0, 1]$) để mọi cột có trọng lượng công bằng trước khi chạy K-means.

### 2. Giải phẫu chi tiết các phương án SAI
* **A (Sai):** Dẫn đến kết quả phân cụm sai lệch hoàn toàn vì bị 1 cột có đơn vị lớn chi phối.
* **C (Sai):** Tăng $K$ không hề giải quyết được sự chênh lệch đơn vị đo giữa các trục.
* **D (Sai):** Đổi sang độ đo Cosine làm thay đổi bản chất hàm mục tiêu, không còn là K-means chuẩn nữa.

---

# PHẦN 2: THUẬT TOÁN DBSCAN (BT 7.21 – BT 7.30)

---

## Câu 7.21

> **Đề bài:** DBSCAN là viết tắt của:
> * **A. Density-Based Spatial Clustering of Applications with Noise**
> * B. Distribution-Based Sampling Clustering and Noise
> * C. Distance-Based Scanning Clustering Algorithm
> * D. Data-Based Smart Clustering Network

**Đáp án đúng: A**

### 1. Lý thuyết chuyên sâu về đáp án đúng (A)
Tên đầy đủ của **DBSCAN** (do Ester, Kriegel, Sander & Xu đề xuất năm 1996) là:
* **D**ensity-**B**ased **S**patial **C**lustering of **A**pplications with **N**oise (*Phân cụm không gian dựa trên mật độ cho các ứng dụng có nhiễu*).

Ngay trong cái tên đã gói trọn 2 đặc trưng nổi bật nhất của thuật toán:
1. **Density-Based:** Gom cụm dựa trên **vùng mật độ đông đúc** chứ không dựa trên khoảng cách tới tâm cụm như K-means.
2. **With Noise:** Có cơ chế tự động tách riêng các **điểm nhiễu / ngoại lai** (gán nhãn `-1`) thay vì ép mọi điểm phải chui vào một cụm.

### 2. Giải phẫu chi tiết các phương án SAI
* **B, C, D (Sai):** Đều là các cụm từ viết tắt bịa ra (gây nhiễu bằng các chữ *Distribution, Distance, Data, Network* — DBSCAN không phải thuật toán lấy mẫu phân phối và cũng không phải mạng nơ-ron).

---

## Câu 7.22

> **Đề bài:** Tham số nào **không có** trong DBSCAN?
> * A. $\varepsilon$ (`eps`)
> * B. `minPts`
> * **C. Số cụm $K$**
> * D. Hàm khoảng cách

**Đáp án đúng: C**

### 1. Lý thuyết chuyên sâu về đáp án đúng (C)
Một trong những ưu điểm lớn nhất của DBSCAN so với K-means là **KHÔNG cần biết trước và không có tham số đầu vào số cụm $K$**! Số lượng cụm sẽ tự động phát sinh từ cấu trúc mật độ thực tế của dữ liệu.

### 2. Giải phẫu chi tiết các phương án SAI (3 thành phần đầu vào bắt buộc của DBSCAN)
* **A. $\varepsilon$ (`eps` — Có):** Bán kính vòng tròn quét lân cận xung quanh mỗi điểm.
* **B. `minPts` (Có):** Số lượng điểm tối thiểu phải có trong bán kính $\varepsilon$ để một điểm được công nhận là **Điểm lõi (Core point)**.
* **D. Hàm khoảng cách (Có):** Metric (mặc định là Euclid, hoặc Manhattan, trị tuyệt đối trong 1D…) dùng để đo $d(x, z) \le \varepsilon$.

---

## Câu 7.23

> **Đề bài:** Một điểm được gọi là core point nếu:
> * A. Nó nằm ở trung tâm cụm
> * **B. Nó có ít nhất `minPts` điểm trong $\varepsilon$-lân cận**
> * C. Nó có khoảng cách đến mọi điểm khác $\le \varepsilon$
> * D. Nó không có láng giềng nào

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
Với mỗi điểm $x$, tập **$\varepsilon$-lân cận đóng** của nó là:

$$N_\varepsilon(x) = \{z \in D \mid d(x, z) \le \varepsilon\}$$

Theo quy ước chuẩn (cả trong bài giảng lẫn `scikit-learn`), vì $d(x, x) = 0 \le \varepsilon$ nên **chính điểm $x$ luôn được đếm trong $N_\varepsilon(x)$**.
* Điểm $x$ là **Điểm lõi (Core point)** khi và chỉ khi vùng quanh nó đủ đông đúc:
  $$|N_\varepsilon(x)| \ge \mathrm{minPts}$$
* **Vai trò đặc biệt:** Điểm lõi là **hạt nhân mở cụm** và là loại điểm **duy nhất được dùng làm cầu nối để lan truyền mở rộng cụm** sang các hàng xóm xung quanh!

### 2. Giải phẫu chi tiết các phương án SAI
* **A (Sai):** Một điểm ở rìa cụm nhưng vẫn đứng cạnh đủ $\text{minPts}$ điểm khác vẫn là core point; không cần nằm ở tâm hình học.
* **C (Sai):** Chỉ cần có đủ $\text{minPts}$ điểm trong bán kính $\varepsilon$, hoàn toàn không cần cách *mọi điểm trong cả bộ dữ liệu* $\le \varepsilon$.
* **D (Sai):** Điểm đứng cô lập một mình không có hàng xóm (với $\text{minPts} \ge 2$) là **Noise point (Điểm nhiễu)**.

---

## Câu 7.24

> **Đề bài:** Điểm border point:
> * A. Là core point nhưng ở rìa cụm
> * **B. Không phải core, nhưng nằm trong lân cận của một core point**
> * C. Luôn là nhiễu
> * D. Là điểm có đúng `minPts` hàng xóm

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
**Điểm biên (Border point)** giống như vùng ven ngoại ô của một thành phố:
1. Bản thân nó không đủ đông để thành trung tâm: $|N_\varepsilon(x)| < \mathrm{minPts}$ (**không phải core point**).
2. Nhưng nó nằm trong bán kính $\varepsilon$ của ít nhất một **core point** (tức nằm trong $N_\varepsilon(q)$ với $q$ là điểm lõi).

* **Quyền hạn:** Điểm biên vẫn được thu nhận vào cụm của điểm lõi gần nó, nhưng **KHÔNG được quyền dùng làm bàn đạp để lan truyền mở rộng cụm tiếp**! *(Lưu ý: nếu 1 điểm biên nằm ké gần đồng thời 2 điểm lõi thuộc 2 cụm khác nhau, nó có thể được gán vào cụm nào duyệt tới trước).*

### 2. Giải phẫu chi tiết các phương án SAI
* **A (Sai):** Core point và Border point là hai tập **rời nhau hoàn toàn**; đã là core point thì không gọi là border point.
* **C (Sai):** Điểm biên vẫn thuộc về một cụm hợp lệ, không phải nhiễu.
* **D (Sai):** Nếu có đủ $\text{minPts}$ điểm trong $\varepsilon$-lân cận (tính cả chính nó) thì nó đã là **core point** rồi!

---

## Câu 7.25

> **Đề bài:** Trong DBSCAN, một cụm được định nghĩa là:
> * A. Tập các điểm gần tâm cụm nhất
> * **B. Tập tối đại các điểm density-connected**
> * C. Tập các điểm có khoảng cách đến một tâm nhỏ hơn $\varepsilon$
> * D. Tập các điểm được gán cùng nhãn bởi K-means

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
DBSCAN định nghĩa cụm theo chuỗi liên kết mật độ (không dùng tâm):
* **Đạt tới trực tiếp theo mật độ (directly density-reachable):** Điểm $q$ nằm trong $\varepsilon$-lân cận của điểm lõi $p$.
* **Đạt tới theo mật độ (density-reachable):** Có một chuỗi các điểm lõi $p_1, p_2, \dots, p_m$ nối tiếp nhau từng bước $\le \varepsilon$ từ $p$ đến $q$.
* **Liên thông mật độ (density-connected):** Hai điểm $x, z$ gọi là liên thông mật độ nếu tồn tại một điểm lõi $o$ mà cả $x$ và $z$ đều đạt tới được từ $o$.
* **Cụm (Cluster):** Là **tập tối đại** gồm tất cả các điểm đôi một **density-connected** với nhau (tức gom trọn tất cả các điểm lõi nối chuỗi với nhau kèm theo các điểm biên bám xung quanh chúng).

### 2. Giải phẫu chi tiết các phương án SAI
* **A & C (Sai):** DBSCAN hoàn toàn không có khái niệm "tâm cụm", và một cụm DBSCAN có thể kéo dài ngoằn ngoèo xa hơn rất nhiều lần bán kính $\varepsilon$ nhờ chuỗi các điểm lõi nối tiếp!
* **D (Sai):** K-means và DBSCAN là hai thuật toán độc lập với tiêu chí gom cụm khác hẳn nhau.

---

## Câu 7.26

> **Đề bài:** Điểm nhiễu (noise) là:
> * **A. Điểm không thuộc bất kỳ cụm nào**
> * B. Điểm nằm trong cụm nhưng xa tâm
> * C. Điểm core nhưng không có border
> * D. Điểm có mật độ cao nhất

**Đáp án đúng: A**

### 1. Lý thuyết chuyên sâu về đáp án đúng (A)
**Điểm nhiễu (Noise / Outlier)** là hạng công dân thứ 3 trong DBSCAN:
* Bản thân không đủ $\text{minPts}$ điểm trong vòng $\varepsilon$ (không phải core).
* Cũng không nằm trong vòng $\varepsilon$ của bất kỳ core point nào (không phải border).
* Do đó, nó **không thuộc bất kỳ cụm nào** (trong `scikit-learn` được gán nhãn đặc biệt là **`-1`**).

**Ví dụ tính tay nhanh (Sách Ch.7 · Bài 6):** Cho $7$ điểm 1D $\{1, 2, 3, 10, 11, 12, 50\}$ với $\varepsilon = 2, \text{minPts} = 2$:
* $1, 2, 3$ đều có $3 \ge 2$ điểm trong vòng bán kính $2 \implies$ đều là **Core** (Cụm 1).
* $10, 11, 12$ đều có $3 \ge 2$ điểm $\implies$ đều là **Core** (Cụm 2).
* Điểm $50$ chỉ có $N_2(50) = \{50\}$ ($1 < 2$ điểm) và cách xa điểm $12$ tới $38 > 2 \implies$ **$50$ là Noise (nhãn `-1`)**!

### 2. Giải phẫu chi tiết các phương án SAI
* **B (Sai):** Đã là nhiễu thì bị tách hẳn ra ngoài cụm, và DBSCAN không dùng tâm.
* **C (Sai):** Một điểm core đứng cạnh các điểm core khác vẫn tự tạo thành cụm bình thường (như 6 điểm lõi ở Bài 6 trên có $0$ điểm biên nhưng vẫn tạo thành 2 cụm!).
* **D (Sai):** Điểm có mật độ cao nhất chắc chắn là core point, không bao giờ là noise.

---

## Câu 7.27

> **Đề bài:** DBSCAN có ưu điểm gì so với K-means?
> * A. Luôn nhanh hơn
> * **B. Không cần chỉ định số cụm, phát hiện được nhiễu và cụm hình dạng bất kỳ**
> * C. Không cần tham số nào
> * D. Hoạt động tốt với dữ liệu nhiều chiều mà không cần tiền xử lý

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
Ba ưu điểm "ăn đứt" K-means của DBSCAN:
1. **Không cần chọn trước số cụm $K$:** Số cụm tự hình thành từ các vùng mật độ liên thông.
2. **Tìm được cụm có hình dạng cong, phi lồi bất kỳ:** Tách hoàn hảo hai vòng tròn đồng tâm (`make_circles`), hai hình trăng khuyết (`make_moons`) hay chữ S — những nơi K-means bó tay.
3. **Tự động phát hiện và tách riêng nhiễu (outliers):** Không bị điểm ngoại lai kéo lệch kết quả cụm như K-means.

### 2. Giải phẫu chi tiết các phương án SAI
* **A. Luôn nhanh hơn (Sai):** Không có chỉ mục không gian (như KD-Tree/Ball-Tree), việc tìm láng giềng của DBSCAN tốn $O(N^2)$, chậm hơn nhiều so với $O(NKd)$ của K-means trên dữ liệu lớn.
* **C. Không cần tham số nào (Sai):** DBSCAN bỏ được $K$, nhưng vẫn **bắt buộc cần chọn $\varepsilon$, `minPts` và hàm khoảng cách**.
* **D. Hoạt động tốt với dữ liệu nhiều chiều không cần tiền xử lý (Sai):** Trong không gian siêu nhiều chiều (*Curse of Dimensionality*), khoảng cách Euclid giữa các điểm trở nên na ná nhau nên chọn $\varepsilon$ cực kỳ khó; vẫn cần chuẩn hóa thang đo và thường phải giảm chiều (PCA) trước!

---

## Câu 7.28

> **Đề bài:** Hạn chế chính của DBSCAN là gì?
> * A. Không thể chạy trên dữ liệu hơn $1000$ điểm
> * **B. Rất nhạy cảm với tham số $\varepsilon$ và `minPts`, khó khăn khi mật độ cụm khác nhau lớn**
> * C. Chỉ phát hiện được các cụm hình cầu
> * D. Luôn yêu cầu dữ liệu được chuẩn hóa

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
Hai điểm yếu chí mạng nhất của DBSCAN:
1. **Rất nhạy cảm với cặp tham số $(\varepsilon, \text{minPts})$:** Chỉnh lệch $\varepsilon$ một chút có thể làm số cụm nhảy loạn hoặc biến cả tập thành nhiễu.
2. **Bó tay khi các cụm có mật độ chênh lệch nhau quá lớn:** Giả sử Cụm 1 siêu đặc (các điểm cách nhau $0{,}1$) nằm cạnh Cụm 2 siêu thưa (các điểm cách nhau $5{,}0$). Vì DBSCAN chỉ dùng **một cặp $(\varepsilon, \text{minPts})$ chung cho toàn bản đồ**:
   * Nếu chọn $\varepsilon$ nhỏ (cỡ $0{,}2$) $\to$ bắt đúng Cụm 1 nhưng đánh dấu toàn bộ Cụm 2 là nhiễu!
   * Nếu chọn $\varepsilon$ lớn (cỡ $6{,}0$) $\to$ bắt được Cụm 2 nhưng lại gộp dính chùm các cụm đặc lại thành 1!
   *(Để khắc phục, người ta phát triển các bản nâng cao như OPTICS hoặc HDBSCAN).*

### 2. Giải phẫu chi tiết các phương án SAI
* **A (Sai):** Không có giới hạn $1000$ điểm nào cả.
* **C (Sai):** Cụm hình cầu là hạn chế của **K-means**; DBSCAN bắt được hình dạng bất kỳ.
* **D (Sai):** Nên chuẩn hóa khi các cột lệch đơn vị đo, nhưng nếu các cột đã cùng đơn vị (như tọa độ bản đồ kinh độ/vĩ độ) thì không bắt buộc.

---

## Câu 7.29

> **Đề bài:** Khi $\varepsilon$ được đặt quá lớn, DBSCAN có xu hướng:
> * A. Tạo ra nhiều cụm nhỏ
> * **B. Hợp nhất tất cả điểm thành một cụm hoặc rất ít cụm**
> * C. Đánh dấu mọi điểm là nhiễu
> * D. Không có tác động gì

**Đáp án đúng: B**

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
Khi tăng bán kính quét $\varepsilon$ lên quá lớn, vòng tròn lân cận $N_\varepsilon(x)$ phình to ôm trọn cả khoảng trống ngăn cách giữa các cụm $\implies$ hầu hết mọi điểm đều đủ $\text{minPts}$ để thành điểm lõi và **các cụm bị nối cầu dính chùm vào nhau thành $1$ hoặc rất ít cụm khổng lồ** (ví dụ trong Sách Ch.7 · Bài 8 trên `make_circles`, tăng $\varepsilon$ từ $0{,}2$ lên $0{,}5$ làm $2$ vòng tròn bị dính thành đúng $1$ cụm!).

*(Ngược lại, nếu đặt $\varepsilon$ **quá nhỏ**, hầu như không điểm nào đủ hàng xóm $\implies$ hầu hết điểm bị đánh dấu là **Nhiễu**!)*

### 2. Giải phẫu chi tiết các phương án SAI
* **A & C (Sai):** Đó là xu hướng khi $\varepsilon$ quá **nhỏ**, không phải quá lớn.
* **D (Sai):** $\varepsilon$ là tham số trực tiếp định nghĩa lân cận nên tác động cực mạnh.

---

## Câu 7.30

> **Đề bài:** Khi `minPts` tăng, số điểm được coi là core:
> * A. Tăng lên
> * **B. Giảm đi**
> * C. Không thay đổi
> * D. Không phụ thuộc

**Đáp án đúng: B** *(Lưu ý chuẩn xác khi vấn đáp: giữ cố định dữ liệu và $\varepsilon$, khi tăng `minPts` thì số điểm lõi **giảm hoặc giữ nguyên — không tăng**!)*

### 1. Lý thuyết chuyên sâu về đáp án đúng (B)
Điều kiện để điểm $x$ trở thành core point là $|N_\varepsilon(x)| \ge \mathrm{minPts}$.
Khi giữ cố định bán kính $\varepsilon$ và dữ liệu, kích thước lân cận $|N_\varepsilon(x)|$ của từng điểm là cố định. Nếu ta **tăng ngưỡng `minPts`** lên (ví dụ từ $3$ lên $5$), tiêu chuẩn để được phong làm điểm lõi trở nên **khắt khe hơn**:
* Những điểm cũ chỉ có $3$ hoặc $4$ hàng xóm sẽ bị **tước danh hiệu core point** (rớt xuống thành border hoặc noise).
* Không có điểm nào tự nhiên có thêm hàng xóm để tăng lên thành core cả!
* Vì vậy số lượng điểm lõi **giảm đi** (hoặc giữ nguyên nếu mọi core cũ đều đã có $\ge 5$ hàng xóm).

### 2. Giải phẫu chi tiết các phương án SAI
* **A (Sai):** Ngược chiều hoàn toàn — chỉ khi *giảm* `minPts` hoặc *tăng* $\varepsilon$ thì số điểm lõi mới có thể tăng.
* **C & D (Sai):** `minPts` nằm trực tiếp trong bất đẳng thức định nghĩa core point nên chắc chắn có ảnh hưởng.