# Phần còn lại Chương 4 (Cây Quyết định): Giải phẫu 20 Câu Trắc nghiệm (BT 5.1 – 5.20) & Bài tập Thực hành (BT 5.22 – 5.25)

> **Hướng dẫn xem trong VS Code:** Nhấn `Ctrl + Shift + V` (Windows/Linux) hoặc `Cmd + Shift + V` (macOS) để bật **Markdown Preview**.
>
> **Nội dung tệp này:** Tiếp nối tệp lý thuyết 4.1 & 4.2, tài liệu này hoàn thiện toàn bộ phần còn lại của Chương 4 trong giáo trình (tương ứng **Chương 5** trong sách *Bài tập Học máy v6*), gồm:
> * **Phần A:** Giải thích siêu chi tiết **20 câu trắc nghiệm (BT 5.1 – BT 5.20)** — mổ xẻ cả đáp án đúng lẫn từng phương án sai bằng ngôn ngữ đời thường.
> * **Phần B:** Hướng dẫn chi tiết **bài dựng tay 14 dòng `buys_computer` (Slide 4.1 tr. 31)** và **4 bài thực hành Python (BT 5.22 – BT 5.25)**, giải thích rõ mọi khái niệm trong code (`feature_importances_`, `min_samples_leaf`, `stratify`, cách đọc nút cây...).

---

## Bảng tra nhanh Đáp án 20 câu Trắc nghiệm (BT 5.1 – BT 5.20)

| Câu | Đáp án | Ý chốt siêu ngắn | Câu | Đáp án | Ý chốt siêu ngắn |
| :---: | :---: | :--- | :---: | :---: | :--- |
| **5.1** | **C** | Tỷ lệ $70\%/30\% \Rightarrow H_2 \approx 0{,}88\text{ bit}$ | **5.11** | **B** | Tập $1$ lớp duy nhất (thuần) $\Rightarrow H = 0$ |
| **5.2** | **B** *(hoặc C)* | Cả B (ngược dấu) và C (chọn nhỏ nhất) đều SAI | **5.12** | **A** | ID3 dừng khi nút thuần hoặc hết thuộc tính |
| **5.3** | **A** | Gini $= 0$ khi tất cả mẫu cùng $1$ lớp | **5.13** | **B** | Gain đo mức giảm Entropy trung bình sau chia |
| **5.4** | **B** | Cắt tỉa để giảm sâu, tránh quá khớp, tổng quát tốt | **5.14** | **B** | $6$ Có, $4$ Không $\Rightarrow H_2 \approx 0{,}97\text{ bit}$ |
| **5.5** | **C** | Cây hồi quy dự đoán tại lá bằng **trung bình cộng** | **5.15** | **B** | ID3 gốc không xử lý trực tiếp thuộc tính số liên tục |
| **5.6** | **C** | Cây quyết định **kém ngoại suy** ngoài miền train | **5.16** | **A** | $3$ mẫu A, $1$ mẫu B $\Rightarrow G = 0{,}375$ |
| **5.7** | **D** | ID3 chọn thuộc tính có **Information Gain lớn nhất** | **5.17** | **B** | Phép chia CART tốt hơn khi Gini trọng số con $<$ cha |
| **5.8** | **B** | Nhược điểm ID3: thiên vị thuộc tính nhiều giá trị | **5.18** | **C** | CART gom hạng mục $\{X,Y,Z\}$ thành **2 nhóm** |
| **5.9** | **C** | Phát biểu SAI: CART *vẫn dùng được* cho hồi quy | **5.19** | **C** | Lá cây hồi quy bình phương lấy **trung bình cộng** |
| **5.10** | **C** | CART hồi quy dùng **Reduction in Variance** | **5.20** | **B** | Giảm phương sai lớn nhất khi 2 con có phương sai nhỏ |

---

# PHẦN A: GIẢI PHẪU SIÊU CHI TIẾT 20 CÂU TRẮC NGHIỆM (BT 5.1 – BT 5.20)

### BT 5.1
> **Đề bài:** Entropy của một tập dữ liệu chứa hai lớp với tỉ lệ $70\%$ và $30\%$ là:
> * A. $0$
> * B. $1$
> * **C. Xấp xỉ $0{,}88\text{ bit}$**
> * D. Xấp xỉ $0{,}5\text{ bit}$

**Đáp án đúng: C**

* **Giải thích chi tiết đáp án đúng:**
  Đổi $70\% = 0{,}7$ và $30\% = 0{,}3$. Vì đáp án ghi đơn vị **bit**, ta dùng công thức Entropy cơ số $2$:
  $$H_2(S) = -0{,}7 \log_2(0{,}7) - 0{,}3 \log_2(0{,}3)$$
  Bấm máy tính (nếu máy không có phím $\log_2$ thì bấm $\ln(0{,}7)/\ln(2)$):
  * $\log_2(0{,}7) \approx -0{,}5146 \implies -0{,}7 \times (-0{,}5146) \approx 0{,}3602$
  * $\log_2(0{,}3) \approx -1{,}7370 \implies -0{,}3 \times (-1{,}7370) \approx 0{,}5211$
  * Cộng lại: $0{,}3602 + 0{,}5211 = \mathbf{0{,}8813\text{ bit}} \approx \mathbf{0{,}88\text{ bit}}$.
