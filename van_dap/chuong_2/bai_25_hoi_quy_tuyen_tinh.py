import numpy as np
from sklearn.linear_model import LinearRegression, Ridge, Lasso
from sklearn.datasets import load_diabetes
from sklearn.metrics import r2_score, mean_absolute_error, root_mean_squared_error
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler


def danh_gia(y, du_doan):
    r2 = r2_score(y, du_doan)
    nse = 1 - np.sum((y - du_doan) ** 2) / np.sum((y - y.mean()) ** 2)
    mae = mean_absolute_error(y, du_doan)
    rmse = root_mean_squared_error(y, du_doan)
    print(f"R²={r2:.4f}  NSE={nse:.4f}  MAE={mae:.2f}  RMSE={rmse:.2f}")
    return rmse


X, y = load_diabetes(return_X_y=True, scaled=False)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
X_hoc, X_chon, y_hoc, y_chon = train_test_split(X_train, y_train, test_size=0.25, random_state=42)

cac_cach = {"Tuyến tính": LinearRegression(), "Ridge": Ridge(alpha=10), "Lasso": Lasso(alpha=1)}
loi_nho_nhat = np.inf
for ten, cach in cac_cach.items():
    mo_hinh = make_pipeline(StandardScaler(), cach)
    mo_hinh.fit(X_hoc, y_hoc)
    print("Tập chọn", ten)
    loi = danh_gia(y_chon, mo_hinh.predict(X_chon))
    if loi < loi_nho_nhat:
        loi_nho_nhat = loi
        tot_nhat = mo_hinh
        da_chon = ten

tot_nhat.fit(X_train, y_train)
du_doan = tot_nhat.predict(X_test)
print("Tập kiểm tra", da_chon)
danh_gia(y_test, du_doan)
print("Thật và dự đoán đầu tiên", y_test[0], round(du_doan[0], 2))
