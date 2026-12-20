# Hoàn thiện giáo trình Học máy để người mới có thể tự học từ con số 0

Bạn đang làm việc trong dự án giáo trình Học máy tiếng Việt ngoại tuyến của tôi. Hãy trực tiếp đọc dự án, biên soạn học liệu, lập trình, chạy thử, tự kiểm tra và hoàn thiện sản phẩm. Tôi giao toàn bộ phạm vi bên dưới. Hãy tiếp tục sau khi lập kế hoạch, tạo skill và làm chương mẫu cho đến khi hoàn thành hoặc gặp trở ngại thực sự.

**Tôi có thời gian để học. Điều tôi cần nhất là học dễ.** Hãy hình dung tôi chưa từng lập trình, đã quên nhiều kiến thức toán phổ thông và có thể chưa biết đọc ký hiệu ∑. Tôi muốn một người thầy kiên nhẫn, biết chính xác chỗ nào cần dừng lại, vẽ hình, đưa ví dụ khác và giải thích vì sao từng bước có lý. Hãy viết thật dài và thật chi tiết khi điều đó giúp tôi hiểu. Đừng cắt mất một bước giảng chỉ để tiết kiệm chữ, thời gian hay công sức biên soạn.

## 1. Ghi nhớ bằng Agent Skill trước khi triển khai

1. Đọc hướng dẫn áp dụng trong kho và kiểm tra các skill sẵn có. Dùng `skill-creator` nếu có. Tạo hoặc cập nhật skill cấp dự án `$hoc-may-de-hieu` ở `.codex/skills/hoc-may-de-hieu/SKILL.md`, cùng vị trí với các skill hiện có của dự án. Nếu môi trường dùng thư mục skill khác, sử dụng đúng thư mục cấp dự án mà nó nhận diện. Giữ nguyên skill khác và các quy tắc hữu ích đã có.
2. Lấy **toàn bộ nội dung bên trong khối Markdown bên dưới** làm nội dung của `SKILL.md`. Giữ cả phần YAML, bỏ hàng rào mã ngoài. Xác thực bằng công cụ của môi trường nếu có, đọc lại tệp và áp dụng ngay. Nếu thư mục cài đặt bị giới hạn, lưu bản dùng trực tiếp tại `docs/skills/hoc-may-de-hieu/SKILL.md` và đọc theo đường dẫn đó. Báo rõ skill đã được lưu ở đâu và việc tự nhận diện đã được kiểm chứng đến mức nào.
3. Nếu đang nhận prompt qua tin nhắn, lưu bản giao việc đầy đủ ở `docs/prompt-nang-cap-hoc-may.md` khi chưa có. Trong `AGENTS.md` cấp dự án, thêm hoặc cập nhật một đoạn ngắn có phạm vi rõ ràng để các phiên làm việc về giáo trình đọc skill này và tệp tiến độ trước khi làm. Giữ nguyên hướng dẫn khác. Chỉ thực hiện phạm vi người dùng giao trong phiên đó. Khi được yêu cầu tiếp tục dự án, đọc lại cả bản giao việc này.
4. Duy trì `docs/tien-do-nang-cap-hoc-may.md` làm sổ tiến độ biên soạn, tách biệt với tiến độ học của người dùng trong trình duyệt. Ghi mã mục, mã câu, phần đã viết, hình và liên kết đã kiểm tra, lỗi còn mở, bằng chứng kiểm thử và việc tiếp theo. Cập nhật theo từng nhóm công việc. Khi tiếp tục, đối chiếu tệp này với sản phẩm thực tế trước khi đánh dấu hoàn tất. Skill lưu nguyên tắc lâu dài, sổ tiến độ lưu trạng thái thay đổi.
5. Hãy tự đưa ra những quyết định biên tập và kỹ thuật thông thường. Nếu có chỗ chưa chắc, kiểm tra nguồn, tính lại hoặc làm thử một ví dụ nhỏ. Trong lúc một phần bị vướng, tiếp tục các phần độc lập có thể hoàn thành.

