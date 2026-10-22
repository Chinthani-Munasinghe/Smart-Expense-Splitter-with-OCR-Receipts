# SmartSplit Backend API — feature/Chinthani

SmartSplit is a smart expense splitting platform featuring itemized receipt OCR.  
This repository contains the Node.js + Express + PostgreSQL backend foundation, authentication services, and database migration architecture developed by Chinthani.

---

## 🛠 Tech Stack

- **Runtime:** Node.js (v18+)
- **Framework:** Express.js (v4.21)
- **Database:** PostgreSQL (with `pg` connection pool)
- **Authentication:** JSON Web Tokens (JWT) + bcryptjs password hashing
- **Security:** Helmet, CORS (credentials-enabled), Express Rate Limit
- **Validation:** Zod v3
- **Testing:** Vitest + Supertest

---

## 📋 Prerequisites

Before running the backend, ensure you have the following installed on your system:
1. **Node.js**: v18.0.0 or higher (`node -v`)
2. **PostgreSQL**: v13.0 or higher (`psql --version` or PostgreSQL Windows Service)

---

## 🚀 Quick Setup Guide

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Open `.env` and configure your local PostgreSQL credentials:
```env
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173

DB_HOST=localhost
DB_PORT=5432
DB_NAME=smartsplit
DB_USER=postgres
DB_PASSWORD=your_postgres_password
DB_SSL=false

JWT_SECRET=super_secret_jwt_key_smartsplit_2026_chinthani_branch
JWT_EXPIRES_IN=1d
BCRYPT_SALT_ROUNDS=12
COOKIE_SECURE=false
```

### 3. Create PostgreSQL Database
Open your PostgreSQL terminal (`psql` or pgAdmin) and create the database:
```sql
CREATE DATABASE smartsplit;
```

### 4. Run Database Migrations
Execute the migration runner:
```bash
npm run migrate
```
This applies all unapplied SQL migrations in `database/migrations/` sequentially inside ACID transactions and tracks them in `schema_migrations`.

### 5. (Optional) Seed Development Users
Populate default test users (Chinthani, Ashan, Daham, Kayoothini) with pre-hashed passwords (`Password123!`):
```bash
npm run seed
```

### 6. Start the Backend Server
- **Development mode (with auto-reload):**
  ```bash
  npm run dev
  ```
- **Production mode:**
  ```bash
  npm start
  ```

The server will be available at: `http://localhost:5000`

---

## 🧪 Running Automated Tests

Run the Vitest test suite with Supertest:
```bash
npm test
```
To run tests in watch mode:
```bash
npm run test:watch
```

Tests use safe, mocked database dependencies to allow reliable execution in CI/CD and offline development without risking local data corruption.

---

## 📡 API Endpoints Reference

### 1. Health Check
- **`GET /api/health`**  
  Checks API status, server uptime, and PostgreSQL connectivity.

### 2. Authentication (`/api/auth`)
- **`POST /api/auth/register`**  
  Register a new user account.  
  *Body:* `{ "name": "Chinthani", "email": "chinthani@example.com", "password": "Password123!" }`  
  *Rate Limit:* 25 requests / 15 minutes.

- **`POST /api/auth/login`**  
  Authenticate existing user and receive JWT.  
  *Body:* `{ "email": "chinthani@example.com", "password": "Password123!" }`  
  *Rate Limit:* 25 requests / 15 minutes.

- **`GET /api/auth/me`**  
  Retrieve authenticated user profile.  
  *Header:* `Authorization: Bearer <token>` or HTTP-only cookie `token`.

- **`POST /api/auth/logout`**  
  Clears authentication cookie and ends session.

- **`PATCH /api/auth/change-password`**  
  Update user password.  
  *Header:* `Authorization: Bearer <token>`  
  *Body:* `{ "currentPassword": "Password123!", "newPassword": "NewPassword123!" }`

### 3. User Profile (`/api/users`)
- **`PATCH /api/users/me`**  
  Update permitted user fields (`name`, `avatar_url`). Protected fields (`id`, `email`, `role`, `password_hash`) are rejected.  
  *Header:* `Authorization: Bearer <token>`  
  *Body:* `{ "name": "Chinthani Munasinghe", "avatar_url": "https://..." }`

- **`GET /api/users/:id`**  
  Retrieve public profile for a user ID.

---

## 🔗 Connecting with React Frontend

In the root frontend directory:
1. Ensure `.env` contains:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
2. The frontend authentication service communicates with `POST /api/auth/register` and `POST /api/auth/login`, storing the JWT in secure state or cookies.
3. If the backend is running, the frontend automatically syncs registered users and profile changes with PostgreSQL.

---

## 🔧 Common PostgreSQL Issues & Troubleshooting

| Error | Root Cause | Solution |
| :--- | :--- | :--- |
| `ECONNREFUSED 127.0.0.1:5432` | PostgreSQL service is stopped | Start PostgreSQL service via Windows Services (`services.msc`) or `pg_ctl start`. |
| `database "smartsplit" does not exist` | Database has not been created | Run `CREATE DATABASE smartsplit;` in `psql` or pgAdmin. |
| `password authentication failed for user "postgres"` | Incorrect password in `.env` | Verify `DB_PASSWORD` in `backend/.env` matches your local Postgres password. |
| `permission denied to create extension "pgcrypto"` | Superuser privileges needed | Grant superuser privileges or run migration as `postgres` admin user. |

---

## 👥 Integration for Team Members

Please refer to [`docs/API_CONTRACT.md`](./docs/API_CONTRACT.md) for full guidelines on user UUIDs, migration naming, route registration, and middleware usage for `feature/Ashan`, `feature/Daham`, and `feature/Kayoothini`.
