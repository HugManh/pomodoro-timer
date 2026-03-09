# ⏱️ Pomodoro Timer App

A modern, minimalist, and efficient Pomodoro Timer application supporting multiple platforms (**Web**, **Windows**, and **macOS**). Designed with a premium interface, smooth effects, and a professional CI/CD pipeline.

[Tiếng Việt](./README.md) | English

## ✨ Key Features

- **⏱️ Smart Timer**: Supports 3 modes: Pomodoro (25m), Short Break (5m), and Long Break (15m).
- **🎨 Aesthetic Interface**: Modern Glassmorphism design, minimalist with soothing colors.
- **💻 Cross-platform**: Runs smoothly on web browsers and Desktop applications (Electron).
- **🔔 Audio Notifications**: Gentle sound alerts when a focus session ends.
- **📊 Progress Bar**: Visual tracking of remaining time in each session.
- **📦 Professional Packaging**: Supports Setup installer and Portable versions for Windows/macOS.

## 🛠️ Tech Stack

- **Core**: HTML5, CSS3 (Vanilla), JavaScript (ES6+)
- **Desktop Framework**: [Electron](https://www.electronjs.org/) (v40+)
- **Quality Control**: ESLint (Flat Config)
- **CI/CD**: GitHub Actions with automatic Telegram notifications
- **Build Tool**: Electron Builder

## 🚀 Developer Guide

### 1. System Requirements
- **Node.js**: Version 20 LTS or higher.
- **npm**: Included with Node.js.

### 2. Installation
```bash
# Clone the project
git clone https://github.com/HugManh/pomodoro-timer.git
cd pomodoro-timer

# Install dependencies
npm install
```

### 3. Running Development Environment
- **Desktop App**: `npm start`
- **Web App**: `npm run start:web` (Opens at http://localhost:3000)

### 4. Code Quality (Linting)
The project uses ESLint to ensure code quality:
```bash
npm run lint
```

## 🏗️ Build & Packaging

To create production installers for end-users, run:
```bash
npm run build
```

The output will be located in the `dist/` directory:
- **Windows**: `.exe` (Setup) & `.exe` (Portable)
- **macOS**: `.dmg` & `.zip`

## 🌉 Project Structure

```text
├── .github/workflows/  # CI/CD Configuration (Lint -> Audit -> Build)
├── assets/             # App icons and build resources
├── web/                # Frontend source code (HTML, CSS, JS)
│   ├── index.html      # Main interface
│   ├── style.css       # Aesthetic UI definitions
│   └── script.js       # Timer logic & Audio
├── main.js             # Electron Main Process (Security config)
├── preload.js          # Electron Preload Script (Context isolation)
├── eslint.config.js    # Linting configuration
└── package.json        # Project config and dependencies
```

## 🔒 Security & Quality

The project adheres to modern Electron security standards:
- ✅ **Context Isolation**: Enabled by default to prevent renderer access to Node.js APIs.
- ✅ **Node Integration**: Disabled in the renderer process for safety.
- ✅ **Preload Scripts**: Used for secure communication between Main and Renderer.
- ✅ **Dependency Audit**: CI/CD pipeline automatically scans for security vulnerabilities (Critical/High).

---
*Developed with ❤️ by [HugManh](https://github.com/HugManh)*
