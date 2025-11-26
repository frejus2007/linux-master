# Guide de Connexion à Helix Nexus

Ce document contient toutes les informations nécessaires pour se connecter à Helix Nexus.

---

## 🔐 Coordonnées de Connexion

### Interface Web (Frontend)

**URL par défaut** : `http://localhost:5173` (ou port Vite par défaut)

**Port personnalisable** : Modifiable dans `ui/web/vite.config.ts`

### API Backend

**URL par défaut** : `http://localhost:8000`

**WebSocket** : `ws://localhost:8000/ws/nexus`

**Documentation API** : `http://localhost:8000/docs` (Swagger UI)

### Identifiants de Connexion

**Code mission par défaut** : `1337`

**Profils disponibles** :
- Profils prédéfinis dans l'interface (ex: `operator-01`, `operator-02`, etc.)
- Vous pouvez sélectionner n'importe quel profil au login

---

## 🚀 Démarrage Rapide

### Étape 1 : Démarrer l'API Backend

#### Sur Windows :
```bash
cd ui/api
run.bat
```

#### Sur Linux/Mac :
```bash
cd ui/api
chmod +x run.sh
./run.sh
```

#### Ou manuellement :
```bash
cd ui/api
python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

**Vérification** : Ouvrez `http://localhost:8000/healthz` dans votre navigateur
- Réponse attendue : `{"status": "ok"}`

### Étape 2 : Démarrer l'Interface Web

```bash
cd ui/web
npm install  # Si première installation
npm run dev
```

**URL d'accès** : `http://localhost:5173` (ou le port affiché dans le terminal)

### Étape 3 : Se Connecter

1. **Ouvrir** `http://localhost:5173` dans votre navigateur
2. **Sélectionner** un profil utilisateur
3. **Entrer** le code mission : `1337`
4. **Cliquer** sur "Entrer"

---

## 📡 Endpoints API Disponibles

### Authentification

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| `POST` | `/auth/login` | Connexion avec profil et code |
| `GET` | `/auth/verify` | Vérification de token |

**Exemple de requête de login** :
```bash
curl -X POST http://localhost:8000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"profile_id": "operator-01", "passcode": "1337"}'
```

**Réponse** :
```json
{
  "token": "a1b2c3d4e5f6...",
  "profile_id": "operator-01",
  "expires_in": 3600
}
```

### WebSocket

**Endpoint** : `ws://localhost:8000/ws/nexus`

**Connexion** :
```javascript
const ws = new WebSocket('ws://localhost:8000/ws/nexus');
ws.onopen = () => console.log('Connecté');
ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  console.log('Événement reçu:', data);
};
```

### Événements

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| `POST` | `/events` | Publier un événement |
| `GET` | `/healthz` | Vérifier l'état de l'API |

### Plans IA

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| `GET` | `/ai/plans` | Lister tous les plans |
| `GET` | `/ai/plans/{plan_id}` | Obtenir un plan |
| `POST` | `/ai/plan` | Créer un nouveau plan |
| `POST` | `/ai/plans/{plan_id}/run` | Exécuter un plan |
| `GET` | `/ai/plans/{plan_id}/logs` | Obtenir les logs d'un plan |

### Commandes

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| `POST` | `/command` | Exécuter une commande |

---

## 🔧 Configuration

### Changer le Port de l'API

**Option 1 : Variable d'environnement**
```bash
# Linux/Mac
export VITE_API_URL=http://localhost:8787
npm run dev

# Windows
set VITE_API_URL=http://localhost:8787
npm run dev
```

**Option 2 : Modifier le fichier de configuration**
Éditer `ui/web/src/config.ts` :
```typescript
export const API_URL = "http://localhost:8787"; // Votre port
```

### Changer le Port du Backend

Modifier la commande de démarrage :
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8787
```

### Changer le Code de Connexion

Modifier `ui/api/main.py` ligne 293 :
```python
if request.passcode.strip() != "VOTRE_CODE":  # Remplacer "1337"
```

---

## 🌐 Connexion depuis un Réseau Local

### Exposer l'API sur le Réseau

**Backend** :
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

**Frontend** :
```bash
npm run dev -- --host 0.0.0.0
```

**Accès depuis un autre appareil** :
- Remplacer `localhost` par l'IP de votre machine
- Exemple : `http://192.168.1.100:5173`

### Trouver votre Adresse IP

**Windows** :
```cmd
ipconfig
# Chercher "Adresse IPv4"
```

**Linux/Mac** :
```bash
ip addr show  # Linux
ifconfig      # Mac
# Ou
hostname -I   # Linux
```

