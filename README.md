# Lật Từ

Ứng dụng học từ Anh–Việt với 67 bộ thẻ, sổ tay cá nhân, ôn tập ngắt quãng, Quiz và bảng xếp hạng.

![Giao diện](outputs/Giao-dien.png)

## Chạy ứng dụng

Mở trực tiếp [Lat-Tu.html](outputs/Lat-Tu.html) sau khi tải repo. Dữ liệu cá nhân lưu trên trình duyệt. Để dùng bảng điểm chung trên mạng nội bộ tin cậy, chạy Node.js 20 trở lên bằng lệnh sau.

~~~sh
node outputs/lop-hoc.cjs --lan
~~~

Phòng học chỉ giữ điểm trong phiên và không xác thực người chơi. Xem [hướng dẫn và nguồn dữ liệu](outputs/Huong-dan.txt) cùng [sổ tay webinar](outputs/So-tay-demo.html).

## Phát triển

Chạy tại thư mục gốc với Python 3.10+, Node.js và Chrome. Bộ từ đã được đóng gói trong work/decks.json. Không cần tải lại từ điển. Dữ liệu từ vựng đã điều chỉnh được chia sẻ theo CC BY-SA 4.0.

~~~sh
npm ci --prefix work
python -X utf8 work/v2.py
node work/test.cjs
node work/e2e.cjs
node work/links.cjs
~~~

Bản dựng cập nhật HTML và prompt trong outputs. Tệp ZIP và ảnh chụp là bản lưu của lần phát hành.
