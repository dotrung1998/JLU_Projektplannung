---
titel: "Abgabe Sitzung 07"
quelle: "Lecture/07_Woche-Portfolioabgabe"
stand: 2026-12-07
hash: 99775f820161
automatisch: true
---

> Automatisch eingelesen aus `Lecture/07_Woche-Portfolioabgabe` am 2026-12-07. Nicht bearbeiten —
> inhaltliche Arbeit gehört in die handgeschriebenen Notizen.

# Abgabe Sitzung 07 (Quelle)

Übungszettel 4.1, Abgabe 2026-12-08. Quelle: `07_Woche-Portfolioabgabe`

## Dateien

| Datei | Größe | Typ | Herkunft |
|---|---|---|---|
| `Abb_Boxplot_Genauigkeit.png` | 18 KB | PNG | Fremddatei |
| `Abb_Boxplot_Vollstaendigkeit.png` | 18 KB | PNG | Fremddatei |
| `Abb_Boxplot_Zeitaufwand.png` | 20 KB | PNG | Fremddatei |
| `PDA_Do_Trung_WS26-27_Sitzung07.pdf` | 238 KB | PDF | eigene Datei |
| `PDA_Do_Trung_WS26-27_Sitzung07.tex` | 7 KB | TEX | eigene Datei |
| `PDA_Stanzel_Sebastian_WS26-27_Sitzung07.txt` | 3 KB | TXT | Fremddatei |
| `Projektplanung Data Analytics.docx` | 63 KB | DOCX | Fremddatei |

> Eigene Datei vorhanden.

## Inhalt

### Abb_Boxplot_Genauigkeit.png

_Kein Text extrahiert (Bild). Inhalt noch nicht beschrieben — als offener Punkt im Vault vermerken._

### Abb_Boxplot_Vollstaendigkeit.png

_Kein Text extrahiert (Bild). Inhalt noch nicht beschrieben — als offener Punkt im Vault vermerken._

### Abb_Boxplot_Zeitaufwand.png

_Kein Text extrahiert (Bild). Inhalt noch nicht beschrieben — als offener Punkt im Vault vermerken._

### PDA_Do_Trung_WS26-27_Sitzung07.pdf

~~~~
Projektplanung Data Analytics
                        Übungszettel 4.1 – „Was sagen unsere Ergebnisse und was nicht?“, WiSe 2026/27
                                            Trung Do | Matrikelnummer: 8229831

Teil A – Aggregierte Ergebnisdarstellung
Frage 1: Aggregierte Messwerte aller Gruppen
Grundlage ist die Rohdatentabelle mit den Zeilen aller Gruppen. Je Messgröße gehen nur die Gruppen ein, die für beide
Bedingungen vollständige Werte geliefert haben. Deshalb unterscheidet sich N : beim Zeitaufwand sind es 18 Gruppen,
bei Vollständigkeit und Genauigkeit 16, weil zwei Gruppen keine vollständigen Bewertungen abgegeben haben. Fehlende
Werte werden nicht ersetzt.

                     Messgröße               Bedingung        N     Mittelwert     Standardabweichung     Median
                     Zeitaufwand (mm:ss)     manuell         18          84:23                    26:29      76:30
                     Zeitaufwand (mm:ss)     automatisch     18          51:56                    56:10      28:00
                     Vollständigkeit (%)     manuell         16          85,74                     8,02      85,26
                     Vollständigkeit (%)     automatisch     16          91,05                     4,63      91,20
                     Genauigkeit (%)         manuell         16          89,36                     6,18      89,65
                     Genauigkeit (%)         automatisch     16          95,35                     3,97      96,55


Frage 2: Visualisierung und wichtigste Befunde




        Boxplots der drei Messgrößen, getrennt nach Bedingung. Linie im Kasten: Median. Dreieck: Mittelwert. Kreise: Ausreißer.

