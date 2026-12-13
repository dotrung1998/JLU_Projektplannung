---
title: "Theo dõi dự án (VI)"
icon: "🧭"
order: 20
---

Trang này giải thích toàn bộ dự án bằng tiếng Việt. Đọc khi cần hiểu vì sao đo như vậy,
con số nào nghĩa là gì, và việc gì đến lượt mình. Bản tiếng Đức trong `Wissen/` vẫn là nơi
tra cứu khi viết bài nộp; trang này chỉ giải thích, không thay bài nộp.

## 1. Trong 60 giây

- **Môn:** *Projektplanung Data Analytics*, M.Sc. Data Analytics, JLU Gießen, WiSe 2026/27,
  Dr. Sebastian Busse. Mười buổi từ 13.10. đến 15.12.2026. Buổi 5 (Fr 13.11.) và buổi 8
  (Fr 04.12.) vào thứ Sáu; từ buổi 5 học trực tuyến.
- **Cách tính điểm:** không có bài thi. Bạn viết **tám tờ Übungszettel**, mỗi tờ **một trang
  A4** (tối đa hai). Cuối kỳ gộp thành **Gesamtportfolio**: mười trang chính, bìa, phụ lục.
  Kết quả **đạt / không đạt**, không có điểm số.
- **Điều kiện dự thi:** làm ít nhất **50 %** số tờ.
- **Nhóm 11, sáu người:** so sánh **ghi biên bản làm tay** với **ghi biên bản có AI hỗ trợ**
  trong **cùng một cuộc họp**, đo theo **thời gian**, **độ đầy đủ**, **độ chính xác**.
- **Bạn:** Trung Do, **Person C** (người chấm thứ nhất), vai trò Qualitätssicherung.
  Nhóm chốt 22.11: **A = Simon, B = Tianshu, C = Trung, D = Dominik**;
  **Katarina = Conceptboard**, không chấm.
- **Hạn:** tờ 4.2 ngày **15.12.2026**; **Gesamtportfolio ngày 15.01.2027** (Conceptboard
  Sitzung 9, Karte 3). Giờ nộp chính xác chưa có trong tài liệu; phải hỏi giảng viên.

## 2. Môn học được tính điểm thế nào

| Khái niệm | Nghĩa |
|---|---|
| Übungszettel | Tờ bài tập của mỗi buổi; trả lời các câu hỏi của tờ đó |
| Einzelbeitrag | Mỗi tờ là **một trang** (tối đa hai) trong portfolio, nộp riêng trên Stud.IP |
| Prüfungsvorleistung | Điều kiện dự thi: ít nhất 50 % số tờ |
| Prüfungsleistung | Bài thi chính: **Gesamtportfolio** |
| Bewertung | **Đạt / không đạt**, kèm nhận xét viết; không có điểm |

**Hệ quả thực tế.** Vì chỉ đạt/không đạt, đừng tối ưu cho „kết quả đẹp". Hãy ghi trung thực
cả sai sót và chỗ lệch kế hoạch. Đó chính là nội dung được đánh giá.

**Quy tắc đặt tên:**

```text
PDA_[Nachname]_[Vorname]_WS26-27_SitzungNN.pdf
PDA_Do_Trung_WS26-27_Sitzung05.pdf      ← tờ 3.1, buổi 5, thư mục 05_Woche
PDA_Do_Trung_WS26-27_Sitzung08.pdf      ← tờ 4.2, buổi 8, thư mục 08_Woche
```

`NN` là **số buổi**, không phải số tờ. Tên sai vẫn là lỗi hình thức.

## 3. Nhóm 11 đang làm gì

**Câu hỏi nghiên cứu:**

> Wie sehr unterscheiden sich die Dimensionen Zeitaufwand, Vollständigkeit und Genauigkeit
> zwischen einer manuellen und einer KI-gestützten Meetingdokumentation?

Nghĩa: *ba khía cạnh thời gian, độ đầy đủ và độ chính xác khác nhau đến mức nào giữa biên
bản làm tay và biên bản có AI hỗ trợ?*

| Loại biến | Biến | Cách hiểu |
|---|---|---|
| UV (độc lập) | Cách ghi biên bản: manuell / KI-gestützt | Nguyên nhân, do thiết kế quyết định |
| AV (phụ thuộc) | Zeitaufwand (phút) | Đo được |
| AV | Vollständigkeit (%) | Đo được |
| AV | Genauigkeit (%) | Đo được |
| AV thứ tư | Zufriedenheit (Likert 1–5) | Biến bổ sung; **không được đo** |

