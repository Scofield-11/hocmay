import numpy as np


class MyDBSCAN:
    def fit(self, X, eps, minPts):
        X = np.asarray(X, dtype=float)
        n = len(X)
        khoang_cach = np.zeros((n, n))
        for i in range(n):
            khoang_cach[i] = np.sqrt(((X - X[i]) ** 2).sum(axis=1))

        gan = khoang_cach <= eps
        loi = gan.sum(axis=1) >= minPts
        nhan = np.full(n, -1)
        so_cum = 0
        for i in range(n):
            if not loi[i] or nhan[i] != -1:
                continue
            nhan[i] = so_cum
            cho_xet = [i]
            while cho_xet:
                diem = cho_xet.pop()
                for j in np.flatnonzero(gan[diem]):
                    if nhan[j] == -1:
                        nhan[j] = so_cum
                        if loi[j]:
                            cho_xet.append(j)
            so_cum += 1
        self.labels_ = nhan
        self.core_mask_ = loi
        return self


if __name__ == "__main__":
    from sklearn.datasets import make_blobs
    from sklearn.cluster import DBSCAN
    from sklearn.metrics import adjusted_rand_score

    X, y = make_blobs(n_samples=240, centers=3, cluster_std=0.5, random_state=42)
    rng = np.random.default_rng(42)
    nhieu = rng.uniform(-12, 12, (30, 2))
    X = np.vstack([X, nhieu])
    a = MyDBSCAN().fit(X, eps=0.7, minPts=5)
    b = DBSCAN(eps=0.7, min_samples=5).fit(X)
    for ten, nhan in [("Tự viết", a.labels_), ("Thư viện", b.labels_)]:
        print(ten, "Số cụm", len(set(nhan) - {-1}), "Nhiễu", np.sum(nhan == -1))
    print("Số lõi", a.core_mask_.sum(), len(b.core_sample_indices_))
    print("Trùng điểm nhiễu", np.array_equal(a.labels_ == -1, b.labels_ == -1))
    print("ARI", adjusted_rand_score(a.labels_, b.labels_))
