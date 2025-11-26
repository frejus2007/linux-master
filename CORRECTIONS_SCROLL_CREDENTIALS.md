# Corrections : Scroll et Credentials

## ✅ Problèmes Corrigés

### 1. 🔄 Problème de Scroll dans les Fenêtres

**Problème** : Impossible de défiler vers le bas pour voir toutes les options d'une fenêtre

**Corrections apportées** :

#### A. Fenêtre ExploitWindow
- ✅ Supprimé la limite de hauteur fixe sur `.phishing-campaigns` et `.bruteforce-attacks`
- ✅ Ajouté un scroll sur les listes de campagnes/attaques (max-height: 500px)
- ✅ Augmenté la hauteur de la timeline (250px → 400px)
- ✅ Amélioré le CSS de `.exploit-window` pour permettre le scroll complet

#### B. Fenêtre Générale
- ✅ Vérifié que `.window-content` a les bonnes propriétés de scroll
- ✅ Ajouté `min-height: 0` pour permettre le scroll dans flexbox

**Résultat** : Vous pouvez maintenant scroller dans toutes les fenêtres pour voir toutes les sections.

---

### 2. 🔐 Credentials Incorrects

**Problème** : Les identifiants générés étaient toujours les mêmes (4 options seulement)

**Corrections apportées** :

#### A. Génération de Credentials Variés

**Avant** : Seulement 4 combinaisons fixes
```javascript
const credentials = [
  { username: "admin", password: "password123" },
  { username: "root", password: "toor" },
  { username: "administrator", password: "admin" },
  { username: "user", password: "123456" },
];
```

**Après** : 15 usernames × 30 passwords = 450 combinaisons possibles

**Usernames disponibles** :
- admin, root, administrator, user, test, guest, service
- www-data, apache, nginx, mysql, postgres, oracle, backup, support

**Passwords disponibles** :
- password123, password, 123456, admin, root, toor, pass, welcome
- Password1, Admin123, root123, default, changeme, secret, qwerty
- letmein, monkey, dragon, master, sunshine, princess, football
- shadow, superman, qazwsx, michael, jordan, trustno1, jennifer
- Et plus...

**Résultat** : Les credentials générés sont maintenant beaucoup plus variés et réalistes.

---

## 📋 Fichiers Modifiés

1. **`ui/web/src/components/windows/ExploitWindow.tsx`**
   - Amélioration de la génération de credentials (2 endroits)
   - Plus de variété dans les usernames et passwords

2. **`ui/web/src/styles/global.css`**
   - Correction du scroll pour `.phishing-campaigns` et `.bruteforce-attacks`
   - Amélioration de `.exploit-timeline` (hauteur augmentée)
   - Ajout de scroll sur `.campaigns-list` et `.attacks-list`
   - Amélioration de `.exploit-window` pour le scroll complet

---

## 🎯 Comment Utiliser

### Pour Voir Toutes les Sections

1. **Ouvrir "Exploit Lab"** depuis le dock
2. **Scroller vers le bas** avec la molette de la souris ou la barre de défilement
3. Vous verrez maintenant :
   - Section "Modules d'exploitation" (en haut)
   - Section "Campagnes de Phishing" (au milieu)
   - Section "Attaques Brute Force" (au milieu)
   - Section "Timeline d'exploits" (en bas)

### Pour Voir les Credentials Variés

1. **Lancer une attaque brute force** ou une campagne de phishing
2. **Attendre le succès**
3. Les credentials affichés seront maintenant **variés** et **différents** à chaque fois

---

## 🔍 Vérifications

### Test du Scroll

1. Ouvrir "Exploit Lab"
2. Scroller vers le bas
3. ✅ Vous devriez voir toutes les sections
4. ✅ Les listes de campagnes/attaques ont leur propre scroll si nécessaire

### Test des Credentials

1. Lancer plusieurs attaques brute force
2. Observer les credentials récupérés
3. ✅ Ils devraient être différents à chaque fois
4. ✅ Plus de variété dans les usernames et passwords

---

## 🐛 Si les Problèmes Persistent

### Scroll ne fonctionne toujours pas

1. **Rafraîchir la page** (Ctrl+F5 pour vider le cache)
2. **Vérifier la console** (F12) pour les erreurs
3. **Redémarrer le serveur** :
   ```bash
   # Arrêter (Ctrl+C)
   npm run dev
   ```

### Credentials toujours identiques

1. **Vérifier que les modifications sont bien appliquées**
2. **Rafraîchir la page** (Ctrl+F5)
3. **Lancer plusieurs attaques** pour voir la variété

---

## 📝 Notes Techniques

### Changements CSS

- `.phishing-campaigns` et `.bruteforce-attacks` : `max-height: none`, `overflow-y: visible`
- `.campaigns-list` et `.attacks-list` : `max-height: 500px`, `overflow-y: auto`
- `.exploit-timeline` : `max-height: 400px` (au lieu de 250px)
- `.exploit-window` : Amélioration du scroll avec `min-height: 100%`

### Changements JavaScript

- Génération aléatoire de credentials avec 15 usernames et 30 passwords
- Application dans 2 endroits : `handleLaunchExploit` et `handleCreateBruteForceAttack`

---

**Dernière mise à jour** : Corrections appliquées











