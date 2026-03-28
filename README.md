# Teacher Hub - Full Stack Auth Project

This project implements a Teacher Management System with JWT Authentication using CodeIgniter 4 (Backend) and React + Vite (Frontend).

## 🚀 Features
- **JWT Authentication**: Secure login and registration.
- **Single POST API**: Register a user and their teacher profile in one transaction.
- **Relational Database**: 1-1 relationship between `auth_user` and `teachers`.
- **Modern UI**: Glassmorphism design with responsive Layout.
- **Datatables**: Interactive tables for managing teachers and users.

---

## 🛠️ Step-by-Step Setup Guide

### 1. Database Setup
1. Open your MySQL management tool (XAMPP/WAMP/etc.).
2. Create a new database named `teachers_auth`.
3. Import the schema from `./db/schema.sql`.

### 2. Backend Setup (CodeIgniter 4)
Since PHP was not detected in the environment during creation, follow these steps:
1. Ensure you have **PHP 8.1+** and **Composer** installed.
2. Navigate to the `backend` folder.
3. If you don't have CI4 yet, run: `composer create-project codeigniter4/appstarter .`
4. Copy the provided files from `backend/app/` to your project's `app/` folder.
5. Install JWT library: `composer require firebase/php-jwt`.
6. Configure `.env` with your database credentials and `JWT_SECRET_KEY`.
7. Start server: `php spark serve`.

### 3. Frontend Setup (React + Vite)
1. Ensure you have **Node.js** installed.
2. Navigate to the `frontend` folder.
3. Install dependencies: `npm install`.
4. Start development server: `npm run dev`.
5. Access the app at `http://localhost:5173`.

---

## 🔗 API Endpoints
- `POST /api/login`: Authenticate and get token.
- `POST /api/register`: General user registration.
- `POST /api/teacher`: Register teacher + user (Protected).
- `GET /api/teachers`: Get all teachers list (Protected).

---

## 🎨 Design Notes
- **Theme**: Supports both light and dark modes (system preference).
- **Aesthetics**: Uses Glassmorphism, HSL color palettes, and Inter/Outfit typography for a premium feel.
- **Icons**: Powered by Lucide-React.
