@echo off
REM Script de démarrage du Frontend Helix Nexus pour Windows

echo ========================================
echo   Helix Nexus - Demarrage Frontend
echo ========================================
echo.

REM Aller dans le dossier web
cd /d "%~dp0"

REM Vérifier Node.js
node --version >nul 2>&1
if errorlevel 1 (
    echo [ERREUR] Node.js n'est pas installe
    echo Installez Node.js depuis https://nodejs.org/
    pause
    exit /b 1
)

echo [OK] Node.js detecte
echo.

REM Installer les dépendances si nécessaire
if not exist "node_modules" (
    echo [INFO] Installation des dependances npm...
    call npm install
    echo.
)

REM Démarrer le serveur de développement
echo [INFO] Demarrage du serveur de developpement...
echo [INFO] L'interface sera accessible sur http://localhost:4173
echo.
echo [ATTENTION] Gardez ce terminal ouvert !
echo [INFO] Appuyez sur Ctrl+C pour arreter le serveur
echo.
echo ========================================
echo.

call npm run dev

pause









