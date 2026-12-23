import matplotlib.pyplot as plt
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier, plot_tree

iris = load_iris()
X_train, X_test, y_train, y_test = train_test_split(
    iris.data, iris.target, test_size=0.3, random_state=42,
    stratify=iris.target)

for depth in [None, 2, 3]:
    model = DecisionTreeClassifier(criterion='gini', max_depth=depth,
                                   random_state=42)
    model.fit(X_train, y_train)
    print('max_depth =', depth,
          '| Train:', round(model.score(X_train, y_train), 3),
          '| Test:', round(model.score(X_test, y_test), 3))
    if depth is None:
        plt.figure(figsize=(15, 8))
        plot_tree(model, feature_names=iris.feature_names,
                  class_names=iris.target_names, filled=True, fontsize=8)
        plt.title('CART - full tree')
        plt.tight_layout()
        plt.savefig("cay_iris.png", dpi=150)
        plt.show()
        plt.close()
