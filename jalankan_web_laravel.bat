@echo off
title TeamMatch - Jalankan Web Laravel (Livewire)
echo ========================================================
echo   MENJALANKAN PORTAL WEB TEAMMATCH (LARAVEL + LIVEWIRE)
echo ========================================================
echo.
echo Menjalankan Server Laravel di http://localhost:8000 ...
start "TeamMatch - Laravel Server (Port 8000)" cmd /k "cd /d "%~dp0team_match_laravel" && php artisan serve --port=8000"

timeout /t 3 >nul
start http://localhost:8000
start http://localhost:8000/admin

echo.
echo Server telah aktif!
echo - Portal Mahasiswa : http://localhost:8000
echo - Portal Admin     : http://localhost:8000/admin
echo.
