# Guide de Récupération d'Identifiants avec Helix Nexus

## ⚠️ AVERTISSEMENT CRITIQUE

**CE GUIDE EST DESTINÉ UNIQUEMENT À :**
- ✅ Environnements de laboratoire contrôlés
- ✅ Tests d'intrusion autorisés par écrit
- ✅ Formation et éducation en cybersécurité
- ✅ Exercices de red team avec autorisation explicite

**INTERDICTIONS STRICTES :**
- ❌ Utilisation sur des systèmes sans autorisation = ILLÉGAL
- ❌ Accès non autorisé à des systèmes = CRIME
- ❌ Vol d'identifiants = PUNISSABLE PAR LA LOI

**Vous êtes seul responsable de l'utilisation de ces techniques.**

---

## 📋 Méthodes Disponibles dans Helix Nexus

Helix Nexus propose plusieurs méthodes pour récupérer des identifiants dans un contexte de test autorisé :

1. **Phishing / Credential Harvesting** (5 modules)
2. **Brute Force** (6 modules)
3. **Credential Dumping** (Post-exploitation)
4. **Credential Stuffing** (Réutilisation de credentials)

---

## 🎣 Méthode 1 : Phishing / Credential Harvesting

### Modules Disponibles

| ID | Nom | Taux Succès | Description |
|---|---|---|---|
| `phish-001` | Email Phishing Template | 42% | Template d'email personnalisable |
| `phish-002` | Credential Harvesting Page | 58% | Page web de récolte de credentials |
| `phish-003` | Social Engineering Toolkit | 48% | SET pour campagnes avancées |
| `phish-004` | Spear Phishing Advanced | 72% | Phishing ciblé avec OSINT |
| `phish-005` | Multi-vector Phishing | 65% | Email + SMS + Réseaux sociaux |

### Utilisation dans Helix Nexus

#### Étape 1 : Ouvrir Exploit Lab
1. Lancer Helix Nexus
2. Cliquer sur l'icône **"Exploit Lab"** dans le dock
3. Filtrer par type : **"Phishing"**

#### Étape 2 : Créer une Campagne de Phishing

**Option A : Via un Module**
1. Sélectionner un module (ex: `phish-002` - Credential Harvesting Page)
2. Entrer la cible : `target@example.com` ou `10.10.10.100`
3. Cliquer sur **"▶ Lancer"**

**Option B : Créer Manuellement**
1. Dans la section "Campagnes de Phishing"
2. Cliquer sur **"+ Nouvelle Campagne"**
3. La campagne est créée avec un statut `draft`

#### Étape 3 : Observer la Progression

La campagne passe par plusieurs étapes :
- `draft` → Campagne créée
- `sent` → Email/page envoyée
- `opened` → Cible a ouvert l'email/page
- `clicked` → Cible a cliqué sur le lien
- `compromised` → ✅ Credentials récupérés

#### Étape 4 : Récupérer les Credentials

Une fois le statut `compromised`, les credentials apparaissent :
- Dans la notification de succès
- Dans la timeline d'événements
- Dans la section "Campagnes de Phishing"

**Exemple de message** :
```
✅ Phishing campaign successful! Credentials harvested from target@example.com
Credentials: username:password123
```

### Exemple de Workflow Complet

```
1. Ouvrir Exploit Lab
2. Filtrer: "Phishing"
3. Sélectionner: "phish-002" (Credential Harvesting Page)
4. Cible: "victim@target.com"
5. Lancer → Observer la progression
6. Attendre le statut "compromised"
7. Récupérer les credentials affichés
```

---

## 🔓 Méthode 2 : Brute Force

### Modules Disponibles

| ID | Nom | Taux Succès | Cible |
|---|---|---|---|
| `brute-001` | SSH Brute Force | 68% | SSH Services |
| `brute-002` | HTTP Form Brute Force | 75% | Web Applications |
| `brute-003` | Credential Stuffing | 52% | Multi-service |
| `brute-004` | Distributed Brute Force | 82% | Any Service |
| `brute-005` | Password Spray Attack | 78% | Active Directory |

### Utilisation dans Helix Nexus

#### Étape 1 : Sélectionner un Module
1. Ouvrir **"Exploit Lab"**
2. Filtrer par type : **"Bruteforce"**
3. Sélectionner un module (ex: `brute-001` pour SSH)

#### Étape 2 : Configurer l'Attaque
1. **Cible** : Entrer l'adresse IP/URL
   - SSH : `10.10.10.100:22` ou `10.10.10.100`
   - HTTP : `http://10.10.10.100/login.php`
   - Active Directory : `domain.local`

