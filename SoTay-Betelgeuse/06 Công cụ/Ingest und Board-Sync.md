---
title: "Ingest und Board-Sync"
icon: "📥"
order: 20
---

Hai script chạy sau khi đồng bộ: `ingest.py` đọc nguồn mới vào vault, `board_sync.py`
ghi hạn chót và trạng thái thẻ. Trang này nói chúng ghi file nào, không đụng file nào,
và làm gì khi một bước lỗi.

## Thứ tự trong phiên

```bash
bash "Wissen/_tools/sync_pull.sh"
python3 Wissen/_tools/ingest.py
python3 Wissen/_tools/board_sync.py
cat "Wissen/00 Start/Neu seit letztem Lauf.md"
```

## `ingest.py`

Đọc ba nguồn: `00_Materialien/`, `Lecture_07-MDA-15_Projektplanung_Data_Analytics/NN_Woche-Portfolioabgabe/`
và file nằm ngay gốc dự án.

Mỗi file nguồn phải rơi vào đúng **một** trạng thái:

| Trạng thái | Nghĩa |
|---|---|
| `notiz` | có ghi chú `(Quelle)` sinh tự động |
| `manuell` | đã được mô tả trong một ghi chú viết tay (khai trong `abdeckung-regeln.json`) |
| `ausgeschlossen` | cố ý bỏ, có ghi lý do trong `abdeckung-regeln.json` |
| `unbekannt` | không thuộc ba loại trên → báo lỗi, lượt chạy kết thúc với mã lỗi |

Ghi **duy nhất** vào:

- `10 Kurs/*(Quelle).md`, `20 Sitzungen/*(Quelle).md`, `30 Gruppe/Quellen/*(Quelle).md`,
  `40 Portfolio/Abgaben/*(Quelle).md`
- `10 Kurs/Abgaben (auto).md`, `90 Anhänge/…`
- `00 Start/Ingest Log.md`, `00 Start/Neu seit letztem Lauf.md`
- `_tools/abdeckung.json`, `_tools/.ingest-state.json`

Không sửa ghi chú viết tay. Chỉ ghi lại file khi nội dung đổi.

Tùy chọn: `--check` chỉ báo cáo, `--force` dựng lại toàn bộ.

Đọc ảnh: `.png`, `.jpg`, `.webp`, `.zip`, `.csv` không được đọc nội dung. Hai ảnh chụp
WhatsApp của Sitzung 05 được khai là `manuell`, vì nội dung của chúng đã nằm trong
[[Sitzung 05]].

## `board_sync.py`

Ghi `00 Start/Board.md`, khối `<!-- AUTO:START -->` … `<!-- AUTO:END -->` trong
`00 Start/Status.md` và `_tools/board.log`.

| Loại thẻ | Quy tắc |
|---|---|
| `#auto` | có `beleg:` thì tự đánh dấu xong và chuyển sang `Done`; mất bằng chứng thì bỏ dấu |
| `#person`, `#team` | **không bao giờ** tự đánh dấu xong; chỉ thêm `· Beleg vorhanden` hoặc `· Beleg fehlt` và `· überfällig (N Tage)` |

Mục trong `_tools/fristen.json` có `"erledigt": "YYYY-MM-DD"` được coi là xong: khối
trạng thái hiện `erledigt TT.MM.JJJJ`, báo cáo Discord bỏ mục đó khỏi danh sách
"Fällig". Không có trường đó thì hạn đã qua vẫn đứng là „überfällig".

Không đổi gì thì không ghi file. Tùy chọn `--check` chỉ kiểm.

## Khi một bước lỗi

`daily.sh` chạy hai script trên. Một bước lỗi thì:

1. thông báo macOS hiện `Kernschritt fehlgeschlagen: <script>`;
2. báo cáo Discord bắt đầu bằng ❌;
3. `daily.sh` trả mã lỗi ≠ 0.

`daily_guard.sh` **không** chạy lại trong cùng ngày sau một lượt lỗi. Lỗi đã được báo
một lần, không tạo bão thông báo.

## Lượt chạy và file log

- `_tools/daily.log` là nguồn sự thật cho câu "hôm nay đã chạy chưa" — `daily_guard.sh`
  đọc chính file này.
- `_tools/board.log` chỉ ghi thay đổi của board và khối hạn chót.
- `00 Start/Ingest Log.md` là bảng người đọc được: thời điểm, hành động, nguồn, đích.

**Stand 07.12.2026.** `Neu seit letztem Lauf.md`: 63 nguồn — 45 có ghi chú, 2 mô tả tay,
9 bỏ có lý do, **7 chưa rõ**. Bảy file chưa rõ đều nằm trong `Lecture_…/Entwurf/`:
ba hình boxplot và bốn file `Sitzung06`/`Sitzung07` (`.tex`, `.pdf`). Cách xử lý: đọc
vào, hoặc khai vào `_tools/abdeckung-regeln.json` kèm lý do.

**Status: zu klären.** Khối cuối trong `daily.log` là `2026-11-28 16:51`, nhưng
`board.log` có thay đổi tới `2026-12-07 16:48`. Chưa rõ lượt ngày 07.12. do
`daily.sh` hay do chạy tay. Muốn biết thì mở lịch sử GitHub Actions, không đoán.
