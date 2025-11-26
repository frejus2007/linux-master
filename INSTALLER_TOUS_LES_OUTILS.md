# 🛠️ Installation Complète : Tous les Outils pour Helix Nexus

## 📋 Outils à Installer

1. **Nmap** - Scan de ports et services
2. **Hydra** - Brute force
3. **SQLMap** - Injection SQL
4. **Metasploit Framework** - Exploitation
5. **Wordlists** - RockYou.txt

---

## 🚀 Méthode 1 : Installation via WSL (Recommandé)

### Étape 1 : Installer WSL (si pas déjà installé)

**Dans PowerShell (Administrateur)** :
```powershell
wsl --install
```

**Redémarrer** l'ordinateur si demandé.

**Vérifier** :
```powershell
wsl --version
```

### Étape 2 : Installer tous les outils

**Ouvrir WSL** :
```powershell
wsl
```

**Mettre à jour les paquets** :
```bash
sudo apt update
sudo apt upgrade -y
```

**Installer Nmap** :
```bash
sudo apt install -y nmap
nmap --version
```

**Installer Hydra** :
```bash
sudo apt install -y hydra
hydra -h
```

**Installer SQLMap** :
```bash
sudo apt install -y sqlmap
sqlmap --version
```

**Installer Metasploit Framework** :
```bash
# Ajouter le dépôt
curl https://raw.githubusercontent.com/rapid7/metasploit-omnibus/master/config/templates/metasploit-framework-wrappers/msfupdate.erb | sudo bash

# OU installer via apt
sudo apt install -y metasploit-framework

# Initialiser la base de données
sudo msfdb init
```

**Télécharger RockYou Wordlist** :
```bash
# Créer le dossier
sudo mkdir -p /usr/share/wordlists

# Télécharger RockYou
cd /usr/share/wordlists
sudo wget https://github.com/brannondorsey/naive-hashcat/releases/download/data/rockyou.txt

# OU via curl
sudo curl -L https://github.com/brannondorsey/naive-hashcat/releases/download/data/rockyou.txt -o rockyou.txt

# Vérifier
ls -lh /usr/share/wordlists/rockyou.txt
```

**Sortir de WSL** :
```bash
exit
```

### Étape 3 : Vérifier l'installation

**Dans PowerShell** :
```powershell
wsl nmap --version
wsl hydra -h
wsl sqlmap --version
wsl msfconsole --version
wsl ls /usr/share/wordlists/rockyou.txt
```

---

## 🚀 Méthode 2 : Installation Native Windows

### Nmap

**Option A : Via Installateur**
1. Télécharger : https://nmap.org/download.html
2. Installer l'exécutable
3. Cocher "Add to PATH" si demandé

**Option B : Via Chocolatey** (si installé)
```powershell
choco install nmap
```

**Vérifier** :
```powershell
nmap --version
```

### Hydra

**Option A : Via WSL** (Recommandé)
```powershell
wsl
sudo apt install -y hydra
exit
```

**Option B : Télécharger manuellement**
1. Télécharger : https://github.com/vanhauser-thc/thc-hydra/releases
2. Extraire dans `C:\tools\hydra`
3. Ajouter `C:\tools\hydra` au PATH

**Vérifier** :
```powershell
wsl hydra -h
# OU
C:\tools\hydra\hydra.exe -h
```

### SQLMap

**Option A : Via Git**
```powershell
cd C:\
git clone https://github.com/sqlmapproject/sqlmap.git
```

**Option B : Télécharger ZIP**
1. Télécharger : https://github.com/sqlmapproject/sqlmap/archive/refs/heads/master.zip
2. Extraire dans `C:\sqlmap`

**Vérifier** :
```powershell
cd C:\sqlmap
python sqlmap.py --version
```

### Metasploit Framework

**Option A : Installateur Windows**
1. Télécharger : https://www.metasploit.com/download
2. Installer l'exécutable
3. Initialiser :
```powershell
msfdb init
```

**Option B : Via WSL**
```powershell
wsl
sudo apt install -y metasploit-framework
sudo msfdb init
exit
```

**Vérifier** :
```powershell
msfconsole --version
# OU
wsl msfconsole --version
```

### RockYou Wordlist

**Créer le dossier** :
```powershell
mkdir C:\wordlists
```

**Télécharger** :
```powershell
# Via PowerShell
Invoke-WebRequest -Uri "https://github.com/brannondorsey/naive-hashcat/releases/download/data/rockyou.txt" -OutFile "C:\wordlists\rockyou.txt"

# OU via curl (si disponible)
curl -L https://github.com/brannondorsey/naive-hashcat/releases/download/data/rockyou.txt -o C:\wordlists\rockyou.txt
```

**Vérifier** :
```powershell
Test-Path C:\wordlists\rockyou.txt
Get-Item C:\wordlists\rockyou.txt | Select-Object Length
```

---

## 🚀 Méthode 3 : Script d'Installation Automatique

### Script WSL (installer_tous_outils_wsl.sh)

Créer le fichier `installer_tous_outils_wsl.sh` dans WSL :

```bash
#!/bin/bash

echo "=========================================="
echo "  Installation de tous les outils"
echo "  Helix Nexus - Mode Reel"
echo "=========================================="
echo

# Mettre à jour
echo "[1/6] Mise a jour des paquets..."
sudo apt update
sudo apt upgrade -y

# Nmap
echo "[2/6] Installation de Nmap..."
sudo apt install -y nmap
nmap --version

# Hydra
echo "[3/6] Installation de Hydra..."
sudo apt install -y hydra
hydra -h

# SQLMap
echo "[4/6] Installation de SQLMap..."
sudo apt install -y sqlmap
sqlmap --version

# Metasploit
echo "[5/6] Installation de Metasploit Framework..."
sudo apt install -y metasploit-framework
sudo msfdb init

# RockYou
echo "[6/6] Telechargement de RockYou wordlist..."
sudo mkdir -p /usr/share/wordlists
cd /usr/share/wordlists
sudo wget -q https://github.com/brannondorsey/naive-hashcat/releases/download/data/rockyou.txt

echo
echo "=========================================="
echo "  Installation terminee !"
echo "=========================================="
echo
echo "Verification :"
nmap --version
hydra -h | head -1
sqlmap --version
msfconsole --version
ls -lh /usr/share/wordlists/rockyou.txt
```

