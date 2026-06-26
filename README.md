# 🧠 DSA Explainer

A full-stack web application for mastering Data Structures & Algorithms through step-by-step visual explanations, multi-language code solutions, and personal progress tracking.

**Built with:** React · Express · Node.js · Firebase (Firestore + Auth)

---

## ✨ Features

- 📚 **Problem Library** — Curated DSA problems with descriptions, examples, constraints
- 🎬 **Visual Walkthroughs** — Animated step-by-step algorithm breakdowns
- 💻 **Multi-language Solutions** — JavaScript, Python, and C++ with syntax highlighting
- 🔍 **Search & Filter** — By category, difficulty, and keyword
- 🔖 **Bookmarks** — Save problems for later review
- ✅ **Progress Tracking** — Mark solved/attempted, add personal notes
- 🔐 **Google Auth** — Firebase Authentication with Google Sign-In

---

## 🗂 Project Structure

```
dsa-explainer/
├── client/               # React frontend
│   ├── src/
│   │   ├── components/   # Navbar, ProblemCard, CodeViewer, VisualSteps
│   │   ├── pages/        # Home, ProblemDetail, Bookmarks
│   │   ├── context/      # AuthContext (Firebase Auth)
│   │   ├── config/       # Firebase web SDK config
│   │   └── utils/        # Axios API service
│   └── public/
└── server/               # Express backend
    ├── config/           # Firebase Admin SDK, seed data
    ├── controllers/      # Problems, progress, bookmarks logic
    ├── routes/           # Express routes
    └── index.js          # Server entry point
```

---

## 🚀 Setup

### 1. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable **Firestore Database** (start in test mode)
4. Enable **Authentication** → Google provider
5. Get your web app config (Project Settings → Your apps → Web)
6. Get Admin SDK credentials (Project Settings → Service Accounts → Generate new private key)

### 2. Server Setup

```bash
cd server
cp .env.example .env
# Fill in your Firebase Admin SDK credentials in .env
npm install
npm run dev
```

### 3. Client Setup

```bash
cd client
cp .env.example .env
# Fill in your Firebase Web SDK config in .env
npm install
npm start
```

### 4. Seed the Database

Once both are running, click **"🚀 Load Problems"** on the home page, or call:
```
POST http://localhost:5000/api/problems/seed
```

---

## 🔧 Environment Variables

### `server/.env`

| Variable | Description |
|---|---|
| `PORT` | Server port (default 5000) |
| `FIREBASE_PROJECT_ID` | Your Firebase project ID |
| `FIREBASE_PRIVATE_KEY` | Admin SDK private key |
| `FIREBASE_CLIENT_EMAIL` | Admin SDK client email |
| `FIREBASE_DATABASE_URL` | Realtime DB URL |
| `CLIENT_URL` | React app URL for CORS |

### `client/.env`

| Variable | Description |
|---|---|
| `REACT_APP_FIREBASE_API_KEY` | Web SDK API key |
| `REACT_APP_FIREBASE_AUTH_DOMAIN` | Auth domain |
| `REACT_APP_FIREBASE_PROJECT_ID` | Project ID |
| `REACT_APP_FIREBASE_APP_ID` | App ID |
| `REACT_APP_API_URL` | Backend URL |

---

## 📡 API Endpoints

| Method | Route | Description |
|---|---|---|
| GET | `/api/problems` | Get all problems (supports `?category=&difficulty=&search=`) |
| GET | `/api/problems/:id` | Get single problem |
| GET | `/api/problems/stats` | Get problem stats |
| POST | `/api/problems/seed` | Seed database with initial problems |
| POST | `/api/problems/progress` | Save user progress |
| GET | `/api/problems/progress/:userId` | Get user's progress |
| POST | `/api/problems/bookmarks/toggle` | Toggle bookmark |
| GET | `/api/problems/bookmarks/:userId` | Get user's bookmarks |

---

## 🛠 Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React 18, Axios, Lucide Icons |
| Backend | Node.js, Express 4 |
| Database | Firebase Firestore |
| Auth | Firebase Authentication (Google) |
| Styling | Inline CSS (dark theme, no extra deps) |

---

## 🤝 Adding More Problems

Edit `server/config/seedData.js` and add a new problem object following the existing schema. Then re-run the seed endpoint.

---

## 📄 License

MIT
