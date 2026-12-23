from pathlib import Path
import numpy as np
import matplotlib.pyplot as plt
from sklearn.tree import DecisionTreeClassifier, DecisionTreeRegressor, plot_tree

thu_muc = Path(__file__).parent
bang = np.loadtxt(thu_muc / "khach_hang.csv", delimiter=",", skiprows=1)
X = bang[:, :3]
mua = bang[:, 3]
chi_tieu = bang[:, 4]
ten_cot = ["Tuổi", "Thu nhập", "Số lần xem"]
noi_luu = thu_muc / "ket_qua"
noi_luu.mkdir(exist_ok=True)

for toi_thieu in [1, 4]:
    phan_lop = DecisionTreeClassifier(min_samples_leaf=toi_thieu, random_state=42)
    hoi_quy = DecisionTreeRegressor(min_samples_leaf=toi_thieu, random_state=42)
    phan_lop.fit(X, mua)
    hoi_quy.fit(X, chi_tieu)

    for ten, cay in [("phan_lop", phan_lop), ("hoi_quy", hoi_quy)]:
        print(ten, "Tối thiểu mỗi lá", toi_thieu, "Số lá", cay.get_n_leaves())
        for cot, diem in zip(ten_cot, cay.feature_importances_):
            print(cot, round(diem, 3))
        plt.figure(figsize=(14, 8))
        plot_tree(cay, feature_names=ten_cot, filled=True, rounded=True, fontsize=8)
        tep = noi_luu / f"{ten}_{toi_thieu}.png"
        plt.savefig(tep, dpi=150, bbox_inches="tight")
        plt.close()
        print("Đã lưu", tep.name)
