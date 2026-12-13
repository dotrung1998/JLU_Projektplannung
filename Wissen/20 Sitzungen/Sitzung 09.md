---
titel: Sitzung 09
stand: 2026-12-08
---

# Sitzung 9 — KI-Tools im akademischen Arbeiten I

**Di 08.12.2026.** Quelle: `PDA_Sitzung09_Board_linear_WiSe26-27_v1.pdf` (30 Seiten,
Hauptpfad Karte 1–20).

## Zwei organisatorische Punkte (Karte 3)

- Zwei Sitzungen zum Thema KI-Tools; die letzte Sitzung ist am **Di 15.12.2026**
  ([[Sitzung 10]]).
- **„Abgabe Gesamtportfolio bis Freitag, 15.01.2027.“** Das ist die jüngste Angabe im Kurs
  und der einzige Beleg mit Datum. [[Seminarplan]] führt in der Zeile zu Sitzung 10 noch den
  15.12.2026; maßgeblich ist das Board ([[Offene Entscheidungen]], Punkt 5).
- Die Evaluation des Seminars lief über einen Link in Stud.IP (Karte 20).

## Heute und in Sitzung 10 (Karte 3a)

Heute: Vorteile generativer KI-Tools, allgemeine Hinweise zum kompetenten und kritischen
Einsatz, Beispiele agentischer Werkzeuge (Claude Code, Hermes Agent). Sitzung 10: typische
Fallstricke, wie man die Nutzung dokumentiert, wie sich wissenschaftliches Arbeiten
verändert.

## Werkzeugklassen (Karte 5)

- Proprietäre Large Language Models (ChatGPT, Claude, Gemini).
- Open-Weights-Modelle (Qwen, DeepSeek, Mistral).
- Spezialisierte Drittanbieter-Tools (ScienceOS, Elicit, Perplexity).
- Agentische Werkzeuge (Claude Code, Codex, opencode, Hermes Agent): Sie bearbeiten
  selbstständig Dateien, führen Code aus und arbeiten mehrere Schritte nacheinander ab.

Rechtliche und wissenschaftsethische Fallstricke sind zu beachten; mehr dazu in Sitzung 10.

## Vorteile und die Illusion der Kompetenz (Karte 6)

Natürlichsprachliche Interaktion statt starrer Bedienung, Synthese über viele Quellen,
vereinfachter Zugang zu unstrukturierten Daten, hohe Geschwindigkeit und große Textmengen
ohne spezielle Technik. Aber: Diese Tools setzen **andere, neue Kompetenzen** voraus. Wer die
Ergebnisse nicht prüfen kann, gewinnt Geschwindigkeit und verliert Verlässlichkeit.

## Prompting (Karte 7, 10, 10a)

Das Verhalten eines LLM lässt sich durch die Eingabe steuern; jedes Modell reagiert anders auf
Format, Detailgrad und Struktur. Grundtechniken sind identifizierbar (Zero-Shot, Few-Shot,
Chain-of-Thought, Selbstkonsistenz), Experimentieren bleibt nötig.

Fünf Bausteine eines Prompts (Karte 10), Beispiel aus dem Gruppenprojekt (Karte 10a):

1. **Rolle** — „Du bist Statistik-Tutor in einem Masterseminar.“
2. **Kontext** — N Gruppen, je ein manuelles und ein automatisches Protokoll, ein Wertepaar
   für den Zeitaufwand.
3. **Aufgabe** — geeigneten Test vorschlagen und die Wahl begründen.
4. **Schritte** — zuerst die Voraussetzungen nennen, dann eine Alternative, falls sie
   verletzt sind.
5. **Format** — höchstens fünf Sätze, kein Code.

## Alignment, Chunking, Kontext (Karte 8, 9, 11, 11a)

- **Alignment-Problem:** Modell und Nutzer haben nicht zwangsläufig dasselbe Ziel. Modelle
  können keine Gedanken lesen; sie brauchen präzise Sprache. Das Problem verschiebt sich mit
  jeder Modellgeneration.
- **Chunking:** Nicht jede Information bekommt gleich viel Aufmerksamkeit. Aufgaben klein und
  klar abgrenzen und die Leistungsfähigkeit des Modells beachten.
