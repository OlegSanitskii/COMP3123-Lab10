# Lab 10 Redux + JWT Full Demo

Demonstrates:

- React + Redux Toolkit on the frontend
- Node.js + Express + JWT on the backend
- Full JWT authentication flow:
  - Login with username/password
  - Backend issues a signed JWT
  - Frontend stores the JWT in Redux
  - Frontend sends JWT in `Authorization: Bearer ...` header
  - Backend protects `/api/profile` using the token

## Project structure

- `/` – React application (frontend)
- `/backend` – Node.js API (backend)

## How to run

### 1. Backend (JWT API)

```bash
cd backend
npm install
npm start
```

Backend will listen on `http://localhost:4000`.

### 2. Frontend (React + Redux)

In a **separate terminal**:

```bash
npm install
npm start
```

Frontend will run at `http://localhost:3000` and proxy API calls to the backend (`/api/*` → `http://localhost:4000`).

## Login credentials

```text
username: admin
password: 123
```

## Endpoints

- `POST /api/login` – expects `{ "username": "...", "password": "..." }`
  - On success returns `{ "token": "JWT_HERE" }`
- `GET /api/profile` – requires `Authorization: Bearer <token>` header
  - On success returns JSON with decoded user info from the token
