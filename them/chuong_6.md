# CHƯƠNG 6 (PHẦN 1): HỒI QUY LOGISTIC (LOGISTIC REGRESSION) — CẨM NANG THUẬT TOÁN SIÊU CHI TIẾT

## MỤC LỤC

1. [Bức tranh tổng quan: Cú lừa từ cái tên và Lý do ra đời](#1-bức-tranh-tổng-quan-cú-lừa-từ-cái-tên-và-lý-do-ra-đời)
2. [Giải phẫu 3 anh em nhà "Mô hình tuyến tính" (Linear Regression vs. PLA vs. Logistic Regression)](#2-giải-phẫu-3-anh-em-nhà-mô-hình-tuyến-tính)
3. [Trái tim của thuật toán: Hàm kích hoạt Sigmoid](#3-trái-tim-của-thuật-toán-hàm-kích-hoạt-sigmoid)
4. [Đường biên quyết định (Decision Boundary) và Ngưỡng phân lớp (Threshold)](#4-đường-biên-quyết-định-decision-boundary-và-ngưỡng-phân-lớp-threshold)
5. [Cách máy tự chấm điểm sai số: Hàm mất mát Binary Cross-Entropy](#5-cách-máy-tự-chấm-điểm-sai-số-hàm-mất-mát-binary-cross-entropy)
6. [Thuật toán Huấn luyện: Gradient Descent từ A đến Z](#6-thuật-toán-huấn-luyện-gradient-descent-từ-a-đến-z)
7. [3 biến thể của Gradient Descent: BGD, SGD và Mini-batch GD](#7-3-biến-thể-của-gradient-descent-bgd-sgd-và-mini-batch-gd)
8. [Các yếu tố sống còn ảnh hưởng đến thuật toán (Learning Rate, Feature Scaling, Regularization)](#8-các-yếu-tố-sống-còn-ảnh-hưởng-đến-thuật-toán)
9. [Đánh giá hiệu năng thuật toán: Đừng chỉ nhìn vào Accuracy!](#9-đánh-giá-hiệu-năng-thuật-toán-đừng-chỉ-nhìn-vào-accuracy)
10. [Ví dụ chạy tay từng bước cực kỳ chi tiết (Giải Bài tập 1 + Mở rộng Epoch 2)](#10-ví-dụ-chạy-tay-từng-bước-cực-kỳ-chi-tiết)
11. [Cài đặt thuật toán từ con số 0 bằng Python (Giải Bài tập 2)](#11-cài-đặt-thuật-toán-từ-con-số-0-bằng-python)
12. [Ưu điểm, Nhược điểm và Khi nào nên dùng Hồi quy Logistic?](#12-ưu-điểm-nhược-điểm-và-khi-nào-nên-dùng-hồi-quy-logistic)
13. [Giải chi tiết toàn bộ câu hỏi trắc nghiệm Chương 6 (Phần Logistic Regression)](#13-giải-chi-tiết-toàn-bộ-câu-hỏi-trắc-nghiệm)

---

## 1. BỨC TRANH TỔNG QUAN: CÚ LỪA TỪ CÁI TÊN VÀ LÝ DO RA ĐỜI

### 1.1. Đừng để cái tên đánh lừa!
Khi mới học Machine Learning, 90% sinh viên đều thắc mắc: *"Tại sao tên là **Hồi quy** (Regression), nhưng thầy cô lại xếp nó vào nhóm bài toán **Phân lớp** (Classification)?"*

Câu trả lời rất đơn giản:
* Bên trong bụng của thuật toán, nó vẫn tính toán ra một **con số thực liên tục** (giống Hồi quy). Con số thực này không phải là giá nhà hay nhiệt độ, mà là **XÁC SUẤT (Probability)** — một con số nằm giữa $0$ và $1$ (tức từ $0\%$ đến $100\%$).
* Sau khi có xác suất đó, ta chỉ việc đặt một cái **ngưỡng (threshold)** — mặc định là $0.5$ ($50\%$) — để chốt hạ xem mẫu dữ liệu đó thuộc **Lớp 1** hay **Lớp 0**.

### 1.2. Bài toán thực tế dẫn dắt
Hãy tưởng tượng bạn là một giảng viên đại học muốn xây dựng một hệ thống AI dự đoán xem một sinh viên sẽ **Đỗ (nhãn $y = 1$)** hay **Trượt (nhãn $y = 0$)** môn Học máy chỉ dựa trên **Số giờ ôn thi ($x$)**.

Bạn thu thập dữ liệu của các khóa trước:
* Học $0.5$ giờ $\rightarrow$ Trượt ($0$)
* Học $1.0$ giờ $\rightarrow$ Trượt ($0$)
* Học $2.0$ giờ $\rightarrow$ Trượt ($0$)
* Học $2.5$ giờ $\rightarrow$ Đỗ ($1$)
* Học $3.0$ giờ $\rightarrow$ Trượt ($0$) *(hôm thi đau bụng)*
* Học $4.0$ giờ $\rightarrow$ Đỗ ($1$)
* Học $5.0$ giờ $\rightarrow$ Đỗ ($1$)
* Học $20.0$ giờ $\rightarrow$ Đỗ ($1$)

Bây giờ, có một sinh viên mới tên An học **$3.5$ giờ**. Bạn muốn máy tính trả lời: *"An có đỗ không, và khả năng đỗ là bao nhiêu phần trăm?"*

#### Chuyện gì xảy ra nếu bạn dùng Hồi quy Tuyến tính (Linear Regression) để giải?
Hồi quy tuyến tính sẽ cố gắng kẻ một **đường thẳng** $y = w \cdot x + b$ đi qua giữa các chấm tròn $0$ và $1$. Và thảm họa sẽ xảy ra:
1. **Đầu ra vô lý:** Với bạn học $20$ giờ, đường thẳng vọt lên tận $y = 3.8$ (Đỗ $380\%$?!). Với bạn học $0$ giờ, đường thẳng tụt xuống $y = -0.4$ (Đỗ $-40\%$?!).
2. **Cực kỳ nhạy cảm với điểm ngoại lai (Outlier):** Chỉ cần thêm một "siêu nhân" học $100$ giờ và đỗ ($1$), cả đường thẳng sẽ bị kéo nghiêng rạp xuống để cố gắng chạm tới điểm $100$ giờ đó. Kết quả là ngưỡng phân chia bị lệch hoàn toàn, làm đoán sai hàng loạt sinh viên học $3$–$4$ giờ!

$\implies$ Đó chính là lý do **Hồi quy Logistic** ra đời: Nó bẻ cong đường thẳng đó thành một **đường cong hình chữ S** nằm kẹp chặt giữa $0$ và $1$, miễn nhiễm với các điểm quá xa!

---

## 2. GIẢI PHẪU 3 ANH EM NHÀ "MÔ HÌNH TUYẾN TÍNH"

Trong slide bài giảng, bạn sẽ thấy cả 3 thuật toán **Linear Regression**, **Perceptron (PLA)** và **Logistic Regression** đều có chung một cấu trúc khung xương:

$$
\hat{y} = f(\mathbf{w}^T \mathbf{x})
$$

Hãy hiểu cấu trúc này như một dây chuyền lắp ráp gồm **2 công đoạn**:
* **Công đoạn 1 (Tính điểm số thô $s$):** Lấy từng đặc trưng đầu vào nhân với "trọng số quan trọng" của nó rồi cộng dồn lại:
  $$
  s = w_0 + w_1 x_1 + w_2 x_2 + \dots + w_d x_d = \mathbf{w}^T \mathbf{x}
  $$
  *(Lưu ý: $w_0$ còn gọi là hệ số tự do / bias $b$. Trong đại số tuyến tính, người ta hay thêm một số $x_0 = 1$ vào vector $\mathbf{x}$ để viết gọn $w_0 \cdot 1 + w_1 x_1 + \dots = \mathbf{w}^T \mathbf{x}$.)*
* **Công đoạn 2 (Hàm kích hoạt $f(s)$):** Đưa điểm số thô $s$ qua một "bộ lọc" $f$ để biến nó thành kết quả mong muốn.

Điểm khác biệt duy nhất giữa 3 anh em nằm ở **Công đoạn 2**:

| Thuật toán | Hàm kích hoạt $f(s)$ | Hình dáng đồ thị | Đầu ra | Ưu / Nhược điểm khi dùng để Phân lớp |
| :--- | :--- | :--- | :--- | :--- |
| **Linear Regression** | $f(s) = s$ (Không làm gì cả) | Đường thẳng xiên | $(-\infty, +\infty)$ | **Rất tệ cho phân lớp:** Đầu ra không bị chặn, dễ bị outlier kéo lệch đường phân chia. |
| **Perceptron (PLA)** | $f(s) = \text{sgn}(s)$ (Ngưỡng cứng - *hard threshold*) | Bậc thang vuông góc | Chỉ nhận $-1$ hoặc $+1$ | **Quá cứng nhắc:** Không cho biết xác suất (độ tự tin). Nếu 2 lớp có điểm bị lẫn lộn (không tách biệt tuyến tính), PLA chạy mãi không dừng! |
| **Logistic Regression** | $f(s) = \sigma(s) = \frac{1}{1+e^{-s}}$ (Hàm Sigmoid) | Đường cong chữ S trơn mượt | $(0, 1)$ | **Hoàn hảo:** Đầu ra là xác suất thực, trơn mượt nên tối ưu được bằng Gradient Descent, hoạt động tốt ngay cả khi 2 lớp có nhiễu lẫn lộn. |

---

## 3. TRÁI TIM CỦA THUẬT TOÁN: HÀM KÍCH HOẠT SIGMOID

### 3.1. Công thức và Trực giác hoạt động
Hàm Sigmoid (còn gọi là hàm Logistic), ký hiệu là $\sigma(s)$, có công thức:

$$
\sigma(s) = \frac{1}{1 + e^{-s}}
$$

*(Trong đó $e \approx 2.71828$ là hằng số Euler).*

Bạn không cần phải sợ chữ $e^{-s}$. Hãy hiểu nó như một **bộ chuyển đổi từ "Điểm số thô" sang "Xác suất phần trăm"**:

| Điểm số thô $s = \mathbf{w}^T \mathbf{x}$ | Giá trị $e^{-s}$ | Xác suất $\sigma(s)$ | Diễn giải thực tế (Ví dụ: Lọc Email Spam) |
| :---: | :---: | :---: | :--- |
| $s = -10$ | $\approx 22026$ | $\approx 0.000045$ ($0.004\%$) | Chắc chắn 99.99% là Email thường (Lớp 0) |
| $s = -2$ | $\approx 7.39$ | $\approx 0.119$ ($11.9\%$) | Khả năng cao là Email thường (Lớp 0) |
| $s = 0$ | $1$ | **$0.5$ ($50\%$)** | **Ranh giới 50/50** — Máy đang phân vân nhất! |
| $s = +2$ | $\approx 0.135$ | $\approx 0.881$ ($88.1\%$) | Khả năng cao là Email Spam (Lớp 1) |
| $s = +10$ | $\approx 0.000045$ | $\approx 0.99995$ ($99.99\%$) | Chắc chắn 99.99% là Email Spam (Lớp 1) |

### 3.2. Tại sao đồ thị hình chữ S lại cực kỳ thông minh?
Hãy quan sát 3 vùng trên đường cong chữ S:
1. **Vùng ở giữa ($s$ gần $0$):** Đường cong rất dốc. Nghĩa là chỉ cần thay đổi một chút thông tin (ví dụ: ôn thi thêm 1 tiếng ở vùng ranh giới đỗ/trượt), xác suất đỗ sẽ tăng vọt từ $40\%$ lên $70\%$.
2. **Vùng hai đuôi ($s$ rất lớn hoặc rất nhỏ):** Đường cong nằm ngang bẹt (bão hòa). Nghĩa là nếu bạn đã ôn $20$ tiếng (xác suất đỗ $99.9\%$), thì việc bạn ôn thêm thành $100$ tiếng cũng chỉ làm xác suất nhích lên $99.9999\%$, **không bao giờ vượt quá $1$** và **không làm lệch mô hình**.
3. **Tính trơn mượt (Smoothness):** Không có góc nhọn, không bị đứt gãy $\rightarrow$ Tính được đạo hàm ở mọi nơi. Đặc biệt, đạo hàm của Sigmoid cực kỳ đẹp:
   $$
   \sigma'(s) = \sigma(s) \cdot (1 - \sigma(s))
   $$
   Nhờ tính chất này mà bước tính Gradient ở phần sau được rút gọn đi cực kỳ gọn gàng!

---

## 4. ĐƯỜNG BIÊN QUYẾT ĐỊNH (DECISION BOUNDARY) VÀ NGƯỠNG PHÂN LỚP (THRESHOLD)

### 4.1. Đường biên quyết định là gì?
Giả sử bài toán của bạn có 2 đặc trưng: $x_1$ (Số giờ ôn thi) và $x_2$ (Điểm chuyên cần).
Khi đó điểm số thô là: $s = w_1 x_1 + w_2 x_2 + b$.

Theo quy tắc chuẩn:
* Nếu $\hat{y} = \sigma(s) > 0.5 \iff s > 0 \iff w_1 x_1 + w_2 x_2 + b > 0 \implies$ **Dự đoán Lớp 1 (Đỗ)**.
* Nếu $\hat{y} = \sigma(s) \le 0.5 \iff s \le 0 \iff w_1 x_1 + w_2 x_2 + b \le 0 \implies$ **Dự đoán Lớp 0 (Trượt)**.

Vậy tập hợp tất cả các điểm nằm đúng trên ranh giới $w_1 x_1 + w_2 x_2 + b = 0$ chính là một **đường thẳng** chia mặt phẳng $(x_1, x_2)$ thành 2 nửa rõ rệt! Đường thẳng này gọi là **Đường biên quyết định (Decision Boundary)**.
* Trong không gian 1 chiều (1 đặc trưng): Đường biên là **1 điểm**.
* Trong không gian 2 chiều (2 đặc trưng): Đường biên là **1 đường thẳng**.
* Trong không gian 3 chiều (3 đặc trưng): Đường biên là **1 mặt phẳng**.
* Trong không gian $d$ chiều: Đường biên là **1 siêu phẳng (Hyperplane)**.

> **Lưu ý quan trọng:** Dù hàm Sigmoid là đường cong phi tuyến, nhưng **đường biên quyết định của Hồi quy Logistic vẫn là TUYẾN TÍNH (đường thẳng/siêu phẳng)** vì nó chỉ phụ thuộc vào dấu của biểu thức tuyến tính $\mathbf{w}^T \mathbf{x} + b = 0$.

### 4.2. Nghệ thuật điều chỉnh Ngưỡng phân lớp (Threshold Tuning)
Ngưỡng mặc định là $0.5$, nhưng trong thực tế, **bạn hoàn toàn có thể thay đổi ngưỡng này tùy theo bài toán**:
* **Ví dụ 1: Chẩn đoán Ung thư (Lớp 1 = Có bệnh, Lớp 0 = Không bệnh):**
  Nếu bỏ sót một người bị ung thư (đoán nhầm thành không bệnh), hậu quả là chết người! Vì vậy, bác sĩ sẽ **hạ ngưỡng xuống $0.2$** ($20\%$). Chỉ cần AI báo xác suất ung thư $> 20\%$ là lập tức xếp vào nhóm nguy cơ để đi xét nghiệm chuyên sâu.
* **Ví dụ 2: Lọc Email Spam (Lớp 1 = Spam, Lớp 0 = Email quan trọng):**
  Nếu AI nhỡ tay vứt nhầm email báo trúng tuyển việc làm vào thùng rác Spam thì rất tai hại. Vì vậy, kỹ sư sẽ **nâng ngưỡng lên $0.85$** ($85\%$). Chỉ khi AI cực kỳ chắc chắn ($> 85\%$) là thư rác thì mới chặn!

---

## 5. CÁCH MÁY TỰ CHẤM ĐIỂM SAI SỐ: HÀM MẤT MÁT BINARY CROSS-ENTROPY

Khi mới bắt đầu, máy tính chọn bừa bộ trọng số $\mathbf{w}$ (ví dụ toàn số $0$). Chắc chắn nó sẽ đoán sai bét. Vậy làm sao máy biết mình đang đoán **sai ít** hay **sai nặng** để sửa? Ta cần **Hàm mất mát (Loss Function)**.

### 5.1. Tại sao KHÔNG dùng sai số bình phương (MSE) như Hồi quy Tuyến tính?
Trong Hồi quy tuyến tính, ta dùng $\text{MSE} = \frac{1}{N} \sum (y_i - \hat{y}_i)^2$.
Nhưng nếu bạn đem $\hat{y}_i = \frac{1}{1 + e^{-\mathbf{w}^T \mathbf{x}_i}}$ nhét vào công thức MSE, đồ thị của hàm mất mát sẽ biến thành một **dãy núi lồi lõm nhấp nhô** (gọi là hàm **không lồi - non-convex**).
* Khi thả viên bi (thuật toán Gradient Descent) lăn xuống để tìm đáy thấp nhất, viên bi rất dễ bị **mắc kẹt ở một cái hố nông (cực tiểu địa phương)** và tưởng nhầm đó là đáy sâu nhất, dẫn đến mô hình học kém!

### 5.2. Giải pháp thiên tài: Binary Cross-Entropy (Log Loss)
Để khắc phục, người ta xây dựng hàm mất mát dựa trên **Nguyên lý Hợp lý cực đại (Maximum Likelihood Estimation - MLE)**. Ý tưởng của MLE rất đời thường: *"Hãy tìm bộ trọng số $\mathbf{w}$ sao cho xác suất mà mô hình dự đoán ra ĐÚNG các nhãn thực tế trong tập dữ liệu là LỚN NHẤT."*

Từ MLE, ta lấy logarit tự nhiên (để biến phép nhân hàng triệu xác suất thành phép cộng, tránh tràn số dưới) rồi thêm dấu trừ (để biến bài toán tìm MAX thành tìm MIN). Kết quả ta thu được công thức **Binary Cross-Entropy**:

$$
J(\mathbf{w}) = -\frac{1}{N} \sum_{i=1}^{N} \Big[ y_i \ln(\hat{y}_i) + (1 - y_i) \ln(1 - \hat{y}_i) \Big]
$$

### 5.3. Hiểu sâu "Luật phạt" của Cross-Entropy qua ví dụ
Hãy bỏ qua dấu $\sum$ đáng sợ và chỉ nhìn vào **1 điểm dữ liệu duy nhất**:
$$
L(y, \hat{y}) = -\Big[ y \ln(\hat{y}) + (1 - y) \ln(1 - \hat{y}) \Big]
$$

* **Tình huống A: Đáp án đúng là Lớp 1 ($y = 1$)**
  Khi thay $y = 1$, vế $(1 - y)$ bằng $0$ nên biến mất. Công thức chỉ còn: $L = -\ln(\hat{y})$.
  * Nếu máy đoán $\hat{y} = 0.99$ (đoán chuẩn, tự tin cao) $\implies L = -\ln(0.99) \approx \mathbf{0.01}$ *(Phạt gần như bằng 0!)*.
  * Nếu máy đoán $\hat{y} = 0.50$ (phân vân) $\implies L = -\ln(0.50) \approx \mathbf{0.69}$ *(Phạt nhẹ)*.
  * Nếu máy đoán $\hat{y} = 0.01$ (đoán sai bét mà còn tự tin 99% là Lớp 0!) $\implies L = -\ln(0.01) \approx \mathbf{4.60}$ *(Phạt cực nặng!)*.
  * Nếu máy đoán $\hat{y} \to 0 \implies L \to +\infty$ *(Phạt vô cực!)*.

* **Tình huống B: Đáp án đúng là Lớp 0 ($y = 0$)**
  Khi thay $y = 0$, vế đầu biến mất. Công thức chỉ còn: $L = -\ln(1 - \hat{y})$.
  * Nếu máy đoán $\hat{y} = 0.01$ (đoán chuẩn) $\implies L = -\ln(0.99) \approx \mathbf{0.01}$ *(Phạt gần bằng 0)*.
  * Nếu máy đoán $\hat{y} = 0.99$ (đoán sai bét) $\implies L = -\ln(0.01) \approx \mathbf{4.60}$ *(Phạt cực nặng!)*.

**Đặc tính vàng của Cross-Entropy:** Đồ thị của nó là một **HÀM LỒI (Convex Function)** — hình dáng giống hệt một cái bát trơn nhẵn chỉ có **duy nhất 1 đáy**. Nhờ đó, dù bạn khởi tạo trọng số ở đâu, thuật toán Gradient Descent cũng **chắc chắn 100% trượt xuống đúng nghiệm tối ưu toàn cục!**

---

## 6. THUẬT TOÁN HUẤN LUYỆN: GRADIENT DESCENT TỪ A ĐẾN Z

Khác với Hồi quy tuyến tính (có thể bấm máy tính 1 phát ra ngay nghiệm bằng công thức ma trận $\mathbf{w} = (\mathbf{X}^T\mathbf{X})^{-1}\mathbf{X}^T\mathbf{y}$), phương trình đạo hàm bằng $0$ của Hồi quy Logistic chứa hàm mũ $e$ phức tạp nên **KHÔNG CÓ NGHIỆM DẠNG ĐÓNG**.

Do đó, ta dùng thuật toán lặp **Hạ Gradient (Gradient Descent)** để dò đường xuống đáy cái bát hàm mất mát.

### 6.1. Cơ chế hoạt động trực quan (Ẩn dụ người mù xuống núi)
Hãy tưởng tượng bạn đang bị bịt mắt đứng trên sườn một cái thung lũng hình cái bát (độ cao chính là giá trị hàm mất mát $J(\mathbf{w})$). Bạn muốn đi xuống điểm thấp nhất:
1. Bạn dùng chân cảm nhận **độ dốc (Gradient)** ngay dưới chân mình.
2. Nếu dốc đang hướng lên về bên phải (Gradient dương), bạn biết đáy nằm ở bên trái $\implies$ Bạn bước sang trái (ngược chiều Gradient).
3. Nếu dốc đang hướng lên về bên trái (Gradient âm), bạn biết đáy nằm ở bên phải $\implies$ Bạn bước sang phải.
4. Độ dài mỗi bước chân của bạn được quyết định bởi **Tốc độ học (Learning Rate $\eta$)**.
5. Bạn cứ lặp đi lặp lại việc dò dốc và bước đi cho đến khi thấy mặt đất dưới chân phẳng lì (Gradient $\approx 0$) $\implies$ Bạn đã tới đáy!

### 6.2. Mã giả (Pseudocode) chi tiết từng dòng của Thuật toán
Điều kỳ diệu nhất của toán học ở đây là: Sau khi lấy đạo hàm của hàm Cross-Entropy phức tạp kết hợp với hàm Sigmoid, mọi thứ triệt tiêu nhau và cho ra công thức Gradient **đơn giản đến mức khó tin** (giống hệt Hồi quy tuyến tính!):

$$
\frac{\partial J}{\partial w_j} = \frac{1}{N} \sum_{i=1}^{N} (\hat{y}_i - y_i) x_{ij}
$$

Dưới đây là quy trình thuật toán hoàn chỉnh (phiên bản **Batch Gradient Descent**):

```text
ĐẦU VÀO:
    - Ma trận đặc trưng X (N mẫu, d đặc trưng)
    - Vector nhãn thực tế y (N giá trị, chỉ gồm 0 hoặc 1)
    - Tốc độ học η (ví dụ: 0.01 hoặc 0.1)
    - Số vòng lặp tối đa (epochs, ví dụ: 1000)

ĐẦU RA:
    - Vector trọng số w (d phần tử) và hệ số tự do b tối ưu.

-----------------------------------------------------------------------
BƯỚC 1: KHỞI TẠO
    w = [0, 0, ..., 0]   (d số 0)
    b = 0

BƯỚC 2: VÒNG LẶP HUẤN LUYỆN (Lặp từ epoch = 1 đến epochs)
    2.1. Lan truyền xuôi (Forward Pass) - Dự đoán trên toàn bộ N mẫu:
         Với mỗi mẫu i từ 1 đến N:
             s_i = w_1*x_{i1} + w_2*x_{i2} + ... + w_d*x_{id} + b
             y_hat_i = 1 / (1 + e^(-s_i))

    2.2. Tính sai số (Error) của từng mẫu:
         Với mỗi mẫu i từ 1 đến N:
             error_i = y_hat_i - y_i

    2.3. Tính Gradient (Hướng điều chỉnh trung bình trên N mẫu):
         Với mỗi đặc trưng j từ 1 đến d:
             dw_j = (1 / N) * Tổng_{i=1..N} ( error_i * x_{ij} )
         db = (1 / N) * Tổng_{i=1..N} ( error_i )

    2.4. Cập nhật trọng số (Bước xuống dốc):
         Với mỗi đặc trưng j từ 1 đến d:
             w_j = w_j - η * dw_j
         b = b - η * db

    2.5. (Tùy chọn) Kiểm tra điều kiện dừng sớm:
         Nếu độ lớn Gradient ||dw|| rất nhỏ (ví dụ < 1e-6) thì DỪNG LẠI.

BƯỚC 3: KẾT THÚC
    Trả về w và b.
```

### 6.3. Giải mã cơ chế "Tự sửa sai" của công thức cập nhật
Hãy xem máy tính thông minh thế nào khi cập nhật $w_j := w_j - \eta \cdot (\hat{y}_i - y_i) x_{ij}$:
* **Nếu máy đoán RẤT ĐÚNG** ($y_i = 1$ và $\hat{y}_i = 0.99$):
  $\implies \text{error}_i = 0.99 - 1 = -0.01 \approx 0$.
  $\implies$ Lượng cập nhật gần bằng $0$. Máy tự hiểu: *"Mẫu này tao đoán chuẩn rồi, không cần sửa trọng số nữa!"*
* **Nếu máy đoán SAI NẶNG** ($y_i = 1$ mà $\hat{y}_i = 0.05$):
  $\implies \text{error}_i = 0.05 - 1 = -0.95$ (rất lớn).
  $\implies$ Trọng số $w_j$ bị kéo thay đổi một lượng rất lớn theo hướng làm tăng $\hat{y}_i$ lên gần $1$ hơn ở vòng lặp sau!

---

## 7. 3 BIẾN THỂ CỦA GRADIENT DESCENT: BGD, SGD VÀ MINI-BATCH GD

Trong slide bài giảng và câu hỏi ôn tập (câu 3.22), bạn sẽ thấy có tới 3 cách chạy Gradient Descent. Bản chất công thức hoàn toàn giống nhau, chỉ khác ở **số lượng mẫu dữ liệu dùng để tính Gradient trước mỗi lần cập nhật trọng số**:

| Tiêu chí | Batch Gradient Descent (BGD) | Stochastic Gradient Descent (SGD) | Mini-batch Gradient Descent (MBGD) |
| :--- | :--- | :--- | :--- |
| **Dữ liệu mỗi lần cập nhật** | **Toàn bộ $N$ mẫu** trong tập huấn luyện. | **Chỉ 1 mẫu** duy nhất được chọn ngẫu nhiên. | **Một nhóm nhỏ $B$ mẫu** (thường $B = 32, 64, 128$). |
| **Công thức cập nhật** | $\mathbf{w} := \mathbf{w} - \frac{\eta}{N} \sum_{i=1}^N (\hat{y}_i - y_i)\mathbf{x}_i$ | $\mathbf{w} := \mathbf{w} - \eta (\hat{y}_i - y_i)\mathbf{x}_i$ *(hoặc viết $\mathbf{w} := \mathbf{w} + \eta (y_i - \hat{y}_i)\mathbf{x}_i$ như trong slide)* | $\mathbf{w} := \mathbf{w} - \frac{\eta}{B} \sum_{i \in \text{batch}} (\hat{y}_i - y_i)\mathbf{x}_i$ |
| **Chi phí tính toán 1 bước** | Rất nặng nếu $N$ lớn (ví dụ 10 triệu mẫu). | Cực nhanh, tốn rất ít RAM. | Nhanh, tận dụng tối đa sức mạnh song song của GPU/CPU. |
| **Đường đi xuống đáy** | Rất mượt, thẳng tắp về đáy. | Rất **nhiễu, đi zíc-zắc** (vì 1 điểm đơn lẻ có thể bị nhiễu). | Khá mượt, ổn định. |
| **Trường hợp áp dụng** | Tập dữ liệu nhỏ (vài nghìn mẫu). | Dữ liệu cực lớn hoặc dữ liệu chảy liên tục (online learning). | **Tiêu chuẩn vàng** trong thực tế và Deep Learning. |

---

## 8. CÁC YẾU TỐ SỐNG CÒN ẢNH HƯỞNG ĐẾN THUẬT TOÁN

### 8.1. Tốc độ học (Learning Rate $\eta$)
* **$\eta$ quá nhỏ (ví dụ $0.00001$):** Mỗi bước đi như kiến bò. Chạy $10.000$ vòng lặp vẫn chưa tới đáy $\rightarrow$ Tốn thời gian, dễ dừng sớm khi mô hình chưa học xong.
* **$\eta$ quá lớn (ví dụ $10.0$):** Bước nhảy quá dài, nhảy vọt qua cả đáy thung lũng sang bên kia sườn núi cao hơn $\rightarrow$ Hàm mất mát **dao động mạnh hoặc tăng vọt lên vô cùng (phân kỳ / `NaN`)**.
* **$\eta$ hợp lý (ví dụ $0.01, 0.1$):** Hàm mất mát giảm nhanh ở những vòng đầu và hội tụ êm ái về đáy.

### 8.2. Chuẩn hóa dữ liệu (Feature Scaling) — Bí quyết thực chiến
Giả sử bạn dự đoán khách hàng có mua xe hơi không dựa trên 2 đặc trưng:
* $x_1$: Tuổi (từ $20$ đến $60$).
* $x_2$: Thu nhập (từ $10.000.000$ đến $100.000.000$ VNĐ).

Vì $x_2$ lớn hơn $x_1$ hàng triệu lần, cái bát hàm mất mát sẽ bị bóp méo thành một cái **khe vực hẹp dài ngoằng**. Khi chạy Gradient Descent, thuật toán sẽ nảy zíc-zắc qua lại hai bên vách vực rất chậm mới xuống được đáy.
$\implies$ **Giải pháp:** Trước khi chạy Hồi quy Logistic, luôn **chuẩn hóa** các đặc trưng về cùng một thang đo (ví dụ: StandardScaler đưa về trung bình $0$, độ lệch chuẩn $1$).

### 8.3. Chống học vẹt với Regularization ($L_2$ / $L_1$)
Khi dữ liệu có quá nhiều đặc trưng hoặc 2 lớp tách biệt hoàn toàn, thuật toán sẽ cố đẩy các trọng số $w$ lên cực lớn (ví dụ $w = 1000$) để ép hàm Sigmoid tiến sát tuyệt đối $0$ và $1$ trên tập huấn luyện $\implies$ Gây ra **Overfitting**.

Để kìm hãm, ta cộng thêm một **khoản phạt độ lớn trọng số** vào hàm mất mát:
$$
J_{reg}(\mathbf{w}) = J(\mathbf{w}) + \frac{\lambda}{2N} \sum_{j=1}^{d} w_j^2
$$
* Nếu $\lambda = 0$: Không phạt (dễ Overfit).
* Nếu $\lambda$ lớn: Phạt nặng các trọng số lớn $\rightarrow$ Ép mô hình giữ trọng số nhỏ, đường biên đơn giản hơn $\rightarrow$ Giảm Overfitting (nhưng nếu $\lambda$ quá lớn sẽ gây Underfitting).
*(Lưu ý: Trong thư viện `scikit-learn`, tham số điều khiển là `C = 1 / λ`, nên `C` càng nhỏ thì phạt càng mạnh!)*

---

## 9. ĐÁNH GIÁ HIỆU NĂNG THUẬT TOÁN: ĐỪNG CHỈ NHÌN VÀO ACCURACY!

Giả sử bạn xây dựng mô hình Hồi quy Logistic để phát hiện **Giao dịch gian lận thẻ tín dụng**. Trong $10.000$ giao dịch chỉ có $10$ giao dịch gian lận ($0.1\%$).
Nếu một mô hình "lười biếng" cứ nhắm mắt đoán **tất cả đều là bình thường (Lớp 0)**, độ chính xác **Accuracy** của nó vẫn đạt tới **$99.9\%$**, nhưng nó **vô dụng hoàn toàn** vì không bắt được tên lừa đảo nào!

Vì vậy, trong phân lớp (và câu hỏi 3.25), ta phải dùng **Ma trận nhầm lẫn (Confusion Matrix)** gồm 4 chỉ số:
* **TP (True Positive):** Thực tế là 1, đoán đúng là 1 *(Bắt đúng gian lận)*.
* **TN (True Negative):** Thực tế là 0, đoán đúng là 0 *(Cho qua đúng giao dịch thật)*.
* **FP (False Positive):** Thực tế là 0, đoán nhầm là 1 *(Báo động giả - khóa nhầm thẻ khách hàng thật)*.
* **FN (False Negative):** Thực tế là 1, đoán nhầm là 0 *(Bỏ lọt tội phạm - để lọt giao dịch gian lận)*.

Từ đó sinh ra 3 độ đo quan trọng hơn Accuracy:
1. **Precision (Độ chuẩn xác):** $\frac{TP}{TP + FP}$ — Trong số những ca máy báo là Lớp 1, có bao nhiêu phần trăm thực sự là Lớp 1? *(Quan trọng khi lọc Spam để tránh chặn nhầm thư quan trọng).*
2. **Recall (Độ phủ / Độ nhạy):** $\frac{TP}{TP + FN}$ — Trong tổng số các ca thực sự là Lớp 1, máy bắt được bao nhiêu phần trăm? *(Cực kỳ quan trọng trong chẩn đoán ung thư, phát hiện gian lận để tránh bỏ sót!).*
3. **F1-score:** $\frac{2 \cdot \text{Precision} \cdot \text{Recall}}{\text{Precision} + \text{Recall}}$ — Trung bình điều hòa cân bằng giữa Precision và Recall.

---

## 10. VÍ DỤ CHẠY TAY TỪNG BƯỚC CỰC KỲ CHI TIẾT

**Đề bài (Bài tập 1 - Trang 27):**
Cho tập dữ liệu gồm $N = 3$ điểm:
* Mẫu 1: $x_1 = 1, y_1 = 0$
* Mẫu 2: $x_2 = 2, y_2 = 0$
* Mẫu 3: $x_3 = 4, y_3 = 1$

Khởi tạo ban đầu: $w = 0.5$, $b = -1.5$, tốc độ học $\eta = 0.5$.

---

### VÒNG LẶP 1 (EPOCH 1)

#### Bước 1: Tính điểm số thô $s_i = w \cdot x_i + b$ và xác suất dự đoán $\hat{y}_i = \frac{1}{1 + e^{-s_i}}$
1. **Mẫu 1 ($x_1 = 1, y_1 = 0$):**
   * $s_1 = 0.5 \times 1 + (-1.5) = -1.0$
   * $\hat{y}_1 = \frac{1}{1 + e^{-(-1.0)}} = \frac{1}{1 + e^{1.0}} = \frac{1}{1 + 2.7183} \approx \mathbf{0.2689}$
2. **Mẫu 2 ($x_2 = 2, y_2 = 0$):**
   * $s_2 = 0.5 \times 2 + (-1.5) = -0.5$
   * $\hat{y}_2 = \frac{1}{1 + e^{0.5}} = \frac{1}{1 + 1.6487} \approx \mathbf{0.3775}$
3. **Mẫu 3 ($x_3 = 4, y_3 = 1$):**
   * $s_3 = 0.5 \times 4 + (-1.5) = +0.5$
   * $\hat{y}_3 = \frac{1}{1 + e^{-0.5}} = \frac{1}{1 + 0.6065} \approx \mathbf{0.6225}$

#### Bước 2: Tính hàm mất mát Cross-Entropy trung bình
* Mẫu 1 ($y_1 = 0$): $L_1 = -\ln(1 - 0.2689) = -\ln(0.7311) \approx 0.3132$
* Mẫu 2 ($y_2 = 0$): $L_2 = -\ln(1 - 0.3775) = -\ln(0.6225) \approx 0.4740$
* Mẫu 3 ($y_3 = 1$): $L_3 = -\ln(0.6225) \approx 0.4740$

$$
J_{\text{epoch 1}} = \frac{0.3132 + 0.4740 + 0.4740}{3} \approx \mathbf{0.4204}
$$

#### Bước 3: Tính sai lệch $e_i = \hat{y}_i - y_i$ và Gradient
* $e_1 = 0.2689 - 0 = +0.2689$
* $e_2 = 0.3775 - 0 = +0.3775$
* $e_3 = 0.6225 - 1 = -0.3775$

Tính Gradient trung bình ($N = 3$):
* **Theo $w$:**
  $$
  dw = \frac{1}{3} (e_1 x_1 + e_2 x_2 + e_3 x_3) = \frac{1}{3} \Big[ (0.2689)(1) + (0.3775)(2) + (-0.3775)(4) \Big]
  $$
  $$
  = \frac{1}{3} (0.2689 + 0.7550 - 1.5100) = \frac{-0.4861}{3} \approx \mathbf{-0.1620}
  $$
* **Theo $b$:**
  $$
  db = \frac{1}{3} (e_1 + e_2 + e_3) = \frac{1}{3} (0.2689 + 0.3775 - 0.3775) = \frac{0.2689}{3} \approx \mathbf{+0.0896}
  $$

#### Bước 4: Cập nhật trọng số với $\eta = 0.5$
* $w_{\text{mới}} = 0.5 - 0.5 \times (-0.1620) = 0.5 + 0.0810 = \mathbf{0.5810}$
* $b_{\text{mới}} = -1.5 - 0.5 \times (0.0896) = -1.5 - 0.0448 = \mathbf{-1.5448}$

---

### KIỂM CHỨNG HIỆU QUẢ Ở VÒNG LẶP 2 (EPOCH 2)
Hãy xem sau 1 lần cập nhật, mô hình có thông minh hơn không nhé! Thay $w = 0.5810, b = -1.5448$ vào:
1. **Mẫu 1 ($y_1=0$):** $s_1 = 0.5810(1) - 1.5448 = -0.9638 \implies \hat{y}_1 \approx 0.2761$
2. **Mẫu 2 ($y_2=0$):** $s_2 = 0.5810(2) - 1.5448 = -0.3828 \implies \hat{y}_2 \approx 0.4055$
3. **Mẫu 3 ($y_3=1$):** $s_3 = 0.5810(4) - 1.5448 = +0.7792 \implies \hat{y}_3 \approx \mathbf{0.6855}$ *(tăng mạnh từ $0.6225$ lên $0.6855$!)*

Tính lại hàm mất mát ở Epoch 2:
* $L_1 = -\ln(1 - 0.2761) = 0.3231$
* $L_2 = -\ln(1 - 0.4055) = 0.5200$
* $L_3 = -\ln(0.6855) = 0.3776$
* $\implies J_{\text{epoch 2}} = \frac{0.3231 + 0.5200 + 0.3776}{3} \approx \mathbf{0.4069} < 0.4204$!

**Kết luận:** Hàm mất mát đã giảm từ $0.4204$ xuống $0.4069$ chỉ sau đúng 1 bước! Cứ lặp lại hàng trăm vòng như vậy, đường cong Sigmoid sẽ ngày càng khớp hoàn hảo với dữ liệu.

---

## 11. CÀI ĐẶT THUẬT TOÁN TỪ CON SỐ 0 BẰNG PYTHON (GIẢI BÀI TẬP 2)

Đoạn code dưới đây cài đặt đầy đủ thuật toán Hồi quy Logistic bằng **NumPy thuần** (không dùng thư viện có sẵn cho thuật toán), kèm tính năng dự đoán, tính độ chính xác và vẽ đồ thị so sánh 3 tốc độ học (learning rate) trên tập dữ liệu Iris:

```python
import numpy as np
import matplotlib.pyplot as plt
from sklearn.datasets import load_iris

# =====================================================================
# 1. CHUẨN BỊ DỮ LIỆU (2 lớp đầu của Iris: Setosa = 0, Versicolor = 1)
# =====================================================================
iris = load_iris()
X = iris.data[:100, :2]  # Lấy 100 mẫu đầu, 2 đặc trưng đầu để dễ trực quan
y = iris.target[:100]    # Nhãn 0 hoặc 1

# Chuẩn hóa dữ liệu (Feature Scaling) để Gradient Descent hội tụ mượt hơn
X = (X - np.mean(X, axis=0)) / np.std(X, axis=0)

# =====================================================================
# 2. CÀI ĐẶT CÁC HÀM CỐT LÕI CỦA THUẬT TOÁN
# =====================================================================
def sigmoid(s):
    """Hàm kích hoạt Sigmoid: ép mọi số thực về khoảng (0, 1)"""
    return 1.0 / (1.0 + np.exp(-s))

def compute_loss(y, y_hat):
    """Tính hàm mất mát Binary Cross-Entropy"""
    # Cắt chặn y_hat trong [1e-15, 1 - 1e-15] để tránh lỗi toán học log(0)
    y_hat = np.clip(y_hat, 1e-15, 1 - 1e-15)
    return -np.mean(y * np.log(y_hat) + (1 - y) * np.log(1 - y_hat))

def train_logistic_regression(X, y, lr=0.1, epochs=500):
    """Huấn luyện Hồi quy Logistic bằng Batch Gradient Descent"""
    N, d = X.shape
    w = np.zeros(d)       # Khởi tạo trọng số w = [0, 0]
    b = 0.0               # Khởi tạo bias b = 0
    loss_history = []     # Lưu lịch sử hàm mất mát để vẽ đồ thị

    for epoch in range(epochs):
        # Bước 1: Lan truyền xuôi (Tính điểm thô -> Ép qua Sigmoid)
        s = np.dot(X, w) + b
        y_hat = sigmoid(s)

        # Lưu lại giá trị Loss của vòng lặp hiện tại
        loss = compute_loss(y, y_hat)
        loss_history.append(loss)

        # Bước 2: Tính sai lệch và Gradient trung bình
        error = y_hat - y
        dw = (1.0 / N) * np.dot(X.T, error)
        db = (1.0 / N) * np.sum(error)

        # Bước 3: Cập nhật trọng số ngược chiều Gradient
        w = w - lr * dw
        b = b - lr * db

    return w, b, loss_history

def predict(X, w, b, threshold=0.5):
    """Dự đoán nhãn 0 hoặc 1 cho dữ liệu mới"""
    probs = sigmoid(np.dot(X, w) + b)
    return (probs >= threshold).astype(int)

# =====================================================================
# 3. CHẠY THỬ NGHIỆM VỚI 3 LEARNING RATE KHÁC NHAU & VẼ ĐỒ THỊ
# =====================================================================
learning_rates = [0.01, 0.1, 1.0]
plt.figure(figsize=(9, 5))

for lr in learning_rates:
    w, b, losses = train_logistic_regression(X, y, lr=lr, epochs=300)
    y_pred = predict(X, w, b)
    acc = np.mean(y_pred == y) * 100
    print(f"Learning rate = {lr:<4} | Loss cuối = {losses[-1]:.4f} | Accuracy = {acc:.2f}%")
    plt.plot(losses, label=f'lr = {lr} (Loss cuối: {losses[-1]:.3f})')

plt.title('Quá trình giảm hàm mất mát Binary Cross-Entropy theo Epoch')
plt.xlabel('Số vòng lặp (Epoch)')
plt.ylabel('Binary Cross-Entropy Loss')
plt.legend()
plt.grid(True)
plt.show()
```

---

## 12. ƯU ĐIỂM, NHƯỢC ĐIỂM VÀ KHI NÀO NÊN DÙNG HỒI QUY LOGISTIC?

### Ưu điểm:
1. **Đơn giản, huấn luyện cực nhanh:** Không tốn nhiều tài nguyên CPU/RAM, phù hợp làm mô hình nền tảng (baseline) cho mọi bài toán phân lớp.
2. **Đầu ra là xác suất có ý nghĩa:** Giúp dễ dàng tinh chỉnh ngưỡng (threshold) theo nghiệp vụ thực tế (y tế, tài chính).
3. **Khả năng diễn giải cao (Interpretability):** Nhìn vào dấu và độ lớn của trọng số $w_j$, ta biết ngay đặc trưng nào tác động tích cực hay tiêu cực đến kết quả.
4. **Hàm mất mát lồi:** Đảm bảo luôn tìm được nghiệm tối ưu toàn cục.

### Nhược điểm:
1. **Chỉ tạo ra đường biên tuyến tính:** Nếu dữ liệu có hình dáng phức tạp (ví dụ: hình tròn đồng tâm, hình xoắn ốc, bài toán XOR), Hồi quy Logistic thuần túy sẽ bó tay (bị Underfitting) — lúc này cần tạo thêm đặc trưng đa thức hoặc dùng SVM Kernel / Mạng nơ-ron.
2. **Nhạy cảm với đa cộng tuyến:** Nếu hai đặc trưng đầu vào tương quan quá chặt với nhau, trọng số học được có thể thiếu ổn định.

---

## 13. GIẢI CHI TIẾT TOÀN BỘ CÂU HỎI TRẮC NGHIỆM

**Câu 6.1:** Hàm sigmoid $\sigma(z) = 1/(1 + e^{-z})$ có giá trị đầu ra thuộc khoảng nào?
* A. $[0, \infty)$
* B. $(-1, 1)$
* **C. $(0, 1)$**
* D. $[0, 1]$
* **Giải thích:** Hàm Sigmoid chỉ tiến tiệm cận về $0$ và $1$ ở vô cực chứ không bao giờ chạm hẳn $0$ hay $1$, nên tập giá trị là khoảng mở $(0, 1)$.

**Câu 6.2:** Trong logistic regression, hàm mất mát thường dùng là:
* A. Mean Squared Error (MSE)
* **B. Binary Cross-Entropy**
* C. Hinge loss *(Dùng cho SVM)*
* D. Mean Absolute Error
* **Giải thích:** Binary Cross-Entropy (Log Loss) được suy ra từ MLE và là hàm mất mát tiêu chuẩn cho Hồi quy Logistic.

**Câu 6.3:** Điều nào sau đây đúng về hàm mất mát cross-entropy trong logistic regression?
* A. Luôn có nghiệm dạng đóng *(Sai, phải giải lặp bằng Gradient Descent)*
* **B. Là hàm lồi theo tham số mô hình**
* C. Không phân biệt được với MSE
* D. Chỉ dùng cho bài toán đa lớp
* **Giải thích:** Tính lồi (convex) giúp đảm bảo mọi điểm cực tiểu đều là cực tiểu toàn cục, không lo bị kẹt ở cực tiểu địa phương.

**Câu 6.4:** Đạo hàm của $J$ theo $w_j$ trong logistic regression có dạng $\frac{1}{N} \sum_i (\hat{y}_i - y_i) x_{ij}$. Vậy tại điểm dữ liệu được dự đoán đúng với xác suất rất cao ($\hat{y}_i \approx 1$ và $y_i = 1$), gradient đóng góp:
* A. Lớn âm
* B. Lớn dương
* **C. Gần bằng 0**
* D. Bằng 1
* **Giải thích:** Hiệu số $(\hat{y}_i - y_i) \approx 1 - 1 = 0 \implies$ phần tử đóng góp vào Gradient gần bằng $0$, trọng số không cần điều chỉnh thêm cho điểm đã đoán đúng này.

**Câu 6.5:** Mục tiêu của nguyên lý hợp lý cực đại (MLE) trong logistic regression là gì?
* A. Cực tiểu khoảng cách hình học
* **B. Cực đại xác suất quan sát được dữ liệu huấn luyện**
* C. Cực đại margin *(Đây là mục tiêu của SVM)*
* D. Cực tiểu số lượng tham số
* **Giải thích:** MLE tìm tham số $\mathbf{w}$ sao cho xác suất đồng thời $P(\mathbf{y} \mid \mathbf{X}; \mathbf{w})$ đạt giá trị lớn nhất.

**Câu 6.14:** Trong logistic regression, đạo hàm $\frac{\partial J}{\partial w_j} = \frac{1}{N} \sum (\hat{y}_i - y_i) x_{ij}$. Điều gì xảy ra nếu tất cả $x_{ij}$ đều bằng 0?
* **A. Gradient bằng 0, trọng số $w_j$ không thay đổi.**
* B. Gradient bằng vô cùng.
* C. Mô hình tự động thêm bias.
* D. Hàm sigmoid trả về 0.
* **Giải thích:** Khi mọi $x_{ij} = 0$, toàn bộ tổng đạo hàm bằng $0$. Theo công thức $w_j := w_j - \eta \cdot 0$, trọng số $w_j$ giữ nguyên giá trị ban đầu.

**Câu 6.15:** Vì sao hàm mất mát Mean Squared Error ít được dùng cho logistic regression?
* A. Vì MSE luôn dương.
* **B. Vì MSE làm cho bài toán không lồi, dễ kẹt cực tiểu địa phương.**
* C. Vì MSE không khả vi.
* D. Vì MSE chỉ dùng cho hồi quy tuyến tính.
* **Giải thích:** Khi ghép hàm phi tuyến Sigmoid vào MSE, hàm mục tiêu trở nên không lồi (non-convex), tạo ra nhiều cực tiểu địa phương khiến Gradient Descent dễ mắc kẹt.