**Bốn cặp giả thuyết:**

| Biến | H1 | H0 | Loại |
|---|---|---|---|
| Thời gian | AI **giảm** thời gian | Thời gian bằng hoặc cao hơn | có hướng |
| Độ đầy đủ | AI **thay đổi** độ đầy đủ | Không khác | không hướng |
| Độ chính xác | AI **thay đổi** độ chính xác | Không khác | không hướng |
| Hài lòng | AI **tăng** hài lòng | Không tăng | có hướng, **không đo** |

**Thiết kế:** một cuộc họp, ít nhất 30 phút, năm câu hỏi dẫn dắt. Trong lúc họp:

- **Person A** ghi tay.
- **Person B** cho công cụ AI ghi âm, chạy chuyển văn bản và tóm tắt.
- Hai biên bản hình thành **độc lập**: A không xem bản của B, và ngược lại.
- **Person C và D** chấm **cả hai** biên bản, độc lập với nhau, và **không viết** biên bản nào.

Cả hai biên bản mô tả **cùng một nội dung họp**. Vì vậy khác biệt đo được quy cho **cách
ghi**, không do nội dung khác nhau. Đây là điểm mạnh của thiết kế và nên viết ra trong bài.

> **Giới hạn của ba thước đo:** độ đầy đủ và độ chính xác có phần chủ quan; thời gian tương
> đối rõ. Lesbarkeit và Struktur quan trọng cho chất lượng biên bản nhưng không được đo hệ
> thống. Trong 3.1 nêu chúng là blinde Flecken, **không** đưa giải pháp. Câu hỏi BA bị lỡ
> **không hỏi lại**; ghi thành limitation.

## 4. Ba thước đo

### 4.1 Zeitaufwand

Đơn vị **phút**, **làm tròn lên**. Đo **năm đoạn riêng**, không đo cảm giác:

| Đoạn | Ai | Bắt đầu | Kết thúc |
|---|---|---|---|
| Manuell: mitschreiben | A | nốt đầu tiên | nốt cuối cùng |
| Manuell: Nachbearbeitung | A | bắt đầu viết lại | biên bản xong |
| Auto: Einrichtung | B | bắt đầu tìm công cụ | công cụ sẵn sàng |
| Auto: Verarbeitung | B | đưa bản ghi vào | bản tự động có |
| Auto: Nachbearbeitung | B | bắt đầu kiểm/sửa | biên bản xong |

```text
Zeit manuell     = mitschreiben + Nachbearbeitung
Zeit automatisch = Einrichtung + Verarbeitung + Nachbearbeitung
```

**Bốn quy tắc dễ sai:**

1. **Thời gian họp không tính**, dù họp dài bao nhiêu.
2. **Thời gian chờ được tính**: upload, chuyển văn bản, chờ mô hình, prompt lại.
3. **Thời gian cài đặt được tính**, kể cả làm trước cuộc họp.
4. **Nghỉ giải lao không tính.**

Số của nhóm 11: mitschreiben 35, Einrichtung 25 (biên bản B ghi 30), Verarbeitung 10,
Nachbearbeitung 20 phút. Dòng trong bảng lớp dùng 25; biên bản dùng 30. Chỗ lệch này được
ghi ra, không tự sửa. Chi tiết: [[Rohdaten]].

### 4.2 Vollständigkeit

Câu hỏi: *biên bản nhắc tới bao nhiêu phần trong những gì đã được nói?*

```text
N = 11 + 2 × số người trong cuộc họp
Vollständigkeit % = số nội dung được ghi nhận / N × 100     (một chữ số thập phân)
```

- **11 nội dung chung** cho mọi cuộc họp, lấy từ các câu hỏi dẫn dắt 2–5.
- **2 nội dung cho mỗi bài Bachelor được trình bày**, theo đúng thứ tự trình bày.
- Sáu người: `11 + 2×6 = 23`. Năm người: 21. Bốn người: 19. Ba người: 17 (trường hợp đặc
  biệt, xem §5).

**„Được ghi nhận"** nghĩa là nội dung **xuất hiện nhận ra được** trong biên bản, chưa xét
đúng sai. Đúng sai do mẫu B chấm. Nội dung **không được nói** trong họp tính là **không ghi
nhận ở cả hai biên bản**.

### 4.3 Genauigkeit

Chỉ chấm **những nội dung mà chính người chấm đã đánh dấu là có ghi nhận**. Nội dung vắng
mặt đã bị tính ở độ đầy đủ, không chấm lại.

