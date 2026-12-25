# Bếp Online Pro: quản lý nhân viên & chấm công web

Cần Node.js 22.13 trở lên. Dữ liệu lưu bằng SQLite có sẵn trong Node, không cần cài database.

## Chạy thử trên máy (dev)
1. `npm install`
2. Copy `.env.example` thành `.env`, đặt `ADMIN_PASSWORD`.
3. `npm run dev`, mở địa chỉ Vite in ra.
   - Trạm chấm công: `http://<ip-máy>:5173/` (điện thoại cùng wifi mở được)
   - Trang quản lý: `http://<ip-máy>:5173/#/admin`

## Chạy thật ở quán
1. `npm run build`
2. `npm start` (cổng mặc định 3000, đổi bằng `PORT`). Server không chạy nếu chưa đặt `ADMIN_PASSWORD` khác `admin123`.
3. Sao lưu định kỳ file `data/bep.sqlite`: đây là toàn bộ dữ liệu nhân viên và bảng công.

## Cách hoạt động
- **Nhân viên** chọn tên ở trạm chấm công, nhập PIN 4–6 số, bấm Check-in / Check-out.
- **Server quyết định mọi thứ**: dùng giờ server (không dùng giờ điện thoại), kiểm tra IP thuộc mạng quán,
  kiểm tra PIN (lưu dạng băm scrypt; sai 5 lần khóa 5 phút), không cho check-in hai lần hay check-out khi chưa vào ca.
- **Lương** = số giờ × lương/giờ lúc check-in ca đó, nên tăng lương không làm thay đổi ca cũ.
- **Quản lý** (đăng nhập bằng mật khẩu, phiên cookie HttpOnly 12 giờ):
  thêm/sửa/cho nghỉ nhân viên, đổi PIN, xem và sửa bảng công (bắt buộc ghi lý do), thêm ca thủ công,
  xem bảng lương theo khoảng ngày, xuất Excel, khai báo IP mạng quán.

## Mạng được phép chấm công
Trình duyệt không đọc được tên wifi, nên server kiểm tra IP của thiết bị:
- Server chạy trên máy ở quán: thiết bị cùng wifi với máy đó được phép (mặc định).
- Server đặt trên internet: đặt `OFFICE_ALLOW_SAME_LAN=false`, `TRUST_PROXY=true`
  (khi đứng sau Nginx/Cloudflare) và khai báo IP public tĩnh của quán ở tab "Mạng chấm công".

## Kiểm thử
`npm test`: kiểm thử phần lưu trữ (PIN, chấm công, chồng ca, tính lương, múi giờ).

## Ghi chú về Supabase
`supabase/migrations` và `src/features/*/api/*.js` là bản thiết kế cũ, hiện chưa dùng.
Nếu chạy file SQL đó, **thu hồi quyền gọi `kiosk_punch_clock` của role `anon`**,
vì RPC đó cho phép chấm công từ bất kỳ đâu, vượt qua kiểm tra wifi.
