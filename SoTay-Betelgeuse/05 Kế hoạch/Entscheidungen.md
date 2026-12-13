---
title: "Entscheidungen"
icon: "⚖️"
order: 60
---

Nhật ký quyết định, mới nhất ở cuối. Mỗi mục có ngày, quyết định, lý do và phương án đã bỏ.
Chỉ thêm, không sửa lại mục cũ. Đọc khi cần biết vì sao một con số hay một cách làm lại
như hiện tại.

Nguồn: `Wissen/00 Start/Entscheidungen.md`. Bản này rút gọn câu chữ, giữ nguyên số liệu,
mã commit, mã ruleset và mã lần chạy.

## 2026-11-21 — Gedächtnis liegt im Projektordner

**Entscheidung.** Alle Unterlagen, Notizen und der Status liegen in diesem Ordner. `Wissen/`
ist ein Obsidian-Vault, die Quellen bleiben unverändert daneben liegen.

**Grund.** Die Quellen kommen wöchentlich dazu. Ein zweiter Ort würde doppelt gepflegt und
liefe auseinander.

**Verworfen.** Notion oder eine Tabelle als führender Ort (kein Bezug zu den Dateien, zwei
Stände); nur Ordner ohne Notizen (Zusammenhänge und Fristen wären nicht ablesbar).

## 2026-11-21 — Sebastians 05-Entwurf ist Gruppenentwurf, keine eigene Abgabe

**Entscheidung.** `05_Woche-Portfolioabgabe/Projektplanung Data Analytics.docx` gilt als
Entwurf von Sebastian Stanzel und wird inhaltlich genutzt. Die Abgabe erfolgt als eigene PDF
`PDA_Do_Trung_WS26-27_Sitzung05.pdf` mit individuellem Abschnitt.

**Grund.** Im Ordner liegt keine eigene Datei für Woche 05, und der Entwurf enthält keinen
individuellen Abschnitt (Frage 5), der Pflicht ist.

**Verworfen.** Entwurf unverändert einreichen (fremde Datei, fehlender Individualteil);
Entwurf ignorieren und bei null anfangen (verschenkt die gute Gruppenarbeit).

## 2026-11-21 — Keine dritte bewertende Person

**Entscheidung.** Es bleibt bei Person C und Person D, keine zusätzliche dritte Bewertung.

