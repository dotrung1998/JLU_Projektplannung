---
title: "Sitzung 07"
icon: "7️⃣"
order: 26
---

Buổi về cách biến dữ liệu thô thành kết quả: gộp giá trị theo nhóm, xử lý giá trị thiếu,
chọn test, đọc p-value cùng effect size. Đây là buổi giải thích trực tiếp các con số trong
bài 4.1 và trong phần Results của bài 4.2.

**Di 24.11.2026.** Quelle: `PDA_Sitzung07_Board_linear_WiSe26-27_v1.pdf` (23 Seiten,
Hauptpfad Karte 1–11, Abzweigungen 5a–8b). Inhalt auch in [[Board Sitzung 07 (Nguồn)]].

## Worum es ging

Der Weg von der Rohdatentabelle zur Interpretation, in acht Schritten (Karte 7):
deskriptive Auswertung, aggregierte Werte und Paired Differences, Visualisierung,
Kurzanalyse, Testwahl, Prüfung der Voraussetzungen, Test und Kennwerte, Effektstärke.

## Die Rohdatentabelle (Karte 5)

Datenstand für alle Gruppen: **Di 24.11.2026, 14:00 Uhr**. Wer seine Daten nicht eingetragen
hat, berichtet die eigenen Werte im Portfolio separat ([[Rohdaten]]).

Aggregation je Bedingung (Karte 5a):

- **Zeitaufwand:** Summe der Einzelzeiten je Bedingung.
- **Vollständigkeit und Genauigkeit:** Mittelwert aus `b1` und `b2`.
- **Differenz:** manuelle Bedingung minus automatische Bedingung.

## Fehlende Werte (Karte 5b, 5c)

| Vorgehen | Was passiert | Vor- und Nachteil |
|---|---|---|
| Listenweiser Ausschluss | eine Gruppe mit einer Lücke fällt bei **allen** Variablen heraus | gleiches N in allen Tests, einfacher Bericht; kostet Teststärke |
| Paarweiser Ausschluss | eine Gruppe fällt nur bei der Variable heraus, bei der ein Wert fehlt | alle vorhandenen Werte werden genutzt; N unterscheidet sich je Variable und muss je Variable berichtet werden |

Die Wahl muss begründet werden, es gibt keine „richtige" Lösung (Karte 5c). Fragen: Wie
viele Werte fehlen? Fehlen sie zufällig oder systematisch? Sollen alle drei Ergebnisse auf
derselben Stichprobe beruhen? Systematische Fehler verzerren beide Wege und gehören in die
Limitationen. Im Beispiel des Seminars: paarweiser Ausschluss, weil bei einer Gruppe nur ein
Eintragungsfehler vorliegt.

## Werkzeuge (Karte 6, 6a)

Die Toolwahl ist zweitrangig; wichtig ist, dass das Tool zum Ziel passt. Im Seminar wird
**JASP** gezeigt (frei, Open Source, GUI). Für die Fallzahlplanung: **G\*Power** 3.1.9.7.

## Voraussetzungen und Testwahl (Karte 7a)

Bei deutlicher Verletzung der Normalverteilung der Differenzen (Shapiro-Wilk-Test plus
Q-Q-Plot) steht der **Wilcoxon-Vorzeichen-Rang-Test** statt des gepaarten t-Tests. Der
gepaarte t-Test ist gegen mäßige Abweichungen relativ robust. Faustregel der Folien: bei
n > 30 reicht oft der zentrale Grenzwertsatz, bei n unter 15 ist eine Verletzung kritischer.

## Effektstärke (Karte 8, 8a, 8b)

Der p-Wert sagt, wie selten ein Ergebnis unter H0 ist — **nicht**, wie groß der Unterschied
ist. Bei großen Stichproben werden auch winzige Unterschiede signifikant.

Cohen's d für verbundene Stichproben: `d = M_Diff / SD_Diff`. Interpretation nach Cohen
(1988): |d| = 0,2 kleiner, 0,5 mittlerer, 0,8 großer Effekt. Diese Schwellen sind
Konventionen aus der Psychologie; in anderen Fächern gelten andere Maßstäbe (Medizin,
Bildungsforschung, Software-Engineering — Karte 8b).

## Signifikant vs. praktisch bedeutsam (Karte 9)

| | praktisch bedeutsam | praktisch nicht bedeutsam |
|---|---|---|
| p < α | Effekt nicht durch Zufall erklärbar, praktisch relevant | bei großem N auch kleine Effekte signifikant |
| p ≥ α | Design „underpowered", Folgestudie nötig | wahrscheinlich kein relevanter Unterschied |

## Konfidenzintervalle (Karte 7b, 7c)

Das 95-%-KI ist der Bereich, in dem bei sehr häufiger Wiederholung der Studie 95 % der
berechneten Intervalle den wahren Parameter enthalten. Enthält das KI für die mittlere
Differenz die Null nicht, ist p < 0,05. Das KI ist informationsdichter als der p-Wert: Es
zeigt Richtung, Größe in Originaleinheiten und Präzision.

## Reflexion und Limitationen (Karte 10)

Leitfragen für die Diskussion: alternative Erklärungen, Selektionseffekte (wie waren die
Gruppen zusammengesetzt?), Confounder, Schwächen der Operationalisierung (Validität),
Stichprobengröße und Power, Reihenfolge- und Lerneffekte, Bewertungsbias (kannten die
Bewertenden die Bedingung?).

## Übungszettel 4.1 — „Was sagen unsere Ergebnisse und was nicht?"

Teil A: aggregierte Tabelle mit N je Messgröße, Visualisierung, wichtigste Befunde.
Teil B: Testwahl mit Begründung, p-Wert und Effektstärke, was die Daten tragen und was
nicht. Abgabe: Di 08.12.2026 ([[Übungszettel 4.1]]).

## Terminänderung

Sitzung 8 findet am **Fr 04.12.2026, 10–12 Uhr** statt (Karte 4). Die Abgabe von 4.1 bleibt
am 08.12. ([[Seminarplan]]).
