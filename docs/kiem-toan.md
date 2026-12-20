# Kiểm toán giáo trình Học máy

Đối chiếu sau nâng cấp ngày 19/12/2026 trên Windows. [Mở giáo trình](../index.html) · [Hướng dẫn học](../README.md) · [Sổ biên soạn](tien-do-nang-cap-hoc-may.md)

## Kiểm kê học liệu

| Chương | Mục lý thuyết | Trắc nghiệm gốc | Trắc nghiệm mới | Bài mở gốc | Bài mở bổ sung | Bài có Python |
|---|---:|---:|---:|---:|---:|---:|
| 1 · Tổng quan và toán | 4 | 16 | 0 | 0 | 2 | 1 |
| 2 · Hồi quy và quá khớp | 5 | 22 | 0 | 5 | 0 | 1 |
| 3 · GD, Perceptron và ANN | 6 | 40 | 0 | 17 | 0 | 5 |
| 4 · ID3 và CART | 5 | 20 | 0 | 5 | 1 | 4 |
| 5 · Logistic và SVM | 6 | 20 | 0 | 5 | 0 | 2 |
| 6 · Phân cụm và PCA | 6 | 30 | 12 | 8 | 3 | 7 |
| 7 · Ensemble | 5 | 20 | 0 | 5 | 0 | 4 |
| 8 · Đánh giá | 6 | 2 | 18 | 1 | 4 | 1 |
| **Tổng** | **43** | **170** | **30** | **46** | **10** | **25** |

Có **200 câu trắc nghiệm**, **798 lời giải theo phương án** và **56 bài mở**. BT 6.10 là câu đúng/sai gồm hai lựa chọn. Mười bài mở bổ sung gồm hai bài nền tảng, bài dựng cây buys_computer cuối slide 4.1, ba bài PCA và bốn bài đánh giá. Cả 305 trang của 13 bộ slide đều có ảnh, diễn giải riêng và liên kết PDF.

## Kết quả sau nâng cấp ngày 19/12/2026

Kiểm kê ban đầu và kiểm kê sau nâng cấp đều có 8 chương, 43 mục, 200 câu, 798 phương án, 56 bài mở và 25 ví dụ Python. Hai nhóm 12 câu PCA và 18 câu đánh giá đã nằm trong 200 câu ban đầu. Các câu đổi dữ kiện chỉ dùng để luyện trong lời giải, không làm tăng mẫu số tính tiến độ.

| Chương web | Mục | Câu | Phương án | Khối minh họa cũ | SVG đầu bài | Bảng đầu bài | Bảng theo câu | Mô phỏng |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 · Tổng quan và toán | 4 | 16 | 64 | 8 | 2 | 2 | 6 | 4 |
| 2 · Hồi quy | 5 | 22 | 88 | 7 | 2 | 3 | 6 | 5 |
| 3 · Tối ưu và mạng nơ-ron | 6 | 40 | 160 | 9 | 2 | 4 | 6 | 6 |
| 4 · ID3 và CART | 5 | 20 | 80 | 6 | 1 | 4 | 8 | 5 |
| 5 · Logistic và SVM | 6 | 20 | 78 | 9 | 4 | 3 | 7 | 6 |
| 6 · Phân cụm và PCA | 6 | 42 | 168 | 8 | 3 | 3 | 10 | 6 |
| 7 · Kết hợp mô hình | 5 | 20 | 80 | 6 | 2 | 5 | 7 | 5 |
| 8 · Đánh giá | 6 | 20 | 80 | 9 | 1 | 6 | 11 | 6 |
| **Tổng** | **43** | **200** | **798** | **62** | **17** | **30** | **61** | **43** |

Đếm theo vai trò hiển thị. 62 khối cũ trong `visuals` có cả bảng và thẻ. 17 SVG và 30 bảng là phần minh họa ban đầu của `drawing()`, tính một lần cho mỗi mục kể cả khi dùng lại ở trang chữa bài. Sau khi chuyển sáu thư ở BT 3.17 còn có một sơ đồ giao hai nhóm. Ngoài hình đầu bài, BT 7.10 và 7.14 dùng chung một SVG mới về hai vòng đồng tâm. Có 61 bảng riêng trong `guide.checks`, tăng 12 bảng so với mốc 49. Một mô phỏng có thể vẽ nhiều trạng thái.

