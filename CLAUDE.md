@AGENTS.md

# Hướng dẫn cho Claude / phiên làm việc sau

- Dùng Next.js App Router theo cấu trúc hiện có; không đổi sang Pages Router hoặc pattern khác nếu chưa yêu cầu.
- Chỉ dùng các dependency và package đã được cài đặt sẵn trong project. Không thêm thư viện mới nếu chưa cần thiết cho task hiện tại.
- Giữ thiết kế và giao diện sát với các file trong design/stitch. Khi sửa UI, ưu tiên khớp với mockup/design hiện có thay vì tạo phong cách mới không tương ứng.
- Không đọc, không in, không lưu trữ, và không lộ nội dung của .env.local, biến môi trường, secret, token, password hoặc dữ liệu nhạy cảm nào khác.
- Không ghi mật khẩu, token, key, hoặc thông tin nhạy cảm vào log, console, comment, commit message, hoặc output của phiên làm việc.
- Khi thay đổi code, luôn kết thúc bằng mô tả cách kiểm tra: nêu rõ bước chạy, URL cần mở, và kết quả mong đợi từ người dùng hoặc build/test.
- Đối với project này, ưu tiên giữ tính chất mock/front-end study app: không tạo giả lập xác thực không cần thiết, không thêm API hoặc lưu trữ nếu không được yêu cầu rõ ràng.
- Dùng các component/client logic theo đúng cách của App Router, ví dụ tránh hook trong Server Component nếu không cần thiết.
- Tệp này là ghi chú để các phiên sau giữ đúng chuẩn làm việc và không đi lệch khỏi hướng dẫn đang có.
