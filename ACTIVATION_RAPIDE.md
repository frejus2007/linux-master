# Activation Rapide du Mode Réel

## ⚠️ ATTENTION
**J'ai activé le mode réel pour vous. Les attaques seront maintenant VRAIES.**

---

## ✅ Ce qui a été fait

J'ai modifié `ui/web/src/api/mock.ts` :
- `MOCK_MODE = false` ← Mode réel activé

---

## 🔄 Prochaines Étapes

### 1. Installer les Outils (si pas déjà fait)

```bash
# Linux
sudo apt update
sudo apt install -y nmap hydra sqlmap wordlists

# Metasploit
curl https://raw.githubusercontent.com/rapid7/metasploit-omnibus/master/config/templates/metasploit-framework-wrappers/msfupdate.erb | sudo bash
msfdb init
```

### 2. Redémarrer l'Application

```bash
# Arrêter le serveur (Ctrl+C dans le terminal)
# Puis redémarrer
cd ui/web
npm run dev
```

### 3. Rafraîchir le Navigateur

- **Appuyer sur Ctrl+F5** (vide le cache)
- Ou **F5** pour un rafraîchissement normal

---

## ✅ Vérification

### Test Rapide

1. **Ouvrir la console** (F12)
2. **Taper** : `MOCK_MODE`
3. **Doit afficher** : `false` ✅

### Test d'Attaque

1. **Ouvrir "Exploit Lab"**
2. **Sélectionner** : `brute-001` (SSH Brute Force)
3. **Cible** : `10.10.10.100:22`
4. **Lancer**

**Si le mode réel est activé** :
- ⏱️ L'attaque prendra plusieurs minutes
- 🔍 Vous verrez des processus réels (vérifier avec `ps aux | grep hydra`)

---

## ⚠️ IMPORTANT

**Maintenant, toutes les attaques sont RÉELLES !**

- ✅ Vraies attaques avec Hydra, Nmap, Metasploit
- ✅ Vrais résultats
- ✅ Vrais credentials (si trouvés)
- ⚠️ Plus lent (peut prendre plusieurs minutes)
- ⚠️ Peut échouer si la cible n'est pas vulnérable

**Utilisez UNIQUEMENT dans des environnements de test autorisés !**

---

## 🔄 Revenir au Mode Simulation

Si vous voulez revenir aux simulations :

1. **Éditer** `ui/web/src/api/mock.ts`
2. **Changer** : `export const MOCK_MODE = true;`
3. **Redémarrer** le serveur
4. **Rafraîchir** le navigateur

---

**Le mode réel est maintenant activé !** 🚀











