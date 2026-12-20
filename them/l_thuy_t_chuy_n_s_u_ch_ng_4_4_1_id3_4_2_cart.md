# Lý thuyết Chuyên sâu Chương 4: Cây Quyết định — ID3 (4.1) & CART (4.2)

> **Hướng dẫn xem trong VS Code:** Mở tệp và nhấn `Ctrl + Shift + V` (Windows/Linux) hoặc `Cmd + Shift + V` (macOS) để bật **Markdown Preview** hiển thị trọn vẹn công thức toán LaTeX và bảng biểu.
>
> **Phạm vi đối chiếu:** Bám sát **Slide 4.1 (ID3)**, **Slide 4.2 (CART)** và **Chương 5 (BT 5.1 – BT 5.25)** trong *Bài tập Học máy v6* (ĐH Thủy Lợi).

---

## Mục lục

1. [Tổng quan về Mô hình Cây quyết định (Decision Tree)](#1-tong-quan)
2. [Mục 4.1: Thuật toán ID3 — Entropy & Information Gain](#2-muc-41-id3)
3. [Mục 4.2: Thuật toán CART — Gini Impurity & Giảm phương sai](#3-muc-42-cart)
4. [Kiểm soát độ phức tạp & Cắt tỉa cây (Pruning)](#4-cat-tia-cay)
5. [Bảng so sánh toàn diện ID3 vs CART & Chốt ý thi Vấn đáp](#5-so-sanh-van-dap)

---

## 1. Tổng quan về Mô hình Cây quyết định (Decision Tree) {#1-tong-quan}

### 1.1. Bản chất hình học và cấu trúc phân cấp

**Cây quyết định (Decision Tree)** là mô hình Học có giám sát (giải được cả **Phân loại** lẫn **Hồi quy**) hoạt động bằng cách phân hoạch đệ quy không gian đặc trưng thành các vùng con hình chữ nhật song song với các trục tọa độ, thông qua chuỗi phép thử điều kiện dạng `if – else`.

Cấu trúc của một cây quyết định gồm 4 thành phần:

* **Nút gốc (Root node):** Nằm trên đỉnh cây, tiếp nhận toàn bộ tập huấn luyện ban đầu $S$ và đặt câu hỏi phân tách có sức phân loại cao nhất.
* **Nút nội / Nút quyết định (Internal node):** Chứa phép kiểm tra trên một đặc trưng $A$ (ví dụ: `Outlook = ?` hoặc `Age <= 28`).
* **Nhánh (Branch):** Tương ứng với từng kết quả của phép kiểm tra, dẫn tập con dữ liệu đi xuống nút con tương ứng.
* **Nút lá (Leaf node):** Điểm dừng tận cùng, không chia nhánh nữa, chứa giá trị dự đoán cuối cùng:
  * Với **Phân loại:** Nhãn lớp chiếm đa số phiếu $\hat{c}_{\text{leaf}} = \arg\max_c n_c$ (hoặc phân phối xác suất theo tỷ lệ $n_c / n$).
  * Với **Hồi quy (lỗi bình phương):** Trung bình cộng $\bar{y}_{\text{leaf}} = \frac{1}{n}\sum_{i \in \text{leaf}} y_i$.

### 1.2. Bài toán tối ưu tham lam (Top-Down Greedy Induction)

Tìm cây quyết định tối ưu toàn cục (nhỏ nhất và chính xác nhất) là bài toán NP-hard. Do đó, cả ID3 và CART đều xây cây theo chiến lược **tham lam từ trên xuống (Top-down greedy)**: tại mỗi nút đang xét, thuật toán chọn phép chia làm **tăng độ thuần khiết cục bộ nhiều nhất**, rồi lặp lại đệ quy trên từng tập con cho tới khi thỏa điều kiện dừng.

---

## 2. Mục 4.1: Thuật toán ID3 — Entropy & Information Gain {#2-muc-41-id3}

Thuật toán **ID3** (*Iterative Dichotomiser 3*, Ross Quinlan) xây dựng cây **phân loại** trên các **thuộc tính rời rạc (hạng mục)** dựa trên Lý thuyết Thông tin của Claude Shannon.

### 2.1. Entropy $H(S)$ — Thước đo độ bất định

#### Định nghĩa toán học

Cho tập dữ liệu $S$ gồm $N$ mẫu phân bố trên $C$ lớp nhãn, trong đó lớp $k$ có $n_k$ mẫu với xác suất thực nghiệm $p_k = \frac{n_k}{N}$ ($\sum_{k=1}^C p_k = 1$). **Entropy** cơ số $b$ của $S$ được định nghĩa là:

$$
H_b(S) = -\sum_{k : p_k > 0} p_k \log_b(p_k)
$$

#### Giải phẫu từng thành phần & Tính chất

* **$-\log_b(p_k)$ (Lượng thông tin riêng / Độ bất ngờ):** Vì $0 < p_k \le 1$ nên $\log_b(p_k) \le 0$, gắn dấu trừ phía trước cho số không âm. Lớp càng hiếm ($p_k$ nhỏ) thì khi xuất hiện càng mang nhiều thông tin bất ngờ ($-\log_b p_k$ lớn); lớp chắc chắn ($p_k = 1$) có lượng tin bằng $0$.
* **Quy ước giới hạn tại $p_k = 0$:** Theo giới hạn giải tích $\lim_{p \to 0^+} p \log_b(p) = 0$, các lớp không có mẫu nào trong nút đóng góp $0$ vào tổng (tuyệt đối không bấm $\log(0)$).
* **Cận dưới và cận trên cho $C$ lớp:**
  $$
  0 \le H_b(S) \le \log_b(C)
  $$
  * $H_b(S) = 0 \iff$ nút **thuần khiết tuyệt đối** (toàn bộ mẫu thuộc đúng $1$ lớp duy nhất).
  * $H_b(S) = \log_b(C) \iff$ các lớp **phân bố đều nhau** ($p_1 = p_2 = \dots = p_C = \frac{1}{C}$).
  * *Lưu ý bẫy trắc nghiệm:* Trần cực đại $1\text{ bit}$ chỉ đúng cho bài toán **2 lớp** ($\log_2 2 = 1$). Với $4$ lớp đều nhau, Entropy cực đại là $\log_2 4 = 2\text{ bit}$.

#### Quy ước cơ số Logarit trên lớp: `bit` ($\log_2$) vs `nat` ($\ln$)

| Cơ số | Công thức | Đơn vị | Đỉnh cực đại 2 lớp ($50/50$) | Nơi sử dụng |
| :--- | :--- | :--- | :--- | :--- |
| **Cơ số $2$ ($\log_2$)** | $H_2(S) = -\sum p_k \log_2 p_k$ | **bit** | $1{,}0000\text{ bit}$ | Sách giáo khoa & Sách bài tập (BT 5.1, 5.14) |
| **Cơ số $e$ ($\ln$)** | $H_e(S) = -\sum p_k \ln p_k$ | **nat** | $\ln 2 \approx 0{,}6931\text{ nat}$ | **Slide bài giảng 4.1 trên lớp** |

**Công thức chuyển đổi:**

$$
H_2(S) = \frac{H_e(S)}{\ln 2}, \qquad H_e(S) = H_2(S) \cdot \ln 2 \qquad (\ln 2 \approx 0{,}693147)
$$

Vì hai thang đo chỉ chênh nhau một hằng số dương $\ln 2$, **thứ tự xếp hạng thuộc tính của ID3 hoàn toàn bất biến theo cơ số**, với điều kiện phải dùng **thống nhất một cơ số duy nhất** trong suốt quá trình tính toán.

#### Ví dụ tính tay Entropy

1. **Bảng thời tiết 14 ngày (Slide 4.1):** $9$ `Yes`, $5$ `No` ($p_1 = \frac{9}{14}, p_2 = \frac{5}{14}$):
   $$
   H_e(S) = -\frac{9}{14}\ln\frac{9}{14} - \frac{5}{14}\ln\frac{5}{14} \approx 0{,}2842 + 0{,}3676 = \mathbf{0{,}6518\text{ nat}}
   $$
   $$
   H_2(S) = \frac{0{,}6518}{\ln 2} \approx \mathbf{0{,}9403\text{ bit}}
   $$
2. **BT 5.1 ($70\%$ và $30\%$):** $H_2 = -0{,}7\log_2(0{,}7) - 0{,}3\log_2(0{,}3) \approx 0{,}3602 + 0{,}5211 = \mathbf{0{,}8813\text{ bit}}$.
3. **BT 5.14 ($6$ `Có`, $4$ `Không`):** $H_2 = -0{,}6\log_2(0{,}6) - 0{,}4\log_2(0{,}4) \approx 0{,}4422 + 0{,}5288 = \mathbf{0{,}9710\text{ bit}}$.

---

### 2.2. Information Gain — Tiêu chí chọn thuộc tính của ID3

Khi phân nhánh tập cha $S$ theo thuộc tính rời rạc $A$ có tập giá trị $\mathrm{Values}(A)$, mỗi giá trị $v$ tạo ra một tập con $S_v = \{x \in S : A(x) = v\}$. **Information Gain (Độ lợi thông tin)** đo mức giảm Entropy kỳ vọng sau khi biết thuộc tính $A$:

$$
\mathrm{Gain}(S, A) = H(S) - \sum_{v \in \mathrm{Values}(A)} \frac{|S_v|}{|S|} H(S_v)
$$

* **$H(S)$:** Entropy của **nút cha hiện tại** (khi đi xuống nhánh con, $S$ là tập mẫu của riêng nút con đó).
* **$\frac{|S_v|}{|S|}$:** Trọng số tỷ lệ kích thước nhánh $v$ (bắt buộc nhân trọng số để một lá nhỏ thuần không che lấp một lá lớn hỗn tạp).
* **Tính chất:** $\mathrm{Gain}(S, A) \ge 0$ luôn đúng (hệ quả bất đẳng thức Jensen cho hàm lõm). $\mathrm{Gain}(S, A) = 0$ khi phân nhánh không làm thay đổi tỷ lệ lớp ở các nút con.
* **Quy tắc chọn ID3:** Chọn thuộc tính $A^* = \arg\max_A \mathrm{Gain}(S, A)$ (tương đương chọn thuộc tính có Entropy sau chia $\sum_v \frac{|S_v|}{|S|} H(S_v)$ **nhỏ nhất**).

> **Lưu ý về BT 5.2 trong Sách bài tập:** Câu hỏi yêu cầu chọn phát biểu *SAI* về Information Gain. Cả phương án **B** (*"entropy sau khi chia trừ entropy trước khi chia"*) và phương án **C** (*"ID3 chọn thuộc tính có Gain nhỏ nhất"*) đều sai về mặt lý thuyết; sách in đáp án B, cần nắm vững cả hai điểm sai này khi vấn đáp.

#### Ví dụ tính tay Gain trên bảng thời tiết 14 ngày (Slide 4.1)

Với nút gốc $S$ ($9$ Yes, $5$ No, $H_e(S) = 0{,}6518\text{ nat}$), xét thuộc tính **`Outlook`**:

* `Sunny` ($5$ ngày: $2$ Yes, $3$ No): $H_e(\text{Sunny}) = -\frac{2}{5}\ln\frac{2}{5} - \frac{3}{5}\ln\frac{3}{5} \approx 0{,}6730\text{ nat}$.
* `Overcast` ($4$ ngày: $4$ Yes, $0$ No): Thuần $100\% \implies H_e(\text{Overcast}) = 0$.
* `Rainy` ($5$ ngày: $3$ Yes, $2$ No): $H_e(\text{Rainy}) = -\frac{3}{5}\ln\frac{3}{5} - \frac{2}{5}\ln\frac{2}{5} \approx 0{,}6730\text{ nat}$. *(Lưu ý: Slide 4.1 tr. 22 có lỗi in lặp hệ số ở nhánh Rainy, cần dùng đúng một hệ số $\frac{2}{5}$ và một hệ số $\frac{3}{5}$.)*

Tính Entropy sau chia và Information Gain:

$$
H_{\text{sau}}(\text{Outlook}) = \frac{5}{14}(0{,}6730) + \frac{4}{14}(0) + \frac{5}{14}(0{,}6730) \approx 0{,}4807\text{ nat}
$$

$$
\mathrm{Gain}_e(S, \text{Outlook}) = 0{,}6518 - 0{,}4807 = \mathbf{0{,}1711\text{ nat}} \quad (\approx \mathbf{0{,}2467\text{ bit}})
$$

---

### 2.3. Thuật toán đệ quy ID3 & Điều kiện dừng

Hàm $\mathrm{ID3}(S, \mathcal{A})$ với tập thuộc tính ứng viên $\mathcal{A}$:

1. **Dừng 1 (Nút thuần):** Nếu mọi mẫu trong $S$ cùng mang nhãn $c$ ($H(S) = 0$) $\implies$ trả về nút lá nhãn $c$.
2. **Dừng 2 (Hết thuộc tính):** Nếu $\mathcal{A} = \varnothing$ (hoặc các mẫu còn lại có cùng giá trị trên mọi thuộc tính) $\implies$ trả về nút lá mang **nhãn đa số** $\arg\max_c n_c$ trong $S$.
3. **Chọn thuộc tính tối ưu:** $A^* = \arg\max_{A \in \mathcal{A}} \mathrm{Gain}(S, A)$.
4. **Phân nhánh đệ quy:** Với mỗi giá trị $v \in \mathrm{Values}(A^*)$:
   * Tạo tập con $S_v = \{x \in S : A^*(x) = v\}$.
   * **Dừng 3 (Nhánh rỗng):** Nếu $S_v = \varnothing \implies$ tạo nút lá mang **nhãn đa số của nút cha $S$** làm dự phòng.
   * Ngược lại $\implies$ gọi đệ quy $\mathrm{ID3}(S_v, \mathcal{A} \setminus \{A^*\})$.

---

### 2.4. Giải chi tiết BT 5.21 — Dựng cây ID3 bằng tay

Cho bảng dữ liệu $N = 5$ mẫu (`3 Có`, `2 Không`):

| STT | Thời tiết | Gió | Đi du lịch |
| :---: | :---: | :---: | :---: |
| 1 | Nắng | Mạnh | Không |
| 2 | Nắng | Nhẹ | Có |
| 3 | Mưa | Mạnh | Không |
| 4 | Mưa | Nhẹ | Có |
| 5 | Âm u | Mạnh | Có |

* **Bước 1 — Entropy toàn tập (dùng $\log_2$, đơn vị bit):**
  $$
  H_2(S) = -\frac{3}{5}\log_2\frac{3}{5} - \frac{2}{5}\log_2\frac{2}{5} \approx \mathbf{0{,}9710\text{ bit}}
  $$
* **Bước 2 — Tính Gain từng thuộc tính tại nút gốc:**
  * **`Thời tiết`:** `Nắng` ($1$ Có, $1$ Không $\implies H=1$), `Mưa` ($1$ Có, $1$ Không $\implies H=1$), `Âm u` ($1$ Có, $0$ Không $\implies H=0$).
    $$
    \mathrm{Gain}_2(S, \text{Thời tiết}) = 0{,}9710 - \left(\frac{2}{5}\cdot 1 + \frac{2}{5}\cdot 1 + \frac{1}{5}\cdot 0\right) = 0{,}9710 - 0{,}8000 = \mathbf{0{,}1710\text{ bit}}
    $$
  * **`Gió`:** `Mạnh` ($1$ Có, $2$ Không $\implies H = -\frac{1}{3}\log_2\frac{1}{3} - \frac{2}{3}\log_2\frac{2}{3} \approx 0{,}9183$), `Nhẹ` ($2$ Có, $0$ Không $\implies H = 0$).
    $$
    \mathrm{Gain}_2(S, \text{Gió}) = 0{,}9710 - \left(\frac{3}{5}\cdot 0{,}9183 + \frac{2}{5}\cdot 0\right) = 0{,}9710 - 0{,}5510 = \mathbf{0{,}4200\text{ bit}}
    $$
* **Bước 3 — Chọn gốc & Chia nhánh con:**
  * Chọn **`Gió`** làm nút gốc vì $0{,}4200 > 0{,}1710$.
  * Nhánh `Gió = Nhẹ` gồm $2$ mẫu đều `Có` $\implies$ **Lá: `Có`**.
  * Nhánh `Gió = Mạnh` gồm $3$ mẫu (STT 1, 3, 5), chia tiếp theo **`Thời tiết`**: `Nắng` $\to$ **Lá: `Không`**, `Mưa` $\to$ **Lá: `Không`**, `Âm u` $\to$ **Lá: `Có`**.

---

### 2.5. Hạn chế cố hữu của ID3

1. **Thiên vị thuộc tính có nhiều mức giá trị (Bẫy cột ID):** Một cột mã định danh duy nhất cho mỗi hàng sẽ tách tập $S$ thành $N$ lá đơn mẫu có $H(S_v) = 0$, tạo ra $\mathrm{Gain} = H(S)$ cực đại giả tạo nhưng vô dụng trên dữ liệu mới. Cần loại bỏ cột ID trước khi học (thuật toán kế nhiệm C4.5 khắc phục bằng **Gain Ratio**).
2. **Không xử lý trực tiếp thuộc tính số liên tục:** ID3 nguyên bản đòi hỏi phải rời rạc hóa (chia khoảng) biến số trước khi đưa vào thuật toán.
3. **Chỉ hỗ trợ phân loại & dễ quá khớp:** Không dùng được cho bài toán hồi quy và không tích hợp sẵn cơ chế cắt tỉa.

---

## 3. Mục 4.2: Thuật toán CART — Gini Impurity & Giảm phương sai {#3-muc-42-cart}

**CART** (*Classification and Regression Trees*) thống nhất việc xây dựng cây cho cả **Phân loại** và **Hồi quy** với kỷ luật cốt lõi: **mọi phép chia đều là nhị phân** (tách tập cha $S$ thành đúng 2 tập con không rỗng: Trái $L$ và Phải $R$).

### 3.1. CART Phân loại & Chỉ số Gini Impurity

#### Công thức & Ý nghĩa xác suất

**Chỉ số Gini** đo xác suất hai nhãn chọn ngẫu nhiên độc lập theo phân phối lớp trong nút $S$ bị khác màu nhau:

$$
G(S) = 1 - \sum_{k=1}^{C} p_k^2
$$

* **Ưu điểm tính toán:** Không cần tính hàm logarit nên nhanh hơn Entropy.
* **Các mốc đặc trưng:**
  * Nút thuần $1$ lớp ($p_1 = 1$): $G(S) = 1 - 1^2 = \mathbf{0}$ (BT 5.3).
  * $2$ lớp cân bằng ($0{,}5;\ 0{,}5$): $G(S) = 1 - (0{,}25 + 0{,}25) = \mathbf{0{,}5}$.
  * $C$ lớp phân bố đều ($p_k = 1/C$): $G_{\max} = 1 - \frac{1}{C}$.

#### Tiêu chí chọn nhát cắt nhị phân

Với một nhát cắt chia nút cha $S$ ($n$ mẫu) thành nhánh Trái $L$ ($n_L$ mẫu) và nhánh Phải $R$ ($n_R$ mẫu, $n_L + n_R = n$), độ không thuần sau chia là **Gini trung bình có trọng số**:

$$
G_{\mathrm{split}}(L, R) = \frac{n_L}{n} G(L) + \frac{n_R}{n} G(R)
$$

* **Quy tắc chọn:** Duyệt mọi ứng viên chia nhị phân hợp lệ và chọn phép chia có **$G_{\mathrm{split}}$ NHỎ NHẤT** (tương đương mức giảm Gini $\Delta G = G(S) - G_{\mathrm{split}}$ lớn nhất — BT 5.17).

#### Cách tạo ứng viên chia nhị phân cho hai loại thuộc tính

* **Thuộc tính số liên tục (BT 5.9):** Sắp xếp $m$ giá trị phân biệt tăng dần $v_1 < v_2 < \dots < v_m$, duyệt $m - 1$ ngưỡng trung điểm $t_i = \frac{v_i + v_{i+1}}{2}$ với phép thử $x_j \le t_i$ (sang $L$) và $x_j > t_i$ (sang $R$).
* **Thuộc tính hạng mục $M$ giá trị (BT 5.18):** Duyệt các cách phân hoạch tập giá trị thành 2 nhóm không rỗng ($2^{M-1} - 1$ cách). Ví dụ với $\{X, Y, Z\}$, CART thử 3 cách: $\{X\}$ vs $\{Y, Z\}$; $\{Y\}$ vs $\{X, Z\}$; $\{Z\}$ vs $\{X, Y\}$.

#### Ví dụ tính tay CART Phân loại (BT 5.16)

Cho nút cha $S$ gồm $4$ mẫu: $3$ lớp `A`, $1$ lớp `B`. Thử phép chia $L = (2A, 0B)$ và $R = (1A, 1B)$:

$$
G(S) = 1 - \left(\frac{3}{4}\right)^2 - \left(\frac{1}{4}\right)^2 = 1 - \frac{9}{16} - \frac{1}{16} = \frac{6}{16} = \mathbf{0{,}375}
$$

$$
G(L) = 1 - 1^2 = 0, \qquad G(R) = 1 - 0{,}5^2 - 0{,}5^2 = 0{,}5
$$

$$
G_{\mathrm{split}} = \frac{2}{4}(0) + \frac{2}{4}(0{,}5) = \mathbf{0{,}25} \implies \Delta G = 0{,}375 - 0{,}25 = \mathbf{0{,}125}
$$

---

### 3.2. CART Hồi quy & Tiêu chí Giảm phương sai (Reduction in Variance)

#### Chứng minh dự đoán tối ưu tại nút lá là Trung bình cộng (BT 5.5, 5.19)

Xét nút lá $S$ chứa $n$ mẫu có giá trị mục tiêu số thực $y_1, \dots, y_n$. Ta cần chọn một hằng số dự đoán $a$ sao cho tổng bình phương sai số $\mathrm{SSE}(a) = \sum_{i \in S}(y_i - a)^2$ nhỏ nhất. Lấy đạo hàm theo $a$ và đặt bằng $0$:

$$
\frac{d}{da}\sum_{i \in S}(y_i - a)^2 = -2\sum_{i \in S}(y_i - a) = 0 \iff n\cdot a = \sum_{i \in S} y_i \iff a^* = \bar{y}_S = \frac{1}{n}\sum_{i \in S} y_i
$$

*(Lưu ý: Nếu dùng hàm mất mát sai số tuyệt đối MAE $\sum |y_i - a|$, dự đoán tối ưu tại lá sẽ đổi thành **trung vị — median**.)*

#### Công thức Phương sai nút & Mức giảm phương sai ($\Delta V$)

Phương sai của nút $S$ (theo quy ước chia $n$, bằng đúng $\mathrm{SSE}(S)/n$) là:

$$
V(S) = \frac{1}{n}\sum_{i \in S}(y_i - \bar{y}_S)^2
$$

Mức giảm phương sai (**Reduction in Variance**, BT 5.10, 5.20) khi chia $S$ thành $(L, R)$ là:

$$
\Delta V(L, R) = V(S) - \left(\frac{n_L}{n}V(L) + \frac{n_R}{n}V(R)\right)
$$

* **Quy tắc chọn:** Chọn nhát cắt làm **$\Delta V$ LỚN NHẤT** (tương đương cực tiểu hóa tổng bình phương sai số sau chia $\mathrm{SSE}(L) + \mathrm{SSE}(R) = n_L V(L) + n_R V(R)$).

#### Ví dụ tính tay CART Hồi quy

Cho nút cha $S$ gồm $n = 4$ mẫu có đích $y = (1,\ 3,\ 9,\ 11)$:

* Nút cha: $\bar{y}_S = 6 \implies V(S) = \frac{(1-6)^2 + (3-6)^2 + (9-6)^2 + (11-6)^2}{4} = \frac{25+9+9+25}{4} = \mathbf{17}$.
* Tách ở giữa thành $L = (1, 3)$ và $R = (9, 11)$:
  * Nhánh $L$: $\bar{y}_L = 2 \implies V(L) = \frac{(1-2)^2 + (3-2)^2}{2} = 1$.
  * Nhánh $R$: $\bar{y}_R = 10 \implies V(R) = \frac{(9-10)^2 + (11-10)^2}{2} = 1$.
  * Mức giảm phương sai:
    $$
    \Delta V = 17 - \left(\frac{2}{4}\cdot 1 + \frac{2}{4}\cdot 1\right) = 17 - 1 = \mathbf{16} \quad (\text{tối ưu nhất!})
    $$

#### Nhược điểm cố hữu: Không có khả năng ngoại suy (BT 5.6)

Do mỗi lá của cây hồi quy chỉ trả về trung bình cộng $\bar{y}_{\text{leaf}}$ của các mẫu huấn luyện rơi vào lá đó, hàm dự đoán của cây hồi quy là một **hàm bậc thang hằng từng vùng (piecewise constant)**. Mọi giá trị dự báo đều bị chặn cứng trong đoạn $[\min(y_{\text{train}}),\ \max(y_{\text{train}})]$, nên cây quyết định **ngoại suy rất kém** khi dữ liệu mới vượt ra ngoài phạm vi đã quan sát lúc huấn luyện.

---

## 4. Kiểm soát độ phức tạp & Cắt tỉa cây (Pruning) {#4-cat-tia-cay}

Cây mọc tự do không giới hạn rất dễ học thuộc lòng cả nhiễu (**Overfitting** — BT 5.4, 5.23, 5.24). Để cải thiện tổng quát hóa, ta áp dụng **Cắt tỉa (Pruning)**:

### 4.1. Tiền cắt tỉa (Pre-pruning)

Dừng sớm quá trình phát triển cây ngay trong lúc huấn luyện thông qua các siêu tham số:

* `max_depth`: Khóa chiều sâu tối đa của cây.
* `min_samples_split`: Số mẫu tối thiểu tại một nút để được phép chia tiếp.
* `min_samples_leaf`: Số mẫu tối thiểu bắt buộc phải có trong mỗi nút lá.
* `min_impurity_decrease`: Ngưỡng giảm Entropy / Gini / Phương sai tối thiểu để chấp nhận chia.

### 4.2. Hậu cắt tỉa (Post-pruning — Cost-Complexity Pruning)

Cho cây mọc đầy đủ trước, sau đó cắt tỉa ngược từ dưới lên bằng cách cực tiểu hóa hàm chi phí – độ phức tạp:

$$
R_\alpha(T) = R(T) + \alpha \cdot |\mathrm{leaves}(T)|
$$

* $R(T)$: Lỗi của cây $T$.
* $|\mathrm{leaves}(T)|$: Tổng số nút lá của cây $T$.
* $\alpha \ge 0$ (`ccp_alpha`): Hệ số phạt cho mỗi nút lá ($\alpha$ càng lớn, cây càng bị cắt gọn).

**Ví dụ tính tay:** Gộp nhánh con về $1$ lá có lỗi $R(\text{gộp}) = 0{,}20$; giữ nhánh con $3$ lá (tăng thêm $+2$ lá) có lỗi $R(\text{tách}) = 0{,}18$. Với $\alpha = 0{,}02$:
* Lợi ích giảm lỗi: $0{,}20 - 0{,}18 = 0{,}02$.
* Chi phí phạt thêm $2$ lá: $2 \times 0{,}02 = 0{,}04$.
* Vì $0{,}02 < 0{,}04 \implies$ **Cắt bỏ nhánh con, gộp lại thành $1$ lá** để chống quá khớp.

*(Mọi siêu tham số cắt tỉa `max_depth`, `min_samples_leaf`, $\alpha$ phải được chọn trên tập **Validation / K-Fold CV**, tuyệt đối không chọn trên tập Train.)*

---

## 5. Bảng so sánh toàn diện ID3 vs CART & Chốt ý thi Vấn đáp {#5-so-sanh-van-dap}

### 5.1. Bảng đối chiếu ID3 và CART

| Tiêu chí | Thuật toán ID3 (Mục 4.1) | Thuật toán CART (Mục 4.2) |
| :--- | :--- | :--- |
| **Số nhánh mỗi nút** | Đa nhánh (theo số giá trị rời rạc) | **Luôn nhị phân** (đúng $2$ nhánh $L, R$) |
| **Tiêu chí phân loại** | **Information Gain lớn nhất** (Entropy) | **Gini có trọng số nhỏ nhất** ($G_{\mathrm{split}}$) |
| **Bài toán hồi quy** | Không hỗ trợ trực tiếp | **Có** — **Reduction in Variance lớn nhất** |
| **Thuộc tính số liên tục** | Phải rời rạc hóa trước khi học | Sắp xếp và duyệt $m - 1$ ngưỡng $x_j \le t$ |
| **Thuộc tính hạng mục** | Tách mỗi giá trị thành $1$ nhánh | Duyệt các cách gom thành $2$ tập con |
| **Chuẩn hóa thang đo** | **Không cần** | **Không cần** |
| **Nhược điểm chính** | Thiên vị cột nhiều mức (cột ID); không làm số liên tục | Dễ quá khớp nếu không cắt tỉa; kém ngoại suy; phương sai cao |

### 5.2. Chốt ý nhanh cho thi Vấn đáp (30 giây)

1. **ID3:** Chọn thuộc tính cực đại hóa $\mathrm{Gain}(S, A) = H(S) - \sum_v \frac{|S_v|}{|S|}H(S_v)$. Đổi cơ số $\ln$ (nat) và $\log_2$ (bit) chỉ nhân chia $\ln 2$ nên không đổi kết quả chọn thuộc tính. Nhược điểm là thiên vị cột có nhiều giá trị (cần xóa cột ID) và không xử lý trực tiếp biến số liên tục.
2. **CART:** Luôn dựng cây nhị phân hai nhánh. Bài phân loại tối thiểu hóa Gini trung bình trọng số $G_{\mathrm{split}}$ với $G(S) = 1 - \sum p_k^2$; bài hồi quy tối đa hóa mức giảm phương sai $\Delta V$ (tương đương tối thiểu tổng SSE) và dự đoán tại lá bằng trung bình cộng nên không ngoại suy vượt khoảng tập train được.
3. **Cắt tỉa & Đặc tính:** Dùng tiền cắt tỉa (`max_depth`, `min_samples_leaf`) hoặc hậu cắt tỉa ($R(T) + \alpha|\mathrm{leaves}(T)|$) chọn qua Validation để chống quá khớp. Cây quyết định không cần chuẩn hóa thang đo đặc trưng.