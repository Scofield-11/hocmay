import numpy as np
import matplotlib.pyplot as plt
from sklearn.tree import DecisionTreeRegressor
from sklearn.metrics import root_mean_squared_error

rng = np.random.default_rng(42)
x = np.linspace(0, 10, 50)
y = 2 * x + np.sin(x) + rng.normal(0, 1, 50)
X = x.reshape(-1, 1)
luoi = np.linspace(0, 10, 500)
dich = 2 * luoi + np.sin(luoi)

plt.figure(figsize=(9, 5))
plt.scatter(x, y, color="black", s=20, label="50 điểm có nhiễu")
plt.plot(luoi, dich, ":", color="gray", label="Hàm gốc")
for do_sau in [2, 5, 10]:
    cay = DecisionTreeRegressor(max_depth=do_sau, random_state=42)
    cay.fit(X, y)
    du_doan = cay.predict(luoi.reshape(-1, 1))
    loi_hoc = root_mean_squared_error(y, cay.predict(X))
    loi_goc = root_mean_squared_error(dich, du_doan)
    print(f"Sâu {do_sau}  RMSE học={loi_hoc:.3f}  RMSE với hàm gốc={loi_goc:.3f}")
    plt.step(luoi, du_doan, where="mid", label=f"Sâu tối đa {do_sau}")
plt.xlabel("x")
plt.ylabel("y")
plt.legend()
plt.tight_layout()
plt.show()
