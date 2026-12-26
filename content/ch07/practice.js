COURSE[7].practice = [
  {
    "id": "s8-b1",
    "label": "Sách Ch.8 · Bài 1",
    "title": "Khoảng tin cậy bootstrap cho trung bình",
    "prompt": "Với điểm [58,70,82,95,63,77,88,69,73,85], lấy 2.000 bootstrap bằng Python, tính trung bình, khoảng percentile 95% và vẽ histogram.",
    "steps": [
      "Có n=10 điểm, tổng 760 nên trung bình mẫu bằng 76. Mỗi bootstrap phải rút 10 lần có hoàn lại, giữ nguyên giá trị xuất hiện lặp.",
      "Tính 2.000 trung bình, sắp xếp và lấy phân vị 0,025;0,975. Cố định seed để có thể tái lập hai đầu mút.",
      "Histogram mô tả biến thiên của ước lượng trung bình dưới phép tái lấy mẫu. Khoảng này dành cho trung bình tổng thể theo giả thiết các quan sát đại diện, không phải khoảng chứa 95% điểm cá nhân."
    ],
    "page": 37,
    "code": "# Mỗi dòng mô phỏng một mẫu bootstrap có cùng kích thước mẫu gốc.\nimport numpy as np\nimport matplotlib.pyplot as plt\n\nx = np.array([58,70,82,95,63,77,88,69,73,85])\nrng = np.random.default_rng(8)\nmeans = rng.choice(x,(2000,len(x)),replace=True).mean(axis=1)\nlow, high = np.quantile(means,[.025,.975])\nprint(\"Trung bình\",x.mean(),\"CI 95%\",low,high)\nplt.hist(means,bins=30)\nfor bound in (low,high):\n    plt.axvline(bound,color=\"red\")\nplt.xlabel(\"Trung bình bootstrap\"); plt.ylabel(\"Số lượt\"); plt.show()",
    "output": "Trung bình 76.0 CI 95% 69.3 82.7",
    "hint": "Tạo một túi gồm mười điểm, lấy trung bình rồi ghi đúng một số. Lặp 2.000 lần để thấy trung bình của lớp có thể dịch chuyển bao nhiêu khi thay đổi thành phần mẫu. Hai vạch trên biểu đồ đánh dấu khoảng giữa của các trung bình thu được."
  },
  {
    "id": "s8-b2",
    "label": "Sách Ch.8 · Bài 2",
    "title": "Bỏ phiếu của ba cây một nút",
    "prompt": "x=1…6 có nhãn 0,0,0,1,1,1. Ba bootstrap là (1,1,4,5,5,6), (2,3,3,4,6,6), (1,2,4,4,5,6). Dùng ngưỡng 3,5 và Gini, dự đoán x=4.",
    "steps": [
      "Mẫu 1 có 2 âm, 4 dương. Gini cha=1−(2/6)²−(4/6)²=4/9. Nhánh trái 1,1 toàn 0; nhánh phải 4,5,5,6 toàn 1. Gini sau chia 0, mức giảm 4/9. x=4 sang phải → 1.",
      "Mẫu 2 có 3 âm, 3 dương. Gini cha=1−2(3/6)²=1/2. Trái 2,3,3 toàn 0; phải 4,6,6 toàn 1. Gini sau chia 0, giảm 1/2. Cây 2 dự đoán 1.",
      "Mẫu 3 có 2 âm, 4 dương. Gini cha=4/9. Trái 1,2 toàn 0; phải 4,4,5,6 toàn 1. Gini sau chia 0, giảm 4/9. Cây 3 dự đoán 1.",
      "Cả ba phiếu đều là 1. Gini sau chia đã chạm cận dưới 0 nên ngưỡng cho trước là tối ưu trên mỗi bootstrap."
    ],
    "page": 37,
    "hint": "Đặt ngón tay ở x = 4. Trên từng túi, xem câu hỏi ở gốc đưa nó sang nhánh nào, rồi đọc nhãn của lá đó. Ghi đủ ba phiếu mới quyết định kết quả. Khi kiểm tra độ thuần của lá, mỗi lượt xuất hiện trong túi đều được tính."
  },
  {
    "id": "s8-b3",
    "label": "Sách Ch.8 · Bài 3",
    "title": "So sánh OOB của rừng 500 cây với 5-fold CV",
    "prompt": "Dùng load_digits, fit RandomForestClassifier 500 cây có oob_score, so sánh với accuracy cross-validation năm fold và giải thích.",
    "steps": [
      "Mỗi bootstrap bỏ khoảng 36,8% mẫu khi n lớn. Với từng ảnh chữ số, chỉ các cây chưa học ảnh đó góp phiếu OOB. So với nhãn thật trên toàn tập để có oob_score_.",
      "Ở 5-fold, mỗi mô hình fit lại từ đầu trên khoảng 80% mẫu. Tính trung bình và độ lệch chuẩn của 5 điểm accuracy. Cùng seed và tham số giúp việc đối chiếu có thể lặp lại.",
      "Hai kết quả ước lượng theo hai cơ chế lấy mẫu khác nhau nên có thể gần nhau nhưng không bắt buộc bằng nhau. Mã in điểm OOB thật, từng fold và trung bình."
    ],
    "page": 38,
    "code": "# So hai ước lượng trên cùng dữ liệu với seed được cố định.\nimport numpy as np\nfrom sklearn.datasets import load_digits\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.model_selection import StratifiedKFold, cross_val_score\n\nX,y = load_digits(return_X_y=True)\nforest = RandomForestClassifier(n_estimators=500, oob_score=True, random_state=8, n_jobs=2)\nforest.fit(X,y)\nfolds = StratifiedKFold(5,shuffle=True,random_state=8)\nscores = cross_val_score(forest,X,y,cv=folds)\nprint(\"OOB\",forest.oob_score_,\"5 fold\",scores,\"mean\",scores.mean(),\"SD\",np.std(scores))",
    "output": "OOB 0.9805230940456316 5 fold [0.97222222 0.96388889 0.98328691 0.99164345 0.97214485] mean 0.9766372640049521 SD 0.00971183793164317",
    "hint": "Chọn một ảnh. Khi đánh giá OOB, chỉ lấy dự báo từ các cây chưa học ảnh ấy. Trong kiểm định chéo, giữ cả một phần ảnh ra ngoài rồi học lại rừng. Hai cách tạo dự báo cho ảnh chưa gặp bằng hai quy trình khác nhau."
  },
  {
    "id": "s8-b4",
    "label": "Sách Ch.8 · Bài 4",
    "title": "AdaBoost từ đầu và trường hợp stump hoàn hảo",
    "prompt": "x=1…8, y=(−1,−1,−1,+1,+1,+1,+1,+1). Duyệt ngưỡng và hướng, dùng tối đa T=3 vòng, in α, trọng số và dự đoán.",
    "steps": [
      "Khởi tạo tám trọng số đều 1/8. Duyệt ngưỡng giữa các tọa độ liên tiếp và cả hai hướng. Với ngưỡng 3,5, dự đoán −1 bên trái và +1 bên phải, 8/8 mẫu đều đúng.",
      "Tổng trọng số sai ε=0. Khi ε tiến đến 0, α=½ln((1−ε)/ε) tiến tới +∞. Stump đã hoàn hảo nên trả dự đoán của stump đó và dừng ngay vòng 1. Các vòng 2,3 không có cập nhật hữu hạn cần thực hiện.",
      "Mã cũng xử lý nhánh lỗi trong (0;0,5) bằng cập nhật và chuẩn hóa D. Hình thức này dùng được khi thay dữ liệu bằng một tập chưa tách hoàn hảo."
    ],
    "page": 38,
    "code": "# Sai số có trọng số bằng 0 cho phép dừng ngay tại stump hoàn hảo.\nimport numpy as np\n\nx = np.arange(1,9)\ny = np.array([-1,-1,-1,1,1,1,1,1])\nweights = np.ones(len(x))/len(x)\nscore = np.zeros(len(x))\nvalues = np.unique(x)\nthresholds = (values[:-1]+values[1:])/2\nfor t in range(3):\n    best = None\n    for threshold in thresholds:\n        for direction in [-1,1]:\n            h = direction * np.where(x<=threshold,-1,1)\n            error = weights[h != y].sum()\n            if best is None or error < best[0]:\n                best = error, threshold, direction, h\n    error, threshold, direction, h = best\n    if error == 0:\n        print(t+1,threshold,direction,\"ε=0; α tiến tới +∞; dừng\",weights)\n        score = h\n        break\n    if error >= .5:\n        break\n    alpha = .5*np.log((1-error)/error)\n    weights *= np.exp(-alpha*y*h)\n    weights /= weights.sum()\n    score += alpha*h\n    print(t+1,threshold,alpha,weights)\nprint(\"Dự đoán\",np.where(score>=0,1,-1))",
    "output": "1 3.5 1 ε=0; α tiến tới +∞; dừng [0.125 0.125 0.125 0.125 0.125 0.125 0.125 0.125]\nDự đoán [-1 -1 -1  1  1  1  1  1]",
    "hint": "Ở mỗi vòng, chương trình thử các ngưỡng và hai chiều gán nhãn. Nó cộng trọng số ở các dòng sai để chọn cây. Với nhãn gốc, vòng đầu đã hoàn hảo. Muốn thấy vòng sau đổi câu hỏi, thử đổi nhãn thứ sáu thành −1 rồi chạy lại từ đầu."
  },
  {
    "id": "s8-b5",
    "label": "Sách Ch.8 · Bài 5",
    "title": "Đối chiếu bốn phương pháp ensemble",
    "prompt": "Sinh 1.000 mẫu, 20 đặc trưng, 5 biến thông tin. Chia 80/20, so accuracy và thời gian fit của Bagging, RF, AdaBoost stump và Gradient Boosting với 100 estimators.",
    "steps": [
      "Dùng cùng dữ liệu, phép chia và seed. Đo thời gian huấn luyện bằng đồng hồ đơn điệu. Accuracy test là số mẫu đúng chia 200.",
      "Bagging với cây sâu và RF chủ yếu giảm phương sai. RF còn giảm tương quan nhờ chọn biến. AdaBoost stump tập trung trọng số vào các ca dự đoán sai. Gradient Boosting thêm cây để đi theo âm gradient loss.",
      "So kết quả in ra trên cùng máy. Mô hình có accuracy cao nhất ở phép chia này chưa chắc thắng trên tập khác. Thời gian phụ thuộc phần cứng, số luồng và phiên bản cài đặt."
    ],
    "page": 38,
    "code": "# Dùng chung phép chia và đo thời gian fit riêng cho từng mô hình.\nfrom time import perf_counter\nfrom sklearn.datasets import make_classification\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.ensemble import (BaggingClassifier, RandomForestClassifier,\n                              AdaBoostClassifier, GradientBoostingClassifier)\n\nX,y = make_classification(n_samples=1000,n_features=20,n_informative=5,random_state=5)\nxt,xv,yt,yv = train_test_split(X,y,test_size=.2,stratify=y,random_state=5)\nmodels = {\n    \"Bagging\": BaggingClassifier(estimator=DecisionTreeClassifier(),n_estimators=100,random_state=5),\n    \"RF\": RandomForestClassifier(n_estimators=100,random_state=5),\n    \"Ada\": AdaBoostClassifier(estimator=DecisionTreeClassifier(max_depth=1),n_estimators=100,random_state=5),\n    \"GB\": GradientBoostingClassifier(n_estimators=100,random_state=5)}\nfor name, model in models.items():\n    start = perf_counter()\n    model.fit(xt,yt)\n    elapsed = perf_counter()-start\n    print(name, \"accuracy\", model.score(xv,yv), \"fit (s)\", round(elapsed,3))",
    "output": "Bagging accuracy 0.93 fit (s) 0.433\nRF accuracy 0.94 fit (s) 0.154\nAda accuracy 0.895 fit (s) 0.197\nGB accuracy 0.93 fit (s) 0.29",
    "hint": "Giữ cùng phép chia học và kiểm tra để bốn mô hình dự báo cùng 200 trường hợp. Bagging và rừng học nhiều cây riêng, AdaBoost đổi trọng số qua từng vòng, Gradient Boosting học các mức sửa. Chênh lệch 1 điểm phần trăm ở đây tương ứng hai trường hợp dự báo đúng."
  }
];
