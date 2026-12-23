# Bài 5.25 · Đọc CSV và cắt tỉa hai cây khách hàng

[Đề PDF trang 25 · trang in 24](../../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=25) · [Mở chương trình](bai_25_cay_khach_hang.py) · [Cách cài và mục lục](../README.md) · [Mô phỏng · Dừng, dự đoán và kiểm soát độ sâu](../../index.html#/chuong/4/ly-thuyet/dung-cay/thu-nghiem)

Khách đã xem sản phẩm 4 lần. Cửa hàng muốn trả lời hai câu riêng. Khách có mua không? Nếu tính cả người không mua thì chi tiêu dự kiến là bao nhiêu? Cùng 16 khách, một cây trả loại 0 hoặc 1, cây kia trả một số tiền.

Từ thư mục `van_dap`, chạy lệnh sau trong PowerShell. Nếu mới dùng Python, xem [cách chuẩn bị](../README.md) trước.

```powershell
.\.venv\Scripts\python.exe -X utf8 .\chuong_5\bai_25_cay_khach_hang.py
```

## 1. Đọc CSV như đọc bảng tính

Mở [khach_hang.csv](khach_hang.csv). Đây là bảng giả lập tự tạo cho đề. CSV (Comma-Separated Values) lưu mỗi hàng trên một dòng, dùng dấu phẩy tách ô. Hàng đầu ghi tên cột. Hai dòng đầu có thể đọc như sau.

| Tuổi (năm) | Thu nhập (triệu đồng/tháng) | Lần xem | Mua (1 là có) | Chi tiêu (nghìn đồng) |
|---:|---:|---:|---:|---:|
| 19 | 7 | 1 | 0 | 0 |
| 21 | 9 | 5 | 1 | 350 |

**Dòng 1–13**

```python
from pathlib import Path
import numpy as np
import matplotlib.pyplot as plt
from sklearn.tree import DecisionTreeClassifier, DecisionTreeRegressor, plot_tree

thu_muc = Path(__file__).parent
bang = np.loadtxt(thu_muc / "khach_hang.csv", delimiter=",", skiprows=1)
X = bang[:, :3]
mua = bang[:, 3]
chi_tieu = bang[:, 4]
ten_cot = ["Tuổi", "Thu nhập", "Số lần xem"]
noi_luu = thu_muc / "ket_qua"
noi_luu.mkdir(exist_ok=True)
```

`Path(__file__).parent` tìm thư mục chứa chính tệp Python. Dấu `/` khi dùng với Path nối tên thư mục và tệp. Vì thế chạy từ thư mục khác vẫn tìm đúng CSV. `np.loadtxt` đọc bảng số. `delimiter=","` chỉ dấu ngăn ô và `skiprows=1` bỏ tên cột. Nếu thay số 1 bằng chữ Có trong CSV, hàm đọc số sẽ báo lỗi.

Bảng có 16 hàng × 5 cột. Cú pháp `bang[hàng, cột]` đếm từ 0. Dấu `:` bên trái lấy mọi hàng. `:3` bên phải lấy cột 0, 1, 2 và dừng trước 3. Vậy `X` chứa đúng những gì biết trước khi mua. `mua` lấy cột thứ tư và `chi_tieu` lấy cột thứ năm. Nếu đưa chi tiêu vào X để đoán mua, chỉ cần nhìn số tiền đã biết đáp án. Đó là rò rỉ dữ liệu.

`ten_cot` đặt nhãn theo thứ tự X. `mkdir(exist_ok=True)` tạo thư mục `ket_qua`, cho phép chạy lại khi thư mục đã có. Bốn ảnh cùng tên sẽ được cập nhật trong lần chạy tiếp.

## 2. Học hai cây với hai mức giới hạn

**Dòng 15–19**

```python
for toi_thieu in [1, 4]:
    phan_lop = DecisionTreeClassifier(min_samples_leaf=toi_thieu, random_state=42)
    hoi_quy = DecisionTreeRegressor(min_samples_leaf=toi_thieu, random_state=42)
    phan_lop.fit(X, mua)
    hoi_quy.fit(X, chi_tieu)
```

Vòng ngoài chạy hai lượt. `min_samples_leaf` là số mẫu nhỏ nhất được phép nằm trong **mỗi** lá. Nếu một nút có 9 người, chia thành 5 và 4 hợp lệ khi mức tối thiểu là 4. Chia thành 8 và 1 thì bị loại dù tổng vẫn là 9. Một nút chỉ có 7 người không thể chia tiếp ở mức 4. Đây là cắt tỉa trước khi mọc nhánh (pre-pruning).

`DecisionTreeClassifier` chọn phép chia giảm độ lẫn nhãn Gini. `DecisionTreeRegressor` dùng mức giảm lỗi bình phương. Hai lệnh `fit` dùng chung 3 cột đầu vào nhưng mỗi lệnh nhận một dãy đích. Cố định hạt 42 để có thể kiểm tra lại khi nhiều ngưỡng cùng tốt.

**Dòng 21–24**

```python
    for ten, cay in [("phan_lop", phan_lop), ("hoi_quy", hoi_quy)]:
        print(ten, "Tối thiểu mỗi lá", toi_thieu, "Số lá", cay.get_n_leaves())
        for cot, diem in zip(ten_cot, cay.feature_importances_):
            print(cot, round(diem, 3))
```

Vòng trong lần lượt lấy cặp tên tệp và cây vừa học. `get_n_leaves` đếm lá. `feature_importances_` chứa một điểm mỗi cột sau khi học. `zip` ghép đúng tuổi với điểm đầu, thu nhập với điểm thứ hai, lần xem với điểm thứ ba. `round(..., 3)` làm tròn khi in.

Cách hiểu điểm quan trọng là cộng phần giảm độ lẫn hoặc lỗi nhờ từng cột, có tính số mẫu đi qua nút, rồi chia cho tổng mức giảm. Ví dụ nếu một cột đóng góp 3 đơn vị trên tổng 4 thì điểm bằng 0,75. Điểm này phụ thuộc cây và bảng, không chứng minh xem thêm sản phẩm sẽ khiến khách mua.

**Dòng 25–30**

```python
        plt.figure(figsize=(14, 8))
        plot_tree(cay, feature_names=ten_cot, filled=True, rounded=True, fontsize=8)
        tep = noi_luu / f"{ten}_{toi_thieu}.png"
        plt.savefig(tep, dpi=150, bbox_inches="tight")
        plt.close()
        print("Đã lưu", tep.name)
```

`figure` tạo khung vẽ riêng, `plot_tree` ghi câu hỏi và số liệu ở mỗi nút, `filled` tô màu, `rounded` bo góc. Chuỗi `f` ghép tên cây với mức tối thiểu để không ghi đè giữa bốn trường hợp. `dpi=150` đặt mật độ điểm ảnh, `bbox_inches="tight"` cắt khoảng trắng dư. `close` đóng hình vừa lưu. Bài này ghi ảnh trực tiếp vào `chuong_5/ket_qua`, không cần chờ cửa sổ bật lên.

## 3. Kiểm chứng từ bốn tệp đầu ra

```text
phan_lop Tối thiểu mỗi lá 1 Số lá 5
Tuổi 0.169
Thu nhập 0.085
Số lần xem 0.746
Đã lưu phan_lop_1.png
hoi_quy Tối thiểu mỗi lá 1 Số lá 12
Tuổi 0.066
Thu nhập 0.248
Số lần xem 0.686
Đã lưu hoi_quy_1.png
phan_lop Tối thiểu mỗi lá 4 Số lá 3
Tuổi 0.0
Thu nhập 0.0
Số lần xem 1.0
Đã lưu phan_lop_4.png
hoi_quy Tối thiểu mỗi lá 4 Số lá 3
Tuổi 0.0
Thu nhập 0.0
Số lần xem 1.0
Đã lưu hoi_quy_4.png
```

| Ảnh trong `ket_qua` | Điều nên nhìn |
|---|---|
| `phan_lop_1.png` | 5 lá, có lá chỉ gồm 1 người |
| `phan_lop_4.png` | 3 lá, nhóm giữa có hai nhãn hòa |
| `hoi_quy_1.png` | 12 lá, nhiều nhóm nhỏ có sai số học bằng 0 |
| `hoi_quy_4.png` | 3 lá, mỗi lá lấy trung bình của ít nhất 4 người |

[![Cây hồi quy khi mỗi lá cần ít nhất 4 người. Xem tối đa 2 lần nhận 0, xem 3 hoặc 4 lần nhận 440, còn lại nhận khoảng 1.245,71 nghìn đồng.](../hinh/cay_khach_hang.png)](../hinh/cay_khach_hang.png)

Theo đường của khách xem 4 lần. 4 ≤ 4,5 nên rẽ trái. 4 ≤ 2,5 sai nên rẽ phải. Trong CSV có bốn khách xem 3 hoặc 4 lần, chi tiêu là 0, 840, 920 và 0. Lá hồi quy trả (0 + 840 + 920 + 0)/4 = 440 nghìn đồng. `squared_error` ở lá là (440² + 400² + 480² + 440²)/4 = 194.400 theo đơn vị nghìn đồng bình phương.

Lá phân loại tương ứng có [2,2]. Khi hòa, thư viện lấy nhãn đứng trước là 0. Dự đoán 0 và chi tiêu trung bình 440 vẫn nhất quán với hai câu hỏi ban đầu. Cả hai cây mức 4 chỉ dùng số lần xem nên cột này có điểm 1. Với mức 1 cây còn dùng cả tuổi và thu nhập.

**Vấn đáp. Lá ít hơn có chứng minh dự báo tốt hơn không?** Chỉ thấy cây đơn giản hơn. Bài có 16 khách để minh họa cách dựng và đọc cây. Muốn kết luận về khách mới, cần đánh giá trên dữ liệu khác.

<details>
<summary>Tự thử. Đặt mức tối thiểu thành 9 trên bảng 16 người thì có thể chia ở gốc không?</summary>

Không. Hai nhánh cần tối thiểu 18 người. Cây chỉ có một lá. Cây phân lớp trả 1 vì có 9 người mua, cây hồi quy trả 655 nghìn đồng. Không có lần chia nào nên các độ quan trọng đều 0.

</details>

Xem lại [bài 5.23](bai_23_cart_iris.md) để so cách giới hạn chiều sâu.