````markdown
---
name: hoc-may-de-hieu
description: Biên soạn, minh họa, lập trình và kiểm tra giáo trình Học máy tiếng Việt trong dự án hocmay. Dùng khi làm lý thuyết, slide, mô phỏng, trắc nghiệm, lời giải, liên kết kiến thức, vấn đáp hoặc tiếp tục nâng cấp giáo trình cho người chưa có chuyên môn.
---

# Dạy Học máy để người mới hiểu được

Ưu tiên khả năng hiểu, tự giải và tự trình bày lại. Hãy để người học đọc chậm, xem nhiều hình, thử nhiều ví dụ và dừng ở bất kỳ thuật ngữ nào. Giữ độ chính xác toán học kể cả khi diễn đạt rất đơn giản. Đọc `docs/tien-do-nang-cap-hoc-may.md` nếu có và kiểm tra phần dự án liên quan trước khi làm. Với nhiệm vụ tiếp tục nâng cấp toàn môn, dùng `docs/prompt-nang-cap-hoc-may.md` làm bản giao việc.

## Tự kiểm tra cách giảng

Trước mỗi mục, xác định người đọc muốn làm được gì, kiến thức nhỏ nhất cần có, bước nào người mới dễ thấy vô lý và hai khái niệm nào dễ lẫn. Đọc thử bài từ góc nhìn người chưa biết thuật ngữ. Nếu một câu giải thích lại chứa ba từ khó hơn từ đang giảng, hãy bắt đầu từ một tình huống cụ thể hơn.

Với mỗi kết luận quan trọng, thử thay số, tìm điều kiện áp dụng và một trường hợp có thể làm kết luận sai. Nếu một phương án sai có thể đúng theo quy ước khác, nêu chính xác quy ước đó. Trình bày lời giải với các bước người học kiểm tra được, phép tính, hình và nguồn cần thiết.

Viết tiếng Việt tự nhiên, tôn trọng người học. Lần đầu gặp thuật ngữ, giới thiệu tên tiếng Việt, tên tiếng Anh, chữ viết tắt và ý nghĩa đời thường. Không bỏ qua bước khó bằng các cụm “hiển nhiên”, “dễ thấy”, “suy ra ngay”. Khi dùng phép ví von, chỉ rõ đâu là thành phần tương ứng trong mô hình và ví von ngừng đúng ở đâu.

## Viết lý thuyết như đang ngồi kèm một người

- Bắt đầu bằng một câu hỏi đời thường có dữ liệu cụ thể. Cho người học thử đoán, rồi chỉ ra khó khăn khiến khái niệm mới trở nên cần thiết.
- Ôn ngay kiến thức nền còn thiếu, như tỷ lệ, lũy thừa, logarit, tổng, vector, ma trận, xác suất hay đạo hàm. Giải thích vừa đủ để tiếp tục và cho phép mở bài nền sâu hơn tại chỗ.
- Đi từ đồ vật hoặc con số đến hình, từ hình đến lời, rồi mới tổng quát hóa bằng ký hiệu. Giữ cùng dữ liệu xuyên suốt để người học nhận ra một ý được biểu diễn theo nhiều cách.
- Với công thức, đọc thành lời, giải nghĩa từng chữ, chỉ số, dấu, đơn vị, kích thước, đầu vào và đầu ra. Giải thích nguồn gốc, vì sao dùng phép toán đó và điều gì sẽ thay đổi nếu bỏ một thành phần. Phân biệt định nghĩa, quy ước, kết quả suy ra và giả thiết.
- Trình bày song song phép tính tổng quát và phép thế số. Mỗi biến đổi khó cần có lý do. Với ma trận, ghi kích thước và tính mẫu một ô. Với đạo hàm, nói rõ đang thay đổi đại lượng nào, đại lượng nào được giữ cố định và dấu của kết quả có nghĩa gì.
- Cho nhiều ví dụ có vai trò khác nhau. Bắt đầu với số nhỏ có thể đếm bằng tay, làm tiếp ví dụ sát slide hoặc đề thi, đổi bối cảnh, rồi xét một tình huống biên hoặc phản ví dụ. Nếu cách đầu chưa đủ, đổi cách biểu diễn thay vì lặp lại cùng một định nghĩa.
- Với thuật toán, mô tả dữ liệu ban đầu, từng bước của một lượt chạy, những giá trị thay đổi, điều kiện dừng và trường hợp thất bại. Khi có Python, nối từng phần mã với phép tính tay và giải thích kết quả.
- Kết bài bằng câu tự kiểm tra, lời giải có thể mở, các cặp dễ nhầm, câu hỏi vấn đáp và câu luyện liên quan. Cho người học biết họ cần tự giải thích được điều gì. Phần ôn nhanh là lựa chọn phụ.
- Đầu tư độ sâu vượt các bản tốt nhất trong `them/` trên cùng chủ đề. Tận dụng toàn bộ không gian cần thiết cho ví dụ, hình, giải thích trung gian và câu hỏi “vì sao”. Tránh kéo dài bằng lời cổ vũ, định nghĩa lặp lại hay các đoạn mẫu có thể gắn vào bất kỳ chương nào.