2. **Wordlist** : Par défaut `rockyou.txt` (simulé)

#### Étape 3 : Lancer l'Attaque
1. Cliquer sur **"▶ Lancer"**
2. Observer la progression :
   - Statut : `running`
   - Tentatives : Augmente progressivement
   - Barre de progression visible

#### Étape 4 : Récupérer les Credentials

Si l'attaque réussit :
```
✅ Brute force successful! Credentials found: admin:password123
```

Les credentials apparaissent dans :
- La notification de succès
- La section "Attaques Brute Force"
- La timeline d'événements

### Exemple : Attaque SSH

```
1. Module: brute-001 (SSH Brute Force)
2. Cible: 10.10.10.100:22
3. Lancer → Observer les tentatives
4. Succès → Credentials: root:toor
```

### Exemple : Attaque HTTP Form

```
1. Module: brute-002 (HTTP Form Brute Force)
2. Cible: http://10.10.10.100/login.php
3. Lancer → Observer les tentatives
4. Succès → Credentials: admin:password123
```

---

## 🔐 Méthode 3 : Credential Dumping (Post-Exploitation)

### Modules Disponibles

| ID | Nom | Taux Succès | Cible |
|---|---|---|---|
| `post-001` | Credential Dumping | 95% | Windows/Linux Systems |
| `post-002` | LSASS Memory Dump | 97% | Windows Domain |
| `post-005` | Mimikatz Deployment | 96% | Windows Systems |

### Prérequis

**Vous devez d'abord avoir une session active** :
1. Exploiter une vulnérabilité (ex: `msf-001` pour Windows SMB)
2. Obtenir un shell/session
3. Utiliser ensuite les modules de credential dumping

### Utilisation

#### Étape 1 : Obtenir une Session
1. Lancer un exploit (ex: `msf-001` Windows SMB RCE)
2. Attendre qu'une session soit créée
3. Ouvrir la session dans "Sessions actives"

#### Étape 2 : Exécuter Credential Dumping
1. Ouvrir **"Post-Ops Window"**
2. Dans la section "Collecte de Preuves"
3. Cliquer sur **"🔑 Credentials"**
4. Ou utiliser le module `post-001` directement

#### Étape 3 : Récupérer les Hashes/Credentials

Les credentials extraits apparaissent dans :
- La console de session
- La section "Preuves collectées"
- Les fichiers exportés

**Exemples de données récupérées** :
- Hashes NTLM (Windows)
- Hashes /etc/shadow (Linux)
- Tokens Kerberos
- Credentials en mémoire

---

## 🔄 Méthode 4 : Credential Stuffing

### Module Disponible

| ID | Nom | Taux Succès | Description |
|---|---|---|---|
| `brute-003` | Credential Stuffing | 52% | Test de credentials réutilisés |

### Concept

Tester des credentials déjà compromis sur d'autres services pour voir s'ils sont réutilisés.

### Utilisation

1. **Avoir des credentials** (depuis une autre attaque)
2. Sélectionner le module `brute-003`
3. Entrer la cible et les credentials à tester
4. Lancer l'attaque

---

## 📊 Suivi des Credentials Récupérés

### Dans l'Interface Helix Nexus

#### 1. Timeline d'Événements
Tous les événements de récupération de credentials apparaissent dans la timeline :
```
✅ Phishing campaign successful! Credentials harvested from target@example.com
✅ Brute force successful! Credentials found: admin:password123
✅ Credential dump completed: 15 hashes extracted
```

#### 2. Section Campagnes de Phishing
- Liste de toutes les campagnes
- Statut de chaque campagne
- Credentials récupérés (si `compromised`)

#### 3. Section Attaques Brute Force
- Liste de toutes les attaques
- Nombre de tentatives
- Credentials trouvés (si succès)

#### 4. Post-Ops Window
- Preuves collectées
- Fichiers de credentials
- Export des données

---

## 🎯 Scénarios d'Utilisation

### Scénario 1 : Phishing Email

**Objectif** : Récupérer les credentials d'un utilisateur cible

**Étapes** :
1. Module : `phish-001` (Email Phishing Template)
2. Cible : `victim@target.com`
3. Lancer la campagne
4. Observer : `sent` → `opened` → `clicked` → `compromised`
5. Récupérer : `username:password123`

### Scénario 2 : Brute Force SSH

**Objectif** : Trouver les credentials SSH d'un serveur

