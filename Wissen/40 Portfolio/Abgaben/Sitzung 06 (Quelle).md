---
titel: "Abgabe Sitzung 06"
quelle: "Lecture/06_Woche-Portfolioabgabe"
stand: 2026-11-30
hash: 162e682e3083
automatisch: true
---

> Automatisch eingelesen aus `Lecture/06_Woche-Portfolioabgabe` am 2026-11-30. Nicht bearbeiten —
> inhaltliche Arbeit gehört in die handgeschriebenen Notizen.

# Abgabe Sitzung 06 (Quelle)

Übungszettel 3.2, Abgabe 2026-12-01. Quelle: `06_Woche-Portfolioabgabe`

## Dateien

| Datei | Größe | Typ | Herkunft |
|---|---|---|---|
| `IRR_Kappa_Notiz_3.2.md` | 5 KB | MD | Fremddatei |
| `PDA_Do_Trung_WS26-27_Sitzung06.pdf` | 210 KB | PDF | eigene Datei |
| `PDA_Do_Trung_WS26-27_Sitzung06.tex` | 8 KB | TEX | eigene Datei |
| `PDA_Stanzel_Sebastian_WS26-27_Sitzung06.docx` | 32 KB | DOCX | Fremddatei |
| `Projektplanung Data Analytics.docx` | 10 KB | DOCX | Fremddatei |

> Eigene Datei vorhanden.

## Inhalt

### IRR_Kappa_Notiz_3.2.md

~~~~
---
titel: IRR (Cohens κ) für Übungszettel 3.2
stand: 2026-11-22
status: berechnet
---

# IRR (Cohens κ) für Übungszettel 3.2

Arbeitsnotiz, **kein Teil der Abgabe**. Grundlage: [[Schablone_A_Vollstaendigkeit_PDA_WiSe26-27_Trung|Schablone A (C)]],
[[Schablone_B_Genauigkeit_PDA_WiSe26-27_Trung|Schablone B (C)]],
[[Schablone_A_Vollstaendigkeit_PDA_WiSe26-27_Dominik|Schablone A (D)]],
[[Schablone_B_Genauigkeit_PDA_WiSe26-27_Dominik|Schablone B (D)]]. Formeln:
[[Inter-Rater-Reliabilität]] (Sitzung 6, Karten 12–19).

## Ergebnis

| Variable | Protokoll | Po | N | κ | Landis/Koch |
|---|---|---:|---:|---:|---|
| Vollständigkeit | manuell | 65,2 % | 23 | **0,21** | fair |
| Vollständigkeit | automatisch | 100,0 % | 23 | **1,00** | almost perfect |
| Genauigkeit (linear gewichtet) | manuell | 58,3 % | 12 | **0,06** | slight |
| Genauigkeit (linear gewichtet) | automatisch | 92,5 % | 20 | **−0,07** | poor |

## Vollständigkeit (dichotom)

**Manuell, N = 23** (`Pe = (18·14 + 5·9)/23² = 0,5614`):

| | D sagt 0 | D sagt 1 | Summe |
|---|---:|---:|---:|
| C sagt 0 | 3 | 2 | 5 |
| C sagt 1 | 6 | 12 | 18 |
| Summe | 9 | 14 | 23 |

`Po = 15/23 = 65,2 %` · `κ = (0,6522 − 0,5614)/(1 − 0,5614) = 0,21`.

**Automatisch, N = 23** (`Pe = (20·20 + 3·3)/23² = 0,7732`):

| | D sagt 0 | D sagt 1 | Summe |
|---|---:|---:|---:|
| C sagt 0 | 3 | 0 | 3 |
| C sagt 1 | 0 | 20 | 20 |
| Summe | 3 | 20 | 23 |

`Po = 100 %` · `κ = 1,00`. Beide bewerten exakt dieselben 20 Inhalte als erfasst
(Item 8 und 22–23 fehlen bei beiden).

## Genauigkeit (drei Stufen, lineare Gewichte)

Nur die Schnittmenge der erfassten Inhalte, Stufen 1 / 0,5 / 0;
`Po,w = (n_gleich + 0,5·n_eine Stufe)/n`.

**Manuell, Schnittmenge 12** (Items 3, 4, 10, 12–17, 19–21): 4 exakt gleich, 6 eine Stufe
daneben, 2 zwei Stufen. `Po,w = (4 + 3)/12 = 58,3 %`; `Pe,w = 0,5556` → **κw = 0,06**.

