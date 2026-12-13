---
title: "Fristen"
icon: "⏰"
order: 10
type: database
---

Hạn chót của đồ án, mỗi mục một dòng. Dữ liệu lấy từ `Wissen/_tools/fristen.json` và bảng
kiểm tay trong `Wissen/00 Start/Status.md`. Không có hạn nào được thêm ngoài hai nguồn đó.

Cột `Trạng thái`: `Cần làm` là còn mở, `Chờ duyệt` là có việc nhưng chưa có bằng chứng xác
nhận, `Xong` là có bằng chứng. Cột `Hạn` là ngày trong nguồn, không phải ngày dự kiến mới.

```database
{
  "properties": [
    {
      "name": "Trạng thái",
      "type": "status",
      "options": [
        {
          "name": "Cần làm",
          "color": "gray"
        },
        {
          "name": "Đang làm",
          "color": "blue"
        },
        {
          "name": "Chờ duyệt",
          "color": "yellow"
        },
        {
          "name": "Xong",
          "color": "green"
        }
      ]
    },
    {
      "name": "Hạn",
      "type": "date"
    },
    {
      "name": "Người",
      "type": "text"
    },
    {
      "name": "Was",
      "type": "text"
    }
  ],
  "views": [
    {
      "id": "table",
      "name": "Tất cả hạn",
      "type": "table",
      "calcs": {}
    },
    {
      "id": "board",
      "name": "Bảng",
      "type": "board",
      "groupBy": "Trạng thái"
    },
    {
      "id": "calendar",
      "name": "Lịch",
      "type": "calendar",
      "dateProperty": "Hạn"
    }
  ]
}
```

## Ghi chú

- Ngày có giờ (22.11., 10:00 và 13:00, 18:00, 20:00) ghi theo `fristen.json`; ba mốc phụ
  trong ngày 22.11. chỉ có trong bảng kiểm tay.
- `fristen.json` thiếu `erledigt` ở ba mục (Besprechung 29.11., Sitzung 8, Sitzung 9).
  Bảng tự động trong `Status.md` vì thế vẫn báo chúng là quá hạn. Bản này ghi theo bằng
  chứng thật: board và board-export.
- Giờ chính xác của Abgabe Gesamtportfolio không có trong tài liệu nào. Hạn cuối là
  15.01.2027 (Sitzung 9, Karte 3; [[Offene Entscheidungen]]).
