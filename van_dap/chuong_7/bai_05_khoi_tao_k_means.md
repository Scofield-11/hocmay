# Chương 7 · Bài 5 · So sánh hai cách chọn tâm ban đầu

[Đề PDF trang 34 · trang in 33](../../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=34) · [Mở chương trình](bai_05_khoi_tao_k_means.py) · [Cách cài và mục lục](../README.md) · [Mô phỏng · Khởi tạo, chọn K và giới hạn của Lloyd](../../index.html#/chuong/6/ly-thuyet/hoi-tu/thu-nghiem)

Nếu hai người nhận cùng 360 điểm, cùng yêu cầu tìm ba cụm, vì sao một người có thể nhận tổng lỗi gần 945 còn người kia tới 3.194? Hãy giữ nguyên mọi điểm và chỉ thay cách lấy ba tâm xuất phát.

Từ thư mục `van_dap`, chạy lệnh sau trong PowerShell. Nếu mới dùng Python, xem [cách chuẩn bị](../README.md) trước.

```powershell
.\.venv\Scripts\python.exe -X utf8 .\chuong_7\bai_05_khoi_tao_k_means.py
```

## 1. Tạo ba nhóm dài và hẹp

**Dòng 1–11**

```python
import numpy as np
import matplotlib.pyplot as plt
from sklearn.cluster import KMeans

rng = np.random.default_rng(42)
cac_nhom = []
for x, y, doc in [(-12, 0, 0.6), (0, 2, -0.8), (5, -2, 0.4)]:
    u = rng.normal(0, 1.5, 120)
    v = rng.normal(0, 0.2, 120)
    cac_nhom.append(np.column_stack([x + u, y + doc * u + v]))
X = np.vstack(cac_nhom)
```

`np` tạo dữ liệu và tính số, `plt` vẽ, `KMeans` tìm nhóm. `default_rng(42)` giữ lần sinh dữ liệu có thể lặp lại. Vòng `for` nhận ba bộ (x, y, độ dốc). Hai số đầu là vị trí trung tâm dự kiến, số cuối quyết định hướng nghiêng.

- `u` có 120 giá trị lấy từ phân phối chuẩn trung bình 0, độ lệch chuẩn 1,5. Dịch ngang một đoạn u.
- `v` cũng có 120 giá trị nhưng độ lệch chuẩn chỉ 0,2. Đây là phần rung nhỏ theo chiều dọc.
- Mỗi điểm có tọa độ (x + u, y + độ dốc × u + v). Với nhóm thứ nhất, thử u = 2 và v = 0,1, ta được (−12 + 2, 0 + 0,6 × 2 + 0,1) = (−10, 1,3). Với nhóm thứ hai, độ dốc −0,8 khiến điểm càng sang phải càng có xu hướng đi xuống.
- `column_stack` ghép hai dãy 120 số thành bảng 120 × 2. `append` giữ từng bảng. `vstack` xếp ba bảng nối theo chiều dọc thành X có 360 hàng. Chỉ sinh X **một lần**.

## 2. Thử đúng 20 lần cho mỗi cách

**Dòng 13–20**

```python
ket_qua = {}
for cach in ["random", "k-means++"]:
    loi = []
    for hat in range(20):
        may = KMeans(n_clusters=3, init=cach, n_init=1, random_state=hat)
        may.fit(X)
        loi.append(may.inertia_)
    ket_qua[cach] = loi
```

`ket_qua` là từ điển. Mỗi khóa là tên cách chọn tâm, mỗi giá trị là danh sách 20 số. `loi = []` nằm trong vòng ngoài để cách thứ hai bắt đầu với danh sách trống.

**Random** bốc tâm từ các mẫu ngẫu nhiên. Hai tâm có thể cùng rơi vào vùng bên trái, chỉ còn một tâm cho cả hai nhóm bên phải. **K-means++** ưu tiên chọn thêm tâm ở nơi xa các tâm đã có. Theo quy tắc cơ bản, xác suất đề xuất tỉ lệ với bình phương khoảng cách đến tâm gần nhất. Hai điểm cách 1 và 3 có trọng số đề xuất 1 và 9. Bản thư viện có thể xét nhiều ứng viên khi thêm tâm.

`range(20)` cho các hạt từ 0 đến 19. Mỗi lượt tạo máy mới. `n_init=1` đặc biệt quan trọng vì ta muốn thấy từng lần khởi tạo riêng. Nếu đặt 10, mỗi con số in ra đã là lần tốt nhất trong 10 thử nghiệm, che bớt những lần khởi đầu kém. `n_clusters=3` vẫn giữ nguyên dù đổi phương pháp.

Sau `fit`, `inertia_` là tổng bình phương khoảng cách từ từng điểm đến tâm được gán. Điểm (2,3) gán cho tâm (1,1) đóng góp (2−1)² + (3−1)² = 5. Lấy tổng 360 phần như thế cho một số. Mỗi lần học lại góp **một** số vào biểu đồ.

## 3. Từ 40 số đến hai phân bố

**Dòng 21–32**

```python
    print(cach, "20 inertia", np.round(loi, 1))
    print(f"Trung bình {np.mean(loi):.1f}  Độ lệch chuẩn {np.std(loi):.1f}")

hinh, (trai, phai) = plt.subplots(1, 2, figsize=(11, 4))
trai.scatter(X[:, 0], X[:, 1], s=8)
trai.set(xlabel="x", ylabel="y", title="Ba nhóm dài và hẹp")
trai.set_aspect("equal")
phai.hist(list(ket_qua.values()), bins=12, label=list(ket_qua))
phai.set(xlabel="Inertia cuối", ylabel="Số lần", title="20 lần cho mỗi cách chọn tâm")
phai.legend()
hinh.tight_layout()
plt.show()
```

`np.round` làm tròn khi in. `np.mean` cộng 20 kết quả rồi chia 20. `np.std` lấy căn của trung bình bình phương độ lệch so với trung bình, dùng mẫu số 20 để mô tả đúng 20 lượt vừa quan sát. Độ lệch chuẩn lớn báo hiệu các lượt có kết quả chênh nhau nhiều.

`scatter` vẽ vị trí 360 mẫu. `set_aspect("equal")` giúp ngang và dọc dùng cùng đơn vị. `hist` nhận hai danh sách trong một lệnh để hai phương pháp dùng cùng 12 khoảng giá trị. `values()` lấy dữ liệu, `list(ket_qua)` lấy các tên khóa để ghi chú giải. `show` mở hình.

[![Ba đám dài nghiêng khác nhau. Histogram có năm lần random ở vùng lỗi cao và cả hai mươi lần k-means++ ở vùng thấp.](../hinh/khoi_tao_k_means.png)](../hinh/khoi_tao_k_means.png)

Trong ô phải, đọc trục ngang là mức lỗi, trục đứng là số lần đạt vùng lỗi đó. Cột cao bên trái tốt vì nhiều lần đạt lỗi thấp. Trục đứng không biểu diễn số điểm trong một cụm.

```text
random 20 inertia [ 944.7  944.7  944.7  945.2  945.2 3193.8  945.2  944.7  945.2  944.7
  944.7 3193.8 3194.   945.2  945.2 3193.8  944.7 3193.8  945.2  944.7]
Trung bình 1507.1  Độ lệch chuẩn 973.8
k-means++ 20 inertia [944.7 945.2 944.7 945.2 945.2 945.2 945.2 944.7 945.2 944.7 944.7 944.7
 945.2 945.2 944.7 944.7 945.2 945.2 945.2 944.7]
Trung bình 945.0  Độ lệch chuẩn 0.2
```

| Cách | Số lượt gần 945 | Số lượt gần 3.194 | Trung bình | Độ lệch chuẩn |
|---|---:|---:|---:|---:|
| random | 15 | 5 | 1.507,1 | 973,8 |
| k-means++ | 20 | 0 | 945,0 | 0,2 |

Cả hai đều có thể đạt gần 944,7. Khác biệt rõ nhất ở **độ ổn định**. Ước tính nhanh trung bình random bằng (15 × 945 + 5 × 3.194)/20 ≈ 1.507,25, gần số in với dữ liệu chưa làm tròn. Một cách chia kém vẫn có thể tự giữ nguyên qua bước gán và cập nhật, gọi là nghiệm cục bộ.

**Vấn đáp. Có chắc k-means++ luôn thắng?** Chỉ biết trong 20 hạt và bộ dữ liệu này nó tránh được nhóm nghiệm xấu đã thấy. Không có bảo đảm đạt cực tiểu toàn cục. Các số có thể khác khi đổi phiên bản hoặc độ tách giữa các đám.

<details>
<summary>Thử đổi x của nhóm đầu từ −12 thành −8. Chênh lệch có còn rõ không?</summary>

Chạy thử với đúng các hạt trên, hai trung bình còn khoảng 944,9 và 945,0. Cả hai độ lệch chuẩn khoảng 0,2. Hình học dữ liệu có thể làm lợi thế khởi tạo rõ lên hoặc mờ đi.

</details>

Quay lại [chọn K bằng đường khuỷu](bai_03_elbow.md) để phân biệt thay số tâm và thay vị trí xuất phát.
