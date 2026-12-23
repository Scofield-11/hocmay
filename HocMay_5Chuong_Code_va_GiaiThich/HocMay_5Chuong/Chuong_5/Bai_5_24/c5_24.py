import numpy as np
import matplotlib.pyplot as plt
from sklearn.tree import DecisionTreeRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_squared_error

rng = np.random.default_rng(42)
X = np.linspace(0, 10, 50).reshape(-1, 1)
y = 2 * X[:, 0] + np.sin(X[:, 0]) + rng.normal(0, 1, 50)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.3, random_state=42)
X_plot = np.linspace(0, 10, 300).reshape(-1, 1)

plt.scatter(X_train[:, 0], y_train, label='Train')
plt.scatter(X_test[:, 0], y_test, label='Test')
for depth in [2, 5, 10]:
    model = DecisionTreeRegressor(max_depth=depth, random_state=42)
    model.fit(X_train, y_train)
    train_mse = mean_squared_error(y_train, model.predict(X_train))
    test_mse = mean_squared_error(y_test, model.predict(X_test))
    print(depth, 'Train MSE:', round(train_mse, 3),
          'Test MSE:', round(test_mse, 3))
    plt.plot(X_plot[:, 0], model.predict(X_plot), label=f'Depth {depth}')
plt.xlabel('x')
plt.ylabel('y')
plt.legend()
plt.savefig("cart_hoi_quy.png", dpi=150)
plt.show()
