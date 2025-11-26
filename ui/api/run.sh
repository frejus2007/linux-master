#!/bin/bash
# Script de démarrage de l'API Helix Nexus

echo "🚀 Démarrage de l'API Helix Nexus..."
echo "📍 URL: http://localhost:8000"
echo "📚 Documentation: http://localhost:8000/docs"
echo ""

# Vérifier si uvicorn est installé
if ! command -v uvicorn &> /dev/null; then
    echo "❌ uvicorn n'est pas installé. Installation..."
    pip install uvicorn[standard] fastapi pydantic
fi

# Démarrer l'API
uvicorn main:app --reload --host 0.0.0.0 --port 8000