* **Tại sao các câu kia SAI?**
  * **A ($0$):** Chỉ bằng $0$ khi hộp bi **thuần $100\%$ một màu** ($100\% / 0\%$). Ở đây vẫn còn $30\%$ lớp kia nên vẫn có độ hỗn loạn.
  * **B ($1$):** Chỉ đạt đỉnh $1\text{ bit}$ khi hai lớp **chia đều $50\% / 50\%$**. Tỷ lệ $70/30$ đã lệch về một phía nên chắc chắn phải nhỏ hơn $1$.
  * **D ($0{,}5\text{ bit}$):** Do nhầm công thức hoặc đoán mò; đường cong Entropy có hình vòm cong phồng lên trên nên ở mốc $70/30$ nó vẫn còn rất cao ($0{,}88$), phải lệch cực mạnh cỡ $89\%/11\%$ mới tụt xuống $0{,}5\text{ bit}$.

---

### BT 5.2
> **Đề bài:** Phát biểu nào sau đây **SAI** về Information Gain?
> * A. Gain càng lớn, thuộc tính càng có ích trong việc phân lớp.
> * **B. Gain được tính bằng entropy sau khi chia trừ entropy trước khi chia.**
> * **C. ID3 chọn thuộc tính có Gain nhỏ nhất để làm nút phân nhánh.**
> * D. Gain có thể bằng $0$ nếu phân nhánh không làm giảm entropy.

**Đáp án đúng: B (sách in B; hệ thống học chấp nhận cả B và C)**

* **Giải thích chi tiết (Cực kỳ chú ý bẫy đề gốc!):**
  Công thức chuẩn của Information Gain là:
  $$\mathrm{Gain}(S, A) = H_{\text{trước khi chia}}(S) - H_{\text{sau khi chia có trọng số}}(S \mid A)$$
  * **Câu B SAI** vì bị **đảo ngược dấu phép trừ** (lấy *sau trừ trước* sẽ ra số âm!).
  * **Câu C cũng SAI** vì ID3 luôn chọn thuộc tính có Gain **LỚN NHẤT** (dọn sạch hỗn loạn nhiều nhất), chứ không phải nhỏ nhất! Khi đi thi trên giấy theo đúng sách bài tập thì ưu tiên khoanh **B** (theo bảng đáp án in trang 39), còn khi vấn đáp bạn nhớ chỉ rõ cả hai lỗi sai này để thầy thấy bạn nắm cực chắc.
* **Tại sao A và D ĐÚNG (nên không chọn)?**
  * **A (Đúng):** Gain đo lượng hỗn loạn giảm được; giảm được càng nhiều thì thuộc tính đó phân tách các lớp càng rõ.
  * **D (Đúng):** Nếu chia xong mà tỷ lệ Xanh/Đỏ ở mọi nhánh con vẫn y hệt nút cha, thì $H_{\text{sau}} = H_{\text{trước}} \implies \mathrm{Gain} = 0$.

---

### BT 5.3
> **Đề bài:** Trong CART, chỉ số Gini bằng $0$ khi:
> * **A. Tất cả các mẫu thuộc cùng một lớp.**
> * B. Các lớp phân bố đều nhau.
> * C. Số lượng mẫu bằng số lượng lớp.
> * D. Tập dữ liệu rỗng.

**Đáp án đúng: A**

* **Giải thích chi tiết đáp án đúng:**
  Công thức Gini: $G(S) = 1 - \sum_{k=1}^C p_k^2$. Khi tất cả các mẫu thuộc đúng $1$ lớp duy nhất, tỷ lệ lớp đó là $p_1 = 1$ và mọi lớp khác là $0 \implies G(S) = 1 - 1^2 = \mathbf{0}$. Nghĩa đời thường: hộp bi chỉ có 1 màu nên bốc 2 lần không bao giờ lệch màu nhau!
* **Tại sao các câu kia SAI?**
  * **B (Các lớp phân bố đều nhau):** Đây là lúc Gini đạt **CỰC ĐẠI** (hỗn loạn nhất, vd 2 lớp 50/50 thì $G = 0{,}5$), ngược hoàn toàn với $0$.
  * **C (Số mẫu bằng số lớp):** Ví dụ có 3 mẫu thuộc 3 lớp khác nhau (1 Đỏ, 1 Xanh, 1 Vàng) $\implies G = 1 - 3(1/3)^2 = 2/3 \approx 0{,}667 \ne 0$.
  * **D (Tập dữ liệu rỗng):** Không có mẫu nào ($N = 0$) thì phép chia $p_k = n_k / 0$ **không xác định**, không tính được Gini.

---

### BT 5.4
> **Đề bài:** Tại sao cây quyết định thường cần cắt tỉa?
> * A. Để tăng tốc độ huấn luyện.
> * **B. Để giảm độ sâu, tránh quá khớp và cải thiện tổng quát hóa.**
> * C. Để tăng số lượng nút lá.
> * D. Để giảm số lượng thuộc tính được sử dụng.

