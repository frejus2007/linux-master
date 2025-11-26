@echo off
REM Script de démarrage de l'interface web Helix Nexus pour Windows

echo ========================================
echo   Demarrage de Helix Nexus Web
echo ========================================
echo.

REM Vérifier si Node.js est installé
where node >nul 2>&1
if errorlevel 1 (
    echo [ERREUR] Node.js n'est pas installe!
    echo.
    echo Veuillez installer Node.js depuis: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo [OK] Node.js detecte
node --version
echo.

REM Vérifier si npm est installé
where npm >nul 2>&1
if errorlevel 1 (
    echo [ERREUR] npm n'est pas installe!
    pause
    exit /b 1
)

echo [OK] npm detecte
npm --version
echo.

REM Aller dans le dossier web
cd /d "%~dp0"

REM Vérifier si node_modules existe
if not exist "node_modules" (
    echo [INFO] Installation des dependances...
    echo.
    call npm install
    if errorlevel 1 (
        echo [ERREUR] Echec de l'installation des dependances
        pause
        exit /b 1
    )
    echo.
)

echo [INFO] Demarrage du serveur de developpement...
echo.
echo ========================================
echo   Helix Nexus sera accessible sur:
echo   http://localhost:4173
echo ========================================
echo.
echo Appuyez sur Ctrl+C pour arreter le serveur
echo.

REM Démarrer le serveur
call npm run dev

pause











