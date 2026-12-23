import numpy as np


class Perceptron:
    def fit(self, X, y, so_luot=100):
        X = np.asarray(X)
        self.w = np.zeros(X.shape[1])
        self.b = 0
        for luot in range(so_luot):
            so_lan_sua = 0
            for x, nhan in zip(X, y):
                diem = x @ self.w + self.b
                if nhan * diem <= 0:
                    self.w += nhan * x
                    self.b += nhan
                    so_lan_sua += 1
            if so_lan_sua == 0:
                break
        return self

    def predict(self, X):
        diem = np.asarray(X) @ self.w + self.b
        return np.where(diem >= 0, 1, -1)


if __name__ == "__main__":
    X = [[0, 0], [0, 1], [1, 0], [1, 1]]
    y = [-1, -1, -1, 1]
    may = Perceptron()
    may.fit(X, y)
    print("Trọng số", may.w, "Độ lệch", may.b)
    print("Bốn mẫu đã học", may.predict(X))
    print("Hai mẫu mới", may.predict([[0.1, 0.2], [0.9, 0.9]]))
