# ⚡ Installation Rapide : Tous les Outils

## 🚀 Méthode la Plus Simple

### Double-cliquer sur :
```
INSTALLER_TOUS_OUTILS.bat
```

**C'est tout !** Le script installe automatiquement :
- ✅ Nmap
- ✅ Hydra
- ✅ SQLMap
- ✅ Metasploit Framework
- ✅ RockYou wordlist

---

## 📋 Alternative : Installation Manuelle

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
```

---

## ✅ Vérification

### Double-cliquer sur :
```
VERIFIER_OUTILS.bat
```

**OU dans PowerShell** :
```powershell
wsl nmap --version
wsl hydra -h
wsl sqlmap --version
wsl msfconsole --version
wsl ls /usr/share/wordlists/rockyou.txt
```

---

## 📚 Documentation Complète

- **Guide détaillé** : `INSTALLER_TOUS_LES_OUTILS.md`
- **Script WSL** : `installer_tous_outils_wsl.sh`

---

**Prêt à installer !** 🚀