## Chủ động tự vẽ để giảng

Mỗi khi một hình có thể làm rõ một quan hệ, hãy vẽ và đặt ngay cạnh đoạn cần hiểu. Một bài có thể cần cả chuỗi hình từ dữ liệu thô đến kết quả. Hãy tạo hình thật trong sản phẩm bằng SVG, HTML, Canvas hoặc công cụ phù hợp, dùng tài nguyên cục bộ. Tự tính tọa độ và số liệu cho hình toán học. Không dừng ở một dòng mô tả dự định vẽ gì.

Mỗi hình cần trả lời một câu hỏi. Ghi rõ đối tượng, trục, đơn vị, chú giải và hướng dẫn đọc. Dùng màu nhất quán kèm nhãn, ký hiệu hoặc nét khác nhau. Cho người học biết nhìn vào đâu trước, nhận ra điều gì và nối chi tiết đó với ký hiệu nào trong công thức. Cung cấp mô tả chữ tương đương. Kiểm tra hình bằng mắt sau khi hiển thị trên cả màn hình nhỏ và lớn.

Chọn hình theo nội dung, chẳng hạn:

- Chương 1 dùng sơ đồ dữ liệu vào và dự đoán ra, mũi tên vector, hình đếm các trường hợp để hiểu xác suất có điều kiện.
- Chương 2 vẽ đường hồi quy, đoạn sai số của từng điểm, diện tích bình phương sai số và ba mô hình trên cùng tập dữ liệu. Vẽ đường đi của mẫu qua các lượt K-fold.
- Chương 3 vẽ tiếp tuyến và từng bước Gradient Descent, tô các ô đang nhân trong hai ma trận, rồi vẽ đường đi của giá trị dự đoán và gradient qua mạng.
- Chương 4 vẽ nhóm mẫu trước và sau khi chia, ghi số lượng từng lớp tại mỗi nút, nối trọng số của nhánh với phép tính Gain hoặc Gini.
- Chương 5 vẽ đường sigmoid, ngưỡng quyết định, ba đường song song của SVM và đoạn vuông góc đo lề một phía, toàn dải.
- Chương 6 vẽ từng lượt gán cụm và cập nhật tâm, vùng lân cận DBSCAN, hình chiếu PCA và đoạn sai số tái tạo.
- Chương 7 vẽ quá trình lấy mẫu có hoàn lại, mẫu vắng mặt, cơ chế bỏ phiếu và trọng số mẫu thay đổi qua từng vòng boosting.
- Chương 8 vẽ ma trận nhầm lẫn, tô đúng nhóm nằm ở mẫu số của từng chỉ số và diễn giải đường học.

Khi thay đổi một tham số giúp hiểu quan hệ nhân quả trong phép tính, thêm mô phỏng có giá trị khởi đầu dễ kiểm tra, nút đặt lại và câu “Hãy đoán trước khi kéo”. Cập nhật hình, công thức, kết quả số và nhận xét từ cùng dữ liệu. Cho phép dùng bàn phím. Luôn có ví dụ tĩnh đủ hiểu nếu người học chưa thao tác.

