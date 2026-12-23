# Bài 3.29 · Tự viết lớp Perceptron

[Đề PDF trang 14 · trang in 13](../../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=14) · [Mở chương trình](bai_29_perceptron.py) · [Cách cài và mục lục](../README.md) · [Mô phỏng · Perceptron và siêu phẳng phân tách](../../index.html#/chuong/3/ly-thuyet/pla/thu-nghiem)

Từ thư mục `van_dap`, chạy chương trình trong PowerShell:

```powershell
.\.venv\Scripts\python.exe -X utf8 .\chuong_3\bai_29_perceptron.py
```

---

## 1. Ý tưởng của bài toán Perceptron

### 1.1. Bài toán muốn giải quyết điều gì?
Ta có một bài toán **phân lớp nhị phân** (chia dữ liệu thành 2 nhóm: `0` và `1`). Ví dụ trong bài là phép toán **AND** — hình dung như một chiếc khóa có 2 công tắc $x_1, x_2$:
- `(0, 0)` → nhãn **`0`** (khóa đóng)
- `(0, 1)` → nhãn **`0`** (khóa đóng)
- `(1, 0)` → nhãn **`0`** (khóa đóng)
- `(1, 1)` → nhãn **`1`** (khóa mở — chỉ mở khi cả 2 công tắc cùng bật)

Thay vì viết luật cứng `if x1 == 1 and x2 == 1`, ta muốn **máy tự nhìn 4 ví dụ mẫu**, tự rút ra quy tắc để sau đó gặp dữ liệu mới (ví dụ `[0.1, 0.2]` hay `[0.9, 0.9]`), máy vẫn phân loại được.

### 1.2. Nhìn bằng hình học: Máy đang tìm cái gì?
Vẽ 4 mẫu lên mặt phẳng tọa độ $(x_1, x_2)$: 3 điểm `(0,0)`, `(0,1)`, `(1,0)` thuộc lớp `0`, chỉ có điểm `(1,1)` thuộc lớp `1`. Nhiệm vụ của **Perceptron** là **kẻ một đường thẳng** chia mặt phẳng làm 2 nửa: một bên chứa lớp `1`, bên kia chứa lớp `0`.

Đường thẳng (hay **siêu phẳng** trong không gian nhiều chiều) có phương trình:
$$w_1 x_1 + w_2 x_2 + b = 0$$

Trong đó máy cần tự tìm 3 con số:
- **Trọng số (weights)** $w = [w_1, w_2]$: quyết định **độ nghiêng / hướng** của đường thẳng và mức độ quan trọng của từng đặc trưng.
- **Độ lệch (bias)** $b$: quyết định việc **dịch chuyển** đường thẳng ra xa hay gần gốc tọa độ. Nếu không có $b$, đường thẳng luôn bị khóa cứng phải đi qua gốc $(0, 0)$, không thể tách điểm $(1,1)$ ra khỏi $(0,0)$.

### 1.3. Cách máy chấm điểm và tự học ("sai đâu sửa đó")
- **Chấm điểm (tổ hợp tuyến tính):** Với mỗi điểm $x = (x_1, x_2)$, máy tính $z = w_1 x_1 + w_2 x_2 + b$.
- **Chốt nhãn (hàm bậc thang — Step Function):** Nếu $z \ge 0$ thì đoán $\hat{y} = 1$, nếu $z < 0$ thì đoán $\hat{y} = 0$.
- **Đo sai số và cập nhật:** Tính $\text{error} = y - \hat{y}$, rồi sửa đường thẳng theo quy tắc Perceptron với tốc độ học $\eta$ (`learning_rate`):
  $$w_{\text{mới}} = w_{\text{cũ}} + \eta \cdot (y - \hat{y}) \cdot x, \qquad b_{\text{mới}} = b_{\text{cũ}} + \eta \cdot (y - \hat{y})$$
  - Nếu đoán đúng ($y = \hat{y}$) → $\text{error} = 0$ → không sửa gì.
  - Nếu thật là `1` mà đoán `0` → $\text{error} = +1$ → cộng thêm vào $w, b$ để đẩy điểm $z$ lên.
  - Nếu thật là `0` mà đoán `1` → $\text{error} = -1$ → trừ bớt khỏi $w, b$ để kéo điểm $z$ xuống.
- **Lặp nhiều lượt (`epochs`):** Vì sửa để đúng mẫu sau có thể làm lệch mẫu trước, máy phải duyệt qua cả bảng nhiều lượt. Giới hạn số lượt giúp máy luôn dừng (tránh lặp vô hạn với dữ liệu không tách thẳng được như bài toán XOR).

---

## 2. Toàn bộ mã nguồn ([bai_29_perceptron.py](bai_29_perceptron.py))

```python
import numpy as np


class Perceptron:
    def __init__(self, learning_rate=0.1, epochs=100):
        self.learning_rate = learning_rate
        self.epochs = epochs
        self.weights = None
        self.bias = 0

    # Hàm huấn luyện mô hình
    def fit(self, X, y):
        n_samples, n_features = X.shape

        # Khởi tạo trọng số bằng 0
        self.weights = np.zeros(n_features)
        self.bias = 0

        # Quá trình huấn luyện
        for epoch in range(self.epochs):
            for i in range(n_samples):
                # Tính tổng có trọng số
                z = np.dot(X[i], self.weights) + self.bias

                # Hàm kích hoạt Step Function
                y_pred = 1 if z >= 0 else 0

                # Tính sai số
                error = y[i] - y_pred

                # Cập nhật trọng số và bias
                self.weights += self.learning_rate * error * X[i]
                self.bias += self.learning_rate * error

    # Hàm dự đoán
    def predict(self, X):
        z = np.dot(X, self.weights) + self.bias
        return np.where(z >= 0, 1, 0)


if __name__ == "__main__":
    X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])
    y = np.array([0, 0, 0, 1])

    model = Perceptron(learning_rate=0.1, epochs=100)
    model.fit(X, y)

    print("Trọng số:", model.weights, "Bias:", model.bias)
    print("Dự đoán trên tập huấn luyện:", model.predict(X))
    print("Dự đoán hai mẫu mới:", model.predict(np.array([[0.1, 0.2], [0.9, 0.9]])))
```

---

## 3. Giải thích chi tiết từng cụm code kèm tính tay

### 3.1. Khởi tạo bộ khung — `__init__` (Dòng 5–9)

```python
    def __init__(self, learning_rate=0.1, epochs=100):
        self.learning_rate = learning_rate
        self.epochs = epochs
        self.weights = None
        self.bias = 0
```

- **`def __init__(self, learning_rate=0.1, epochs=100):`**
  - Hàm khởi tạo tự động chạy ngay khi ta tạo một chiếc máy mới bằng `model = Perceptron(...)`.
  - `self` đại diện cho chính chiếc máy đang được tạo ra.
  - `learning_rate=0.1` và `epochs=100` là hai **siêu tham số (hyperparameters)** có giá trị mặc định: tốc độ học $\eta = 0.1$ và số lượt duyệt tối đa là `100`.
- **`self.learning_rate = learning_rate` và `self.epochs = epochs`**
  - Lưu cấu hình vào bộ nhớ của chiếc máy để hàm `fit` đọc lại.
- **`self.weights = None` và `self.bias = 0`**
  - Tạo sẵn hai "ngăn nhớ" cho trọng số và độ lệch. Lúc này máy chưa nhìn thấy dữ liệu `X` nên chưa biết có bao nhiêu cột đặc trưng, vì vậy đặt tạm `weights = None`.
- **Trạng thái thực tế sau khi gọi `model = Perceptron(learning_rate=0.1, epochs=100)`:**
  - Chiếc máy `model` có `learning_rate = 0.1`, `epochs = 100`, `weights = None`, `bias = 0`.

---

### 3.2. Đọc kích thước và khởi tạo trọng số — Đầu hàm `fit` (Dòng 12–17)

```python
    def fit(self, X, y):
        n_samples, n_features = X.shape

        self.weights = np.zeros(n_features)
        self.bias = 0
```

1. **`def fit(self, X, y):`**
   - Nhận dữ liệu huấn luyện: `X` là ma trận NumPy cỡ `(4, 2)` chứa 4 mẫu phép AND, `y` là mảng nhãn `array([0, 0, 0, 1])`.
   - *(Lưu ý kỹ thuật: `X` phải là mảng NumPy — được tạo bằng `np.array(...)` ở hàm `main` — thì mới có thuộc tính `.shape` và thực hiện được phép nhân vector `error * X[i]`.)*

2. **`n_samples, n_features = X.shape`**
   - `X.shape` trả về kích thước bảng `(số_hàng, số_cột)`.
   - **Tính tay tương ứng:** Với `X` có 4 hàng, 2 cột, `X.shape` trả về `(4, 2)` → gán `n_samples = 4` (4 mẫu) và `n_features = 2` (2 đặc trưng $x_1, x_2$).

3. **`self.weights = np.zeros(n_features)`**
   - Tạo mảng NumPy 1 chiều gồm `n_features` số không kiểu **số thực (`float64`)** và cất vào bộ nhớ `self.weights` của chiếc máy.
   - **Tại sao lấy `n_features` (số cột = 2) mà không lấy `n_samples` (số hàng = 4)?** Vì trong công thức $z = w_1 x_1 + w_2 x_2 + b$, mỗi đặc trưng (cột) cần đúng 1 trọng số đi kèm, dù bảng có 4 hàng hay 10.000 hàng. Viết `n_features` giúp lớp `Perceptron` chạy được cho mọi bộ dữ liệu có số cột bất kỳ.
   - **Tại sao `np.zeros` tạo số thực `0.` chứ không phải số nguyên `0`?** Vì khi cập nhật với `learning_rate = 0.1`, trọng số là số thập phân (`0.1`, `0.2`, ...). Nếu mảng ban đầu là kiểu `int` thì cộng số thực vào sẽ gây lỗi kiểu dữ liệu.
   - **Tại sao phải gắn `self.`?** Nếu chỉ viết `weights = ...`, biến sẽ biến mất ngay khi `fit` chạy xong; gắn `self.` giữ lại trong bộ nhớ của `model` để hàm `predict` dùng sau.
   - **Tính tay tương ứng:** `np.zeros(2)` tạo `array([0., 0.])` → `model.weights = array([0., 0.])`.

4. **`self.bias = 0`**
   - Khởi tạo độ lệch ban đầu $b = 0$ và gắn vào `self` để lưu chung với `self.weights`.

---

### 3.3. Vòng lặp huấn luyện — Lõi hàm `fit` (Dòng 20–33)

```python
        for epoch in range(self.epochs):
            for i in range(n_samples):
                z = np.dot(X[i], self.weights) + self.bias
                y_pred = 1 if z >= 0 else 0
                error = y[i] - y_pred
                self.weights += self.learning_rate * error * X[i]
                self.bias += self.learning_rate * error
```

Ta theo dõi từng dòng kèm **tính tay ở Lượt 1 (`epoch = 0`)** với trạng thái ban đầu `weights = [0., 0.]`, `bias = 0`, `learning_rate = 0.1`:

1. **`for epoch in range(self.epochs):`**
   - Vòng lặp ngoài chạy qua từng lượt học (epoch), `epoch` lần lượt nhận `0, 1, ..., 99`.
   - **Tính tay:** Bắt đầu **Lượt 1** với `epoch = 0`.

2. **`for i in range(n_samples):`**
   - Vòng lặp trong duyệt qua chỉ số từng mẫu trong bảng `X`: `i = 0, 1, 2, 3`.
   - **Tính tay:**
     - `i = 0` → `X[0] = [0, 0]`, `y[0] = 0`
     - `i = 1` → `X[1] = [0, 1]`, `y[1] = 0`
     - `i = 2` → `X[2] = [1, 0]`, `y[2] = 0`
     - `i = 3` → `X[3] = [1, 1]`, `y[3] = 1`

3. **`z = np.dot(X[i], self.weights) + self.bias`**
   - Tính tổng có trọng số $z = x_1 w_1 + x_2 w_2 + b$. Hàm `np.dot` tính tích vô hướng (nhân từng cặp phần tử tương ứng rồi cộng lại thành 1 con số thực).
   - **Tính tay (Lượt 1):**
     - Mẫu 1 `[0, 0]` (`w = [0, 0], b = 0`): `z = 0*0 + 0*0 + 0 = 0.0`
     - Mẫu 2 `[0, 1]` *(lúc này sau khi sửa Mẫu 1, `w = [0, 0], b = -0.1`)*: `z = 0*0 + 1*0 - 0.1 = -0.1`
     - Mẫu 3 `[1, 0]` (`w = [0, 0], b = -0.1`): `z = 1*0 + 0*0 - 0.1 = -0.1`
     - Mẫu 4 `[1, 1]` (`w = [0, 0], b = -0.1`): `z = 1*0 + 1*0 - 0.1 = -0.1`

4. **`y_pred = 1 if z >= 0 else 0`**
   - Hàm kích hoạt bậc thang (**Step Function**): biến số thực `z` thành nhãn dự đoán `1` (nếu `z >= 0`) hoặc `0` (nếu `z < 0`).
   - **Tính tay (Lượt 1):**
     - Mẫu 1 (`z = 0.0 >= 0`): `y_pred = 1`
     - Mẫu 2 (`z = -0.1 < 0`): `y_pred = 0`
     - Mẫu 3 (`z = -0.1 < 0`): `y_pred = 0`
     - Mẫu 4 (`z = -0.1 < 0`): `y_pred = 0`

5. **`error = y[i] - y_pred`**
   - Đo sai số giữa đáp án thật và dự đoán của máy (`0` là đúng, `+1` là đoán thiếu, `-1` là đoán thừa).
   - **Tính tay (Lượt 1):**
     - Mẫu 1 (`y = 0, y_pred = 1`): `error = 0 - 1 = -1` (sai → cần kéo `z` xuống)
     - Mẫu 2 (`y = 0, y_pred = 0`): `error = 0 - 0 = 0` (đúng)
     - Mẫu 3 (`y = 0, y_pred = 0`): `error = 0 - 0 = 0` (đúng)
     - Mẫu 4 (`y = 1, y_pred = 0`): `error = 1 - 0 = +1` (sai → cần đẩy `z` lên)

6. **`self.weights += self.learning_rate * error * X[i]` và `self.bias += self.learning_rate * error`**
   - Cập nhật trọng số (xoay đường thẳng) và độ lệch (dịch đường thẳng). Khi `error = 0`, phần cộng thêm bằng `0` nên đường thẳng giữ nguyên.
   - **Tính tay (Lượt 1):**
     - Sau Mẫu 1 (`error = -1`, `X[0] = [0, 0]`):
       - `w = [0, 0] + 0.1 * (-1) * [0, 0] = [0.0, 0.0]`
       - `b = 0 + 0.1 * (-1) = -0.1`
     - Sau Mẫu 2 và Mẫu 3 (`error = 0`): `w` và `b` giữ nguyên `[0.0, 0.0]` và `-0.1`.
     - Sau Mẫu 4 (`error = +1`, `X[3] = [1, 1]`):
       - `w = [0.0, 0.0] + 0.1 * (+1) * [1, 1] = [0.1, 0.1]`
       - `b = -0.1 + 0.1 * (+1) = 0.0`

- **Diễn biến các lượt tiếp theo đến khi ổn định:**
  Máy tiếp tục sửa qua các lượt 2, 3, 4, 5. Đến cuối Lượt 5 (`epoch = 4`), bộ tham số đạt **`weights = [0.2, 0.1]`** và **`bias = -0.3`**. Từ Lượt 6 trở đi, cả 4 mẫu đều cho `error = 0` nên `weights` và `bias` đứng yên tại `[0.2, 0.1]` và `-0.3` cho đến hết 100 lượt.

---

### 3.4. Hàm suy luận — `predict` (Dòng 36–38)

```python
    def predict(self, X):
        z = np.dot(X, self.weights) + self.bias
        return np.where(z >= 0, 1, 0)
```

1. **`def predict(self, X):`**
   - Định nghĩa bước dự đoán. Chỉ nhận đầu vào `X` (không có `y`), dùng lại `self.weights = [0.2, 0.1]` và `self.bias = -0.3` đã khóa cứng sau khi học.

2. **`z = np.dot(X, self.weights) + self.bias`**
   - Nhân ma trận `X` cỡ `(4, 2)` với vector `self.weights` cỡ `(2,)` rồi cộng `self.bias` để tính điểm $z$ cho **tất cả các mẫu cùng một lúc** (không cần vòng lặp `for`).
   - **Tính tay với 4 mẫu phép AND:**
     - `[0, 0]`: `0*0.2 + 0*0.1 - 0.3 = -0.3`
     - `[0, 1]`: `0*0.2 + 1*0.1 - 0.3 = -0.2`
     - `[1, 0]`: `1*0.2 + 0*0.1 - 0.3 = -0.1`
     - `[1, 1]`: `1*0.2 + 1*0.1 - 0.3 = 0.0`
     - Kết quả: `z = array([-0.3, -0.2, -0.1, 0.0])`.

3. **`return np.where(z >= 0, 1, 0)`**
   - Hàm bậc thang chạy trên **cả mảng**: kiểm tra từng ô của `z`, ô nào `>= 0` thì thay bằng `1`, ngược lại thay bằng `0`, rồi trả mảng kết quả ra ngoài.
   - **Tính tay:**
     - `[-0.3, -0.2, -0.1, 0.0] >= 0` → `[False, False, False, True]` → trả về `array([0, 0, 0, 1])`.

#### Ý nghĩa của `predict` đối với thuật toán Perceptron
- **Tách pha học và pha dùng:** `fit` tìm đường thẳng, còn `predict` khóa cứng đường thẳng đó để suy luận trên dữ liệu mới.
- **Dòng tính `z`:** Đo vị trí tương đối của mỗi điểm so với siêu phẳng $w \cdot x + b = 0$ (nằm về phía dương lớp `1`, phía âm lớp `0`, hay trên vạch biên `0`).
- **Dòng `np.where`:** Đóng vai trò ngưỡng quyết định của nơ-ron, chuyển số thực liên tục `z` thành nhãn phân lớp dứt khoát `1` hoặc `0`.

---

### 3.5. Khối chạy thử — `if __name__ == "__main__":` (Dòng 41–50)

```python
if __name__ == "__main__":
    X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])
    y = np.array([0, 0, 0, 1])

    model = Perceptron(learning_rate=0.1, epochs=100)
    model.fit(X, y)

    print("Trọng số:", model.weights, "Bias:", model.bias)
    print("Dự đoán trên tập huấn luyện:", model.predict(X))
    print("Dự đoán hai mẫu mới:", model.predict(np.array([[0.1, 0.2], [0.9, 0.9]])))
```

- **`if __name__ == "__main__":`** Cổng kiểm tra chỉ chạy khối lệnh bên dưới khi bạn chạy trực tiếp file này; nếu file khác `import Perceptron` thì đoạn test này không tự động chạy.
- **`X = np.array(...)` và `y = np.array(...)`:** Tạo sẵn dữ liệu phép AND ở dạng mảng NumPy cỡ `(4, 2)` và `(4,)` để `fit` gọi trực tiếp `X.shape` và nhân vector không bị lỗi.
- **`model = Perceptron(learning_rate=0.1, epochs=100)`:** Khởi tạo một máy Perceptron cụ thể.
- **`model.fit(X, y)`:** Cho máy học để tìm ra `weights = [0.2, 0.1]` và `bias = -0.3` *(do biểu diễn số thực nhị phân, Python có thể in `-0.30000000000000004`, bản chất vẫn là `-0.3`)*.
- **Ba lệnh `print`:**
  - In trọng số và độ lệch đã học.
  - Kiểm tra lại trên 4 mẫu đã học → ra **`[0 0 0 1]`** (khớp 100% với `y`).
  - Thử trên 2 mẫu mới `[[0.1, 0.2], [0.9, 0.9]]`:
    - `[0.1, 0.2]`: `z = 0.1*0.2 + 0.2*0.1 - 0.3 = -0.26 < 0` → đoán **`0`**.
    - `[0.9, 0.9]`: `z = 0.9*0.2 + 0.9*0.1 - 0.3 = -0.03 < 0` → đoán **`0`**.

---

## 4. Tổng kết mạch lý thuyết và dòng chảy dữ liệu (dùng để trình bày vấn đáp)

### Bức tranh lý thuyết chung
**Perceptron** là mô hình phân lớp tuyến tính nhị phân đơn giản nhất (mô phỏng một nơ-ron nhân tạo đơn lẻ). Về bản chất toán học, thuật toán đi tìm một **đường thẳng (hay siêu phẳng)** có phương trình $w \cdot x + b = 0$ sao cho toàn bộ điểm thuộc lớp `1` nằm về phía $w \cdot x + b \ge 0$, còn lớp `0` nằm về phía $w \cdot x + b < 0$.

Toàn bộ chương trình vận hành qua **5 chặng liên tiếp**:

### Chặng 1: Thiết lập siêu tham số — `__init__(self, learning_rate=0.1, epochs=100)`
- **Ý nghĩa lý thuyết:** Trước khi học, ta phải chọn **siêu tham số (hyperparameters)** — những thứ con người quy định sẵn, máy không tự học được:
  - `learning_rate` ($\eta$): **tốc độ học**, quy định mỗi lần đoán sai thì xoay/dịch đường thẳng mạnh hay nhẹ.
  - `epochs`: **số lượt duyệt tối đa** qua toàn bộ dữ liệu, giúp đảm bảo thuật toán luôn dừng (tránh lặp vô tận nếu dữ liệu không tách được bằng một đường thẳng, như bài toán XOR).
- **Xử lý dữ liệu & dữ liệu thành gì:** Chưa xử lý dữ liệu bài toán; chỉ tạo ra một chiếc máy `model` có sẵn 4 ngăn nhớ: `learning_rate = 0.1`, `epochs = 100`, `weights = None` (chưa có trọng số), `bias = 0`.

### Chặng 2: Đọc kích thước và khởi tạo đường thẳng ban đầu — đầu hàm `fit(self, X, y)`
- **Code:** `n_samples, n_features = X.shape`, `self.weights = np.zeros(n_features)`, `self.bias = 0`.
- **Ý nghĩa lý thuyết:** Thuật toán cần biết dữ liệu sống trong không gian mấy chiều ($d$ đặc trưng) để tạo đúng $d$ trọng số $w = [w_1, \dots, w_d]$ và 1 độ lệch $b$. Khởi tạo toàn bộ bằng `0` nghĩa là ban đầu máy chưa nghiêng về đặc trưng nào cả.
- **Xử lý dữ liệu & dữ liệu thành gì:**
  - Đầu vào là ma trận `X` cỡ `(4, 2)` (4 mẫu, mỗi mẫu 2 đặc trưng) và vector nhãn `y` cỡ `(4,)`.
  - Tách kích thước ra hai số nguyên `n_samples = 4`, `n_features = 2`.
  - Tạo ra vector trọng số `self.weights = array([0., 0.])` (mảng 1 chiều gồm 2 số thực) và số `self.bias = 0`.

### Chặng 3: Vòng lặp huấn luyện "sai đâu sửa đó" — lõi hàm `fit`
Vòng ngoài `for epoch in range(self.epochs)` lặp qua nhiều lượt, vòng trong `for i in range(n_samples)` xét lần lượt từng mẫu `X[i]`. Lý do phải lặp nhiều lượt là vì khi xoay đường thẳng để đúng mẫu phía sau, nó có thể làm sai lại mẫu phía trước. Với **mỗi mẫu `X[i]`**, dữ liệu đi qua đúng 4 bước lý thuyết:

1. **Tính tổng có trọng số (tổ hợp tuyến tính) — `z = np.dot(X[i], self.weights) + self.bias`**
   - **Ý nghĩa lý thuyết:** Tính giá trị $z = w_1 x_1 + w_2 x_2 + b$ để kiểm tra xem mẫu `X[i]` đang nằm ở phía dương hay phía âm của đường thẳng hiện tại.
   - **Dữ liệu thành gì:** Lấy 1 hàng `X[i]` (vector 2 số) nhân tích vô hướng với `self.weights` (vector 2 số) rồi cộng `self.bias` → nén lại thành **1 con số thực duy nhất `z`**.

2. **Hàm kích hoạt bậc thang (Step Function) — `y_pred = 1 if z >= 0 else 0`**
   - **Ý nghĩa lý thuyết:** Đóng vai trò ngưỡng quyết định (threshold) của nơ-ron: tổng tín hiệu đạt từ `0` trở lên thì kích hoạt (lớp `1`), dưới `0` thì tắt (lớp `0`).
   - **Dữ liệu thành gì:** Con số thực liên tục `z` bị ép thành **1 nhãn rời rạc `y_pred` chỉ nhận giá trị `1` hoặc `0`**.

3. **Đo sai số — `error = y[i] - y_pred`**
   - **Ý nghĩa lý thuyết:** So sánh đáp án thật $y_i$ với phán đoán của máy $\hat{y}_i$ để biết máy đúng hay sai, và sai theo chiều nào.
   - **Dữ liệu thành gì:** Tạo ra số nguyên `error` chỉ rơi vào đúng 3 khả năng:
     - `0`: đoán đúng (không cần sửa).
     - `+1`: đáp án thật là `1` mà máy đoán `0` (điểm `z` đang bị thấp quá, cần đẩy lên).
     - `-1`: đáp án thật là `0` mà máy đoán `1` (điểm `z` đang bị cao quá, cần kéo xuống).

4. **Quy tắc cập nhật Perceptron — `self.weights += self.learning_rate * error * X[i]` và `self.bias += self.learning_rate * error`**
   - **Ý nghĩa lý thuyết:** Thực hiện công thức $w \leftarrow w + \eta(y - \hat{y})x$ và $b \leftarrow b + \eta(y - \hat{y})$. Về hình học: sửa `weights` để **xoay hướng** đường thẳng, sửa `bias` để **dịch chuyển** đường thẳng, kéo mẫu `X[i]` về đúng phía của nó. Khi `error == 0`, lượng cộng vào bằng `0` nên đường thẳng đứng yên.
   - **Dữ liệu thành gì:** Qua các bước sửa liên tiếp, `self.weights` dịch dần từ `[0., 0.]` đến bộ số cuối cùng `[0.2, 0.1]`, còn `self.bias` dịch từ `0` đến `-0.3`. Lúc này chiếc máy đã "nhớ" được đường thẳng $0.2x_1 + 0.1x_2 - 0.3 = 0$.

### Chặng 4: Giai đoạn suy luận cho dữ liệu mới — `predict(self, X)`
- **Code:** `z = np.dot(X, self.weights) + self.bias` và `return np.where(z >= 0, 1, 0)`.
- **Ý nghĩa lý thuyết:** Tách riêng pha **dùng mô hình** khỏi pha **học**. Đường thẳng (`weights`, `bias`) lúc này bị khóa cứng, không sửa nữa; máy chỉ kiểm tra xem các điểm dữ liệu mới nằm ở phía nào của đường thẳng rồi chốt nhãn.
- **Xử lý dữ liệu & dữ liệu thành gì:**
  - Đầu vào là ma trận `X` cỡ `(m, 2)` (gồm `m` mẫu bất kỳ).
  - `np.dot(X, self.weights) + self.bias` dùng phép nhân ma trận để tính **cùng lúc cả `m` mẫu**, biến ma trận `(m, 2)` thành **mảng 1 chiều `z` gồm `m` số thực**.
  - `np.where(z >= 0, 1, 0)` chạy hàm bậc thang trên từng ô của mảng `z`, biến mảng `m` số thực đó thành **mảng 1 chiều gồm `m` nhãn `0` hoặc `1`** rồi trả ra ngoài.

### Chặng 5: Kịch bản chạy thử — `if __name__ == "__main__":`
- **Ý nghĩa:** Đóng gói phần thử nghiệm thực tế (chỉ chạy khi chạy trực tiếp file này, không chạy nếu file khác `import` lớp `Perceptron`).
- **Luồng dữ liệu:** Đóng gói 4 mẫu phép AND thành mảng NumPy `X` cỡ `(4, 2)` và `y` cỡ `(4,)` → khởi tạo `model` → gọi `model.fit(X, y)` để học ra `weights = [0.2, 0.1]`, `bias = -0.3` → gọi `model.predict(...)` để in ra kết quả dự đoán trên tập học (`[0 0 0 1]`) và trên 2 mẫu mới (`[0 0]`).

---

## 5. Bộ câu hỏi vấn đáp thường gặp

**1. Tại sao khi khởi tạo `weights = 0, bias = 0`, đổi `learning_rate` ($\eta > 0$) không làm thay đổi đường thẳng phân chia cuối cùng?**
- Vì mọi số đều bắt đầu từ `0`, nên ở mọi bước cập nhật, `weights` và `bias` với tốc độ học $\eta$ luôn đúng bằng $\eta$ lần khi dùng $\eta = 1$.
- Điểm số $z$ cũng chỉ bị nhân thêm $\eta > 0$ nên **không bao giờ đổi dấu**. Ví dụ đường $0.2x_1 + 0.1x_2 - 0.3 = 0$ ($\eta = 0.1$) và đường $2x_1 + x_2 - 3 = 0$ ($\eta = 1$) là cùng một đường thẳng.
- `learning_rate` chỉ tạo ra khác biệt khi khởi tạo `weights` hoặc `bias` khác `0` (ví dụ khởi tạo ngẫu nhiên), hoặc ở các thuật toán dựa trên đạo hàm độ lớn sai số như Gradient Descent, Logistic Regression, Mạng nơ-ron.

**2. Tại sao trong `predict` dùng `np.where(z >= 0, 1, 0)` mà không viết `1 if z >= 0 else 0` như trong `fit`?**
- Trong `fit`, mỗi vòng chỉ xét 1 mẫu `X[i]` nên `z` là **1 con số đơn**, dùng `if ... else` thường của Python được.
- Trong `predict`, ta đưa cả bảng nhiều mẫu `X` nên `z` là **1 mảng nhiều số** (có cả âm lẫn dương). Nếu viết `if z >= 0`, Python sẽ báo lỗi vì không quy cả mảng về một giá trị Đúng/Sai duy nhất được. `np.where` kiểm tra từng phần tử nên xử lý trọn gói cả mảng.

**3. Tại sao mẫu `[0.9, 0.9]` rất gần `(1, 1)` nhưng lại bị đoán là `0`?**
- Vì bản này dùng `y_pred = 1 if z >= 0 else 0`, máy coi `z = 0` đã là đoán đúng lớp `1`. Ngay khi đường biên $0.2x_1 + 0.1x_2 = 0.3$ chạm sát đúng điểm `(1, 1)` (`z = 0.0`), `error` bằng `0` nên máy dừng sửa, không đẩy đường biên lùi ra tạo khoảng lề an toàn. Do đó `[0.9, 0.9]` hụt xuống một chút đã rơi sang phía âm (`z = -0.03`) và bị đoán `0`.
- Đây cũng là hạn chế của Perceptron (chỉ tìm một đường tách bất kỳ, không tối ưu khoảng lề) — vấn đề mà thuật toán **SVM** ở Chương 6 giải quyết.

**4. Dùng nhãn `-1` và `+1` cho bản code này được không?**
- **Không**, nếu không sửa lại hàm kích hoạt! Vì bản này dùng `y_pred = 1 if z >= 0 else 0`, bắt buộc nhãn `y` đầu vào phải là `0` và `1`. Nếu đưa `y = [-1, -1, -1, 1]` vào, khi `y[i] = -1` và `y_pred = 0` thì `error = -1 - 0 = -1`, máy vẫn sửa dù đã đoán đúng về phía âm.

**5. Tại sao cần tham số `epochs = 100`? Nếu dữ liệu là phép XOR `y = [0, 1, 1, 0]` thì chuyện gì xảy ra?**
- Với phép XOR, hai góc chéo nhau cùng lớp nên **không tồn tại một đường thẳng duy nhất** tách được hai lớp. Máy sẽ sửa qua sửa lại mãi không bao giờ hội tụ. Tham số `epochs = 100` đảm bảo vòng lặp luôn dừng thay vì treo chương trình. Để giải XOR cần mạng nơ-ron nhiều tầng (xem [Bài 4.26](../chuong_4/bai_26_mang_no_ron_tu_viet.md)).

**6. Nếu muốn nâng cấp bản code này gọn và an toàn hơn nữa thì nên thêm gì?**
- Thêm `X = np.asarray(X)` và `y = np.asarray(y)` ở đầu `fit` (và `X = np.asarray(X)` ở đầu `predict`) để người dùng truyền `list` thường cũng không bị lỗi `.shape`.
- Thêm biến đếm `errors = 0` ở đầu mỗi `epoch`, bọc hai dòng cập nhật trong `if error != 0:` (tăng `errors += 1`) và thêm `if errors == 0: break` ở cuối mỗi `epoch` để **dừng sớm** ngay khi đã phân loại đúng 100%, không cần chạy cố đủ 100 lượt.

---

Bài tiếp theo dùng [Perceptron trên một bảng dữ liệu lớn hơn](bai_30_phan_lop_perceptron.md).
