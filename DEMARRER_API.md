# Comment Démarrer l'API Backend

## 🚀 Méthode la Plus Simple (Windows)

### Option 1 : Utiliser le Script

**Double-cliquer** sur le fichier :
```
ui/api/run.bat
```

Le script va :
- ✅ Vérifier si les dépendances sont installées
- ✅ Les installer automatiquement si nécessaire
- ✅ Démarrer l'API sur `http://localhost:8000`

### Option 2 : Commande Manuelle

**Ouvrir un terminal PowerShell** et taper :

```powershell
cd "C:\Users\lenovo\Downloads\Telegram Desktop\linux-master\ui\api"
python -m uvicorn main:app --reload --port 8000
```

---

## 📋 Vérifications

### 1. Python est-il installé ?

```powershell
python --version
```

**Si erreur** : Installer Python depuis https://www.python.org/downloads/

### 2. Les dépendances sont-elles installées ?

```powershell
cd ui/api
python -m pip install -r requirements.txt
```

Ou installer manuellement :
```powershell
python -m pip install fastapi uvicorn pydantic websockets
```

### 3. L'API démarre-t-elle ?

**Résultat attendu** dans le terminal :
```
INFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)
INFO:     Started reloader process
INFO:     Started server process
INFO:     Waiting for application startup.
INFO:     Application startup complete.
```

### 4. L'API fonctionne-t-elle ?

**Ouvrir dans le navigateur** : `http://localhost:8000/healthz`

**Résultat attendu** : `{"status": "ok"}`

---

## 🔧 Dépannage

### Problème : "python n'est pas reconnu"

**Solution** :
1. Installer Python depuis https://www.python.org/downloads/
2. Cocher "Add Python to PATH" lors de l'installation
3. Redémarrer le terminal

### Problème : "Module not found"

**Solution** :
```powershell
cd ui/api
python -m pip install fastapi uvicorn[standard] pydantic websockets
```

### Problème : "Port 8000 already in use"

**Solution** :
1. Trouver le processus :
   ```powershell
   netstat -ano | findstr :8000
   ```
2. Tuer le processus ou changer le port :
   ```powershell
   python -m uvicorn main:app --reload --port 8001
   ```
3. Modifier `ui/web/src/config.ts` pour utiliser le port 8001

### Problème : Erreurs d'import dans l'API

**Solution** :
```powershell
cd ui/api
python -m pip install -r requirements.txt
```

---

## ✅ Checklist de Démarrage

- [ ] Python installé (`python --version`)
- [ ] Dépendances installées (`pip install -r requirements.txt`)
- [ ] Aller dans `ui/api`
- [ ] Exécuter `python -m uvicorn main:app --reload --port 8000`
- [ ] Vérifier `http://localhost:8000/healthz`
- [ ] Rafraîchir l'interface web (Ctrl+F5)

---

## 🎯 Une Fois l'API Démarrée

1. **L'API tourne** sur `http://localhost:8000`
2. **Rafraîchir** l'interface web (Ctrl+F5)
3. **Le message d'erreur disparaît**
4. **Vous pouvez vous connecter** avec le code `1337`

---

**Dernière mise à jour** : Guide de démarrage de l'API











