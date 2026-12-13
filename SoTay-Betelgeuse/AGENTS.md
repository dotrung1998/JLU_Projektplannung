# AGENTS.md — sổ tay Betelgeuse của đồ án Projektplanung Data Analytics

Folder này là **bản Betelgeuse** của vault `Wissen/`. Nó không thay vault. Vault vẫn là
nguồn cho các bài nộp; folder này là bản đọc và tra cứu.

## Kiến trúc ICM

Mỗi mục là một cặp: trang gốc `<tên mục>.md` ở cấp ngoài cùng, và folder `<tên mục>/`
chứa các trang con. Folder là kiến trúc; tên trang là địa chỉ.

```
00 Bắt đầu.md        + 00 Bắt đầu/
01 Khóa học.md       + 01 Khóa học/
02 Nhóm.md           + 02 Nhóm/
03 Bài tập.md        + 03 Bài tập/
04 Portfolio.md      + 04 Portfolio/
05 Kế hoạch.md       + 05 Kế hoạch/
06 Công cụ.md        + 06 Công cụ/
07 Nguồn.md          + 07 Nguồn/
```

Không tạo folder con bên trong một mục, trừ folder dòng của một database.

## Luật của Betelgeuse

1. **Tên file là tiêu đề trang.** Không viết H1 trùng tên trang ở đầu nội dung.
2. **Không trùng tiêu đề.** Hai file cùng tên trong hai folder là lỗi.
3. **Link là `[[Tên trang]]`.** Chỉ link tới trang có thật. Không link ra ngoài folder này.
4. **Ký tự cấm trong tên file:** `\ / : * ? " < > | # ^ [ ]`. Dùng `–` thay `:`.
5. Frontmatter mỗi trang: `title`, `icon`, `order`. Trang gốc có `order: 0`.
6. Bảng dạng database: frontmatter `type: database`, khối ```` ```database ```` chứa JSON
   như trong `05 Kế hoạch/Fristen.md`, và một file `.md` cho mỗi dòng trong folder cùng tên.

## Ngôn ngữ và giọng văn

- Tiêu đề trang bằng **tiếng Việt**, giữ thuật ngữ Đức trong ngoặc khi cần
  (`Sitzung 08 – IMRAD`, `Rohdaten`).
- Mỗi trang mở bằng 2–4 câu tiếng Việt: trang này nói gì, đọc khi nào.
- Phần nội dung bằng **tiếng Đức**, vì bài nộp viết bằng tiếng Đức và phải chép thẳng
  được. Không dịch số liệu, bảng, tên riêng, trích dẫn.
- Giọng văn: nhẹ, câu ngắn, từ thông dụng. Câu dài thì tách. Không dùng từ hoa mỹ.
  Mức vẫn là bài của sinh viên master: có số, có nguồn, có giới hạn của kết luận.

## Harte Regeln (giữ nguyên từ AGENTS.md của dự án)

- **Không bịa.** Frist, vai, số đo chỉ ghi khi có nguồn (tài liệu, phiên, số thẻ board).
  Chưa rõ thì ghi `Status: zu klären`.
- **Không có số mà không có nguồn.** Thiếu số thì để chỗ trống, không ước lượng.
- **Tách nhận xét khỏi khuyến nghị.** Khuyến nghị thuộc `Entscheidungen` và
  `Offene Entscheidungen`.
- **Không có dữ liệu truy cập, không có mã sinh viên (Matrikelnummer), không có số điện
  thoại.** Bản Betelgeuse cố ý không chép các ghi chú `(Quelle)` nguyên văn vì chúng chứa
  Matrikelnummer; chỉ tóm tắt và trỏ về file gốc.
- **Ẩn danh:** biên bản chỉ dùng `Person A`–`Person D`, không tên, không dữ liệu cá nhân.
- **`Projektplanung Data Analytics.docx` trong `05_Woche` và `08_Woche` là bản nháp của
  Sebastian Stanzel**, không phải bài của Trung.

## Việc không làm

- Không sửa file trong `Wissen/`, `00_Materialien/`, `Lecture_…/`.
- Không tự đổi số liệu để khớp một bản khác. Lệch thì ghi ra và nêu nguồn.
- Không thêm trang mới ngoài danh sách đã chốt, trừ khi được yêu cầu.

## Kiểm trước khi giao

```bash
node tools/check.mjs
```

Script kiểm cây trang, tiêu đề trùng, wikilink hỏng, khối database và tên file.
Phải in ra `OK: workspace Betelgeuse đọc được.`