**Automatisch, Schnittmenge 20** (Items 1–7 und 9–21): 17 exakt gleich, 3 eine Stufe
daneben (Nr. 1, 2, 9), keine zwei Stufen. `Po,w = (17 + 1,5)/20 = 92,5 %`;
`Pe,w = 0,930` → **κw = −0,07**: hohe Übereinstimmung, aber κ unter dem Zufallsniveau, weil
die Randverteilungen fast identisch sind (C 19×1 / 1×0,5, D 18×1 / 2×0,5). Das ist das
Kappa-Paradox aus Sitzung 6 (dort Po = 84,2 %, κ = −0,08).

## Die N-Frage: 21 gegen 23

D ließ die Items 22–23 (sechste Bachelorarbeit, nicht vorgestellt) leer und rechnete die
Vollständigkeit mit **N = 21** (14/21 = 66,6 %, 20/21 = 95,2 %). Der Messplan verlangt
**N = 23** und sagt: Ein Inhalt, der im Meeting nicht besprochen wurde, gilt in beiden
Protokollen als nicht erfasst. Mit 0 für 22–23 bei beiden Bewertenden gilt N = 23; die
Vollständigkeit manuell liegt dann bei 15/23 = **65,2 %** statt 66,6 %.

Der Einfluss auf κ ist nicht klein: auf Ds Basis N = 21 ist `Po = 13/21 = 61,9 %` und
`Pe = 0,619`, also **κ = 0,00**; auf der Messplan-Basis N = 23 ist **κ = 0,21**. Beide
Zahlen werden berichtet, damit die Abweichung nachvollziehbar bleibt. Die Rohdatenzeile
bleibt unverändert (Gruppenentscheidung).

Zweiter, kleinerer Befund: Ds Schablone B bewertet Item 8 automatisch mit 1, seine
Schablone A markiert Item 8 als nicht erfasst. Item 8 liegt nicht in der Schnittmenge
(C hat es nicht erfasst) und ändert κ deshalb nicht; die Abweichung ist dokumentiert.

## Textbaustein für 3.2 (Frage 2 / Frage 3)

> Die vier Werte der Inter-Rater-Reliabilität lassen sich nicht aus den Prozentwerten der
> Rohdatentabelle berechnen. Prozentwerte sind Randverteilungen: Sie zeigen, wie viele
> Inhalte eine Person als erfasst markiert hat, nicht aber, ob beide dieselben Inhalte
> markiert haben. Cohens κ hängt genau an dieser gemeinsamen Zuordnung; derselbe Prozentwert
> kann je nach Überlappung κ = 0,00 oder κ = 0,50 bedeuten. Gerechnet wurde deshalb auf der
> Ebene der Einzelurteile aus den Schablonen A und B. Dabei zeigte sich eine Abweichung von
> der Messvorgabe: Person D ließ die Items 22 und 23 (sechste Bachelorarbeit, nicht
> vorgestellt) leer und rechnete die Vollständigkeit mit N = 21; der Messplan verlangt
> N = 23, weil ein nicht besprochener Inhalt in beiden Protokollen als nicht erfasst gilt.
> Auf der gemeinsamen Basis N = 23 liegt die Vollständigkeit manuell bei 65,2 % statt
> 66,6 %, und κ steigt von 0,00 auf 0,21. Beide Zahlen werden berichtet, damit die
> Abweichung nachvollziehbar bleibt.

## Offen

- [ ] Ds Zustimmung zur gemeinsamen Basis N = 23 (Empfehlung: berichten, Abweichung nennen).
- [ ] Klärung Item 8 in Ds Schablone B (ändert κ nicht).
- [ ] Beschriftung `b1` / `b2` in der Rohdatenzeile: die `b2`-Spalte enthält die Werte von C.
~~~~
### PDA_Do_Trung_WS26-27_Sitzung06.pdf

~~~~
Projektplanung Data Analytics
                             Übungszettel 3.2 – „Wir setzen um und dokumentieren.“, WiSe 2026/27
                                            Trung Do | Matrikelnummer: 8229831

