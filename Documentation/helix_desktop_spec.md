# Spécification Helix Desktop

## Objectif
Donner à Helix Nexus l’apparence d’un système d’exploitation complet destiné aux opérations offensives : démarrage sur un environnement graphique, dock d’applications, fenêtres flottantes/tilées, notifications, panneau système et intégration serrée avec `offsecctl`.

## Principes d’expérience
- **Immersion OS** : écran de login, bureau animé, dock latéral, multitâche.
- **Transitions orbitales** : chaque workspace représente une phase (Recon, Exploit, Post) et possède ses propres fenêtres.
- **IA omniprésente** : assistant Spectre épinglé dans la barre système, suggestions contextuelles dans chaque fenêtre.
- **OPSEC visible** : état VPN/Tor, sensors, profil opérationnel affiché en permanence.

## Architecture client
- `DesktopShell` : composant racine (layout grille, papier peint animé, gestion du multi-workspace).
- `Dock` : barre latérale avec icônes d’apps (Recon Scanner, Exploit Lab, AI Briefing, Terminal Red, Settings).
- `WindowManager` : gestion des fenêtres (création, déplacement, redimensionnement, focus), persistance dans Zustand (`windows[]`).
- `Taskbar` : barre système supérieure (mission timer, notifications, statut réseau, avatar IA).
- `NotificationCenter` : panneau coulissant pour les événements (scans terminés, sessions shell, alertes OPSEC).
- `TerminalWindow`, `ReconWindow`, `ExploitWindow`, `AIPlannerWindow` : composants dédiés, capables d’exécuter des commandes `offsecctl` (plus tard) ou d’afficher des données temps réel.

## Intégration backend
- Les fenêtres consomment les flux websocket (`ui/api`) pour alimenter leurs panneaux.
- Actions utilisateur (ex. « Lancer scan ») déclenchent `offsecctl` via API REST.
- Sessions persisted par profil (`$HOME/.config/offsec/os-layout.json`) pour retrouver les fenêtres ouvertes.

## Roadmap UI
1. Prototype DesktopShell + Dock + 2 fenêtres (Terminal mock, Recon feed).
2. Ajouter WindowManager (drag/focus) + Taskbar avec indicateurs OPSEC.
3. Introduire NotificationCenter + intégration flux temps réel.
4. Connecter boutons Dock aux commandes réelles (`offsecctl`/API).
5. Thématisation (Stealth/Neon), écran de login et lock screen.



