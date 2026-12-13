---
title: "Automation"
icon: "⚙️"
order: 30
---

Máy tự chạy mỗi ngày một lần: đọc nguồn, ghi board, gửi báo cáo Discord. Trang này nói
ai chạy, chạy lúc nào, ghi gì, và vì sao chỉ có **một** bộ lập lịch.

## Một bộ lập lịch, không hai

Nguyên tắc: đúng **một** chỗ gửi báo cáo mỗi ngày. Hai chỗ thì hai tin nhắn, hai commit
đẩy nhau.

**Quyết định 22.11.2026:** GitHub Actions là bộ lập lịch duy nhất. LaunchAgent trên máy
đã dừng. Lý do: máy ngủ thì launchd mất lượt; Actions chạy kể cả khi máy tắt, miễn phí
trong repo công khai.

## GitHub Actions

File: `.github/workflows/tageslauf.yml`.

| Mục | Giá trị |
|---|---|
| Cron | `0 8 * * *`, `timezone: "Europe/Berlin"` |
| Chạy tay | `workflow_dispatch` |
| Quyền | `contents: write` |
| Song song | nhóm `tageslauf`, `cancel-in-progress: false` |
| Thời gian tối đa | 20 phút |
| Python | 3.12 |
| Gói hệ thống | `poppler-utils` (cho `pdftotext`), `pandoc` (cho `.docx`) |

Các bước: checkout → Python → cài `pdftotext` và `pandoc` → `bash Wissen/_tools/daily.sh`
→ commit và push nếu có thay đổi → kiểm dòng `Discord:` trong `daily.log`.

Commit do workflow tạo dùng tên `Trung Do <dotrung1998@gmail.com>`; trước khi push,
`author_guard.py --commit HEAD` kiểm lại. Không có trailer, không có dòng "Generated with".

Trước khi push, workflow chạy `git pull --rebase origin main`; lỗi thì thử lại một lần
sau 5 giây. Nhờ vậy commit của lượt chạy không bị từ chối vì `main` đã đi trước.

Webhook Discord nằm trong repository secret `DISCORD_WEBHOOK`. Thiếu secret thì workflow
in cảnh báo và bước kiểm cuối cùng **fail** — đúng ý: im lặng không phải là thành công.

## Workflow thứ hai

`.github/workflows/author-guard.yml` chạy khi push lên `main`, khi có pull request và
khi bấm tay. Nó kiểm tác giả commit và các trailer bị cấm (`Co-Authored-By`, địa chỉ bot).
GitHub không cho đặt luật này thành ruleset cho repo cá nhân, nên workflow chỉ làm việc
vi phạm **hiện ra** (lượt chạy đỏ), không chặn được push trực tiếp.

## LaunchAgent trên máy (đang dừng)

- File trong vault: `Wissen/_tools/com.projektplanung.pda.daily.plist`.
- Nó chạy `daily_guard.sh`, không chạy `daily.sh` trực tiếp.
- `daily_guard.sh` chạy khi đăng nhập, lúc 08:00 và mỗi 30 phút. Nó chỉ gọi `daily.sh`
  khi `daily.log` **chưa** có khối `=== YYYY-MM-DD` của hôm nay. Nhờ vậy một lượt bị
  ngủ quên được chạy bù, và một lượt lỗi không bị lặp lại trong ngày.
- Trạng thái theo quyết định 22.11.2026: đã `launchctl bootout`, file đã cài đổi tên
  thành `~/Library/LaunchAgents/com.projektplanung.pda.daily.plist.disabled`.
  File trong vault giữ nguyên.

Bật lại (chỉ khi Actions hỏng thật):

```bash
cp ~/Library/LaunchAgents/com.projektplanung.pda.daily.plist.disabled \
   ~/Library/LaunchAgents/com.projektplanung.pda.daily.plist
launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/com.projektplanung.pda.daily.plist
```

Bật lại thì **phải** tắt cron của Actions, nếu không có hai báo cáo mỗi ngày.

## Báo cáo Discord

`Wissen/_tools/discord_notify.py`. Đọc webhook theo thứ tự: biến môi trường
`DISCORD_WEBHOOK`, rồi file `~/.config/projektplanung/discord-webhook`. Không có cả hai
thì không gửi. Webhook **không** nằm trong vault và không nằm trong repo.

Tin nhắn có: dấu thời gian của lượt chạy (lấy từ `daily.log`), số nguồn theo bốn trạng
thái, số nguồn mới/đổi/không đổi, tiến độ board, và danh sách hạn trong bốn ngày tới.
Mục đã có `erledigt` bị bỏ khỏi danh sách đó.

Kiểm thử không gửi:

```bash
python3 Wissen/_tools/discord_notify.py --dry-run
```

## `fristen.json`

Danh sách hạn, mỗi mục: `id`, `datum` (có giờ nếu cần), `titel`, `wer`
(`person` / `team` / `—`), `detail`, và `erledigt` khi đã xong.

`erledigt` do **người** đặt. Máy không tự nhận ra. Thiếu nó thì hạn đã qua vẫn hiện
„überfällig seit N T." — đó là hành vi đúng, không phải lỗi.

## Đã thử và loại

- **n8n tự dựng (Docker):** chạy được, nhưng container không có `python3`, `pdftotext`,
  `pandoc`; n8n 2.x bỏ node `Execute Command`. Muốn dùng thì phải viết lại toàn bộ logic.
- **Nod (n8n Labs):** model `qwen2.5-coder:14b` chỉ có 32k ngữ cảnh (Nod cần 64k),
  sinh 5,14 token/s, và một lượt theo lịch báo `succeeded` mà **không** tạo file nào.
  Tức là thành công giả.
- **Tailscale Personal:** dùng cho truy cập từ ngoài vào máy, không liên quan lịch chạy.

## Trạng thái

**Status: zu klären.** `daily.log` dừng ở khối `2026-11-28 16:51`, trong khi
`board.log` có thay đổi tới `2026-12-07 16:48`. Cần xem lịch sử Actions để biết cron
có chạy thật từ 29.11. hay không. Xem [[Ingest und Board-Sync]].
