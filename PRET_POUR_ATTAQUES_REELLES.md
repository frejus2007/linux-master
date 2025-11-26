# ✅ Helix Nexus - Prêt pour les Vraies Attaques

## 🎯 État de Préparation

Helix Nexus est maintenant **100% configuré** pour exécuter de **VRAIES attaques** avec de **VRAIS outils**.

### ✅ Ce qui est Prêt

#### 1. **Backend API** (`ui/api/`)
- ✅ Router des attaques réelles configuré (`real_exploits.py`)
- ✅ Exécuteurs d'outils réels (`executors.py`)
  - Nmap (scans réseau)
  - Hydra (brute force)
  - Metasploit (exploits)
  - SQLMap (injections SQL)
  - Gobuster (fuzzing web)
  - Nikto (scan web)
  - John the Ripper (cracking)
  - Impacket (lateral movement)
  - BloodHound (AD enumeration)
  - CloudEnum (cloud reconnaissance)
  - Subfinder (subdomain discovery)
- ✅ Gestionnaire de sessions (`session_manager.py`)
- ✅ Gestionnaire de credentials (`credentials_manager.py`)
- ✅ Modules de persistance (`persistence.py`)
- ✅ Mapper de modules d'attaques (`real_attacks.py`) - 50+ modules
- ✅ WebSocket pour événements en temps réel
- ✅ **Aucune simulation activée**

#### 2. **Frontend** (`ui/web/`)
- ✅ API client pour attaques réelles (`api/real.ts`)
- ✅ Intégration dans tous les composants
  - Dashboard (`DashboardWindow.tsx`)
  - Reconnaissance (`ReconWindow.tsx`)
  - Exploitation (`ExploitWindow.tsx`)
  - Quick Attacks (`QuickAttackWindow.tsx`)
  - Attack Wizard (`AttackWizardWindow.tsx`)
- ✅ **MOCK_MODE = false** (aucune simulation)
- ✅ Gestion d'erreurs sans fallback vers mock

#### 3. **Outils Intégrés**

| Outil | Utilisation | Statut |
|-------|-------------|--------|
| **Nmap** | Scans de ports et services | ✅ Prêt |
| **Hydra** | Brute force (SSH, FTP, HTTP, etc.) | ✅ Prêt |
| **Metasploit** | Exploits et payloads | ✅ Prêt |
| **SQLMap** | Injections SQL | ✅ Prêt |
| **Gobuster** | Fuzzing de répertoires web | ✅ Prêt |
| **Nikto** | Scan de vulnérabilités web | ✅ Prêt |
| **John the Ripper** | Cracking de mots de passe | ✅ Prêt |
| **Impacket** | Lateral movement Windows | ✅ Prêt |
| **BloodHound** | Enumération Active Directory | ✅ Prêt |
| **CloudEnum** | Reconnaissance cloud | ✅ Prêt |
| **Subfinder** | Découverte de sous-domaines | ✅ Prêt |

## 🚀 Démarrage Rapide

### 1. Installer les Outils (WSL)

```bash
# Dans WSL
cd ui/api
chmod +x install_tous_outils_wsl.sh
./install_tous_outils_wsl.sh
```

Ou installer manuellement :
```bash
sudo apt update
sudo apt install -y nmap hydra metasploit-framework sqlmap gobuster nikto john impacket-scripts
```

### 2. Démarrer l'API Backend

**Windows:**
```bash
cd ui/api
python -m uvicorn main:app --reload --port 8000
```

**Linux/Mac:**
```bash
cd ui/api
python3 -m uvicorn main:app --reload --port 8000
```

Ou utiliser les scripts :
- Windows: `run.bat`
- Linux/Mac: `run.sh`

### 3. Démarrer le Frontend

```bash
cd ui/web
npm install  # Si première fois
npm run dev
```

### 4. Accéder à Helix Nexus

Ouvrir dans le navigateur : `http://localhost:5173` (ou le port indiqué)

## 📋 Modules d'Attaques Disponibles

### Reconnaissance
- `recon-001` : Scan rapide Nmap
- `recon-002` : Scan complet Nmap
- `recon-003` : Scan de sous-domaines (Subfinder)
- `recon-004` : Reconnaissance cloud (CloudEnum)

