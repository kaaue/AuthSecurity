# AuthApp — Frontend (React + Vite)

Login and registration interface that connects to the AuthApi C# backend.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed → [nodejs.org](https://nodejs.org)
- AuthApi backend running on `http://localhost:5000`

### Install & Run

```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:3000** in your browser.

---

## 📁 Structure

```
src/
├── context/
│   ├── AuthContext.jsx       # JWT storage, login/logout state
│   └── LanguageContext.jsx   # PT/EN language switching
├── components/
│   ├── LangToggle.jsx        # PT | EN toggle button (top-right)
│   └── PrivateRoute.jsx      # Redirects unauthenticated users to /login
├── pages/
│   ├── LoginPage.jsx         # /login
│   ├── RegisterPage.jsx      # /register
│   └── DashboardPage.jsx     # /dashboard (protected)
├── services/
│   └── authService.js        # All axios calls to the C# API
├── i18n/
│   └── translations.js       # All PT and EN strings
└── index.css                 # Global styles
```

---

## 🌐 Language

A **PT | EN** toggle button is always visible in the top-right corner of every page.
The selected language is saved in `localStorage` and persists across page refreshes.

To add a new language (e.g., Spanish):
1. Add `es: { ... }` to `src/i18n/translations.js`
2. Update `LanguageContext.jsx` to cycle through 3 options

---

## 🔗 API Connection

All API calls go through `src/services/authService.js`.
The Vite proxy (in `vite.config.js`) forwards `/api/*` → `http://localhost:5000/api/*`,
so no CORS issues in development.

| Route | Method | Description |
|---|---|---|
| `/api/auth/register` | POST | Create account |
| `/api/auth/login` | POST | Get JWT token |
| `/api/auth/me` | GET | Get current user (Bearer) |

---

## 📦 Dependencies

| Package | Purpose |
|---|---|
| `react-router-dom` | Page navigation |
| `react-hook-form` | Form validation |
| `axios` | HTTP requests to the API |
| `jwt-decode` | Read JWT expiry on app load |
