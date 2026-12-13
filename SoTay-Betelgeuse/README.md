# Sổ tay Projektplanung Data Analytics · bản Betelgeuse

Một folder. Mở bằng Betelgeuse. Đọc và sửa được trên máy, không cần server.

Đây là bản dễ đọc của vault `Wissen/` trong repo `JLU_Projektplannung`. Nội dung giống
nhau; bản này chia lại theo kiến trúc ICM để mở là thấy đường đi, thay vì một danh sách
80 file.

Betelgeuse là ứng dụng ghi chú local first, giấy phép MIT. Workspace của nó là một folder
file `.md` và một repo git. Bản này theo cách dựng của `banbe-workspace`.

## Ai dùng folder này

- Trung, người làm bài. Đọc trước, sửa sau.
- Nếu cần chép câu vào bài nộp, chép từ đây được: phần nội dung giữ nguyên tiếng Đức.
- Vault `Wissen/` vẫn là nguồn cho bài nộp. Folder này không thay nó.

## Mở trong 5 phút

1. Tải Betelgeuse tại https://betelgeuse.pro cho macOS, Windows, Linux hoặc Android.
2. Vào **Settings**, rồi **Workspace**, trỏ vào folder này.
   Nếu bản app không cho chọn folder, chép nội dung folder này vào `~/Betelgeuse`
   rồi mở workspace đó.
3. Đọc `START-HERE.md`.
4. Vào **Settings**, rồi **Sync**, nối một repo git riêng nếu muốn đồng bộ.
5. Sửa thử một trang. App tự lưu và tự commit sau khoảng 8 giây.

Bản web cho iPhone: https://app.betelgeuse.pro, đăng nhập GitHub, chọn repo có gốc là
folder này. Chỉ dùng repo **riêng tư**: nội dung có tên nhóm và số liệu nội bộ.

## Trong folder có gì

Tám mục, mỗi mục là một cặp: trang gốc `<Tên mục>.md` ở cấp ngoài, các trang con trong
folder cùng tên. Đây là kiến trúc ICM: folder là kiến trúc, tên trang là địa chỉ.

| Mục | Nội dung | Cho việc gì |
|---|---|---|
| `00 Bắt đầu` | đường vào, bản theo dõi tiếng Việt, trạng thái | đọc đầu tiên |
| `01 Khóa học` | mười buổi, seminar plan, ba board mới | hiểu buổi nào dạy gì |
| `02 Nhóm` | Gruppe 11, vai A–D, cách đo, biên bản, số liệu thô, κ | viết Methods, Results |
| `03 Bài tập` | tám tờ, bảng theo dõi dạng database | biết còn thiếu gì |
| `04 Portfolio` | yêu cầu, trang của Trung, phụ lục, quy ước `.tex` | chuẩn bị bài cuối |
| `05 Kế hoạch` | hạn chót, board, kế hoạch, rủi ro, quyết định | tra "khi nào", "vì sao" |
| `06 Công cụ` | đồng bộ, ingest, tageslauf, dashboard, lernserver | khi có lỗi |
| `07 Nguồn` | nguồn nào cho trang nào, ẩn danh | kiểm chứng số |

Ngoài ra: `MAP.md` là bản đồ folder, `AGENTS.md` là luật viết, `tools/check.mjs` là script
kiểm.

## Ngôn ngữ

Tiêu đề trang và phần mở đầu bằng tiếng Việt. Nội dung chính bằng tiếng Đức, vì bài nộp
viết bằng tiếng Đức và phải chép thẳng được. Số liệu, bảng, trích dẫn giữ nguyên.

## Khác gì bản Obsidian

| Mục | Vault `Wissen/` (Obsidian) | Bản này (Betelgeuse) |
|---|---|---|
| Cấu trúc | folder theo loại ghi chú | tám mục, mỗi mục một trang gốc |
| Điều hướng | link và graph | link và cây trang |
| Bảng công việc | Kanban plugin | database, board và lịch có sẵn |
| Số trang | 80 | khoảng 100 |
| Ảnh và canvas | có | không có |
| Nguồn bài nộp | **có** | không, chỉ tóm tắt |

## Giới hạn

- Không realtime. Hai người sửa cùng một trang thì app giữ hai bản, tên có thêm
  `(conflicted copy)`. Người sau tự gộp.
- Không bình luận, không phân quyền từng trang.
- Không có canvas. Sơ đồ là bảng và danh sách.
- Không chép các ghi chú `(Quelle)` nguyên văn: chúng chứa Matrikelnummer. Chỉ tóm tắt và
  trỏ về file gốc.
- Tìm kiếm cơ bản. Muốn tìm trong toàn bộ bài nộp thì dùng `lernserver.html`.

## Kiểm trước khi giao

```bash
node tools/check.mjs
```

Phải in ra `OK: workspace Betelgeuse đọc được.`
