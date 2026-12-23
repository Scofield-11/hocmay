# Bài 4.26 · Tự huấn luyện mạng nơ-ron nhiều tầng

[Đề PDF trang 19 · trang in 18](../../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=19) · [Mở chương trình](bai_26_mang_no_ron_tu_viet.py) · [Cách cài và mục lục](../README.md) · [Mô phỏng · Quy tắc dây chuyền và lan truyền ngược](../../index.html#/chuong/3/ly-thuyet/backprop/thu-nghiem)

Hai công tắc điều khiển một bóng đèn. Đèn sáng khi **đúng một** công tắc bật. Cả hai cùng tắt hoặc cùng bật thì đèn tắt. Bốn câu trả lời là 0, 1, 1, 0. Quy tắc này gọi là XOR. Nếu vẽ bốn góc hình vuông, hai góc sáng nằm chéo nhau. Một đường thẳng không thể tách riêng chúng. Ta cần kết hợp nhiều phép tính có thể uốn quan hệ giữa đầu vào và đầu ra.

Đề yêu cầu tự viết quá trình học. Chương trình dùng NumPy để tính số. Ta sẽ tự tạo trọng số, truyền xuôi, tính độ dốc và cập nhật. Cùng hàm học còn giải được bài ba lớp và bài dự đoán hai số.

Từ thư mục `van_dap`, chạy lệnh sau trong PowerShell. Nếu mới dùng Python, xem [cách chuẩn bị](../README.md) trước.

```powershell
.\.venv\Scripts\python.exe -X utf8 .\chuong_4\bai_26_mang_no_ron_tu_viet.py
```

## 1. Đọc sơ đồ trước khi đọc hàm

[![Mỗi hàng có hai đầu vào, qua hai tầng ẩn bốn và ba nơ-ron, ra một xác suất. Chiều ngược đưa tín hiệu lỗi về trước.](../hinh/mang_no_ron_tu_viet.png)](../hinh/mang_no_ron_tu_viet.png)

Đi từ trái sang phải. Một chấm là một nơ-ron, tức một phép gộp nhiều số thành một số. Mỗi dây mang một hệ số nhân gọi là trọng số (weight). Nơ-ron cộng các tích, cộng thêm một độ lệch (bias) rồi biến đổi kết quả. Tầng ở giữa được gọi là tầng ẩn vì đề chỉ cho ta dữ liệu đầu vào và đáp án cuối, không cho đáp án của từng chấm ở giữa.

Đọc lời gọi `fit(X, [0, 1, 1, 0], [4, 3], 1, True)` ở cuối trước. Ta đưa vào bốn hàng, đáp án, danh sách hai tầng ẩn, số đầu ra và cờ bật chế độ phân lớp. Mỗi hàng là một mẫu, khác quy ước cột mẫu trong bài tính tay 4.24.

| Đồ vật trong chương trình | Kích thước khi giải XOR | Cách đọc |
|---|---|---|
| `A[0]`, cũng là X | 4 × 2 | 4 lần thử, mỗi lần 2 công tắc |
| `W[0]` và `b[0]` | 2 × 4 và 4 số | 2 nguồn nối vào 4 nơ-ron, mỗi nơ-ron có độ lệch riêng |
| `A[1]` | 4 × 4 | 4 kết quả tầng ẩn đầu cho mỗi mẫu |
| `W[1]` và `A[2]` | 4 × 3 và 4 × 3 | Hai bảng trùng kích thước tình cờ. Hàng ở W là nguồn, hàng ở A là mẫu |
| `W[2]` và `A[3]` | 3 × 1 và 4 × 1 | 3 dây vào một đầu ra, mỗi mẫu nhận một xác suất |

## 2. Đi từ dữ liệu đến dự đoán

**Dòng 1–8**

```python
import numpy as np


def truyen_xuoi(X, W, b, phan_lop):
    A = [X]
    for i in range(len(W) - 1):
        z = A[-1] @ W[i] + b[i]
        A.append(np.tanh(z))
```

`def` đặt tên hàm. `A = [X]` khởi tạo danh sách chứa bảng đầu vào. `A[-1]` lấy bảng mới nhất. `append` đặt thêm bảng sau cùng. Giữ lại các bảng cũ để tính ngược về sau. `len(W)` là số bộ dây. Với 3 bộ, `range(len(W) - 1)` cho i = 0, 1, để riêng bộ cuối.

Dấu `@` nhân hai bảng. Chọn một hàng bên trái và một cột bên phải, nhân từng cặp rồi cộng. Ở lần học đầu với hạt 42, mẫu thứ ba [1,0] đi vào nơ-ron đầu tiên. Hai trọng số trong cột đầu lần lượt là 0,21547 và −1,37959. Tổng z = 1 × 0,21547 + 0 × (−1,37959) + 0 = 0,21547. Độ lệch của một nơ-ron dùng chung cho mọi hàng.

`tanh` (tang hyperbol) đổi z thành (exp(2z) − 1)/(exp(2z) + 1). `exp(t)` là e mũ t với e ≈ 2,71828. Kết quả ở đây khoảng 0,21219. Hàm này nén số về giữa −1 và 1. Nếu chỉ nhân và cộng qua nhiều tầng, các bước đó gộp lại được thành một phép nhân và cộng. Bước cong này giúp mạng học XOR.

**Dòng 10–18**

```python
    z = A[-1] @ W[-1] + b[-1]
    if not phan_lop:
        A.append(z)
    elif z.shape[1] == 1:
        A.append(1 / (1 + np.exp(-z)))
    else:
        e = np.exp(z - z.max(axis=1, keepdims=True))
        A.append(e / e.sum(axis=1, keepdims=True))
    return A
```

Cùng một tổng cuối z, cách hiểu phụ thuộc câu hỏi.

| Câu hỏi | Nhánh đi qua | Ví dụ để tự tính |
|---|---|---|
| Muốn dự đoán số, kể cả số âm | `not phan_lop` giữ nguyên z | Tổng và hiệu có thể là [1,−1]. Ép vào [0,1] sẽ mất khả năng trả −1 |
| Chỉ muốn xác suất lớp 1 | Một cột, dùng sigmoid σ(z) = 1/(1 + exp(−z)) | z = 0 cho xác suất 1/2. z lớn dương nghiêng về 1 |
| Muốn chọn một trong nhiều lớp | Nhiều cột, dùng softmax | Với [0,0,0], ba số mũ đều là 1, chia tổng 3 được ba phần bằng nhau |

`axis=1` xử lý theo chiều ngang, riêng từng hàng. `keepdims=True` giữ mỗi tổng thành một cột để chia đúng hàng. Trừ số lớn nhất trước khi lấy mũ tránh tạo số quá lớn. Tất cả số mũ cùng chia cho một hệ số nên tỉ lệ giữ nguyên. `return A` trả mọi tầng, muốn riêng dự đoán thì lấy `[-1]`.

## 3. Chuẩn bị đáp án và các dây nối

**Dòng 21–27**

```python
def fit(X, y, tang_an, so_dau_ra, phan_lop, toc_do=0.1, so_luot=3000):
    X = np.asarray(X, dtype=float)
    y = np.asarray(y)
    if phan_lop and so_dau_ra > 1:
        Y = np.eye(so_dau_ra)[y]
    else:
        Y = y.reshape(len(X), so_dau_ra)
```

`np.asarray(..., dtype=float)` cho phép làm việc với số thập phân. `len(X)` đếm hàng. Quy ước dữ liệu đáp án cần tuân thủ khi tự thay.

- Nhị phân dùng một đầu ra và dãy 0, 1. `reshape(4, 1)` xếp bốn đáp án thành một cột. Nếu để dãy ngang một chiều, khi trừ bảng 4 × 1 NumPy có thể tạo nhầm bảng 4 × 4.
- Ba lớp dùng nhãn nguyên 0, 1, 2, một nhãn mỗi hàng. `np.eye(3)` tạo bảng có 1 trên đường chéo và 0 ở chỗ khác. Dùng nhãn 2 để lấy hàng thứ ba, được [0,0,1]. Cách mã hóa này gọi là one-hot. Chỉ cột của lớp đúng mang số 1, mọi cột khác mang số 0. Nếu dữ liệu ghi 1, 2, 3 thì cần trừ 1 trước.
- Hồi quy có hai đầu ra cần đúng hai giá trị thật trên mỗi hàng, chẳng hạn tổng và hiệu. `so_dau_ra` phải khớp số giá trị.

**Dòng 29–34**

```python
    kich_thuoc = [X.shape[1], *tang_an, so_dau_ra]
    rng = np.random.default_rng(42)
    W, b = [], []
    for vao, ra in zip(kich_thuoc, kich_thuoc[1:]):
        W.append(rng.normal(0, 1 / np.sqrt(vao), (vao, ra)))
        b.append(np.zeros(ra))
```

Dấu `*` trong danh sách mở các phần tử của `tang_an`, nên kích thước trở thành [2,4,3,1]. `zip` ghép dãy này với chính nó bỏ số đầu, tạo (2,4), (4,3), (3,1). Với mỗi cặp, sinh bảng trọng số ngẫu nhiên có trung bình phân phối 0, độ lệch chuẩn 1/√số đầu vào. Chia như thế giúp tổng nhiều tích không tăng quá nhanh chỉ vì có nhiều dây. Hạt 42 cho phép lặp lại. Các trọng số khác nhau phá đối xứng, tránh để các nơ-ron học y hệt nhau. Độ lệch có thể khởi đầu bằng 0.

## 4. Vì sao phải truyền ngược?

**Dòng 36–38**

```python
    for luot in range(so_luot):
        A = truyen_xuoi(X, W, b, phan_lop)
        delta = (A[-1] - Y) / len(X)
```

Một lượt học (epoch) dùng cả bốn mẫu để sửa một lần. Lan truyền xuôi tạo dự đoán. Lan truyền ngược (backpropagation) tính nếu tăng nhẹ một tham số, giữ các tham số khác cố định, thì lỗi thay đổi theo hướng nào và bao nhiêu. Các độ dốc gom lại thành gradient. Khi độ dốc dương, **giảm** tham số một chút sẽ giúp giảm lỗi tại chỗ.

Tại sao cả ba bài đều có công thức `delta = (A[-1] - Y) / len(X)`? Đây là độ dốc theo **tổng z cuối**, sau khi kết hợp đúng hàm đầu ra với cách chấm lỗi. Gọi p là dự đoán, y là đáp án, N là số mẫu.

- Hồi quy dùng nửa tổng bình phương sai lệch các đầu ra, lấy trung bình theo mẫu. Đạo hàm của (p − y)²/2 là p − y, mà p = z.
- Nhị phân dùng lỗi entropy chéo −y ln p − (1−y) ln(1−p). Đạo hàm theo p bằng (p−y)/(p(1−p)). Sigmoid có đạo hàm p(1−p). Nhân hai phần, còn p−y.
- Nhiều lớp dùng âm logarit xác suất lớp đúng. Có thể viết lỗi là ln(tổng exp(z)) trừ z của lớp đúng. Đạo hàm số hạng đầu theo cột j là exp(zⱼ)/tổng exp(z), chính là pⱼ. Số hạng sau trừ thêm 1 tại cột đúng. Kết quả là pⱼ−yⱼ.

Lấy trung bình theo N nên chia N đúng một lần. Nếu đổi sang một cách chấm khác, cần tính lại dòng này.

**Dòng 39–46**

```python
        for i in reversed(range(len(W))):
            dW = A[i].T @ delta
            db = delta.sum(axis=0)
            if i > 0:
                delta = (delta @ W[i].T) * (1 - A[i] ** 2)
            W[i] -= toc_do * dW
            b[i] -= toc_do * db
    return W, b
```

`reversed(range(len(W)))` đi 2, 1, 0. Khi đi lùi qua một tầng, mỗi dây ảnh hưởng nhiều mẫu. `.T` đổi hàng thành cột để cộng các đóng góp của cùng một dây. `db` cộng theo chiều dọc vì b được cộng nguyên vẹn vào mỗi mẫu.

**Theo dõi đúng dây đầu tiên của tầng cuối trong lượt đầu.** Các số dưới đây làm tròn sau khi tính.

| Mẫu | Giá trị nguồn ở `A[2]` cột đầu | p | y | δ = (p−y)/4 |
|---|---:|---:|---:|---:|
| 00 | 0 | 0,50000 | 0 | 0,12500 |
| 01 | −0,14743 | 0,37133 | 1 | −0,15717 |
| 10 | −0,38906 | 0,48449 | 1 | −0,12888 |
| 11 | −0,40075 | 0,37157 | 0 | 0,09289 |

Nhân cột nguồn với cột δ theo hàng rồi cộng. Ta được 0 + 0,02317 + 0,05014 − 0,03722 ≈ 0,03609. Đây là ô đầu của `dW`, bảng 3 × 1. Cộng riêng δ được `db` ≈ −0,06815. Với tốc độ học 0,1, trọng số mới bằng −0,10673 − 0,1 × 0,03609 ≈ −0,11034. Độ lệch mới bằng 0 − 0,1 × (−0,06815) ≈ 0,00682.

Trước khi sửa W, tính tín hiệu cho tầng trước nếu còn tầng ẩn. `delta @ W[i].T` chia ảnh hưởng về các đường đi vào, theo trọng số cũ. `1 - A[i] ** 2` là đạo hàm của tanh. Dấu `*` nhân từng ô tương ứng. Nếu một nơ-ron đã gần 1 hoặc −1, hệ số này gần 0 nên tín hiệu sửa truyền về yếu. Đưa dòng cập nhật W lên trước sẽ trộn trọng số của hai thời điểm. Sau 3.000 lượt, trả cả W lẫn b.

## 5. Ba lần gọi độc lập

**Dòng 49–61**

```python
if __name__ == "__main__":
    X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])
    W, b = fit(X, [0, 1, 1, 0], [4, 3], 1, True)
    p = truyen_xuoi(X, W, b, True)[-1]
    print("Xác suất XOR", p.ravel().round(3))
    print("Nhãn XOR", (p.ravel() >= 0.5).astype(int))

    W, b = fit(X, [0, 1, 1, 2], [4], 3, True)
    p = truyen_xuoi(X, W, b, True)[-1]
    print("Ba lớp", p.argmax(axis=1))

    W, b = fit(X, [[0, 0], [1, -1], [1, 1], [2, 0]], [5], 2, False)
    print("Tổng và hiệu", truyen_xuoi(X, W, b, False)[-1].round(2))
```

Khi chạy tệp trực tiếp, khối cuối tạo bốn mẫu. Mỗi lệnh `fit` tạo một mạng mới. `ravel` trải cột thành dãy, so với 0,5 được đúng hoặc sai, `astype(int)` đổi thành 1 hoặc 0. Với ba lớp, `argmax(axis=1)` tìm **vị trí** số lớn nhất mỗi hàng. Ở lần cuối, cặp [0,1] có tổng 1 và hiệu −1.

```text
Xác suất XOR [0.001 0.998 0.998 0.003]
Nhãn XOR [0 1 1 0]
Ba lớp [0 1 1 2]
Tổng và hiệu [[-0.01 -0.01]
 [ 1.01 -0.99]
 [ 1.01  1.01]
 [ 1.99 -0.01]]
```

XOR khớp cả bốn nhãn. Ba lớp biểu diễn số công tắc bật nên [1,1] thuộc lớp 2. Hồi quy cho giá trị gần đúng, sai lệch khoảng 0,01 là hợp lý khi dừng ở số lượt cố định. Đây là kiểm tra khả năng học trên bảng nhỏ, chưa đo khả năng dự đoán mẫu chưa gặp. Với dữ liệu khác, chuẩn hóa cột đầu vào và thử giảm `toc_do` nếu lỗi tăng hoặc số mũ tràn.

## Tập trả lời

**Truyền ngược có tự chọn tốc độ học không?** Nó tính độ dốc. Hai dòng trừ đi `toc_do` nhân độ dốc mới thực hiện hạ gradient (Gradient Descent).

**Đổi thành ba tầng ẩn được không?** Thay `[4, 3]` bằng `[6, 4, 3]`. Vòng tạo tham số và vòng lặp ngược đều đọc số tầng từ danh sách. Để trống `[]` chỉ còn phép tính ra cuối, không đủ để phân tách XOR.

<details>
<summary>Tự thử. Đầu vào có 2 cột, tầng ẩn [4,3], đầu ra 1. Có bao nhiêu tham số kể cả độ lệch?</summary>

Bộ đầu có 2 × 4 + 4 = 12. Bộ giữa có 4 × 3 + 3 = 15. Bộ cuối có 3 × 1 + 1 = 4. Tổng 31. Tăng số mẫu không làm tăng số tham số của kiến trúc này.

</details>

Chuyển sang [hồi quy](bai_27_mang_no_ron_hoi_quy.md) và [phân lớp](bai_28_mang_no_ron_phan_lop.md) để học cách kiểm tra dữ liệu mới.
