# Học máy · Design System cho giáo trình và phòng luyện

Trong mỗi chương, sinh viên học cách một mô hình hoạt động, tự kiểm tra bằng câu hỏi và tập trình bày lời giải thành tiếng. Ba lối vào **Lý thuyết**, **Trắc nghiệm**, **Vấn đáp & thực hành** luôn ở cùng một vị trí. Mã bài tập, ví dụ số và trang PDF đi cùng nội dung để sinh viên có thể đối chiếu khi ôn thi.

## Cơ sở thiết kế

Đã chạy `ui-ux-pro-max/scripts/search.py` với `--design-system` cho giáo trình Học máy tiếng Việt, sau đó tra cứu `--domain ux` và `--stack html-tailwind` cho điều hướng, biểu mẫu, focus và chuyển động. Skill đề xuất mẫu **FAQ/Documentation Landing**, phong cách **Accessible & Ethical**, nền xám nhạt, chữ đậm, xanh lam cho thao tác, tiêu đề serif và thân bài sans-serif. Bản thiết kế dưới đây dùng ô tìm theo thuật ngữ hoặc mã BT, mục lục 8 chương và nút tiếp tục học làm điểm vào. Chữ, toán và biểu đồ chiếm phần diện tích lớn nhất.

## Bố cục và điều hướng

| Khu vực | Desktop từ 1280 px | Tablet 768–1279 px | Điện thoại dưới 768 px |
|---|---|---|---|
| Thanh đầu | Tên môn dẫn về tổng quan, tìm kiếm, chế độ sáng/tối | Giữ tìm kiếm và chọn chủ đề màu | Nút mở danh mục, tìm kiếm và chọn chủ đề màu đều có tên truy cập |
| Danh mục 8 chương | Cột trái 248 px, tên chương xuống dòng, đánh dấu chương hiện tại | Từ 1024 px dùng cột trái 216 px, dưới ngưỡng này dùng ngăn kéo | Ngăn kéo có nút đóng, Esc đóng và trả focus về nút mở |
| Vùng học | Cột giữa co giãn, văn bản tối đa 68 ký tự trung bình mỗi dòng (68ch) | Một cột bài học, lề 24 px | Lề 16 px, tiêu đề và nhãn tiếng Việt được xuống dòng |
| Mục lục trong chương | Cột phải 208 px, liên kết đến tiểu mục hiện tại | Nút “Trong bài này” ngay trước nội dung | Bảng mục lục đóng/mở trong luồng trang |
| Tiến độ | Trong danh mục và đầu phân hệ | Số liệu đầy đủ tại đầu phân hệ | Hiện số đã làm trên tổng số, vẫn đọc được bằng chữ |

Trang tổng quan đặt “Tiếp tục học” ở đầu nếu có vị trí đã lưu. Lần đầu, hành động chính là “Học chương 1”. Danh sách chương hiển thị tên chủ đề và tiến độ thực. Trang chương mở ở một tiêu đề H1, tiếp đến ba liên kết phân hệ rồi đến bài đang học. Nút Quay lại của trình duyệt đưa người học về tiểu mục hoặc kết quả tìm kiếm trước đó.

Trang trắc nghiệm dùng một cột. Khi thi, thu danh mục chương vào trình đơn. Đặt nút mở danh sách câu, mã bài có liên kết tài liệu, nút đánh dấu và tiến độ ngay trước đề. Tách “Nộp bài” khỏi “Câu tiếp”. Bộ lọc và danh sách câu chỉ mở theo yêu cầu. Khi đọc lời giải dài, giữ thanh chuyển câu ở cạnh dưới nếu màn hình đủ cao.

Khi ít chỗ, ba liên kết phân hệ tự xuống dòng. Chỉ bảng rộng, mã Python và phương trình dài được cuộn ngang trong khung có tên. Chừa khoảng cuộn tới tiêu đề khi thanh đầu bám màn hình. Thang khoảng cách dùng 4, 8, 12, 16, 24, 32 và 48 px. Thẻ nội dung có viền mảnh và góc 8 px. Dùng khoảng trắng và tiêu đề phụ để phân đoạn bài đọc.

## Màu và độ tương phản

