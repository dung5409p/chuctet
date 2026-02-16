# Happy New Year 🎉

Trang chúc mừng năm mới được làm bằng HTML, CSS và JavaScript. Có màn hình mở phong bì lì xì, pháo hoa, chữ gradient và dòng chữ chạy từ trái sang phải.

## Tính năng

- **Phong bì lì xì**: Màn hình đầu hiện phong bì đỏ, click để mở và vào trang chúc mừng.
- **Chữ nền "HAPPY NEW YEAR 2026"**: Chữ lớn, gradient màu từng từ (vàng/cam, hồng/xanh, xanh/hồng).
- **Nền trời sao**: Nhiều chấm sao nhỏ, có hiệu ứng lấp lánh.
- **Pháo hoa**: Pháo hoa tự bắn trên nền; **click vào màn hình** để bắn thêm (click càng nhiều, pháo càng nhiều).
- **Dòng chữ chạy**: Các dòng chúc (tiếng Việt, tiếng Anh) chạy từ mép trái sang phải, có khoảng cách giữa các dòng.

## Công nghệ

- HTML5
- CSS3 (animation, gradient, layout)
- JavaScript (Canvas pháo hoa, random sao, xử lý click)

## Cấu trúc project

```
happy_new_year/
├── index.html   # Trang chính, cấu trúc HTML
├── style.css    # Giao diện, animation, layout
├── script.js    # Logic: sao, pháo hoa, vị trí dòng chữ, click
└── README.md    # File này
```

## Tùy chỉnh nhanh

| Muốn đổi | File | Gợi ý |
|----------|------|--------|
| Năm, lời chúc chính | `index.html` | Sửa các thẻ `.word`, `.line`, subtitle |
| Màu chữ "HAPPY NEW YEAR" | `style.css` | Tìm `.word.happy`, `.word.new`, … đổi `linear-gradient` |
| Vị trí vùng chữ chạy | `style.css` | Tìm `.stage` → chỉnh `top`, `height` |
| Tần suất pháo mặc định | `script.js` | Tìm `defaultFireworkInterval` (đơn vị: ms) |
| Khoảng cách dòng chữ (chiều ngang) | `script.js` | Tìm `horizontalGap` (đơn vị: giây) |

---

Chúc bạn năm mới vui vẻ! 🎊
