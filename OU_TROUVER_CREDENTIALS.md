# Où Retrouver les Credentials dans Helix Nexus

Ce guide vous montre **exactement où** trouver les credentials récupérés dans l'interface Helix Nexus.

---

## 📍 Emplacements des Credentials

### 1. 🎯 **Exploit Lab** (Principal)

**Chemin** : Ouvrir "Exploit Lab" depuis le dock → Scroll vers le bas

#### A. Section "Attaques Brute Force"

**Où** : Dans la fenêtre "Exploit Lab", section "🔓 Attaques Brute Force"

**Quand** : Après une attaque brute force réussie

**Affichage** :
```
🔓 Attaques Brute Force (1)
└── [Carte d'attaque]
    ├── Target: 10.10.10.100
    ├── Service: SSH
    ├── Tentatives: 342
    └── ✅ Credentials trouvés:
        admin:password123  ← ICI
```

**Détails** :
- Les credentials apparaissent dans une boîte verte avec le label "✅ Credentials trouvés:"
- Format : `username:password`
- Visible uniquement si l'attaque a réussi (statut "✅ Réussi")

#### B. Section "Campagnes de Phishing"

**Où** : Dans la fenêtre "Exploit Lab", section "📧 Campagnes de Phishing"

**Quand** : Après une campagne de phishing réussie (statut "compromised")

**Affichage** :
- Les credentials apparaissent dans la **Timeline d'exploits** (voir ci-dessous)
- Message : `✅ Phishing campaign successful! Credentials harvested from target@example.com`

---

### 2. 📊 **Timeline d'Exploits**

**Où** : Dans "Exploit Lab" → Section "📊 Timeline d'exploits" (tout en bas)

**Quand** : Immédiatement après récupération de credentials

**Affichage** :
```
📊 Timeline d'exploits
├── ✅ Brute force successful! Credentials found: admin:password123
├── ✅ Phishing campaign successful! Credentials harvested from target@example.com
└── ✅ Credential dump completed: 15 hashes extracted
```

**Détails** :
- Chaque événement de récupération de credentials apparaît ici
- Cliquez sur un événement pour voir les détails
- Format : `username:password` directement dans le message

---

### 3. 🔔 **Notifications** (Pop-up)

**Où** : Coin supérieur droit de l'écran

**Quand** : Immédiatement après récupération réussie

**Affichage** :
```
🔔 Notification
└── Phishing réussi
    └── Credentials récupérés de target@example.com
```

**Détails** :
- Notification verte pour succès
- Cliquez pour voir plus de détails
- Disparaît automatiquement après quelques secondes

---

### 4. 🔐 **Post-Ops Window**

**Où** : Ouvrir "Post-Ops" depuis le dock

**Quand** : Après credential dumping (post-exploitation)

**Affichage** :
```
Post-Ops Window
└── Preuves collectées
    ├── 🔑 Credentials
    │   ├── credentials_dump.txt
    │   └── [Fichier avec les hashes/credentials]
    └── Export → Télécharger
```

**Détails** :
- Section "Preuves collectées"
- Type : "🔑 Credentials"
- Fichiers exportables en format texte

---

### 5. 📁 **File Manager**

**Où** : Ouvrir "File Manager" depuis le dock

**Quand** : Si les credentials ont été exportés

**Affichage** :
```
File Manager
└── credentials/
    ├── credentials.txt
    ├── credentials_dump.txt
    └── [Autres fichiers de credentials]
```

**Détails** :
- Dossier `credentials/` ou `loot/`
- Fichiers texte lisibles
- Double-clic pour ouvrir

---

## 🎯 Guide Visuel par Méthode

### Méthode 1 : Brute Force

**Étapes pour retrouver** :
1. Ouvrir **"Exploit Lab"**
2. Scroll vers le bas jusqu'à **"🔓 Attaques Brute Force"**
3. Chercher la carte avec statut **"✅ Réussi"**
4. Les credentials sont affichés dans une boîte verte :
   ```
   ✅ Credentials trouvés:
   admin:password123
   ```

**Aussi visible dans** :
- Timeline d'exploits (message de succès)
- Notifications (pop-up)

---

### Méthode 2 : Phishing

**Étapes pour retrouver** :
1. Ouvrir **"Exploit Lab"**
2. Scroll vers le bas jusqu'à **"📧 Campagnes de Phishing"**
3. Chercher la campagne avec statut **"✅ Compromis"**
4. Les credentials apparaissent dans la **Timeline d'exploits** :
   ```
   ✅ Phishing campaign successful! 
   Credentials harvested from target@example.com
   ```

**Aussi visible dans** :
- Timeline d'exploits (message détaillé)
- Notifications (pop-up)

