---
titel: Sebastians Aufbereitung 4.1 (29-11)
stand: 2026-12-07
---

# Sebastians Aufbereitung 4.1 (29-11)

Sebastian Stanzel hat am **29.11.2026 um 12:36** zwei Dateien in die Gruppe geschickt und
dazu um 12:37 und 12:38 geschrieben, was sie enthalten. Beide Dateien liegen im Vault unter
`90 Anhänge/Gruppe/`.

## Was geschickt wurde

| Datei | Größe | Ablage im Vault |
|---|---|---|
| `Projektplanung Data Analytics - Übungszettel 4.1.ipynb` | 128 KB | `90 Anhänge/Gruppe/` |
| `Rohdatentabelle_aufbereitet.xlsx` | 14 KB, ein Blatt | `90 Anhänge/Gruppe/` |

**Seine Nachricht (sinngemäß):** Er habe für Übungsblatt 4 die Tabelle aufbereitet und
danach ein Skript für die Aufgaben 1–3 erstellt. Wenn noch keine eigene Aufbereitung
vorliegt, könnten wir seine Version nehmen. Er könne im Abschlussbericht den Teil
**Aufbereitung und Begründung** übernehmen. Sein Vorschlag stehe zusätzlich im Doc, damit
es eine gemeinsame Grundlage gibt.

## Inhalt der Tabelle `Rohdatentabelle_aufbereitet.xlsx`

- Ein Blatt `Rohdaten`, 20 Spalten, 19 Datenzeilen: **Gruppen 1–18 und 20**, eine Gruppe 19
  fehlt.
- Spalten: `gruppe`, `n_personen`, `meeting_min`, `werkzeug_aufnahme`,
  `werkzeug_transkription_protokollerstellung`, `werkzeug_art`, `bewertende_unabhaengig`,
  dann drei manuelle und drei automatische Zeitspalten und je zwei Bewertungsspalten
  `vollst_*_b1|b2` und `genau_*_b1|b2`.
- Zeiten sind **Tagesbruchteile** (Excel-Dauer), auch `meeting_min`: 0,0256944 × 1440 = 37 Min.
  für Gruppe 11. Das ist der bekannte Gruppendatensatz, nicht die Meetingdauer aus dem
  Protokoll ([[Rohdaten]]).
- Prozentwerte sind **Anteile**: 0,826 = 82,6 %.
- Zeile Gruppe 11: 35 + 63 Min. manuell, 25 + 10 + 20 Min. automatisch, also 98 gegen 55 Min.;
  `vollst_man` 0,666 / 0,783, `vollst_auto` 0,952 / 0,870, `genau_man` 0,536 / 0,917,
  `genau_auto` 0,952 / 0,975.
- **Fehlende Werte** (paarweiser Ausschluss in der Auswertung): Gruppe 10 hat keine manuellen
  Zeiten, Gruppe 4, 10 und 20 haben keine `b2`-Spalten. Gruppe 20 trägt außerdem
  `bewertende_unabhaengig = nein` und nur `b1`-Werte.

## Inhalt des Skripts `… Übungszettel 4.1.ipynb`

- 12 Zellen, Kernel `python3`, ohne Text zu Frage 4 und 5 und ohne Fließtext für den
  Bericht; nur Frage 1–3 als Code.
- Zelle 2 fragt den Pfad per `input()` ab und liest die Excel-Datei mit `pandas`; Zelle 9 ruft
  `%pip install scipy` auf, die Ausgabe nennt den Rechner des Absenders
  (`/Users/sebastian/…`, Python 3.14, scipy 1.17.1).
- **Aggregation** (Zelle 4): Zeit manuell = `zeit_man_mitschreiben + zeit_man_nachbearbeitung`,
  Zeit automatisch = Einrichtung + Verarbeitung + Nachbearbeitung, jeweils in Minuten;
  Vollständigkeit und Genauigkeit = Mittel der beiden Bewertungen × 100.
- **Kennwerte** (Zelle 5): `dropna()` auf das Spaltenpaar, also paarweiser Ausschluss, dann
  `N`, Mittelwert, `std(ddof=1)`, Median; Zeitwerte als `mm:ss` formatiert.
- **Abbildungen** (Zelle 7): je Messgröße ein Boxplot mit `showmeans=True`, `ylim(0, 105)`
  bei Prozentwerten.
- **Tests** (Zelle 11): Shapiro-Wilk auf der Differenz, Schwelle 0,05; ab 0,05 gepaarter
  `ttest_rel`, darunter `wilcoxon(differenz)`; Effektstärke `d = mean(Differenz) / std(Differenz, ddof=1)`
  mit Differenz = manuell − automatisch, also negativ, wenn die automatische Bedingung höher
  liegt. Testrichtung zweiseitig, Signifikanzschwelle 0,05.

