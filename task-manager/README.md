# Task Manager (MERN)

A production-ready Task Management web app with:
- **React (Frontend)**
- **Node.js + Express (Backend)**
- **MongoDB + Mongoose**
- **JWT Authentication**
- CRUD operations for tasks + filters

## Features
1. User Registration & Login (JWT)
2. Add Task
3. Update Task
4. Delete Task
5. Mark Task as Completed
6. Get all tasks for logged-in user
7. Filter tasks: **completed / pending**
8. Input validation + proper error handling

---

## Folder Structure
- `backend/` Express API + MongoDB models
- `frontend/` React app

---

## Prerequisites
- Node.js (LTS)
- MongoDB (local or Atlas)

---

## Backend Setup
```bash
cd backend
copy .env.example .env
npm install
npm run dev
```

### Backend Env Vars
See `backend/.env.example`.

---

## Frontend Setup
```bash
cd frontend
copy .env.example .env
npm install
npm run dev
```

The frontend expects the backend URL via `.env` (VITE_API_BASE_URL).

---

## Run Both
- Backend: `http://localhost:5000`
- Frontend: `http://localhost:5173`

---

## Deployment Guide

### Backend
1. Set env vars (PORT, MONGODB_URI, JWT_SECRET, JWT_EXPIRES_IN, CLIENT_ORIGIN).
2. Install dependencies: `npm install`
3. Start: `npm start`

### Frontend
1. Set `VITE_API_BASE_URL` in your hosting environment.
2. Build: `npm run build`
3. Serve static files (Vercel/Netlify/etc.).

---

## Notes
- JWT is stored in `localStorage`.
- API calls use Axios.
- All task routes are protected using the `Authorization: Bearer <token>` header.


---

## API Endpoints
### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`

### Tasks (protected)
Authorization: `Bearer <token>`
- `POST /api/tasks`
- `GET /api/tasks?status=all|completed|pending`
- `PATCH /api/tasks/:id`
- `DELETE /api/tasks/:id`
- `POST /api/tasks/:id/complete`


