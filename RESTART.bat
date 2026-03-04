@echo off
cls
echo ========================================
echo   Restarting Smart Interview Analyzer
echo ========================================
echo.

cd /d "%~dp0"

echo Stopping old servers...
taskkill /F /IM python.exe /T 2>nul
taskkill /F /IM node.exe /T 2>nul
timeout /t 2 /nobreak >nul

echo.
echo Starting Backend Server...
start "Backend - Flask (Port 5000)" cmd /k "cd backend && venv\Scripts\activate && python app.py"

timeout /t 5 /nobreak >nul

echo Starting Frontend Server...
start "Frontend - React (Port 3000)" cmd /k "cd frontend && npm run dev"

echo.
echo ========================================
echo   SERVERS STARTING!
echo ========================================
echo.
echo Wait 15 seconds, then open:
echo http://localhost:3000
echo.
echo Keep both server windows open!
echo.
timeout /t 15 /nobreak
start http://localhost:3000
