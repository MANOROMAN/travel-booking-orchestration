Write-Host "===================================================" -ForegroundColor Cyan
Write-Host "Travel Booking System Baslatiliyor..." -ForegroundColor Cyan
Write-Host "===================================================" -ForegroundColor Cyan

# Proje dizinine git
Set-Location $PSScriptRoot

# Node.js kontrolü
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Error "HATA: Node.js yuklu degil! Lutfen Node.js yukleyin."
    Read-Host "Cikmak icin Enter'a basin..."
    exit
}

# Node modules kontrolü
if (-not (Test-Path "node_modules")) {
    Write-Host "Bagimliliklar yukleniyor (npm install)..." -ForegroundColor Yellow
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Error "HATA: npm install basarisiz oldu!"
        Read-Host "Cikmak icin Enter'a basin..."
        exit
    }
}

Write-Host "`nServisler yeni pencerelerde aciliyor..." -ForegroundColor Green

# Servisleri başlat
Start-Process cmd -ArgumentList "/k npx nest start flight-service" -WorkingDirectory $PSScriptRoot
Start-Process cmd -ArgumentList "/k npx nest start hotel-service" -WorkingDirectory $PSScriptRoot
Start-Process cmd -ArgumentList "/k npx nest start payment-service" -WorkingDirectory $PSScriptRoot
Start-Process cmd -ArgumentList "/k npx nest start trip-orchestrator" -WorkingDirectory $PSScriptRoot

Write-Host "`nServislerin baslamasi icin 10 saniye bekleniyor..." -ForegroundColor Yellow
Start-Sleep -Seconds 10

Write-Host "`nFrontend aciliyor..." -ForegroundColor Green
Start-Process "client\index.html"

Write-Host "`n===================================================" -ForegroundColor Cyan
Write-Host "Islem tamamlandi."
Write-Host "Pencereleri kapatmak icin bu pencereyi kapatabilirsiniz."
Write-Host "===================================================" -ForegroundColor Cyan
Read-Host "Cikmak icin Enter'a basin..."
