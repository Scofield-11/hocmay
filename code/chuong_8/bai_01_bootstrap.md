# Chương 8 · Bài 1 · Ước lượng khoảng tin cậy bằng bootstrap

[Đề PDF trang 37 · trang in 36](../../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=37) · [Mở chương trình](bai_01_bootstrap.py) · [Cách cài và mục lục](../README.md) · [Mô phỏng · Lấy mẫu có hoàn lại](../../index.html#/chuong/7/ly-thuyet/bootstrap/thu-nghiem)

Mười điểm thi có trung bình 76. Nếu tình cờ khảo sát một nhóm mười người khác, liệu trung bình còn đúng 76? Khi chỉ có mười quan sát của đề, ta có thể ước lượng mức dao động của số trung bình bằng cách lấy mẫu lại có hoàn lại (bootstrap).

Đề yêu cầu tự viết bằng Python, tạo 2.000 mẫu, tìm khoảng tin cậy 95% bằng phân vị và vẽ phân bố của các trung bình. Ta dùng NumPy để bốc số và tính toán, Matplotlib để vẽ.

Từ thư mục `van_dap`, chạy lệnh sau trong PowerShell. Nếu mới dùng Python, xem [cách chuẩn bị](../README.md) trước.

```powershell
.\.venv\Scripts\python.exe -X utf8 .\chuong_8\bai_01_bootstrap.py
```

## 1. Hiểu “có hoàn lại” bằng mười lá thăm

**Dòng 1–6**

```python
import numpy as np
import matplotlib.pyplot as plt

diem = np.array([58, 70, 82, 95, 63, 77, 88, 69, 73, 85])
rng = np.random.default_rng(42)
trung_binh = []
```

Ghi lên mười lá thăm các điểm 58, 70, 82, 95, 63, 77, 88, 69, 73, 85. Cộng lại được 760, chia 10 được 76. Hãy bốc một lá, ghi số rồi bỏ lại trước lượt kế. Sau mười lượt ta có **một mẫu bootstrap** cũng dài 10. Có người xuất hiện nhiều lần và có người vắng mặt.

`np.array` biến danh sách thành dãy số có thể tính trung bình. `default_rng(42)` khởi tạo bộ bốc thăm giả ngẫu nhiên, số 42 cố định chuỗi để kiểm tra lại. Khởi tạo một lần rồi dùng tiếp. `trung_binh = []` tạo chỗ giữ **một số cho mỗi mẫu**.

## 2. Từng lượt chạy thật sự tạo ra gì?

**Dòng 7–9**

```python
for lan in range(2000):
    mau = rng.choice(diem, size=len(diem), replace=True)
    trung_binh.append(float(mau.mean()))
```

`for lan in range(2000)` chạy lần lượt từ 0 đến 1.999, tổng 2.000 lượt. Mỗi lần gọi `choice` rút từ dãy `diem`. `size=len(diem)` giữ cỡ mẫu 10. `replace=True` cho bốc lại. `mean()` cộng và chia cho số phần tử. `float` đổi thành số thập phân Python, `append` nối số ấy vào cuối danh sách.

| Lần bốc trong mẫu số 1 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Điểm bốc được | 58 | 69 | 88 | 63 | 63 | 73 | 58 | 88 | 82 | 58 |

Có ba lần bốc trúng 58, không lần nào trúng 95. Tổng bằng 700, chia 10 được 70. Sau hai lượt, danh sách là [70, 72.1]. Sau 2.000 lượt có 2.000 số. Toàn quá trình bốc 20.000 lần, nhưng vẫn chỉ có 10 quan sát gốc.

Nếu đặt bộ sinh lại với hạt 42 **bên trong** vòng lặp, mỗi vòng có thể bốc lại chính mười số đầu tiên, tạo ảo giác trung bình không dao động.

## 3. Tìm hai đầu khoảng

**Dòng 11–14**

```python
duoi, tren = np.percentile(trung_binh, [2.5, 97.5])
print("Trung bình gốc", diem.mean())
print("Năm trung bình đầu", trung_binh[:5])
print(f"Khoảng 95% [{duoi:.2f}, {tren:.2f}]")
```

Phân vị (percentile) mô tả mốc theo vị trí trong dãy đã sắp tăng. Muốn giữ phần giữa 95% thì phần còn lại là 100% − 95% = 5%. Chia đều hai đầu, mỗi đầu 2,5%. Mốc dưới là 2,5 và mốc trên là 100 − 2,5 = 97,5. `np.percentile` nhận số theo thang 0 đến 100. Hai kết quả trả về được gán theo thứ tự vào `duoi`, `tren`.

Với 2.000 giá trị, mỗi đuôi tương ứng khoảng 50 trung bình. Theo phép nội suy mặc định, vị trí tính từ 0 của mốc dưới là 0,025 × (2.000 − 1) = 49,975, giữa phần tử thứ 50 và 51. Nếu hai giá trị kề nhau là a và b, lấy a + 0,975 × (b − a). Số quan sát trùng nhau có thể khiến số phần tử nằm hẳn ngoài mốc khác 50.

`trung_binh[:5]` lấy năm số đầu theo thứ tự bốc, giúp đối chiếu với phép tính tay. `:.2f` hiển thị hai chữ số phần thập phân.

**Dòng 16–25**

```python
plt.hist(trung_binh, bins=25, edgecolor="white")
plt.axvline(duoi, color="darkred", linestyle="--", label=f"2,5% · {duoi:.2f}")
plt.axvline(tren, color="darkred", linestyle=":", label=f"97,5% · {tren:.2f}")
plt.axvline(diem.mean(), color="black", label="Trung bình gốc")
plt.xlabel("Điểm trung bình của một mẫu")
plt.ylabel("Số mẫu bootstrap")
plt.title("Phân bố của 2.000 trung bình")
plt.legend()
plt.tight_layout()
plt.show()
```

`hist` chia miền trung bình thành 25 khoảng, đếm bao nhiêu kết quả rơi vào mỗi khoảng rồi vẽ cột. Trục ngang là **điểm trung bình mẫu**, trục dọc là số mẫu. `axvline` kẻ hai đường đỏ đứt và chấm tại các phân vị, đường đen tại 76. `legend` cho biết nét nào ứng với mốc nào. `show` mở cửa sổ hình.

[![Phân bố của 2.000 trung bình. Đường đen tại 76, hai mốc đỏ tại 69,10 và 83,10.](../hinh/bootstrap.png)](../hinh/bootstrap.png)

```text
Trung bình gốc 76.0
Năm trung bình đầu [70.0, 72.1, 76.0, 72.7, 73.9]
Khoảng 95% [69.10, 83.10]
```

Phần giữa của phân bố tập trung quanh 76. Khoảng bootstrap theo phân vị ước lượng cho **trung bình tổng thể** là **[69,10 đến 83,10]**. Mẫu đầu 70 nằm bên trong dù thấp hơn trung bình gốc 6 điểm.

**Vấn đáp. Có phải 95% học sinh đạt từ 69,10 đến 83,10 điểm?** Không. Mỗi quan sát trên đồ thị là trung bình của mười lần rút. Mức tin cậy 95% nói về khả năng bao phủ trung bình thật của phương pháp qua nhiều lần lấy mẫu gốc tương tự, ở đây chỉ là xấp xỉ. Với 10 quan sát, kết quả phụ thuộc nhiều vào tính đại diện và giả định các quan sát độc lập. Tăng số lần bốc giúp giảm dao động do mô phỏng nhưng không bù được dữ liệu gốc bị thiên lệch.

<details>
<summary>Thử thay `replace=True` bằng `False` mà vẫn bốc đủ 10 điểm. Có thể thu được khoảng nào?</summary>

Mỗi mẫu chứa đủ mười điểm đúng một lần, chỉ đổi thứ tự, nên mọi trung bình đều bằng 76. Khoảng co lại [76, 76]. Đó là lý do thao tác trả lá thăm là thiết yếu.

</details>

Xem [Random Forest dùng lại mẫu vắng mặt](bai_03_random_forest_oob.md).
