# Pomodoro Timer App

Ứng dụng Pomodoro Timer hiện đại, hỗ trợ đa nền tảng (**Web** và **Desktop Windows**). Được thiết kế với giao diện cao cấp, hiệu ứng mượt mà và khả năng đóng gói chuyên nghiệp.

---

## 🚀 Tính năng chính
- ⏱️ Đếm ngược thời gian tập trung (Pomodoro).
- 🎨 Giao diện hiện đại, tối giản.
- 📦 Hỗ trợ bản cài đặt (Setup) và bản chạy ngay (Portable) cho Windows.
- 🖼️ Icon ứng dụng thiết kế riêng biệt.

---

## 🛠️ Hướng dẫn cài đặt cho lập trình viên

### 1. Yêu cầu hệ thống
- Tải và cài đặt [Node.js](https://nodejs.org/) (Phiên bản LTS).

### 2. Clone và cài đặt thư viện
Mở Terminal (hoặc Command Prompt/PowerShell) và thực hiện các bước sau:

```bash
# Clone source code (nếu tải zip thì bỏ qua bước này)
git clone <url-cua-ban>
cd pomodoro-timer

# Cài đặt các dependencies
npm install
```

### 3. Chạy trong môi trường phát triển (Development)
- **Desktop App:** `npm start`
- **Web App:** `npm run start:web`

---

## 🏗️ Hướng dẫn Đóng gói (Build)

Để tạo bộ cài đặt chuyên nghiệp cho người dùng cuối:

```bash
npm run build
```

Sau khi lệnh chạy xong, các tệp tin sau sẽ xuất hiện trong thư mục `dist/`:
- **Windows:**
  - `PomodoroTimerSetup-x64-1.0.0.exe` (Bản cài đặt).
  - `PomodoroTimerPortable-x64-1.0.0.exe` (Bản chạy ngay).
- **macOS:**
  - `PomodoroTimer-1.0.0.dmg` (File nén cài đặt).
  - `PomodoroTimer-1.0.0-mac.zip` (Bản chạy ngay).

> **Lưu ý:** Thư mục `assets/` chứa icon và tài nguyên quan trọng cho quá trình build, không được xóa. Thư mục này bao gồm `icon.ico` cho Windows và `icon.png` dùng để generate icon cho macOS.

---

## 📥 Hướng dẫn cho Người dùng cuối

### Cài đặt ứng dụng
1. Tải file `PomodoroTimerSetup-x64-1.0.0.exe`.
2. Chạy file và chọn thư mục cài đặt theo ý muốn.
3. Sau khi cài đặt, bạn có thể mở ứng dụng từ màn hình Desktop hoặc menu Start.

### Gỡ cài đặt (Uninstall)
1. Vào **Settings** -> **Apps** -> **Installed Apps** trên Windows.
2. Tìm kiếm **PomodoroTimer**.
3. Chọn **Uninstall** để gỡ bỏ hoàn toàn ứng dụng khỏi hệ thống.

---

## 📁 Cấu trúc dự án
- `web/`: Toàn bộ mã nguồn giao diện (HTML, CSS, JS).
- `assets/`: Chứa icon ứng dụng và tài nguyên build.
- `main.js`: File điều khiển chính của Electron (Main Process).
- `package.json`: Cấu hình dự án và các script build.

---
*Phát triển bởi manhph*
