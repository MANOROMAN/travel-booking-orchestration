@echo off
setlocal
title Travel Booking System Launcher

echo ===================================================
echo Travel Booking System Baslatiliyor...
echo ===================================================

:: Proje dizinine git (Bosluklu yollar icin guvenli)
cd /d "%~dp0"
echo Calisma Dizini: %CD%

:: Node.js kontrolu
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo HATA: Node.js yuklu degil veya PATH'e eklenmemis!
    echo Lutfen Node.js yukleyin: https://nodejs.org/
    pause
    exit /b
)

:: Node modules kontrolü
if not exist "node_modules" (
    echo.
    echo Bagimliliklar yukleniyor (npm install)...
    call npm install
    if %errorlevel% neq 0 (
        echo HATA: npm install basarisiz oldu!
        pause
        exit /b
    )
)

echo.
echo Servisler baslatiliyor...

:: Her servisi ayrı bir terminalde başlat
:: start "" cmd /k ... yapısı başlık sorunu yaşamamak için daha güvenlidir
start "Flight Service" cmd /k "echo Flight Service Baslatiliyor... && npx nest start flight-service"
start "Hotel Service" cmd /k "echo Hotel Service Baslatiliyor... && npx nest start hotel-service"
start "Payment Service" cmd /k "echo Payment Service Baslatiliyor... && npx nest start payment-service"
start "Trip Orchestrator" cmd /k "echo Trip Orchestrator Baslatiliyor... && npx nest start trip-orchestrator"

echo.
echo Servislerin hazir olmasi icin 10 saniye bekleniyor...
timeout /t 10

echo.
echo Frontend tarayicida aciliyor...
if exist "client\index.html" (
    start "" "client\index.html"
) else (
    echo UYARI: client\index.html bulunamadi!
)

echo.
echo ===================================================
echo Islem tamamlandi.
echo Pencereleri kapatmak icin bu pencereyi kapatabilirsiniz.
echo ===================================================
echo.
echo Eger bir hata goruyorsaniz lutfen yukaridaki mesajlari okuyun.
echo Cikmak icin bir tusa basin...
pause
