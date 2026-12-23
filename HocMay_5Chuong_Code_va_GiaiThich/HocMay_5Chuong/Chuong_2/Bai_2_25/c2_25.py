import numpy as np
from sklearn.datasets import load_diabetes
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import make_pipeline
from sklearn.linear_model import LinearRegression, Ridge, Lasso
from sklearn.metrics import r2_score, mean_squared_error, mean_absolute_error

X, y = load_diabetes(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42)

models = {'Linear': LinearRegression()}
for alpha in [0.01, 0.1, 1, 10]:
    models[f'Ridge {alpha}'] = Ridge(alpha=alpha)
    models[f'Lasso {alpha}'] = Lasso(alpha=alpha, max_iter=10000)

best_mse = float('inf')
for name, model in models.items():
    pipe = make_pipeline(StandardScaler(), model)
    mse = -cross_val_score(pipe, X_train, y_train, cv=5,
                           scoring='neg_mean_squared_error').mean()
    print(name, 'CV MSE =', round(mse, 2))
    if mse < best_mse:
        best_mse = mse
        best_name, best_model = name, pipe

best_model.fit(X_train, y_train)
y_pred = best_model.predict(X_test)
mse = mean_squared_error(y_test, y_pred)
print('Mô hình chọn:', best_name)
nse = 1 - np.sum((y_test - y_pred)**2) / np.sum((y_test - y_test.mean())**2)
print('R2:', r2_score(y_test, y_pred))
print('NSE:', nse)
print('MSE:', mse)
print('MAE:', mean_absolute_error(y_test, y_pred))
print('RMSE:', np.sqrt(mse))
