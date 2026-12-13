---
title: "Sebastians Aufbereitung 4.1 (29-11)"
icon: "📊"
order: 100
---
Sebastian gửi hai file vào 29.11.2026: một bảng Excel đã làm sạch và một notebook Python.
Trang này ghi chúng có gì, có khớp số của 4.1 không, và chỗ nào còn phải hỏi. Đọc khi cần
dùng lại bảng hoặc code cho báo cáo cuối.

## Was geschickt wurde

| Datei                                                    | Größe  | Inhalt                               |
| -------------------------------------------------------- | ------ | ------------------------------------ |
| `Projektplanung Data Analytics - Übungszettel 4.1.ipynb` | 128 KB | Code für die Aufgaben 1–3, 12 Zellen |
| `Rohdatentabelle_aufbereitet.xlsx`                       | 14 KB  | ein Blatt `Rohdaten`                 |

Gesendet am **29.11.2026 um 12:36**, dazu zwei Nachrichten um 12:37 und 12:38. Beide
Dateien liegen im Vault unter `90 Anhänge/Gruppe/`.

**Seine Nachricht sinngemäß:** Er hat die Tabelle aufbereitet und danach ein Skript für die
Aufgaben 1–3 geschrieben. Wer keine eigene Aufbereitung hat, kann seine nehmen. Er bietet an,
im Abschlussbericht den Teil **Aufbereitung und Begründung** zu übernehmen.

## Die Tabelle

- Ein Blatt `Rohdaten`, 20 Spalten, 19 Datenzeilen: **Gruppen 1–18 und 20**. Gruppe 19 fehlt.
- Spalten: `gruppe`, `n_personen`, `meeting_min`, drei Werkzeugspalten,
`bewertende_unabhaengig`, drei manuelle und drei automatische Zeitspalten sowie je zwei
Bewertungsspalten `vollst_*_b1|b2` und `genau_*_b1|b2`.
- Zeiten sind **Tagesbruchteile** (Excel-Dauer). `meeting_min` 0,0256944 × 1440 = **37 Min**
für Gruppe 11. Das ist der bekannte Gruppendatensatz, nicht die Dauer aus dem Protokoll
([[Rohdaten]]).
- Prozentwerte sind **Anteile**: 0,826 = 82,6 %.
- Zeile Gruppe 11: 35 + 63 Min manuell, 25 + 10 + 20 Min automatisch, also **98 gegen
55 Min**; `vollst_man` 0,666 / 0,783, `vollst_auto` 0,952 / 0,870, `genau_man` 0,536 /
0,917, `genau_auto` 0,952 / 0,975.
- **Fehlende Werte,** paarweise ausgeschlossen: Gruppe 10 hat keine manuellen Zeiten, die
Gruppen 4, 10 und 20 keine `b2`-Spalten. Gruppe 20 trägt `bewertende_unabhaengig = nein`
und nur `b1`-Werte.

## Das Skript

- 12 Zellen, Kernel `python3`. **Kein Text** zu Frage 4 und 5 und kein Fließtext für den
Bericht; nur Frage 1–3 als Code.
- Zelle 2 fragt den Pfad per `input()` ab und liest die Datei mit `pandas`. Zelle 9 ruft
`%pip install scipy` auf.
- **Aggregation:** Zeit manuell = Mitschreiben + Nachbearbeitung, Zeit automatisch =
Einrichtung + Verarbeitung + Nachbearbeitung, in Minuten. Vollständigkeit und Genauigkeit
= Mittel der beiden Bewertungen × 100.
- **Kennwerte:** `dropna()` auf das Spaltenpaar, also paarweiser Ausschluss, dann N,
Mittelwert, `std(ddof=1)`, Median; Zeitwerte als `mm:ss`.
- **Abbildungen:** je Messgröße ein Boxplot mit `showmeans=True`, `ylim(0, 105)` bei
Prozentwerten.
- **Tests:** Shapiro-Wilk auf der Differenz, Schwelle 0,05; ab 0,05 gepaarter `ttest_rel`,
darunter `wilcoxon`. Effektstärke `d = mean(Differenz) / std(Differenz, ddof=1)`, Differenz
= manuell − automatisch, Testrichtung zweiseitig, α = 0,05.

## Gegenrechnung vom 29.11.

Eigene Nachrechnung aus der Tabelle, gleiche Regeln:

| Messgröße           | Bedingung   | N   | Mittelwert | SD    | Median |
| ------------------- | ----------- | --- | ----------: | -----: | ------: |
| Zeitaufwand (mm:ss) | manuell     | 18  | 84:23      | 26:29 | 76:30  |
| Zeitaufwand (mm:ss) | automatisch | 18  | 51:56      | 56:10 | 28:00  |
| Vollständigkeit (%) | manuell     | 16  | 85,74      | 8,02  | 85,26  |
| Vollständigkeit (%) | automatisch | 16  | 91,05      | 4,63  | 91,20  |
| Genauigkeit (%)     | manuell     | 16  | 89,36      | 6,18  | 89,65  |
| Genauigkeit (%)     | automatisch | 16  | 95,35      | 3,97  | 96,55  |

Effektstärken der Differenz: **0,6029 / −0,7160 / −0,8125**. Differenzmittel 32,46 Min
(Zeit), −5,31 Prozentpunkte (Vollständigkeit), −5,99 Prozentpunkte (Genauigkeit). Alle Werte
stimmen mit der Tabelle in der eigenen 4.1 überein ([[Übungszettel 4.1]]). Die Tabelle führt
19 Zeitzeilen als Einzelwerte; die Auswertung braucht beide Bedingungen und kommt deshalb
auf 18.

## Was auffällt

- **Gemischte Bezugsgröße in der Zeile Gruppe 11.** `vollst_man` 0,666 und `vollst_auto`
0,952 sind 14/21 und 20/21, also **N = 21**. `0,783` und `0,870` sind 18/23 und 20/23,
also **N = 23**. Die gepoolte Vollständigkeit geht mit 72,45 % und 91,10 % ein; auf
gemeinsamer Basis wären es 69,6 % und 87,0 %. Die Abweichung ist in 3.2 offengelegt, die
Zusammenführung glättet sie aber. **Status: zu klären** — vor dem Abschlussbericht
entscheiden, ob die Zeile auf N = 23 umgerechnet oder die Abweichung als Limitation
genannt wird.
- **Gruppe 19 fehlt**, Gruppe 20 hat keine unabhängige zweite Bewertung. Beides gehört in
die Einschränkungen.
- **Der Textteil fehlt.** „Aufbereitung und Begründung“ existiert als Text noch nicht; das
Skript enthält nur Code und eine `Styler`-Ausgabe.

## Sebastians eigene Abgabe zu 4.1 (07.12.2026)

Seine Fassung liegt als Textauszug in `07_Woche-Portfolioabgabe/` und ist inhaltlich mit dem
Gruppendokument identisch, auch in den Kennwerten. Zwei Unterschiede: die Zeitzeilen heißen
dort `(mm:ss)` statt `(min)`, und Frage 5 enthält keinen Text.

**Folge für die eigene 4.1:** keine Änderung nötig. Alle Kennwerte, die drei
Shapiro-Wilk-Werte, die drei p-Werte, Cohen's d, Testwahl, Testrichtung und die Einordnung
der Effekte stimmen überein.

## Verbindungen

- [[Übungszettel 4.1]]
- [[Rohdaten]]
- [[Offene Entscheidungen]] Punkt 8 und 9
- [[Bewertung – Schablonen (Dominik)]]
