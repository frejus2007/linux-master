# Guide Complet : Activation du Mode Réel - Étape par Étape

## ⚠️ AVERTISSEMENT CRITIQUE

**Ce guide active de VRAIES attaques avec de VRAIS outils (Nmap, Hydra, Metasploit, SQLMap).**
**Utilisez UNIQUEMENT dans des environnements de test autorisés avec autorisation écrite.**

---

## 📋 Table des Matières

1. [Prérequis](#1-prérequis)
2. [Installation des Outils](#2-installation-des-outils)
3. [Configuration du Frontend](#3-configuration-du-frontend)
4. [Configuration du Backend](#4-configuration-du-backend)
5. [Vérification](#5-vérification)
6. [Test Complet](#6-test-complet)

---

## 1. Prérequis

### 1.1 Vérifier Python

**Ouvrir un terminal PowerShell** et taper :

```powershell
python --version
```

**Résultat attendu** : `Python 3.x.x` (3.8 ou supérieur)

**Si erreur "python n'est pas reconnu"** :
1. Installer Python depuis : https://www.python.org/downloads/
2. **IMPORTANT** : Cocher "Add Python to PATH" lors de l'installation
3. Redémarrer le terminal
4. Vérifier à nouveau : `python --version`

### 1.2 Vérifier pip

```powershell
python -m pip --version
```

**Résultat attendu** : `pip 23.x.x` ou supérieur

**Si erreur** :
```powershell
python -m ensurepip --upgrade
```

---

## 2. Installation des Outils

### 2.1 Installer Nmap

**Sur Windows** :

**Option A : Via Installateur**
1. Télécharger depuis : https://nmap.org/download.html
2. Installer l'exécutable
3. Ajouter au PATH si demandé

**Option B : Via Chocolatey** (si installé)
```powershell
choco install nmap
```

**Vérifier l'installation** :
```powershell
nmap --version
```

**Résultat attendu** : `Nmap version 7.x.x`

### 2.2 Installer Hydra

**Sur Windows** :

**Option A : Via Installateur**
1. Télécharger depuis : https://github.com/vanhauser-thc/thc-hydra/releases
2. Extraire dans un dossier (ex: `C:\tools\hydra`)
3. Ajouter au PATH :
   - Ouvrir "Variables d'environnement"
   - Ajouter `C:\tools\hydra` au PATH

**Option B : Via WSL (Windows Subsystem for Linux)**
```powershell
wsl
sudo apt update
sudo apt install -y hydra
```

**Vérifier l'installation** :
```powershell
hydra -h
```

**Résultat attendu** : Aide de Hydra affichée

### 2.3 Installer SQLMap

**Sur Windows** :

```powershell
# Télécharger SQLMap
cd C:\
git clone https://github.com/sqlmapproject/sqlmap.git
# Ou télécharger depuis : https://github.com/sqlmapproject/sqlmap/archive/refs/heads/master.zip

# Ajouter au PATH
# Ajouter C:\sqlmap au PATH dans les variables d'environnement
```

**Vérifier l'installation** :
```powershell
cd C:\sqlmap
python sqlmap.py --version
```

### 2.4 Installer Metasploit Framework

**Sur Windows** :

1. Télécharger depuis : https://www.metasploit.com/download
2. Installer l'exécutable
3. Initialiser la base de données :
```powershell
msfdb init
```

**Vérifier l'installation** :
```powershell
msfconsole --version
```

### 2.5 Installer les Wordlists

**Télécharger RockYou** :

```powershell
# Créer le dossier
mkdir C:\wordlists

# Télécharger rockyou.txt
# Option 1 : Via wget (si installé)
wget https://github.com/brannondorsey/naive-hashcat/releases/download/data/rockyou.txt -OutFile C:\wordlists\rockyou.txt

# Option 2 : Télécharger manuellement depuis :
# https://github.com/brannondorsey/naive-hashcat/releases/download/data/rockyou.txt
# Sauvegarder dans C:\wordlists\rockyou.txt
```

**Vérifier** :
```powershell
Test-Path C:\wordlists\rockyou.txt
```

**Résultat attendu** : `True`

---

## 3. Configuration du Frontend

### 3.1 Aller dans le Dossier du Projet

**Ouvrir un terminal PowerShell** et taper :

```powershell
cd "C:\Users\lenovo\Downloads\Telegram Desktop\linux-master"
```

**Vérifier que vous êtes au bon endroit** :
```powershell
pwd
# Doit afficher : C:\Users\lenovo\Downloads\Telegram Desktop\linux-master
```

### 3.2 Ouvrir le Fichier de Configuration

**Option A : Via l'Éditeur de Code**

1. Ouvrir le fichier : `ui/web/src/api/mock.ts`
2. Chercher la ligne 10 (environ)
3. Trouver : `export const MOCK_MODE = true;`

**Option B : Via PowerShell**

```powershell
notepad ui\web\src\api\mock.ts
```

### 3.3 Modifier la Ligne MOCK_MODE

**Trouver cette ligne** :
```typescript
export const MOCK_MODE = true;  // Changez à false pour activer les attaques réelles
```

**Changer pour** :
```typescript
export const MOCK_MODE = false;  // ⚠️ MODE RÉEL ACTIVÉ - Vraies attaques
```

**Sauvegarder le fichier** (Ctrl+S)

### 3.4 Vérifier la Modification

**Dans PowerShell** :
```powershell
Select-String -Path "ui\web\src\api\mock.ts" -Pattern "MOCK_MODE"
```

**Résultat attendu** : Doit contenir `MOCK_MODE = false`

---

## 4. Configuration du Backend

### 4.1 Installer les Dépendances Python

**Aller dans le dossier API** :
```powershell
cd "C:\Users\lenovo\Downloads\Telegram Desktop\linux-master\ui\api"
```

**Vérifier le fichier requirements.txt existe** :
```powershell
Test-Path requirements.txt
```

**Installer les dépendances** :
```powershell
python -m pip install -r requirements.txt
```

**OU installer manuellement** :
```powershell
python -m pip install fastapi uvicorn[standard] pydantic websockets
```

**Vérifier l'installation** :
```powershell
python -m pip list | Select-String -Pattern "fastapi|uvicorn|pydantic"
```

**Résultat attendu** : Doit afficher les packages installés

### 4.2 Vérifier les Modules d'Exécution

**Vérifier que les fichiers existent** :
```powershell
Test-Path executors.py
Test-Path real_attacks.py
Test-Path real_exploits.py
```

**Si les fichiers n'existent pas**, ils ont été créés précédemment. Vérifiez qu'ils sont bien présents.

### 4.3 Démarrer l'API Backend

**Dans le terminal PowerShell** :
```powershell
cd "C:\Users\lenovo\Downloads\Telegram Desktop\linux-master\ui\api"
python -m uvicorn main:app --reload --port 8001
```

**Résultat attendu** :
```
INFO:     Uvicorn running on http://127.0.0.1:8001
INFO:     Application startup complete.
```

**⚠️ IMPORTANT** : Garder ce terminal ouvert ! L'API doit tourner en continu.

---

## 5. Vérification

### 5.1 Vérifier que l'API Fonctionne

**Ouvrir un NOUVEAU terminal PowerShell** (garder l'API tourner dans l'autre) :

```powershell
curl http://localhost:8001/healthz
```

**Résultat attendu** : `{"status":"ok"}`

**OU ouvrir dans le navigateur** : `http://localhost:8001/healthz`

### 5.2 Vérifier les Outils

**Dans un nouveau terminal** :

```powershell
# Vérifier Nmap
nmap --version

# Vérifier Hydra
hydra -h

# Vérifier SQLMap
cd C:\sqlmap
python sqlmap.py --version

# Vérifier Metasploit
msfconsole --version
```

**Tous doivent répondre sans erreur.**

### 5.3 Vérifier le Frontend

**Redémarrer le serveur frontend** (si pas déjà démarré) :

**Ouvrir un NOUVEAU terminal PowerShell** :

```powershell
cd "C:\Users\lenovo\Downloads\Telegram Desktop\linux-master\ui\web"
npm run dev
```

**Résultat attendu** :
```
VITE v5.4.21  ready in XXX ms
➜  Local:   http://localhost:4173/
```

### 5.4 Vérifier dans le Navigateur

1. **Ouvrir** : `http://localhost:4173`
2. **Ouvrir la console** (F12)
3. **Onglet "Console"**
4. **Taper** : `MOCK_MODE`
5. **Résultat attendu** : `false` ✅

---

## 6. Test Complet

### 6.1 Test 1 : Scan Nmap Réel

**Dans l'interface Helix Nexus** :

1. **Ouvrir "Exploit Lab"**
2. **Filtrer** : "Reconnaissance"
3. **Sélectionner** : `recon-001` (Subdomain Takeover Scanner)
4. **Cible** : `10.10.10.100` (ou votre cible de test)
5. **Cliquer "▶ Lancer"**

**Observer** :
- ⏱️ L'attaque prendra 1-10 minutes (vraie attaque)
- 🔍 Vérifier les processus : `ps aux | grep nmap` (dans WSL) ou voir dans le gestionnaire de tâches

**Résultat** : Vrais ports et services découverts

### 6.2 Test 2 : Brute Force SSH Réel

**Dans l'interface** :

1. **Sélectionner** : `brute-001` (SSH Brute Force)
2. **Cible** : `10.10.10.100:22`
3. **Cliquer "▶ Lancer"**

**Observer** :
- ⏱️ L'attaque prendra 5-30 minutes
- 🔍 Vérifier : `ps aux | grep hydra` (dans WSL)
- 📊 Les tentatives augmentent progressivement

**Résultat** : Vrais credentials ou échec réel

### 6.3 Test 3 : Vérifier les Processus

**Dans un terminal** :

**Sur Windows (si outils installés nativement)** :
```powershell
Get-Process | Where-Object {$_.ProcessName -like "*nmap*" -or $_.ProcessName -like "*hydra*"}
```

**Sur WSL** :
```powershell
wsl
ps aux | grep -E "nmap|hydra|msfconsole|sqlmap"
```

**Résultat** : Vous devriez voir les processus des outils en cours d'exécution

---

## 📝 Checklist Complète

### Installation
- [ ] Python installé et dans le PATH
- [ ] pip installé et fonctionnel
- [ ] Nmap installé (`nmap --version`)
- [ ] Hydra installé (`hydra -h`)
- [ ] SQLMap installé (`python sqlmap.py --version`)
- [ ] Metasploit installé (`msfconsole --version`)
- [ ] Wordlist rockyou.txt téléchargée

### Configuration
- [ ] `MOCK_MODE = false` dans `ui/web/src/api/mock.ts`
- [ ] Fichier sauvegardé
- [ ] Dépendances Python installées (`pip install -r requirements.txt`)
- [ ] Fichiers `executors.py`, `real_attacks.py`, `real_exploits.py` présents

### Démarrage
- [ ] API backend démarrée sur port 8001
- [ ] Frontend démarré sur port 4173
- [ ] API accessible (`http://localhost:8001/healthz` → `{"status":"ok"}`)
- [ ] Interface web accessible (`http://localhost:4173`)

### Vérification
- [ ] Console navigateur : `MOCK_MODE = false`
- [ ] Message "API Backend non disponible" disparu
- [ ] Peut se connecter avec code `1337`
- [ ] Test d'attaque lancé
- [ ] Processus réels visibles (nmap, hydra, etc.)

---

## 🔧 Commandes Complètes par Étape

### Étape 1 : Préparation

```powershell
# Vérifier Python
python --version

# Vérifier pip
python -m pip --version

# Aller dans le projet
cd "C:\Users\lenovo\Downloads\Telegram Desktop\linux-master"
```

### Étape 2 : Installation des Outils

```powershell
# Installer Nmap (via Chocolatey si disponible)
choco install nmap

# OU télécharger manuellement depuis https://nmap.org/download.html

# Installer Hydra (via WSL)
wsl
sudo apt update
sudo apt install -y hydra
exit

# Installer SQLMap
cd C:\
git clone https://github.com/sqlmapproject/sqlmap.git
# OU télécharger depuis https://github.com/sqlmapproject/sqlmap/archive/refs/heads/master.zip

# Télécharger rockyou.txt
mkdir C:\wordlists
# Télécharger depuis https://github.com/brannondorsey/naive-hashcat/releases/download/data/rockyou.txt
# Sauvegarder dans C:\wordlists\rockyou.txt
```

### Étape 3 : Configuration Frontend

```powershell
# Aller dans le projet
cd "C:\Users\lenovo\Downloads\Telegram Desktop\linux-master"

# Ouvrir le fichier
notepad ui\web\src\api\mock.ts

# Modifier ligne 10 : MOCK_MODE = false
# Sauvegarder (Ctrl+S)
```

### Étape 4 : Configuration Backend

```powershell
# Aller dans le dossier API
cd "C:\Users\lenovo\Downloads\Telegram Desktop\linux-master\ui\api"

# Installer les dépendances
python -m pip install -r requirements.txt

# OU installer manuellement
python -m pip install fastapi uvicorn[standard] pydantic websockets
```

### Étape 5 : Démarrer l'API

```powershell
# Dans le dossier API
cd "C:\Users\lenovo\Downloads\Telegram Desktop\linux-master\ui\api"

# Démarrer l'API
python -m uvicorn main:app --reload --port 8001

# Garder ce terminal ouvert !
```

### Étape 6 : Démarrer le Frontend

**Ouvrir un NOUVEAU terminal PowerShell** :

```powershell
# Aller dans le dossier web
cd "C:\Users\lenovo\Downloads\Telegram Desktop\linux-master\ui\web"

# Démarrer le serveur
npm run dev

# Garder ce terminal ouvert aussi !
```

### Étape 7 : Vérification

**Ouvrir un NOUVEAU terminal PowerShell** :

```powershell
# Tester l'API
curl http://localhost:8001/healthz

# Vérifier les outils
nmap --version
hydra -h
cd C:\sqlmap; python sqlmap.py --version
msfconsole --version
```

---

## 🎯 Résumé des Commandes Essentielles

### Terminal 1 : API Backend
```powershell
cd "C:\Users\lenovo\Downloads\Telegram Desktop\linux-master\ui\api"
python -m pip install fastapi uvicorn[standard] pydantic websockets
python -m uvicorn main:app --reload --port 8001
```

### Terminal 2 : Frontend
```powershell
cd "C:\Users\lenovo\Downloads\Telegram Desktop\linux-master\ui\web"
npm run dev
```

### Terminal 3 : Vérifications
```powershell
# Tester l'API
curl http://localhost:8001/healthz

# Vérifier les outils
nmap --version
hydra -h
```

---

## 🐛 Dépannage Détaillé

### Problème : "python n'est pas reconnu"

**Solution complète** :

1. **Télécharger Python** : https://www.python.org/downloads/
2. **Installer** :
   - ✅ Cocher "Add Python to PATH"
   - ✅ Cocher "Install pip"
3. **Redémarrer le terminal**
4. **Vérifier** :
   ```powershell
   python --version
   python -m pip --version
   ```

### Problème : "Module not found: fastapi"

**Solution** :
```powershell
cd "C:\Users\lenovo\Downloads\Telegram Desktop\linux-master\ui\api"
python -m pip install fastapi uvicorn[standard] pydantic websockets
```

### Problème : "nmap n'est pas reconnu"

**Solution** :

**Option A : Installer via Chocolatey**
```powershell
choco install nmap
```

**Option B : Installer manuellement**
1. Télécharger : https://nmap.org/download.html
2. Installer l'exécutable
3. Ajouter au PATH si nécessaire

**Option C : Utiliser WSL**
```powershell
wsl
sudo apt install -y nmap
```

### Problème : "hydra n'est pas reconnu"

**Solution** :

**Option A : Via WSL (Recommandé)**
```powershell
wsl
sudo apt update
sudo apt install -y hydra
```

**Option B : Installer manuellement**
1. Télécharger : https://github.com/vanhauser-thc/thc-hydra/releases
2. Extraire dans `C:\tools\hydra`
3. Ajouter `C:\tools\hydra` au PATH

### Problème : "Port 8001 already in use"

**Solution** :

**Option A : Utiliser un autre port**
```powershell
python -m uvicorn main:app --reload --port 8002
```

Puis modifier `ui/web/src/config.ts` :
```typescript
export const API_URL = "http://localhost:8002";
```

**Option B : Trouver et tuer le processus**
```powershell
netstat -ano | findstr :8001
# Notez le PID (dernier nombre)
taskkill /PID [PID] /F
```

### Problème : "MOCK_MODE est toujours true"

**Solution** :

1. **Vérifier le fichier** :
   ```powershell
   Select-String -Path "ui\web\src\api\mock.ts" -Pattern "MOCK_MODE"
   ```

2. **Si toujours true, modifier** :
   ```powershell
   notepad ui\web\src\api\mock.ts
   # Changer à false
   # Sauvegarder
   ```

3. **Redémarrer le serveur frontend** :
   ```powershell
   # Ctrl+C pour arrêter
   npm run dev
   ```

4. **Rafraîchir le navigateur** (Ctrl+F5)

---

## 📊 Structure des Terminaux

Vous aurez besoin de **3 terminaux ouverts** :

### Terminal 1 : API Backend
```powershell
cd "C:\Users\lenovo\Downloads\Telegram Desktop\linux-master\ui\api"
python -m uvicorn main:app --reload --port 8001
# ⚠️ NE PAS FERMER
```

### Terminal 2 : Frontend
```powershell
cd "C:\Users\lenovo\Downloads\Telegram Desktop\linux-master\ui\web"
npm run dev
# ⚠️ NE PAS FERMER
```

### Terminal 3 : Commandes diverses
```powershell
# Pour tester, vérifier, etc.
```

---

## ✅ Vérification Finale

### Checklist Avant de Tester

- [ ] **Terminal 1** : API tourne (voir "Uvicorn running")
- [ ] **Terminal 2** : Frontend tourne (voir "VITE ready")
- [ ] **Navigateur** : `http://localhost:4173` accessible
- [ ] **API** : `http://localhost:8001/healthz` retourne `{"status":"ok"}`
- [ ] **Console navigateur** : `MOCK_MODE = false`
- [ ] **Outils** : nmap, hydra, sqlmap, msfconsole accessibles

### Test d'Activation

1. **Ouvrir** : `http://localhost:4173`
2. **Console** (F12) : `MOCK_MODE` → doit être `false`
3. **Se connecter** : Code `1337`
4. **Ouvrir "Exploit Lab"**
5. **Lancer** : `brute-001` sur `10.10.10.100:22`
6. **Observer** : L'attaque prend plusieurs minutes (vraie attaque)

---

## 🎓 Exemple Complet : Brute Force SSH Réel

### Étape par Étape

**1. Préparer la cible** :
- VM Linux avec SSH activé
- IP : `10.10.10.100`
- Port : `22`

**2. Dans Helix Nexus** :
```
1. Ouvrir "Exploit Lab"
2. Filtrer : "Bruteforce"
3. Sélectionner : brute-001 (SSH Brute Force)
4. Cible : 10.10.10.100:22
5. Cliquer "▶ Lancer"
```

**3. Observer** :
- ⏱️ Statut : "⏳ En cours..."
- 📊 Tentatives : Augmentent progressivement
- ⏰ Temps : 5-30 minutes

**4. Vérifier les processus** :
```powershell
wsl
ps aux | grep hydra
```

**5. Résultat** :
- ✅ Succès : Credentials réels affichés
- ❌ Échec : "No valid credentials found"

---

## ⚠️ Avertissements Finaux

**Une fois le mode réel activé** :
- ✅ Toutes les attaques sont RÉELLES
- ✅ Utilise de VRAIS outils
- ✅ Produit de VRAIS résultats
- ⚠️ Plus lent (minutes au lieu de secondes)
- ⚠️ Peut échouer si la cible n'est pas vulnérable
- ⚠️ Nécessite les outils installés

**UTILISEZ UNIQUEMENT dans des environnements de test autorisés !**

---

**Dernière mise à jour** : Guide complet étape par étape











