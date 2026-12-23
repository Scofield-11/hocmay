import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier, DecisionTreeRegressor, plot_tree
from sklearn.metrics import mean_squared_error

rng = np.random.default_rng(42)
n = 100
age = rng.integers(18, 65, n)
income = rng.integers(5, 31, n)
visits = rng.integers(1, 15, n)
spending = 0.2 * income + 0.3 * visits + rng.normal(0, 1, n)
buy = (income + 2 * visits + rng.normal(0, 4, n) > 30).astype(int)
pd.DataFrame({'Tuoi': age, 'ThuNhap': income, 'LuotGhe': visits,
              'Mua': buy, 'ChiTieu': spending}).to_csv('khach_hang.csv', index=False)

data = pd.read_csv('khach_hang.csv')

features = ['Tuoi', 'ThuNhap', 'LuotGhe']
X = data[features]
y_class = data['Mua']
y_reg = data['ChiTieu']
X_train, X_test, yc_train, yc_test, yr_train, yr_test = train_test_split(
    X, y_class, y_reg, test_size=0.2, random_state=42, stratify=y_class)

for leaf in [1, 3, 5]:
    clf = DecisionTreeClassifier(min_samples_leaf=leaf, random_state=42)
    reg = DecisionTreeRegressor(min_samples_leaf=leaf, random_state=42)
    clf.fit(X_train, yc_train)
    reg.fit(X_train, yr_train)
    print('min_samples_leaf:', leaf)
    print('Accuracy train/test:', clf.score(X_train, yc_train),
          clf.score(X_test, yc_test))
    print('MSE train/test:', mean_squared_error(yr_train, reg.predict(X_train)),
          mean_squared_error(yr_test, reg.predict(X_test)))

for model, name in [(clf, 'cay_phan_lop'), (reg, 'cay_hoi_quy')]:
    print(name)
    for feature, importance in zip(features, model.feature_importances_):
        print(feature, round(importance, 3))
    plt.figure(figsize=(15, 8))
    plot_tree(model, feature_names=features, filled=True, fontsize=8)
    plt.tight_layout()
    plt.savefig(name + '.png', dpi=150)
    plt.show()
    plt.close()
