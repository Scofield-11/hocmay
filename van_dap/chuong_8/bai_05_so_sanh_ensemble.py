from time import perf_counter
from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import BaggingClassifier, RandomForestClassifier
from sklearn.ensemble import AdaBoostClassifier, GradientBoostingClassifier

X, y = make_classification(n_samples=1000, n_features=20, n_informative=5,
                           n_redundant=0, random_state=42)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, stratify=y, random_state=42
)

cay = DecisionTreeClassifier()
cay_nong = DecisionTreeClassifier(max_depth=1)
cac_may = {
    "Bagging": BaggingClassifier(estimator=cay, n_estimators=100, random_state=42),
    "Random Forest": RandomForestClassifier(n_estimators=100, random_state=42),
    "AdaBoost": AdaBoostClassifier(estimator=cay_nong, n_estimators=100, random_state=42),
    "Gradient Boosting": GradientBoostingClassifier(n_estimators=100, random_state=42)
}

for ten, may in cac_may.items():
    bat_dau = perf_counter()
    may.fit(X_train, y_train)
    so_giay = perf_counter() - bat_dau
    dung = may.score(X_test, y_test)
    print(f"{ten}  Accuracy={dung:.3f}  Thời gian học={so_giay:.3f} giây")
