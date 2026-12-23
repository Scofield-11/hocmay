# Bài 3.30 · Đánh giá Perceptron trên hai lớp

[Đề PDF trang 14 · trang in 13](../../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=14) · [Mở chương trình](bai_30_phan_lop_perceptron.py) · [Cách cài và mục lục](../README.md) · [Mô phỏng · Ma trận nhầm lẫn, precision và recall](../../index.html#/chuong/8/ly-thuyet/nham-lan/thu-nghiem)

Có 114 mẫu cần chấm. Máy đoán đúng 109 mẫu. Năm lần sai ấy gồm những kiểu nào? Và nếu chỉ đếm tổng số đúng, ta sẽ bỏ qua điều gì? Đề yêu cầu tự chọn bộ dữ liệu hai lớp rồi huấn luyện Perceptron và đọc đủ bốn thước đo.

Bảng Breast Cancer có sẵn 569 dòng. Mỗi dòng là 30 số mô tả một mẫu, chẳng hạn bán kính và kết cấu trung bình. Hai nhãn gốc là 0 (ác tính) và 1 (lành tính). Ta đổi mã để **lớp quan tâm là ác tính, mang số 1**. Đây là bài thực hành trên dữ liệu có nhãn, các con số chỉ mô tả lần kiểm tra này.

Từ thư mục `van_dap`, chạy lệnh sau trong PowerShell. Nếu mới dùng Python, xem [cách chuẩn bị](../README.md) trước.

```powershell
.\.venv\Scripts\python.exe -X utf8 .\chuong_3\bai_30_phan_lop_perceptron.py
```

## 1. Bắt đầu từ cách chấm

[![Hàng là nhãn thật, cột là dự đoán. 70 mẫu âm đúng, 2 báo nhầm, 3 bỏ sót, 39 dương đúng.](../hinh/phan_lop_perceptron.png)](../hinh/phan_lop_perceptron.png)

Đặt tay ở ô dưới bên phải. Đây là 39 mẫu dương được phát hiện đúng. Đi lên theo **cột** là xem tất cả lần máy báo dương. Đi sang trái theo **hàng** là xem tất cả mẫu dương thật. Hai hướng trả lời hai câu hỏi khác nhau.

**Dòng 1–6**

```python
from sklearn.datasets import load_breast_cancer
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix
from sklearn.model_selection import train_test_split
from sklearn.linear_model import Perceptron
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
```

`from` chỉ nơi lấy công cụ, `import` liệt kê những tên sẽ dùng. `load_breast_cancer` mở bảng. `metrics` chứa các hàm chấm và `confusion_matrix` để đếm từng kiểu đúng, sai. `train_test_split` tách dữ liệu. `Perceptron` ở đây do scikit-learn cung cấp. [Bài 3.29](bai_29_perceptron.md) tự viết thuật toán để thấy từng bước. Bản thư viện nhận trực tiếp nhãn 0 và 1. Hai công cụ cuối giúp ghép đổi thang đo và học thành một quy trình.

**Dòng 9–15**

```python
def danh_gia(y, du_doan):
    dung = accuracy_score(y, du_doan)
    chinh_xac = precision_score(y, du_doan, zero_division=0)
    tim_duoc = recall_score(y, du_doan)
    f1 = f1_score(y, du_doan)
    print(f"Accuracy={dung:.4f}  Precision={chinh_xac:.4f}  Recall={tim_duoc:.4f}  F1={f1:.4f}")
    return f1
```

`def` tạo hàm. Mỗi lần gọi, `y` nhận dãy nhãn thật, `du_doan` nhận câu trả lời theo cùng thứ tự. Hàm in bốn số nhưng chỉ trả F1 về vòng chọn. Dấu `:.4f` hiển thị bốn chữ số sau dấu thập phân.

| Câu hỏi | Tên và cách tính từ hình |
|---|---|
| Trong mọi mẫu, đúng bao nhiêu? | Accuracy (tỉ lệ đúng chung) = (70 + 39)/114 = 95,61% |
| Trong các lần báo dương, bao nhiêu lần đúng? | Precision (độ chính xác của dự đoán dương) = 39/(39 + 2) ≈ 95,12% |
| Trong các mẫu thật sự dương, tìm ra bao nhiêu? | Recall (độ bao phủ lớp dương) = 39/(39 + 3) ≈ 92,86% |
| Cân bằng hai tỉ lệ trên bằng cách nào? | F1 (trung bình điều hòa) = 78/(78 + 2 + 3) ≈ 93,98% |

Ký hiệu thường gặp là TP cho dương đúng, TN cho âm đúng, FP cho báo nhầm và FN cho bỏ sót. F1 = 2 × Precision × Recall / (Precision + Recall). Thay hai phân số vào rồi rút gọn được 2TP / (2TP + FP + FN). Ví dụ nếu chỉ báo dương một lần và trúng, Precision đạt 100% nhưng Recall chỉ bằng 1/42. Trung bình điều hòa kéo điểm về phía số nhỏ, giúp phát hiện sự mất cân đối này. Nếu máy không báo dương lần nào, Precision có mẫu số 0. `zero_division=0` yêu cầu ghi 0 cho trường hợp ấy.

## 2. Từ 569 dòng đến ba nhóm riêng

**Dòng 18–25**

```python
X, nhan = load_breast_cancer(return_X_y=True)
y = 1 - nhan
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, stratify=y, random_state=42
)
X_hoc, X_chon, y_hoc, y_chon = train_test_split(
    X_train, y_train, test_size=0.25, stratify=y_train, random_state=42
)
```

`return_X_y=True` trả hai thứ để gán lần lượt vào `X` và `nhan`. Phép `1 - nhan` tác động từng phần tử. Một đoạn [0,1,1] trở thành [1,0,0]. Giữ nguyên số liệu đầu vào. Máy học một trọng số cho mỗi cột, dùng chung cho mọi mẫu.

1. Giữ 20% để chấm cuối, làm tròn lên 114 dòng. Còn 455.
2. Lấy 25% của 455 làm tập chọn, làm tròn lên 114. Dùng 341 dòng để học thử. Hai tập 114 là hai nhóm khác nhau.
3. `stratify` yêu cầu giữ gần cùng tỉ lệ hai nhãn khi chia. Lần thứ hai chia 455 dòng nên phải dùng `y_train`. `random_state=42` giúp chạy lại cùng cách xáo.

## 3. Từ một quyết định đến nhiều lượt học

Perceptron tính một điểm bằng tổng các tích giữa đầu vào và trọng số, cộng thêm độ lệch. Dùng ví dụ thu nhỏ có hai số đã chuẩn hóa [2,1], trọng số [1,−1] và độ lệch −2. Điểm là 2 × 1 + 1 × (−1) − 2 = −1 nên máy nghiêng về lớp 0. Nếu đúng ra thuộc lớp 1, một bước sửa với tốc độ 1 cộng [2,1] vào trọng số và cộng 1 vào độ lệch. Ta được [3,0] và −1, điểm mới là 5. Lần sửa này cũng ảnh hưởng các hàng khác.

Khi đi hết các hàng học một lần, ta gọi đó là một lượt (epoch). Với dữ liệu hai lớp xen kẽ, đi thêm một lượt có thể làm một số hàng cũ bị đoán sai lại.

**Dòng 27–30**

```python
f1_cao_nhat = -1
for so_luot in [5, 15, 30]:
    may = Perceptron(max_iter=so_luot, tol=None, random_state=42)
    mo_hinh = make_pipeline(StandardScaler(), may)
```

- `[5, 15, 30]` là ba giới hạn thử. `tol=None` tắt điều kiện dừng theo mức cải thiện nhỏ để mỗi máy đi đủ số lượt. Trên 341 dòng, 5 lượt xét 1.705 mẫu kể cả lặp lại. Số lần sửa có thể thấp hơn.
- Các trọng số khởi đầu lại khi tạo máy ở từng lần thử. Máy thứ hai học 15 lượt từ đầu. Nếu nối tiếp máy cũ thì phép so sẽ khác.

`StandardScaler` trừ trung bình cột học và chia cho độ lệch chuẩn cột học. Một giá trị 12 với trung bình 10, độ lệch chuẩn 4 trở thành 0,5. `make_pipeline` giữ cùng phép biến đổi cho dữ liệu mới. Nếu bỏ bước này, cột có giá trị số lớn có thể chi phối việc học.

**Dòng 31–37**

```python
    mo_hinh.fit(X_hoc, y_hoc)
    print("Tập chọn", so_luot)
    f1 = danh_gia(y_chon, mo_hinh.predict(X_chon))
    if f1 > f1_cao_nhat:
        f1_cao_nhat = f1
        tot_nhat = mo_hinh
        da_chon = so_luot
```

`fit` học trên 341 mẫu. `predict(X_chon)` chỉ thấy số đo. Hàm `danh_gia` mới đem ghép với đáp án. F1 nằm từ 0 đến 1, nên mốc −1 bảo đảm giữ được lượt đầu. Khi F1 cao hơn, phải ghi lại cả số điểm, máy và cấu hình. Dấu `>` ưu tiên cấu hình gặp trước khi hòa.

**Dòng 39–43**

```python
tot_nhat.fit(X_train, y_train)
du_doan = tot_nhat.predict(X_test)
print("Tập kiểm tra", da_chon)
danh_gia(y_test, du_doan)
print(confusion_matrix(y_test, du_doan))
```

Máy được chọn học lại trên 455 dòng rồi dự đoán 114 mẫu để dành. `confusion_matrix` đặt các nhãn theo thứ tự 0 rồi 1, hàng là thật và cột là đoán. Từ đây có thể kiểm chứng từng phân số ở đầu bài.

## 4. Kết quả và cách trình bày

```text
Tập chọn 5
Accuracy=0.9474  Precision=0.8936  Recall=0.9767  F1=0.9333
Tập chọn 15
Accuracy=0.9649  Precision=0.9333  Recall=0.9767  F1=0.9545
Tập chọn 30
Accuracy=0.9561  Precision=0.9130  Recall=0.9767  F1=0.9438
Tập kiểm tra 15
Accuracy=0.9561  Precision=0.9512  Recall=0.9286  F1=0.9398
[[70  2]
 [ 3 39]]
```

15 lượt đạt F1 cao nhất trên tập chọn. 30 lượt có Recall bằng 15 lượt nhưng Precision giảm từ 0,9333 xuống 0,9130, vì vậy F1 giảm. Điểm 0,9398 cuối cùng đến từ tập kiểm tra riêng. Không chọn lại số lượt theo điểm này.

**Nếu được hỏi vì sao chọn F1**, hãy nói tiêu chí đã đặt trước là quan tâm đồng thời đến cả báo nhầm và bỏ sót. Khi mục tiêu thay đổi, có thể ưu tiên Recall hoặc Precision và đặt ngưỡng trên tập chọn. Cả bốn con số không nhất thiết cùng đạt cực đại.

<details>
<summary>Nếu máy luôn trả 0 cho cả 114 dòng, nó còn đúng được bao nhiêu? </summary>

Đúng 72 mẫu âm, Accuracy = 72/114 ≈ 63,16%. Không tìm ra mẫu dương nào nên Recall và F1 bằng 0. Precision được quy ước 0 theo tham số đã đặt.

</details>

Đổi cách học nhưng giữ nguyên dữ liệu ở [bài 4.28](../chuong_4/bai_28_mang_no_ron_phan_lop.md).
