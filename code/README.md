# Ôn vấn đáp Học máy · 22 bài lập trình

Nếu bạn chưa từng chạy Python, hãy bắt đầu từ [bài 3.29 về hai công tắc](chuong_3/bai_29_perceptron.md). Bạn chỉ cần đọc bốn hàng số, thử dự đoán khóa mở hay đóng, rồi theo dõi máy sửa từng lần. Mỗi bài có hai tệp cùng tên. Mở **.md** để học và **.py** để chạy. Các tệp Python không có chú thích. Bấm vào hình trong lời giải để mở bản lớn.

## Chạy thử trên Windows

1. Trong VS Code, mở thư mục `D:\hocmay`. Chọn **Terminal → New Terminal** để mở nơi nhập lệnh PowerShell ở dưới cửa sổ.
2. Nếu dòng lệnh đang ở `D:\hocmay`, chạy dòng đầu để vào đúng thư mục. Khi đã ở `van_dap`, chạy thẳng dòng thứ hai.

```powershell
Set-Location .\van_dap
.\.venv\Scripts\python.exe -X utf8 .\chuong_3\bai_29_perceptron.py
```

Nếu thấy `Bốn mẫu đã học [-1 -1 -1  1]` và `Hai mẫu mới [-1  1]`, bạn đã chạy được bài đầu tiên. `.venv` là môi trường Python riêng trên máy đã chuẩn bị. `-X utf8` giúp in chữ Việt cả khi kết quả đi vào tệp hoặc cửa sổ dùng bảng mã cũ. Các bài khác có sẵn lệnh tương ứng trong từng tệp hướng dẫn.