**Exécuter** :
```powershell
wsl bash installer_tous_outils_wsl.sh
```

---

## ✅ Vérification Complète

### Script de Vérification

**Dans PowerShell** :
```powershell
Write-Host "Verification des outils..." -ForegroundColor Cyan

# Nmap
Write-Host "`n[1/5] Nmap..." -ForegroundColor Yellow
wsl nmap --version 2>&1 | Select-Object -First 1

# Hydra
Write-Host "`n[2/5] Hydra..." -ForegroundColor Yellow
wsl hydra -h 2>&1 | Select-Object -First 1

# SQLMap
Write-Host "`n[3/5] SQLMap..." -ForegroundColor Yellow
wsl sqlmap --version 2>&1 | Select-Object -First 1

# Metasploit
Write-Host "`n[4/5] Metasploit..." -ForegroundColor Yellow
wsl msfconsole --version 2>&1 | Select-Object -First 1

# RockYou
Write-Host "`n[5/5] RockYou wordlist..." -ForegroundColor Yellow
wsl test -f /usr/share/wordlists/rockyou.txt && Write-Host "OK" -ForegroundColor Green || Write-Host "MANQUANT" -ForegroundColor Red

Write-Host "`nVerification terminee !" -ForegroundColor Green
```

---

## 📝 Checklist d'Installation

### Outils
- [ ] **Nmap** installé (`nmap --version`)
- [ ] **Hydra** installé (`hydra -h`)
- [ ] **SQLMap** installé (`sqlmap --version`)
- [ ] **Metasploit** installé (`msfconsole --version`)
- [ ] **RockYou** téléchargé (`/usr/share/wordlists/rockyou.txt`)

### Vérification
- [ ] Tous les outils répondent aux commandes
- [ ] Les outils sont accessibles depuis PowerShell via `wsl`
- [ ] La wordlist RockYou est présente

---

## 🐛 Dépannage

### "wsl n'est pas reconnu"

**Solution** :
```powershell
# Installer WSL
wsl --install

# Redémarrer l'ordinateur
```

### "Permission denied" dans WSL

**Solution** :
```bash
# Utiliser sudo
sudo apt install -y nmap
```

### "Package not found"

**Solution** :
```bash
# Mettre à jour les dépôts
sudo apt update
sudo apt upgrade -y
```

### "Metasploit ne démarre pas"

**Solution** :
```bash
# Initialiser la base de données
sudo msfdb init

# Vérifier PostgreSQL
sudo systemctl status postgresql
```

### "RockYou ne télécharge pas"

**Solution** :
```bash
# Télécharger manuellement
cd /usr/share/wordlists
sudo curl -L https://github.com/brannondorsey/naive-hashcat/releases/download/data/rockyou.txt -o rockyou.txt

# OU utiliser wget
sudo wget https://github.com/brannondorsey/naive-hashcat/releases/download/data/rockyou.txt
```

---

## 🎯 Installation Rapide (Copier-Coller)

### Dans WSL

```bash
# Mettre à jour
sudo apt update && sudo apt upgrade -y

# Installer tous les outils
sudo apt install -y nmap hydra sqlmap metasploit-framework

# Initialiser Metasploit
sudo msfdb init

# Télécharger RockYou
sudo mkdir -p /usr/share/wordlists
cd /usr/share/wordlists
sudo wget https://github.com/brannondorsey/naive-hashcat/releases/download/data/rockyou.txt

# Vérifier
nmap --version
hydra -h | head -1
sqlmap --version
msfconsole --version
ls -lh rockyou.txt
```

---

## 📊 Emplacements des Outils

### WSL (Ubuntu/Debian)
- **Nmap** : `/usr/bin/nmap`
- **Hydra** : `/usr/bin/hydra`
- **SQLMap** : `/usr/bin/sqlmap`
- **Metasploit** : `/usr/bin/msfconsole`
- **RockYou** : `/usr/share/wordlists/rockyou.txt`

### Windows Natif
- **Nmap** : `C:\Program Files (x86)\Nmap\nmap.exe`
- **Hydra** : `C:\tools\hydra\hydra.exe` (si installé manuellement)
- **SQLMap** : `C:\sqlmap\sqlmap.py`
- **Metasploit** : `C:\metasploit-framework\bin\msfconsole.bat`
- **RockYou** : `C:\wordlists\rockyou.txt`

---

## ⚠️ Notes Importantes

### WSL vs Windows Natif

**WSL (Recommandé)** :
- ✅ Plus simple à installer
- ✅ Tous les outils disponibles via apt
- ✅ Compatible avec les scripts Linux
- ⚠️ Nécessite WSL installé

**Windows Natif** :
- ✅ Pas besoin de WSL
- ⚠️ Installation plus complexe
- ⚠️ Certains outils peuvent être limités

### Utilisation dans Helix Nexus

Helix Nexus utilisera automatiquement les outils via WSL si disponibles, ou les outils Windows natifs si configurés dans le PATH.

---

**Installation terminée !** 🚀

**Prochaine étape** : Démarrer Helix Nexus avec `DEMARRER_HELIX_COMPLET.bat`









