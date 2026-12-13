---
title: "Bảng nguồn"
icon: "🗂"
order: 10
fullWidth: true
---

Trang nào lấy thông tin từ file nào. Dùng khi cần kiểm một con số, hoặc khi một file nguồn
đổi và phải biết chỗ nào cần sửa theo.

## Nguồn gốc trong dự án

| Nguồn | Nội dung | Trang dùng nó |
|---|---|---|
| `00_Materialien/Übungszettel/` | tám đề bài, `PDA_Uebungszettel_1…8` | [[Übungszettel 4.2]] và các trang bài tập khác |
| `00_Materialien/Conceptboard-PDF_Exporte/` | board Sitzung 01–09, mỗi thẻ một trang | [[Board Sitzung 07 (Nguồn)]], [[Board Sitzung 08 (Nguồn)]], [[Board Sitzung 09 (Nguồn)]], các trang Sitzung |
| `00_Materialien/Planungsdokumente_für_Gruppenarbeit/` | Messplan, Leitfragen, Schablone A và B | [[Messplan]], [[Bewertung – Schablone A (Trung)]], [[Bewertung – Schablone B (Trung)]] |
| `00_Materialien/Portfoliovorlage_…`, `SPZ_Informationsblatt_…` | khung portfolio, thông tin SPZ | [[Portfolio-Vorgaben]] |
| `00_Materialien/Entwurf_Projektplan_…` | mẫu projektplan | [[Projektplan]] |
| `Lecture_…/01_Woche` … `10_Woche_Gesamt` | bài nộp theo tuần, `.tex` và `.pdf` | [[Abgaben-Übersicht (auto)]], [[Portfolio Trung]] |
| `Lecture_…/08_Woche…/Projektplanung Data Analytics.docx` | bản nháp 4.2 của Sebastian Stanzel (Introduction, Methods, Results, Literatur) | [[Sitzung 08]], [[Übungszettel 4.2]] |
| `Wissen/00 Start/` | Start, Status, Board, Entscheidungen | [[Trạng thái]], [[Board]], [[Entscheidungen]] |
| `Wissen/_tools/` | script, `fristen.json`, log | [[Sync vor der Sitzung]], [[Ingest und Board-Sync]], [[Automation]], [[Fristen]] |
| `.github/workflows/` | tageslauf, author-guard | [[Automation]] |
| `Wissen/00 Start/dashboard.html` | trang trạng thái | [[Dashboard (VI)]] |
| `lernserver.html` | bản ôn tập | [[Lernserver]] |

## Số liệu quan trọng lấy từ đâu

| Số | Nguồn |
|---|---|
| 84:23 / 51:56 phút, `d = 0,60`, `p = 0,0208` | bảng tổng hợp 4.1, tính từ bảng thô |
| 85,74 / 91,05 %, `d = −0,72`, `p = 0,0118` | như trên |
| 89,36 / 95,35 %, `d = −0,81`, `p = 0,0054` | như trên |
| `N = 23` | Messplan: `N = 11 + 2 × 6` |
| κ = 0,21 / 1,00 / 0,06 / −0,07 | [[Inter-Rater-Reliabilität]], tính từ hai bộ schablone |
| 30 / 10 / 20 phút, Otter.ai Pro Lite + Gemini Neon High | biên bản của Person B |

## Nguồn không chép nguyên văn

Các ghi chú `(Quelle)` sinh tự động: `10 Kurs/`, `20 Sitzungen/`, `30 Gruppe/Quellen/`,
`40 Portfolio/Abgaben/`. Chúng là bản sao nguyên văn và có Matrikelnummer. Xem
[[Quellen-Notizen]].

## Trạng thái đọc nguồn, 07.12.2026

63 nguồn: 45 có ghi chú, 2 mô tả tay, 9 bỏ có lý do, **7 chưa rõ** (ba hình boxplot và
bốn file `Sitzung06`/`Sitzung07` trong `Lecture_…/Entwurf/`). Danh sách đầy đủ nằm trong
`Wissen/_tools/abdeckung.json`.
