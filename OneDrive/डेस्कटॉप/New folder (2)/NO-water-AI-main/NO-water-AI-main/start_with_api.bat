@echo off
echo Setting up Jal-Drishti with Gemini API...

REM Set the environment variable
set GEMINI_API_KEY=AIzaSyDrBz5Z8P_rvFuNJpJc7aJQEpvoVbf3C5M

echo Starting backend server with API key...
start "Jal-Drishti Backend" cmd /k "cd /d c:\Users\shivo\OneDrive\^डेस्कटॉप\New folder (2)\NO-water-AI-main\NO-water-AI-main && python main.py"

REM Wait for backend to start
timeout /t 8 /nobreak >nul

echo Starting frontend server...
start "Jal-Drishti Frontend" cmd /k "cd /d c:\Users\shivo\OneDrive\^डेस्कटॉप\New folder (2)\NO-water-AI-main\NO-water-AI-main\frontend && npm install && npm run dev"

echo.
echo Backend will be available at: http://localhost:8000
echo Frontend will be available at: http://localhost:5173
echo.
echo Opening browser to the application...
start http://localhost:5173
pause