import numpy as np
import matplotlib.pyplot as plt
from sklearn.datasets import load_sample_image
from sklearn.cluster import KMeans

anh = load_sample_image("flower.jpg")
pixel = anh.reshape(-1, 3)
may = KMeans(n_clusters=16, n_init=1, random_state=42)
nhan = may.fit_predict(pixel)
bang_mau = may.cluster_centers_.round().astype(np.uint8)
pixel_moi = bang_mau[nhan]
anh_moi = pixel_moi.reshape(anh.shape)

truoc = len(np.unique(pixel, axis=0))
sau = len(np.unique(pixel_moi, axis=0))
print("Kích thước", anh.shape)
print("Số màu gốc", truoc, "Số màu mới", sau)
print(f"Tỉ số {truoc / sau:.2f} lần")
print(f"Giảm {100 * (1 - sau / truoc):.2f}% số màu")

hinh, (trai, phai) = plt.subplots(1, 2, figsize=(10, 4))
trai.imshow(anh)
trai.set_title(f"Ảnh gốc · {truoc} màu")
phai.imshow(anh_moi)
phai.set_title(f"Ảnh sau khi gom · {sau} màu")
trai.axis("off")
phai.axis("off")
hinh.tight_layout()
plt.show()
