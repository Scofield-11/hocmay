# Sổ biên soạn giáo trình Học máy

Cập nhật ngày 26/12/2026. Sổ ghi những gì đã biên soạn và kiểm tra trong kho. Trình duyệt lưu tiến độ học ở `hocmay.course.v1` và không ghi vào tệp này. Xem [bản giao việc](prompt-nang-cap-hoc-may.md), [bản đồ nguồn](ban-do-nguon.md) và [cách kiểm toán](kiem-toan.md).

## Logistic và học kết hợp · 26/12/2026

- Viết lại hai bài Logistic và năm bài học kết hợp theo trình tự huấn luyện, dự báo và ra quyết định. Mỗi bài có tình huống, ví dụ theo từng dòng dữ liệu, mô phỏng và câu hỏi tự kiểm tra. Phần thực hành Iris mở bằng hướng dẫn đọc kết quả và cho phép mở từng chặng mã.
- Tạo lại chỉ mục tìm kiếm. Kiểm toán dữ liệu bằng `node tools/audit.cjs` đạt. Mở nhanh bảy bài và phần thực hành Iris trên Edge. Kiểm toán mở rộng `node tools/audit-study.cjs` dừng ở liên kết `../van_dap/README.md` do thiếu tệp đích.

## Tài liệu tóm tắt và bài lập trình vấn đáp · 22/12/2026

- **Tài liệu trong `them/`**. Rút gọn tên 13 tệp theo chương sách bài tập. Giữ nguyên hai ngoại lệ `chuong_1.md` và `chuong_2.md`. Các bộ trắc nghiệm còn lại có đuôi `_trac_nghiem.md`, kể cả bản sao chương 5. Tệp lý thuyết dùng mẫu `chuong_N.md`, thêm `_mo_rong` cho bản thứ hai của chương 5 và `_logistic`, `_svm` để phân biệt hai phần chương 6. Đối chiếu SHA-256 xác nhận nội dung cả 15 tệp không đổi.
- **[Bài lập trình vấn đáp](../van_dap/README.md)**. Đối chiếu bản PDF 41 trang với danh sách bài mở. Có 22 bài lập trình trong sách, mỗi bài gồm một chương trình Python không chú thích, một hướng dẫn cùng tên, một hình, phép tính tay, kết quả chạy và câu tự kiểm tra. Ba ví dụ Python bổ sung của web về vector, PCA và đánh giá vẫn ở giáo trình. Không thay đổi nội dung trang web hoặc tiến độ học.

| Chương sách | Bài lập trình | Trang PDF | Điểm cần nhớ |
|---|---|---|---|
| 2–4 | 2.25, 3.29–3.30, 4.26–4.28 | 9, 14, 19–20 | Chọn theo RMSE hoặc F1 trên phần để chọn. Mạng tự viết hỗ trợ nhiều tầng, hồi quy nhiều đầu ra và phân lớp |
| 5–6 | 5.22–5.25, chương 6 bài 2 và 4 | 24–25, 28 | Đủ 14 dòng ID3. Có CSV khách tự tạo và 100 mẫu Iris cho logistic không nhập scikit-learn |
| 7 | Bài 2, 3, 4, 5, 7, 8 | 33–34 | Tự viết MyKMeans và MyDBSCAN, đối chiếu cách phân cụm và vị trí nhiễu |
| 8 | Bài 1, 3, 4, 5 | 37–38 | AdaBoost đặt tối đa 3 vòng, dừng khi ngưỡng 3,5 đúng cả 8 mẫu. Biến thể một nhãn minh họa đủ 3 lượt |

Đã chạy riêng 22/22 lệnh trên Python 3.12.10 với Matplotlib dùng Agg, so kết quả mẫu trừ thời gian đo. Đã kiểm tra 98 đoạn mã trích, 258 liên kết nội bộ trong phần vấn đáp, 22 hình ở hai kích thước và bốn tệp ảnh đầu ra của 5.25. Đã kiểm tra gradient bằng sai phân trên 9 cấu hình, đối chiếu 12 trường hợp DBSCAN với thư viện và chạy hai bộ dữ liệu AdaBoost. Chưa thử khả năng tự học với người mới thực tế.

## Viết lại phần chữa trắc nghiệm · 19/12/2026