**Étapes** :
1. Module : `brute-001` (SSH Brute Force)
2. Cible : `10.10.10.100:22`
3. Lancer l'attaque
4. Observer les tentatives (300-1000 selon le module)
5. Succès : `root:toor` ou `admin:password123`

### Scénario 3 : Credential Harvesting Web

**Objectif** : Récupérer les credentials via une page web

**Étapes** :
1. Module : `phish-002` (Credential Harvesting Page)
2. Cible : `http://10.10.10.100/login`
3. Lancer la campagne
4. Attendre que la cible entre ses credentials
5. Récupérer : Credentials affichés dans l'interface

### Scénario 4 : Post-Exploitation (Windows)

**Objectif** : Extraire les credentials après avoir compromis un système

**Étapes** :
1. Exploiter : `msf-001` (Windows SMB RCE) → Session obtenue
2. Post-Exploitation : `post-002` (LSASS Memory Dump)
3. Résultat : Hashes NTLM de tous les utilisateurs
4. Utiliser : Pass-the-Hash pour mouvement latéral

---

## 🔧 Configuration Avancée

### Améliorer les Taux de Succès

#### Pour le Phishing :
- Utiliser `phish-004` (Spear Phishing) : 72% de succès
- Personnaliser les emails avec OSINT
- Utiliser des domaines de confiance

#### Pour le Brute Force :
- Utiliser `brute-004` (Distributed) : 82% de succès
- Utiliser des wordlists personnalisées
- Ajuster la vitesse d'attaque

### Automatisation via API

```python
import requests

# Créer une campagne de phishing
response = requests.post(
    "http://localhost:8000/events",
    json={
        "orbit": "exploit",
        "kind": "phishing",
        "payload": {
            "module": "phish-002",
            "target": "victim@target.com",
            "status": "sent"
        }
    }
)

# Lancer une attaque brute force
response = requests.post(
    "http://localhost:8000/events",
    json={
        "orbit": "exploit",
        "kind": "bruteforce",
        "payload": {
            "module": "brute-001",
            "target": "10.10.10.100:22",
            "status": "running"
        }
    }
)
```

---

## 📝 Export des Credentials

### Formats Disponibles

Les credentials récupérés peuvent être exportés dans :
- **Fichiers texte** : `credentials.txt`
- **Format CSV** : Pour analyse
- **Format JSON** : Pour intégration avec d'autres outils
- **Base de données** : Stockage structuré

### Localisation

Dans Helix Nexus :
- **Post-Ops Window** → Section "Preuves collectées"
- **File Manager** → Dossier `credentials/`
- **Export** → Bouton "Exporter" dans chaque section

---

## ⚠️ Bonnes Pratiques Légales et Éthiques

### ✅ À FAIRE

1. **Obtenir une autorisation écrite** avant toute action
2. **Documenter toutes les actions** dans la timeline
3. **Rester dans le périmètre autorisé**
4. **Respecter les règles d'engagement (ROE)**
5. **Signaler immédiatement** tout accès non autorisé

### ❌ À NE PAS FAIRE

1. **Utiliser sur des systèmes sans autorisation**
2. **Partager les credentials récupérés**
3. **Utiliser les credentials pour accès non autorisé**
4. **Ignorer les limites du périmètre de test**
5. **Supprimer les preuves d'activité**

---

## 🐛 Dépannage

### Problème : Campagne de phishing ne progresse pas

**Solutions** :
- Vérifier que le module est bien lancé
- Attendre quelques secondes (simulation)
- Vérifier les logs dans la timeline

### Problème : Brute force échoue toujours

**Solutions** :
- Vérifier que la cible est accessible
- Essayer un autre module (taux de succès différent)
- Vérifier les credentials dans les logs

### Problème : Credentials non affichés

**Solutions** :
- Vérifier le statut de la campagne/attaque
- Consulter la timeline d'événements
- Vérifier la section Post-Ops pour les preuves

---

## 📚 Ressources Complémentaires

- `GUIDE_TEST_OFFENSIF.md` : Guide général des tests
- `EXEMPLE_ATTAQUE_VM.md` : Exemple de scénario complet
- `MODULES_HELIX_NEXUS.md` : Liste complète des modules

---

## ⚖️ Avertissement Final

**L'utilisation non autorisée de ces techniques est ILLÉGALE et peut entraîner :**
- Des poursuites pénales
- Des amendes importantes
- Une peine de prison
- Des dommages à votre réputation professionnelle

**Utilisez uniquement dans des environnements de test autorisés avec une autorisation écrite explicite.**

---

**Dernière mise à jour** : Basé sur la version actuelle de Helix Nexus












