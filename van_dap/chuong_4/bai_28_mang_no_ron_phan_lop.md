# Bài 4.28 · Phân lớp bằng mạng nơ-ron

[Đề PDF trang 20 · trang in 19](../../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=20) · [Mở chương trình](bai_28_mang_no_ron_phan_lop.py) · [Cách cài và mục lục](../README.md) · [Mô phỏng · F1 khi phải cân bằng precision và recall](../../index.html#/chuong/8/ly-thuyet/f1/thu-nghiem)

Có một máy báo dương 39 lần và cả 39 lần đều đúng. Có thể nó vẫn bỏ sót ba mẫu dương thật không? Bài này sẽ cho thấy cả hai điều cùng xảy ra. Ta học một mạng nơ-ron nhân tạo (Artificial Neural Network, ANN) để dự đoán một trong hai nhãn.

Bảng Breast Cancer có sẵn 569 dòng. Mỗi dòng là 30 số mô tả một mẫu, chẳng hạn bán kính và kết cấu trung bình. Hai nhãn gốc là 0 (ác tính) và 1 (lành tính). Ta đổi mã để **lớp quan tâm là ác tính, mang số 1**. Đây là bài thực hành trên dữ liệu có nhãn, các con số chỉ mô tả lần kiểm tra này.

Từ thư mục `van_dap`, chạy lệnh sau trong PowerShell. Nếu mới dùng Python, xem [cách chuẩn bị](../README.md) trước.

```powershell
.\.venv\Scripts\python.exe -X utf8 .\chuong_4\bai_28_mang_no_ron_phan_lop.py
```

## 1. Bắt đầu từ cách chấm

[![Hàng là nhãn thật, cột là dự đoán. 72 mẫu âm đúng, 0 báo nhầm, 3 bỏ sót, 39 dương đúng.](../hinh/mang_no_ron_phan_lop.png)](../hinh/mang_no_ron_phan_lop.png)

Đặt tay ở ô dưới bên phải. Đây là 39 mẫu dương được phát hiện đúng. Đi lên theo **cột** là xem tất cả lần máy báo dương. Đi sang trái theo **hàng** là xem tất cả mẫu dương thật. Hai hướng trả lời hai câu hỏi khác nhau.

**Dòng 1–6**

```python
from sklearn.datasets import load_breast_cancer
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
```

`from` chỉ nơi lấy công cụ, `import` liệt kê những tên sẽ dùng. `load_breast_cancer` mở bảng. `metrics` chứa các hàm chấm và `confusion_matrix` để đếm từng kiểu đúng, sai. `train_test_split` tách dữ liệu. `MLPClassifier` tạo mạng nhiều tầng dùng để phân lớp. MLP viết đầy đủ là Multilayer Perceptron. Hai công cụ cuối giúp ghép đổi thang đo và học thành một quy trình.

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
| Trong mọi mẫu, đúng bao nhiêu? | Accuracy (tỉ lệ đúng chung) = (72 + 39)/114 = 97,37% |
| Trong các lần báo dương, bao nhiêu lần đúng? | Precision (độ chính xác của dự đoán dương) = 39/(39 + 0) = 100% |
| Trong các mẫu thật sự dương, tìm ra bao nhiêu? | Recall (độ bao phủ lớp dương) = 39/(39 + 3) ≈ 92,86% |
| Cân bằng hai tỉ lệ trên bằng cách nào? | F1 (trung bình điều hòa) = 78/(78 + 0 + 3) ≈ 96,30% |

Ký hiệu thường gặp là TP cho dương đúng, TN cho âm đúng, FP cho báo nhầm và FN cho bỏ sót. F1 = 2 × Precision × Recall / (Precision + Recall). Thay hai phân số vào rồi rút gọn được 2TP / (2TP + FP + FN). Vì vậy 0 báo nhầm chỉ bảo đảm Precision hoàn hảo khi có báo dương. Ba lần bỏ sót vẫn kéo F1 xuống. Nếu máy không báo dương lần nào, Precision có mẫu số 0. `zero_division=0` yêu cầu ghi 0 cho trường hợp ấy.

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

`return_X_y=True` trả hai thứ để gán lần lượt vào `X` và `nhan`. Phép `1 - nhan` tác động từng phần tử. Một đoạn [0,1,1] trở thành [1,0,0]. Giữ nguyên số liệu đầu vào. Trong mỗi dòng, 30 số sẽ đi vào 30 vị trí đầu của mạng.

1. Giữ 20% để chấm cuối, làm tròn lên 114 dòng. Còn 455.
2. Lấy 25% của 455 làm tập chọn, làm tròn lên 114. Dùng 341 dòng để học thử. Hai tập 114 là hai nhóm khác nhau.
3. `stratify` yêu cầu giữ gần cùng tỉ lệ hai nhãn khi chia. Lần thứ hai chia 455 dòng nên phải dùng `y_train`. `random_state=42` giúp chạy lại cùng cách xáo.

## 3. Nhìn vào bên trong mạng và chọn số nơ-ron

Hình dung mỗi nơ-ron như một phép tính. Nó nhân từng đầu vào với trọng số tương ứng, cộng lại rồi cộng độ lệch b. Ở tầng ẩn, hàm kích hoạt ReLU mặc định giữ số dương và đưa số âm về 0. Ví dụ với hai đầu vào 2 và 1, hai trọng số 0,5 và −2, b = 0,3 thì tổng bằng −0,7, đầu ra bằng 0. Đổi số đầu từ 2 lên 4 thì tổng thành 0,3, đầu ra bằng 0,3. Những phép bật hoặc tắt khác nhau cho phép đường phân chia uốn theo dữ liệu.

Ở đầu ra nhị phân, hàm sigmoid đổi tổng thành một số trong khoảng 0 đến 1. Nếu tổng là 1 thì 1/(1 + exp(−1)) ≈ 0,731. Với ngưỡng mặc định, mẫu này nhận nhãn 1. `predict` trả nhãn, còn `predict_proba` cho xem xác suất.

**Dòng 27–31**

```python
f1_cao_nhat = -1
for tang in [(4,), (8,), (8, 4)]:
    mang = MLPClassifier(hidden_layer_sizes=tang, solver="lbfgs", alpha=1,
                         max_iter=1000, random_state=42)
    mo_hinh = make_pipeline(StandardScaler(), mang)
```

- `(4,)` là một tầng ẩn bốn nơ-ron. Dấu phẩy tạo một bộ có một phần tử. `(8, 4)` là hai tầng liên tiếp. Cả ba cách có cùng đầu vào và đầu ra. Với `(8,)` có 30 × 8 + 8 = 248 tham số tầng đầu và 8 × 1 + 1 = 9 ở đầu ra, tổng 257.
- `lbfgs` là cách tối ưu dùng độ dốc của lỗi và thông tin các bước trước để chọn bước sửa. Mạng học để giảm mất mát logarit có phạt trọng số. `alpha=1` đặt mức phạt, `max_iter=1000` là giới hạn lặp. Máy có thể dừng sớm khi đủ gần nghiệm. F1 dùng để so mạng sau khi học.

`StandardScaler` trừ trung bình cột học và chia cho độ lệch chuẩn cột học. Một giá trị 12 với trung bình 10, độ lệch chuẩn 4 trở thành 0,5. `make_pipeline` giữ cùng phép biến đổi cho dữ liệu mới. Nếu bỏ bước này, cột có giá trị số lớn có thể chi phối việc học.

**Dòng 32–38**

```python
    mo_hinh.fit(X_hoc, y_hoc)
    print("Tập chọn", tang)
    f1 = danh_gia(y_chon, mo_hinh.predict(X_chon))
    if f1 > f1_cao_nhat:
        f1_cao_nhat = f1
        tot_nhat = mo_hinh
        da_chon = tang
```

`fit` học trên 341 mẫu. `predict(X_chon)` chỉ thấy số đo. Hàm `danh_gia` mới đem ghép với đáp án. F1 nằm từ 0 đến 1, nên mốc −1 bảo đảm giữ được lượt đầu. Khi F1 cao hơn, phải ghi lại cả số điểm, máy và cấu hình. Dấu `>` ưu tiên cấu hình gặp trước khi hòa.

**Dòng 40–44**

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
Tập chọn (4,)
Accuracy=0.9649  Precision=0.9535  Recall=0.9535  F1=0.9535
Tập chọn (8,)
Accuracy=0.9825  Precision=0.9767  Recall=0.9767  F1=0.9767
Tập chọn (8, 4)
Accuracy=0.9825  Precision=0.9767  Recall=0.9767  F1=0.9767
Tập kiểm tra (8,)
Accuracy=0.9737  Precision=1.0000  Recall=0.9286  F1=0.9630
[[72  0]
 [ 3 39]]
```

Hai mạng (8,) và (8,4) bằng điểm F1 trên tập chọn. Vòng lặp giữ (8,) vì xuất hiện trước. Trên tập kiểm tra mạng này đúng 111/114. So với [Perceptron cùng phép chia](../chuong_3/bai_30_phan_lop_perceptron.md), hai lần báo nhầm giảm xuống 0, số bỏ sót vẫn là 3. Chưa đủ cơ sở khẳng định mọi mạng nhiều tầng đều hơn Perceptron.

**Nếu được hỏi vì sao chọn F1**, hãy nói tiêu chí đã đặt trước là quan tâm đồng thời đến cả báo nhầm và bỏ sót. Khi mục tiêu thay đổi, có thể ưu tiên Recall hoặc Precision và đặt ngưỡng trên tập chọn. Cả bốn con số không nhất thiết cùng đạt cực đại.

<details>
<summary>Nếu phát hiện thêm hai mẫu đang bị bỏ sót và tạo một báo nhầm, hai tỉ lệ thay đổi thế nào? </summary>

TP lên 41, FN còn 1, FP thành 1, TN còn 71. Precision = 41/42 và Recall = 41/42. Hai mẫu số bằng nhau tình cờ, vì một bên đếm câu trả lời dương và bên kia đếm nhãn dương thật.

</details>

Xem [bài 4.26](bai_26_mang_no_ron_tu_viet.md) để tự tính đường truyền xuôi và các bước sửa trọng số.
