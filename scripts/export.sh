#!/bin/bash
# Copies the public site to a clean folder: only committed files, without what is not meant to be served.
set -euo pipefail
cd "$(dirname "$0")/.."
OUT="${1:?usage: scripts/export.sh <empty output folder>}"
rm -rf "$OUT"; mkdir -p "$OUT"
git archive HEAD | tar -x -C "$OUT"
rm -rf "$OUT/README.md" "$OUT/scripts" "$OUT/revision" "$OUT/docs/capturas" "$OUT/.gitignore"
test -f "$OUT/.well-known/appspecific/com.tesla.3p.public-key.pem" || { echo "missing public key" >&2; exit 1; }
echo "$OUT"
