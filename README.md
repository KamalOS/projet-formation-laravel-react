# Projet Formation Laravel

This project is divided into two parts: a **Laravel backend** (`formation-backend`) and a **React + Vite frontend** (`formation-frontend`).

## Prerequisites
- **PHP** & **Composer**
- **Node.js** & **npm**

---

## 1. Setup the Backend (Laravel API)

Open a terminal and navigate to the backend directory:
```bash
cd formation-backend
```

1. **Install dependencies:**
   ```bash
   composer install
   ```

2. **Setup environment variables:**
   Copy the example `.env` file to create your own:
   ```bash
   cp .env.example .env
   ```
   *(On Windows Command Prompt or PowerShell, use `copy .env.example .env`)*

3. **Generate application key:**
   ```bash
   php artisan key:generate
   ```

4. **Run database migrations:**
   By default, the project uses a SQLite database. Run migrations to create the tables:
   ```bash
   php artisan migrate
   ```
   *(If prompted to create the SQLite database file, choose `yes`)*

5. **Start the development server:**
   ```bash
   php artisan serve
   ```
   The backend API will be available at `http://localhost:8000`. Leave this terminal running.

---

## 2. Setup the Frontend (React / Vite)

Open a **new** terminal window and navigate to the frontend directory from the project root:
```bash
cd formation-frontend
```

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```
   The Vite dev server will start, and the frontend will typically be available at `http://localhost:5173`.

### Connecting Frontend to Backend
The frontend is already configured to communicate with the backend at `http://localhost:8000/api`. 
If your backend is running on a different port, update the `VITE_API_URL` variable in the `formation-frontend/.env` file:
```env
VITE_API_URL=http://localhost:<PORT>/api
```
