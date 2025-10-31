# Quick Start Script
# Run both backend and frontend servers

Write-Host "🚀 Starting YouTube Title Doctor..." -ForegroundColor Green
Write-Host ""

# Start Backend
Write-Host "📦 Starting Backend (Port 3000)..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'e:\Full Stack Projects\YT title using motia\backend'; npm run dev"

# Wait a bit for backend to start
Start-Sleep -Seconds 3

# Start Frontend
Write-Host "🎨 Starting Frontend (Port 3001)..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'e:\Full Stack Projects\YT title using motia\frontend'; npm run dev"

# Wait a bit for frontend to start
Start-Sleep -Seconds 3

Write-Host ""
Write-Host "✅ Both servers are starting!" -ForegroundColor Green
Write-Host ""
Write-Host "🌐 Frontend: http://localhost:3001" -ForegroundColor Yellow
Write-Host "🔗 Backend:  http://localhost:3000" -ForegroundColor Yellow
Write-Host ""
Write-Host "Press Ctrl+C in each terminal window to stop the servers." -ForegroundColor Gray