Teil A – Durchführung, Datenerhebung und Analyse
Frage 1: Ablauf und Zeitaufwand beider Protokollformen
Das Gruppenmeeting der Gruppe 11 fand am 22.11.2026 statt und dauerte 41 Minuten, es nahmen sechs Personen teil.
Die manuelle Fassung entstand während des Gesprächs, Person A schrieb live mit und arbeitete das Protokoll danach aus.
Die KI-gestützte Fassung entstand in drei Schritten, Person B richtete die Aufnahme mit Otter.ai ein, ließ das Transkript
von Gemini auswerten und arbeitete die erzeugte Fassung nach. Die Nachbearbeitung zählt in beiden Bedingungen zum
Zeitaufwand.

                                       Bedingung       Abschnitt               Dauer (min)
                                       Manuell         Mitschrift                        35
                                                       Nachbereitung                     63
                                                       Summe                             98
                                       Automatisch     Einrichtung                       30
                                                       Verarbeitung (Gemini)             10
                                                       Nachbearbeitung                   20
                                                       Summe                             60


Für die Einrichtung nennt das Protokoll von Person B 30 Minuten, im Conceptboard stehen 25 Minuten (Gruppenent-
scheidung vom 22.11.2026). Berichtet wird der Wert aus dem Protokoll, der automatische Aufwand liegt damit bei 60
Minuten.
Schwierigkeiten manuell. Die Beiträge waren nicht durchgehend gut zu verstehen, und gleichzeitiges Zuhören und Mit-
schreiben ließ kaum Raum zum Nachfragen. Mehrere Passagen mussten in der Nachbearbeitung rekonstruiert werden, was
den Zeitaufwand erklärt. Person A konnte sich nur eingeschränkt an der Diskussion beteiligen und stellte seine Bachelor-
arbeit nicht vor (Frage 3).
Schwierigkeiten automatisch. Die Aufnahme lief ohne Unterbrechung, aufwendig war die Auswahl eines kosten- und lizenz-
frei verfügbaren Werkzeugs. Eigennamen und seltene Begriffe erkennt die Aufnahme nur unzureichend, sie mussten in der
Nachbearbeitung geprüft werden.
Frage 2: Messwerte für Vollständigkeit und Genauigkeit sowie Inter-Rater-Reliabilität
Beide Protokolle wurden von Person C und Person D unabhängig mit Schablone A (Vollständigkeit) und Schablone B
(Genauigkeit) bewertet, ohne Abgleich untereinander. Die Zuordnung der Inhalte folgt dem Messplan mit N = 23.

                 Messgröße               Bedingung      Person C    Person D   Spanne         Po   N        κ
                 Vollständigkeit (%)     manuell             60,9       78,3      17,4    65,2 %   23    0,21
                 Vollständigkeit (%)     automatisch         86,9       86,9       0,0   100,0 %   23    1,00
                 Genauigkeit (%)         manuell             53,6       91,7      38,1    58,3 %   12    0,06
                 Genauigkeit (%)         automatisch         95,2       97,5       2,3    92,5 %   20   −0, 07

Die Inter-Rater-Reliabilität wurde auf der Ebene der Einzelurteile berechnet, nicht aus den Prozentwerten. Prozentwerte
sind Randverteilungen und sagen nichts darüber, ob beide Personen dieselben Inhalte markiert haben. Für die Vollstän-
digkeit ist κ ungewichtet, für die Genauigkeit linear gewichtet, weil dort drei Stufen vorliegen und nur die von beiden als
erfasst markierten Inhalte eingehen.
Schwierigkeiten. Die Kriterien „erfasst“ und „korrekt“ sind auslegbar. Ob ein Inhalt erkennbar vorkommt und ob eine
Wiedergabe korrekt oder nur leicht verzerrt ist, entscheidet die bewertende Person. Genau hier liegt die Ursache für die
großen Abstände in der manuellen Bedingung. Auffällig ist der automatische Fall bei der Genauigkeit. Die Übereinstim-
mung ist mit Po = 92, 5 % hoch, κ liegt mit −0, 07 aber unter dem Zufallsniveau, weil beide Personen fast identische
Randverteilungen erzeugt haben (Kappa-Paradox aus Sitzung 6).

Teil B – Reflexion des Vorgehens
Frage 3: Abweichungen vom Messplan und vom Vorgehen aus Übungszettel 3.1
• Fehlender Inhalt. Die Mitschrift band Person A so stark, dass er seine Bachelorarbeit nicht vorstellte. Die Items 22 und
  23 des Messplans kommen damit in keinem der beiden Protokolle vor. Das folgt aus dem Design und ist keine Panne,
  begrenzt aber die Vollständigkeit beider Fassungen strukturell.