| Mức | Điểm | Nghĩa |
|---|---|---|
| korrekt | **1** | Đúng như đã nói |
| leicht verzerrt | **0,5** | Gần đúng, lệch nhẹ |
| falsch oder erfunden | **0** | Sai hoặc bịa ra |

```text
Genauigkeit % = tổng điểm / số nội dung đã ghi nhận × 100
```

**Hai điều quan trọng:**

- Mẫu số **không phải N**, mà là **số nội dung người đó đã đánh dấu**. Vì vậy hai người có
  thể ra % khác nhau dù chấm cùng biên bản.
- Mức „leicht verzerrt" có phần chủ quan. Đây là điểm yếu về **Objektivität**, phải nêu
  trong 3.1.

### 4.4 Vì sao cần hai người chấm

Một người chấm chỉ cho **một** con số. Hai người chấm độc lập cho biết con số đó có ổn định
không, tức là **Reliabilität**. Nếu hai người cùng đọc một biên bản mà lệch nhau nhiều, kết
luận về AI và thủ công cũng không đáng tin. Cách đo mức đồng thuận là **Cohens κ**.

## 5. Vai trò Person A–D

Đây là **kennung của Messplan**, khác với vai trò nhóm trong tờ 2.2.

| Mã | Việc | Ràng buộc |
|---|---|---|
| **Person A** | Viết biên bản tay trong họp, hoàn thiện sau họp | Không chấm |
| **Person B** | Cài công cụ, ghi âm, chạy AI, kiểm và sửa bản tự động | Không chấm |
| **Person C** | Chấm **cả hai** biên bản bằng mẫu A và B | Không viết biên bản nào |
| **Person D** | Chấm độc lập như C | Không viết biên bản nào |

**Quy tắc vàng:** C và D phải **độc lập**. Không bàn trước, không xem bài của nhau, không
sửa điểm sau khi bắt đầu chấm. Nếu C hoặc D đã viết một biên bản, phép đo mất tính độc lập
và IRR vô nghĩa.

**Trường hợp đặc biệt, chỉ ba người dự họp:** không có Person D. A hoặc B chấm thêm lần
hai, ghi `bewertende_unabhaengig = nein`, dùng nội dung 1–17 nên **N = 17**, và phải ghi rõ
ai chấm lần hai.

| Mã | Người |
|---|---|
| A | Simon Borsch |
| B | Tianshu Han |
| C | Trung Do |
| D | Dominik Schmid |

Katarina nhập Conceptboard và không chấm. Vì vậy `b1`, IRR và 3.2 không còn bị chặn.

## 6. Inter-Rater-Reliabilität

Giả sử hai người cùng đánh dấu 80 % nội dung. Nghe rất thống nhất. Nhưng nếu một người đánh
dấu gần như tất cả, thì việc người kia cũng đánh dấu nhiều là **dễ xảy ra do ngẫu nhiên**.
κ trừ đi phần „dễ xảy ra do ngẫu nhiên" đó.

### 6.1 Công thức

Với biến **nhị phân** (có ghi nhận / không):

```text
Po = số nội dung hai người giống nhau / N          ← đồng thuận thô
Pe = (Σ hàng_i × cột_i) / N²                        ← đồng thuận kỳ vọng do ngẫu nhiên
κ  = (Po − Pe) / (1 − Pe)
```

- **Po** = tỉ lệ giống nhau thực tế.
- **Pe** = tỉ lệ giống nhau nếu hai người chấm ngẫu nhiên theo phân bố riêng của mỗi người.
- **κ** = phần đồng thuận **vượt trên ngẫu nhiên**, chuẩn hóa về tối đa 1.

### 6.2 Ví dụ trong buổi 6 (không phải số của nhóm, N = 19)

| | D nói 0 | D nói 1 | Tổng |
|---|---|---|---|
| **C nói 0** | 5 | 1 | 6 |
| **C nói 1** | 2 | 11 | 13 |
| **Tổng** | 7 | 12 | 19 |

```text
Po = 16/19             = 84,2 %
Pe = (6×7 + 13×12)/19² = 198/361 = 0,5485
κ  = (0,8421 − 0,5485)/(1 − 0,5485) ≈ 0,65   → substantial (đáng kể)
```

### 6.3 Nghịch lý kappa

Cùng `Po = 84,2 %` nhưng nếu phân bố lệch hơn, `Pe ≈ 0,854` thì `κ ≈ −0,08`. **Cùng mức đồng
thuận thô, κ khác hẳn.** Vì vậy:

