# ⚡ CareerAI — AI-Powered Career Guidance Platform

A full-stack career guidance app built with React + Node.js + MongoDB + Anthropic Claude API.

## Features
- 🔐 JWT Authentication (Login / Signup)
- 📄 AI Resume Analyzer — scores, skill extraction, feedback
- 🚀 Career Path Explorer — personalized role recommendations
- 💬 Interview Prep — role-specific questions with answer hints
- 📋 Job Application Tracker — full CRUD with status pipeline

---

## Project Structure

```
career-ai/
├── public/               # CRA public assets
├── src/                  # React frontend
│   ├── components/
│   │   ├── auth/         # AuthScreen
│   │   ├── layout/       # Sidebar, Topbar
│   │   ├── pages/        # Dashboard, ResumeAnalyzer, CareerPaths, InterviewPrep, JobTracker
│   │   └── ui/           # Toast, LoadingDots, EmptyState, SkillBar
│   ├── context/          # AuthContext
│   ├── hooks/            # useJobs, useToast
│   └── services/         # api.js
├── server/               # Express backend
│   ├── controllers/      # authController, aiController, jobController
│   ├── middleware/        # auth, errorHandler
│   ├── models/           # User, Job
│   └── routes/           # auth, ai, jobs
├── .env                  # Frontend env vars
└── package.json
```

---

## Setup

### 1. Frontend

```bash
# In root directory
npm install
npm start
# → http://localhost:3000
```

### 2. Backend

```bash
cd server
npm install

# Edit server/.env and add:
# MONGO_URI=mongodb://localhost:27017/careerai
# JWT_SECRET=your_secret_key
# ANTHROPIC_API_KEY=your_anthropic_key

npm run dev
# → http://localhost:5000
```

### 3. Environment Variables

**`.env`** (frontend root):
```
REACT_APP_API_URL=http://localhost:5000/api
```

**`server/.env`**:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/careerai
JWT_SECRET=your_jwt_secret
ANTHROPIC_API_KEY=sk-ant-...
CLIENT_URL=http://localhost:3000
NODE_ENV=development
```

---

## Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React 19, React Router v6         |
| Backend   | Node.js, Express.js (ESM)         |
| Database  | MongoDB + Mongoose                |
| Auth      | JWT + bcryptjs                    |
| AI        | Anthropic Claude (claude-sonnet)  |
| Styling   | Plain CSS with CSS variables      |

---

## Demo Login
```
Email:    demo@careerai.com
Password: password123
```
(Works offline — falls back to demo data when backend is not connected)