• Grundgesamtheit der Vollständigkeit. Eine der beiden bewertenden Personen ließ die Items 22 und 23 leer und rechnete
  mit N = 21, also 66,6 % manuell und 95,2 % automatisch, κ = 0, 00. Der Messplan verlangt N = 23, weil ein nicht
  besprochener Inhalt in beiden Protokollen als nicht erfasst gilt. Auf der gemeinsamen Basis liegt die Vollständigkeit bei
  65,2 % manuell und 86,9 % automatisch, κ steigt von 0,00 auf 0,21. Beide Zahlen werden berichtet.
• Bewertung ohne Kalibrierung. In 3.1 war die Unabhängigkeit der beiden Bewertungen festgelegt, eine gemeinsame
  Kalibrierung am Beispiel nicht. Die Folge zeigt die manuelle Bedingung mit κ = 0, 21 für die Vollständigkeit und 0,06
  für die Genauigkeit.
Bei einer Wiederholung würde ich drei Dinge anders machen. Unverständliche Aussagen werden sofort nachgefragt oder
vom Moderator wiederholt, statt sie später zu rekonstruieren. Die Kriterien werden vor der Bewertung an zwei bis drei
Beispielinhalten gemeinsam geschärft, ohne die Unabhängigkeit der Urteile aufzugeben. Und die Bezugsgröße N wird
vorab für alle Beteiligten gleich festgelegt.
Frage 4: Projektplan aus 2.2 und tatsächlicher Verlauf
Der Plan stimmte in der Abfolge mit dem Verlauf überein. Meeting, Protokolle, Bewertung und Rohdaten folgten den vor-
gesehenen Schritten. Abweichend war die Auflösung der Zeitplanung, weil der Plan aus 2.2 die Arbeit in W
… (gekürzt)
~~~~
### PDA_Do_Trung_WS26-27_Sitzung06.tex

~~~~
\documentclass[a4paper,9pt]{article}

% Pakete
\usepackage[utf8]{inputenc}
\usepackage[ngerman]{babel}
\usepackage[T1]{fontenc}
\usepackage{geometry}
\usepackage{graphicx}
\usepackage{hyperref}
\usepackage{enumitem}
\usepackage{xcolor}
\usepackage{csquotes}
\usepackage{float}
\usepackage{booktabs}
\usepackage{array}

% Maximale Raumnutzung
\geometry{a4paper, left=1.2cm, right=1.2cm, top=1.2cm, bottom=1.2cm}

% Kompakte Abstände
\setlength{\parindent}{0pt}
\setlength{\parskip}{1pt}
\linespread{0.96}
\setlist[itemize]{nosep, leftmargin=*, topsep=0pt, parsep=0pt}
\setlist[enumerate]{nosep, leftmargin=*, topsep=0pt, parsep=0pt}

% Kompakte Überschriften
\usepackage{titlesec}
\titlespacing*{\section}{0pt}{3pt}{1pt}
\titlespacing*{\subsection}{0pt}{2pt}{1pt}
\titleformat{\section}{\normalfont\normalsize\bfseries}{\thesection}{1em}{}

\hypersetup{colorlinks=true, linkcolor=blue, urlcolor=blue, citecolor=blue}

\begin{document}
\pagestyle{empty}

% Titelbereich
\begin{center}
\textbf{\large Projektplanung Data Analytics} \\
\small Übungszettel 3.2 -- \enquote{Wir setzen um und dokumentieren.}, WiSe 2026/27 \\
\textbf{Trung Do} | Matrikelnummer: 8229831
\end{center}
\vspace{-4mm}
\noindent\rule{\textwidth}{0.3pt}

% Teil A
\section*{Teil A -- Durchführung, Datenerhebung und Analyse}

\textbf{Frage 1: Ablauf und Zeitaufwand beider Protokollformen}

Das Gruppenmeeting der Gruppe 11 fand am 22.11.2026 statt und dauerte 41 Minuten, es nahmen sechs Personen teil. Die manuelle Fassung entstand während des Gesprächs, Person A schrieb live mit und arbeitete das Protokoll danach aus. Die KI-gestützte Fassung entstand in drei Schritten, Person B richtete die Aufnahme mit Otter.ai ein, ließ das Transkript von Gemini auswerten und arbeitete die erzeugte Fassung nach. Die Nachbearbeitung zählt in beiden Bedingungen zum Zeitaufwand.

\begin{table}[h]
\centering\small
\begin{tabular}{@{}llr@{}}
\toprule
Bedingung & Abschnitt & Dauer (min) \\
\midrule
Manuell & Mitschrift & 35 \\
 & Nachbereitung & 63 \\
 & \textbf{Summe} & \textbf{98} \\