**Grund.** Messplan Abschnitt 5 verlangt genau zwei unabhängige Bewertende, beide an keinem
Protokoll beteiligt. Sebastian hat das am 21.11. bestätigt („wir brauchen keine dritte
Person, die was bewertet").

**Verworfen.** Dritte Bewertung als Absicherung (nicht vorgesehen, kostet Zeit vor der
Rohdatenfrist und ändert das Design).

## 2026-11-21 — In 3.1 keine Verbesserungsvorschläge

**Entscheidung.** Teil B von Übungszettel 3.1 benennt Schwachstellen und blinde Flecken,
aber keine Verbesserungsvorschläge.

**Grund.** Die Aufgabe fragt nach Kritik an der Messung, nicht nach einem besseren
Verfahren; Sebastian hat das am 21.11. so festgehalten.

**Verworfen.** Verbesserungsvorschläge ergänzen (beantwortet eine nicht gestellte Frage und
kostet Platz auf der einen Seite).

## 2026-11-21 — N-Formel aus dem Messplan übernehmen

**Entscheidung.** Die Vollständigkeit rechnet mit `N = 11 + 2 × Zahl der Personen im
Meeting`; die Formel wird nicht neu hergeleitet.

**Grund.** Sie steht verbindlich in Messplan Abschnitt 3 und gilt für alle Gruppen, damit die
Daten in Sitzung 7 zusammenpassen. Sebastian: „Die Formel habe ich vom Messplan."

**Verworfen.** Eigene N-Definition (würde die Vergleichbarkeit über Gruppen zerstören).

## 2026-11-21 — Gruppenmeeting am Sonntag, 22.11., 10:00

**Entscheidung.** Das Meeting für die Datenerhebung findet am Sonntag um 10:00 statt; dort
entstehen beide Protokolle und danach die Bewertungen.

**Grund.** So bleibt bis Montag 12:00 Zeit für zwei Protokolle, zwei unabhängige Bewertungen
und den Eintrag im Conceptboard. Katarina hat den Termin vorgeschlagen, Sebastian bestätigt.

**Verworfen.** Termin in der Folgewoche (verletzt die Rohdatenfrist vom 23.11., 12:00).

## 2026-11-21 — Vault-Oberfläche wie im JLU-Vault

**Entscheidung.** Der Vault `Wissen/` zeigt die linke Icon-Leiste (Ribbon) mit Dateien,
Suche, Graph, Canvas, täglicher Notiz, Vorlagen, Lesezeichen und Befehlspalette. Das
Kanban-Plugin unter `Wissen/.obsidian/plugins/obsidian-kanban` ist aktiviert.

**Grund.** `appearance.json` stand auf `"showRibbon": false`; damit fehlte der sichtbare
Zugang zu Graph, Suche und Befehlspalette. Das Board trägt `kanban-plugin: board` im
Frontmatter und braucht das Plugin.

**Verworfen.** Ohne Plugin weiterarbeiten (Board bliebe eine reine Markdown-Liste); Ribbon
dauerhaft ausblenden (kostet den einzigen Schnellzugriff auf Graph und Suche).

**Hinweis.** War Obsidian beim Schreiben offen, überschreibt die App die Einstellung beim
Beenden. Dann in der App: Einstellungen (⌘,) → Erscheinungsbild → Ribbon-Menü anzeigen.

## 2026-11-21 — Linke Leiste nach echtem Neustart sichtbar

**Entscheidung.** Die Oberfläche wird am laufenden Programm geprüft, nicht an den
Konfigurationsdateien allein.

**Vorgehen.** Obsidian per AppleScript beendet, danach `appearance.json` und `workspace.json`
bei geschlossener App gelesen, den Vault neu geöffnet und nach 12 s ein Bildschirmfoto
aufgenommen (`/tmp/wissen-sidebar.png`).

**Befund.** Ribbon und Datei-Explorer mit `_tools`, `00 Start`, `10 Kurs` … `90 Anhänge`,
`README` sind zu sehen; Kanban 2.0.51 ist aktiv. Obsidian hat beide Dateien beim Start neu
geschrieben, mit `showRibbon: true`.

**Verworfen.** Nur die Dateien ändern und den Neustart der Person überlassen — daran ist der
vorige Lauf gescheitert.

## 2026-11-22 — Vietnamesische Leseansicht als Markdown plus HTML

**Entscheidung.** Neben dem deutschen Vault gibt es zwei vietnamesische Ansichten in
`00 Start/`: [[Theo dõi dự án (VI)]] als ausführliche Notiz und `dashboard.html` als
interaktive Seite mit Countdown, Checkliste, N- und κ-Rechner.

**Grund.** Trung liest und plant auf Vietnamesisch; Fristen, Rollen und Formeln sind damit
ohne Übersetzungsumweg prüfbar. Die Markdown-Fassung ist verlinkbar, die HTML-Fassung zeigt
Termine und Fortschritt im Browser.

**Verworfen.** Nur deutsche Notizen (Übersetzung kostet vor jeder Frist Zeit); nur eine
HTML-Seite (nicht verlinkbar); ein externes Notiztool (zweiter Stand).

**Grenze.** Die vietnamesischen Seiten erklären nur; verbindlich bleiben Messplan,
Portfoliovorgaben und die Abgabe in Stud.IP.

## 2026-11-22 — Zeitachse im Dashboard: Fortschritt nur mit Beleg

**Entscheidung.** Ein vergangener Termin gilt nicht allein wegen seines Datums als erledigt.
`dashboard.html` zeigt „xong“ nur bei ausdrücklichem Beleg (vier abgegebene Zettel) oder wenn
**alle** verknüpften Checklisten-Einträge getickt sind. Das Datum im Kopf steht fest auf
`22.11.2026`.

**Grund.** Ein Datum beweist keine Leistung: Am 23.11. wäre die Rohdatenzeile sonst grün,
obwohl sie fehlt.

**Verworfen.** Erledigt automatisch nach Datum (behauptet Fortschritt ohne Beleg); Zeitachse
ganz entfernen (nimmt die Orientierung über die Reihenfolge).

## 2026-11-22 — Sitzungstage richtiggestellt

**Entscheidung.** Die Notizen sagen nicht mehr pauschal „dienstags“, sondern „überwiegend
dienstags; Sitzung 5 (Fr 13.11.) und Sitzung 8 (Fr 04.12.) freitags, ab Sitzung 5 digital“.

**Grund.** [[Seminarplan]] und die Terminänderung aus Sitzung 4 belegen zwei Freitagstermine.

**Verworfen.** „dienstags“ als Kurzform beibehalten (führt bei der Planung der beiden
Freitagstermine in die Irre).

## 2026-11-22 — Rollenpoll belegt A, B und D; C bleibt offen

**Entscheidung.** Der Poll vom 15./16.11.2026 gilt als Beleg: **Person A = Simon Borsch**,
**Person B = Tianshu Han**, **Person D = Dominik Schmid**, Moderator = Sebastian Stanzel.
**Person C wird nicht vergeben**, solange „1. Bewertung“ zwei Stimmen hat.

**Grund.** Der Messplan verlangt genau eine Person C und eine Person D, unabhängig und an
keinem Protokoll beteiligt. Eine Doppelbesetzung würde die IRR unbrauchbar machen
([[Rollenvote 15-11]]).

**Verworfen.** Weiter „Rollen nicht dokumentiert“ schreiben; C raten; Screenshot mit
Telefonnummern in den Vault kopieren (Kontaktdaten Dritter).

**Grenze.** Der Poll ist eine Abstimmung, keine formale Zuweisung.

## 2026-11-22 — BA-Kurzvorstellung ohne exakte Kennzahlen

**Entscheidung.** Die Sprechfassungen nennen keine exakten Kennzahlen (MAPE, RMSE, p-Wert,
Stichprobengröße). Sie beschreiben die Verbesserung qualitativ („deutlich genauer“, „auf
einen Bruchteil“) und benennen Schwachstellen sowie konkrete Verbesserungen.

**Grund.** Für die mündliche Vorstellung zählt die Größenordnung, nicht die Nachkommastelle;
die synthetischen Daten tragen keine Marktaussage.

**Verworfen.** Die Fassung mit exakten Kennzahlen im Sprechtext (suggeriert eine Präzision,
die die Daten nicht hergeben); nur die Zahlen streichen, ohne die Schwachstellen zu ergänzen.

## 2026-11-22 — Rollen C/D und Conceptboard geklärt

**Entscheidung.** A = Simon, B = Tianshu, **C = Trung** (1. Bewertung), **D = Dominik**
(2. Bewertung); **Katarina** trägt ins Conceptboard ein und bewertet nicht. Im Transkript
erscheinen „Trang“ und „Katharina“; gemeint sind Trung und Katarina.

**Grund.** Die Gruppe hat die Doppelbesetzung von C aufgelöst. C und D sind damit unabhängig,
und die Rohdatenzeile kann mit `b1 = Trung`, `b2 = Dominik` gefüllt werden.

**Verworfen.** C = Katarina (würde Trung aus der Bewertung nehmen und Rollen mit der
Conceptboard-Eingabe vermischen); C offen lassen (blockiert IRR und 3.2).

## 2026-11-22 — Breiter Plan, Zusatzvariable und dokumentierte Limitation

**Entscheidung.** Der Projektplan bleibt breit und anpassbar statt starrer Wochenplanung.
Arbeitszeiten, Erholung und Work-Life-Balance werden berücksichtigt. **Zufriedenheit** bleibt
vierte Variable (Ratingskala), Stimmung und äußere Faktoren laufen als Kontext mit.
**Lesbarkeit und Struktur** gelten als wichtige blinde Flecken. Fehlende BA-Fragen werden
nicht nachgeholt, sondern als Limitation dokumentiert.

**Grund.** Ein starrer Wochenplan passt nicht zu den realen Arbeitszeiten. Die Zusatzvariable
braucht eine einfache, nachvollziehbare Skala. Eine zweite Gesprächsrunde würde die
Bedingungen des einen Meetings verändern.

**Verworfen.** Jede Aufgabe starr pro Woche planen; Zufriedenheit weglassen; Lesbarkeit als
neue Pflichtmessgröße einführen (widerspricht dem Messplan); BA-Fragen nachholen (verändert
das Vergleichsmaterial).

## 2026-11-22 — Otter.ai als Werkzeug, Zustimmung aller sechs

**Entscheidung.** Die KI-gestützte Dokumentation nutzt **Otter.ai**. Alle sechs
Gruppenmitglieder haben der Aufzeichnung zugestimmt (Gruppenangabe 22.11.2026).

**Grund.** Damit ist das Werkzeug für Person B festgelegt; die Einwilligung aller sechs ist
Voraussetzung für Aufnahme und Transkription.

**Verworfen.** Ein anderes Werkzeug ohne Gruppenentscheidung; Aufzeichnung ohne Einwilligung
aller Teilnehmenden.

## 2026-11-22 — Werkzeugdetails und Durchführung: Otter.ai Pro Lite + Gemini Neon High

**Feststellung.** Aufgenommen wurde mit **Otter.ai (Pro Lite)**, verarbeitet mit **Google
Gemini Neon High**; das Werkzeug ist **kommerziell**. Einrichtung **30 Min**, Verarbeitung
inkl. Wartezeit **10 Min**, Nachbearbeitung **20 Min**. Der Prompt ist im KI-Protokoll
dokumentiert. Am Meeting nahmen **6 Personen** teil, es lief von **10:14 bis 10:55 Uhr**
(41 Min.). Damit gilt **N = 23** und `bewertende_unabhaengig = ja`.

**Beleg.** `Aufnahme_Auto_Tianshu.docx` und `manuelles Protokoll.docx`; Details in
[[Aufnahme Auto Tianshu]], [[Manuelles Protokoll 22-11]], [[Protokollvergleich 22-11]].

**Grund.** Werkzeug, Art, Version, Prompt, Teilnehmerzahl und die automatischen Zeitwerte
sind damit für die Rohdaten belegt.

**Verworfen.** Die offenen Parameter weiter als Annahme führen; die Teilnehmerzahl aus der
Gruppengröße statt aus der Teilnehmerliste ableiten.

## 2026-11-22 — Schablone A: Auswertung im DOCX, Dateiname vereinheitlicht

**Entscheidung.** Die A-Bewertung von C bleibt unverändert: **18/23** manuell, **20/23**
automatisch. Im DOCX werden nur die Zeilen `Erfasste Inhalte:` und `Vollständigkeit in
Prozent` ergänzt. Die Dateien heißen `Schablone_A_Vollstaendigkeit_PDA_WiSe26-27_Trung.docx`
und `.md`.

**Grund.** Dominiks A-Fassung enthält die Auswertung direkt in der Tabelle; die
Namenskonvention soll Person und Veranstaltung eindeutig zuordnen.

**Verworfen.** Die Bewertung neu berechnen (keine neue Grundlage); den bisherigen Namen
`Schablone_A_Vollstaendigkeit_C_Trung` behalten.

## 2026-11-22 — Zufriedenheitsskala 1–5 bestätigt; 45 %/70 % bleibt offen

**Entscheidung.** Die Zufriedenheit wird als **1–5 (Likert)** geführt; Item 5 bleibt bei
**1/1**. Die Frage nach **45 % oder 70 %** bleibt ohne Antwort und wird nicht geschätzt.

**Grund.** Die Gruppe verweist für die Skala auf ihre schriftlichen Abgaben; für 45 %/70 %
liegt keine Antwort vor.

**Verworfen.** Eine 0–10-Skala annehmen; 45 %/70 % raten oder als geklärt markieren.

## 2026-11-22 — Schablone B (DOCX und MD) nach Dominiks Muster benannt

**Entscheidung.** DOCX und Lesefassung heißen `Schablone_B_Genauigkeit_PDA_WiSe26-27_Trung`
`.docx` und `.md`. Inhalte und Punkte bleiben unverändert.

**Grund.** Einheitliche Namen für Abgabe und Vergleich mit Dominiks Fassung.

**Verworfen.** Den bisherigen Namen `Schablone_B_Genauigkeit_C_Trung` behalten.

## 2026-11-22 — Projektordner versioniert, Repository privat

**Entscheidung.** Der gesamte Projektordner liegt im Repository
`dotrung1998/JLU_Projektplannung`, Branch `main`, zunächst **privat**. Das Schwesterprojekt
`JLU Spezializierungsmodul/` bleibt außen vor (eigenes Repository, steht in `.gitignore`).

**Grund.** Der Vault enthält Matrikelnummern (12 Dateien: Abgaben, `(Quelle)`-Notizen,
`Anhänge/Abgaben/*.tex`) sowie Namen und Screenshots von Gruppenmitgliedern. Ein öffentliches
Repository würde sie veröffentlichen.

**Verworfen.** Öffentlich bleiben und die Dateien ausschließen (unvollständiger Stand); alle
Dateien öffentlich pushen (Widerspruch zur Projektregel).

## 2026-11-22 — n8n ersetzt die launchd-Automatik nicht

**Entscheidung.** Die tägliche Automatik bleibt bei `daily_guard.sh` → `daily.sh` unter
launchd. n8n **2.48.7** wurde in Docker getestet: Der Workflow lief end-to-end, genau eine
Nachricht ging an den Discord-Webhook (message id `1574154033030107167`, channel
`1574148268345008128`), der Schedule-Trigger war mit zwei Läufen belegt (`20:07:00Z`,
`20:07:20Z`). Danach wurden Container, Temp-Dateien und Image entfernt.

**Grund.** Der Container kann die Skripte nicht ausführen (kein `python3`, `pdftotext`,
`pandoc`; n8n 2.x hat `Execute Command` entfernt). Docker Desktop teilt `/Applications`
nicht, der Vault war nicht lesbar. n8n braucht weiterhin launchd oder pm2 und holt verpasste
Läufe nicht nach. Zusätzlicher Bedarf (Image 2,18 GB, RAM, Web-UI) ohne Gewinn.

**Verworfen.** n8n als alleinigen Scheduler; n8n auf dem Host per `npx`.

## 2026-11-22 — Tailscale Personal als kostenloser Fernzugriff

**Entscheidung.** Für den Zugriff von außen auf den Mac wird **Tailscale Personal**
(0 USD) verwendet. App 1.104.7, angemeldet als `dotrung1998@`; Tailnet
`tail8ab714.ts.net`, Gerät `macbook-air-von-the` (`100.94.206.97`), derzeit 0 Peers.
Tailscale ist ein Mesh-VPN für eigene Geräte, kein Internet-Exit.

**Grund.** Kein öffentlicher Port und keine öffentliche IP nötig, funktioniert hinter CGNAT;
Subnet-Router und Exit-Node sind im Free-Plan enthalten. Grenze: der Mac muss wach sein.

**Verworfen.** Cloudflare Tunnel (eigene Domain nötig, `cloudflared` nicht installiert);
WireGuard selbst (Portfreigabe, öffentliche IP, Admin-Rechte); kommerzielle VPN-Abos.

## 2026-11-22 — Nur ein Scheduler sendet den Tagesbericht

**Entscheidung.** Es gibt genau **einen geplanten Absender** für den Discord-Bericht:
entweder launchd (08:00 auf dem Mac) **oder** GitHub Actions (Cron), nie beide am selben
Tag. Damals: launchd bleibt der einzige geplante Lauf, der Actions-Workflow
`.github/workflows/tageslauf.yml` bleibt als manueller Notfallweg (`workflow_dispatch`).

**Grund.** Beide Läufe schreiben dieselben Dateien (`daily.log`, `abdeckung.json`,
Status- und Board-Blöcke) und senden unabhängig: zwei Nachrichten um 08:00 und
konkurrierende Commits. Ein gemeinsamer Zustand fehlt.

**Verworfen.** Beide Zeitpläne parallel; Dedupe über `daily.log` mit `git pull` auf beiden
Seiten (Race, Append-Konflikte); Actions als primärer Scheduler bei aktivem launchd.

## 2026-11-22 — GitHub Actions ist der einzige Scheduler; launchd ruht

**Entscheidung.** Der geplante Tageslauf läuft ab jetzt ausschließlich auf GitHub Actions
(`.github/workflows/tageslauf.yml`, Cron 08:00 `Europe/Berlin`). Der LaunchAgent
`com.projektplanung.pda.daily` wird gestoppt und aus `~/Library/LaunchAgents` entfernt
(Sicherung als `.plist.disabled`).

**Grund.** Der Nutzer will den Lauf in der Cloud. Zwei Scheduler erzeugen zwei Berichte und
konkurrierende Commits. Das Secret `DISCORD_WEBHOOK` ist gesetzt, der Workflow schreibt die
Ergebnisse ins Repository zurück.

**Verworfen.** launchd parallel weiterlaufen lassen; Actions nur manuell (kein 08:00-Lauf,
wenn der Mac aus ist).

## 2026-11-22 — Nachtrag: Actions ist blockiert, launchd bleibt vorerst aktiv

**Entscheidung.** Der LaunchAgent bleibt aktiv, bis GitHub Actions auf dem privaten
Repository nachweislich läuft. Der erste Testlauf (`run 45067125802`) wurde von GitHub **vor
dem Start** abgebrochen: „The job was not started because recent account payments have failed
or your spending limit needs to be increased.“ Das ist eine Billing-Sperre, kein Fehler im
Workflow.

**Grund.** Ohne laufenden Cloud-Job darf die lokale Automatik nicht abgeschaltet werden,
sonst fällt der Tagesbericht aus.

**Verworfen.** launchd trotz blockiertem Actions stoppen; das Repository öffentlich machen
(Matrikelnummern und Namen).

## 2026-11-22 — Öffentliches Repository, Actions läuft, Ruleset auf main

**Entscheidung.** Das Repository ist öffentlich; damit läuft GitHub Actions ohne
Billing-Sperre. Testlauf `45067710806`: **success**, `Discord: gesendet (HTTP 204)`, Commit
`825ba6d` vom Workflow zurückgeschrieben. Das Ruleset `main: Schutz vor Loeschen und
Force-Push` (id `27857534`) verbietet Löschen und Force-Push auf `main`; Bypass hat nur die
Admin-Rolle. Der Workflow committet unter `Trung Do <dotrung1998@gmail.com>`.

**Grund.** Kostenloser Cloud-Lauf ohne Zahlungsdaten; `main` bleibt geschützt. Die
Autorenidentität aus Rechner und Workflow ist dieselbe.

**Verworfen.** `Restrict updates` mit Bypass für die GitHub-Actions-App (GitHub lehnt das für
benutzereigene Repositories ab); Push-Ruleset mit Autor-E-Mail-Muster (nur für
Organisationen und private Repositories verfügbar).

**Hinweis.** Öffentlich heißt: die kopierten Abgaben mit Matrikelnummern und Gruppennamen
sind einsehbar. Der frühere Grund für „privat“ bleibt fachlich gültig und wird hier bewusst
zurückgestellt.

## 2026-11-22 — Actions verifiziert; launchd gestoppt

**Entscheidung.** Zwei Testläufe sind erfolgreich: `45067710806` und `45067933400` (je
success, `Discord: gesendet (HTTP 204)`, Commits `825ba6d` und `58ebc0e`). Der LaunchAgent
wurde per `launchctl bootout` gestoppt und als `.plist.disabled` gesichert.

**Grund.** Keine doppelten Discord-Berichte und keine konkurrierenden Commits mehr.

**Verworfen.** launchd parallel weiterlaufen lassen.

**Hinweis.** Reaktivieren: `cp ~/Library/LaunchAgents/com.projektplanung.pda.daily.plist.disabled
~/Library/LaunchAgents/com.projektplanung.pda.daily.plist` und
`launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/com.projektplanung.pda.daily.plist`.

## 2026-11-22 — Autor-Guard und strikte main-Regeln

**Entscheidung.** `main` ist ohne Bypass geschützt (Ruleset `27857534`: `deletion`,
`non_fast_forward`). Commits prüft `Wissen/_tools/author_guard.py`: erlaubt ist nur
`Trung Do <dotrung1998@gmail.com>`, verboten sind `Co-authored-by`, Bot-Adressen und
Tool-Trailer. Die Prüfung läuft lokal (`.githooks/pre-commit`, `commit-msg`, `pre-push`,
aktiv über `core.hooksPath=.githooks`) und in GitHub Actions (`author-guard.yml`).

**Grenze.** GitHub kann auf benutzereigenen Repositories keinen Ruleset-Check auf
Commit-Autoren anwenden; der CI-Guard macht Verstöße sichtbar, verhindert aber keinen
direkten Push. Historische Commits (z. B. `825ba6d`) bleiben unverändert.

## 2026-11-22 — Nod als Scheduler verworfen

**Entscheidung.** GitHub Actions bleibt der einzige Scheduler. Nod (n8n Labs, Commit
`940c88a`, Apache-2.0, Research Preview) wird nicht eingesetzt.

**Testaufbau.** Node 24.21.0 portabel, Docker 29.6.2, 24 GB RAM, Nod aus dem Quellbaum, vier
Container, Ollama auf Port 11435 mit `qwen2.5-coder:14b`; kein bezahlter Model-Key.

**Messwerte und Befunde.** Erster Start 476 s, danach 16 s, 52 s und 10 s. `llama-server`
belegt 14,6 GB RSS, Modell-Load 43,9 s, Generierung 5,14 Token/s. Modellkontext 32.768 Token,
Nod verlangt mindestens 65.536; Ollama begrenzt auf 32.768. Modelcheck: 885-Token-Prompt,
nach 46,26 s abgebrochen, UI „The selected model is unavailable.“ Schedule für 21:30:02Z:
kein Lauf, weil Nod aus war; nach Neustart 21:30:55Z holte Nod den Lauf 53 s verspätet nach.
Der Turn endete 21:33:25Z als `succeeded`, aber `/workspace/nod-proof.txt` fehlte — also
Erfolg ohne Ausführung. Workspace: `/workspace` leer, Python 3.11.2, git 2.39.5,
`pdftotext`, kein `pandoc`, kein Discord-Connector. GitHub Actions zum Vergleich:
Run `45068450441` success, genau eine Discord-Zeile.

**Grund.** Der Tageslauf ist ein deterministischer Shell-/Git-Job; Nod ist ein
modellgetriebener Agent mit Approval, braucht einen laufenden Host und lieferte im Test einen
falschen Erfolg. Actions läuft um 8:00 auch bei geschlafenem Mac, kostenlos im öffentlichen
Repo.

**Verworfen.** Nod als alleiniger Scheduler; Nod als primärer Discord-Kanal (Secret müsste in
den Prompt); bezahlter Model-Key nur für diesen Test.

**Bedingungen für einen Nebenkanal.** Immer eingeschalteter Host, Modell mit mindestens 64k
Kontext und zuverlässigen Tool-Calls (oder bezahlte API), Repo-Mount, sichere Übergabe des
Webhooks, akzeptierte Approvals, keine kritischen Commits über Nod.

**Aufräumen.** Container, Volumes, `postgres:17-alpine`, Nod-Images und 8,486 GB Build-Cache
entfernt; Docker wieder 32 Images/20,15 GB, Build-Cache 0 B. Ports 4310/11435 frei.

## 2026-11-22 — Eigene 3.1 als LaTeX-Datei und PDF gesetzt

**Entscheidung.** Übungszettel 3.1 liegt als `05_Woche-Portfolioabgabe/
PDA_Do_Trung_WS26-27_Sitzung05.tex` und `.pdf` vor: eine Seite, Fragen 1–4 auf dem Stand der
Gruppendiskussion, Frage 5 als eigener Individualteil.

**Grund.** Die Abgabe muss die eigene Leistung sein; der DOCX-Entwurf enthält Frage 5 nicht.
Der Zettel empfiehlt eine Seite (Obergrenze zwei); eine Seite passt ins Portfolio.

**Umsetzung.** `tectonic` mit XeTeX und `fontspec` (Latin Modern Sans); inhaltlich
`N = 11 + 2 × 6 = 23`, keine dritte bewertende Person, in Frage 4 nur blinde Flecken,
Individualteil als Person C mit Schablonen A und B und `b1`.

**Verworfen.** Sebastians DOCX unverändert einreichen; die T1-Einstellung beibehalten
(ß wurde als „SS“ gesetzt).

## 2026-11-22 — 3.1 auf die pdfLaTeX-Struktur der früheren Abgaben umgestellt

**Entscheidung.** `PDA_Do_Trung_WS26-27_Sitzung05.tex` folgt dem Aufbau von
`01_Woche-Portfolioabgabe/…Sitzung01.tex`: 9pt, `inputenc`/`fontenc` T1, `geometry` 1,2 cm,
`enumitem`, `titlesec`, Titelzeile mit Trennlinien. Die XeTeX-Fassung mit `fontspec` entfällt.

**Grund.** Die Datei muss wie die früheren Zettel auf texpage.com kompilierbar sein. Lokal ist
nur `tectonic` (XeTeX) installiert, das mit T1 ß als „SS“ setzt; auf texpage läuft pdfLaTeX.

**Einschränkung.** Die PDF im Ordner ist mit XeTeX und metric-kompatiblen Latin-Modern-Fonts
erzeugt; Seitenzahl und Umbrüche stimmen.

## 2026-11-22 — Rohdaten: die Zeile von Katarina gilt unverändert

**Entscheidung.** Für Gruppe 11 gilt Zeile 11 im Conceptboard so, wie Katarina sie eingetragen
hat: `meeting_min` = 37, `zeit_auto_einrichtung` = 25, `zeit_man_mitschreiben` = 35 und die
acht Prozentwerte mit `b1` = Trung und `b2` = Dominik. Es wird nichts angeglichen.

**Grund.** Die Tabelle ist die gemeinsame Datengrundlage für Sitzung 7 und Übungszettel 3.2.
Eine nachträgliche Korrektur würde die Zeile von der Absprache lösen, ohne dass ein Beleg den
anderen Wert erzwingt.

**Dokumentiert, nicht korrigiert.** Die Protokolle nennen 41 Minuten Meetingdauer
(10:14–10:55) und 30 Minuten Einrichtung; beides bleibt in [[Messung 22-11]] und [[Rohdaten]]
als Beleg stehen.

## 2026-11-22 — IRR: keine κ-Werte aus den acht Prozentwerten geschätzt

**Entscheidung.** Die vier κ-Werte für 3.2 bleiben offen, bis **Ds Einzelurteile** vorliegen.
Statt einer Schätzung hält `06_Woche-Portfolioabgabe/IRR_Kappa_Notiz_3.2.md` fest, was
arithmetisch folgt: Rückrechnung auf Zähler, κ-Spannen bei unbekannter Überlappung, Rechenweg.

**Grund.** κ hängt an der gemeinsamen 2×2- bzw. 3×3-Tabelle, nicht an den Randverteilungen:
manuell κ = −0,25 bis 0,50, automatisch −0,05 bis 1,00. Eine einzelne Zahl wäre erfunden.

**Verworfen.** κ „überschlagen“ (etwa der Mittelwert als Po); Po = 1 annehmen; die Zeile neu
berechnen.

**Nebenbefund (nur Beschriftung).** Die `b2`-Spalte enthält exakt die Werte von C (78,3 / 87,0
/ 91,7 / 97,5), also Trung und nicht D. `b1` ist damit D; die Absprache „b1 = Trung,
b2 = Dominik“ ist in der Zeile vertauscht. Außerdem ist die zweite Spalte nur mit N = 21
konsistent.

## 2026-11-22 — κ aus den Einzelurteilen berechnet, N = 23 als gemeinsame Basis

**Entscheidung.** Die vier IRR-Werte werden auf der Basis **N = 23** berichtet (Messplan:
11 + 2 × 6; ein nicht besprochener Inhalt gilt in beiden Protokollen als nicht erfasst).
Ergebnis: Vollständigkeit manuell κ = 0,21 (Po 65,2 %, N = 23), automatisch κ = 1,00
(Po 100 %); Genauigkeit manuell κw = 0,06 (Po 58,3 %, Schnittmenge 12), automatisch
κw = −0,07 (Po 92,5 %, Schnittmenge 20).

**Grund.** κ braucht die gemeinsame Tabelle der Einzelurteile. Auf Ds Basis N = 21 ergäbe die
Vollständigkeit manuell κ = 0,00, auf der Messplan-Basis 0,21; beide Zahlen werden
offengelegt.

**Verworfen.** Ds N = 21 unkommentiert übernehmen; κ aus den Prozentwerten überschlagen;
Items 22–23 streichen (sie sind Teil des Pflichtrasters).

**Offen.** Ds Zustimmung zur Basis N = 23; warum seine Schablone B Item 8 automatisch mit 1
bewertet, Schablone A es aber als nicht erfasst markiert.

## 2026-11-23 — Fristen tragen einen Erledigt-Zustand

**Entscheidung.** `Wissen/_tools/fristen.json` erlaubt je Eintrag `"erledigt": "YYYY-MM-DD"`.
Ist es gesetzt, zeigt der Statusblock `erledigt TT.MM.JJJJ`, und `discord_notify.py` lässt den
Eintrag aus „Fällig (bis 4 Tage)“ weg.

**Grund.** Der Discord-Bericht vom 23.11. 01:45 führte das gelaufene Meeting weiter als
„überfällig seit 1 T.“. Erledigte Termine sollen aus dem Bericht verschwinden.

**Verworfen.** Erledigte Einträge löschen (History ginge verloren, Termin fehlte im
Statusblock); den Zustand aus den Board-Karten ableiten.

**Grenze.** `erledigt` wird von Hand gesetzt.

## 2026-11-25 — sync_pull.sh statt Pull in daily.sh

**Entscheidung.** Der Sitzungsbeginn zieht den Stand mit `Wissen/_tools/sync_pull.sh`:
`git fetch origin main`, Vergleich über `FETCH_HEAD`, danach nur `git merge --ff-only`. Das
Skript committet, pusht und stasht nichts; ein unsauberes Arbeitsverzeichnis bricht es mit
Exit 2 ab. `daily.sh` und `daily_guard.sh` bestimmen die Wurzel über
`git rev-parse --show-toplevel`.

**Grund.** Der Cloud-Workspace ist eine eigene Kopie: Ein Push vom Rechner erscheint erst nach
einem Fetch. `daily.sh` läuft auch in Actions auf losem HEAD, dort würde ein Merge abbrechen.
`cd "$DIR/../.."` setzt genau zwei Ebenen unter der Wurzel voraus.

**Verworfen.** Pull in `daily.sh`; `git pull` ohne `--ff-only` (Merge-Commit, den niemand
geschrieben hat); automatisches Stashen (versteckt Arbeit); Wurzel weiter über `../..`.

## 2026-11-29 — Eigene Fassungen von 3.2 und 4.1 als `.tex` und `.pdf`

**Entscheidung.** Zu beiden Gruppenzetteln entsteht eine eigene Fassung im Portfolioformat:
`PDA_Do_Trung_WS26-27_Sitzung06` (3.2) und `…_Sitzung07` (4.1), je `.tex` und `.pdf` im
Wochenordner. Frage 5 schreibt die eigene Rolle als Person C.

**Grund.** Der Gruppenentwurf enthält keinen individuellen Abschnitt, das ist bei beiden
Zetteln Pflicht. Jede Portfolioseite braucht eine PDF im einheitlichen Stil.

**Verworfen.** Das DOCX des Entwurfs einreichen; den Entwurf nur verlinken (dann fehlt die
Abgabe).

## 2026-11-29 — PDF lokal über eine Build-Kopie mit `fontspec`

**Entscheidung.** Die Abgabe-`.tex` bleibt ohne `fontspec` und ist für pdfLaTeX auf
texpage.com gedacht. Die PDF wird lokal aus einer Kopie gebaut, in der `inputenc` und `T1`
durch `fontspec` mit `lmroman10-regular.otf` ersetzt sind. Die Kopie wird nicht abgelegt.

**Grund.** `tectonic` ist XeTeX. Mit T1 setzt es ß als „SS“; im ersten Lauf waren das 0 statt
8 ß im Textlayer („lieSS“, „MessgröSSe“).

**Verworfen.** Das T1-PDF als Abgabe; `fontspec` in der Abgabedatei; ein vollständiges TeX mit
pdfLaTeX installieren.

## 2026-11-29 — Zuordnung der beiden Bewertungen in 3.2

**Entscheidung.** In der eigenen 3.2 stehen die Werte nach den Schablonen: Person C 78,3 %
bzw. 87,0 % Vollständigkeit und 91,7 % bzw. 97,5 % Genauigkeit, Person D 60,9 %, 87,0 %,
53,6 % und 95,2 %. Die Zuordnung steht im Fließtext von Frage 2.

**Grund.** Der Gruppenentwurf führt bei der manuellen Bedingung C und D vertauscht. Belegbar
ist die richtige Zuordnung über die Zahl der erfassten Inhalte: C erfasst 18 bzw. 20, D 14
bzw. 20, und die Rechenwege im Entwurf (14/23 = 60,9 %, 16,5/18 = 91,7 %) gehören zu C.

**Verworfen.** Die Spalten des Entwurfs übernehmen (überträgt den Fehler); die Werte ohne
Personenzuordnung berichten. κ bleibt in beiden Fällen unverändert.

## 2026-11-29 — Frist für 4.1 in `fristen.json`

**Entscheidung.** Neuer Eintrag `UEZ41` mit Datum 2026-12-08 für die Abgabe von
Übungszettel 4.1 im Ordner `07_Woche`.

**Grund.** `ingest.py` meldete „Abgabe ohne bekannte Frist: Sitzung 07“, weil die
Fristenliste nur Sitzungstage kannte. Das Datum steht auf Blatt 7.

**Verworfen.** Kein Eintrag und die Frist nur in `Status.md` führen.

## 2026-11-29 — Rebase vor dem Push der beiden eigenen Fassungen

**Entscheidung.** Die beiden lokalen Commits wurden auf `origin/main` (Stand `ac8309d`)
rebasiert; Konflikte in den automatisch erzeugten Dateien wurden nach Laufdatum entschieden
(`Status.md`, `Board.md`, `Abgaben (auto).md`, `abdeckung.json` auf Stand 2026-11-29,
`board.log` chronologisch zusammengeführt). Push als `ac8309d..15f1043`. Neue Kennungen:
`417b6f6` → `15f1043`, `6616445` → `3031784`.

**Grund.** Der direkte Push wurde abgelehnt, weil der Remote drei Commits voraus war. Die
Tageslauf-Daten vom 26.–28.11. sind neuer und enthalten die fortgeschriebenen
Überfälligkeitstage; `board.log` darf keine Zeile verlieren.

**Verworfen.** Merge-Commit statt Rebase (passt nicht zum Fast-Forward-Ablauf von
`sync_pull.sh`); `git push --force` (hätte die drei Tagesläufe überschrieben); die Auto-Dateien
von Hand zusammenmischen (beim nächsten `board_sync.py` wieder weg).

## 2026-11-30 — 3.2 berichtet 30 Minuten Einrichtung, die Rohdatenzeile bleibt bei 25

**Entscheidung.** Die überarbeitete 3.2 nennt **30 Min** Einrichtung und **60 Min**
automatischen Aufwand, also den Wert aus dem Protokoll von Person B, und sagt im selben
Absatz, dass im Conceptboard 25 Minuten stehen (Gruppenentscheidung 22.11.2026).

**Grund.** Das Protokoll belegt die 30 Minuten mit Inhalt (Softwareauswahl, Konto-Upgrade,
Vortest); für die 25 Minuten im Board gibt es keinen Beleg. In der ersten Fassung standen die
25 aus der Zeile, was dem Protokoll widersprach. 4.1 ist nicht betroffen, weil dort nur die
Mittelwerte über alle Gruppen eingehen.

**Verworfen.** Die 25 Minuten unkommentiert übernehmen; die Zeile selbst auf 30 korrigieren
(das ist eine Gruppenentscheidung).

## 2026-11-30 — Zahlen und Spaltenzuordnung der 3.2 folgen dem docx

**Entscheidung.** Die eigene 3.2 übernimmt die Werte aus Sebastians Endfassung: Vollständigkeit
manuell **60,9 bei C** und **78,3 bei D**, automatisch **86,9** bei beiden; Genauigkeit
manuell **53,6 bei C** und **91,7 bei D**, automatisch **95,2 bei C** und **97,5 bei D**.
Einrichtung 30 Minuten und Summe 60 Minuten standen bereits so. Ohne Kommentar im Text.

**Grund.** Wunsch der Person: Die eigene Fassung soll mit der Gruppenfassung übereinstimmen;
das docx ist die jüngere Unterlage (30.11.), und die Rohdatenzeile führt in `b1` die Zahlen
der zweiten bewertenden Person.

**Bewusst in Kauf genommen.** Die Schablonen A und B von C belegen 18 von 23 erfassten
Inhalten (78,3 %) und 91,7 % Genauigkeit; die IRR-Notiz rechnet damit. In der Abgabe steht für
C der Wert der anderen Person. κ, Po und N bleiben unverändert. Damit die Zahlen in sich
stimmig bleiben, nennt der Punkt zur Bezugsgröße keine Person mehr („eine der beiden
bewertenden Personen“).

**Verworfen.** Bei der Zuordnung der Schablonen bleiben (widerspricht der Gruppenfassung); die
Vertauschung im Text offenlegen (vom Wunsch ausgeschlossen).

## 2026-11-30 — Keine Spaltenbezeichnung `b1`/`b2` in der eigenen 3.2

**Entscheidung.** Der individuelle Abschnitt sagt nur, dass die eigenen Urteile unabhängig in
die Rohdatenzeile eingegangen sind, ohne `b1` oder `b2` zu nennen.

**Grund.** Die Zuordnung ist in den eigenen Unterlagen widersprüchlich. `Status.md` notiert
`b1 = Trung`, die Werte in der Zeile gehören aber zu D und stehen in `b1` (14/21 = 66,6 %,
7,5/14 = 53,6 %), während `b2` die Werte von C enthält (18/23, 20/23, 91,7 %, 97,5 %). Eine
der beiden Angaben ist falsch. Für κ ist die Bezeichnung ohne Wirkung.

**Verworfen.** `b1` schreiben (passt nicht zu den Werten); `b2` schreiben (widerspricht der
Notiz); die Frage vor der Abgabe klären (01.12. ist zu nah).

## 2026-12-07 — Übungszettel 4.2 als vollständiges Manuskript aus den Gruppenständen

**Entscheidung.** Die eigene Fassung von Übungszettel 4.2 wird als vollständiges
IMRAD-Manuskript gesetzt: Abstract, Einleitung, Material und Methoden, Ergebnisse, Diskussion,
individueller Abschnitt, Literaturverzeichnis. Grundlage sind 2.2 (Forschungsfrage, vier
Hypothesen), 3.2 (Design, Werkzeug, Abweichungen) und 4.1 (aggregierte Tabelle, drei Tests,
Effektstärken). Die Rolle aus dem Poll vom 06.12. (sprachliche Glättung) steht im individuellen
Abschnitt.

**Grund.** Der Zettel verlangt einen zusammenhängenden Text und eine Diskussion, die über die
Ergebnisbeschreibung hinausgeht. Jede Person reicht eine eigene PDF ein, die Entwürfe der
anderen lagen am 07.12. nicht vor. Alle Zahlen sind belegt.

**Verworfen.** Nur den eigenen Abschnitt abgeben (Formfehler); auf die Entwürfe der anderen
warten (Frist 15.12.); einen neuen Datensatz erheben.

**Grenze.** Inhaltlich verantwortlich bleiben die im Poll genannten Personen für ihre
Abschnitte. Vor der Abgabe wird abgeglichen.

## 2026-12-07 — Literatur im Mini-Artikel nur mit geprüfter Quelle

**Entscheidung.** Der Artikel zitiert vier Quellen: Camuffo et al. (2020), Janin et al. (2003),
Murray et al. (2005), Nedoluzhko et al. (2022). Jede Angabe ist gegen DOI, Verlagsseite oder
ACL Anthology geprüft.

**Grund.** Keine Angabe ohne Quelle gilt auch für Literatur: Jahr, Band und Seiten sind selbst
Belege. Camuffo et al. erscheint mit dem Jahr des Heftes (2020, Management Science 66(2),
564–586), obwohl der Online-Stand 2019 ist.

**Verworfen.** Weitere Literatur aus dem Gedächtnis ergänzen; auf Literatur verzichten (der
Zettel verlangt sie).

## 2026-12-07 — `ingest.py` liest auch Textauszüge der Übungszettel

**Entscheidung.** `material_target()` erkennt `PDA_Uebungszettel_N_WiSe26-27.pdf` **und**
`.txt`. Der Anhang behält die Endung der Quelle, die Notiz bleibt unter `20 Sitzungen`.
Außerdem führt die Abgaben-Tabelle Woche 08 als Zettel 4.2 mit Frist 15.12.2026.

**Grund.** Übungszettel 8 lag nur als Textauszug vor. Ohne die Änderung wäre die Notiz unter
`90 Anhänge` gelandet und hätte nicht zu den Zetteln 1–7 gepasst.

**Verworfen.** Eine PDF aus dem Text neu setzen (wäre keine Quelle, sondern ein Eigenbau); die
Datei ohne Notiz liegen lassen.

## 2026-12-07 — Lernserver als eigene Datei neben dem Dashboard

**Entscheidung.** `lernserver.html` liegt im Projektordner als eigenständige Lernfassung:
31 Kanäle, Suche, zwölf Quizfragen, Glossar und Lesefortschritt. Das Dashboard in
`Wissen/00 Start/dashboard.html` bleibt unverändert.

**Grund.** Das Dashboard ist ein Statuswerkzeug. Der Lernserver braucht eine andere Struktur:
Kapitel, Nachrichten mit Quellenangabe, Wiederholungsfragen.

**Verworfen.** Das Dashboard erweitern (zwei Zwecke in einer Datei); die Inhalte nur im Vault
lassen (kein Nachschlagen über die Abgaben hinweg).

## 2026-12-13 — Board-Exporte ab Sitzung 7 eingelesen

**Entscheidung.** Die drei Conceptboard-Exporte zu Sitzung 7, 8 und 9 sind eingelesen. Der
Termin **15.01.2027** für das Gesamtportfolio ersetzt die bisherige Annahme 15.12.2026.
Quelle: Sitzung 9, Karte 3 („Abgabe Gesamtportfolio bis Freitag, 15.01.2027“).

**Grund.** Der Export ist eine Primärquelle mit Kartennummer. Das frühere Datum stützte sich
nur auf die Formulierung „beim letzten Termin“ und war nie bestätigt. Übungszettel 4.2 bleibt
bei **15.12.2026** (Blatt 8).

**Verworfen.** 15.12.2026 beibehalten (widerspricht dem Board); beide Daten nebeneinander
führen (zwei Fristen für dieselbe Leistung).

**Grenze.** Die Uhrzeit der Abgabe steht weiter in keinem Dokument.