Đã đối chiếu 8 chương với sổ và nội dung hiển thị. Ở mốc trước, cả 200 câu đều lặp nguyên lý do của phương án đúng trong phần so sánh và chỉ 11 trong 201 lựa chọn được chấp nhận có ghi chú bổ sung. Lần này giữ nguyên đề, lựa chọn và cách chấm. Mỗi mã trong `guide.solutions` có lý do quyết định, phép kiểm chứng, phân tích từng lựa chọn và lý do riêng cho từng phương án bị loại. Tổng cộng có **200 lập luận, 200 bài kiểm chứng, 798 phân tích và 597 lý do loại**. Không còn dùng câu nhận xét ngắn cũ để thay cho lý do loại.

| Chương web | Câu | Phương án | Lý do loại | Bảng theo câu | Điểm đã đối chiếu |
|---|---:|---:|---:|---:|---|
| 1 | 16 | 64 | 48 | 6 | Phân biệt kinh nghiệm với phần cứng, giá với khoảng giá, mẫu số trong xác suất có điều kiện, 4 từ trong bảng Laplace |
| 2 | 22 | 88 | 66 | 6 | Tách lỗi học, xác thực và kiểm tra. BT 2.19 dừng ở lượt 5 và lấy lại tham số của lượt 3 |
| 3 | 40 | 160 | 120 | 6 | Dấu cập nhật ở BT 3.3, so tốc độ học cùng hàm ở 3.6, hướng đếm dây ở 4.12, đầu ra 3 và gradient [−2,−4] ở 4.19–4.20 |
| 4 | 20 | 80 | 59 | 8 | Phát biểu sai ở 5.2 và 5.9, entropy trước và sau chia, trung bình và trung vị theo loại lỗi ở 5.5 |
| 5 | 20 | 78 | 58 | 7 | Xác suất của nhãn thật, độ dài lề một phía và cả dải ở 6.6, hai lựa chọn ở 6.10, mức bù của điểm sai phía |
| 6 | 42 | 168 | 126 | 10 | Trung bình, trung vị và điểm đại diện có thật ở 7.2, WCSS tối ưu ở 7.9, hai vòng đồng tâm, điều kiện lõi, tọa độ PCA và sai số dựng lại |
| 7 | 20 | 80 | 60 | 7 | Dòng ngoài túi, dấu và độ lớn của hệ số bỏ phiếu, trọng số mẫu, phần dư và tác động khi thêm cây |
| 8 | 20 | 80 | 60 | 11 | Mẫu số của bốn chỉ số ở 3.17, gộp theo lớp hoặc theo số đếm, chia phân tầng, phần giữ lại và rò rỉ dữ liệu |
| **Tổng** | **200** | **798** | **597** | **61** | **201 phương án được chấp nhận, kể cả B hoặc C ở 5.2** |

- **Cách đọc.** Đặt lựa chọn sai và lý do loại trước đáp án được chấp nhận. Với câu đúng hoặc bỏ trống, bắt đầu từ đáp án được chấp nhận. Hiện ngay kiểm chứng, đối chiếu từng phương án và câu đổi dữ kiện có đáp án ẩn. Bấm “So sánh đáp án” để đi thẳng tới lựa chọn của mình. Bốn mục ghi chú, kiến thức nền, mô phỏng và vấn đáp mở khi cần. Giữ lịch sử, mức hiểu, tra cứu và điều hướng.
- **Hình và bảng.** Thêm 12 bảng ở 1.1, 2.12, 4.11, 5.5, 5.9, 6.2, 7.2, 7.6, 8.11, 8.19, dg10 và dg11. Giữ các hình cùng dữ kiện với lời giải ở phần kiểm chứng. BT 7.10 và 7.14 có thêm hình hai vòng bán kính 1 và 3, đường chia x = 0. BT 4.19 chỉ cần truyền xuôi. BT 3.17 cho đổi số thư. BT 6.6 có cả thước một chiều và hai mặt đỡ.
- **Đo hiển thị.** Đo 200 câu khi chọn theo khóa, dùng trang ngoại tuyến trong hồ sơ Chrome thử, 375 × 812 px. Trung vị chiều cao phần chữa mở sẵn giảm từ 7.463 xuống 2.568 px. Từ đầu kết quả đến phần đối chiếu giảm từ 1.079,5 xuống 753 px. Không còn câu nào có nguyên đoạn kết luận lặp lại trong phân tích đáp án đúng. Số đo này phản ánh bố cục, chưa đo mức hiểu của người học.
- **Kiểm tra.** Đã dựng lại chỉ mục, qua hai bộ kiểm toán Node, 22 liên kết tài liệu, 409 và 2.450 lượt kiểm toán biểu thức theo phạm vi của từng bộ. Đã kiểm tra phép tính, HTML5 và chạy riêng 25 ví dụ Python với thư viện thử ở `$env:TEMP/hocmay-qa`. Cả năm bộ kiểm thử trình duyệt đạt trên Edge 159.0.4402.55 và Chrome 159.0.8154.108. Mỗi trình duyệt kiểm tra 798 lựa chọn, 200 trường hợp nộp để trống, 597 phần mở khi chọn sai ở 320 px, 200 lời giải theo khóa và 61 bảng ở ba khổ, 80 trạng thái axe, 43 mô phỏng, 305 ảnh và khôi phục tiến độ thử. Đã xem ảnh giao diện gồm 3.6, 3.17, 4.20, 5.2, 6.6, 7.2, 7.14 và dg07. Chưa có đánh giá sư phạm độc lập, thử với người dùng trình đọc màn hình hoặc điện thoại vật lý.

