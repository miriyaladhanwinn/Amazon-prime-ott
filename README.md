<div align="center">

<img src="Frontend/assets/logo.png" alt="Prime OTT Logo" width="120"/>

# 🎬 Prime OTT — Streaming Desktop App

**A full-stack OTT (Over-The-Top) streaming desktop application inspired by Amazon Prime Video.**  
Built by **Dhanwinn** using Electron, Node.js, Express, and pure Vanilla JavaScript — zero frameworks.

![Version](https://img.shields.io/badge/version-2.0.0-blue?style=flat-square)
![Electron](https://img.shields.io/badge/Electron-28-47848F?style=flat-square&logo=electron)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=flat-square&logo=node.js)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=flat-square&logo=javascript)
![License](https://img.shields.io/badge/license-ISC-green?style=flat-square)

</div>

---

## 📸 Screenshots

> *(Run the app → take screenshots → place them in a `screenshots/` folder and update these links)*

| Home Page | Video Player |
|-----------|-------------|
| ![Home](screenshots/home.png) | ![Player](screenshots/player.png) |

| Login Page | Admin Panel |
|------------|-------------|
| ![Login](screenshots/login.png) | ![Admin](screenshots/admin.png) |

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🔐 **Authentication** | Register / Login with token-based session management |
| 🎬 **Hero Banner** | Auto-rotating cinematic banner with Ken Burns effect |
| 📺 **Trending Section** | Horizontally scrollable movie card rows |
| 🔍 **Live Search** | Real-time movie search by title or genre |
| 🎭 **Genre Filter** | Filter by Action, Drama, Thriller |
| ❤️ **Watchlist** | Add/remove movies, persisted via API |
| ▶️ **Video Player** | Full-screen player with custom controls |
| ⏩ **HTTP Streaming** | Range-request based streaming — supports seeking and resume |
| 🕐 **Continue Watching** | Resumes playback from where you left off |
| ⌨️ **Keyboard Shortcuts** | Full keyboard navigation in player |
| 👤 **User Profiles** | Multi-profile support |
| 💳 **Subscription Plans** | Free / Basic / Premium tier selection |
| 🛡️ **Admin Dashboard** | Manage content and users |
| 📥 **Downloads Page** | Track downloadable content |
| ⚙️ **Settings** | Account and app preferences |

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Desktop Shell** | [Electron 28](https://www.electronjs.org/) |
| **Frontend** | HTML5, CSS3, Vanilla JavaScript |
| **Backend API** | Node.js + Express.js (Port 3000) |
| **Streaming Server** | Node.js with HTTP Range Requests (Port 3001) |
| **Auth** | Token-based sessions via `crypto.randomBytes` |
| **Fonts** | Google Fonts — Bebas Neue + DM Sans |

---

## 📁 Project Structure

```
prime-ott/
├── electron.js                 ← Electron entry — auto-starts both servers
├── package.json
│
├── Frontend/
│   ├── index.html              ← Home: hero banner, trending, search
│   ├── login.html              ← Cinematic login with background slider
│   ├── signup.html             ← Registration with password strength meter
│   ├── player.html             ← Full-screen video player
│   ├── watchlist.html          ← Saved movies grid
│   ├── plans.html              ← Subscription plans
│   ├── admin.html              ← Admin dashboard
│   ├── profiles.html           ← User profiles
│   ├── settings.html           ← App settings
│   ├── downloads.html          ← Downloads page
│   ├── history.html            ← Watch history
│   ├── css/
│   │   └── global.css          ← Shared styles
│   ├── js/
│   │   ├── utils.js            ← Shared utilities
│   │   └── data.js             ← Movie data and config
│   └── assets/                 ← 📸 Place your image files here
│
├── backend/
│   ├── server.js               ← Express REST API
│   └── package.json
│
└── streaming/
    ├── server.js               ← Video streaming server (range requests)
    ├── package.json
    └── videos/                 ← 🎬 Place your .mp4 files here
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or above
- npm

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/prime-ott.git
cd prime-ott

# 2. Install all dependencies
npm run install:all

# 3. Add your assets
#    → Place movie images (kgf.jpg, rrr.jpg, etc.) in  Frontend/assets/
#    → Place movie videos (kgf.mp4, rrr.mp4, etc.) in  streaming/videos/

# 4. Launch the app
npm start
```

The Electron app automatically starts:
- ✅ API Backend → `http://localhost:3000`
- ✅ Streaming Server → `http://localhost:3001`
- ✅ Desktop Window → Opens automatically

### Available Scripts

```bash
npm start               # Launch full Electron app (recommended)
npm run start:backend   # Run only the API server
npm run start:streaming # Run only the streaming server
npm run install:all     # Install backend + streaming dependencies
```

---

## ⌨️ Keyboard Shortcuts (Player)

| Key | Action |
|-----|--------|
| `Space` | Play / Pause |
| `→` | Forward 10 seconds |
| `←` | Rewind 10 seconds |
| `↑` | Volume Up |
| `↓` | Volume Down |
| `F` | Toggle Fullscreen |

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/auth/register` | Create account |
| `POST` | `/auth/login` | Login and get session token |
| `POST` | `/auth/logout` | Logout session |
| `GET` | `/me` | Get current user profile |
| `PUT` | `/me` | Update profile |
| `GET` | `/movies` | List all movies |
| `GET` | `/watchlist` | Get user's watchlist |
| `POST` | `/watchlist` | Add movie to watchlist |
| `DELETE` | `/watchlist/:id` | Remove from watchlist |
| `POST` | `/subscribe` | Change subscription plan |

---

## 🎯 What I Learned

- **Electron architecture** — main process, renderer process, and window lifecycle management
- **HTTP Range Requests** — implementing resumable, seekable video streaming from scratch in Node.js
- **REST API design** — building auth, sessions, and resource endpoints with Express
- **Token-based authentication** — generating and managing secure session tokens with Node.js `crypto`
- **Multi-server orchestration** — auto-spawning and managing child processes from the Electron main process
- **Vanilla JS SPA patterns** — building a full multi-page app without any framework
- **Cinematic CSS techniques** — Ken Burns effect, smooth transitions, glass-morphism styling

---

## 🔮 Future Improvements

- [ ] Replace in-memory store with **MongoDB / SQLite** for data persistence
- [ ] Add **JWT authentication** with refresh tokens
- [ ] Implement **subtitle support** (.vtt / .srt files)
- [ ] Package into installable `.exe` / `.dmg` using `electron-builder`
- [ ] Deploy backend to **Railway / Render** for online access
- [ ] Add unit tests with **Jest**

---

## 📝 Notes

- No database needed to run — uses in-memory store for a quick demo setup
- The streaming server implements **HTTP range requests** enabling proper video seeking
- Electron auto-starts both backend servers on launch — single `npm start` is all you need
- For production: replace in-memory auth with JWT + a persistent database

---

## 📄 License

ISC © 2026 — Built by **Dhanwinn**
