# 🚀 Comment Démarrer Helix Nexus

## Démarrage Rapide (2 Terminaux)

### Terminal 1 : API Backend

```bash
cd ui/api
python -m uvicorn main:app --reload --port 8000
```

**Vérification** : Ouvrir `http://localhost:8000/healthz` → Doit afficher `{"status": "ok"}`

### Terminal 2 : Interface Web

```bash
cd ui/web
npm install    # Seulement si première fois
npm run dev
```

**Résultat attendu** :
```
  VITE v5.0.4  ready in XXX ms

  ➜  Local:   http://localhost:4173/
  ➜  Network: http://192.168.x.x:4173/
```

**Ouvrir dans le navigateur** : `http://localhost:4173`

---

## ⚠️ Si ça ne fonctionne pas

1. **Vérifier Node.js** :
   ```bash
   node --version  # Doit être >= 18
   ```

2. **Vérifier npm** :
   ```bash
   npm --version   # Doit être >= 9
   ```

3. **Réinstaller les dépendances** :
   ```bash
   cd ui/web
   rm -rf node_modules package-lock.json
   npm install
   npm run dev
   ```

4. **Vérifier le port** : Le port affiché dans le terminal peut être différent (4173, 5173, etc.)

---

## 📋 Checklist

- [ ] Terminal 1 : API démarrée sur port 8000
- [ ] Terminal 2 : Interface web démarrée (port affiché dans terminal)
- [ ] Navigateur : Ouvrir l'URL affichée dans Terminal 2
- [ ] Écran de login : Devrait apparaître

---

**Pour plus d'aide** : Consultez `DEPANNAGE_OUVERTURE_HELIX.md`

