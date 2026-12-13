---
title: "Dashboard (VI)"
icon: "📊"
order: 40
---

Một trang HTML mở bằng trình duyệt: đếm ngược, checklist có lưu tiến độ, máy tính N và
κ. Dùng khi cần nhìn nhanh "còn mấy ngày" mà không mở Obsidian.

## Ở đâu

`Wissen/00 Start/dashboard.html`. Mở trực tiếp bằng trình duyệt, không cần server.

## Có gì

| Khối | Việc |
|---|---|
| Đếm ngược | số ngày tới hạn kế tiếp |
| Checklist | tick từng việc; trạng thái lưu trong trình duyệt |
| Máy tính N | `N = 11 + 2 × số người` |
| Máy tính κ | `Po`, `Pe`, κ thô và κ có trọng số |

## Luật "xong"

Một mốc chỉ hiện **xong** khi có bằng chứng: bốn bài đã nộp, hoặc **tất cả** mục
checklist liên quan đã tick. Ngày tháng không làm mốc thành xong.

Lý do: ngày 23.11. dòng Rohdaten sẽ xanh chỉ vì đã qua ngày, dù thiếu số. Trang phải
hiện đúng thực tế.

Ngày trên đầu trang đứng yên ở `22.11.2026`; giờ ghi cạnh là giờ chụp.

## Giới hạn

Đây là công cụ trạng thái, không phải nguồn. Số liệu chuẩn nằm trong [[Rohdaten]] và
trong bảng của bài 4.1 — nếu dashboard lệch, tin file trong vault.
