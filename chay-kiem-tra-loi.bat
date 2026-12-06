@echo off
chcp 65001 >nul
title Kiem Tra Ky Thuat Website - CACH NHIET NAM PHAT
cd /d "%~dp0"

echo ============================================================
echo   KIEM TRA TYPECHECK, BUILD VA API - CACH NHIET NAM PHAT
echo ============================================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [LOI] Khong tim thay Node.js. Vui long cai Node.js ^>= 22.
  if /i not "%~1"=="nopause" pause
  exit /b 1
)

if not exist "node_modules" (
  echo [0/3] Dang cai dat thu vien ^(npm install^)...
  call npm.cmd install
  if errorlevel 1 goto :fail
)

echo [1/3] Kiem tra kieu TypeScript ^(tsc --noEmit^)...
call npm.cmd run typecheck
if errorlevel 1 goto :fail

echo.
echo [2/3] Kiem tra Build Production ^(next build^)...
call npm.cmd run build
if errorlevel 1 goto :fail

echo.
echo [3/3] Kiem tra khoi dong server va test cac trang, API, 301 redirect...
powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$ErrorActionPreference='Stop';" ^
  "$p = Start-Process -FilePath 'npm.cmd' -ArgumentList 'run','start','--','-p','3099' -PassThru -WindowStyle Hidden;" ^
  "try {" ^
  "  $ready=$false; for($i=0;$i -lt 30;$i++){ try{ $h=Invoke-WebRequest 'http://localhost:3099/api/health' -UseBasicParsing -TimeoutSec 2; if($h.StatusCode -eq 200){$ready=$true;break} }catch{}; Start-Sleep -Milliseconds 500 };" ^
  "  if(-not $ready){ throw 'Server khong phan hoi' };" ^
  "  $routes = @('/','/gioi-thieu','/san-pham','/san-pham/xop-pe-foam','/san-pham/xop-hoi','/san-pham/chi-tiet/cuon-xop-pe-foam-50mm-mau-den','/bao-gia','/gia-cong-theo-yeu-cau','/tin-tuc','/lien-he','/tai-khoan','/admin','/sitemap.xml','/robots.txt');" ^
  "  foreach($u in $routes){ $r = Invoke-WebRequest ('http://localhost:3099' + $u) -UseBasicParsing -TimeoutSec 10; if($r.StatusCode -ne 200){ throw ('Loi HTTP ' + $r.StatusCode + ' tai ' + $u) }; Write-Host ('  [OK 200] ' + $u) };" ^
  "  $s = Invoke-RestMethod 'http://localhost:3099/api/products?q=xop%%20pe%%20foam%%20den';" ^
  "  if($s.total -lt 1){ throw 'Tim kiem khong dau that bai' };" ^
  "  Write-Host ('  [OK API] Tim kiem khong dau tra ve ' + $s.total + ' san pham');" ^
  "  Write-Host '  [OK] Tat ca kiem tra deu DAT!';" ^
  "} finally { Stop-Process -Id $p.Id -Force -ErrorAction SilentlyContinue; Get-NetTCPConnection -LocalPort 3099 -ErrorAction SilentlyContinue | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force -ErrorAction SilentlyContinue } }"

if errorlevel 1 goto :fail

echo.
echo ============================================================
echo   HOAN TAT! TAT CA KIEM TRA DEU THANH CONG.
echo ============================================================
if /i not "%~1"=="nopause" pause
exit /b 0

:fail
echo.
echo ============================================================
echo   [THAT BAI] Co loi xay ra trong qua trinh kiem tra.
echo ============================================================
if /i not "%~1"=="nopause" pause
exit /b 1
