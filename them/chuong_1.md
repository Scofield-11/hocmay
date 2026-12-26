# CHƯƠNG 1: GIỚI THIỆU VỀ HỌC MÁY (MACHINE LEARNING) — CẨM NANG SIÊU CHI TIẾT

## MỤC LỤC CHƯƠNG 1

1. [Bức tranh tổng quan: Học máy là gì và tại sao nó thay đổi thế giới?](#1-bức-tranh-tổng-quan-học-máy-là-gì-và-tại-sao-nó-thay-đổi-thế-giới)
2. [Phân loại 4 phương thức Học máy (Kèm ví dụ & Ẩn dụ trực quan)](#2-phân-loại-4-phương-thức-học-máy)
3. [Quy trình thực chiến của một bài toán Học máy (Train - Validation - Test)](#3-quy-trình-thực-chiến-của-một-bài-toán-học-máy)
4. [Các khái niệm cốt lõi — Xương sống của mọi thuật toán](#4-các-khái-niệm-cốt-lõi--xương-sống-của-mọi-thuật-toán)
5. [Xác suất & Thuật toán Naive Bayes (Kèm ví dụ lọc Spam chạy tay)](#5-xác-suất--thuật-toán-naive-bayes)
6. [Toán học nền tảng cho Học máy (Đại số tuyến tính dễ hiểu)](#6-toán-học-nền-tảng-cho-học-máy-đại-số-tuyến-tính-dễ-hiểu)
7. [Công cụ lập trình Python cho Học máy (Kèm code NumPy minh họa)](#7-công-cụ-lập-trình-python-cho-học-máy)
8. [Giải chi tiết 20 câu hỏi trắc nghiệm Chương 1](#8-giải-chi-tiết-20-câu-hỏi-trắc-nghiệm-chương-1)

---

## 1. BỨC TRANH TỔNG QUAN: HỌC MÁY LÀ GÌ VÀ TẠI SAO NÓ THAY ĐỔI THẾ GIỚI?

### 1.1. Phân biệt nhanh: AI, Machine Learning và Deep Learning

Nhiều người thường dùng lẫn lộn 3 thuật ngữ này. Hãy hình dung chúng như **3 vòng tròn đồng tâm** lồng vào nhau:

* **Trí tuệ nhân tạo (AI - Artificial Intelligence)** là vòng tròn **lớn nhất**: Mọi kỹ thuật giúp máy tính bắt chước trí thông minh của con người (kể cả những hệ thống viết toàn lệnh `if-else` cứng nhắc từ thập niên 1950).
* **Học máy (ML - Machine Learning)** nằm **bên trong AI**: Là tập con của AI, nơi máy tính **tự rút ra quy luật từ dữ liệu** mà không cần con người viết sẵn từng câu lệnh `if-else`.
* **Học sâu (DL - Deep Learning)** nằm **bên trong ML**: Là tập con của ML, sử dụng các **Mạng nơ-ron nhân tạo nhiều tầng (Deep Neural Networks)** mô phỏng não bộ người để xử lý dữ liệu siêu phức tạp như ảnh, âm thanh, ngôn ngữ (ví dụ: ChatGPT, nhận diện khuôn mặt).

### 1.2. Định nghĩa kinh điển của Tom Mitchell (1997)

Để định nghĩa một cách khoa học thế nào là "máy đang học", giáo sư Tom Mitchell đã đưa ra bộ ba $(T, P, E)$ nổi tiếng:

> *"Một chương trình máy tính được xem là **học** từ kinh nghiệm $E$ đối với một lớp các nhiệm vụ $T$ và thước đo hiệu năng $P$, nếu hiệu năng của nó ở các nhiệm vụ trong $T$, được đo bằng $P$, được cải thiện nhờ kinh nghiệm $E$."*

Hãy phân tích bộ ba $(T, P, E)$ qua **3 ví dụ thực tế** để thấy nó cực kỳ dễ hiểu:

1. **Ví dụ 1: Hệ thống lọc Email Rác (Spam Filter)**
   * **Nhiệm vụ ($T$):** Phân loại một email mới đến là *Spam* (thư rác) hay *Ham* (thư bình thường).
   * **Kinh nghiệm ($E$):** Hàng trăm nghìn email trong quá khứ đã được người dùng đánh dấu sẵn đâu là Spam, đâu là Ham.
   * **Thước đo hiệu năng ($P$):** Tỷ lệ phần trăm email được phân loại chính xác (Accuracy).
   * *Sự cải thiện:* Ban đầu máy đoán bừa (đúng $50\%$). Sau khi đọc $100.000$ email ($E$), máy nhận ra email nào có chữ `"trúng thưởng 1 tỷ"`, `"click ngay"` thường là Spam, giúp tỷ lệ đoán đúng ($P$) tăng lên $99\%$.

2. **Ví dụ 2: Chương trình chơi Cờ Vua / Cờ Vây (AlphaGo)**
   * **Nhiệm vụ ($T$):** Chơi cờ và giành chiến thắng.
   * **Kinh nghiệm ($E$):** Tự chơi hàng triệu ván cờ với chính nó (self-play) và học từ kỳ phổ của các đại kiện tướng.
   * **Thước đo hiệu năng ($P$):** Tỷ lệ thắng khi thi đấu với các đối thủ khác.

3. **Ví dụ 3: Hệ thống gợi ý phim (Netflix / TikTok)**
   * **Nhiệm vụ ($T$):** Gợi ý video/phim mà người dùng muốn xem tiếp theo.
   * **Kinh nghiệm ($E$):** Lịch sử xem, thời gian dừng lại xem, lượt thích/bỏ qua của hàng triệu người dùng.
   * **Thước đo hiệu năng ($P$):** Tỷ lệ người dùng nhấn vào xem (Click-Through Rate) và tổng thời gian xem.

### 1.3. Sự khác biệt cốt lõi: Lập trình truyền thống vs. Học máy

Hãy tưởng tượng bạn muốn viết một phần mềm **nhận diện bức ảnh có chứa con Mèo hay không**.

* **Cách 1: Lập trình truyền thống (Rule-based Programming)**
  * *Đầu vào:* Dữ liệu (Bức ảnh) + **Quy tắc do con người viết (`if-else`)**.
  * *Đầu ra:* Kết quả (Có mèo / Không có mèo).
  * *Vấn đề:* Bạn phải ngồi viết code mô tả con mèo: *"Nếu có 2 tai hình tam giác, có 2 mắt tròn, có ria mép, có 4 chân..."*. Nhưng chuyện gì xảy ra nếu con mèo đang ngủ cuộn tròn, quay lưng lại, hay chụp trong bóng tối? Các câu lệnh `if-else` sẽ dài hàng triệu dòng và **thất bại hoàn toàn**.

* **Cách 2: Học máy (Machine Learning)**
  * *Đầu vào:* Dữ liệu ($100.000$ bức ảnh) + **Kết quả mẫu** (Đáp án ảnh nào là Mèo, ảnh nào Không).
  * *Đầu ra:* **Quy tắc (Mô hình / Model)** do máy tự tìm ra.
  * *Cách hoạt động:* Bạn không cần giải thích con mèo trông thế nào. Máy tự quét qua $100.000$ bức ảnh, tự rút ra các đặc trưng ẩn (hình dáng lông, tai, mắt, tỷ lệ khuôn mặt...) và tự tạo ra một **Mô hình (Model)** có khả năng nhận diện mèo ở mọi góc độ.

| Tiêu chí | Lập trình truyền thống | Học máy (Machine Learning) |
| :--- | :--- | :--- |
| **Tư duy cốt lõi** | Con người nghĩ ra luật $\rightarrow$ Viết code cho máy chạy. | Đưa dữ liệu cho máy $\rightarrow$ Máy tự tìm ra luật. |
| **Đầu vào (Input)** | Dữ liệu + Chương trình (Luật `if-else`). | Dữ liệu + Đáp án mẫu (hoặc chỉ Dữ liệu). |
| **Đầu ra (Output)** | Kết quả thực thi. | **Mô hình (Model / Chương trình học được)**. |
| **Khả năng thích ứng** | Cứng nhắc. Gặp tình huống mới phải sửa code bằng tay. | Linh hoạt. Có dữ liệu mới chỉ cần huấn luyện lại. |

### 1.4. Ứng dụng thực tế & Nhận diện cái gì KHÔNG PHẢI Học máy

* **Các ứng dụng điển hình của Học máy:**
  1. **Xe tự hành (Self-Driving Cars):** Theo GS. Sridhar Lakshmanan (ĐH Michigan-Dearborn), xe tự hành phải kết hợp 2 yếu tố: *(1) Xử lý khối lượng dữ liệu khổng lồ từ camera, radar, LiDAR nhanh như máy tính*, và *(2) Thông minh như não người để thích ứng với cả môi trường quen thuộc lẫn tình huống bất ngờ (trời mưa lớn, người đi bộ đột ngột băng qua đường)*.
  2. **Thị giác máy tính (Computer Vision):** Mở khóa FaceID, phát hiện khối u ung thư trên ảnh chụp X-quang/MRI, nhận diện biển số xe tự động.
  3. **Xử lý ngôn ngữ tự nhiên (NLP):** Dịch tự động (Google Translate), trợ lý ảo (Siri, Gemini), phân tích cảm xúc bình luận khách hàng, lọc email Spam.
  4. **Tài chính & Thương mại điện tử:** Phát hiện giao dịch gian lận thẻ tín dụng theo thời gian thực, dự báo giá cổ phiếu, chấm điểm tín dụng vay vốn.

* **Cái gì KHÔNG PHẢI là Học máy?**
  * Mọi công việc làm **thủ công bằng tay** (ví dụ: *biên dịch tài liệu bằng cách tra từ điển thủ công*) hoặc chạy theo **công thức toán/luật cố định không bao giờ thay đổi** (ví dụ: *máy tính bỏ túi cộng trừ nhân chia, phần mềm tính lương nhân viên theo công thức cố định*) đều **KHÔNG phải** là Học máy.

---

## 2. PHÂN LOẠI 4 PHƯƠNG THỨC HỌC MÁY

Dựa trên **cách thức dữ liệu được cung cấp** và **cách máy tương tác để học**, Học máy được chia thành **4 nhóm chính**:

### 2.1. Học có giám sát (Supervised Learning)

Đây là nhóm phổ biến nhất, chiếm khoảng $70\% - 80\%$ các ứng dụng thực tế hiện nay.

* **Ẩn dụ trực quan:** Giống như một học sinh ôn thi đại học bằng cách làm **1.000 đề thi có sẵn đáp án chi tiết** ở cuối sách và có **thầy giáo chấm bài (giám sát)**. Làm sai câu nào, học sinh xem đáp án để rút kinh nghiệm, đến lúc đi thi thật gặp đề mới sẽ tự làm được.
* **Bản chất dữ liệu:** Tập huấn luyện (Training Set) **bắt buộc** phải bao gồm các cặp **(Đặc trưng, Nhãn)**, ký hiệu là $\{(\mathbf{x}_1, y_1), (\mathbf{x}_2, y_2), \dots, (\mathbf{x}_N, y_N)\}$.
  * $\mathbf{x}_i$: Vector đặc trưng đầu vào (Input / Features) — ví dụ: diện tích, số phòng ngủ của ngôi nhà.
  * $y_i$: Nhãn / Đáp án đúng (Label / Target) — ví dụ: giá bán thực tế của ngôi nhà đó.
* **Mục tiêu:** Học một hàm ánh xạ $f$ sao cho $y_i \approx f(\mathbf{x}_i)$ để dự đoán nhãn $\hat{y}$ cho dữ liệu mới $\mathbf{x}_{\text{new}}$.

Học có giám sát được chia làm **2 bài toán lớn** dựa vào **kiểu dữ liệu của nhãn $y$**:

#### A. Bài toán Phân lớp (Classification)
* **Dấu hiệu nhận biết:** Nhãn đầu ra $y$ là các giá trị **RỜI RẠC**, thuộc về một số hữu hạn các nhóm (lớp / class).
  * *Phân lớp nhị phân (Binary Classification):* Chỉ có đúng **2 lớp** (Ví dụ: Spam / Không Spam, Đỗ / Trượt, Mắc bệnh / Khỏe mạnh, Gian lận / Bình thường).
  * *Phân lớp đa lớp (Multi-class Classification):* Có **từ 3 lớp trở lên** (Ví dụ: Nhận dạng chữ số viết tay từ $0$ đến $9$ gồm $10$ lớp; Phân loại ảnh Chó / Mèo / Chim; Phân loại loại quả Chuối / Lê / Táo).
* **Ví dụ (Từ bài giảng - Dự đoán khách hàng mua máy tính):**
  Cho dữ liệu lịch sử gồm 4 đặc trưng: `Tuổi`, `Thu nhập`, `Là sinh viên?`, `Điểm tín dụng` và nhãn `Mua máy tính` (`Yes` / `No`). Khi có một khách hàng mới bước vào cửa hàng, máy dự đoán người đó thuộc nhóm `Yes` hay `No`.
* **Các thuật toán tiêu biểu:** Hồi quy Logistic (Logistic Regression), Cây quyết định (Decision Tree), Máy vector hỗ trợ (SVM), Naive Bayes, Perceptron (PLA), Mạng nơ-ron nhân tạo (ANN).

#### B. Bài toán Hồi quy (Regression)
* **Dấu hiệu nhận biết:** Nhãn đầu ra $y$ là một **SỐ THỰC LIÊN TỤC** (có thể nhận vô số giá trị trong một khoảng, như giá tiền, nhiệt độ, cân nặng, điểm số).
* **Ví dụ (Từ bài giảng - Dự đoán giá nhà):**

| Diện tích ($x_1$) | Số phòng ngủ ($x_2$) | Cách Hồ Gươm ($x_3$) | Giá tiền thực tế ($y$) |
| :---: | :---: | :---: | :---: |
| $70\text{ m}^2$ | $1$ | $5\text{ km}$ | $800\text{ triệu}$ |
| $90\text{ m}^2$ | $2$ | $5\text{ km}$ | $1.2\text{ tỷ}$ |
| $120\text{ m}^2$ | $3$ | $15\text{ km}$ | $1.1\text{ tỷ}$ |

* *Bài toán:* Một căn hộ mới có diện tích $100\text{ m}^2$, $2$ phòng ngủ, cách Hồ Gươm $8\text{ km}$ sẽ có giá bao nhiêu? $\implies$ Đầu ra là một con số cụ thể (ví dụ: $1.15\text{ tỷ}$) $\implies$ **Hồi quy**.
* *Ví dụ khác:* Dự đoán giá cổ phiếu ngày mai, dự đoán lượng mưa, dự đoán doanh thu tháng tới.
* **Các thuật toán tiêu biểu:** Hồi quy tuyến tính (Linear Regression), Cây hồi quy (Decision Tree Regressor), SVR.

> **Mẹo phân biệt nhanh khi đi thi:** Hãy tự hỏi *"Đầu ra là một **NHÃN/NHÓM** (Có/Không, A/B/C) hay là một **CON SỐ ĐO ĐẠC** (bao nhiêu tiền, bao nhiêu độ)?"*
> * Nhóm $\rightarrow$ **Phân lớp (Classification)**.
> * Con số liên tục $\rightarrow$ **Hồi quy (Regression)**.

---

### 2.2. Học không giám sát (Unsupervised Learning)

* **Ẩn dụ trực quan:** Bạn đổ một rổ đồ chơi gồm ô tô, búp bê, khối rubik ra sàn trước mặt một đứa trẻ mà **không hề dạy tên gọi** của chúng. Đứa trẻ tự quan sát hình dáng, màu sắc và tự chia chúng thành 3 đống riêng biệt giống nhau.
* **Bản chất dữ liệu:** Tập dữ liệu **CHỈ CÓ ĐẦU VÀO** $\mathbf{X} = \{\mathbf{x}_1, \mathbf{x}_2, \dots, \mathbf{x}_N\}$, **hoàn toàn KHÔNG CÓ NHÃN $y$**.
* **Mục tiêu:** Máy tự khám phá **cấu trúc ẩn**, quy luật phân bố hoặc sự tương đồng bên trong dữ liệu.

Học không giám sát gồm **2 bài toán chính**:

#### A. Phân cụm (Clustering)
* **Bản chất:** Gom các điểm dữ liệu giống nhau vào cùng một cụm (cluster), sao cho các điểm *trong cùng một cụm* thì gần nhau, còn các điểm *khác cụm* thì xa nhau.
* **Ví dụ thực tế:**
  * *Phân khúc khách hàng (Customer Segmentation):* Shopee có dữ liệu tuổi tác, tổng chi tiêu, tần suất mua của $10$ triệu người dùng (không có nhãn). Thuật toán phân cụm tự chia họ thành 4 nhóm: *Khách VIP chi mạnh tay*, *Học sinh săn mã giảm giá*, *Khách vãng lai*, *Khách sắp rời bỏ* để bộ phận Marketing gửi voucher phù hợp.
  * *Gom nhóm tin tức (Google News):* Tự động gom hàng nghìn bài báo trong ngày thành các chủ đề: Thể thao, Kinh tế, Công nghệ, Giải trí.
* **Thuật toán tiêu biểu:** **K-means**, **DBSCAN**, Phân cụm phân cấp (Hierarchical Clustering).

#### B. Giảm chiều dữ liệu (Dimensionality Reduction)
* **Ẩn dụ trực quan:** Khi bạn chụp ảnh một cái cốc 3D (3 chiều) bằng điện thoại, bạn thu được một bức ảnh 2D (2 chiều). Dù đã mất đi 1 chiều (độ sâu), bạn vẫn nhìn ra ngay đó là cái cốc và giữ được hầu hết thông tin quan trọng nhất.
* **Bản chất:** Dữ liệu thực tế thường có rất nhiều đặc trưng (ví dụ: một bức ảnh $100 \times 100$ pixel có tới $10.000$ chiều!). Giảm chiều dữ liệu giúp nén dữ liệu xuống ít chiều hơn (ví dụ: từ $10.000$ chiều xuống $50$ chiều, hoặc xuống $2$ chiều để vẽ biểu đồ) **nhưng vẫn giữ lại được tối đa thông tin cốt lõi và loại bỏ nhiễu (noise)**.
* **Thuật toán tiêu biểu:** **PCA** (Principal Component Analysis — Phân tích thành phần chính).

---

### 2.3. Học bán giám sát (Semi-supervised Learning)

* **Bối cảnh ra đời:** Trong thực tế, thu thập dữ liệu thô cực kỳ **rẻ và dễ**, nhưng thuê chuyên gia ngồi gán nhãn cho từng mẫu lại cực kỳ **đắt đỏ và tốn thời gian**.
* **Bản chất dữ liệu:** Tập dữ liệu gồm **một phần rất nhỏ có nhãn** và **phần lớn còn lại không có nhãn**.
* **Ví dụ thực tế:** Một bệnh viện có $100.000$ ảnh chụp X-quang phổi. Họ chỉ đủ chi phí thuê bác sĩ đầu ngành chẩn đoán (gán nhãn) cho $1.000$ ảnh, còn $99.000$ ảnh để trống. Học bán giám sát sẽ học sơ bộ từ $1.000$ ảnh có nhãn, sau đó tận dụng cấu trúc phân bố của $99.000$ ảnh không nhãn để nâng cao độ chính xác vượt trội so với việc chỉ dùng $1.000$ ảnh có nhãn.

---

### 2.4. Học tăng cường (Reinforcement Learning)

* **Ẩn dụ trực quan:** Cách bạn huấn luyện một chú cún con. Bạn không thể đưa sách giáo khoa cho nó đọc. Thay vào đó, khi bạn hô "Ngồi xuống":
  * Nếu nó ngồi đúng $\rightarrow$ Bạn thưởng cho nó **1 miếng xúc xích (Phần thưởng dương / Reward)**.
  * Nếu nó chạy lung tung $\rightarrow$ Bạn không cho ăn hoặc nhắc nhở **(Hình phạt / Penalty)**.
  * Sau nhiều lần **Thử và Sai (Trial and Error)**, chú cún tự học được hành động nào mang lại nhiều xúc xích nhất!
* **Bản chất:** Không học từ tập dữ liệu tĩnh có sẵn. Một **Tác tử (Agent)** sẽ tương tác trực tiếp với **Môi trường (Environment)**, thực hiện **Hành động (Action)** và nhận về **Phần thưởng (Reward)** cùng **Trạng thái mới (State)**.
* **Mục tiêu:** Tìm ra chiến lược hành động để **tối đa hóa tổng phần thưởng dài hạn**.
* **Ví dụ thực tế:** AI chơi game (AlphaGo đánh bại kỳ thủ cờ vây số 1 thế giới), robot tập đi đứng giữ thăng bằng, xe tự hành học cách rẽ tránh chướng ngại vật.

### Bảng tổng kết so sánh 4 phương thức Học máy

| Phương thức học | Dữ liệu đầu vào | Mục tiêu chính | Thuật toán / Ứng dụng tiêu biểu |
| :--- | :--- | :--- | :--- |
| **Có giám sát** | Có đầy đủ nhãn $(\mathbf{X}, \mathbf{y})$ | Dự đoán nhãn $y$ cho dữ liệu mới | Linear/Logistic Regression, Decision Tree, SVM, Naive Bayes |
| **Không giám sát** | Không có nhãn (chỉ có $\mathbf{X}$) | Khám phá cấu trúc ẩn, gom nhóm, nén dữ liệu | K-means, DBSCAN, PCA |
| **Bán giám sát** | Rất ít nhãn + Rất nhiều không nhãn | Tận dụng dữ liệu không nhãn để tăng độ chính xác | Phân loại ảnh y tế, phân loại văn bản web |
| **Tăng cường** | Tương tác trực tiếp với môi trường | Tối đa hóa tổng phần thưởng dài hạn | AlphaGo, Robot tự hành, Game AI |

---

## 3. QUY TRÌNH THỰC CHIẾN CỦA MỘT BÀI TOÁN HỌC MÁY

Khi xây dựng một mô hình Học máy, ta **KHÔNG BAO GIỜ** đem toàn bộ $100\%$ dữ liệu ra để huấn luyện rồi tự khen mô hình mình giỏi. Ta phải chia dữ liệu làm **3 tập riêng biệt** (giống hệt quy trình ôn thi của học sinh):

1. **Tập Huấn luyện (Training Set — thường chiếm $60\% - 80\%$):**
   * *Ẩn dụ:* **Bài tập ôn luyện ở nhà** (có sẵn lời giải).
   * *Vai trò:* Dùng để thuật toán học và điều chỉnh các tham số (trọng số $\mathbf{w}$). Sai số trên tập này gọi là **Train Error**.

2. **Tập Thẩm định (Validation Set — thường chiếm $10\% - 20\%$):**
   * *Ẩn dụ:* **Đề thi thử** ở trường.
   * *Vai trò:* Dùng để kiểm tra xem mô hình có bị "học vẹt" không, từ đó chọn ra siêu tham số tốt nhất (ví dụ: chọn tốc độ học $\eta$, chọn bậc đa thức, hoặc dừng huấn luyện sớm - *Early Stopping*). Sai số trên tập này gọi là **Validation Error**.

3. **Tập Kiểm tra (Test Set — thường chiếm $10\% - 20\%$):**
   * *Ẩn dụ:* **Đề thi thật Đại học** (tuyệt đối giấu kín, không bao giờ cho mô hình nhìn thấy trong lúc học).
   * *Vai trò:* Đánh giá khách quan lần cuối cùng xem khi đem mô hình ra thực tế, nó hoạt động tốt đến đâu. Sai số trên tập này gọi là **Test Error**.

> **Lưu ý khi dữ liệu quá ít:** Nếu tập dữ liệu ban đầu quá nhỏ, tách riêng Validation Set sẽ làm thiếu dữ liệu để học. Lúc này người ta dùng kỹ thuật **Cross-Validation (Kiểm định chéo $k$-fold)** — chia dữ liệu thành $k$ phần bằng nhau, lần lượt lấy $1$ phần làm Validation và $k-1$ phần làm Train rồi lấy trung bình kết quả (trường hợp đặc biệt khi $k = N$ gọi là *Leave-one-out Cross-Validation*).

---

## 4. CÁC KHÁI NIỆM CỐT LÕI — XƯƠNG SỐNG CỦA MỌI THUẬT TOÁN

### 4.1. Mô hình Có tham số (Parametric) vs. Phi tham số (Non-parametric)

* **Mô hình Có tham số (Parametric Models):**
  * *Cách làm:* Giả định trước hình dáng của hàm $f(\mathbf{x})$ bằng một công thức toán học cố định (ví dụ: giả sử giá nhà là đường thẳng $f(x) = w_1 x + b$), sau đó chỉ cần tìm một số lượng **hữu hạn, cố định** các tham số $(w_1, b)$.
  * *Ưu điểm:* Huấn luyện nhanh, dễ hiểu, cần ít dữ liệu.
  * *Nhược điểm:* Nếu thực tế là đường cong mà ta lại giả định là đường thẳng thì mô hình sẽ dự đoán kém.
  * *Ví dụ:* Hồi quy tuyến tính, Hồi quy Logistic, Naive Bayes.

* **Mô hình Phi tham số (Non-parametric Models):**
  * *Cách làm:* Không ép dữ liệu vào một công thức cố định nào mà để mô hình tự linh hoạt uốn theo dữ liệu (số lượng tham số có thể tăng lên khi dữ liệu tăng).
  * *Ví dụ:* Cây quyết định (Decision Tree), K-Nearest Neighbors (KNN).

### 4.2. Hàm mất mát (Loss Function)

Làm sao máy tính biết dự đoán của nó đang "tốt" hay "tệ"? Ta cần một thước đo gọi là **Hàm mất mát $L(\mathbf{w})$** để đo độ sai lệch giữa giá trị dự đoán ($\hat{y}$) và giá trị thực tế ($y$).
**Mục tiêu của mọi bài toán Học máy:** Tìm tham số $\mathbf{w}$ sao cho $L(\mathbf{w})$ **NHỎ NHẤT CÓ THỂ**.

* **Cho bài toán Hồi quy:** Thường dùng **MSE (Mean Squared Error — Sai số bình phương trung bình)**:
  $$
  \text{MSE} = \frac{1}{N} \sum_{i=1}^{N} (y_i - \hat{y}_i)^2
  $$
  *Ví dụ tính tay:* Có 2 ngôi nhà có giá thực tế là $10$ tỷ và $5$ tỷ. Mô hình đoán là $8$ tỷ và $6$ tỷ.
  $$\text{MSE} = \frac{(10 - 8)^2 + (5 - 6)^2}{2} = \frac{4 + 1}{2} = 2.5$$
  *(Bình phương sai số giúp mọi sai số đều dương và phạt nặng hơn những dự đoán sai lệch quá lớn).*

* **Cho bài toán Phân lớp:** Thường dùng **Cross-Entropy** (cho Hồi quy Logistic, Mạng nơ-ron) hoặc **Hinge Loss** (cho SVM).

### 4.3. Thuật toán tối ưu Hạ Gradient (Gradient Descent)

Khi hàm mất mát quá phức tạp không thể giải tay bằng phương trình đạo hàm bằng $0$, ta dùng thuật toán lặp **Gradient Descent** để tìm đáy của hàm mất mát.

* **Ẩn dụ trực quan:** Hãy tưởng tượng bạn đang bị bịt mắt đứng trên sườn một ngọn núi (hàm mất mát cao) và muốn đi xuống đáy thung lũng thấp nhất (hàm mất mát nhỏ nhất).
  * Bạn dùng chân cảm nhận **độ dốc (Gradient / Đạo hàm $\nabla L(w)$)** ngay dưới chân.
  * Vì Gradient luôn chỉ hướng **đi lên dốc**, bạn sẽ bước một bước **ngược chiều Gradient** (dấu trừ $-$) để đi xuống dốc.
  * Cứ lặp đi lặp lại cho đến khi mặt đất phẳng lì ($\nabla L(w) \approx 0$) thì dừng lại!

* **Công thức cập nhật kinh điển:**
  $$
  w := w - \eta \nabla L(w)
  $$
  Trong đó:
  * $w$: Tham số (trọng số) cần tối ưu.
  * $\nabla L(w)$: Gradient (đạo hàm) của hàm mất mát tại $w$.
  * $\eta$ (đọc là *eta*): **Tốc độ học (Learning Rate)** — số dương nhỏ quyết định **độ dài mỗi bước nhảy**.

* **3 kịch bản sống còn của tốc độ học $\eta$:**
  1. **$\eta$ quá nhỏ (ví dụ $0.00001$):** Bước nhảy bé tí như kiến bò $\implies$ Mô hình học cực kỳ chậm, tốn rất nhiều vòng lặp mới tới đáy.
  2. **$\eta$ vừa đủ (ví dụ $0.01, 0.1$):** Hàm mất mát giảm đều đặn và hội tụ êm ái về đáy.
  3. **$\eta$ quá lớn (ví dụ $10.0$):** Bước nhảy quá dài, nhảy vọt qua cả đáy thung lũng sang bên kia sườn núi cao hơn $\implies$ **Hàm mất mát dao động mạnh hoặc tăng vọt lên vô cùng (phân kỳ)**.

### 4.4. Hai "căn bệnh" kinh điển: Underfitting và Overfitting

Hãy tưởng tượng 3 học sinh cùng ôn thi môn Học máy để hiểu rõ bản chất của 3 trạng thái mô hình:

| Trạng thái | Ẩn dụ 3 kiểu học sinh | Train Error (Ôn ở nhà) | Test Error (Đi thi thật) | Nguyên nhân & Cách khắc phục |
| :--- | :--- | :---: | :---: | :--- |
| **Underfitting** *(Dưới khớp)* | **Học sinh lười học:** Không hiểu bài, làm bài tập ở nhà cũng sai mà đi thi thật cũng rớt. | **Cao** | **Cao** | Mô hình quá đơn giản, chưa nắm được quy luật.<br>**Khắc phục:** Dùng mô hình phức tạp hơn, thêm đặc trưng, huấn luyện lâu hơn. |
| **Good Fit** *(Vừa khớp - Lý tưởng)* | **Học sinh học hiểu bản chất:** Làm bài ở nhà tốt, đi thi gặp đề mới vẫn giải ngon lành. | **Thấp** | **Thấp** | Mô hình nắm bắt đúng quy luật cốt lõi của dữ liệu. |
| **Overfitting** *(Quá khớp / Học vẹt)* | **Học sinh học thuộc lòng từng con số:** Làm lại 10 bài mẫu ở nhà được 10 điểm, nhưng đi thi thầy đổi số liệu là bó tay! | **Rất thấp** *(gần 0%)* | **Rất cao** | Mô hình quá phức tạp, học thuộc cả **nhiễu (noise)** trong tập train.<br>**Khắc phục:** Thu thập thêm dữ liệu, giảm độ phức tạp mô hình, dùng **Regularization** (thêm số hạng phạt $\lambda R(w)$) hoặc **Early Stopping** (dừng sớm khi Validation Error bắt đầu tăng). |

---

## 5. XÁC SUẤT & THUẬT TOÁN NAIVE BAYES

### 5.1. Định lý Bayes và Cách đọc ký hiệu chuẩn

Định lý Bayes là công cụ toán học dùng để **cập nhật niềm tin (xác suất hậu nghiệm) khi ta nhận được một bằng chứng mới**:

$$
P(A \mid B) = \frac{P(B \mid A) \cdot P(A)}{P(B)}
$$

Trong đó:
* $P(A \mid B)$: **Xác suất hậu nghiệm (Posterior)** — Xác suất $A$ xảy ra **khi đã biết** $B$ xảy ra.
* $P(B \mid A)$: **Khả năng (Likelihood)** — Xác suất thấy bằng chứng $B$ nếu $A$ đúng.
* $P(A)$: **Xác suất tiên nghiệm (Prior)** — Xác suất ban đầu của $A$ trước khi có bằng chứng $B$.
* $P(B)$: **Bằng chứng (Evidence)** — Xác suất chung của $B$.

> **Cạm bẫy trắc nghiệm cực hay gặp:**
> Luôn nhớ: Trong ký hiệu $P(\text{Cái cần tính} \mid \text{Điều kiện đã biết})$, vế **đứng sau dấu gạch đứng `|`** là điều kiện đã biết trước!
> * $P(\text{"mua"} \mid \text{Spam})$ = Xác suất từ `"mua"` xuất hiện **với điều kiện** email đó là Spam.
> * $P(\text{Spam} \mid \text{"mua"})$ = Xác suất email là Spam **khi đã thấy** từ `"mua"` xuất hiện.

### 5.2. Thuật toán Naive Bayes hoạt động thế nào?

* **Bản chất:** Thuật toán **Học có giám sát — Phân lớp**, ứng dụng trực tiếp Định lý Bayes.
* **Tại sao gọi là "Naive" (Ngây thơ)?**
  Vì nó đưa ra một giả định rất mạnh: **Tất cả các đặc trưng đầu vào đều độc lập có điều kiện với nhau khi đã biết lớp (label)**.
  * *Ví dụ:* Khi phân loại email chứa cụm từ `"trúng thưởng"`, Naive Bayes giả định sự xuất hiện của từ `"trúng"` và từ `"thưởng"` là hoàn toàn độc lập (không liên quan gì nhau) khi đã biết đó là Spam. Dù thực tế hơi "ngây thơ", giả định này giúp công thức tính xác suất tách thành phép nhân cực kỳ đơn giản và chạy **siêu nhanh** trên hàng triệu văn bản!

### 5.3. Ví dụ chạy tay: Lọc Email Spam bằng Naive Bayes & Làm mượt Laplace

Giả sử bạn có tập dữ liệu huấn luyện cực nhỏ gồm **4 email** với bộ từ điển gồm $|V| = 4$ từ: `{"trúng", "tiền", "họp", "dự án"}`.

* **2 Email Spam (Lớp 1):**
  1. `"trúng tiền"`
  2. `"trúng trúng tiền"`
  $\implies$ Tổng số từ trong Spam = $5$ từ (`"trúng"` xuất hiện $3$ lần, `"tiền"` xuất hiện $2$ lần, `"họp"` = $0$, `"dự án"` = $0$).
  $\implies$ Xác suất tiên nghiệm: $P(\text{Spam}) = \frac{2}{4} = 0.5$.

* **2 Email Thường / Ham (Lớp 0):**
  3. `"họp dự án"`
  4. `"họp tiền dự án"`
  $\implies$ Tổng số từ trong Ham = $5$ từ (`"họp"` = $2$, `"dự án"` = $2$, `"tiền"` = $1$, `"trúng"` = $0$).
  $\implies$ Xác suất tiên nghiệm: $P(\text{Ham}) = \frac{2}{4} = 0.5$.

**Câu hỏi:** Một email mới đến có nội dung: **`"trúng họp"`**. Nó là Spam hay Ham?

#### Tình huống 1: KHÔNG dùng Làm mượt Laplace (Thảm họa xác suất bằng 0!)
* Tính điểm cho **Spam**:
  $$P(\text{Spam}) \times P(\text{"trúng"} \mid \text{Spam}) \times P(\text{"họp"} \mid \text{Spam}) = 0.5 \times \frac{3}{5} \times \frac{0}{5} = \mathbf{0}$$
* Tính điểm cho **Ham**:
  $$P(\text{Ham}) \times P(\text{"trúng"} \mid \text{Ham}) \times P(\text{"họp"} \mid \text{Ham}) = 0.5 \times \frac{0}{5} \times \frac{2}{5} = \mathbf{0}$$
$\implies$ **Bó tay!** Chỉ vì một từ chưa từng xuất hiện trong lớp đó mà xác suất bằng $0$, làm triệt tiêu toàn bộ phép nhân!

#### Tình huống 2: DÙNG Làm mượt Laplace (Laplace Smoothing)
Ta cộng thêm **$1$** vào tử số và cộng thêm **$|V| = 4$** (số lượng từ trong từ điển) vào mẫu số:
$$P(w_i \mid c) = \frac{\text{count}(w_i, c) + 1}{\text{Tổng số từ trong lớp } c + |V|}$$

* Tính lại điểm cho **Spam**:
  $$0.5 \times \frac{3 + 1}{5 + 4} \times \frac{0 + 1}{5 + 4} = 0.5 \times \frac{4}{9} \times \frac{1}{9} = \frac{2}{81} \approx \mathbf{0.0247}$$
* Tính lại điểm cho **Ham**:
  $$0.5 \times \frac{0 + 1}{5 + 4} \times \frac{2 + 1}{5 + 4} = 0.5 \times \frac{1}{9} \times \frac{3}{9} = \frac{1.5}{81} \approx \mathbf{0.0185}$$

$\implies$ Vì $0.0247 > 0.0185$, máy tự tin kết luận email `"trúng họp"` là **SPAM**! Không còn bị lỗi nhân với $0$ nữa.

---

## 6. TOÁN HỌC NỀN TẢNG CHO HỌC MÁY (ĐẠI SỐ TUYẾN TÍNH DỄ HIỂU)

Máy tính không hiểu "ngôi nhà", "bức ảnh" hay "bài báo" — nó chỉ hiểu **CON SỐ**. Đại số tuyến tính là ngôn ngữ để gói gọn toàn bộ dữ liệu đó vào **Vector** và **Ma trận**.

### 6.1. Vector và Ma trận dữ liệu $\mathbf{X} \in \mathbb{R}^{m \times n}$

* **Vector hàng:** Nằm ngang, $\mathbf{x} = [x_1, x_2, \dots, x_n]$ (kích thước $1 \times n$).
* **Vector cột:** Nằm dọc, $\mathbf{x} = \begin{bmatrix} x_1 \\ x_2 \\ \vdots \\ x_n \end{bmatrix} \in \mathbb{R}^n$ (kích thước $n \times 1$).
* **Ma trận dữ liệu chuẩn $\mathbf{X} \in \mathbb{R}^{m \times n}$:**
  * $m$ **hàng** = $m$ **mẫu dữ liệu (samples)**.
  * $n$ **cột** = $n$ **đặc trưng (features)**.
  * $x_{ij}$ = giá trị ở **hàng $i$, cột $j$** (đặc trưng thứ $j$ của mẫu thứ $i$).

* **Ví dụ:** Dữ liệu của $3$ sinh viên ($m=3$), mỗi sinh viên có $2$ đặc trưng là `[Số giờ học, Điểm chuyên cần]` ($n=2$):
  $$
  \mathbf{X} = \begin{bmatrix} 2 & 8 \\ 5 & 9 \\ 1 & 6 \end{bmatrix} \in \mathbb{R}^{3 \times 2}
  $$
  Ở đây, $x_{21} = 5$ là số giờ học của sinh viên thứ 2.

### 6.2. Chuyển vị ma trận (Transpose)
Ký hiệu $\mathbf{A}^T$: Biến **hàng thành cột** và **cột thành hàng**. Nếu $\mathbf{A} \in \mathbb{R}^{m \times n}$ thì $\mathbf{A}^T \in \mathbb{R}^{n \times m}$.
$$
\mathbf{A} = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \end{bmatrix} \implies \mathbf{A}^T = \begin{bmatrix} 1 & 4 \\ 2 & 5 \\ 3 & 6 \end{bmatrix}
$$
*Nếu một ma trận vuông có $\mathbf{A}^T = \mathbf{A}$, ta gọi nó là **ma trận đối xứng**.*

### 6.3. Tích vô hướng (Dot Product) — Thước đo độ tương đồng
Cho hai vector $\mathbf{u}, \mathbf{v} \in \mathbb{R}^n$, tích vô hướng trả về **một con số thực duy nhất**:
$$
\mathbf{u}^T \mathbf{v} = \sum_{i=1}^{n} u_i v_i = \|\mathbf{u}\|_2 \cdot \|\mathbf{v}\|_2 \cdot \cos(\theta)
$$
*(với $\theta$ là góc giữa hai vector).*

* **Ví dụ tính tay:** $\mathbf{u} = [2, 3]^T$ và $\mathbf{v} = [4, 1]^T \implies \mathbf{u}^T \mathbf{v} = (2 \times 4) + (3 \times 1) = 8 + 3 = \mathbf{11}$.
* **Ý nghĩa hình học cực kỳ quan trọng trong Học máy:**
  * Tích vô hướng **càng lớn** khi hai vector **càng cùng hướng** ($\theta \to 0^\circ \implies \cos\theta \to 1$) và có **độ lớn càng lớn**.
  * Nếu hai vector **vuông góc** ($\theta = 90^\circ \implies \cos\theta = 0$), tích vô hướng **bằng $0$**.
  * Nếu hai vector **ngược hướng** ($\theta = 180^\circ \implies \cos\theta = -1$), tích vô hướng mang giá trị **âm**.

### 6.4. Chuẩn $L_2$ của Vector (Norm 2) — Thước đo độ dài
Ký hiệu $\|\mathbf{x}\|_2$, dùng để đo **độ dài Euclid** của vector (chính là mở rộng của định lý Pytago trong không gian nhiều chiều):
$$
\|\mathbf{x}\|_2 = \sqrt{x_1^2 + x_2^2 + \dots + x_n^2} \quad \text{và} \quad \|\mathbf{x}\|_2^2 = \mathbf{x}^T \mathbf{x}
$$
* **Ví dụ tính tay:** Với $\mathbf{x} = [3, 4]^T \implies \|\mathbf{x}\|_2 = \sqrt{3^2 + 4^2} = \sqrt{25} = \mathbf{5}$.

### 6.5. Hệ cơ sở đơn vị & Hàm Trace (Vết ma trận)
* **Hệ cơ sở đơn vị:** Tập các vector $\mathbf{e}_1 = [1, 0, \dots, 0]^T, \dots, \mathbf{e}_D = [0, 0, \dots, 1]^T$. Mọi vector $\mathbf{x}$ đều viết được thành $\mathbf{x} = x_1 \mathbf{e}_1 + \dots + x_D \mathbf{e}_D$.
* **Hàm Trace:** Chỉ dùng cho **ma trận vuông**, tính **tổng các phần tử trên đường chéo chính**: $\text{trace}(\mathbf{A}) = \sum_{i=1}^n a_{ii}$.
  * Tính chất hay dùng: $\text{trace}(\mathbf{A}) = \text{trace}(\mathbf{A}^T)$; $\text{trace}(\mathbf{AB}) = \text{trace}(\mathbf{BA})$; và $\text{trace}(\mathbf{A})$ bằng tổng tất cả các trị riêng của $\mathbf{A}$.

---

## 7. CÔNG CỤ LẬP TRÌNH PYTHON CHO HỌC MÁY

Python là ngôn ngữ số 1 cho Học máy nhờ 4 thư viện trụ cột:
1. **NumPy (`numpy`):** Xử lý mảng, vector, ma trận và đại số tuyến tính siêu tốc.
2. **Pandas (`pandas`):** Đọc, làm sạch và xử lý dữ liệu dạng bảng (CSV, Excel).
3. **Matplotlib (`matplotlib`):** Vẽ biểu đồ trực quan hóa dữ liệu và quá trình học.
4. **Scikit-learn (`sklearn`):** Thư viện chứa sẵn hầu hết các thuật toán Học máy cổ điển (Linear Regression, Logistic Regression, K-means, SVM, Decision Tree, Naive Bayes...).

**Đoạn code minh họa các phép toán Đại số tuyến tính bằng NumPy:**
```python
import numpy as np

# 1. Tạo ma trận dữ liệu X (3 mẫu, 2 đặc trưng)
X = np.array([
    [2, 8],
    [5, 9],
    [1, 6]
])
print("Kích thước ma trận X:", X.shape)       # Output: (3, 2)
print("Ma trận chuyển vị X^T:\n", X.T)        # Kích thước (2, 3)

# 2. Tính tích vô hướng (Dot Product) của 2 vector
u = np.array([2, 3])
v = np.array([4, 1])
dot_product = np.dot(u, v)
print("Tích vô hướng u.v =", dot_product)     # Output: 11

# 3. Tính chuẩn L2 (Độ dài Euclid) của vector
x = np.array([3, 4])
norm_l2 = np.linalg.norm(x)
print("Chuẩn L2 của x =", norm_l2)            # Output: 5.0
```

---

## 8. GIẢI CHI TIẾT 20 CÂU HỎI TRẮC NGHIỆM CHƯƠNG 1

**Câu 1.1:** Theo Tom Mitchell, một chương trình được xem là “học” nếu nó cải thiện hiệu năng nhờ vào:
* A. Tăng số lượng lõi CPU.
* B. Tăng dung lượng RAM.
* **C. Kinh nghiệm E thu thập từ dữ liệu.**
* D. Được lập trình thêm các câu lệnh if-else.
* **Giải thích:** Định nghĩa $(T, P, E)$ khẳng định máy học cải thiện hiệu năng $P$ ở nhiệm vụ $T$ thông qua **kinh nghiệm $E$** (dữ liệu). A và B là nâng cấp phần cứng; D là lập trình truyền thống.

**Câu 1.2:** Bài toán dự đoán giá cổ phiếu (một con số cụ thể) thuộc loại nào trong học có giám sát?
* A. Phân loại nhị phân.
* B. Phân loại đa lớp.
* **C. Hồi quy.**
* D. Phân cụm.
* **Giải thích:** Giá cổ phiếu là một **số thực liên tục**, nên đây là bài toán **Hồi quy (Regression)**.

**Câu 1.3:** Trong học có giám sát, tập dữ liệu huấn luyện luôn bao gồm:
* A. Chỉ các vector đặc trưng.
* **B. Các cặp (đặc trưng, nhãn).**
* C. Các nhãn được sinh ngẫu nhiên.
* D. Không cần dữ liệu.
* **Giải thích:** Học có giám sát bắt buộc có cả đầu vào (đặc trưng $\mathbf{x}_i$) và đáp án đúng (nhãn $y_i$) để mô hình học ánh xạ $\mathbf{x} \to y$.

**Câu 1.4:** Phát biểu nào sau đây là đúng về học không giám sát?
* A. Yêu cầu toàn bộ dữ liệu phải có nhãn.
* B. Mục tiêu là dự đoán nhãn cho dữ liệu mới.
* **C. Máy tự tìm cấu trúc ẩn bên trong dữ liệu không có nhãn.**
* D. Luôn cho kết quả kém hơn học có giám sát.
* **Giải thích:** Học không giám sát hoạt động trên dữ liệu không có nhãn, nhằm tự khám phá cấu trúc ẩn (phân cụm, giảm chiều).

**Câu 1.5:** Thuật toán K-means thuộc nhóm:
* A. Học có giám sát - hồi quy.
* B. Học có giám sát - phân loại.
* **C. Học không giám sát - phân cụm.**
* D. Học tăng cường.
* **Giải thích:** K-means là thuật toán phân cụm (Clustering) tiêu biểu nhất của Học không giám sát, chia dữ liệu không nhãn thành $K$ cụm.

**Câu 1.6:** Định lý Bayes được dùng để:
* A. Tính khoảng cách Euclid giữa hai điểm.
* **B. Ước lượng xác suất hậu nghiệm dựa trên bằng chứng mới.**
* C. Tối thiểu hóa hàm mất mát MSE.
* D. Nhân hai ma trận lớn.
* **Giải thích:** Công thức $P(A \mid B) = \frac{P(B \mid A)P(A)}{P(B)}$ cho phép tính xác suất hậu nghiệm $P(A \mid B)$ khi có bằng chứng $B$.

**Câu 1.7:** Trong công thức cập nhật của gradient descent: $w := w - \eta \nabla L(w)$, $\eta$ là:
* A. Gradient của hàm mất mát.
* B. Số vòng lặp hiện tại.
* **C. Tốc độ học (learning rate).**
* D. Giá trị hàm mất mát hiện tại.
* **Giải thích:** $\eta$ là tốc độ học (learning rate), kiểm soát độ dài mỗi bước cập nhật trọng số.

**Câu 1.8:** Hàm mất mát nào thường được dùng cho bài toán hồi quy?
* A. Cross-entropy. *(Dùng cho phân loại)*
* B. Hinge loss. *(Dùng cho phân loại SVM)*
* **C. Mean Squared Error (MSE).**
* D. Accuracy. *(Là độ đo đánh giá phân loại, không phải hàm mất mát)*
* **Giải thích:** MSE đo trung bình bình phương sai số giữa giá trị thực và giá trị dự đoán, là hàm mất mát chuẩn của bài toán Hồi quy.

**Câu 1.9:** Làm mượt Laplace (Laplace smoothing) trong Naive Bayes nhằm mục đích:
* A. Tăng tốc độ huấn luyện.
* **B. Tránh xác suất bằng 0 cho các từ chưa từng xuất hiện trong một lớp.**
* C. Giảm số chiều của vector đặc trưng.
* D. Chuẩn hóa dữ liệu về dạng phân phối chuẩn.
* **Giải thích:** Vì Naive Bayes nhân các xác suất thành phần lại với nhau, chỉ cần 1 từ chưa từng xuất hiện sẽ cho xác suất bằng $0$ và làm hỏng toàn bộ tích. Cộng thêm $1$ vào tử số (Laplace smoothing) giúp tránh triệt tiêu này.

**Câu 1.10:** Ma trận $\mathbf{X} \in \mathbb{R}^{m \times n}$ có nghĩa là:
* **A. $m$ mẫu, mỗi mẫu có $n$ đặc trưng.**
* B. $n$ mẫu, mỗi mẫu có $m$ đặc trưng.
* C. $m$ đặc trưng và $n$ nhãn.
* D. $m$ lớp và $n$ mẫu.
* **Giải thích:** Theo quy ước chuẩn, số hàng ($m$) là số lượng mẫu (samples), số cột ($n$) là số lượng đặc trưng (features).

**Câu 1.11:** Overfitting xảy ra khi:
* A. Mô hình quá đơn giản, không nắm được quy luật dữ liệu. *(Đây là Underfitting)*
* **B. Mô hình học cả nhiễu trong tập huấn luyện, dự đoán kém trên dữ liệu mới.**
* C. Tập huấn luyện quá nhỏ nên không thể học.
* D. Tốc độ học quá cao khiến mô hình phân kỳ.
* **Giải thích:** Overfitting là tình trạng mô hình "học vẹt" cả nhiễu trên tập train nên Train Error rất thấp nhưng Test Error rất cao.

**Câu 1.12:** Thuật toán nào dưới đây là **học có giám sát**?
* A. K-means. *(Không giám sát - phân cụm)*
* B. PCA. *(Không giám sát - giảm chiều)*
* **C. Cây quyết định (Decision Tree).**
* D. DBSCAN. *(Không giám sát - phân cụm)*
* **Giải thích:** Cây quyết định cần dữ liệu có nhãn để xây dựng các nút phân chia (dùng được cho cả phân lớp và hồi quy).

**Câu 1.13:** Học bán giám sát phù hợp nhất khi:
* A. Tất cả dữ liệu đã có nhãn đầy đủ.
* **B. Chỉ một phần nhỏ dữ liệu có nhãn, phần lớn không nhãn.**
* C. Hoàn toàn không có dữ liệu có nhãn.
* D. Máy học bằng cách thử và sai với môi trường.
* **Giải thích:** Đây chính là bản chất và lợi ích kinh tế của Semi-supervised Learning khi chi phí gán nhãn quá cao.

**Câu 1.14:** Tích vô hướng của hai vector càng lớn khi chúng:
* A. Càng khác hướng.
* B. Vuông góc.
* **C. Càng cùng hướng và có độ lớn lớn.**
* D. Một trong hai là vector không.
* **Giải thích:** Vì $\mathbf{u}^T \mathbf{v} = \|\mathbf{u}\|_2 \|\mathbf{v}\|_2 \cos\theta$, giá trị này cực đại khi $\cos\theta \to 1$ (cùng hướng) và độ dài 2 vector lớn.

**Câu 1.15:** Chuẩn $L_2$ của một vector dùng để đo:
* A. Tổng các phần tử của vector.
* **B. Độ dài Euclid của vector.**
* C. Phần tử lớn nhất.
* D. Số phần tử khác 0.
* **Giải thích:** $\|\mathbf{x}\|_2 = \sqrt{\sum x_i^2}$ chính là công thức tính độ dài Euclid trong không gian $n$ chiều.

**Câu 1.16:** Trong bài toán lọc spam, ký hiệu $P(\text{“mua”} \mid \text{Spam})$ biểu thị:
* A. Xác suất một email là spam.
* B. Xác suất từ “mua” xuất hiện trong bất kỳ email nào.
* **C. Xác suất từ “mua” xuất hiện với điều kiện email đó là spam.**
* D. Xác suất email là spam khi thấy từ “mua”.
* **Giải thích:** Trong $P(A \mid B)$, $B$ (`Spam`) là điều kiện đã biết, $A$ (`"mua"`) là sự kiện cần tính xác suất.

**Câu 1.17:** Ứng dụng nào sau đây **không** điển hình cho học máy?
* A. Nhận dạng khuôn mặt trong ảnh.
* B. Dịch tự động văn bản.
* **C. Biên dịch tài liệu bằng cách tra từ điển thủ công.**
* D. Phát hiện giao dịch gian lận.
* **Giải thích:** Tra từ điển thủ công là công việc do con người làm bằng tay, không có sự học từ dữ liệu của máy tính.

**Câu 1.18:** Nếu tốc độ học $\eta$ quá lớn, điều gì thường xảy ra với hạ gradient?
* A. Hàm mất mát giảm đều và ổn định.
* **B. Hàm mất mát dao động mạnh hoặc phân kỳ.**
* C. Mô hình tự điều chỉnh $\eta$.
* D. Mô hình chuyển sang trạng thái underfitting.
* **Giải thích:** Bước nhảy quá dài sẽ làm điểm cập nhật nhảy vượt qua điểm cực tiểu sang sườn dốc cao hơn, gây dao động mạnh hoặc tăng vọt ra vô cùng (phân kỳ).

**Câu 1.19:** Mục tiêu chính của giảm chiều dữ liệu là:
* A. Tăng số lượng đặc trưng.
* **B. Giảm số chiều nhưng vẫn giữ được thông tin quan trọng, giảm nhiễu.**
* C. Gom dữ liệu thành các cụm.
* D. Chuyển bài toán hồi quy thành phân loại.
* **Giải thích:** Giảm chiều (như PCA) nén dữ liệu xuống ít chiều hơn để tăng tốc tính toán và lọc nhiễu, đồng thời bảo toàn lượng thông tin cốt lõi lớn nhất có thể.

**Câu 1.20:** Phát biểu nào đúng về Naive Bayes?
* A. Nó giả định các đặc trưng phụ thuộc lẫn nhau.
* B. Nó không thể dùng cho dữ liệu văn bản.
* **C. Nó dựa trên Định lý Bayes và giả định các đặc trưng độc lập có điều kiện với lớp.**
* D. Nó là thuật toán học không giám sát.
* **Giải thích:** Đây là hai đặc điểm cốt lõi định nghĩa thuật toán Naive Bayes (thuộc nhóm học có giám sát và cực kỳ mạnh cho phân loại văn bản).