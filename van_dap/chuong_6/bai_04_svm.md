# Chương 6 · Bài 4 · SVM tuyến tính và đường biên RBF

[Đề PDF trang 28 · trang in 27](../../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=28) · [Mở chương trình](bai_04_svm.py) · [Cách cài và mục lục](../README.md) · [Mô phỏng · Kernel trick và đường biên phi tuyến](../../index.html#/chuong/5/ly-thuyet/kernel/thu-nghiem)

Cùng 114 mẫu kiểm tra, một máy chỉ cần 26 mẫu hỗ trợ, máy khác dùng 51. Hai máy có thể đoán đúng bằng nhau không? Ta sẽ đếm cả hai con số và xem chuyện gì xảy ra khi cho đường phân chia uốn cong.

SVM (Support Vector Machine, máy vector hỗ trợ) tìm đường hoặc mặt phân cách có khoảng đệm rộng giữa hai lớp, đồng thời tính phạt các vi phạm. Bài này dùng bộ Breast Cancer có 569 mẫu, 30 số đo mỗi mẫu. Giữ mã gốc 0 là ác tính và 1 là lành tính. Các điểm số dùng để học cách so mô hình trên bảng của đề.

Từ thư mục `van_dap`, chạy lệnh sau trong PowerShell. Nếu mới dùng Python, xem [cách chuẩn bị](../README.md) trước.

```powershell
.\.venv\Scripts\python.exe -X utf8 .\chuong_6\bai_04_svm.py
```

## 1. Vì sao cần đổi thang đo trước?

**Dòng 1–14**

```python
import numpy as np
import matplotlib.pyplot as plt
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC

X, y = load_breast_cancer(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, stratify=y, random_state=42
)
chuan = StandardScaler()
X_train = chuan.fit_transform(X_train)
X_test = chuan.transform(X_test)
```

`np` giúp tính trên nhiều số, `plt` vẽ, `load_breast_cancer` mở dữ liệu. `SVC` là lớp thực hiện SVM cho phân loại. `return_X_y=True` tách bảng số đo và dãy nhãn. `train_test_split` giữ 20% làm test, làm tròn lên 114, còn 455 để học. `stratify=y` giữ gần tỉ lệ hai lớp, `random_state=42` cố định phép chia.

SVM dùng khoảng cách. Hai cột chênh 100 và 1 đóng góp 10.000 và 1 vào bình phương khoảng cách, có thể chỉ vì khác đơn vị. `StandardScaler` đưa mỗi cột về số độ lệch chuẩn. `fit_transform` vừa tìm trung bình, độ lệch chuẩn trên phần học vừa biến đổi nó. `transform` dùng lại hai số đó. Ví dụ trung bình 12 và độ lệch chuẩn 2 thì 15 ở tập kiểm tra thành 1,5. Nếu dùng `fit_transform` lần thứ hai, hai tập sẽ nằm trên hai thang khác nhau và máy đã dùng thông tin tập kiểm tra.

## 2. Phần a · Mặt phân cách tuyến tính trong 30 chiều

**Dòng 16–20**

```python
for C in [0.1, 1, 10]:
    may = SVC(kernel="linear", C=C)
    may.fit(X_train, y_train)
    print("Tuyến tính", C, "Số vector hỗ trợ", len(may.support_),
          "Test", round(may.score(X_test, y_test), 4))
```

`for` tạo ba máy mới. `kernel="linear"` cho điểm số dạng w₁x₁ + … + w₃₀x₃₀ + b. Mặt có điểm 0 là ranh giới. Nếu chỉ có hai số, ví dụ điểm 2x₁ − x₂ − 1, điểm (2,1) cho 2 còn (0,1) cho −2. Hai điểm nằm ở hai phía.

Các mẫu có vai trò trực tiếp trong quyết định được gọi là vector hỗ trợ (support vector). Chúng có thể nằm sát lề, trong dải lề hoặc sai phía. `may.support_` lưu chỉ số các mẫu này trong tập học sau `fit`. `len` đếm chúng. `score` đếm số nhãn đúng chia 114. Hai phép đếm trên hai tập khác nhau.

Tham số C nhân mức phạt vi phạm lề. Chẳng hạn hai cách có phần chi phí giữ lề và tổng vi phạm tương ứng (1,3) và (2,1). Nếu C = 0,1, tổng lần lượt là 1,3 và 2,1, cách thứ nhất rẻ hơn. Nếu C = 10, tổng là 31 và 12, cách thứ hai rẻ hơn. Đây là ví dụ giải nghĩa C, không phải số lấy từ bộ dữ liệu. C lớn thúc đẩy máy cố tránh vi phạm hơn, có thể khiến máy nhạy với vài mẫu bất thường.

## 3. Phần b · Vẽ đúng mô hình hai chiều

**Dòng 22–27**

```python
X_train = X_train[:, :2]
X_test = X_test[:, :2]
truc = np.linspace(-3, 4, 160)
xx, yy = np.meshgrid(truc, truc)
luoi = np.column_stack([xx.ravel(), yy.ravel()])
hinh, cac_o = plt.subplots(2, 2, figsize=(9, 8), sharex=True, sharey=True)
```

`[:, :2]` lấy tất cả hàng nhưng chỉ hai cột đầu, bán kính trung bình và kết cấu trung bình đã chuẩn hóa. Ta huấn luyện lại trên chính hai cột đó. Vì đề cho phép dùng hai chiều đầu nên không cần phép giảm chiều PCA.

`linspace(-3, 4, 160)` lập 160 mốc trên mỗi trục. `meshgrid` ghép mọi hoành độ với mọi tung độ. Nếu chỉ có 0 và 1 thì có bốn cặp (0,0), (1,0), (0,1), (1,1). Ở đây có 160 × 160 = 25.600 vị trí. `ravel` trải bảng thành dãy, `column_stack` ghép thành hai cột cho máy chấm. `subplots` tạo bốn ô cùng thang trục.

**Dòng 28–37**

```python
for i, C in enumerate([0.1, 10]):
    for j, gamma in enumerate([0.1, 10]):
        may = SVC(kernel="rbf", C=C, gamma=gamma)
        may.fit(X_train, y_train)
        hoc = may.score(X_train, y_train)
        thi = may.score(X_test, y_test)
        print(f"RBF C={C} gamma={gamma}  Train={hoc:.4f}  Test={thi:.4f}")
        o = cac_o[i, j]
        diem = may.decision_function(luoi).reshape(xx.shape)
        o.contour(xx, yy, diem, levels=[0], colors="black")
```

`enumerate` cho cả vị trí và giá trị. i chọn hàng theo C, j chọn cột theo γ (gamma). Hạt nhân xuyên tâm (Radial Basis Function, RBF) đo mức giống nhau giữa hai điểm cách nhau d bằng exp(−γd²). Khi d = 1 và γ = 0,1, kết quả khoảng 0,905. Với γ = 10 chỉ còn khoảng 0,000045. γ càng lớn, ảnh hưởng của một điểm càng cục bộ.

`decision_function` cho điểm có dấu tại từng vị trí. `reshape(xx.shape)` xếp lại theo lưới. `contour` nối những chỗ điểm bằng 0 bằng nét đen. Điểm có dấu không phải xác suất. Các điểm lưới chỉ phục vụ vẽ, không tham gia huấn luyện.

**Dòng 38–46**

```python
        for nhan, ten, dau in [(0, "Ác tính", "^"), (1, "Lành tính", "o")]:
            nhom = X_test[y_test == nhan]
            o.scatter(nhom[:, 0], nhom[:, 1], label=ten, marker=dau, s=18)
        o.set_title(f"C = {C}, γ = {gamma}")
cac_o[0, 0].legend()
hinh.supxlabel("Bán kính trung bình đã chuẩn hóa")
hinh.supylabel("Kết cấu trung bình đã chuẩn hóa")
hinh.tight_layout()
plt.show()
```

`X_test[y_test == nhan]` lọc từng lớp thật. Tam giác và chấm tròn biểu diễn các mẫu kiểm tra. `set_title` ghi tham số, `legend` gắn chú giải, `supxlabel` và `supylabel` đặt tên trục chung. Bấm hình để soi phần biên ở góc dưới bên phải.

[![Bốn đường biên SVM. Khi C và gamma cùng bằng 10, đường biên có nhiều khúc uốn và vùng khép kín.](../hinh/svm.png)](../hinh/svm.png)

## 4. So từng cặp chỉ thay một tham số

```text
Tuyến tính 0.1 Số vector hỗ trợ 51 Test 0.9825
Tuyến tính 1 Số vector hỗ trợ 32 Test 0.9737
Tuyến tính 10 Số vector hỗ trợ 26 Test 0.9825
RBF C=0.1 gamma=0.1  Train=0.8857  Test=0.8947
RBF C=0.1 gamma=10  Train=0.8505  Test=0.8509
RBF C=10 gamma=0.1  Train=0.9011  Test=0.8947
RBF C=10 gamma=10  Train=0.9363  Test=0.8684
```

- Với mô hình tuyến tính, số mẫu hỗ trợ đi từ 51 xuống 32 rồi 26. C = 0,1 và C = 10 cùng đúng 112/114, C = 1 đúng 111/114. Không suy ra C tăng sẽ luôn làm giảm số mẫu hỗ trợ hoặc làm tăng Accuracy.
- Giữ γ = 10, đi từ ô trên phải xuống dưới phải. Tăng C làm điểm học tăng từ 85,05% lên 93,63%, điểm kiểm tra tăng ít hơn. Các vùng nhỏ xuất hiện quanh một số điểm.
- Giữ C = 10, so hàng dưới từ trái qua phải. Tăng γ làm điểm học tăng từ 90,11% lên 93,63% trong khi điểm kiểm tra giảm từ 89,47% xuống 86,84%. Đây là dấu hiệu quá khớp. Một biên uốn cong tự nó chưa đủ chứng minh điều này.
- Phần a có 30 cột còn phần b có 2. Muốn kết luận riêng về loại kernel, phải cho hai loại nhìn cùng cột, cùng phép chia và chọn tham số trên phần riêng.

**Vấn đáp. C và γ khác nhau thế nào?** C quyết định mức trả giá khi vi phạm lề. γ quyết định hai điểm cách nhau một khoảng nhất định còn ảnh hưởng lên nhau mạnh tới đâu trong RBF.

<details>
<summary>Tự thử. Với γ = 0,1, nếu khoảng cách tăng từ 1 lên 2 thì mức giống nhau giảm còn bao nhiêu?</summary>

Bình phương khoảng cách tăng từ 1 lên 4. Kết quả là exp(−0,4) ≈ 0,6703, không phải exp(−0,2).

</details>

So sánh với [đường p = 0,5 ở bài logistic](bai_02_logistic_iris.md).
