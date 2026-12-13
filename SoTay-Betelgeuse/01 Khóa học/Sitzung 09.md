---
title: "Sitzung 09"
icon: "9️⃣"
order: 28
---

Buổi đầu của hai buổi về công cụ AI trong làm việc học thuật: lợi ích, cách viết prompt,
harness, AGENTS.md, và khi nào nên dùng chat khi nào dùng agent. Cũng là buổi công bố hạn
mới của portfolio. Đọc khi cần biết trường cho phép dùng AI thế nào và phải khai báo ra sao.

**Di 08.12.2026.** Quelle: `PDA_Sitzung09_Board_linear_WiSe26-27_v1.pdf` (30 Seiten,
Hauptpfad Karte 1–20). Inhalt auch in [[Board Sitzung 09 (Nguồn)]].

## Zwei organisatorische Punkte (Karte 3)

- Zwei Sitzungen zum Thema KI-Tools; die letzte Sitzung ist am **Di 15.12.2026**.
- **„Abgabe Gesamtportfolio bis Freitag, 15.01.2027."** Das ist die jüngste Angabe im Kurs
  und ersetzt das frühere Datum 15.12.2026 ([[Fristen]], [[Seminarplan]]).
- Die Evaluation des Seminars lief über einen Link in Stud.IP (Karte 20).

## Was behandelt wird (Karte 3a)

Heute: Vorteile generativer KI-Tools, allgemeine Hinweise zum kompetenten und kritischen
Einsatz, Beispiele agentischer Werkzeuge (Claude Code, Hermes Agent). Sitzung 10 am 15.12.:
typische Fallstricke, wie man die Nutzung dokumentiert, wie sich wissenschaftliches Arbeiten
verändert ([[Sitzung 10]]).

## Werkzeugklassen (Karte 5)

- Proprietäre Large Language Models (ChatGPT, Claude, Gemini).
- Open-Weights-Modelle (Qwen, DeepSeek, Mistral).
- Spezialisierte Drittanbieter-Tools (ScienceOS, Elicit, Perplexity).
- Agentische Werkzeuge (Claude Code, Codex, opencode, Hermes Agent): Sie bearbeiten Dateien,
  führen Code aus und arbeiten mehrere Schritte nacheinander ab.

Rechtliche und wissenschaftsethische Fallstricke sind unbedingt zu beachten — mehr dazu in
Sitzung 10.

## Vorteile und die Illusion der Kompetenz (Karte 6)

Natürlichsprachliche Interaktion statt starrer Bedienung, Synthese über viele Quellen,
vereinfachter Zugang zu unstrukturierten Daten, hohe Geschwindigkeit und große Textmengen
ohne spezielle Technik. Aber: Diese Tools verlangen **andere, neue Kompetenzen**. Wer die
Ergebnisse nicht prüfen kann, gewinnt Geschwindigkeit und verliert Verlässlichkeit.

## Prompting (Karte 7, 10, 10a)

Das Verhalten eines LLM lässt sich durch die Eingabe steuern; jedes Modell reagiert anders
auf Format, Detailgrad und Struktur. Grundtechniken sind identifizierbar, Experimentieren
bleibt nötig (Prompting Guide: Zero-Shot, Few-Shot, Chain-of-Thought, Selbstkonsistenz).

Fünf Bausteine eines Prompts (Karte 10a), Beispiel aus dem Gruppenprojekt:

1. **Rolle** — „Du bist Statistik-Tutor in einem Masterseminar."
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
- **Kontext:** ausreichend Kontext ist der entscheidende Hebel — nicht zu viel, nicht zu
  wenig. Der Nutzer sollte das Ziel und die nötigen Schritte schon kennen. Prompts frei von
  Suggestion formulieren.
- **Approximationsprinzip (Karte 11a):** Je genauer das Zielsignal beschrieben ist, desto
  besser das Ergebnis.

## Harness und Agent (Karte 11c, 11d, 13)

