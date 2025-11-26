# Concept d’interface OffSec-AI « Helix Nexus »

## Vision
Créer une expérience utilisateur radicalement différente : un cockpit immersif qui mixe TUI haute densité, visualisations 3D stylisées et assistants IA contextualisés. Inspiré des cartes d’engagement cyber, l’interface « Helix Nexus » organise les opérations offensives comme des orbites autour d’un centre mission, accessible aussi bien en terminal, sur le web que via un tableau de bord AR.

## Pilier 1 — Nexus TUI (mode terminal)
- Framework : `textual` (Python) avec rendu GPU (rich + OpenGL via `textual-canvas`).
- Layout concentrique :
  - **Core** : statut mission, OPSEC, session IA en direct.
  - **Orbit Recon** : panels pour scans actifs, assets découverts, heatmaps de ports.
  - **Orbit Exploit** : timeline d’exploits, succès/échecs, suggestions IA.
  - **Orbit Post** : persistance, collection preuves, exfil.
- Interactions gestuelles clavier (combinaisons inspirées de tmux mais contextualisées, ex. `Space + R` ouvre la couronne Recon).
- Palette sombre néon, indices visuels (impacts, pulses) au lieu de simples listes.

## Pilier 2 — Holo Web (mode navigateur)
- App web React + WebGL (Three.js) qui reprend les orbites :
  - Graphe 3D des cibles (nœuds = hôtes, arêtes = chemins d’attaque MITRE).
  - Vue timeline interactive (Exploit Trail) avec relecture d’actions.
  - Widgets IA : chat contextuel, panneau recommandations, explication chain-of-thought condensée.
- Backend websocket (`offsec-gateway`) qui stream les événements (scans, jobs).
- Thèmes « Stealth » et « Neon Ops » sélectionnables via `offsecctl ui theme`.

## Pilier 3 — Ops HUD (mode AR/tablette)
- Utilise WebXR ou un client Flutter AR pour représenter le Nexus sous forme d’hologramme manipulable.
- Permet de « pin » une cible dans l’espace physique (utile durant engagements sur site).
- Synchronisation via `offsec-sync` (API GraphQL + CRDT) pour partager les états entre opérateurs.

## Intégration IA
- Agents IA prennent la forme d’avatars lumineux (ex. « Spectre Recon ») qui apparaissent dans l’orbit correspondante.
- Suggestions en ligne, ex. sur un panel Exploit, l’agent propose un module Metasploit auto-rempli, validable en un geste.
- Mode « Narratif » : résumés vocaux/textuels générés (Text-to-Speech local) pour briefings rapides.

## Architecture logicielle
- `ui/nexus-core` (Python) : moteur d’orchestration des événements UI (pub/sub sur Redis Streams).
- `ui/tui` : application Textual.
- `ui/web` : front React + WebGL, backend FastAPI (`ui/api`) pour websockets, auth.
- `ui/ar` : client Flutter (optionnel), se synchronise via GraphQL subscriptions.
- Design system partagé (tokens couleur, typographie, animations) dans `ui/design/`.

## Roadmap UX
1. Prototype Textual (layout orbites, flux temps réel depuis `offsecctl status --stream`).
2. Définir langage visuel (Figma + tokens exportés).
3. Créer backend `ui/api` + pipeline événements → websockets.
4. Implémenter graphe WebGL + timeline 3D.
5. Expérimenter client AR léger (tablette) pour affichage mission.

## Différenciation
- Métaphore orbitale exclusif (vs dashboards traditionnels).
- Navigation multimodale (terminal, web 3D, AR) avec cohérence des données.
- Présence IA incarnée, transformant l’assistant en coéquipier visuel.




