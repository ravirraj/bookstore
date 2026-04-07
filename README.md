# Bookstore (MERN)

Monorepo structure:

- `backend` (Express + MongoDB)
- `frontend` (React + Vite)

## Environment samples

Use these sample files:

- `backend/.env.example`
- `frontend/.env.example`

Create local env files:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

## Local run (without Docker)

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend default: `http://localhost:5173`

## Dockerized run

This repo includes:

- `backend/Dockerfile`
- `frontend/Dockerfile`
- `frontend/nginx.conf`
- `docker-compose.yml`

Start all services:

```bash
docker compose up --build
```

Services:

- Frontend: `http://localhost:8080`
- Backend API: `http://localhost:5000/api`
- MongoDB: `mongodb://localhost:27017`

Stop services:

```bash
docker compose down
```

Stop and remove DB volume:

```bash
docker compose down -v
```

## Notes

- Frontend API base URL is now configurable via `VITE_API_URL` and defaults to `/api`.
- In Docker, Nginx proxies `/api` to backend automatically.
