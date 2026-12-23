# Chương 7 · Bài 2 · Tự viết MyKMeans và tính chỉ số Rand

[Đề PDF trang 33 · trang in 32](../../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=33) · [Mở chương trình](bai_02_k_means_tu_viet.py) · [Cách cài và mục lục](../README.md) · [Mô phỏng · Gán điểm và cập nhật tâm](../../index.html#/chuong/6/ly-thuyet/kmeans/thu-nghiem)

Giấu tên loài của 150 bông hoa. Chỉ giữ chiều dài và chiều rộng đài hoa, ta có thể xếp chúng vào ba nhóm gần giống ba loài thật đến mức nào?

K-means gom các điểm gần nhau quanh K tâm. Ở đây K = 3 vì muốn so với ba loài Iris. Máy chỉ sử dụng hai số đo để gom nhóm. Sau khi học xong mới mở nhãn thật để đối chiếu.

Từ thư mục `van_dap`, chạy lệnh sau trong PowerShell. Nếu mới dùng Python, xem [cách chuẩn bị](../README.md) trước.

```powershell
.\.venv\Scripts\python.exe -X utf8 .\chuong_7\bai_02_k_means_tu_viet.py
```

## 1. Chọn ba tâm đầu tiên

**Dòng 1–12**

```python
import numpy as np
import matplotlib.pyplot as plt
from sklearn.datasets import load_iris
from sklearn.metrics import rand_score


class MyKMeans:
    def fit(self, X, K, max_iters=100):
        X = np.asarray(X, dtype=float)
        rng = np.random.default_rng(42)
        vi_tri = rng.choice(len(X), K, replace=False)
        tam = X[vi_tri]
```

`np` hỗ trợ tính toán, `plt` dùng để vẽ. Hai công cụ scikit-learn chỉ mở bảng hoa và chấm chỉ số Rand. Lớp `MyKMeans` tự thực hiện các bước tìm tâm và gán nhóm. `self` chỉ chiếc máy hiện tại. `fit(X, K, max_iters=100)` nhận bảng số, số cụm và giới hạn số lượt. Số cụm K phải nằm từ 1 đến số hàng của X. Nên có ít nhất K vị trí phân biệt.

`np.asarray(..., dtype=float)` cho phép giữ trung bình có phần lẻ. `rng.choice` chọn K vị trí dòng khác nhau, `replace=False` nghĩa là đã lấy thì không bốc lại chính dòng ấy. Các dòng khác nhau vẫn có thể có tọa độ giống nhau. Hạt 42 giúp người đọc tái hiện ba tâm ban đầu.

| Tâm | Dài đài (cm) | Rộng đài (cm) | Bình phương khoảng cách từ bông đầu (5,1 và 3,5) |
|---|---:|---:|---|
| 0 | 5,1 | 2,5 | 0² + 1² = 1 |
| 1 | 4,3 | 3,0 | 0,8² + 0,5² = 0,89 |
| 2 | 6,4 | 3,2 | (−1,3)² + 0,3² = 1,78 |

Số nhỏ nhất 0,89 nằm ở hàng tâm 1. Bông đầu vào cụm 1. Lấy căn cả ba số sẽ giữ nguyên thứ tự, nên ta bỏ được bước căn.

## 2. Một lượt có hai nửa

**Dòng 13–25**

```python
        for luot in range(max_iters):
            nhan = self.gan_nhom(X, tam)
            tam_moi = tam.copy()
            for k in range(K):
                nhom = X[nhan == k]
                if len(nhom) > 0:
                    tam_moi[k] = nhom.mean(axis=0)
            if np.array_equal(tam, tam_moi):
                break
            tam = tam_moi
        self.cluster_centers_ = tam
        self.labels_ = self.gan_nhom(X, tam)
        return self
```

`range(max_iters)` đặt giới hạn phòng vòng lặp quá dài. Lệnh `self.gan_nhom` tìm tâm gần nhất cho cả 150 hàng. `tam.copy()` tạo bảng riêng để chỉnh. Nếu viết `tam_moi = tam` thì cả hai tên cùng trỏ vào một bảng, sửa một bên sẽ làm bên kia đổi theo và phép kiểm tra bằng nhau mất tác dụng.

`X[nhan == k]` giữ những bông đang mang số cụm k. `mean(axis=0)` tính trung bình dọc từng cột. Chẳng hạn hai bông [5,3] và [7,4] cho tâm [(5+7)/2,(3+4)/2] = [6,3.5]. Tâm không nhất thiết là một bông có thật. Nếu nhóm rỗng, không có mẫu số để chia. Dòng `if len(nhom) > 0` giữ tâm cũ trong trường hợp đó. Cách xử lý đơn giản này có thể để lại cụm trống nếu nhiều điểm trùng.

| Lượt với dữ liệu thật | Số bông ở cụm 0, 1, 2 | Tâm 1 sau lấy trung bình |
|---|---|---|
| 1 | 39, 32, 79 | (4,8406 và 3,3687) |
| 2 | 36, 48, 66 | (5,0000 và 3,4396) |
| 7 | 53, 50, 47 | (5,0060 và 3,4280) |
| 8 | 53, 50, 47 | Cả ba tâm đều không đổi |

`np.array_equal` kiểm tra từng tọa độ. Khi mọi tọa độ giữ nguyên, `break` dừng. Nếu chưa dừng, lấy tâm mới cho vòng sau. Sau vòng lặp, lưu tâm vào `cluster_centers_` và gán lại `labels_` theo chính các tâm đã lưu. Việc gán lại hữu ích nếu chạm giới hạn số lượt trước khi ổn định. `return self` trả về máy vừa học.

## 3. Bên trong hàm gán nhãn

**Dòng 27–32**

```python
    def gan_nhom(self, X, tam):
        khoang_cach = []
        for mot_tam in tam:
            binh_phuong = ((X - mot_tam) ** 2).sum(axis=1)
            khoang_cach.append(binh_phuong)
        return np.argmin(khoang_cach, axis=0)
```

Một tâm có 2 số. `X - mot_tam` trừ hai số ấy khỏi mỗi hàng của bảng 150 × 2. `** 2` bình phương từng ô, `sum(axis=1)` cộng ngang thành 150 khoảng cách bình phương. `append` thêm cả dãy vào danh sách. Sau ba lần, mỗi hàng của bảng khoảng cách ứng với một tâm, mỗi cột ứng với một bông. `argmin(axis=0)` nhìn dọc từng cột và trả **vị trí** nhỏ nhất. Hòa thì lấy vị trí đầu. Nếu dùng `min` theo cột ta nhận giá trị 0,89. Hàm `argmin` cho nhãn 1.

## 4. So cụm với loài mà không cần khớp tên

**Dòng 35–40**

```python
if __name__ == "__main__":
    hoa = load_iris()
    X = hoa.data[:, :2]
    may = MyKMeans().fit(X, 3)
    print("Ba tâm", may.cluster_centers_.round(3))
    print("Rand index", round(rand_score(hoa.target, may.labels_), 4))
```

Khối `__main__` chạy ví dụ khi mở đúng tệp. `hoa.data[:, :2]` lấy mọi hàng và chỉ hai cột đầu. `fit(X, 3)` hoàn toàn không nhận `hoa.target`. `round(3)` làm tròn tâm khi in. `rand_score` mới dùng nhãn thật.

Chỉ số Rand (Rand Index, RI) xét **từng cặp** bông. Nếu hai bông cùng loài và cùng cụm, tính một lần đồng ý. Nếu khác loài và khác cụm, cũng đồng ý. Hai trường hợp còn lại là bất đồng. Ví dụ tên thật [A,A,B] và số cụm [1,1,0] khớp cả ba cặp dù chữ và số khác nhau. Nếu máy trả [1,0,0], chỉ cặp gồm phần tử thứ nhất và phần tử thứ ba còn đúng quan hệ khác nhóm, nên RI = 1/3.

**Dòng 42–56**

```python
    hinh, (trai, phai) = plt.subplots(1, 2, figsize=(10, 4), sharey=True)
    for k, dau in enumerate(["o", "^", "s"]):
        loai = X[hoa.target == k]
        nhom = X[may.labels_ == k]
        trai.scatter(loai[:, 0], loai[:, 1], marker=dau, label=hoa.target_names[k])
        phai.scatter(nhom[:, 0], nhom[:, 1], marker=dau, label=f"Cụm {k}")
    tam = may.cluster_centers_
    phai.scatter(tam[:, 0], tam[:, 1], color="black", marker="X", s=100, label="Tâm")
    trai.set(title="Loài thật", ylabel="Rộng đài hoa (cm)")
    phai.set_title("K-means chỉ thấy hai số đo")
    for o in [trai, phai]:
        o.set_xlabel("Dài đài hoa (cm)")
        o.legend()
    hinh.tight_layout()
    plt.show()
```

Hai ô cùng trục tung. `enumerate` ghép số thứ tự với ký hiệu. `scatter` vẽ đúng vị trí từng bông, bên trái tô theo loài, bên phải theo cụm. Dấu X đen là tâm. `legend` gắn tên và `show` mở hình. Không ghép trực tiếp hai nhóm chỉ vì cùng màu.

[![Hai biểu đồ cùng số đo. Nhóm đài ngắn và rộng tách rõ hơn hai loài còn lại. Ba dấu X là tâm.](../hinh/k_means_tu_viet.png)](../hinh/k_means_tu_viet.png)

```text
Ba tâm [[5.774 2.692]
 [5.006 3.428]
 [6.813 3.074]]
Rand index 0.8236
```

Có 150 × 149/2 = 11.175 cặp không lặp. Hai cách chia đồng ý ở 9.204 cặp nên RI ≈ 0,8236. **Không thể diễn giải thành 82,36% số bông được gọi đúng tên.** Hai loài có số đo chồng lấn, còn K-means cố giảm tổng bình phương khoảng cách đến tâm.

**Vấn đáp. Tại sao lại lấy trung bình?** Với một cụm cố định, dời tâm khỏi trung bình một khoảng d làm tổng bình phương tăng thêm số điểm nhân d². Bởi vậy bước cập nhật chọn trung bình.

<details>
<summary>Đổi mọi nhãn 0 thành 2 và 2 thành 0 cùng lúc thì RI thay đổi không?</summary>

Không. Mọi cặp cùng cụm vẫn cùng cụm, mọi cặp khác cụm vẫn khác cụm. Chỉ tên cụm thay đổi.

</details>

Nếu chưa biết K, xem [bài 3](bai_03_elbow.md).
