# Bài 3.26 · Bốn bước hạ Gradient (Gradient Descent) trên parabol

[Đề PDF trang 14 · trang in 13](../../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=14) · [Mở chương trình](bai_26_gradient_descent.py) · [Cách cài và mục lục](../README.md) · [Mô phỏng · Hạ Gradient trên hàm bậc hai](../../index.html#/chuong/3/ly-thuyet/gd/thu-nghiem)

Từ thư mục `van_dap`, chạy chương trình trong PowerShell:

```powershell
.\.venv\Scripts\python.exe -X utf8 .\chuong_3\bai_26_gradient_descent.py
```

---

## 1. Ý tưởng của bài toán Gradient Descent

### 1.1. Bài toán muốn giải quyết điều gì?
Đề bài cho một hàm số bậc hai:
$$f(x) = x^2 - 4x + 5$$
cùng điểm xuất phát $x_0 = 5$ và tốc độ học $\eta = 0.2$. Ta cần:
1. Tính đạo hàm $f'(x)$.
2. Thực hiện **4 bước cập nhật** bằng thuật toán **Gradient Descent** (hạ gradient).
3. Tính giá trị hàm $f(x)$ sau mỗi bước và nhận xét quá trình hội tụ.

Trong Học máy, hầu hết các mô hình đều định nghĩa một **hàm mất mát (loss function)** $f(x)$ đo mức độ sai sót của mô hình — giá trị $f(x)$ càng nhỏ thì mô hình càng tốt. Mục tiêu của **Gradient Descent** là tìm ra giá trị $x$ sao cho $f(x)$ đạt **nhỏ nhất (cực tiểu)**.

### 1.2. Nhìn bằng hình học: Đi xuống đáy thung lũng
Nếu tách bình phương hoàn chỉnh, ta thấy:
$$f(x) = x^2 - 4x + 5 = (x - 2)^2 + 1$$
Đồ thị của $f(x)$ là một **thung lũng hình chữ U (parabol)** có điểm đáy thấp nhất tại $x^* = 2$, với độ cao đáy là $f(2) = 1$.

Hãy hình dung bạn đang bị bịt mắt đứng trên sườn dốc bên phải tại $x_0 = 5$ (độ cao $f(5) = 10$) và muốn mò đường xuống đáy thung lũng:
- **Dùng chân cảm nhận độ dốc — chính là đạo hàm $f'(x) = 2x - 4$:**
  - Nếu $f'(x) > 0$: sườn dốc đang **đi lên về bên phải** → muốn xuống đáy thì phải bước **sang trái** (giảm $x$).
  - Nếu $f'(x) < 0$: sườn dốc đang **đi lên về bên trái** → muốn xuống đáy thì phải bước **sang phải** (tăng $x$).
  - Nếu $f'(x) = 0$: mặt đất **phẳng** → bạn đã chạm đáy cực tiểu!
  - Độ lớn $|f'(x)|$ càng lớn nghĩa là dốc càng đứng (còn xa đáy), càng nhỏ nghĩa là mặt đất càng thoai thoải (sắp tới đáy).
- **Quy tắc bước đi (công thức cập nhật Gradient Descent):**
  $$x_{\text{mới}} = x_{\text{cũ}} - \eta \cdot f'(x_{\text{cũ}})$$
  - **Dấu trừ `-` là linh hồn của thuật toán:** Đạo hàm $f'(x)$ luôn chỉ về chiều **làm hàm tăng**, nên muốn **làm hàm giảm** ta bắt buộc phải đi **ngược dấu** đạo hàm.
  - **Tốc độ học $\eta$ (`learning_rate`):** Kiểm soát độ dài mỗi bước chân. Với $\eta = 0.2$, ta bước một đoạn vừa phải, không quá rón rén (chậm) mà cũng không quá sải dài đến mức nhảy vọt sang sườn bên kia.

---

## 2. Toàn bộ mã nguồn ([bai_26_gradient_descent.py](bai_26_gradient_descent.py))

```python
class GradientDescent:
    def __init__(self, learning_rate=0.2, steps=4):
        self.learning_rate = learning_rate
        self.steps = steps
        self.x = None
        self.history = []

    def loss(self, x):
        return x ** 2 - 4 * x + 5

    def gradient(self, x):
        return 2 * x - 4

    def fit(self, x0):
        self.x = x0
        self.history = [(0, self.x, self.loss(self.x))]

        for step in range(1, self.steps + 1):
            grad = self.gradient(self.x)
            self.x = self.x - self.learning_rate * grad
            self.history.append((step, self.x, self.loss(self.x)))

    def predict(self):
        return self.x


if __name__ == "__main__":
    model = GradientDescent(learning_rate=0.2, steps=4)
    model.fit(x0=5)

    for step, x_val, f_val in model.history:
        print(f"Bước {step}: x = {x_val:.4f}, f(x) = {f_val:.8f}")

    print(f"Giá trị x sau {model.steps} bước: {model.predict():.4f}")
```

*(Lưu ý: Chương trình này hoàn toàn dùng Python thuần, không cần cài thư viện ngoài nên chạy được ngay trên mọi máy có Python.)*

---

## 3. Giải thích chi tiết từng cụm code kèm tính tay

### 3.1. Khởi tạo bộ khung — `__init__` (Dòng 1–6)

```python
class GradientDescent:
    def __init__(self, learning_rate=0.2, steps=4):
        self.learning_rate = learning_rate
        self.steps = steps
        self.x = None
        self.history = []
```

1. **`class GradientDescent:`**
   - Tạo bản thiết kế cho bộ máy tối ưu hóa Gradient Descent, gom chung **bộ nhớ** (`learning_rate`, `steps`, `x`, `history`) và **hành động** (`loss`, `gradient`, `fit`, `predict`) vào cùng một đối tượng — giống hệt cách ta thiết kế `class Perceptron` ở Bài 29.

2. **`def __init__(self, learning_rate=0.2, steps=4):`**
   - Hàm khởi tạo tự động chạy khi ta gọi `model = GradientDescent(learning_rate=0.2, steps=4)`.
   - `self` đại diện cho chính chiếc máy `model` đang được tạo ra.
   - `learning_rate=0.2`: tốc độ học $\eta$ mặc định bằng `0.2` (đúng đề Bài 3.26).
   - `steps=4`: số bước cập nhật mặc định bằng `4` (giống tham số `epochs` ở Bài 29).

3. **`self.learning_rate = learning_rate` và `self.steps = steps`**
   - Lưu hai siêu tham số vào bộ nhớ của máy để hàm `fit` đọc lại khi chạy vòng lặp.

4. **`self.x = None`**
   - Tạo ngăn nhớ cho vị trí hiện tại `x`. Vì lúc mới tạo máy chưa bắt đầu chạy từ điểm xuất phát `x0`, nên đặt tạm là `None` (chưa có giá trị).

5. **`self.history = []`**
   - Tạo một danh sách rỗng để ghi lại nhật ký sau từng bước (gồm số thứ tự bước, giá trị `x`, và giá trị hàm `f(x)`), phục vụ in ra đối chiếu từng con số với tính tay.

- **Trạng thái thực tế sau khi gọi `model = GradientDescent(learning_rate=0.2, steps=4)`:**
  Chiếc máy `model` đang giữ `learning_rate = 0.2`, `steps = 4`, `x = None`, `history = []`.

---

### 3.2. Định nghĩa hàm mục tiêu và đạo hàm — `loss` và `gradient` (Dòng 8–12)

```python
    def loss(self, x):
        return x ** 2 - 4 * x + 5

    def gradient(self, x):
        return 2 * x - 4
```

1. **`def loss(self, x): return x ** 2 - 4 * x + 5`**
   - Cài đặt đúng hàm mục tiêu $f(x) = x^2 - 4x + 5$. Trong Python, `**` là phép lũy thừa (`x ** 2` nghĩa là $x^2$).
   - **Tính tay tương ứng:**
     - Gọi `self.loss(5)` → `5**2 - 4*5 + 5 = 25 - 20 + 5 = 10`.
     - Gọi `self.loss(3.8)` → `3.8**2 - 4*3.8 + 5 = 14.44 - 15.2 + 5 = 4.24`.

2. **`def gradient(self, x): return 2 * x - 4`**
   - Cài đặt đạo hàm bậc nhất $f'(x) = 2x - 4$ (lấy đạo hàm từng hạng tử: $(x^2)' = 2x$, $(-4x)' = -4$, $(5)' = 0$).
   - **Tại sao tách `loss` và `gradient` thành hai hàm riêng?**
     - Code sạch, đọc vào thấy ngay hàm nào tính độ cao $f(x)$, hàm nào tính độ dốc $f'(x)$.
     - Sau này nếu đổi sang hàm khác (ví dụ $f(x) = x^2$ của BT 3.23), chỉ cần sửa đúng 2 dòng trong `loss` và `gradient`, còn toàn bộ thuật toán trong `fit` giữ nguyên 100%!
   - **Tính tay tương ứng:**
     - Gọi `self.gradient(5)` → `2 * 5 - 4 = 6` (dương → sườn đang đi lên về bên phải → cần bước sang trái).
     - Gọi `self.gradient(3.8)` → `2 * 3.8 - 4 = 3.6` (vẫn dương nhưng nhỏ hơn `6` → vẫn bước sang trái, nhưng bước ngắn lại).