## Luyện lại và đối chiếu slide gốc · 19/12/2026

- **Trắc nghiệm.** Thêm “Luyện lại” trên thanh công cụ. Khi học từng câu, có thể xóa lựa chọn của chương, nhóm đang lọc hoặc toàn môn. Khi thi và xem kết quả, có thể làm lại cùng đề. Xác nhận toàn môn xóa lựa chọn và nháp, đóng các lượt thi, bỏ bộ lọc và trở về BT 1.1. Giữ lịch sử, số lần làm, đánh dấu, mức hiểu, tiến độ lý thuyết, thực hành và giao diện. “Làm lại” trong phần chữa vẫn chỉ áp dụng cho câu đang xem.
- **Nguồn lý thuyết.** Đã đối chiếu năm phần giải thích ngay trong từng bài của 43 mục trước khi bỏ hộp giảng trùng. “Mở slide gốc” cho xem 305 trang trong 30 mục, có lời dẫn, phóng to và liên kết đúng trang PDF. Đã kiểm tra khoảng ngắt ở `hoc`, `gain`, chuyển tệp ở `dung-cay` và hai mục chỉ có một trang `f1`, `macro`. 13 mục mở rộng dẫn tới đúng trang sách bài tập.
- **Kiểm tra.** Dùng hồ sơ thử ngoại tuyến, kiểm tra hủy bằng nút và Esc, giữ nháp lượt thi khác, làm lại đề 40 câu trước và sau nộp, xóa đủ 200 lựa chọn, tải lại vẫn 0/200 và giữ lịch sử. Đã sửa hộp thoại vượt khung và mục lục che nút mở slide khi phóng 200%. Hai bộ kiểm toán Node và năm bộ kiểm thử trình duyệt đạt trên Edge 159.0.4402.55 và Chrome 159.0.8154.108, gồm 798 lựa chọn, 43 mô phỏng và 72 trạng thái axe mỗi trình duyệt. Chưa thử trên điện thoại vật lý hoặc với người dùng trình đọc màn hình.

## Giao diện trắc nghiệm · 19/12/2026

