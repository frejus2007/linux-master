# 🎯 Exemple Complet d'Attaque avec Helix Nexus

## ⚠️ AVERTISSEMENT LÉGAL

**Ce guide est destiné UNIQUEMENT à des fins éducatives et de test dans des environnements de laboratoire contrôlés avec autorisation écrite explicite.**

---

## 📋 Scénario : Attaque d'une VM Web Vulnérable via Helix Nexus

### Contexte
- **Cible** : `192.168.1.100`
- **IP Attaquant** : `192.168.1.50`
- **Objectif** : Obtenir un shell root via l'interface Helix Nexus
- **Durée estimée** : 2-3 heures

---

## 🔍 PHASE 1 : RECONNAISSANCE (30-45 min)

### Étape 1.1 : Scan de Ports avec Helix Nexus

**Dans Helix Nexus** :

1. **Ouvrir la fenêtre "Recon Scanner"** (icône 🔍 dans le dock)
2. **Entrer la cible** : `192.168.1.100`
3. **Sélectionner le module** : `recon-001` (Quick Port Scan)
4. **Cliquer sur "▶ Lancer"**

**Ce qui se passe** :
- Helix Nexus exécute automatiquement : `wsl nmap -sV -sC -p- 192.168.1.100`
- Les résultats apparaissent dans la **timeline** en temps réel
- Les ports ouverts sont automatiquement détectés et affichés

**Résultat dans Helix** :
```
[10:00:00] 🔍 Recon: Scan de ports lancé sur 192.168.1.100
[10:00:15] ✅ Recon: Ports découverts: 22, 80, 443, 3306
[10:00:20] ✅ Recon: Services identifiés:
  - Port 22: SSH (OpenSSH 7.2p2)
  - Port 80: HTTP (Apache 2.4.18)
  - Port 443: HTTPS (Apache 2.4.18)
  - Port 3306: MySQL (5.7.30)
```

**Action** : Les ports sont automatiquement enregistrés dans la base de données Helix

---

### Étape 1.2 : Scan Complet avec recon-002

**Dans Helix Nexus** :

1. **Toujours dans "Recon Scanner"**
2. **Sélectionner le module** : `recon-002` (Full Port Scan)
3. **Cible** : `192.168.1.100` (déjà remplie)
4. **Cliquer sur "▶ Lancer"**

**Ce qui se passe** :
- Scan complet avec détection de versions et scripts NSE
- Analyse approfondie de tous les services

**Résultat dans Helix** :
```
[10:01:00] 🔍 Recon: Scan complet lancé
[10:02:30] ✅ Recon: Vulnérabilités détectées:
  - Apache 2.4.18: CVE-2017-15710 (moderate)
  - OpenSSH 7.2p2: CVE-2018-15473 (low)
[10:02:45] ✅ Recon: Fichiers découverts:
  - /backup.sql
  - /.env
  - /robots.txt
```

---

### Étape 1.3 : Découverte d'Endpoints avec recon-003

**Dans Helix Nexus** :

1. **Dans "Recon Scanner"**
2. **Sélectionner le module** : `recon-003` (API Endpoint Discovery)
3. **Cible** : `http://192.168.1.100`
4. **Cliquer sur "▶ Lancer"**

**Résultat dans Helix** :
```
[10:03:00] 🔍 Recon: Découverte d'endpoints en cours...
[10:03:15] ✅ Recon: Endpoints découverts:
  - /index.php
  - /login.php
  - /admin.php
  - /api/users.php
  - /backup.sql ⚠️
```

---

## 🚀 PHASE 2 : EXPLOITATION (45-60 min)

### Étape 2.1 : Injection SQL avec custom-001

**Dans Helix Nexus** :

1. **Ouvrir la fenêtre "Exploit Lab"** (icône ⚡ dans le dock)
2. **Filtrer les modules** : Sélectionner "Web" dans le filtre
3. **Sélectionner le module** : `custom-001` (SQL Injection)
4. **Configurer** :
   - **Target** : `http://192.168.1.100/login.php`
   - **Parameter** : `username` (dans les options avancées)
5. **Cliquer sur "▶ Lancer"**

**Ce qui se passe** :
- Helix Nexus exécute automatiquement SQLMap via WSL
- La progression s'affiche en temps réel dans la timeline
- Les résultats sont automatiquement parsés

**Résultat dans Helix** :
```
[10:05:00] 🚀 Exploit: Module custom-001 lancé contre http://192.168.1.100/login.php
[10:05:15] ⏳ Exploit: Injection SQL détectée
[10:05:30] ⏳ Exploit: Extraction de la base de données en cours...
[10:06:00] ✅ Exploit: Base de données 'vulnerableapp' dumpée
[10:06:15] 🔐 Credentials: admin:password récupéré
[10:06:20] 🔐 Credentials: user1:123456 récupéré
[10:06:25] 🔐 Credentials: manager:test récupéré
```

