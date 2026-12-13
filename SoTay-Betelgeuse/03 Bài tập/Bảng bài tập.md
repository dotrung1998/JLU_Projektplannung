---
title: "Bảng bài tập"
icon: "🗂"
order: 0
type: database
---

Tám bài tập, một dòng một bài. Cột `Trạng thái` để kéo trên board, `Hạn` hiện trong lịch. Mỗi dòng là một file trong folder `Bảng bài tập/`, mở ra là trang ghi chú của bài đó.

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
      "name": "Ordner",
      "type": "text"
    }
  ],
  "views": [
    {
      "id": "table",
      "name": "Tất cả bài",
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