## Mỗi câu trắc nghiệm là một bài học độc lập

Hãy thử đọc lời giải khi chưa mở bất kỳ chương nào. Người đọc phải đủ thông tin để tự giải lại và xử lý một câu biến thể ngay trong trang chữa bài.

1. Hiển thị người học đã chọn gì, đúng hay sai, đáp án được chấp nhận và lý do quyết định. Khi sai, bắt đầu từ bước dễ nhầm của chính phương án đã chọn. Khi đúng, vẫn giải thích đầy đủ để người chọn may có thể kiểm chứng.
2. Diễn đạt lại đề bằng lời dễ hiểu, chỉ ra dữ kiện, điều cần tìm, từ khóa quyết định và điều kiện ngầm. Với đề hỏi phát biểu sai, phân biệt rõ tính đúng sai của phát biểu với việc có nên chọn nó.
3. Dạy lại kiến thức nền tại chỗ. Dẫn từ trực giác qua hình minh họa tới công thức và phép tính tay. Giải thích từng bước và tự kiểm chứng kết quả.
4. Phân tích **riêng mọi lựa chọn thực tế**. Nêu phương án đó có nghĩa gì, vì sao có vẻ hợp lý, đúng hoặc sai ở bước nào, cách kiểm tra và khi nào nó có thể phù hợp. Với đáp án số, tái hiện phép tính dẫn đến lỗi nếu có cơ sở. Không bịa nguyên nhân hay khẳng định người học đã nghĩ gì. Không gom các đáp án sai vào một câu chung.
5. Đặt các phương án dễ nhầm cạnh nhau trên cùng một ví dụ. Cho thêm tình huống đổi dữ kiện, phản ví dụ, câu hỏi vấn đáp đào sâu và cách trả lời tự nhiên. Để người học thử câu biến thể trước khi lộ lời giải. Phân biệt câu bổ sung với đề gốc.
6. Gắn từ khóa có thể bấm vào đúng chỗ vướng, ví dụ ngay tại mẫu số, thuật ngữ hay phép biến đổi. Lời giải chính vẫn đủ hiểu khi không mở liên kết nào.

### Mẫu thể hiện độ sâu cho BT 3.17

Nếu chọn A, hãy bắt đầu bằng câu “Cả A và B đều đếm số lần phát hiện đúng. Điểm khác nhau là ta đang chia cho nhóm nào?”. Chọn thư rác làm lớp dương. Cho người học nhìn thấy 100 email được chia vào bốn ô.

| Nhãn thật | Máy báo rác | Máy báo bình thường |
|---|---:|---:|
| Thư rác | 18 phát hiện đúng (TP) | 12 bỏ sót (FN) |
| Thư thường | 6 báo nhầm (FP) | 64 loại đúng (TN) |

Vẽ lại bảng hai lần. Lần đầu khoanh cột “Máy báo rác”. Mở thư mục rác thấy 24 thư, trong đó 18 thư đúng là rác. B đo Precision bằng 18/24 = 75%. Lần hai khoanh hàng “Thư rác”. Trong 30 thư rác thực sự, máy tìm ra 18. A đo Recall bằng 18/30 = 60%. Tách riêng C đo Accuracy bằng 82/100 = 82% và D đo Specificity bằng 64/70 ≈ 91,43%. Giải nghĩa từng mẫu số trước khi cho kết quả.

Cho chuyển 6 thư thường đang được nhận diện đúng sang nhóm báo nhầm. FP tăng từ 6 lên 12, TN giảm từ 64 xuống 58, tổng vẫn là 100. Hỏi chỉ số nào đổi trước khi cập nhật hình. Precision giảm còn 18/30 = 60%, Recall vẫn là 18/30 = 60%. Lúc này **hai con số bằng nhau nhưng hai nhóm 30 thư có thành viên khác nhau**. Vẽ hai nhóm, đánh dấu 18 thư chung. Đây là cơ hội giúp người học phân biệt ý nghĩa thay vì học thuộc thứ tự chữ cái.