- **Làm bài.** Rà lại cả trang toàn môn và từng chương. Trước khi sửa, bộ lọc mở sẵn và các nút chọn chế độ lặp lại chiếm màn hình đầu. Đã chuyển bộ lọc vào hộp riêng có số câu phù hợp. Câu hỏi, lựa chọn và nút “Câu tiếp” nằm cùng một cột. Bấm số câu để xem danh sách, lọc câu chưa làm hoặc đánh dấu. Khi thi, mở danh mục chương bằng nút trình đơn.
- **Nộp và chữa bài.** “Nộp bài” và “Rà soát” ở câu cuối mở bước kiểm tra số câu bỏ trống. Chỉ chấm sau khi xác nhận. Màn hình kết quả tách số đúng, sai và bỏ trống. Phần chữa giữ bảy mục, đưa lý do chọn lên trước các công cụ và gom các nút chuyển mục vào “Mục lục lời giải”. Giữ khóa lưu, đường dẫn, nháp, cách chấm và học liệu.
- **Kiểm tra.** Đã xem ảnh trước và sau trên màn hình máy tính và khổ điện thoại mô phỏng, gồm sáng và tối. Trên Edge 159.0.4402.55 và Chrome 159.0.8154.108, các bộ trình duyệt đạt 200 đề ở 320 px, 798 lựa chọn, 49 bảng ở ba khổ, 43 mô phỏng, 305 ảnh và 60 trạng thái axe mỗi trình duyệt. Đã thử chuyển câu theo số, lọc đánh dấu, hủy nộp, hủy thoát, bỏ nháp có xác nhận, quay về câu chưa làm, nộp và xem riêng câu sai, mở danh sách khi phóng 200%. Hai bộ kiểm toán Node đạt. Chưa thử trên điện thoại vật lý hoặc với người dùng trình đọc màn hình.

## Mốc gốc và skill

- Trước nâng cấp có 8 chương, 43 mục, 200 câu (170 sách, 12 PCA, 18 đánh giá), 798 lựa chọn và 56 bài mở (46 sách, 10 bổ sung), trong đó 25 bài có Python. Có 13 bộ slide, 305 trang kèm chú giải và 1 sách bài tập. Kiểm toán gốc ghi 210 lượt kết xuất toán.
- Đã cài [skill dự án](../.codex/skills/hoc-may-de-hieu/SKILL.md) và [hướng dẫn dùng lại](../AGENTS.md). Đã đọc lại, so với khối Markdown của bản giao việc, chạy `quick_validate.py` thành công. Danh mục skill trong môi trường hiện tại liệt kê `hoc-may-de-hieu`.
- Đã đối chiếu 15 tệp Markdown theo chủ đề. Hai bản 20 câu cây trùng nội dung. Bản ID3/CART dài thêm nền log và ví dụ, bản ngắn có chứng minh trung bình tối ưu. Bộ 22 câu hồi quy có cả 1.8 và 1.11. Đã kiểm tra 232 lần ghi khóa trong bảng, phủ 170 mã. Không thay đổi `them/` và các PDF gốc.
- Đã so bản PDFium thu nhỏ với từng ảnh slide, sai khác trung bình kênh màu lớn nhất 6,13/255. Đọc ảnh gốc ở những trang cần phân biệt dấu, ma trận và quy ước, gồm sách tr. 18, 25, 40 và slide 5.2 tr. 19.

## Nhóm biên soạn và đối chiếu mã

Làm chương 5 trước để thử trọn luồng. Đã thử trên Edge ngoại tuyến, xem thước đo, mặt đỡ, sigmoid, sửa kích thước hình và biểu tượng nguồn trong chú thích trên màn hình hẹp. Sau đó triển khai các nhóm 1–3, 4, 6–8 và kiểm tra lại toàn môn. Bảng dưới ghi mã thực tế sau lần đối chiếu cuối.

| Chương | Mục trong `theory`, `guide` và mô phỏng | Câu đã có hướng dẫn và biến thể | Bài mở giữ lại |
|---|---|---|---|
| 1 | hoc, kieu-hoc, vector, bayes | 1.1–1.6, 1.9–1.10, 1.12–1.17, 1.19–1.20 | nen-1, nen-2 |
| 2 | tuyen-tinh, binh-phuong, khop, validation, phat | 1.8, 1.11, 2.1–2.20 | 2.21–2.25 |
| 3 | gd, batch, pla, mlp, forward, backprop | 1.7, 1.18, 3.1–3.16, 3.19–3.20, 4.1–4.20 | 3.21–3.24, 3.26–3.30, 4.21–4.28 |
| 4 | entropy, gain, dung-cay, cart, phuong-sai | 5.1–5.20 | 5.21–5.25, buys-computer |
| 5 | sigmoid, bce, hard, soft, dual, kernel | 6.1–6.20 | s6-b1 đến s6-b5 |
| 6 | kmeans, hoi-tu, dbscan, pca-co-so, pca-pho, pca-chieu | 7.1–7.30, pca01–pca12 | s7-b1 đến s7-b8, pca-t1 đến pca-t3 |
| 7 | bootstrap, ket-hop, rung, ada, gradient-boost | 8.1–8.20 | s8-b1 đến s8-b5 |
| 8 | chia, chon, nham-lan, f1, macro, duong-hoc | 3.17–3.18, dg01–dg18 | 3.25, eval-tl1 đến eval-tl4 |

