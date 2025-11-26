# UI « Helix Nexus »

Ce dossier regroupe les composants frontaux décrits dans `Documentation/offsec_ui_concept.md` :

- `ui/tui/` – interface terminal Textual (layout orbitale, streaming d’événements).
- `ui/web/` – application React/WebGL « Holo Web ».
- `ui/api/` – passerelle FastAPI/websocket qui publie l’état des missions.
- `ui/design/` – design system partagé (tokens, assets, guidelines).

## Flux de données
```
offsecctl --stream ─┬─> ui/api (FastAPI + websocket)
                    ├─> Redis Streams (historique)
                    └─> ai-gateway (feedback agents)
```

`ui/tui` et `ui/web` se connectent aux websockets pour recevoir en direct les événements (scans, exploits, recommandations IA) et les représenter selon la métaphore Helix Nexus.




