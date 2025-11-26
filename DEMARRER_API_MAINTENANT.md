# 🚀 Démarrer l'API Backend - Guide Rapide

## ⚠️ Problème Actuel

L'API backend n'est pas accessible sur `http://localhost:8001`.

## ✅ Solution : Démarrer l'API

### Méthode 1 : Script Automatique (Recommandé)

**Double-cliquez sur** :
```
ui\api\demarrer_api.bat
```

**OU depuis PowerShell** :
```powershell
cd ui\api
.\demarrer_api.bat
```

### Méthode 2 : Commande Manuelle

**Ouvrez un nouveau terminal PowerShell** et exécutez :

```powershell
cd "C:\Users\lenovo\Downloads\Telegram Desktop\linux-master\ui\api"
python -m uvicorn main:app --reload --port 8001
```

### Méthode 3 : Script Complet (API + Frontend)

**Double-cliquez sur** :
```
DEMARRER_HELIX_COMPLET.bat
```

---

## ✅ Vérification

Une fois l'API démarrée, vous devriez voir :

```
INFO:     Uvicorn running on http://127.0.0.1:8001 (Press CTRL+C to quit)
INFO:     Started reloader process
INFO:     Started server process
INFO:     Waiting for application startup.
INFO:     Application startup complete.
```

**Testez l'API** :
- Ouvrez votre navigateur : `http://localhost:8001/docs`
- Vous devriez voir la documentation Swagger de l'API

---

## 🔧 Dépannage

### "Python n'est pas reconnu"

**Solution** :
1. Installez Python depuis https://www.python.org/downloads/
2. Cochez "Add Python to PATH" lors de l'installation
3. Redémarrez le terminal

### "Module 'uvicorn' not found"

**Solution** :
```powershell
cd ui\api
python -m pip install -r requirements.txt
```

### "Port 8001 déjà utilisé"

**Solution** :
1. Trouvez le processus utilisant le port :
   ```powershell
   netstat -ano | findstr :8001
   ```
2. Tuez le processus (remplacez PID par le numéro trouvé) :
   ```powershell
   taskkill /PID <PID> /F
   ```
3. Redémarrez l'API

### "L'API démarre mais le frontend ne se connecte pas"

**Vérifiez** :
1. L'API est bien sur le port **8001** (pas 8000)
2. Le frontend est configuré pour `http://localhost:8001` dans `ui/web/src/config.ts`
3. Aucun pare-feu ne bloque la connexion

---

## 📝 Notes Importantes

1. **Gardez le terminal ouvert** : L'API doit rester en cours d'exécution
2. **Port 8001** : L'API doit tourner sur le port 8001 (pas 8000)
3. **Mode réel** : L'API est configurée pour les attaques réelles

---

## 🎯 Prochaines Étapes

Une fois l'API démarrée :

1. **Démarrez le frontend** (dans un autre terminal) :
   ```powershell
   cd ui\web
   npm run dev
   ```

2. **Ouvrez Helix Nexus** :
   ```
   http://localhost:4173
   ```

3. **Code de connexion par défaut** : `1337`

---

**L'API doit être en cours d'exécution pour que Helix Nexus fonctionne !** 🚀