- Luôn báo cáo **κ cùng Po và N**, không bao giờ chỉ nêu κ.
- κ âm **không phải lỗi tính**. Nó nghĩa là đồng thuận thấp hơn mức ngẫu nhiên.
- Nếu **cả hai đánh dấu tất cả** nội dung, κ **không tính được** vì chia cho 0.

### 6.4 Genauigkeit dùng κ có trọng số

Độ chính xác có **ba mức** (1 / 0,5 / 0), nên dùng **linear gewichtetes κ**:

```text
Po,w = (1×n_lệch0 + 0,5×n_lệch1 + 0×n_lệch2) / n_giao
κw   = (Po,w − Pe,w) / (1 − Pe,w)
```

Chỉ tính trên **giao**: những nội dung **cả hai** đã đánh dấu. Vì vậy N của Genauigkeit nhỏ
hơn N của Vollständigkeit và phải nêu riêng.

### 6.5 Bốn giá trị thật của nhóm 11

| Giá trị | κ | Po | N |
|---|---|---|---|
| Vollständigkeit, manuell | 0,21 | 65,2 % | 23 |
| Vollständigkeit, automatisch | 1,00 | 100 % | 23 |
| Genauigkeit, manuell | 0,06 (gewichtetes κ) | 58,3 % | 12 |
| Genauigkeit, automatisch | −0,07 (gewichtetes κ) | 92,5 % | 20 |

κ = 0,21 là mức **fair**, κ = 1,00 là **almost perfect**, hai giá trị còn lại là **slight**
hoặc dưới mức ngẫu nhiên. Giá trị −0,07 là **kappa paradox**: hai người có phân bố gần giống
nhau nên Pe cao, dù Po = 92,5 %. Rechnung và ví dụ đầy đủ: [[Inter-Rater-Reliabilität]].

### 6.6 Đọc κ theo Landis–Koch

| κ | Mức |
|---|---|
| < 0 | poor (kém, dưới mức ngẫu nhiên) |
| 0 – 0,20 | slight (rất yếu) |
| 0,20 – 0,40 | fair (yếu) |
| 0,41 – 0,60 | moderate (trung bình) |
| 0,61 – 0,80 | substantial (đáng kể) |
| 0,81 – 1 | almost perfect (gần hoàn toàn) |

Với N nhỏ, phải nói rõ κ **không chắc chắn**, đừng kết luận mạnh.

### 6.7 Công cụ

- Python: `sklearn.metrics.cohen_kappa_score(a, b)`, thêm `weights="linear"` cho Genauigkeit.
- R: `irr::kappa2(..., weight = "linear")`.
- Máy tính κ trong `dashboard.html` chỉ để kiểm tra nhanh. Kết quả cuối cùng nên tính lại
  bằng sklearn hoặc R và lưu script.

## 7. Việc của Trung theo mốc

Cột „xong khi" là **bằng chứng**, không phải cảm giác.

| Khi nào | Việc | Xong khi |
|---|---|---|
| 22.11., 10:14–10:55 | Nhóm họp, thu dữ liệu (n = 6, N = 23) | hai biên bản có trong vault |
| 22.11., 18:00 | Chấm mẫu A + B cho cả hai biên bản, giữ **từng mục** | điểm từng mục đã lưu, không chỉ % tổng |
| 22.11., 20:00 | Tính bốn giá trị %, nhập `b1`, review 3.1 | bốn số, một chữ số thập phân |
| 23.11., 12:00 | Đối chiếu dòng Rohdaten | dòng nhóm 11 trên Conceptboard |
| 24.11. | Nộp tờ 3.1 bằng PDF của mình | **xong 23.11.** |
| 01.12. | Nộp tờ 3.2, năm thời gian, bốn giá trị κ | **xong 30.11., 02:17** |
| 08.12. | Nộp tờ 4.1 | **PDF có, nộp trong Stud.IP chưa có bằng chứng** |
| 15.12. | Chốt và nộp tờ 4.2; giữ năm phần của nhóm thống nhất | PDF đúng tên trong `08_Woche` |
| **15.01.2027** | Portfolio: PDF cho tờ 01 và 02, bìa, phụ lục, ẩn danh biên bản, nộp | một PDF mở được, đủ trang, có biên nhận nộp |

**Bốn điều tuyệt đối không làm:**

