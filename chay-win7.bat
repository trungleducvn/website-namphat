@echo off
title Website NAM PHAT - Che Do Tuong Thich Windows 7 (Node 13+)
cd /d "%~dp0"

echo ============================================================
echo   CACH NHIET NAM PHAT - CHE DO CHAY TREN WINDOWS 7 64-BIT
echo ============================================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [LOI] May tinh chua cai dat Node.js.
  echo Vui long cai Node.js v13.14.0 ^(Win7 64-bit^) roi thu lai.
  pause
  exit /b 1
)

if not exist "win7-snapshot\data.json" (
  echo [LOI] Khong tim thay thu muc win7-snapshot!
  echo Vui long chep day du thu muc win7-snapshot, .next\static, public va scripts.
  pause
  exit /b 1
)

echo [OK] Dang khoi dong website tuong thich Node.js v13.14.0 tai http://localhost:3000 ...
echo Trinh duyet se tu dong mo trong giay lat.
echo Giu cua so nay mo trong khi xem web. Dong cua so de tat.
echo ============================================================
echo.

start "" /min node "scripts\open-browser.js"
node "scripts\win7-server.js"

echo.
echo Server da dung.
pause
