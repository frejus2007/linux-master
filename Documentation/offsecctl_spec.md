# Spécification préliminaire `offsecctl`

## Objectif
Fournir un outil CLI unique pour piloter la distribution OffSec-AI : gestion des profils d’outils offensifs, orchestration IA, opérations de build et maintenance OPSEC.

## Implémentation
- Langage : Python 3.11 (rich CLI via `typer` + `rich`), packagé en `.deb`.
- Architecture :
  - `offsecctl/cli.py` – point d’entrée Typer.
  - `offsecctl/config.py` – gestion YAML (`/etc/offsec/offsecctl.yml` + `~/.config/offsecctl.yml`).
  - `offsecctl/profiles.py` – définitions de bundles paquets.
  - `offsecctl/ai.py` – wrappers API LLM local (`ai-gateway`).
  - `offsecctl/build.py` – appels aux scripts `build/*.sh`.
  - `offsecctl/tasks.py` – orchestrateur (Airflow light) pour scénarios offensifs.

## Commandes principales
| Commande | Description |
| --- | --- |
| `offsecctl status` | Affiche état noyau, services IA, profils installés, OPSEC (Tor/VPN). |
| `offsecctl profile list/install/remove <nom>` | Gère les bundles (core, wireless, ad, cloud, ics, full). |
| `offsecctl ai plan --scope <cidr>` | Génère un plan MITRE (recon → exploit → post) via LLM, stocke dans `/var/offsec/plans/`. |
| `offsecctl ai run <plan_id>` | Exécute séquentiellement les jobs du plan avec validation utilisateur. |
| `offsecctl build <kernel|rootfs|image|all>` | Proxy vers scripts `build/` en fournissant logs et artefacts. |
| `offsecctl sanitize` | Nettoie artéfacts sensibles (logs, captures, clés). |
| `offsecctl creds vault ...` | Interface avec gestionnaire de secrets (HashiCorp Vault, Azure Key Vault). |

## Flux AI
1. `offsecctl ai ingest --file report.xml` → convertisseur (nmap, nuclei, BloodHound) → vecteurs (ChromaDB).
2. `offsecctl ai plan` → LLM local (7B quant) + prompts MITRE + règles d’engagement → YAML plan.
3. `offsecctl ai run` → chaque étape appelle modules (nmap, metasploit, ansible) + collecte feedback → renvoie à l’agent IA.

## Sécurité / journalisation
- Chaque commande loguée dans `/var/log/offsecctl.log` (JSON Lines).
- Support `--dry-run` et `--opsec-level {stealth, balanced, aggressive}`.
- Hooks `pre-command`/`post-command` pour intégrer détections internes.

## Roadmap dev
1. Scaffold Typer + commandes `status`/`profile`.
2. Intégration build & sanitize.
3. Module AI (ingest + plan).
4. Orchestrateur run + vault.




