# Bài 2.25 · Chọn mô hình hồi quy tuyến tính

[Đề PDF trang 9 · trang in 8](../../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=9) · [Mở chương trình](bai_25_hoi_quy_tuyen_tinh.py) · [Cách cài và mục lục](../README.md) · [Mô phỏng · Early stopping, LASSO và Ridge](../../index.html#/chuong/2/ly-thuyet/phat/thu-nghiem)

Nếu giá trị thật là 219 và máy đoán 144,57, máy đoán thấp hơn 74,43 điểm. Khi phải kiểm tra cùng lúc 89 trường hợp, ta phải gộp các sai lệch thế nào để một lần đoán cao không xóa mất một lần đoán thấp? Và khi có nhiều mô hình cùng tranh tài, ta tổ chức chia dữ liệu ra sao để việc chọn mô hình vừa công bằng, vừa không làm "lộ đề" tập kiểm tra cuối cùng?

Đề bài 2.25 yêu cầu tự chọn một tập dữ liệu cho bài toán hồi quy (regression — dự đoán một con số liên tục) và *"sử dụng các phương pháp đã được học để xây dựng mô hình dự báo đạt kết quả tốt nhất theo các độ đo R², NSE, MAE, RMSE"*. Vì bài nằm cuối **Chương 2 (Hồi quy tuyến tính và quá khớp)**, các phương pháp đã học chính là **Hồi quy tuyến tính thường (`LinearRegression`)**, **Ridge ($L_2$)** và **Lasso ($L_1$)** — đó cũng là lý do tệp chương trình mang tên `bai_25_hoi_quy_tuyen_tinh.py`.

Bài này dùng bảng **Diabetes** có sẵn trong `scikit-learn`: 442 bệnh nhân, mỗi dòng gồm 10 chỉ số sức khỏe ban đầu và 1 con số đo mức tiến triển bệnh sau một năm. Chương trình thử cả ba mô hình, **chọn mô hình có RMSE nhỏ nhất trên tập chọn**, huấn luyện lại mô hình thắng cuộc trên nhiều dữ liệu hơn, rồi báo cáo đủ bốn chỉ số trên tập kiểm tra.

Từ thư mục `van_dap`, chạy lệnh sau trong PowerShell (nếu mới dùng Python, xem [cách chuẩn bị](../README.md) trước):

```powershell
.\.venv\Scripts\python.exe -X utf8 .\chuong_2\bai_25_hoi_quy_tuyen_tinh.py
```

[![442 dòng tách thành 264 dòng học, 89 dòng chọn và 89 dòng kiểm tra. Sau khi chọn, dùng lại 353 dòng để học.](../hinh/hoi_quy_tuyen_tinh.png)](../hinh/hoi_quy_tuyen_tinh.png)

---

## Khối 1 (Dòng 1–7): Nạp các công cụ cần thiết

```python
import numpy as np
from sklearn.linear_model import LinearRegression, Ridge, Lasso
from sklearn.datasets import load_diabetes
from sklearn.metrics import r2_score, mean_absolute_error, root_mean_squared_error
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
```

**Vai trò thuật toán:** Khối này chưa xử lý dữ liệu thật mà nạp sẵn toàn bộ công cụ vào bộ nhớ để phục vụ 5 mắt xích của quy trình học máy:
- `numpy as np`: thư viện tính toán mảng số (đặt tên ngắn là `np` để dùng `np.sum`, `np.inf`).
- `LinearRegression`, `Ridge`, `Lasso`: ba mô hình hồi quy tuyến tính (không phạt, phạt $L_2$, phạt $L_1$).
- `load_diabetes`: hàm lấy bộ dữ liệu tiểu đường có sẵn.
- `r2_score`, `mean_absolute_error`, `root_mean_squared_error`: các thước đo đánh giá sai số hồi quy.
- `train_test_split`: hàm xáo trộn và chia bảng dữ liệu.
- `StandardScaler` và `make_pipeline`: công cụ chuẩn hóa đặc trưng và ghép bước chuẩn hóa với bước học thành một dây chuyền thống nhất.

---

## Khối 2 (Dòng 10–16): Viết hàm chấm điểm và tự kiểm chứng bằng tay

```python
def danh_gia(y, du_doan):
    r2 = r2_score(y, du_doan)
    nse = 1 - np.sum((y - du_doan) ** 2) / np.sum((y - y.mean()) ** 2)
    mae = mean_absolute_error(y, du_doan)
    rmse = root_mean_squared_error(y, du_doan)
    print(f"R²={r2:.4f}  NSE={nse:.4f}  MAE={mae:.2f}  RMSE={rmse:.2f}")
    return rmse
```

**Vai trò thuật toán:** Đo mức độ sai lệch giữa giá trị thật và giá trị máy dự đoán bằng cả 4 độ đo đề yêu cầu, đồng thời trả về 1 chỉ số đại diện (`rmse`) để vòng lặp ở dưới so sánh chọn mô hình tốt nhất.

**Dữ liệu vào $\rightarrow$ Xử lý $\rightarrow$ Dữ liệu ra:**
- **Đầu vào:** Hai mảng 1 chiều cùng độ dài và cùng thứ tự: `y` (đáp án thật) và `du_doan` (con số máy dự đoán $\hat{y}$).
- **Xử lý:** So sánh từng cặp `(y[i], du_doan[i])` để tính `r2`, `nse`, `mae`, `rmse`.
- **Đầu ra:** Lệnh `print(f"...")` in cả bốn chỉ số ra màn hình (làm tròn 4 hoặc 2 chữ số thập phân cho gọn mắt), còn `return rmse` trả duy nhất giá trị `rmse` gốc chưa làm tròn về nơi gọi hàm.

### Tự chấm bằng tay trên 3 điểm nhỏ
Giả sử có 3 trường hợp với quy ước sai số bằng thật trừ đoán:

| Thật ($y$) | Đoán ($\hat{y}$) | Sai số ($y - \hat{y}$) | Trị tuyệt đối | Bình phương sai số |
|---:|---:|---:|---:|---:|
| 2 | 3 | −1 | 1 | 1 |
| 4 | 3 | 1 | 1 | 1 |
| 6 | 4 | 2 | 2 | 4 |
| **Tổng** | | **2** | **4** | **6** |

1. **MAE (Mean Absolute Error — sai số tuyệt đối trung bình):** Lấy tổng độ lớn sai số chia cho số mẫu: $4 / 3 \approx 1{,}33$ điểm. Các sai số được tính đều theo độ lớn tuyệt đối.
2. **RMSE (Root Mean Squared Error — căn của trung bình bình phương sai số):** $\sqrt{6 / 3} = \sqrt{2} \approx 1{,}41$ điểm. Phép bình phương khiến lỗi 2 điểm đóng góp 4, gấp bốn lần lỗi 1 điểm — vì vậy RMSE **phạt rất nặng các điểm đoán lệch lớn**. Lấy căn bậc hai để đưa về đúng đơn vị ban đầu.
3. **Mốc trung bình:** Nếu máy không học gì mà luôn đoán một số duy nhất là trung bình $\bar{y} = (2 + 4 + 6)/3 = 4$, tổng bình phương sai lệch quanh mốc này là $(2 - 4)^2 + (4 - 4)^2 + (6 - 4)^2 = 8$. Mô hình của ta để lại tổng bình phương lỗi là $6$, tức bằng $6/8$ mức lỗi của mốc trung bình.
4. **R² (hệ số xác định) và NSE (hiệu suất Nash–Sutcliffe):** Cả hai đều tính theo công thức:
   $$1 - \frac{\sum (y_i - \hat{y}_i)^2}{\sum (y_i - \bar{y})^2} = 1 - \frac{6}{8} = 0{,}25$$
   Điểm `1` là đoán khớp hoàn toàn, `0` là chỉ ngang mốc đoán trung bình, còn âm là tệ hơn cả việc đoán trung bình. **Lưu ý:** `R² = 0,25` không có nghĩa là "đoán đúng 25% số mẫu", mà là giảm được 25% tổng bình phương sai số so với mốc trung bình. (Nếu mọi giá trị thật đều bằng nhau thì mẫu số bằng 0 và NSE không xác định; bảng dữ liệu trong bài có biến thiên nên mẫu số luôn dương.)

### Nếu muốn đổi `return rmse` sang chỉ số khác thì sao?
`return rmse` chỉ là chọn một tiêu chí đại diện để vòng `for` so sánh. Bạn hoàn toàn có thể đổi sang chỉ số khác, nhưng phải chú ý **chiều so sánh** ở Khối 4 và Khối 5:
- **Đổi sang `return mae`** (sai số, càng nhỏ càng tốt): giữ nguyên mốc khởi tạo `loi_nho_nhat = np.inf` và điều kiện `if loi < loi_nho_nhat:`. Thứ hạng giữa các mô hình có thể thay đổi vì MAE ít nhạy với lỗi lớn hơn RMSE.
- **Đổi sang `return r2` hoặc `return nse`** (độ phù hợp, càng lớn càng tốt, tối đa là 1): bắt buộc phải đổi mốc ban đầu thành `-np.inf` và đổi điều kiện thành `if diem > diem_lon_nhat:`; nếu giữ nguyên dấu `<` thì chương trình sẽ chọn nhầm mô hình tệ nhất.
- **Nhận xét toán học quan trọng:** Trên cùng một tập chọn `y_chon`, số mẫu $n$ và mẫu số $\sum (y_i - \bar{y})^2$ đều cố định. Do đó, mô hình có **RMSE nhỏ nhất** cũng chính là mô hình có **R² và NSE lớn nhất** — cả hai tiêu chí luôn chọn ra cùng một mô hình.

---

## Khối 3 (Dòng 19–21): Tải dữ liệu và chia 3 tập (60% – 20% – 20%)

```python
X, y = load_diabetes(return_X_y=True, scaled=False)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
X_hoc, X_chon, y_hoc, y_chon = train_test_split(X_train, y_train, test_size=0.25, random_state=42)
```

**Vai trò thuật toán:** Thực hiện chiến lược **Hold-out Validation** — tách dữ liệu thành 3 tập có nhiệm vụ riêng biệt (huấn luyện, chọn mô hình, kiểm tra cuối cùng) để vừa chọn được mô hình tốt, vừa đảm bảo tập kiểm tra không bị lộ đề.

**Dữ liệu vào $\rightarrow$ Xử lý $\rightarrow$ Dữ liệu ra:**
- **Dòng 19 (`load_diabetes`):**
  - `return_X_y=True` tách sẵn bảng đầu vào `X` kích thước `(442, 10)` và mảng đáp án `y` kích thước `(442,)`.
  - `scaled=False` yêu cầu lấy **số đo gốc chưa chuẩn hóa**. Nếu dùng dữ liệu đã chuẩn hóa sẵn trên toàn bộ 442 dòng, trung bình và độ lệch chuẩn của tập kiểm tra đã lọt vào quá trình huấn luyện — đó là lỗi **rò rỉ dữ liệu (data leakage)**.
- **Dòng 20 (Chia lần 1 — tách đề thi thật 80% / 20%):**
  - `test_size=0.2` lấy 20% của 442 (làm tròn lên thành **89 dòng**) cất vào `X_test, y_test` để làm bài thi thật cuối cùng.
  - 80% còn lại (**353 dòng**) nằm trong `X_train, y_train`.
  - `random_state=42` cố định cách xáo trộn ngẫu nhiên để chạy lại nhiều lần vẫn ra đúng các dòng như cũ (42 chỉ là một con số mốc bất kỳ). `X` và `y` luôn đi đôi đồng bộ.
- **Dòng 21 (Chia lần 2 — tách phần 80% thành "học" và "thi thử"):**
  - Lấy 353 dòng của `X_train, y_train` chia tiếp với `test_size=0.25`. Vì $25\% \times 80\% = 20\%$ (cụ thể $353 \times 0{,}25 = 88{,}25$, làm tròn lên **89 dòng**), ta thu được:
    - `X_hoc, y_hoc` (**264 dòng** ≈ 60% tổng): dùng để dạy 3 mô hình.
    - `X_chon, y_chon` (**89 dòng** ≈ 20% tổng — gọi là *validation set*): dùng để thi thử và chọn ra 1 mô hình thắng cuộc.

```text
442 dòng ban đầu (X, y)
├── X_train (353 dòng - 80%)
│   ├── X_hoc  (264 dòng - 60%)  → Dạy từng mô hình
│   └── X_chon ( 89 dòng - 20%)  → Thi thử để chọn mô hình tốt nhất (Validation)
└── X_test  ( 89 dòng - 20%)     → Cất kín, chỉ chấm 1 lần cuối cùng (Test)
```

### Gắn với lý thuyết Chương 2: Có phải chỉ K-Fold mới tách tập Test riêng?
**Không.** Đây là điểm rất hay nhầm khi đối chiếu giữa code và lý thuyết (câu trắc nghiệm 2.12–2.17 trong sách bài tập):
- **Tầng 1 — Tách `Train` và `Test`:** Đây là **nguyên tắc chung cho mọi bài toán Học máy có giám sát** (dù là hồi quy tuyến tính, cây quyết định, mạng nơ-ron hay K-Fold). Tập `Test` luôn phải cất riêng để đo khả năng tổng quát hóa trên dữ liệu hoàn toàn mới.
- **Tầng 2 — Tạo `Validation` từ `Train` để chọn mô hình / siêu tham số** (câu 2.13: *Validation set được lấy từ Training set*). Ở tầng này mới có hai cách làm:
  - **Hold-out Validation** *(cách bài 2.25 đang dùng)*: chia `X_train` **1 lần duy nhất** thành `X_hoc` và `X_chon`. Ưu điểm là đơn giản, chạy nhanh; nhược điểm là kết quả chọn có thể hơi nhạy với cách chia ngẫu nhiên.
  - **K-Fold Cross-Validation**: chia `X_train` thành $K$ phần bằng nhau, xoay vòng $K$ lần (mỗi lần 1 phần làm validation, $K - 1$ phần để học) rồi lấy điểm trung bình. K-Fold chỉ là bản nâng cấp bước chia `X_hoc / X_chon` cho ổn định hơn khi dữ liệu ít, chứ không thay thế tập `Test`.

---

## Khối 4 (Dòng 23–26): Khai báo 3 thuật toán và đóng gói Pipeline

```python
cac_cach = {"Tuyến tính": LinearRegression(), "Ridge": Ridge(alpha=10), "Lasso": Lasso(alpha=1)}
loi_nho_nhat = np.inf
for ten, cach in cac_cach.items():
    mo_hinh = make_pipeline(StandardScaler(), cach)
```

**Vai trò thuật toán:** Lập danh sách 3 ứng viên đại diện cho 3 chiến lược điều chuẩn khác nhau của Chương 2, đặt mốc lỗi ban đầu để tìm giá trị nhỏ nhất, và nối bước chuẩn hóa dữ liệu vào trước từng mô hình.

**Giải thích chi tiết từng dòng:**
- **Dòng 23 (`cac_cach`):** Một từ điển (`dict`) ghép tên hiển thị với đối tượng mô hình tương ứng:
  - `LinearRegression()`: Hồi quy tuyến tính thường, không có thành phần phạt.
  - `Ridge(alpha=10)`: Hồi quy có phạt $L_2$ (phạt tổng bình phương trọng số $\sum w_j^2$).
  - `Lasso(alpha=1)`: Hồi quy có phạt $L_1$ (phạt tổng trị tuyệt đối trọng số $\sum |w_j|$).
  - Tham số `alpha` chỉnh sức phạt: `alpha` càng lớn thì mô hình bị ép đơn giản hơn để tránh quá khớp (*overfitting*). Vì Ridge và Lasso dùng hai công thức hàm mục tiêu khác nhau trong thư viện nên không so trực tiếp số `10` với số `1`.
- **Dòng 24 (`loi_nho_nhat = np.inf`):** Khởi tạo mốc kỷ lục là dương vô cùng ($+\infty$) để chắc chắn rằng lỗi hữu hạn của mô hình đầu tiên luôn nhỏ hơn mốc này và được ghi nhận ngay.
- **Dòng 25 (`for ten, cach in cac_cach.items():`):** Duyệt lần lượt qua từng cặp `(tên, mô hình)` trong từ điển (3 lượt: Tuyến tính, Ridge, Lasso).
- **Dòng 26 (`make_pipeline(StandardScaler(), cach)`):** Ghép 2 công đoạn thành một dây chuyền khép kín: dữ liệu đi qua `StandardScaler()` trước rồi mới vào mô hình `cach`.

### Tại sao phải dùng `StandardScaler()` và đặt nó trong `make_pipeline`?
1. **Để phạt công bằng trong Ridge và Lasso:** Trong bảng Diabetes, 10 cột có đơn vị và độ lớn khác nhau. Nếu một cột có giá trị rất nhỏ (ví dụ quanh `0,01`), trọng số $w$ của nó phải rất lớn để tạo ra tác động tương xứng, nên sẽ bị Ridge/Lasso phạt oan. `StandardScaler()` đưa mọi cột về cùng thang đo (trung bình $\mu = 0$, độ lệch chuẩn $\sigma = 1$) bằng công thức:
   $$x' = \frac{x - \mu}{\sigma}$$
   Ví dụ: một cột có trung bình 60 và độ lệch chuẩn 5 thì giá trị 70 trở thành $(70 - 60)/5 = +2{,}0$ (cao hơn trung bình 2 độ lệch chuẩn).
2. **Để tránh rò rỉ dữ liệu một cách tự động:** Khi gói trong `make_pipeline`, lúc gọi `.fit(X_hoc, y_hoc)` thì `StandardScaler` **chỉ tính $\mu, \sigma$ trên `X_hoc`**; sau đó lúc gọi `.predict(X_chon)` hay `.predict(X_test)`, nó tự động lấy đúng bộ $\mu, \sigma$ đã học đó để biến đổi dữ liệu mới, tuyệt đối không tính lại trên tập chọn hay tập kiểm tra.

---

## Khối 5 (Dòng 27–33): Huấn luyện (`.fit`), thi thử và chọn mô hình tốt nhất

```python
    mo_hinh.fit(X_hoc, y_hoc)
    print("Tập chọn", ten)
    loi = danh_gia(y_chon, mo_hinh.predict(X_chon))
    if loi < loi_nho_nhat:
        loi_nho_nhat = loi
        tot_nhat = mo_hinh
        da_chon = ten
```

**Vai trò thuật toán:** Thực hiện bước **chọn mô hình (Model Selection)** — dạy từng ứng viên trên 264 dòng học, cho thi thử trên 89 dòng chọn và giữ lại người có RMSE nhỏ nhất.

### 1. `.fit(X_hoc, y_hoc)` nghĩa là gì và bên trong máy học như thế nào?
Trong tiếng Anh, **fit** nghĩa là *"làm cho khớp"* (như trong *overfitting* = quá khớp, *underfitting* = chưa khớp). Trong `scikit-learn`, **`.fit(X, y)` chính là lệnh huấn luyện**: bạn đưa đầu vào `X_hoc` và đáp án `y_hoc` để máy tự tìm bộ tham số tối ưu.

Khi gọi `mo_hinh.fit(X_hoc, y_hoc)`, 264 dòng đi qua 3 bước cụ thể:
1. **Chuẩn hóa `X_hoc`:** `StandardScaler` tính và lưu 10 cặp $(\mu_j, \sigma_j)$ của 10 cột trong `X_hoc`, rồi biến đổi `X_hoc` thành bảng $X'_{\text{hoc}}$ có trung bình 0 và độ lệch chuẩn 1.
2. **Xác định dạng phương trình dự đoán:** Với mỗi bệnh nhân, mô hình tính tổ hợp tuyến tính của 10 đặc trưng đã chuẩn hóa:
   $$\hat{y} = b + w_1 x'_1 + w_2 x'_2 + \dots + w_{10} x'_{10}$$
   Nhiệm vụ của quá trình học là tìm ra **11 con số**: 10 trọng số $w_1 \dots w_{10}$ và 1 hệ số tự do (bias) $b$.
3. **Tối ưu hàm mục tiêu tương ứng với từng thuật toán:**
   - **`LinearRegression`**: chỉ tối thiểu hóa sai số bình phương $\sum_{i=1}^{264} (y_i - \hat{y}_i)^2$ (giải trực tiếp bằng đại số ma trận). Dễ bị quá khớp nếu dữ liệu có nhiễu hoặc các cột tương quan mạnh.
   - **`Ridge(alpha=10)`**: tối thiểu hóa $\sum_{i=1}^{264} (y_i - \hat{y}_i)^2 + 10 \sum_{j=1}^{10} w_j^2$. Nếu trọng số nào phình to, bình phương của nó tăng vọt nên bị phạt nặng $\rightarrow$ máy ép các $w_j$ nhỏ lại đồng đều, nhưng hiếm khi kéo về đúng `0`.
   - **`Lasso(alpha=1)`**: tối thiểu hóa $\frac{1}{2 \times 264}\sum_{i=1}^{264} (y_i - \hat{y}_i)^2 + 1 \sum_{j=1}^{10} |w_j|$ (dùng thuật toán lặp Coordinate Descent). Vì phạt theo trị tuyệt đối $|w_j|$, máy có thể **kéo hẳn một số trọng số ít có ích về đúng `0`**, tức tự động loại bỏ cột thừa.

Kết thúc `.fit()`, bên trong `mo_hinh` lưu gọn hai thứ: 10 cặp $(\mu, \sigma)$ trong `StandardScaler` và bộ 11 tham số $(w_1 \dots w_{10}, b)$ trong mô hình hồi quy.

### 2. Bóc tách dòng `loi = danh_gia(y_chon, mo_hinh.predict(X_chon))`
Python thực thi dòng này **từ trong ra ngoài, từ phải sang trái** theo 3 bước:
1. **`mo_hinh.predict(X_chon)` chạy trước:** Đưa 89 dòng đề thi thử `X_chon` (không kèm đáp án) vào pipeline. Pipeline chuẩn hóa `X_chon` bằng $(\mu, \sigma)$ **đã lưu từ `X_hoc`**, rồi nhân với $w$ cộng $b$ để trả về một mảng 1 chiều gồm **89 con số dự đoán**.
2. **`danh_gia(y_chon, ...)` chạy tiếp:** Nhảy lên hàm `danh_gia` ở Khối 2, so sánh 89 đáp án thật `y_chon` với 89 số vừa đoán, in ra 4 độ đo `R², NSE, MAE, RMSE`, rồi `return` duy nhất một số thực `rmse`.
3. **`loi = ...`:** Cất con số `rmse` vừa trả về vào biến `loi`.

### 3. Khối `if loi < loi_nho_nhat:`
Nếu `loi` của mô hình đang xét nhỏ hơn kỷ lục hiện tại thì cập nhật kỷ lục (`loi_nho_nhat = loi`), lưu lại chính pipeline đó (`tot_nhat = mo_hinh`) và lưu tên của nó (`da_chon = ten`). Dấu `<` giữ nguyên mô hình gặp trước nếu hai mô hình có RMSE bằng hệt nhau.

*(Nhớ nhanh 3 phương thức quen thuộc của `scikit-learn`: **`.fit(X, y)`** là Học, **`.predict(X)`** là Đoán, còn **`.score(X, y)`** ở các bài khác là Chấm điểm mặc định. Ở bài này ta dùng hàm tự viết `danh_gia` để in đủ 4 thước đo đề yêu cầu.)*

---

## Khối 6 (Dòng 35–39): Huấn luyện lại và kiểm tra cuối cùng

```python
tot_nhat.fit(X_train, y_train)
du_doan = tot_nhat.predict(X_test)
print("Tập kiểm tra", da_chon)
danh_gia(y_test, du_doan)
print("Thật và dự đoán đầu tiên", y_test[0], round(du_doan[0], 2))
```

**Vai trò thuật toán:** Thực hiện bước **huấn luyện lại (Refit)** mô hình đã chọn trên toàn bộ dữ liệu không phải test để tận dụng tối đa mẫu học, rồi **đánh giá tổng quát hóa cuối cùng** đúng một lần trên tập kiểm tra `X_test`.

**Dữ liệu vào $\rightarrow$ Xử lý $\rightarrow$ Dữ liệu ra:**
- **Dòng 35 (`tot_nhat.fit(X_train, y_train)`):**
  - *Vì sao phải `.fit()` lại khi `tot_nhat` đã học trong vòng `for` rồi?* Vì trong vòng `for`, `tot_nhat` mới chỉ học trên **264 dòng** (`X_hoc`). Khi đã chọn xong loại mô hình thắng cuộc (`Lasso(alpha=1)`), 89 dòng `X_chon` không còn nhiệm vụ chọn nữa. Ta gộp `X_hoc + X_chon` lại thành **`X_train` (353 dòng)** — tăng thêm khoảng 33% dữ liệu học — để ước lượng lại $(\mu, \sigma, w, b)$ từ đầu cho chính xác hơn, mà vẫn giữ kín `X_test`.
- **Dòng 36 (`du_doan = tot_nhat.predict(X_test)`):** Đưa 89 dòng `X_test` (chưa từng xuất hiện ở bất kỳ bước nào trước đó) qua pipeline để lấy mảng 89 số dự đoán `du_doan`.
- **Dòng 37–38 (`print` và `danh_gia(y_test, du_doan)`):** In tên mô hình đã chọn (`Tập kiểm tra Lasso`) và in bảng điểm 4 chỉ số trên tập kiểm tra. Ở đây không cần viết `loi = danh_gia(...)` vì đã hết mô hình để so sánh, con số `rmse` trả về không cần lưu lại.
- **Dòng 39 (`print(..., y_test[0], round(du_doan[0], 2))`):** Python đánh số từ `0`, nên `y_test[0]` và `du_doan[0]` là cặp giá trị thật – dự đoán của bệnh nhân đầu tiên trong tập test; `round(..., 2)` làm tròn 2 chữ số thập phân khi hiển thị.

---

## Kết quả chạy mẫu và cách đọc

```text
Tập chọn Tuyến tính
R²=0.5216  NSE=0.5216  MAE=42.94  RMSE=51.19
Tập chọn Ridge
R²=0.5223  NSE=0.5223  MAE=42.62  RMSE=51.16
Tập chọn Lasso
R²=0.5241  NSE=0.5241  MAE=42.47  RMSE=51.06
Tập kiểm tra Lasso
R²=0.4669  NSE=0.4669  MAE=42.80  RMSE=53.15
Thật và dự đoán đầu tiên 219.0 144.57
```

- Trên tập chọn (`X_chon`), **Lasso** đạt RMSE nhỏ nhất (`51,06`), nhỉnh hơn Ridge (`51,16`) và Tuyến tính (`51,19`) khoảng `0,10`–`0,13` điểm nên được chọn.
- Trên tập kiểm tra (`X_test`), Lasso đạt `MAE = 42,80` (độ lệch tuyệt đối trung bình), `RMSE = 53,15` (lớn hơn MAE vì nhạy với các ca đoán lệch mạnh như ca đầu tiên `219,0` so với `144,57`). `R² = NSE = 0,4669` nghĩa là mô hình giải thích được khoảng 46,69% phương sai của `y` (giảm được 46,69% tổng bình phương sai số so với việc luôn đoán bằng trung bình `y_test.mean()`).
- Vì khoảng cách giữa ba mô hình trên một lần chia khá sát nhau, kết luận *"Lasso tốt nhất"* chỉ đúng trong phạm vi 3 cấu hình đã thử trên phép chia `random_state=42`. Muốn đánh giá ổn định hơn và dò thêm nhiều giá trị `alpha`, có thể dùng K-Fold Cross-Validation trên `X_train` (kết hợp `GridSearchCV` hoặc `RidgeCV` / `LassoCV`) trước khi chấm trên `X_test`.

---

## Điểm cần nắm chắc khi vấn đáp

- **Vì sao chọn RMSE nhỏ nhất cũng cho R² và NSE lớn nhất trên tập chọn?** Vì cùng một tập `y_chon` thì số mẫu $n$ và $\sum (y_i - \bar{y})^2$ cố định; khi tổng bình phương sai số $\sum (y_i - \hat{y}_i)^2$ giảm, cả RMSE giảm và $1 - \frac{\sum (y_i - \hat{y}_i)^2}{\sum (y_i - \bar{y})^2}$ tăng. Riêng MAE có thể xếp hạng khác.
- **Có thể bỏ dòng `tot_nhat.fit(X_train, y_train)` không?** Bỏ đi chương trình vẫn chạy, nhưng mô hình cuối chỉ được học từ 264 mẫu thay vì 353 mẫu, lãng phí 89 mẫu của `X_chon`.
- **Có thể khẳng định Lasso luôn bỏ bớt cột và luôn thắng Ridge không?** Không. Khả năng kéo hệ số về đúng `0` và thứ hạng giữa các mô hình phụ thuộc vào dữ liệu cụ thể và giá trị siêu tham số `alpha` — phải kiểm tra trực tiếp các trọng số `coef_` sau khi học.
- **Ba lỗi diễn đạt cần tránh:**
  1. Không nói `R² = 0,4669` là *"đoán đúng 46,69% số bệnh nhân"*.
  2. Không nói `StandardScaler` tính lại trung bình và độ lệch chuẩn trên `X_test`.
  3. Không nhầm rằng chỉ K-Fold mới cần tách tập `Test` riêng.

<details>
<summary>Tự thử. Giữ ba giá trị thật 2, 4, 6 và luôn đoán 4. Cả bốn điểm bằng bao nhiêu?</summary>

Lỗi lần lượt là −2, 0, 2. Ta có `MAE` = $(2 + 0 + 2)/3 = 4/3 \approx 1{,}33$, `RMSE` = $\sqrt{(4 + 0 + 4)/3} = \sqrt{8/3} \approx 1{,}63$. Tử và mẫu của tỉ lệ trong công thức R²/NSE cùng bằng 8, nên `R² = NSE = 0`. So với ví dụ ở Khối 2, `MAE` đứng yên nhưng `RMSE` tăng lên do sai số lớn hơn ở hai đầu.

</details>

Làm tiếp [bài 4.27](../chuong_4/bai_27_mang_no_ron_hoi_quy.md) để đổi sang mạng nơ-ron trên cùng bộ dữ liệu và cùng phép chia.