### Phạm vi kiểm tra lời giải trắc nghiệm

Mỗi mã có một bản ghi trong `guide.solutions`. Trường `reason` chứa lập luận chính, `work` chứa phép kiểm chứng, `cases` phân tích từng lựa chọn và `cues` giải thích riêng từng phương án bị loại. Sau khi chấm, lời giải đưa lý do loại lựa chọn của người học lên trước đáp án được chấp nhận. Các lý do còn lại xuất hiện tại từng phương án trong phần đối chiếu. Câu bỏ trống không được gán lựa chọn. Mục đổi dữ kiện giấu lời giải đến khi người học mở. Ghi chú, bài nền, mô phỏng và vấn đáp nằm trong bốn mục đọc thêm.

`audit-study.cjs` đối chiếu tập mã, tập chữ cái thực tế, lựa chọn được chấp nhận, nội dung thiếu và đoạn trùng nguyên văn. `check-feedback.py` so văn bản đã kết xuất với dữ liệu của chính mã và chữ cái đó. Các phép kiểm tra này phát hiện thiếu mục, gắn sai vị trí và lặp nguyên văn. Chúng không tự xác nhận độ chính xác về nghĩa của mọi câu.

### Kết quả kiểm tra mới

| Hạng mục | Kết quả và bằng chứng |
|---|---|
| Nguồn | Đạt 170 khóa in, 232 lần đối chiếu mã và đáp án trong các bảng của `them/` phủ cả 170 mã. Kiểm tra đường dẫn 14 PDF, 305 ảnh có chú giải và trang nguồn. So bản kết xuất PDFium thu nhỏ với từng ảnh slide cho sai khác trung bình kênh màu cao nhất 6,13/255. |
| Skill | Nội dung trong khối Markdown chính thức trùng với tệp dự án khi chuẩn hóa xuống dòng và khoảng trắng ở hai đầu. `quick_validate.py` báo hợp lệ. Danh mục skill của phiên làm việc đã liệt kê `hoc-may-de-hieu`. |
| Học liệu | Đủ 43 phần dẫn, 43 câu hỏi đáp thêm, 25 hướng dẫn đọc mã, 200 câu biến thể có đáp án ẩn. Đủ 200 lập luận, 200 bài kiểm chứng, 798 phân tích theo lựa chọn và 597 lý do loại riêng. Có 201 lựa chọn được chấp nhận do BT 5.2 có hai cách trả lời. |
| Cú pháp, toán và tìm kiếm | HTML5, JavaScript, cấu trúc dữ liệu, 22 liên kết tài liệu cục bộ và chỉ mục đạt. KaTeX kết xuất 409 biểu thức trong dữ liệu chương và 2.450 lượt kiểm tra ở phần giảng, ký hiệu, lời giải và từ điển. Phạm vi hai bộ có giao nhau. Tra được 298 tên hoặc ký hiệu cho 90 mục từ. |
| Tính toán | Đạt sai phân gradient ANN, cập nhật GD và PLA, Laplace, entropy, Gain, Gini, SVM, WCSS, hiệp phương sai, PCA, bootstrap, AdaBoost và F1. Kiểm tra ngược số mẫu ở nút cha của BT 5.13 và 5.17, 12 bảng mới và mốc dừng sớm BT 2.19. |
| Mã Python | Cả 25 ví dụ chạy riêng trong thư mục tạm và thoát thành công. Kiểm tra này không đối chiếu từng ký tự của mọi dòng kết quả in sẵn. |
| Ngoại tuyến | Chrome 159.0.8154.108 và Edge 159.0.4402.55 chạy từ `file://` trong ngữ cảnh chặn mạng. Đủ 305 ảnh giải mã được, không ghi nhận yêu cầu mạng ngoài. Thử cả đường dẫn có dấu và khoảng trắng, dữ liệu lưu cũ, JSON hỏng và trình duyệt chặn lưu. |
| Đối chiếu slide | Đủ năm phần giảng trong mỗi mục. Mở 30 mục có slide, kiểm tra từng ảnh, lời dẫn và đường dẫn kèm số trang PDF cho đủ 305 trang. Kiểm tra liên kết sách bài tập ở 13 mục còn lại. Thử chuyển trang qua hai tệp, phóng to, cuộn bằng bàn phím, đóng và mở lại đúng trang. |
| Luyện lại | Kiểm tra hủy, xác nhận trong chương, nhóm lọc, lượt thi trước và sau khi nộp, toàn môn và khi bị chặn lưu trữ. Trên hồ sơ thử đã chọn đủ 200 câu, sau khi xác nhận toàn môn và tải lại, tiến độ về 0/200. Lịch sử và đánh dấu được giữ. Làm lại cùng đề chỉ xóa lựa chọn của lượt thi đó. |
| Học và thi | Mỗi trình duyệt dựng đủ 798 tình huống chọn và 200 tình huống nộp để trống. Kiểm tra tiêu đề, phương án và 597 phần mở đầu khi chọn sai ở 320 px. Kiểm tra 200 lời giải khi chọn theo khóa và 61 bảng trên trang ở 320, 375, 1440 px. Đã thao tác BT 3.17 A, BT 5.2 B rồi C, BT 6.6 B và ĐG 01, thử nháp 40 câu với 38 câu bỏ trống sau nộp, lọc, lỗi lặp và lịch sử. Kiểm tra nút so sánh, tiêu điểm, thứ tự phương án, các mục thu gọn, đáp án biến thể, danh sách câu, chuyển đến câu chưa làm, đánh dấu, hủy nộp, bỏ lượt và lọc câu sai. |
| Tra cứu | Mở thẳng lúc chưa nạp lý thuyết, tìm có dấu và không dấu, tìm ∑, Σ và σ, chuyển mục từ, đóng bằng Esc dù ô tìm còn chữ, sang lý thuyết chương khác và trở về đúng nút, vị trí cuộn, câu trả lời, mô phỏng thư và các phần đang mở. Ngoài 43 mô phỏng theo mục, có một mô phỏng bán vé trong từ điển. Kiểm tra thay cận trên của ∑ bằng bàn phím, số ngày được cộng, tổng, trung bình và đặt lại. |
| Hình và tương tác | Trên mỗi trình duyệt đã mở 43 mô phỏng ở 375 px tối và 1440 px sáng, 153 lần đổi thanh trượt ở mỗi khổ và thử đặt lại. Kiểm tra đầu ra và tọa độ ở các ví dụ hồi quy, LASSO, Ridge, hai điểm khởi đầu GD, PCA, K-means, DBSCAN, bootstrap và lề mềm. |
| Giao diện và trợ năng | Qua các khổ 320, 375, 768, 1024, 1440 px, sáng và tối, phóng 200%, điều hướng bàn phím. axe-core 4.14.1 không báo vi phạm theo nhóm quy tắc đã chạy trong 80 trạng thái trên mỗi trình duyệt, gồm hình hai vòng, so sánh phương án, biến thể đã mở, slide gốc, luyện lại toàn môn, làm lại đề, bộ lọc, danh sách câu, thi thử, xác nhận nộp, kết quả, danh sách thuật ngữ, ngăn giải thích và ví dụ ∑. |