**Action automatique** :
- ✅ Les credentials apparaissent dans la section **"Credentials Recovered"**
- ✅ Une session est automatiquement créée si l'exploit réussit

---

### Étape 2.2 : Brute Force SSH avec brute-001

**Dans Helix Nexus** :

1. **Dans "Exploit Lab"**
2. **Filtrer** : Sélectionner "Bruteforce"
3. **Sélectionner le module** : `brute-001` (SSH Brute Force)
4. **Configurer** :
   - **Target** : `192.168.1.100:22`
   - **Username** : `admin` (dans les options)
   - **Wordlist** : `/usr/share/wordlists/rockyou.txt` (par défaut)
5. **Cliquer sur "▶ Lancer"**

**Ce qui se passe** :
- Helix Nexus exécute Hydra via WSL
- La progression s'affiche avec le nombre de tentatives
- Les credentials trouvés sont automatiquement enregistrés

**Résultat dans Helix** :
```
[10:07:00] 🚀 Exploit: Module brute-001 lancé contre 192.168.1.100:22
[10:07:05] ⏳ Exploit: Tentative 1/14344391...
[10:07:10] ⏳ Exploit: Tentative 500/14344391...
[10:08:30] ✅ Exploit: Credentials trouvés!
[10:08:31] 🔐 Credentials: admin:password123
```

**Action automatique** :
- ✅ Les credentials sont ajoutés à la liste
- ✅ Une session SSH est automatiquement créée

---

### Étape 2.3 : Exploitation Apache Struts avec msf-002

**Dans Helix Nexus** :

1. **Dans "Exploit Lab"**
2. **Filtrer** : Sélectionner "Metasploit"
3. **Sélectionner le module** : `msf-002` (Apache Struts RCE)
4. **Configurer** :
   - **Target** : `192.168.1.100:80`
   - **Payload** : Sélectionner "Reverse TCP Shell" dans la liste déroulante
   - **LHOST** : `192.168.1.50` (votre IP)
   - **LPORT** : `4444`
5. **Cliquer sur "▶ Lancer"**

**Ce qui se passe** :
- Helix Nexus lance Metasploit via WSL
- Un handler est automatiquement configuré
- Si l'exploit réussit, une session Meterpreter est créée

**Résultat dans Helix** :
```
[10:10:00] 🚀 Exploit: Module msf-002 lancé contre 192.168.1.100:80
[10:10:05] ⏳ Exploit: Exploitation en cours...
[10:10:08] ✅ Exploit: Session sess-abc123 établie
[10:10:10] 💻 Session: sess-abc123 créée (www-data@vulnerable-server)
```

**Action automatique** :
- ✅ Une nouvelle session apparaît dans la liste **"Active Sessions"**
- ✅ Vous pouvez cliquer sur la session pour ouvrir la console

---

## 💻 PHASE 3 : GESTION DES SESSIONS

### Étape 3.1 : Utiliser une Session Active

**Dans Helix Nexus** :

1. **Dans "Exploit Lab"**, regarder la section **"Active Sessions"**
2. **Cliquer sur la session** `sess-abc123`
3. **La console interactive s'ouvre**

**Exécuter des commandes** :

1. **Dans la console de la session**, taper :
   ```
   whoami
   ```
2. **Appuyer sur Entrée**
3. **Le résultat s'affiche** :
   ```
   www-data
   ```

**Commandes suivantes** :
```
id
pwd
ls -la
cat /etc/passwd
```

**Toutes les commandes sont exécutées directement dans la session !**

---

### Étape 3.2 : Escalade de Privilèges via Module

**Dans Helix Nexus** :

1. **Toujours dans "Exploit Lab"**
2. **Filtrer** : Sélectionner "Privilege"
3. **Sélectionner le module** : `msf-007` (Linux Dirty COW) ou `privilege-001` (SUID Exploitation)
4. **Configurer** :
   - **Session** : Sélectionner `sess-abc123` dans la liste déroulante
   - **Target** : Laisser vide (utilise la session)
5. **Cliquer sur "▶ Lancer"**

**Résultat dans Helix** :
```
[10:15:00] 🔐 Post: Escalade de privilèges tentée sur sess-abc123
[10:15:05] ⏳ Post: Exploitation en cours...
[10:15:10] ✅ Post: Privilèges root obtenus!
[10:15:12] 💻 Session: sess-abc123 mis à jour (root@vulnerable-server)
```

**Action automatique** :
- ✅ La session est mise à jour avec les nouveaux privilèges
- ✅ Vous pouvez maintenant exécuter des commandes root

---

## 🔐 PHASE 4 : POST-EXPLOITATION