- **Kontext:** ausreichend Kontext ist der entscheidende Hebel, nicht zu viel und nicht zu
  wenig. Der Nutzer sollte das Ziel und die nötigen Schritte schon kennen. Prompts frei von
  Suggestion formulieren.
- **Approximationsprinzip (Karte 11a):** Je genauer das Zielsignal beschrieben ist, desto
  besser das Ergebnis.

## Harness und Agent (Karte 11c, 11d, 13)

Ein Modell denkt („reasoning“). Zum Handeln braucht es eine Schnittstelle: den **Harness**
(Claude Code, Hermes, Codex, opencode). Er stellt Werkzeuge und Regeln bereit, verarbeitet
Ein- und Ausgabe, verwaltet das Kontextfenster und koordiniert die Schritte. Modell plus
Harness heißt **Agent**.

| | Chat | Agent |
|---|---|---|
| Ablauf | Frage und Antwort, jeder Schritt über den Nutzer | Schleife bis zur Erledigung oder Rückfrage |
| Werkzeuge | keine | Dateien, Terminal, Code ausführen |
| Nutzen und Risiko | sicherer, weniger Zeitgewinn | mehr Nutzen, mehr Risiko (Datenabfluss, ungewollte Befehle) |

Bereitgestellt werden im Kurs der JLU-KI-Chat, JLU-RAG, der JLU-API-Service für einen eigenen
Harness und die Academic Cloud (Karte 11b).

## AGENTS.md (Karte 12, 15)

`AGENTS.md` ist eine Kontextdatei für Agenten, ein README für Agenten. Sie legt Verhalten
fest: bei Unklarheit nachfragen statt annehmen, erst einen Plan vorschlagen, Unsicherheiten
und Widersprüche nennen, Annahmen offenlegen, erlaubte und verbotene Befehle definieren,
einfachste Lösung zuerst, nur das Angefragte ändern, Belege und Unsicherheit markieren.

Wichtig (Karte 15): Die `AGENTS.md` ist eine **Anweisung an das Modell, keine technische
Sperre**. Ein Modell kann Regeln übersehen. Deshalb zusätzlich die Freigabeabfrage des Harness
nutzen und nicht abschalten. Die Vorlage der Sitzung gilt für einen Startordner mit Hermes;
Hermes lädt die Datei nur aus diesem Ordner.

## Scaffold: sechs Regeln für saubere Arbeit mit KI (Karte 16)

1. Modell „erden“: Verhalten über Systemprompt definieren, Kontext bereitstellen, zum
   Beispiel die offizielle Dokumentation der genutzten Bibliothek.
2. Reproduzierbarkeit erzwingen: versionierte Skripte, Paketversionen, Umgebung und
   KI-Anteil dokumentieren.
3. Methodisches Vorgehen selbst planen; KI kann nur unterstützen. Keine Methode übernehmen,
   die man fachlich nicht begründen kann.
4. Aktive Fehlersuche: falsch zusammengeführte Datenquellen, doppelte Zeilen, fehlende Werte
   falsch behandelt, Datentypen nicht umgewandelt.
5. Ergebnisse **KI-unabhängig** validieren und Plausibilitätschecks durchführen.
6. Code lesbar halten: Vereinfachen, kommentieren, selbst nachvollziehen.

## Live-Demos (Karte 17, 18, 19, 19a)

Gezeigt wurden Claude Code und der Hermes Agent an der Auswertung des Mock-Datensatzes aus
Sitzung 7. Karte 19a nennt die Prüfpunkte des Menschen nach jedem Schritt: Modell richtig
genannt, Rechenregeln verstanden, Daten unverändert, Gruppenwerte plausibel, Voraussetzungen
geprüft, t-Werte wie in JASP, Zahlen im Text wie in der Skriptausgabe, Grenzen genannt. Das
Arbeitsprotokoll wächst mit und macht den Weg nachlesbar, nicht nur das Ergebnis.

## Was davon für die Abgabe zählt

- Das eigene Vorgehen bleibt eigenständig begründet: Testwahl, Vorzeichen der Differenz,
  Ausschluss fehlender Werte. Ein Agent darf rechnen, aber nicht entscheiden.
- Für das Portfolio wird die KI-Nutzung dokumentiert ([[Sitzung 08]], Karte 15;
  [[Portfolio-Vorgaben]]).
- Der Projektordner hat eine `AGENTS.md`; sie ist Anweisung, keine Sperre.
