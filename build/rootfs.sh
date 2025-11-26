#!/usr/bin/env bash
#
# Construit un rootfs Debian minimal enrichi OffSec-AI.

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"
source "${SCRIPT_DIR}/common.sh"

require_cmd sudo
require_cmd debootstrap
require_cmd rsync

ROOTFS_NAME="${ROOTFS_NAME:-offsec-rootfs}"
DEBOOTSTRAP_SUITE="${DEBOOTSTRAP_SUITE:-bookworm}"
DEBOOTSTRAP_MIRROR="${DEBOOTSTRAP_MIRROR:-http://deb.debian.org/debian}"
DEBOOTSTRAP_ARCH="${DEBOOTSTRAP_ARCH:-amd64}"
OFFSEC_PROFILE="${OFFSEC_PROFILE:-core}"
OVERLAY_DIR="${OVERLAY_DIR:-${SCRIPT_DIR}/rootfs-overlay}"
ROOTFS_DIR="${OUT_DIR}/rootfs/${ROOTFS_NAME}"
STAGING_DIR="${ROOTFS_DIR}/staging"
CHROOT_LOG="${LOG_DIR}/rootfs-${ROOTFS_NAME}-$(timestamp).log"
TARBALL="${ARTIFACT_DIR}/${ROOTFS_NAME}.tar.xz"

ensure_dir "${STAGING_DIR}"

if [[ ! -d "${STAGING_DIR}/bin" ]]; then
    log_info "Lancement de debootstrap (${DEBOOTSTRAP_SUITE})"
    sudo debootstrap --arch="${DEBOOTSTRAP_ARCH}" "${DEBOOTSTRAP_SUITE}" "${STAGING_DIR}" "${DEBOOTSTRAP_MIRROR}" >> "${CHROOT_LOG}" 2>&1
else
    log_warn "Rootfs déjà présent, saut du bootstrap (supprimez ${STAGING_DIR} pour repartir de zéro)"
fi

if [[ -d "${OVERLAY_DIR}" ]]; then
    log_info "Application de l’overlay rootfs (${OVERLAY_DIR})"
    sudo rsync -a "${OVERLAY_DIR}/" "${STAGING_DIR}/" >> "${CHROOT_LOG}" 2>&1
else
    log_warn "Overlay ${OVERLAY_DIR} introuvable, étape ignorée"
fi

extra_packages_core="sudo curl wget vim-tiny ca-certificates python3 python3-pip tmux git proxychains4 wireguard-tools"
extra_packages_wireless="aircrack-ng bettercap hostapd-mana"
extra_packages_ad="impacket-scripts bloodhound neo4j"
extra_packages_cloud="awscli azure-cli google-cloud-sdk"
extra_packages_ics="openplc gnuradio"

install_packages="${extra_packages_core}"
case "${OFFSEC_PROFILE}" in
    wireless) install_packages+=" ${extra_packages_wireless}" ;;
    ad) install_packages+=" ${extra_packages_ad}" ;;
    cloud) install_packages+=" ${extra_packages_cloud}" ;;
    ics) install_packages+=" ${extra_packages_ics}" ;;
    full) install_packages+=" ${extra_packages_wireless} ${extra_packages_ad} ${extra_packages_cloud} ${extra_packages_ics}" ;;
esac

log_info "Installation des paquets (${OFFSEC_PROFILE})"
sudo chroot "${STAGING_DIR}" /bin/bash -c "apt-get update && DEBIAN_FRONTEND=noninteractive apt-get install -y ${install_packages}" >> "${CHROOT_LOG}" 2>&1

log_info "Nettoyage apt"
sudo chroot "${STAGING_DIR}" /bin/bash -c "apt-get clean && rm -rf /var/lib/apt/lists/*" >> "${CHROOT_LOG}" 2>&1

log_info "Création de l’archive ${TARBALL}"
ensure_dir "$(dirname "${TARBALL}")"
sudo tar -C "${STAGING_DIR}" -cJf "${TARBALL}" .
sudo chown "$(id -u):$(id -g)" "${TARBALL}"

log_info "Rootfs disponible: ${TARBALL}"
log_info "Journal: ${CHROOT_LOG}"




