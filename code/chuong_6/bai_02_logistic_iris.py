from pathlib import Path
import numpy as np


class LogisticRegression:
    def __init__(self, learning_rate=0.1, epochs=200):
        self.learning_rate = learning_rate
        self.epochs = epochs
        self.weights = None
        self.bias = 0
        self.loss_history = []

    def sigmoid(self, z):
        return 1 / (1 + np.exp(-z))

    def loss(self, y, y_pred):
        p = np.clip(y_pred, 1e-15, 1 - 1e-15)
        return -np.mean(y * np.log(p) + (1 - y) * np.log(1 - p))

    def fit(self, X, y):
        n_samples, n_features = X.shape
        self.weights = np.zeros(n_features)
        self.bias = 0
        self.loss_history = []

        for epoch in range(self.epochs):
            z = np.dot(X, self.weights) + self.bias
            y_pred = self.sigmoid(z)
            self.loss_history.append(self.loss(y, y_pred))

            dw = np.dot(X.T, (y_pred - y)) / n_samples
            db = np.mean(y_pred - y)

            self.weights -= self.learning_rate * dw
            self.bias -= self.learning_rate * db

        final_pred = self.predict_proba(X)
        self.loss_history.append(self.loss(y, final_pred))

    def predict_proba(self, X):
        z = np.dot(X, self.weights) + self.bias
        return self.sigmoid(z)

    def predict(self, X):
        return np.where(self.predict_proba(X) >= 0.5, 1, 0)


if __name__ == "__main__":
    data_path = Path(__file__).with_name("iris.csv")
    data = np.loadtxt(data_path, delimiter=",", skiprows=1)
    X = data[:, :2]
    y = data[:, 2]
    X = (X - X.mean(axis=0)) / X.std(axis=0)

    for lr in [0.01, 0.1, 1.0]:
        model = LogisticRegression(learning_rate=lr, epochs=200)
        model.fit(X, y)
        y_pred = model.predict(X)
        final_loss = model.loss_history[-1]
        correct = np.sum(y_pred == y)
        print(
            f"Learning rate {lr}: Loss = {final_loss:.5f}, "
            f"Weights = {model.weights.round(4)}, Bias = {model.bias:.4f}, "
            f"Đúng = {correct}/{len(y)}"
        )
