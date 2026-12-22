# Landing page cho Phat Tran

## Mục tiêu

Khách truy cập cần nhận ra tên, vai trò và thế mạnh trong vài giây. Người muốn đánh giá năng lực có thể chọn **View Portfolio** để xem kinh nghiệm và các dự án. Nhà tuyển dụng có thể dùng **Download CV** ngay từ trang chào. **Get in touch** mở ứng dụng email. Các liên kết nghề nghiệp và trang kiến thức nằm ở chân trang.

## Kế hoạch triển khai

| Bước | Quyết định | Tiêu chí kiểm tra |
|---|---|---|
| 1. Cấu trúc | Đặt trang chào tại `index.html`, chuyển phần chi tiết sang `portfolio.html`. Dùng URL tương đối để chạy dưới thư mục GitHub Pages. | Mở / thấy trang chào. Enter, Back và Home điều hướng đúng. Bookmark #projects, #admin/… và ?preview=local đi thẳng đến hồ sơ. |
| 2. Phân cấp | Dùng một tiêu đề lớn, mô tả ngắn và một nút chính. Giữ tiếng Anh thống nhất với portfolio. | Nút chính dễ thấy trên mobile và desktop, có viền focus, vùng bấm cao tối thiểu 44 px. |
| 3. Hình ảnh | Dùng Manrope cục bộ, nền sáng, chữ xanh đen và nút xanh cobalt. Ảnh chân dung ở bên trái, tên và nội dung ở bên phải. | Màn hình hẹp xếp ảnh trên tên, giữ tỷ lệ ảnh và khuôn mặt trong khung. |
| 4. Chuyển động | Nội dung xuất hiện lần lượt. Đường viền xanh sau ảnh dịch chuyển nhẹ theo chuột, ảnh giữ thẳng. | Không có vòng lặp vẽ liên tục. Khi bật giảm chuyển động, trang hiển thị ngay ở trạng thái tĩnh. |
| 5. Tích hợp | Dùng chung trình xem CV và hộp thoại. Máy chủ Admin mở trang chi tiết trực tiếp. | Tải đúng CV chính thức, đóng bằng Escape, quản trị và trang chi tiết vẫn hoạt động. |

## Dữ liệu và vận hành

Tên, chức danh, giới thiệu ngắn, ba số liệu kinh nghiệm, trạng thái nhận việc và liên kết trên trang chào là nội dung tĩnh trong `index.html`. Đồng hồ dùng múi giờ Asia/Ho_Chi_Minh. Mở trang chào không cần kết nối Firebase. Khi nhấn Download CV, trình xem tải bản chính thức từ Firestore. Nếu tắt JavaScript, liên kết dự phòng dùng bản PDF trong thư mục cv. Khi thay CV chính thức, cần cập nhật cả bản dự phòng. Trang chi tiết vẫn sử dụng Firestore và bộ nhớ đệm hiện có.

## Công cụ thiết kế

Đã tích hợp [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/08bf7cb659675b8a5a7957904bc36315f0f798fe/.claude/skills/ui-ux-pro-max) ở `.agents/skills/ui-ux-pro-max` cùng giấy phép MIT. Website không chạy mã Python của skill. Dùng truy vấn sau từ thư mục gốc để xem gợi ý.

```powershell
python .agents/skills/ui-ux-pro-max/scripts/search.py "personal portfolio engineering professional minimalist editorial subtle motion" --design-system -p "QA Lead Portfolio"
```

Chọn một màn hình giới thiệu vì phần kinh nghiệm và dự án đã có trang riêng. Trang chào dùng trực tiếp ảnh chân dung phat-tran.png trong thư mục image.

## Kiểm tra

Chạy `npm start`, sau đó chạy `npm run test:landing`. Kiểm thử sử dụng Firestore công khai cho thao tác đọc CV. Phạm vi gồm bảy kích thước từ 320 đến 1440 px, hai chế độ chuyển động, bàn phím, điều hướng trực tiếp và trường hợp tắt JavaScript. Các bài kiểm thử riêng cho trang chi tiết sử dụng /portfolio.html. Nếu đặt PORTFOLIO_TEST_URL, hãy dùng URL đầy đủ của trang chi tiết.