**Đáp án đúng: B**

* **Giải thích chi tiết đáp án đúng:**
  Cây mọc tự do không giới hạn sẽ cố chia nhỏ tới từng ca nhiễu lẻ tẻ (tạo hàng trăm lá chỉ có 1–2 mẫu), làm lỗi trên tập Train bằng $0$ nhưng ra dữ liệu mới đoán sai rất nhiều (**Quá khớp / Overfitting**). **Cắt tỉa (Pruning)** cắt bỏ các nhánh con rườm rà, giữ cây gọn hơn (giảm độ sâu) để mô hình chỉ học quy luật chung và dự đoán tốt trên dữ liệu mới (**cải thiện tổng quát hóa**).
* **Tại sao các câu kia SAI?**
  * **A (Tăng tốc độ huấn luyện):** Hậu cắt tỉa (Post-pruning) còn phải dựng xong cả cây lớn rồi mới chạy thêm một bước duyệt cắt ngược lại, nên không nhằm tăng tốc huấn luyện.
  * **C (Tăng số lượng nút lá):** Ngược hoàn toàn — cắt tỉa là **gộp bớt nhánh**, làm **GIẢM** số lượng nút lá.
  * **D (Giảm số thuộc tính):** Việc một vài thuộc tính bị bỏ bớt chỉ là *hệ quả phụ* có thể xảy ra sau khi cắt cành, không phải mục tiêu chính.

---

### BT 5.5
> **Đề bài:** Trong cây hồi quy, dự đoán tại nút lá là:
> * A. Mode của các giá trị mục tiêu.
> * B. Trung vị.
> * **C. Trung bình cộng của các giá trị mục tiêu.**
> * D. Giá trị lớn nhất.

**Đáp án đúng: C**

* **Giải thích chi tiết đáp án đúng:**
  Cây hồi quy chuẩn (CART Regressor) tối ưu hóa **tổng bình phương sai số (SSE / MSE)**. Về mặt toán học, con số đại diện $a$ duy nhất làm $\sum (y_i - a)^2$ nhỏ nhất chính là **trung bình cộng** $\bar{y} = \frac{1}{n}\sum y_i$. Ví dụ lá chứa 3 căn nhà giá `{2, 3, 4}` tỷ $\implies$ lá đoán $(2+3+4)/3 = \mathbf{3}$ tỷ.
* **Tại sao các câu kia SAI?**
  * **A (Mode — giá trị xuất hiện nhiều nhất):** Dùng cho **Cây phân loại** (bầu chọn nhãn lớp chiếm đa số phiếu), không dùng cho số thực liên tục.
  * **B (Trung vị — Median):** Chỉ là nghiệm tối ưu nếu bạn đổi hàm mất mát sang **sai số tuyệt đối (MAE)** $\sum |y_i - a|$.
  * **D (Giá trị lớn nhất):** Chọn số lớn nhất sẽ gây sai số rất lớn cho các mẫu giá thấp trong cùng lá.

---

### BT 5.6
> **Đề bài:** Điểm yếu nào là cố hữu của mô hình cây quyết định?
> * A. Không thể phân lớp dữ liệu phi tuyến.
> * B. Không thể xử lý dữ liệu thiếu.
> * **C. Kém khả năng ngoại suy ngoài phạm vi dữ liệu huấn luyện.**
> * D. Không thể dùng cho bài toán hồi quy.

**Đáp án đúng: C**

* **Giải thích chi tiết đáp án đúng:**
  **Ngoại suy** là dự đoán cho giá trị $x$ nằm vượt ra ngoài khoảng đã thấy trong tập huấn luyện. Vì cây quyết định chia không gian thành các vùng hằng số (lá hồi quy trả về trung bình các $y$ trong tập Train), hàm dự đoán của nó là **hàm bậc thang nằm ngang**. Do đó, cây hồi quy **không bao giờ dự đoán vượt quá $\max(y_{\text{train}})$ hoặc thấp hơn $\min(y_{\text{train}})$** — rất dở khi dự báo xu hướng tăng trưởng (như giá cổ phiếu, dân số tương lai).
* **Tại sao các câu kia SAI?**
  * **A (Không phân lớp phi tuyến được):** Sai! Ghép nhiều nhát cắt song song trục tạo ra các ranh giới bậc thang xấp xỉ rất tốt các miền phi tuyến (giải được cả bài toán XOR!).
  * **B (Không xử lý dữ liệu thiếu):** Sai! Nhiều biến thể cây (như C4.5, CART dùng *surrogate splits*, XGBoost) xử lý dữ liệu thiếu rất tốt.
  * **D (Không dùng cho hồi quy):** Sai! CART làm được cả Phân loại lẫn Hồi quy.

---

### BT 5.7
> **Đề bài:** Phát biểu nào sau đây là **ĐÚNG** về thuật toán ID3?
> * A. ID3 luôn tạo ra cây nhị phân.
> * B. ID3 sử dụng chỉ số Gini để chọn thuộc tính phân nhánh.
> * C. ID3 có thể trực tiếp xử lý thuộc tính số liên tục mà không cần rời rạc hóa.
> * **D. ID3 chọn thuộc tính có Information Gain lớn nhất để làm nút phân nhánh.**

