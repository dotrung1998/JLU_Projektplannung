---
title: "Übungszettel 4.1"
icon: "📄"
order: 70
---

Bài về kết quả gộp của 19 nhóm: bảng mô tả, ba biểu đồ hộp, ba test và ba hệ số ảnh hưởng. Trang này giữ nguyên mọi con số, vì đây là nguồn của phần Results trong bài báo.

## Was der Zettel verlangt

**Übungszettel 4.1 — „Was sagen unsere Ergebnisse und was nicht?“**
Abgabe bis **08.12.2026**, Umfang **1 Seite** (max. 2), Bearbeitung **Gruppe plus
individueller Abschnitt**.

| Frage | Inhalt |
|---|---|
| 1 | Aggregierte Tabelle aller Gruppen für beide Bedingungen, deskriptive Kennwerte und N je Messgröße |
| 2 | Visualisierung und die wichtigsten Befunde in wenigen Sätzen |
| 3 | Geeigneter Test je Messgröße, p-Wert, ein- oder zweiseitig, Effektstärke, praktische Bedeutung |
| 4 | Was die Daten sicher tragen und was nicht, alternativen Erklärungen |
| 5 (individuell) | Eigene Rolle, 3–4 Sätze |

## Aggregierte Werte

| Messgröße | Bedingung | N | Mittelwert | SD | Median |
|---|---|---|---|---|---|
| Zeitaufwand (mm:ss) | manuell | 18 | 84:23 | 26:29 | 76:30 |
| Zeitaufwand (mm:ss) | automatisch | 18 | 51:56 | 56:10 | 28:00 |
| Vollständigkeit (%) | manuell | 16 | 85,74 | 8,02 | 85,26 |
| Vollständigkeit (%) | automatisch | 16 | 91,05 | 4,63 | 91,20 |
| Genauigkeit (%) | manuell | 16 | 89,36 | 6,18 | 89,65 |
| Genauigkeit (%) | automatisch | 16 | 95,35 | 3,97 | 96,55 |

N unterscheidet sich, weil je Messgröße nur Gruppen mit vollständigen Werten für beide
Bedingungen eingehen. Gruppe 19 fehlt in der Tabelle, Gruppe 20 hat keine unabhängige
zweite Bewertung. Fehlende Werte wurden paarweise ausgeschlossen, nicht ersetzt.

## Tests und Effektstärken

| Messgröße | N | Shapiro-Wilk p | Test | p | d |
|---|---|---|---|---|---|
| Zeitaufwand | 18 | 0,0459 | Wilcoxon, zweiseitig | 0,0208 | 0,6029 |
| Vollständigkeit | 16 | 0,2726 | t-Test gepaart, zweiseitig | 0,0118 | −0,7160 |
| Genauigkeit | 16 | 0,4822 | t-Test gepaart, zweiseitig | 0,0054 | −0,8125 |

`d = (M manuell − M automatisch) / SD`. Ein positives Vorzeichen heißt: höherer Wert in der
manuellen Bedingung. α = 0,05, alle Tests zweiseitig. Auswertung in Python mit pandas und
SciPy. Die Tabelle von Sebastian reproduziert diese Werte exakt
([[Sebastians Aufbereitung 4.1 (29-11)]]).

## Eigene Abgabe

- Datei: `07_Woche-Portfolioabgabe/PDA_Do_Trung_WS26-27_Sitzung07.tex` und `.pdf`,
  **2 Seiten** mit den drei Boxplots.
- **Abgabe in Stud.IP nicht belegt.** Frist war der 08.12.2026; der Stand im Abgabeordner
  sagt nur, dass die Datei gesetzt ist. `Status: zu klären` ([[Fristen]]).
- Die Werte wurden am 07.12. gegen die Fassung von Sebastian geprüft: identisch.
- Eigener Individualteil: Werte der Gruppe 11 stammen aus der eigenen Bewertung als Person C;
  für diesen Zettel die aggregierte Tabelle gegen N und Median geprüft, Testwahl und
  Vorzeichen kontrolliert.

## Bezug

Gehört zu [[Sitzung 07]]. Im Portfolio **Seite 07**. Liefert Tabelle und Tests für
[[Übungszettel 4.2]].