\midrule
Automatisch & Einrichtung & 30 \\
 & Verarbeitung (Gemini) & 10 \\
 & Nachbearbeitung & 20 \\
 & \textbf{Summe} & \textbf{60} \\
\bottomrule
\end{tabular}
\end{table}

Für die Einrichtung nennt das Protokoll von Person B 30 Minuten, im Conceptboard stehen 25 Minuten (Gruppenentscheidung vom 22.11.2026). Berichtet wird der Wert aus dem Protokoll, der automatische Aufwand liegt damit bei 60 Minuten.

\emph{Schwierigkeiten manuell.} Die Beiträge waren nicht durchgehend gut zu verstehen, und gleichzeitiges Zuhören und Mitschreiben ließ kaum Raum zum Nachfragen. Mehrere Passagen mussten in der Nachbearbeitung rekonstruiert werden, was den Zeitaufwand erklärt. Person A konnte sich nur eingeschränkt an der Diskussion beteiligen und stellte seine Bachelorarbeit nicht vor (Frage 3).

\emph{Schwierigkeiten automatisch.} Die Aufnahme lief ohne Unterbrechung, aufwendig war die Auswahl eines kosten- und lizenzfrei verfügbaren Werkzeugs. Eigennamen und seltene Begriffe erkennt die Aufnahme nur unzureichend, sie mussten in der Nachbearbeitung geprüft werden.

\textbf{Frage 2: Messwerte für Vollständigkeit und Genauigkeit sowie Inter-Rater-Reliabilität}

Beide Protokolle wurden von Person C und Person D unabhängig mit Schablone A (Vollständigkeit) und Schablone B (Genauigkeit) bewertet, ohne Abgleich untereinander. Die Zuordnung der Inhalte folgt dem Messplan mit $N = 23$.

\begin{table}[h]
\centering\small
\begin{tabular}{@{}llrrrrrr@{}}
\toprule
Messgröße & Bedingung & Person C & Person D & Spanne & $P_o$ & $N$ & $\kappa$ \\
\midrule
Vollständigkeit (\%) & manuell & 60,9 & 78,3 & 17,4 & 65,2\,\% & 23 & 0,21 \\
Vollständigkeit (\%) & automatisch & 86,9 & 86,9 & 0,0 & 100,0\,\% & 23 & 1,00 \\
Genauigkeit (\%) & manuell & 53,6 & 91,7 & 38,1 & 58,3\,\% & 12 & 0,06 \\
Genauigkeit (\%) & automatisch & 95,2 & 97,5 & 2,3 & 92,5\,\% & 20 & $-0,07$ \\
\bottomrule
\end{tabular}
\end{table}

Die Inter-Rater-Reliabilität wurde auf der Ebene der Einzelurteile berechnet, nicht aus den Prozentwerten. Prozentwerte sind Randverteilungen und sagen nichts darüber, ob beide Personen dieselben Inhalte markiert haben. Für die Vollständigkeit ist $\kappa$ ungewichtet, für die Genauigkeit linear gewichtet, weil dort drei Stufen vorliegen und nur die von beiden als erfasst markierten Inhalte eingehen.

\emph{Schwierigkeiten.} Die Kriterien \enquote{erfasst} und \enquote{korrekt} sind auslegbar. Ob ein Inhalt erkennbar vorkommt und ob eine Wiedergabe korrekt oder nur leicht verzerrt ist, entscheidet die bewertende Person. Genau hier liegt die Ursache für die großen Abstände in der manuellen Bedingung. Auffällig ist der automatische Fall bei der Genauigkeit. Die Übereinstimmung ist mit $P_o = 92,5\,\%$ hoch, $\kappa$ liegt mit $-0,07$ aber unter dem Zufallsniveau, weil beide Personen fast identische Randverteilungen erzeugt haben (Kappa-Paradox aus Sitzung 6).

\noindent\rule{\textwidth}{0.3pt}

% Teil B
\section*{Teil B -- Reflexion des Vorgehens}

\textbf{Frage 3: Abweichungen vom Messplan und vom Vorgehen aus Übungszettel 3.1}

