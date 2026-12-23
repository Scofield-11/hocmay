import numpy as np
import matplotlib.pyplot as plt
from sklearn.datasets import make_circles
from sklearn.cluster import DBSCAN

X, y = make_circles(n_samples=400, factor=0.5, noise=0.05, random_state=42)
cac_cap = [(0.2, 5), (0.5, 5), (1.0, 5), (0.5, 10)]
hinh, cac_o = plt.subplots(2, 2, figsize=(8, 8), sharex=True, sharey=True)
for o, (eps, minPts) in zip(cac_o.flat, cac_cap):
    may = DBSCAN(eps=eps, min_samples=minPts).fit(X)
    nhan = may.labels_
    so_cum = len(set(nhan) - {-1})
    so_nhieu = np.sum(nhan == -1)
    print(eps, minPts, "Cụm", so_cum, "Nhiễu", so_nhieu, "Lõi", len(may.core_sample_indices_))
    for k in sorted(set(nhan)):
        nhom = X[nhan == k]
        if k == -1:
            o.scatter(nhom[:, 0], nhom[:, 1], color="black", marker="x", label="Nhiễu")
        else:
            o.scatter(nhom[:, 0], nhom[:, 1], s=9, label=f"Cụm {k}")
    o.set_title(f"ε = {eps}, minPts = {minPts} · {so_cum} cụm")
    o.set_aspect("equal")
    o.legend(loc="upper right", fontsize=8)
hinh.supxlabel("x")
hinh.supylabel("y")
hinh.tight_layout()
plt.show()