## Gegenrechnung am 29.11.

Eigene Nachrechnung aus der Tabelle, gleiche Regeln (paarweiser Ausschluss, `ddof=1`):

| Messgröße | Bedingung | N | Mittelwert | SD | Median |
|---|---|---|---|---|---|
| Zeitaufwand (mm:ss) | manuell | 18 | 84:23 | 26:29 | 76:30 |
| Zeitaufwand (mm:ss) | automatisch | 18 | 51:56 | 56:10 | 28:00 |
| Vollständigkeit (%) | manuell | 16 | 85,74 | 8,02 | 85,26 |
| Vollständigkeit (%) | automatisch | 16 | 91,05 | 4,63 | 91,20 |
| Genauigkeit (%) | manuell | 16 | 89,36 | 6,18 | 89,65 |
| Genauigkeit (%) | automatisch | 16 | 95,35 | 3,97 | 96,55 |

Effektstärken der Differenz: **0,6029 / −0,7160 / −0,8125**, Differenzmittel 32,46 Min.
(Zeit), −5,31 Prozentpunkte (Vollständigkeit), −5,99 Prozentpunkte (Genauigkeit). Alle Werte
stimmen mit der Tabelle in `Entwurf/PDA_Do_Trung_WS26-27_Sitzung07.tex` überein; die
Zeitwerte in der Tabelle sind Einzelwerte (N = 19), die Auswertung braucht beide Bedingungen
und kommt deshalb auf 18.

## Was daran auffällt

- **Gemischte Bezugsgröße in der Zeile Gruppe 11.** `vollst_man` 0,666 und `vollst_auto` 0,952
  sind 14/21 und 20/21, also auf **N = 21** gerechnet; 0,783 und 0,870 sind 18/23 und 20/23,
  also auf **N = 23**. Die Tabelle führt nur `b1` und `b2`; welche Spalte C und welche D
  gehört, ist nach [[Offene Entscheidungen]] Punkt 7 noch offen. Für den Mittelwert der
  Zeile ist die Reihenfolge egal, die Bezugsgröße nicht: die
  gepoolte Vollständigkeit der Gruppe 11 geht mit 72,45 % (manuell) und 91,10 % (automatisch)
  ein, auf gemeinsamer Basis wären es 69,6 % und 87,0 %. Die Abweichung selbst ist in 3.2
  Frage 3 offengelegt, die Zusammenführung glättet sie aber.
  **Status: zu klären** — vor dem Abschlussbericht entscheiden, ob die Zeile auf N = 23
  umgerechnet oder die Abweichung als Limitation genannt wird.
- **Gruppe 19 fehlt**, Gruppe 20 hat `bewertende_unabhaengig = nein` und nur `b1`. Beides
  gehört in die Einschränkungen des Berichts.
- Das Skript enthält **keinen Text** für Frage 4 und 5 und keine fertige Ergebnistabelle als
  Ausgabe (  nur `Styler`). Der Textteil „Aufbereitung und Begründung", den Sebastian
  anbietet, existiert als Text also noch nicht im Skript.

## Was das für die eigene Fassung heißt

Die Zahlen der eigenen 4.1 sind mit seiner Tabelle **reproduzierbar**; es gibt keinen
Widerspruch zwischen seinem Stand und `…Sitzung07.tex`. Zu entscheiden bleibt, ob seine
Tabelle und sein Skript die gemeinsame Grundlage für den Abschlussbericht werden
([[Offene Entscheidungen]], Punkt 8).

## Sebastians eigene Abgabe zu 4.1 (07.12.2026)

Seine eigene Fassung liegt seit 07.12. als Textauszug in
`07_Woche-Portfolioabgabe/PDA_Stanzel_Sebastian_WS26-27_Sitzung07.txt`.

**Befund.** Inhaltlich ist sie mit dem Gruppendokument in `07_Woche`
(`Projektplanung Data Analytics.docx`) identisch, auch in den Kennwerten. Zwei Unterschiede:
die Zeitzeilen heißen dort **`(mm:ss)`** statt `(min)`, und Frage 5 (individueller Abschnitt)
enthält **keinen Text**, nur die Fußnotenliste.

**Folge für die eigene 4.1.** Keine Änderung nötig. Alle Kennwerte stimmen mit der eigenen
`.tex` überein: Mittelwerte, Standardabweichungen, Mediane, $N$ = 18 und 16, die drei
Shapiro-Wilk-Werte, die drei Test-p-Werte und Cohen's $d$ (0,6029 / −0,7160 / −0,8125).
Auch Testwahl (Wilcoxon beim Zeitaufwand, sonst gepaarter $t$-Test), Testrichtung
(zweiseitig) und die Einordnung der Effekte (mittel, mittel, groß) sind gleich. Die Einheit
`(mm:ss)` hatte die eigene Fassung bereits.
