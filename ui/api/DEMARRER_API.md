# 🚀 Démarrer l'API Helix Nexus

## ⚠️ Configuration du Port

L'API Helix Nexus utilise le port **8000** par défaut.

Le frontend est configuré pour se connecter à `http://localhost:8000`.

---

## 🪟 Windows

### Méthode 1 : Script Batch (Recommandé)

```batch
cd ui\api
run.bat
```

### Méthode 2 : Commande Manuelle

```batch
cd ui\api
python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

---

## 🐧 Linux / Mac

### Méthode 1 : Script Shell (Recommandé)

```bash
cd ui/api
chmod +x run.sh
./run.sh
```

### Méthode 2 : Commande Manuelle

```bash
cd ui/api
python3 -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

---

## ✅ Vérification

Une fois l'API démarrée, vous devriez voir :

```
INFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)
INFO:     Started reloader process
INFO:     Started server process
INFO:     Waiting for application startup.
INFO:     Application startup complete.
```

### Endpoints Disponibles

- **API** : http://localhost:8000
- **Documentation Swagger** : http://localhost:8000/docs
- **Documentation ReDoc** : http://localhost:8000/redoc
- **Health Check** : http://localhost:8000/healthz
- **WebSocket** : ws://localhost:8000/ws/nexus

---

## 🔧 Dépannage

### Erreur : "Module not found"

Installez les dépendances :

```bash
cd ui/api
pip install -r requirements.txt
```

### Erreur : "Port already in use"

Le port 8000 est déjà utilisé. Vous pouvez :

1. **Arrêter le processus utilisant le port 8000**
2. **Changer le port** dans la commande :
   ```bash
   python -m uvicorn main:app --reload --port 8001
   ```
   Puis mettre à jour `ui/web/src/config.ts` :
   ```typescript
   export const API_URL = "http://localhost:8001";
   ```

### Erreur : "ImportError"

Vérifiez que tous les modules sont présents :
- `real_exploits.py`
- `real_attacks.py`
- `executors.py`
- `session_manager.py`
- `credentials_manager.py`
- `persistence.py`

---

## 📝 Notes

- L'API démarre en mode **reload** (rechargement automatique lors des modifications)
- L'API écoute sur **0.0.0.0** (accessible depuis d'autres machines sur le réseau local)
- Pour un environnement de production, utilisez un serveur WSGI comme Gunicorn

---

## 🎯 Prochaines Étapes

Une fois l'API démarrée :

1. **Démarrer le frontend** :
   ```bash
   cd ui/web
   npm run dev
   ```

2. **Accéder à l'interface** :
   - Ouvrir http://localhost:4173 (ou le port affiché)
   - Code d'accès : `1337`

3. **Tester l'API** :
   - Ouvrir http://localhost:8000/docs
   - Tester les endpoints disponibles

---

**✅ L'API est maintenant prête à recevoir des requêtes !**





