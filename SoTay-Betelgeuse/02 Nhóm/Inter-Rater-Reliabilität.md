---
title: "Inter-Rater-Reliabilität"
icon: "📐"
order: 40
---

Trang này giải thích Cohens κ và ghi bốn giá trị κ của nhóm. Đọc khi cần viết phần
Methoden của 3.2 hoặc portfolio, hoặc khi ai đó hỏi vì sao không dùng thẳng phần trăm.
Công thức và số mẫu lấy từ Sitzung 6, thẻ 9–19.

## Vì sao không dùng thẳng phần trăm

Một phần của sự trùng khớp là do ngẫu nhiên. Phần đó phụ thuộc vào việc mỗi người đánh
dấu „erfasst“ thường đến mức nào. Cohens κ trừ phần ngẫu nhiên này ra.

## Vollständigkeit (zwei Stufen): einfaches κ

Kreuztabelle der Haken von Person C und Person D über alle N Inhalte.

```
Po = (Zahl der übereinstimmenden Inhalte) / N
Pe = (Σ Zeilensumme_i × Spaltensumme_i) / N²
κ  = (Po − Pe) / (1 − Pe)
```

**Beispiel aus der Sitzung** (manuelles Protokoll, N = 19):

| | D sagt 0 | D sagt 1 | Summe |
|---|---:|---:|---:|
| C sagt 0 | 5 | 1 | 6 |
| C sagt 1 | 2 | 11 | 13 |
| Summe | 7 | 12 | 19 |

`Po = 16/19 = 84,2 %` · `Pe = (6·7 + 13·12)/19² = 198/361 = 0,5485` ·
`κ = (0,8421 − 0,5485)/(1 − 0,5485) ≈ 0,65` → **substantial**.

Dasselbe automatische Protokoll mit anderer Randverteilung: `Po = 84,2 %`, `Pe ≈ 0,854`,
`κ ≈ −0,08`. Gleiche Übereinstimmung, anderes κ — das **Kappa-Paradox**. Deshalb immer
Po und N mitberichten.

## Genauigkeit (drei Stufen): gewichtetes κ

Verglichen werden nur Inhalte, die **beide** als erfasst markiert haben (Schnittmenge).
Lineare Gewichte für die Stufen 1 / 0,5 / 0: Übereinstimmung = 1, eine Stufe Abstand = 0,5,
zwei Stufen = 0.

```
Po,w = (1·n_gleich + 0,5·n_eine_Stufe + 0·n_zwei_Stufen) / n_Schnittmenge
κw   = (Po,w − Pe,w) / (1 − Pe,w)
```

**Beispiel aus der Sitzung:** Schnittmenge 11, davon 8 exakt gleich, 3 mit einer Stufe
Abstand. `Po,w = 9,5/11 ≈ 0,864` · `Pe,w ≈ 0,674` · `κw ≈ 0,58` → **moderate**.
Ungewichtet wäre κ = 0,50; die Gewichtung belohnt fast richtige Einstufungen.

## Stand 22.11.2026 — die vier Werte der Gruppe

Aus den Einzelurteilen von C und D, Basis N = 23:

| Variable | Protokoll | Po | N | κ | Landis/Koch |
|---|---|---:|---:|---:|---|
| Vollständigkeit | manuell | 65,2 % | 23 | **0,21** | fair |
| Vollständigkeit | automatisch | 100,0 % | 23 | **1,00** | almost perfect |
| Genauigkeit (linear gewichtet) | manuell | 58,3 % | 12 | **0,06** | slight |
| Genauigkeit (linear gewichtet) | automatisch | 92,5 % | 20 | **−0,07** | poor |

Die acht Prozentwerte der Rohdatenzeile reichen dafür **nicht**. Prozentwerte sind
Randverteilungen; sie zeigen nicht, ob beide dieselben Inhalte markiert haben.

## Rechenweg im Detail

**Vollständigkeit manuell, N = 23** (`Pe = (18·14 + 5·9)/23² = 0,5614`):

| | D sagt 0 | D sagt 1 | Summe |
|---|---:|---:|---:|
| C sagt 0 | 3 | 2 | 5 |
| C sagt 1 | 6 | 12 | 18 |
| Summe | 9 | 14 | 23 |

**Vollständigkeit automatisch, N = 23:** C und D markieren exakt dieselben 20 Inhalte,
nur Item 8 und 22–23 fehlen bei beiden. `Po = 100 %`, `κ = 1,00`.

**Genauigkeit manuell, Schnittmenge 12:** 4 exakt gleich, 6 eine Stufe daneben, 2 zwei
Stufen. `Po,w = (4 + 3)/12 = 58,3 %`, `Pe,w = 0,5556`, **κw = 0,06**.

**Genauigkeit automatisch, Schnittmenge 20:** 17 exakt gleich, 3 eine Stufe daneben
(Items 1, 2, 9). `Po,w = 92,5 %`, `Pe,w = 0,930`, **κw = −0,07**. Hohe Übereinstimmung und
trotzdem κ unter dem Zufallsniveau: die Randverteilungen sind fast identisch
(C 19×1 / 1×0,5, D 18×1 / 2×0,5). Das ist das Kappa-Paradox aus Sitzung 6.

## Die N-Frage: 21 gegen 23

Person D ließ die Items 22–23 leer und rechnete mit **N = 21** (14/21 = 66,6 %,
20/21 = 95,2 %). Der [[Messplan]] verlangt **N = 23**: ein nicht besprochener Inhalt gilt in
beiden Protokollen als nicht erfasst. Mit 0 für beide Items liegt die Vollständigkeit
manuell bei 15/23 = **65,2 %**.

Der Einfluss auf κ ist nicht klein: auf der Basis N = 21 ist `Po = 13/21 = 61,9 %` und
`κ = 0,00`; auf der Basis N = 23 ist **κ = 0,21**. Beide Zahlen werden berichtet, damit die
Abweichung nachvollziehbar bleibt ([[Entscheidungen]]).

**Zweiter Befund.** Die Schablone B von Person D bewertet Item 8 automatisch mit 1, die
Schablone A derselben Person markiert Item 8 als nicht erfasst. Item 8 liegt nicht in der
Schnittmenge und ändert κ nicht. Die Abweichung ist dokumentiert.

## Berichtsregeln

- κ immer mit **Po** und **N** nennen; bei kleinem N ausdrücklich als unsicher markieren.
- Landis-Koch-Skala zitieren, nicht nur die Zahl.
- Bei der Genauigkeit das **kleinere N** der Schnittmenge nennen.
- Ein negatives κ ist ein Befund, kein Fehler.
- Nicht die Prozentwerte in κ eingeben, sondern die Einzelurteile je Inhalt.

## Werkzeuge

- Python: `sklearn.metrics.cohen_kappa_score(a, b)`, für die Genauigkeit
  `weights="linear"`.
- R: Paket `irr`, Funktion `kappa2` mit `weight="linear"`.

## Verbindungen

- [[Bewertung – Schablone A (Trung)]], [[Bewertung – Schablone B (Trung)]]
- [[Bewertung – Schablonen (Dominik)]]
- [[Übungszettel 3.2]], [[Rohdaten]]
