# Chương 8 · Bài 5 · So sánh bốn phương pháp học kết hợp

[Đề PDF trang 38 · trang in 37](../../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=38) · [Mở chương trình](bai_05_so_sanh_ensemble.py) · [Cách cài và mục lục](../README.md) · [Mô phỏng · Bagging, boosting và stacking](../../index.html#/chuong/7/ly-thuyet/ket-hop/thu-nghiem)

Nếu bốn đội cùng dùng 100 cây để đoán nhãn 200 mẫu, đội nào đúng nhiều nhất và đội nào học nhanh nhất? Ta phải cho cả bốn đội cùng dữ liệu, cùng đề thi và đặt đồng hồ ở cùng vị trí trong chương trình.

Từ thư mục `van_dap`, chạy lệnh sau trong PowerShell. Nếu mới dùng Python, xem [cách chuẩn bị](../README.md) trước.

```powershell
.\.venv\Scripts\python.exe -X utf8 .\chuong_8\bai_05_so_sanh_ensemble.py
```

## 1. Dựng một phép so sánh công bằng

**Dòng 1–12**

```python
from time import perf_counter
from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import BaggingClassifier, RandomForestClassifier
from sklearn.ensemble import AdaBoostClassifier, GradientBoostingClassifier

X, y = make_classification(n_samples=1000, n_features=20, n_informative=5,
                           n_redundant=0, random_state=42)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, stratify=y, random_state=42
)
```

`perf_counter` thuộc thư viện `time`, dùng để đo thời gian trôi qua. Lấy mốc sau trừ mốc trước được số giây. `make_classification` tạo một bài phân loại giả lập. `train_test_split` tách phần học và kiểm tra. `DecisionTreeClassifier` tạo cây phân loại, bốn tên cuối là bốn cách kết hợp mô hình (ensemble learning).

- `n_samples=1000` tạo 1.000 hàng. `n_features=20` cho mỗi hàng 20 số. `n_informative=5` dùng 5 đặc trưng trực tiếp mang thông tin để sinh lớp. `n_redundant=0` tránh tạo thêm các tổ hợp tuyến tính dư thừa. 15 cột còn lại là nhiễu. Thứ tự cột được xáo nên không được tự lấy năm cột đầu.
- `X` có kích thước 1.000 × 20, `y` là 1.000 nhãn với hai lớp 0 và 1. `random_state=42` giúp tạo lại dữ liệu và lần chia.
- `test_size=0.2` giữ 200 dòng kiểm tra, 800 dòng học. `stratify=y` duy trì gần đúng tỉ lệ hai nhãn. Lệnh chia đứng bên ngoài vòng lặp nên bốn máy gặp đúng cùng 200 câu hỏi.

## 2. Cùng 100 cây, bốn cách phối hợp

**Dòng 14–21**

```python
cay = DecisionTreeClassifier()
cay_nong = DecisionTreeClassifier(max_depth=1)
cac_may = {
    "Bagging": BaggingClassifier(estimator=cay, n_estimators=100, random_state=42),
    "Random Forest": RandomForestClassifier(n_estimators=100, random_state=42),
    "AdaBoost": AdaBoostClassifier(estimator=cay_nong, n_estimators=100, random_state=42),
    "Gradient Boosting": GradientBoostingClassifier(n_estimators=100, random_state=42)
}
```

`cay` không đặt trần độ sâu. `cay_nong` có `max_depth=1`, tức tối đa một câu hỏi ở gốc, hai lá trả lời. `cac_may` là từ điển, mỗi tên gắn với một máy. `estimator` chỉ kiểu mô hình con. `n_estimators=100` đặt số cây hoặc số giai đoạn. Bài toán hai lớp này dùng một cây mỗi giai đoạn Gradient Boosting.

| Phương pháp | Cây sau nhìn thấy gì? | Ưu điểm và giới hạn cần nhớ |
|---|---|---|
| Bagging | Một mẫu bốc có hoàn lại từ 800 hàng. Các cây học độc lập, cùng được xét toàn bộ cột tại mỗi nút theo cấu hình này | Kết hợp làm bớt dao động của cây sâu. Nếu các cây thường sai giống nhau, lợi ích giảm |
| Random Forest | Cũng bốc lại hàng, thêm bước xét một nhóm cột ngẫu nhiên khi chia nút | Giảm sự giống nhau giữa cây, có thể tiết kiệm số cột phải xét. Một nút có thể bỏ lỡ cột quan trọng |
| AdaBoost | Tăng ưu tiên cho mẫu bị các cây trước đoán sai, kết hợp các cây nông theo sức bỏ phiếu | Có thể cải thiện nhiều quy tắc yếu. Dễ dành nhiều chú ý cho nhãn nhiễu, cây một nút khó nắm tổ hợp phức tạp |
| Gradient Boosting | Cây tiếp theo học hướng làm giảm hàm mất mát hiện tại, kết quả được cộng từng bước | Nắm được quan hệ phi tuyến và tương tác. Các bước phụ thuộc nhau, cần cân nhắc tốc độ học và số bước |

Ví dụ minh họa cách sửa của Gradient Boosting nhị phân. Nếu nhãn thật 1, xác suất hiện thời 0,2, tín hiệu giảm lỗi logarit là 1 − 0,2 = 0,8. Cũng nhãn 1 nhưng xác suất 0,95 thì tín hiệu chỉ 0,05. Cây mới cố học hướng điều chỉnh điểm số. Với AdaBoost, thay đổi quan trọng nằm ở trọng số của các mẫu cho lượt học tiếp.

## 3. Bấm giờ đúng thao tác

**Dòng 23–28**

```python
for ten, may in cac_may.items():
    bat_dau = perf_counter()
    may.fit(X_train, y_train)
    so_giay = perf_counter() - bat_dau
    dung = may.score(X_test, y_test)
    print(f"{ten}  Accuracy={dung:.3f}  Thời gian học={so_giay:.3f} giây")
```

`.items()` lần lượt trả tên và đối tượng cần học. Mỗi lần qua vòng lặp ghi mốc bắt đầu ngay trước `fit`. Ngay sau khi `fit` hoàn tất, lấy mốc thứ hai trừ mốc đầu. Ví dụ từ 12,300 đến 12,447 là 0,147 giây. Sau đó `score` mới đo Accuracy trên tập test, bằng số đúng chia 200. Cách đặt này loại phần tạo dữ liệu, khởi tạo đối tượng ngoài vòng lặp, dự đoán kiểm tra và in kết quả khỏi thời gian học. `:.3f` giữ ba chữ số khi hiển thị.

## 4. Báo cáo ngắn từ lần chạy mẫu

```text
Bagging  Accuracy=0.925  Thời gian học=0.386 giây
Random Forest  Accuracy=0.920  Thời gian học=0.147 giây
AdaBoost  Accuracy=0.855  Thời gian học=0.184 giây
Gradient Boosting  Accuracy=0.910  Thời gian học=0.263 giây
```

[![Số đúng trên 200 mẫu và số giây học của bốn phương pháp. Bagging đúng nhiều nhất, Random Forest học nhanh nhất trong lần đo.](../hinh/so_sanh_ensemble.png)](../hinh/so_sanh_ensemble.png)

| Máy | Số đúng | Số sai | Thời gian học mẫu |
|---|---:|---:|---:|
| Bagging | 185 | 15 | 0,386 giây |
| Random Forest | 184 | 16 | 0,147 giây |
| AdaBoost | 171 | 29 | 0,184 giây |
| Gradient Boosting | 182 | 18 | 0,263 giây |

Trong lần chạy này, Bagging đạt 92,5%, cao nhất. Random Forest đạt 92% và học nhanh nhất, chỉ kém **một mẫu**. Gradient Boosting đúng 182 mẫu. AdaBoost với cây chỉ một nút chia đúng ít nhất, 171 mẫu. Với 20 cột, Random Forest mặc định thử khoảng √20, lấy phần nguyên là 4 cột tại một nút, có thể góp phần giảm thời gian tìm phép chia. Thời gian còn phụ thuộc số nút, cách cài đặt, máy và tải nền. Không thể kết luận nguyên nhân chỉ từ một đồng hồ.

Nếu chỉ ưu tiên số đúng của lần đo này, Bagging đứng đầu. Nếu cần rút ngắn huấn luyện và chấp nhận chênh một dự đoán, Random Forest là ứng viên đáng thử. Một lần chia chưa đủ phân biệt ổn định hai phương pháp. Muốn báo cáo chắc hơn, lặp với nhiều hạt chia, giữ cùng tập cho bốn máy ở mỗi lượt, tính trung bình điểm và trung vị thời gian. Khi chọn mô hình để sử dụng, dành một tập độc lập cho lần chấm cuối.

**Vấn đáp. Đều đặt 100 cây thì chi phí có giống nhau?** Một cây một câu hỏi và một cây sâu có số nút khác nhau. Bagging và rừng có thể học cây độc lập, các phương pháp boosting phải tính kết quả giai đoạn trước. Cấu hình ở đây giữ mặc định về xử lý song song.

<details>
<summary>Nếu đổi thêm một dự đoán của Random Forest từ sai thành đúng, điểm tăng bao nhiêu?</summary>

Mỗi mẫu tương ứng 1/200 = 0,005, hay 0,5 điểm phần trăm. Khi đúng 185 mẫu, điểm thành 92,5% ngang Bagging. Đổi một dự đoán sau khi huấn luyện không thay đổi số giây đã đo.

</details>

Ôn cơ chế [mẫu ngoài túi của rừng](bai_03_random_forest_oob.md) và [cập nhật trọng số trong AdaBoost](bai_04_adaboost_tu_viet.md).
