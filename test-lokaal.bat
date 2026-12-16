@echo off
setlocal
set "POWERSHELL_TELEMETRY_OPTOUT=1"
cd /d "%~dp0"
title QFocus website lokaal testen - laat dit venster open
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo   Node.js is niet gevonden. Installeer de LTS-versie via https://nodejs.org/
  echo   en dubbelklik daarna opnieuw op test-lokaal.bat.
  pause
  goto :eof
)

if not exist "node_modules\" (
  echo   Eerste keer: onderdelen installeren ^(npm ci^). Dit duurt even...
  call npm ci --no-audit --no-fund
  if errorlevel 1 goto :fout
)

echo   Website bouwen ^(npm run build^)...
call npm run build
if errorlevel 1 goto :fout

powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\test-lokaal.ps1" -Naam "QFocus website" -Map "dist" -Poort 8810
if errorlevel 1 goto :fout
goto :eof

:fout
echo.
echo   Er ging iets mis. Staat hierboven een foutmelding? Stuur die dan door.
pause
goto :eof
