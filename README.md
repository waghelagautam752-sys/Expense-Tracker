# Expense Tracker (Full Stack)

A full-stack Expense Tracker application with JWT authentication, PostgreSQL persistence, and a FastAPI REST API.

## Tech Stack

- **Backend:** Python, FastAPI, SQLAlchemy, PostgreSQL, PyJWT, Passlib (bcrypt)
- **Frontend:** HTML, CSS, JavaScript (`fetch` API)

---

## Local Setup

### 1. Backend Setup

1. Navigate to the `Backend` folder:
   ```bash
   cd Backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python3 -m venv venv
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Create a `.env` file in `Backend/`:
   ```env
   DATABASE_URL=postgresql://username:password@localhost:5432/expense_tracker
   JWT_SECRET=your_secret_key_here
   ```
5. Start the FastAPI server:
   ```bash
   uvicorn main:app --reload
   ```
   The API will run at `http://127.0.0.1:8000` (Swagger docs at `http://127.0.0.1:8000/docs`).

### 2. Frontend Setup

1. Open `Frontend/signup.html` (or `Frontend/login.html`) using VS Code **Live Server** or any static file server:
   ```bash
   python3 -m http.server 5500 --directory Frontend
   ```
2. Open `http://127.0.0.1:5500/signup.html` in your browser.

---

## API Endpoints

### Authentication

| Method | Endpoint | Description | Auth Required |
| ------ | -------- | ----------- | ------------- |
| `POST` | `/signup` | Register a new user (`email`, `password`) | No |
| `POST` | `/login` | Log in and receive a JWT `access_token` | No |

### Expenses

All expense endpoints require the `Authorization: Bearer <token>` header.

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| `GET` | `/expenses` | Get all expenses for the logged-in user |
| `POST` | `/expenses` | Add a new expense (`title`, `amount`, `date`) |
| `PUT` | `/expenses/{expense_id}` | Update an existing expense |
| `DELETE` | `/expenses/{expense_id}` | Delete an expense |
# Expense-Tracker
