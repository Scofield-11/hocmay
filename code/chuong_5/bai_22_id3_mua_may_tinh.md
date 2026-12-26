# Bài 5.22 · Dựng cây ID3 cho bảng mua máy tính

[Đề PDF trang 24 · trang in 23](../../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=24) · [Mở chương trình](bai_22_id3_mua_may_tinh.py) · [Cách cài và mục lục](../README.md) · [Mô phỏng · ID3 chọn thuộc tính bằng Information Gain](../../index.html#/chuong/4/ly-thuyet/gain/thu-nghiem)

Khách còn trẻ, thu nhập cao, đang là sinh viên và có tín dụng tốt. Cần hỏi đủ bốn điều mới đoán được khách có mua máy tính không? Hãy dùng [14 dòng chép từ bảng của đề](mua_may_tinh.csv) để tự tìm hai câu hỏi đủ dùng cho trường hợp này.

Từ thư mục `van_dap`, chạy lệnh sau trong PowerShell. Nếu mới dùng Python, xem [cách chuẩn bị](../README.md) trước.

```powershell
.\.venv\Scripts\python.exe -X utf8 .\chuong_5\bai_22_id3_mua_may_tinh.py
```

## 1. Đi từ kết quả về cách xây cây

[![Hỏi tuổi trước. Nhóm trẻ xét sinh viên, nhóm trung niên mua, nhóm già xét tín dụng.](../hinh/id3_mua_may_tinh.png)](../hinh/id3_mua_may_tinh.png)

Bắt đầu ở gốc “Tuổi”. Theo nhánh Trẻ, gặp câu hỏi “Sinh viên”. Theo Có đến lá Có. Lá là chỗ trả lời, nút giữa là chỗ đặt câu hỏi. Hai chữ Có đầu và cuối mang hai nghĩa khác nhau. Một chữ nói người đó là sinh viên, chữ còn lại dự đoán mua máy.

ID3 (Iterative Dichotomiser 3) tìm thuộc tính giúp giảm nhiều nhất mức lẫn lộn giữa Có và Không, rồi làm lại trên từng nhóm nhỏ. Cách viết này cho phép một câu hỏi có nhiều nhánh. Đề yêu cầu hai hàm riêng, `build_tree` học quy tắc và `predict` đi theo quy tắc.

## 2. Đếm đáp án và đo mức lẫn lộn

**Dòng 1–14**

```python
import csv
from collections import Counter
from math import log2
from pathlib import Path
from pprint import pprint


def entropy(bang):
    dem = Counter(dong["Mua"] for dong in bang)
    h = 0
    for so_luong in dem.values():
        p = so_luong / len(bang)
        h -= p * log2(p)
    return h
```

`csv` đọc các ô ngăn bằng dấu phẩy. `Path` tìm tệp cạnh chương trình. `pprint` in một cấu trúc lồng nhau thành nhiều dòng. `Counter` lập bảng tần số. Cụm `dong["Mua"] for dong in bang` lấy ô Mua từ từng dòng, cho kết quả 9 Có và 5 Không.

Entropy H đo mức chưa chắc chắn. Nếu xác suất một nhãn là p, lượng thông tin khi thấy nhãn đó là −log₂(p). Chẳng hạn log₂(1/2) = −1 vì 2 mũ −1 bằng 1/2. Một lựa chọn chia đều hai khả năng mang 1 bit. Nhãn chắc chắn có p = 1 nên −log₂(1) = 0. Muốn tính trung bình phải nhân mỗi lượng thông tin với tỉ lệ xuất hiện của nó.

`dem.values()` chỉ lấy các số đếm. `len(bang)` là số hàng ở **nút đang xét**. `h -= ...` trừ dần từng p log₂(p) khỏi 0. Ở gốc, H = −(9/14)log₂(9/14) − (5/14)log₂(5/14) ≈ 0,9403 bit. Nhãn vắng mặt không có trong bảng đếm, nên tránh tính log₂(0).

## 3. Chia thử theo từng cột

**Dòng 17–24**

```python
def chia(bang, cot):
    nhom = {}
    for dong in bang:
        gia_tri = dong[cot]
        if gia_tri not in nhom:
            nhom[gia_tri] = []
        nhom[gia_tri].append(dong)
    return nhom
```

`{}` tạo từ điển (dictionary), gồm từng cặp khóa và giá trị. Khi `cot` là Tuổi, hàng số 1 mang giá trị Trẻ. Chưa có khóa Trẻ thì tạo danh sách rỗng `[]`. `append` xếp **cả hàng** vào danh sách đó. Hàng số 2 cũng là Trẻ, danh sách cũ được nối thêm. Hàng số 3 mở nhóm Trung niên. Giữ nguyên hàng để sau này còn hỏi các cột khác.

**Dòng 27–31**

```python
def gain(bang, cot):
    g = entropy(bang)
    for con in chia(bang, cot).values():
        g -= len(con) / len(bang) * entropy(con)
    return g
```

Độ lợi thông tin (Information Gain) là entropy trước hỏi trừ entropy trung bình còn lại sau hỏi. Với cột tuổi, tự dò ID trong CSV.

| Nhánh | ID | Có | Không | Entropy |
|---|---|---:|---:|---:|
| Trẻ | 1, 2, 8, 9, 11 | 2 | 3 | 0,9710 |
| Trung niên | 3, 7, 12, 13 | 4 | 0 | 0 |
| Già | 4, 5, 6, 10, 14 | 3 | 2 | 0,9710 |

Tổng 5 + 4 + 5 = 14, số Có = 2 + 4 + 3 = 9. Phần còn lại là (5/14) × 0,9710 + (4/14) × 0 + (5/14) × 0,9710 ≈ 0,6935 bit. Dùng số chưa làm tròn, độ lợi xấp xỉ 0,2467. Không chia đều cho ba nhánh vì xác suất gặp mỗi nhánh khác nhau.

## 4. Khi nào dừng và khi nào tự gọi lại?

**Dòng 34–38**

```python
def build_tree(bang, cac_cot):
    dem = Counter(dong["Mua"] for dong in bang)
    da_so = dem.most_common(1)[0][0]
    if len(dem) == 1 or not cac_cot:
        return {"nhan": da_so}
```

`most_common(1)` trả danh sách chứa một cặp nhãn và số lần, ví dụ `[("Có", 9)]`. `[0]` đầu lấy cặp, `[0]` sau lấy tên nhãn. Nếu chỉ còn một loại đáp án hoặc hết cột để hỏi, `return` trả một lá. Trường hợp hết cột mà còn lẫn nhãn dùng đa số. Khi số phiếu hòa, Counter giữ nhãn gặp trước.

**Dòng 40–46**

```python
    diem = {cot: gain(bang, cot) for cot in cac_cot}
    tot_nhat = max(diem, key=diem.get)
    con_lai = [cot for cot in cac_cot if cot != tot_nhat]
    nhanh = {}
    for gia_tri, con in chia(bang, tot_nhat).items():
        nhanh[gia_tri] = build_tree(con, con_lai)
    return {"cot": tot_nhat, "nhanh": nhanh, "mac_dinh": da_so}
```

Dòng 40 tạo bảng điểm tên cột → độ lợi. `max(..., key=diem.get)` lấy tên có **điểm** lớn nhất. Nếu hòa, thứ tự cột quyết định. `con_lai` giữ các tên khác cột vừa hỏi. Với từng nhóm con, hàm gọi lại chính mình trên nhóm nhỏ hơn và bớt một cột. Đây là đệ quy (recursion). Số cột giảm sau mỗi lần, nên cuối cùng phải gặp điều kiện dừng.

Ở nhánh Trẻ, hai sinh viên đều mua, ba người còn lại đều không mua. Gain của Sinh viên bằng trọn 0,9710 bit. Nhánh Già tách hoàn toàn theo Tín dụng. `mac_dinh` lưu đáp án đa số ngay tại từng nút, phòng khi người mới có giá trị chưa xuất hiện.

## 5. Dự đoán và kiểm thử

**Dòng 49–55**

```python
def predict(cay, mau):
    while "cot" in cay:
        gia_tri = mau.get(cay["cot"])
        if gia_tri not in cay["nhanh"]:
            return cay["mac_dinh"]
        cay = cay["nhanh"][gia_tri]
    return cay["nhan"]
```

`while "cot" in cay` lặp khi còn câu hỏi. `mau.get` tra giá trị ở cột cần hỏi. Nếu thiếu cột hoặc giá trị lạ, trả đa số tại nút hiện thời. Nếu có, thay biến cục bộ `cay` bằng nhánh đã chọn. Khi gặp lá chỉ còn đọc `nhan`. Không tính lại entropy trong bước dự đoán.

**Dòng 58–72**

```python
if __name__ == "__main__":
    with open(Path(__file__).with_name("mua_may_tinh.csv"), encoding="utf-8-sig") as tep:
        bang = list(csv.DictReader(tep))
    cac_cot = ["Tuổi", "Thu nhập", "Sinh viên", "Tín dụng"]
    for cot in cac_cot:
        print(cot, round(gain(bang, cot), 4))
    cay = build_tree(bang, cac_cot)
    pprint(cay, sort_dicts=False)
    mau_thu = [
        ["Trẻ", "Cao", "Có", "Tốt"],
        ["Già", "Cao", "Không", "Xuất sắc"],
        ["Trung niên", "Thấp", "Không", "Tốt"]
    ]
    for dong in mau_thu:
        print(dong, predict(cay, dict(zip(cac_cot, dong))))
```

Khi chạy trực tiếp tệp, `with open` mở CSV rồi đóng tự động. `utf-8-sig` đọc được tiếng Việt kể cả tệp có dấu đánh dấu UTF-8 đầu tệp. `DictReader` dùng tiêu đề làm khóa. `list` giữ các dòng để đọc lại nhiều lần. ID chỉ để dò dòng, Mua là đáp án. Nếu đưa ID vào ứng viên, mỗi ID riêng có thể thành một lá thuần nhưng không giúp dự đoán khách mới.

`zip` ghép từng tên cột với ô tương ứng, `dict` biến các cặp thành từ điển mẫu. Ba khách thử là ví dụ thêm. Đọc cả cột gain, hình dạng cây lẫn ba dòng cuối.

```text
Tuổi 0.2467
Thu nhập 0.0292
Sinh viên 0.1518
Tín dụng 0.0481
{'cot': 'Tuổi',
 'nhanh': {'Trẻ': {'cot': 'Sinh viên',
                   'nhanh': {'Không': {'nhan': 'Không'}, 'Có': {'nhan': 'Có'}},
                   'mac_dinh': 'Không'},
           'Trung niên': {'nhan': 'Có'},
           'Già': {'cot': 'Tín dụng',
                   'nhanh': {'Tốt': {'nhan': 'Có'},
                             'Xuất sắc': {'nhan': 'Không'}},
                   'mac_dinh': 'Có'}},
 'mac_dinh': 'Có'}
['Trẻ', 'Cao', 'Có', 'Tốt'] Có
['Già', 'Cao', 'Không', 'Xuất sắc'] Không
['Trung niên', 'Thấp', 'Không', 'Tốt'] Có
```

Ba kết quả lần lượt Có, Không, Có. Ở ca thứ hai, nhánh Già gặp tín dụng Xuất sắc nên dự đoán Không theo đúng hai hàng 6 và 14. Điều này chỉ mô tả bảng nhỏ của đề. Chưa có nhãn thật cho ba khách mới để tuyên bố độ chính xác.

**Vấn đáp. Nếu không cung cấp thu nhập, có dự đoán được không?** Có với cây vừa học vì mọi đường đi đều bỏ qua cột này. Nếu thiếu Tuổi thì dùng đa số ở gốc.

<details>
<summary>Tự thử. Mẫu chỉ có Tuổi = Trẻ sẽ nhận nhãn nào? Tại sao không dùng đa số toàn bảng?</summary>

Đi từ gốc tới nhóm Trẻ rồi mới thiếu cột Sinh viên. Trong nhóm này có 3 Không và 2 Có, nên `mac_dinh` trả Không. Đa số toàn bảng là Có nhưng ta đã biết thêm thông tin về tuổi.

</details>

So sánh với [CART chia hai nhánh](bai_23_cart_iris.md).
