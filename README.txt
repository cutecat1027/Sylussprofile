SYLUS DATABASE V4
Mở index.html bằng Chrome hoặc upload toàn bộ thư mục lên GitHub Pages.

DATA.JS
- GROUPS: mỗi object là một danh mục chính. Sao chép cả object để thêm nhóm; giữ ít nhất một mục trong mỗi nhóm.
- items: sao chép object để thêm mục phụ. name là tên, notes là mảng đoạn văn (mỗi đoạn đặt trong dấu ngoặc kép), kind: list (gạch đầu dòng), basic (thông tin cơ bản), alias (xem trước ảnh khi hover), hoặc text (văn xuôi).
- image: đường dẫn ảnh riêng, ví dụ assets/my-image.webp; để trống nếu không muốn ảnh. video: đường dẫn video hoặc để trống. imageScale: 1 là mặc định; imagePosition: [50,0] là vị trí ảnh theo %.
- iconImage: đường dẫn ảnh symbol, ví dụ assets/my-icon.png; iconScale: 1 mặc định; icon: ký tự dự phòng. Ảnh lỗi sẽ trở về ký tự.
- Đặt ảnh mới vào assets; tên file phải khớp chính xác.
- Other Identity: sao chép mục kind alias, đổi name, subtitle, notes, image/video.
- Dùng dấu phẩy giữa các object và giữa các đoạn văn.

STYLE.CSS
Cuối file có biến --ghost-opacity, --ghost-x, --ghost-y, --glow-red, --glow-cyan, --rail-icon-size.

Bản preview HTML độc lập dùng ảnh nhúng; để sửa dữ liệu và thêm tài nguyên hãy dùng package ZIP.


MOBILE: cuối style.css, chỉnh --mobile-portrait-height, --mobile-image-scale, --mobile-image-x/y, --reading-size, --rail-icon-size.
Ảnh icon-1.png đến icon-5.png chưa được gửi; hãy chép thư mục assets/icons từ website hiện tại.
