#!/bin/bash
# Copies the public site to a clean folder: only committed files, without what is not meant to be served.
set -euo pipefail
cd "$(dirname "$0")/.."
OUT="${1:?usage: scripts/export.sh <empty output folder> [folder of the approved legal texts]}"
LEGAL="${2:-}"
# The terms and the privacy notice go out only when asked for, and never with a pending note.
if [ -n "$LEGAL" ] && ! python3 scripts/legal.py --check "$LEGAL"; then rm -rf "$OUT"; exit 1; fi
rm -rf "$OUT"; mkdir -p "$OUT"
git archive HEAD | tar -x -C "$OUT"
rm -rf "$OUT/README.md" "$OUT/scripts" "$OUT/revision" "$OUT/docs/capturas" "$OUT/notas" "$OUT/.gitignore"
test -f "$OUT/.well-known/appspecific/com.tesla.3p.public-key.pem" || { echo "missing public key" >&2; exit 1; }
if [ -n "$LEGAL" ]; then python3 scripts/legal.py "$LEGAL" "$OUT"; else rm -f "$OUT/terms.html" "$OUT/privacy.html"; fi
if grep -rlE '\[ *(REVISAR|COMPLETAR)' "$OUT" --include='*.html' --include='*.js' --include='*.md'; then rm -rf "$OUT"; echo "a legal draft was in the output" >&2; exit 1; fi
echo "$OUT"
