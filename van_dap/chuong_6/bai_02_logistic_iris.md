# Chương 6 · Bài 2 · Tự viết hồi quy logistic trên hai loài hoa

[Đề PDF trang 28 · trang in 27](../../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=28) · [Mở chương trình](bai_02_logistic_iris.py) · [Cách cài và mục lục](../README.md) · [Mô phỏng · Từ điểm tuyến tính đến xác suất](../../index.html#/chuong/5/ly-thuyet/sigmoid/thu-nghiem)

Đài hoa dài 5,1 cm và rộng 3,5 cm. Nếu chỉ biết hai số này, làm sao biết bông hoa nghiêng về Setosa hay Versicolor? Ta bắt đầu bằng một máy luôn trả xác suất 0,5. Từng lần sửa hệ số sẽ biến câu trả lời đó thành một dự đoán có căn cứ.

Chương trình tự viết hạ gradient (Gradient Descent, GD) bằng NumPy, dùng Matplotlib để vẽ. [iris.csv](iris.csv) có 100 hàng lấy từ bảng Iris của Fisher trong dữ liệu mẫu scikit-learn, chỉ giữ chiều dài và rộng đài hoa cùng nhãn 0 cho 50 Setosa, 1 cho 50 Versicolor. Chương trình đọc trực tiếp CSV và không gọi scikit-learn.

Từ thư mục `van_dap`, chạy lệnh sau trong PowerShell. Nếu mới dùng Python, xem [cách chuẩn bị](../README.md) trước.

```powershell
.\.venv\Scripts\python.exe -X utf8 .\chuong_6\bai_02_logistic_iris.py
```

## 1. Hai số đầu vào sẽ được đo theo thang nào?

**Dòng 1–9**

```python
from pathlib import Path
import numpy as np
import matplotlib.pyplot as plt

tep = Path(__file__).with_name("iris.csv")
bang = np.loadtxt(tep, delimiter=",", skiprows=1)
X = bang[:, :2]
y = bang[:, 2]
X = (X - X.mean(axis=0)) / X.std(axis=0)
```

`Path(__file__).with_name` thay tên tệp Python bằng tên CSV trong cùng thư mục. `loadtxt` đọc số ngăn cách bằng dấu phẩy, bỏ dòng tiêu đề. Trong `bang[:, :2]`, dấu hai chấm đầu chọn mọi hàng, phần sau lấy cột 0 và 1. `bang[:, 2]` lấy cột thứ ba làm đáp án.

`axis=0` tính dọc từng cột. Ta trừ trung bình rồi chia cho độ lệch chuẩn để hai phép đo có thang tương đương. Ở hàng đầu, chiều dài thành (5,1 − 5,471)/0,63848 ≈ −0,5811. Chiều rộng thành (3,5 − 3,099)/0,47634 ≈ 0,8418. Số âm có nghĩa dưới trung bình. Hai trục bây giờ tính theo số độ lệch chuẩn. Nếu tự thay bảng bằng cột hằng, phải xử lý độ lệch chuẩn bằng 0 trước khi chia.

**Dòng 11–14**

```python
hinh, (trai, phai) = plt.subplots(1, 2, figsize=(11, 5))
for nhan, ten, dau in [(0, "Setosa", "o"), (1, "Versicolor", "^")]:
    nhom = X[y == nhan]
    phai.scatter(nhom[:, 0], nhom[:, 1], label=ten, marker=dau, alpha=0.65)
```

`subplots(1, 2)` tạo một hàng hai ô. Ô trái dành cho quá trình học. Ô phải vẽ 100 điểm. `X[y == nhan]` chỉ giữ những hàng có nhãn đang xét. `scatter` đặt điểm theo cột 0 và cột 1. Vòng tròn là Setosa, tam giác là Versicolor. `alpha` ở đây là độ đậm nét.

## 2. Từ hai số đến xác suất và lỗi

**Dòng 16–24**

```python
for toc_do in [0.01, 0.1, 1.0]:
    w = np.zeros(2)
    b = 0
    lich_su = []
    for luot in range(200):
        z = X @ w + b
        p = 1 / (1 + np.exp(-z))
        loi = np.mean(np.logaddexp(0, z) - y * z)
        lich_su.append(loi)
```

Mỗi tốc độ η bắt đầu lại với hai trọng số `w` bằng 0, độ lệch `b` bằng 0 và danh sách lỗi trống. Để ba dòng khởi tạo bên trong vòng ngoài giúp lần sau không hưởng kết quả lần trước. Một epoch ở đây là một lượt tính trên đủ 100 hàng rồi cập nhật một lần.

- `X @ w` nhân bảng 100 × 2 với hai trọng số. Ở từng hàng, z = x₁w₁ + x₂w₂ + b. Thêm b vào mọi hàng. Đây là điểm số có thể âm hoặc dương.
- Hàm sigmoid p = 1/(1 + exp(−z)) đổi điểm thành xác suất gán cho lớp 1. `exp(t)` là e mũ t. Tại z = 0, p = 0,5. Khi z = 2, p ≈ 0,881. Khi z = −2, p ≈ 0,119.
- Lỗi entropy chéo nhị phân (Binary Cross-Entropy, BCE) của một hàng bằng −ln(p) nếu y = 1 và −ln(1−p) nếu y = 0. ln là logarit tự nhiên. Một mẫu đúng lớp 1 với p = 0,9 chịu lỗi khoảng 0,105. Nếu p = 0,1, lỗi tăng lên 2,303. Càng tự tin sai càng bị phạt nhiều.
- Hai trường hợp viết gọn thành ln(1 + exp(z)) − y × z. Với y = 0 ta giữ ln(1 + exp(z)), bằng −ln(1−p). Với y = 1, trừ z tức chia biểu thức trong log cho exp(z), còn ln(1 + exp(−z)) = −ln(p). `logaddexp(0, z)` tính phần log này ổn định. `mean` lấy trung bình. Tại lượt 0, mọi p bằng 0,5 nên lỗi chung là ln(2) ≈ 0,69315.

## 3. Tự tính lần cập nhật đầu

**Dòng 25–28**

```python
        dw = X.T @ (p - y) / len(y)
        db = np.mean(p - y)
        w -= toc_do * dw
        b -= toc_do * db
```

Gradient cho biết khi tăng nhẹ từng hệ số, các hệ số khác giữ nguyên, lỗi đang có xu hướng tăng hay giảm. Đạo hàm ln(1 + exp(z)) theo z là exp(z)/(1 + exp(z)) = p, còn đạo hàm −yz là −y. Vậy độ dốc theo z là p − y. Tăng w₁ một chút làm z đổi theo x₁, nên nhân thêm x₁. Tăng b tác động như nhau lên mỗi dòng nên chỉ cần trung bình p − y.

`X.T` chuyển bảng thành 2 × 100, nhân dãy 100 sai lệch để gom hai tổng, chia 100 được hai độ dốc. Hàng đầu có y = 0, p − y = 0,5 nên đóng góp trước khi chia là [−0,29055, 0,4209]. Gộp đủ bảng cho `dw` ≈ [−0,36415, 0,34534]. Có 50 lần +0,5 và 50 lần −0,5 nên `db` = 0 ở lượt này.

Với η = 0,1, w₁ mới = 0 − 0,1 × (−0,36415) = 0,036415 và w₂ mới ≈ −0,034534. Hàng đầu cho z ≈ −0,0502, p ≈ 0,4875. Xác suất lớp 1 đã giảm đúng hướng vì nhãn thật là 0. Cả hai độ dốc được tính trước khi sửa hệ số.

## 4. Từ xác suất đến đường trên hình

**Dòng 30–45**

```python
    z = X @ w + b
    loi_cuoi = np.mean(np.logaddexp(0, z) - y * z)
    lich_su.append(loi_cuoi)
    print(f"Tốc độ {toc_do}  Loss={loi_cuoi:.5f}  Số đúng={np.sum((z >= 0) == y)}/100")
    duong = trai.plot(lich_su, label=f"η = {toc_do}")[0]
    x1 = np.array([X[:, 0].min(), X[:, 0].max()])
    x2 = -(w[0] * x1 + b) / w[1]
    phai.plot(x1, x2, color=duong.get_color(), label=f"η = {toc_do}")

trai.set(xlabel="Số lượt cập nhật", ylabel="Loss trung bình", title="Sai số khi học")
phai.set(xlabel="Chiều dài đài hoa đã chuẩn hóa", ylabel="Chiều rộng đã chuẩn hóa",
         title="Đường có xác suất bằng 0,5")
trai.legend()
phai.legend()
hinh.tight_layout()
plt.show()
```

Lỗi trong vòng lặp được ghi **trước** bước cập nhật. Tính lại sau vòng cuối cho đủ 201 mốc, từ 0 đến 200. `(z >= 0) == y` so nhãn đoán với nhãn thật, `np.sum` đếm số lần đúng. Ngưỡng p = 0,5 tương ứng z = 0.

Đường phân chia thỏa w₁x₁ + w₂x₂ + b = 0. Chuyển hai số hạng sang vế kia, chia w₂, được x₂ = −(w₁x₁ + b)/w₂. Trong Python `w[0]` là w₁, `w[1]` là w₂. Chỉ cần lấy hai đầu mút x₁ để nối thẳng. Cả ba lần học đều có w₂ khác 0. Nếu w₂ = 0, w₁ khác 0, phải vẽ đường thẳng đứng x₁ = −b/w₁. Nếu cả hai bằng 0 thì điểm không phụ thuộc x.

`plot` trả về danh sách nét, `[0]` lấy nét vừa vẽ để sao màu sang ô phải. `set` đặt nhãn trục, `legend` hiện chú giải và `show` mở hình.

[![Ba đường lỗi cùng khởi đầu ở 0,693. Tốc độ 1 giảm nhanh nhất trong lần thử. Bên phải là ba đường p bằng 0,5.](../hinh/logistic_iris.png)](../hinh/logistic_iris.png)

```text
Tốc độ 0.01  Loss=0.39356  Số đúng=99/100
Tốc độ 0.1  Loss=0.10468  Số đúng=99/100
Tốc độ 1.0  Loss=0.02625  Số đúng=100/100
```

Hai tốc độ đầu cùng đúng 99 mẫu nhưng loss khác xa nhau. Hãy nhìn đường xanh lam và cam bên trái. Loss dùng cả độ tự tin, còn số đúng chỉ nhìn phía của đường biên. Với cùng 200 bước, η = 1 đạt loss nhỏ nhất và khớp 100 mẫu. Đây là kết quả **trên tập học**. Đề yêu cầu quan sát đường biên của toàn bộ hai lớp. Để chấm trên hoa mới cần chia dữ liệu trước, lấy trung bình và độ lệch chuẩn từ phần học.

**Vấn đáp. Tốc độ càng lớn càng tốt?** Chỉ có ba mức đã thử trên dữ liệu chuẩn hóa này. Bước quá lớn có thể vượt qua vùng lỗi thấp, gây dao động hoặc làm số mũ quá lớn.

<details>
<summary>Thử đoán trước. Nếu đặt η = 0 thì 200 lượt sau máy đúng bao nhiêu mẫu?</summary>

Hệ số giữ nguyên, mọi z bằng 0. Quy ước ≥ 0 trả 1 nên đúng 50 Versicolor, sai 50 Setosa. Loss đứng ở ln(2). Mọi điểm đều có p = 0,5 nên cần bỏ đoạn chia cho w₂ khi tự chạy biến thể này.

</details>

So với [đường cong RBF của SVM](bai_04_svm.md).