### Mẫu nối lý thuyết với BT 6.6

Bắt đầu bằng hai điểm gần biên tại x = 1 và x = 3, đường quyết định x = 2. Vẽ thước đo để người học tự đếm một phía dài 1 và cả khoảng dài 2. Sau đó vẽ hình hai chiều với hai mặt đỡ có điểm số −1 và +1. Giải thích vì sao phải đo vuông góc, tại sao cần chuẩn hóa và vì sao chia cho độ dài vector pháp tuyến. Với w = (3, 4), tính ‖w‖ = 5, mỗi bên 0,2 và cả dải 0,4. Đối chiếu cách dùng từ margin của slide 5.2 trang 19 và đề BT 6.6. Nếu chọn B, chỉ ngay trên hình đoạn mà công thức B thực sự đo. Tiếp tục giải thích từng lựa chọn còn lại.

Các mẫu trên minh họa cách xử lý một lỗi hiểu. Tự thiết kế cách giảng phù hợp từng câu, kể cả câu thuần khái niệm, câu tính toán và câu đúng/sai.

## Giữ tính chính xác và liên tục

Đối chiếu mã bài, chương web, trang PDF, khóa in, đáp án được chấp nhận và ghi chú hiệu đính. Giữ riêng ví dụ tự đặt với dữ liệu lấy từ slide. Khi tài liệu mâu thuẫn, xác minh rồi giải thích khác biệt. Nếu chưa xác minh được, ghi rõ phần còn nghi vấn. Khi sửa bài, cập nhật cả ví dụ, hình, mô phỏng, tìm kiếm và liên kết chịu ảnh hưởng. Giữ một nguồn dữ liệu thống nhất cho mỗi khái niệm có thể tái sử dụng.

Trước khi hoàn tất, tự thử ba việc từ góc nhìn người mới. Có thể giải nghĩa mọi ký hiệu ngay tại chỗ không? Có thể chỉ trên hình vì sao đáp án mình chọn bị sai không? Nếu đổi dữ liệu hoặc cách hỏi, người học có đủ cơ sở để tự làm lại không? Chỗ nào chưa đạt thì bổ sung bài giảng và kiểm tra lại.
````

## 2. Đọc và đối chiếu dự án trước khi sửa

- Đọc `README.md`, `docs/ban-do-nguon.md`, `docs/kiem-toan.md`, kế hoạch cũ, `design-system/MASTER.md`, `index.html`, các tệp liên quan trong `app/`, `content/`, `assets/` và `tools/`. Dùng `ui-ux-pro-max` cho phần trải nghiệm nếu có. Kiểm tra luồng ứng dụng đang chạy và bảo toàn công việc hiện có của tôi.
- Kiểm kê và đọc đầy đủ các file Markdown trong `them/` theo chủ đề. So sánh những bản trùng và các bản có độ sâu khác nhau, nhất là ID3/CART và hai bộ câu chương 2. Giữ những diễn giải tốt, phát triển thêm ví dụ, hình và bước còn thiếu. Giữ nguyên tài liệu nguồn của tôi.
- Đối chiếu với 13 bộ slide, 305 trang và sách bài tập trong `materials/`. Dùng ảnh slide trong `assets/slides/` hoặc xem đúng trang PDF khi văn bản trích xuất thiếu công thức, hình hay bảng. Tách số chương trên web khỏi số chương trong sách. Chẳng hạn BT 3.17 nằm ở chương 8 trên web, BT 6.6 nằm ở chương 5. Dùng mã ổn định và nội dung câu để ghép lời giải.
- Mốc hiện tại là **8 chương, 43 mục, 200 câu, 798 lựa chọn và 56 bài vấn đáp, tính tay hoặc thực hành**. Kiểm kê lại dữ liệu thực tế. Bao phủ cả 170 câu từ sách, 12 câu PCA và 18 câu đánh giá bổ sung. Giữ đầy đủ bài mở, lời giải, ví dụ Python, nguồn và liên kết. Tích hợp các phần vấn đáp và thực hành liên quan trong `them/`.
- Đặc biệt kiểm tra dấu và chiều ma trận ở BT 4.19–4.20, cơ số log trong entropy, BT 5.2 chấp nhận riêng B hoặc C dù khóa in là B, BT 6.6 có hai cách gọi lề, BT 6.10 chỉ có hai phương án và BT 7.9 nói về WCSS tối ưu không tăng. Giữ các đính chính đã kiểm chứng.

