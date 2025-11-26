# 🚀 Mise en Place Complète : Mode Réel Helix Nexus

## ✅ État Actuel

### Configuration Actuelle
- ✅ **MOCK_MODE** : `false` (Mode réel activé)
- ✅ **API_URL** : `http://localhost:8001`
- ✅ **Backend** : Fichiers d'exécution réels présents
- ✅ **Frontend** : Intégration des endpoints réels complète

---

## 📋 Checklist de Vérification

### 1. Configuration Frontend ✅

**Fichier** : `ui/web/src/api/mock.ts`
```typescript
export const MOCK_MODE = false;  // ✅ Mode réel activé
```

**Fichier** : `ui/web/src/config.ts`
```typescript
export const API_URL = "http://localhost:8001";  // ✅ Port correct
```

### 2. Fichiers Backend ✅

- ✅ `ui/api/executors.py` - Exécuteurs d'outils réels
- ✅ `ui/api/real_attacks.py` - Orchestration des attaques
- ✅ `ui/api/real_exploits.py` - Endpoints API pour attaques réelles
- ✅ `ui/api/main.py` - Intégration des routes réelles

### 3. Intégration Frontend ✅

- ✅ `ui/web/src/api/real.ts` - Client API pour attaques réelles
- ✅ `ui/web/src/components/windows/ExploitWindow.tsx` - Utilise `executeRealExploit` quand `MOCK_MODE = false`

---

## 🔧 Installation des Outils Requis

### Outils Nécessaires

1. **Nmap** - Scan de ports et services
2. **Hydra** - Brute force
3. **SQLMap** - Injection SQL
4. **Metasploit Framework** - Exploitation

### Installation Rapide

#### Windows (via WSL recommandé)

```powershell
# Activer WSL
wsl

# Installer les outils
sudo apt update
sudo apt install -y nmap hydra sqlmap

# Installer Metasploit
curl https://raw.githubusercontent.com/rapid7/metasploit-omnibus/master/config/templates/metasploit-framework-wrappers/msfupdate.erb | sudo bash

# Vérifier
nmap --version
hydra -h
sqlmap --version
msfconsole --version
```

#### Windows (Natif)

**Nmap** :
- Télécharger : https://nmap.org/download.html
- Installer et ajouter au PATH

**Hydra** :
- Télécharger : https://github.com/vanhauser-thc/thc-hydra/releases
- Extraire et ajouter au PATH

**SQLMap** :
```powershell
cd C:\
git clone https://github.com/sqlmapproject/sqlmap.git
# Ajouter C:\sqlmap au PATH
```

**Metasploit** :
- Télécharger : https://www.metasploit.com/download
- Installer l'exécutable

---

## 🚀 Démarrage Complet

### Étape 1 : Démarrer l'API Backend

**Terminal 1** :
```powershell
cd "C:\Users\lenovo\Downloads\Telegram Desktop\linux-master\ui\api"

# Si pip manquant
python -m ensurepip --upgrade

# Installer dépendances (si pas déjà fait)
python -m pip install -r requirements.txt

# Démarrer l'API
python -m uvicorn main:app --reload --port 8001
```

**Résultat attendu** :
```
INFO:     Uvicorn running on http://127.0.0.1:8001
INFO:     Application startup complete.
```

### Étape 2 : Démarrer le Frontend

**Terminal 2** (nouveau terminal) :
```powershell
cd "C:\Users\lenovo\Downloads\Telegram Desktop\linux-master\ui\web"
npm run dev
```

**Résultat attendu** :
```
VITE v5.4.21  ready in XXX ms
➜  Local:   http://localhost:4173/
```

### Étape 3 : Vérifier la Configuration

**Terminal 3** (nouveau terminal) :
```powershell
# Tester l'API
curl http://localhost:8001/healthz

# Vérifier les outils (dans WSL si installé via WSL)
wsl
nmap --version
hydra -h
sqlmap --version
msfconsole --version
exit
```

### Étape 4 : Ouvrir l'Interface

1. **Ouvrir** : `http://localhost:4173`
2. **Console navigateur** (F12) :
   - Onglet "Console"
   - Taper : `MOCK_MODE`
   - **Résultat attendu** : `false` ✅

---

## 🧪 Test d'une Attaque Réelle

### Test 1 : Scan Nmap Réel

1. **Ouvrir Helix Nexus** : `http://localhost:4173`
2. **Se connecter** : Code `1337`
3. **Ouvrir "Exploit Lab"**
4. **Filtrer** : "Reconnaissance"
5. **Sélectionner** : Module de scan (ex: `recon-001`)
6. **Cible** : `10.10.10.100` (remplacer par votre cible de test)
7. **Cliquer "▶ Lancer"**

**Observer** :
- ⏱️ L'attaque prend 1-10 minutes (vraie attaque)
- 📊 Les résultats sont réels
- 🔍 Vérifier les processus : `wsl ps aux | grep nmap`

### Test 2 : Brute Force SSH Réel

1. **Sélectionner** : Module `brute-001` (SSH Brute Force)
2. **Cible** : `10.10.10.100:22`
3. **Cliquer "▶ Lancer"**

**Observer** :
- ⏱️ L'attaque prend 5-30 minutes
- 📊 Tentatives augmentent progressivement
- 🔍 Vérifier : `wsl ps aux | grep hydra`

**Résultat** :
- ✅ **Succès** : Credentials réels affichés
- ❌ **Échec** : "No valid credentials found" (normal si cible non vulnérable)

---