**Nếu dùng máy khác hoặc chưa có `.venv`**, mở PowerShell tại thư mục `van_dap` rồi chạy lần lượt ba lệnh sau. Dùng Python 3.12 nếu có. Cần Internet khi cài các thư viện lần đầu. Sau đó tất cả dữ liệu và ảnh mẫu đều có sẵn để chạy ngoại tuyến.

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -X utf8 .\chuong_3\bai_29_perceptron.py
```

Dòng 1 tạo môi trường, dòng 2 cài những thư viện trong [requirements.txt](requirements.txt), dòng 3 chạy ví dụ. Không cần bật môi trường bằng lệnh riêng. Khi chuyển máy, giữ toàn bộ các thư mục chương cùng `hinh` và tệp yêu cầu, bỏ qua `.venv` rồi tạo lại trên máy mới. Giữ thư mục `materials` bên cạnh `van_dap` nếu muốn mở liên kết PDF.

Trong VS Code, dùng **Ctrl+Shift+V** khi mở tệp Markdown để xem hình và bảng. Muốn chạy bằng nút tam giác, nhấn **Ctrl+Shift+P**, chọn **Python: Select Interpreter** nếu đã cài phần mở rộng Python và trỏ tới `van_dap\.venv\Scripts\python.exe`. Nếu chỉ xem ảnh và đọc lời giải thì không cần cài Python.

## Tìm bài theo đề

Dùng số chương của [sách bài tập](../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf). Trang PDF lớn hơn trang in một đơn vị. Từ chương 6, sách đánh lại số từ Bài 1 trong phần tự luận. Chẳng hạn **Chương 6 · Bài 2** ở đây là bài logistic, khác câu trắc nghiệm 6.2. Những khoảng trống trong số thứ tự là bài lý thuyết hoặc tính tay. Chương 1 chỉ có trắc nghiệm. Không cần chạy bài trước để tạo dữ liệu cho bài sau.

| Chương sách | Bài | Giải thích và kết quả mẫu | Python | Trang PDF |
|---:|---|---|---|---:|
| 2 | Bài 2.25 | [Chọn mô hình hồi quy tuyến tính](chuong_2/bai_25_hoi_quy_tuyen_tinh.md) | [Mở code](chuong_2/bai_25_hoi_quy_tuyen_tinh.py) | [9](../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=9) |
| 3 | Bài 3.29 | [Tự viết lớp Perceptron](chuong_3/bai_29_perceptron.md) | [Mở code](chuong_3/bai_29_perceptron.py) | [14](../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=14) |
| 3 | Bài 3.30 | [Đánh giá Perceptron trên hai lớp](chuong_3/bai_30_phan_lop_perceptron.md) | [Mở code](chuong_3/bai_30_phan_lop_perceptron.py) | [14](../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=14) |
| 4 | Bài 4.26 | [Tự huấn luyện mạng nơ-ron nhiều tầng](chuong_4/bai_26_mang_no_ron_tu_viet.md) | [Mở code](chuong_4/bai_26_mang_no_ron_tu_viet.py) | [19](../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=19) |
| 4 | Bài 4.27 | [Dự đoán một con số bằng mạng nơ-ron](chuong_4/bai_27_mang_no_ron_hoi_quy.md) | [Mở code](chuong_4/bai_27_mang_no_ron_hoi_quy.py) | [19](../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=19) |
| 4 | Bài 4.28 | [Phân lớp bằng mạng nơ-ron](chuong_4/bai_28_mang_no_ron_phan_lop.md) | [Mở code](chuong_4/bai_28_mang_no_ron_phan_lop.py) | [20](../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=20) |
| 5 | Bài 5.22 | [Dựng cây ID3 cho bảng mua máy tính](chuong_5/bai_22_id3_mua_may_tinh.md) | [Mở code](chuong_5/bai_22_id3_mua_may_tinh.py) | [24](../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=24) |
| 5 | Bài 5.23 | [Đọc cây CART phân loại hoa Iris](chuong_5/bai_23_cart_iris.md) | [Mở code](chuong_5/bai_23_cart_iris.py) | [24](../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=24) |
| 5 | Bài 5.24 | [So sánh ba độ sâu của cây hồi quy](chuong_5/bai_24_cart_hoi_quy.md) | [Mở code](chuong_5/bai_24_cart_hoi_quy.py) | [24](../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=24) |
| 5 | Bài 5.25 | [Đọc CSV và cắt tỉa hai cây khách hàng](chuong_5/bai_25_cay_khach_hang.md) | [Mở code](chuong_5/bai_25_cay_khach_hang.py) | [25](../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=25) |
| 6 | Bài 2 | [Tự viết hồi quy logistic trên hai loài hoa](chuong_6/bai_02_logistic_iris.md) | [Mở code](chuong_6/bai_02_logistic_iris.py) | [28](../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=28) |
| 6 | Bài 4 | [SVM tuyến tính và đường biên RBF](chuong_6/bai_04_svm.md) | [Mở code](chuong_6/bai_04_svm.py) | [28](../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=28) |
| 7 | Bài 2 | [Tự viết MyKMeans và tính chỉ số Rand](chuong_7/bai_02_k_means_tu_viet.md) | [Mở code](chuong_7/bai_02_k_means_tu_viet.py) | [33](../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=33) |
| 7 | Bài 3 | [Chọn số cụm bằng đường khuỷu tay](chuong_7/bai_03_elbow.md) | [Mở code](chuong_7/bai_03_elbow.py) | [33](../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=33) |
| 7 | Bài 4 | [Giảm bảng màu của ảnh xuống 16 màu](chuong_7/bai_04_nen_mau.md) | [Mở code](chuong_7/bai_04_nen_mau.py) | [33](../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=33) |
| 7 | Bài 5 | [So sánh hai cách chọn tâm ban đầu](chuong_7/bai_05_khoi_tao_k_means.md) | [Mở code](chuong_7/bai_05_khoi_tao_k_means.py) | [34](../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=34) |
| 7 | Bài 7 | [Tự viết MyDBSCAN và đối chiếu kết quả](chuong_7/bai_07_dbscan_tu_viet.md) | [Mở code](chuong_7/bai_07_dbscan_tu_viet.py) | [34](../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=34) |
| 7 | Bài 8 | [Thử bốn cách đặt tham số DBSCAN](chuong_7/bai_08_dbscan_hai_vong_tron.md) | [Mở code](chuong_7/bai_08_dbscan_hai_vong_tron.py) | [34](../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=34) |
| 8 | Bài 1 | [Ước lượng khoảng tin cậy bằng bootstrap](chuong_8/bai_01_bootstrap.md) | [Mở code](chuong_8/bai_01_bootstrap.py) | [37](../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=37) |
| 8 | Bài 3 | [Kiểm tra Random Forest bằng OOB và 5-fold](chuong_8/bai_03_random_forest_oob.md) | [Mở code](chuong_8/bai_03_random_forest_oob.py) | [38](../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=38) |
| 8 | Bài 4 | [Tự viết AdaBoost với cây một nút chia](chuong_8/bai_04_adaboost_tu_viet.md) | [Mở code](chuong_8/bai_04_adaboost_tu_viet.py) | [38](../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=38) |
| 8 | Bài 5 | [So sánh bốn phương pháp học kết hợp](chuong_8/bai_05_so_sanh_ensemble.md) | [Mở code](chuong_8/bai_05_so_sanh_ensemble.py) | [38](../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=38) |

## Thử thay số trên hình

Đầu mỗi lời giải có liên kết **Mô phỏng** tới một ví dụ cùng chủ đề trong giáo trình cục bộ. Dữ liệu minh họa có thể khác bài Python. Khi mở trong trình duyệt, hãy đoán kết quả trước khi kéo thanh trượt. Bạn cũng có thể dùng phím mũi tên rồi chọn **Đặt lại mô phỏng**. Nếu chỉ có thư mục bài tập, dùng hình tĩnh và các bảng tính tay trong từng bài.

## Đọc Python từ con số đầu tiên

Hãy nhìn mỗi chương trình theo ba câu hỏi. Dữ liệu ở đâu? Máy phải tìm điều gì? Mình kiểm tra câu trả lời bằng cách nào?

| Gặp trong code | Đọc thành lời |
|---|---|
| `x = 3`, `x += 2` | Đặt tên x cho số 3. Sau đó lấy giá trị hiện tại cộng 2 rồi lưu lại, nên x thành 5. |
| `x == 3`, `x != 3` | Hỏi x có bằng 3, hoặc có khác 3 hay không. Câu trả lời là `True` (đúng) hoặc `False` (sai). |
| `[2, 5, 8]` và `a[0]` | Dãy ba số. Nếu gọi dãy là a thì vị trí 0 chứa 2, `a[-1]` là 8, `a[:2]` lấy 2 và 5. |
| `X` và `y` | X thường là bảng đặc trưng. Mỗi hàng là một trường hợp, mỗi cột là một điều quan sát được. y thường là đáp án của các hàng theo cùng thứ tự. Phân cụm có thể học chỉ với X. |
| `X.shape`, `X[:, 0]` | X có kích thước (150, 4) thì có 150 hàng và 4 cột. Lệnh sau lấy mọi hàng của cột đầu trong bảng NumPy. |
| `mean(axis=0)`, `mean(axis=1)` | Với bảng hai chiều, 0 là đi dọc các hàng để lấy trung bình mỗi cột, 1 là đi ngang các cột để lấy trung bình mỗi hàng. |
| `*`, `**`, `@` | Nhân, lũy thừa, nhân theo hàng và cột. Với hai dãy NumPy [2,3] và [4,5], nhân từng ô cho [8,15], nhân bằng @ cho 8 + 15 = 23. |
| `for i in range(3)` | Làm phần thụt vào ba lần, lần lượt với i bằng 0, 1 và 2. Dấu hai chấm cuối dòng mở một khối lệnh. |
| `if`, `else`, `break` | Làm theo điều kiện, chọn nhánh còn lại nếu sai, hoặc dừng vòng lặp gần nhất. |
| `def`, `return` và `print` | Đặt tên một công việc có thể gọi lại. `return` đưa kết quả về nơi gọi, `print` hiện giá trị ra màn hình. |
| `class`, `self`, `may.fit(...)` | Lớp mô tả cách tạo máy. `self` là chính máy đang làm việc. Dấu chấm truy cập một dữ liệu hoặc hành động của nó. |
| `fit`, `predict`, `score` | Lần lượt là học, dự đoán, chấm theo quy ước mô hình. Trong bài phân lớp thường chấm tỉ lệ đúng, hồi quy có thể dùng R². |
| `random_state=42` | Cố định chuỗi ngẫu nhiên để đối chiếu lần chạy. 42 chỉ là con số đã chọn. Đổi nó có thể đổi cách chia và kết quả. |

Trong Python, số thập phân viết `0.5`. Phần lời Việt thường viết 0,5. Dấu phẩy trong danh sách Python dùng tách các phần tử. Giữ nguyên thụt đầu dòng khi gõ lại. Nên chạy toàn bộ tệp từ đầu, vì một đoạn giữa bài có thể cần những biến đã tạo ở phần trên.

## Chọn dữ liệu và đọc kết quả

- **2.25 và 4.27** dùng cùng bộ Diabetes và phép chia, ưu tiên RMSE nhỏ trên tập chọn. NSE được hiểu là hiệu suất Nash–Sutcliffe và tính đúng theo tên in trong đề. **3.30 và 4.28** dùng cùng bảng Breast Cancer, đổi nhãn quan tâm thành 1 và ưu tiên F1 trên tập chọn. Chữ “tốt nhất” chỉ xét các cấu hình đem so trong từng bài.
- **5.22** dùng [bảng 14 khách của đề](chuong_5/mua_may_tinh.csv). **5.25** dùng [16 khách giả lập](chuong_5/khach_hang.csv) và lưu bốn ảnh tại `chuong_5/ket_qua`. Mỗi lần chạy sẽ ghi lại bốn ảnh đó. **Chương 6 bài 2** dùng [100 dòng Iris](chuong_6/iris.csv). Giữ các CSV cạnh mã nguồn tương ứng.
- **Chương 8 bài 4** đặt ba vòng tối đa. Nhãn gốc cho phép cây đầu phân loại đúng hết. Lời giải có thêm một trường hợp đổi một nhãn để xem đủ ba vòng.
- Đã chạy với Python 3.12.10, NumPy 2.5.5, Matplotlib 3.11.2 và scikit-learn 1.10.0. Số sau làm tròn, thứ tự nhãn cụm, cách vẽ cây và thời gian học có thể thay đổi theo môi trường. Hãy kiểm tra phép tính và cách diễn giải trước khi so từng chữ số.

## Khi chạy chưa ra kết quả

| Hiện tượng | Cách kiểm tra |
|---|---|
| PowerShell không tìm thấy tệp | Gõ `Get-Location`. Lệnh chạy từng bài giả sử vị trí hiện tại là `van_dap`. Nếu thiếu `.venv`, chạy các dòng cài phía trên. |
| `ModuleNotFoundError` | Kiểm tra có đang chạy đúng `.venv\Scripts\python.exe` và đã cài đủ từ `requirements.txt` hay chưa. |
| `FileNotFoundError` ở bài đọc CSV | Kiểm tra đúng tên tệp và thư mục chương. Không tách tệp CSV khỏi tệp Python. |
| Màn hình dừng sau khi hiện biểu đồ | `plt.show()` chờ đóng cửa sổ hình. Đóng hình để nhập lệnh tiếp. Các bản hình tĩnh cũng nằm ngay trong lời giải. |
| Không thấy biểu đồ bật lên | Nếu đang dùng môi trường không có cửa sổ đồ họa, xem hình trong `.md`. Bài 5.25 chủ động lưu tệp ảnh và đóng hình. |
| Chưa thấy đủ năm điểm kiểm tra chéo | Chương 8 bài 3 cần huấn luyện thêm năm rừng. Đợi lệnh hoàn tất trước khi so với phần mẫu. |
