---
title: "Rohdaten"
icon: "📊"
order: 70
---

Cột dữ liệu thô, hàng của nhóm 11, và các chỗ lệch giữa biên bản với bảng. Đây là nguồn
của mọi con số trong 3.2 và 4.1. Đọc trang này trước khi sửa bất kỳ số nào.

**Một câu.** Một hàng mười chín cột trên Conceptboard, và ba chỗ lệch đã được ghi lại
thay vì sửa.

## Spalten

Eine Zeile je Gruppe in der Tabelle auf dem **Conceptboard**, Frist **Mo 23.11.2026,
12:00 Uhr**. Spalten und Formate sind vorgegeben (Messplan, Abschnitt 7).

| Spalte | Inhalt | Format |
|---|---|---|
| `gruppe` | Gruppennummer | Zahl |
| `n_personen` | Zahl der Personen im Meeting | 3–6 |
| `meeting_min` | Dauer des Meetings | Minuten |
| `werkzeug` | Name mit Modell oder Version | Text |
| `werkzeug_art` | Art des Werkzeugs | kommerziell / offen |
| `bewertende_unabhaengig` | Bewerten zwei Personen, die an keinem Protokoll beteiligt sind? | ja / nein |
| `zeit_man_mitschreiben` | manuell: Mitschreiben | Minuten |
| `zeit_man_nachbearbeitung` | manuell: Nachbearbeitung | Minuten |
| `zeit_auto_einrichtung` | automatisch: Einrichtung | Minuten |
| `zeit_auto_verarbeitung` | automatisch: Verarbeitung inkl. Wartezeit | Minuten |
| `zeit_auto_nachbearbeitung` | automatisch: Nachbearbeitung | Minuten |
| `vollst_man_b1`, `vollst_man_b2` | Vollständigkeit manuell, Bewertung 1 und 2 | Prozent |
| `vollst_auto_b1`, `vollst_auto_b2` | Vollständigkeit automatisch, Bewertung 1 und 2 | Prozent |
| `genau_man_b1`, `genau_man_b2` | Genauigkeit manuell, Bewertung 1 und 2 | Prozent |
| `genau_auto_b1`, `genau_auto_b2` | Genauigkeit automatisch, Bewertung 1 und 2 | Prozent |

## Die Zeile der Gruppe 11 (Stand Conceptboard, 22.11.2026)

Board: <https://whiteboard.academiccloud.de/collaboard/17183> (AcademicCloud Collaboard,
Tabelle „Rohdaten“). Die Zeile ist laut Katarina (WhatsApp 20:08) vollständig.

| Spalte | Wert |
|---|---|
| `gruppe` | 11 |
| `n_personen` | 6 |
| `meeting_min` | 37 |
| `werkzeug` | Otter.ai / Google Gemini Neon High |
| `werkzeug_art` | kommerziell |
| `bewertende_unabhaengig` | ja |
| `zeit_man_mitschreiben` | 35 min |
| `zeit_man_nachbearbeitung` | 63 min |
| `zeit_auto_einrichtung` | 25 min |
| `zeit_auto_verarbeitung` | 10 min |
| `zeit_auto_nachbearbeitung` | 20 min |
| `vollst_man_b1` / `b2` | 66,6 % / 78,3 % |
| `vollst_auto_b1` / `b2` | 95,2 % / 87,0 % |
| `genau_man_b1` / `b2` | 53,6 % / 91,7 % |
| `genau_auto_b1` / `b2` | 95,2 % / 97,5 % |

Daraus folgt für die Zeitauswertung: **manuell 98 Min** (35 + 63), **automatisch 55 Min**
(25 + 10 + 20). Nach den Protokollen wären es 60 Min automatisch, weil dort 30 Minuten
Einrichtung stehen. Diese Zeile geht so in die Gruppenauswertung ein
([[Übungszettel 4.1]]).

## Abweichungen zu den Protokollen

