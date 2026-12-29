# chez nous, wedding planner

Website wedding planner theo nhận diện "chez nous".

- `index.html`: landing page tiếng Anh, bản mặc định (bản đồ 3D chạy ngay trên trang), danh sách đám cưới, trang từng đám cưới với gallery
- `ban-do.html`: bản đồ 3D ngày cưới, 13 điểm dừng
- `anh/`: ảnh lớn, `nho/`: ảnh nhỏ (đã được cô dâu chú rể đồng ý chia sẻ)
- `logo/`, `font/`: logo và phông chữ
- `vi.html`: trang tiếng Việt; `ban-do-en.html`: bản đồ tiếng Anh; `en.html` chỉ chuyển về `index.html`
- `fr.html`, `ban-do-fr.html`: bản tiếng Pháp

## Thêm một đám cưới vào bản đồ 3D

Trong `ban-do.html` (và bản `-en`, `-fr`), tìm dòng "Thêm đám cưới mới" rồi khai báo bằng `W.push({...})`: tên, ngày, mã ảnh `ma`, và các điểm dừng `sp`. Ảnh đặt tên `anh/<ma>-00-1.jpg` và `nho/<ma>-00-1.jpg`. Khi có từ hai đám cưới, mục đổi đám cưới tự hiện ở góc trên bên trái bản đồ.

## Thiệp cưới online (`thiep/`)

- `thiep/index.html`: trang giới thiệu bốn kiểu thiệp (Việt, Pháp, Anh)
- `theu-tay.html`, `cua-do.html`, `rung-thong.html`, `chu-lon.html`: bốn thiệp mẫu
- `data/couples.js`: toàn bộ nội dung của từng cặp đôi. Thêm một mục mới, rồi mở `cua-do.html?c=ten-muc&l=vi`
- Link riêng cho từng khách: thêm `#to=Tên khách` vào cuối link
- Trả lời tham dự: điền `rsvpEndpoint` (ví dụ địa chỉ Formspree hoặc Google Apps Script). Khi để trống, thiệp báo rõ là câu trả lời chưa được gửi đi
