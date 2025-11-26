# Démarrer l'API Backend - Guide Rapide

## ⚡ Solution Rapide

### Sur Windows (PowerShell)

**Ouvrir un nouveau terminal PowerShell** et exécuter :

```powershell
cd "C:\Users\lenovo\Downloads\Telegram Desktop\linux-master\ui\api"
python -m pip install fastapi uvicorn[standard] pydantic websockets
python -m uvicorn main:app --reload --port 8000
```

**OU** double-cliquer sur : `ui/api/run.bat`

---

## ✅ Vérification

### L'API est démarrée si vous voyez :

```
INFO:     Uvicorn running on http://0.0.0.0:8000
INFO:     Application startup complete.
```

### Tester l'API

**Ouvrir dans le navigateur** : `http://localhost:8000/healthz`

**Résultat attendu** : `{"status": "ok"}`

---

## 🔄 Ensuite

1. **L'API tourne** dans ce terminal (ne pas fermer)
2. **Rafraîchir** l'interface web (Ctrl+F5)
3. **Le message d'erreur disparaît**
4. **Se connecter** avec le code `1337`

---

## 🐛 Si Problème

### "Module not found"

```powershell
cd "C:\Users\lenovo\Downloads\Telegram Desktop\linux-master\ui\api"
python -m pip install -r requirements.txt
```

### "Port already in use"

Changer le port :
```powershell
python -m uvicorn main:app --reload --port 8001
```

Puis modifier `ui/web/src/config.ts` :
```typescript
export const API_URL = "http://localhost:8001";
```

---

**C'est tout !** 🚀











