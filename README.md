# SkillPath AI

An adaptive learning platform that helps you crack tech interviews through AI-powered quizzes, structured roadmaps, and progress analytics.

## Features

- JWT authentication with refresh token rotation
- AI-powered quiz generation (OpenAI GPT-3.5)
- AI-powered roadmap generation
- Progress tracking with weak area detection
- Dark / light theme
- Fully responsive

## Tech Stack

**Frontend:** React, Redux Toolkit, React Router, Recharts, Lucide React  
**Backend:** Node.js, Express, MongoDB, Mongoose, JWT  
**AI:** OpenAI GPT-3.5 Turbo  
**DevOps:** Docker, GitHub Actions, Render, Vercel

## Local Setup

### Prerequisites
- Node.js 20+
- MongoDB Atlas account
- OpenAI API key

### Backend
```bash
cd server
npm install
cp .env.example .env   # fill in your values
npm run dev
```

### Frontend
```bash
cd client
npm install
npm run dev
```

### Docker
```bash
docker-compose up --build
```

## Architecture
```
client/          React SPA (Vite)
server/          Express REST API
  ├── config/    DB + OpenAI config
  ├── controllers/
  ├── middlewares/
  ├── models/    Mongoose schemas
  ├── routes/
  └── services/  AI business logic
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login |
| POST | /api/auth/refresh | Refresh token |
| GET | /api/quiz/all | Get all quizzes |
| POST | /api/quiz/create | Create quiz |
| POST | /api/quiz/:id/submit | Submit quiz |
| GET | /api/progress/me | Get progress |
| GET | /api/progress/weak-areas | Get weak areas |
| GET | /api/roadmap/topic/:topic | Get roadmap |
| POST | /api/ai/generate-quiz | AI quiz |
| POST | /api/ai/generate-roadmap | AI roadmap |