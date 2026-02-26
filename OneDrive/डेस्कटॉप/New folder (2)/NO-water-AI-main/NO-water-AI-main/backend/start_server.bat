@echo off
echo Installing dependencies...
set GEMINI_API_KEY=AIzaSyDrBz5Z8P_rvFuNJpJc7aJQEpvoVbf3C5M
pip install -r requirements.txt

echo Ensuring TLS certificates exist (shared with root project)...
python ..\generate_cert.py

rem launch with HTTPS if possible
if exist cert.pem (
    echo Launching backend server with HTTPS on port 8001...
    uvicorn main:app --host 0.0.0.0 --port 8001 --ssl-keyfile cert.pem --ssl-certfile key.pem
) else (
    echo Launching backend server with HTTP on port 8001...
    uvicorn main:app --host 0.0.0.0 --port 8001
)