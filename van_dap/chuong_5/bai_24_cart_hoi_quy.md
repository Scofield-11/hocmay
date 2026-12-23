# Bài 5.24 · So sánh ba độ sâu của cây hồi quy

[Đề PDF trang 24 · trang in 23](../../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=24) · [Mở chương trình](bai_24_cart_hoi_quy.py) · [Cách cài và mục lục](../README.md) · [Mô phỏng · CART hồi quy và Reduction in Variance](../../index.html#/chuong/4/ly-thuyet/phuong-sai/thu-nghiem)

Đo ở x = 0, công thức 2x + sin(x) cho 0. Nhưng điểm đen đầu tiên lại ở khoảng 0,305. Cây đi qua đúng điểm đen ấy đã học tốt chưa? Để trả lời, ta cố ý tạo cả đường gốc và dữ liệu đo có nhiễu, rồi xem cây đang bám theo đường nào.

Từ thư mục `van_dap`, chạy lệnh sau trong PowerShell. Nếu mới dùng Python, xem [cách chuẩn bị](../README.md) trước.

```powershell
.\.venv\Scripts\python.exe -X utf8 .\chuong_5\bai_24_cart_hoi_quy.py
```

## 1. Tạo 50 lần đo

**Dòng 1–11**

```python
import numpy as np
import matplotlib.pyplot as plt
from sklearn.tree import DecisionTreeRegressor
from sklearn.metrics import root_mean_squared_error

rng = np.random.default_rng(42)
x = np.linspace(0, 10, 50)
y = 2 * x + np.sin(x) + rng.normal(0, 1, 50)
X = x.reshape(-1, 1)
luoi = np.linspace(0, 10, 500)
dich = 2 * luoi + np.sin(luoi)
```

`np` là tên ngắn của NumPy để tính với dãy số. `plt` giúp vẽ hình. `DecisionTreeRegressor` là cây CART dùng để dự đoán một số. `root_mean_squared_error` đo mức lệch giữa hai dãy cùng chiều dài.

- `default_rng(42)` tạo bộ sinh số ngẫu nhiên có thể lặp lại. `linspace(0, 10, 50)` lấy cả hai đầu, tức 50 vị trí cách nhau 10/49 ≈ 0,20408.
- `np.sin(x)` lấy sin của từng giá trị x tính theo radian. Phần 2x làm đường đi lên, sin(x) làm nó uốn nhẹ. `normal(0, 1, 50)` sinh 50 sai lệch từ phân phối chuẩn có trung bình 0, độ lệch chuẩn 1. Một lần lấy 50 số chưa chắc có trung bình đúng 0.
- Tại x đầu, y = 0 + 0 + 0,30472. Tại x thứ hai, phần gốc xấp xỉ 0,40816 + 0,20267 = 0,61083, thêm nhiễu khoảng −1,03998 được −0,42915. Vì vậy hai điểm đen đầu đi xuống dù hàm gốc đi lên.
- `x` là một dãy 50 số. `reshape(-1, 1)` giữ nguyên các giá trị và dựng bảng một cột. Số −1 yêu cầu NumPy tự tính số hàng là 50. Mỗi hàng là một mẫu như thư viện yêu cầu.
- `luoi` tạo 500 vị trí sát nhau để vẽ mịn. `dich` tính giá trị không thêm nhiễu tại đó. Máy chỉ được học từ 50 điểm có nhiễu. Lưới dùng để so với quy luật đã biết.

## 2. Vì sao đường lại thành từng bậc?

**Dòng 13–19**

```python
plt.figure(figsize=(9, 5))
plt.scatter(x, y, color="black", s=20, label="50 điểm có nhiễu")
plt.plot(luoi, dich, ":", color="gray", label="Hàm gốc")
for do_sau in [2, 5, 10]:
    cay = DecisionTreeRegressor(max_depth=do_sau, random_state=42)
    cay.fit(X, y)
    du_doan = cay.predict(luoi.reshape(-1, 1))
```

`figure` mở một hình. `scatter` đặt 50 chấm đen. `plot` nối các giá trị gốc bằng nét chấm xám. Vì cả hai lệnh đứng trước vòng lặp, ba cây được vẽ trên cùng một nền.

Mỗi lần qua `for` tạo cây mới với một giới hạn độ sâu. `fit(X, y)` tìm các ngưỡng chia x thành những khoảng. Ở mỗi lá, cây dùng trung bình các y trong khoảng đó vì giá trị này làm tổng bình phương lỗi nhỏ nhất. Ví dụ nhỏ với [2,4,9], trung bình 5 cho tổng 9 + 1 + 16 = 26. Đổi sang 4 được 4 + 0 + 25 = 29. Nói chung, dịch trung bình một đoạn d làm tổng tăng thêm số mẫu nhân d².

Cây sâu tối đa 2 trong lần chạy này hỏi x ≤ 5,61 rồi hỏi tiếp ở từng phía. Bốn khoảng có giá trị lá xấp xỉ 2,17, 7,41, 13,93 và 18,64. Chẳng hạn x = 3 đi trái ở 5,61, rồi đi phải ở 1,94 để nhận 7,41. x = 4 cũng đến đúng lá đó. `predict` lặp việc đi theo ngưỡng cho 500 dòng trên lưới.

**Dòng 20–28**

```python
    loi_hoc = root_mean_squared_error(y, cay.predict(X))
    loi_goc = root_mean_squared_error(dich, du_doan)
    print(f"Sâu {do_sau}  RMSE học={loi_hoc:.3f}  RMSE với hàm gốc={loi_goc:.3f}")
    plt.step(luoi, du_doan, where="mid", label=f"Sâu tối đa {do_sau}")
plt.xlabel("x")
plt.ylabel("y")
plt.legend()
plt.tight_layout()
plt.show()
```

`loi_hoc` so với đúng 50 điểm dùng để học. `loi_goc` so với 500 giá trị hàm sạch. Công thức RMSE là trừ từng cặp, bình phương, lấy trung bình rồi lấy căn. Nếu hai sai số là 3 và −4, kết quả bằng √((9+16)/2) ≈ 3,54. Càng nhỏ càng sát đích tương ứng.

`step` nối dự đoán bằng bậc ngang, `where="mid"` vẽ bước nhảy ở giữa hai điểm lưới kề nhau. Vị trí vẽ vì thế xấp xỉ ngưỡng thật. Chuỗi `f` chèn độ sâu vào chú giải. `xlabel` và `ylabel` đặt tên trục, `legend` hiện tên từng nét, `tight_layout` căn khoảng trống rồi `show` mở cửa sổ.

[![Chấm đen là số đo, nét chấm là hàm gốc, ba đường bậc thang ứng với độ sâu 2, 5 và 10.](../hinh/cart_hoi_quy.png)](../hinh/cart_hoi_quy.png)

Nhìn vùng x gần 0 rồi vùng gần 3. Đường sâu 2 có những đoạn nằm ngang dài. Đường sâu 10 lên xuống theo cả các chấm chệch khỏi đường xám. Chỗ trùng nhau có thể chỉ thấy nét vẽ sau cùng.

## 3. Kết luận từ hai cột lỗi

```text
Sâu 2  RMSE học=1.448  RMSE với hàm gốc=1.488
Sâu 5  RMSE học=0.286  RMSE với hàm gốc=0.756
Sâu 10  RMSE học=0.000  RMSE với hàm gốc=0.780
```

Từ độ sâu 2 đến 5, cả hai cột đều giảm. Từ 5 đến 10, lỗi học về 0 ở độ chính xác đang in nhưng lỗi với hàm gốc tăng 0,024. Cây sâu có thể tách riêng từng điểm và giữ luôn sai lệch ngẫu nhiên, một biểu hiện quá khớp. Khi đo lại, nhiễu mới có thể đi hướng khác.

**Vấn đáp. Cột thứ hai có phải RMSE của một tập kiểm tra có nhiễu độc lập?** Ta đang đo độ sát hàm sinh dữ liệu, bao gồm cả vị trí đầu và cuối của miền. Nếu cần đánh giá trên các lần đo mới, phải tạo thêm các x và nhiễu độc lập. Với dữ liệu thật thường không có sẵn đường xám.

<details>
<summary>Nếu đặt độ lệch chuẩn nhiễu về 0 thì cây sâu có chắc khớp mọi điểm giữa hai lần đo?</summary>

Giữa hai lần đo, lá vẫn trả hằng số, còn hàm gốc biến thiên liên tục. Khớp 50 điểm không bảo đảm sai số trên cả lưới bằng 0. Thử đổi `normal(0, 1, 50)` thành `normal(0, 0, 50)` rồi so hai cột.

</details>

Xem [bài 5.25](bai_25_cay_khach_hang.md) để hạn chế độ phức tạp bằng số mẫu mỗi lá.
