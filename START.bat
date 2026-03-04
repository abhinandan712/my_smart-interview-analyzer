@echo off
echo ========================================
echo   Starting Smart Interview Analyzer
echo ========================================
echo.

echo [1/2] Starting Backend Server...
start "Backend - Flask API" cmd /k "cd backend && venv\Scripts\activate && python app.py"

timeout /t 3 /nobreak >nul

echo [2/2] Starting Frontend Server...
start "Frontend - React App" cmd /k "cd frontend && npm run dev"

echo.
echo ========================================
echo   Servers Starting!
echo ========================================
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Wait 10 seconds, then open: http://localhost:3000
echo.
