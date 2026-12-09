# Hướng dẫn Public Web Học Tập Lớp 7 — Henry (0đ, Render Free + Turso Free)

Web dùng chung kiến trúc **FastAPI + SQLite / Turso Cloud** giống web Nhân sự và web Quản lý Kho — dữ liệu học tập (đề cương tự tạo, lịch sử thi, điểm XP, streak, avatar, ảnh nền, theme) được lưu bền vững đa tầng, **không bị mất khi xóa cache, đổi trình duyệt hay đổi thiết bị**:

- **Khi chạy trên máy Mac**: lưu trực tiếp vào SQLite `data/henry_study.db` (WAL + `synchronous=FULL`) và tự động tạo bản sao lưu trong `data/backups/`.
- **Khi chạy trên Render + Turso**: lưu trực tiếp lên **Turso Cloud SQLite** (tắt máy tính hay Render ngủ vẫn còn nguyên dữ liệu 100%, mở trên điện thoại, iPad hay máy tính đều đồng bộ chung).
- **Dự phòng ngoại tuyến**: vẫn lưu song song trong `IndexedDB` + `localStorage` và có sẵn nút **Tải sao lưu (.json)** / **Khôi phục (.json)** trong mục Hồ sơ.

*(Lưu ý: gói Render Free sẽ tạm ngủ sau 15 phút không có người mở; lần mở lại tiếp theo đợi khoảng 30–50 giây để web tỉnh dậy, dữ liệu vẫn còn nguyên 100%.)*

---

## Bước 1: Đẩy code lên GitHub (0đ)
1. Vào https://github.com → đăng nhập tài khoản GitHub đang dùng cho web Nhân sự & web Kho.
2. Bấm dấu **+** góc phải → **New repository** → đặt tên ví dụ `henry-study-lop7` → chọn **Private** → **Create repository**.
3. Bấm **uploading an existing file**, kéo thả toàn bộ file và thư mục bên trong `mochi-study-lop7` (**trừ thư mục `data/`**) lên rồi bấm **Commit changes**.

## Bước 2: Tạo Database trên Turso (0đ)
Dùng chung luôn tài khoản Turso hiện có:
1. Vào https://turso.tech → vào **Databases** → **Create Database** → đặt tên ví dụ `henry-study-lop7` → chọn region gần nhất (Singapore hoặc Tokyo) → **Create**.
2. Bấm **Create Token** (chọn *No Expiration*, quyền *Read & Write*) để lấy 2 giá trị:
   - `TURSO_DATABASE_URL` (dạng `libsql://henry-study-lop7-....turso.io`)
   - `TURSO_AUTH_TOKEN` (chuỗi token dài)

## Bước 3: Bật web trên Render (0đ)
Dùng chung luôn tài khoản Render hiện có:
1. Vào https://render.com → bấm **New +** → **Blueprint** → chọn repo `henry-study-lop7` → **Connect**.
2. Render tự đọc file `render.yaml` và hỏi 2 ô biến môi trường:
   - `TURSO_DATABASE_URL`: dán link `libsql://...` ở Bước 2
   - `TURSO_AUTH_TOKEN`: dán chuỗi token ở Bước 2
3. Bấm **Deploy Blueprint**, đợi 2–3 phút là có link công khai `https://henry-study-lop7.onrender.com` để em gái mở học trên mọi thiết bị.

---

## Chuyển dữ liệu đang có trên máy Mac lên web public (nếu cần)
1. Mở web đang chạy trên máy Mac → bấm vào tên ở góc phải trên (Hồ sơ cá nhân) → phần **Dữ liệu & Sao lưu** → bấm **Tải sao lưu (.json)**.
2. Mở link web Render mới → bấm vào tên góc phải trên → bấm **Khôi phục (.json)** → chọn file vừa tải là toàn bộ bài học, đề cương, điểm số, theme và avatar sẽ được đẩy thẳng lên Turso Cloud.