### Étape 4.1 : Dump de Credentials avec post-001

**Dans Helix Nexus** :

1. **Ouvrir la fenêtre "Post-Ops Window"** (icône 🔐 dans le dock)
2. **Sélectionner le module** : `post-001` (Credential Dumping)
3. **Configurer** :
   - **Session** : `sess-abc123`
4. **Cliquer sur "▶ Lancer"**

**Ce qui se passe** :
- Helix Nexus exécute automatiquement les commandes de dump
- Les credentials sont extraits et parsés

**Résultat dans Helix** :
```
[10:20:00] 🔐 Post: Module post-001 lancé sur sess-abc123
[10:20:05] ⏳ Post: Extraction de /etc/shadow...
[10:20:10] ✅ Post: /etc/shadow dumpé
[10:20:15] 🔐 Credentials: 5 utilisateurs extraits
[10:20:20] ⏳ Post: Recherche de clés SSH...
[10:20:25] ✅ Post: Clés SSH trouvées dans /home/admin/.ssh/
```

**Action automatique** :
- ✅ Les credentials apparaissent dans **"Credentials Recovered"**
- ✅ Les clés SSH sont téléchargées automatiquement

---

### Étape 4.2 : Installation de Persistance

**Dans Helix Nexus** :

1. **Dans "Post-Ops Window"**
2. **Filtrer** : Sélectionner "Persistence"
3. **Sélectionner le module** : `persist-002` (Linux Cron Persistence)
4. **Configurer** :
   - **Session** : `sess-abc123`
   - **Intervalle** : `*/5 * * * *` (toutes les 5 minutes)
   - **LHOST** : `192.168.1.50`
   - **LPORT** : `4444`
5. **Cliquer sur "▶ Lancer"**

**Résultat dans Helix** :
```
[10:25:00] 🔒 Post: Module persist-002 lancé
[10:25:05] ⏳ Post: Installation du cron job...
[10:25:10] ✅ Post: Cron job installé avec succès
[10:25:15] ✅ Post: Persistance active - reverse shell toutes les 5 minutes
```

**Modules de persistance disponibles** :
- `persist-001` : Windows Registry Persistence
- `persist-002` : Linux Cron Persistence
- `persist-003` : Web Shell Backdoor
- `persist-004` : Systemd Service

---

### Étape 4.3 : Mouvement Latéral

**Dans Helix Nexus** :

1. **Dans "Post-Ops Window"**
2. **Filtrer** : Sélectionner "Lateral"
3. **Sélectionner le module** : `lateral-003` (SSH Key Reuse)
4. **Configurer** :
   - **Session** : `sess-abc123`
   - **Target** : `192.168.1.101` (autre machine du réseau)
   - **SSH Key** : Sélectionner la clé trouvée précédemment
5. **Cliquer sur "▶ Lancer"**

**Résultat dans Helix** :
```
[10:30:00] 🔄 Post: Module lateral-003 lancé
[10:30:05] ⏳ Post: Tentative de connexion SSH vers 192.168.1.101...
[10:30:08] ✅ Post: Connexion SSH réussie
[10:30:10] 💻 Session: sess-def456 créée (admin@192.168.1.101)
```

---

## 📊 SUIVI DANS HELIX NEXUS

### Timeline des Événements

**Dans Helix Nexus** :

1. **Ouvrir la "Timeline"** (icône 📊 dans le dock)
2. **Filtrer par orbite** :
   - 🔍 **Recon** : Tous les scans
   - 🚀 **Exploit** : Toutes les exploitations
   - 🔐 **Post** : Toutes les opérations post-exploitation

**Exemple de timeline complète** :
```
[10:00:00] 🔍 Recon: Scan de ports lancé sur 192.168.1.100
[10:00:15] ✅ Recon: Ports découverts: 22, 80, 443, 3306
[10:01:00] 🔍 Recon: Scan complet lancé
[10:03:00] 🔍 Recon: Endpoints découverts: /login.php, /admin.php
[10:05:00] 🚀 Exploit: Module custom-001 lancé
[10:06:00] ✅ Exploit: Base de données dumpée
[10:06:15] 🔐 Credentials: admin:password récupéré
[10:07:00] 🚀 Exploit: Module brute-001 lancé
[10:08:30] ✅ Exploit: Credentials trouvés
[10:10:00] 🚀 Exploit: Module msf-002 lancé
[10:10:08] ✅ Exploit: Session sess-abc123 établie
[10:15:00] 🔐 Post: Escalade de privilèges tentée
[10:15:10] ✅ Post: Privilèges root obtenus
[10:20:00] 🔐 Post: Module post-001 lancé
[10:20:25] ✅ Post: Clés SSH trouvées
[10:25:00] 🔒 Post: Module persist-002 lancé
[10:25:10] ✅ Post: Persistance installée
[10:30:00] 🔄 Post: Module lateral-003 lancé
[10:30:10] ✅ Post: Mouvement latéral réussi
```

