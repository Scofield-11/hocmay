# Bài 5.23 · Đọc cây CART phân loại hoa Iris

[Đề PDF trang 24 · trang in 23](../../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=24) · [Mở chương trình](bai_23_cart_iris.py) · [Cách cài và mục lục](../README.md) · [Mô phỏng · CART nhị phân và Gini](../../index.html#/chuong/4/ly-thuyet/cart/thu-nghiem)

Một cây phân loại nhận đúng cả 105 bông hoa đã học. Một cây khác nhận sai hai bông. Khi đưa 45 bông mới, cây nào tốt hơn? Hãy đoán trước khi đọc kết quả.

Bài này dùng CART (Classification and Regression Trees, cây phân loại và hồi quy) ở chế độ phân loại. Mỗi nút đặt câu hỏi có hai hướng đi, chẳng hạn “Cánh hoa dài tối đa 2,45 cm phải không?”. Mỗi lá cho một tên loài.

Từ thư mục `van_dap`, chạy lệnh sau trong PowerShell. Nếu mới dùng Python, xem [cách chuẩn bị](../README.md) trước.

```powershell
.\.venv\Scripts\python.exe -X utf8 .\chuong_5\bai_23_cart_iris.py
```

## 1. Nhìn bảng dữ liệu trước khi học

**Dòng 1–9**

```python
import matplotlib.pyplot as plt
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier, plot_tree

hoa = load_iris()
X_train, X_test, y_train, y_test = train_test_split(
    hoa.data, hoa.target, test_size=0.3, stratify=hoa.target, random_state=42
)
```

- `matplotlib.pyplot` là bộ vẽ, viết ngắn thành `plt`. `load_iris()` mở bảng hoa đi cùng thư viện. `hoa.data` có 150 hàng × 4 cột. Theo thứ tự là chiều dài và rộng đài hoa (sepal), chiều dài và rộng cánh hoa (petal), đo bằng cm.
- `hoa.target` chứa đáp án 0, 1, 2 tương ứng setosa, versicolor, virginica. Mỗi loài có 50 mẫu. Các số chỉ mã loài. Trung bình giữa 0 và 2 không có ý nghĩa phân loại.
- `test_size=0.3` giữ 30% × 150 = 45 bông. `stratify=hoa.target` giữ tỉ lệ từng loài, nên mỗi nhóm có 35 bông học và 15 bông kiểm tra. `random_state=42` cố định lần xáo.
- Hàm trả bảng học, bảng kiểm tra, nhãn học rồi nhãn kiểm tra. Việc chia diễn ra một lần bên ngoài vòng lặp để ba cây được so trên cùng 45 bông.

## 2. Huấn luyện ba lần

**Dòng 11–15**

```python
for do_sau in [None, 2, 3]:
    cay = DecisionTreeClassifier(criterion="gini", max_depth=do_sau, random_state=42)
    cay.fit(X_train, y_train)
    print("Giới hạn", do_sau, "Độ sâu thật", cay.get_depth(), "Số lá", cay.get_n_leaves())
    print(f"Train={cay.score(X_train, y_train):.4f}  Test={cay.score(X_test, y_test):.4f}")
```

`for` lần lượt đặt `do_sau` bằng `None`, 2, 3. `None` bỏ giới hạn độ sâu do ta đặt. Cây vẫn có thể dừng khi các lá đã thuần hoặc không còn phép chia hợp lệ. Độ sâu tính số **cạnh** từ gốc xuống lá xa nhất. Gốc sâu 0. Cây sâu 2 có tối đa 4 lá nhưng không bắt buộc đủ 4.

`DecisionTreeClassifier` khởi tạo máy. `criterion="gini"` chọn cách đo độ lẫn giữa các lớp. `fit` học các câu hỏi, ngưỡng và nhãn lá từ 105 bông. `get_depth` trả độ sâu đã hình thành. `get_n_leaves` đếm chỗ dừng. `score(X, y)` của bộ phân loại này trả Accuracy, tức số dự đoán đúng chia số mẫu. `:.4f` hiện bốn chữ số thập phân.

## 3. Tự đọc một đường trên cây

**Dòng 16–22**

```python
    if do_sau is None:
        plt.figure(figsize=(13, 7))
        plot_tree(cay, feature_names=hoa.feature_names, class_names=hoa.target_names,
                  filled=True, rounded=True, fontsize=9)
        plt.title("Cây Gini học từ 105 bông hoa")
        plt.tight_layout()
plt.show()
```

Điều kiện `is None` chỉ vẽ cây không giới hạn. `figure` đặt kích thước theo inch. `feature_names` gắn tên cột, `class_names` gắn tên loài. `filled` tô màu, `rounded` bo góc, `fontsize` đặt cỡ chữ. `tight_layout` điều chỉnh khoảng trống. `show` mở hình sau khi đã chấm ba cây.

[![Cây học từ 105 bông. Gốc hỏi chiều dài cánh hoa. Nhánh trái 35 setosa. Nhánh phải còn 70 bông.](../hinh/cart_iris.png)](../hinh/cart_iris.png)

Bấm hình để phóng to. Đọc từ trên xuống. Điều kiện đúng thì theo trái, sai thì theo phải.

| Chữ trên nút gốc | Ý nghĩa |
|---|---|
| petal length (cm) ≤ 2.45 | Chỉ xét chiều dài **cánh**, khác với đài hoa |
| samples = 105 | Có 105 bông đến đây |
| value = [35,35,35] | Số lượng mỗi loài theo thứ tự trên |
| class = setosa | Nếu dừng tại đây, ba lớp đồng hạng, máy lấy lớp đầu |
| gini = 0.667 | Ba lớp đang trộn đều |

Tính Gini bằng 1 trừ tổng bình phương tỉ lệ các lớp. Bình phương vì xác suất hai lần lấy độc lập cùng rơi vào loài thứ nhất là p₁ × p₁. Cộng ba bình phương cho xác suất cùng loài. Lấy 1 trừ đi là xác suất khác loài.

- Ở gốc, 1 − 3 × (35/105)² = 2/3.
- Bên trái có [35,0,0] nên Gini = 1 − 1² = 0. Ở đây dừng và kết luận setosa.
- Bên phải có [0,35,35] nên Gini = 1 − 0,5² − 0,5² = 0,5.
- Sau chia, Gini có trọng số bằng (35/105) × 0 + (70/105) × 0,5 = 1/3. Mức giảm bằng 2/3 − 1/3 = 1/3. Máy so các mức giảm để chọn ngưỡng.

Thử một bông có cánh dài 4,5 cm, rộng 1,4 cm. Câu 4,5 ≤ 2,45 sai, sang phải. Câu 1,4 ≤ 1,55 đúng, sang trái. Câu 4,5 ≤ 4,95 đúng, sang trái. Lá [0,33,0] cho versicolor. Các lá chỉ có một mẫu ở nhánh sâu cho thấy một số câu hỏi phục vụ rất ít bông.

## 4. Đếm ngược từ điểm ra số bông

```text
Giới hạn None Độ sâu thật 5 Số lá 8
Train=1.0000  Test=0.9333
Giới hạn 2 Độ sâu thật 2 Số lá 3
Train=0.9714  Test=0.8889
Giới hạn 3 Độ sâu thật 3 Số lá 5
Train=0.9810  Test=0.9778
```

| Giới hạn | Đúng khi học | Đúng khi kiểm tra |
|---|---:|---:|
| Không giới hạn | 105/105 | 42/45 |
| 2 | 102/105 | 40/45 |
| 3 | 103/105 | 44/45 |

Từ sâu 3 lên sâu thực 5, cây thêm 3 lá, đúng thêm hai bông đã học nhưng sai thêm hai bông mới. Đây là dấu hiệu quá khớp (overfitting). Cây 2 lại có thể bị giới hạn quá mức. Một bông ở tập kiểm tra đã tương đương 1/45 ≈ 2,22 điểm phần trăm, nên thứ hạng có thể đổi khi chia lại.

**Vấn đáp. Có nên công bố 97,78% là chất lượng chắc chắn của cây được chọn?** Đề yêu cầu so ba điểm test nên ta trình bày chúng. Nếu chọn độ sâu theo chính kết quả này, hãy dùng thêm tập kiểm tra độc lập hoặc chọn bằng chia chéo trên tập học trước khi báo điểm cuối.

<details>
<summary>Tự thử. Nút có 34 mẫu với ba số đếm [0,33,1] có Gini bằng bao nhiêu?</summary>

1 − (33/34)² − (1/34)² = 66/1.156 ≈ 0,0571. Trên hình nút ghi 0,057. Đa số là versicolor, nên dừng ở đây sẽ sai 1 trong 34 mẫu học của nút.

</details>

Xem [cây dự đoán số ở bài 5.24](bai_24_cart_hoi_quy.md) để biết khi nào lá trả trung bình.