\begin{itemize}
\item \emph{Fehlender Inhalt.} Die Mitschrift band Person A so stark, dass er seine Bachelorarbeit nicht vorstellte. Die Items 22 und 23 des Messplans kommen damit in keinem der beiden Protokolle vor. Das folgt aus dem Design und ist keine Panne, begrenzt aber die Vollständigkeit beider Fassungen strukturell.
\item \emph{Grundgesamtheit der Vollständigkeit.} Eine der beiden bewertenden Personen ließ die Items 22 und 23 leer und rechnete mit $N = 21$, also 66,6\,\% manuell und 95,2\,\% automatisch, $\kappa = 0,00$. Der Messplan verlangt $N = 23$, weil ein nicht besprochener Inhalt in beiden Protokollen als nicht erfasst gilt. Auf der gemeinsamen Basis liegt die Vollständigkeit bei 65,2\,\% manuell und 86,9\,\% automatisch, $\kappa$ steigt von 0,00 auf 0,21. Beide Zahlen werden berichtet.
\item \emph{Bewertung ohne Kalibrierung.} In 3.1 war die Unabhängigkeit der beiden
… (gekürzt)
~~~~
### PDA_Stanzel_Sebastian_WS26-27_Sitzung06.docx

~~~~
Projektplanung Data Analytics – Übungszettel 3.2

Teil A – Operationalisierung und Messbarkeit

Frage 1:

Die Zeit für die manuellen Mitschriften belief sich auf 35 Minuten. Die
Nachbereitung beanspruchte weitere 63 Minuten. Schwierigkeiten ergaben
sich insbesondere im Hinblick auf die Verständlichkeit der Teilnehmer
sowie das simultane Mitschreiben, was eine aufwändige Rekonstruktion
nicht verstandener Passagen in der Nachbereitung erforderlich machte.

Die Zeit für die Einrichtung des automatisierten Protokolls belief sich
auf 30 Minuten. Nach der automatischen Aufnahme mit Otter.ai (Pro Lite)
dauerte die Verarbeitung der Daten mittels Gemini 10 Minuten. Die
Nachbearbeitung belief sich auf zusätzliche 20 Minuten. Eine
Schwierigkeit bei der Erstellung des automatisierten Protokolls war es,
ein geeignetes kosten- und lizenzfreies Tool für die Aufnahme zu finden.
Eine weitere Schwierigkeit besteht darin, dass die automatische Aufnahme
Eigennamen und weitere seltene oder einzigartige Begriffe nur
unzureichend erkennt.

Frage 2:

  -----------------------------------------------------------------------
  Messgröße             Manuell                Automatisch
  --------------------- ---------------------- --------------------------
  Zeitaufwand           98 min[1]              60 min[2]

  Vollständigkeit C     60,9 %[3]              86,9 %[4]

  Vollständigkeit D     78,3 %[5]              86,9 %[6]

  Genauigkeit C         53,6 %[7]              95,2 %[8]

  Genauigkeit D         91,7 %[9]              97,5 %[10]
  -----------------------------------------------------------------------

+------------------------------------------------------------------------------+
| Inter-Rater-Reliabilität                                                     |
+=========================+=========================+==========================+
| Messgröße               | Manuell                 | Automatisch              |
+-------------------------+-------------------------+--------------------------+
| Vollständigkeit         | 0,21[11]                | 1,00[12]                 |
+-------------------------+-------------------------+--------------------------+
| Genauigkeit             | 0,06[13]                | -0,07[14]                |
+-------------------------+-------------------------+--------------------------+

Die Schwierigkeit lag an der Interpretation der Kriterien “erfasst” und
“korrekt”. Diese sind stark subjektiv von der jeweiligen Person
abhängig, was, wie in der Tabelle erkenntlich wird, zu stark
unterschiedlichen Ergebnissen, insbesondere bei der manuellen
Protokollierung, führen kann.

Teil B – Kritische Reflexion der Messqualität

Frage 3:

Schwierigkeiten zeigten sich bei der praktischen Durchführung des
manuellen Protokolls. Person A konnte sich aufgrund der simultanen
Erstellung nur eingeschränkt an den Inhalten sowie der Diskussion
beteiligen und teilte im Nachhinein mit, dass aufgrund von
Unverständlichkeiten einzelne Inhalte nicht Dokumentiert werden konnten.
Darüber hinaus war Person A so sehr damit beschäftigt, das Protokoll
manuell zu dokumentieren, dass er seine Bachelorarbeit nicht vorstellte.
Zudem wurde im Rahmen des Übungszettels 3.1 die Problematik von
subjektiven Bewertungen im Zusammenhang mit der Aufgabenstellung
angesprochen. Dies zeigte sich insbesondere an der Abweichung
unterschiedlicher Ergebnisse der manuellen Erfassung. Bei einer
Wiederholung der Durchführung sollte daher beachtet werden, dass bei
unverständlichen Aussagen unmittelbar eine Nachfrage erfolgt oder die
gesprochenen Inhalte bspw. durch den Moderator wiederholt werden.
Zusätzlich sollten die Bewertungskriterien vorab innerhalb der Gruppe
besprochen werden, um ein gemeinsames Verständnis zu generieren.

