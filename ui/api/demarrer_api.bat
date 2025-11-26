@echo off
REM Script de démarrage de l'API Helix Nexus pour Windows
REM Mode réel activé

echo ========================================
echo   Helix Nexus - Demarrage API Backend
echo   Mode REEL active
echo ========================================
echo.

REM Aller dans le dossier API
cd /d "%~dp0"

REM Vérifier Python
python --version >nul 2>&1
if errorlevel 1 (
    echo [ERREUR] Python n'est pas installe ou pas dans le PATH
    echo Installez Python depuis https://www.python.org/downloads/
    pause
    exit /b 1
)

echo [OK] Python detecte
echo.

REM Installer pip si manquant
echo [INFO] Verification de pip...
python -m pip --version >nul 2>&1
if errorlevel 1 (
    echo [INFO] Installation de pip...
    python -m ensurepip --upgrade
)

REM Installer les dépendances
echo [INFO] Installation des dependances...
python -m pip install -r requirements.txt --quiet

if errorlevel 1 (
    echo [ERREUR] Echec de l'installation des dependances
    pause
    exit /b 1
)

echo [OK] Dependances installees
echo.

REM Démarrer l'API
echo [INFO] Demarrage de l'API sur le port 8001...
echo [INFO] L'API sera accessible sur http://localhost:8001
echo [INFO] Documentation: http://localhost:8001/docs
echo.
echo [ATTENTION] Gardez ce terminal ouvert !
echo [INFO] Appuyez sur Ctrl+C pour arreter l'API
echo.
echo ========================================
echo.

python -m uvicorn main:app --reload --port 8001

pause









