---
title: "Messplan"
icon: "📏"
order: 50
---

Quy định đo bắt buộc cho mọi nhóm: vai, cách đo thời gian, công thức N, thang điểm độ
chính xác. Đây là căn cứ để giải thích mọi con số trong bài nộp. Sai một quy tắc ở đây là
sai cả bảng so sánh giữa các nhóm.

**Một câu.** Một cuộc họp, hai cách làm biên bản, ba thước đo, hai người chấm độc lập.

## Geltungsbereich

Quelle: `Planungsdokumente_für_Gruppenarbeit/Messplan-Messvorgaben_Gruppenprojekt_PDA_WiSe26-27.pdf`.
Der Plan gilt für alle Gruppen. Abweichungen müssen schriftlich festgehalten werden.

## Szenario

Ein Team protokolliert Meetings bisher von Hand. Es will die Vorgesetzten mit Daten
überzeugen, ob sich der Umstieg auf automatische Protokollierung lohnt. Verglichen wird
**einmal** an einem Meeting: einmal mitschreiben gegen einmalig einrichten und automatisch
auswerten. Dass die Einrichtung später entfällt, gehört in die Diskussion, **nicht** in die
Messung.

## Rollen

| Kennung | Aufgabe |
|---|---|
| Person A | manuelles Protokoll: schreibt im Meeting mit, arbeitet die Notizen aus |
| Person B | automatisches Protokoll: richtet das Werkzeug ein, zeichnet auf, lässt auswerten, prüft und korrigiert |
| Person C | erste bewertende Person, unabhängig von D, an keinem Protokoll beteiligt |
| Person D | zweite bewertende Person, unabhängig von C, an keinem Protokoll beteiligt |

Weitere Mitglieder können Moderation und Zeitnahme übernehmen. Beide Protokolle entstehen
unabhängig voneinander: A sieht Bs Fassung nicht, bevor das eigene Protokoll fertig ist.
Sobald die Bewertung beginnt, darf nichts mehr geändert werden.

## Zeitaufwand (Minuten, auf volle Minute aufrunden)

| Abschnitt | Wer | Start | Stopp |
|---|---|---|---|
| manuell: Mitschreiben | A | erste Notiz | letzte Notiz |
| manuell: Nachbearbeitung | A | Beginn der Ausarbeitung | Protokoll fertig |
| automatisch: Einrichtung | B | Suche nach dem Werkzeug | Werkzeug einsatzbereit |
| automatisch: Verarbeitung | B | Übergabe der Aufnahme | automatische Fassung liegt vor |
| automatisch: Nachbearbeitung | B | Beginn Prüfen/Korrigieren | Protokoll fertig |

- Die Meetingdauer zählt **nicht**.
- Wartezeit zählt mit (Upload, Transkription, neue Prompts).
- Die Einrichtung zählt mit, auch wenn sie vor dem Meeting passiert. Bei bereits
  eingerichteten Werkzeugen: tatsächlichen Aufwand eintragen, im Zweifel 0, und schriftlich
  festhalten.
- Pausen zählen nicht.

`Zeit manuell = Mitschreiben + Nachbearbeitung`
`Zeit automatisch = Einrichtung + Verarbeitung + Nachbearbeitung`

## Vollständigkeit (Abschnitt 3, Schablone A)

`N = 11 + 2 × Zahl der Personen im Meeting`

Bei 4 Personen N = 19, bei 5 Personen N = 21, bei 6 Personen N = 23. Elf Inhalte gelten für
alle (Leitfragen 2–5), zwei je vorgestellter Bachelorarbeit (Leitfrage 1) in der Reihenfolge
der Vorstellung.

`Vollständigkeit % = erfasste Inhalte / N × 100` (eine Nachkommastelle)

**Erfasst** heißt: Der Inhalt kommt im Protokoll erkennbar vor. Ob er richtig ist, bewertet
Schablone B. Ein Inhalt, der im Meeting nicht besprochen wurde, gilt in beiden Protokollen
als **nicht erfasst**.

## Genauigkeit (Schablone B)

Nur erfasste Inhalte werden eingestuft: **korrekt 1**, **leicht verzerrt 0,5**,
**falsch oder erfunden 0**.

`Genauigkeit % = Summe der Punkte / Zahl der erfassten Inhalte × 100`

## Werkzeug

Name, Modell oder Version und Art (**kommerziell** oder **offen**) gehören in die
Rohdatentabelle. Bei einem Sprachmodell für die Zusammenfassung zusätzlich der **Prompt**.

Für Gruppe 11: **Otter.ai (Pro Lite) + Google Gemini Neon High**, kommerziell. Der Prompt
ist im KI-Protokoll dokumentiert ([[Aufnahme Auto Tianshu]]).

## Rohdaten (Abschnitt 7)

Bis **Mo 23.11.2026, 12:00 Uhr** in die Tabelle auf dem Conceptboard, eine Zeile je Gruppe.
Spalten und Formate stehen in [[Rohdaten]].

## Sonderfall: drei Personen im Meeting (Abschnitt 8)

- Rollen A, B, C; **keine Person D**.
- A oder B übernimmt zusätzlich die zweite Bewertung; vorher festlegen, wer.
- `bewertende_unabhaengig = nein`.
- Es gelten die Inhalte 1–17, also `N = 17`.
- Wer die zweite Bewertung übernommen hat, wird dokumentiert.

Für Gruppe 11 trat der Sonderfall nicht ein: sechs Personen, N = 23.

**Zur Nummerierung.** Nicht jeder Abschnitt des Originals ist hier mit Nummer belegt.
Belegt sind Abschnitt 3 (N-Formel), Abschnitt 5 (genau zwei unabhängige Bewertende),
Abschnitt 7 (Rohdaten) und Abschnitt 8 (Sonderfall). Die übrigen Überschriften stehen
ohne Nummer, damit keine Zahl erfunden wird.

## Wo der Plan eingehalten wurde und wo nicht

Die Abweichungen der Gruppe 11 stehen mit Beleg in [[Rohdaten]] und in
[[Übungszettel 3.2]]. Kurz: Die Zeile im Conceptboard nennt 37 Minuten Meetingdauer und
25 Minuten Einrichtung. Die Protokolle belegen 41 und 30 Minuten. Die Gruppe hat entschieden,
die Zeile unverändert zu lassen ([[Entscheidungen]]).
