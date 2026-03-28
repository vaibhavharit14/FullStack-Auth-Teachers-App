@echo off
echo Starting TeacherHub Fullstack Project...

:: Start Frontend in a new window
echo [PROGRESS] Starting Frontend (Vite)...
start cmd /k "cd frontend && npm run dev"

:: Start Backend in a new window
echo [PROGRESS] Starting Backend (CodeIgniter)...
start cmd /k "cd backend && php spark serve"

echo ==========================================
echo [SUCCESS] Both servers are starting!
echo Frontend: http://localhost:5173
echo Backend API: http://localhost:8080
echo ==========================================
pause
