# Bài 4.27 · Dự đoán một con số bằng mạng nơ-ron

[Đề PDF trang 19 · trang in 18](../../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=19) · [Mở chương trình](bai_27_mang_no_ron_hoi_quy.py) · [Cách cài và mục lục](../README.md) · [Mô phỏng · Đọc dấu hiệu thiếu khớp và quá khớp](../../index.html#/chuong/2/ly-thuyet/khop/thu-nghiem)

Nếu mạng có tám nơ-ron cho sai số tuyệt đối thấp hơn nhưng đôi khi đoán lệch rất xa, ta nên chọn mạng nào? Bài này cho một trường hợp hai thước đo xếp hạng khác nhau. Ta thống nhất trước rằng các lần sai lớn cần bị tính nặng hơn, nên **chọn theo RMSE** rồi báo cáo R², NSE, MAE và RMSE.

Dùng chính 442 hàng của bộ Diabetes như [bài 2.25](../chuong_2/bai_25_hoi_quy_tuyen_tinh.md). Mỗi hàng có 10 số ban đầu và một điểm số cần dự đoán sau một năm. Đây là hồi quy (regression), tức trả về số. Mạng có thể trả 149,38 dù các điểm gốc là số nguyên.

Từ thư mục `van_dap`, chạy lệnh sau trong PowerShell. Nếu mới dùng Python, xem [cách chuẩn bị](../README.md) trước.

```powershell
.\.venv\Scripts\python.exe -X utf8 .\chuong_4\bai_27_mang_no_ron_hoi_quy.py
```

## 1. Dự đoán được tạo ra ở đâu?

[![Mười số đi vào tầng ẩn bốn nơ-ron, gộp thành một dự đoán và đổi về thang điểm gốc.](../hinh/mang_no_ron_hoi_quy.png)](../hinh/mang_no_ron_hoi_quy.png)

Đọc từ trái sang phải. Nơ-ron nhân mỗi số với trọng số tương ứng, cộng lại và cộng độ lệch. Tầng ẩn đưa tổng qua hàm cong tanh. Đầu ra hồi quy cộng có trọng số các giá trị ẩn và độ lệch cuối. Vì vậy kết quả có thể ra ngoài khoảng −1 đến 1 dù các nơ-ron ẩn bị giới hạn trong khoảng đó.

**Dòng 1–8**

```python
import numpy as np
from sklearn.compose import TransformedTargetRegressor
from sklearn.neural_network import MLPRegressor
from sklearn.datasets import load_diabetes
from sklearn.metrics import r2_score, mean_absolute_error, root_mean_squared_error
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
```

`np` là tên ngắn của NumPy để tính cả dãy. `MLPRegressor` là mạng truyền thẳng nhiều tầng (Multilayer Perceptron, MLP) dùng cho hồi quy. `TransformedTargetRegressor` bọc quanh mạng, đổi thang điểm cần học rồi đổi ngược khi trả kết quả. Các tên còn lại phụ trách đọc bảng, tính lỗi, chia dữ liệu, ghép thao tác và chuẩn hóa.

## 2. Cùng một cặp dãy được chấm bốn cách

**Dòng 11–17**

```python
def danh_gia(y, du_doan):
    r2 = r2_score(y, du_doan)
    nse = 1 - np.sum((y - du_doan) ** 2) / np.sum((y - y.mean()) ** 2)
    mae = mean_absolute_error(y, du_doan)
    rmse = root_mean_squared_error(y, du_doan)
    print(f"R²={r2:.4f}  NSE={nse:.4f}  MAE={mae:.2f}  RMSE={rmse:.2f}")
    return rmse
```

Hàm `danh_gia` nhận giá trị thật và số đoán theo cùng thứ tự. `**2` là bình phương từng số, `sum` cộng, `mean` lấy trung bình. `print` trình bày kết quả, `return` chuyển RMSE về vòng chọn. Dấu `:.2f` làm tròn phần nhìn thấy.

Tự đặt hai hàng có điểm thật [100, 200], đoán [110, 170]. Sai lệch thật trừ đoán là −10 và 30. Nếu chỉ cộng rồi chia hai sẽ được 10 vì hai dấu bù trừ. Ta có các cách đo sau.

| Chỉ số | Cách tính | Giá trị |
|---|---|---|
| MAE, sai số tuyệt đối trung bình | (10 + 30)/2 | 20 điểm |
| RMSE, căn trung bình bình phương lỗi | √((100 + 900)/2) | 22,36 điểm |
| R², hệ số xác định | Mốc trung bình là 150. Tổng bình phương quanh mốc là 2 × 50² = 5.000. Lấy 1 − 1.000/5.000 | 0,8 |
| NSE, hiệu suất Nash–Sutcliffe | Cùng phép chia trên, tính trực tiếp bằng NumPy | 0,8 |

Hai điểm cuối cùng trùng theo cách tính một đầu ra cùng trọng số trên tập có biến thiên. Không tự đổi NSE thành MSE. Nếu toàn bộ nhãn thật giống nhau thì mẫu số NSE bằng 0. Nếu dự đoán còn tệ hơn mốc trung bình thì NSE âm. MAE và RMSE càng nhỏ càng tốt, R² và NSE càng lớn càng tốt.

## 3. Tách dữ liệu trước khi đổi thang đo

**Dòng 20–22**

```python
X, y = load_diabetes(return_X_y=True, scaled=False)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
X_hoc, X_chon, y_hoc, y_chon = train_test_split(X_train, y_train, test_size=0.25, random_state=42)
```

`scaled=False` lấy đầu vào gốc. `return_X_y=True` tách thành bảng X và dãy y. Lần chia 20% giữ lại 89 hàng kiểm tra, còn 353. Lần chia 25% trên phần đó giữ 89 hàng chọn vì 353 × 0,25 = 88,25 làm tròn lên. Còn 264 hàng dùng để học thử. Cùng `random_state=42` với 2.25 giúp hai bài được kiểm tra trên đúng các hàng như nhau.

**Dòng 24–30**

```python
cac_tang = [(4,), (8,), (8, 4)]
loi_nho_nhat = np.inf
for tang in cac_tang:
    mang = MLPRegressor(hidden_layer_sizes=tang, activation="tanh", solver="lbfgs",
                        alpha=5, max_iter=2000, random_state=42)
    hoi_quy = TransformedTargetRegressor(regressor=mang, transformer=StandardScaler())
    mo_hinh = make_pipeline(StandardScaler(), hoi_quy)
```

Mỗi vòng lấy một bộ số `tang` từ danh sách. Một dấu phẩy trong `(4,)` giúp Python hiểu đây là bộ một phần tử. `(8, 4)` là tám nơ-ron ở tầng ẩn đầu, bốn ở tầng kế. Mỗi nơ-ron có một độ lệch riêng.

| Tầng ẩn | Số phép nhân mang trọng số và độ lệch cần học |
|---|---|
| (4,) | (10 × 4 + 4) + (4 × 1 + 1) = 49 |
| (8,) | (10 × 8 + 8) + (8 × 1 + 1) = 97 |
| (8,4) | 88 + (8 × 4 + 4) + 5 = 129 |

`tanh` uốn tổng tuyến tính. `lbfgs` dùng thông tin độ dốc để tìm tham số giảm lỗi, `max_iter` đặt trần 2.000 bước, `alpha=5` phạt tổng bình phương trọng số để hạn chế hệ số quá lớn. Cách học bên trong giảm lỗi bình phương có phạt. Ta dùng RMSE trên dữ liệu được giữ lại để so sánh các mạng.

**Có hai lần chuẩn hóa khác nhau.** Bên ngoài, `make_pipeline` ghép một bộ chuẩn hóa 10 cột đầu vào với bộ hồi quy. Bên trong, `TransformedTargetRegressor` chuẩn hóa riêng điểm y. Ví dụ minh họa nếu trung bình điểm học là 150 và độ lệch chuẩn là 50 thì 200 trở thành (200 − 150)/50 = 1. Máy trả 0,6 trên thang mới sẽ được đổi về 150 + 50 × 0,6 = 180. Vì phép đổi ngược tự động, chấm điểm trực tiếp bằng `y_chon` gốc. Cả hai bộ đều chỉ học trung bình và độ lệch trên phần truyền cho `fit`.

## 4. Chọn xong mới mở tập kiểm tra

**Dòng 31–37**

```python
    mo_hinh.fit(X_hoc, y_hoc)
    print("Tập chọn", tang)
    loi = danh_gia(y_chon, mo_hinh.predict(X_chon))
    if loi < loi_nho_nhat:
        loi_nho_nhat = loi
        tot_nhat = mo_hinh
        da_chon = tang
```

Mỗi máy học cùng 264 hàng rồi đoán 89 hàng chọn. `np.inf` là vô cùng lớn để kết quả đầu có thể thay mốc. Khi lỗi nhỏ hơn, lưu lỗi, cả quy trình và bộ số tầng. Nếu chỉ lưu tên mà gọi máy sau vòng lặp, có thể vô tình dùng mạng thử cuối.

**Dòng 39–43**

```python
tot_nhat.fit(X_train, y_train)
du_doan = tot_nhat.predict(X_test)
print("Tập kiểm tra", da_chon)
danh_gia(y_test, du_doan)
print("Thật và dự đoán đầu tiên", y_test[0], round(du_doan[0], 2))
```

Gọi `fit` lại để tận dụng 353 hàng và tính lại cả hai phép đổi thang. Chấm trên 89 hàng kiểm tra. `[0]` chọn hàng đầu, `round` làm tròn để dễ xem.

```text
Tập chọn (4,)
R²=0.5213  NSE=0.5213  MAE=42.20  RMSE=51.21
Tập chọn (8,)
R²=0.5179  NSE=0.5179  MAE=41.97  RMSE=51.39
Tập chọn (8, 4)
R²=0.5169  NSE=0.5169  MAE=41.91  RMSE=51.45
Tập kiểm tra (4,)
R²=0.4999  NSE=0.4999  MAE=40.92  RMSE=51.47
Thật và dự đoán đầu tiên 219.0 149.38
```

Mạng (4,) có RMSE chọn 51,21, thấp nhất trong ba. Mạng (8,4) có MAE chọn 41,91, tốt hơn 42,20 của mạng nhỏ. Sự khác biệt minh họa lý do phải công bố tiêu chí trước. Trên tập cuối, dự đoán đầu 149,38 thấp hơn 219 khoảng 69,62 điểm. Một hàng có thể sai nhiều hơn MAE 40,92 vì MAE là trung bình.

## Khi thầy cô hỏi sâu hơn

**Thêm tầng có luôn giúp ích?** Ở lần chạy này 129 tham số cho RMSE chọn lớn hơn 49 tham số. Mạng rộng có thể học cả nhiễu, việc tìm cực tiểu cũng phụ thuộc khởi tạo. Chưa thể xác định nguyên nhân chỉ bằng một cột điểm.

**So với mô hình tuyến tính thế nào?** Trên cùng 89 hàng, mô hình được chọn ở 2.25 có RMSE 53,15. Mạng lần này đạt 51,47, thấp hơn khoảng 1,68. Đây là so sánh trên một phép chia. Nếu dùng kết quả ấy để tiếp tục chọn giữa hai họ mô hình thì cần tập độc lập khác cho đánh giá cuối.

<details>
<summary>Tự thử. Có hai cặp lỗi A = [0, 6] và B = [4, 4]. Thước đo nào thích A?</summary>

MAE của A là 3, của B là 4 nên MAE chọn A. RMSE của A là √18 ≈ 4,24 còn của B là 4 nên RMSE chọn B. Sai lệch 6 bị bình phương thành 36.

</details>

Để xem trọng số được sửa ra sao, mở [mạng tự viết](bai_26_mang_no_ron_tu_viet.md).
