@echo off
REM Script de démarrage complet de Helix Nexus
REM Démarre l'API et le Frontend dans des fenêtres séparées

echo ========================================
echo   Helix Nexus - Demarrage Complet
echo   Mode REEL active
echo ========================================
echo.

REM Vérifier que nous sommes dans le bon dossier
if not exist "ui\api\main.py" (
    echo [ERREUR] Ce script doit etre execute depuis la racine du projet
    echo Repertoire actuel: %CD%
    pause
    exit /b 1
)

echo [INFO] Demarrage de l'API Backend...
start "Helix Nexus - API Backend" cmd /k "cd ui\api && demarrer_api.bat"

timeout /t 3 /nobreak >nul

echo [INFO] Demarrage du Frontend...
start "Helix Nexus - Frontend" cmd /k "cd ui\web && demarrer_frontend.bat"

timeout /t 3 /nobreak >nul

echo.
echo ========================================
echo   Helix Nexus demarre !
echo ========================================
echo.
echo [INFO] Deux fenetres se sont ouvertes :
echo   - API Backend : http://localhost:8001
echo   - Frontend : http://localhost:4173
echo.
echo [INFO] Ouvrez votre navigateur sur :
echo   http://localhost:4173
echo.
echo [INFO] Code de connexion par defaut : 1337
echo.
echo [ATTENTION] Ne fermez pas les fenetres de terminal !
echo.
pause