Ein Modell denkt („reasoning"). Zum Handeln braucht es eine Schnittstelle: den **Harness**
(Claude Code, Hermes, Codex, opencode). Er stellt Werkzeuge und Regeln bereit, verarbeitet
Ein- und Ausgabe, verwaltet das Kontextfenster und koordiniert die Schritte. Modell plus
Harness heißt **Agent**.

| | Chat | Agent |
|---|---|---|
| Ablauf | Frage und Antwort, jeder Schritt über den Nutzer | Schleife bis zur Erledigung oder Rückfrage |
| Werkzeuge | keine | Dateien, Terminal, Web |
| Nutzen und Risiko | sicher, weniger Zeitgewinn | mehr Nutzen, mehr Risiko (Datenabfluss, ungewollte Befehle) |

## AGENTS.md (Karte 12, 14, 15)

`AGENTS.md` ist eine Kontextdatei für Agenten, ein README für Agenten. Sie legt Verhalten
fest: bei Unklarheit nachfragen statt annehmen, erst einen Plan vorschlagen, Unsicherheiten
und Widersprüche nennen, Annahmen offenlegen, erlaubte und verbotene Befehle definieren,
einfachste Lösung zuerst, nur das Angefragte ändern, Belege und Unsicherheit markieren,
nach Erfolgskriterien arbeiten.

Wichtig (Karte 15): Die `AGENTS.md` ist eine **Anweisung an das Modell, keine technische
Sperre**. Ein Modell kann Regeln übersehen. Deshalb zusätzlich die Freigabeabfrage des
Harness nutzen und nicht abschalten.

## Scaffold: sechs Regeln für saubere Arbeit mit KI (Karte 16)

1. Modell „erden": Verhalten über Systemprompt definieren, Kontext bereitstellen
   (zum Beispiel offizielle Dokumentation der genutzten Bibliothek).
2. Reproduzierbarkeit erzwingen: versionierte Skripte, Paketversionen, Umgebung und
   KI-Anteil dokumentieren.
3. Methodisches Vorgehen selbst planen; KI kann nur unterstützen. Keine Methode übernehmen,
   die man fachlich nicht begründen kann.
4. Aktive Fehlersuche: falsch zusammengeführte Datenquellen, doppelte Zeilen, fehlende Werte
   falsch behandelt, Datentypen nicht umgewandelt.
5. Ergebnisse **KI-unabhängig** validieren, Plausibilitätschecks durchführen.
6. Code lesbar halten: KI neigt zu „bloat" und fragmentiertem Code. Vereinfachen,
   kommentieren, selbst nachvollziehen.

## Live-Demos (Karte 17, 18, 19, 19a)

- **JLU-KI-Chat** und JLU-API-Service als bereitgestellte Wege (Karte 11b).
- **Claude Code** wertet den Mock-Datensatz aus Sitzung 7 aus: Ordner mit `CLAUDE.md`, Plan
  lesen und korrigieren lassen, Skript schreiben und ausführen, Ergebnis mit Sollwerten
  abgleichen, Fehlersuche.
- **Hermes Agent** (Open Source, MIT, Nous Research) mit lokalem Modell (Qwen-4-35B-A3B,
  4-bit). Daten verlassen den Rechner nicht; lokale Modelle sind kleiner, langsamer und
  machen mehr Fehler.
- **Karte 19a** zeigt die Prüfpunkte des Menschen nach jedem Schritt: Modell richtig genannt?
  Rechenregeln verstanden? Daten unverändert? Gruppenwerte plausibel? Voraussetzungen
  geprüft? t-Werte wie in JASP? Zahlen im Text wie in der Skriptausgabe? Grenzen genannt?
  Das Arbeitsprotokoll wächst mit und macht den Weg nachlesbar, nicht nur das Ergebnis.

## Was davon für die eigene Abgabe zählt

- Das eigene Vorgehen bleibt eigenständig begründet: Testwahl, Vorzeichen der Differenz,
  Ausschluss fehlender Werte. Ein Agent darf rechnen, aber nicht entscheiden.
- Für das Portfolio: Die KI-Nutzung wird dokumentiert ([[Sitzung 08]], Karte 15).
- Der eigene Ordner hat eine `AGENTS.md`; sie ist Anweisung, keine Sperre.
