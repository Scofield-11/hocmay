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
        alpha = 0.5 * np.log((1 - loi) / loi)
        phieu += alpha * h
        w *= np.exp(-alpha * y * h)
        w /= w.sum()
        print("Alpha", round(alpha, 4), "Trọng số sau", w.round(4))
    return np.where(phieu >= 0, 1, -1)


if __name__ == "__main__":
    X = np.arange(1, 9)
    y = np.array([-1, -1, -1, 1, 1, 1, 1, 1])
    print("Dự đoán", adaboost(X, y, T=3))