---

## 🔒 Sécurité

### Mode Production

Pour un environnement de production, modifiez :

1. **Code de connexion** : Changez le code par défaut `1337`
2. **HTTPS** : Utilisez un reverse proxy (nginx, Apache) avec SSL
3. **Authentification renforcée** : Implémentez une authentification plus robuste
4. **CORS** : Configurez les origines autorisées dans `ui/api/main.py`

### Exemple de Configuration HTTPS avec Nginx

```nginx
server {
    listen 443 ssl;
    server_name helix.example.com;
    
    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;
    
    location / {
        proxy_pass http://localhost:5173;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
    
    location /api {
        proxy_pass http://localhost:8000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
    }
}
```

---

## 🐛 Dépannage

### Problème : L'API ne démarre pas

**Vérifications** :
1. Port 8000 déjà utilisé ?
   ```bash
   # Linux/Mac
   lsof -i :8000
   # Windows
   netstat -ano | findstr :8000
   ```

2. Python et dépendances installés ?
   ```bash
   pip install fastapi uvicorn pydantic websockets
   ```

3. Vérifier les logs d'erreur dans le terminal

### Problème : L'interface web ne se connecte pas à l'API

**Vérifications** :
1. L'API est-elle démarrée ? Tester : `http://localhost:8000/healthz`
2. L'URL de l'API est-elle correcte dans `config.ts` ?
3. Vérifier la console du navigateur (F12) pour les erreurs CORS

### Problème : WebSocket ne se connecte pas

**Vérifications** :
1. L'API est-elle démarrée ?
2. Le port WebSocket est-il correct ? (`ws://localhost:8000/ws/nexus`)
3. Vérifier les logs de l'API pour les erreurs de connexion

### Problème : Code de connexion invalide

**Solutions** :
1. Vérifier que vous utilisez le code par défaut : `1337`
2. Vérifier les espaces avant/après le code
3. Si vous avez modifié le code, vérifier `ui/api/main.py` ligne 293

---

## 📝 Exemples de Connexion

### Connexion via cURL

```bash
# Login
curl -X POST http://localhost:8000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"profile_id": "operator-01", "passcode": "1337"}'

# Utiliser le token
TOKEN="votre_token_ici"
curl -H "Authorization: Bearer $TOKEN" \
  http://localhost:8000/auth/verify
```

### Connexion via Python

```python
import requests

# Login
response = requests.post(
    "http://localhost:8000/auth/login",
    json={"profile_id": "operator-01", "passcode": "1337"}
)
token = response.json()["token"]

# Utiliser le token
headers = {"Authorization": f"Bearer {token}"}
response = requests.get(
    "http://localhost:8000/auth/verify",
    headers=headers
)
print(response.json())
```

### Connexion WebSocket via JavaScript

```javascript
const ws = new WebSocket('ws://localhost:8000/ws/nexus');

ws.onopen = () => {
  console.log('✅ Connecté à Helix Nexus');
};

ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  console.log('📡 Événement:', data);
};

ws.onerror = (error) => {
  console.error('❌ Erreur WebSocket:', error);
};

ws.onclose = () => {
  console.log('🔌 Déconnecté');
};
```

---

## 📊 Tableau Récapitulatif

| Composant | URL/Port | Protocole | Authentification |
|-----------|----------|-----------|------------------|
| **Interface Web** | `http://localhost:5173` | HTTP | Code mission (1337) |
| **API Backend** | `http://localhost:8000` | HTTP/REST | Token JWT |
| **WebSocket** | `ws://localhost:8000/ws/nexus` | WebSocket | Token (optionnel) |
| **Documentation API** | `http://localhost:8000/docs` | HTTP | Aucune |

---

## 🔗 URLs Utiles

- **Interface Web** : `http://localhost:5173`
- **API Health Check** : `http://localhost:8000/healthz`
- **Documentation API** : `http://localhost:8000/docs`
- **WebSocket** : `ws://localhost:8000/ws/nexus`

---

## 💡 Conseils

1. **Démarrer toujours l'API avant l'interface web** pour éviter les erreurs de connexion
2. **Vérifier les ports** si vous avez des erreurs de connexion
3. **Utiliser la documentation Swagger** (`/docs`) pour tester les endpoints
4. **Consulter les logs** dans les terminaux pour diagnostiquer les problèmes
5. **Mode mock disponible** : L'interface peut fonctionner sans API (données simulées)

---

**Dernière mise à jour** : Basé sur la version actuelle de Helix Nexus












