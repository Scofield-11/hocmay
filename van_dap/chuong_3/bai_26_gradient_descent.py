class GradientDescent:
    def __init__(self, learning_rate=0.2, steps=4):
        self.learning_rate = learning_rate
        self.steps = steps
        self.x = None
        self.history = []

    def loss(self, x):
        return x ** 2 - 4 * x + 5

    def gradient(self, x):
        return 2 * x - 4

    def fit(self, x0):
        self.x = x0
        self.history = [(0, self.x, self.loss(self.x))]

        for step in range(1, self.steps + 1):
            grad = self.gradient(self.x)
            self.x = self.x - self.learning_rate * grad
            self.history.append((step, self.x, self.loss(self.x)))

    def predict(self):
        return self.x


if __name__ == "__main__":
    model = GradientDescent(learning_rate=0.2, steps=4)
    model.fit(x0=5)

    for step, x_val, f_val in model.history:
        print(f"Bước {step}: x = {x_val:.4f}, f(x) = {f_val:.8f}")

    print(f"Giá trị x sau {model.steps} bước: {model.predict():.4f}")
