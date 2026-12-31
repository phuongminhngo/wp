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

- `thiep/index.html`: danh mục 12 kiểu thiệp (Việt, Pháp, Anh)
- Trang riêng, chỉ có một link dẫn tới từ mục Full planning (`index.html`, `fr.html`, `vi.html`)
- 8 mẫu mới: `phong-bi` (4 màu: `?m=do|nga|olive|hong`), `ho-sen`, `ve-xem-phim`, `vuon-hong`, `rem-hong`, `cam-tu-cau`, `troi-xanh`, `la-bai`. Dùng chung `chung.css`, `core.js`, nội dung ở `data/cap-doi.js`, hình ở `anh/`
- `tiec-vuon.html`: tạm ẩn khỏi danh mục, thêm lại một dòng trong `S` của `thiep/index.html` là hiện
- 4 mẫu trước: `theu-tay`, `cua-do`, `rung-thong`, `chu-lon`. Dùng `assets/`, nội dung ở `data/couples.js`
- Thêm một cặp đôi: thêm một mục vào file nội dung, rồi mở `ho-sen.html?c=ten-muc&l=vi`
- Link riêng cho từng khách: thêm `#to=Tên khách` vào cuối link
- Trả lời tham dự: điền `rsvpEndpoint` (ví dụ địa chỉ Formspree hoặc Google Apps Script). Khi để trống, thiệp báo rõ là câu trả lời chưa được gửi đi
- Hiệu ứng: `fx.js`. Mỗi mẫu chọn sẵn ở dòng `FX.start({on:[...]})`. Thử nhanh bằng `?fx=canh-hoa,gon-nuoc`, tắt hết bằng `?fx=`, ẩn nút Hiệu ứng bằng `&sach`