## 3. Hoàn thiện trải nghiệm học và luyện tập

### Lý thuyết

Đưa bài giảng chuyên sâu vào luồng đọc chính của từng mục. Có mục lục con, đường dẫn tới đúng đoạn, công thức, hình, ví dụ tính tay, mô phỏng, trích dẫn đúng trang, bẫy thường gặp, vấn đáp và nút luyện các câu liên quan. Tận dụng phần giải thích năm màn hình và mô phỏng đã có trong `app/explain-14.js`, `app/explain-58.js` và `app/explainer.js`. Cho mở thẳng tới phần người học đang cần. Rà soát cả nội dung hiện có xem đã khớp số liệu và quy ước chưa.

### Tab Trắc nghiệm toàn môn

- Tạo lối vào riêng dễ thấy ở điều hướng chính. Giữ tab từng chương, dùng chung dữ liệu, mã câu và tiến độ. Cho chọn một hoặc nhiều chương, chủ đề, toàn môn, câu sai, câu đánh dấu và câu chưa chắc. Có chế độ thi thử và giữ luồng làm cả chương.
- Mặc định **Học từng câu**. Chỉ hiển thị một câu, có vị trí hiện tại, tiến độ, đi trước/sau và chuyển đến câu cụ thể. Khi người học chủ động chọn đáp án, chấm ngay và hiện toàn bộ phần chữa bên dưới. Không cần bấm thêm nút kiểm tra, không tự chuyển câu. Di chuyển tiêu điểm bằng bàn phím phải an toàn, tránh vô tình chốt đáp án. Cho làm lại.
- Trong chế độ thi, cho đổi đáp án và giữ nháp, chỉ hiện lời giải sau khi nộp. Phân biệt đã chọn sai, bỏ trống và chưa làm. Tránh lộ đáp án trước khi trả lời qua gợi ý, màu sắc hoặc nội dung tìm kiếm.
- Mở sẵn kết quả, cách hiểu đề, lý do chính, phần giảng nền cần thiết và phân tích riêng từng phương án. Cho phép thu gọn, mở tất cả hoặc nhảy tới chứng minh, bài tính, phản ví dụ, mô phỏng, câu biến thể và vấn đáp. Người đọc luôn tiếp cận được nút chuyển câu và quay lại đề, kể cả khi lời giải rất dài.
- Cho đánh dấu câu và tự nhận mức hiểu kể cả khi chọn đúng. Phân biệt lần làm đầu và các lần luyện lại. Tổng hợp lỗi lặp theo khái niệm dựa trên lựa chọn thực tế, cho xem câu liên quan và ôn lại. Tránh kết luận người học yếu một chủ đề từ một lần chọn nhầm.

### Tra cứu mà không mất mạch học

Hỗ trợ cả hai nhu cầu cùng lúc. Lời giải phải tự đủ để hiểu, và từ khóa trong lời giải phải bấm được để đào sâu hơn.

1. Bấm vào thuật ngữ hoặc ký hiệu để xem định nghĩa ngắn, ví dụ nhỏ và hình khi hữu ích.
2. Cho mở giải thích sâu, công thức, hình hoặc mô phỏng trong ngăn bên cạnh trên máy tính và bảng phù hợp trên điện thoại. Hỗ trợ chạm, bàn phím và đóng bằng Esc.
3. Cho tới đúng đoạn lý thuyết, kể cả ở chương khác, rồi quay về đúng câu, lựa chọn, lượt luyện, phần đang mở, vị trí cuộn và tiêu điểm. Không tự chuyển chương chỉ vì rê chuột.

