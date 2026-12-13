---
title: "Sync vor der Sitzung"
icon: "🔄"
order: 10
---

Bước đầu tiên của mỗi phiên làm việc: kéo `main` về trước khi đọc và trước khi chạy
`ingest.py`. Trang này nói script làm gì, khi nào dừng, và làm gì khi nó dừng.

## Lệnh

```bash
bash "Wissen/_tools/sync_pull.sh"
```

Cloud-Workspace không tự thấy push từ máy. Vì vậy bước này đứng **trước** `ingest.py`:
`ingest.py` phải chạy trên bản mới nhất.

## Script làm gì

1. Tìm gốc repository bằng `git rev-parse --show-toplevel`, không dùng `../..`.
2. Kiểm working tree. Có file chưa commit thì dừng, **không** stash, **không** ghi đè.
3. `git fetch origin main`. Bản này không tạo `origin/main`, nên so sánh bằng `FETCH_HEAD`.
4. Chỉ `git merge --ff-only`. HEAD không bị viết lại, không mất commit.

Script **không** commit, **không** push, **không** stash.

## Exit-Codes

| Code | Nghĩa | Việc cần làm |
|---|---|---|
| 0 | đã mới nhất, hoặc vừa fast-forward | không làm gì |
| 1 | không nằm trong Git-Repository | kiểm thư mục |
| 2 | working tree chưa sạch | commit hoặc bỏ thay đổi, rồi chạy lại |
| 3 | fetch lỗi, hoặc không có `FETCH_HEAD` | fetch qua Git-Integration, rồi chạy `--no-fetch` |
| 4 | local đi trước và đi sau `main` | tự quyết: merge hay rebase, không ép |
| 5 | không fast-forward được | kiểm `git status` |

Không fetch được thì chạy:

```bash
bash "Wissen/_tools/sync_pull.sh" --no-fetch
```

## Trường hợp 13.12.2026

Lần chạy đầu trong phiên 13.12. dừng với **exit 2**. Lý do: năm file mới chưa được
commit — ba bản Conceptboard (Sitzung 07, 08, 09), `PDA_Uebungszettel_8_WiSe26-27.pdf`
và bản nháp 4.2 của Sebastian trong `08_Woche`. Đây là hành vi đúng: script không tự
dọn working tree. Muốn đi tiếp thì commit các file đó trước, hoặc nhận bản cũ và tự
fetch.

## Không dùng cho máy tự động

`daily.sh` cố ý **không** gọi script này. Trên GitHub Actions, checkout có HEAD rời;
một merge ở đó sẽ làm hỏng lượt chạy. Đồng bộ đầu phiên là việc của người, không phải
của cron. Xem [[Ingest und Board-Sync]] và [[Automation]].
