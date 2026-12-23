from sklearn.datasets import load_digits
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import StratifiedKFold, cross_val_score

X, y = load_digits(return_X_y=True)
rung = RandomForestClassifier(n_estimators=500, oob_score=True, random_state=42)
rung.fit(X, y)
print("OOB", round(rung.oob_score_, 4))

chia = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
diem = cross_val_score(rung, X, y, cv=chia, scoring="accuracy")
print("Năm điểm", diem.round(4))
print("Trung bình", round(diem.mean(), 4))
print("Chênh lệch tuyệt đối", round(abs(rung.oob_score_ - diem.mean()), 4))
