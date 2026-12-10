# Báo cáo bài thực hành CI/CD

> Điền thông tin và số liệu sau khi tự chạy/thực hiện trên tài khoản của bạn. Không dùng số liệu hoặc ảnh chụp mẫu thay cho kết quả thật.

## Thông tin

- Họ tên: `[điền]`
- MSSV: `[điền]`
- Repo GitHub: `[điền URL]`
- Website production trên Vercel: `[điền URL]`

## Phần 1 — Ứng dụng và kiểm thử

- Unit tests: 10
- UI/integration tests: 4
- E2E tests: 2
- Kết quả `npm test`: `[điền sau khi chạy]`
- Kết quả `npm run test:e2e`: `[điền sau khi chạy]`
- Ảnh chụp đặt trong `docs/images/`: `[thêm ảnh thật]`

## Phần 2 — GitHub Actions

- Workflow: `.github/workflows/ci.yml`
- Ảnh workflow xanh: `[thêm ảnh thật]`
- PR cố ý làm CI đỏ và dòng lỗi test: `[thêm link/ảnh thật]`

## Phần 3 — Bảo vệ nhánh và pull request

- Quy tắc bảo vệ `main` / status checks đã bật: `[ghi cấu hình thực tế]`
- Kết quả thử push trực tiếp lên `main`: `[ghi kết quả thực tế]`
- Các PR đã merge (yêu cầu tối thiểu 3):
  1. `[link PR]`
  2. `[link PR]`
  3. `[link PR]`
- Ảnh cấu hình/nút merge bị khóa: `[thêm ảnh thật]`

## Phần 4 — Vercel

- Bản preview: `[điền URL thật]`
- Bản production: `[điền URL thật]`
- Thời gian từ lúc merge đến production cập nhật: `[đo và ghi kết quả thật]`

## Mở rộng A — Firebase Crashlytics

- Firebase project, Crashlytics và cấu hình triển khai: `[ghi nếu đã thực hiện]`
- Kết quả lỗi thử và thời gian xuất hiện trong dashboard: `[ghi số liệu/ảnh thật]`
- Kết quả lỗi dữ liệu localStorage hỏng: `[ghi phiên bản, thông tin issue và ảnh thật]`
- PR sửa lỗi kèm test hồi quy: `[link PR]`
- Vì sao test ban đầu không phát hiện lỗi dữ liệu hỏng? `[trả lời]`
- Thông tin nào xác nhận bản sửa có hiệu lực? `[trả lời bằng dữ liệu Crashlytics thật]`

## Mở rộng B — Firebase Analytics

- Số người tham gia thực tế: `[điền]`
- Số sự kiện nhận được: `[điền]`
- Bảng số liệu thật / ảnh DebugView: `[thêm ảnh]`
- Ba nhận xét có số liệu và đề xuất:
  1. `[nhận xét]` → `[đề xuất]`
  2. `[nhận xét]` → `[đề xuất]`
  3. `[nhận xét]` → `[đề xuất]`

## Hướng dẫn chạy và kiểm tra

1. Cài Node.js 24 và chạy `npm ci`.
2. Chạy `npm test`, `npm run lint`, `npm run build`, và `npm run test:e2e`.
3. Chạy `npm run dev`, mở `http://localhost:3000`, thêm/hoàn thành/xóa công việc và thử ba bộ lọc.
4. Tải lại trang; danh sách vẫn còn trong trình duyệt ở `localStorage` với khóa `todos`.
5. Để hoàn tất các phần CI/CD trên dịch vụ thật, đẩy repo lên GitHub, bật yêu cầu PR cùng hai status checks (`unit-and-build`, `e2e`) cho nhánh `main`, kết nối repo với Vercel, rồi bổ sung link/ảnh/số liệu tự thu thập vào báo cáo này.

Firebase Crashlytics và Analytics là phần mở rộng cần Firebase project/quyền truy cập và cấu hình riêng; báo cáo chỉ điền sau khi kết nối project thật.
