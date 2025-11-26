# ✅ Installation Terminée - Outils Offensifs Helix Nexus

## 📦 Outils Installés

### ✅ Nmap
- **Version** : 7.94SVN
- **Statut** : Installé et fonctionnel
- **Commande** : `wsl nmap --version`

### ✅ Hydra
- **Version** : 9.5
- **Statut** : Installé et fonctionnel
- **Commande** : `wsl hydra -h`

### ✅ SQLMap
- **Version** : 1.8.4#stable
- **Statut** : Installé et fonctionnel
- **Commande** : `wsl sqlmap --version`

### ⚠️ Metasploit Framework
- **Statut** : Paquet installé (nécessite configuration)
- **Emplacement** : `/opt/metasploit-framework/`
- **Note** : Le paquet est installé mais peut nécessiter une configuration supplémentaire
- **Vérification** : `wsl dpkg -l | grep metasploit`
- **Initialisation** : Peut nécessiter `sudo /opt/metasploit-framework/bin/msfdb init` (à exécuter dans WSL)

### ✅ RockYou Wordlist
- **Taille** : 134 MB
- **Emplacement** : `/usr/share/wordlists/rockyou.txt`
- **Statut** : Téléchargé et disponible

---

## 🚀 Prochaines Étapes

### 1. Démarrer Helix Nexus

**Option A : Script automatique**
```powershell
.\DEMARRER_HELIX_COMPLET.bat
```

**Option B : Manuellement**

**Terminal 1 - API Backend** :
```powershell
cd ui/api
python -m uvicorn main:app --reload --port 8001
```

**Terminal 2 - Frontend Web** :
```powershell
cd ui/web
npm run dev
```

### 2. Accéder à Helix Nexus

Ouvrir dans le navigateur :
```
http://localhost:4173
```

### 3. Utiliser les Outils

Les outils sont accessibles via WSL dans Helix Nexus :
- **Nmap** : Scans de ports et services
- **Hydra** : Brute force d'authentification
- **SQLMap** : Injection SQL
- **Metasploit** : Exploitation (si configuré)
- **RockYou** : Wordlist pour brute force

---

## 🔧 Vérification Rapide

**Dans PowerShell** :
```powershell
# Vérifier Nmap
wsl nmap --version

# Vérifier Hydra
wsl hydra -h

# Vérifier SQLMap
wsl sqlmap --version

# Vérifier RockYou
wsl ls -lh /usr/share/wordlists/rockyou.txt
```

---

## 📝 Notes Importantes

1. **WSL** : Tous les outils sont installés dans WSL (Ubuntu)
2. **Accès** : Utiliser `wsl` devant les commandes depuis PowerShell
3. **Metasploit** : Peut nécessiter une initialisation supplémentaire avec `msfdb init`
4. **Permissions** : Certaines opérations peuvent nécessiter `sudo` dans WSL

---

## ⚠️ Avertissement Légal

Ces outils sont destinés uniquement à des fins éducatives et de test de sécurité autorisé. L'utilisation non autorisée est illégale.

---

**Installation terminée !** 🎉

**Prochaine étape** : Démarrer Helix Nexus avec `DEMARRER_HELIX_COMPLET.bat`