### Giới hạn của kết quả

Đã xem ảnh tổng hợp các hình và một số màn hình học thật ở khổ hẹp, gồm BT 3.17, 5.13, 6.5, 6.6 và PCA 06. Có kiểm tra bằng mắt tại các trang nguồn dễ nhầm. So khớp ảnh thu nhỏ không chứng minh từng ký hiệu trên 305 trang đều đúng. Việc đọc tệp bằng chương trình, rà theo chủ đề và kiểm tra khóa không xác nhận đã đọc thủ công từng dòng của 15 bản Markdown hay duyệt độc lập chất lượng sư phạm của cả 798 lời giải. Chưa thử với lớp người mất gốc, người dùng trình đọc màn hình hay điện thoại vật lý.

## Mốc lịch sử ngày 10/12/2026

Bảng sau lưu lại kết quả trước đợt nâng cấp. Phiên bản trình duyệt, số công thức và số trạng thái axe bên dưới chỉ áp dụng cho ngày 10/12.

| Hạng mục | Kết quả | Phạm vi thực hiện |
|---|---|---|
| Mã bài và khóa sách | PASS | Đọc bảng in ở trang PDF 39–41, kiểm tra 170/170 khóa theo mã sách, đối chiếu chương đích, mã trùng, trang nguồn và ngoại lệ chấm |
| Nội dung và điều hướng | PASS | Kiểm đủ mã 46 bài mở gốc, phần bổ sung, lý do của mọi phương án, gợi ý và lời giải. Kiểm tra đích lý thuyết của cả 200 thẻ sau chấm và liên kết ngược từ 43 mục |
| Cú pháp và toán | PASS | Phân tích HTML5 ở chế độ nghiêm ngặt, biên dịch tất cả script ứng dụng, phân tích phần JSON trong module, render 210 biểu thức bằng KaTeX với chế độ ném lỗi. Quét dấu hiệu nội dung bỏ dở |
| Tính toán độc lập | PASS | Sai phân trung tâm cho gradient hai tầng ANN, entropy và gain, bốn bước GD, bề rộng lề, WCSS, trọng số AdaBoost, phương sai hình chiếu và F1 micro/macro |
| Python | PASS | Chạy riêng cả 25 ví dụ bằng Python 3.12, NumPy 2.5.5, scikit-learn 1.10.0, pandas 3.1.2 và Matplotlib 3.11.2. Giao diện hiển thị đầu ra mẫu. Thời gian huấn luyện phụ thuộc máy |
| Chạy từ tệp | PASS | Chrome 159.0.8154.58 và Edge 158.0.4370.61 mở bằng `file://`, tải font và KaTeX tại chỗ, giải mã đủ 305 ảnh slide. Thử đường dẫn có khoảng trắng và dấu tiếng Việt |
| Chấm và lưu | PASS | Chấm riêng B/C ở 5.2, làm lại câu sai, lưu nháp rồi tải lại giữa lượt, tổng kết lượt có 19 câu bỏ trống và lưu lịch sử sau nộp. Lưu dấu đã học, đã ôn, vị trí và giao diện. Thử cả khi trình duyệt chặn lưu |
| Giao diện và trợ năng | PASS | Kiểm tra tại 320, 375, 768, 1024, 1440 px ở hai chế độ màu. Kiểm tra tràn ngang, vùng bấm, phóng to 200%, menu di động, tìm có dấu và không dấu, biểu đồ PCA bằng bàn phím, sao chép mã và trả focus sau khi đóng hộp thoại |
| axe-core 4.14.1 | PASS | 20 trạng thái trên Edge, gồm trang chủ, tìm kiếm, lý thuyết có slide và công thức, câu đã chấm, bài mở có Python. Kiểm tra tên truy cập, cấu trúc tiêu đề, tương phản chữ và vùng cuộn bằng bàn phím |

