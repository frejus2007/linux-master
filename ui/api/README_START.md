# 🚀 Guide de démarrage de l'API Helix Nexus

## Démarrage rapide

### Option 1: Scripts automatiques

**Windows:**
```bash
cd ui/api
run.bat
```

**Linux/Mac:**
```bash
cd ui/api
chmod +x run.sh
./run.sh
```

### Option 2: Commande manuelle

```bash
cd ui/api
python -m uvicorn main:app --reload --port 8000
```

ou avec Python 3 explicitement:

```bash
cd ui/api
python3 -m uvicorn main:app --reload --port 8000
```

## Vérification

Une fois démarrée, l'API sera accessible sur:
- **API:** http://localhost:8000
- **Documentation interactive:** http://localhost:8000/docs
- **Health check:** http://localhost:8000/healthz

## Installation des dépendances

Si vous obtenez une erreur "uvicorn not found":

```bash
cd ui/api
pip install -r requirements.txt
```

Ou manuellement:

```bash
pip install uvicorn[standard] fastapi pydantic
```

## Configuration

Le port par défaut est **8000**. Pour changer le port:

```bash
python -m uvicorn main:app --reload --port 8080
```

Et mettre à jour `ui/web/src/config.ts`:

```typescript
export const API_URL = "http://localhost:8080";
```

## Authentification

**Code de connexion par défaut:** `1337`

Vous pouvez le modifier dans `ui/api/main.py` ligne 293.

## Dépannage

### Port déjà utilisé

Si le port 8000 est déjà utilisé:

```bash
# Trouver le processus
netstat -ano | findstr :8000  # Windows
lsof -i :8000                 # Linux/Mac

# Changer le port
python -m uvicorn main:app --reload --port 8001
```

### Erreur de module

```bash
# Vérifier Python
python --version  # Doit être >= 3.10

# Réinstaller les dépendances
pip install --upgrade uvicorn[standard] fastapi pydantic
```

### CORS errors

L'API est configurée pour accepter toutes les origines. Si vous avez des problèmes CORS, vérifiez `ui/api/main.py` lignes 69-74.












