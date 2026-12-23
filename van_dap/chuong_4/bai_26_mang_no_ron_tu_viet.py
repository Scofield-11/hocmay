import numpy as np


def truyen_xuoi(X, W, b, phan_lop):
    A = [X]
    for i in range(len(W) - 1):
        z = A[-1] @ W[i] + b[i]
        A.append(np.tanh(z))

    z = A[-1] @ W[-1] + b[-1]
    if not phan_lop:
        A.append(z)
    elif z.shape[1] == 1:
        A.append(1 / (1 + np.exp(-z)))
    else:
        e = np.exp(z - z.max(axis=1, keepdims=True))
        A.append(e / e.sum(axis=1, keepdims=True))
    return A


def fit(X, y, tang_an, so_dau_ra, phan_lop, toc_do=0.1, so_luot=3000):
    X = np.asarray(X, dtype=float)
    y = np.asarray(y)
    if phan_lop and so_dau_ra > 1:
        Y = np.eye(so_dau_ra)[y]
    else:
        Y = y.reshape(len(X), so_dau_ra)

    kich_thuoc = [X.shape[1], *tang_an, so_dau_ra]
    rng = np.random.default_rng(42)
    W, b = [], []
    for vao, ra in zip(kich_thuoc, kich_thuoc[1:]):
        W.append(rng.normal(0, 1 / np.sqrt(vao), (vao, ra)))
        b.append(np.zeros(ra))

    for luot in range(so_luot):
        A = truyen_xuoi(X, W, b, phan_lop)
        delta = (A[-1] - Y) / len(X)
        for i in reversed(range(len(W))):
            dW = A[i].T @ delta
            db = delta.sum(axis=0)
            if i > 0:
                delta = (delta @ W[i].T) * (1 - A[i] ** 2)
            W[i] -= toc_do * dW
            b[i] -= toc_do * db
    return W, b


if __name__ == "__main__":
    X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])
    W, b = fit(X, [0, 1, 1, 0], [4, 3], 1, True)
    p = truyen_xuoi(X, W, b, True)[-1]
    print("Xác suất XOR", p.ravel().round(3))
    print("Nhãn XOR", (p.ravel() >= 0.5).astype(int))

    W, b = fit(X, [0, 1, 1, 2], [4], 3, True)
    p = truyen_xuoi(X, W, b, True)[-1]
    print("Ba lớp", p.argmax(axis=1))

    W, b = fit(X, [[0, 0], [1, -1], [1, 1], [2, 0]], [5], 2, False)
    print("Tổng và hiệu", truyen_xuoi(X, W, b, False)[-1].round(2))
