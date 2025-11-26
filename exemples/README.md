# Exemples d'Attaque sur Machine Virtuelle

Ce dossier contient des exemples pratiques pour utiliser Helix Nexus dans un scénario d'attaque sur machine virtuelle.

## ⚠️ Avertissement Important

**Ces exemples sont destinés UNIQUEMENT à :**
- Environnements de laboratoire contrôlés
- Tests d'intrusion autorisés
- Formation et éducation en cybersécurité
- Démonstrations dans un contexte légal

**NE PAS utiliser sur des systèmes sans autorisation explicite.**

---

## 📁 Fichiers Disponibles

### 1. `EXEMPLE_ATTAQUE_VM.md`
Guide détaillé étape par étape pour attaquer une VM, incluant :
- Phase de reconnaissance
- Exploitation
- Post-exploitation
- Persistance
- Exfiltration

### 2. `script_attaque_vm_exemple.sh`
Script bash automatisant les phases d'attaque :
- Scan de ports
- Enumération des services
- Exploitation
- Post-exploitation

**Utilisation :**
```bash
chmod +x script_attaque_vm_exemple.sh
./script_attaque_vm_exemple.sh
```

### 3. `attaque_vm_api_exemple.py`
Script Python utilisant l'API Helix Nexus pour automatiser l'attaque :
- Authentification
- Création de plans IA
- Publication d'événements
- Écoute WebSocket en temps réel

**Utilisation :**
```bash
# Installer les dépendances
pip install requests websocket-client

# Modifier les variables dans le script :
# - TARGET : IP de la VM cible
# - API_URL : URL de l'API (par défaut http://localhost:8000)

# Exécuter
python3 attaque_vm_api_exemple.py
```

---

## 🚀 Démarrage Rapide

### Prérequis
1. **Helix Nexus démarré** :
   - API backend : `cd ui/api && python -m uvicorn main:app --reload --port 8000`
   - Interface web : `cd ui/web && npm run dev`

2. **Machine virtuelle cible** :
   - VM Linux/Windows vulnérable
   - Accessible depuis votre réseau de test
   - Exemple : `10.10.10.100`

### Scénario Manuel (via Interface Web)

1. **Ouvrir Helix Nexus** dans votre navigateur
2. **Se connecter** avec le code : `1337`
3. **Ouvrir "Recon Scanner"** :
   - Lancer un scan sur `10.10.10.100`
   - Observer les ports et services découverts

4. **Ouvrir "Exploit Lab"** :
   - Sélectionner un module (ex: `msf-002` pour Apache Struts)
   - Entrer la cible : `10.10.10.100`
   - Cliquer sur "▶ Lancer"

5. **Gérer la session** :
   - Une fois l'exploit réussi, une session apparaît
   - Cliquer pour ouvrir la console
   - Exécuter des commandes

6. **Post-Exploitation** :
   - Ouvrir "Post-Ops Window"
   - Installer la persistance
   - Collecter les preuves

### Scénario Automatisé (via API)

1. **Démarrer l'API** :
   ```bash
   cd ui/api
   python -m uvicorn main:app --reload --port 8000
   ```

2. **Exécuter le script Python** :
   ```bash
   cd exemples
   python3 attaque_vm_api_exemple.py
   ```

3. **Observer dans l'interface web** :
   - Les événements apparaissent en temps réel
   - La timeline se met à jour automatiquement

---

## 📊 Exemple de Scénario Complet

### Cible : VM Linux Ubuntu 18.04

**Étape 1 : Reconnaissance**
```
Cible: 10.10.10.100
Ports découverts: 22 (SSH), 80 (HTTP), 443 (HTTPS), 3306 (MySQL)
Services: Apache 2.4.18, OpenSSH 7.2p2, MySQL 5.7.30
```

**Étape 2 : Exploitation**
```
Module: msf-002 (Apache Struts RCE)
Cible: 10.10.10.100:80
Résultat: ✅ Session établie (utilisateur: www-data)
```

**Étape 3 : Escalade de Privilèges**
```
Module: msf-007 (Linux Dirty COW)
Résultat: ✅ Privilèges root obtenus
```

**Étape 4 : Persistance**
```
- Cron job installé
- Web shell déployé
- Utilisateur backdoor créé
```

**Étape 5 : Exfiltration**
```
- /etc/shadow extrait
- Clés SSH collectées
- Données transférées vers 10.10.10.5
```

---

## 🔧 Modules Recommandés

### Pour VM Linux :
- **Recon** : `recon-003` (API Endpoint Discovery)
- **Exploit** : `msf-002` (Apache Struts), `msf-003` (Log4j), `brute-001` (SSH)
- **Privilege** : `msf-007` (Dirty COW)
- **Persistence** : `persist-002` (Cron), `persist-003` (Web Shell)

### Pour VM Windows :
- **Exploit** : `msf-001` (Windows SMB RCE)
- **Privilege** : `msf-006` (Windows Privilege Escalation)
- **Lateral** : `lateral-001` (Pass-the-Hash), `post-002` (LSASS Dump)
- **Persistence** : `persist-001` (Registry)

---

## 📝 Notes Importantes

1. **Toujours documenter** vos actions dans la timeline
2. **Tester plusieurs vecteurs** si un exploit échoue
3. **Maintenir la persistance** avec plusieurs méthodes
4. **Nettoyer les traces** après l'attaque (dans un vrai scénario)

---

## 🐛 Dépannage

**Problème : API non accessible**
- Vérifier que l'API est démarrée : `curl http://localhost:8000/healthz`
- Vérifier le port dans `config.ts` (interface web)

**Problème : WebSocket ne se connecte pas**
- Vérifier que l'URL WebSocket est correcte
- Vérifier les logs de l'API pour les erreurs

**Problème : Aucun événement n'apparaît**
- Vérifier que le mode mock est activé ou que l'API génère des événements
- Consulter la console du navigateur pour les erreurs

---

## 📚 Ressources Complémentaires

- `GUIDE_TEST_OFFENSIF.md` : Guide complet des fonctionnalités
- `Documentation/offsec_ui_concept.md` : Concept de l'interface
- `Documentation/helix_desktop_spec.md` : Spécifications du bureau

---

**Bon test ! 🚀**