Các mã theo thứ tự **chữ hoặc nét / nền**. Tỷ lệ đã tính từ độ chói tương đối sRGB của các cặp màu đặc, làm tròn hai chữ số. “Bề mặt” là nền của trang bài học và thẻ. Khi tải lần đầu dùng lựa chọn hệ điều hành, sau đó ưu tiên lựa chọn Sáng/Tối/Hệ thống của sinh viên.

| Vai trò | Sáng | Tối | Tỷ lệ sáng / tối |
|---|---|---|---|
| Chữ chính trên nền trang | `#1E293B / #F8FAFC` | `#E6EDF6 / #101925` | 13,98 / 14,99 |
| Chữ chính trên bề mặt | `#1E293B / #FFFFFF` | `#E6EDF6 / #172335` | 14,63 / 13,41 |
| Chữ phụ, mã BT trên bề mặt | `#475569 / #FFFFFF` | `#B6C4D8 / #172335` | 7,58 / 8,94 |
| Liên kết, vòng focus trên bề mặt | `#1D4ED8 / #FFFFFF` | `#93C5FD / #172335` | 6,70 / 8,77 |
| Nút hành động chính | `#FFFFFF / #1D4ED8` | `#101925 / #93C5FD` | 6,70 / 9,80 |
| Mục đang chọn, hộp trực giác | `#1D4ED8 / #EAF1FF` | `#93C5FD / #20324A` | 5,91 / 7,20 |
| Viền điều khiển trên bề mặt | `#64748B / #FFFFFF` | `#8292A8 / #172335` | 4,76 / 4,99 |
| Trả lời đúng | `#166534 / #F0FDF4` | `#86EFAC / #15352A` | 6,81 / 9,50 |
| Trả lời sai | `#991B1B / #FEF2F2` | `#FCA5A5 / #3A2229` | 7,60 / 7,68 |
| Lưu ý khi thi, đính chính nguồn | `#854D0E / #FFFBEB` | `#FCD58B / #352E20` | 6,61 / 9,62 |

