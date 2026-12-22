# Kiểm tra CV PDF và kế hoạch nâng cấp CV Studio

**Ngày kiểm tra 18/11/2026.** Phần đầu ghi lại kết quả trước khi nâng cấp. Phần cuối ghi lại bản triển khai, kiểm thử và các điều kiện để phát hành.

## Kết luận

CV PDF hiện tại có nền tảng trình bày phù hợp để ứng tuyển. Bản công khai vẫn mang hồ sơ **Senior Quality Assurance Engineer**, dùng câu “Mentored 5 members” và thiếu phạm vi điều hành đội QA 10 người, hơn 15 sản phẩm/dự án. Lỗi quan trọng nhất nằm ở nội dung phát hành và cách preset chọn bằng chứng. Cỡ chữ và giãn dòng đã có sẵn mức phù hợp để làm bản Quality Assurance Lead 2 trang.

### Kết quả đo và quan sát

| Bản kiểm tra | Thông số | Nhận xét |
|---|---|---|
| CV công khai · revision 1 · renderer 1 | 2 trang A4, Roboto 10 pt, line-height 1,12, lề 13 mm, 654 từ trích xuất trong thân bài. Hai dòng chữ nội dung liên tiếp thường cách nhau khoảng 13,1 pt theo baseline. | Trang 1 dày. Summary và mô tả chức danh lặp ý, kỳ thực tập chiếm bốn bullet, URL chiếm một hàng. Trang 2 tiếp tục danh sách dự án với CRM và Time Keeper, rồi mới đến thành tích. Khóa Udemy mang nhãn ISTQB xuất hiện dưới “Certifications”, dễ bị hiểu sai loại credential. |
| Bản local dùng Senior QA preset · renderer 2 | 2 trang A4, Roboto 10,5 pt, line-height 1,20, lề 16 mm, 509 từ trích xuất trong thân bài. Baseline của dòng xuống trong thân bài khoảng 14,8 pt. Studio báo 484 từ vì đếm trường dữ liệu thay vì toàn bộ văn bản PDF. | Chữ dễ đọc, URL có nhãn ngắn, tên chức danh và ngày trên cùng hàng, thành tích xuất hiện sớm hơn. Trang 1 sử dụng khoảng 98% vùng thân bài và trang 2 khoảng 59% theo vị trí đáy nội dung. Hai dự án đều về AI/tooling đang phát triển. CRM có bằng chứng bảo mật thực tế bị loại. |
| Bản Full từ portfolio local · renderer 2 | 8 trang, 175 trường, 3.232 từ theo Studio. | Các mô tả dự án dài kéo qua nhiều trang. Phù hợp làm kho nội dung nội bộ để chọn lọc và đối chiếu. |

Các bản đo có font nhúng, văn bản trích xuất được, hyperlink và không có ký tự thay thế trong kết quả PyMuPDF. Bản preset vượt kiểm tra khổ A4, vùng chữ an toàn và thứ tự trích xuất của PDF.js. Khả năng trích xuất là tín hiệu kỹ thuật hữu ích khi nộp hồ sơ qua ATS. Kết quả chưa được kiểm chứng trên hệ thống ATS của một nhà tuyển dụng cụ thể.