---

### 3.3. Khởi tạo và vòng lặp cập nhật — `fit` (Dòng 14–21)

```python
    def fit(self, x0):
        self.x = x0
        self.history = [(0, self.x, self.loss(self.x))]

        for step in range(1, self.steps + 1):
            grad = self.gradient(self.x)
            self.x = self.x - self.learning_rate * grad
            self.history.append((step, self.x, self.loss(self.x)))
```

1. **`def fit(self, x0):` và `self.x = x0`**
   - Nhận điểm xuất phát `x0` và gán vào ngăn nhớ `self.x` của chiếc máy.
   - **Tính tay tương ứng:** Khi gọi `model.fit(x0=5)`, ta có `self.x = 5`.

2. **`self.history = [(0, self.x, self.loss(self.x))]`**
   - Ghi lại trạng thái ban đầu (Bước 0) dưới dạng một bộ 3 số `(bước, x, f(x))`.
   - Việc khởi tạo lại `self.history = [...]` ngay đầu `fit` đảm bảo nếu bạn gọi `model.fit(...)` lần thứ hai, nhật ký cũ không bị dính lẫn vào lần chạy mới.
   - **Tính tay tương ứng:** `self.loss(5) = 10`, nên `self.history` lúc này chứa 1 phần tử: `[(0, 5, 10)]`.

