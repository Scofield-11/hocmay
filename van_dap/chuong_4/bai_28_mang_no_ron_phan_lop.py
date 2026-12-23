from sklearn.datasets import load_breast_cancer
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler


def danh_gia(y, du_doan):
    dung = accuracy_score(y, du_doan)
    chinh_xac = precision_score(y, du_doan, zero_division=0)
    tim_duoc = recall_score(y, du_doan)
    f1 = f1_score(y, du_doan)
    print(f"Accuracy={dung:.4f}  Precision={chinh_xac:.4f}  Recall={tim_duoc:.4f}  F1={f1:.4f}")
    return f1


X, nhan = load_breast_cancer(return_X_y=True)
y = 1 - nhan
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, stratify=y, random_state=42
)
X_hoc, X_chon, y_hoc, y_chon = train_test_split(
    X_train, y_train, test_size=0.25, stratify=y_train, random_state=42
)

f1_cao_nhat = -1
for tang in [(4,), (8,), (8, 4)]:
    mang = MLPClassifier(hidden_layer_sizes=tang, solver="lbfgs", alpha=1,
                         max_iter=1000, random_state=42)
    mo_hinh = make_pipeline(StandardScaler(), mang)
    mo_hinh.fit(X_hoc, y_hoc)
    print("Tập chọn", tang)
    f1 = danh_gia(y_chon, mo_hinh.predict(X_chon))
    if f1 > f1_cao_nhat:
        f1_cao_nhat = f1
        tot_nhat = mo_hinh
        da_chon = tang

tot_nhat.fit(X_train, y_train)
du_doan = tot_nhat.predict(X_test)
print("Tập kiểm tra", da_chon)
danh_gia(y_test, du_doan)
print(confusion_matrix(y_test, du_doan))
