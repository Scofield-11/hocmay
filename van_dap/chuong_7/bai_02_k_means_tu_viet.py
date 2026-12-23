import numpy as np
import matplotlib.pyplot as plt
from sklearn.datasets import load_iris
from sklearn.metrics import rand_score


class MyKMeans:
    def fit(self, X, K, max_iters=100):
        X = np.asarray(X, dtype=float)
        rng = np.random.default_rng(42)
        vi_tri = rng.choice(len(X), K, replace=False)
        tam = X[vi_tri]
        for luot in range(max_iters):
            nhan = self.gan_nhom(X, tam)
            tam_moi = tam.copy()
            for k in range(K):
                nhom = X[nhan == k]
                if len(nhom) > 0:
                    tam_moi[k] = nhom.mean(axis=0)
            if np.array_equal(tam, tam_moi):
                break
            tam = tam_moi
        self.cluster_centers_ = tam
        self.labels_ = self.gan_nhom(X, tam)
        return self

    def gan_nhom(self, X, tam):
        khoang_cach = []
        for mot_tam in tam:
            binh_phuong = ((X - mot_tam) ** 2).sum(axis=1)
            khoang_cach.append(binh_phuong)
        return np.argmin(khoang_cach, axis=0)


if __name__ == "__main__":
    hoa = load_iris()
    X = hoa.data[:, :2]
    may = MyKMeans().fit(X, 3)
    print("Ba tâm", may.cluster_centers_.round(3))
    print("Rand index", round(rand_score(hoa.target, may.labels_), 4))

    hinh, (trai, phai) = plt.subplots(1, 2, figsize=(10, 4), sharey=True)
    for k, dau in enumerate(["o", "^", "s"]):
        loai = X[hoa.target == k]
        nhom = X[may.labels_ == k]
        trai.scatter(loai[:, 0], loai[:, 1], marker=dau, label=hoa.target_names[k])
        phai.scatter(nhom[:, 0], nhom[:, 1], marker=dau, label=f"Cụm {k}")
    tam = may.cluster_centers_
    phai.scatter(tam[:, 0], tam[:, 1], color="black", marker="X", s=100, label="Tâm")
    trai.set(title="Loài thật", ylabel="Rộng đài hoa (cm)")
    phai.set_title("K-means chỉ thấy hai số đo")
    for o in [trai, phai]:
        o.set_xlabel("Dài đài hoa (cm)")
        o.legend()
    hinh.tight_layout()
    plt.show()