Der Zeitaufwand liegt automatisch im Mittel und im Median deutlich unter der manuellen Bedingung, die Streuung ist
dort aber größer und zwei Gruppen liegen mit etwa 180 und 195 Minuten weit über dem Rest. Bei der Vollständigkeit
und der Genauigkeit dreht sich das Bild: Die automatische Fassung erreicht höhere Mittelwerte und höhere Mediane bei
kleinerer Streuung. Die drei Verteilungen sind in der manuellen Bedingung durchgehend breiter, die Unterschiede zwischen
den Bedingungen fallen bei der Genauigkeit am deutlichsten aus.

Teil B – Statistische Einordnung und Interpretation
Frage 3: Statistische Tests und Effektstärken
Vor jedem Test wurde die Normalität der Differenzen mit dem Shapiro-Wilk-Test geprüft. Beim Zeitaufwand liegt p =
0, 0459 unter 0,05, dort wird deshalb der Wilcoxon-Vorzeichen-Rang-Test verwendet. Bei den beiden Prozentgrößen ist
die Normalitätsannahme nicht verletzt, dort steht der gepaarte t-Test. Alle Tests sind zweiseitig, das Signifikanzniveau
liegt bei α = 0, 05. Die Effektstärke ist Cohen’s d mit der Signatur d = (Mmanuell − Mautomatisch )/SD, ein positiver Wert
bedeutet also einen höheren Wert in der manuellen Bedingung.

         Messgröße                N     Shapiro-Wilk (p)     Test                Richtung     p-Wert          d      signifikant
         Zeitaufwand (mm:ss)      18               0,0459    Wilcoxon            zweiseitig   0,0208    0,6029                ja
         Vollständigkeit (%)      16               0,2726    t-Test gepaart      zweiseitig   0,0118   −0, 7160               ja
         Genauigkeit (%)          16               0,4822    t-Test gepaart      zweiseitig   0,0054   −0, 8125               ja


Alle drei Unterschiede sind statistisch signifikant. Für den Zeitaufwand ergibt sich ein mittlerer Effekt, die automatische
Dokumentation spart im Durchschnitt rund 32 Minuten, was im Arbeitsalltag den Ausschlag geben dürfte. Bei der Voll-
ständigkeit liegt ebenfalls ein mittlerer Effekt vor, bei der Genauigkeit mit d = −0, 81 ein großer. Statistische Signifikanz
und praktische Bedeutung fallen hier zusammen, weil beide Kennwerte in dieselbe Richtung zeigen. Einschränkend gilt
für alle drei Tests die kleine Stichprobe. Ein signifikantes Ergebnis heißt bei N = 16 bis 18 nicht, dass der Effekt in jeder
Gruppe wiederkehrt.
Frage 4: Was die Daten tragen und was nicht
Sicher sagen lässt sich, dass die automatische Protokollierung in dieser Stichprobe schneller war und vollständigere sowie
genauere Protokolle erzeugt hat. Die drei in 2.2 formulierten Alternativhypothesen werden damit gestützt. Nicht tragen
die Daten die Aussage, dass die automatische Fassung grundsätzlich überlegen ist. Dagegen sprechen drei Punkte. Die
Verteilung der Gruppen ist nicht kontrolliert, es ist offen, wie viele Gruppen welches Werkzeug und welchen Prompt genutzt
haben. Die Bewertung der Vollständigkeit und der Genauigkeit ist auslegbar, die Inter-Rater-Reliabilität der Gruppe 11
zeigt das mit κ = 0, 06 für die manuelle Genauigkeit. Und der Zeitaufwand enthält die einmalige Einrichtung, die bei
routinehafter Nutzung an Gewicht verliert.
Für die gefundenen Unterschiede sind auch andere Erklärungen denkbar. Die Erfahrung der mitschreibenden Person kann
den manuellen Aufwand erhöhen. Die Werkzeugwahl kann die Qualität des Transkripts und damit Vollständigkeit und
Genauigkeit verschieben. Und die Reihenfolge, in der bewertet wurde, kann Urteile beeinflussen, weil die Bewertenden
beide Fassungen kennen. Für die ausgebliebenen Unterschiede, etwa bei einzelnen Gruppen mit sehr hoher manueller
Genauigkeit, ist die naheliegende Erklärung, dass eine geübte Person mit vertrauter Struktur des Meetings mitschreibt
und das Transkript des Werkzeugs Sprecherwechsel und Fachbegriffe verliert.

