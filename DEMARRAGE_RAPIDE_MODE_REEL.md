# ⚡ Démarrage Rapide : Mode Réel Helix Nexus

## 🚀 Méthode 1 : Script Automatique (Recommandé)

### Double-cliquer sur :
```
DEMARRER_HELIX_COMPLET.bat
```

**C'est tout !** Le script démarre automatiquement :
- ✅ API Backend sur `http://localhost:8001`
- ✅ Frontend sur `http://localhost:4173`

**Ouvrir** : `http://localhost:4173`
**Code** : `1337`

---

## 🚀 Méthode 2 : Démarrage Manuel

### Terminal 1 : API Backend
```powershell
cd "C:\Users\lenovo\Downloads\Telegram Desktop\linux-master\ui\api"
python -m uvicorn main:app --reload --port 8001
```

### Terminal 2 : Frontend
```powershell
cd "C:\Users\lenovo\Downloads\Telegram Desktop\linux-master\ui\web"
npm run dev
```

### Ouvrir le navigateur
```
http://localhost:4173
```

**Code de connexion** : `1337`

---

## ✅ Vérification Rapide

### 1. API Fonctionne ?
```powershell
curl http://localhost:8001/healthz
```
**Résultat attendu** : `{"status":"ok"}`

### 2. Mode Réel Activé ?
1. Ouvrir `http://localhost:4173`
2. Console (F12) → Onglet "Console"
3. Taper : `MOCK_MODE`
4. **Résultat attendu** : `false` ✅

---

## 🧪 Test Rapide

1. **Se connecter** : Code `1337`
2. **Ouvrir "Exploit Lab"**
3. **Sélectionner** : Module de scan ou brute force
4. **Cible** : `10.10.10.100` (votre cible de test)
5. **Cliquer "▶ Lancer"**

**Observer** :
- ⏱️ L'attaque prend plusieurs minutes (vraie attaque)
- 📊 Les résultats sont réels

---

## 📋 Prérequis

### Outils Requis (pour vraies attaques)

**Installation rapide via WSL** :
```powershell
wsl
sudo apt update
sudo apt install -y nmap hydra sqlmap
exit
```

**Vérifier** :
```powershell
wsl nmap --version
wsl hydra -h
```

---

## 🐛 Problème ?

### "API Backend non disponible"
→ Vérifier que l'API tourne : `curl http://localhost:8001/healthz`

### "MOCK_MODE est true"
→ Vérifier `ui/web/src/api/mock.ts` : doit être `false`

### "Tool not found"
→ Installer les outils (nmap, hydra, etc.)

---

## 📚 Documentation Complète

- **Guide complet** : `MISE_EN_PLACE_MODE_REEL.md`
- **Commandes exactes** : `COMMANDES_EXACTES_MODE_REEL.md`
- **Dépannage pip** : `DEPANNAGE_PIP_MANQUANT.md`

---

**C'est prêt !** 🚀









