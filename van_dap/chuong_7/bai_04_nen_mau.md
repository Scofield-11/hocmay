# Chương 7 · Bài 4 · Giảm bảng màu của ảnh xuống 16 màu

[Đề PDF trang 33 · trang in 32](../../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf#page=33) · [Mở chương trình](bai_04_nen_mau.py) · [Cách cài và mục lục](../README.md) · [Mô phỏng · Gán điểm và cập nhật tâm](../../index.html#/chuong/6/ly-thuyet/kmeans/thu-nghiem)

Nếu chỉ còn 16 màu để vẽ lại một bức ảnh có hơn 60 nghìn màu, làm sao chọn được 16 màu vẫn giữ được hình bông hoa? Ta xem mỗi màu là một điểm và dùng K-means chọn những màu đại diện.

Từ thư mục `van_dap`, chạy lệnh sau trong PowerShell. Nếu mới dùng Python, xem [cách chuẩn bị](../README.md) trước.

```powershell
.\.venv\Scripts\python.exe -X utf8 .\chuong_7\bai_04_nen_mau.py
```

## 1. Từ một bức ảnh đến một bảng số

**Dòng 1–7**

```python
import numpy as np
import matplotlib.pyplot as plt
from sklearn.datasets import load_sample_image
from sklearn.cluster import KMeans

anh = load_sample_image("flower.jpg")
pixel = anh.reshape(-1, 3)
```

`load_sample_image` đọc ảnh hoa có sẵn trong scikit-learn. Lần chạy này không cần tải ảnh hay tự sửa đường dẫn. `np` xử lý bảng số, `plt` hiển thị hình. `KMeans` là bộ gom các điểm gần nhau quanh K tâm.

RGB là viết tắt của Red, Green, Blue, lần lượt đỏ, lục, lam. Mỗi điểm ảnh (pixel) gồm ba số nguyên từ 0 đến 255. [255,0,0] là đỏ tươi, [0,0,0] là đen, [255,255,255] là trắng. Điểm trên cùng bên trái ảnh này có bộ [2,19,13], rất tối.

| Trạng thái | Kích thước | Ý nghĩa của một hàng |
|---|---|---|
| `anh` | 427 × 640 × 3 | Một dòng ảnh có 640 bộ màu |
| `pixel` | 273.280 × 3 | Một bộ màu |
| `nhan` | 273.280 phần tử | Mỗi vị trí nhận một mã từ 0 đến 15 |
| `bang_mau` | 16 × 3 | Mỗi hàng là một màu đại diện |
| `anh_moi` | 427 × 640 × 3 | Trở về kích thước cũ |

`reshape(-1, 3)` giữ ba cột và để NumPy tự suy ra số hàng, 427 × 640 = 273.280. Thứ tự vẫn là đọc ngang hết hàng rồi xuống dòng. Hai điểm ở hai góc xa nhau vẫn có thể cùng cụm vì máy chỉ thấy ba số RGB, không thấy tọa độ trên ảnh.

## 2. Một màu được thay thế thế nào?

**Dòng 8–12**

```python
may = KMeans(n_clusters=16, n_init=1, random_state=42)
nhan = may.fit_predict(pixel)
bang_mau = may.cluster_centers_.round().astype(np.uint8)
pixel_moi = bang_mau[nhan]
anh_moi = pixel_moi.reshape(anh.shape)
```

`n_clusters=16` là số màu đích. `n_init=1` dùng một lần khởi tạo để giảm thời gian trên hơn 270 nghìn điểm. `random_state=42` giữ lần chọn đầu có thể lặp lại. `fit_predict` vừa tìm các tâm vừa trả mã cụm của từng điểm. Thuật toán luân phiên chọn tâm gần nhất và tính lại trung bình từng kênh màu.

Ví dụ minh họa có ba điểm tối [2,19,13], [4,17,11], [3,18,12]. Trung bình kênh đỏ là (2+4+3)/3 = 3. Kênh lục là 18, lam là 12. Tâm là [3,18,12]. Điểm đầu cách tâm bình phương (2−3)² + (19−18)² + (13−12)² = 3. Cần so với các tâm còn lại trước khi gán.

Trong lần chạy thật, tâm của điểm đầu xấp xỉ [3.026,18.234,12.495]. `cluster_centers_` chứa các tâm dạng số thực. `round()` làm tròn rồi `astype(np.uint8)` đổi thành số nguyên không dấu 8 bit, đủ biểu diễn 0 đến 255. Màu thay thế là [3,18,12]. Nhãn cụm có thể đổi thứ tự theo phiên bản.

Cú pháp `bang_mau[nhan]` tra cứu hàng loạt. Nếu ba nhãn là [2,0,2], ta lấy hàng thứ ba, hàng đầu, rồi lại hàng thứ ba của bảng màu. `reshape(anh.shape)` sắp các bộ màu về vị trí cũ. Đảo thứ tự pixel trước bước này sẽ làm mất hình bông hoa dù vẫn còn đúng bảng màu.

## 3. Đếm màu chứ không đếm điểm ảnh

**Dòng 14–19**

```python
truoc = len(np.unique(pixel, axis=0))
sau = len(np.unique(pixel_moi, axis=0))
print("Kích thước", anh.shape)
print("Số màu gốc", truoc, "Số màu mới", sau)
print(f"Tỉ số {truoc / sau:.2f} lần")
print(f"Giảm {100 * (1 - sau / truoc):.2f}% số màu")
```

`np.unique(pixel, axis=0)` loại hàng RGB trùng nhau khi đếm. Nếu bỏ `axis=0` thì máy đếm từng giá trị cường độ rời, tối đa 256. `len` lấy số bộ màu phân biệt. Đếm lại sau khi làm tròn vì hai tâm có thể trùng màu nguyên. Trong trường hợp này thu được đủ 16.

- Tỉ số số màu cũ trên mới = 62.941/16 = 3.933,8125 lần.
- Tỉ lệ còn lại = 16/62.941 ≈ 0,02542%.
- Tỉ lệ giảm = (1 − 16/62.941) × 100% ≈ 99,97458%. Chuỗi `:.2f` hiển thị 99,97%.

**Dòng 21–29**

```python
hinh, (trai, phai) = plt.subplots(1, 2, figsize=(10, 4))
trai.imshow(anh)
trai.set_title(f"Ảnh gốc · {truoc} màu")
phai.imshow(anh_moi)
phai.set_title(f"Ảnh sau khi gom · {sau} màu")
trai.axis("off")
phai.axis("off")
hinh.tight_layout()
plt.show()
```

`subplots` tạo hai ô cạnh nhau. `imshow` vẽ bảng RGB, `set_title` ghi số màu. `axis("off")` giấu trục để xem vùng chuyển sắc. `tight_layout` căn hình và `show` hiển thị.

[![Ảnh hoa gốc và ảnh dùng 16 màu. Phần nền chuyển từ màu mượt sang các mảng có ranh giới rõ.](../hinh/nen_mau.png)](../hinh/nen_mau.png)

Gói dữ liệu ghi tác giả ảnh mẫu `flower.jpg` là danielbuechele, [nguồn Flickr](https://www.flickr.com/photos/vultilion/6056698931/sizes/z/in/photostream/) theo [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). Nửa phải đã giảm màu bằng K-means.

```text
Kích thước (427, 640, 3)
Số màu gốc 62941 Số màu mới 16
Tỉ số 3933.81 lần
Giảm 99.97% số màu
```

Nhìn nền xanh ở góc trên trước. Những dải màu liên tục biến thành mảng rõ ranh giới. Cánh hoa còn hình dạng vì vị trí các điểm được giữ nguyên. Việc thay bộ màu đã làm mất một phần thông tin nên không thể suy ra chính xác từng màu cũ.

**Vấn đáp. Tệp có nhỏ đi 3.933 lần không?** Đó là tỉ số số màu phân biệt. Hai bảng RGB trong bộ nhớ đều có 427 × 640 × 3 = 819.840 byte khi mỗi kênh một byte. Muốn tận dụng bảng 16 màu, có thể mã hóa mỗi điểm bằng chỉ số 4 bit và lưu thêm bảng màu. Kích thước tệp thực còn tùy định dạng và cách nén. Đề yêu cầu tính theo màu nên không dùng dung lượng tệp để kết luận.

<details>
<summary>Tự thử. Một ảnh từ 100 màu còn 20 màu thì nén theo màu bao nhiêu lần, giảm bao nhiêu phần trăm?</summary>

100/20 = 5 lần. Còn 20% số màu, nghĩa là giảm 80%. Tổng số điểm ảnh vẫn giữ nguyên.

</details>

Xem [bài 5](bai_05_khoi_tao_k_means.md) để hiểu lựa chọn một lần khởi tạo có thể ảnh hưởng ra sao.
