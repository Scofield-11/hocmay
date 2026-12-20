COURSE[5].quiz = [
  {
    "id": "6.1",
    "label": "BT 6.1",
    "topic": "sigmoid",
    "prompt": "Miền giá trị chính xác của sigmoid với z hữu hạn?",
    "options": [
      {
        "text": "[0,+∞)",
        "why": "Công thức sigmoid cho mẫu số lớn hơn 1 với mọi z hữu hạn. Do đó đầu ra luôn nhỏ hơn 1 và không thể nhận mọi giá trị không âm."
      },
      {
        "text": "(−1,1)",
        "why": "Sigmoid không nhận giá trị âm."
      },
      {
        "text": "(0,1)",
        "why": "e mũ −z dương, nên mẫu số lớn hơn 1 và hữu hạn."
      },
      {
        "text": "[0,1]",
        "why": "Hai đầu mút chỉ đạt theo giới hạn."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 25
  },
  {
    "id": "6.2",
    "label": "BT 6.2",
    "topic": "bce",
    "prompt": "Loss thường dùng cho logistic regression?",
    "options": [
      {
        "text": "MSE",
        "why": "Có thể tính nhưng không là negative log-likelihood Bernoulli."
      },
      {
        "text": "Binary cross-entropy",
        "why": "Lấy âm log xác suất mô hình gán cho nhãn quan sát."
      },
      {
        "text": "Hinge loss",
        "why": "Hinge loss phạt vi phạm lề trong SVM. Logistic nhị phân xuất phát từ likelihood Bernoulli và dùng binary cross-entropy."
      },
      {
        "text": "MAE",
        "why": "Lỗi tuyệt đối không cho mục tiêu hợp lý Bernoulli."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 25
  },
  {
    "id": "6.3",
    "label": "BT 6.3",
    "topic": "bce",
    "prompt": "Cross-entropy của logistic regression tuyến tính có đặc điểm nào?",
    "options": [
      {
        "text": "Luôn có nghiệm dạng đóng",
        "why": "Đặt gradient bằng 0 tạo phương trình có sigmoid của tham số. Nhìn chung cần thuật toán lặp để tìm nghiệm tối ưu."
      },
      {
        "text": "Lồi theo tham số",
        "why": "Hessian có dạng XᵀDX với D không âm nên bán xác định dương."
      },
      {
        "text": "Không phân biệt với MSE",
        "why": "Log-loss và bình phương sai số có đạo hàm khác nhau."
      },
      {
        "text": "Chỉ dùng đa lớp",
        "why": "BCE áp dụng cho nhị phân."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 25
  },
  {
    "id": "6.4",
    "label": "BT 6.4",
    "topic": "bce",
    "prompt": "Với đặc trưng hữu hạn cố định, khi ŷ≈1 và y=1 thì đóng góp (ŷ−y)xᵢⱼ ra sao?",
    "options": [
      {
        "text": "Âm lớn",
        "why": "Sai khác xác suất gần 0."
      },
      {
        "text": "Dương lớn",
        "why": "Vì ŷ−1 tiến đến 0, nhân với một đặc trưng hữu hạn cố định vẫn cho số tiến đến 0. Đặc trưng âm có thể đổi dấu tích nhưng không đổi giới hạn."
      },
      {
        "text": "Gần 0",
        "why": "Ví dụ ŷ=0,999 và x=2 cho −0,002 trước khi chia N."
      },
      {
        "text": "Bằng 1",
        "why": "Đúng nhãn không làm gradient bằng một đơn vị."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 25
  },
  {
    "id": "6.5",
    "label": "BT 6.5",
    "topic": "bce",
    "prompt": "Mục tiêu của maximum likelihood trong logistic regression?",
    "options": [
      {
        "text": "Cực tiểu khoảng cách hình học",
        "why": "Đây không phải mục tiêu xác suất."
      },
      {
        "text": "Cực đại xác suất quan sát được nhãn của dữ liệu huấn luyện",
        "why": "Tối đa tích pᵢ^yᵢ(1−pᵢ)^(1−yᵢ), tương đương tối thiểu BCE."
      },
      {
        "text": "Cực đại margin",
        "why": "Đây là nguyên lý SVM."
      },
      {
        "text": "Cực tiểu số tham số",
        "why": "MLE điều chỉnh giá trị tham số chứ không đếm chúng."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 25
  },
  {
    "id": "6.6",
    "label": "BT 6.6",
    "topic": "hard",
    "prompt": "Theo quy ước đo toàn bộ khoảng giữa hai siêu phẳng đỡ chuẩn hóa, margin bằng gì?",
    "options": [
      {
        "text": "‖w‖",
        "why": "Độ rộng tỉ lệ nghịch với chuẩn."
      },
      {
        "text": "1/‖w‖",
        "why": "Đây là khoảng từ mặt quyết định đến một phía."
      },
      {
        "text": "2/‖w‖",
        "why": "Hai mặt wᵀx+b=±1 cách nhau (1−(−1))/‖w‖."
      },
      {
        "text": "‖w‖²",
        "why": "Đại lượng này xuất hiện trong mục tiêu cực tiểu."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 25,
    "note": "Sách chọn C theo bề rộng toàn dải. Khoảng cách một phía trong slide bằng một nửa giá trị này."
  },
  {
    "id": "6.7",
    "label": "BT 6.7",
    "topic": "dual",
    "prompt": "Trong nghiệm đối ngẫu, support vectors là các điểm nào?",
    "options": [
      {
        "text": "Nằm sai phía mặt quyết định",
        "why": "Nhiều support vector được phân đúng."
      },
      {
        "text": "Nằm đúng trên siêu phẳng quyết định",
        "why": "Ở lề cứng chúng nằm trên hai mặt đỡ."
      },
      {
        "text": "Có hệ số αᵢ>0",
        "why": "Chúng có đóng góp vào tổng tạo bộ quyết định."
      },
      {
        "text": "Có khoảng cách hình học nhỏ hơn 1",
        "why": "Đơn vị khoảng cách phụ thuộc ‖w‖."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 26
  },
  {
    "id": "6.8",
    "label": "BT 6.8",
    "topic": "soft",
    "prompt": "Tăng C trong SVM lề mềm thường có tác động gì?",
    "options": [
      {
        "text": "Lề rộng hơn và chấp nhận nhiều vi phạm",
        "why": "Đây là xu hướng khi giảm C."
      },
      {
        "text": "Hạn chế vi phạm, có thể làm lề hẹp hơn",
        "why": "C tăng chi phí của mỗi đơn vị slack trong mục tiêu."
      },
      {
        "text": "Luôn tăng số support vectors",
        "why": "Số support vectors còn phụ thuộc dữ liệu."
      },
      {
        "text": "Bỏ qua dữ liệu nhiễu",
        "why": "Mức phạt lớn làm mô hình nhạy hơn với điểm vi phạm."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 26
  },
  {
    "id": "6.9",
    "label": "BT 6.9",
    "topic": "dual",
    "prompt": "Bài toán đối ngẫu SVM có bao nhiêu biến α?",
    "options": [
      {
        "text": "Bằng số chiều d",
        "why": "Đó là số thành phần vector w."
      },
      {
        "text": "Bằng số mẫu huấn luyện N",
        "why": "Mỗi ràng buộc mẫu có một nhân tử đối ngẫu."
      },
      {
        "text": "Luôn bằng 2",
        "why": "Phân lớp nhị phân không giới hạn số biến α."
      },
      {
        "text": "Bằng số support vectors",
        "why": "Chỉ sau tối ưu mới biết α nào khác 0."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 26
  },
  {
    "id": "6.10",
    "label": "BT 6.10",
    "topic": "kernel",
    "prompt": "Kernel trick bắt buộc phải tính tường minh từng tọa độ của ánh xạ đặc trưng. Đúng hay sai?",
    "options": [
      {
        "text": "Đúng",
        "why": "Có thể biểu diễn khái niệm φ nhưng không cần tạo vector đó."
      },
      {
        "text": "Sai",
        "why": "Hàm K(x,z) trả trực tiếp tích vô hướng trong không gian đặc trưng."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 26
  },
  {
    "id": "6.11",
    "label": "BT 6.11",
    "topic": "sigmoid",
    "prompt": "Hàm sigmoid dùng để làm gì trong logistic regression?",
    "options": [
      {
        "text": "Biến đầu vào thành một số thực bất kỳ",
        "why": "Điểm tuyến tính z có thể là số thực tùy ý. Sigmoid nén nó vào khoảng (0,1) để biểu diễn xác suất."
      },
      {
        "text": "Biến điểm tuyến tính z thành xác suất trong (0,1)",
        "why": "Ánh xạ đơn điệu giúp ngưỡng hóa xác suất để quyết định."
      },
      {
        "text": "Tạo đường thẳng phân lớp",
        "why": "Mặt phân cách xuất phát từ wᵀx+b và ngưỡng."
      },
      {
        "text": "Tính khoảng cách tới biên",
        "why": "Cần chia điểm tuyến tính cho chuẩn w để có khoảng cách."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 26
  },
  {
    "id": "6.12",
    "label": "BT 6.12",
    "topic": "bce",
    "prompt": "Binary cross-entropy của một mẫu có nhãn y và xác suất p là gì?",
    "options": [
      {
        "text": "−[y log p + (1−y)log(1−p)]",
        "why": "Nếu y=1 chỉ còn −log p; nếu y=0 chỉ còn −log(1−p)."
      },
      {
        "text": "(y−p)²",
        "why": "Đây là squared error."
      },
      {
        "text": "Trị tuyệt đối của y−p",
        "why": "Đây là absolute error."
      },
      {
        "text": "max(0,1−yp)",
        "why": "Có dạng hinge và dùng quy ước nhãn khác."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 26
  },
  {
    "id": "6.13",
    "label": "BT 6.13",
    "topic": "bce",
    "prompt": "Với x hữu hạn cố định, khi nào đóng góp gradient của mẫu gần bằng 0?",
    "options": [
      {
        "text": "Phân loại sai hoàn toàn",
        "why": "Dự đoán sai tự tin làm độ lớn p−y gần 1."
      },
      {
        "text": "Rất xa đường biên",
        "why": "Có thể xa ở phía sai."
      },
      {
        "text": "Dự đoán xác suất rất gần nhãn thật",
        "why": "Thừa số p−y trong (p−y)x gần 0."
      },
      {
        "text": "Learning rate bằng 0",
        "why": "Thay đổi bước cập nhật nhưng không thay đổi đạo hàm."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 26
  },
  {
    "id": "6.14",
    "label": "BT 6.14",
    "topic": "bce",
    "prompt": "Nếu đặc trưng j bằng 0 trên mọi mẫu và không có regularization, gradient theo wⱼ ra sao?",
    "options": [
      {
        "text": "Gradient bằng 0, wⱼ không đổi khi dùng GD",
        "why": "Mọi tích (pᵢ−yᵢ)xᵢⱼ đều bằng 0."
      },
      {
        "text": "Gradient vô cùng",
        "why": "Mỗi số hạng bằng 0 và hữu hạn."
      },
      {
        "text": "Tự thêm bias",
        "why": "Gradient bằng 0 không thay đổi kiến trúc."
      },
      {
        "text": "Sigmoid trả về 0",
        "why": "Các đặc trưng khác và bias vẫn ảnh hưởng z."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 27
  },
  {
    "id": "6.15",
    "label": "BT 6.15",
    "topic": "bce",
    "prompt": "Vì sao ít dùng MSE cho logistic regression?",
    "options": [
      {
        "text": "Vì MSE luôn dương",
        "why": "MSE có thể bằng 0 và tính không âm không phải trở ngại."
      },
      {
        "text": "MSE hợp với sigmoid có thể không lồi theo tham số",
        "why": "MSE của σ(wᵀx) làm mất tính lồi thuận lợi của BCE tuyến tính."
      },
      {
        "text": "MSE không khả vi",
        "why": "Hàm bình phương khả vi."
      },
      {
        "text": "MSE chỉ dùng được cho hồi quy tuyến tính",
        "why": "MSE dùng được với nhiều mô hình."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 27
  },
  {
    "id": "6.16",
    "label": "BT 6.16",
    "topic": "hard",
    "prompt": "Tối thiểu ½‖w‖² trong hard-margin SVM nhằm mục đích gì?",
    "options": [
      {
        "text": "Giảm số support vectors",
        "why": "Mục tiêu không đếm số điểm đỡ."
      },
      {
        "text": "Tăng bias",
        "why": "b không nằm trong phần chuẩn này."
      },
      {
        "text": "Cực đại bề rộng lề",
        "why": "Khi chuẩn hóa yi f(xi)≥1, độ rộng là 2/‖w‖."
      },
      {
        "text": "Đảm bảo mọi mẫu đúng chỉ nhờ mục tiêu",
        "why": "Chính các ràng buộc bảo đảm điều đó."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 27
  },
  {
    "id": "6.17",
    "label": "BT 6.17",
    "topic": "dual",
    "prompt": "Nhóm điểm nào có αᵢ=0 theo điều kiện bù trừ?",
    "options": [
      {
        "text": "Support vectors đang có đóng góp",
        "why": "Được định nghĩa bởi α dương."
      },
      {
        "text": "Điểm trong dải lề",
        "why": "Vi phạm lề ở nghiệm chuẩn thường có α=C."
      },
      {
        "text": "Điểm bị phân sai",
        "why": "Có slack dương, chịu phạt."
      },
      {
        "text": "Điểm phân đúng nằm hẳn ngoài dải lề",
        "why": "Ràng buộc dư nghiêm ngặt nên tích bù trừ buộc α=0."
      }
    ],
    "key": "D",
    "accept": "D",
    "page": 27
  },
  {
    "id": "6.18",
    "label": "BT 6.18",
    "topic": "soft",
    "prompt": "Vai trò của C trong lề mềm?",
    "options": [
      {
        "text": "Quyết định số chiều đặc trưng",
        "why": "Số chiều do biểu diễn/kernel."
      },
      {
        "text": "Đánh đổi độ rộng lề và mức phạt vi phạm",
        "why": "C nhân tổng ξᵢ trong hàm mục tiêu."
      },
      {
        "text": "Tốc độ học",
        "why": "C là tham số regularization chứ không phải η."
      },
      {
        "text": "Ngưỡng quyết định lớp",
        "why": "Dự đoán theo dấu hàm quyết định."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 27
  },
  {
    "id": "6.19",
    "label": "BT 6.19",
    "topic": "soft",
    "prompt": "Điểm phân sai nghiêm ngặt có slack tối thiểu thế nào?",
    "options": [
      {
        "text": "ξᵢ=0",
        "why": "Khi đó đạt lề đúng phía."
      },
      {
        "text": "0<ξᵢ<1",
        "why": "Ở trong lề nhưng vẫn đúng phía."
      },
      {
        "text": "ξᵢ>1",
        "why": "Vì yᵢf(xᵢ)<0 nên ξᵢ≥1−yᵢf(xᵢ)>1."
      },
      {
        "text": "ξᵢ<0",
        "why": "Vi phạm điều kiện ξ không âm."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 27
  },
  {
    "id": "6.20",
    "label": "BT 6.20",
    "topic": "kernel",
    "prompt": "Kernel trick trong SVM cho phép làm gì?",
    "options": [
      {
        "text": "Giảm số mẫu train",
        "why": "Ma trận kernel vẫn so các mẫu."
      },
      {
        "text": "Tính trực tiếp trong không gian đầu vào mà bỏ vai trò ánh xạ đặc trưng",
        "why": "Phép tính trên x,z đại diện tích vô hướng trong không gian đặc trưng."
      },
      {
        "text": "Ngầm sử dụng không gian đặc trưng mà không cần tính tường minh ánh xạ",
        "why": "Thay φ(x)ᵀφ(z) bằng K(x,z) trong công thức đối ngẫu."
      },
      {
        "text": "Loại bỏ các điểm nhiễu",
        "why": "Kernel không tự nhận diện hay xóa nhiễu."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 27
  }
];
