import matplotlib.pyplot as plt
from sklearn.datasets import make_blobs
from sklearn.cluster import KMeans

X, y = make_blobs(n_samples=500, centers=5, cluster_std=0.6, random_state=42)
cac_k = range(1, 11)
inertia = []
for k in cac_k:
    may = KMeans(n_clusters=k, n_init=10, random_state=42)
    may.fit(X)
    inertia.append(may.inertia_)
    print(k, round(may.inertia_, 2))

print("Số cụm khi sinh dữ liệu", len(set(y)))
hinh, (trai, phai) = plt.subplots(1, 2, figsize=(10, 4))
trai.plot(cac_k, inertia, "o-")
trai.set(xticks=cac_k, title="500 điểm", ylabel="Inertia")
phai.plot(cac_k[3:], inertia[3:], "o-")
phai.set(xticks=cac_k[3:], title="Phóng to từ K = 4")
hinh.supxlabel("Số cụm K")
hinh.tight_layout()
plt.show()
