@echo off
echo Descargando archivos desde GitHub <RobySoft>
curl -O https://raw.githubusercontent.com/robstradamus/info-sys/main/info-sys.js

echo Ejecutando script de Node.js...
node info-sys.js

echo .
set /p exitPrompt= Presiona ENTER para salir...