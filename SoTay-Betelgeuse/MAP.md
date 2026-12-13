# MAP — bản đồ folder này

Một trang cho biết chỗ nào là chỗ nào. Cây trang, nguồn, và chỗ nào là nguồn sự thật.

## Cây trang

```
00 Bắt đầu.md
00 Bắt đầu/        Bắt đầu ở đây · Theo dõi dự án (VI) · Trạng thái
01 Khóa học.md
01 Khóa học/       Modulrahmen · Seminarplan · Sitzung 01…10 ·
                   Sitzung 02–03 – Zusammenfassung (DE) ·
                   Board Sitzung 07/08/09 (Nguồn)
02 Nhóm.md
02 Nhóm/           Gruppe 11 · Personen · Rollenvote 15-11 ·
                   Rollenvote 4.2 (06-12) · Messplan · Messung 22-11 · Rohdaten ·
                   Aufnahme Auto Tianshu · Manuelles Protokoll 22-11 ·
                   Protokollvergleich 22-11 · Inter-Rater-Reliabilität ·
                   Bewertung – Schablone A/B (Trung) · Bewertung – Begründungen (C) ·
                   Bewertung – Schablonen (Dominik) · Checkliste vor der Bewertung ·
                   Sebastians Aufbereitung 4.1 (29-11) · Offene Punkte
03 Bài tập.md
03 Bài tập/        Bảng bài tập (database) · Übungszettel 1.1…4.2 ·
                   Abgaben-Übersicht (auto) · Bảng bài tập/ (8 dòng)
04 Portfolio.md
04 Portfolio/      Portfolio-Vorgaben · Portfolio Trung · Anhang-Checkliste ·
                   Bachelorarbeit – Kurzvorstellung (DE) · Schreibregeln für .tex-Abgaben
05 Kế hoạch.md
05 Kế hoạch/       Fristen (database) · Fristen/ (13 dòng) · Board · Projektplan ·
                   Risiken · Offene Entscheidungen · Entscheidungen
06 Công cụ.md
06 Công cụ/        Sync vor der Sitzung · Ingest und Board-Sync · Automation ·
                   Dashboard (VI) · Lernserver · Betelgeuse bản này
07 Nguồn.md
07 Nguồn/          Bảng nguồn · Quellen-Notizen · Anonymisierung und Datenschutz
```

Mỗi folder có trang cha cùng tên ở cấp trên. Đó là luật của Betelgeuse và cũng là luật
của ICM: folder là kiến trúc.

## Chỗ nào là nguồn sự thật

| Việc | Trang | Gốc trong repo |
|---|---|---|
| Hạn chót | [[Fristen]] | `Wissen/_tools/fristen.json`, Board der Sitzung 9 |
| Việc từng người | [[Trạng thái]] | `Wissen/00 Start/Status.md` |
| Số liệu nhóm | [[Rohdaten]] | Conceptboard-Zeile 11, `Wissen/30 Gruppe/Rohdaten.md` |
| Quy tắc đo | [[Messplan]] | Messplan-Messvorgaben (Quelle) |
| Bài nộp | [[Bảng bài tập]] | `Lecture_…/NN_Woche…/` |
| Quyết định | [[Entscheidungen]] | `Wissen/00 Start/Entscheidungen.md` |
| Yêu cầu bài cuối | [[Portfolio-Vorgaben]] | `Wissen/10 Kurs/Portfolio-Vorgaben.md` |

## Nguồn thô

| Folder | Nội dung |
|---|---|
| `00_Materialien/` | Übungszettel, Conceptboard-Exporte, Messplan, Vorlagen |
| `00_Materialien/Conceptboard-PDF_Exporte/` | Board 07, 08, 09 als lineares PDF |
| `Lecture_07-MDA-15_…/NN_Woche…/` | eigene und fremde Abgaben je Woche |
| `Wissen/` | Obsidian-Vault, Quelle dieses Handbuchs |
| `Wissen/90 Anhänge/` | Quellkopien, IRR-Notiz, Sebastians Tabelle |

## Liên hệ giữa các bản

| Bản | Vai trò |
|---|---|
| `Wissen/` (Obsidian) | bản gốc, có ảnh, canvas, Kanban |
| `SoTay-Betelgeuse/` (folder này) | bản đọc theo ICM, có database và lịch |
| `lernserver.html` | bản học: 31 kênh, quiz, glosar |

Sửa ở đây thì chỉ ở đây đổi. Không có lệnh nào đẩy sang vault. Muốn cập nhật vault thì
sửa `Wissen/`, đúng theo `AGENTS.md` của dự án.

## Thứ tự đọc khi mới vào

1. `START-HERE.md`
2. [[Bắt đầu ở đây]]
3. [[Trạng thái]]
4. [[Übungszettel 4.2]]
5. [[Rohdaten]] và [[Messplan]]
6. [[Entscheidungen]], khi cần biết vì sao

## Kiểm

```bash
node tools/check.mjs
```

Kiểm cây trang, tiêu đề trùng, wikilink hỏng, khối database và tên file.
