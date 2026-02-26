@echo off
echo Starting Jal-Drishti Water Conservation System...

REM Start backend server in a new window
start cmd /k "cd /d c:\Users\shivo\OneDrive\^डेस्कटॉप\New folder ^(2^)\NO-water-AI-main\NO-water-AI-main && echo Installing backend dependencies... && pip install -r requirements.txt && echo Starting backend server... && python main.py"

REM Wait a moment for the backend to start
timeout /t 5 /nobreak >nul

REM Start frontend server in a new window
start cmd /k "cd /d c:\Users\shivo\OneDrive\^डेस्कटॉप\New folder ^(2^)\NO-water-AI-main\NO-water-AI-main\frontend && echo Installing frontend dependencies... && npm install && echo Starting frontend server... && npm run dev"

echo.
echo All services are starting...
echo Backend: http://localhost:8000
echo Frontend: http://localhost:5173
echo.
echo NOTE: The backend will start first, then the frontend will launch in a separate window.
pause