**Đáp án đúng: D**

* **Giải thích chi tiết đáp án đúng:**
  ID3 tính $\mathrm{Gain}(S, A) = H(S) - \sum \frac{|S_v|}{|S|}H(S_v)$ cho từng thuộc tính và chọn thuộc tính làm giảm Entropy nhiều nhất (**Gain lớn nhất**).
* **Tại sao các câu kia SAI?**
  * **A:** Sai — đó là đặc điểm của **CART**. ID3 tạo **cây đa nhánh** (thuộc tính có 3 giá trị thì xòe 3 nhánh).
  * **B:** Sai — chỉ số **Gini** là của **CART**; ID3 dùng **Entropy & Information Gain**.
  * **C:** Sai — ID3 gốc chỉ chia được thuộc tính rời rạc; gặp số liên tục bắt buộc phải rời rạc hóa (chia khoảng) trước.

---

### BT 5.8
> **Đề bài:** Một nhược điểm của ID3 là gì?
> * A. Không thể tạo ra cây đa phân nhánh.
> * **B. Dễ bị ảnh hưởng bởi các thuộc tính có nhiều giá trị.**
> * C. Yêu cầu dữ liệu đầu vào phải được chuẩn hóa.
> * D. Chỉ áp dụng được cho bài toán hồi quy.

**Đáp án đúng: B**

* **Giải thích chi tiết đáp án đúng:**
  Đây là **"bẫy cột ID"** kinh điển của Information Gain: một cột có quá nhiều giá trị riêng biệt (như `Mã khách hàng`, `Số căn cước`, `Ngày tháng`) sẽ tách dữ liệu thành hàng trăm nhánh nhỏ, mỗi nhánh chỉ có 1 mẫu $\implies$ thuần $100\%$ ($H_{\text{sau}} = 0$) $\implies$ Gain cao tối đa một cách giả tạo nhưng hoàn toàn vô dụng khi dự đoán mẫu mới.
* **Tại sao các câu kia SAI?**
  * **A:** Ngược — ID3 *có* tạo cây đa phân nhánh.
  * **C:** Sai — Cây quyết định **không cần chuẩn hóa dữ liệu** (vì chỉ đếm tần suất và so sánh thứ tự).
  * **D:** Ngược — ID3 gốc chỉ áp dụng cho **phân loại**, không làm được hồi quy.

---

### BT 5.9
> **Đề bài:** Phát biểu nào sau đây là **SAI** về CART?
> * A. CART chỉ xây dựng cây nhị phân.
> * B. CART dùng chỉ số Gini cho bài toán phân lớp.
> * **C. CART không thể áp dụng cho bài toán hồi quy.**
> * D. CART tìm ngưỡng tối ưu cho thuộc tính số bằng cách sắp xếp và duyệt các điểm chia.

**Đáp án đúng: C**

* **Giải thích chi tiết:**
  Ngay tên viết tắt của **CART** đã là **C**lassification **A**nd **R**egression **T**rees (Cây Phân loại **và Hồi quy**)! Do đó câu nói *"CART không thể áp dụng cho bài toán hồi quy"* là **SAI hoàn toàn**.
* **Cả A, B, D đều ĐÚNG:** CART luôn chẻ nhị phân 2 nhánh (A), dùng Gini cho phân loại (B), và với biến số liên tục thì sắp tăng dần rồi duyệt các ngưỡng trung điểm (D).

---

### BT 5.10
> **Đề bài:** Khi xây dựng cây hồi quy, CART chọn phép phân nhánh dựa trên tiêu chí nào?
> * A. Information Gain
> * B. Chỉ số Gini
> * **C. Reduction in Variance (Giảm phương sai)**
> * D. Entropy của biến mục tiêu

**Đáp án đúng: C**

* **Giải thích chi tiết đáp án đúng:**
  Trong bài hồi quy, đích $y$ là con số liên tục nên ta đo độ tản mạn bằng **Phương sai** $V(S) = \frac{1}{n}\sum (y_i - \bar{y}_S)^2$. CART chọn nhát cắt làm **Mức giảm phương sai** $\Delta V = V(S) - (\frac{n_L}{n}V(L) + \frac{n_R}{n}V(R))$ lớn nhất (tương đương làm tổng bình phương sai số $\mathrm{SSE}(L) + \mathrm{SSE}(R)$ nhỏ nhất).
* **Tại sao A, B, D SAI?** Cả Information Gain (A), Gini (B) và Entropy (D) đều chỉ dùng để đo độ lẫn của các **nhãn lớp rời rạc** trong bài toán **Phân loại**.

---

### BT 5.11
> **Đề bài:** Entropy của một tập dữ liệu chứa đúng một lớp duy nhất có giá trị là bao nhiêu?
> * A. $1\text{ bit}$
> * **B. $0$**
> * C. $0{,}5\text{ bit}$
> * D. Không xác định

**Đáp án đúng: B**