Individueller Abschnitt
Frage 5: Meine Rolle bei diesem Zettel
Meine Rolle war Person C, eine der beiden unabhängigen Bewertenden. In 3.2 habe ich beide Protokolle mit Schablone
A und Schablone B bewertet, ohne Abgleich mit Person D. Diese beiden Schablonen sind die Grundlage der Werte, die
Gruppe 11 in die Rohdatenzeile eingetragen hat, die aggregierte Tabelle mittelt sie mit der zweiten Bewertung. Für diesen
Zettel habe ich die aggregierte Tabelle gegen die Rohdatentabelle geprüft, vor allem die Bezugsgrößen N = 18 und N = 16
sowie die Trennung von Mittelwert
… (gekürzt)
~~~~
### PDA_Do_Trung_WS26-27_Sitzung07.tex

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

% Ultra-kompakte Abstände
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
\small Übungszettel 4.1 -- \enquote{Was sagen unsere Ergebnisse und was nicht?}, WiSe 2026/27 \\
\textbf{Trung Do} | Matrikelnummer: 8229831
\end{center}
\vspace{-4mm}
\noindent\rule{\textwidth}{0.3pt}

% Teil A
\section*{Teil A -- Aggregierte Ergebnisdarstellung}

\textbf{Frage 1: Aggregierte Messwerte aller Gruppen}

Grundlage ist die Rohdatentabelle mit den Zeilen aller Gruppen. Je Messgröße gehen nur die Gruppen ein, die für beide Bedingungen vollständige Werte geliefert haben. Deshalb unterscheidet sich $N$: beim Zeitaufwand sind es 18 Gruppen, bei Vollständigkeit und Genauigkeit 16, weil zwei Gruppen keine vollständigen Bewertungen abgegeben haben. Fehlende Werte werden nicht ersetzt.

\begin{table}[h]
\centering\small
\begin{tabular}{@{}llrrrr@{}}
\toprule
Messgröße & Bedingung & $N$ & Mittelwert & Standardabweichung & Median \\
\midrule
Zeitaufwand (mm:ss) & manuell & 18 & 84:23 & 26:29 & 76:30 \\
Zeitaufwand (mm:ss) & automatisch & 18 & 51:56 & 56:10 & 28:00 \\
Vollständigkeit (\%) & manuell & 16 & 85,74 & 8,02 & 85,26 \\
Vollständigkeit (\%) & automatisch & 16 & 91,05 & 4,63 & 91,20 \\
Genauigkeit (\%) & manuell & 16 & 89,36 & 6,18 & 89,65 \\
Genauigkeit (\%) & automatisch & 16 & 95,35 & 3,97 & 96,55 \\
\bottomrule
\end{tabular}
\end{table}

\textbf{Frage 2: Visualisierung und wichtigste Befunde}

\begin{figure}[h]
\centering
\includegraphics[width=0.32\textwidth]{Abb_Boxplot_Zeitaufwand.png}\hfill
\includegraphics[width=0.32\textwidth]{Abb_Boxplot_Vollstaendigkeit.png}\hfill
\includegraphics[width=0.32\textwidth]{Abb_Boxplot_Genauigkeit.png}

{\footnotesize Boxplots der drei Messgrößen, getrennt nach Bedingung. Linie im Kasten: Median. Dreieck: Mittelwert. Kreise: Ausreißer.}
\end{figure}

Der Zeitaufwand liegt automatisch im Mittel und im Median deutlich unter der manuellen Bedingung, die Streuung ist dort aber größer und zwei Gruppen liegen mit etwa 180 und 195 Minuten weit über dem Rest. Bei der Vollständigkeit und der Genauigkeit dreht sich das Bild: Die automatische Fassung erreicht höhere Mittelwerte und höhere Mediane bei kleinerer Streuung. Die drei Verteilungen sind in der manuellen Bedingung durchgehend breiter, die Unterschiede zwischen den Bedingungen fallen bei der Genauigkeit am deutlichsten aus.

