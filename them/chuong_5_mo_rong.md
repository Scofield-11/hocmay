# Cẩm nang Lý thuyết Siêu Chi tiết Chương 4: Cây Quyết định — ID3 (4.1) & CART (4.2)

> **Hướng dẫn xem trong VS Code:** Mở tệp và nhấn `Ctrl + Shift + V` (Windows/Linux) hoặc `Cmd + Shift + V` (macOS) để bật **Markdown Preview**.
>
> **Mục tiêu của tài liệu này:** Giải thích **mọi thuật ngữ chuyên ngành** và **mọi công thức toán** trong Chương 4 (Slide 4.1 ID3, Slide 4.2 CART, Sách Bài tập Học máy v6 — Chương 5: BT 5.1 – 5.25) bằng ngôn ngữ đời thường kèm ví dụ cụ thể, để người không có nền tảng toán sâu vẫn hiểu tường tận bản chất và tự tin trả lời vấn đáp.

---

## Mục lục

1. [Tổng quan: Cây quyết định là gì? (Giải thích từ con số 0)](#1-tong-quan)
2. [Mục 4.1: Thuật toán ID3 — Entropy & Information Gain](#2-muc-41-id3)
3. [Mục 4.2: Thuật toán CART — Gini Impurity & Giảm phương sai](#3-muc-42-cart)
4. [Cắt tỉa cây (Pruning) — Chữa bệnh "học vẹt" cho cây](#4-cat-tia-cay)
5. [Bảng so sánh ID3 vs CART, Chuyện "Chuẩn hóa dữ liệu" & Đáp án Vấn đáp](#5-so-sanh-van-dap)

---

## 1. Tổng quan: Cây quyết định là gì? (Giải thích từ con số 0) {#1-tong-quan}

### 1.1. Trực giác đời thường: Trò chơi "Hỏi – Đáp" mỗi ngày

Trước khi đụng tới toán học, hãy nghĩ về cách bạn quyết định **“Hôm nay có nên đi chơi cầu lông ngoài trời không?”**:

```text
                    [ Trời có mưa không? ]          <-- Nút gốc (Root node)
                     /                  \
                  Có                     Không      <-- Nhánh (Branch)
                 /                         \
        (Lá: Ở NHÀ)                [ Gió có mạnh không? ]   <-- Nút nội (Internal node)
                                    /                  \
                                 Mạnh                  Nhẹ
                                 /                       \
                            (Lá: Ở NHÀ)               (Lá: ĐI CHƠI)   <-- Nút lá (Leaf node)
```

Sơ đồ trên chính là một **Cây quyết định (Decision Tree)**! Trong Học máy, thay vì con người tự vẽ sơ đồ `nếu – thì` đó, ta đưa cho máy tính một bảng dữ liệu lịch sử (ví dụ ghi chép 14 ngày đi chơi trong quá khứ), và **máy tính sẽ tự động dựng ra cái cây tối ưu nhất**.

### 1.2. Giải mã các thuật ngữ cơ bản ngay từ đầu

* **Học có giám sát (Supervised Learning):** Là kiểu học mà bảng dữ liệu đưa cho máy **có sẵn cột đáp án** (gọi là **nhãn** $y$). Máy nhìn các cột thông tin đầu vào (gọi là **thuộc tính / đặc trưng** $X$, như *Thời tiết, Gió, Độ ẩm*) để học cách đoán ra cột đáp án $y$ (*Có đi chơi hay Không*).
* **Phân loại (Classification) vs Hồi quy (Regression):**
  * **Phân loại:** Cột đáp án $y$ là **tên nhóm / danh mục** (ví dụ: *Có / Không*, *Đậu / Trượt*, *Chó / Mèo*).
  * **Hồi quy:** Cột đáp án $y$ là **con số thực đo đếm liên tục** (ví dụ: *giá nhà $3{,}5$ tỷ*, *nhiệt độ $28{,}4^\circ\text{C}$*, *cân nặng $55\text{ kg}$*).
* **Cấu tạo 4 phần của cây:**
  1. **Nút gốc (Root node):** Câu hỏi quan trọng nhất nằm trên cùng, nhận toàn bộ dữ liệu ban đầu.
  2. **Nút nội / Nút quyết định (Internal node):** Nút đặt câu hỏi để chia tiếp dữ liệu (ví dụ: *Gió có mạnh không?*).
  3. **Nhánh (Branch):** Đường rẽ tương ứng với câu trả lời (*Mạnh* rẽ trái, *Nhẹ* rẽ phải).
  4. **Nút lá (Leaf node):** Điểm cụt ở dưới cùng không hỏi thêm nữa, nơi cây chốt kết quả dự đoán:
     * Nếu là bài **Phân loại:** Trong lá có nhóm nào đông nhất thì đoán nhóm đó (**bầu đa số**). Công thức: $\hat{c}_{\text{leaf}} = \arg\max_c n_c$ (đọc là: *chọn lớp $c$ có số lượng mẫu $n_c$ lớn nhất*).
     * Nếu là bài **Hồi quy:** Lấy **trung bình cộng** của tất cả các con số $y$ rơi vào lá đó. Công thức: $\bar{y}_{\text{leaf}} = \frac{1}{n}\sum_{i \in \text{leaf}} y_i$.

### 1.3. Hai thuật ngữ nghe "hàn lâm" nhưng cực dễ hiểu

* **Phân hoạch không gian song song với các trục tọa độ:**
  * *Dịch sang tiếng đời thường:* Hãy tưởng tượng dữ liệu của bạn là các hạt đậu xanh (Đậu) và đậu đỏ (Trượt) rải trên một cái khay hình chữ nhật (trục ngang là *Số giờ học*, trục đứng là *Điểm chuyên cần*). Mỗi câu hỏi của cây (như `Giờ học <= 5`) giống như **một nhát dao cắt thẳng đứng hoặc nằm ngang** chia cái khay thành các ô chữ nhật nhỏ hơn. Cắt vài nhát là ta khoanh vùng được ô nào toàn đậu xanh, ô nào toàn đậu đỏ!
* **Thuật toán tham lam từ trên xuống (Top-Down Greedy):**
  * *Dịch sang tiếng đời thường:* "Tham lam" ở đây nghĩa là **nhìn ngắn hạn, thấy gì tốt nhất ngay trước mắt thì chọn luôn**. Tại mỗi nút, máy chọn câu hỏi chia sạch dữ liệu nhất *ngay lúc đó* mà không tính thử trước hàng triệu phương án kết hợp ở các tầng sâu hơn (vì tính hết mọi phương án sẽ mất hàng tỷ năm — trong khoa học máy tính gọi là bài toán khó *NP-hard*).

---

## 2. Mục 4.1: Thuật toán ID3 — Entropy & Information Gain {#2-muc-41-id3}

Thuật toán **ID3** (*Iterative Dichotomiser 3*, do Ross Quinlan đề xuất) là thuật toán dựng cây **chỉ dùng cho bài toán Phân loại** và **chỉ dùng trực tiếp cho thuộc tính rời rạc (dạng chữ/nhóm)** như *Nắng, Mưa, Âm u*.

Vấn đề đặt ra cho ID3: *Trong bảng dữ liệu có 4 cột (Thời tiết, Nhiệt độ, Độ ẩm, Gió), làm sao máy biết nên chọn cột nào đặt lên làm Nút gốc hỏi trước?* Để trả lời, ID3 dùng 2 công cụ: **Entropy** và **Information Gain**.

---

### 2.1. Ôn nhanh Logarit ($\log_2$ và $\ln$) cho người quên toán cấp 3

Trong công thức Entropy có dấu $\log$, bạn chỉ cần nhớ đúng 1 câu:
* **$\log_2(a)$** hỏi rằng: *"Số $2$ mũ mấy thì ra $a$?"*
  * Ví dụ: $\log_2(8) = 3$ (vì $2^3 = 8$); $\log_2(1) = 0$ (vì $2^0 = 1$); $\log_2(0{,}5) = \log_2(1/2) = -1$ (vì $2^{-1} = 0{,}5$).
* **$\ln(a)$** (logarit tự nhiên) cũng y hệt, chỉ đổi số $2$ thành hằng số $e \approx 2{,}71828$: *"Số $e$ mũ mấy thì ra $a$?"*.
* **Điểm chốt cần nhớ:** Với mọi xác suất $p$ nằm giữa $0$ và $1$ (như $0{,}5$; $0{,}7$), kết quả $\log_2(p)$ hay $\ln(p)$ **luôn là số ÂM**. Vì thế lát nữa trong công thức Entropy người ta phải đặt **dấu trừ ($-$)** ở đằng trước để biến nó thành số dương!

---

### 2.2. Entropy $H(S)$ — Chiếc nhiệt kế đo độ "hỗn loạn & phân vân"

#### Trực giác đời thường: Bốc bi trong 3 chiếc hộp
Giả sử bạn có 3 chiếc hộp kín đựng 14 viên bi Xanh (`Yes`) và Đỏ (`No`), bạn chuẩn bị nhắm mắt bốc 1 viên:

1. **Hộp 1 (14 Xanh, 0 Đỏ — Thuần $100\%$):** Chưa thò tay vào bạn đã biết chắc chắn $100\%$ bốc ra bi Xanh. Không có chút phân vân hay bất ngờ nào $\implies$ **Entropy $= 0$** (tuyệt đối sạch/thuần).
2. **Hộp 2 (13 Xanh, 1 Đỏ — Rất lệch):** Hầu như chắc chắn là bi Xanh, chỉ hơi lăn tăn một xíu $\implies$ **Entropy rất nhỏ**.
3. **Hộp 3 (7 Xanh, 7 Đỏ — Chia đôi $50\%$ – $50\%$):** Bạn phân vân tột độ, đoán Xanh hay Đỏ đều có $50\%$ cơ hội sai $\implies$ **Entropy đạt đỉnh cực đại** (hỗn loạn nhất).

> **Tóm lại:** **Entropy** là con số đo **mức độ hỗn loạn (hay độ bất định)** của các nhãn trong một nhóm dữ liệu $S$. Mục tiêu của cây quyết định là chia nhỏ dữ liệu sao cho Entropy giảm dần về **$0$**!

#### Công thức Entropy và giải phẫu từng ký hiệu

$$H_b(S) = -\sum_{k : p_k > 0} p_k \log_b(p_k)$$

* **Đọc công thức thành lời:** *Entropy cơ số $b$ của tập dữ liệu $S$ bằng dấu trừ của tổng (trên tất cả các lớp có mặt trong $S$): lấy tỷ lệ $p_k$ của từng lớp nhân với logarit cơ số $b$ của chính $p_k$ đó.*
* **Giải phẫu từng mảnh:**
  * **$S$:** Tập hợp các dòng dữ liệu đang nằm ở nút hiện tại (gồm tổng cộng $N$ dòng).
  * **$\sum$ (dấu Sigma):** Ký hiệu của phép **cộng dồn** qua tất cả các lớp $k$ (ví dụ có 2 lớp `Có` và `Không` thì cộng 2 số hạng; có 3 lớp thì cộng 3 số hạng).
  * **$p_k = \frac{n_k}{N}$:** Tỷ lệ phần trăm (xác suất thực nghiệm) của lớp $k$ trong nút $S$. Tổng tất cả các $p_k$ luôn cộng lại bằng $1$.
  * **$-\log_b(p_k)$:** Gọi là **độ bất ngờ (lượng thông tin)**. Nếu một lớp rất hiếm ($p_k = 0{,}01$) mà bất ngờ xuất hiện thì $-\log_2(0{,}01) \approx 6{,}64$ (bất ngờ lớn); nếu lớp chắc chắn xảy ra ($p_k = 1$) thì $-\log_2(1) = 0$ (không bất ngờ gì).
  * **Chú ý điều kiện $p_k > 0$:** Nếu một lớp không có mẫu nào trong nút ($p_k = 0$), ta **bỏ qua không tính** (quy ước toán học $0 \log 0 = 0$).
* **Giới hạn của Entropy cho $C$ lớp:**
  $$0 \le H_b(S) \le \log_b(C)$$
  * *Bẫy hay gặp:* Đừng nói *"Entropy không bao giờ lớn hơn 1"*! Mốc $1\text{ bit}$ chỉ là trần cực đại khi có **2 lớp** ($\log_2 2 = 1$). Nếu bài toán có **4 lớp** chia đều $25\%$ mỗi lớp, Entropy đạt tới $\log_2 4 = 2\text{ bit}$.

#### Quy ước đơn vị trên lớp: `bit` ($\log_2$) vs `nat` ($\ln$)
Đừng giật mình khi thấy Slide trên lớp ra số `0,6518` còn Sách giáo khoa ra `0,9403` cho cùng một bảng dữ liệu — hai con số này giống hệt việc đo chiều cao bằng **mét** hay bằng **xăng-ti-mét**:

| Cách bấm máy tính | Công thức | Tên đơn vị | Đỉnh 2 lớp ($50/50$) | Xuất hiện ở đâu? |
| :--- | :--- | :---: | :---: | :--- |
| Dùng $\log_2$ | $H_2(S) = -\sum p_k \log_2 p_k$ | **bit** | $1{,}0000\text{ bit}$ | Sách giáo khoa & Sách bài tập (BT 5.1, 5.14) |
| Dùng $\ln$ (cơ số $e$) | $H_e(S) = -\sum p_k \ln p_k$ | **nat** | $\ln 2 \approx 0{,}6931\text{ nat}$ | **Slide bài giảng 4.1 trên lớp** |

**Đổi qua lại cực nhanh:** $H_2(S) = \frac{H_e(S)}{\ln 2}$ và $H_e(S) = H_2(S) \times \ln 2$ (với $\ln 2 \approx 0{,}693147$). Vì chỉ khác nhau phép nhân/chia một hằng số dương, **dùng $\log_2$ hay $\ln$ đều chọn ra đúng cùng một thuộc tính**, miễn là bạn không trộn lẫn hai phím bấm trong cùng một bài!

#### Ví dụ tính tay Entropy từng bước
1. **Bảng thời tiết 14 ngày (Slide 4.1):** Có $9$ ngày `Yes` và $5$ ngày `No` $\implies p_{\text{Yes}} = \frac{9}{14}$, $p_{\text{No}} = \frac{5}{14}$.
   * Bấm theo **nat ($\ln$ — khớp số trên Slide)**:
     $$H_e(S) = -\frac{9}{14}\ln\left(\frac{9}{14}\right) - \frac{5}{14}\ln\left(\frac{5}{14}\right) \approx 0{,}2842 + 0{,}3676 = \mathbf{0{,}6518\text{ nat}}$$
   * Đổi sang **bit ($\log_2$)**: $H_2(S) = \frac{0{,}6518}{0{,}693147} \approx \mathbf{0{,}9403\text{ bit}}$.
2. **BT 5.1 ($70\%$ và $30\%$):**
   $$H_2 = -0{,}7\log_2(0{,}7) - 0{,}3\log_2(0{,}3) \approx 0{,}3602 + 0{,}5211 = \mathbf{0{,}8813\text{ bit}} \approx 0{,}88\text{ bit}$$
3. **BT 5.14 ($10$ mẫu gồm $6$ `Có`, $4$ `Không`):**
   $$H_2 = -0{,}6\log_2(0{,}6) - 0{,}4\log_2(0{,}4) \approx 0{,}4422 + 0{,}5288 = \mathbf{0{,}9710\text{ bit}} \approx 0{,}97\text{ bit}$$

---

### 2.3. Information Gain — Thước đo "câu hỏi nào dọn phòng sạch nhất?"

#### Trực giác đời thường
Trước khi đặt câu hỏi, căn phòng (nút cha $S$) đang có độ bừa bộn là $H(S)$. Khi bạn hỏi về thuộc tính $A$ (ví dụ *Thời tiết*), căn phòng được chia thành vài góc nhỏ (các tập con $S_v$ như *Nắng, Âm u, Mưa*). Ta đo lại độ bừa bộn trung bình của các góc nhỏ đó rồi lấy **độ bừa bộn lúc đầu trừ đi độ bừa bộn còn sót lại**.

**Hiệu số giảm đi được bao nhiêu** chính là **Information Gain (Độ lợi thông tin)**! Câu hỏi nào quét dọn được nhiều sự hỗn loạn nhất (**Gain LỚN NHẤT**) sẽ được ID3 chọn làm nút chia!

#### Công thức Information Gain và giải phẫu từng ký hiệu

$$\mathrm{Gain}(S, A) = H(S) - \sum_{v \in \mathrm{Values}(A)} \frac{|S_v|}{|S|} H(S_v)$$

* **Đọc công thức thành lời:** *Độ lợi thông tin khi chia tập $S$ theo thuộc tính $A$ bằng Entropy ban đầu của nút cha $S$ trừ đi tổng có trọng số (theo tỷ lệ số mẫu) của Entropy các nút con $S_v$.*
* **Tại sao BẮT BUỘC phải nhân trọng số $\frac{|S_v|}{|S|}$ (tỷ lệ số mẫu)?**
  * *Ví dụ phản chứng dễ hiểu:* Giả sử bạn có $100$ học sinh đang lộn xộn. Một cách chia "ăn gian" tách đúng $1$ học sinh ra phòng A (thuần $100\%$, $H = 0$) và nhốt $99$ học sinh còn lại vào phòng B vẫn hỗn loạn tột độ ($H = 1$).
  * Nếu bạn cộng trung bình cộng chia đôi ngây thơ $(0 + 1)/2 = 0{,}5$ thì tưởng là chia tốt lắm!
  * Nhưng khi nhân đúng trọng số quy mô: $\frac{1}{100}(0) + \frac{99}{100}(1) = 0{,}99$ $\implies$ vạch trần ngay cách chia này hầu như chẳng dọn được gì cả!
* **Tính chất:** $\mathrm{Gain}(S, A) \ge 0$ luôn không âm. $\mathrm{Gain} = 0$ khi chia xong tỷ lệ các lớp ở mọi nhánh con vẫn y hệt nút cha.
* **Quy tắc chọn ID3:** $A^* = \arg\max_A \mathrm{Gain}(S, A)$ (chọn thuộc tính có **Gain lớn nhất**, tương đương Entropy sau chia **nhỏ nhất**).

> **Lưu ý bẫy BT 5.2 (Sách bài tập):** Đề hỏi phát biểu *SAI* về Information Gain. Cả phương án **B** (*"entropy sau khi chia trừ entropy trước khi chia"* — bị ngược dấu!) và **C** (*"ID3 chọn Gain nhỏ nhất"* — ngược tiêu chí!) đều là phát biểu sai.

#### Ví dụ tính tay Gain trên bảng thời tiết 14 ngày (Slide 4.1)
Nút cha $S$ có $14$ ngày ($9$ Yes, $5$ No) với $H_e(S) = 0{,}6518\text{ nat}$. Xét cột **`Outlook`**:
* Nhánh `Sunny` ($5$ ngày: $2$ Yes, $3$ No): $H_e = -\frac{2}{5}\ln\frac{2}{5} - \frac{3}{5}\ln\frac{3}{5} \approx 0{,}6730\text{ nat}$.
* Nhánh `Overcast` ($4$ ngày: $4$ Yes, $0$ No): Thuần $100\% \implies H_e = 0$.
* Nhánh `Rainy` ($5$ ngày: $3$ Yes, $2$ No): $H_e = -\frac{3}{5}\ln\frac{3}{5} - \frac{2}{5}\ln\frac{2}{5} \approx 0{,}6730\text{ nat}$. *(Đính chính lỗi gõ ở Slide 4.1 tr. 22: cả Sunny và Rainy đều có tỷ lệ $2/5$ và $3/5$ nên Entropy bằng nhau).*
* **Entropy trung bình sau chia:**
  $$H_{\text{sau}} = \frac{5}{14}(0{,}6730) + \frac{4}{14}(0) + \frac{5}{14}(0{,}6730) \approx 0{,}4807\text{ nat}$$
* **Information Gain:**
  $$\mathrm{Gain}_e(S, \text{Outlook}) = 0{,}6518 - 0{,}4807 = \mathbf{0{,}1711\text{ nat}} \quad (\approx \mathbf{0{,}2467\text{ bit}})$$

---

### 2.4. Thuật toán đệ quy ID3 & Điều kiện dừng

**Đệ quy (Recursion) là gì?** Giống như trò chơi **búp bê Nga Matryoshka** (mở con lớn ra lại thấy con nhỏ bên trong có hình dáng y hệt): sau khi ID3 chọn xong Nút gốc và chia bảng dữ liệu thành các bảng con nhỏ hơn, nó lại chạy **đúng quy trình tính Entropy và Gain y hệt như vậy** trên từng bảng con đó cho tới khi không cần chia nữa!

**3 điều kiện dừng của ID3:**
1. **Nút đã thuần $100\%$:** Mọi mẫu trong nút đều có chung 1 đáp án ($H = 0$) $\implies$ chốt thành Nút lá mang đáp án đó.
2. **Hết sạch cột thuộc tính để hỏi** (hoặc các mẫu còn lại giống hệt mọi cột đầu vào $X$ nhưng lại khác đáp án $y$) $\implies$ chốt thành Nút lá, chọn đáp án **chiếm đa số phiếu**.
3. **Nhánh rỗng (dữ liệu thực tế chưa có mẫu nào rơi vào nhánh đó):** Gắn Nút lá dự phòng bằng **nhãn đa số của nút cha** ngay phía trên nó.

---

### 2.5. Thực hành tính tay trọn vẹn BT 5.21 ("Đi du lịch")

Bảng dữ liệu gồm $5$ dòng (`3 Có`, `2 Không`):

| STT | Thời tiết | Gió | Đi du lịch (Đáp án) |
| :---: | :---: | :---: | :---: |
| 1 | Nắng | Mạnh | Không |
| 2 | Nắng | Nhẹ | Có |
| 3 | Mưa | Mạnh | Không |
| 4 | Mưa | Nhẹ | Có |
| 5 | Âm u | Mạnh | Có |

* **Bước 1 — Đo độ hỗn loạn ban đầu của cả 5 dòng (dùng $\log_2$, đơn vị bit):**
  $$H_2(S) = -\frac{3}{5}\log_2\frac{3}{5} - \frac{2}{5}\log_2\frac{2}{5} \approx \mathbf{0{,}9710\text{ bit}}$$
* **Bước 2 — Thử hỏi theo cột `Thời tiết`:**
  * `Nắng` ($2$ dòng: $1$ Có, $1$ Không — chia đôi $50/50$) $\implies H_2 = 1\text{ bit}$.
  * `Mưa` ($2$ dòng: $1$ Có, $1$ Không — chia đôi $50/50$) $\implies H_2 = 1\text{ bit}$.
  * `Âm u` ($1$ dòng: $1$ Có, $0$ Không — thuần!) $\implies H_2 = 0\text{ bit}$.
  * Độ hỗn loạn sau chia: $\frac{2}{5}(1) + \frac{2}{5}(1) + \frac{1}{5}(0) = 0{,}8000\text{ bit}$.
  * $\mathrm{Gain}_2(\text{Thời tiết}) = 0{,}9710 - 0{,}8000 = \mathbf{0{,}1710\text{ bit}}$.
* **Bước 3 — Thử hỏi theo cột `Gió`:**
  * `Mạnh` ($3$ dòng: $1$ Có, $2$ Không) $\implies H_2 = -\frac{1}{3}\log_2\frac{1}{3} - \frac{2}{3}\log_2\frac{2}{3} \approx 0{,}9183\text{ bit}$.
  * `Nhẹ` ($2$ dòng: $2$ Có, $0$ Không — thuần!) $\implies H_2 = 0\text{ bit}$.
  * Độ hỗn loạn sau chia: $\frac{3}{5}(0{,}9183) + \frac{2}{5}(0) \approx 0{,}5510\text{ bit}$.
  * $\mathrm{Gain}_2(\text{Gió}) = 0{,}9710 - 0{,}5510 = \mathbf{0{,}4200\text{ bit}}$.
* **Bước 4 — Dựng cây:**
  * Vì `Gió` dọn sạch hỗn loạn nhiều hơn hẳn ($0{,}4200 > 0{,}1710$), chọn **`Gió`** làm Nút gốc!
  * Nhánh `Gió = Nhẹ` thuần $100\%$ `Có` $\implies$ dừng, thành **Lá `Có`**.
  * Nhánh `Gió = Mạnh` còn $3$ dòng (STT 1, 3, 5) chưa thuần, chỉ còn cột **`Thời tiết`** để hỏi tiếp $\implies$ `Nắng` ra **Lá `Không`**, `Mưa` ra **Lá `Không`**, `Âm u` ra **Lá `Có`**.

---

### 2.6. Ba nhược điểm cố hữu của ID3 (Cực hay hỏi thi!)

1. **Bẫy "Cột ID / Cột có quá nhiều giá trị riêng biệt":**
   * *Ví dụ:* Giả sử bảng 14 ngày có thêm cột `STT` (từ `1` đến `14`). Nếu bạn quên xóa cột `STT`, ID3 sẽ chia theo `STT` thành **14 nhánh**, mỗi nhánh chứa đúng $1$ ngày nên thuần $100\%$ ($H_{\text{sau}} = 0 \implies \mathrm{Gain} = H(S)$ đạt đỉnh tuyệt đối!). Kết quả là ID3 mê mẩn chọn cột `STT` làm gốc, nhưng sang ngày thứ 15 cây hoàn toàn bó tay!
   * *Cách chữa:* Luôn xóa các cột mã định danh (ID, số căn cước, số thứ tự) trước khi chạy ID3 (thuật toán cải tiến **C4.5** dùng **Gain Ratio** để tự phạt các cột xòe quá nhiều nhánh).
2. **Không tự xử lý được cột số liên tục:** Nếu có cột `Tuổi` ($21, 22, 23{,}5, 45\dots$), ID3 gốc không biết đặt ngưỡng cắt ở đâu nên bắt buộc con người phải tự gom nhóm trước (như *Trẻ, Trung niên, Già*).
3. **Chỉ giải được bài Phân loại:** Không dùng được cho bài Hồi quy (dự đoán giá nhà, nhiệt độ) và dễ bị học vẹt nếu không cắt tỉa.

---

## 3. Mục 4.2: Thuật toán CART — Gini Impurity & Giảm phương sai {#3-muc-42-cart}

**CART** (*Classification and Regression Trees*) là bản nâng cấp toàn diện chạy bên dưới thư viện Python `scikit-learn`. CART có 2 điểm mạnh vượt trội:
1. Giải được **cả Phân loại lẫn Hồi quy**.
2. **Kỷ luật nhị phân:** Mọi câu hỏi trong CART chuẩn **luôn luôn chỉ chẻ đôi thành đúng 2 nhánh** — Nhánh Trái $L$ (Đúng điều kiện) và Nhánh Phải $R$ (Sai điều kiện). Nhờ chỉ chẻ đôi, cây không bị nát vụn thành hàng chục nhánh nhỏ như ID3!

---

### 3.1. CART Phân loại & Chỉ số Gini Impurity

#### Trực giác đời thường: Trò chơi "bốc bi 2 lần"
Để đo độ vẩn đục của một chiếc hộp bi mà **không phải tốn công tính hàm logarit** như Entropy, CART dùng **Chỉ số Gini** $G(S)$.

Hãy tưởng tượng trò chơi: bạn nhắm mắt bốc 1 viên bi từ hộp, ghi lại màu rồi **thả lại vào hộp**, sau đó bốc thêm 1 viên nữa. **Xác suất hai viên bi bạn bốc ra bị KHÁC MÀU NHAU chính là Chỉ số Gini!**
* Nếu hộp toàn bi Xanh ($100\%$): bốc kiểu gì 2 lần cũng trùng màu $\implies$ xác suất khác màu **Gini $= 0$** (thuần khiết tuyệt đối — BT 5.3).
* Nếu hộp chia đôi $50\%$ Xanh – $50\%$ Đỏ: xác suất 2 lần khác màu là $50\%$ $\implies$ **Gini $= 0{,}5$** (vẩn đục nhất cho 2 lớp).

#### Công thức Gini và đánh giá nhát cắt nhị phân

$$G(S) = 1 - \sum_{k=1}^{C} p_k^2, \qquad G_{\mathrm{split}}(L, R) = \frac{n_L}{n} G(L) + \frac{n_R}{n} G(R)$$

* **Đọc công thức thành lời:** *Độ vẩn đục Gini của nút $S$ bằng $1$ trừ đi tổng bình phương tỷ lệ các lớp trong nút đó. Độ vẩn đục của một nhát cắt nhị phân $G_{\mathrm{split}}$ bằng trung bình có trọng số theo kích thước của Gini nhánh Trái $L$ và Gini nhánh Phải $R$.*
* **Tại sao lại có phép bình phương $p_k^2$?** Vì xác suất bốc 2 lần liên tiếp đều trúng lớp $k$ là $p_k \times p_k = p_k^2$. Cộng tất cả $\sum p_k^2$ là xác suất 2 lần **trùng màu**, nên lấy $1$ trừ đi chính là xác suất **khác màu**!
* **Quy tắc chọn của CART phân loại:** Vì Gini đo độ vẩn đục (càng nhỏ càng sạch), CART duyệt mọi nhát cắt nhị phân và chọn nhát cắt có **$G_{\mathrm{split}}$ NHỎ NHẤT** (BT 5.17).

#### Cách CART chẻ đôi cho 2 loại cột dữ liệu
* **Với cột số liên tục (ví dụ `Tuổi` gồm các số $20, 30, 50$ — BT 5.9):** CART sắp xếp tăng dần rồi thử đặt nhát dao ở chính giữa hai số kề nhau:
  * Ngưỡng 1: `Tuổi <= 25` (sang Trái) vs `Tuổi > 25` (sang Phải).
  * Ngưỡng 2: `Tuổi <= 40` (sang Trái) vs `Tuổi > 40` (sang Phải).
  * Có $m$ giá trị khác nhau thì chỉ cần thử $m - 1$ ngưỡng như vậy!
* **Với cột chữ/hạng mục (ví dụ `Thời tiết` có 3 mức `{Nắng, Âm u, Mưa}` — BT 5.18):** CART không tách thành 3 nhánh như ID3, mà thử gom thành **2 rổ**:
  * Cách 1: `{Nắng}` vs `{Âm u, Mưa}`
  * Cách 2: `{Âm u}` vs `{Nắng, Mưa}`
  * Cách 3: `{Mưa}` vs `{Nắng, Âm u}`
  * Cách gom nào cho $G_{\mathrm{split}}$ nhỏ nhất thì chọn!

#### Ví dụ tính tay CART Phân loại (BT 5.16)
Một nút cha $S$ có $4$ mẫu: $3$ mẫu lớp `A`, $1$ mẫu lớp `B`. Thử nhát cắt tách thành $L = (2A, 0B)$ và $R = (1A, 1B)$:
* **Gini nút cha $S$:** $p_A = \frac{3}{4}$, $p_B = \frac{1}{4} \implies G(S) = 1 - \left(\frac{3}{4}\right)^2 - \left(\frac{1}{4}\right)^2 = 1 - \frac{9}{16} - \frac{1}{16} = \frac{6}{16} = \mathbf{0{,}375}$.
* **Gini hai nhánh con:** Nhánh $L$ toàn `A` nên $G(L) = 0$; nhánh $R$ chia đều 1A–1B nên $G(R) = 1 - 0{,}5^2 - 0{,}5^2 = 0{,}5$.
* **Gini sau chia có trọng số:**
  $$G_{\mathrm{split}} = \frac{2}{4}(0) + \frac{2}{4}(0{,}5) = \mathbf{0{,}25} \implies \text{Mức giảm Gini } \Delta G = 0{,}375 - 0{,}25 = \mathbf{0{,}125}$$

---

### 3.2. CART Hồi quy & Tiêu chí Giảm phương sai (Reduction in Variance)

#### Trực giác đời thường: Chia khu phố sao cho giá nhà trong mỗi khu "đều nhau nhất"
Khi dự đoán **giá nhà** (con số liên tục), trong nút không có màu Xanh/Đỏ để tính Gini nữa. Vậy thế nào là một chiếc lá "thuần" trong hồi quy?
* **Lá thuần (Tốt):** Chứa các căn nhà giá xấp xỉ nhau, ví dụ `{2,0 tỷ; 2,1 tỷ; 1,9 tỷ}`. Khi lá lấy trung bình cộng đoán chung là **$2{,}0$ tỷ**, căn nào cũng chỉ lệch rất nhẹ!
* **Lá hỗn tạp (Tệ):** Nhốt chung nhà cấp bốn `$1$ tỷ` với biệt thự `$11$ tỷ`. Lá phải đoán trung bình cộng là **$6$ tỷ** $\implies$ đoán cho nhà nào cũng trật tới $5$ tỷ!

Con số toán học đo mức độ "chênh lệch / tản mạn" quanh giá trị trung bình đó chính là **Phương sai (Variance)**!

#### Tại sao nút lá hồi quy lại đoán bằng Trung bình cộng? (BT 5.5, 5.19)
Giả sử trong một nút lá $S$ có $n$ căn nhà với giá $y_1, \dots, y_n$. Ta muốn tìm một con số dự đoán đại diện $a$ sao cho tổng bình phương sai số (**SSE — Sum of Squared Errors**: $\sum_{i \in S}(y_i - a)^2$) nhỏ nhất. Lấy đạo hàm theo $a$ cho bằng $0$:

$$\frac{d}{da}\sum_{i \in S}(y_i - a)^2 = -2\sum_{i \in S}(y_i - a) = 0 \iff a^* = \bar{y}_S = \frac{1}{n}\sum_{i \in S} y_i$$

Vậy **trung bình cộng $\bar{y}_S$** chính là con số duy nhất tối ưu hóa sai số bình phương! *(Mở rộng nhỏ: nếu ta tối ưu sai số tuyệt đối $\sum |y_i - a|$ thay vì bình phương, con số tối ưu ở lá sẽ là **trung vị — median**, tức số đứng chính giữa khi xếp tăng dần).*

#### Công thức Phương sai nút & Mức giảm phương sai ($\Delta V$)

$$V(S) = \frac{1}{n}\sum_{i \in S}(y_i - \bar{y}_S)^2 = \frac{\mathrm{SSE}(S)}{n}, \qquad \Delta V(L, R) = V(S) - \left(\frac{n_L}{n}V(L) + \frac{n_R}{n}V(R)\right)$$

* **Đọc công thức thành lời:** *Phương sai $V(S)$ là trung bình bình phương độ lệch của từng giá trị $y_i$ so với trung bình cộng $\bar{y}_S$ của nút. Mức giảm phương sai $\Delta V$ bằng phương sai nút cha trừ đi phương sai trung bình có trọng số của hai nút con.*
* **Quy tắc chọn của CART hồi quy (BT 5.10, 5.20):** Chọn nhát cắt làm **$\Delta V$ LỚN NHẤT** (tức làm phương sai của cả hai nhánh con đều thật nhỏ — tương đương làm tổng $\mathrm{SSE}(L) + \mathrm{SSE}(R)$ nhỏ nhất!).

#### Ví dụ tính tay CART Hồi quy (So đủ 3 nhát cắt)
Cho $4$ căn nhà đã xếp tăng dần theo diện tích, có giá bán là $y = (1,\ 3,\ 9,\ 11)$ tỷ đồng:
* **Nút cha $S$:** Trung bình $\bar{y}_S = \frac{1+3+9+11}{4} = 6$ tỷ. Phương sai nút cha:
  $$V(S) = \frac{(1-6)^2 + (3-6)^2 + (9-6)^2 + (11-6)^2}{4} = \frac{25+9+9+25}{4} = \mathbf{17}$$
* **Thử nhát cắt giữa `{1, 3}` (Trái $L$) và `{9, 11}` (Phải $R$):**
  * Nhánh $L$: $\bar{y}_L = 2$ tỷ $\implies V(L) = \frac{(1-2)^2 + (3-2)^2}{2} = \mathbf{1}$.
  * Nhánh $R$: $\bar{y}_R = 10$ tỷ $\implies V(R) = \frac{(9-10)^2 + (11-10)^2}{2} = \mathbf{1}$.
  * Phương sai sau chia: $\frac{2}{4}(1) + \frac{2}{4}(1) = 1$.
  * Mức giảm phương sai: $\Delta V = 17 - 1 = \mathbf{16}$ (giảm tới $94\%$ độ chênh lệch — lớn hơn hẳn 2 cách cắt `1 | 3,9,11` và `1,3,9 | 11` vốn chỉ cho $\Delta V = 8{,}33$!).

#### Điểm yếu chí mạng: Không ngoại suy được (BT 5.6)
**Ngoại suy (Extrapolation) là gì?** Là việc dự đoán cho một trường hợp mới **vượt ra ngoài phạm vi dữ liệu đã từng thấy lúc học** (ví dụ tập học chỉ có nhà rộng tối đa $100\text{ m}^2$ giá cao nhất $10$ tỷ, nay muốn đoán căn biệt thự rộng $300\text{ m}^2$).
* Với **Hồi quy tuyến tính**, đường thẳng cứ thế vươn chéo lên tiếp, đoán được $28$–$30$ tỷ.
* Với **Cây quyết định hồi quy**, vì mọi chiếc lá chỉ trả về trung bình cộng các giá trị $y$ đã từng thấy trong tập học, đồ thị của nó là **hàm bậc thang nằm ngang**. Dù căn biệt thự rộng $300\text{ m}^2$ hay $1.000\text{ m}^2$, nó vẫn rớt vào chiếc lá ngoài cùng và bị chặn cứng ở mức tối đa là **$10$ tỷ** — **không bao giờ đoán vượt quá $\max(y_{\text{train}})$ hay thấp hơn $\min(y_{\text{train}})$ được!**

---

## 4. Cắt tỉa cây (Pruning) — Chữa bệnh "học vẹt" cho cây {#4-cat-tia-cay}

### 4.1. Tại sao cây quyết định rất dễ bị Quá khớp (Overfitting)?
**Quá khớp (Overfitting)** là căn bệnh "học vẹt": mô hình học thuộc lòng cả những chi tiết ngẫu nhiên, nhiễu lẻ tẻ trong tập huấn luyện, nên làm bài cũ đúng $100\%$ nhưng gặp dữ liệu mới thì đoán sai rất nhiều.

Với cây quyết định, nếu bạn không giới hạn gì cả, cây sẽ mọc sâu hun hút, đẻ ra những chiếc lá tí hon kiểu: *"Nếu khách tên An, 27 tuổi, đi giày trắng, mua vào thứ Ba trời mưa thì đoán CÓ"* — chỉ đúng cho đúng 1 dòng dữ liệu cũ đó thôi! Để cây gọn khỏe và tổng quát tốt hơn, ta phải **Cắt tỉa (Pruning)** (BT 5.4).

### 4.2. Hai chiến lược Cắt tỉa

#### 1. Tiền cắt tỉa (Pre-pruning) — Đặt luật cấm ngay lúc cây đang mọc
Thay vì để cây mọc tự do, người dùng cài sẵn các ngưỡng chặn:
* `max_depth`: Khóa chiều sâu tối đa của cây (ví dụ chỉ cho hỏi tối đa 3 câu liên tiếp).
* `min_samples_split`: Nút phải có ít nhất bao nhiêu mẫu (ví dụ $\ge 10$ mẫu) mới được phép chia tiếp.
* `min_samples_leaf`: Mỗi chiếc lá tạo ra bắt buộc phải chứa tối thiểu bao nhiêu mẫu (ví dụ $\ge 5$ mẫu, cấm đẻ lá 1 mẫu nhiễu).
* `min_impurity_decrease`: Chỉ cho phép chia nếu nhát cắt giúp giảm Entropy / Gini / Phương sai vượt qua một mức tối thiểu đáng kể.

#### 2. Hậu cắt tỉa (Post-pruning) — Cho mọc hết rồi lấy kéo cắt cành thừa
Cho cây mọc đầy đủ trước, sau đó duyệt ngược từ dưới lên để cân nhắc xem có nên gộp một nhánh con rườm rà về thành 1 chiếc lá đơn giản hay không. CART dùng công thức **Chi phí – Độ phức tạp (Cost-Complexity Pruning)**:

$$R_\alpha(T) = R(T) + \alpha \cdot |\mathrm{leaves}(T)|$$

* **Đọc công thức thành lời:** *Tổng chi phí của cây $T$ bằng sai số $R(T)$ của cây cộng với tiền phạt: lấy đơn giá phạt $\alpha$ nhân với tổng số nút lá $|\mathrm{leaves}(T)|$ của cây.*
* **Trực giác đời thường:** Hãy coi $\alpha$ (`ccp_alpha`) như **"tiền thuê mặt bằng"** phải trả cho mỗi chiếc lá. Nếu mở thêm 2 chiếc lá mới tốn thêm $0{,}04$ tiền thuê, mà chỉ giúp giảm lỗi đi có $0{,}02$ (lỗ vốn!), thì cắt phăng nhánh đó đi, gộp về 1 lá!
* **Ví dụ tính tay:**
  * Gộp nhánh con về $1$ lá: lỗi $R(\text{gộp}) = 0{,}20$.
  * Giữ nhánh con $3$ lá (tăng thêm $+2$ lá): lỗi giảm nhẹ xuống $R(\text{tách}) = 0{,}18$.
  * Với đơn giá phạt $\alpha = 0{,}02$/lá:
    * Lợi ích giảm lỗi $= 0{,}20 - 0{,}18 = 0{,}02$.
    * Tiền phạt thêm $2$ lá $= 2 \times 0{,}02 = 0{,}04$.
    * Vì lợi ích ($0{,}02$) $<$ tiền phạt ($0{,}04$) $\implies$ **Cắt tỉa gộp về $1$ lá!**

> **Kỷ luật chọn siêu tham số:** Mọi thông số cắt tỉa (`max_depth`, `min_samples_leaf`, $\alpha$) phải được chọn bằng tập **Validation / K-Fold Cross-Validation**, tuyệt đối không chọn trên tập Train (vì trên tập Train thì cây mọc càng sâu không cắt tỉa lỗi càng thấp!).

---

## 5. Bảng so sánh ID3 vs CART, Chuyện "Chuẩn hóa dữ liệu" & Đáp án Vấn đáp {#5-so-sanh-van-dap}

### 5.1. Tại sao Cây quyết định KHÔNG CẦN chuẩn hóa thang đo dữ liệu?
Ở các thuật toán đo khoảng cách (như K-means, SVM) hay phạt độ lớn trọng số (LASSO, Ridge), nếu cột *Tuổi* tính bằng số nhỏ (`20–60`) còn cột *Thu nhập* tính bằng tiền đồng (`10.000.000–50.000.000`), bạn **bắt buộc** phải chuẩn hóa về cùng thang đo để cột tiền không "nuốt chửng" cột tuổi.

Nhưng **Cây quyết định (ID3, CART) thì hoàn toàn KHÔNG cần!**
* *Lý do siêu dễ hiểu:* Cây chỉ xét **từng cột độc lập** bằng phép so sánh lớn/nhỏ theo thứ tự. Dù bạn ghi thu nhập là `15 triệu` hay `15.000.000 đồng`, thì câu hỏi `Thu nhập <= 15 triệu` và `Thu nhập <= 15.000.000 đồng` đều chia ra **đúng cùng một nhóm khách hàng y hệt nhau**, cho ra Gini và Entropy giống hệt nhau!

### 5.2. Bảng đối chiếu tổng hợp ID3 và CART

| Tiêu chí so sánh | Thuật toán ID3 (Mục 4.1) | Thuật toán CART (Mục 4.2) |
| :--- | :--- | :--- |
| **Số nhánh mỗi lần chia** | **Nhiều nhánh** (có bao nhiêu giá trị chữ thì xòe bấy nhiêu nhánh) | **Luôn đúng 2 nhánh** (nhị phân: Trái $L$ và Phải $R$) |
| **Thước đo bài Phân loại** | **Information Gain lớn nhất** (dựa trên Entropy $H$) | **Gini có trọng số nhỏ nhất** ($G_{\mathrm{split}}$) |
| **Giải được bài Hồi quy không?** | **Không** (chỉ phân loại) | **Có** — dùng **Giảm phương sai $\Delta V$ lớn nhất** |
| **Xử lý cột số liên tục** | Không trực tiếp (phải tự chia khoảng trước) | Trực tiếp (sắp tăng dần và thử $m - 1$ ngưỡng trung điểm) |
| **Xử lý cột chữ nhiều mức** | Tách mỗi mức thành 1 nhánh riêng | Thử các cách gom thành 2 rổ (vd $\{X\}$ vs $\{Y, Z\}$) |
| **Cần chuẩn hóa thang đo?** | **Không cần** | **Không cần** |
| **Nhược điểm nổi bật** | Mê cột có nhiều giá trị (bẫy cột ID); không làm được số liên tục | Dễ học vẹt nếu không cắt tỉa; không ngoại suy được ở bài hồi quy |

### 5.3. Ba câu trả lời mẫu 25 giây cho phần thi Vấn đáp

1. **Hỏi về ID3:** *"ID3 xây cây phân loại trên thuộc tính rời rạc bằng cách chọn câu hỏi có Information Gain $\mathrm{Gain}(S, A) = H(S) - \sum \frac{|S_v|}{|S|}H(S_v)$ lớn nhất, tức làm giảm độ hỗn loạn Entropy nhiều nhất. Dùng $\ln$ (nat) hay $\log_2$ (bit) chỉ khác nhau hệ số $\ln 2$ nên giữ nguyên thứ tự chọn. Nhược điểm lớn của ID3 là thiên vị cột nhiều giá trị như mã ID và không tự xử lý được biến số liên tục."*
2. **Hỏi về CART:** *"CART luôn dựng cây nhị phân hai nhánh cho cả phân loại và hồi quy. Ở phân loại, CART chọn nhát cắt có chỉ số Gini trung bình trọng số $G_{\mathrm{split}}$ nhỏ nhất (với $G = 1 - \sum p_k^2$, không cần tính log nên nhanh). Ở hồi quy, CART chọn nhát cắt cực đại hóa mức giảm phương sai $\Delta V$ (tương đương tối thiểu tổng SSE) và dự đoán tại lá bằng trung bình cộng — cũng vì vậy cây hồi quy tạo hàm bậc thang nên không ngoại suy vượt khoảng dữ liệu train được."*
3. **Hỏi về Cắt tỉa:** *"Cây mọc tự do dễ bị quá khớp do tạo nhiều lá nhỏ bám theo nhiễu. Ta khắc phục bằng tiền cắt tỉa (giới hạn `max_depth`, `min_samples_leaf`) hoặc hậu cắt tỉa theo chi phí – độ phức tạp $R_\alpha(T) = R(T) + \alpha|\mathrm{leaves}(T)|$, chọn siêu tham số trên tập validation."*