---

### Méthode 3 : Credential Dumping

**Étapes pour retrouver** :
1. Ouvrir **"Post-Ops"** depuis le dock
2. Section **"Preuves collectées"**
3. Chercher le type **"🔑 Credentials"**
4. Cliquer pour voir les fichiers :
   ```
   🔑 Credentials
   ├── credentials_dump.txt
   └── [Contenu : hashes, passwords, etc.]
   ```

**Aussi visible dans** :
- File Manager (fichiers exportés)
- Timeline d'exploits (message de succès)

---

## 🔍 Recherche Rapide

### Utiliser la Recherche Globale

**Raccourci** : `Ctrl+K` ou `Ctrl+P`

**Rechercher** :
- "credentials"
- "password"
- "admin"
- Nom de la cible

**Résultat** : Tous les événements et fichiers contenant ces mots

---

## 📋 Format des Credentials

### Format Standard
```
username:password
```

### Exemples
```
admin:password123
root:toor
administrator:admin
user:123456
```

### Format pour Hashes (Post-Exploitation)
```
NTLM Hash: aad3b435b51404eeaad3b435b51404ee
/etc/shadow: $6$rounds=656000$...
```

---

## 💾 Export des Credentials

### Méthode 1 : Depuis Post-Ops

1. Ouvrir **"Post-Ops"**
2. Section **"Preuves collectées"**
3. Sélectionner **"🔑 Credentials"**
4. Cliquer sur **"Export"**
5. Télécharger le fichier

### Méthode 2 : Depuis File Manager

1. Ouvrir **"File Manager"**
2. Aller dans le dossier `credentials/`
3. Double-cliquer sur le fichier
4. Copier le contenu

### Méthode 3 : Depuis Timeline

1. Ouvrir **"Exploit Lab"**
2. Section **"Timeline d'exploits"**
3. Cliquer sur l'événement avec les credentials
4. Copier le texte affiché

---

## 🎨 Indicateurs Visuels

### Couleurs et Statuts

| Statut | Couleur | Signification |
|--------|---------|---------------|
| ✅ Réussi | Vert | Credentials récupérés |
| ⏳ En cours | Orange | Attaque en cours |
| ✗ Échoué | Rouge | Aucun credential trouvé |
| ✅ Compromis | Vert | Phishing réussi |

### Icônes

- 🔓 = Brute Force
- 📧 = Phishing
- 🔑 = Credentials
- ✅ = Succès
- ⏳ = En cours

---

## 🚨 Si vous ne voyez pas les Credentials

### Vérifications

1. **L'attaque a-t-elle réussi ?**
   - Vérifier le statut : doit être "✅ Réussi" ou "✅ Compromis"
   - Si "✗ Échoué", aucun credential n'a été trouvé

2. **Scroller vers le bas**
   - Les sections sont en bas de la fenêtre "Exploit Lab"
   - Utiliser la molette ou la barre de défilement

3. **Vérifier la Timeline**
   - Tous les événements apparaissent dans la timeline
   - Chercher les messages avec "✅" et "Credentials"

4. **Vérifier les Notifications**
   - Regarder le coin supérieur droit
   - Cliquer sur l'icône de notifications si nécessaire

5. **Rafraîchir la page**
   - Parfois les données ne se chargent pas immédiatement
   - Appuyer sur F5 pour rafraîchir

---

## 📝 Exemple Complet

### Scénario : Brute Force SSH Réussi

**Étapes** :
1. Lancer une attaque brute force sur `10.10.10.100:22`
2. Attendre que l'attaque se termine
3. **Où trouver les credentials** :

**Emplacement 1** : Exploit Lab → Attaques Brute Force
```
🔓 Attaques Brute Force (1)
└── [Carte]
    ✅ Credentials trouvés:
    admin:password123  ← ICI
```

**Emplacement 2** : Timeline
```
✅ Brute force successful! 
Credentials found: admin:password123
```

**Emplacement 3** : Notification
```
🔔 Credentials trouvés pour 10.10.10.100
```

---

## 🎯 Récapitulatif Rapide

| Méthode | Emplacement Principal | Format Affiché |
|---------|----------------------|----------------|
| **Brute Force** | Exploit Lab → Attaques Brute Force | `username:password` |
| **Phishing** | Timeline d'exploits | Message de succès |
| **Credential Dump** | Post-Ops → Preuves | Fichiers texte |
| **Tous** | Timeline d'exploits | Messages d'événements |

---

## 💡 Astuce

**Utilisez la recherche globale** (`Ctrl+K`) pour trouver rapidement tous les credentials dans l'application !

---

**Dernière mise à jour** : Basé sur la version actuelle de Helix Nexus