\noindent\rule{\textwidth}{0.3pt}

% Teil B
\section*{Teil B -- Statistische Einordnung und Interpretation}

\textbf{Frage 3: Statistische Tests und Effektstärken}

Vor jedem Test wurde die Normalität der Differenzen mit dem Shapiro-Wilk-Test geprüft. Beim Zeitaufwand liegt $p = 0,0459$ unter 0,05, dort wird deshalb der Wilcoxon-Vorzeichen-Rang-Test verwendet. Bei den beiden Prozentgrößen ist die Normalitätsannahme nicht verletzt, dort steht der gepaarte $t$-Test. Alle Tests sind zweiseitig, das Signifikanzniveau liegt bei $\alpha = 0,05$. Die Effektstärke ist Cohen's $d$ mit der Signatur $d = (M_{\mathrm{manuell}} - M_{\mathrm{automatisch}})/SD$, ein positiver Wert bedeutet also einen höheren Wert in der manuellen Bedingung.

\begin{table}[h]
\centering\small
\begin{tabular}{@{}lrrlllrr@{}}
\toprule
Messgröße & $N$ & Shapiro-Wilk ($p$) & Test & Richtung & $p$-Wert & $d$ & signifikant \\
\midrule
Zeitaufwand (mm:ss) & 18 & 0,0459 & Wilcoxon & zweiseitig & 0,0208 & 0,6029 & ja \\
Vollständigkeit (\%) & 16 & 0,2726 & $t$-Test gepaart & zweiseitig & 0,0118 & $-0,7160$ & ja \\
Genauigkeit (\%) & 16 & 0,4822 & $t$-Test gepaart & zweiseitig & 0,0054 & $-0,8125$ & ja \\
\bottomrule
\end{tabular}
\end{table}

Alle drei Unterschiede sind statistisch signifikant. Für den Zeitaufwand ergibt sich ein mittlerer Effekt, die automatische Dokumentation spart im Durchschnitt rund 32 Minuten, was im Arbeitsalltag den Ausschlag geben dürfte. Bei der Vollständigkeit liegt ebenfalls ein mittlerer Effekt vor, bei der Genauigkeit mit $d = -0,81$ ein großer. Statistische Signifikanz und praktische Bedeutung fallen hier zusammen, weil beide Kennwerte in dieselbe Richtung zeigen. Einschränkend gilt für alle drei Tests die kleine Stichprobe. Ein signifikantes Ergebnis heißt bei $N = 16$ bis 18 nicht, dass der Effekt in jeder Gruppe wiederkehrt.

\textbf{Frage 4: Was die Daten tragen und was nicht}

Sicher sagen lässt sich, dass die automatische Protokollierung in dieser Stichprobe schneller war und vollständigere sowie genauere Protokolle erzeugt hat. Die drei in 2.2 formulierten Alternativhypothesen werden damit gestützt. Nicht tragen die Daten die Aussage, dass die automatische Fassung grundsätzlich überlegen ist. Dagegen sprechen drei Punkte. Die Verteilung der Gruppen ist nicht kontrolliert, es ist offen, wie viele Gruppen welches Werkzeug und welchen Prompt genutzt haben. Die Bewertung der Vollständigkeit und der Genauigkeit ist auslegbar, die Inter-Rater-Reliabilität der Gruppe 11 zeigt das mit $\kappa = 0,06$ für die manuelle Genauigkeit. Und der Zeitaufwand enthält die einmalige Einrichtung, die bei routinehafter Nutzung an Gewicht verliert.

Für die gefundenen Unterschi
… (gekürzt)
~~~~
### PDA_Stanzel_Sebastian_WS26-27_Sitzung07.txt

~~~~
**Projektplanung Data Analytics – Übungszettel 4.1**

**Teil A – Aggregierte Ergebnisdarstellung**

Frage 1:

