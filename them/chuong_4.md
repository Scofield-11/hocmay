# CHƯƠNG 4: CÂY QUYẾT ĐỊNH (DECISION TREE - ID3) & HỌC KẾT HỢP (ENSEMBLE LEARNING) — CẨM NANG SIÊU CHI TIẾT

## MỤC LỤC CHƯƠNG 4

1. [Bức tranh tổng quan: Cây quyết định (Decision Tree) là gì?](#1-bức-tranh-tổng-quan-cây-quyết-định-decision-tree-là-gì)
2. [Trái tim của thuật toán ID3: Entropy & Information Gain (Độ lợi thông tin)](#2-trái-tim-của-thuật-toán-id3-entropy--information-gain-độ-lợi-thông-tin)
3. [Thuật toán ID3 (Iterative Dichotomiser 3) hoạt động từng bước](#3-thuật-toán-id3-iterative-dichotomiser-3-hoạt-động-từng-bước)
4. [Ví dụ chạy tay kinh điển: Bài toán "Có đi chơi Tennis không?" (Play Tennis)](#4-ví-dụ-chạy-tay-kinh-điển-bài-toán-có-đi-chơi-tennis-không-play-tennis)
5. [Vấn đề Overfitting ở Cây quyết định & Kỹ thuật Cắt tỉa (Pruning)](#5-vấn-đề-overfitting-ở-cây-quyết-định--kỹ-thuật-cắt-tỉa-pruning)
6. [Học kết hợp (Ensemble Learning): Sức mạnh của trí tuệ tập thể](#6-học-kết-hợp-ensemble-learning-sức-mạnh-của-trí-tuệ-tập-thể)
7. [Kỹ thuật nền tảng: Bootstrapping (Lấy mẫu có hoàn lại)](#7-kỹ-thuật-nền-tảng-bootstrapping-lấy-mẫu-có-hoàn-lại)
8. [Ba đại trụ cột của Học kết hợp: Bagging, Boosting và Stacking](#8-ba-đại-trụ-cột-của-học-kết-hợp-bagging-boosting-và-stacking)
9. [So sánh toàn diện: Bagging vs. Boosting vs. Stacking](#9-so-sánh-toàn-diện-bagging-vs-boosting-vs-stacking)
10. [Cài đặt Decision Tree & Ensemble Learning bằng Python](#10-cài-đặt-decision-tree--ensemble-learning-bằng-python)
11. [Câu hỏi trắc nghiệm & Tự luận ôn tập Chương 4 (Kèm giải thích chi tiết)](#11-câu-hỏi-trắc-nghiệm--tự-luận-ôn-tập-chương-4)

---

## 1. BỨC TRANH TỔNG QUAN: CÂY QUYẾT ĐỊNH (DECISION TREE) LÀ GÌ?

### 1.1. Ẩn dụ trực quan từ đời sống
Hằng ngày, bộ não con người ra quyết định theo đúng cấu trúc của một **Cây quyết định**.
Ví dụ: Sáng Chủ Nhật bạn phân vân *"Hôm nay có nên đi chơi Tennis không?"*:
1. Bạn nhìn ra cửa sổ xem **Thời tiết (`outlook`)**:
   * Nếu **Nhiều mây (`overcast`)** $\implies$ Thời tiết quá mát mẻ, **ĐI CHƠI NGAY (`yes`)**!
   * Nếu **Trời nắng (`sunny`)** $\implies$ Bạn kiểm tra tiếp **Độ ẩm (`humidity`)**:
     * Độ ẩm **Cao (`high`)** (nắng nóng oi bức) $\implies$ **Ở NHÀ (`no`)**.
     * Độ ẩm **Bình thường (`normal`)** $\implies$ **ĐI CHƠI (`yes`)**.
   * Nếu **Trời mưa (`rainy`)** $\implies$ Bạn kiểm tra tiếp **Gió (`wind`)**:
     * Gió **Mạnh (`strong`)** (mưa bão) $\implies$ **Ở NHÀ (`no`)**.
     * Gió **Nhẹ (`weak`)** $\implies$ **ĐI CHƠI (`yes`)**.

### 1.2. Cấu trúc của một Cây quyết định
Một Cây quyết định là một mô hình **Học có giám sát** (chủ yếu dùng cho **Phân lớp**, nhưng cũng dùng được cho Hồi quy) có cấu trúc giống một cái cây lộn ngược gồm 3 thành phần:
* **Nút gốc (Root Node):** Nút nằm trên cùng, chứa toàn bộ tập dữ liệu ban đầu và đặt câu hỏi quan trọng nhất đầu tiên (ví dụ: `outlook?`).
* **Nút trong / Nút quyết định (Internal / Decision Node):** Các nút ở giữa, đại diện cho một phép kiểm tra trên một thuộc tính (ví dụ: `humidity?`, `wind?`). Các nhánh (Edges) đi ra từ nút tương ứng với các giá trị có thể có của thuộc tính đó.
* **Nút lá (Leaf Node):** Các nút ở tận cùng dưới đáy, **không chia nhánh nữa**, chứa **nhãn dự đoán cuối cùng** (ví dụ: `yes` hoặc `no`).

### 1.3. Câu hỏi cốt lõi nhất của thuật toán xây dựng Cây
Với một bảng dữ liệu có 4 thuộc tính (`outlook`, `temperature`, `humidity`, `wind`), **làm sao máy tính biết nên chọn thuộc tính nào đưa lên làm Nút gốc (hỏi trước), thuộc tính nào hỏi sau** để cây ngắn gọn và phân loại chính xác nhất?
$\implies$ Câu trả lời nằm ở **Entropy** và **Information Gain** trong thuật toán **ID3**!

---

## 2. TRÁI TIM CỦA THUẬT TOÁN ID3: ENTROPY & INFORMATION GAIN

### 2.1. Entropy $H(S)$ — Thước đo độ "hỗn loạn / không tinh khiết"

Hãy tưởng tượng bạn có 3 chiếc túi đựng bi Xanh (`yes`) và bi Đỏ (`no`):
* **Túi 1:** $10$ bi Xanh, $0$ bi Đỏ $\implies$ **Tinh khiết tuyệt đối!** Nhắm mắt bốc ra chắc chắn $100\%$ là bi Xanh $\implies$ **Độ hỗn loạn (Entropy) = $0$ (nhỏ nhất)**.
* **Túi 2:** $5$ bi Xanh, $5$ bi Đỏ $\implies$ **Hỗn loạn cực đại!** Tỷ lệ $50/50$, rất khó đoán bốc ra màu gì $\implies$ **Entropy đạt cực đại** (bằng $1$ nếu dùng $\log_2$, hoặc bằng $\ln(2) \approx 0.693$ nếu dùng $\ln$).
* **Túi 3:** $9$ bi Xanh, $1$ bi Đỏ $\implies$ Khá tinh khiết, độ hỗn loạn thấp $\implies$ Entropy nhỏ (gần $0$).

**Công thức toán học của Entropy:**
Cho một tập dữ liệu $S$ gồm $C$ lớp, trong đó tỷ lệ (xác suất) của lớp thứ $c$ là $p_c = \frac{|S_c|}{|S|}$:
$$
H(S) = -\sum_{c=1}^{C} p_c \log(p_c)
$$
*(Quy ước: $0 \log(0) = 0$. Lưu ý về cơ số logarit: Trong sách giáo khoa quốc tế thường dùng $\log_2$, còn trong slide bài giảng của trường dùng logarit tự nhiên $\ln$ — ký hiệu là $\log$. Việc chọn cơ số nào **KHÔNG làm thay đổi thứ tự chọn thuộc tính** của thuật toán ID3!)*

### 2.2. Information Gain $G(x, S)$ — Độ lợi thông tin

Khi ta dùng một thuộc tính $x$ (ví dụ: `outlook`) để chia tập $S$ thành các tập con $S_1, S_2, \dots, S_K$, ta tính **Entropy có trọng số sau khi chia**:
$$
H(x, S) = \sum_{k=1}^{K} \frac{|S_k|}{|S|} H(S_k)
$$

**Độ lợi thông tin (Information Gain)** chính là **mức độ giảm đi của sự hỗn loạn** sau khi ta biết thông tin về thuộc tính $x$:
$$
G(x, S) = H(S) - H(x, S)
$$

* **Ý nghĩa trực quan:**
  * Nếu $G(x, S)$ **càng lớn** $\iff$ $H(x, S)$ **càng nhỏ** $\implies$ Thuộc tính $x$ chia dữ liệu thành các nhánh **càng tinh khiết** (càng phân tách rõ ràng `yes` và `no`).
  * **Nguyên tắc vàng của ID3:** Tại mỗi nút, tính $G(x, S)$ cho tất cả các thuộc tính chưa dùng, rồi chọn thuộc tính có **Information Gain LỚN NHẤT** để phân nhánh!

---

## 3. THUẬT TOÁN ID3 (ITERATIVE DICHOTOMISER 3) HOẠT ĐỘNG TỪNG BƯỚC

Thuật toán **ID3** (do Ross Quinlan đề xuất năm 1986) xây dựng cây theo chiến lược **Tham lam (Greedy)** và **Đệ quy từ trên xuống (Top-Down)**:

```text
HÀM XÂY_DỰNG_CÂY_ID3(Tập dữ liệu S, Tập thuộc tính A):
    1. Kiểm tra điều kiện dừng (Tạo Nút lá):
       - Nếu TẤT CẢ các mẫu trong S đều có CÙNG 1 NHÃN (Entropy = 0):
            => Trả về Nút lá mang nhãn đó.
       - Nếu Tập thuộc tính A RỖNG (đã dùng hết thuộc tính để chia):
            => Trả về Nút lá mang NHÃN PHỔ BIẾN NHẤT trong S (bỏ phiếu đa số).

    2. Chọn thuộc tính tốt nhất để phân chia:
       - Tính Entropy H(S) của nút hiện tại.
       - Với mỗi thuộc tính x trong A:
            Tính Entropy sau khi chia H(x, S) và Độ lợi thông tin G(x, S) = H(S) - H(x, S).
       - Chọn thuộc tính x* có G(x*, S) LỚN NHẤT làm nút quyết định.

    3. Phân nhánh đệ quy:
       - Với mỗi giá trị v của thuộc tính x*:
            Tạo tập con S_v gồm các mẫu trong S có giá trị thuộc tính x* = v.
            Nếu S_v rỗng:
                => Gắn Nút lá mang nhãn phổ biến nhất của S.
            Ngược lại:
                => Gọi đệ quy XÂY_DỰNG_CÂY_ID3(S_v, A \ {x*}) để tạo nhánh con.
```

---

## 4. VÍ DỤ CHẠY TAY KINH ĐIỂN: BÀI TOÁN "PLAY TENNIS" (TỪ SLIDE BÀI GIẢNG)

Cho tập dữ liệu $S$ gồm **$14$ ngày** với 4 thuộc tính (`outlook`, `temperature`, `humidity`, `wind`) và nhãn `play` gồm **$9$ ngày `yes`** và **$5$ ngày `no`**.

*(Ta tính theo công thức dùng logarit tự nhiên $\ln$ y hệt trong slide bài giảng để bạn dễ đối chiếu!)*

### Bước 1: Tính Entropy tại Nút gốc (Root Node)
Tập $S$ có $14$ mẫu ($9$ `yes`, $5$ `no`):
$$
H(S) = -\frac{5}{14}\ln\left(\frac{5}{14}\right) - \frac{9}{14}\ln\left(\frac{9}{14}\right) \approx -0.357(-1.030) - 0.643(-0.442) \approx \mathbf{0.65}
$$
*(Ghi chú: Nếu dùng $\log_2$, $H(S) \approx 0.940$).*

### Bước 2: Thử chia theo thuộc tính `outlook` (gồm 3 giá trị: `sunny`, `overcast`, `rainy`)

1. **Nhánh `outlook = sunny` ($5$ mẫu: ID 1, 2, 8, 9, 11):**
   * Nhìn vào bảng trong slide: có **$3$ `no`** (ID 1, 2, 8) và **$2$ `yes`** (ID 9, 11).
   * Entropy nhánh `sunny`:
     $$H(S_{\text{sunny}}) = -\frac{3}{5}\ln\left(\frac{3}{5}\right) - \frac{2}{5}\ln\left(\frac{2}{5}\right) \approx \mathbf{0.673}$$

2. **Nhánh `outlook = overcast` ($4$ mẫu):**
   * Tất cả **$4$ mẫu đều là `yes`** ($0$ `no`) $\implies$ Tinh khiết $100\%$!
   * Entropy nhánh `overcast`:
     $$H(S_{\text{overcast}}) = -\frac{4}{4}\ln(1) - 0 = \mathbf{0}$$

3. **Nhánh `outlook = rainy` ($5$ mẫu):**
   * Có **$3$ `yes`** và **$2$ `no`**.
   * Entropy nhánh `rainy`:
     $$H(S_{\text{rainy}}) = -\frac{3}{5}\ln\left(\frac{3}{5}\right) - \frac{2}{5}\ln\left(\frac{2}{5}\right) \approx \mathbf{0.673}$$

* **Tính Entropy sau khi chia theo `outlook`:**
  $$H(\text{outlook}, S) = \frac{5}{14}(0.673) + \frac{4}{14}(0) + \frac{5}{14}(0.673) \approx \mathbf{0.481}$$
* **Độ lợi thông tin của `outlook`:**
  $$G(\text{outlook}, S) = 0.65 - 0.481 = \mathbf{0.169}$$

### Bước 3: So sánh với 3 thuộc tính còn lại
Làm hoàn toàn tương tự cho 3 thuộc tính còn lại, ta thu được:
* $G(\text{outlook}, S) \approx \mathbf{0.169}$ **(Lớn nhất!)**
* $G(\text{humidity}, S) \approx 0.105$
* $G(\text{wind}, S) \approx 0.033$
* $G(\text{temperature}, S) \approx 0.020$

$\implies$ **Chốt chọn `outlook` làm Nút gốc (Root Node)!**

### Bước 4: Đi tiếp vào nhánh con `outlook = sunny`
* Nhánh `overcast` đã có $H = 0$ (toàn `yes`) $\implies$ Trở thành **Nút lá `yes`**, dừng lại!
* Xét nhánh `sunny` gồm $5$ mẫu (ID 1, 2, 8, 9, 11):
  * Quan sát bảng của slide cho nhánh `sunny`:
    * Khi `humidity = high` (ID 1, 2, 8) $\implies$ cả $3$ mẫu đều là **`no`** ($H = 0$).
    * Khi `humidity = normal` (ID 9, 11) $\implies$ cả $2$ mẫu đều là **`yes`** ($H = 0$).
  * $\implies$ Thuộc tính `humidity` chia nhánh `sunny` tinh khiết $100\%$ ($H(\text{humidity}, S_{\text{sunny}}) = 0$, đạt Information Gain tối đa)!
  * Do đó, dưới nhánh `sunny`, ta chọn nút **`humidity`** với 2 nút lá: `high -> no` và `normal -> yes`.
* Làm tương tự với nhánh `rainy`, ta sẽ chọn nút **`wind`** với 2 nút lá: `strong -> no` và `weak -> yes`.

**Cây quyết định hoàn chỉnh thu được:**
```text
                  [ outlook ]
                 /     |     \
           sunny   overcast   rainy
            /          |         \
     [ humidity ]    (yes)     [ wind ]
      /      \                  /    \
   high    normal           strong   weak
    |         |               |        |
  (no)      (yes)           (no)     (yes)
```

---

## 5. VẤN ĐỀ OVERFITTING Ở CÂY QUYẾT ĐỊNH & KỸ THUẬT CẮT TỈA (PRUNING)

### 5.1. Tại sao Cây quyết định rất dễ bị Overfitting?
Nếu bạn cứ để thuật toán ID3 chạy tự do đến khi mọi nút lá đều tinh khiết $100\%$, cây sẽ mọc **cực kỳ sâu và rậm rạp**, thậm chí tạo ra những nút lá chỉ chứa đúng $1$ điểm dữ liệu nhiễu (outlier).
$\implies$ Kết quả: **High Variance (Phương sai cao)** — Train Error $= 0\%$, nhưng đoán cực tệ trên dữ liệu mới (Overfitting)!

### 5.2. Giải pháp: Cắt tỉa cây (Pruning)
Để chống Overfitting cho Cây quyết định, ta có 2 cách:
1. **Tiền cắt tỉa (Pre-pruning):** Đặt luật dừng sớm trong lúc đang mọc cây:
   * Giới hạn **độ sâu tối đa** của cây (`max_depth`).
   * Quy định **số lượng mẫu tối thiểu** trong một nút mới được phép chia tiếp (`min_samples_split`).
   * Chỉ chia nếu Information Gain vượt qua một ngưỡng tối thiểu.
2. **Hậu cắt tỉa (Post-pruning):** Cứ để cây mọc đầy đủ, sau đó duyệt từ dưới lá lên trên, cắt bỏ những nhánh con không giúp cải thiện sai số trên tập **Validation Set**.

---

## 6. HỌC KẾT HỢP (ENSEMBLE LEARNING): SỨC MẠNH CỦA TRÍ TUỆ TẬP THỂ

### 6.1. Tư tưởng cốt lõi
Nếu không dùng Học kết hợp, bạn phải mất rất nhiều công sức thử hàng loạt mô hình khác nhau, rồi tinh chỉnh siêu tham số (hyperparameter) để chọn ra **1 mô hình đơn lẻ** tốt nhất.

**Tư tưởng của Học kết hợp (Ensemble Learning):** *"Một cây làm chẳng nên non, ba cây chụm lại nên hòn núi cao."*
Thay vì dựa vào 1 mô hình duy nhất, ta **kết hợp nhiều mô hình "học yếu" (weak learners)** lại với nhau để tạo ra một **mô hình "học mạnh" (strong learner)** có độ chính xác cao hơn và ổn định hơn bất kỳ mô hình đơn lẻ nào!

### 6.2. Hiểu sâu về Mô hình "Yếu" — Bias-Variance Tradeoff
Trong bài giảng, các mô hình đơn lẻ bị coi là **"yếu"** thường mắc phải 1 trong 2 căn bệnh kinh điển:
1. **High Bias (Độ chệch cao — Underfitting):** Mô hình quá đơn giản (ví dụ: một cây quyết định chỉ sâu $1$ tầng — *Decision Stump*), dự đoán sai lệch rất nhiều so với giá trị thực tế ngay cả trên tập huấn luyện.
2. **High Variance (Phương sai cao — Overfitting):** Mô hình quá phức tạp (ví dụ: một cây quyết định mọc sâu không cắt tỉa), đoán đúng $100\%$ trên tập train nhưng cực kỳ nhạy cảm với dữ liệu mới (đoán kém trên tập test).

$\implies$ Học kết hợp sinh ra để chữa 2 căn bệnh này:
* **Bagging** chuyên trị **High Variance** (giảm Overfitting).
* **Boosting** chuyên trị **High Bias** (giảm Underfitting, tăng mạnh độ chính xác).

---

## 7. KỸ THUẬT NỀN TẢNG: BOOTSTRAPPING (LẤY MẪU CÓ HOÀN LẠI)

Trước khi hiểu Bagging, bạn bắt buộc phải hiểu **Bootstrapping**!

### 7.1. Ẩn dụ bốc bóng trong giỏ (Từ Slide bài giảng)
Giả sử bạn có một chiếc giỏ chứa $5$ quả bóng được đánh nhãn: `A, B, C, D, E`.
Bạn thực hiện quy trình **Lấy mẫu có hoàn lại (Sampling with replacement)**:
1. Nhắm mắt bốc ngẫu nhiên $1$ quả bóng (ví dụ được `C`), ghi lại nhãn `C`, sau đó **BỎ LẠI quả bóng `C` vào trong giỏ**.
2. Tiếp tục bốc ngẫu nhiên quả thứ 2 (ví dụ được `D`), ghi lại rồi **BỎ LẠI vào giỏ**.
3. Cứ lặp lại như vậy cho đến khi đủ kích thước mẫu mong muốn (ví dụ kích thước $12$):
   $$\text{Kết quả mẫu Bootstrap: } \quad \text{C, D, E, E, A, B, C, B, A, E, A, D}$$

### 7.2. Các bước chính của Bootstrap Method
1. Sinh ra các mẫu con (**Bootstrap sampling**) ngẫu nhiên **có hoàn lại** kích thước $n$ từ tập dữ liệu ban đầu. *(Vì có hoàn lại nên một số mẫu sẽ xuất hiện nhiều lần, còn một số mẫu sẽ không xuất hiện lần nào — gọi là mẫu Out-of-Bag).*
2. Tính các thông số thống kê đặc trưng (mean, standard deviation, confident interval...) hoặc huấn luyện mô hình trên từng mẫu con đó.
3. Lặp lại Bước 1 và Bước 2 với số lần lớn (thường trên $1.000$ lần trong thống kê, hoặc $100\text{–}500$ lần trong Học máy).
4. Tổng hợp các ước lượng thu được để đánh giá độ chính xác hoặc đưa ra dự đoán cuối cùng ổn định hơn.

---

## 8. BA ĐẠI TRỤ CỘT CỦA HỌC KẾT HỢP: BAGGING, BOOSTING VÀ STACKING

### 8.1. Bagging (Bootstrap Aggregating)

* **Cách hoạt động:**
  1. Từ tập dữ liệu gốc, dùng kỹ thuật **Bootstrapping** tạo ra $M$ tập dữ liệu con khác nhau (`Sample 1`, `Sample 2`, ..., `Sample M`).
  2. Xây dựng $M$ mô hình (**thường là CÙNG LOẠI**, ví dụ $100$ Cây quyết định) và huấn luyện chúng **ĐỘC LẬP và SONG SONG** với nhau trên từng tập con.
  3. Khi có dữ liệu mới, cả $M$ mô hình cùng dự đoán rồi gộp kết quả lại:
     * **Bài toán Phân lớp:** **Bỏ phiếu theo đa số (Majority Voting)** — lớp nào được nhiều mô hình chọn nhất thì thắng.
     * **Bài toán Hồi quy:** Tính **trung bình cộng (Averaging)** các giá trị dự đoán.

* **Thuật toán nổi tiếng nhất của Bagging:** **Random Forest (Rừng ngẫu nhiên)**!
  * *Random Forest = Bagging + Cây quyết định + Chọn ngẫu nhiên tập con đặc trưng ở mỗi nút chia.* Nhờ sự ngẫu nhiên kép này, các cây trong rừng rất đa dạng, không bị giống nhau, giúp **giảm Phương sai (Variance / Overfitting) cực kỳ hiệu quả**!

### 8.2. Boosting (Tăng cường tuần tự)

* **Ẩn dụ trực quan:** Giống như một học sinh ôn thi qua nhiều vòng. Vòng 1 làm bài thi thử sai 5 câu $\rightarrow$ Vòng 2 thầy giáo **tô đỏ (tăng trọng số)** 5 câu làm sai đó để học sinh tập trung học kỹ hơn. Vòng 2 lại sai 2 câu khác $\rightarrow$ Vòng 3 lại tô đỏ 2 câu đó... Cứ thế, phiên bản sau ngày càng giỏi hơn phiên bản trước!

* **Cách hoạt động:**
  1. Xây dựng một chuỗi các mô hình (**thường là CÙNG LOẠI**, ví dụ các cây quyết định rất nông — *weak learners*) được huấn luyện **TUẦN TỰ (nối tiếp nhau)** chứ không song song.
  2. Ban đầu, tất cả các mẫu dữ liệu có **trọng số bằng nhau**.
  3. **Mỗi mô hình sau sẽ học cách sửa những lỗi sai (error) của mô hình trước** bằng cách cập nhật trọng số dữ liệu:
     * Các mẫu mà mô hình trước **dự đoán ĐÚNG** $\implies$ giữ nguyên (hoặc giảm) trọng số.
     * Các mẫu mà mô hình trước **dự đoán SAI** $\implies$ **TĂNG TRỌNG SỐ** lên để ép mô hình tiếp theo phải chú ý sửa sai bằng được!
  4. Kết hợp dự đoán của chuỗi mô hình (hoặc lấy mô hình cải tiến cuối cùng trong chuỗi) để trả về kết quả vượt trội.

* **Các thuật toán Boosting nổi tiếng nhất:** **AdaBoost**, **Gradient Boosting**, **XGBoost**, **LightGBM**, **CatBoost** (những "ông vua" thống trị các cuộc thi dữ liệu bảng trên Kaggle!).

### 8.3. Stacking (Stacked Generalization — Xếp chồng)

* **Ẩn dụ trực quan:** Một hội đồng gồm 3 chuyên gia **khác chuyên môn** (ví dụ: 1 bác sĩ Nội khoa, 1 bác sĩ Ngoại khoa, 1 bác sĩ Chẩn đoán hình ảnh) cùng độc lập chẩn đoán bệnh cho bệnh nhân. Sau đó, một **Vị Trưởng khoa (Meta-model / Supervisor model)** sẽ lắng nghe chẩn đoán của cả 3 người và **tự học cách kết hợp ý kiến của họ** (biết ai giỏi ca nào để tin tưởng hơn) nhằm đưa ra phán quyết cuối cùng!

* **Cách hoạt động:**
  1. **Tầng 1 (Base Models):** Xây dựng một số mô hình **thường là KHÁC LOẠI** (ví dụ: Model 1 là *Decision Tree*, Model 2 là *Logistic Regression*, Model 3 là *SVM*) và huấn luyện chúng **độc lập** trên tập dữ liệu.
  2. **Tầng 2 (Meta-model / Supervisor Model):** Lấy **đầu ra dự đoán** của các mô hình Tầng 1 làm **đầu vào (features)** để huấn luyện một mô hình cấp cao gọi là **Meta-model**.
  3. Meta-model sẽ tự động học cách kết hợp kết quả dự báo của các mô hình Tầng 1 một cách tối ưu nhất thay vì chỉ lấy trung bình hay bỏ phiếu đơn giản.

---

## 9. SO SÁNH TOÀN DIỆN: BAGGING VS. BOOSTING VS. STACKING

| Tiêu chí so sánh | Bagging | Boosting | Stacking |
| :--- | :--- | :--- | :--- |
| **Loại mô hình thành phần** | Thường **CÙNG LOẠI** (homogeneous, vd: các Decision Tree sâu). | Thường **CÙNG LOẠI** (homogeneous, vd: các Decision Tree nông). | Thường **KHÁC LOẠI** (heterogeneous, vd: Tree + SVM + Logistic). |
| **Cách thức huấn luyện** | **Độc lập và Song song** (tận dụng tốt đa nhân CPU). | **Tuần tự / Nối tiếp** (mô hình sau phụ thuộc lỗi của mô hình trước). | Các base model huấn luyện **độc lập**, sau đó huấn luyện **Meta-model**. |
| **Dữ liệu huấn luyện** | Lấy mẫu **Bootstrap** (ngẫu nhiên có hoàn lại). | Dùng toàn bộ dữ liệu nhưng **cập nhật trọng số mẫu** (tăng trọng số mẫu đoán sai). | Base model học trên dữ liệu gốc; Meta-model học trên **kết quả dự đoán** của base model. |
| **Cách kết hợp kết quả** | Bỏ phiếu đa số (Phân lớp) hoặc Trung bình cộng (Hồi quy). | Tổng có trọng số của chuỗi mô hình / Mô hình cuối cùng. | Dùng **Meta-model** học cách kết hợp tối ưu. |
| **Mục tiêu giảm sai số** | Giảm **Variance** (chống Overfitting). | Giảm **Bias** (chống Underfitting, tăng độ chính xác). | Tối ưu hóa tổng thể cả Bias và Variance. |
| **Ví dụ tiêu biểu** | Random Forest | AdaBoost, Gradient Boosting, XGBoost | StackingClassifier (Tree + SVM + Logistic $\to$ Meta) |

---

## 10. CÀI ĐẶT DECISION TREE & ENSEMBLE LEARNING BẰNG PYTHON

```python
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import (
    RandomForestClassifier,
    AdaBoostClassifier,
    StackingClassifier
)
from sklearn.linear_model import LogisticRegression
from sklearn.svm import SVC
from sklearn.metrics import accuracy_score

# 1. Tải dữ liệu thực tế (Phân loại ung thư vú: Ác tính / Lành tính)
data = load_breast_cancer()
X_train, X_test, y_train, y_test = train_test_split(
    data.data, data.target, test_size=0.2, random_state=42
)

# 2. Mô hình đơn lẻ: Cây quyết định ID3 (dùng tiêu chí 'entropy')
dt = DecisionTreeClassifier(criterion='entropy', max_depth=4, random_state=42)
dt.fit(X_train, y_train)
print(f"1. Decision Tree (ID3 đơn lẻ)  | Accuracy = {accuracy_score(y_test, dt.predict(X_test))*100:.2f}%")

# 3. Bagging: Random Forest (100 cây chạy song song)
rf = RandomForestClassifier(n_estimators=100, random_state=42)
rf.fit(X_train, y_train)
print(f"2. Bagging (Random Forest)     | Accuracy = {accuracy_score(y_test, rf.predict(X_test))*100:.2f}%")

# 4. Boosting: AdaBoost (50 cây yếu học sửa lỗi tuần tự)
ada = AdaBoostClassifier(n_estimators=50, random_state=42)
ada.fit(X_train, y_train)
print(f"3. Boosting (AdaBoost)         | Accuracy = {accuracy_score(y_test, ada.predict(X_test))*100:.2f}%")

# 5. Stacking: Kết hợp 3 mô hình khác loại + Meta-model là Logistic Regression
base_models = [
    ('dt', DecisionTreeClassifier(max_depth=4, random_state=42)),
    ('rf', RandomForestClassifier(n_estimators=50, random_state=42)),
    ('svm', SVC(probability=True, random_state=42))
]
stacking = StackingClassifier(
    estimators=base_models,
    final_estimator=LogisticRegression()
)
stacking.fit(X_train, y_train)
print(f"4. Stacking (DT + RF + SVM)    | Accuracy = {accuracy_score(y_test, stacking.predict(X_test))*100:.2f}%")
```

---

## 11. CÂU HỎI TRẮC NGHIỆM & TỰ LUẬN ÔN TẬP CHƯƠNG 4

**Câu 4.1:** Trong thuật toán ID3 xây dựng Cây quyết định, giá trị **Entropy $H(S)$ bằng $0$** khi nào?
* A. Khi số lượng mẫu của các lớp trong $S$ bằng nhau tuyệt đối.
* **B. Khi tất cả các mẫu trong tập $S$ đều thuộc cùng một lớp duy nhất (tinh khiết $100\%$).**
* C. Khi tập dữ liệu $S$ có quá nhiều thuộc tính.
* D. Khi cây đạt độ sâu tối đa.
* **Giải thích:** Entropy đo độ hỗn loạn. Khi mọi mẫu đều thuộc 1 lớp ($p_1 = 1$, các $p_i$ khác $= 0$), ta có $H(S) = -1 \cdot \log(1) = 0$.

**Câu 4.2:** Thuật toán ID3 chọn thuộc tính để phân nhánh tại mỗi nút dựa trên tiêu chí nào?
* A. Chọn thuộc tính có Entropy sau khi chia lớn nhất.
* **B. Chọn thuộc tính có Độ lợi thông tin (Information Gain) lớn nhất.**
* C. Chọn ngẫu nhiên một thuộc tính.
* D. Chọn thuộc tính có ít giá trị nhất.
* **Giải thích:** ID3 tìm thuộc tính làm giảm độ hỗn loạn nhiều nhất, tức là $G(x, S) = H(S) - H(x, S)$ lớn nhất.

**Câu 4.3:** Bản chất của kỹ thuật **Bootstrapping** trong Học kết hợp là gì?
* A. Chia tập dữ liệu thành $k$ phần không giao nhau.
* B. Loại bỏ các điểm dữ liệu nhiễu.
* **C. Lấy mẫu ngẫu nhiên có hoàn lại (sampling with replacement) từ tập dữ liệu ban đầu.**
* D. Tăng trọng số cho các mẫu dự đoán sai.
* **Giải thích:** Bootstrapping bốc ngẫu nhiên từng mẫu rồi bỏ lại vào giỏ trước khi bốc tiếp, tạo ra các tập con mới có cùng kích thước với tập gốc.

**Câu 4.4:** Điểm khác biệt cốt lõi nhất giữa **Bagging** và **Boosting** là gì?
* A. Bagging dùng mô hình khác loại, Boosting dùng mô hình cùng loại.
* **B. Bagging huấn luyện các mô hình độc lập và song song trên mẫu Bootstrap; Boosting huấn luyện tuần tự, mô hình sau tập trung sửa lỗi sai của mô hình trước.**
* C. Bagging chỉ dùng cho Hồi quy, Boosting chỉ dùng cho Phân lớp.
* D. Bagging làm tăng Variance, Boosting làm tăng Bias.
* **Giải thích:** Bagging chạy song song để giảm Variance; Boosting chạy tuần tự và tăng trọng số mẫu sai để giảm Bias.

**Câu 4.5:** Trong mô hình học kết hợp **Stacking**, vai trò của **Meta-model (Supervisor model)** là gì?
* A. Tạo ra các mẫu Bootstrap cho các mô hình con.
* B. Tăng trọng số cho các mẫu bị dự đoán sai.
* **C. Học cách kết hợp kết quả dự báo của các mô hình độc lập ở tầng dưới một cách tối ưu nhất.**
* D. Cắt tỉa các nhánh thừa của Cây quyết định.
* **Giải thích:** Meta-model nhận đầu ra của các base model (thường khác loại) làm đầu vào để học cách tổng hợp phán quyết cuối cùng.

**Câu 4.6 (Tự luận):** Vì sao nói Học kết hợp có thể khắc phục nhược điểm của các mô hình đơn lẻ ("yếu")?
* **Gợi ý trả lời:** Các mô hình đơn lẻ thường gặp hiện tượng *High Bias* (dự đoán sai lệch nhiều, Underfitting) hoặc *High Variance* (đoán tốt trên tập train nhưng kém trên tập test, Overfitting). Bằng cách kết hợp nhiều mô hình yếu:
  * **Bagging** (như Random Forest) lấy trung bình/bỏ phiếu từ nhiều mô hình độc lập giúp triệt tiêu sự dao động ngẫu nhiên $\implies$ giảm mạnh **Variance**.
  * **Boosting** (như AdaBoost) huấn luyện tuần tự, tăng trọng số các mẫu đoán sai để mô hình sau sửa lỗi cho mô hình trước $\implies$ giảm mạnh **Bias**.
  * **Stacking** kết hợp sức mạnh của nhiều loại thuật toán khác nhau thông qua Meta-model $\implies$ nâng cao hiệu năng tổng thể vượt trội so với từng mô hình riêng lẻ.