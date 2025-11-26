# Dépannage : Impossible d'Ouvrir Helix Nexus dans le Navigateur

## 🔍 Diagnostic Rapide

### Vérification 1 : Le serveur de développement est-il démarré ?

**Symptôme** : Page blanche ou erreur "Impossible de se connecter"

**Solution** :
1. Ouvrir un terminal dans le dossier `ui/web`
2. Vérifier que Node.js est installé :
   ```bash
   node --version
   npm --version
   ```
3. Installer les dépendances (si première fois) :
   ```bash
   npm install
   ```
4. Démarrer le serveur :
   ```bash
   npm run dev
   ```

**Résultat attendu** :
```
  VITE v5.0.4  ready in XXX ms

  ➜  Local:   http://localhost:4173/
  ➜  Network: http://192.168.x.x:4173/
```

### Vérification 2 : Quel port utiliser ?

**Port configuré** : `4173` (dans `vite.config.ts`)

**URL à utiliser** : `http://localhost:4173`

⚠️ **Note** : Le port peut être différent si 4173 est déjà utilisé. Vérifiez le message dans le terminal.

---

## 🚀 Solutions par Problème

### Problème 1 : "npm run dev" ne fonctionne pas

#### Erreur : "npm n'est pas reconnu"

**Solution** :
1. Installer Node.js depuis https://nodejs.org/
2. Redémarrer le terminal
3. Vérifier l'installation :
   ```bash
   node --version
   npm --version
   ```

#### Erreur : "Cannot find module"

**Solution** :
```bash
cd ui/web
npm install
npm run dev
```

#### Erreur : "Port already in use"

**Solution** :
1. Trouver le processus utilisant le port :
   ```bash
   # Windows
   netstat -ano | findstr :4173
   
   # Linux/Mac
   lsof -i :4173
   ```
2. Tuer le processus ou changer le port dans `vite.config.ts`

### Problème 2 : Page blanche dans le navigateur

#### Vérifications :
1. **Console du navigateur** (F12) :
   - Ouvrir les outils de développement (F12)
   - Onglet "Console"
   - Chercher les erreurs en rouge

2. **Onglet Network** :
   - Vérifier que les fichiers se chargent
   - Chercher les erreurs 404

#### Solutions courantes :

**Erreur : "Failed to fetch" ou erreur CORS**
- Vérifier que l'API backend est démarrée
- Vérifier l'URL dans `src/config.ts`

**Erreur : "Cannot find module"**
- Réinstaller les dépendances :
  ```bash
  cd ui/web
  rm -rf node_modules package-lock.json
  npm install
  ```

### Problème 3 : Erreur de connexion à l'API

**Symptôme** : Bannière "API Backend non disponible"

**Solution** :
1. Démarrer l'API backend dans un autre terminal :
   ```bash
   cd ui/api
   # Windows
   run.bat
   # Linux/Mac
   ./run.sh
   ```

2. Vérifier que l'API fonctionne :
   - Ouvrir : `http://localhost:8000/healthz`
   - Réponse attendue : `{"status": "ok"}`

3. Vérifier l'URL dans `ui/web/src/config.ts` :
   ```typescript
   export const API_URL = "http://localhost:8000";
   ```

### Problème 4 : Le navigateur ne s'ouvre pas automatiquement

**Solution manuelle** :
1. Regarder le terminal pour l'URL affichée
2. Copier l'URL (ex: `http://localhost:4173`)
3. Ouvrir manuellement dans votre navigateur

---

## 📋 Checklist de Démarrage

