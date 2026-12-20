# Cẩm nang Lý thuyết Siêu Chi tiết Mục 5.2: Máy Vector Hỗ trợ (SVM — Support Vector Machine)

> **Cách xem đẹp nhất trong VS Code:** Mở tệp và nhấn `Ctrl + Shift + V` (Windows/Linux) hoặc `Cmd + Shift + V` (macOS) để bật **Markdown Preview**.
>
> **Phạm vi:** Toàn bộ **Mục 5.2 (Slide Chapter 5.2-SVM-sv)** và phần SVM trong **Chương 6 Sách Bài tập Học máy v6** (Lý thuyết chuyên sâu Lề cứng – Lề mềm – Đối ngẫu – Kernel Trick + 10 câu trắc nghiệm **BT 6.6–6.10, 6.16–6.20** + **Bài tập tính tay Bài 3, Bài 5** & **Thực hành Bài 4**).

---

## Mục lục

1. [Trực giác mở đầu: Tại sao Perceptron và Logistic chưa đủ? Ý tưởng "Đại lộ rộng nhất"](#1-truc-giac)
2. [SVM Lề cứng (Hard-margin SVM): Hình học khoảng cách & Chuẩn hóa biên $\pm 1$](#2-hard-margin)
3. [SVM Lề mềm (Soft-margin SVM): Biến bù $\xi_i$, 4 vùng giá trị & Tham số $C$](#3-soft-margin)
4. [Bài toán Đối ngẫu (Dual Problem) & Bí mật của Support Vectors ($\alpha_i$)](#4-dual-sv)
5. [Kernel Trick (Thủ thuật nhân): Nhấc dữ liệu lên cao chiều để cắt phẳng](#5-kernel-trick)
6. [Giải chi tiết Bài tập tính tay (Sách Ch.6 · Bài 3 & Bài 5) và Ý chính Bài 4](#6-bai-tap)
7. [Giải phẫu 10 câu Trắc nghiệm SVM (BT 6.6–6.10, 6.16–6.20)](#7-trac-nghiem)
8. [Câu hỏi xoáy thi Vấn đáp & Bảng công thức chốt nhanh](#8-van-dap)

---

## 1. Trực giác mở đầu: Tại sao Perceptron và Logistic chưa đủ? {#1-truc-giac}

Hãy tưởng tượng bạn có hai đám điểm trên mặt phẳng 2D: đám điểm **Xanh** mang nhãn $y = +1$ và đám điểm **Đỏ** mang nhãn $y = -1$, nằm tách biệt nhau rõ ràng.

Nếu bạn dùng thuật toán **Perceptron (PLA)** ở Chương 3, thuật toán chỉ cần tìm Vra **một đường thẳng bất kỳ** tách được Xanh ở một bên, Đỏ ở bên kia là nó dừng ngay lập tức. Vấn đề nằm ở chỗ: **có vô số đường thẳng khác nhau** cùng đạt $100\%$ độ chính xác trên tập huấn luyện!

* Có những đường thẳng nằm **sát rạt ngay mép đám Đỏ** (chỉ cách đám Đỏ đúng $1\text{ mm}$). Trên tập Train nó vẫn đúng $100\%$, nhưng khi ra thực tế gặp một điểm Đỏ mới hơi lệch sang phải $2\text{ mm}$ do nhiễu đo đạc $\implies$ **đoán trật ngay lập tức!**
* Ngược lại, có một đường thẳng nằm **chính giữa khoảng trống**, cách đều và cách xa nhất có thể đối với cả đám Xanh lẫn đám Đỏ. Đường thẳng này có "vùng đệm an toàn" cực lớn nên dù mẫu mới có dao động nhẹ do nhiễu, nó vẫn phân loại đúng!

> **Triết lý cốt lõi của SVM (Support Vector Machine):** Đừng chỉ vạch một lằn ranh mỏng manh tách hai lớp — hãy **mở một con đường đại lộ rộng tối đa** luồn vào khe giữa hai lớp, sao cho không có điểm nào lọt vào lòng đường, và chọn **tim đường chính giữa đại lộ** làm mặt phẳng quyết định!

Khoảng trống an toàn giữa tim đường và các điểm gần nhất của hai lớp được gọi là **Lề (Margin)**. SVM chính là thuật toán tìm siêu phẳng **cực đại hóa lề (Maximum Margin Classifier)**.

---

## 2. SVM Lề cứng (Hard-margin SVM): Hình học khoảng cách & Chuẩn hóa biên $\pm 1$ {#2-hard-margin}

### 2.1. Ôn lại hình học: Khoảng cách từ 1 điểm tới 1 siêu phẳng

Trong không gian $d$ chiều, một siêu phẳng $H$ (đường thẳng ở 2D, mặt phẳng ở 3D) có phương trình:

$$H:\quad w^T x + b = 0$$

* Vector $w = [w_1, \dots, w_d]^T$ là **vector pháp tuyến** (vuông góc với mặt phẳng $H$), quyết định **hướng nghiêng** của mặt phẳng.
* Hệ số $b$ quyết định **vị trí dịch chuyển** của mặt phẳng so với gốc tọa độ.
* Quy ước nhãn trong SVM luôn là **$y_i \in \{-1, +1\}$** (giống Perceptron, khác với $\{0, 1\}$ của Logistic Regression!).

Khoảng cách vuông góc (khoảng cách hình học thực sự) từ một điểm $x$ bất kỳ tới siêu phẳng $H$ là:

$$d(x, H) = \frac{|w^T x + b|}{\|w\|_2} \qquad \text{với } \|w\|_2 = \sqrt{w_1^2 + w_2^2 + \dots + w_d^2}$$

> **Cảnh giác bẫy tính toán cực hay gặp:** Ở mẫu số $\|w\|_2$, ta **CHỈ bình phương các hệ số $w_1, \dots, w_d$ của đặc trưng**, **TUYỆT ĐỐI KHÔNG** nhét hệ số chặn $b$ vào trong căn! Ví dụ với đường thẳng $3x_1 + 4x_2 - 10 = 0$, ta có $w = (3, 4)^T \implies \|w\|_2 = \sqrt{3^2 + 4^2} = 5$ (không tính $-10$ vào $\|w\|_2$).

### 2.2. Cạm bẫy phóng đại tỉ lệ & Quy ước chuẩn hóa hai "vỉa hè" $\pm 1$

Có một rắc rối đại số tinh tế: phương trình $x_1 - 2 = 0$ và phương trình $100x_1 - 200 = 0$ vẽ ra **cùng một đường thẳng duy nhất** ($x_1 = 2$). Nếu bạn không cố định tỉ lệ của $(w, b)$, bạn có thể nhân cả $w$ và $b$ với $100$ mà mặt phẳng hình học không hề thay đổi!

Để khóa chặt tỉ lệ duy nhất, SVM đặt ra một **quy ước chuẩn hóa thông minh**: nhân chia $(w, b)$ với một hằng số dương sao cho những điểm dữ liệu **gần tim đường nhất** (nằm đè lên hai mép vỉa hè của đại lộ) có giá trị đại số đúng bằng **$+1$** (ở phía lớp $+1$) và **$-1$** (ở phía lớp $-1$).

Khi đó, đại lộ SVM được tạo thành bởi **3 siêu phẳng song song nhau**:
1. **Vỉa hè Dương (+1):** $w^T x + b = +1$ (siêu phẳng đỡ phía lớp $+1$).
2. **Tim đường quyết định (0):** $w^T x + b = 0$ (mặt phân cách chính giữa: mẫu mới cho $w^T x + b > 0$ gán $+1$, âm gán $-1$).
3. **Vỉa hè Âm (−1):** $w^T x + b = -1$ (siêu phẳng đỡ phía lớp $-1$).

**Điều kiện "Cấm lấn lòng đường" (Hard-margin):**
* Mọi mẫu lớp $+1$ phải đứng từ vỉa hè Dương trở ra: $w^T x_i + b \ge +1$.
* Mọi mẫu lớp $-1$ phải đứng từ vỉa hè Âm trở ra: $w^T x_i + b \le -1$.
* Nhờ nhãn $y_i \in \{-1, +1\}$, ta gộp gọn cả hai điều kiện thành **1 bất đẳng thức duy nhất**:
  $$y_i (w^T x_i + b) \ge 1 \qquad \forall i = 1, \dots, N$$

### 2.3. Tại sao cực đại hóa lề lại biến thành cực tiểu hóa $\frac{1}{2}\|w\|_2^2$? (BT 6.6, 6.16)

Lấy một điểm $x^+$ nằm đúng trên vỉa hè Dương ($w^T x^+ + b = +1$). Khoảng cách hình học từ nó tới tim đường $H$ là:

$$\text{Lề một phía} = \frac{|w^T x^+ + b|}{\|w\|_2} = \frac{|+1|}{\|w\|_2} = \frac{1}{\|w\|_2}$$

Tương tự, khoảng cách từ vỉa hè Âm tới tim đường cũng là $\frac{1}{\|w\|_2}$. Do đó, **bề rộng toàn bộ lòng đại lộ** (khoảng cách giữa hai siêu phẳng đỡ $\pm 1$) là:

$$\text{Toàn bộ dải lề (Margin)} = \frac{1}{\|w\|_2} + \frac{1}{\|w\|_2} = \frac{2}{\|w\|_2}$$

> **Lưu ý cực quan trọng về quy ước chữ "Margin" khi thi:**
> * **Slide 5.2** có chỗ gọi khoảng cách *một phía* $\frac{1}{\|w\|_2}$ là margin.
> * **Sách bài tập (BT 6.6)** gọi *toàn bộ bề rộng dải lề* **$\frac{2}{\|w\|_2}$** là margin (đáp án BT 6.6 là **C**).
> * Khi thi vấn đáp, bạn nên nói rõ cả hai: *"Khoảng cách mỗi bên là $1/\|w\|_2$, toàn bộ bề rộng dải lề giữa hai mặt đỡ là $2/\|w\|_2$"*.

Muốn đại lộ $\frac{2}{\|w\|_2}$ **lớn nhất**, ta chỉ cần làm mẫu số $\|w\|_2$ **nhỏ nhất**. Để hàm mục tiêu trơn, khả vi và có dạng quy hoạch bậc hai lồi (không dính dấu căn bậc hai), ta bình phương lên và nhân thêm $\frac{1}{2}$ (không làm đổi nghiệm!):

$$\min_{w, b} \ \frac{1}{2}\|w\|_2^2 \qquad \text{sao cho } y_i(w^T x_i + b) \ge 1 \quad \forall i = 1, \dots, N$$

* **Ưu điểm toán học:** Đây là **bài toán tối ưu lồi bậc hai (Convex Quadratic Programming)** với ràng buộc tuyến tính $\implies$ nếu có nghiệm thì vector $w^*$ là **duy nhất toàn cục**, không bao giờ bị kẹt cực tiểu địa phương!
* **Điều kiện sống còn của Hard-margin SVM:** Dữ liệu huấn luyện **bắt buộc phải phân tách tuyến tính được hoàn toàn**. Chỉ cần dính $1$ điểm nhiễu lấn sang bên kia đường là tập ràng buộc mâu thuẫn, bài toán Hard-margin **vô nghiệm**!

---

## 3. SVM Lề mềm (Soft-margin SVM): Biến bù $\xi_i$, 4 vùng giá trị & Tham số $C$ {#3-soft-margin}

### 3.1. Tại sao ngoài đời thực phải dùng Lề mềm?

Dữ liệu thực tế hiếm khi sạch bóng hoàn hảo như trong sách giáo khoa:
1. Hai lớp thường có vùng **chồng lấn tự nhiên** (ví dụ bệnh nhân ở ranh giới giữa có bệnh và không bệnh) $\implies$ Hard-margin báo vô nghiệm ngay lập tức.
2. Ngay cả khi cố tách được, chỉ cần $1$ điểm ngoại lai (outlier — ví dụ gán nhầm nhãn) đứng sát biên đối phương sẽ ép Hard-margin phải **bóp nghẹt đại lộ mỏng dính** và xoay nghiêng đường biên điên loạn để né riêng 1 điểm nhiễu đó $\implies$ gây **Overfitting** nặng trên tập Test!

**Giải pháp của Soft-margin SVM:** Thay vì cấm tiệt không cho ai bước vào lòng đường, ta **cho phép một số điểm được vi phạm lề** bằng cách cấp cho mỗi mẫu $i$ một **"giấy phép đóng phạt"** gọi là **biến bù (slack variable)** $\xi_i \ge 0$ (đọc là *xi*):

$$y_i(w^T x_i + b) \ge 1 - \xi_i, \qquad \xi_i \ge 0$$

Và ta cộng tổng tiền phạt $C \sum_{i=1}^N \xi_i$ vào hàm mục tiêu:

$$\min_{w, b, \xi} \ \frac{1}{2}\|w\|_2^2 + C \sum_{i=1}^{N} \xi_i \qquad \text{sao cho } y_i(w^T x_i + b) \ge 1 - \xi_i,\ \xi_i \ge 0$$

### 3.2. Bản đồ 4 vùng giá trị của biến bù $\xi_i$ (Cực hay hỏi trắc nghiệm & vấn đáp!)

Tại nghiệm tối ưu, để tiết kiệm tiền phạt nhất, mỗi biến bù $\xi_i$ luôn nhận giá trị nhỏ nhất có thể — chính là **hàm mất mát bản lề (Hinge Loss)**:

$$\xi_i = \max\big(0,\ 1 - y_i f(x_i)\big) \qquad \text{với } f(x_i) = w^T x_i + b$$

Hãy nhìn kỹ 4 vị trí của một điểm dữ liệu trên đại lộ SVM:

| Giá trị $\xi_i$ | Giá trị $y_i f(x_i)$ | Vị trí hình học trên đại lộ | Phân loại Đúng hay Sai? |
| :--- | :--- | :--- | :--- |
| **$\xi_i = 0$** | $y_i f(x_i) \ge 1$ | Nằm an toàn ngoài vỉa hè hoặc đứng đúng trên vỉa hè lớp mình | **ĐÚNG lớp** & Không vi phạm lề |
| **$0 < \xi_i < 1$** | $0 < y_i f(x_i) < 1$ | Đã bước chân vào **trong lòng đường** (vi phạm lề) nhưng chưa vượt qua tim đường | **VẪN ĐÚNG LỚP!** *(Bẫy thi kinh điển!)* |
| **$\xi_i = 1$** | $y_i f(x_i) = 0$ | Đứng đè ngay **chính giữa tim đường** quyết định $f(x_i) = 0$ | Nằm ngay trên biên phân ranh |
| **$\xi_i > 1$** | $y_i f(x_i) < 0$ | Đã nhảy vọt qua tim đường sang lãnh thổ đối phương | **PHÂN LOẠI SAI LỚP!** (BT 6.19) |

> **Khẩu quyết chống bẫy:**
> * **Vi phạm lề** $\iff \xi_i > 0$.
> * **Phân loại sai lớp** $\iff \xi_i > 1$ (đừng bao giờ đánh đồng $\xi_i > 0$ với phân loại sai!).

### 3.3. Vai trò của siêu tham số $C > 0$ (BT 6.8, 6.18)

$C$ là **đơn giá tiền phạt** cho mỗi đơn vị vi phạm lề $\xi_i$, đóng vai trò nút vặn **đánh đổi giữa hai mục tiêu đối nghịch**: mở đại lộ thật rộng ($\min \frac{1}{2}\|w\|^2$) vs phạt gắt các điểm vi phạm ($\min \sum \xi_i$):

* **Khi $C$ RẤT LỚN (ví dụ $C = 1000$):** Tiền phạt đắt cắt cổ $\implies$ máy cố sống cố chết ép các $\xi_i \to 0$ (hạn chế tối đa điểm vi phạm trên tập Train) $\implies$ **Margin co hẹp lại**, biên quyết định rất nhạy với nhiễu (tiến gần về Hard-margin $\implies$ dễ **Overfitting**).
* **Khi $C$ NHỎ (ví dụ $C = 0{,}01$):** Tiền phạt rẻ $\implies$ máy chấp nhận cho vài điểm nhiễu vi phạm lề để ưu tiên giữ **Margin thật rộng thoáng** (nếu $C$ quá nhỏ sẽ gây **Underfitting**).

> **Chú ý tránh nhầm lẫn:**
> * $C$ là tham số **điều chuẩn (regularization)** nằm trong hàm mục tiêu, hoàn toàn **KHÔNG phải** tốc độ học (learning rate $\eta$)!
> * Chiều tác động của $C$ **ngược chiều** với $\lambda$ trong Ridge/LASSO: ở Ridge, $\lambda$ lớn = điều chuẩn mạnh; ở SVM, **$C$ nhỏ = điều chuẩn mạnh (lề rộng)**, còn **$C$ lớn = ít điều chuẩn (lề hẹp)**!

---

## 4. Bài toán Đối ngẫu (Dual Problem) & Bí mật của Support Vectors ($\alpha_i$) {#4-dual-sv}

### 4.1. Tại sao phải lật bài toán sang dạng Đối ngẫu?

Bài toán tối ưu ta viết ở trên gọi là **Bài toán Gốc (Primal problem)** — đi tìm $d$ tọa độ của vector $w$ (cộng bias $b$). Bằng kỹ thuật **nhân tử Lagrange** trong tối ưu lồi, ta gắn cho mỗi ràng buộc của mẫu dữ liệu thứ $i$ một trọng số không âm **$\alpha_i \ge 0$** ($i = 1, \dots, N$) và biến đổi thành **Bài toán Đối ngẫu (Dual problem)**:

$$\max_{\alpha_1, \dots, \alpha_N} \ \sum_{i=1}^{N} \alpha_i - \frac{1}{2}\sum_{i=1}^{N}\sum_{j=1}^{N} \alpha_i \alpha_j y_i y_j (x_i^T x_j)$$

$$\text{sao cho } \quad 0 \le \alpha_i \le C \quad (\forall i = 1, \dots, N) \qquad \text{và} \qquad \sum_{i=1}^{N} \alpha_i y_i = 0$$

*(Với Hard-margin thì không có trần $C$, chỉ cần $\alpha_i \ge 0$).*

**Điểm cần nhớ cho trắc nghiệm (BT 6.9):**
* Bài toán Gốc có $d$ biến $w_j$ (theo số chiều đặc trưng).
* Bài toán Đối ngẫu có đúng **$N$ biến $\alpha_1, \dots, \alpha_N$** (bằng **số mẫu huấn luyện $N$**, vì mỗi mẫu có đúng 1 ràng buộc!).

### 4.2. Support Vectors là gì? Trực giác "những chiếc cọc chống lều" (BT 6.7, 6.17)

Từ điều kiện đạo hàm Lagrange theo $w$ bằng $0$, ta rút ra một đẳng thức tuyệt đẹp:

$$w = \sum_{i=1}^{N} \alpha_i y_i x_i \qquad \Longrightarrow \qquad f(x) = w^T x + b = \sum_{i=1}^{N} \alpha_i y_i (x_i^T x) + b$$

Nhờ điều kiện bù trừ KKT (*Complementary Slackness*), giá trị của $\alpha_i$ phân chia toàn bộ $N$ mẫu huấn luyện thành **3 nhóm rạch ròi**:

1. **Nhóm đông đảo nhất — $\alpha_i = 0$ (Nằm an toàn ngoài vỉa hè):**
   * Những mẫu có $y_i f(x_i) > 1$ (đứng thoải mái phía sau vỉa hè) đều giải ra **$\alpha_i = 0$ tròn trĩnh** (BT 6.17).
   * Vì $\alpha_i = 0$, chúng bị nhân $0$ biến mất hoàn toàn khỏi công thức $w = \sum \alpha_i y_i x_i$! Nghĩa là **dù bạn di chuyển hay xóa bỏ hàng nghìn điểm ở xa ngoài lề, mặt phẳng quyết định SVM cũng không nhúc nhích một milimét!**
2. **Nhóm neo biên — $0 < \alpha_i < C$ (Đứng chuẩn trên hai vỉa hè đỡ $\pm 1$):**
   * Thỏa mãn $y_i f(x_i) = 1$ ($\xi_i = 0$). Chúng đóng vai trò như những chiếc cọc căng giữ hai mép đại lộ, đồng thời dùng để tính trực tiếp hệ số chặn $b = y_i - w^T x_i$.
3. **Nhóm chạm trần — $\alpha_i = C$ (Vi phạm lề trong Soft-margin):**
   * Thỏa mãn $y_i f(x_i) \le 1$ ($\xi_i \ge 0$): gồm các điểm nằm trong lòng đường hoặc bị phân loại sai lớp.

> **Định nghĩa chuẩn xác nhất của Support Vectors (BT 6.7):** Là những mẫu huấn luyện có hệ số đối ngẫu **$\alpha_i > 0$**. Chỉ một nhúm rất nhỏ các Support Vectors này quyết định toàn bộ siêu phẳng phân cách (tính thưa theo mẫu)!

*(Lưu ý tinh tế cho Bài 5: Đừng nhầm lẫn 3 khái niệm: (1) Điểm trên mặt quyết định $f(x)=0$, (2) Điểm trên mặt đỡ $y f(x)=1$, và (3) Support Vector $\alpha_i > 0$. Trong trường hợp suy biến khi có nhiều điểm thẳng hàng dư thừa trên cùng một mặt đỡ, một điểm đứng trên mặt đỡ vẫn có thể nhận $\alpha_i = 0$!)*

---

## 5. Kernel Trick (Thủ thuật nhân): Nhấc dữ liệu lên cao chiều để cắt phẳng {#5-kernel-trick}

### 5.1. Trực giác "Bia bắn cung" từ 2D nhấc lên 3D

Ngoài đời thực, rất nhiều bài toán **không thể cắt bằng đường thẳng** trên mặt phẳng 2D. Hãy tưởng tượng một tấm bia bắn cung:
* Ở hồng tâm (gần gốc tọa độ) là một cụm chấm **Đỏ** ($x_1^2 + x_2^2 < 1$).
* Bao bọc thành vòng tròn bên ngoài là đám chấm **Xanh** ($x_1^2 + x_2^2 > 2$).

Trên mặt bàn phẳng 2D, không có cây thước thẳng nào tách riêng được Đỏ với Xanh! Nhưng hãy thử một phép biến đổi tọa độ $\phi(x)$: giữ nguyên $(x_1, x_2)$ và **thêm chiều cao thứ 3** là $x_3 = x_1^2 + x_2^2$:
* Đám chấm Đỏ gần tâm có $x_3$ nhỏ $\implies$ nằm thấp dưới đáy chảo.
* Vòng chấm Xanh xa tâm có $x_3$ lớn $\implies$ bị **nhấc bổng vọt lên cao**!
* Lúc này trong không gian 3D, bạn chỉ cần đưa một **tấm bìa PHẲNG** cắt ngang độ cao $x_3 = 1{,}5$ là tách sạch Đỏ bên dưới, Xanh bên trên! Chiếu vết cắt phẳng đó xuống lại mặt bàn 2D, nó hiện ra thành một **đường biên hình tròn** tuyệt đẹp!

### 5.2. Tại sao cần "Thủ thuật đi đường tắt" (Kernel Trick)? (BT 6.10, 6.20)

Ý tưởng ánh xạ $\phi(x)$ lên không gian nhiều chiều rất mạnh, nhưng gặp một rào cản khổng lồ về tính toán: nếu dữ liệu gốc có $100$ cột mà bạn mở rộng thành mọi tích đa thức bậc $5$, số chiều của $\phi(x)$ vọt lên hàng trăm triệu chiều — thậm chí với ánh xạ Gaussian, số chiều là **vô hạn chiều**, không máy tính nào lưu nổi vector $\phi(x)$!

**Phép màu từ Bài toán Đối ngẫu:** Hãy nhìn lại công thức Đối ngẫu và công thức dự đoán ở Mục 4:
$$f(x) = \sum_{i=1}^{N} \alpha_i y_i \big(\phi(x_i)^T \phi(x)\big) + b$$
Toàn bộ thuật toán SVM **KHÔNG BAO GIỜ cần biết từng tọa độ của vector $\phi(x)$**, nó chỉ cần duy nhất **1 con số là tích vô hướng $\langle \phi(x_i), \phi(x) \rangle$** giữa hai điểm!

**Kernel Trick (Thủ thuật nhân)** thay tích vô hướng đắt đỏ đó bằng một **hàm nhân $K(x, z)$** tính trực tiếp từ hai vector gốc $x, z$ ở không gian đầu vào mà vẫn trả về **đúng kết quả tích vô hướng trong không gian cao chiều kia**:

$$K(x, z) = \langle \phi(x), \phi(z) \rangle \qquad \Longrightarrow \qquad f(x) = \sum_{i : \alpha_i > 0} \alpha_i y_i K(x_i, x) + b$$

* **Ví dụ chứng minh Kernel Đa thức bậc 2:** Với $x = (x_1, x_2)$ và $z = (z_1, z_2)$, xét hàm cực gọn $K(x, z) = (x^T z)^2$:
  $$(x_1 z_1 + x_2 z_2)^2 = x_1^2 z_1^2 + 2 x_1 x_2 z_1 z_2 + x_2^2 z_2^2 = \underbrace{(x_1^2,\ \sqrt{2}x_1 x_2,\ x_2^2)}_{\phi(x)} \cdot \underbrace{(z_1^2,\ \sqrt{2}z_1 z_2,\ z_2^2)^T}_{\phi(z)}$$
  Chỉ cần bấm đúng 1 tích vô hướng ở 2D rồi bình phương lên, ta đã ngầm tính xong tích vô hướng ở không gian 3D mà **chẳng cần tạo ra vector $\phi(x)$ tường minh**! (Đó là lý do BT 6.10 chọn **Sai** và BT 6.20 chọn **C**!).

### 5.3. Các hàm Kernel phổ biến & Vai trò của $\gamma$ trong nhân RBF

| Tên Kernel | Công thức $K(x, z)$ | Bản chất & Khi nào dùng |
| :--- | :--- | :--- |
| **Linear (Tuyến tính)** | $x^T z$ | Giữ nguyên không gian gốc (biên phẳng). Rất mạnh và nhanh cho dữ liệu vốn đã siêu nhiều chiều (như văn bản). |
| **Polynomial (Đa thức)** | $(x^T z + c)^d$ | Tạo đường biên cong đa thức bậc $d$. |
| **RBF / Gaussian** | $\exp\big(-\gamma \|x - z\|_2^2\big)$ | Phổ biến nhất cho biên phi tuyến! Tương ứng không gian **vô hạn chiều**. Đo độ giống nhau giảm từ $1$ (khi $x = z$) về $0^+$ (khi $x$ xa $z$). |

**Hiểu sâu siêu tham số $\gamma > 0$ của nhân RBF:**
* **$\gamma$ quá LỚN:** Hàm mũ $e^{-\gamma\|x-z\|^2}$ tụt về $0$ cực nhanh $\implies$ mỗi Support Vector chỉ ảnh hưởng một "ốc đảo" bé xíu ngay sát quanh nó $\implies$ đường biên uốn lượn gồ ghề, **dễ bị Overfitting**!
* **$\gamma$ quá NHỎ:** Vùng phủ sóng trải rộng mênh mông $\implies$ đường biên quá phẳng mượt, **dễ bị Underfitting**.
* **Kỷ luật bắt buộc:** Vì nhân RBF dùng bình phương khoảng cách $\|x - z\|_2^2$, ta **bắt buộc phải chuẩn hóa thang đo đặc trưng (`StandardScaler` fit trên tập Train)** trước khi chạy SVM RBF, và dò đồng thời cặp $(C, \gamma)$ bằng Validation / K-Fold CV!

---

## 6. Giải chi tiết Bài tập tính tay (Sách Ch.6 · Bài 3 & Bài 5) và Ý chính Bài 4 {#6-bai-tap}

### Bài 3 (Tính toán Hard-margin SVM bằng hình học)

> **Đề bài:** Cho tập dữ liệu 2D: lớp $+1$ gồm $(0, 0)$ và $(1, 0)$; lớp $-1$ gồm $(2, 1)$ và $(3, 1)$. Bằng trực giác hình học, hãy xác định siêu phẳng phân cách tối ưu (hard-margin). Tính $w, b$, chỉ ra support vectors và margin tương ứng.

* **Bước 1 — Tìm cặp điểm gần nhau nhất giữa hai lớp:**
  * Lớp $+1$ nằm trên đoạn thẳng ngang từ $(0,0)$ đến $(1,0)$. Lớp $-1$ nằm trên đoạn thẳng ngang từ $(2,1)$ đến $(3,1)$.
  * Cặp điểm gần nhau nhất giữa hai lớp là **$P = (1, 0)$** (lớp $+1$) và **$Q = (2, 1)$** (lớp $-1$).
  * Khoảng cách giữa chúng là $\|P - Q\|_2 = \sqrt{(1-2)^2 + (0-1)^2} = \sqrt{2}$.
  * Trung điểm của đoạn $PQ$ là **$M = \left(\frac{1+2}{2},\ \frac{0+1}{2}\right) = (1{,}5;\ 0{,}5)$**.
* **Bước 2 — Lập phương trình siêu phẳng tối ưu (đường trung trực của $PQ$):**
  * Vector hướng từ lớp $-1$ ($Q$) sang lớp $+1$ ($P$) là $\vec{QP} = P - Q = (-1, -1)^T$.
  * Đường phân cách vuông góc với $\vec{QP}$ nên chọn pháp tuyến cùng hướng: $w = (-k, -k)^T$ (với $k > 0$).
  * Đi qua trung điểm $M(1{,}5;\ 0{,}5)$ nên: $-k(1{,}5) - k(0{,}5) + b = 0 \implies b = 2k$.
* **Bước 3 — Chuẩn hóa hai vỉa hè về $\pm 1$ để chốt hệ số $k$:**
  * Tại $P(1, 0)$ (lớp $+1$), ta ép $w^T P + b = +1$:
    $$-k(1) - k(0) + 2k = 1 \implies k = 1$$
  * Vậy bộ tham số tối ưu chuẩn hóa là: **$w = (-1, -1)^T$, $b = 2$**.
  * Phương trình siêu phẳng quyết định: **$-x_1 - x_2 + 2 = 0 \iff x_1 + x_2 = 2$**.
* **Bước 4 — Kiểm tra 4 điểm, Support Vectors và Margin:**
  * Tính $f(x) = -x_1 - x_2 + 2$:
    * $(0, 0) \to +2 > 1$ (ngoài lề)
    * **$P(1, 0) \to +1$ (trên vỉa hè $+1$ $\implies$ Support Vector)**
    * **$Q(2, 1) \to -1$ (trên vỉa hè $-1$ $\implies$ Support Vector)**
    * $(3, 1) \to -2 < -1$ (ngoài lề)
  * Chuẩn $\|w\|_2 = \sqrt{(-1)^2 + (-1)^2} = \sqrt{2}$.
  * **Margin:** Lề một phía $= \frac{1}{\sqrt{2}} \approx 0{,}707$; Toàn bộ bề rộng dải lề $= \frac{2}{\sqrt{2}} = \mathbf{\sqrt{2} \approx 1{,}414}$.

---

### Bài 5 (Bẫy suy biến kinh điển: Điểm chạm lề có chắc là Support Vector không?)

> **Đề bài:** Cho tập dữ liệu 2D gồm 3 điểm: $A(1, 1)$ thuộc lớp $+1$; $B(2, 2)$ thuộc lớp $+1$; $C(2, 0)$ thuộc lớp $-1$.
> * a) Tìm siêu phẳng phân cách tối ưu hard-margin ($w, b$) và support vectors.
> * b) Tính margin tương ứng.
> * c) Kiểm tra xem điểm $B(2, 2)$ có phải là support vector không? Giải thích.

* **Bước 1 — Tìm siêu phẳng tối ưu bằng hình học:**
  * Đoạn thẳng $AB$ nối lớp $+1$ có vector chỉ phương $\vec{AB} = (1, 1)$.
  * Vector nối từ $C(2, 0)$ tới $A(1, 1)$ là $\vec{CA} = (-1, 1)$. Kiểm tra tích vô hướng: $\vec{AB} \cdot \vec{CA} = 1(-1) + 1(1) = 0 \implies \vec{CA} \perp \vec{AB}$!
  * Do đó hình chiếu vuông góc ngắn nhất từ $C$ lên đoạn $AB$ rơi đúng vào điểm $A$ (khoảng cách $CA = \sqrt{2}$, trung điểm $M(1{,}5;\ 0{,}5)$).
  * Chọn pháp tuyến hướng về lớp $+1$ là $w = (-k, k)^T$; qua $M(1{,}5;\ 0{,}5) \implies -1{,}5k + 0{,}5k + b = 0 \implies b = k$.
  * Chuẩn hóa tại $A(1, 1)$: $-k(1) + k(1) + k = 1 \implies k = 1$.
  * Vậy **$w = (-1, 1)^T$, $b = 1$**, siêu phẳng quyết định là **$-x_1 + x_2 + 1 = 0$**.
* **Bước 2 — Tính Margin:**
  * $\|w\|_2 = \sqrt{(-1)^2 + 1^2} = \sqrt{2}$.
  * Lề một phía $= \frac{1}{\sqrt{2}}$; Toàn bộ dải lề $= \frac{2}{\sqrt{2}} = \mathbf{\sqrt{2}}$.
* **Bước 3 — Kiểm tra vai trò đặc biệt của điểm $B(2, 2)$:**
  * Thay $B(2, 2)$ vào mặt đỡ: $f(B) = -2 + 2 + 1 = +1$. Vậy về mặt hình học, **cả 3 điểm $A, B, C$ đều nằm trên hai mặt đỡ $\pm 1$**!
  * Tuy nhiên, hãy kiểm tra hệ số đối ngẫu $\alpha_A, \alpha_B, \alpha_C \ge 0$ theo định nghĩa BT 6.7:
    * Điều kiện cân bằng: $\sum \alpha_i y_i = 0 \implies \alpha_A + \alpha_B - \alpha_C = 0 \implies \alpha_C = \alpha_A + \alpha_B$.
    * Biểu diễn $w = \alpha_A A + \alpha_B B - \alpha_C C$:
      $$w = \alpha_A\begin{bmatrix}1\\1\end{bmatrix} + \alpha_B\begin{bmatrix}2\\2\end{bmatrix} - (\alpha_A + \alpha_B)\begin{bmatrix}2\\0\end{bmatrix} = \begin{bmatrix}-\alpha_A \\ \alpha_A + 2\alpha_B\end{bmatrix}$$
    * So sánh với $w = \begin{bmatrix}-1 \\ 1\end{bmatrix} \implies \begin{cases} -\alpha_A = -1 \\ \alpha_A + 2\alpha_B = 1 \end{cases} \implies \mathbf{\alpha_A = 1,\ \alpha_B = 0,\ \alpha_C = 1}$!
  * **Kết luận cực đắt giá:** Theo định nghĩa đối ngẫu ($\alpha_i > 0$), **chỉ $A$ và $C$ là Support Vectors**, còn **$B(2, 2)$ KHÔNG phải support vector** ($\alpha_B = 0$) — vì nếu bạn xóa $B$ đi, hai điểm $A$ và $C$ vẫn tạo ra **đúng nguyên siêu phẳng cũ không đổi**!

---

### Tóm tắt ý chính Bài 4 (Thực hành SVM trên Breast Cancer)
* **SVM Tuyến tính đổi $C \in \{0{,}1,\ 1,\ 10\}$:** Khi tăng $C$, mô hình phạt vi phạm gắt hơn, dải lề hẹp lại nên số lượng Support Vectors thường có xu hướng giảm dần (kết quả chạy mẫu: $54 \to 34 \to 29$ support vectors).
* **SVM Kernel RBF đổi $(C, \gamma)$:** Khi đồng thời vặn $C$ lớn và $\gamma$ lớn (như $C = 10, \gamma = 4$), đường biên uốn lượn gấp khúc ôm sát từng điểm Train làm **Train accuracy tăng cao ($92{,}5\%$) nhưng Test accuracy tụt giảm ($86{,}7\%$)** — dấu hiệu rõ nét của **Overfitting**!

---

## 7. Giải phẫu 10 câu Trắc nghiệm SVM (BT 6.6–6.10, 6.16–6.20) {#7-trac-nghiem}

| Câu | Đáp án | Giải thích cốt lõi & Bẫy cần tránh |
| :---: | :---: | :--- |
| **6.6** | **C** | Theo quy ước đo toàn bộ khoảng cách giữa hai mặt đỡ $\pm 1$, margin $= \mathbf{2/\|w\|}$. *(Nhớ: $1/\|w\|$ là khoảng cách 1 phía từ mặt giữa tới 1 mặt đỡ).* |
| **6.7** | **C** | Trong nghiệm đối ngẫu, Support Vectors là các điểm có **$\alpha_i > 0$**. Bẫy: câu B nói "nằm đúng trên siêu phẳng quyết định" ($f(x)=0$) là SAI (chúng nằm trên mặt đỡ $\pm 1$ hoặc vi phạm lề). |
| **6.8** | **B** | Tăng $C$ trong SVM lề mềm $\implies$ phạt vi phạm đắt hơn $\implies$ **Margin hẹp hơn, hạn chế điểm vi phạm** (dễ nhạy nhiễu hơn). |
| **6.9** | **B** | Bài toán đối ngẫu SVM có số biến $\alpha_i$ **bằng số mẫu huấn luyện $N$** (không phải số chiều $d$). |
| **6.10** | **B (Sai)** | Kernel trick **KHÔNG** ánh xạ tường minh từng tọa độ $\phi(x)$; nó tính trực tiếp $K(x, z)$ ở không gian đầu vào. |
| **6.16** | **C** | Cực tiểu hóa $\frac{1}{2}\|w\|^2$ trong Hard-margin SVM nhằm **cực đại hóa bề rộng margin** $2/\|w\|$ giữa hai lớp. |
| **6.17** | **D** | Các điểm có $\alpha_i = 0$ là **các điểm nằm hẳn ngoài margin, được phân lớp đúng và không ảnh hưởng tới siêu phẳng**. |
| **6.18** | **B** | Vai trò của $C$: **Đánh đổi giữa độ rộng margin và mức phạt đối với các điểm vi phạm margin** (không phải learning rate $\eta$!). |
| **6.19** | **C** | Một điểm bị **phân lớp sai** ($y_i f(x_i) < 0$) trong Soft-margin có biến bù **$\xi_i > 1$**. *(Nhớ: $0 < \xi_i < 1$ là trong lề nhưng vẫn ĐÚNG lớp!).* |
| **6.20** | **C** | Kernel trick cho phép **ngầm ánh xạ dữ liệu lên không gian đặc trưng nhiều chiều hơn mà không cần tính tường minh ánh xạ $\phi(x)$**. |

---

## 8. Câu hỏi xoáy thi Vấn đáp & Bảng công thức chốt nhanh {#8-van-dap}

1. **Hỏi:** *Điểm khác biệt cốt lõi giữa Logistic Regression (5.1) và SVM (5.2) khi cùng phân loại nhị phân tuyến tính là gì?*
   * **Trả lời:** Logistic Regression tối ưu **xác suất (Binary Cross-Entropy)** và chịu ảnh hưởng của **mọi mẫu dữ liệu** (kể cả mẫu ở rất xa biên). SVM tối ưu **hình học khoảng lề (Maximum Margin / Hinge Loss)** và chỉ phụ thuộc vào một nhóm nhỏ **Support Vectors ($\alpha_i > 0$)** nằm sát biên hoặc vi phạm lề; ngoài ra SVM kết hợp tự nhiên với Kernel Trick để tạo biên phi tuyến.
2. **Hỏi:** *Một điểm có biến bù $\xi_i = 0{,}6$ trong Soft-margin SVM có bị phân loại sai không?*
   * **Trả lời:** **KHÔNG!** Vì $\xi_i = 1 - y_i f(x_i) = 0{,}6 \implies y_i f(x_i) = +0{,}4 > 0$, tức dự đoán $f(x_i)$ vẫn cùng dấu với nhãn thật $y_i$. Điểm này chỉ bị **vi phạm lề** (nằm trong lòng đại lộ) chứ chưa vượt qua tim đường sang phía sai.
3. **Hỏi:** *Tại sao Kernel RBF lại bắt buộc phải chuẩn hóa thang đo dữ liệu (`StandardScaler`) trước khi huấn luyện?*
   * **Trả lời:** Vì $K_{\text{RBF}}(x, z) = e^{-\gamma \|x - z\|_2^2}$ phụ thuộc trực tiếp vào bình phương khoảng cách Euclid. Nếu một cột có đơn vị quá lớn (ví dụ thu nhập tính bằng đồng), nó sẽ làm $\|x - z\|_2^2$ phình to khổng lồ khiến $K(x, z) \to 0$ và lấn át hoàn toàn các cột khác.

### Bảng công thức chốt nhanh Mục 5.2 (SVM)

| Khái niệm | Công thức chuẩn |
| :--- | :--- |
| **Khoảng cách tới siêu phẳng $H$** | $d(x, H) = \frac{|w^T x + b|}{\|w\|_2}$ *(không tính $b$ vào $\|w\|_2$)* |
| **Độ rộng lề (chuẩn hóa $\pm 1$)** | Lề 1 phía $= \frac{1}{\|w\|_2}$; $\quad$ Toàn bộ dải lề $= \frac{2}{\|w\|_2}$ |
| **Hard-margin SVM** | $\min_{w, b} \frac{1}{2}\|w\|_2^2 \quad \text{s.t. } y_i(w^T x_i + b) \ge 1$ |
| **Soft-margin SVM & Hinge Loss** | $\min \frac{1}{2}\|w\|_2^2 + C\sum_{i=1}^N \xi_i \quad \text{s.t. } y_i f(x_i) \ge 1 - \xi_i,\ \xi_i = \max(0, 1 - y_i f(x_i))$ |
| **Biểu diễn Đối ngẫu** | $w = \sum_{i=1}^N \alpha_i y_i x_i,\quad 0 \le \alpha_i \le C,\quad \sum_{i=1}^N \alpha_i y_i = 0$ |
| **Kernel Trick & Nhân RBF** | $f(x) = \sum_{\alpha_i > 0} \alpha_i y_i K(x_i, x) + b, \qquad K_{\text{RBF}}(x, z) = e^{-\gamma \|x - z\|_2^2}$ |