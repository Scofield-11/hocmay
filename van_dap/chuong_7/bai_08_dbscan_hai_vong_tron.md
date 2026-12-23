# Chương 7 · Bài 8 · Thử bốn cách đặt tham số DBSCAN

[Đề PDF trang 34 · trang in 33](../../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=34) · [Mở chương trình](bai_08_dbscan_hai_vong_tron.py) · [Cách cài và mục lục](../README.md) · [Mô phỏng · DBSCAN và cấu trúc theo mật độ](../../index.html#/chuong/6/ly-thuyet/dbscan/thu-nghiem)

Hai vòng tròn có cùng tâm nhưng bán kính khác nhau. Mắt thấy hai vòng, tại sao máy có lúc chỉ báo một cụm dù không hề di chuyển điểm nào? Ta giữ một bảng tọa độ, thử đúng bốn cặp mà đề yêu cầu và lần theo điều kiện nối hai vòng.

Từ thư mục `van_dap`, chạy lệnh sau trong PowerShell. Nếu mới dùng Python, xem [cách chuẩn bị](../README.md) trước.

```powershell
.\.venv\Scripts\python.exe -X utf8 .\chuong_7\bai_08_dbscan_hai_vong_tron.py
```

## 1. Hai tham số có vai trò khác nhau

DBSCAN là cách gom nhóm theo mật độ. Với mỗi điểm, vẽ một hình tròn bán kính ε (epsilon). Đếm các điểm trong hoặc trên vòng tròn đó, kể cả chính điểm đang xét.

- Từ minPts điểm trở lên, điểm đang xét là **lõi** và có thể mở rộng cụm tới hàng xóm.
- Nếu chưa đủ nhưng nằm gần lõi, nó là **biên**. Điểm biên thuộc cụm nhưng không tự mở rộng cụm.
- Nếu cả hai điều kiện đều không đạt, đó là **nhiễu**, mang nhãn −1.

Giả sử một điểm có năm hàng xóm tính cả nó ở khoảng cách 0, 0,03, 0,08, 0,15 và 0,19, các điểm khác đều cách hơn 0,5. Với ε = 0,2 và minPts = 5, nó là lõi. Nâng riêng minPts lên 10, nó mất tư cách lõi dù vị trí giữ nguyên. Nó có thành nhiễu hay không còn tùy điểm lân cận.

**Dòng 1–8**

```python
import numpy as np
import matplotlib.pyplot as plt
from sklearn.datasets import make_circles
from sklearn.cluster import DBSCAN

X, y = make_circles(n_samples=400, factor=0.5, noise=0.05, random_state=42)
cac_cap = [(0.2, 5), (0.5, 5), (1.0, 5), (0.5, 10)]
hinh, cac_o = plt.subplots(2, 2, figsize=(8, 8), sharex=True, sharey=True)
```

`np` dùng để đếm, `plt` vẽ, `make_circles` tạo hai vòng. `n_samples=400` cho 200 điểm mỗi vòng. Trước khi thêm nhiễu, vòng ngoài bán kính 1, `factor=0.5` đặt vòng trong bán kính 0,5. `noise=0.05` làm tọa độ xê dịch ngẫu nhiên với độ lệch chuẩn 0,05. Tham số này khác với nhãn nhiễu −1 do thuật toán quyết định.

Hạt 42 cố định bảng. X có kích thước 400 × 2, y ghi vòng gốc, không đưa y vào `fit`. `cac_cap` là danh sách bốn cặp số, mỗi cặp ghi bán kính trước và số lượng tối thiểu sau. `subplots(2,2)` tạo lưới bốn ô dùng chung thang trục.

## 2. Chạy từng cặp và đếm cụm

**Dòng 9–14**

```python
for o, (eps, minPts) in zip(cac_o.flat, cac_cap):
    may = DBSCAN(eps=eps, min_samples=minPts).fit(X)
    nhan = may.labels_
    so_cum = len(set(nhan) - {-1})
    so_nhieu = np.sum(nhan == -1)
    print(eps, minPts, "Cụm", so_cum, "Nhiễu", so_nhieu, "Lõi", len(may.core_sample_indices_))
```

`cac_o.flat` đi qua các ô theo thứ tự trái trên, phải trên, trái dưới, phải dưới. `zip` ghép mỗi ô với một cặp. `for o, (eps, minPts)` lấy luôn hai giá trị trong cặp. Tên `min_samples` trong thư viện chính là minPts. Mỗi lệnh `fit(X)` chạy lại từ đầu.

`labels_` cho một mã trên mỗi dòng. Với ví dụ [0,0,1,−1,−1], `set` tạo tập giá trị {0,1,−1}. Bỏ −1 trước khi đếm thì có hai cụm. `np.sum(nhan == -1)` cho hai điểm nhiễu. `len(may.core_sample_indices_)` đếm số vị trí lõi, không phải số cụm.

**Dòng 15–27**

```python
    for k in sorted(set(nhan)):
        nhom = X[nhan == k]
        if k == -1:
            o.scatter(nhom[:, 0], nhom[:, 1], color="black", marker="x", label="Nhiễu")
        else:
            o.scatter(nhom[:, 0], nhom[:, 1], s=9, label=f"Cụm {k}")
    o.set_title(f"ε = {eps}, minPts = {minPts} · {so_cum} cụm")
    o.set_aspect("equal")
    o.legend(loc="upper right", fontsize=8)
hinh.supxlabel("x")
hinh.supylabel("y")
hinh.tight_layout()
plt.show()
```

`sorted(set(nhan))` duyệt từng mã khác nhau theo thứ tự. `X[nhan == k]` lọc điểm của mã đó. Cột 0 làm trục ngang, cột 1 làm trục dọc. Nhiễu dùng dấu x đen nếu có. `set_aspect("equal")` giữ độ dài một đơn vị bằng nhau trên hai trục để đường tròn hiện đúng dạng. `legend` gắn tên, `tight_layout` căn khoảng trống, `show` mở hình.

## 3. Đọc từng cặp có đối chứng

[![Ô đầu tách vòng trong và ngoài. Ba ô còn lại mỗi ô chỉ có một cụm chung cho cả hai vòng.](../hinh/dbscan_hai_vong_tron.png)](../hinh/dbscan_hai_vong_tron.png)

```text
0.2 5 Cụm 2 Nhiễu 0 Lõi 400
0.5 5 Cụm 1 Nhiễu 0 Lõi 400
1.0 5 Cụm 1 Nhiễu 0 Lõi 400
0.5 10 Cụm 1 Nhiễu 0 Lõi 400
```

| ε | minPts | Số cụm | Điều quan sát được |
|---:|---:|---:|---|
| 0,2 | 5 | 2 | Đủ điểm gần dọc từng vòng, chưa có cầu nối giữa hai vòng |
| 0,5 | 5 | 1 | Mở bán kính làm xuất hiện liên kết giữa các lõi khác vòng |
| 1,0 | 5 | 1 | Hai vòng đã nối từ trước, mở rộng tiếp không tách ra |
| 0,5 | 10 | 1 | Tăng ngưỡng nhưng các vùng vẫn đủ đông |

Có thể kiểm tra sâu hơn bằng khoảng cách thật. Ở bảng với hạt 42, hai điểm gần nhất thuộc hai vòng khác nhau cách nhau khoảng 0,2753. Vì 0,2 < 0,2753 nên không có cặp nào nối chéo ở ô đầu. Với ε = 0,5, mỗi điểm có **ít nhất 28** hàng xóm kể cả nó. Tất cả 400 điểm đều là lõi cả khi ngưỡng 5 lẫn 10. Chỉ cần có một cặp lõi nối chéo là hai thành phần đã liên thông nhập lại. Hai vùng nhìn bằng mắt vẫn tách khoảng trống, nhưng thuật toán xét khoảng cách giữa các mẫu.

**Vấn đáp. Kết quả không đổi có nghĩa minPts vô tác dụng?** Ngưỡng chỉ tạo ra thay đổi khi vượt số đếm của một số điểm. Với bán kính cố định, tăng ngưỡng không thể biến một điểm chưa đủ thành lõi. Số cụm có thể tăng do đứt cầu nối hoặc giảm do một cụm mất hết lõi.

<details>
<summary>Thử thêm ngoài đề. Thay cặp đầu bằng (0.2, 10), rồi (0.2, 20). Số lõi và số nhiễu thay đổi thế nào?</summary>

Cùng bảng này, ngưỡng 10 còn 389 lõi, 11 điểm biên, vẫn hai cụm và 0 nhiễu. Ngưỡng 20 còn 185 lõi, một cụm và 200 điểm nhiễu. Điều đó cho thấy mất tư cách lõi chưa đồng nghĩa bị loại ngay.

</details>

Muốn xem từng bước mở rộng, đọc [MyDBSCAN tự viết](bai_07_dbscan_tu_viet.md).
