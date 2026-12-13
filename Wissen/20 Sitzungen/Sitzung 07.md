---
titel: Sitzung 07
stand: 2026-12-08
---

# Sitzung 7 — Ergebnisdarstellung und statistische Kennwerte

**Di 24.11.2026.** Quelle: `PDA_Sitzung07_Board_linear_WiSe26-27_v1.pdf` (23 Seiten,
Hauptpfad Karte 1–11, Abzweigungen 5a–8b).

## Worum es ging

Der Weg von der Rohdatentabelle zur Interpretation, in acht Schritten (Karte 7): deskriptive
Auswertung, aggregierte Werte und Differenzen, Visualisierung, Kurzanalyse der deskriptiven
Ergebnisse, Testwahl, Prüfung der Voraussetzungen, Test und Kennwerte, Effektstärke. Gezeigt
wurde der Ablauf an Mock-Daten in JASP mit grafischer Oberfläche.

## Die Rohdatentabelle (Karte 5)

Datenstand für alle Gruppen: **Di 24.11.2026, 14:00 Uhr**. Wer seine Daten bis dahin nicht
eingetragen hat, berichtet die eigenen Werte im Portfolio separat ([[Rohdaten]]).

Aggregation je Bedingung (Karte 5a):

| Messgröße | Rechnung |
|---|---|
| Zeitaufwand | Summe der Einzelzeiten je Bedingung |
| Vollständigkeit, Genauigkeit | Mittelwert aus `b1` und `b2` |
| Differenz | manuelle Bedingung minus automatische Bedingung |

Die Beispielrechnung auf der Karte: 33 + 18 = 51 Minuten manuell, 3 + 2 + 12 = 17 Minuten
automatisch. Vollständigkeit (57,9 + 63,2) / 2 = 60,55 Prozent gegen (94,7 + 89,5) / 2 =
92,1 Prozent.

## Fehlende Werte (Karte 5b, 5c)

| Vorgehen | Was passiert | Vor- und Nachteil |
|---|---|---|
| Listenweiser Fallausschluss | eine Gruppe mit einer Lücke fällt bei **allen** Variablen heraus | gleiches N in allen Tests, einfacher Bericht; kostet Teststärke |
| Paarweiser Fallausschluss | eine Gruppe fällt nur bei der Variable heraus, bei der ein Wert fehlt | alle vorhandenen Werte werden genutzt; N unterscheidet sich je Variable und muss je Variable berichtet werden |

Die Wahl muss begründet werden, eine „richtige“ Lösung gibt es nicht (Karte 5c). Leitfragen:
Wie viele Werte fehlen, bei wie vielen Gruppen, zufällig oder systematisch, und sollen alle
drei Ergebnisse auf derselben Stichprobe beruhen? Systematische Fehler verzerren beide Wege
und gehören in die Limitationen. Im Beispiel des Seminars: paarweiser Ausschluss, weil bei
Gruppe 11 nur ein Eintragungsfehler vorliegt.

## Werkzeuge (Karte 6, 6a)

In der Sitzung wird **JASP** verwendet (frei, Open Source, grafische Oberfläche). Für die
Fallzahlplanung: **G\*Power 3.1.9.7**. Die Toolwahl ist zweitrangig; wichtig ist, dass das
Tool zum Ziel passt.

## Voraussetzungen und Testwahl (Karte 7a)

Bei deutlicher Verletzung der Normalverteilung der Differenzen (Shapiro-Wilk-Test plus
Q-Q-Plot) steht der **Wilcoxon-Vorzeichen-Rang-Test** statt des gepaarten t-Tests. Der
gepaarte t-Test ist gegen mäßige Abweichungen relativ robust. Faustregel der Folien: bei
n > 30 reicht oft der zentrale Grenzwertsatz, unter n = 15 ist eine Verletzung kritischer.

## Effektstärke (Karte 8, 8a, 8b)

Der p-Wert sagt, wie selten ein Ergebnis unter H0 ist, **nicht** wie groß der Unterschied
ist. Bei großen Stichproben werden auch winzige Unterschiede signifikant.

Cohen's d für verbundene Stichproben: `d = M_Diff / SD_Diff`. Interpretation nach Cohen
(1988): |d| = 0,2 kleiner, 0,5 mittlerer, 0,8 großer Effekt. Diese Schwellen sind Konventionen
aus der Psychologie; in anderen Fächern gelten andere Maßstäbe (Karte 8b).

## Signifikant und praktisch bedeutsam (Karte 9)

| | praktisch bedeutsam | praktisch nicht bedeutsam |
|---|---|---|
| p < α | Effekt nicht durch Zufall erklärbar, praktisch relevant | bei großem N auch kleine Effekte signifikant |
| p ≥ α | Design „underpowered“, Folgestudie nötig | wahrscheinlich kein relevanter Unterschied |

## Konfidenzintervalle (Karte 7b, 7c)

Das 95-%-Konfidenzintervall ist der Bereich, in dem bei sehr häufiger Wiederholung der Studie
95 Prozent der berechneten Intervalle den wahren Parameter enthalten. Enthält das Intervall
für die mittlere Differenz die Null nicht, ist p < 0,05. Das Intervall ist informationsdichter
als der p-Wert: Es zeigt Richtung, Größe in Originaleinheiten und Präzision.

## Reflexion und Limitationen (Karte 10)

Leitfragen für die Diskussion: alternative Erklärungen, Selektionseffekte (wie waren die
Gruppen zusammengesetzt?), Confounder, Schwächen der Operationalisierung (Validität),
Stichprobengröße und Power, Reihenfolge- und Lerneffekte, Bewertungsbias (kannten die
Bewertenden die Bedingung?).

## Übungszettel 4.1 (Karte 11)

„Was sagen unsere Ergebnisse und was nicht?“, Abgabe **Di 08.12.2026**, Umfang **eine Seite**
(Obergrenze zwei), Gruppe plus individueller Abschnitt. Teil A: aggregierte Tabelle mit N je
Messgröße, Visualisierung, wichtigste Befunde. Teil B: Testwahl mit Begründung, p-Wert und
Effektstärke, was die Daten tragen und was nicht. Grundlage ist die Rohdatentabelle aller
Gruppen ([[Übungszettel 7 (Quelle)]]).

## Terminänderung (Karte 3)

Sitzung 8 findet am **Fr 04.12.2026, 10–12 Uhr** digital statt ([[Seminarplan]]).

## Was daran für die Gruppe zählt

Die eigene 4.1 folgt genau diesen Vorgaben: paarweiser Ausschluss, deshalb N = 18 beim
Zeitaufwand und N = 16 bei Vollständigkeit und Genauigkeit; Wilcoxon für den Zeitaufwand,
weil der Shapiro-Wilk-Test mit p = 0,0459 unter der Schwelle liegt; gepaarter t-Test für die
beiden Prozentmaße; Cohen's d mit der Differenz manuell minus automatisch. Die Begründung
dieser Wahl ist der eigentliche Prüfungsstoff ([[Sitzung 06]], [[Rohdaten]]).
