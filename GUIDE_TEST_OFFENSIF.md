# Guide de Test des Fonctions Offensives

## ⚠️ Avertissement Important
**Ces fonctionnalités sont conçues UNIQUEMENT pour :**
- Environnements de laboratoire contrôlés
- Tests d'intrusion autorisés
- Formation et éducation en cybersécurité
- Démonstrations dans un contexte légal

**NE PAS utiliser sur des systèmes sans autorisation explicite.**

---

## 🚀 Démarrage Rapide

### 1. Accéder à l'Exploit Lab
1. Ouvrez l'application
2. Cliquez sur l'icône **"Exploit Lab"** dans le dock
3. La fenêtre "Exploit Lab" s'ouvre avec tous les modules disponibles

### 2. Test Automatique (Recommandé pour débuter)
1. Dans la section "Modules d'exploitation"
2. Cliquez sur le bouton **"🧪 Suite de tests"**
3. Cela lance automatiquement :
   - Un exploit de test
   - Une campagne de phishing
   - Une attaque brute force

---

## 📋 Tests Manuels Détaillés

### Test 1 : Exploit Simple

**Étapes :**
1. **Sélectionner un module** dans la liste (ex: "Windows SMB RCE")
2. **Entrer une cible** dans le champ "Cible" :
   - Exemple : `10.10.10.100`
   - Ou : `lab.example.com`
3. **Cliquer sur "▶ Lancer"**
4. **Observer** :
   - Le statut change à "⏳ En cours..."
   - Les événements apparaissent dans la timeline
   - Si réussi : une session active est créée

**Résultat attendu :**
- Module passe à "✓ Réussi"
- Une nouvelle session apparaît dans "Sessions actives"
- Notification de succès

---

### Test 2 : Campagne de Phishing

**Étapes :**
1. **Créer une campagne** :
   - Cliquez sur **"+ Nouvelle Campagne"** dans la section "Campagnes de Phishing"
   - Ou utilisez un module de type "phishing" et cliquez "Lancer"
2. **Observer la progression** :
   - Status : `draft` → `sent` → `opened` → `clicked` → `compromised`
3. **Vérifier les résultats** dans la timeline

**Résultat attendu :**
- Campagne créée avec un ID unique
- Progression automatique simulée
- Si compromis : credentials affichés

---

### Test 3 : Attaque Brute Force

**Étapes :**
1. **Entrer une cible** dans le champ (ex: `10.10.10.100:22` pour SSH)
2. **Créer une attaque** :
   - Cliquez sur **"+ Nouvelle Attaque"** dans la section "Attaques Brute Force"
   - Ou utilisez un module de type "bruteforce"
3. **Observer la progression** :
   - Tentatives augmentent progressivement
   - Barre de progression visible
   - Si succès : credentials affichés

**Résultat attendu :**
- Attaque démarre avec statut "⏳ En cours"
- Tentatives comptées en temps réel
- Si réussi : `admin:password123` (simulation)

---

### Test 4 : Gestion de Sessions

**Étapes :**
1. **Lancer un exploit réussi** (voir Test 1)
2. **Sélectionner la session** dans "Sessions actives"
3. **Exécuter des commandes** :
   - Entrer une commande dans le champ (ex: `whoami`, `ls -la`)
   - Cliquer "Exécuter" ou appuyer sur Entrée
4. **Observer la sortie** dans la console de session
5. **Fermer la session** avec le bouton "Fermer"

**Commandes de test suggérées :**
- `whoami` - Affiche l'utilisateur actuel
- `pwd` - Affiche le répertoire courant
- `ls -la` - Liste les fichiers
- `id` - Affiche les permissions

---

## 🎯 Types de Modules Disponibles

### Modules Metasploit
- **Windows SMB RCE** (CVE-2017-0144)
- **Apache Struts RCE** (CVE-2017-5638)
- **Log4j RCE** (CVE-2021-44228)

### Modules Web
- **PHP Deserialization RCE**
- **SQL Injection**
- **XSS Stored**

### Modules Réseau
- **SSH Brute Force**
- **FTP Anonymous Access**
- **RDP Exploit**

### Modules Phishing
- **Office 365 Login**
- **Gmail Phishing**
- **LinkedIn Phishing**

### Modules Brute Force
- **SSH Brute Force**
- **HTTP Basic Auth**
- **MySQL Brute Force**

---

## 📊 Comprendre les Statistiques

En haut de la fenêtre, vous voyez :
- **Modules** : Nombre total de modules disponibles
- **Sessions actives** : Nombre de shells/backdoors actifs
- **Exploits réussis** : Nombre d'exploits ayant réussi
- **En cours** : Nombre d'exploits en cours d'exécution

---

## 🔍 Filtrer les Modules

Utilisez le menu déroulant pour filtrer par type :
- **Tous les types** : Affiche tous les modules
- **Metasploit** : Modules Metasploit uniquement
- **Web** : Exploits web uniquement
- **Network** : Exploits réseau uniquement
- **Phishing** : Modules de phishing
- **Bruteforce** : Attaques brute force

---

## 📝 Timeline des Événements

La section "Timeline d'exploits" affiche :
- Tous les événements chronologiques
- Niveau de sévérité (info, success, warning, error)
- Horodatage de chaque événement
- Message détaillé

**Bouton "Effacer"** : Nettoie la timeline

---

## 🎨 Codes Couleur

- **Violet** : Modules disponibles / actifs
- **Vert** : Succès / sessions actives
- **Orange** : En cours d'exécution
- **Rouge** : Échec / erreur

---

## 💡 Conseils de Test

1. **Commencez simple** : Utilisez d'abord "Suite de tests" pour voir comment tout fonctionne
2. **Testez un module à la fois** : Pour mieux comprendre chaque type
3. **Observez la timeline** : Elle montre tous les événements importants
4. **Vérifiez les sessions** : Après un exploit réussi, explorez la session
5. **Testez différents types** : Web, réseau, phishing, etc.

---

## 🐛 Dépannage

**Problème : Module reste "En cours..."**
- Solution : Attendez quelques secondes, c'est normal pour la simulation

**Problème : Pas de session créée**
- Solution : Vérifiez que l'exploit a réussi (statut "✓ Réussi")

**Problème : Timeline vide**
- Solution : Lancez un exploit pour générer des événements

---

## 📚 Ressources

Pour en savoir plus sur les techniques offensives :
- Documentation Metasploit
- OWASP Top 10
- CVE Database
- Penetration Testing Guides

---

**Bon test ! 🚀**