Frage 4:

Unser Projektplan stimmte weitestgehend mit der tatsächlichen
Durchführung überein. Abweichungen gab es lediglich hinsichtlich der von
uns vorab recht breiten zeitlichen Planung in Wochen. Aufgrund konkreter
Tagesfristen, insbesondere für die Eintragung der Rohdaten am
23.11.2026, mussten wir die zeitliche Planung präzisieren und die
einzelnen Arbeitsschritte detaillierter aufeinander abstimmen.

Individueller Abschnitt

Frage 5:

Bei der Bearbeitung dieses Übungszettels übernahm ich die Koordination
der Gruppenarbeit. Ich kümmerte mich um die Terminfindung, die Planung
und die Abstimmung der Aufgaben.  Im Zuge des wöchentlichen Meetings
übernahm ich die Moderation und sorgte für einen strukturierten Ablauf.
Bei der Bearbeitung der Aufgaben brachte ich Lösungsvorschläge ein.

[1] (35 + 63 = 98)

[2] (30 + 10 + 20 = 60)

[3] (N = 11 + 2*6 = 23; V = 14/23 = 0,609)

[4] (N = 11 + 2*6 = 23; V = 20/23 = 0,869)

[5] (N = 11 + 2*6 = 23; V = 18/23 = 0,783)

[6] (N = 11 + 2*6 = 23; V = 20/23 = 0,869)

[7] (5*1 + 5*0,5 + 4*0 = 7,5; G = 7,5/14 = 0,5357)

[8] (19*1 + 2*0,5 0*0 = 20; G = 20/21 = 0,952)

[9] (15*1 + 3*0,5 + 0*0 = 16,5; G = 16,5/18 = 0,9167)

[10] (19*1 + 1*0,5 + 0*0 = 19,5; G = 19,5/20 = 0,975)

[11] Pₒ = 15/23 = 0,652; Pₑ = 297/529 = 0,561; K = (0,652 − 0,561) / (1
− 0,561) ≈ 0,21

[12] Pₒ= 23/23 = 1,000; Pₑ = 409/529 = 0,773; K = (1,000 − 0,773) / (1 −
0,773) = 1,00

[13] Pₒ,w = 7/12 = 0,583; Pₑ,w = 80/144 = 0,556; Kw = (0,583 − 0,556) /
(1 − 0,556) ≈ 0,06

[14] Pₒ,w = 18,5/20 = 0,925; Pₑ,w = 372/400 = 0,930; Kw = (0,925 −
0,930) / (1 − 0,930) ≈ −0,07
~~~~
### Projektplanung Data Analytics.docx

~~~~
Übungszettel 3.2: „Wir setzen um und dokumentieren.“ Abgabe bis:
01.12.2026

Teil A – Operationalisierung und Messbarkeit

Frage 1: (QS durch Simon und Tianshu)

Die Zeit für die manuellen Mitschriften belief sich auf 35 Minuten. Die
Nachbereitung beanspruchte weitere 63 Minuten. Schwierigkeiten ergaben
sich insbesondere im Hinblick auf die Verständlichkeit der Teilnehmer
sowie das simultane Mitschreiben, was eine aufwändige Rekonstruktion
nicht verstandener Passagen in der Nachbereitung erforderlich machte.

Die Zeit für die Einrichtung des automatisierten Protokolls belief sich
auf 25 Minuten. Die Verarbeitung der Daten mittels Gemini dauerte 10
Minuten. Die Nachbearbeitung belief sich auf zusätzliche 20 Minuten. Die
Schwierigkeit bei der Erstellung des automatisierten Protokolls war es,
ein geeignetes kosten- und lizenzfreies Tool für die Aufnahme zu finden.