* **Giải thích:** Tập chỉ có $1$ lớp duy nhất nghĩa là $p_1 = 1$ (thuần khiết $100\%$). Thay vào công thức: $H = -1 \cdot \log_2(1) = -1 \cdot 0 = \mathbf{0}$. Các lớp vắng mặt có $p_k = 0$ theo quy ước giới hạn $0\log 0 = 0$ nên không gây lỗi "không xác định" (loại D).

---

### BT 5.12
> **Đề bài:** Trong thuật toán ID3, việc chọn thuộc tính phân nhánh dừng lại khi nào?
> * **A. Khi tất cả các mẫu trong nút thuộc cùng một lớp, hoặc không còn thuộc tính nào để phân chia.**
> * B. Khi cây đạt đến độ sâu $3$.
> * C. Khi Information Gain của tất cả các thuộc tính đều lớn hơn $0$.
> * D. Khi tập dữ liệu có ít hơn $100$ mẫu.

**Đáp án đúng: A**

* **Giải thích:** Đây là hai điều kiện dừng tự nhiên cốt lõi của thuật toán ID3 nguyên bản (khi nút đã thuần $H = 0$ thì trả nhãn duy nhất đó; khi hết thuộc tính để hỏi thì bầu đa số).
* **Tại sao B, C, D SAI?**
  * **B (Độ sâu $3$):** `max_depth = 3` chỉ là ngưỡng tiền cắt tỉa *tùy chọn* do người dùng cài thêm, không phải luật mặc định của ID3.
  * **C (Mọi Gain $> 0$):** Nếu Gain còn dương nghĩa là chia tiếp vẫn làm giảm độ hỗn loạn — càng phải chia tiếp chứ không phải lúc dừng!
  * **D (Ít hơn $100$ mẫu):** Không có con số bắt buộc $100$ nào (bảng thời tiết trong slide chỉ có $14$ mẫu và BT 5.21 chỉ có $5$ mẫu vẫn dựng cây bình thường!).

---

### BT 5.13
> **Đề bài:** Công thức Information Gain $\mathrm{Gain}(S, A) = H(S) - \sum \frac{|S_v|}{|S|} H(S_v)$ thể hiện điều gì?
> * A. Tổng entropy của các tập con sau khi chia.
> * **B. Mức giảm entropy trung bình sau khi phân nhánh theo thuộc tính $A$.**
> * C. Entropy của thuộc tính $A$.
> * D. Tỉ lệ mẫu được phân lớp đúng.

**Đáp án đúng: B**

* **Giải thích:** $H(S)$ là độ bất định trước chia, $\sum \frac{|S_v|}{|S|}H(S_v)$ là độ bất định trung bình (kỳ vọng) sau khi biết $A$. Hiệu của chúng chính là **mức giảm entropy trung bình** về nhãn nhờ thuộc tính $A$.
* **Loại A, C, D:** A thiếu trọng số và phép trừ khỏi $H(S)$; C nhầm sang đo độ bất định của bản thân cột $A$ (gọi là *Split Information*); D là định nghĩa của **Accuracy**.

---

### BT 5.14
> **Đề bài:** Cho tập dữ liệu có $10$ mẫu, lớp “Có” ($6$ mẫu), lớp “Không” ($4$ mẫu). Entropy của tập này gần nhất với giá trị nào?
> * A. $1{,}0\text{ bit}$
> * **B. $0{,}97\text{ bit}$**
> * C. $0{,}88\text{ bit}$
> * D. $0{,}5\text{ bit}$

**Đáp án đúng: B**

* **Tính tay nhanh:** $p_{\text{Có}} = \frac{6}{10} = 0{,}6$; $p_{\text{Không}} = \frac{4}{10} = 0{,}4$.
  $$H_2 = -0{,}6\log_2(0{,}6) - 0{,}4\log_2(0{,}4) \approx 0{,}4422 + 0{,}5288 = \mathbf{0{,}9710\text{ bit}} \approx \mathbf{0{,}97\text{ bit}}$$
* **Mẹo loại nhanh không cần bấm máy:** Tỷ lệ $60/40$ rất gần $50/50$ ($1{,}0\text{ bit}$) và cân bằng hơn $70/30$ ($0{,}88\text{ bit}$ ở BT 5.1) $\implies$ chắc chắn phải nằm giữa $0{,}88$ và $1{,}0$ $\implies$ chọn ngay **$0{,}97\text{ bit}$**!

---

### BT 5.15
> **Đề bài:** Đặc điểm nào khiến ID3 không phù hợp với dữ liệu thực tế nếu không được cải tiến?
> * A. Chỉ xây dựng cây nhị phân.
> * **B. Không xử lý được thuộc tính số liên tục một cách trực tiếp.**
> * C. Luôn tạo ra cây có độ sâu lớn.
> * D. Yêu cầu dữ liệu phải được chuẩn hóa về $[0, 1]$.

**Đáp án đúng: B**