3. **`for step in range(1, self.steps + 1):`**
   - `range(1, 5)` sinh lần lượt các số `1, 2, 3, 4` (vì trong Python, `range(a, b)` dừng trước `b`).
   - Lý do viết `range(1, self.steps + 1)` thay vì `range(self.steps)` là để biến `step` đánh số tự nhiên là **Bước 1, Bước 2, Bước 3, Bước 4** (vì Bước 0 đã lưu ở dòng trên).

4. **`grad = self.gradient(self.x)`**
   - Tính độ dốc $f'(x)$ tại vị trí `self.x` hiện tại.
   - **Tính tay qua cả 4 bước:**
     - **Bước 1** (đang ở `x = 5`): `grad = 2 * 5 - 4 = 6`
     - **Bước 2** (đang ở `x = 3.8`): `grad = 2 * 3.8 - 4 = 3.6`
     - **Bước 3** (đang ở `x = 3.08`): `grad = 2 * 3.08 - 4 = 2.16`
     - **Bước 4** (đang ở `x = 2.648`): `grad = 2 * 2.648 - 4 = 1.296`

5. **`self.x = self.x - self.learning_rate * grad`**
   - Đây là dòng **cốt lõi của thuật toán Gradient Descent**: lấy vị trí cũ trừ đi tích của tốc độ học với đạo hàm ($x_{\text{mới}} = x_{\text{cũ}} - \eta \cdot f'(x_{\text{cũ}})$).
   - **Tính tay qua cả 4 bước (với `learning_rate = 0.2`):**
     - **Bước 1:** `x = 5 - 0.2 * 6 = 5 - 1.2 = 3.8`
     - **Bước 2:** `x = 3.8 - 0.2 * 3.6 = 3.8 - 0.72 = 3.08`
     - **Bước 3:** `x = 3.08 - 0.2 * 2.16 = 3.08 - 0.432 = 2.648`
     - **Bước 4:** `x = 2.648 - 0.2 * 1.296 = 2.648 - 0.2592 = 2.3888`

6. **`self.history.append((step, self.x, self.loss(self.x)))`**
   - Tính độ cao mới `self.loss(self.x)` rồi nối bộ 3 số `(step, x mới, f(x mới))` vào cuối danh sách `self.history`.
   - **Tính tay qua cả 4 bước:**
     - **Sau Bước 1:** `f(3.8) = (3.8 - 2)^2 + 1 = 1.8^2 + 1 = 4.24` → lưu `(1, 3.8, 4.24)`
     - **Sau Bước 2:** `f(3.08) = (3.08 - 2)^2 + 1 = 1.08^2 + 1 = 2.1664` → lưu `(2, 3.08, 2.1664)`
     - **Sau Bước 3:** `f(2.648) = (2.648 - 2)^2 + 1 = 0.648^2 + 1 = 1.419904` → lưu `(3, 2.648, 1.419904)`
     - **Sau Bước 4:** `f(2.3888) = (2.3888 - 2)^2 + 1 = 0.3888^2 + 1 = 1.15116544` → lưu `(4, 2.3888, 1.15116544)`

---

### 3.4. Trả kết quả tối ưu — `predict` (Dòng 23–24)

```python
    def predict(self):
        return self.x
```

- **Giải thích:** Giữ cùng quy ước đặt tên `fit` / `predict` quen thuộc như Bài 29. Sau khi `fit` chạy xong 4 bước, hàm `predict` mở ngăn nhớ `self.x` và trả về giá trị $x$ tốt nhất máy vừa tìm được (không cập nhật thêm).
- **Tính tay tương ứng:** Trả về số thực `2.3888`.

---

### 3.5. Khối chạy thử — `if __name__ == "__main__":` (Dòng 27–34)

```python
if __name__ == "__main__":
    model = GradientDescent(learning_rate=0.2, steps=4)
    model.fit(x0=5)

    for step, x_val, f_val in model.history:
        print(f"Bước {step}: x = {x_val:.4f}, f(x) = {f_val:.8f}")

    print(f"Giá trị x sau {model.steps} bước: {model.predict():.4f}")
```

1. **`if __name__ == "__main__":`**
   - Cổng kiểm tra chỉ chạy đoạn thử nghiệm khi bạn chạy trực tiếp file `bai_26_gradient_descent.py`.
2. **`model = GradientDescent(learning_rate=0.2, steps=4)` và `model.fit(x0=5)`**
   - Khởi tạo máy với đúng siêu tham số của đề bài, rồi chạy 4 bước hạ gradient từ $x_0 = 5$.
3. **`for step, x_val, f_val in model.history:`**
   - Mở từng bộ 3 phần tử trong danh sách `model.history` (lần lượt từ Bước 0 đến Bước 4), gán vào 3 biến `step`, `x_val`, `f_val` rồi in ra màn hình.
   - Ký hiệu `:.4f` và `:.8f` trong f-string giúp định dạng in đúng 4 chữ số thập phân cho `x` và 8 chữ số thập phân cho `f(x)` để thấy trọn vẹn kết quả `1.15116544` ở Bước 4.
4. **Kết quả in ra màn hình:**
   ```text
   Bước 0: x = 5.0000, f(x) = 10.00000000
   Bước 1: x = 3.8000, f(x) = 4.24000000
   Bước 2: x = 3.0800, f(x) = 2.16640000
   Bước 3: x = 2.6480, f(x) = 1.41990400
   Bước 4: x = 2.3888, f(x) = 1.15116544
   Giá trị x sau 4 bước: 2.3888
   ```

---

## 4. Tổng kết mạch lý thuyết và dòng chảy dữ liệu (dùng để trình bày vấn đáp)

### Bức tranh lý thuyết chung
**Gradient Descent (hạ gradient)** là thuật toán tối ưu hóa lặp dùng để tìm điểm cực tiểu của một hàm khả vi $f(x)$. Thay vì giải trực tiếp phương trình $f'(x) = 0$ (điều rất khó hoặc bất khả thi với các mô hình Học máy hàng triệu tham số), thuật toán chọn một điểm xuất phát $x_0$ rồi lặp đi lặp lại việc bước ngược chiều đạo hàm $x_{t+1} = x_t - \eta f'(x_t)$ để giảm dần giá trị $f(x)$.

Toàn bộ chương trình vận hành qua **5 chặng liên tiếp**:

### Chặng 1: Thiết lập siêu tham số — `__init__(self, learning_rate=0.2, steps=4)`
- **Ý nghĩa lý thuyết:** Quy định sẵn các siêu tham số điều khiển quá trình tối ưu hóa: tốc độ học $\eta = 0.2$ (độ dài bước nhảy) và số bước lặp `steps = 4` (điều kiện dừng theo số bước).
- **Xử lý dữ liệu & dữ liệu thành gì:** Tạo đối tượng `model` với 4 ngăn nhớ: `learning_rate = 0.2`, `steps = 4`, `x = None`, `history = []`.

### Chặng 2: Định nghĩa bề mặt mất mát và độ dốc — `loss(x)` và `gradient(x)`
- **Ý nghĩa lý thuyết:** Cung cấp cho thuật toán hai thông tin toán học thiết yếu tại bất kỳ vị trí $x$ nào: độ cao $f(x) = x^2 - 4x + 5$ (để đo xem ta đang còn cách đáy bao xa) và đạo hàm $f'(x) = 2x - 4$ (để biết hướng đi xuống và độ dốc của sườn).
- **Xử lý dữ liệu & dữ liệu thành gì:** Nhận vào 1 số thực `x`, trả ra 1 số thực là độ cao `f(x)` hoặc độ dốc `f'(x)`.

### Chặng 3: Khởi tạo vị trí ban đầu và chạy vòng lặp hạ gradient — `fit(x0)`
- **Ý nghĩa lý thuyết:** Đặt điểm xuất phát tại $x_0 = 5$, rồi lặp đúng 4 bước. Ở mỗi bước, dữ liệu đi qua đúng 3 thao tác:
  1. **Tính đạo hàm — `grad = self.gradient(self.x)`:** Đo độ dốc tại vị trí hiện tại. Vì đang đứng bên phải đáy ($x > 2$), `grad` luôn dương và giảm dần từ `6` → `3.6` → `2.16` → `1.296`.
  2. **Bước ngược chiều đạo hàm — `self.x = self.x - self.learning_rate * grad`:** Dịch chuyển `self.x` sang trái về phía đáy. Giá trị `self.x` giảm dần từ `5` → `3.8` → `3.08` → `2.648` → `2.3888`.
  3. **Ghi nhật ký — `self.history.append(...)`:** Tính lại độ cao mới `f(x)` và lưu lại. Độ cao `f(x)` giảm rất nhanh từ `10` → `4.24` → `2.1664` → `1.419904` → `1.15116544` (tiến sát đáy $1$).
- **Dữ liệu thành gì:** Sau vòng lặp, `self.x` chốt ở `2.3888`, và `self.history` chứa đủ 5 mốc từ Bước 0 đến Bước 4.

### Chặng 4: Lấy nghiệm tối ưu — `predict()`
- **Ý nghĩa lý thuyết:** Trả về tham số tối ưu $x$ mà thuật toán tìm được sau quá trình huấn luyện (không sửa đổi thêm).
- **Dữ liệu thành gì:** Trả về con số thực `2.3888`.

### Chặng 5: Kịch bản chạy thử và kiểm chứng — `if __name__ == "__main__":`
- **Ý nghĩa:** Khởi tạo `model` đúng tham số đề bài, chạy `fit(x0=5)`, rồi duyệt `model.history` in từng bước ra màn hình để kiểm chứng khớp từng chữ số với bài tính tay.

---

## 5. Bộ câu hỏi vấn đáp thường gặp

**1. Chứng minh tại sao thuật toán chắc chắn hội tụ về $x = 2$ với $\eta = 0.2$?**
- Thay $f'(x_t) = 2x_t - 4 = 2(x_t - 2)$ vào công thức cập nhật:
  $$x_{t+1} = x_t - \eta \cdot 2(x_t - 2)$$
- Trừ cả hai vế cho $2$:
  $$x_{t+1} - 2 = (1 - 2\eta)(x_t - 2)$$
- Với $\eta = 0.2$, ta có $1 - 2\eta = 1 - 0.4 = 0.6$. Nghĩa là **sau mỗi bước, khoảng cách tới đáy $(x - 2)$ chỉ còn đúng $0.6$ lần bước trước**:
  - Bước 0: $5 - 2 = 3$
  - Bước 1: $3 \times 0.6 = 1.8$ → $x_1 = 3.8$
  - Bước 2: $1.8 \times 0.6 = 1.08$ → $x_2 = 3.08$
  - Bước 3: $1.08 \times 0.6 = 0.648$ → $x_3 = 2.648$
  - Bước 4: $0.648 \times 0.6 = 0.3888$ → $x_4 = 2.3888$
- Vì $|0.6| < 1$, khi số bước tăng lên, $(0.6)^t \to 0$, nên $x_t \to 2$ và $f(x_t) \to 1$.

**2. Điều gì xảy ra nếu ta thay đổi `learning_rate` ($\eta$)?**
Từ công thức co khoảng cách $x_{t+1} - 2 = (1 - 2\eta)(x_t - 2)$, điều kiện hội tụ là $|1 - 2\eta| < 1 \iff 0 < \eta < 1$:
- **$\eta$ quá nhỏ (ví dụ $\eta = 0.01$):** Hệ số co là $0.98$, mỗi bước chỉ giảm được 2% khoảng cách → hội tụ cực kỳ chậm, tốn rất nhiều bước.
- **$\eta$ vừa phải ($\eta = 0.2$):** Hệ số co là $0.6$, giảm đều 40% khoảng cách mỗi bước → hội tụ êm và ổn định.
- **$\eta = 0.5$ (trường hợp lý tưởng riêng cho hàm này):** Hệ số co là $1 - 2(0.5) = 0$ → nhảy thẳng trúng đáy $x_1 = 2$ chỉ sau đúng **1 bước**!
- **$\eta = 1.0$:** Hệ số co là $-1$ → máy nhảy qua lại mãi giữa $5$ và $-1$ (dao động không giảm), không bao giờ xuống được đáy.
- **$\eta > 1.0$ (ví dụ $\eta = 1.1$):** Hệ số co là $-1.2$ ($|-1.2| > 1$) → **phân kỳ** ($x_1 = -1.6$, $x_2 = 6.32$, ...), càng chạy càng văng ra xa vô cực!

**3. Tại sao trong công thức cập nhật của Gradient Descent là dấu TRỪ (`-`), còn trong Perceptron (Bài 29) lại là dấu CỘNG (`+`)?**
- Trong Gradient Descent, `grad` là đạo hàm $f'(x)$ chỉ theo chiều **tăng** của hàm mất mát; muốn **giảm** mất mát thì phải đi ngược chiều đạo hàm → dấu **trừ** (`self.x - self.learning_rate * grad`).
- Trong Perceptron, `error = y - y_pred` đã mang sẵn dấu cần điều chỉnh (nếu đoán thiếu `y=1, y_pred=0` thì `error = +1` cần cộng thêm; nếu đoán thừa `y=0, y_pred=1` thì `error = -1` cần trừ bớt), thực chất tương đương với **trừ đi đạo hàm** của sai số $(\hat{y} - y) \cdot x$!

**4. Tại sao `learning_rate` ở Gradient Descent lại cực kỳ quan trọng (có thể làm phân kỳ), còn ở Perceptron (khởi tạo từ `0`) lại không làm đổi đường thẳng?**
- Perceptron chỉ quan tâm đến **dấu** của $w \cdot x + b$ nên nhân toàn bộ $w, b$ với cùng một số $\eta > 0$ không làm đổi dấu.
- Gradient Descent dùng trực tiếp **độ lớn** của đạo hàm $f'(x)$ để nhảy sang vị trí mới; nếu $\eta$ quá lớn, bước nhảy $\eta \cdot f'(x)$ sẽ vọt lố qua đáy sang sườn đối diện cao hơn, khiến sai số phình to ra ở bước tiếp theo.

**5. Trong thực tế, khi nào Gradient Descent dừng lại nếu không biết trước số bước là `4`?**
Thường dùng kết hợp 3 điều kiện dừng:
- Độ lớn đạo hàm đủ nhỏ ($|f'(x)| < \varepsilon$, ví dụ $10^{-6}$, nghĩa là mặt đất đã gần như phẳng).
- Độ thay đổi của $x$ hoặc $f(x)$ giữa hai bước liên tiếp rất nhỏ ($|x_{\text{mới}} - x_{\text{cũ}}| < \varepsilon$).
- Đạt giới hạn số bước tối đa (`steps`) để tránh lặp quá lâu.

**6. Nếu xuất phát từ bên trái đáy (ví dụ $x_0 = -1$) thì thuật toán có chạy đúng không?**
- Có! Tại $x_0 = -1$, đạo hàm $f'(-1) = 2(-1) - 4 = -6$ (âm).
- Khi trừ đi một số âm: $x_1 = -1 - 0.2 \times (-6) = -1 + 1.2 = 0.2$ → $x$ tự động **tăng lên** (bước sang phải) tiến về đáy $x = 2$!

---

Bài tiếp theo của Chương 3 là [tự viết lớp Perceptron](bai_29_perceptron.md).
