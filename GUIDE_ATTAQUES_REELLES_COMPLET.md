# Guide Complet : Utiliser de Vraies Attaques dans Helix Nexus

## ⚠️ AVERTISSEMENT CRITIQUE

**Ce système exécute de VRAIES attaques avec de VRAIS outils (Nmap, Hydra, Metasploit, SQLMap).**

**UTILISEZ UNIQUEMENT dans :**
- ✅ Environnements de laboratoire isolés
- ✅ Tests d'intrusion avec autorisation écrite
- ✅ Machines virtuelles dédiées
- ✅ Réseaux de test complètement isolés

**INTERDICTIONS STRICTES :**
- ❌ Systèmes de production
- ❌ Systèmes sans autorisation
- ❌ Internet public
- ❌ Réseaux d'entreprise sans autorisation

---

## 🚀 Activation en 3 Étapes

### Étape 1 : Installer les Outils

```bash
# Linux (Kali/Debian/Ubuntu)
sudo apt update
sudo apt install -y nmap hydra sqlmap wordlists

# Metasploit
curl https://raw.githubusercontent.com/rapid7/metasploit-omnibus/master/config/templates/metasploit-framework-wrappers/msfupdate.erb | sudo bash
msfdb init

# Vérifier
nmap --version
hydra -h
msfconsole --version
```

### Étape 2 : Désactiver le Mode Mock

**Éditer** `ui/web/src/api/mock.ts` ligne 8 :

```typescript
export const MOCK_MODE = false;  // Changer de true à false
```

### Étape 3 : Redémarrer

```bash
# Arrêter le serveur (Ctrl+C)
# Redémarrer
cd ui/web
npm run dev

# Rafraîchir le navigateur (Ctrl+F5)
```

---

## 🎯 Utilisation

### Dans l'Interface

1. **Ouvrir "Exploit Lab"**
2. **Sélectionner un module** (ex: `brute-001`)
3. **Entrer la cible** : `10.10.10.100:22`
4. **Cliquer "▶ Lancer"**

**Une VRAIE attaque sera maintenant exécutée !**

---

## 📋 Modules avec Attaques Réelles

### ✅ Implémentés

| Module | Outil | Description |
|--------|-------|-------------|
| `brute-001` | Hydra | Vraie attaque brute force SSH |
| `brute-002` | Hydra | Vraie attaque brute force HTTP |
| `msf-001` | Metasploit | Vrai exploit EternalBlue |
| `msf-002` | Metasploit | Vrai exploit Apache Struts |
| `msf-003` | Metasploit | Vrai exploit Log4j |
| `recon-001` | Nmap | Vrai scan de ports |
| `recon-002` | Nmap | Vrai scan complet |
| `custom-001` | SQLMap | Vraie injection SQL |

### ⚠️ Modules Simulés (Pas encore implémentés)

Les autres modules utilisent encore la simulation. Pour les activer, ajoutez-les dans `ui/api/real_attacks.py`.

---

## 🔍 Vérification

### Test Rapide

1. **Lancer** `brute-001` sur `10.10.10.100:22`
2. **Observer** : L'attaque prend plusieurs minutes (vraie attaque)
3. **Vérifier les processus** :
   ```bash
   ps aux | grep hydra
   ```

### Si ça ne fonctionne pas

1. **Vérifier** que `MOCK_MODE = false`
2. **Vérifier** que les outils sont installés
3. **Vérifier** les logs de l'API
4. **Vérifier** la console du navigateur (F12)

---

## 📚 Documentation Complète

- `CONFIGURATION_ATTAQUES_REELLES.md` - Configuration détaillée
- `ACTIVER_ATTAQUES_REELLES.md` - Guide d'activation rapide

---

**⚠️ Rappel : Utilisez uniquement dans des environnements de test autorisés !**











