import numpy as np
import matplotlib.pyplot as plt
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC

X, y = load_breast_cancer(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, stratify=y, random_state=42
)
chuan = StandardScaler()
X_train = chuan.fit_transform(X_train)
X_test = chuan.transform(X_test)

for C in [0.1, 1, 10]:
    may = SVC(kernel="linear", C=C)
    may.fit(X_train, y_train)
    print("Tuyến tính", C, "Số vector hỗ trợ", len(may.support_),
          "Test", round(may.score(X_test, y_test), 4))

X_train = X_train[:, :2]
X_test = X_test[:, :2]
truc = np.linspace(-3, 4, 160)
xx, yy = np.meshgrid(truc, truc)
luoi = np.column_stack([xx.ravel(), yy.ravel()])
hinh, cac_o = plt.subplots(2, 2, figsize=(9, 8), sharex=True, sharey=True)
for i, C in enumerate([0.1, 10]):
    for j, gamma in enumerate([0.1, 10]):
        may = SVC(kernel="rbf", C=C, gamma=gamma)
        may.fit(X_train, y_train)
        hoc = may.score(X_train, y_train)
        thi = may.score(X_test, y_test)
        print(f"RBF C={C} gamma={gamma}  Train={hoc:.4f}  Test={thi:.4f}")
        o = cac_o[i, j]
        diem = may.decision_function(luoi).reshape(xx.shape)
        o.contour(xx, yy, diem, levels=[0], colors="black")
        for nhan, ten, dau in [(0, "Ác tính", "^"), (1, "Lành tính", "o")]:
            nhom = X_test[y_test == nhan]
            o.scatter(nhom[:, 0], nhom[:, 1], label=ten, marker=dau, s=18)
        o.set_title(f"C = {C}, γ = {gamma}")
cac_o[0, 0].legend()
hinh.supxlabel("Bán kính trung bình đã chuẩn hóa")
hinh.supylabel("Kết cấu trung bình đã chuẩn hóa")
hinh.tight_layout()
plt.show()
