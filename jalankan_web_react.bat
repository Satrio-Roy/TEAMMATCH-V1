@echo off
title TeamMatch - Jalankan Web React (Mahasiswa & Admin)
echo ========================================================
echo   MENJALANKAN PORTAL WEB TEAMMATCH (REACT + VITE)
echo ========================================================
echo.
echo 1. Menjalankan Web Mahasiswa di http://localhost:5173 ...
start "TeamMatch - Web Mahasiswa (Port 5173)" cmd /k "cd /d "%~dp0team_match_web" && npm run dev"

echo 2. Menjalankan Web Admin di http://localhost:5174 ...
start "TeamMatch - Web Admin (Port 5174)" cmd /k "cd /d "%~dp0team_match_admin" && npm run dev"

timeout /t 3 >nul
start http://localhost:5173
start http://localhost:5174

echo.
echo Server telah aktif!
echo - Web Mahasiswa : http://localhost:5173
echo - Web Admin     : http://localhost:5174
echo.
