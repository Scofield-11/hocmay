# Chương 7 · Bài 3 · Chọn số cụm bằng đường khuỷu tay

[Đề PDF trang 33 · trang in 32](../../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=33) · [Mở chương trình](bai_03_elbow.py) · [Cách cài và mục lục](../README.md) · [Mô phỏng · Khởi tạo, chọn K và giới hạn của Lloyd](../../index.html#/chuong/6/ly-thuyet/hoi-tu/thu-nghiem)

Nếu cho mỗi điểm một tâm riêng, sai số khoảng cách bằng 0. Vậy với 500 điểm, vì sao không chọn ngay 500 tâm? Ta muốn ít nhóm nhưng vẫn mô tả được cấu trúc chính. Phương pháp khuỷu tay (elbow) tìm lúc thêm tâm bắt đầu chỉ đem lại một cải thiện nhỏ.

Từ thư mục `van_dap`, chạy lệnh sau trong PowerShell. Nếu mới dùng Python, xem [cách chuẩn bị](../README.md) trước.

```powershell
.\.venv\Scripts\python.exe -X utf8 .\chuong_7\bai_03_elbow.py
```

## 1. Tạo một bài mà mình biết đáp án để đối chiếu

**Dòng 1–5**

```python
import matplotlib.pyplot as plt
from sklearn.datasets import make_blobs
from sklearn.cluster import KMeans

X, y = make_blobs(n_samples=500, centers=5, cluster_std=0.6, random_state=42)
```

`plt` là tên ngắn của công cụ vẽ. `make_blobs` tạo các đám điểm quanh những tâm ẩn. `n_samples=500` là tổng số điểm. `centers=5` đặt năm nguồn sinh. `cluster_std=0.6` đặt độ phân tán quanh mỗi nguồn. `random_state=42` giúp chạy lại cùng bảng. `X` mặc định có 500 hàng và hai cột tọa độ. `y` cho biết mỗi điểm ban đầu thuộc nguồn nào.

Con số 5 là thông tin của người tạo thí nghiệm. Ta không truyền `y` vào K-means. Thuật toán chỉ nhìn X và giá trị K đang thử. Hãy che dòng in số nguồn khi tự đọc đồ thị lần đầu.

## 2. Một điểm đóng góp gì vào inertia?

Giả sử ba điểm một chiều là 0, 2 và 10. Với K = 1, tâm trung bình là 4. Bình phương khoảng cách lần lượt là 16, 4 và 36, tổng 56. Nếu cho 0 và 2 vào một cụm còn 10 đứng riêng, hai tâm là 1 và 10. Tổng mới là 1 + 1 + 0 = 2. Đặt ba tâm thì tổng còn 0. Thêm tâm thứ hai tiết kiệm 54 đơn vị, tâm thứ ba chỉ tiết kiệm 2.

Trong hai chiều, mỗi điểm (x,y) gán cho tâm (a,b) góp (x−a)² + (y−b)². Cộng trên mọi điểm ra **inertia**, còn gọi là WCSS (Within-Cluster Sum of Squares), tổng bình phương khoảng cách trong cụm. Đơn vị là đơn vị khoảng cách đã bình phương. Không chia cho số cụm.

**Dòng 6–12**

```python
cac_k = range(1, 11)
inertia = []
for k in cac_k:
    may = KMeans(n_clusters=k, n_init=10, random_state=42)
    may.fit(X)
    inertia.append(may.inertia_)
    print(k, round(may.inertia_, 2))
```

- `range(1, 11)` liệt kê 1 đến 10, dừng trước 11. `[]` là danh sách rỗng để lưu mười số theo đúng thứ tự.
- `for k` lấy từng K. `n_clusters=k` chỉ số tâm cần học. `n_init=10` thử mười lần khởi tạo cho **cùng K**, giữ lần có tổng nhỏ nhất. Đây là 10 giá trị K × 10 lần bắt đầu, khác với 10 lần cập nhật tâm.
- `fit(X)` lặp gán điểm cho tâm gần nhất và dịch tâm về trung bình nhóm đến khi đạt điều kiện dừng. `may.inertia_` chứa tổng cuối của nghiệm đã chọn. Dấu gạch dưới cuối thường chỉ kết quả có sau học.
- `append` thêm một số vào cuối dãy. `round(..., 2)` chỉ rút gọn khi in. Đường vẽ dùng số đầy đủ.

## 3. Đọc cả hình to và vùng phóng

**Dòng 14–22**

```python
print("Số cụm khi sinh dữ liệu", len(set(y)))
hinh, (trai, phai) = plt.subplots(1, 2, figsize=(10, 4))
trai.plot(cac_k, inertia, "o-")
trai.set(xticks=cac_k, title="500 điểm", ylabel="Inertia")
phai.plot(cac_k[3:], inertia[3:], "o-")
phai.set(xticks=cac_k[3:], title="Phóng to từ K = 4")
hinh.supxlabel("Số cụm K")
hinh.tight_layout()
plt.show()
```

`set(y)` gom nhãn trùng thành một giá trị, `len` đếm số nguồn thật. `subplots(1, 2)` tạo hai ô. `"o-"` vẽ chấm tròn nối bằng đoạn thẳng. `xticks` đặt các vạch tại K nguyên. Cú pháp `[3:]` bỏ ba phần tử đầu, nên ô phải bắt đầu tại K = 4 ở cả hai dãy. Hai ô dùng lại cùng kết quả. `supxlabel` đặt tên trục chung, `tight_layout` chỉnh khoảng cách và `show` hiển thị.

[![Đường trái giảm mạnh rồi phẳng. Phóng từ K bằng 4 cho thấy mức giảm từ 4 lên 5 lớn hơn hẳn những bước kế.](../hinh/elbow.png)](../hinh/elbow.png)

```text
1 29313.84
2 13982.44
3 3052.79
4 931.28
5 340.97
6 314.25
7 289.9
8 263.13
9 240.31
10 214.35
Số cụm khi sinh dữ liệu 5
```

Hãy lấy hai hàng liên tiếp, lấy số trước trừ số sau.

| Bước | Mức giảm xấp xỉ | Diễn giải |
|---|---:|---|
| 3 → 4 | 2.121,51 | Tách thêm một nhóm giúp giảm nhiều |
| 4 → 5 | 590,31 | Vẫn giảm hơn 63% so với K = 4 |
| 5 → 6 | 26,72 | Chỉ giảm khoảng 7,8% so với K = 5 |
| 6 → 7 | 24,35 | Lợi ích đã nhỏ tương tự bước trước |

Ở ô trái, giá trị gần 30 nghìn tại K = 1 ép phần cuối sát trục. Ô phải cho thấy sau K = 5 mức cải thiện chỉ còn vài chục đơn vị. Chọn **K = 5** là một lựa chọn hợp lý, trùng với năm nguồn ban đầu. K = 10 có số nhỏ hơn nhưng đòi hỏi mô tả gấp đôi số tâm so với K = 5.

**Vấn đáp. Inertia có luôn giảm nghiêm ngặt?** Ở nghiệm tối ưu, thêm tâm không làm tăng tổng vì có thể giữ cách biểu diễn cũ hoặc tách nhỏ một nhóm. Nếu đã bằng 0 thì không giảm thêm được. Thuật toán thực tế có thể dừng ở nghiệm cục bộ khác nhau, nên nhiều lần khởi tạo chỉ giúp giảm rủi ro.

<details>
<summary>Nếu tăng độ phân tán từ 0,6 lên 3, có nhất thiết nhìn thấy khuỷu ở 5 không?</summary>

Không. Các đám có thể chồng lấn nên năm nguồn sinh không còn tạo năm vùng rõ ràng. Hãy thay `cluster_std` và kiểm tra mức giảm quanh K = 5. Nếu không có chỗ gãy rõ, cần thêm thông tin về mục đích gom nhóm hoặc chỉ số khác.

</details>

Xem [bài 5](bai_05_khoi_tao_k_means.md) để quan sát riêng ảnh hưởng của lần chọn tâm đầu.