* **Giải thích:** Dữ liệu thực tế (tuổi, thu nhập, huyết áp, diện tích) tràn ngập số thực liên tục, trong khi ID3 gốc chỉ chia được dữ liệu rời rạc. Do đó phải cải tiến lên C4.5 hoặc dùng CART (tự tìm ngưỡng cắt $x \le t$).
* **Loại A, C, D:** A sai (ID3 là cây đa nhánh); C sai (nếu dữ liệu đơn giản cây có thể dừng ngay ở độ sâu 1–2); D sai (cây không cần chuẩn hóa về $[0, 1]$).

---

### BT 5.16
> **Đề bài:** Chỉ số Gini cho tập dữ liệu có $4$ mẫu: $3$ mẫu lớp A, $1$ mẫu lớp B là bao nhiêu?
> * **A. $0{,}375$**
> * B. $0{,}5$
> * C. $0{,}25$
> * D. $0{,}0$

**Đáp án đúng: A**

* **Tính tay:** $p_A = \frac{3}{4} = 0{,}75$; $p_B = \frac{1}{4} = 0{,}25$.
  $$G = 1 - \left(\frac{3}{4}\right)^2 - \left(\frac{1}{4}\right)^2 = 1 - \frac{9}{16} - \frac{1}{16} = \frac{6}{16} = \frac{3}{8} = \mathbf{0{,}375}$$
* **Bẫy hay gặp (Câu C — $0{,}25$):** Rất nhiều bạn nhầm lấy luôn tỷ lệ lớp thiểu số $p_B = 1/4 = 0{,}25$ (đó là *Classification Error*, không phải Gini!).

---

### BT 5.17
> **Đề bài:** Trong CART phân lớp, một phép chia được coi là tốt hơn nếu:
> * A. Tổng Gini có trọng số của hai tập con lớn hơn Gini của nút cha.
> * **B. Tổng Gini có trọng số của hai tập con nhỏ hơn Gini của nút cha.**
> * C. Số lượng mẫu trong hai tập con bằng nhau.
> * D. Cả hai tập con đều có Gini bằng $0{,}5$.

**Đáp án đúng: B**

* **Giải thích:** Gini là **độ vẩn đục** (càng nhỏ càng sạch). Một phép chia có ích khi độ vẩn đục trung bình sau chia ($G_{\mathrm{split}}$) **nhỏ hơn** độ vẩn đục của nút cha ($G(S)$), tức tạo ra mức giảm Gini $\Delta G = G(S) - G_{\mathrm{split}} > 0$.
* **Loại C, D:** Chia số mẫu bằng nhau 50–50 (C) nhưng hai bên vẫn trộn lẫn A/B y như cũ thì chẳng có ích gì; còn cả hai con đều $G = 0{,}5$ (D) là hỗn tạp tối đa!

---

### BT 5.18
> **Đề bài:** Khi xử lý thuộc tính hạng mục có $3$ giá trị $\{X, Y, Z\}$, CART sẽ thực hiện:
> * A. Luôn tạo ba nhánh tương ứng với $X, Y, Z$.
> * B. Chỉ chọn một giá trị và so sánh bằng.
> * **C. Duyệt các cách gộp thành hai nhóm (ví dụ $\{X\}$ vs $\{Y, Z\}$) để tìm phép chia nhị phân tốt nhất.**
> * D. Bỏ qua thuộc tính này vì không phải số.

**Đáp án đúng: C**

* **Giải thích:** Vì CART luôn dựng cây nhị phân, với thuộc tính hạng mục $\{X, Y, Z\}$ nó thử cả 3 cách phân hoạch thành 2 rổ: $\{X\}$ vs $\{Y, Z\}$, $\{Y\}$ vs $\{X, Z\}$, và $\{Z\}$ vs $\{X, Y\}$ để chọn cách có $G_{\mathrm{split}}$ nhỏ nhất.
* **Loại A, B, D:** A là cách làm của **ID3**; B chỉ thử 1 giá trị cố định nên dễ bỏ sót phép chia tốt nhất; D sai vì CART vẫn xử lý được biến hạng mục.

---

### BT 5.19
> **Đề bài:** Trong cây hồi quy, giá trị dự đoán tại nút lá được tính như thế nào?
> * A. Là giá trị xuất hiện nhiều nhất.
> * B. Là trung vị của các giá trị mục tiêu trong nút.
> * **C. Là trung bình cộng của các giá trị mục tiêu trong nút.**
> * D. Là giá trị lớn nhất của biến mục tiêu.

**Đáp án đúng: C** *(Giống BT 5.5 — khẳng định lại nguyên lý: tối ưu lỗi bình phương $\implies$ dự đoán lá bằng trung bình cộng $\bar{y}_{\text{leaf}}$).*

---

### BT 5.20
> **Đề bài:** Reduction in Variance lớn nhất đạt được khi:
> * A. Phương sai của cả hai tập con đều lớn.
> * **B. Phương sai của cả hai tập con đều nhỏ.**
> * C. Tổng phương sai trọng số của hai tập con lớn hơn phương sai nút cha.
> * D. Phương sai của một tập con bằng $0$, tập còn lại bằng phương sai nút cha.

**Đáp án đúng: B**