Cỡ chữ 10–12 pt và lề khoảng 12,7–25,4 mm là mốc tham khảo phổ biến. Hai trang là lựa chọn biên tập cho hồ sơ này vì cần thể hiện cả quản lý đội, API automation, performance và security. [UCLA Career Center](https://career.ucla.edu/resources/resumes-cover-letters/) · [University of Pennsylvania Career Services](https://careerservices.upenn.edu/channels/resume/)

## Rà soát từng chức năng

| Chức năng | Hiện trạng đã kiểm tra | Ưu tiên cải tiến |
|---|---|---|
| **Nguồn dữ liệu, Import CV, Career Facts** | Import PDF/DOCX/Markdown có bước review trước khi lưu profile. CV Studio đọc portfolio và dữ kiện nghề nghiệp, có chức danh chính thức, mốc ngày và bằng chứng có trạng thái xác minh. Refresh giữ wording cũ dưới dạng override và ẩn trường mới cho đến khi chọn. | **P0.** Hiển thị thay đổi trước/sau ở từng trường cùng nguồn. Cho phép nhận có chọn lọc chức danh, quy mô đội, phạm vi sản phẩm và kỹ năng. Gắn cờ trường đã mất nguồn hoặc mốc ngày chưa xác minh. |
| **Content Editor** | Có tìm kiếm, lọc section, chọn field, sửa chữ, khôi phục nguồn và Undo. Khi mở nguồn đầy đủ, 175 field tạo nhiều thao tác. | **P1.** Gom theo công việc, dự án và chứng chỉ. Có bật/tắt theo nhóm, nhảy tới đoạn được chọn trong preview, chỉ báo field quan trọng đang bị loại. |
| **Preset và chọn nội dung** | Preset Senior QA cho PDF 2 trang nhưng ẩn toàn bộ đoạn Experience, giữ hai dự án đầu theo thứ tự nguồn và chỉ lấy ba thành tích đầu. Đoạn Experience có chi tiết ETA, đào tạo, demo, deploy và công cụ AI mới bị ẩn. Trong PDF thử, mục QA Delivery chỉ còn một câu về phạm vi 15+ sản phẩm/dự án. | **P0.** Thêm preset Quality Assurance Lead theo bằng chứng. Chọn có chủ đích vai trò Lead, đóng góp kỹ thuật, thành tích đã rà soát và case thực tế. Cho phép xem những gì bị rút gọn trước khi áp dụng. |
| **Layout và phân trang** | Có font, cỡ chữ, line-height, lề, khoảng cách section/item/bullet, vị trí ngày và thứ tự mục. Renderer 2 giữ thông số người dùng chọn khi vượt giới hạn. Nó hiện trả “Needs shortening” và chỉ hiển thị preview khi vừa số trang. | **P1.** Cho xem cả bản vượt giới hạn, chỉ rõ trang và nhóm gây tràn. Đề xuất chuyển mục hoặc rút nội dung có diff; giữ font và lề theo preset. Bổ sung cảnh báo mật độ, đoạn đầu trang mất ngữ cảnh và khoảng trống lớn để người dùng review. |
| **AI Review, Optimize, Plan và JD** | Có đề xuất theo field, preview/apply/Undo, kiểm tra nguồn, fingerprint và revision. JD có keyword có căn cứ, khoảng thiếu và luyện phỏng vấn. Logic xác thực ngăn một số claim thiếu nguồn. Chất lượng gợi ý của provider thật chưa được chấm trong đợt này. | **P1.** Hợp nhất phần review thành danh sách thay đổi theo tác động. Hiển thị yêu cầu JD, bằng chứng, wording đề xuất và đoạn PDF tương ứng. Chấm thử theo bộ JD QA Lead, Senior QA Automation và QA Performance/Security trước khi thêm tác vụ AI. |
| **Review PDF và khả năng trích xuất** | Bộ kiểm tra xem kích thước A4, trang trắng, biên chữ, cỡ chữ, heading cuối trang và thứ tự nội dung. Bản preset đạt kỹ thuật nhưng vẫn lệch trọng tâm vai trò và mật độ hai trang. | **P1.** Thêm chế độ xem text theo thứ tự đọc, tóm tắt liên kết và cờ nội dung cũ. Phân biệt lỗi kỹ thuật chặn xuất với nhận xét biên tập. |
| **Draft, variant và tải PDF** | Lưu draft thiết bị/cloud, có private variant. Nút chính “Save & download PDF” gọi publish nếu draft khác bản official. Tải draft riêng đã có dưới Review → Private versions và tải preview draft hiện hành. Tên file chính còn cố định “SeniorQA”. | **P0.** Đưa **Download draft PDF** lên cạnh preview, tải được file đạt kiểm tra mà không đổi CV công khai. Tách hành động **Publish official CV**, xác nhận hiệu ứng và dùng tên file theo vai trò/variant. |
| **Official release, history, rollback** | Có đường đi xác thực dữ kiện, upload, kiểm tra SHA-256, activation theo revision và rollback. Snapshot public hiện tại là bản legacy v4, render lại từ dữ liệu khóa, chưa có immutable artifact. Endpoint của bucket cấu hình trả 404 tại thời điểm kiểm tra. | **P0 trước phát hành.** Xác nhận Storage trong Console, cấu hình rules/CORS và thử bằng tài khoản owner. Kiểm tra hash của file trên preview, bản tải Admin và bản tải public. Lỗi ở bất kỳ bước nào phải giữ nguyên bản public trước đó. |

## Kế hoạch triển khai đề xuất

### P0 · Tạo bản Quality Assurance Lead đủ tốt để nộp riêng tư

1. Đối chiếu tên hiển thị, địa điểm, thời lượng kinh nghiệm và ngày bắt đầu vai trò Lead. Giữ riêng ngày bắt đầu làm ở Silicon Stack với ngày đảm nhiệm Lead. Xác nhận cách mô tả benchmark JMeter, phần đóng góp trong security remediation và loại credential.
2. Xây preset **Quality Assurance Lead**. Trang 1 gồm summary khoảng 3 dòng, 5–6 bullet cho vai trò hiện tại và nhóm kỹ năng chính. Mở Experience bằng đội QA 10 người và hơn 15 sản phẩm/dự án. Mỗi bullet tiếp theo làm rõ một đóng góp như điều phối release và ETA, API regression/CI/CD, JMeter/OWASP ZAP, AI framework, hoặc đào tạo.
3. Trang 2 dùng hai case tiêu biểu là **AI-Assisted QA Workflow** và **Automotive CRM**, kèm các kết quả được xác nhận, học vấn và khóa học/chứng chỉ liên quan. Đưa một nhóm kỹ năng từ trang 1 xuống nếu cần cân hai trang. Dùng những bullet ngắn để giữ đủ nội dung Experience từ portfolio.
4. Tách tải draft khỏi publish. Cho người dùng review bản 2 trang riêng tư trước khi quyết định phát hành. Khởi điểm Roboto 10,5–11 pt, line-height 1,20–1,25, lề 16–18 mm. Giao một PDF mẫu và bản so sánh thay đổi.

**Tiêu chí nghiệm thu:** chức danh Lead và quy mô xuất hiện trong phần đầu trang 1, có đủ API automation, performance, security và AI framework kèm bằng chứng. PDF A4 hai trang, không cắt chữ, không mất glyph, thứ tự text đúng, link hoạt động và trang 2 có nội dung đủ giá trị. Tải draft giữ nguyên revision public.

### P1 · Tăng tốc thao tác và làm rõ chất lượng

Làm màn hình đối chiếu nguồn theo từng trường, chỉnh theo nhóm, preview bản vượt giới hạn, và bảng Review với trang/vị trí cần xem. Gắn lý do và nguồn cho đề xuất rút gọn. Thêm plain-text preview và kiểm tra kích thước, liên kết và khoảng cách trang trong hồi quy.

**Tiêu chí nghiệm thu:** thay đổi nguồn không ghi đè override; cập nhật hoặc hoàn tác theo nhóm; preview và PDF xuất cùng nội dung và số trang; thử trên desktop/mobile và tối thiểu một CV dài, Unicode và nhiều link.

### P2 · Tối ưu theo JD và phát hành

Sau khi bản Lead đã ổn định, dùng cùng career facts để thử variant Automation và Performance/Security với JD mẫu. Đo thời gian từ nhập JD đến tải draft, số lần sửa tay và tỷ lệ keyword quan trọng có bằng chứng. Kiểm tra tích hợp Storage trước lần phát hành official mới. Quyết định thay bản public là một bước duyệt riêng.

## Review sau triển khai

Trong **Admin → CV Studio → Layout**, chọn ưu tiên Leadership & delivery, API automation & CI/CD hoặc Performance & security, rồi áp dụng **Use Quality Assurance Lead preset**. Chọn **Download draft PDF** để tải PDF đang xem. **Publish official CV** là một thao tác riêng, yêu cầu xác nhận và kiểm tra dữ kiện nghề nghiệp trước khi ghi.

| Nội dung | Trước nâng cấp | Sau nâng cấp |
|---|---|---|
| Định vị trang 1 | CV công khai dùng chức danh Senior, ghi mentor 5 người. | Lead đội QA 10 người, hơn 15 sản phẩm/dự án. Sáu bullet tách trách nhiệm vận hành và đóng góp trực tiếp. |
| Bố cục | Bản công khai dùng Roboto 10 pt, giãn dòng 1,12, lề 13 mm. | A4 hai trang một cột. Roboto 11 pt, giãn dòng 1,22, lề 17 mm. Tiêu đề, ngày và thông tin liên hệ lướt nhanh. Kỹ năng cốt lõi ở trang 1. |
| Bằng chứng | Preset cũ chọn hai dự án đầu nguồn, nên có thể bỏ CRM. | Bản Lead dùng AI-Assisted QA Workflow và Automotive CRM. Bản Automation và Performance/Security đổi thứ tự đóng góp và chọn case theo trọng tâm. |
| Chỉnh nội dung | Chọn từng trường. Refresh bảo toàn wording nhưng khó thấy nguồn thay đổi. | Có nhóm Experience/Projects/Certifications, lọc Source differences, so sánh trước và sau, khôi phục wording, xem trang PDF tương ứng và Undo. |
| Giới hạn trang | Preview chính từng ẩn khi bản xuất vượt giới hạn. | Xem toàn bộ trang và nội dung đầu tiên vượt giới hạn. Có đề xuất rút nội dung dựa trên field nguồn, preview và chọn áp dụng hoặc giữ bản hiện tại. |
| Review trước khi tải | Kiểm tra PDF kèm thông báo chung. | Xem văn bản trích xuất theo trang. Review báo mật độ, biên chữ, đoạn bị ngắt, font nhỏ và liên kết. Lỗi kỹ thuật chặn xuất. |

### Kiểm chứng và phần còn phụ thuộc

- Bản mẫu Lead được tải qua **Download draft PDF** trong trình duyệt với dữ liệu Firebase mô phỏng. Cả ba trọng tâm xuất đúng hai trang, có font nhúng, 19 vùng liên kết, văn bản tìm kiếm được và thứ tự trích xuất khớp với các trường đã chọn. Tôi xem cả hai trang bản Lead sau khi render.
- Các JD mẫu có lần lượt 7/7, 6/6 và 6/6 kiểm tra nội dung có bằng chứng. Ba bản tải qua preset không cần sửa wording thủ công. Lần chạy riêng cuối mất khoảng 1,2–1,4 giây mỗi bản, gồm thao tác mô phỏng và render trên localhost. Các bài kiểm thử AI/JD dùng provider mô phỏng.
- `npm run test:cv-lead` kiểm tra preset từ portfolio có dữ liệu cũ, cả ba bản tải, revision và lịch sử ghi giữ nguyên, overflow, đề xuất rút gọn, so sánh nguồn, sửa theo nhóm, Undo và mobile.
- Bản mẫu ghi **Company tenure: Aug 2021 - Present**. Ngày bắt đầu chức danh Lead chưa được cung cấp. Tên hiển thị và địa điểm theo dữ liệu của bản thử, cần đối chiếu nếu có thay đổi trước khi phát hành.
- Endpoint Storage đang cấu hình tiếp tục trả 404 khi kiểm tra. Đã kiểm tra upload, hash và rollback bằng môi trường mô phỏng. Cần xác nhận bucket thực tế và thử với quyền owner để phát hành. Bản công khai vẫn dùng revision hiện tại.
