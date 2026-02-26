@echo off
echo Testing Gemini API...
curl -X POST http://localhost:8000/api/gemini-analysis -H "Content-Type: application/json" -d "{\"chip_temp\": 65, \"server_load\": 75}"
pause