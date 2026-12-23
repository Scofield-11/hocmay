# Bài tập lập trình Học máy — 5 chương đầu

Bộ code và hướng dẫn dựa trên **Bài tập Học máy v6 (06/2026)**. Phạm vi được đánh số theo file bài tập, không phải tên file slide riêng lẻ. Chương 1 chỉ có câu hỏi trắc nghiệm nên không có bài code. Chương 4 (mạng nơ-ron) được bỏ qua theo yêu cầu trước đó. Chương 6 trở đi không nằm trong phạm vi lần này. Chỉ giải bài lập trình, không làm các bài tính tay hay câu tự luận lý thuyết độc lập.

## Danh mục

| Bài | Code Python | Giải thích Markdown |
|---|---|---|
| 2.25 – Hồi quy | [c2_25.py](Chuong_2/Bai_2_25/c2_25.py) | [c2_25.md](Chuong_2/Bai_2_25/c2_25.md) |
| 3.29 – Tự cài đặt PLA | [c3_29.py](Chuong_3/Bai_3_29/c3_29.py) | [c3_29.md](Chuong_3/Bai_3_29/c3_29.md) |
| 3.30 – Phân lớp bằng Perceptron | [c3_30.py](Chuong_3/Bai_3_30/c3_30.py) | [c3_30.md](Chuong_3/Bai_3_30/c3_30.md) |
| 5.22 – Tự cài đặt ID3 | [c5_22.py](Chuong_5/Bai_5_22/c5_22.py) | [c5_22.md](Chuong_5/Bai_5_22/c5_22.md) |
| 5.23 – CART phân lớp | [c5_23.py](Chuong_5/Bai_5_23/c5_23.py) | [c5_23.md](Chuong_5/Bai_5_23/c5_23.md) |
| 5.24 – CART hồi quy | [c5_24.py](Chuong_5/Bai_5_24/c5_24.py) | [c5_24.md](Chuong_5/Bai_5_24/c5_24.md) |
| 5.25 – Cây trên CSV | [c5_25.py](Chuong_5/Bai_5_25/c5_25.py) | [c5_25.md](Chuong_5/Bai_5_25/c5_25.md) |

Mỗi thư mục bài có file `.py` chạy độc lập, file `.md` cùng tên giải thích đề, công thức, hướng giải, từng khối code, kết quả và câu hỏi vấn đáp. Không có chú thích trong file `.py`. `ket_qua.txt` lưu output chạy thử. Các bài vẽ cây, đồ thị đã có ảnh kèm; bài 5.25 có CSV mô phỏng. Không cần Internet để lấy dữ liệu sau khi cài thư viện.

## Cài đặt và chạy

Giải nén ZIP, mở thư mục `HocMay_5Chuong` trong VS Code hoặc terminal. Cần Python 3 và pip.

```bash
python -m pip install -r requirements.txt
```

Ví dụ chạy bài 2.25:

```bash
cd Chuong_2/Bai_2_25
python c2_25.py
```

Với bài khác, chuyển terminal vào thư mục tương ứng rồi chạy `python tên_file.py`. Nên chạy từ đúng thư mục bài để CSV/ảnh được ghi đúng vị trí. Nếu hệ thống dùng lệnh `python3`, thay `python` bằng `python3`. Các bài có đồ thị sẽ hiện cửa sổ hình trên máy hỗ trợ GUI; đóng hình để chương trình chạy tiếp. Mở `.md` trong VS Code bằng Markdown Preview (Ctrl+Shift+V trên Windows/Linux, Cmd+Shift+V trên macOS) để xem tiêu đề, bảng và ảnh.

## Lưu ý về kết quả

Các bài đã được chạy kiểm tra trong môi trường Python với bộ thư viện có sẵn. Hình được tạo ở chế độ không tương tác (Agg) và lưu ra PNG; `plt.show()` có thể báo không hiển thị được cửa sổ trong môi trường headless, nhưng ảnh vẫn lưu bình thường. Kết quả có thể thay đổi nhẹ theo phiên bản thư viện. Bài 2.25 chọn mô hình theo MSE cross-validation; bài 3.30 chọn theo F1 cross-validation. Không bảo đảm tối ưu toàn cục hoặc đồng thời tối đa mọi độ đo. Bài 2.25 tính cả NSE đúng theo đề và MSE bổ sung. Dữ liệu của bài 3.29, 5.24 và 5.25 là dữ liệu minh họa; 2.25 và 3.30 dùng dữ liệu mẫu có sẵn của scikit-learn. Bài 5.24 giữ nguyên kết quả chạy thử dù cây sâu nhất tình cờ cho test MSE thấp nhất.

Môi trường kiểm tra: Python 3.13.5, NumPy 2.3.5, pandas 2.2.3, scikit-learn 1.8.0, Matplotlib 3.10.8.
