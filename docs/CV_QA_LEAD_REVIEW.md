# Kiểm tra CV Quality Assurance Lead và CV Studio

## Kết luận

Bản PDF tải từ mẫu Leadership & delivery phù hợp để gửi ứng tuyển QA Lead chung. CV dùng tên Phat Tran và địa chỉ Binh Thanh theo hồ sơ công khai. Aug 2021 là thời điểm vào Silicon Stack. Chưa có tháng bổ nhiệm Lead nên CV ghi rõ thời gian tại công ty. Các khóa ISTQB trên Udemy được ghi là khóa học. Các số liệu dự án do chủ hồ sơ cung cấp, chưa được kiểm toán độc lập.

## Kết quả

| Hạng mục | Kết quả và giới hạn |
|---|---|
| PDF và Word | Hai trang A4 mỗi bản. Đã xem hình từng trang, đọc lại đủ 58 trường theo thứ tự trong PDF gốc và PDF do Microsoft Word xuất. Mỗi bản có 5 liên kết riêng biệt. |
| Đọc bằng máy | Bố cục một cột, văn bản có thể chọn, thông tin liên hệ ở thân trang đầu. Chưa thử trên hệ thống ATS của nhà tuyển dụng. |
| Mẫu Lead | Sửa lỗi documentationation, tách phần điều hành nhóm khỏi công việc kỹ thuật, bổ sung dự án Kraft Heinz và kết quả kiểm thử CRM. |
| Chọn mẫu | Thử Leadership & delivery, API automation và Performance & security. Cả ba xuất được hai trang trên bộ dữ liệu kiểm thử. Kiểm tra lại nội dung tùy chỉnh khi chuyển mẫu vì hệ thống ưu tiên giữ câu người dùng đã sửa. |
| Xem trước và tải | Dùng bản sao nội dung công khai từ Firestore và bản CV đang phát hành trong Admin local. Lưu nháp và tải PDF trong phiên thử nghiệm. Không ghi vào tài khoản thật. |
| Giới hạn trang | Khi chuyển sang một trang và nội dung bị tràn, hệ thống vẫn cho xem trước và chặn xuất. Đề xuất rút gọn cần được duyệt, không bảo đảm tự động vừa mọi hồ sơ. |
| Chỉnh sửa | Kiểm tra so sánh nguồn, giữ lại chỉnh sửa thủ công, Undo, thao tác nhóm, bản riêng, giao diện mobile và khôi phục khi thiếu quyền. |
| Tùy biến theo JD | Kiểm tra luồng đề xuất, từ khóa, hủy, áp dụng và hoàn tác với dữ liệu thử. Chưa đánh giá chất lượng phản hồi từ nhà cung cấp AI thật hoặc mức độ phù hợp với JD cụ thể. |
| Phát hành | Kiểm tra với Firebase mô phỏng. Chưa triển khai mã lên hosting hoặc thay đổi CV chính thức trên Firebase. |

## Cách tạo lại trên máy

Trong Admin, mở CV Studio, chọn Format, chọn Leadership & delivery rồi bấm Use Quality Assurance Lead preset. Đối chiếu Text Preview với bản PDF trước khi phát hành. Các thay đổi từ bản nháp cá nhân, dữ liệu nghề nghiệp riêng và mã chưa triển khai có thể khiến kết quả khác bản kiểm thử.
