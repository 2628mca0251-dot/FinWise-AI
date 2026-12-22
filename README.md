# FinWise AI

**AI-powered personal finance management platform**

[![React](https://img.shields.io/badge/React-18-blue?logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite)](https://vitejs.dev)
[![Node.js](https://img.shields.io/badge/Node.js-20+-green?logo=node.js)](https://nodejs.org)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-green?logo=mongodb)](https://mongoosejs.com)
[![License](https://img.shields.io/badge/License-MIT-yellow)](#license)

FinWise AI is a modern financial management platform that helps users track income, expenses, budgets, goals, and financial plans — with an integrated AI assistant powered by Google Gemini.

## Features

- **Dashboard** — Financial overview with charts and insights
- **Transactions** — Full ledger with search, filtering, and CRUD
- **Budgets & Goals** — Set limits and track savings milestones
- **Financial Plans** — Create, compare, and manage scenarios
- **AI Assistant** — Conversational financial insights (Gemini)
- **Reports** — Income, expense, and savings summaries
- **Authentication** — Secure JWT-based login and signup

## Tech Stack

| Layer      | Technologies                                      |
|------------|---------------------------------------------------|
| Frontend   | React 18, Vite, Tailwind CSS, React Router, Recharts, Lucide |
| Backend    | Node.js, Express 5, MongoDB (Mongoose), JWT       |
| AI         | Google Gemini                                     |
| Testing    | Vitest, Node test runner                          |

## Getting Started

### Prerequisites

- Node.js 20+
- MongoDB (local or Atlas)
- Gemini API key (optional, for AI features)

### Frontend

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

### Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI, JWT secret, and Gemini API key
npm run dev
```

Backend runs on [http://localhost:5000](http://localhost:5000)

### Environment Variables (`backend/.env`)

```env
PORT=5000
NODE_ENV=development
FRONTEND_ORIGIN=http://localhost:5173,http://127.0.0.1:5173
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_secret
JWT_EXPIRES_IN=7d
GEMINI_API_KEY=your_gemini_key
GEMINI_MODEL=gemini-1.5-flash
```

## Available Scripts

| Command          | Description              |
|------------------|--------------------------|
| `npm run dev`    | Start frontend (Vite)    |
| `npm run build`  | Production build         |
| `npm run preview`| Preview production build |
| `npm test`       | Run frontend tests       |
| `npm run lint`   | Lint with oxlint         |

## Project Structure

```
FinWise-AI/
├── src/                 # Frontend (React)
│   ├── components/
│   ├── pages/
│   ├── context/
│   ├── routes/
│   └── ...
├── backend/             # Backend (Express + MongoDB)
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── ...
│   └── .env.example
├── public/
└── package.json
```

## License

MIT
