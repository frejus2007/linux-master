#!/usr/bin/env bash
#
# Compile le noyau OffSec-AI avec un fragment Kconfig spécialisé.

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"
source "${SCRIPT_DIR}/common.sh"

ARCH="${ARCH:-$(uname -m)}"
BUILD_DIR="${BUILD_DIR:-${OUT_DIR}/kernel}"
INSTALL_MOD_PATH="${INSTALL_MOD_PATH:-${OUT_DIR}/modules}"
LOG_FILE="${LOG_DIR}/kernel-$(timestamp).log"
BASE_DEFCONFIG="${BASE_DEFCONFIG:-defconfig}"
OFFSEC_CONFIG="${OFFSEC_CONFIG:-${SCRIPT_DIR}/configs/offsec.config}"
MERGE_SCRIPT="${ROOT_DIR}/scripts/kconfig/merge_config.sh"

ensure_dir "${BUILD_DIR}" "${INSTALL_MOD_PATH}"

[[ -f "${OFFSEC_CONFIG}" ]] || die "Fragment de config introuvable: ${OFFSEC_CONFIG}"
[[ -x "${MERGE_SCRIPT}" ]] || die "Script merge_config manquant (${MERGE_SCRIPT})"

MAKE_ARGS=("O=${BUILD_DIR}" "ARCH=${ARCH}")
[[ -n "${CROSS_COMPILE:-}" ]] && MAKE_ARGS+=("CROSS_COMPILE=${CROSS_COMPILE}")

log_info "Nettoyage ciblé"
make -C "${ROOT_DIR}" "${MAKE_ARGS[@]}" mrproper >/dev/null

log_info "Application du defconfig ${BASE_DEFCONFIG}"
make -C "${ROOT_DIR}" "${MAKE_ARGS[@]}" "${BASE_DEFCONFIG}" | tee "${LOG_FILE}"

log_info "Fusion du fragment ${OFFSEC_CONFIG}"
"${MERGE_SCRIPT}" -O "${BUILD_DIR}" "${BUILD_DIR}/.config" "${OFFSEC_CONFIG}" >> "${LOG_FILE}" 2>&1
make -C "${ROOT_DIR}" "${MAKE_ARGS[@]}" olddefconfig >> "${LOG_FILE}" 2>&1

log_info "Compilation bzImage + modules"
make -C "${ROOT_DIR}" "${MAKE_ARGS[@]}" -j"$(detect_jobs)" bzImage modules >> "${LOG_FILE}" 2>&1

log_info "Installation des modules sous ${INSTALL_MOD_PATH}"
make -C "${ROOT_DIR}" "${MAKE_ARGS[@]}" modules_install INSTALL_MOD_PATH="${INSTALL_MOD_PATH}" >> "${LOG_FILE}" 2>&1

KERNEL_RELATIVE="$(kernel_image_path "${ARCH}")"
KERNEL_SRC_PATH="${BUILD_DIR}/${KERNEL_RELATIVE}"
[[ -f "${KERNEL_SRC_PATH}" ]] || die "Image noyau introuvable: ${KERNEL_SRC_PATH}"

ensure_dir "${ARTIFACT_DIR}"
KERNEL_DEST="${ARTIFACT_DIR}/vmlinuz-offsec-${ARCH}"
cp "${KERNEL_SRC_PATH}" "${KERNEL_DEST}"

log_info "Noyau disponible: ${KERNEL_DEST}"
log_info "Journal: ${LOG_FILE}"




