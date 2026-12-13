---
title: "Betelgeuse bản này"
icon: "🌌"
order: 60
---

Đây là bản Betelgeuse của vault `Wissen/`: cùng nội dung, cùng số, khác cách mở. Trang này
nói bản này là gì, mở thế nào, và cái gì cố ý **không** có ở đây.

## Là gì

Một folder `.md` phẳng, mở bằng app [Betelgeuse](https://betelgeuse.pro) (local-first,
giấy phép MIT, bản 0.5.2). Tám mục, từ `00 Bắt đầu` tới `07 Nguồn`.

Mỗi mục là một cặp: trang gốc `01 Khóa học.md` và folder `01 Khóa học/`. Folder là kiến
trúc, tên trang là địa chỉ. Cách chia này theo ICM, giống repo `banbe-workspace`.

## Mở trong 5 phút

1. Tải app tại https://betelgeuse.pro.
2. **Settings** → **Workspace**, trỏ vào folder `SoTay-Betelgeuse`.
3. App không cho chọn folder thì chép nội dung vào `~/Betelgeuse` rồi mở workspace đó.
4. **Settings** → **Sync**, nối một repo git riêng nếu muốn đồng bộ.
5. Sửa thử một trang. App tự lưu và tự commit sau khoảng 8 giây.

Xem trên iPhone: https://app.betelgeuse.pro, đăng nhập GitHub, chọn repo. Bản web coi gốc
repo là gốc workspace — repo phải trỏ đúng folder này, không trỏ vào repo cha.

## Quan hệ với vault

| Bản | Vai trò |
|---|---|
| `Wissen/` (Obsidian) | nguồn; `ingest.py` và `board_sync.py` ghi vào đây |
| `SoTay-Betelgeuse/` | bản đọc và tra cứu, viết tay, không bị máy ghi đè |
| `Lecture_…/` | bài nộp gốc, `.tex` và `.pdf` |

Bản này **không** thay bài nộp. Bài nộp là file trong `Lecture_…/NN_Woche…/`. Số liệu
chuẩn là số trong vault. Nếu ba bản lệch nhau, vault thắng.

Bản này cũng **không** được sinh tự động. Sửa ở đây thì chỉ ở đây đổi. Chạy `ingest.py`
không ghi vào đây, và cũng không xoá gì ở đây.

## Cái gì cố ý không có

- **Không có Matrikelnummer.** Các ghi chú `(Quelle)` trong vault là bản sao nguyên văn
  bài nộp và có mã sinh viên. Ở đây chỉ tóm tắt, xem [[Quellen-Notizen]].
- **Không có số điện thoại.** Ảnh chụp poll trong nhóm có số của thành viên; không chép.
- **Không có webhook, token, mật khẩu.**
- **Không có biên bản chưa ẩn danh.** Biên bản chỉ dùng `Person A`–`Person D`, xem
  [[Anonymisierung und Datenschutz]].

## Giới hạn của app

- Không realtime. Hai người sửa một trang thì app giữ hai bản, tên có thêm
  `(conflicted copy)`; người sau tự gộp.
- Không bình luận, không phân quyền từng trang. Ai mở folder là sửa được tất cả.
- Tìm kiếm còn cơ bản; database chưa có công thức.
- Không có canvas trắng. Sơ đồ là sơ đồ chữ.

## Luật khi sửa

Tên file là tiêu đề. Không viết H1 trùng tên trang. Link là `[[Tên trang]]`. Ký tự cấm
trong tên file: `\ / : * ? " < > | # ^ [ ]`. Chi tiết trong `AGENTS.md` ở gốc folder.

Kiểm trước khi giao:

```bash
node tools/check.mjs
```

Script kiểm cây trang, tiêu đề trùng, wikilink hỏng, khối database và tên file.
