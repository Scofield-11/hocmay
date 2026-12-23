import matplotlib.pyplot as plt
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier, plot_tree

hoa = load_iris()
X_train, X_test, y_train, y_test = train_test_split(
    hoa.data, hoa.target, test_size=0.3, stratify=hoa.target, random_state=42
)

for do_sau in [None, 2, 3]:
    cay = DecisionTreeClassifier(criterion="gini", max_depth=do_sau, random_state=42)
    cay.fit(X_train, y_train)
    print("Giới hạn", do_sau, "Độ sâu thật", cay.get_depth(), "Số lá", cay.get_n_leaves())
    print(f"Train={cay.score(X_train, y_train):.4f}  Test={cay.score(X_test, y_test):.4f}")
    if do_sau is None:
        plt.figure(figsize=(13, 7))
        plot_tree(cay, feature_names=hoa.feature_names, class_names=hoa.target_names,
                  filled=True, rounded=True, fontsize=9)
        plt.title("Cây Gini học từ 105 bông hoa")
        plt.tight_layout()
plt.show()