---

### Dashboard des Statistiques

**Dans Helix Nexus** :

Le **dashboard principal** affiche automatiquement :
- 📊 **Modules lancés** : 8
- ✅ **Exploits réussis** : 5
- 💻 **Sessions actives** : 2
- 🔐 **Credentials récupérés** : 6
- 🔒 **Persistance installée** : 1

---

## 🎯 WORKFLOW COMPLET DANS HELIX NEXUS

### Résumé des Actions dans l'Interface

1. **Reconnaissance** :
   - ✅ Ouvrir "Recon Scanner"
   - ✅ Lancer `recon-001`, `recon-002`, `recon-003`
   - ✅ Observer les résultats dans la timeline

2. **Exploitation** :
   - ✅ Ouvrir "Exploit Lab"
   - ✅ Lancer `custom-001` (SQL Injection)
   - ✅ Lancer `brute-001` (SSH Brute Force)
   - ✅ Lancer `msf-002` (Apache Struts)
   - ✅ Observer les sessions créées

3. **Gestion des Sessions** :
   - ✅ Cliquer sur une session active
   - ✅ Exécuter des commandes dans la console
   - ✅ Observer les résultats en temps réel

4. **Post-Exploitation** :
   - ✅ Ouvrir "Post-Ops Window"
   - ✅ Lancer `post-001` (Credential Dumping)
   - ✅ Lancer `persist-002` (Persistence)
   - ✅ Lancer `lateral-003` (Lateral Movement)

5. **Suivi** :
   - ✅ Consulter la timeline
   - ✅ Vérifier les credentials récupérés
   - ✅ Surveiller les sessions actives

---

## 💡 CONSEILS POUR UTILISER HELIX NEXUS

### 1. Organisation des Modules

- **Utilisez les filtres** : "Metasploit", "Web", "Bruteforce", etc.
- **Recherchez par nom** : Tapez dans la barre de recherche
- **Consultez les détails** : Cliquez sur un module pour voir sa description

### 2. Gestion des Sessions

- **Nommez vos sessions** : Utilisez des noms descriptifs
- **Organisez-les** : Fermez les sessions inutiles
- **Surveillez-les** : Vérifiez régulièrement leur statut

### 3. Utilisation de la Timeline

- **Filtrez par type** : Recon, Exploit, Post
- **Recherchez** : Utilisez la barre de recherche
- **Exportez** : Sauvegardez la timeline pour documentation

### 4. Configuration des Modules

- **Lisez les descriptions** : Chaque module a des paramètres spécifiques
- **Testez d'abord** : Lancez sur une cible de test
- **Documentez** : Notez les configurations qui fonctionnent

---

## 🔧 MODULES DISPONIBLES DANS HELIX NEXUS

### Reconnaissance
- `recon-001` : Quick Port Scan (Nmap)
- `recon-002` : Full Port Scan (Nmap complet)
- `recon-003` : API Endpoint Discovery

### Exploitation Web
- `custom-001` : SQL Injection (SQLMap)
- `msf-002` : Apache Struts RCE
- `msf-003` : Log4j RCE

### Brute Force
- `brute-001` : SSH Brute Force (Hydra)
- `brute-002` : HTTP Form Brute Force (Hydra)

### Post-Exploitation
- `post-001` : Credential Dumping
- `post-002` : LSASS Dump (Windows)
- `post-003` : Hash Extraction

### Persistence
- `persist-001` : Windows Registry
- `persist-002` : Linux Cron
- `persist-003` : Web Shell
- `persist-004` : Systemd Service

### Lateral Movement
- `lateral-001` : Pass-the-Hash
- `lateral-002` : RDP Session
- `lateral-003` : SSH Key Reuse

---

## ⚠️ RAPPEL IMPORTANT

**Cet exemple utilise l'interface graphique Helix Nexus.**

- ✅ Toutes les commandes sont exécutées automatiquement via l'interface
- ✅ Les résultats sont parsés et affichés dans la timeline
- ✅ Les sessions sont gérées automatiquement
- ✅ Les credentials sont stockés dans la base de données Helix

**Vous n'avez pas besoin de taper de commandes manuellement !**

---

## 🎯 PROCHAINES ÉTAPES

1. **Ouvrez Helix Nexus** : `http://localhost:4173`
2. **Connectez-vous** : Code `1337`
3. **Suivez cet exemple** : Module par module
4. **Observez les résultats** : Dans la timeline et les sessions
5. **Documentez** : Utilisez la fonction d'export

**Bon test avec Helix Nexus ! 🚀**