### Hình, phép tính và lời giải

- Mỗi mục có phần dẫn và hình hoặc bảng, năm phần giải thích được đọc liên tục, mô phỏng có đặt lại, tính tay, bẫy, tự kiểm tra, liên kết thực hành và câu luyện. Mỗi mã có thêm cặp hỏi đáp trong `guide.viva`. Đủ 25 mục `guide.python` gắn với đúng bài có mã. Đã kiểm tra các đích lý thuyết, liên kết ngược và trang nguồn.
- Đủ 200 hướng đọc đề, 200 câu đổi dữ kiện và lời giải mở theo yêu cầu. Cả 798 lựa chọn có giải thích riêng. Trong đó 597 lựa chọn bị loại đều có chú giải bổ sung. Giữ riêng khóa in và đáp án chấm của 5.2, hai lựa chọn của 6.10 và điều kiện của 7.9.
- Đã đối chiếu 43 mã mục với 43 nhánh vẽ trong `app/diagrams.js`. Có 62 khối minh họa đã có, 17 SVG và 30 bảng mở bài, sơ đồ giao hai nhóm xuất hiện khi chuyển 6 thư ở 3.17. Từ 24 bảng riêng ở mốc giữa, đã mở rộng lên **49 bảng theo câu**. Mỗi bảng có hướng dẫn đọc và phép kiểm tra.

| Chương | Mã có bảng riêng trong `guide.checks` | Điểm đã rà |
|---|---|---|
| 1 | 1.9, 1.10, 1.14, 1.16, 1.19 | Cộng đủ số đếm Laplace, hướng vector, điều kiện đứng sau vạch và số chiều |
| 2 | 2.6, 2.9, 2.15, 2.19, 2.20 | Phần dư triệt tiêu, chênh lỗi, kích thước fold, dừng sớm và hệ số phạt |
| 3 | 3.3, 3.15, 3.20, 4.9, 4.12 | Dấu bước GD, chấm lại PLA, số lô và đếm dây. 4.19–4.20 có hình nhân hàng với cột và đường truyền đạo hàm riêng trong mục |
| 4 | 5.1, 5.2, 5.13, 5.14, 5.17, 5.18 | Đơn vị bit và nat, chiều phép trừ, bảo toàn số nhãn, Gini, chia nhị phân. Sửa 5.13 thành ba nhánh để có đúng 4 Có, 4 Không ở cha |
| 5 | 6.3, 6.4, 6.5, 6.8, 6.13, 6.19 | Độ cong, tích xác suất, gradient trước cập nhật, mức phạt C, ξ khi điểm nằm trên biên. 6.6 có thước và đoạn vuông góc riêng trong mục |
| 6 | 7.7, 7.9, 7.13, 7.24, 7.30, pca03, pca06, pca10 | Cách chọn tâm, WCSS tối ưu, tập lõi khi đổi minPts, phân biệt y gốc với y đã trừ tâm, tỷ lệ giữ lại và lỗi tái tạo |
| 7 | 8.3, 8.8, 8.12, 8.13, 8.20 | Xác suất vắng, cây được bỏ phiếu, dấu α và phương sai khi lấy trung bình |
| 8 | dg01, dg03, dg04, dg05, dg06, dg08, dg12, dg15, dg17 | Mẫu số, lớp hiếm, gộp số đếm, tập dùng để chuẩn hóa và đọc đường học |

### Luồng học, mô phỏng và tra cứu

