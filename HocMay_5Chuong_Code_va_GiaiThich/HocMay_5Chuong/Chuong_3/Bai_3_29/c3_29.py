import numpy as np

class Perceptron:
    def __init__(self, epochs=100):
        self.epochs = epochs

    def fit(self, X, y):
        self.w = np.zeros(X.shape[1])
        self.b = 0.0
        for epoch in range(self.epochs):
            errors = 0
            for xi, yi in zip(X, y):
                if yi * (xi @ self.w + self.b) <= 0:
                    self.w += yi * xi
                    self.b += yi
                    errors += 1
            if errors == 0:
                break
        return self

    def predict(self, X):
        return np.where(X @ self.w + self.b >= 0, 1, -1)

if __name__ == "__main__":
    X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])
    y = np.array([-1, -1, -1, 1])
    model = Perceptron()
    model.fit(X, y)
    print('w =', model.w, 'b =', model.b)
    print('Dự đoán:', model.predict(X))
    print('Mẫu mới:', model.predict(np.array([[2, 2]])))
