# Chương 6 · Bài 2 · Tự viết Hồi quy Logistic trên hai loài hoa Iris

[Đề PDF trang 28 · trang in 27](../../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=28) · [Mở chương trình](bai_02_logistic_iris.py) · [Cách cài và mục lục](../README.md) · [Mô phỏng · Từ điểm tuyến tính đến xác suất](../../index.html#/chuong/5/ly-thuyet/sigmoid/thu-nghiem)

Từ thư mục `van_dap`, chạy chương trình trong PowerShell:

```powershell
.\.venv\Scripts\python.exe -X utf8 .\chuong_6\bai_02_logistic_iris.py
```

---

## 1. Ý tưởng của bài toán Hồi quy Logistic

### 1.1. Bài toán muốn giải quyết điều gì?
Ta có bảng dữ liệu [iris.csv](iris.csv) gồm **100 bông hoa** thuộc 2 loài:
- **50 bông Setosa** → nhãn **`0`**
- **50 bông Versicolor** → nhãn **`1`**

Mỗi bông hoa chỉ đo đúng **2 đặc trưng**: chiều dài đài hoa ($x_1$, đơn vị cm) và chiều rộng đài hoa ($x_2$, đơn vị cm). Ví dụ bông hoa đầu tiên có chiều dài `5.1 cm`, chiều rộng `3.5 cm` và thuộc loài Setosa (`0`).

Nhiệm vụ của máy là **tự học từ 100 mẫu này** (không dùng thư viện `scikit-learn`, chỉ tự viết bằng NumPy) để khi gặp một bông hoa mới, máy không chỉ đoán nó thuộc lớp `0` hay `1`, mà còn cho biết **xác suất (độ tự tin)** bông hoa đó là Versicolor.

### 1.2. Nối thẳng từ Chương 3: Logistic Regression khác gì Perceptron?
Bạn đã học **Gradient Descent (Bài 3.26)** và **Perceptron (Bài 3.29)**. **Hồi quy Logistic (Logistic Regression)** chính là sự kết hợp mượt mà của hai bài đó:

1. **Vẫn giữ bước tính điểm tuyến tính:**
   $$z = w_1 x_1 + w_2 x_2 + b$$
   Điểm $z$ là một số thực bất kỳ (có thể là `-10`, `0`, `+5`, ...).

2. **Thay hàm bậc thang bằng đường cong Sigmoid:**
   Perceptron dùng hàm bậc thang (gãy khúc tại `0`, chỉ trả `0` hoặc `1` nên không lấy đạo hàm được và không đo được độ tự tin). Hồi quy Logistic đưa $z$ qua **hàm Sigmoid**:
   $$p = \sigma(z) = \frac{1}{1 + e^{-z}}$$
   - Khi $z = 0$: $p = \frac{1}{1 + 1} = 0.5$ (máy phân vân 50–50; đây chính là **đường biên quyết định** $w_1 x_1 + w_2 x_2 + b = 0$).
   - Khi $z$ càng lớn dương: $e^{-z} \to 0 \Rightarrow p \to 1$ (rất tự tin thuộc lớp `1`).
   - Khi $z$ càng lớn âm: $e^{-z} \to +\infty \Rightarrow p \to 0$ (rất tự tin thuộc lớp `0`).
   - Nhờ hàm Sigmoid **trơn và khả vi ở mọi điểm**, ta dùng được **Gradient Descent** để tối ưu hóa!

3. **Đo mức độ sai bằng hàm mất mát Binary Cross-Entropy (BCE):**
   Thay vì chỉ đếm "đúng hay sai", ta phạt theo **độ tự tin khi sai**:
   $$L = -\frac{1}{N}\sum_{i=1}^{N} \Big[ y_i \ln(p_i) + (1 - y_i)\ln(1 - p_i) \Big]$$
   - Nếu mẫu thật là `y = 1`: công thức chỉ còn $-\ln(p)$.
     - Máy đoán $p = 0.99$ (đúng và rất tự tin) → phạt $-\ln(0.99) \approx 0.01$ (rất nhẹ).
     - Máy đoán $p = 0.01$ (sai mà lại quá tự tin) → phạt $-\ln(0.01) \approx 4.61$ (phạt cực nặng!).
   - Nếu mẫu thật là `y = 0`: công thức chỉ còn $-\ln(1 - p)$.
     - Máy đoán $p = 0.01$ (gần `0`, rất đúng) → phạt $-\ln(0.99) \approx 0.01$.
     - Máy đoán $p = 0.99$ (đoán nhầm sang `1`) → phạt $-\ln(0.01) \approx 4.61$.

4. **Tự học bằng Gradient Descent (Batch Gradient Descent):**
   Ở mỗi lượt (`epoch`), máy tính đạo hàm của hàm mất mát $L$ trên **cả 100 mẫu cùng lúc**:
   $$dw = \frac{1}{N} X^T (p - y), \qquad db = \frac{1}{N} \sum_{i=1}^{N} (p_i - y_i)$$
   rồi bước ngược chiều đạo hàm:
   $$w \leftarrow w - \eta \cdot dw, \qquad b \leftarrow b - \eta \cdot db$$

---

## 2. Toàn bộ mã nguồn ([bai_02_logistic_iris.py](bai_02_logistic_iris.py))

```python
from pathlib import Path
import numpy as np


class LogisticRegression:
    def __init__(self, learning_rate=0.1, epochs=200):
        self.learning_rate = learning_rate
        self.epochs = epochs
        self.weights = None
        self.bias = 0
        self.loss_history = []

    def sigmoid(self, z):
        return 1 / (1 + np.exp(-z))

    def loss(self, y, y_pred):
        p = np.clip(y_pred, 1e-15, 1 - 1e-15)
        return -np.mean(y * np.log(p) + (1 - y) * np.log(1 - p))

    def fit(self, X, y):
        n_samples, n_features = X.shape
        self.weights = np.zeros(n_features)
        self.bias = 0
        self.loss_history = []

        for epoch in range(self.epochs):
            z = np.dot(X, self.weights) + self.bias
            y_pred = self.sigmoid(z)
            self.loss_history.append(self.loss(y, y_pred))

            dw = np.dot(X.T, (y_pred - y)) / n_samples
            db = np.mean(y_pred - y)

            self.weights -= self.learning_rate * dw
            self.bias -= self.learning_rate * db

        final_pred = self.predict_proba(X)
        self.loss_history.append(self.loss(y, final_pred))

    def predict_proba(self, X):
        z = np.dot(X, self.weights) + self.bias
        return self.sigmoid(z)

    def predict(self, X):
        return np.where(self.predict_proba(X) >= 0.5, 1, 0)


if __name__ == "__main__":
    data_path = Path(__file__).with_name("iris.csv")
    data = np.loadtxt(data_path, delimiter=",", skiprows=1)
    X = data[:, :2]
    y = data[:, 2]
    X = (X - X.mean(axis=0)) / X.std(axis=0)

    for lr in [0.01, 0.1, 1.0]:
        model = LogisticRegression(learning_rate=lr, epochs=200)
        model.fit(X, y)
        y_pred = model.predict(X)
        final_loss = model.loss_history[-1]
        correct = np.sum(y_pred == y)
        print(
            f"Learning rate {lr}: Loss = {final_loss:.5f}, "
            f"Weights = {model.weights.round(4)}, Bias = {model.bias:.4f}, "
            f"Đúng = {correct}/{len(y)}"
        )
```

---

## 3. Giải thích chi tiết từng cụm code kèm tính tay

### 3.1. Khởi tạo bộ khung — `__init__` (Dòng 5–11)

```python
class LogisticRegression:
    def __init__(self, learning_rate=0.1, epochs=200):
        self.learning_rate = learning_rate
        self.epochs = epochs
        self.weights = None
        self.bias = 0
        self.loss_history = []
```

1. **`class LogisticRegression:`**
   - Đóng gói toàn bộ bộ nhớ (`learning_rate`, `epochs`, `weights`, `bias`, `loss_history`) và hành động (`sigmoid`, `loss`, `fit`, `predict_proba`, `predict`) vào chung một đối tượng — giống hệt `Perceptron` ở Bài 3.29 và `GradientDescent` ở Bài 3.26.
2. **`def __init__(self, learning_rate=0.1, epochs=200):`**
   - Nhận hai siêu tham số mặc định: tốc độ học $\eta = 0.1$ và số lượt cập nhật `epochs = 200`.
3. **`self.weights = None`, `self.bias = 0`, `self.loss_history = []`**
   - Đặt sẵn các ngăn nhớ trên máy: chưa có trọng số (`None`), độ lệch ban đầu `0`, và danh sách rỗng `loss_history` để ghi lại mức lỗi sau từng lượt học.
- **Trạng thái thực tế khi gọi `model = LogisticRegression(learning_rate=0.1, epochs=200)`:**
  Chiếc máy `model` có `learning_rate = 0.1`, `epochs = 200`, `weights = None`, `bias = 0`, `loss_history = []`.

---

### 3.2. Hàm kích hoạt Sigmoid và hàm mất mát — `sigmoid` và `loss` (Dòng 13–18)

```python
    def sigmoid(self, z):
        return 1 / (1 + np.exp(-z))

    def loss(self, y, y_pred):
        p = np.clip(y_pred, 1e-15, 1 - 1e-15)
        return -np.mean(y * np.log(p) + (1 - y) * np.log(1 - p))
```

1. **`def sigmoid(self, z): return 1 / (1 + np.exp(-z))`**
   - `np.exp(-z)` tính $e^{-z}$ cho **từng phần tử** trong mảng `z`.
   - Biến mọi số thực $z \in (-\infty, +\infty)$ thành xác suất nằm gọn trong $(0, 1)$.
   - **Tính tay tương ứng:**
     - Nếu `z = 0`: `1 / (1 + e^0) = 1 / (1 + 1) = 0.5`.
     - Nếu `z = 2`: `1 / (1 + e^(-2)) = 1 / (1 + 0.1353) ≈ 0.8808`.
     - Nếu `z = -2`: `1 / (1 + e^2) = 1 / (1 + 7.3891) ≈ 0.1192`.

2. **`p = np.clip(y_pred, 1e-15, 1 - 1e-15)`**
   - `np.clip` kẹp mọi giá trị của `y_pred` vào đoạn $[10^{-15}, \; 1 - 10^{-15}]$.
   - **Tại sao phải có dòng này?** Nếu `z` quá lớn, máy tính làm tròn `y_pred` thành đúng `1.0` hoặc `0.0`. Khi đưa vào dòng dưới, `np.log(0)` sẽ ra `-inf` (âm vô cực) và `0 * (-inf)` sẽ sinh ra `NaN` làm hỏng kết quả! Kẹp sát `0` và `1` một khoảng cực nhỏ $10^{-15}$ giúp tránh tuyệt đối lỗi chia/log bằng `0`.

3. **`return -np.mean(y * np.log(p) + (1 - y) * np.log(1 - p))`**
   - Cài đặt chính xác công thức **Binary Cross-Entropy**: `np.log` là logarit tự nhiên $\ln$, nhân từng phần tử rồi lấy trung bình trên cả 100 mẫu bằng `np.mean`, cuối cùng đổi dấu `-` (vì $\ln(p) < 0$ với $0 < p < 1$, đổi dấu `-` giúp Loss luôn dương).
   - **Tính tay tương ứng ở Lượt 0 (khi mọi `p = 0.5`):**
     - Với mẫu `y = 0`: `0 * ln(0.5) + 1 * ln(0.5) = ln(0.5) ≈ -0.69315`.
     - Với mẫu `y = 1`: `1 * ln(0.5) + 0 * ln(0.5) = ln(0.5) ≈ -0.69315`.
     - Trung bình cả 100 mẫu là `-0.69315`, thêm dấu `-` phía trước → **`Loss = 0.69315`** (chính là $\ln 2$).

---

### 3.3. Huấn luyện bằng Gradient Descent — `fit` (Dòng 20–38)

```python
    def fit(self, X, y):
        n_samples, n_features = X.shape
        self.weights = np.zeros(n_features)
        self.bias = 0
        self.loss_history = []

        for epoch in range(self.epochs):
            z = np.dot(X, self.weights) + self.bias
            y_pred = self.sigmoid(z)
            self.loss_history.append(self.loss(y, y_pred))

            dw = np.dot(X.T, (y_pred - y)) / n_samples
            db = np.mean(y_pred - y)

            self.weights -= self.learning_rate * dw
            self.bias -= self.learning_rate * db

        final_pred = self.predict_proba(X)
        self.loss_history.append(self.loss(y, final_pred))
```

Ta theo dõi từng dòng kèm **tính tay cụ thể cho Lượt đầu tiên (`epoch = 0`) với `learning_rate = 0.1`** trên bảng `iris.csv` đã chuẩn hóa (hàng đầu tiên là `[-0.5811, 0.8418]`, nhãn `y[0] = 0`):

1. **`n_samples, n_features = X.shape`**, **`self.weights = np.zeros(n_features)`**, **`self.bias = 0`**, **`self.loss_history = []`**
   - `X.shape` là `(100, 2)` → `n_samples = 100` (100 bông hoa), `n_features = 2` (2 đặc trưng).
   - Khởi tạo `self.weights = array([0., 0.])`, `self.bias = 0`, và làm trống danh sách `self.loss_history = []`.

2. **`for epoch in range(self.epochs):`**
   - Lặp 200 lượt (`epoch = 0, 1, ..., 199`). Khác với Perceptron (sửa sau từng mẫu một), ở đây **mỗi `epoch` tính toán đồng loạt trên cả 100 mẫu rồi cập nhật `weights, bias` đúng 1 lần** (gọi là **Batch Gradient Descent**).

3. **`z = np.dot(X, self.weights) + self.bias`**
   - Nhân ma trận `X` cỡ `(100, 2)` với vector `self.weights` cỡ `(2,)` rồi cộng `self.bias` → tạo mảng `z` cỡ `(100,)` chứa điểm tuyến tính của cả 100 bông hoa.
   - **Tính tay (Lượt 0):** Vì `weights = [0., 0.]`, `bias = 0`, cả 100 phần tử của `z` đều bằng `0.0`.

4. **`y_pred = self.sigmoid(z)`**
   - Chuyển 100 điểm `z` thành 100 xác suất `y_pred` cỡ `(100,)`.
   - **Tính tay (Lượt 0):** `sigmoid(0.0) = 0.5` → cả 100 bông hoa đều có xác suất dự đoán ban đầu là `0.5` (máy hoàn toàn chưa biết loài nào với loài nào).

5. **`self.loss_history.append(self.loss(y, y_pred))`**
   - Lưu lại giá trị hàm mất mát trước khi cập nhật của lượt hiện tại.
   - **Tính tay (Lượt 0):** Ghi `0.69315` vào `self.loss_history`.

6. **`dw = np.dot(X.T, (y_pred - y)) / n_samples`**
   - Tính vector độ dốc (gradient) theo 2 trọng số $w_1, w_2$:
     - `y_pred - y` là mảng sai lệch cỡ `(100,)`: mẫu nào `y = 0` mà máy đoán `0.5` thì sai lệch là `+0.5` (đoán hơi cao); mẫu nào `y = 1` mà máy đoán `0.5` thì sai lệch là `-0.5` (đoán hơi thấp).
     - `X.T` là **ma trận chuyển vị** của `X`, đổi kích thước từ `(100, 2)` thành `(2, 100)` — hàng 0 chứa 100 giá trị chiều dài đài hoa, hàng 1 chứa 100 giá trị chiều rộng đài hoa.
     - `np.dot(X.T, (y_pred - y))` nhân ma trận `(2, 100)` với vector `(100,)` → ra vector cỡ `(2,)` chứa tổng $(p_i - y_i)x_{i1}$ và tổng $(p_i - y_i)x_{i2}$.
     - Chia cho `n_samples` (`100`) để lấy **đạo hàm trung bình**.
   - **Tính tay (Lượt 0):**
     - Riêng Hàng 1 (`[-0.5811, 0.8418]`, `y = 0`, `p - y = +0.5`) đóng góp `0.5 * [-0.5811, 0.8418] = [-0.29055, +0.4209]`.
     - Cộng dồn toàn bộ 100 hàng rồi chia `100` cho ra **`dw ≈ [-0.36415, 0.34534]`**.

7. **`db = np.mean(y_pred - y)`**
   - Tính đạo hàm trung bình theo độ lệch `b`. Vì tăng `b` làm tăng `z` một lượng như nhau ở mọi hàng (hệ số nhân là `1`), đạo hàm chỉ là trung bình của `y_pred - y`.
   - **Tính tay (Lượt 0):** Có đúng 50 mẫu `y = 0` (sai lệch `+0.5`) và 50 mẫu `y = 1` (sai lệch `-0.5`) → `(50 * 0.5 + 50 * (-0.5)) / 100 = 0.0` → **`db = 0.0`**.

8. **`self.weights -= self.learning_rate * dw` và `self.bias -= self.learning_rate * db`**
   - Bước ngược chiều đạo hàm (dấu `-=` tương đương `self.weights = self.weights - self.learning_rate * dw`).
   - **Tính tay (Lượt 0, với `learning_rate = 0.1`):**
     - `w mới = [0., 0.] - 0.1 * [-0.36415, 0.34534] = [0.036415, -0.034534]`
     - `b mới = 0 - 0.1 * 0.0 = 0.0`
   - **Kiểm chứng ngay trên Hàng 1 (`[-0.5811, 0.8418]`, nhãn thật `0`) sau Bước 1:**
     - `z mới = (-0.5811) * 0.036415 + (0.8418) * (-0.034534) + 0 ≈ -0.05023`.
     - `p mới = 1 / (1 + e^(0.05023)) ≈ 0.4875` — xác suất lớp `1` đã **giảm từ `0.5` xuống `0.4875`**, đi đúng hướng về phía nhãn thật `0`!

9. **`final_pred = self.predict_proba(X)` và `self.loss_history.append(self.loss(y, final_pred))`**
   - Vì bên trong vòng lặp ta ghi Loss **trước** bước cập nhật, hai dòng này tính và lưu thêm mốc Loss cuối cùng **sau lượt cập nhật thứ 200** (nên `loss_history` có đủ 201 mốc từ lượt 0 đến lượt 200, và `loss_history[-1]` là Loss cuối cùng).

---

### 3.4. Hàm suy luận — `predict_proba` và `predict` (Dòng 40–45)

```python
    def predict_proba(self, X):
        z = np.dot(X, self.weights) + self.bias
        return self.sigmoid(z)

    def predict(self, X):
        return np.where(self.predict_proba(X) >= 0.5, 1, 0)
```

1. **`predict_proba(self, X)`**
   - Khóa cứng `self.weights` và `self.bias` đã học, tính điểm tuyến tính `z` cho toàn bộ mẫu trong `X` rồi đưa qua `self.sigmoid(z)` để trả về **mảng xác suất thuộc lớp `1`** (các số thực nằm trong `(0, 1)`).
   - **Tính tay minh họa:** Nếu một bông hoa có `z = +2.0`, `predict_proba` trả về `0.8808` (88,08% là Versicolor); nếu `z = -2.0`, trả về `0.1192` (11,92% là Versicolor → nghiêng mạnh về Setosa).

2. **`predict(self, X)`**
   - Gọi `self.predict_proba(X)` rồi dùng `np.where(..., 1, 0)` chốt nhãn: hễ xác suất `>= 0.5` (tương đương `z >= 0`) thì gán nhãn **`1`**, ngược lại gán nhãn **`0`**.
   - **Tại sao tách riêng `predict_proba` và `predict`?**
     - Vì ưu điểm lớn nhất của Hồi quy Logistic là **trả ra được xác suất** (để sau này bạn có thể đổi ngưỡng quyết định từ `0.5` sang `0.3` hoặc `0.7` tùy bài toán y tế hay lọc thư rác mà không cần huấn luyện lại!).

---

### 3.5. Khối đọc dữ liệu, chuẩn hóa và chạy thử — `if __name__ == "__main__":` (Dòng 48–64)

```python
if __name__ == "__main__":
    data_path = Path(__file__).with_name("iris.csv")
    data = np.loadtxt(data_path, delimiter=",", skiprows=1)
    X = data[:, :2]
    y = data[:, 2]
    X = (X - X.mean(axis=0)) / X.std(axis=0)

    for lr in [0.01, 0.1, 1.0]:
        model = LogisticRegression(learning_rate=lr, epochs=200)
        model.fit(X, y)
        y_pred = model.predict(X)
        final_loss = model.loss_history[-1]
        correct = np.sum(y_pred == y)
        print(
            f"Learning rate {lr}: Loss = {final_loss:.5f}, "
            f"Weights = {model.weights.round(4)}, Bias = {model.bias:.4f}, "
            f"Đúng = {correct}/{len(y)}"
        )
```

1. **`data_path = Path(__file__).with_name("iris.csv")`**
   - Lấy đường dẫn của chính file Python đang chạy (`__file__`), rồi thay tên file thành `iris.csv` nằm cùng thư mục `chuong_6`. Nhờ vậy dù bạn đứng ở thư mục nào để chạy lệnh PowerShell, Python vẫn tìm đúng file CSV.

2. **`data = np.loadtxt(data_path, delimiter=",", skiprows=1)`**
   - Đọc bảng số từ `iris.csv`, tách các cột bằng dấu phẩy `","`, bỏ qua dòng đầu tiên (`skiprows=1`) vì dòng đầu là tiêu đề chữ `dai_dai_hoa_cm,rong_dai_hoa_cm,loai`.
   - **Dữ liệu thành gì:** Mảng NumPy 2 chiều `data` cỡ `(100, 3)` (100 hàng, 3 cột số thực).

3. **`X = data[:, :2]` và `y = data[:, 2]`**
   - Dấu `:` đầu tiên nghĩa là lấy **tất cả 100 hàng**.
   - `:2` lấy cột 0 và cột 1 (dừng trước 2) → `X` cỡ `(100, 2)`.
   - `2` lấy đúng cột cuối (cột chỉ số 2) → `y` cỡ `(100,)` chứa nhãn `0.` và `1.`.

4. **`X = (X - X.mean(axis=0)) / X.std(axis=0)`**
   - **Chuẩn hóa Z-score** theo từng cột (`axis=0` là tính dọc xuống từng cột): trừ đi trung bình cột rồi chia cho độ lệch chuẩn cột.
   - **Tính tay cho Hàng 1 (`[5.1, 3.5]`):**
     - Cột 0 (chiều dài): trung bình `5.471`, độ lệch chuẩn `0.63848` → `(5.1 - 5.471) / 0.63848 ≈ -0.5811` (dài ít hơn mức trung bình).
     - Cột 1 (chiều rộng): trung bình `3.099`, độ lệch chuẩn `0.47634` → `(3.5 - 3.099) / 0.47634 ≈ +0.8418` (rộng hơn mức trung bình).
   - **Tại sao cần chuẩn hóa?** Đưa mọi đặc trưng về trung bình `0`, độ lệch chuẩn `1` để các đường đồng mức của hàm Loss tròn đều, giúp Gradient Descent đi thẳng xuống đáy nhanh và ổn định.

5. **Vòng `for lr in [0.01, 0.1, 1.0]:` và lệnh `print`**
   - Chạy thử 3 mô hình độc lập với 3 tốc độ học khác nhau trong cùng 200 lượt.
   - `model.loss_history[-1]` lấy phần tử cuối cùng (chỉ số `-1` trong Python là phần tử cuối danh sách).
   - `y_pred == y` so từng cặp phần tử ra mảng `True/False`, `np.sum(...)` đếm tổng số `True` (vì `True = 1`, `False = 0`).
   - **Kết quả số liệu thu được:**
     - Với `lr = 0.01`: `Loss = 0.39356`, đúng **`99/100`** mẫu.
     - Với `lr = 0.1`: `Loss = 0.10468`, đúng **`99/100`** mẫu.
     - Với `lr = 1.0`: `Loss = 0.02625`, đúng **`100/100`** mẫu.

---

## 4. Tổng kết mạch lý thuyết và dòng chảy dữ liệu (dùng để trình bày vấn đáp)

### Bức tranh lý thuyết chung
**Hồi quy Logistic (Logistic Regression)** là mô hình phân lớp tuyến tính dựa trên xác suất. Thay vì chỉ kẻ đường thẳng và cắt cứng `0 / 1` như Perceptron, mô hình tính tổ hợp tuyến tính $z = w \cdot x + b$, biến đổi qua đường cong trơn **Sigmoid** để thu được xác suất $p = P(y = 1 \mid x) \in (0, 1)$, đo sai lệch bằng hàm mất mát lồi **Binary Cross-Entropy**, rồi dùng **Batch Gradient Descent** cập nhật dần $w$ và $b$ để hạ thấp hàm mất mát xuống cực tiểu toàn cục.

Toàn bộ chương trình vận hành qua **6 chặng liên tiếp**:

### Chặng 1: Nạp và chuẩn hóa dữ liệu — đầu khối `if __name__ == "__main__":`
- **Ý nghĩa lý thuyết:** Tách đặc trưng đầu vào $X$ và nhãn $y$, sau đó đưa các cột đặc trưng về cùng thang đo chuẩn hóa Z-score (trung bình `0`, độ lệch chuẩn `1`) để Gradient Descent hội tụ nhanh và không bị cột có biên độ lớn lấn át.
- **Xử lý dữ liệu & dữ liệu thành gì:** File văn bản `iris.csv` → ma trận `data` cỡ `(100, 3)` → tách thành ma trận đặc trưng `X` cỡ `(100, 2)` và vector nhãn `y` cỡ `(100,)` → sau chuẩn hóa, `X` vẫn có cỡ `(100, 2)` nhưng các số nằm quanh `0` (ví dụ hàng đầu từ `[5.1, 3.5]` thành `[-0.5811, 0.8418]`).

### Chặng 2: Cấu hình siêu tham số — `__init__(self, learning_rate=0.1, epochs=200)`
- **Ý nghĩa lý thuyết:** Cố định hai siêu tham số điều khiển quá trình tối ưu hóa: tốc độ học $\eta$ (`learning_rate`) và số lượt cập nhật (`epochs`).
- **Xử lý dữ liệu & dữ liệu thành gì:** Tạo đối tượng `model` chứa sẵn `learning_rate`, `epochs`, `weights = None`, `bias = 0`, `loss_history = []`.

### Chặng 3: Khởi tạo tham số mô hình — đầu hàm `fit(self, X, y)`
- **Ý nghĩa lý thuyết:** Xác định số mẫu $N$ và số đặc trưng $d$, khởi tạo mọi trọng số và độ lệch bằng `0` (tương ứng trạng thái ban đầu trung lập: mọi mẫu đều có $z = 0$ và xác suất $p = 0.5$).
- **Xử lý dữ liệu & dữ liệu thành gì:** Từ `X.shape = (100, 2)`, rút ra `n_samples = 100`, `n_features = 2`, tạo vector `self.weights = array([0., 0.])` (số thực cỡ `(2,)`) và `self.bias = 0`.

### Chặng 4: Vòng lặp Batch Gradient Descent — lõi hàm `fit`
Lặp 200 lượt; trong **mỗi lượt**, dữ liệu đi qua đúng 5 bước lý thuyết trên toàn bộ 100 mẫu cùng lúc:
1. **Tính tổ hợp tuyến tính — `z = np.dot(X, self.weights) + self.bias`:** Ma trận `X` cỡ `(100, 2)` nhân vector `weights` cỡ `(2,)` cộng `bias` → mảng `z` cỡ `(100,)` chứa 100 số thực.
2. **Hàm kích hoạt Sigmoid — `y_pred = self.sigmoid(z)`:** Áp dụng $\frac{1}{1 + e^{-z}}$ lên từng phần tử của `z` → mảng `y_pred` cỡ `(100,)` chứa 100 xác suất nằm trong `(0, 1)`.
3. **Tính và lưu hàm mất mát BCE — `self.loss_history.append(self.loss(y, y_pred))`:** Kẹp xác suất tránh `log(0)` rồi tính $-\frac{1}{N}\sum [y\ln p + (1-y)\ln(1-p)]$ → nén 100 sai lệch thành **1 con số thực dương duy nhất** (bắt đầu từ `0.69315` và giảm dần qua các lượt).
4. **Tính đạo hàm trung bình — `dw = np.dot(X.T, (y_pred - y)) / n_samples` và `db = np.mean(y_pred - y)`:** Nhân ma trận chuyển vị `X.T` cỡ `(2, 100)` với vector sai lệch `(y_pred - y)` cỡ `(100,)` rồi chia `100` → ra vector độ dốc `dw` cỡ `(2,)` (cùng kích thước với `weights`) và 1 số thực `db`.
5. **Cập nhật tham số ngược chiều đạo hàm — `self.weights -= self.learning_rate * dw` và `self.bias -= self.learning_rate * db`:** Xoay và dịch đường phân chia $w \cdot x + b = 0$ để giảm hàm mất mát. Sau vòng cuối, lưu thêm 1 mốc Loss cuối cùng vào `self.loss_history`.

### Chặng 5: Suy luận xác suất và chốt nhãn — `predict_proba(X)` và `predict(X)`
- **Ý nghĩa lý thuyết:** Khóa cứng `weights` và `bias` đã học; `predict_proba` tính xác suất hậu nghiệm $P(y = 1 \mid x)$, còn `predict` áp ngưỡng quyết định `0.5` để đưa ra nhãn phân lớp cuối cùng.
- **Xử lý dữ liệu & dữ liệu thành gì:** Ma trận `X` cỡ `(100, 2)` → qua `predict_proba` thành mảng 100 số thực trong `(0, 1)` → qua `predict` (`np.where(..., 1, 0)`) thành mảng 100 số nguyên `0` hoặc `1`.

### Chặng 6: So sánh 3 tốc độ học — vòng `for lr in [0.01, 0.1, 1.0]:`
- **Ý nghĩa:** Quan sát trực tiếp ảnh hưởng của `learning_rate` trong cùng 200 lượt học: tốc độ `0.01` đi chậm (`Loss = 0.39356`), `0.1` đi nhanh hơn hẳn (`Loss = 0.10468`), và `1.0` hạ sâu nhất (`Loss = 0.02625`, phân loại đúng `100/100` mẫu trên tập học).

---

## 5. Bộ câu hỏi vấn đáp thường gặp

**1. Tại sao tên là "Hồi quy Logistic" (Logistic Regression) nhưng lại dùng cho bài toán phân lớp?**
- Vì mô hình vẫn dùng phương trình **hồi quy tuyến tính** $z = w \cdot x + b$ để dự đoán giá trị liên tục (log-odds $\ln\frac{p}{1-p}$), sau đó mới ép qua hàm Sigmoid thành xác suất $p \in (0, 1)$ rồi đặt ngưỡng `0.5` để **phân lớp** `0` hoặc `1`.

**2. Tại sao không dùng hàm mất mát bình phương sai số MSE như Hồi quy tuyến tính mà phải dùng Binary Cross-Entropy?**
- Có hai lý do cốt lõi:
  1. Khi ghép MSE với hàm phi tuyến Sigmoid, bề mặt mất mát trở thành **hàm không lồi** (có nhiều hố cực tiểu địa phương), Gradient Descent dễ bị kẹt ở đáy giả. Ngược lại, **Binary Cross-Entropy + Sigmoid là hàm lồi chặt** nên chỉ có **1 đáy duy nhất**, đảm bảo hội tụ về nghiệm tốt nhất.
  2. Đạo hàm của BCE theo $z$ triệt tiêu rất đẹp, rút gọn gọn gàng thành đúng `y_pred - y` (không bị kẹt gradient gần 0 khi đoán sai quá tự tin như MSE).

**3. Tại sao công thức `dw = np.dot(X.T, (y_pred - y)) / n_samples` phải chuyển vị `X.T` và chia cho `n_samples`?**
- Kiểm tra bằng kích thước ma trận: `X` cỡ `(100, 2)`, còn `y_pred - y` cỡ `(100,)`. Muốn nhân gom theo 100 mẫu để ra 2 đạo hàm tương ứng với 2 trọng số `[w1, w2]`, ta phải xoay `X` thành `X.T` cỡ `(2, 100)` rồi nhân `(2, 100) × (100,) → (2,)`.
- Chia cho `n_samples` (`100`) là vì hàm mất mát `loss` lấy **trung bình** (`np.mean`) nên đạo hàm cũng phải lấy trung bình — giúp độ lớn bước nhảy không bị phình to gấp 10 lần nếu bộ dữ liệu tăng từ 100 mẫu lên 1.000 mẫu.

**4. Tại sao hai tốc độ `lr = 0.01` và `lr = 0.1` đều đoán đúng `99/100` mẫu nhưng `Loss` lại chênh nhau tới gần 4 lần (`0.39356` so với `0.10468`)?**
- Vì **số mẫu đúng** chỉ nhìn xem xác suất nằm **trên hay dưới `0.5`** (ví dụ đoán `0.52` và đoán `0.98` cho mẫu `y = 1` đều được tính là "đúng 1 mẫu").
- Ngược lại, **Loss (Binary Cross-Entropy)** đo cả **độ tự tin**: với `lr = 0.01`, sau 200 lượt máy mới chỉ đi được một đoạn ngắn nên xác suất còn lửng lơ quanh `0.6–0.7` (Loss còn cao `0.39356`); với `lr = 0.1`, các trọng số đã lớn hơn nên máy tự tin hơn hẳn (`0.9+`), kéo Loss tụt xuống `0.10468`.

**5. Có phải `learning_rate` càng lớn thì càng tốt không?**
- **Không!** Trong 3 mức thử `[0.01, 0.1, 1.0]` trên dữ liệu đã chuẩn hóa này, `1.0` cho kết quả tốt nhất trong 200 lượt. Nhưng nếu tăng quá lớn (ví dụ `lr = 50` hoặc `100`), bước nhảy `- lr * dw` sẽ vọt lố qua đáy hàm mất mát, gây dao động mạnh hoặc làm `z` quá lớn dẫn đến tràn số ở `np.exp(-z)`.

**6. Tại sao phải chuẩn hóa `X = (X - X.mean(axis=0)) / X.std(axis=0)` trước khi học?**
- Nếu một cột có giá trị cỡ `1000` và cột kia cỡ `0.1`, độ dốc `dw` giữa hai cột chênh nhau hàng chục nghìn lần, khiến Gradient Descent chạy zíc-zắc rất chậm hoặc cần `learning_rate` siêu nhỏ. Chuẩn hóa đưa các cột về cùng đơn vị (số độ lệch chuẩn quanh `0`) giúp thuật toán hội tụ mượt và nhanh hơn nhiều.
- *(Lưu ý thực tế: nếu bài toán có chia tập `train / test`, ta chỉ được tính `mean` và `std` trên tập `train` rồi áp dụng lại cho tập `test` để tránh rò rỉ dữ liệu).*

**7. Đường biên phân chia (`p = 0.5`) trong bài này có phương trình là gì?**
- Ta có $p = \frac{1}{1 + e^{-z}} = 0.5 \iff 1 + e^{-z} = 2 \iff e^{-z} = 1 \iff z = 0$.
- Do đó đường biên quyết định chính là đường thẳng $w_1 x_1 + w_2 x_2 + b = 0$ — **hoàn toàn là một đường thẳng tuyến tính giống Perceptron**, nên Hồi quy Logistic thuần cũng không tự tách được dữ liệu phi tuyến như XOR hay 2 vòng tròn đồng tâm nếu không tạo thêm đặc trưng phi tuyến.
