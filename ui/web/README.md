# Holo Web

Front-end React + Vite, rendu 3D via Three.js + react-three-fiber.

Caractéristiques prévues :
- Graphe 3D dynamique (hosts, chemins MITRE) avec contrôles orbitales.
- Timeline Exploit Trail (d3 + shaders pour effets de particules).
- Panneau IA avec avatars lumineux et suggestions interactives.
- Mode « briefing » plein écran générant slides et voice-over (Web Speech API).

Stack technique :
- Typescript, Zustand (state), Tailwind + tokens `ui/design`.
- Websocket vers `ui/api`.
- Auth WebAuthn + tokens courte durée (opérations sensibles).

Scripts Vite/Node seront ajoutés lors de l’initialisation du projet.