### Exploitation
- `msf-001` : EternalBlue (MS17-010)
- `msf-002` : Struts2 RCE
- `msf-003` : Apache Struts CVE-2017-5638
- `msf-004` : SambaCry (CVE-2017-7494)
- `msf-005` : BlueKeep (CVE-2019-0708)
- `web-001` : Injection SQL (SQLMap)
- `web-002` : Fuzzing de répertoires (Gobuster)
- `web-003` : Scan de vulnérabilités web (Nikto)

### Brute Force
- `brute-001` : Brute force SSH (Hydra)
- `brute-002` : Brute force FTP (Hydra)
- `brute-003` : Brute force HTTP (Hydra)
- `brute-004` : Brute force MySQL (Hydra)

### Post-Exploitation
- `post-001` : Cracking de hash (John the Ripper)
- `post-002` : Lateral movement Windows (Impacket)
- `post-003` : Enumération AD (BloodHound)

### Persistance
- `persist-001` : Persistance Cron (Linux)
- `persist-002` : Persistance Registry (Windows)
- `persist-003` : Webshell
- `persist-004` : Service systemd

## ⚠️ AVERTISSEMENTS IMPORTANTS

### ⚠️ Utilisation Légale
- **UNIQUEMENT** dans des environnements de test autorisés
- **JAMAIS** sur des systèmes sans autorisation explicite
- Respecter toutes les lois et réglementations locales

### ⚠️ Environnement de Test
- Utiliser des machines virtuelles isolées
- Ne pas cibler des systèmes de production
- Tester uniquement sur votre propre infrastructure

### ⚠️ Responsabilité
- Vous êtes seul responsable de l'utilisation de cet outil
- L'utilisation non autorisée est illégale
- Les auteurs ne sont pas responsables des abus

## 🔧 Configuration

### Variables d'Environnement

Aucune configuration supplémentaire requise. L'API écoute sur `http://localhost:8000` par défaut.

### WSL Configuration

Si vous utilisez Windows avec WSL :
- Les outils s'exécutent automatiquement via WSL
- Assurez-vous que WSL est installé et configuré
- Les commandes sont automatiquement préfixées avec `wsl`

## 📊 Vérification

### Tester l'API

```bash
# Vérifier que l'API est démarrée
curl http://localhost:8000/healthz

# Tester un scan (remplacer 10.10.10.1 par votre cible de test)
curl -X POST http://localhost:8000/real/scan \
  -H "Content-Type: application/json" \
  -d '{"target": "10.10.10.1", "scan_type": "quick"}'
```

### Vérifier les Outils

```bash
# Dans WSL
which nmap
which hydra
which msfconsole
which sqlmap
```

Tous doivent retourner un chemin valide.

## 🎯 Utilisation

### Via l'Interface Graphique

1. **Dashboard** : Accès rapide aux fonctionnalités principales
2. **Reconnaissance** : Lancer des scans Nmap
3. **Exploitation** : Exécuter des exploits Metasploit
4. **Quick Attacks** : Attaques en un clic
5. **Attack Wizard** : Assistant guidé pour chaînes d'attaques

### Via l'API Directement

```python
import requests

# Scan
response = requests.post(
    "http://localhost:8000/real/scan",
    json={"target": "10.10.10.1", "scan_type": "quick"}
)

# Exploit
response = requests.post(
    "http://localhost:8000/real/exploit",
    json={
        "module_id": "msf-001",
        "target": "10.10.10.1",
        "lhost": "10.10.10.5",
        "lport": 4444
    }
)
```

## 📝 Logs et Événements

- **Backend** : Logs dans la console où l'API est démarrée
- **Frontend** : Événements en temps réel via WebSocket
- **Sessions** : Gérées automatiquement et affichées dans l'interface
- **Credentials** : Sauvegardés automatiquement dans le gestionnaire

## ✅ Checklist Finale

- [x] Backend API configuré et fonctionnel
- [x] Frontend connecté à l'API
- [x] Tous les outils installés (ou script d'installation prêt)
- [x] MOCK_MODE désactivé
- [x] Simulations supprimées
- [x] WebSocket configuré pour événements réels
- [x] Gestionnaires de sessions et credentials prêts
- [x] Modules de persistance disponibles
- [x] 50+ modules d'attaques mappés
- [x] Retry automatique et détection de succès améliorée

## 🎉 Prêt à Attaquer !

Helix Nexus est maintenant **100% prêt** pour exécuter de **vraies attaques** avec de **vrais outils**.

**Rappel** : Utilisez uniquement dans des environnements de test autorisés ! 🔒



