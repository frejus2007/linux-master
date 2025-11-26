# 📋 Commandes Exactes : Activation Mode Réel

## ⚠️ ATTENTION : Ce guide active de VRAIES attaques !

---

## 🚀 DÉMARRAGE RAPIDE (Copier-Coller)

### Étape 1 : Vérifier Python

**Ouvrir PowerShell et taper** :

```powershell
python --version
```

**Si erreur** : Installer Python depuis https://www.python.org/downloads/ (cocher "Add to PATH")

---

### Étape 2 : Installer les Outils Offensifs

#### 2.1 Installer Nmap

**Option A : Via Chocolatey** (si installé)
```powershell
choco install nmap
```

**Option B : Télécharger manuellement**
1. Aller sur : https://nmap.org/download.html
2. Télécharger et installer
3. Vérifier :
```powershell
nmap --version
```

#### 2.2 Installer Hydra (via WSL)

```powershell
wsl
sudo apt update
sudo apt install -y hydra
exit
```

**Vérifier** :
```powershell
wsl hydra -h
```

#### 2.3 Installer SQLMap

```powershell
cd C:\
git clone https://github.com/sqlmapproject/sqlmap.git
```

**OU télécharger** : https://github.com/sqlmapproject/sqlmap/archive/refs/heads/master.zip

**Vérifier** :
```powershell
cd C:\sqlmap
python sqlmap.py --version
```

#### 2.4 Installer Metasploit

1. Télécharger : https://www.metasploit.com/download
2. Installer
3. Initialiser :
```powershell
msfdb init
```

**Vérifier** :
```powershell
msfconsole --version
```

#### 2.5 Télécharger RockYou Wordlist

```powershell
mkdir C:\wordlists
```

**Télécharger manuellement** :
- URL : https://github.com/brannondorsey/naive-hashcat/releases/download/data/rockyou.txt
- Sauvegarder dans : `C:\wordlists\rockyou.txt`

**Vérifier** :
```powershell
Test-Path C:\wordlists\rockyou.txt
```

---

### Étape 3 : Aller dans le Projet

```powershell
cd "C:\Users\lenovo\Downloads\Telegram Desktop\linux-master"
```

**Vérifier** :
```powershell
pwd
```

---

### Étape 4 : Modifier MOCK_MODE

**Ouvrir le fichier** :
```powershell
notepad ui\web\src\api\mock.ts
```

**Chercher la ligne 10** (environ) :
```typescript
export const MOCK_MODE = true;
```

**Changer pour** :
```typescript
export const MOCK_MODE = false;
```

**Sauvegarder** : Ctrl+S

**Fermer** : Alt+F4

**Vérifier** :
```powershell
Select-String -Path "ui\web\src\api\mock.ts" -Pattern "MOCK_MODE = false"
```

**Résultat attendu** : Doit afficher la ligne avec `false`

---

### Étape 5 : Installer les Dépendances Python

```powershell
cd "C:\Users\lenovo\Downloads\Telegram Desktop\linux-master\ui\api"
```

**Si erreur "No module named pip"** :
```powershell
python -m ensurepip --upgrade
```

**Installer** :
```powershell
python -m pip install -r requirements.txt
```

**OU installer manuellement** :
```powershell
python -m pip install fastapi uvicorn[standard] pydantic websockets
```

**Vérifier** :
```powershell
python -m pip list | Select-String -Pattern "fastapi|uvicorn"
```

---

### Étape 6 : Démarrer l'API Backend

**Dans le dossier API** :
```powershell
cd "C:\Users\lenovo\Downloads\Telegram Desktop\linux-master\ui\api"
```

**Démarrer** :
```powershell
python -m uvicorn main:app --reload --port 8001
```

**⚠️ GARDER CE TERMINAL OUVERT !**

**Résultat attendu** :
```
INFO:     Uvicorn running on http://127.0.0.1:8001
INFO:     Application startup complete.
```

---

### Étape 7 : Démarrer le Frontend

**OUVRIR UN NOUVEAU TERMINAL PowerShell** :

```powershell
cd "C:\Users\lenovo\Downloads\Telegram Desktop\linux-master\ui\web"
```

**Démarrer** :
```powershell
npm run dev
```

**⚠️ GARDER CE TERMINAL OUVERT AUSSI !**

**Résultat attendu** :
```
VITE v5.4.21  ready in XXX ms
➜  Local:   http://localhost:4173/
```

---

### Étape 8 : Vérifier

**OUVRIR UN NOUVEAU TERMINAL PowerShell** :

**Tester l'API** :
```powershell
curl http://localhost:8001/healthz
```

**Résultat attendu** : `{"status":"ok"}`

**OU ouvrir dans le navigateur** : `http://localhost:8001/healthz`

---

### Étape 9 : Ouvrir l'Interface

**Dans le navigateur** :
1. Aller sur : `http://localhost:4173`
2. Ouvrir la console (F12)
3. Onglet "Console"
4. Taper : `MOCK_MODE`
5. **Résultat attendu** : `false` ✅

**Si `true`** :
- Vérifier que le fichier est bien modifié
- Redémarrer le serveur frontend (Ctrl+C puis `npm run dev`)
- Rafraîchir le navigateur (Ctrl+F5)

---

## 📝 RÉSUMÉ : 3 Terminaux à Ouvrir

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

### Terminal 3 : Commandes diverses
```powershell
# Pour tester, vérifier, etc.
```