1. Chấm biên bản do **chính bạn** viết.
2. Sửa điểm sau khi đã bắt đầu chấm hoặc sau khi trao đổi với người kia.
3. Nộp file `Projektplanung Data Analytics.docx` của **Sebastian Stanzel** như bài của mình.
4. Ghi số ước lượng vào Rohdaten. Thiếu thì để trống và báo nhóm.

## 8. Portfolio của bạn

| Trang | Tờ / Buổi | Nội dung | Tệp | Trạng thái |
|---|---|---|---|---|
| 01 | 1.1 / B1 | Bachelorarbeit nhìn lại, kết quả thật sự | `.tex` | **thiếu PDF** |
| 02 | 1.2 / B2 | kế hoạch dự án tái dựng | `.tex` | **thiếu PDF** |
| 03 | 2.1 / B3 | kế hoạch thứ hai, ba thay đổi, nguyên tắc | `.pdf` | xong |
| 04 | 2.2 / B4 | câu hỏi nghiên cứu, bốn giả thuyết, vai trò, kế hoạch | `.pdf` | xong |
| 05 | 3.1 / B5 | đo lường, ba tiêu chí chất lượng, blind spots | `.pdf` | nộp 23.11. |
| 06 | 3.2 / B6 | thực hiện, số đo, IRR, so sánh kế hoạch | `.pdf` | nộp 30.11. |
| 07 | 4.1 / B7 | trình bày kết quả, chỉ số thống kê | `.pdf` | gesetzt 07.12., nộp còn mở |
| 08 | 4.2 / B8 | IMRAD, thảo luận | `.pdf` | gesetzt 13.12., nộp trước 15.12. |
| 09 | B9 | công cụ AI I | — | chờ |
| 10 | B10 | công cụ AI II, kết thúc | — | chờ |
| — | — | **Deckblatt** (bìa) | — | **thiếu** |
| — | — | **Anhang** (phụ lục) | — | **thiếu** |

**Mục tiêu:** mười trang chính, bìa và phụ lục.

**Phụ lục cần có:**

- Hai biên bản đầy đủ, **đã ẩn danh**, theo năm câu hỏi dẫn dắt.
- Mẫu A và B đã điền cho cả hai biên bản, của **cả hai** người chấm.
- Dòng Rohdaten (ảnh hoặc bảng), công cụ, version và prompt.
- Bốn giá trị IRR kèm Po và N.
- Ghi chú chỗ lệch so với Messplan.

**Formalia:** văn xuôi liền mạch, không phải gạch đầu dòng vụn. APA 7. Bảng có tiêu đề
**phía trên**, hình có chú thích **phía dưới**. Đánh số và tham chiếu trong văn bản. Dùng AI
phải công bố minh bạch. Chi tiết: [[Portfolio Trung]] và [[Portfolio-Vorgaben]].

## 9. Tám lỗi dễ mắc

| Lỗi | Cách tránh |
|---|---|
| Tưởng bản DOCX của Sebastian là bài của mình | tự viết phần cá nhân, xuất PDF đúng tên |
| Chốt A–D muộn hoặc nhầm người | đã chốt 22.11: C = Trung, D = Dominik, Katarina = Conceptboard |
| Tính N theo số người dự định, không theo số người thật | đếm người **trong** họp: 6 → 23, 5 → 21, 4 → 19, 3 → 17 |
| Chấm Genauigkeit trên toàn bộ N | chỉ chấm mục **chính người đó** đã đánh dấu, ghi rõ N giao |
| Chỉ báo κ, không báo Po và N | luôn viết „κ = …, Po = …, N = …" |
| Tính κ từ phần trăm | đưa **đánh giá từng nội dung** vào sklearn hoặc R |
| Tính cả thời gian họp vào Zeitaufwand | chỉ năm đoạn theo bảng §4.1 |
| Làm tròn phút xuống | **làm tròn lên** phút nguyên |

## 10. Việc nhóm còn phải quyết

| # | Câu hỏi | Trạng thái | Khuyến nghị |
|---|---|---|---|
| 1 | Ai là A, B, C, D? | geklärt | A = Simon, B = Tianshu, C = Trung, D = Dominik |
| 2 | Công cụ nào, version nào, prompt nào? | geklärt | Otter.ai Pro Lite + Google Gemini Neon High; kommerziell; 30/10/20 Min. |
| 3 | Bao nhiêu người dự họp? | geklärt | n = 6; N = 23; `bewertende_unabhaengig = ja` |
| 4 | Zuordnung C und D trong bảng của nhóm | offen | theo docx của nhóm, nhưng Schablonen chứng minh ngược lại |
| 5 | Giờ nộp portfolio chính xác? | offen | hỏi giảng viên, ghi lại ngày và giờ |
| 6 | Nộp một PDF hay nhiều tệp? | gần rõ | một PDF và lưu các PDF lẻ |
| 7 | Rohdatenzeile 25 hay 30 phút Einrichtung? | offen | giữ nguyên dòng, đã ghi chỗ lệch trong bài |

