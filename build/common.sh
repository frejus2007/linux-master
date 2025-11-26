#!/usr/bin/env bash
# Utilitaires partagés par les scripts de build OffSec-AI.

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"
OUT_DIR="${ROOT_DIR}/out"
LOG_DIR="${OUT_DIR}/logs"
ARTIFACT_DIR="${OUT_DIR}/artifacts"

mkdir -p "${OUT_DIR}" "${LOG_DIR}" "${ARTIFACT_DIR}"

log() {
    local level="$1"; shift
    printf '[%s] %s\n' "${level}" "$*" >&2
}

log_info() { log "INFO" "$@"; }
log_warn() { log "WARN" "$@"; }
log_err()  { log "ERREUR" "$@"; }

die() {
    log_err "$@"
    exit 1
}

require_cmd() {
    local bin="$1"
    command -v "${bin}" >/dev/null 2>&1 || die "Commande requise manquante: ${bin}"
}

ensure_dir() {
    mkdir -p "$@"
}

detect_jobs() {
    if [[ -n "${JOBS:-}" ]]; then
        echo "${JOBS}"
        return
    fi

    if command -v nproc >/dev/null 2>&1; then
        nproc
    elif command -v getconf >/dev/null 2>&1; then
        getconf _NPROCESSORS_ONLN
    else
        echo 4
    fi
}

kernel_image_path() {
    local arch="${1:-$(uname -m)}"
    case "${arch}" in
        x86_64|x86) echo "arch/x86/boot/bzImage" ;;
        aarch64|arm64) echo "arch/arm64/boot/Image" ;;
        arm*) echo "arch/arm/boot/zImage" ;;
        riscv*) echo "arch/riscv/boot/Image" ;;
        *) die "Architecture non gérée: ${arch}" ;;
    esac
}

timestamp() {
    date +"%Y%m%d-%H%M%S" 2>/dev/null || date /T
}