## 📊 Modules Disponibles en Mode Réel

### Reconnaissance
- **Nmap Scan** : Scan de ports et services réels
- **Subdomain Scanner** : Découverte de sous-domaines

### Brute Force
- **SSH Brute Force** : Hydra sur SSH
- **FTP Brute Force** : Hydra sur FTP
- **HTTP Brute Force** : Hydra sur HTTP/HTTPS

### Exploitation
- **Metasploit Exploits** : Exploits réels via Metasploit
- **SQL Injection** : SQLMap pour injection SQL
- **Web Exploits** : Exploits web réels

---

## 🔍 Vérification des Processus Réels

### Pendant une Attaque

**Dans WSL** :
```bash
# Voir les processus actifs
ps aux | grep -E "nmap|hydra|msfconsole|sqlmap"

# Voir les processus avec détails
ps aux | grep nmap | head -5
```

**Sur Windows** :
```powershell
Get-Process | Where-Object {$_.ProcessName -like "*nmap*" -or $_.ProcessName -like "*hydra*"}
```

---

## 🐛 Dépannage

### Problème : "Tool not found"

**Solution** :
1. Vérifier que l'outil est installé : `nmap --version`
2. Vérifier qu'il est dans le PATH
3. Si installé via WSL, utiliser `wsl nmap` dans les scripts

### Problème : "API Backend non disponible"

**Solution** :
1. Vérifier que l'API tourne : `curl http://localhost:8001/healthz`
2. Vérifier le port dans `ui/web/src/config.ts`
3. Redémarrer l'API si nécessaire

### Problème : "MOCK_MODE est toujours true"

**Solution** :
1. Vérifier : `Select-String -Path "ui\web\src\api\mock.ts" -Pattern "MOCK_MODE"`
2. Modifier à `false` si nécessaire
3. Redémarrer le serveur frontend
4. Rafraîchir le navigateur (Ctrl+F5)

### Problème : "Attaque ne démarre pas"

**Solution** :
1. Vérifier la console du navigateur (F12) pour les erreurs
2. Vérifier que l'outil est installé et accessible
3. Vérifier les logs de l'API dans le terminal

---

## 📝 Structure des Fichiers

```
ui/
├── api/
│   ├── main.py              # API FastAPI principale
│   ├── executors.py         # Exécuteurs d'outils réels
│   ├── real_attacks.py      # Orchestration des attaques
│   ├── real_exploits.py     # Endpoints API /real/*
│   └── requirements.txt     # Dépendances Python
│
└── web/
    └── src/
        ├── api/
        │   ├── mock.ts      # MOCK_MODE = false ✅
        │   ├── real.ts      # Client API pour attaques réelles
        │   └── config.ts    # API_URL = http://localhost:8001
        │
        └── components/
            └── windows/
                └── ExploitWindow.tsx  # Utilise executeRealExploit
```

---

## ✅ Checklist Finale

### Avant de Tester

- [ ] **MOCK_MODE** = `false` dans `ui/web/src/api/mock.ts`
- [ ] **API_URL** = `http://localhost:8001` dans `ui/web/src/config.ts`
- [ ] **Dépendances Python** installées (`pip install -r requirements.txt`)
- [ ] **Outils offensifs** installés (nmap, hydra, sqlmap, metasploit)
- [ ] **API Backend** démarrée sur port 8001
- [ ] **Frontend** démarré sur port 4173
- [ ] **API accessible** (`curl http://localhost:8001/healthz`)
- [ ] **Interface accessible** (`http://localhost:4173`)
- [ ] **Console navigateur** : `MOCK_MODE = false`

### Test d'Activation

- [ ] Peut se connecter avec code `1337`
- [ ] Peut ouvrir "Exploit Lab"
- [ ] Peut lancer une attaque
- [ ] L'attaque prend plusieurs minutes (vraie attaque)
- [ ] Les processus réels sont visibles (nmap, hydra, etc.)
- [ ] Les résultats sont réels (pas simulés)

---

## ⚠️ Avertissements Importants

### Sécurité

- ⚠️ **UTILISEZ UNIQUEMENT** dans des environnements de test autorisés
- ⚠️ **AUTORISATION ÉCRITE** requise avant toute attaque
- ⚠️ **VRAIES ATTAQUES** : Toutes les attaques sont réelles
- ⚠️ **VRAIS OUTILS** : Utilise nmap, hydra, metasploit, sqlmap
- ⚠️ **VRAIS RÉSULTATS** : Produit de vrais résultats

### Performance

- ⏱️ **Plus lent** : Les attaques prennent des minutes (pas des secondes)
- ⏱️ **Ressources** : Consomme CPU et réseau
- ⏱️ **Timeout** : Certaines attaques peuvent prendre 30+ minutes

---

## 🎯 Résumé

### Configuration Actuelle ✅

- ✅ Mode réel activé (`MOCK_MODE = false`)
- ✅ Backend configuré avec exécuteurs réels
- ✅ Frontend intégré avec endpoints réels
- ✅ API sur port 8001
- ✅ Frontend sur port 4173

### Prochaines Étapes

1. **Installer les outils** (nmap, hydra, sqlmap, metasploit)
2. **Démarrer l'API** : `python -m uvicorn main:app --reload --port 8001`
3. **Démarrer le frontend** : `npm run dev`
4. **Tester** : Lancer une attaque dans l'interface

---

**Helix Nexus est maintenant configuré pour les attaques réelles !** 🚀

**Dernière mise à jour** : Configuration complète vérifiée









