# chez nous, wedding planner

Website wedding planner theo nhận diện "chez nous".

- `index.html`: landing page (bản đồ 3D chạy ngay trên trang), danh sách đám cưới, trang từng đám cưới với gallery
- `ban-do.html`: bản đồ 3D ngày cưới, 13 điểm dừng
- `anh/`: ảnh lớn, `nho/`: ảnh nhỏ (đã được cô dâu chú rể đồng ý chia sẻ)
- `logo/`, `font/`: logo và phông chữ
- `en.html`, `ban-do-en.html`: bản tiếng Anh
- `fr.html`, `ban-do-fr.html`: bản tiếng Pháp

## Thêm một đám cưới vào bản đồ 3D

Trong `ban-do.html` (và bản `-en`, `-fr`), tìm dòng "Thêm đám cưới mới" rồi khai báo bằng `W.push({...})`: tên, ngày, mã ảnh `ma`, và các điểm dừng `sp`. Ảnh đặt tên `anh/<ma>-00-1.jpg` và `nho/<ma>-00-1.jpg`. Khi có từ hai đám cưới, mục đổi đám cưới tự hiện ở góc trên bên trái bản đồ.