| Messgröße | Bedingung | N[[1]](#footnote-1) | Mittelwert[[2]](#footnote-2) | Standardabweichung[[3]](#footnote-3) | Median[[4]](#footnote-4) |
| --- | --- | --- | --- | --- | --- |
| Zeitaufwand (mm:ss) | Manuell | 18 | 84:23 | 26:29 | 76:30 |
| Zeitaufwand (mm:ss) | Automatisch | 18 | 51:56 | 56:10 | 28:00 |
| Vollständigkeit (%) | Manuell | 16 | 85,74 | 8,02 | 85,26 |
| Vollständigkeit (%) | Automatisch | 16 | 91,05 | 4,63 | 91,20 |
| Genauigkeit (%) | Manuell | 16 | 89,36 | 6,18 | 89,65 |
| Genauigkeit (%) | Automatisch | 16 | 95,35 | 3,97 | 96,55 |

Frage 2:

**[Image]** **[Image]**

[Image]

Aus dem Boxplot für die Variable Zeitaufwand geht hervor, dass die automatisierte Protokollierung einen niedrigeren Mittelwert und Median als die manuelle Protokollierung aufweist. Ferner ist zu erkennen, dass die automatisierte Protokollierung eine deutlich höhere Streuung sowie zwei auffällige Ausreißer aufweist. Bei der Variable Vollständigkeit erzielt die automatische Protokollierung einen höheren Mittelwert und Median bei gleichzeitig geringerer Streuung. Die Variable Genauigkeit weist ebenfalls einen höheren Mittelwert und Median sowie eine geringere Streuung bei der automatischen Protokollierung auf.

**Teil B - Statistische Einordnung und Interpretation**

Frage 3:

| Messgröße | N | Shapiro-Wilk (p) | Test[[5]](#footnote-5) | Testrichtung | p-Wert | Cohen's d | Signifikant |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Zeitaufwand (mm:ss) | 18 | 0,0459 | Wilcoxon-Test | Zweiseitig | 0,0208 | 0,6029 | Ja |
| Vollständigkeit (%) | 16 | 0,2726 | Gepaarter t-Test | Zweiseitig | 0,0118 | -0,7160 | Ja |
| Genauigkeit (%) | 16 | 0,4822 | Gepaarter t-Test | Zweiseitig | 0,0054 | -0,8125 | Ja |

Der Unterschied bei der Variable Zeitaufwand ist statistisch signifikant. Cohen’s d zeigt einen mittleren Effekt. Die gemessene Zeitersparnis spricht somit für eine praktische Bedeutsamkeit. Der Unterschied bei der Variablen Vollständigkeit ist ebenfalls statistisch signifikant. Cohen’s d zeigt einen mittleren Effekt. Die Verbesserung kann somit im Arbeitsalltag praktisch bedeutsam sein. Der Unterschied der Variablen Genauigkeit ist ebenfalls statistisch signifikant. Cohen’s d zeigt einen großen Effekt. Die Verbesserung spricht für eine praktische Bedeutsamkeit.

Frage 4:

Es kann festgehalten werden, dass die Ergebnisse alle drei ursprünglich formulierten Alternativhypothesen stützen (siehe Übungszettel 2.2). Die automatische Protokollierung weist im Durchschnitt einen geringeren Zeitaufwand sowie eine höhere Vollständigkeit und Genauigkeit auf. Daraus lässt sich jedoch nicht ableiten, dass die automatische Protokollierung bei allen Gruppen überlegen ist. Aufgrund der geringen Stichprobengröße und des spezifischen Szenarios lassen sich die Ergebnisse nur bedingt verallgemeinern. Alternative Erklärungen für die Unterschiede könnten die verwendeten Werkzeuge, die Vorkenntnisse der Beteiligten sowie die Subjektivität der Bewertungen sein.

**Individueller Abschnitt**

Frage 5:

1.  Anzahl der Gruppen mit vollständigen Messwerten für beide Bedingungen je Messgröße [↑](#footnote-ref-1)

2.  [↑](#footnote-ref-2)

3.  [↑](#footnote-ref-3)

4.  [↑](#footnote-ref-4)

5.  Signifikanzniveau von a = 0,05 [↑](#footnote-ref-5)
~~~~
### Projektplanung Data Analytics.docx

~~~~
Projektplanung Data Analytics – Übungszettel 4.1

Teil A – Aggregierte Ergebnisdarstellung

Frage 1:

  ----------------- ------------- ------ --------------- ----------------------- -----------
      Messgröße       Bedingung    N[1]   Mittelwert[2]   Standardabweichung[3]   Median[4]

  Zeitaufwand (min)    Manuell      18        84:23               26:29             76:30

  Zeitaufwand (min)  Automatisch    18        51:56               56:10             28:00

   Vollständigkeit     Manuell      16        85,74               8,02              85,26
         (%)                                                                     

   Vollständigkeit   Automatisch    16        91,05               4,63              91,20
         (%)                                                                     

   Genauigkeit (%)     Manuell      16        89,36               6,18              89,65

   Genauigkeit (%)   Automatisch    16        95,35               3,97              96,55
  ----------------- ------------- ------ --------------- ----------------------- -----------

Frage 2:

[] []

[]

Aus dem Boxplot für die Variable Zeitaufwand geht hervor, dass die
automatisierte Protokollierung einen niedrigeren Mittelwert und Median
als die manuelle Protokollierung aufweist. Ferner ist zu erkennen, dass
die automatisierte Protokollierung eine deutlich höhere Streuung sowie
zwei auffällige Ausreißer aufweist. Bei der Variable Vollständigkeit
erzielt die automatische Protokollierung einen höheren Mittelwert und
Median bei gleichzeitig geringerer Streuung. Die Variable Genauigkeit
weist ebenfalls einen höheren Mittelwert und Median sowie eine geringere
Streuung bei der automatischen Protokollierung auf.

Teil B - Statistische Einordnung und Interpretation

Frage 3:

  ----------------- ---- -------------- --------------- -------------- -------- --------- -------------
          Messgröße    N   Shapiro-Wilk         Test[5]   Testrichtung   p-Wert Cohen's d   Signifikant
                                    (p)                                                   

        Zeitaufwand   18         0,0459   Wilcoxon-Test     Zweiseitig   0,0208    0,6029            Ja
            (mm:ss)                                                                       

    Vollständigkeit   16         0,2726       Gepaarter     Zweiseitig   0,0118   -0,7160            Ja
                (%)                              t-Test                                   

    Genauigkeit (%)   16         0,4822       Gepaarter     Zweiseitig   0,0054   -0,8125            Ja
                                                 t-Test                                   
  ----------------- ---- -------------- --------------- -------------- -------- --------- -------------

Der Unterschied bei der Variablen Zeitaufwand ist statistisch
signifikant. Cohen’s d zeigt einen mittleren Effekt. Die gemessene
Zeitersparnis spricht somit für eine praktische Bedeutsamkeit. Der
Unterschied bei der Variable Vollständigkeit ist ebenfalls statistisch
signifikant. Cohen’s d zeigt einen mittleren Effekt. Die Verbesserung
kann somit im Arbeitsalltag praktisch bedeutsam sein. Der Unterschied
der Variable Genauigkeit ist ebenfalls statistisch signifikant. Cohen’s
d zeigt einen großen Effekt. Die Verbesserung spricht für eine
praktische Bedeutsamkeit.

Frage 4:

Es kann festgehalten werden, dass die Ergebnisse alle drei ursprünglich
formulierten Alternativhypothesen stützen (siehe Übungszettel 2.2). Die
automatische Protokollierung weist im Durchschnitt einen geringeren
Zeitaufwand sowie eine höhere Vollständigkeit und Genauigkeit auf.
Daraus lässt sich jedoch nicht ableiten, dass die automatische
Protokollierung bei allen Gruppen überlegen ist. Aufgrund der geringen
Stichprobengröße und des spezifischen Szenarios lassen sich die
Ergebnisse nur bedingt verallgemeinern. Alternative Erklärungen für die
Unterschiede könnten die verwendeten Werkzeuge, die Vorkenntnisse der
Beteiligten sowie die Subjektivität der Bewertungen sein.

[1] Anzahl der Gruppen mit vollständigen Messwerten für beide
Bedingungen je Messgröße

[2] []

[3] []

[4] []

[5] Signifikanzniveau von a = 0,05
~~~~