* **Giải thích:** Nhìn công thức $\Delta V = V(S) - \big(\frac{n_L}{n}V(L) + \frac{n_R}{n}V(R)\big)$. Với cùng một nút cha $V(S)$ cố định, muốn hiệu số $\Delta V$ **lớn nhất** thì số trừ (tổng phương sai trọng số của hai tập con) phải **nhỏ nhất** $\implies$ **phương sai của cả hai tập con đều nhỏ** (tốt nhất là cả hai cùng bằng $0$, khi đó $\Delta V = V(S)$ đạt cực đại tuyệt đối!).

---

# PHẦN B: BÀI TẬP DỰNG TAY `buys_computer` & 4 BÀI THỰC HÀNH PYTHON (BT 5.22 – BT 5.25)

## 1. Dựng tay cây ID3 trên bảng 14 khách hàng `buys_computer` (Slide 4.1 tr. 31 & BT 5.22)

Bảng dữ liệu gồm $14$ khách hàng với $4$ cột đặc trưng (`Tuổi`, `Thu nhập`, `Sinh viên`, `Tín dụng`) và cột đáp án `Mua máy tính` (`9 Có`, `5 Không`). *(Cột `ID` từ 1–14 chỉ là số thứ tự, bắt buộc loại bỏ trước khi tính!)*

### Bước 1: Tính Entropy nút gốc $S$ ($9$ Có, $5$ Không — dùng $\log_2$, đơn vị bit)
$$H_2(S) = -\frac{9}{14}\log_2\frac{9}{14} - \frac{5}{14}\log_2\frac{5}{14} \approx \mathbf{0{,}9403\text{ bit}}$$

### Bước 2: So sánh Information Gain của cả 4 thuộc tính tại Nút gốc

| Thuộc tính | Các nhánh con (`Có` / `Không`) | Entropy sau chia có trọng số | $\mathrm{Gain} = 0{,}9403 - H_{\text{sau}}$ |
| :--- | :--- | :---: | :---: |
| **`Tuổi`** | Trẻ ($2/3$), Trung niên ($4/0 \to H=0$), Già ($3/2$) | $\frac{5}{14}(0{,}9710) + \frac{4}{14}(0) + \frac{5}{14}(0{,}9710) = 0{,}6935$ | **$\mathbf{0{,}2467\text{ bit}}$ (LỚN NHẤT!)** |
| `Sinh viên` | Không ($3/4$), Có ($6/1$) | $\frac{7}{14}(0{,}9852) + \frac{7}{14}(0{,}5917) = 0{,}7885$ | $0{,}1518\text{ bit}$ |
| `Tín dụng` | Tốt ($6/2$), Xuất sắc ($3/3$) | $\frac{8}{14}(0{,}8113) + \frac{6}{14}(1{,}0000) = 0{,}8922$ | $0{,}0481\text{ bit}$ |
| `Thu nhập` | Cao ($2/2$), TB ($4/2$), Thấp ($3/1$) | $\frac{4}{14}(1) + \frac{6}{14}(0{,}9183) + \frac{4}{14}(0{,}8113) = 0{,}9111$ | $0{,}0292\text{ bit}$ |

$\implies$ Chọn **`Tuổi`** làm Nút gốc!

### Bước 3: Xử lý đệ quy trên từng nhánh của `Tuổi`
1. **Nhánh `Tuổi = Trung niên` ($4$ mẫu: $4$ Có, $0$ Không):** Đã thuần $100\%$ $\implies$ thành **Lá `Có`**.
2. **Nhánh `Tuổi = Trẻ` ($5$ mẫu: $2$ Có, $3$ Không):**
   * Nhìn vào cột `Sinh viên`: cả $2$ người là `Sinh viên = Có` đều mua máy (`Có`), cả $3$ người `Sinh viên = Không` đều không mua (`Không`)!
   * Entropy sau chia bằng $0 \implies \mathrm{Gain} = 0{,}9710$ (tối đa) $\implies$ chia theo **`Sinh viên`** là dừng sạch!
3. **Nhánh `Tuổi = Già` ($5$ mẫu: $3$ Có, $2$ Không):**
   * Nhìn vào cột `Tín dụng`: cả $3$ người `Tín dụng = Tốt` đều mua (`Có`), cả $2$ người `Tín dụng = Xuất sắc` đều không mua (`Không`)!
   * Entropy sau chia bằng $0 \implies$ chia theo **`Tín dụng`** là dừng sạch!

**Cây ID3 hoàn chỉnh (có đúng 5 nút lá — cột `Thu nhập` thậm chí không cần dùng tới!):**
```text
                        [ Tuổi ]
               /           |            \
            Trẻ        Trung niên        Già
            /              |              \
     [ Sinh viên ]     (Lá: Có)       [ Tín dụng ]
       /      \                         /      \
     Có       Không                   Tốt     Xuất sắc
     /          \                     /          \
 (Lá: Có)   (Lá: Không)          (Lá: Có)    (Lá: Không)
```

---

## 2. Giải thích chi tiết 4 Bài Thực hành Python (BT 5.22 – BT 5.25)

