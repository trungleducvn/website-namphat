@echo off
title Khoi Dong Website NAM PHAT (Windows 7 / 10 / 11)
cd /d "%~dp0"

echo ============================================================
echo   CONG TY TNHH CACH NHIET NAM PHAT - KHOI DONG WEBSITE
echo ============================================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [LOI] May tinh chua cai dat Node.js.
  pause
  exit /b 1
)

for /f "tokens=1 delims=." %%v in ('node -p "process.versions.node"') do set NODE_MAJOR=%%v
echo [INFO] Phat hien Node.js phien ban chinh: v%NODE_MAJOR%

if %NODE_MAJOR% LSS 18 (
  echo [CHU Y] May dang dung Node.js cu ^(v%NODE_MAJOR% - Windows 7^).
  echo Dang kich hoat che do tuong thich Windows 7...
  echo.
  call "%~dp0chay-win7.bat"
  exit /b %errorlevel%
)

if not exist ".env.local" (
  if exist ".env.example" copy ".env.example" ".env.local" >nul
)

if not exist "node_modules" (
  echo [1/3] Dang cai dat thu vien lan dau ^(npm install^)...
  call npm.cmd install
  if errorlevel 1 goto :fail
)

if not exist ".next\BUILD_ID" (
  echo [2/3] Dang build ban Production ^(npm run build^)...
  call npm.cmd run build
  if errorlevel 1 goto :fail
)

echo [3/3] Dang khoi dong Next.js Server tai http://localhost:3000 ...
echo Trinh duyet se tu dong mo khi website san sang.
echo Giu cua so nay mo khi xem website. Nhan Ctrl+C hoac dong cua so de tat.
echo ============================================================
echo.

start "" /min node "scripts\open-browser.js"
call npm.cmd run start -- -p 3000

echo.
echo Server da dung.
pause
exit /b 0

:fail
echo.
echo [LOI] Khong the khoi dong website.
pause
exit /b 1