- Đã có `#/trac-nghiem`, bộ lọc đa chương, theo chủ đề, sai, đánh dấu, chưa chắc, chưa làm. Lượt lọc lưu riêng trạng thái câu đang chờ. Chấm ngay khi chọn chủ động, thi theo lượt có nháp và lịch sử, ghi lần đầu và luyện lại. Từ hai lượt sai mới nhóm theo chủ đề.
- Đã sửa số liệu và hình ở GD, bootstrap, phương sai, SVM mềm, DBSCAN, K-means, độ khớp, LASSO, Ridge, PCA, chuẩn vector và MSE. Hai điểm đầu 0 và 5 với η = 0,1 của x² + 5 sin(x) cùng tiến tới −1,1105. Bootstrap tám mẫu chỉ dùng mã 1–8. Lỗi đa thức và hình phạt lấy từ phép tính.
- Từ điển cuối có **90 mục, 298 tên và ký hiệu**, thay các số đếm tạm 179, 219 và 218. Đã tách tra cứu ∑ và σ, minh họa ∑ bằng ba ngày bán vé, kiểm tra cả tên không dấu, mở mục khác, Esc, tiêu điểm và cuộn khi quay lại. Đã tách ID mô phỏng ở ngăn tra cứu khỏi ID trên trang.
- Đã sửa màu nút khi trỏ, co bảng trên màn hẹp, tách đáp án và lời giải thành hai dòng. Xem ảnh tổng hợp và một số màn hình thật ở 320, 375 px, gồm phần phóng to hình 6.6 và các bảng 3.17, 5.13, 6.5, pca06.

## Bằng chứng cuối và giới hạn

- Rà lại các nhận định tuyệt đối ở 1.1, 2.14, 3.5, 3.19, 5.17 và 8.7. Thêm ví dụ đổi hàm ở 3.3 và hai phân hoạch cùng ổn định nhưng có WCSS bằng 14 và 16 ở 7.4. Giải thích bằng số khi nào η dương vẫn cho bước bằng 0.
- Đã dựng lại `content/search-index.js`. Cả `tools/audit.cjs` và `tools/audit-study.cjs` đạt, gồm 424 và 2.449 lượt kiểm toán biểu thức theo phạm vi của từng bộ, 21 liên kết tài liệu cục bộ, không thiếu hay thừa ảnh slide. `check-calculations.py` đạt cả các phép kiểm tra ngược trong bảng mới. `check-python.py` đạt HTML5 và 25/25 ví dụ.
- Đã chạy xong `check-browser.py`, `check-study.py`, `check-feedback.py`, `check-labs.py`, `check-accessibility.py` trên Edge 159.0.4402.55 và Chrome 159.0.8154.108. Cả hai đạt 200 thẻ, 798 tình huống chọn, 49 bảng ở ba khổ, 43 mô phỏng với 153 lần đổi thanh trượt mỗi khổ, 305 ảnh và 36 trạng thái axe. Có thử đường dẫn có dấu, dữ liệu cũ, chặn lưu trữ, bàn phím, phóng 200%, 3.17 A, 5.2 B rồi C, 6.6 B, dg01 và nháp thi 40 câu với 38 câu bỏ trống. Các mục chờ chạy lại từ các nhóm trước đã được kiểm tra.
- Riêng từ điển có thêm một mô phỏng bán vé cho ∑, chỉ số dưới và trung bình. Đã xem tại 320 và 1140 px, kiểm tra ba cận trên với các tổng 2, 7, 15 và trung bình 2, 3,5, 5 vé. Đã sửa Esc khi ô tìm còn chữ và thứ tự tiêu đề trong ngăn tra cứu. Cả hai trình duyệt đã qua lại bộ kiểm tra luồng học và trợ năng sau sửa.
- Không còn mã mục, câu hoặc phương án thiếu theo bộ kiểm toán. Các dẫn nhập, ví dụ và phản ví dụ nền dùng lại theo chủ đề. Mỗi câu có cách đọc, phân tích lựa chọn và biến thể riêng. Chưa xác nhận việc đọc thủ công từng dòng của toàn bộ nguồn và đánh giá sư phạm độc lập cho từng lựa chọn. Chưa thử trên điện thoại thật, với trình đọc màn hình hoặc người mới học thực tế.
- Khi có phản hồi học tập, ghi mã câu, lựa chọn, bước gây vướng và cỡ màn hình vào sổ. Khi sửa một ví dụ, đối chiếu số trong hình, bảng, lời giải, mô phỏng và đích liên kết, rồi dựng lại chỉ mục và chạy [các bộ kiểm tra](kiem-toan.md).
