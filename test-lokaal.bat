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

rem Onderdelen (opnieuw) installeren als ze ontbreken of als package-lock.json is veranderd.
rem Na een geslaagde installatie bewaren we een kopie van package-lock.json in node_modules om te vergelijken.
set "INSTALLEREN="
if not exist "node_modules\" set "INSTALLEREN=1"
if not exist "node_modules\.qfocus-package-lock.json" set "INSTALLEREN=1"
if not defined INSTALLEREN (
  fc /b "package-lock.json" "node_modules\.qfocus-package-lock.json" >nul 2>nul
  if errorlevel 1 set "INSTALLEREN=1"
)
if defined INSTALLEREN (
  echo   Onderdelen installeren of bijwerken ^(npm ci^). Dit duurt even...
  call npm ci --no-audit --no-fund
  if errorlevel 1 goto :fout
  copy /y "package-lock.json" "node_modules\.qfocus-package-lock.json" >nul
)

echo   Website bouwen ^(npm run build^)...
call npm run build
if errorlevel 1 goto :fout

powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\test-lokaal.ps1" -Naam "QFocus website" -Map "dist" -Poort 8812
if errorlevel 1 goto :fout
goto :eof

:fout
echo.
echo   Er ging iets mis. Staat hierboven een foutmelding? Stuur die dan door.
pause
goto :eof
