const TERMS = {
  "sig": [
    "Sigmoid|σ|hồi quy logistic|logistic regression",
    "Hàm đưa điểm trên trục số về xác suất giữa 0 và 1.",
    "Điểm 0 cho 1 chia 2, tức 50%.",
    5,
    "sigmoid",
    2
  ],
  "odds": [
    "Odds|tỷ lệ cược",
    "So khả năng xảy ra với khả năng không xảy ra.",
    "75 phần có và 25 phần không cho tỷ lệ 3 trên 1.",
    5,
    "sigmoid",
    1
  ],
  "bce": [
    "BCE|binary cross-entropy|log-loss",
    "Âm log tự nhiên của xác suất gán cho kết quả đúng, lấy trung bình nếu có nhiều mẫu.",
    "Đúng với xác suất 0,5 bị phạt khoảng 0,693.",
    5,
    "bce",
    1
  ],
  "svm": [
    "SVM|Support Vector Machine|margin|lề cứng|mặt đỡ|toàn dải",
    "Máy vector hỗ trợ tìm mặt phân lớp có khoảng trống an toàn lớn. Hai mặt đỡ ứng với điểm số −1 và +1.",
    "Biên ở 2 và hai điểm đỡ ở 1 và 3. Mỗi nửa dài 1, toàn dải dài 2.",
    5,
    "hard",
    2
  ],
  "slack": [
    "biến bù|slack|ξ|lề mềm",
    "Phần còn thiếu để điểm đạt lề theo hướng của nhãn.",
    "Nếu yf = −0,2 cần bù 1,2.",
    5,
    "soft",
    2
  ],
  "dual": [
    "đối ngẫu|support vector|điểm đỡ|αᵢ",
    "Trong bài toán đối ngẫu SVM, mỗi mẫu có một hệ số. Điểm đỡ theo quy ước đại số có hệ số dương.",
    "Với các hệ số 2, 0, 2 thì mẫu giữa không đóng góp.",
    5,
    "dual",
    1
  ],
  "kernel": [
    "Kernel|hàm nhân",
    "Hàm tính tích vô hướng trong không gian đặc trưng từ hai đầu vào.",
    "K(2,3) = (2 × 3)² = 36 nếu đặc trưng là bình phương.",
    5,
    "kernel",
    1
  ],
  "sum": [
    "∑|phép cộng dồn|dấu tổng|summation",
    "Đọc từ dưới lên. Với $\\sum_{i=1}^{3} x_i$, bắt đầu ở i = 1, cộng lần lượt giá trị x ở từng vị trí, dừng sau i = 3. Chữ i chỉ vị trí đang đọc.",
    "Ba ngày bán 2, 5, 8 vé. Viết dài là x₁ + x₂ + x₃ = 2 + 5 + 8 = 15. Nếu trước dấu tổng có 1/3 thì chia 15 cho 3, được trung bình 5 vé mỗi ngày.",
    1,
    "vector",
    1
  ],
  "norm": [
    "‖w‖|pháp tuyến|chuẩn Euclid|vector",
    "Vector là danh sách số có thứ tự. Pháp tuyến là vector vuông góc với mặt đang xét. Chuẩn Euclid đo độ dài.",
    "Vector (3,4) dài √(3² + 4²) = 5.",
    1,
    "vector",
    1
  ],
  "log": [
    "log|ln|logarit|log₂",
    "Logarit hỏi số mũ cần dùng để được số đã cho. ln dùng cơ số e xấp xỉ 2,718.",
    "Vì 2³ = 8 nên log₂ 8 = 3.",
    4,
    "entropy",
    1
  ],
  "gd": [
    "gradient|đạo hàm|∇|gradient descent",
    "Đạo hàm đo tốc độ thay đổi tại một điểm. Gradient gom đạo hàm theo từng biến khi giữ các biến còn lại cố định. η điều chỉnh độ dài bước.",
    "Nếu độ dốc bằng 3 và η = 0,1 thì trừ 0,3 khỏi tham số.",
    3,
    "gd",
    2
  ],
  "hoc": [
    "học máy|Machine Learning|kinh nghiệm",
    "Chương trình dùng kinh nghiệm để cải thiện kết quả đo được trên một nhiệm vụ.",
    "Máy học từ thư đã gắn nhãn rồi tìm rác trong thư mới.",
    1,
    "hoc",
    0
  ],
  "class": [
    "phân loại|phân lớp|classification|nhãn|label",
    "Mỗi nhãn là một tên nhóm. Phân loại chọn nhóm cho một đầu vào.",
    "Đậu và trượt là hai nhãn dù viết thành 1 và 0.",
    1,
    "kieu-hoc",
    0
  ],
  "super": [
    "học có giám sát|supervised learning|đặc trưng|feature",
    "Đặc trưng là thông tin đưa vào. Khi có giám sát, mỗi mẫu học còn kèm kết quả cần dự đoán.",
    "Diện tích và số phòng là hai đặc trưng. Giá bán là đích.",
    1,
    "kieu-hoc",
    0
  ],
  "bayes": [
    "Bayes|Naive Bayes|hậu nghiệm|xác suất có điều kiện",
    "Bayes đổi chiều điều kiện. Để tìm tỷ lệ rác trong thư có từ khóa, dùng tỷ lệ có từ khóa trong thư rác và tần suất rác. Naive Bayes giả sử các đặc trưng độc lập khi đã biết lớp.",
    "Có 3 thư rác trong 5 thư chứa từ “mua” thì tỷ lệ rác trong nhóm ấy là 60%.",
    1,
    "bayes",
    3
  ],
  "lap": [
    "Laplace|làm mượt",
    "Cộng số đếm giả để một từ chưa thấy không làm cả tích xác suất thành 0.",
    "Đếm 0 lần, sau khi cộng 1 có tử số 1. Mẫu số cũng tăng theo số loại.",
    1,
    "bayes",
    1
  ],
  "matrix": [
    "ma trận|matrix|chuyển vị|xᵀ",
    "Bảng chữ nhật gồm nhiều hàng và cột. Chuyển vị đổi hàng thành cột và ngược lại.",
    "Một hàng có 3 số thành một cột có 3 số.",
    1,
    "vector",
    3
  ],
  "linear": [
    "hồi quy|linear regression|trọng số|hệ số chặn",
    "Hồi quy dự báo một đại lượng. Trong mô hình tuyến tính mỗi đặc trưng được nhân với một trọng số rồi cộng hệ số chặn.",
    "Ở 2x + 3, trọng số là 2, hệ số chặn là 3.",
    2,
    "tuyen-tinh",
    2
  ],
  "mse": [
    "MSE|Mean Squared Error|bình phương|phần dư",
    "Phần dư bằng giá trị thật trừ dự đoán. Bình phương là nhân số với chính nó. MSE lấy trung bình các bình phương lỗi.",
    "Sai −2 và 0 cho MSE bằng (4 + 0) chia 2 = 2.",
    2,
    "binh-phuong",
    3
  ],
  "over": [
    "quá khớp|overfit|overfitting|thiếu khớp|underfitting",
    "Quá khớp là khớp cả chi tiết không lặp lại ở dữ liệu mới. Thiếu khớp là bỏ lỡ cả quy luật chính.",
    "Lỗi học 1% nhưng lỗi xác thực 25% gợi ý quá khớp.",
    2,
    "khop",
    2
  ],
  "cv": [
    "cross-validation|kiểm định chéo|K-fold|fold|CV",
    "Luân phiên cất một phần để đo và dùng phần còn lại để học.",
    "K = 4 thì mỗi mẫu được dùng để đo một lượt và để học ba lượt.",
    2,
    "validation",
    2
  ],
  "reg": [
    "Ridge|LASSO|regularization|early stopping|phạt",
    "Giới hạn mức khớp bằng cách phạt hệ số lớn hoặc dừng khi xác thực không còn cải thiện.",
    "Hệ số −3 góp 3 vào tổng L1 và 9 vào tổng bình phương L2.",
    2,
    "phat",
    2
  ],
  "batch": [
    "SGD|mini-batch|batch|epoch|Stochastic Gradient Descent",
    "Một epoch là một lượt đi qua tập học. Một lô (batch) gồm các mẫu dùng cho một bước cập nhật. SGD cổ điển sửa sau mỗi mẫu. Mini-batch dùng một nhóm nhỏ.",
    "12 mẫu chia lô 4 cho 3 bước trong một epoch. Nếu sửa từng mẫu thì có 12 bước, nếu gom cả 12 thì có một bước.",
    3,
    "batch",
    2
  ],
  "pla": [
    "PLA|Perceptron",
    "Bộ phân lớp dựa vào dấu của tổng có trọng số. Khi sai, dịch trọng số theo nhãn và đầu vào.",
    "x bằng 2, nhãn âm và bước 1 thì cộng −2 vào w.",
    3,
    "pla",
    2
  ],
  "mlp": [
    "MLP|nơ-ron|ReLU|tầng ẩn",
    "Nơ-ron cộng các tín hiệu có trọng số rồi qua hàm kích hoạt. ReLU giữ phần dương và chặn số âm về 0.",
    "ReLU của −3 bằng 0, của 2 bằng 2.",
    3,
    "mlp",
    2
  ],
  "fw": [
    "lan truyền xuôi|forward propagation|kích hoạt",
    "Lần lượt tính tín hiệu từ dữ liệu đến dự đoán qua từng tầng.",
    "Hàng [2,1] nhân cột [1,3] cho 2 + 3 = 5 trước kích hoạt.",
    3,
    "forward",
    3
  ],
  "bp": [
    "backpropagation|lan truyền ngược|loss|hàm mất mát",
    "Loss là số đo mức sai. Lan truyền ngược tính mức thay đổi loss theo từng tham số.",
    "Với nửa bình phương lỗi, dự báo 3 và đích 5 cho đạo hàm theo dự báo bằng −2.",
    3,
    "backprop",
    3
  ],
  "entropy": [
    "Entropy|bit|nat",
    "Đo mức bất định của nhãn. Dùng log cơ số 2 cho bit và log tự nhiên cho nat.",
    "Hai nhãn ngang nhau cho 1 bit, cũng là khoảng 0,693 nat.",
    4,
    "entropy",
    2
  ],
  "gain": [
    "ID3|Information Gain|gain|độ lợi thông tin",
    "Entropy trước khi chia trừ trung bình entropy các nhánh theo số mẫu.",
    "Từ 1 xuống 0,4 bit nghĩa là giảm 0,6 bit.",
    4,
    "gain",
    3
  ],
  "prune": [
    "cắt tỉa|pruning|nút lá",
    "Nút lá là nơi trả dự đoán. Cắt tỉa thay nhánh ít hữu ích bằng lá đơn giản hơn.",
    "Lá có 7 Có và 2 Không dự đoán Có theo đa số.",
    4,
    "dung-cay",
    2
  ],
  "cart": [
    "CART|Gini",
    "CART chia đôi. Với phân loại, Gini đo xác suất hai lần lấy độc lập tại nút cho hai nhãn khác nhau.",
    "Tỷ lệ 3 và 1 cho Gini bằng 0,375.",
    4,
    "cart",
    3
  ],
  "var": [
    "phương sai|variance",
    "Trung bình bình phương độ lệch khỏi trung bình, theo quy ước chia cho số quan sát trong nút.",
    "1 và 3 có trung bình 2, phương sai bằng 1.",
    4,
    "phuong-sai",
    2
  ],
  "km": [
    "K-means|WCSS|inertia|Lloyd|tâm cụm",
    "Gán vào tâm gần nhất rồi cập nhật trung bình. WCSS cộng bình phương khoảng cách từng điểm tới tâm của nó.",
    "1 và 3 có tâm 2, WCSS là 1 + 1 = 2.",
    6,
    "kmeans",
    2
  ],
  "elbow": [
    "elbow|khởi tạo|K-means++",
    "Khởi tạo là chọn tâm ban đầu. Elbow tìm chỗ thêm tâm không còn giảm WCSS nhiều.",
    "100, 30, 27 gợi ý khuỷu ở K = 2.",
    6,
    "hoi-tu",
    0
  ],
  "db": [
    "DBSCAN|minPts|ε-lân cận|điểm lõi",
    "Điểm lõi có đủ minPts trong bán kính ε, tính cả điểm đang xét.",
    "minPts bằng 3 cần hai hàng xóm khác.",
    6,
    "dbscan",
    2
  ],
  "pca": [
    "PCA|hiệp phương sai|covariance|định tâm",
    "PCA tìm hướng có độ trải lớn. Hiệp phương sai lấy trung bình tích các độ lệch sau khi trừ tâm.",
    "Hai biến có độ lệch cùng dấu ở mọi mẫu thì tích từng cặp không âm.",
    6,
    "pca-co-so",
    2
  ],
  "eig": [
    "trị riêng|vector riêng|eigenvalue|trace",
    "Trên hướng riêng đơn vị của ma trận hiệp phương sai, trị riêng đo phương sai. Trace là tổng đường chéo, cũng bằng tổng trị riêng.",
    "Hai trị riêng bằng 8 và 2 cho tổng 10. Trục đầu giữ 80%.",
    6,
    "pca-pho",
    2
  ],
  "projection": [
    "hình chiếu|tái tạo|eigenface",
    "Chiếu là giữ phần nằm dọc trục đã chọn. Tái tạo đưa các tọa độ được giữ về không gian gốc.",
    "Chiếu (2,1) lên trục ngang qua gốc còn (2,0).",
    6,
    "pca-chieu",
    2
  ],
  "boot": [
    "bootstrap|có hoàn lại",
    "Mỗi lần rút xong trả mẫu lại trước lần rút tiếp.",
    "Từ A,B,C có thể rút A,A,C và bỏ sót B.",
    7,
    "bootstrap",
    2
  ],
  "bag": [
    "Bagging|ensemble|stacking",
    "Bagging kết hợp mô hình từ các túi mẫu. Stacking học thêm cách phối hợp dự đoán.",
    "Ba cây hồi quy cho 2,4,6 thì bagging thường lấy 4.",
    7,
    "ket-hop",
    0
  ],
  "forest": [
    "OOB|out-of-bag|Random Forest",
    "Rừng ngẫu nhiên kết hợp nhiều cây. Với một cây, OOB là những dòng vắng trong túi học của nó.",
    "Khi chấm dòng A, chỉ dùng cây không học trên A.",
    7,
    "rung",
    2
  ],
  "ada": [
    "AdaBoost|weak learner",
    "Mô hình yếu có tiếng nói lớn hơn khi lỗi có trọng số thấp hơn. Lượt sau ưu tiên mẫu bị sai.",
    "Sai 1 trong 4 mẫu ban đầu làm trọng số mẫu đó lên một nửa.",
    7,
    "ada",
    2
  ],
  "boost": [
    "Gradient Boosting|XGBoost|boosting",
    "Thêm từng mô hình để sửa dự báo của tổ hợp hiện tại.",
    "Với mất mát nửa bình phương, thật 8 đoán 5 còn thiếu 3.",
    7,
    "gradient-boost",
    3
  ],
  "split": [
    "hold-out|LOOCV|phân tầng|stratified split",
    "Chia giữ lại dành riêng một tập để đánh giá. Phân tầng giữ gần đúng tỷ lệ lớp. LOOCV lần lượt giữ một mẫu.",
    "100 ảnh có 10 ảnh hiếm, cất 20 ảnh phân tầng thì có khoảng 2 ảnh hiếm.",
    8,
    "chia",
    2
  ],
  "selection": [
    "validation|test|train|rò rỉ",
    "Train dùng khớp tham số, validation dùng chọn cấu hình, test để đánh giá cuối.",
    "Thử 3 giá trị C trên validation rồi chỉ chấm test với C đã chọn.",
    8,
    "chon",
    0
  ],
  "precision": [
    "Precision|TP|FP|báo nhầm",
    "Trong các mẫu máy báo dương, TP là số đúng và FP là số báo nhầm. Precision là phần đúng trong nhóm này.",
    "Báo 24, đúng 18 thì 18 chia 24 được 75%.",
    8,
    "nham-lan",
    3
  ],
  "recall": [
    "Recall|FN|bỏ sót",
    "Trong các mẫu dương thật, phần được phát hiện gọi là recall. FN là số bị bỏ sót.",
    "Có 30 thư rác, bắt được 18, bỏ sót 12. Recall bằng 60%.",
    8,
    "nham-lan",
    3
  ],
  "acc": [
    "Accuracy|TN|Specificity|ma trận nhầm lẫn",
    "TN là số nhận đúng âm. Specificity chia TN cho tổng âm thật. Accuracy chia số đúng cả hai lớp cho toàn bộ.",
    "18 đúng dương và 64 đúng âm trên 100 mẫu cho accuracy 82%.",
    8,
    "nham-lan",
    1
  ],
  "f1": [
    "F1|F1-score|trung bình điều hòa",
    "Điểm kết hợp precision và recall bằng hai lần tích chia cho tổng khi tổng dương.",
    "Với 0,75 và 0,6 được khoảng 0,667.",
    8,
    "f1",
    2
  ],
  "macro": [
    "macro|micro",
    "Macro cho mỗi lớp trọng số bằng nhau. Micro gộp số đếm trước khi chia.",
    "Một lớp đạt 90%, lớp kia 30%, macro là 60%.",
    8,
    "macro",
    2
  ],
  "curve": [
    "đường cong học|learning curves",
    "Đọc điểm học và điểm xác thực theo số mẫu khi giữ quy trình cố định.",
    "Khoảng cách giảm từ 20 xuống 5 điểm phần trăm có thể là dấu hiệu thêm dữ liệu hữu ích.",
    8,
    "duong-hoc",
    2
  ],
  "mean": [
    "Trung bình cộng|arithmetic mean|1/n",
    "Cộng các số rồi chia đều cho số phần tử. Nhân với 1/n cũng là chia tổng cho n.",
    "Ba ngày bán 2, 5, 8 vé. Có 15 vé trải đều trong 3 ngày, tức trung bình 5 vé mỗi ngày.",
    2,
    "binh-phuong",
    1
  ],
  "idx": [
    "Chỉ số dưới|subscript|xᵢ",
    "Chữ nhỏ phía dưới đánh số mẫu hoặc tọa độ. Xem lời định nghĩa để biết đang đếm gì.",
    "Nếu x là dãy giá 8, 11, 5 và đếm từ 1, x₂ là giá thứ hai bằng 11. x² lại là bình phương.",
    1,
    "vector",
    1
  ],
  "mult": [
    "∏|tích liên tiếp",
    "Lặp phép nhân cho các giá trị của chỉ số từ mốc dưới tới mốc trên.",
    "Ba thừa số 0,2 rồi 0,5 rồi 1 cho tích 0,1. Chỉ cần một thừa số bằng 0 thì cả tích bằng 0.",
    1,
    "bayes",
    1
  ],
  "partial": [
    "Đạo hàm riêng|partial derivative|∂",
    "Mức thay đổi tức thời theo một biến khi giữ các biến khác cố định.",
    "Giá wx + b với x = 3. Tăng w thêm 0,01, giữ x và b, giá tăng 0,03. Chia 0,03 cho 0,01 được 3.",
    3,
    "gd",
    1
  ],
  "exp": [
    "Hàm mũ|exponential|exp|eˣ",
    "e gần bằng 2,71828. exp(x) nghĩa là e mũ x, luôn lớn hơn 0 với x hữu hạn.",
    "e⁰ = 1. Mũ âm là lấy nghịch đảo nên e⁻¹ = 1/e ≈ 0,368.",
    5,
    "sigmoid",
    1
  ],
  "abs": [
    "Giá trị tuyệt đối|absolute value",
    "Hai vạch quanh một số cho biết khoảng cách từ số đó tới 0. Với tập hợp, hai vạch thường đếm phần tử. Trong P(A|B), vạch đơn chỉ điều kiện.",
    "|−3| và |3| đều bằng 3. Lỗi lệch hai phía không triệt tiêu khi lấy trị tuyệt đối.",
    2,
    "phat",
    1
  ],
  "root": [
    "Căn bậc hai|square root|√",
    "Số không âm mà khi nhân với chính nó cho số ở trong căn.",
    "√25 = 5 vì 5 × 5 = 25. Dù (−5)² cũng bằng 25, ký hiệu căn chọn kết quả không âm.",
    1,
    "vector",
    1
  ],
  "arg": [
    "arg min|argmin",
    "Chọn đầu vào làm kết quả nhỏ nhất. Riêng min chỉ cho giá trị nhỏ nhất.",
    "Khi thử x = 1, 2, 3 mà lỗi lần lượt 4, 0, 1 thì arg min là 2 còn min là 0.",
    3,
    "gd",
    1
  ],
  "given": [
    "P(A∣B)|xác suất có điều kiện của A khi biết B",
    "Đọc là xác suất của A khi biết B. Trước tiên chỉ giữ các trường hợp thỏa B. Cần P(B) lớn hơn 0 cho công thức chia.",
    "Trong 4 thư chứa từ mua có 3 thư rác. Xác suất rác khi thấy từ mua bằng 3/4.",
    1,
    "bayes",
    1
  ],
  "dot": [
    "Tích vô hướng|dot product",
    "Nhân từng cặp tọa độ tương ứng rồi cộng để được một số.",
    "(2, 3) nhân vô hướng (5, −1) được 2 × 5 + 3 × (−1) = 7.",
    1,
    "vector",
    2
  ],
  "frac": [
    "Mẫu số|denominator|tử số|numerator",
    "Trong a/b, số dưới b là mẫu số, phải khác 0. Khi tính tỷ lệ, b đếm cả nhóm đang xét, a đếm phần cần tìm trong nhóm.",
    "Mở thư mục rác có 24 thư, 18 thư rác thật. Chia 18 cho 24 được 0,75. Nhân 100 để viết 75%.",
    8,
    "nham-lan",
    1
  ],
  "fn": [
    "Hàm số|function|f(x)",
    "Một quy tắc nhận đầu vào và trả đúng một kết quả cho mỗi đầu vào hợp lệ. Dấu ngoặc cho biết đưa gì vào.",
    "Với f(x) = 2x + 1, thay cả chữ x bằng 3 được f(3) = 2 × 3 + 1 = 7.",
    2,
    "tuyen-tinh",
    1
  ],
  "power": [
    "Lũy thừa|số mũ|exponent",
    "Với số mũ nguyên dương k, nhân k thừa số giống nhau. Mũ 0 của một số khác 0 cho 1.",
    "2³ = 2 × 2 × 2 = 8. Vì 2⁻³ là nghịch đảo của 8 nên bằng 1/8.",
    4,
    "entropy",
    1
  ],
  "prob": [
    "Xác suất|probability",
    "Số từ 0 đến 1 biểu diễn khả năng xảy ra một biến cố. Với kết quả đồng khả năng, chia số trường hợp thuận lợi cho tổng số trường hợp.",
    "Rút ngẫu nhiên từ 3 bi đỏ và 1 bi xanh. Xác suất đỏ là 3/4 = 0,75.",
    1,
    "bayes",
    1
  ],
  "rate": [
    "Tốc độ học|learning rate|η",
    "Hệ số điều chỉnh mức dịch chuyển theo gradient. Độ dài bước thực tế còn phụ thuộc độ lớn của gradient.",
    "Với đạo hàm −4 và η = 0,1 ta trừ −0,4, tức tăng tham số lên 0,4.",
    3,
    "gd",
    2
  ],
  "bias": [
    "Bias|độ chệch|độ lệch hệ thống",
    "Trong công thức wx + b, bias là số b được cộng thêm. Khi bàn về sai số qua nhiều tập học, bias còn có nghĩa là độ lệch của dự đoán trung bình so với đích kỳ vọng tại cùng đầu vào.",
    "Với 2x + 3, hệ số chặn là 3. Nếu các máy dự đoán 8, 9, 10 thay cho mức thật 10 thì trung bình là 9, lệch −1. Hai cách dùng từ trả lời hai câu hỏi khác nhau.",
    2,
    "tuyen-tinh",
    1
  ],
  "mae": [
    "MAE|Mean Absolute Error|sai số tuyệt đối trung bình",
    "Lấy độ lớn từng phần dư rồi chia tổng cho số mẫu. Mỗi lỗi đóng góp theo số đơn vị lệch.",
    "Lệch −1 và 3 km cho MAE = (1 + 3)/2 = 2 km. MSE lại là (1 + 9)/2 = 5 km².",
    2,
    "binh-phuong",
    3
  ],
  "rmse": [
    "RMSE|Root Mean Squared Error|căn sai số bình phương trung bình",
    "Lấy căn bậc hai của MSE để quay về đơn vị gốc. Sai số lớn được bình phương trước khi lấy trung bình.",
    "Sai 0 và 4 m. MSE = 8 m² nên RMSE = √8 ≈ 2,83 m. Trung bình độ lớn hai sai số chỉ bằng 2 m.",
    2,
    "binh-phuong",
    1
  ],
  "standard": [
    "Chuẩn hóa đặc trưng|StandardScaler|standardization|độ lệch chuẩn",
    "Độ lệch chuẩn là căn của phương sai. Với cột có độ lệch chuẩn dương, trừ trung bình cột rồi chia cho độ lệch chuẩn để đo mỗi giá trị xa tâm bao nhiêu đơn vị chuẩn.",
    "Với 2 và 6, trung bình là 4, độ lệch chuẩn chia theo N là 2. Hai số mới là −1 và 1. Gặp 8 ở tập kiểm tra, dùng lại 4 và 2 của tập học để được 2.",
    8,
    "chon",
    3
  ],
  "prior": [
    "Tiên nghiệm|prior|xác suất ban đầu",
    "Xác suất của một lớp trước khi dùng dấu hiệu đang xét. Khi dùng Bayes, lấy nó nhân với xác suất dấu hiệu trong lớp đó.",
    "Có 4 thư rác trong 10 thư. Khi chưa đọc tiêu đề, tỷ lệ rác là 4/10. Nếu có 3 thư rác trong 5 thư chứa từ “mua”, tỷ lệ sau khi biết dấu hiệu là 3/5.",
    1,
    "bayes",
    3
  ],
  "indep": [
    "Độc lập có điều kiện|conditional independence",
    "Khi đã cố định thông tin cho trước, biết thêm dấu hiệu thứ nhất không làm đổi xác suất dấu hiệu thứ hai. Naive Bayes giả sử tính chất này cho các đặc trưng khi đã biết lớp.",
    "Trong lớp rác, 1/2 số thư có từ A và 1/4 có từ B. Nếu độc lập trong lớp, tỷ lệ có cả hai là 1/2 × 1/4 = 1/8. Cần kiểm tra riêng trong từng lớp.",
    1,
    "bayes",
    1
  ],
  "size": [
    "Kích thước ma trận|số hàng|số cột|shape",
    "Viết số hàng trước rồi đến số cột. Khi nhân hai ma trận, số cột của bảng trái phải bằng số hàng của bảng phải để ghép từng cặp số.",
    "(2 × 3) nhân (3 × 1) được (2 × 1). Tính mỗi ô bằng ba phép nhân rồi cộng ba tích. Đổi thứ tự hai bảng thì 1 không khớp 2.",
    3,
    "forward",
    1
  ],
  "member": [
    "∈|thuộc tập hợp|phần tử",
    "Dấu ∈ đọc là thuộc. Hai ngoặc nhọn liệt kê những giá trị được phép. Dấu ∉ đọc là không thuộc.",
    "y ∈ {−1, +1} cho phép chọn một trong hai nhãn. Giá trị 0 nằm giữa hai số nhưng không thuộc tập này.",
    3,
    "pla",
    1
  ],
  "arrows": [
    "←|cập nhật|gán giá trị",
    "Tính hết vế phải bằng các giá trị cũ rồi mới ghi kết quả vào tên ở vế trái.",
    "w ← w − 0,2 khi w cũ bằng 5 cho w mới bằng 4,8. Hai chữ w nằm ở hai thời điểm khác nhau.",
    3,
    "gd",
    1
  ],
  "bounds": [
    "≥|≤|bất đẳng thức|dấu lớn hơn hoặc bằng|dấu nhỏ hơn hoặc bằng",
    "x ≥ 3 đọc là x ít nhất bằng 3. x ≤ 3 đọc là x nhiều nhất bằng 3. Nét ngang cho phép đúng bằng mốc.",
    "Với x = 3, điều kiện x ≥ 3 đúng, x > 3 sai. Khi nhân cả hai vế với −1, đổi chiều bất đẳng thức, ta có −x ≤ −3.",
    5,
    "soft",
    1
  ],
  "approx": [
    "≈|xấp xỉ|làm tròn",
    "Hai số gần bằng nhau ở độ chính xác đang dùng. Nên giữ đủ chữ số trong các bước giữa và làm tròn ở kết quả cuối.",
    "1/3 ≈ 0,33. Cộng ba lần 0,33 được 0,99 trong khi ba lần 1/3 bằng đúng 1.",
    4,
    "entropy",
    3
  ],
  "sign": [
    "Hàm dấu|sign|sgn",
    "Tách số âm và số dương. Trong phân lớp hai nhãn, điểm bằng 0 cần một quy ước để quyết định khi hòa.",
    "Điểm −2 cho lớp −1, điểm 3 cho lớp +1. Nếu đề dùng f ≥ 0 cho lớp +1 thì điểm 0 được xếp vào lớp +1.",
    3,
    "pla",
    1
  ],
  "bigO": [
    "Độ phức tạp|O(N)|Big O",
    "Mô tả giới hạn tốc độ tăng lượng công việc khi số đầu vào lớn dần. Nếu mỗi dòng mất cùng số phép tính, đọc hết N dòng tốn công tỷ lệ với N.",
    "2N + 3 lần tính cho N = 10 và 100 lần lượt là 23 và 203. Khi N lớn, phần cố định 3 ít ảnh hưởng. Đây là chi phí O(N).",
    3,
    "batch",
    3
  ],
  "convex": [
    "Hàm lồi|tính lồi|convex",
    "Chọn hai điểm trên đồ thị rồi nối thẳng. Nếu đồ thị giữa chúng luôn nằm bên dưới hoặc trùng với đoạn nối thì hàm lồi. Khi hàm một biến có đạo hàm, ta có thể kiểm tra xem độ dốc có bao giờ giảm khi đi sang phải không.",
    "Với f(x) = x², hai đầu −1 và 1 đều cho 1. Ở giữa, f(0) = 0 thấp hơn dây. Để chứng minh lồi phải kiểm tra được mọi cặp, chẳng hạn qua đạo hàm bậc hai bằng 2.",
    5,
    "bce",
    1
  ],
  "hessian": [
    "Hessian|ma trận đạo hàm bậc hai|bán xác định dương",
    "Hessian ghi tốc độ đổi của từng thành phần gradient khi thay đổi từng tham số. Bán xác định dương nghĩa là độ cong theo mọi hướng đều không âm.",
    "Với f(a,b) = a², đi dọc a có độ cong 2, dọc b bằng 0. Hessian có đường chéo 2, 0 và hai ô còn lại bằng 0. Hàm lồi nhưng phẳng theo b.",
    5,
    "bce",
    1
  ],
  "like": [
    "Hợp lý cực đại|maximum likelihood|MLE|likelihood|Bernoulli",
    "Giữ dữ liệu đã quan sát rồi thay tham số để xem mô hình nào gán xác suất lớn hơn cho những kết quả đó. Biến Bernoulli có hai kết quả 1 và 0 với xác suất p và 1−p.",
    "Quan sát hai nhãn 1, 0 độc lập khi biết đầu vào. Dự báo xác suất lớp 1 lần lượt 0,8 và 0,3 cho tích 0,8 × (1−0,3) = 0,56.",
    5,
    "bce",
    3
  ],
  "hinge": [
    "Hinge loss|mất mát bản lề",
    "Đo phần thiếu so với mức 1 khi nhân nhãn ±1 với điểm dự đoán f. Viết max(0, 1−yf) nghĩa là lấy số lớn hơn giữa 0 và 1−yf.",
    "yf = 0,4 có dấu đúng nhưng vẫn bị phạt 0,6. yf = 1,3 đã vượt lề nên chỉ bị phạt 0.",
    5,
    "soft",
    2
  ],
  "kkt": [
    "Điều kiện bù trừ|KKT|complementary slackness",
    "Trong SVM, một ràng buộc đã thỏa dư ở nghiệm tối ưu có hệ số đối ngẫu bằng 0. Đây là một phần của bộ điều kiện tối ưu KKT.",
    "Nếu yf = 1,3 và ξ = 0 thì α × (1,3−1+0) = 0, nên α = 0. Nếu yf = 1 thì tích với 0 chưa cho ta biết α.",
    5,
    "dual",
    1
  ],
  "map": [
    "Ánh xạ đặc trưng|φ|phi|feature map",
    "Quy tắc biến đầu vào thành một bộ số để so sánh trong không gian mới. Kernel cho phép tính tích vô hướng của hai bộ ấy thông qua đầu vào ban đầu.",
    "Cho φ(x) = (x, x²). Với x = 2 và z = 3, hai bộ là (2,4) và (3,9). Tích vô hướng bằng 6 + 36 = 42.",
    5,
    "kernel",
    3
  ],
  "rbf": [
    "RBF|Radial Basis Function|kernel Gaussian|γ",
    "Một cách đo mức giống nhau bằng exp(−γ‖x−z‖²), với γ dương. Hai điểm càng xa thì số này càng nhỏ. Tăng γ khiến mức giống nhau giảm nhanh hơn theo khoảng cách.",
    "Hai điểm trùng nhau cho exp(0) = 1. Cách nhau 1 với γ = 1 cho exp(−1) ≈ 0,368.",
    5,
    "kernel",
    2
  ],
  "medoid": [
    "K-medoids|medoid",
    "Đại diện của cụm phải là một quan sát thật, thường chọn điểm có tổng khoảng cách đến các điểm cùng cụm nhỏ nhất.",
    "Với 0, 2 và 10 trên thước, tổng khoảng cách ở ba vị trí lần lượt bằng 12, 10 và 18. Chọn 2. Trung bình 4 lại không phải quan sát có sẵn.",
    6,
    "kmeans",
    3
  ],
  "em": [
    "EM|Expectation Maximization|phân bố Gaussian",
    "Mô hình hỗn hợp Gaussian mô tả dữ liệu bằng nhiều đám điểm dạng chuông. EM luân phiên ước lượng mức mỗi mẫu thuộc từng nhóm rồi cập nhật tham số nhóm theo các mức đó.",
    "Một mẫu có thể góp 0,7 vào nhóm A và 0,3 vào nhóm B. K-means gán hẳn về một nhóm, tương ứng 1 và 0. Hai cách cập nhật vì thế có thể cho tâm khác nhau.",
    6,
    "hoi-tu",
    1
  ],
  "dist": [
    "Khoảng cách Euclid|Euclidean distance|Manhattan",
    "Euclid đo đường thẳng bằng căn tổng bình phương chênh lệch từng tọa độ. Manhattan cộng độ lớn từng chênh lệch như đi dọc phố vuông góc.",
    "Từ (0,0) tới (3,4), đường thẳng dài √25 = 5, đường đi dọc hai trục dài 3 + 4 = 7.",
    1,
    "vector",
    2
  ],
  "unit": [
    "Vector đơn vị|unit vector|trực giao",
    "Vector đơn vị dài đúng 1. Hai hướng trực giao khi tích vô hướng bằng 0. Hai điều kiện này giúp ta đọc độ dài hình chiếu trên từng trục.",
    "(3,4) dài 5. Chia cả hai thành phần cho 5 được u = (0,6; 0,8). Bình phương độ dài là 0,36 + 0,64 = 1.",
    6,
    "pca-pho",
    1
  ]
};
