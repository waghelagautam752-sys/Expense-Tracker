
# Expense Tracker — Codebase Summary

A full-stack Expense Tracker with JWT authentication, PostgreSQL persistence, FastAPI backend (deployed on Render), and HTML/CSS/JS frontend (deployed on Vercel).

---

## Architecture

```text
Frontend (Vercel: HTML/CSS/JS)
   │  fetch() + Authorization: Bearer <JWT>
   ▼
Backend (Render: FastAPI + SQLAlchemy)
   │  psycopg[binary] + DATABASE_URL
   ▼
Database (Render: PostgreSQL)
```

---

## Live URLs & Repository

- **GitHub:** https://github.com/waghelagautam752-sys/Expense-Tracker
- **Frontend (Vercel):** https://expense-tracker-frontend-alpha-three.vercel.app
- **Backend API (Render):** https://expense-tracker-6h1v.onrender.com

---

## Project Structure

### `Backend/`
- **`main.py`** — FastAPI app entry point, CORS middleware, table creation (`create_all`), auth routes (`/signup`, `/login`), and user-scoped expense CRUD routes (`/expenses`, `/expenses/{expense_id}`).
- **`auth.py`** — Password hashing/verification (`passlib` + `bcrypt`), JWT creation/decoding (`PyJWT`, `HS256`, 24h expiry), and `get_current_user` dependency.
- **`database.py`** — SQLAlchemy `engine`, `SessionLocal`, `Base`, and `get_db()` session dependency reading `DATABASE_URL` from `.env`.
- **`model.py`** — SQLAlchemy ORM models:
  - `User` (`users` table: `id`, `email`, `hashed_password`)
  - `Expense` (`expenses` table: `id`, `title`, `amount`, `date`, `user_id` FK → `users.id`)
- **`schemas.py`** — Pydantic request validation models (`UserCreate`, `ExpenseCreate`).
- **`init_db.py`** — Optional standalone script to create database tables.
- **`requirements.txt`** — Python dependencies (`fastapi`, `uvicorn`, `pydantic`, `python-dotenv`, `sqlalchemy`, `psycopg[binary]`, `pyjwt`, `passlib[bcrypt]`).
- **`.env`** — Local environment variables (`DATABASE_URL`, `JWT_SECRET`), ignored by Git.

### `Frontend/`
- **`index.html`** — Landing page.
- **`signup.html`** — User registration form wired to `POST /signup`.
- **`login.html`** — User login form wired to `POST /login`; stores JWT `access_token` in `localStorage`.
- **`dashboard.html`** — Main dashboard UI (summary cards, add/edit expense form, expense table).
- **`script.js`** — Dashboard logic: checks JWT token, calls `GET`/`POST`/`PUT`/`DELETE /expenses` with `Authorization: Bearer <token>`, handles `401` redirects, and computes total/monthly/transaction summaries.
- **`style.css`** — Application styling.

### Root
- **`README.md`** — Local setup instructions and API endpoint documentation.
- **`.gitignore`** — Excludes `.env`, `venv/`, and `__pycache__/`.
