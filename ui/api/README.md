# API UI Gateway

Service FastAPI/WebSocket qui centralise les événements de mission :
- Endpoint `/ws/nexus` pour diffuser l’état en temps réel (JSON structuré).
- Endpoint REST `/events` pour ingestion d’actions (provenant de `offsecctl`, modules IA, orchestrateurs).
- Persistance courte durée via Redis Streams + fallback PostgreSQL.
- Authentification par tokens signés (`offsecctl ui token`), support mutual TLS pour environnements sensibles.

Pipeline :
1. `offsecctl --stream` publie sur ZeroMQ/Redis.
2. `ui/api` consomme, enrichit (metadonnées IA) et push vers les clients TUI/Web/AR.
3. Hooks d’audit envoyés vers `journald` + stockage chiffré.




