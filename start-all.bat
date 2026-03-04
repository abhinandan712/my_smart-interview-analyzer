@echo off
echo ========================================
echo   Smart Interview Analyzer
echo ========================================
echo.
echo This will start both backend and frontend servers.
echo.
echo IMPORTANT: Make sure you have added your OpenAI API key to backend\.env
echo.
pause

start "Backend Server" cmd /k "start-backend.bat"
timeout /t 5 /nobreak >nul
start "Frontend Server" cmd /k "start-frontend.bat"

echo.
echo Both servers are starting in separate windows...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