---

## ✅ CHECKLIST FINALE

### Avant de Tester

- [ ] Python installé (`python --version`)
- [ ] Nmap installé (`nmap --version`)
- [ ] Hydra installé (`wsl hydra -h`)
- [ ] SQLMap installé (`cd C:\sqlmap; python sqlmap.py --version`)
- [ ] Metasploit installé (`msfconsole --version`)
- [ ] RockYou téléchargé (`Test-Path C:\wordlists\rockyou.txt`)
- [ ] `MOCK_MODE = false` dans `ui\web\src\api\mock.ts`
- [ ] Dépendances Python installées
- [ ] API démarrée sur port 8001
- [ ] Frontend démarré sur port 4173
- [ ] API accessible (`curl http://localhost:8001/healthz`)
- [ ] Interface accessible (`http://localhost:4173`)
- [ ] Console navigateur : `MOCK_MODE = false`

---

## 🧪 TEST : Lancer une Vraie Attaque

### Dans l'Interface Helix Nexus

1. **Ouvrir** : `http://localhost:4173`
2. **Se connecter** : Code `1337`
3. **Ouvrir "Exploit Lab"**
4. **Filtrer** : "Bruteforce"
5. **Sélectionner** : `brute-001` (SSH Brute Force)
6. **Cible** : `10.10.10.100:22` (remplacer par votre cible)
7. **Cliquer "▶ Lancer"**

### Observer

- ⏱️ **Temps** : 5-30 minutes (vraie attaque)
- 📊 **Tentatives** : Augmentent progressivement
- 🔍 **Processus** : Vérifier dans WSL :
  ```powershell
  wsl
  ps aux | grep hydra
  ```

### Résultat

- ✅ **Succès** : Credentials réels affichés
- ❌ **Échec** : "No valid credentials found" (normal si la cible n'est pas vulnérable)

---

## 🐛 DÉPANNAGE RAPIDE

### "python n'est pas reconnu"

```powershell
# Installer Python depuis https://www.python.org/downloads/
# Cocher "Add Python to PATH"
# Redémarrer le terminal
python --version
```

### "Module not found: fastapi"

```powershell
cd "C:\Users\lenovo\Downloads\Telegram Desktop\linux-master\ui\api"
python -m pip install fastapi uvicorn[standard] pydantic websockets
```

### "nmap n'est pas reconnu"

```powershell
# Installer depuis https://nmap.org/download.html
# OU via Chocolatey :
choco install nmap
```

### "hydra n'est pas reconnu"

```powershell
wsl
sudo apt update
sudo apt install -y hydra
exit
```

### "Port 8001 already in use"

```powershell
# Trouver le processus
netstat -ano | findstr :8001
# Notez le PID (dernier nombre)
taskkill /PID [PID] /F
```

### "MOCK_MODE est toujours true"

```powershell
# Vérifier
Select-String -Path "ui\web\src\api\mock.ts" -Pattern "MOCK_MODE"

# Si toujours true, modifier
notepad ui\web\src\api\mock.ts
# Changer à false
# Sauvegarder (Ctrl+S)

# Redémarrer le frontend
cd "C:\Users\lenovo\Downloads\Telegram Desktop\linux-master\ui\web"
# Ctrl+C pour arrêter
npm run dev

# Rafraîchir le navigateur (Ctrl+F5)
```

---

## 🎯 COMMANDES PAR ORDRE D'EXÉCUTION

### 1. Préparation
```powershell
python --version
cd "C:\Users\lenovo\Downloads\Telegram Desktop\linux-master"
```

### 2. Installation Outils
```powershell
choco install nmap
wsl
sudo apt update
sudo apt install -y hydra
exit
cd C:\
git clone https://github.com/sqlmapproject/sqlmap.git
```

### 3. Configuration
```powershell
cd "C:\Users\lenovo\Downloads\Telegram Desktop\linux-master"
notepad ui\web\src\api\mock.ts
# Modifier MOCK_MODE = false
# Sauvegarder (Ctrl+S)
```

### 4. Dépendances
```powershell
cd "C:\Users\lenovo\Downloads\Telegram Desktop\linux-master\ui\api"
python -m pip install fastapi uvicorn[standard] pydantic websockets
```

### 5. Démarrer API (Terminal 1)
```powershell
cd "C:\Users\lenovo\Downloads\Telegram Desktop\linux-master\ui\api"
python -m uvicorn main:app --reload --port 8001
```

### 6. Démarrer Frontend (Terminal 2)
```powershell
cd "C:\Users\lenovo\Downloads\Telegram Desktop\linux-master\ui\web"
npm run dev
```

### 7. Vérifier (Terminal 3)
```powershell
curl http://localhost:8001/healthz
```

---

## ⚠️ AVERTISSEMENT FINAL

**Une fois activé** :
- ✅ Toutes les attaques sont RÉELLES
- ✅ Utilise de VRAIS outils (nmap, hydra, metasploit, sqlmap)
- ✅ Produit de VRAIS résultats
- ⏱️ Plus lent (minutes au lieu de secondes)
- ⚠️ Peut échouer si la cible n'est pas vulnérable
- ⚠️ Nécessite les outils installés

**UTILISEZ UNIQUEMENT dans des environnements de test autorisés avec autorisation écrite !**

---

**Guide créé le** : 2025-11-23
**Dernière mise à jour** : Guide avec toutes les commandes exactes



