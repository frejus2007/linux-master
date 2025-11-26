# Guide : Activer les Vraies Attaques dans Helix Nexus

## ⚠️ AVERTISSEMENT CRITIQUE

**Ce guide explique comment activer de VRAIES attaques avec de VRAIS outils.**

**UTILISEZ UNIQUEMENT dans des environnements de test autorisés avec autorisation écrite.**

---

## 🔧 Activation Rapide

### Étape 1 : Installer les Outils Requis

#### Linux (Kali/Debian/Ubuntu)
```bash
sudo apt update
sudo apt install -y nmap hydra sqlmap wordlists

# Metasploit
curl https://raw.githubusercontent.com/rapid7/metasploit-omnibus/master/config/templates/metasploit-framework-wrappers/msfupdate.erb | sudo bash
msfdb init
```

#### Vérifier l'Installation
```bash
nmap --version
hydra -h
msfconsole --version
sqlmap --version
```

### Étape 2 : Désactiver le Mode Mock

**Éditer** `ui/web/src/api/mock.ts` :

```typescript
// Ligne 8 - Changer de true à false
export const MOCK_MODE = false;  // ⚠️ Active les VRAIES attaques
```

### Étape 3 : Redémarrer l'Application

1. **Arrêter** le serveur frontend (Ctrl+C)
2. **Redémarrer** :
   ```bash
   cd ui/web
   npm run dev
   ```
3. **Rafraîchir** le navigateur (Ctrl+F5)

---

## 🚀 Utilisation

### Dans l'Interface Web

1. **Ouvrir "Exploit Lab"**
2. **Sélectionner un module** (ex: `brute-001` pour SSH)
3. **Entrer la cible** : `10.10.10.100:22`
4. **Cliquer "▶ Lancer"**

**Maintenant, une VRAIE attaque sera exécutée** avec Hydra/Nmap/Metasploit au lieu d'une simulation.

### Modules avec Attaques Réelles

| Module | Outil Réel | Commande |
|--------|------------|----------|
| `brute-001` | Hydra | `hydra -l root -P rockyou.txt ssh://target` |
| `brute-002` | Hydra | `hydra -l admin -P rockyou.txt http-post-form://target` |
| `msf-001` | Metasploit | `msfconsole -x "use exploit/windows/smb/ms17_010_eternalblue..."` |
| `msf-002` | Metasploit | `msfconsole -x "use exploit/multi/http/struts2..."` |
| `recon-001` | Nmap | `nmap -sV -sC target` |
| `custom-001` | SQLMap | `sqlmap -u url -p parameter --dump` |

---

## 📊 Différences : Simulation vs Réel

### Mode Simulation (MOCK_MODE = true)
- ✅ Rapide (quelques secondes)
- ✅ Résultats prévisibles
- ✅ Pas besoin d'outils installés
- ❌ Pas de vraies attaques
- ❌ Credentials générés aléatoirement

### Mode Réel (MOCK_MODE = false)
- ✅ Vraies attaques avec vrais outils
- ✅ Vrais résultats et credentials
- ✅ Sessions réelles si exploit réussi
- ⚠️ Plus lent (peut prendre plusieurs minutes)
- ⚠️ Nécessite les outils installés
- ⚠️ Peut échouer si la cible n'est pas vulnérable

---

## 🔍 Vérification

### Test 1 : Vérifier que le Mode Réel est Activé

1. Ouvrir la console du navigateur (F12)
2. Onglet "Console"
3. Vérifier : `MOCK_MODE = false`

### Test 2 : Lancer une Vraie Attaque

1. Module : `brute-001` (SSH Brute Force)
2. Cible : `10.10.10.100:22`
3. Lancer
4. **Observer** : L'attaque prendra plusieurs minutes (vraie attaque)
5. **Résultat** : Vrais credentials ou échec réel

### Test 3 : Vérifier les Processus

Dans un terminal :
```bash
# Voir les processus actifs
ps aux | grep hydra
ps aux | grep nmap
ps aux | grep msfconsole
```

---

## 🛠️ Configuration Avancée

### Changer les Wordlists

Éditer `ui/api/executors.py` :
```python
wordlist="/chemin/vers/votre/wordlist.txt"
```

### Changer les Timeouts

Éditer `ui/api/executors.py` :
```python
timeout=600  # 10 minutes au lieu de 5
```

### Ajouter de Nouveaux Modules

Éditer `ui/api/real_attacks.py` et ajouter dans `module_handlers` :
```python
"nouveau-module": lambda t: execute_nouvel_outil(t, ...)
```

---

## 📝 Exemple Complet

### Scénario : Vraie Attaque Brute Force SSH

1. **Installer Hydra** : `sudo apt install -y hydra`
2. **Désactiver Mock** : `MOCK_MODE = false` dans `mock.ts`
3. **Redémarrer** : `npm run dev`
4. **Ouvrir Exploit Lab**
5. **Sélectionner** : `brute-001` (SSH Brute Force)
6. **Cible** : `10.10.10.100:22`
7. **Lancer** → Hydra s'exécute réellement
8. **Attendre** : 5-30 minutes selon la wordlist
9. **Résultat** : Vrais credentials ou échec réel

---

## ⚠️ Avertissements Légaux

**L'utilisation de ces outils sur des systèmes sans autorisation est ILLÉGALE.**

**Assurez-vous d'avoir :**
- ✅ Autorisation écrite explicite
- ✅ Environnement isolé
- ✅ Documentation complète
- ✅ Respect des lois locales

---

## 🐛 Dépannage

### Erreur : "Tool not found"

**Solution** : Installer l'outil manquant
```bash
sudo apt install -y [outil]
```

### Erreur : "Permission denied"

**Solution** : Certaines opérations nécessitent sudo
```bash
sudo nmap -sS target
```

### Erreur : "Timeout"

**Solution** : Augmenter le timeout dans `executors.py`

---

**Dernière mise à jour** : Guide d'activation des attaques réelles











