# Chương 7 · Bài 7 · Tự viết MyDBSCAN và đối chiếu kết quả

[Đề PDF trang 34 · trang in 33](../../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=34) · [Mở chương trình](bai_07_dbscan_tu_viet.py) · [Cách cài và mục lục](../README.md) · [Mô phỏng · DBSCAN và cấu trúc theo mật độ](../../index.html#/chuong/6/ly-thuyet/dbscan/thu-nghiem)

Có hai vùng đông người cách nhau bằng một khoảng trống. Một người đứng lẻ ở mép đám đông có được tính vào nhóm không? Người đó có đủ sức nối tiếp nhóm sang nơi khác không? DBSCAN tách hai câu hỏi này bằng khái niệm điểm lõi và điểm biên.

DBSCAN (Density-Based Spatial Clustering of Applications with Noise) là cách gom nhóm theo mật độ, có thể để riêng các điểm nhiễu. Đề yêu cầu viết lớp `MyDBSCAN` từ đầu rồi đối chiếu với phiên bản thư viện. Lớp chỉ dùng NumPy. Phần chạy thử bên dưới mới nhập thuật toán có sẵn để chấm chéo.

Từ thư mục `van_dap`, chạy lệnh sau trong PowerShell. Nếu mới dùng Python, xem [cách chuẩn bị](../README.md) trước.

```powershell
.\.venv\Scripts\python.exe -X utf8 .\chuong_7\bai_07_dbscan_tu_viet.py
```

## 1. Thử bằng năm điểm trên một đường thẳng

[![Với bán kính 1 và cần 3 điểm, 1 và 2 là lõi, 0 và 3 là biên, 8 là nhiễu.](../hinh/dbscan_tu_viet.png)](../hinh/dbscan_tu_viet.png)

Dùng ví dụ riêng [0,1,2,3,8], bán kính ε = 1 và minPts = 3. Khoảng cách một chiều là trị tuyệt đối của hiệu. Một điểm **tính cả chính nó**. Đúng bằng ε vẫn tính là gần.

| Vị trí | Các vị trí trong bán kính | Đếm | Kết luận |
|---:|---|---:|---|
| 0 | 0, 1 | 2 | Biên vì gần lõi 1 |
| 1 | 0, 1, 2 | 3 | Lõi |
| 2 | 1, 2, 3 | 3 | Lõi |
| 3 | 2, 3 | 2 | Biên vì gần lõi 2 |
| 8 | 8 | 1 | Nhiễu vì không gần lõi nào |

Lõi (core) có đủ hàng xóm để đi tiếp. Biên (border) ở gần lõi nhưng không đủ hàng xóm để mở rộng từ chính nó. Nhiễu (noise) còn lại sau khi mở rộng hết. Kết quả mong đợi là [0,0,0,0,−1]. Số 0 ở đây là mã nhóm đầu tiên.

## 2. Dựng bảng khoảng cách và tìm lõi

**Dòng 1–10**

```python
import numpy as np


class MyDBSCAN:
    def fit(self, X, eps, minPts):
        X = np.asarray(X, dtype=float)
        n = len(X)
        khoang_cach = np.zeros((n, n))
        for i in range(n):
            khoang_cach[i] = np.sqrt(((X - X[i]) ** 2).sum(axis=1))
```

`class` mô tả một kiểu máy. `fit` thực hiện gom nhóm. `self` giữ kết quả của máy hiện tại. `X` phải có mỗi điểm trên một hàng. Với ví dụ một chiều cần truyền `[[0],[1],[2],[3],[8]]`. `dtype=float` cho phép tính khoảng cách thập phân.

`n = len(X)` đếm hàng. `zeros((n,n))` cấp bảng vuông. Ô hàng i cột j chứa khoảng cách giữa hai điểm đó. Với 5 điểm, hàng của vị trí 1 là [1,0,1,2,7]. Đường chéo luôn bằng 0, hai phía đối xứng.

Trong hai chiều, khoảng cách từ [1,2] đến [4,6] là √((4−1)²+(6−2)²) = 5. `X - X[i]` trừ tọa độ điểm i khỏi từng hàng, `** 2` bình phương, `sum(axis=1)` cộng ngang từng hàng, `sqrt` lấy căn. Mỗi lượt điền được một hàng n số.

**Dòng 12–15**

```python
        gan = khoang_cach <= eps
        loi = gan.sum(axis=1) >= minPts
        nhan = np.full(n, -1)
        so_cum = 0
```

`gan` là bảng đúng/sai. Hàng [1,0,1,2,7] với ε = 1 thành [đúng,đúng,đúng,sai,sai]. `sum(axis=1)` đếm đúng như 1 và sai như 0 nên có 3. `>= minPts` đánh dấu lõi. `np.full` đặt mọi nhãn là −1, ban đầu nghĩa là chưa được gán. Khi kết thúc mới có thể kết luận các −1 là nhiễu.

## 3. Mở rộng từ một lõi

**Dòng 16–31**

```python
        for i in range(n):
            if not loi[i] or nhan[i] != -1:
                continue
            nhan[i] = so_cum
            cho_xet = [i]
            while cho_xet:
                diem = cho_xet.pop()
                for j in np.flatnonzero(gan[diem]):
                    if nhan[j] == -1:
                        nhan[j] = so_cum
                        if loi[j]:
                            cho_xet.append(j)
            so_cum += 1
        self.labels_ = nhan
        self.core_mask_ = loi
        return self
```

- Vòng ngoài `for i` tìm lõi chưa thuộc cụm nào. `continue` bỏ qua điểm không phải lõi hoặc đã nhận nhãn. Bỏ qua điểm biên lúc này vẫn cho phép nhận nó về sau.
- Gắn nhãn ngay khi phát hiện lõi đầu và lập `cho_xet`. `while cho_xet` chạy khi danh sách còn phần tử. `pop()` rút phần tử cuối.
- `np.flatnonzero(gan[diem])` trả các vị trí có giá trị đúng trên hàng tương ứng. Chỉ nhận điểm chưa gắn nhãn. Đánh dấu **trước khi** đưa vào danh sách ngăn hai lõi thêm nhau vô hạn.
- Mọi hàng xóm chưa gán được nhận vào nhóm, chỉ lõi mới vào danh sách để tiếp tục tìm. Khi hết danh sách, tăng số cụm một lần. `labels_` giữ mã cho từng điểm, `core_mask_` giữ cờ lõi. `return self` trả máy đã có hai kết quả này.

Theo ví dụ, bỏ qua vị trí 0 trước. Từ 1 nhận 0 và 2 nhưng chỉ đưa 2 vào danh sách. Từ 2 nhận thêm 3. Điểm 3 là biên nên dừng. Điểm 8 giữ −1. Nếu một điểm biên chạm hai cụm mà không phải lõi, cách duyệt này giữ cụm gặp trước.

## 4. Kiểm tra trên 270 điểm hai chiều

**Dòng 34–49**

```python
if __name__ == "__main__":
    from sklearn.datasets import make_blobs
    from sklearn.cluster import DBSCAN
    from sklearn.metrics import adjusted_rand_score

    X, y = make_blobs(n_samples=240, centers=3, cluster_std=0.5, random_state=42)
    rng = np.random.default_rng(42)
    nhieu = rng.uniform(-12, 12, (30, 2))
    X = np.vstack([X, nhieu])
    a = MyDBSCAN().fit(X, eps=0.7, minPts=5)
    b = DBSCAN(eps=0.7, min_samples=5).fit(X)
    for ten, nhan in [("Tự viết", a.labels_), ("Thư viện", b.labels_)]:
        print(ten, "Số cụm", len(set(nhan) - {-1}), "Nhiễu", np.sum(nhan == -1))
    print("Số lõi", a.core_mask_.sum(), len(b.core_sample_indices_))
    print("Trùng điểm nhiễu", np.array_equal(a.labels_ == -1, b.labels_ == -1))
    print("ARI", adjusted_rand_score(a.labels_, b.labels_))
```

Khối `__main__` chỉ chạy khi mở trực tiếp tệp. `make_blobs` tạo 240 điểm quanh 3 tâm, độ lệch chuẩn 0,5. `uniform` tạo 30 điểm có mỗi tọa độ nằm trong khoảng từ −12 đến 12. `vstack` xếp nối thành 270 hàng. Không đưa nhãn gốc `y` vào hai máy. Cả hai dùng ε = 0,7 và ngưỡng 5, tham số thư viện có tên `min_samples`.

Bảng khoảng cách có 270² = 72.900 ô. Ở hàng đầu, bốn khoảng cách đầu xấp xỉ [0, 1,036, 9,846, 0,366]. Điểm thứ tư đủ gần. Xét cả hàng có 51 điểm trong bán kính nên điểm đầu là lõi. Cách lưu toàn bảng giúp kiểm tra từng phép tính, nhưng khi số điểm gấp 10 thì số ô gấp 100.

`set(nhan) - {-1}` loại mã nhiễu trước khi đếm cụm. `np.sum(nhan == -1)` đếm điểm nhiễu. Hai cách đếm lõi là cộng các cờ đúng và đếm danh sách chỉ số lõi của thư viện. `array_equal` đối chiếu chính xác vị trí nhiễu. ARI (Adjusted Rand Index, chỉ số Rand hiệu chỉnh) so các cặp điểm cùng hay khác nhóm có điều chỉnh phần trùng do ngẫu nhiên. ARI bằng 1 khi hai cách chia trùng nhau dù đổi tên nhóm. Trong phép chấm này −1 được tính như một nhãn nên ta kiểm tra riêng mặt nạ nhiễu.

```text
Tự viết Số cụm 3 Nhiễu 30
Thư viện Số cụm 3 Nhiễu 30
Số lõi 235 235
Trùng điểm nhiễu True
ARI 1.0
```

Có 270 − 235 − 30 = **5 điểm biên**. Hai chương trình nhất trí về cách chia. Thú vị là 30 điểm nhiễu được phát hiện chỉ gồm 28 điểm rải thêm và 2 điểm thuộc 240 hàng đầu. Có thể thêm `print(np.sum(a.labels_[:240] == -1))` và `print(np.sum(a.labels_[240:] != -1))` cùng mức thụt đầu dòng sau khi tạo a để kiểm tra, cả hai cho 2. Cách sinh và định nghĩa mật độ trả lời hai câu khác nhau.

**Vấn đáp. Tại sao không mở rộng từ mọi hàng xóm?** Nếu cho một chuỗi điểm biên thưa thớt tiếp tục kéo thêm hàng xóm, hai vùng vốn tách rời có thể bị nối qua vùng thưa.

<details>
<summary>Tự thử. Với năm vị trí ban đầu, giữ ε = 1 nhưng đặt minPts = 4 thì sao?</summary>

Không có hàng nào có đủ bốn điểm gần. Không có lõi để bắt đầu, cả năm hàng giữ nhãn −1.

</details>

Xem [bài 8 về hai vòng tròn](bai_08_dbscan_hai_vong_tron.md).
