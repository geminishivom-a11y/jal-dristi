Write-Host "Starting Jal-Drishti Water Conservation System..." -ForegroundColor Green

# Function to start backend server
function Start-Backend {
    Write-Host "Installing backend dependencies..." -ForegroundColor Yellow
    Set-Location "c:\Users\shivo\OneDrive\डेस्कटॉप\New folder (2)\NO-water-AI-main\NO-water-AI-main"
    pip install -r requirements.txt
    Write-Host "Starting backend server..." -ForegroundColor Yellow
    python main.py
}

# Function to start frontend server
function Start-Frontend {
    Start-Sleep -Seconds 5  # Wait for backend to start
    Write-Host "Installing frontend dependencies..." -ForegroundColor Yellow
    Set-Location "c:\Users\shivo\OneDrive\डेस्कटॉप\New folder (2)\NO-water-AI-main\NO-water-AI-main\frontend"
    npm install
    Write-Host "Starting frontend server..." -ForegroundColor Yellow
    npm run dev
}

# Start backend in a new PowerShell job
Start-Job -ScriptBlock ${function:Start-Backend} | Out-Null

# Wait a bit and then start frontend
Start-Sleep -Seconds 3
Start-Job -ScriptBlock ${function:Start-Frontend} | Out-Null

Write-Host ""
Write-Host "All services are starting..." -ForegroundColor Green
Write-Host "Backend: http://localhost:8000" -ForegroundColor Cyan
Write-Host "Frontend: http://localhost:5173" -ForegroundColor Cyan
Write-Host ""
Write-Host "Access your application at http://localhost:5173" -ForegroundColor Green
Write-Host "Press any key to continue..." -ForegroundColor Yellow
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")