Frage 2: (QS durch Trung und Dominik)

  -------------------- --------------------- -------------------------
  Messgröße            Manuell               Automatisch

  Zeitaufwand          98 min[1]             55 min[2]

  Vollständigkeit C    60,9 %[3]             86,9 %[4]

  Vollständigkeit D    78,3 %[5]             87,0 %[6]

  Genauigkeit C        53,6 %[7]             95,2 %[8]

  Genauigkeit D        91,7 %[9]             97,5 %[10]
  -------------------- --------------------- -------------------------

+:-----------------------:+:-----------------------:+:-----------------------:+
| Inter-Rater-Reliabilität                                                    |
+-------------------------+-------------------------+-------------------------+
| Messgröße               | Manuell                 | Automatisch             |
+-------------------------+-------------------------+-------------------------+
| Vollständigkeit         | 0,21[11]                | 1,00[12]                |
+-------------------------+-------------------------+-------------------------+
| Genauigkeit             | 0,06[13]                | -0,07[14]               |
+-------------------------+-------------------------+-------------------------+

[1] (35 + 63 = 98)

[2] (25 + 10 + 20 = 55)

[3] (N = 11 + 2*6 = 23; V = 14/23 = 0,609)

[4] (N = 11 + 2*6 = 23; V = 20/23 = 0,869)

[5] (N = 11 + 2*6 = 23; V = 18/23 = 0,783)

[6] (N = 11 + 2*6 = 23; V = 20/23 = 0,869)

[7] (5*1 + 5*0,5 + 4*0 = 7,5; G = 7,5/14 = 0,5357)

[8] (19*1 + 2*0,5 0*0 = 20; G = 20/21 = 0,952)

[9] (15*1 + 3*0,5 + 0*0 = 16,5; G = 16,5/18 = 0,9167)

[10] (19*1 + 1*0,5 + 0*0 = 19,5; G = 19,5/20 = 0,975)

[11] Pₒ = 15/23 = 0,652; Pₑ = 297/529 = 0,561; K = (0,652 − 0,561) / (1
− 0,561) ≈ 0,21

[12] Pₒ= 23/23 = 1,000; Pₑ = 409/529 = 0,773; K = (1,000 − 0,773) / (1 −
0,773) = 1,00

[13] Pₒ,w = 7/12 = 0,583; Pₑ,w = 80/144 = 0,556; Kw = (0,583 − 0,556) /
(1 − 0,556) ≈ 0,06

[14] Pₒ,w = 18,5/20 = 0,925; Pₑ,w = 372/400 = 0,930; Kw = (0,925 −
0,930) / (1 − 0,930) ≈ −0,07

Die Schwierigkeit lag an der Interpretation der Kriterien “erfasst” und
“korrekt”. Diese sind stark subjektiv von der jeweiligen Person
abhängig, was, wie in der Tabelle erkenntlich wird, zu stark
unterschiedlichen Ergebnissen, insbesondere bei der manuellen
Protokollierung, führen kann.

Teil B – Kritische Reflexion der Messqualität

Frage 3: (QS durch alle)

Schwierigkeiten zeigten sich bei der praktischen Durchführung des
manuellen Protokolls. Person A konnte sich aufgrund der simultanen
Erstellung nur eingeschränkt an den Inhalten sowie der Diskussion
beteiligen und teilte im Nachhinein mit, dass aufgrund von
Unverständlichkeiten einzelne Inhalte nicht Dokumentiert werden konnten.
Zudem wurde im Rahmen des Übungszettels 3.1 die Problematik von
subjektiven Bewertungen im Zusammenhang mit der Aufgabenstellung
angesprochen. Dies zeigte sich insbesondere an der Abweichung
unterschiedlicher Ergebnisse der manuellen Erfassung. Bei einer
Wiederholung der Durchführung sollte daher beachtet werden, dass bei
unverständlichen Aussagen unmittelbar eine Nachfrage erfolgt oder die
gesprochenen Inhalte bspw. durch den Moderator wiederholt werden.
Zusätzlich sollten die Bewertungskriterien vorab innerhalb der Gruppe
besprochen werden, um ein gemeinsames Verständnis zu generieren.

Frage 4: (QS durch alle)

Unser Projektplan stimmte weitestgehend mit der tatsächlichen
Durchführung überein. Abweichungen gab es lediglich hinsichtlich der von
uns vorab recht breiten zeitlichen Planung in Wochen. Aufgrund konkreter
Tagesfristen, insbesondere für die Eintragung der Rohdaten am
23.11.2026, mussten wir die zeitliche Planung präzisieren und die
einzelnen Arbeitsschritte detaillierter aufeinander abstimmen.
~~~~
