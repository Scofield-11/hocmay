import pandas as pd
from math import log2
from pprint import pprint

columns = ['Tuổi', 'Thu nhập', 'Sinh viên', 'Tín dụng', 'Mua']
data = pd.DataFrame([
    ['Trẻ', 'Cao', 'Không', 'Tốt', 'Không'],
    ['Trẻ', 'Cao', 'Không', 'Xuất sắc', 'Không'],
    ['Trung niên', 'Cao', 'Không', 'Tốt', 'Có'],
    ['Già', 'Trung bình', 'Không', 'Tốt', 'Có'],
    ['Già', 'Thấp', 'Có', 'Tốt', 'Có'],
    ['Già', 'Thấp', 'Có', 'Xuất sắc', 'Không'],
    ['Trung niên', 'Thấp', 'Có', 'Xuất sắc', 'Có'],
    ['Trẻ', 'Trung bình', 'Không', 'Tốt', 'Không'],
    ['Trẻ', 'Thấp', 'Có', 'Tốt', 'Có'],
    ['Già', 'Trung bình', 'Có', 'Tốt', 'Có'],
    ['Trẻ', 'Trung bình', 'Có', 'Xuất sắc', 'Có'],
    ['Trung niên', 'Trung bình', 'Không', 'Xuất sắc', 'Có'],
    ['Trung niên', 'Cao', 'Có', 'Tốt', 'Có'],
    ['Già', 'Trung bình', 'Không', 'Xuất sắc', 'Không']
], columns=columns)

def entropy(y):
    p = y.value_counts(normalize=True)
    return -sum(v * log2(v) for v in p)

def gain(data, feature):
    h = entropy(data['Mua'])
    for value, group in data.groupby(feature):
        h -= len(group) / len(data) * entropy(group['Mua'])
    return h

def build_tree(data, features):
    majority = data['Mua'].mode()[0]
    if data['Mua'].nunique() == 1 or not features:
        return majority
    best = max(features, key=lambda f: gain(data, f))
    tree = {'feature': best, 'default': majority, 'branches': {}}
    remaining = [f for f in features if f != best]
    for value, group in data.groupby(best):
        tree['branches'][value] = build_tree(group, remaining)
    return tree

def predict(tree, sample):
    if not isinstance(tree, dict):
        return tree
    value = sample[tree['feature']]
    branch = tree['branches'].get(value, tree['default'])
    return predict(branch, sample)

features = columns[:-1]
for f in features:
    print(f, 'Gain:', round(gain(data, f), 4))
tree = build_tree(data, features)
pprint(tree, sort_dicts=False)

samples = [
    {'Tuổi':'Trẻ', 'Thu nhập':'Cao', 'Sinh viên':'Có', 'Tín dụng':'Tốt'},
    {'Tuổi':'Già', 'Thu nhập':'Thấp', 'Sinh viên':'Có', 'Tín dụng':'Xuất sắc'},
    {'Tuổi':'Trung niên', 'Thu nhập':'Cao', 'Sinh viên':'Không', 'Tín dụng':'Tốt'}
]
for sample in samples:
    print('Dự đoán:', predict(tree, sample))
