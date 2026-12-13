---
title: "Board"
icon: "🗂"
order: 20
---

Board của đồ án ở dạng đọc được: mỗi thẻ một dòng, kèm trạng thái bằng chứng. Nguồn là
`Wissen/00 Start/Board.md` (Kanban) với 23 thẻ. Board gốc vẫn là chỗ kéo thẻ.

Quy ước thẻ: `#person`, `#team` hoặc `#auto`, thêm `fällig:` và `beleg:`. Chỉ thẻ `#auto`
tự sang `Done` khi có bằng chứng. `#person` và `#team` chỉ được ghi trạng thái bằng chứng,
không tự đóng. Chuỗi phụ thuộc: ROLLEN → MEETING → PROTO-A/PROTO-B → BEWERT-C/BEWERT-D →
ROHDATEN → IRR.

## To do (10)

| Thẻ | Việc | Tag | Fällig | Trạng thái bằng chứng |
|---|---|---|---|---|
| UEZ42 | Übungszettel 4.2 (Mini-Artikel) abgeben | #person | 15.12.2026 | Datei da, Upload offen · [[Sitzung 08]] |
| ABSCHNITTE42 | Abschnitte von Abstract bis Discussion einsammeln und abgleichen | #team | — | Entwürfe von Katarina, Tianshu, Simon, Sebastian, Dominik fehlen · [[Rollenvote 4.2 (06-12)]] |
| BEWERT-C | Schablone A und B für beide Protokolle | #team | 22.11.2026 | Ziel 18:00, überfällig (15 Tage) · braucht PROTO-A und PROTO-B |
| BEWERT-D | Schablone A und B für beide Protokolle | #team | 22.11.2026 | Ziel 18:00, überfällig (15 Tage) · braucht PROTO-A und PROTO-B |
| ROHDATEN | Zeile Gruppe 11 im Conceptboard | #team | 23.11.2026 | Werte stehen im Board, Karte offen, überfällig (14 Tage) · [[Rohdaten]] |
| REVIEW31 | 3.1-Entwurf gegenlesen und Änderungen vorschlagen | #team | 22.11.2026 | überfällig (15 Tage), 3.1 am 23.11. abgegeben · [[Sitzung 05]] |
| IRR | Po, Pe, κ und gewichtetes κ je Variable | #team | 01.12.2026 | vier Werte berechnet, Karte offen, überfällig (6 Tage) · [[Inter-Rater-Reliabilität]] |
| ANONYM | Beide Protokolle anonymisieren | #person | 15.12.2026 | offen · [[Anhang-Checkliste]] |
| PORTFOLIO | Gesamtportfolio zusammenstellen | #person | 15.01.2027 | offen · [[Portfolio Trung]] |
| PDF0102 | PDF für die Zettel 1.1 und 1.2 erzeugen | #auto | — | Beleg fehlt |

## Doing (0)

Keine Karte. Wer eine Karte nach `Doing` zieht, lässt sie dort.

## Done (13)

| Thẻ | Việc | Tag | Erledigt | Beleg |
|---|---|---|---|---|
| BESPRECHUNG | Stand von 3.2 und 4.1 mit der Gruppe durchgehen | #team | 30.11.2026 | Sebastians Endfassung zu 3.2 liegt im Ordner |
| UEZ32 | Übungszettel 3.2 abgeben | #person | 30.11.2026, 02:17 | in Stud.IP hochgeladen |
| UEZ31 | Übungszettel 3.1 abgeben | #person | 23.11.2026 | eigene `.tex` und `.pdf`; falsche Datei noch im Ordner |
| TOOL | Otter.ai: Version, Art und Prompt dokumentieren | #team | 22.11.2026 | Pro Lite + Gemini Neon High, kommerziell, 30/10/20 Min. |
| PROTO-A | Manuelles Protokoll fertigstellen | #team | 22.11.2026 | 10:14–10:55, 41 Min., Nachbearbeitungszeit offen |
| PROTO-B | Automatisches Protokoll fertigstellen | #team | 22.11.2026 | Otter.ai Pro Lite + Gemini |
| ROLLEN | Person A–D für Sonntag festschreiben | #team | 22.11.2026 | A = Simon, B = Tianshu, C = Trung, D = Dominik |
| FRAGE4 | Sebastians Punkt zu Frage 4 klären | #person | 22.11.2026 | Lesbarkeit und Struktur als blinde Flecken · [[Offene Punkte]] |
| UEZ11 | Übungszettel 1.1 abgeben | #person | 27.10.2026 | nur `.tex` gesichert · [[Sitzung 01]] |
| UEZ12 | Übungszettel 1.2 abgeben | #person | 03.11.2026 | nur `.tex` gesichert · [[Sitzung 02]] |
| UEZ21 | Übungszettel 2.1 abgeben | #person | 10.11.2026 | zweite Version des Projektplans · [[Sitzung 03]] |
| UEZ22 | Übungszettel 2.2 abgeben | #person | 17.11.2026 | Forschungsfrage, vier Hypothesenpaare · [[Sitzung 04]] |
| GRUPPE | Gruppenbildung und Rollen aus 2.2 | #team | — | sechs Personen, Gruppenplan KW46–KW51 · [[Gruppe 11]] |

## Đếm

- 23 thẻ, 13 erledigt, 10 offen (Stand des Board-Exports im Vault, 07.12.2026).
- Vier Karten sind überfällig und haben trotzdem Werte im Board: BEWERT-C, BEWERT-D,
  ROHDATEN, IRR. Der Grund ist die Regel „`#team` und `#person` werden nie automatisch
  abgehakt“. Offen heißt hier: nicht belegt abgeschlossen.
- Die Fristen dazu stehen in [[Fristen]].
