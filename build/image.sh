#!/usr/bin/env bash
#
# Assemble une image ISO bootable OffSec-AI.

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"
source "${SCRIPT_DIR}/common.sh"

require_cmd mksquashfs
require_cmd grub-mkrescue
require_cmd xorriso

ARCH="${ARCH:-$(uname -m)}"
ROOTFS_NAME="${ROOTFS_NAME:-offsec-rootfs}"
KERNEL_IMAGE="${KERNEL_IMAGE:-${ARTIFACT_DIR}/vmlinuz-offsec-${ARCH}}"
INITRAMFS_IMAGE="${INITRAMFS_IMAGE:-${ARTIFACT_DIR}/initramfs-offsec-${ARCH}.img}"
ROOTFS_TARBALL="${ROOTFS_TARBALL:-${ARTIFACT_DIR}/${ROOTFS_NAME}.tar.xz}"
ISO_NAME="${ISO_NAME:-offsec-ai-${ARCH}.iso}"
WORK_DIR="${OUT_DIR}/image/${ARCH}"
SQUASHFS_PATH="${WORK_DIR}/filesystem.squashfs"
ISO_PATH="${ARTIFACT_DIR}/${ISO_NAME}"
GRUB_CFG_SRC="${SCRIPT_DIR}/grub/grub.cfg"

[[ -f "${KERNEL_IMAGE}" ]] || die "Image noyau absente (${KERNEL_IMAGE})"
[[ -f "${ROOTFS_TARBALL}" ]] || die "Rootfs absent (${ROOTFS_TARBALL})"
[[ -f "${GRUB_CFG_SRC}" ]] || die "grub.cfg manquant (${GRUB_CFG_SRC})"

if [[ ! -f "${INITRAMFS_IMAGE}" ]]; then
    log_warn "Initramfs ${INITRAMFS_IMAGE} introuvable – tentative de génération via dracut"
    if command -v dracut >/dev/null 2>&1; then
        require_cmd dracut
        dracut --verbose "${INITRAMFS_IMAGE}" --force >> "${LOG_DIR}/image-$(timestamp).log" 2>&1
    else
        die "Aucun initramfs fourni et dracut non disponible"
    fi
fi

WORK_ROOT="${WORK_DIR}/rootfs"
ensure_dir "${WORK_ROOT}"
rm -rf "${WORK_ROOT:?}/"*

log_info "Extraction du rootfs"
tar -C "${WORK_ROOT}" -xJf "${ROOTFS_TARBALL}"

log_info "Création de la SquashFS"
mksquashfs "${WORK_ROOT}" "${SQUASHFS_PATH}" -comp zstd -Xcompression-level 15

ISO_TREE="${WORK_DIR}/iso"
BOOT_DIR="${ISO_TREE}/boot"
LIVE_DIR="${ISO_TREE}/live"
ensure_dir "${BOOT_DIR}" "${LIVE_DIR}"

cp "${KERNEL_IMAGE}" "${BOOT_DIR}/vmlinuz"
cp "${INITRAMFS_IMAGE}" "${BOOT_DIR}/initrd.img"
cp "${SQUASHFS_PATH}" "${LIVE_DIR}/filesystem.squashfs"
cp "${GRUB_CFG_SRC}" "${ISO_TREE}/boot/grub/grub.cfg"

log_info "Génération de l’ISO ${ISO_PATH}"
grub-mkrescue -o "${ISO_PATH}" "${ISO_TREE}"

log_info "ISO disponible: ${ISO_PATH}"




