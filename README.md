# ⏱️ Pomodoro Timer App

Một ứng dụng Pomodoro Timer hiện đại, tối giản và hiệu quả, hỗ trợ đa nền tảng (**Web**, **Windows**, và **macOS**). Được thiết kế với giao diện cao cấp, hiệu ứng mượt mà và quy trình CI/CD chuyên nghiệp.

Tiếng Việt | [English](./README_EN.md)

## ✨ Tính năng chính

- **⏱️ Timer thông minh**: Hỗ trợ 3 chế độ: Pomodoro (25p), Short Break (5p), và Long Break (15p).
- **🎨 Giao diện Aesthetic**: Thiết kế Glassmorphism hiện đại, tối giản với màu sắc dịu mắt.
- **� Đa nền tảng**: Chạy mượt mà trên trình duyệt web và ứng dụng Desktop (Electron).
- **🔔 Thông báo Audio**: Cảnh báo bằng âm thanh nhẹ nhàng khi kết thúc phiên tập trung.
- **📊 Thanh tiến trình**: Theo dõi trực quan thời gian còn lại trong phiên.
- **�📦 Đóng gói chuyên nghiệp**: Hỗ trợ bản cài đặt (Setup) và bản Portable cho Windows/macOS.

## �️ Công nghệ sử dụng

- **Core**: HTML5, CSS3 (Vanilla), JavaScript (ES6+)
- **Desktop Framework**: [Electron](https://www.electronjs.org/) (v40+)
- **Quality Control**: ESLint (Flat Config)
- **CI/CD**: GitHub Actions với thông báo Telegram tự động
- **Build Tool**: Electron Builder

## � Hướng dẫn cho Lập trình viên

### 1. Yêu cầu hệ thống
- **Node.js**: Phiên bản 20 LTS trở lên.
- **npm**: Đi kèm với Node.js.

### 2. Cài đặt
```bash
# Clone dự án
git clone https://github.com/HugManh/pomodoro-timer.git
cd pomodoro-timer

# Cài đặt thư viện
npm install
```

### 3. Chạy môi trường phát triển (Development)
- **Desktop App**: `npm start`
- **Web App**: `npm run start:web` (Mở tại http://localhost:3000)

### 4. Kiểm tra mã nguồn (Linting)
Dự án sử dụng ESLint để đảm bảo chất lượng mã:
```bash
npm run lint
```

## 🏗️ Quy trình Đóng gói (Build)

Để tạo bộ cài đặt cho người dùng cuối, chạy lệnh sau:
```bash
npm run build
```

Sản phẩm sau khi build sẽ nằm trong thư mục `dist/`:
- **Windows**: `.exe` (Setup) & `.exe` (Portable)
- **macOS**: `.dmg` & `.zip`

## 🌉 Cấu trúc dự án

```text
├── .github/workflows/  # Cấu hình CI/CD (Lint -> Audit -> Build)
├── assets/             # Icon ứng dụng và tài nguyên build
├── web/                # Mã nguồn Frontend (HTML, CSS, JS)
│   ├── index.html      # Giao diện chính
│   ├── style.css       # Định nghĩa giao diện Aesthetic
│   └── script.js       # Logic Timer & Âm thanh
├── main.js             # Electron Main Process (Cấu hình bảo mật)
├── preload.js          # Electron Preload Script (Cô lập Context)
├── eslint.config.js    # Cấu hình kiểm tra mã nguồn
└── package.json        # Cấu hình dự án và dependencies
```

## � Bảo mật & Chất lượng

Dự án tuân thủ các tiêu chuẩn bảo mật hiện đại của Electron:
- ✅ **Context Isolation**: Bật mặc định để ngăn renderer truy cập Node.js API.
- ✅ **Node Integration**: Tắt trong renderer process để đảm bảo an toàn.
- ✅ **Preload Scripts**: Sử dụng để giao tiếp an toàn giữa Main và Renderer.
- ✅ **Dependency Audit**: Quy trình CI/CD tự động quét lỗ hổng bảo mật (Critical/High).

---
*Phát triển với ❤️ bởi [HugManh](https://github.com/HugManh)*
