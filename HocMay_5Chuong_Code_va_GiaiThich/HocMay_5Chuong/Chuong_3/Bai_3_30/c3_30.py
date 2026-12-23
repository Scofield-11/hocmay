from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split, GridSearchCV
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import make_pipeline
from sklearn.linear_model import Perceptron
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score

X, y = load_breast_cancer(return_X_y=True)
y = 1 - y
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y)

model = make_pipeline(StandardScaler(), Perceptron(max_iter=1000, random_state=42))
params = [
    {'perceptron__penalty': [None]},
    {'perceptron__penalty': ['l2'], 'perceptron__alpha': [0.0001, 0.001, 0.01]}
]
search = GridSearchCV(model, params, cv=5, scoring='f1')
search.fit(X_train, y_train)
y_pred = search.predict(X_test)

print('Tham số tốt nhất:', search.best_params_)
print('CV F1:', search.best_score_)
print('Accuracy:', accuracy_score(y_test, y_pred))
print('Precision:', precision_score(y_test, y_pred, zero_division=0))
print('Recall:', recall_score(y_test, y_pred, zero_division=0))
print('F1:', f1_score(y_test, y_pred, zero_division=0))