Đã xem ảnh chụp giao diện sáng/tối và di động. Bộ kiểm tra đọc cây trợ năng của trình duyệt để xác minh nội dung phản hồi. Phạm vi này bao gồm viewport mô phỏng trên Windows; thử nghiệm trực tiếp với người dùng trình đọc màn hình hoặc trên điện thoại vật lý nằm ngoài số đo tự động.

## Quy ước học thuật đã xử lý

- **BT 1.7.** Đề hiển thị đủ gradient trong bước cập nhật w ← w − η∇L(w). Hệ số η là tốc độ học.
- **BT 3.17.** Trong 100 thư, cột báo rác cho precision 18/24, hàng rác thật cho recall 18/30. Chuyển 6 thư từ TN sang FP làm hai mẫu số cùng bằng 30 nhưng chỉ 18 thư chung.
- **BT 5.13.** Dùng ba nhánh (1, 0), (0, 1), (3, 3) để bảo toàn 4 Có, 4 Không. Entropy sau chia là 0,75 bit, Gain bằng 0,25 bit.
- **BT 6.10.** Giữ đúng hai lựa chọn. Kernel có thể tính tích trong không gian đặc trưng mà không dựng từng tọa độ.

- **BT 4.19, 4.20, 4.24, 4.25.** Bản in có ma trận đơn vị hai chiều ở tầng ẩn và hàng [1, 1] ở tầng cuối. Đầu ra bằng 3. Với y = 5, gradient tầng cuối là [−2, −4], gradient tầng ẩn có hai hàng [−2, −4].
- **BT 5.2.** Khóa in ghi B. Vì cả B và C đều là phát biểu sai về Information Gain, chọn riêng một trong hai được trọn điểm. Sau khi chấm, trang hiển thị khóa in, đính chính và lời giải cả bốn phương án.
- **ID3 và CART.** Bài dùng bit ghi rõ log₂. Ví dụ thời tiết của slide dùng ln nên có đơn vị nat. Trong trang ví dụ CART, chú giải phân biệt phép tính Gini cho nhiều nhóm với phép chia nhị phân của CART chuẩn.
- **BT 6.6 và 7.9.** Nêu rõ lề SVM toàn dải và khoảng cách một phía. Bổ sung điều kiện cho phát biểu về WCSS khi tăng K, kèm cách ghi của bản in. Các câu gốc có liên kết về trang đề để xem nguyên văn.
- **Sách Ch.8, Bài 4.** Dữ liệu có stump phân loại đúng ngay ở ngưỡng 3,5. Mã phát hiện lỗi bằng 0 và dừng sớm. Bài giải giải thích giới hạn của α trong trường hợp đó. [Đối chiếu nguồn và khóa in](ban-do-nguon.md)