**Entscheidung 22.11.2026 (Gruppe).** Die Zeile von Katarina gilt unverändert. Die Gruppe
übernimmt diese Werte und das Ergebnis. Es wird nichts angeglichen und nichts nachträglich
korrigiert. Die Abweichungen bleiben als Beleg stehen, damit nachvollziehbar ist, worauf die
eingetragenen Zahlen beruhen ([[Entscheidungen]]).

- `meeting_min` **37** auf dem Board gegen **41** aus den Protokollen (10:14–10:55,
  [[Messung 22-11]]). Eingetragen bleibt **37**.
- `zeit_auto_einrichtung` **25** auf dem Board gegen **30** in Tianshus Angabe. Eingetragen
  bleibt **25**.
- `zeit_man_mitschreiben` **35** ist plausibel: kürzer als die 41 Minuten Meeting. Eine
  eigene Stoppuhr-Zeit von Simon liegt nicht vor. Eingetragen bleibt **35**.
- Die acht Prozentwerte gelten mit `b1` = Trung und `b2` = Dominik als eingetragen und
  akzeptiert. Katarina meldete „alle Werte“ um **20:08**; Trungs Bewertungen gingen laut
  WhatsApp erst danach raus (Sebastian antwortet 22:45/22:46). Keine Nachprüfung mehr.

## Der Streit um `b1` und `b2`

Die Konvention ist eindeutig: `b1` ist **Person C (Trung)**, `b2` ist **Person D
(Dominik)**. Diese Zuordnung gilt in allen acht Prozentspalten gleich.

Die Board-Zeile hält sich nicht daran. Die `b2`-Spalte enthält genau die Werte von C
(78,3 / 87,0 / 91,7 / 97,5). Damit steht in `b1` die Bewertung von D. Die Zeile passt
außerdem nur mit N = 21 zusammen, während C mit N = 23 rechnet ([[Inter-Rater-Reliabilität]]).

**Stand.** `Status: zu klären`. Die Zeile bleibt unverändert, weil 4.1 und die
Gruppenauswertung auf ihr aufbauen. In der eigenen 3.2 wird deshalb keine Spaltenbezeichnung
`b1`/`b2` genannt ([[Entscheidungen]]). Die Werte selbst ändern sich durch die Bezeichnung
nicht, und κ hängt nicht davon ab, weil κ aus den Einzelurteilen beider Schablonen stammt.

## Was vor dem Eintragen geprüft werden muss

- Sind die fünf Zeitwerte **auf volle Minuten aufgerundet** und stammen sie aus einer Uhr,
  nicht aus einer Schätzung?
- Passt `N` zur Teilnehmerzahl (11 + 2 × Personen = **23** bei 6 Personen)?
- Sind die Prozentwerte auf **eine Nachkommastelle** gerundet?
- Sind `b1` und `b2` überall dieselben Personen?
- Steht bei drei Personen im Meeting `nein` in `bewertende_unabhaengig`, und ist N = 17?

## Nach dem Eintragen

- Screenshot oder Kopie der Zeile als Nachweis ablegen.
- Vier IRR-Werte berechnen: κ = 0,21 / 1,00 / 0,06 / −0,07 für Vollständigkeit manuell und
  automatisch sowie Genauigkeit manuell und automatisch, jeweils mit Po und N
  ([[Inter-Rater-Reliabilität]]).
- Die Zeile ist die Datengrundlage für Übungszettel 3.2, Frage 1 und 2
  ([[Übungszettel 3.2]]).

## Die gemeinsame Tabelle aller Gruppen

Sebastian hat die Rohdatentabelle aufbereitet: Gruppen 1–18 und 20, ein Blatt `Rohdaten`,
dazu ein Skript. Gruppe 19 fehlt. Seine Tabelle reproduziert die Zahlen der eigenen 4.1
exakt. Details und Auffälligkeiten stehen in [[Sebastians Aufbereitung 4.1 (29-11)]].
