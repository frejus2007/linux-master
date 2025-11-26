@echo off
REM Script de démarrage de l'API Helix Nexus pour Windows

echo 🚀 Démarrage de l'API Helix Nexus...
echo 📍 URL: http://localhost:8000
echo 📚 Documentation: http://localhost:8000/docs
echo.

REM Vérifier si uvicorn est installé
python -m pip show uvicorn >nul 2>&1
if errorlevel 1 (
    echo ❌ uvicorn n'est pas installé. Installation...
    python -m pip install uvicorn[standard] fastapi pydantic
)

REM Démarrer l'API
python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000












