@echo off
echo Starting ResuLLMe - AI Resume Builder
echo.

echo [1/2] Starting Backend Server...
cd backend
start "Backend" cmd /k "streamlit run app.py"

echo [2/2] Starting Frontend Server...
cd ..\frontend
start "Frontend" cmd /k "npm run dev"

echo.
echo Both servers are starting...
echo Backend: http://localhost:8501
echo Frontend: http://localhost:3000
echo.
echo Press any key to exit...
pause > nul