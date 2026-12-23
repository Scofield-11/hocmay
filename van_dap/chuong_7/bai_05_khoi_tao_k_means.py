import numpy as np
import matplotlib.pyplot as plt
from sklearn.cluster import KMeans

rng = np.random.default_rng(42)
cac_nhom = []
for x, y, doc in [(-12, 0, 0.6), (0, 2, -0.8), (5, -2, 0.4)]:
    u = rng.normal(0, 1.5, 120)
    v = rng.normal(0, 0.2, 120)
    cac_nhom.append(np.column_stack([x + u, y + doc * u + v]))
X = np.vstack(cac_nhom)

ket_qua = {}
for cach in ["random", "k-means++"]:
    loi = []
    for hat in range(20):
        may = KMeans(n_clusters=3, init=cach, n_init=1, random_state=hat)
        may.fit(X)
        loi.append(may.inertia_)
    ket_qua[cach] = loi
    print(cach, "20 inertia", np.round(loi, 1))
    print(f"Trung bình {np.mean(loi):.1f}  Độ lệch chuẩn {np.std(loi):.1f}")

hinh, (trai, phai) = plt.subplots(1, 2, figsize=(11, 4))
trai.scatter(X[:, 0], X[:, 1], s=8)
trai.set(xlabel="x", ylabel="y", title="Ba nhóm dài và hẹp")
trai.set_aspect("equal")
phai.hist(list(ket_qua.values()), bins=12, label=list(ket_qua))
phai.set(xlabel="Inertia cuối", ylabel="Số lần", title="20 lần cho mỗi cách chọn tâm")
phai.legend()
hinh.tight_layout()
plt.show()