### Étape 1 : Prérequis
- [ ] Node.js installé (`node --version`)
- [ ] npm installé (`npm --version`)
- [ ] Python installé (pour l'API backend)

### Étape 2 : Installation
- [ ] Aller dans `ui/web`
- [ ] Exécuter `npm install`
- [ ] Attendre la fin de l'installation

### Étape 3 : Démarrage
- [ ] Exécuter `npm run dev`
- [ ] Vérifier l'URL affichée (ex: `http://localhost:4173`)
- [ ] Ouvrir cette URL dans le navigateur

### Étape 4 : Vérification
- [ ] Page de login s'affiche
- [ ] Pas d'erreurs dans la console (F12)
- [ ] (Optionnel) API backend démarrée

---

## 🔧 Commandes de Dépannage

### Réinstallation complète

```bash
# Aller dans le dossier web
cd ui/web

# Supprimer les dépendances
rm -rf node_modules package-lock.json

# Réinstaller
npm install

# Démarrer
npm run dev
```

### Vérifier les ports

```bash
# Windows - Vérifier si le port est utilisé
netstat -ano | findstr :4173
netstat -ano | findstr :8000

# Linux/Mac
lsof -i :4173
lsof -i :8000
```

### Changer le port

Éditer `ui/web/vite.config.ts` :
```typescript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,  // Changer ici
    host: true,
  },
});
```

---

## 🌐 Accès depuis un Autre Appareil

### Exposer sur le réseau local

1. **Modifier `vite.config.ts`** :
   ```typescript
   server: {
     port: 4173,
     host: '0.0.0.0',  // Déjà configuré
   }
   ```

2. **Démarrer le serveur** :
   ```bash
   npm run dev
   ```

3. **Trouver votre IP** :
   ```bash
   # Windows
   ipconfig
   
   # Linux/Mac
   hostname -I
   ```

4. **Accéder depuis un autre appareil** :
   - Remplacer `localhost` par votre IP
   - Exemple : `http://192.168.1.100:4173`

---

## 🐛 Erreurs Courantes et Solutions

### Erreur : "EADDRINUSE: address already in use"

**Cause** : Le port est déjà utilisé

**Solution** :
1. Tuer le processus utilisant le port
2. Ou changer le port dans `vite.config.ts`

### Erreur : "Module not found"

**Cause** : Dépendances non installées ou corrompues

**Solution** :
```bash
cd ui/web
npm install
```

### Erreur : "Cannot GET /"

**Cause** : Serveur non démarré ou mauvais port

**Solution** :
1. Vérifier que `npm run dev` est en cours
2. Utiliser l'URL exacte affichée dans le terminal

### Erreur : "Failed to load resource"

**Cause** : Fichiers manquants ou erreur de build

**Solution** :
```bash
cd ui/web
npm run build
npm run dev
```

---

## 📞 Vérification Pas à Pas

### Test 1 : Vérifier Node.js
```bash
node --version
# Doit afficher : v18.x.x ou supérieur
```

### Test 2 : Vérifier npm
```bash
npm --version
# Doit afficher : 9.x.x ou supérieur
```

### Test 3 : Vérifier les dépendances
```bash
cd ui/web
ls node_modules
# Doit afficher une liste de dossiers
```

### Test 4 : Démarrer le serveur
```bash
cd ui/web
npm run dev
# Doit afficher une URL avec "Local:"
```

### Test 5 : Ouvrir dans le navigateur
- Copier l'URL affichée (ex: `http://localhost:4173`)
- Coller dans le navigateur
- Doit afficher l'écran de login Helix Nexus

---

## 💡 Conseils

1. **Toujours vérifier le terminal** : L'URL exacte est affichée après `npm run dev`
2. **Utiliser la console du navigateur** (F12) pour voir les erreurs
3. **Vérifier les deux serveurs** : Frontend (port 4173) et Backend (port 8000)
4. **Mode mock disponible** : L'interface peut fonctionner sans API (données simulées)

---

## 🔗 URLs par Défaut

- **Interface Web** : `http://localhost:4173`
- **API Backend** : `http://localhost:8000`
- **Documentation API** : `http://localhost:8000/docs`
- **Health Check API** : `http://localhost:8000/healthz`

---

## ⚠️ Si Rien ne Fonctionne

1. **Vérifier les logs** dans le terminal
2. **Vérifier la console du navigateur** (F12)
3. **Réinstaller complètement** :
   ```bash
   cd ui/web
   rm -rf node_modules package-lock.json
   npm cache clean --force
   npm install
   npm run dev
   ```
4. **Vérifier la version de Node.js** : Doit être >= 18

---

**Besoin d'aide supplémentaire ?** Consultez les logs dans le terminal et la console du navigateur (F12).
