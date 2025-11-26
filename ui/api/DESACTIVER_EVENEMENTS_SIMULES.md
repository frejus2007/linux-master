# 🔇 Désactivation des Événements Simulés

## ✅ Correction Effectuée

Les événements simulés ont été **désactivés** dans `main.py`.

### Avant
- Des événements aléatoires étaient générés toutes les 3-8 secondes
- Ces événements masquaient les vraies attaques
- Impossible de distinguer les événements réels des simulés

### Après
- Seuls les événements réels sont maintenant affichés
- Les événements proviennent uniquement des vraies attaques
- La timeline reflète maintenant les actions réelles

---

## 📊 Événements Réels Disponibles

Les événements suivants sont maintenant envoyés uniquement lors de vraies actions :

### Reconnaissance
- `recon-001`, `recon-002`, `recon-003` → Événements `real-scan`

### Exploitation
- Tous les modules (`msf-001`, `brute-001`, `custom-001`, etc.) → Événements `real-attack`

### Sessions
- Création automatique après exploitation réussie → Événements `session-command`

### Credentials
- Découverte de credentials → Événements `credential-recovered`

### Persistance
- Installation de backdoors → Événements `persistence-installed`

---

## 🔄 Pour Réactiver les Événements Simulés (Mode Démo)

Si vous voulez réactiver les événements simulés pour une démo (sans vraies attaques) :

1. Ouvrir `ui/api/main.py`
2. Décommenter les lignes :
```python
@app.on_event("startup")
async def startup_event() -> None:
    asyncio.create_task(_generate_simulated_events())
```

---

## ⚠️ Important

- Les événements simulés sont maintenant **désactivés par défaut**
- Seuls les événements des **vraies attaques** seront affichés
- Si vous ne voyez aucun événement, c'est que :
  - Aucune attaque n'a été lancée
  - Les attaques échouent (vérifier les logs de l'API)
  - L'API n'est pas démarrée

---

**La timeline affiche maintenant uniquement les événements réels !** ✅





