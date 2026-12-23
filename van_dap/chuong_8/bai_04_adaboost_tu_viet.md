# Chương 8 · Bài 4 · Tự viết AdaBoost với cây một nút chia

[Đề PDF trang 38 · trang in 37](../../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=38) · [Mở chương trình](bai_04_adaboost_tu_viet.py) · [Cách cài và mục lục](../README.md) · [Mô phỏng · AdaBoost và sai số có trọng số](../../index.html#/chuong/7/ly-thuyet/ada/thu-nghiem)

Có tám điểm nằm trên một trục. Ba điểm đầu mang nhãn −1, năm điểm còn lại mang nhãn +1. Nếu được đặt một vạch duy nhất để tách hai nhóm, bạn đặt ở đâu?

[![Tám điểm ở x từ 1 đến 8. Đường tại 3,5 chia chính xác ba điểm âm và năm điểm dương.](../hinh/adaboost_tu_viet.png)](../hinh/adaboost_tu_viet.png)

Đặt giữa 3 và 4, chẳng hạn 3,5. Quy tắc “bên trái trả −1, bên phải trả +1” đúng hết. Đây là điểm đặc biệt của đề. Chương trình đặt **T = 3** như yêu cầu nhưng dừng ngay khi đã đạt lỗi 0. Phần cuối có một thí nghiệm riêng để quan sát đủ ba lần cập nhật mà vẫn giữ dữ liệu gốc trong tệp.

Từ thư mục `van_dap`, chạy lệnh sau trong PowerShell. Nếu mới dùng Python, xem [cách chuẩn bị](../README.md) trước.

```powershell
.\.venv\Scripts\python.exe -X utf8 .\chuong_8\bai_04_adaboost_tu_viet.py
```

## 1. Phân biệt trọng số mẫu và trọng số cây

AdaBoost (Adaptive Boosting) kết hợp các quy tắc đơn giản theo từng vòng. Một cây chỉ có một câu hỏi chia hai nhánh gọi là decision stump. Những mẫu bị đoán sai được chú ý hơn ở lượt sau.

| Tên | Gắn với cái gì? | Lúc đầu |
|---|---|---|
| `y` | Đáp án thật của từng mẫu | [−1,−1,−1,+1,+1,+1,+1,+1], giữ nguyên |
| `w` | Mức ưu tiên của từng mẫu khi chọn cây | Mỗi mẫu 1/8 = 0,125, tổng bằng 1 |
| `alpha` | Sức nặng lá phiếu của một cây | Tính từ lỗi có trọng số của cây |
| `phieu` | Tổng phiếu có dấu tại mỗi mẫu | Tám số 0 trước khi có cây |

## 2. Duyệt ngưỡng và hướng

**Dòng 1–15**

```python
import numpy as np


def tim_cay(X, y, w):
    gia_tri = np.unique(X)
    cac_nguong = (gia_tri[:-1] + gia_tri[1:]) / 2
    loi_tot = np.inf
    for nguong in cac_nguong:
        for huong in [1, -1]:
            h = np.where(X <= nguong, -huong, huong)
            loi = w[h != y].sum()
            if loi < loi_tot:
                loi_tot = loi
                cay = (nguong, huong, h)
    return loi_tot, cay
```

`np` là NumPy, thư viện tính dãy số duy nhất cần dùng. Hàm `tim_cay` nhận tọa độ, nhãn và trọng số hiện thời. `unique` lấy các tọa độ khác nhau theo thứ tự tăng. `[:-1]` bỏ phần tử cuối, `[1:]` bỏ phần tử đầu. Cộng theo cặp rồi chia 2 tạo toàn bộ trung điểm từ 1,5 đến 7,5. Mọi vạch nằm giữa hai điểm liên tiếp chia tập giống nhau, nên chỉ cần thử một vạch trong mỗi khoảng.

Với mỗi ngưỡng, thử cả hai hướng. Khi `huong=1`, `np.where` trả −1 cho x ≤ ngưỡng, còn lại trả 1. Khi `huong=-1` thì đảo hai nhãn. Ta xét 7 × 2 = 14 quy tắc. `h != y` là dãy đánh dấu nơi đoán sai. `w[h != y].sum()` chỉ cộng trọng số của những nơi đó. Vòng đầu, các trọng số bằng nhau nên có thể đếm lỗi chia 8.

| Ngưỡng | Số sai khi trái âm | Lỗi có trọng số | Số sai khi trái dương |
|---|---:|---:|---:|
| 1,5 | 2 | 2/8 | 6 |
| 2,5 | 1 | 1/8 | 7 |
| 3,5 | 0 | 0 | 8 |
| 4,5 | 1 | 1/8 | 7 |
| 5,5 | 2 | 2/8 | 6 |
| 6,5 | 3 | 3/8 | 5 |
| 7,5 | 4 | 4/8 | 4 |

`np.inf` đặt mốc ban đầu lớn hơn mọi lỗi hữu hạn. Dấu `<` giữ quy tắc tốt nhất gặp trước. `return` trả hai thứ, mức lỗi và bộ (ngưỡng, hướng, dãy dự đoán). Hàm giả sử có ít nhất hai tọa độ khác nhau như trong đề.

## 3. Tại sao không ép cập nhật khi lỗi bằng 0?

**Dòng 18–30**

```python
def adaboost(X, y, T):
    w = np.ones(len(y)) / len(y)
    phieu = np.zeros(len(y))
    for vong in range(1, T + 1):
        loi, (nguong, huong, h) = tim_cay(X, y, w)
        print("Vòng", vong, "Ngưỡng", nguong, "Hướng", huong, "Lỗi", round(loi, 4))
        print("Trọng số trước", w.round(4))
        if loi == 0:
            print("Alpha tiến tới +∞. Cây đúng hết nên dừng.")
            return h
        if loi >= 0.5:
            print("Cây không tốt hơn đoán ngẫu nhiên.")
            break
```

`np.ones(len(y)) / len(y)` tạo tám trọng số bằng nhau. `range(1,T+1)` có thể cho 1, 2, 3. Dòng gán sau đó mở bộ kết quả để dùng riêng từng thành phần. Gọi ε là tổng trọng số những mẫu sai.

Công thức với 0 < ε < 0,5 là α = ½ ln((1−ε)/ε). ln là logarit tự nhiên. Khi ε nhỏ, tỉ số giữa khối lượng đúng và sai lớn, nên lá phiếu cây mạnh hơn. Nếu ε = 0, biểu thức có phép chia 1/0. Giới hạn α tiến tới dương vô cùng. Không có một α hữu hạn theo công thức để in hay bộ trọng số chuẩn hóa hợp lệ cho lượt sau. Vì thế trả ngay `h`, chính là kết quả khi cây đúng hết chi phối tổng phiếu. Thông báo về giới hạn chỉ là chữ, chương trình không nhân các số với vô cùng.

Khi ε = 0,5, α bằng 0, cây không thêm sức phân biệt. Đảo hướng một cây có lỗi hơn 0,5 sẽ cải thiện nó, và cả hai hướng đã được thử. Nhánh `break` dừng khi không có cải thiện. Nếu tổng phiếu hòa, chương trình quy ước trả +1.

## 4. Công thức cập nhật khi vẫn còn lỗi

**Dòng 31–36**

```python
        alpha = 0.5 * np.log((1 - loi) / loi)
        phieu += alpha * h
        w *= np.exp(-alpha * y * h)
        w /= w.sum()
        print("Alpha", round(alpha, 4), "Trọng số sau", w.round(4))
    return np.where(phieu >= 0, 1, -1)
```

- Lấy `alpha` nhân từng dự đoán ±1 rồi cộng dồn vào `phieu`. Một phiếu lớn có thể thắng nhiều phiếu nhỏ.
- `y * h` nhân từng cặp nhãn. Đúng thì tích là +1, sai thì −1. Nhân trọng số cũ với exp(−α) cho mẫu đúng, exp(+α) cho mẫu sai. Hàm exp(t) là e mũ t. Khi α dương, hệ số đầu nhỏ hơn 1 và hệ số sau lớn hơn 1.
- `w /= w.sum()` chia mọi trọng số cho tổng mới để đưa tổng về 1. `round(4)` chỉ làm tròn lúc in. Sau vòng cuối, dấu của mỗi tổng phiếu quyết định nhãn.

**Dòng 39–42**

```python
if __name__ == "__main__":
    X = np.arange(1, 9)
    y = np.array([-1, -1, -1, 1, 1, 1, 1, 1])
    print("Dự đoán", adaboost(X, y, T=3))
```

`np.arange(1, 9)` tạo 1 đến 8. Hai dòng sau nạp chính nhãn và giới hạn của đề. Khi chạy trực tiếp tệp, đến đây Python mới gọi hàm. Kết quả gốc như sau.

```text
Vòng 1 Ngưỡng 3.5 Hướng 1 Lỗi 0.0
Trọng số trước [0.125 0.125 0.125 0.125 0.125 0.125 0.125 0.125]
Alpha tiến tới +∞. Cây đúng hết nên dừng.
Dự đoán [-1 -1 -1  1  1  1  1  1]
```

## 5. Thí nghiệm bổ sung để đi đủ ba vòng

Giữ tệp gốc. Thử trên giấy hoặc trong một bản riêng bằng cách đổi **duy nhất nhãn ở x = 6** thành −1. Dãy mới là `[-1, -1, -1, 1, 1, -1, 1, 1]`. Không còn ngưỡng nào đúng hết. Dưới đây là kết quả đã chạy với cùng hai hàm.

| Vòng | Ngưỡng | Hướng | Mẫu sai | ε | α |
|---|---:|---:|---|---:|---:|
| 1 | 3,5 | +1 | 6 | 1/8 | 0,9730 |
| 2 | 6,5 | +1 | 4, 5 | 1/7 | 0,8959 |
| 3 | 5,5 | −1 | 1, 2, 3, 7, 8 | 5/24 | 0,6675 |

**Vòng 1.** α = ½ ln(7) ≈ 0,9730. Vì exp(α) = √7, mẫu 6 có trọng số tạm √7/8, mỗi mẫu đúng là 1/(8√7). Bảy mẫu đúng cộng lại bằng √7/8, bằng đúng một mẫu sai. Chia cho tổng, mẫu 6 nhận 1/2, mỗi mẫu khác 1/14.

**Vòng 2.** Cây đã đoán đúng mẫu 6 nhưng đoán sai hai mẫu 4 và 5. Hai lỗi nhẹ chỉ nặng 1/14 + 1/14 = 1/7. Sau cập nhật, hai mẫu đó mỗi mẫu 1/4, mẫu 6 còn 7/24 và năm mẫu còn lại mỗi mẫu 1/24.

**Vòng 3.** Cây đảo hướng, đoán sai tới năm mẫu nhưng tổng lỗi chỉ 5/24. Sau chuẩn hóa, năm mẫu đó mỗi mẫu 0,1. Mẫu 4 và 5 mỗi mẫu khoảng 0,1579, mẫu 6 khoảng 0,1842. Tại x = 6, điểm tổng là 0,9730 − 0,8959 − 0,6675 = −0,5904, nên dự đoán −1. Cả tám dự đoán cuối trùng dãy nhãn biến thể.

**Vấn đáp. Vì sao vòng ba sai 5/8 mà vẫn hữu ích?** Máy so **tổng trọng số** với 0,5. Sau vòng hai, năm mẫu ấy đang có trọng số rất nhỏ. 5/24 thấp hơn 0,5.

<details>
<summary>Nếu thay ngưỡng 3,5 bằng 3,1 trên dữ liệu gốc, tám dự đoán đổi không?</summary>

Không đổi vì không có x nằm giữa hai vạch. Hai cây có thể khác nhau trên một điểm mới x = 3,3. Điều này giải thích vì sao lấy trung điểm đủ để so lỗi học ở đây.

</details>

So với [AdaBoost thư viện ở bài 5](bai_05_so_sanh_ensemble.md).
