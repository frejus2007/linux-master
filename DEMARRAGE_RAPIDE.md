# Démarrage Rapide - Helix Nexus

## 🚀 Méthode la Plus Simple

### Sur Windows :

1. **Double-cliquer** sur `ui/web/start.bat`
   - Le script vérifie Node.js
   - Installe les dépendances si nécessaire
   - Démarre le serveur automatiquement

2. **Ouvrir** `http://localhost:4173` dans votre navigateur

### Méthode Manuelle :

1. **Ouvrir un terminal** dans le dossier du projet

2. **Aller dans le dossier web** :
   ```bash
   cd "Telegram Desktop\linux-master\ui\web"
   ```

3. **Installer les dépendances** (première fois seulement) :
   ```bash
   npm install
   ```

4. **Démarrer le serveur** :
   ```bash
   npm run dev
   ```

5. **Ouvrir dans le navigateur** :
   - Regarder le terminal pour l'URL affichée
   - Généralement : `http://localhost:4173`
   - Copier-coller dans votre navigateur

---

## ⚠️ Problèmes Courants

### "npm n'est pas reconnu"
→ Installer Node.js depuis https://nodejs.org/

### "Port déjà utilisé"
→ Changer le port dans `ui/web/vite.config.ts` (ligne 7)

### Page blanche
→ Vérifier la console du navigateur (F12) pour les erreurs

### "Cannot find module"
→ Exécuter `npm install` dans `ui/web`

---

## 📍 URL par Défaut

- **Interface Web** : `http://localhost:4173`
- **API Backend** : `http://localhost:8000` (optionnel)

---

Pour plus de détails : `DEPANNAGE_OUVERTURE_HELIX.md`











