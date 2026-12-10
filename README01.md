# Việc học của tôi

Dự án này là một giao diện mock front-end để quản lý danh sách việc học. Nó đang chạy trên Next.js App Router và không có cơ sở dữ liệu, không có đăng nhập thật, cũng không lưu dữ liệu bền vững.

## Mục tiêu

- Hiển thị màn hình login mẫu
- Hiển thị dashboard công việc học tập
- Cho phép thêm tên mới, sửa tên, đổi trạng thái hoàn thành, xóa có xác nhận và lọc công việc(Tất cả/Chưa xong/Đã xong). Tên sau trim phải dài 1–120 ký tự; báo lỗi sát ô nhập khi chỉ nhập dấu cách
- Dữ liệu đang lưu tạm trong React state của client, không phải database

## Lưu ý quan trọng

- Chưa có database
- Chưa có đăng nhập thật
- Dữ liệu hiện tại là tạm thời và chỉ tồn tại trong bộ nhớ khi app đang chạy
- Không sử dụng API backend hoặc localStorage cho dữ liệu chính

## Cài đặt

Trong VS Code chọn Terminal → New Terminal → Vào thư mục dự án viec-hoc, chạy một trong các lệnh sau:

### Cài đặt với npm nếu không có package-lock.json

```bash
npm install
```

### Hoặc nếu có file package-lock.json rồi thì chạy lệnh bên dưới

```bash
npm ci
```

## Chạy dự án ở môi trường phát triển

```bash
npm run dev
```

## URL cần mở

Sau khi server khởi động, mở trong trình duyệt vào màn hình đăng nhập tài khoản:

```text
http://localhost:3000 hoặc http://localhost:3000/login
```

Nếu muốn vào màn hình dashboard danh sách công việc trực tiếp:

```text
http://localhost:3000/tasks
```

## Kiểm tra nhanh

- Truy cập http://localhost:3000
- Nếu app đang ở login mock, bạn có thể tiếp tục vào màn hình việc học
- Truy cập http://localhost:3000/tasks để kiểm tra các chức năng thêm / sửa / xóa / lọc task

## Ghi chú

Dự án này là front-end mock cho mục đích học tập và demo, không phải ứng dụng sản phẩm hoàn chỉnh với xác thực và dữ liệu thật.
