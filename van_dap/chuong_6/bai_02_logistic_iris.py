from pathlib import Path
import numpy as np
import matplotlib.pyplot as plt

tep = Path(__file__).with_name("iris.csv")
bang = np.loadtxt(tep, delimiter=",", skiprows=1)
X = bang[:, :2]
y = bang[:, 2]
X = (X - X.mean(axis=0)) / X.std(axis=0)

hinh, (trai, phai) = plt.subplots(1, 2, figsize=(11, 5))
for nhan, ten, dau in [(0, "Setosa", "o"), (1, "Versicolor", "^")]:
    nhom = X[y == nhan]
    phai.scatter(nhom[:, 0], nhom[:, 1], label=ten, marker=dau, alpha=0.65)

for toc_do in [0.01, 0.1, 1.0]:
    w = np.zeros(2)
    b = 0
    lich_su = []
    for luot in range(200):
        z = X @ w + b
        p = 1 / (1 + np.exp(-z))
        loi = np.mean(np.logaddexp(0, z) - y * z)
        lich_su.append(loi)
        dw = X.T @ (p - y) / len(y)
        db = np.mean(p - y)
        w -= toc_do * dw
        b -= toc_do * db

    z = X @ w + b
    loi_cuoi = np.mean(np.logaddexp(0, z) - y * z)
    lich_su.append(loi_cuoi)
    print(f"Tốc độ {toc_do}  Loss={loi_cuoi:.5f}  Số đúng={np.sum((z >= 0) == y)}/100")
    duong = trai.plot(lich_su, label=f"η = {toc_do}")[0]
    x1 = np.array([X[:, 0].min(), X[:, 0].max()])
    x2 = -(w[0] * x1 + b) / w[1]
    phai.plot(x1, x2, color=duong.get_color(), label=f"η = {toc_do}")

trai.set(xlabel="Số lượt cập nhật", ylabel="Loss trung bình", title="Sai số khi học")
phai.set(xlabel="Chiều dài đài hoa đã chuẩn hóa", ylabel="Chiều rộng đã chuẩn hóa",
         title="Đường có xác suất bằng 0,5")
trai.legend()
phai.legend()
hinh.tight_layout()
plt.show()
