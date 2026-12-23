# Bài 3.29 · Tự viết lớp Perceptron

[Đề PDF trang 14 · trang in 13](../../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=14) · [Mở chương trình](bai_29_perceptron.py) · [Cách cài và mục lục](../README.md) · [Mô phỏng · Perceptron và siêu phẳng phân tách](../../index.html#/chuong/3/ly-thuyet/pla/thu-nghiem)

Một khóa có hai công tắc. Chỉ khi cả hai cùng bật thì khóa mở. Nếu đưa cho máy bốn lần thử, máy có tự học được quy tắc ấy không?

| Công tắc trái | Công tắc phải | Nhãn cần học |
|---:|---:|---:|
| 0 | 0 | −1 |
| 0 | 1 | −1 |
| 1 | 0 | −1 |
| 1 | 1 | +1 |

Đây là phép AND. Một hàng là một mẫu. Hai số đầu là đặc trưng (feature), tức những gì máy được quan sát. Số cuối là nhãn (label), tức đáp án. Ta dùng quy ước **−1 và +1**. Với số thập phân ở cuối chương trình, hãy hình dung cảm biến đo mức bật gần 0 hoặc gần 1.

Từ thư mục `van_dap`, chạy lệnh sau trong PowerShell. Nếu mới dùng Python, xem [cách chuẩn bị](../README.md) trước.

```powershell
.\.venv\Scripts\python.exe -X utf8 .\chuong_3\bai_29_perceptron.py
```

## 1. Hiểu máy đang tìm gì

[![Đường 3x₁ + 2x₂ = 4 tách điểm (1,1) khỏi ba góc còn lại. Hai dấu sao là hai mẫu mới.](../hinh/perceptron.png)](../hinh/perceptron.png)

Bắt đầu từ góc trên bên phải. Với cặp (1, 1), lấy ba lần số trái cộng hai lần số phải, trừ 4. Kết quả 1 dương nên khóa mở. Với (1, 0) ta được −1 nên khóa đóng. Đường đen là nơi điểm bằng 0. Máy đã tìm được các số 3, 2, −4 bằng cách sửa sau từng mẫu.

## 2. Tạo máy và tạo bộ nhớ

**Dòng 1–8**

```python
import numpy as np


class Perceptron:
    def fit(self, X, y, so_luot=100):
        X = np.asarray(X)
        self.w = np.zeros(X.shape[1])
        self.b = 0
```

- `numpy` là thư viện tính dãy số, gọi tắt là `np`. `class` mô tả một kiểu máy. Khi viết `may = Perceptron()`, ta có một máy cụ thể. Tên `self` trong hàm chính là chiếc máy đang được gọi.
- `def fit` đặt tên cho công việc học. Người dùng viết `may.fit(X, y)`. Python tự truyền `may` vào chỗ `self`. `so_luot=100` cho phép bỏ qua tham số này khi gọi.
- `np.asarray` biến danh sách các hàng thành bảng số. `X.shape` trả về (4, 2). `[1]` lấy số thứ hai là 2. Mỗi cột cần một trọng số (weight), nên `np.zeros(2)` tạo [0, 0].
- `self.b` là độ lệch (bias). Thay đổi nó dời đường phân chia mà không cần đổi hướng. Nếu b luôn bằng 0, điểm (0, 0) luôn có điểm số 0. Giữ `w` và `b` trên `self` giúp `predict` dùng lại sau khi `fit` kết thúc.

## 3. Đọc hai vòng lặp từ ngoài vào trong

**Dòng 9–19**

```python
        for luot in range(so_luot):
            so_lan_sua = 0
            for x, nhan in zip(X, y):
                diem = x @ self.w + self.b
                if nhan * diem <= 0:
                    self.w += nhan * x
                    self.b += nhan
                    so_lan_sua += 1
            if so_lan_sua == 0:
                break
        return self
```

`range(100)` lần lượt cho 0 đến 99. Mỗi lượt đi hết bảng gọi là một epoch. `zip(X, y)` ghép hàng đầu với nhãn đầu, hàng kế với nhãn kế. Cần có đúng một nhãn cho mỗi hàng vì `zip` dừng theo dãy ngắn hơn. `so_lan_sua` được đưa về 0 **trước khi đi qua từng lượt**, rồi tăng sau mỗi lần sửa.

Với x = [x₁, x₂] và w = [w₁, w₂], dấu `@` nhân từng cặp rồi cộng. Điểm s = x₁w₁ + x₂w₂ + b. Tích nhãn × s dương khi hai dấu hợp nhau. Nếu sai dấu hoặc nằm trên đường biên, máy sửa. Dòng `self.w += nhan * x` tương đương lấy w cũ cộng nhãn nhân x, với tốc độ học bằng 1. Dòng sau cộng nhãn vào b.

**Lượt đầu**, đọc mỗi hàng từ trái sang phải. Dùng trọng số vừa sửa để tính hàng tiếp theo.

| x và nhãn | Điểm trước khi sửa | Nhãn × điểm | w và b sau khi xem |
|---|---:|---:|---|
| [0,0], −1 | 0 | 0 | [0,0], −1 |
| [0,1], −1 | 0 + 0 − 1 = −1 | 1 | [0,0], −1 |
| [1,0], −1 | 0 + 0 − 1 = −1 | 1 | [0,0], −1 |
| [1,1], +1 | 0 + 0 − 1 = −1 | −1 | [1,1], 0 |

Tại hàng cuối, w mới = [0,0] + 1 × [1,1] = [1,1]. Độ lệch mới = −1 + 1 = 0. Nếu chấm lại chính hàng đó, điểm từ −1 lên 2. Tuy nhiên (0,1) cũng lên 1 và sẽ bị đoán nhầm. Đây là lý do phải quay lại các hàng cũ.

Về tổng quát, sau khi sửa, điểm của chính mẫu x đổi thêm y × (x₁² + x₂² + 1). Nhãn dương đẩy điểm lên, nhãn âm đẩy xuống. Số 1 đến từ thay đổi của b. Khi hết một lượt mà bộ đếm vẫn 0, `break` rời vòng lặp. Nếu không đạt điều đó, máy dừng khi chạm giới hạn. `return self` trả lại máy vừa học.

## 4. Hỏi máy về dữ liệu mới

**Dòng 21–23**

```python
    def predict(self, X):
        diem = np.asarray(X) @ self.w + self.b
        return np.where(diem >= 0, 1, -1)
```

`predict` tính cả dãy điểm cùng lúc. `np.where(điều_kiện, 1, -1)` chọn 1 tại từng nơi điều kiện đúng, ngược lại chọn −1. Khi dự đoán phải có câu trả lời ở s = 0 nên ta quy ước chọn +1. Khi học, ngay cả một mẫu +1 ở s = 0 vẫn được sửa để đẩy nó ra khỏi biên.

**Dòng 26–33**

```python
if __name__ == "__main__":
    X = [[0, 0], [0, 1], [1, 0], [1, 1]]
    y = [-1, -1, -1, 1]
    may = Perceptron()
    may.fit(X, y)
    print("Trọng số", may.w, "Độ lệch", may.b)
    print("Bốn mẫu đã học", may.predict(X))
    print("Hai mẫu mới", may.predict([[0.1, 0.2], [0.9, 0.9]]))
```

Khối `if __name__ == "__main__"` chạy khi mở trực tiếp tệp. Nhờ vậy người khác có thể nhập lớp này để dùng mà không chạy thử khóa. Cặp ngoặc vuông ngoài gom nhiều mẫu, cặp bên trong chứa hai số của một mẫu. Bốn nhãn đi theo cùng thứ tự. `print` in giá trị sau khi học.

```text
Trọng số [3. 2.] Độ lệch -4
Bốn mẫu đã học [-1 -1 -1  1]
Hai mẫu mới [-1  1]
```

Kiểm lại hai mẫu mới. Tại `[0.1, 0.2]` ta được 3 × 0,1 + 2 × 0,2 − 4 = −3,3. Tại `[0.9, 0.9]` ta được 2,7 + 1,8 − 4 = 0,5. Hai dấu khớp kết quả. Bốn hàng đúng trong bài chỉ chứng minh máy khớp bảng nhỏ đã học.

## Vấn đáp và tự sửa lỗi

**Dùng nhãn 0 và 1 được không?** Nếu y = 0, tích y × s luôn bằng 0 và bước cộng y × x cũng bằng 0. Máy thấy cần sửa nhưng không dịch chuyển. Chuyển 0 thành −1 trước khi đưa vào lớp này.

**Tại sao cần giới hạn số lượt?** Thử đổi nhãn thành [−1, 1, 1, −1]. Hai góc chéo nhau cùng lớp. Không có một đường thẳng tách được hai cặp, máy có thể sửa mãi. Xem [mạng nhiều tầng ở 4.26](../chuong_4/bai_26_mang_no_ron_tu_viet.md).

<details>
<summary>Tự thử. Với w = [3,2] và b = −4, máy trả gì cho [1,0.5]? Nếu nhãn thật là −1 thì sửa ra sao?</summary>

Điểm bằng 3 + 1 − 4 = 0 nên dự đoán +1. Khi học, w mới = [3,2] − [1,0.5] = [2,1.5], b mới = −5. Điểm mới bằng 2 + 0,75 − 5 = −2,25. Dấu đã đúng.

</details>

Bài tiếp theo dùng [Perceptron trên một bảng lớn](bai_30_phan_lop_perceptron.md).
