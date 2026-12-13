---
title: "Quellen-Notizen"
icon: "📄"
order: 20
---

Ghi chú `(Quelle)` là bản sao nguyên văn của một file nguồn, do `ingest.py` sinh ra. Trang
này nói chúng nằm ở đâu, vì sao bản Betelgeuse không chép chúng, và đọc bản gốc thế nào.

## Chúng là gì

`ingest.py` đọc mỗi PDF, DOCX hoặc thư mục bài nộp và ghi ra một ghi chú `.md` có tiêu đề
kết thúc bằng `(Quelle)`. Nội dung là **bản sao nguyên văn**, không tóm tắt, không sửa.
Ghi chú tự ghi lại khi file nguồn đổi; sửa tay sẽ bị ghi đè.

## Ở đâu

| Folder | Nội dung |
|---|---|
| `Wissen/10 Kurs/` | Portfoliovorlage, SPZ-Informationsblatt |
| `Wissen/20 Sitzungen/` | đề bài 1–8, board Sitzung 01–06 |
| `Wissen/30 Gruppe/Quellen/` | Messplan, Leitfragen, Schablone A und B |
| `Wissen/40 Portfolio/Abgaben/` | bài nộp Sitzung 01–10 |

## Vì sao bản này không chép chúng

Bài nộp gốc có **Matrikelnummer**. Luật của dự án: bản sao bài nộp ở lại máy, không đưa
vào chỗ khác. Bản Betelgeuse vì vậy chỉ tóm tắt nội dung và trỏ về file gốc.

Cùng lý do, bản này không chép:

- ảnh chụp poll trong nhóm (có số điện thoại thành viên);
- ảnh chụp WhatsApp (có tên và số);
- webhook Discord và mọi token.

## Đọc bản gốc

- Đề bài: `00_Materialien/Übungszettel/PDA_Uebungszettel_N_WiSe26-27.pdf`.
- Board: `00_Materialien/Conceptboard-PDF_Exporte/PDA_SitzungNN_Board_linear_WiSe26-27_v1.pdf`.
  Mỗi thẻ một trang, có số thẻ. Khi hỏi lại trong nhóm, nói số thẻ, ví dụ "Sitzung 8, Karte 12a".
- Bài đã nộp: `Lecture_07-MDA-15_Projektplanung_Data_Analytics/NN_Woche-Portfolioabgabe/`.

## Một điểm dễ nhầm

Trong `05_Woche` và `08_Woche` có file `Projektplanung Data Analytics.docx`. Đó là bản nháp
của **Sebastian Stanzel**, không phải bài của Trung. Nội dung dùng được, nhưng phần
"Individueller Abschnitt" trong đó là vai của Sebastian, không phải vai của Trung.
