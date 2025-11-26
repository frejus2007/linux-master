# Guide Rapide : Récupération d'Identifiants

## ⚠️ UNIQUEMENT ENVIRONNEMENTS DE TEST AUTORISÉS

---

## 🎣 Méthode 1 : Phishing (Le Plus Simple)

### Dans Helix Nexus :

1. **Ouvrir** "Exploit Lab"
2. **Filtrer** : "Phishing"
3. **Sélectionner** : `phish-002` (Credential Harvesting Page)
4. **Cible** : `victim@target.com` ou `10.10.10.100`
5. **Lancer** → Attendre `compromised`
6. **Récupérer** : Credentials affichés dans notification

**Taux de succès** : 58%

---

## 🔓 Méthode 2 : Brute Force SSH

### Dans Helix Nexus :

1. **Ouvrir** "Exploit Lab"
2. **Filtrer** : "Bruteforce"
3. **Sélectionner** : `brute-001` (SSH Brute Force)
4. **Cible** : `10.10.10.100:22`
5. **Lancer** → Observer les tentatives
6. **Succès** : `admin:password123` ou `root:toor`

**Taux de succès** : 68%

---

## 🔐 Méthode 3 : Brute Force HTTP

### Dans Helix Nexus :

1. **Ouvrir** "Exploit Lab"
2. **Filtrer** : "Bruteforce"
3. **Sélectionner** : `brute-002` (HTTP Form Brute Force)
4. **Cible** : `http://10.10.10.100/login.php`
5. **Lancer** → Observer les tentatives
6. **Succès** : Credentials affichés

**Taux de succès** : 75%

---

## 📊 Où Trouver les Credentials

✅ **Notifications** : Popup en haut à droite
✅ **Timeline** : Section "Timeline d'exploits"
✅ **Campagnes Phishing** : Section dédiée dans Exploit Lab
✅ **Attaques Brute Force** : Section dédiée dans Exploit Lab
✅ **Post-Ops** : Fenêtre "Post-Ops" → Preuves collectées

---

## 🎯 Modules Recommandés

| Objectif | Module | Taux Succès |
|----------|--------|-------------|
| Email Phishing | `phish-001` | 42% |
| Page Web | `phish-002` | 58% |
| Phishing Ciblé | `phish-004` | 72% |
| SSH | `brute-001` | 68% |
| HTTP | `brute-002` | 75% |
| Distribué | `brute-004` | 82% |

---

## ⚠️ RAPPEL LÉGAL

**ILLÉGAL** d'utiliser sans autorisation écrite.
**AUTORISÉ** uniquement en environnement de test contrôlé.

---

Pour plus de détails : `GUIDE_RECUPERATION_IDENTIFIANTS.md`












