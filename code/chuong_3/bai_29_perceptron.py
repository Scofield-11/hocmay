import numpy as np


class Perceptron:
    def __init__(self, learning_rate=0.1, epochs=100):
        self.learning_rate = learning_rate
        self.epochs = epochs
        self.weights = None
        self.bias = 0

    def fit(self, X, y):
        n_samples, n_features = X.shape
        self.weights = np.zeros(n_features)
        self.bias = 0

        for epoch in range(self.epochs):
            for i in range(n_samples):
                z = np.dot(X[i], self.weights) + self.bias
                y_pred = 1 if z >= 0 else -1

                if y[i] != y_pred:
                    self.weights += self.learning_rate * y[i] * X[i]
                    self.bias += self.learning_rate * y[i]

    def predict(self, X):
        z = np.dot(X, self.weights) + self.bias
        return np.where(z >= 0, 1, -1)


if __name__ == "__main__":
    X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])
    y = np.array([-1, -1, -1, 1])

    model = Perceptron(learning_rate=0.1, epochs=100)
    model.fit(X, y)

    print("Trọng số:", model.weights, "Bias:", model.bias)
    print("Dự đoán trên tập huấn luyện:", model.predict(X))
    print("Dự đoán hai mẫu mới:", model.predict(np.array([[0.1, 0.2], [0.9, 0.9]])))
