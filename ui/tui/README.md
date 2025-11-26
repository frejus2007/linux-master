# TUI Helix Nexus

Prototype prévu avec `textual` (Python) :
- Layout « orbites » (core + recon + exploit + post).
- Widgets streaming (`textual.widgets.DataTable`, `Canvas` custom pour heatmaps).
- Command palette inspirée de tmux (préfixe `Space`) pour naviguer rapidement.
- Mode `stealth` (monochrome) et `neon` (accent cyan/violet).
- Intégration directe avec `offsecctl status --stream` via websocket.

Étapes dev :
1. Scaffold Textual (`textual start app.py`), config poetry dans ce dossier.
2. Implémenter bus événements (asyncio + websockets).
3. Définir composants graphiques (RadarPanel, OrbitTabs, AgentOverlay).
4. Ajouter interactions IA (chat split-pane, suggestions inline).