## Chạy lại

Các lệnh dưới đây chạy từ thư mục chứa `index.html`. Node.js dùng các thư viện chuẩn và bản KaTeX đã đóng gói. Kiểm toán Python dùng thêm `html5lib`, `numpy`, `scikit-learn`, `pandas`, `matplotlib` và `playwright`. Đọc giáo trình chỉ cần trình duyệt.

```powershell
node tools/build-search.cjs
node tools/audit.cjs
node tools/audit-study.cjs
python -X utf8 tools/check-calculations.py
python -X utf8 tools/check-python.py
python -X utf8 tools/check-browser.py
python -X utf8 tools/check-study.py
python -X utf8 tools/check-feedback.py
python -X utf8 tools/check-labs.py
```

Các bộ trình duyệt ưu tiên Edge cài trên Windows nếu không truyền đường dẫn. Để chọn Chrome, đặt `$env:BROWSER_PATH="$env:ProgramFiles/Google/Chrome/Application/chrome.exe"` trước khi chạy lại bốn lệnh trình duyệt và bộ trợ năng, hoặc truyền `--browser` cho từng lệnh. Với axe-core, thay đường dẫn sau bằng vị trí tệp đã cài. Các gói kiểm thử của lần chạy này nằm trong thư mục tạm `hocmay-qa`, tách khỏi giáo trình.

```powershell
python -X utf8 tools/check-accessibility.py --axe node_modules/axe-core/axe.min.js
python -X utf8 tools/check-labs.py --screenshots "$env:TEMP/hm-review"
```

Sau khi sửa học liệu, chạy `node tools/build-search.cjs` rồi chạy lại kiểm toán. Bộ kiểm toán xác minh chỉ mục tìm kiếm khớp dữ liệu, đồng thời kiểm tra SHA-256 của PDF để phát hiện khi bản sách dùng làm chuẩn đã thay đổi.
