import numpy as np
import matplotlib.pyplot as plt

diem = np.array([58, 70, 82, 95, 63, 77, 88, 69, 73, 85])
rng = np.random.default_rng(42)
trung_binh = []
for lan in range(2000):
    mau = rng.choice(diem, size=len(diem), replace=True)
    trung_binh.append(float(mau.mean()))

duoi, tren = np.percentile(trung_binh, [2.5, 97.5])
print("Trung bình gốc", diem.mean())
print("Năm trung bình đầu", trung_binh[:5])
print(f"Khoảng 95% [{duoi:.2f}, {tren:.2f}]")

plt.hist(trung_binh, bins=25, edgecolor="white")
plt.axvline(duoi, color="darkred", linestyle="--", label=f"2,5% · {duoi:.2f}")
plt.axvline(tren, color="darkred", linestyle=":", label=f"97,5% · {tren:.2f}")
plt.axvline(diem.mean(), color="black", label="Trung bình gốc")
plt.xlabel("Điểm trung bình của một mẫu")
plt.ylabel("Số mẫu bootstrap")
plt.title("Phân bố của 2.000 trung bình")
plt.legend()
plt.tight_layout()
plt.show()