### BT 5.22 — Cài đặt ID3 từ đầu (`build_tree` & `predict`)
* **Ý tưởng cấu trúc dữ liệu `dictionary` (từ điển lồng nhau) trong Python:**
  * Nếu là nút lá, lưu ngắn gọn: `{"leaf": "co"}`.
  * Nếu là nút chia, lưu 3 thông tin: `{"col": 0, "default": "co", "branches": {...}}`. Trong đó `"default"` là **nhãn đa số của nút cha** để dự phòng nếu sau này gặp một giá trị lạ chưa từng xuất hiện lúc học!
* **Mẹo tối ưu trong code:** Tại cùng một nút cha, vì $H(S)$ giống nhau cho mọi cột ứng viên nên thay vì tính `max(Gain)`, ta chỉ cần tính `min(Entropy sau chia)` là chọn ra đúng cùng một cột tốt nhất.

### BT 5.23 — Thực hành CART Phân loại trên bộ dữ liệu hoa Iris (`max_depth = None, 2, 3`)
* **Giải thích các thuật ngữ trong code `scikit-learn`:**
  * `train_test_split(..., stratify=d.target)`: Chữ `stratify` (chia phân tầng) đảm bảo tỷ lệ 3 loài hoa Iris trong tập Train và tập Test giống hệt nhau (mỗi loài chia đều), không bị lệch.
  * `DecisionTreeClassifier(criterion="gini", max_depth=depth)`: Dựng cây CART nhị phân dùng chỉ số Gini. Khi `max_depth=None`, cây mọc tự do không giới hạn độ sâu.
* **Cách đọc một ô nút khi vẽ cây bằng `plot_tree`:**
  * Dòng 1 (`petal length <= 2.45`): Câu hỏi rẽ nhánh (Đúng rẽ Trái, Sai rẽ Phải).
  * `gini = 0.667`: Độ vẩn đục Gini tại nút đó.
  * `samples = 112`: Số mẫu dữ liệu đi qua nút này.
  * `value = [37, 37, 38]`: Số mẫu thuộc từng lớp trong 3 loài hoa tại nút này.
* **Kết quả thực tế & Bài học rút ra:**
  * `max_depth = None` (mọc tự do): Train = `100%`, Test = `94,7%` $\to$ có dấu hiệu hơi quá khớp (chênh lệch $5{,}3\%$).
  * `max_depth = 2`: Train = `96,4%`, Test = `94,7%` $\to$ cây rất gọn.
  * `max_depth = 3`: Train = `98,2%`, Test = `97,4%` $\to$ **tốt nhất trên Test!** Chứng minh việc giới hạn độ sâu (tiền cắt tỉa) giúp cây tổng quát hóa tốt hơn cây mọc tự do.

### BT 5.24 — Thực hành CART Hồi quy trên $y = 2x + \sin(x) + \text{nhiễu}$ (`max_depth = 2, 5, 10`)
* **Điều gì xảy ra trên biểu đồ?**
  * Đường dự đoán của `DecisionTreeRegressor` **không phải đường cong trơn**, mà là **đường gấp khúc bậc thang nằm ngang** (mỗi bậc ngang tương ứng với trung bình cộng của 1 nút lá).
  * `max_depth = 2`: Chỉ có tối đa $2^2 = 4$ bậc thang to $\implies$ quá thô (**Underfitting**, Test RMSE = `0,913`).
  * `max_depth = 5`: Các bậc thang ôm vừa khít xu hướng cong thật (**Good Fit**, Test RMSE thấp nhất = `0,881`).
  * `max_depth = 10`: Cây đẻ ra hàng chục bậc thang nhỏ li ti giật lên giật xuống để đuổi theo từng hạt nhiễu ngẫu nhiên (**Overfitting**, Test RMSE lại vọt xấu lên `0,921` dù lỗi Train gần bằng $0$!).

### BT 5.25 — Cây từ file CSV khách hàng (`min_samples_leaf` & `feature_importances_`)
* **Tác dụng của `min_samples_leaf` (Tiền cắt tỉa):**
  * Khi đổi từ `min_samples_leaf = 1` (cho phép lá chỉ có 1 người) sang `min_samples_leaf = 5` (bắt mỗi lá phải gom ít nhất 5 khách hàng), cây bớt học vẹt các ca cá biệt nên điểm Test tăng vọt (bài phân loại `mua` tăng từ `82,6%` lên `91,3%`; bài hồi quy `gia_tri` tăng $R^2$ từ `0,506` lên `0,672`).
* **Giải thích khái niệm `feature_importances_` (Độ quan trọng của đặc trưng):**
  * *Dịch sang tiếng đời thường:* Là bảng chấm điểm (tổng các cột cộng lại bằng $100\%$) xem mỗi cột đầu vào (`tuoi`, `thu_nhap`) đóng góp bao nhiêu phần trăm vào tổng lượng giảm Gini / giảm Phương sai trên toàn bộ cái cây.
  * *Lưu ý khi vấn đáp:* Nếu `thu_nhap` có độ quan trọng `0,98` (98%), điều đó có nghĩa là cây đang dựa chủ yếu vào `thu_nhap` để chia nhánh — nhưng **tương quan / độ quan trọng trong mô hình chưa tự động chứng minh quan hệ nhân quả ngoài đời thực**!