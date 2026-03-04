@echo off
cls
echo ========================================
echo   Smart Interview Analyzer
echo ========================================
echo.
echo Starting servers...
echo.

cd /d "%~dp0"

echo [1/2] Starting Backend (Flask)...
start "Backend Server - DO NOT CLOSE" cmd /k "cd backend && venv\Scripts\activate && set FLASK_RUN_HOST=0.0.0.0 && python app.py"

timeout /t 5 /nobreak >nul

echo [2/2] Starting Frontend (React)...
start "Frontend Server - DO NOT CLOSE" cmd /k "cd frontend && npm run dev"

timeout /t 3 /nobreak >nul

echo.
echo ========================================
echo   SERVERS RUNNING!
echo ========================================
echo.
echo Backend API:  http://localhost:5000
echo Frontend App: http://localhost:3000
echo.
echo IMPORTANT:
echo - Wait 15 seconds for servers to fully start
echo - Then open: http://localhost:3000
echo - Keep both server windows open
echo.
echo Press any key to open browser...
pause >nul
start http://localhost:3000
