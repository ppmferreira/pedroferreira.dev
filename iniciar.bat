@echo off
cd /d "%~dp0"
set NEXT_TELEMETRY_DISABLED=1
if not exist node_modules (
  echo Instalando dependencias...
  call npm install
)
echo Abrindo http://localhost:3002
start "" http://localhost:3002
call npm run dev
