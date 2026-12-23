#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]:-$0}")" && pwd)"
PROJECT_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"

if [[ $# -eq 0 || "${1:-}" == "-h" || "${1:-}" == "--help" ]]; then
  cat <<'EOF'
Usage:
  scripts/github-publish-trace.sh [--strict] [--] <file-or-dir ...>

Runs privacy scan first, then delegates trace generation to github-auto-delivery.sh.
This script is the stable publish-trace entry required by AGENTS.md.
EOF
  exit $([[ $# -eq 0 ]] && echo 1 || echo 0)
fi

STRICT=false
declare -a FILES=()
while [[ $# -gt 0 ]]; do
  case "$1" in
    --strict)
      STRICT=true
      shift
      ;;
    --)
      shift
      FILES+=("$@")
      break
      ;;
    *)
      FILES+=("$1")
      shift
      ;;
  esac
done

SCAN_ARGS=()
if [[ "$STRICT" == true ]]; then
  SCAN_ARGS+=(--strict)
fi
SCAN_ARGS+=("${FILES[@]}")

(cd "$PROJECT_ROOT" && node scripts/codex-privacy-scan.mjs "${SCAN_ARGS[@]}")
(cd "$PROJECT_ROOT" && zsh scripts/github-auto-delivery.sh "${FILES[@]}")