Chi tiết và lý do: [[Offene Entscheidungen]].

## 11. Từ điển Đức–Việt

| Thuật ngữ | Nghĩa trong bối cảnh này |
|---|---|
| Übungszettel | Tờ bài tập của mỗi buổi |
| Prüfungsvorleistung | Điều kiện dự thi (≥ 50 % số tờ) |
| Prüfungsleistung | Bài thi chính (portfolio) |
| Gesamtportfolio | Portfolio tổng cuối kỳ |
| Deckblatt | Trang bìa |
| Anhang | Phụ lục |
| Abgabe | Bài nộp, việc nộp bài |
| Frist | Hạn |
| Meilenstein | Mốc kiểm chứng được |
| Forschungsfrage | Câu hỏi nghiên cứu |
| Hypothese / H1 / H0 | Giả thuyết / đối thuyết |
| unabhängige Variable (UV) | Biến độc lập (nguyên nhân) |
| abhängige Variable (AV) | Biến phụ thuộc (kết quả đo) |
| gerichtet / ungerichtet | Có hướng / không hướng |
| Operationalisierung | Biến khái niệm thành cách đo cụ thể |
| Objektivität | Tính khách quan |
| Reliabilität | Độ tin cậy (lặp lại được) |
| Validität | Độ giá trị (đo đúng cái cần đo) |
| Vollständigkeit | Độ đầy đủ |
| Genauigkeit | Độ chính xác |
| Zeitaufwand | Thời gian bỏ ra |
| Bewertende | Người chấm |
| Schablone | Mẫu chấm |
| Rohdaten | Dữ liệu thô |
| Inter-Rater-Reliabilität | Độ đồng thuận giữa các người chấm |
| Cohens κ | Hệ số đồng thuận đã trừ phần ngẫu nhiên |
| Kappa-Paradox | Nghịch lý: Po cao nhưng κ thấp hoặc âm |
| Stichprobe / N | Mẫu / số đơn vị được đánh giá |
| Einwilligung | Sự đồng ý (ghi âm) |
| Anonymisierung | Ẩn danh hóa |
| Leitfragen | Câu hỏi dẫn dắt cuộc họp |
| Messplan | Kế hoạch đo, bắt buộc cho mọi nhóm |
| Conceptboard | Bảng trắng online của lớp |
| IMRAD | Introduction, Methods, Results, Discussion |

## 12. Đọc tiếp

| Cần gì | Đọc |
|---|---|
| Tổng quan ngắn | [[Bắt đầu ở đây]] |
| Hạn và việc từng người | [[Trạng thái]] |
| Bảng bài tập | [[Bảng bài tập]] |
| Quy định đo đầy đủ | [[Messplan]] |
| Cột và định dạng số liệu | [[Rohdaten]] |
| Công thức κ và ví dụ | [[Inter-Rater-Reliabilität]] |
| Quy định portfolio | [[Portfolio-Vorgaben]] |
| Trạng thái từng trang portfolio | [[Portfolio Trung]] |
| Biên bản và so sánh | [[Aufnahme Auto Tianshu]], [[Manuelles Protokoll 22-11]], [[Protokollvergleich 22-11]] |
| Câu hỏi còn mở | [[Offene Entscheidungen]], [[Offene Punkte]] |
| Buổi 8 và IMRAD | [[Sitzung 08]] |

## 13. Ghi chú về nguồn

- Mọi số liệu, hạn và quy tắc trên lấy từ ghi chú được dẫn trong từng mục. Không có số nào
  được ước lượng thêm.
- Chỗ **chưa có dữ liệu** được ghi rõ là chưa có, không điền số giả.
- Trang này là **bản giải thích**, không thay bài nộp. Khi viết bài, dùng bản tiếng Đức và
  trích dẫn Messplan hoặc Portfoliovorgaben.
- Cập nhật 13.12.2026: hạn portfolio đổi thành 15.01.2027 theo Conceptboard Sitzung 9,
  Karte 3. Trạng thái các tờ 3.1, 3.2, 4.1, 4.2 theo [[Trạng thái]].