Chữ thường đặt mục tiêu tối thiểu 4,5:1, nét điều khiển và vạch biểu đồ thiết yếu tối thiểu 3:1 với nền kế cận. Liên kết trong đoạn văn có gạch dưới. Mỗi trạng thái chấm bài có cả biểu tượng và chữ. Kiểm tra lại màu thực tế khi ghép lớp, focus, hover và biểu đồ. [WCAG 2.2 về tương phản chữ](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

## Chữ, toán và hình học

| Nội dung | Font và kích thước | Quy tắc |
|---|---|---|
| Tiêu đề chương / mục | Spectral 600, H1 30–40 px, H2 24–30 px, cao dòng 1,3 | Lề trên đủ cho dấu tiếng Việt. H3 dùng Source Sans 3 đậm 20–22 px |
| Văn bản / giao diện | Source Sans 3, bài đọc 18 px cao dòng 1,65, điều khiển 16 px, chú dẫn 14 px | Font dự phòng Segoe UI, Arial, sans-serif. Cỡ và khoảng cách thực thi bằng rem |
| Mã Python, số liệu thẳng cột | IBM Plex Mono 15–16 px, cao dòng 1,55 | Dự phòng Consolas, monospace. Nội dung mã có thể chọn và sao chép |
| Công thức | KaTeX và bộ font toán đi kèm | Xuất HTML + MathML, giữ chỉ số, mũ, ma trận, dấu chuyển vị. Khối công thức có diễn giải ký hiệu và đơn vị |

Đóng gói font cùng ứng dụng, gồm ký tự Latin và tiếng Việt. Font dự phòng cho tiêu đề là Georgia, serif. Kiểm tra cả chữ thường, chữ hoa và chữ đậm bằng chuỗi “Điều kiện hội tụ · ước lượng · Nguyễn · HỒI QUY”. Cả ba font đã chọn đều công bố tập ký tự tiếng Việt. [Spectral](https://raw.githubusercontent.com/google/fonts/main/ofl/spectral/METADATA.pb) · [Source Sans 3](https://raw.githubusercontent.com/google/fonts/main/ofl/sourcesans3/METADATA.pb) · [IBM Plex Mono](https://raw.githubusercontent.com/google/fonts/main/ofl/ibmplexmono/METADATA.pb)

Biểu tượng dùng một bộ SVG Lucide, viewBox 24×24, nét 2 px, cỡ hiển thị 20 hoặc 24 px. Icon trang trí ẩn với trình đọc màn hình. Nút chỉ có icon mang tên thao tác. Sơ đồ toán dùng SVG riêng, có nhãn trục, chú thích và mô tả bằng chữ hoặc bảng số. Phân biệt nhóm dữ liệu bằng cả hình dạng điểm, nét liền/nét đứt và màu. Trên hình SVM, ghi rõ khoảng cách từ mặt quyết định đến một biên và khoảng cách giữa hai biên. Trên ma trận nhầm lẫn, luôn ghi tên hai trục và lớp dương.

## Bộ thành phần sư phạm

| Thành phần | Nội dung và hành vi |
|---|---|
| Thẻ công thức | Tên đại lượng, công thức, ký hiệu và điều kiện → thay số → kết luận. Ví dụ entropy phải ghi cơ số và đơn vị ở kết quả |
| Hộp trực giác | Một câu hỏi cụ thể, hình có nhãn và lời giải thích. Với PCA, cho đổi hướng chiếu, quan sát độ trải của hình chiếu và đọc giá trị phương sai. Có điều khiển bằng bàn phím |
| Bảng so sánh | Cột đầu là tiêu chí. Với LASSO/Ridge, đối chiếu miền ràng buộc, hệ số về 0 và lựa chọn đặc trưng. Có tiêu đề bảng, tiêu đề hàng/cột |
| Ghi chú nguồn | Nhãn nhỏ như [BT 5.14], số trang PDF, liên kết “Xem đề gốc”. Nhãn “Mở rộng” hoặc “Tự biên soạn” cho biết xuất xứ. Đính chính hiển thị cả cách ghi của sách và lập luận toán học |
| Slide gốc | Năm phần giảng chi tiết nằm trong bài. Nút “Mở slide gốc” dưới tên mục mở đúng các trang nguồn, lời dẫn, liên kết PDF và nút phóng to. Chỉ hiện điều khiển chuyển trang khi có nhiều trang. Esc đóng hộp và trả tiêu điểm về nút mở. Mục theo sách bài tập dẫn đến trang sách |
| Thẻ trắc nghiệm | Đề và lựa chọn dùng fieldset, legend, radio có nhãn. Khi học từng câu, phím mũi tên chỉ chuyển tiêu điểm. Chọn bằng chuột, chạm, Enter hoặc Space để chấm ngay. Thi theo lượt cho đổi lựa chọn tới khi xác nhận nộp. Danh sách câu chỉ cho biết đúng sai khi đã chấm. |
| Lời giải ngay dưới câu | Sau kết quả, ghi rõ vì sao loại lựa chọn đã chọn sai và vì sao chấp nhận đáp án của đề. Giữ nguyên văn các phương án này để đọc liền mạch trên màn hình hẹp. Câu đúng và câu bỏ trống bắt đầu từ đáp án được chấp nhận. Với đề yêu cầu tìm phát biểu sai, ghi riêng tính đúng sai của phát biểu và kết quả lựa chọn. |
| Kiểm chứng và so sánh | Mở sẵn phép kiểm chứng, đối chiếu các phương án và câu đổi dữ kiện. Chỉ đặt hình hay bảng trực tiếp phục vụ câu hỏi trong phần kiểm chứng. Nút “So sánh đáp án” mở phần đối chiếu và chuyển tiêu điểm tới tiêu đề. Xếp phương án đã chọn trước, tiếp theo là đáp án được chấp nhận, rồi đến các phương án còn lại. Dùng nhãn chữ cùng màu và đường viền. |
| Tự luyện và đọc thêm | Giữ kín lời giải câu đổi dữ kiện cho đến khi người học chủ động mở. Ghi chú, bài nền, mô phỏng và vấn đáp mặc định thu gọn. “Mục lục lời giải” dẫn đến cả bảy mục và có điều khiển mở hoặc thu gọn. Tra cứu xong trả tiêu điểm và vị trí đọc. |
| Tổng kết và làm lại | Hiện số đúng, sai, bỏ trống và mẫu số dùng để tính điểm. “Làm lại” cho thử lại một câu. “Luyện câu sai” tạo lượt mới, giữ nguyên danh sách để câu không biến mất giữa lúc đọc lời giải |
| Luyện lại | Nút ở đầu trang mở hộp xác nhận. Nêu rõ phạm vi mặc định theo chương, nhóm hoặc lượt thi và cho chọn toàn môn. Hiển thị tác động trước khi xác nhận, giữ lịch sử và tiến độ ngoài trắc nghiệm. Hủy hoặc Esc trả tiêu điểm về nút mở |
| Accordion vấn đáp | Câu hỏi luôn hiện. Mở gợi ý hoặc mở lời giải theo trình tự khái niệm → nguyên lý → thuật toán → điểm mạnh, hạn chế → ví dụ. Người học tự đánh dấu đã ôn sau khi trả lời |
| Bài tính tay | Giữ đề, dữ kiện và quy ước ở đầu. Mỗi bước cho thấy phép biến đổi, kích thước nếu là ma trận, kết quả trung gian và cách kiểm tra |
| Mã Python | Ý tưởng, đầu vào, mã có chú thích, đầu ra kỳ vọng. Nút “Sao chép” báo kết quả qua vùng trạng thái. Nếu trình duyệt chặn clipboard, chọn sẵn nội dung và hướng dẫn dùng phím sao chép |
| Tìm kiếm | Tìm xuyên chương theo từ có dấu/không dấu, ký hiệu, tên Anh–Việt, mã BT. Kết quả ghi chương, phân hệ, tiểu mục. Khi không có kết quả, giữ truy vấn để sửa và cho phép bỏ bộ lọc |
| Tiến độ | Lý thuyết tính theo mục đã đánh dấu, trắc nghiệm tính câu đã chấm và số đúng gần nhất, vấn đáp tính theo bài tự đánh dấu. Mở lời giải chưa làm thay đổi kết quả tự đánh giá |

## Nghiệm thu giao diện ở giai đoạn triển khai

- [ ] Đúng một H1, có liên kết bỏ qua điều hướng, thứ tự Tab theo thứ tự đọc, phím Esc đóng ngăn kéo và trả focus. Điều hướng sang bài mới đưa focus đến tiêu đề.
- [ ] Tất cả thao tác có vùng bấm tối thiểu 44×44 px theo thiết kế, con trỏ phù hợp, viền focus 3 px có khoảng tách trên các nền. Ở nút đặc màu, dùng vòng hai lớp để viền vẫn thấy rõ.
- [ ] Hover đổi nền hoặc viền, chuyển màu 150–200 ms. Tôn trọng reduced motion. Chọn đáp án, mở gợi ý và chấm bài giữ vị trí đọc ổn định.
- [ ] Chỉ dùng icon SVG nhất quán, tên thao tác rõ. Nếu có logo, kiểm tra với bản gốc. Ảnh có mô tả, bảng và đồ thị vẫn đọc được khi tắt màu.
- [ ] Dùng token màu theo vai trò trong toàn bộ component. Kiểm tra chữ, viền, panel, lựa chọn và phản hồi đúng/sai ở cả hai chế độ. Dùng bề mặt đặc cho trang đọc.
- [ ] Thử 375, 768, 1024 và 1440 px, thêm reflow ở 320 CSS px và phóng to 200%. Thanh bám và panel mở để lộ tiêu đề, focus và nút nộp. Trang không tràn ngang.
- [ ] Có thể tìm một mã bài, trả lời, nộp, đọc đính chính, lọc sai, làm lại, sao chép Python và tiếp tục chương sau tải lại chỉ bằng bàn phím. Kiểm tra tên input và thông báo chấm bằng trình đọc màn hình.
- [ ] Loại các lỗi skill nêu về điều hướng khó tìm và thiếu tìm kiếm. Kiểm tra tìm mã đã chuyển chương, liên kết sâu, kết quả rỗng, nhập có dấu và “đ/d”.

Các cặp màu trong bảng đã được kiểm tra bằng tính toán. Các ô trên dùng để nghiệm thu giao diện chạy thật.

Kết quả kiểm tra bản bàn giao theo từng hạng mục và phạm vi thiết bị nằm trong [báo cáo kiểm toán](../docs/kiem-toan.md).
