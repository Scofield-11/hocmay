# Chương 8 · Bài 3 · Kiểm tra Random Forest bằng OOB và 5-fold

[Đề PDF trang 38 · trang in 37](../../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=38) · [Mở chương trình](bai_03_random_forest_oob.py) · [Cách cài và mục lục](../README.md) · [Mô phỏng · Random Forest, chọn biến và OOB](../../index.html#/chuong/7/ly-thuyet/rung/thu-nghiem)

Huấn luyện một khu rừng trên toàn bộ 1.797 ảnh chữ số. Làm sao từng ảnh vẫn có thể được chấm bởi những cây chưa từng học nó? Mấu chốt là mỗi cây chỉ thấy một mẫu bốc có hoàn lại từ bảng gốc.

Từ thư mục `van_dap`, chạy lệnh sau trong PowerShell. Nếu mới dùng Python, xem [cách chuẩn bị](../README.md) trước.

```powershell
.\.venv\Scripts\python.exe -X utf8 .\chuong_8\bai_03_random_forest_oob.py
```

## 1. Một ảnh là một dòng có 64 số

**Dòng 1–5**

```python
from sklearn.datasets import load_digits
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import StratifiedKFold, cross_val_score

X, y = load_digits(return_X_y=True)
```

`load_digits` mở bộ dữ liệu chữ số viết tay có sẵn. Một ảnh xám gồm 8 hàng × 8 cột, mỗi ô là mức đậm từ 0 đến 16. Trải các hàng nối tiếp thành 64 số. `return_X_y=True` trả X có 1.797 hàng × 64 cột và y có 1.797 đáp án là chữ số 0 đến 9.

`RandomForestClassifier` tạo rừng ngẫu nhiên (Random Forest, RF) để phân loại. Mỗi cây học từ một mẫu có hoàn lại và cân nhắc một tập con ngẫu nhiên các cột khi chia nút. Các cây có thể mắc lỗi khác nhau. Thư viện kết hợp xác suất dự đoán của cây rồi chọn lớp có trung bình cao nhất. `StratifiedKFold` và `cross_val_score` chuẩn bị cách chấm thứ hai.

## 2. Mỗi dòng được những cây nào chấm?

**Dòng 6–8**

```python
rung = RandomForestClassifier(n_estimators=500, oob_score=True, random_state=42)
rung.fit(X, y)
print("OOB", round(rung.oob_score_, 4))
```

`n_estimators=500` yêu cầu 500 cây. Mặc định rừng này có lấy mẫu bootstrap. `oob_score=True` yêu cầu dùng phần ngoài mẫu bốc (Out-of-Bag, OOB) để chấm. `random_state=42` cố định chuỗi lấy mẫu và lựa chọn ngẫu nhiên. `fit` huấn luyện. Sau đó `oob_score_` có dấu gạch dưới ở cuối là **kết quả số**, khác với công tắc `oob_score` khi khởi tạo.

[![Ba mẫu bootstrap của bốn ảnh A, B, C, D. Chỉ hai cây không bốc ảnh B được dùng để chấm B.](../hinh/random_forest_oob.png)](../hinh/random_forest_oob.png)

Đọc ví dụ thu nhỏ dưới đây, coi mỗi chữ là mã ảnh và B có nhãn thật 7.

| Cây | Bốn lượt bốc | Ảnh vắng | Được chấm B? |
|---|---|---|---|
| 1 | A, A, C, D | B | Có |
| 2 | B, C, C, D | A | Không |
| 3 | D, A, D, C | B | Có |

Nếu xác suất dành cho chữ số 7 của cây 1 và 3 là 0,9 và 0,7 thì kết hợp thành 0,8. Cây 2 đã thấy B nên không góp vào phép tính của B. Khi chấm A, danh sách hợp lệ lại thay đổi. Làm như vậy cho từng ảnh, đối chiếu nhãn, lấy số đúng chia tổng để có OOB Accuracy.

Một lần bốc tránh một ảnh cụ thể với xác suất 1 − 1/N. Bốc độc lập N lần thì xác suất ảnh vắng là (1 − 1/N)ᴺ. Với N = 1.797, số này xấp xỉ 0,3678. Mỗi ảnh kỳ vọng được khoảng 500 × 0,3678 ≈ 184 cây chấm. Từng ảnh có số cây thực khác nhau. Không được hiểu là có một tập 36,78% cố định bị bỏ khỏi toàn rừng.

## 3. Kiểm tra chéo năm phần

**Dòng 10–14**

```python
chia = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
diem = cross_val_score(rung, X, y, cv=chia, scoring="accuracy")
print("Năm điểm", diem.round(4))
print("Trung bình", round(diem.mean(), 4))
print("Chênh lệch tuyệt đối", round(abs(rung.oob_score_ - diem.mean()), 4))
```

`n_splits=5` chia dữ liệu thành năm phần (fold). `Stratified` giữ tỉ lệ các chữ số gần nhau ở mỗi phần. `shuffle=True` xáo trước vì thứ tự ảnh có thể mang cấu trúc. Hạt 42 giúp tái hiện cùng năm phần.

| Lượt | Dùng để học | Dùng để chấm |
|---:|---|---|
| 1 | B, C, D, E | A |
| 2 | A, C, D, E | B |
| 3 | A, B, D, E | C |
| 4 | A, B, C, E | D |
| 5 | A, B, C, D | E |

Chữ A–E trong bảng này là **năm nhóm ảnh**. Có hai nhóm 360 ảnh và ba nhóm 359 ảnh vì 1.797 = 5 × 359 + 2. `cross_val_score` tạo một bản mới cùng cấu hình cho mỗi lượt và học lại từ đầu. Rừng đã học toàn bộ ở trên không mang trọng số sang. Chấm `accuracy` trên phần để riêng của lượt tương ứng. Tổng chương trình học 6 rừng × 500 = 3.000 cây, vì thế có thể phải chờ.

`diem.round(4)` hiện từng kết quả. `mean()` lấy trung bình năm tỉ lệ trước khi làm tròn, `abs` bỏ dấu khi tính khoảng cách giữa hai cách chấm.

```text
OOB 0.9761
Năm điểm [0.9833 0.9806 0.9749 0.9805 0.9749]
Trung bình 0.9789
Chênh lệch tuyệt đối 0.0028
```

OOB 97,61% và trung bình kiểm tra chéo 97,89% cách nhau khoảng **0,28 điểm phần trăm**. OOB dùng một rừng và các cây hợp lệ cho từng ảnh. Chia chéo huấn luyện thêm năm rừng, mỗi lần dùng toàn rừng của lượt đó để dự đoán nhóm được giữ lại. Hai cách gần nhau ở thí nghiệm này dù số mẫu học và số cây tham gia mỗi dự đoán khác nhau.

**Vấn đáp. Khi nào OOB có thể thay phần xác thực?** Khi các mẫu phù hợp với giả định lấy mẫu độc lập, có đủ cây dùng bootstrap và mọi xử lý học được không làm lộ thông tin, OOB cho một ước lượng nội bộ mà không cần cắt riêng tập xác thực. Nếu thử rất nhiều cấu hình theo OOB, vẫn cần đánh giá độc lập. Với mẫu thời gian hoặc nhiều bản ghi của cùng người, việc một dòng vắng mặt chưa bảo đảm mọi thông tin liên quan đều vắng.

<details>
<summary>Nếu chỉ có một cây và ảnh B đã xuất hiện hai lần trong mẫu bốc, có thể lấy dự đoán từ cây đó để chấm OOB cho B không?</summary>

Không. Không còn cây nào hợp lệ cho B. Đây là lý do rừng rất ít cây có thể thiếu dự đoán OOB cho một số dòng.

</details>

Ôn lại [cách bốc có hoàn lại](bai_01_bootstrap.md) hoặc so [bốn mô hình kết hợp](bai_05_so_sanh_ensemble.md).
