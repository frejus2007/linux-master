# Build OffSec-AI

Ce dossier regroupe l’outillage nécessaire pour fabriquer la distribution « OffSec-AI ». La logique générale suit trois étapes :

1. **Compilation du noyau** (`kernel.sh`) – produit l’image noyau et les modules à partir du dépôt Linux courant, en appliquant le fragment de configuration `configs/offsec.config`.
2. **Construction du rootfs** (`rootfs.sh`) – génère un filesystem Debian minimal enrichi avec les outils offensifs/IA, en appliquant l’overlay `rootfs-overlay/`.
3. **Assemblage image** (`image.sh`) – combine noyau, initramfs/rootfs et configuration GRUB pour créer une ISO bootable ou une image disque.

## Dépendances communes
- Bash >= 5, coreutils, GNU make
- qemu-user-static (pour cross-build éventuel)
- debootstrap + rsync + sudo (rootfs)
- grub-mkrescue, xorriso, mksquashfs (iso)
- Docker/Podman (optionnel) pour exécuter `build` dans un conteneur reproductible

## Variables d’environnement utiles
| Variable | Description | Défaut |
| --- | --- | --- |
| `ARCH` | Architecture cible du noyau | arch hôte |
| `CROSS_COMPILE` | Préfixe toolchain cross | vide |
| `OFFSEC_CONFIG` | Fragment Kconfig appliqué | `configs/offsec.config` |
| `BUILD_DIR` | Dossier de compilation noyau | `../out/kernel` |
| `ROOTFS_NAME` | Nom de l’artefact rootfs | `offsec-rootfs` |
| `DEBOOTSTRAP_SUITE` | Release Debian | `bookworm` |
| `OFFSEC_PROFILE` | Profil de paquets (core, wireless, ad, cloud, ics) | `core` |

## Flux conseillé
```bash
./build/kernel.sh
sudo ./build/rootfs.sh
./build/image.sh
```

Les artefacts sont stockés sous `out/` : `artifacts/` (images finales), `kernel/`, `rootfs/` et `logs/`. Chaque script est idempotent et peut être relancé après nettoyage manuel (`rm -rf out/*`) ou via un futur `offsecctl build clean`.