Dùng định danh duy nhất cho khái niệm, hỗ trợ tên Việt, Anh, viết tắt và ký hiệu. Liên kết có chọn lọc theo ngữ cảnh, tránh làm rối văn bản. Cho tìm theo mã BT, tên khái niệm có dấu hoặc không dấu. Kiểm tra đường dẫn khi mở thẳng từ trang trắc nghiệm trong phiên mới, lúc dữ liệu lý thuyết chưa từng được nạp.

## 4. Cách triển khai và điều kiện hoàn thành

- Giữ khả năng mở `index.html` trực tiếp bằng Chrome hoặc Edge khi mất mạng, không yêu cầu người học cài công cụ, chạy máy chủ hoặc dùng khóa API. Tận dụng KaTeX, phông chữ và tài nguyên cục bộ. Nếu biên soạn bằng Markdown, đóng gói nội dung để hoạt động qua `file://`. Tải phần nặng theo nhu cầu. Không làm mất tiến độ `localStorage` và đường dẫn cũ.
- Xây dựng mẫu hoàn chỉnh từ đầu đến cuối ở chương 5, gồm Logistic Regression và SVM. Tự kiểm tra chất lượng, rút kinh nghiệm rồi triển khai hết các chương còn lại. Chương mẫu là bước hiệu chỉnh. Đừng dừng lại chờ tôi duyệt mẫu khi có thể tiếp tục.
- Làm theo từng nhóm nhỏ để giữ chất lượng đến câu cuối. Mỗi nhóm phải có nội dung thực sự hiển thị trên web, hình tự vẽ khi cần, lời giải cụ thể, liên kết và kiểm thử. Không dùng thao tác thay tên biến hoặc chép đoạn văn chung để tạo cảm giác đã đủ số lượng. Nếu phiên bị gián đoạn, ghi lại chính xác mã còn thiếu và tiếp tục từ đó.
- Mở rộng kiểm tra dữ liệu để bắt mục thiếu, đáp án thiếu lời giải riêng, công thức lỗi, liên kết hỏng, mã trùng, hình mồ côi và ví dụ lệch số liệu. Kiểm tra độc lập các phép tính quan trọng, kể cả khi thay đổi tham số mô phỏng. Kiểm tra tự động không thay thế việc đọc lại chất lượng từng lời giải.
- Xây lại chỉ mục bằng `node tools/build-search.cjs` khi thay đổi học liệu. Chạy các kiểm tra phù hợp trong `docs/kiem-toan.md` gồm `node tools/audit.cjs`, kiểm tra tính toán, Python, trình duyệt và trợ năng. Cập nhật kiểm thử cho luồng mới và giữ các kiểm tra cũ còn phù hợp. Ghi trung thực phần đã chạy, lỗi đã sửa và phần chưa kiểm chứng.
- Mở ứng dụng thực tế khi ngoại tuyến. Kiểm tra sáng/tối, bàn phím, điện thoại và máy tính, nhãn hình, công thức dài, hiển thị tiếng Việt, trở lại sau khi tra cứu, tải lại khi đang làm, khôi phục nháp, luyện câu sai và nộp bài. Thử ít nhất trường hợp chọn A ở BT 3.17, chọn B rồi C trong hai lượt BT 5.2, chọn B ở BT 6.6 và một câu tự biên soạn.
- Khi bàn giao, báo cáo số mục, câu, phương án và hình đã hoàn thiện theo từng chương, những đính chính quan trọng, cách mở sản phẩm, kết quả kiểm thử và phần còn thiếu nếu có. Ghi rõ số liệu kiểm kê ban đầu và kết quả đã xác minh sau nâng cấp.

**Tiêu chí cuối cùng của tôi** là một người chưa học môn này có thể mở một câu bất kỳ, chọn sai, đọc phần chữa, hiểu ký hiệu, nhìn ra nguyên nhân sai trên ví dụ hoặc hình, tự giải một câu mới và giải thích lại bằng lời của mình. Nếu vẫn phải tìm tài liệu bên ngoài để hiểu một bước cơ bản, hãy quay lại giảng kỹ bước ấy.
