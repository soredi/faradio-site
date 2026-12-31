#!/bin/bash
# The legal drafts can't be published: scripts/test-legal.sh [folder of the legal texts]
set -uo pipefail
cd "$(dirname "$0")/.."
T="$(mktemp -d)"; trap 'rm -rf "$T"' EXIT
FAILED=0; REAL="${1:-}"
ok() { if eval "$2"; then echo "ok   $1"; else echo "FAIL $1"; FAILED=1; fi; }
texts() { local f; mkdir -p "$1"; for f in terms.en terminos.es privacy-notice.en aviso-de-privacidad.es; do printf '# Title\n\nPlain **text**, [Privacy](privacy-notice.en.md).\n\n| A | B |\n|---|---|\n| 1 | 2 |\n\n- one\n- two\n' > "$1/$f.md"; done; }

scripts/export.sh "$T/plain" >/dev/null 2>&1
ok "without the texts, the site is exported" '[ -f "$T/plain/index.html" ]'
ok "and has no legal pages" '[ ! -e "$T/plain/terms.html" ] && [ ! -e "$T/plain/privacy.html" ]'
ok "nor a link to them" '! grep -rqE "href=\"(https://faradio.app)?[./]*(terms|privacy)(\.html)?\"" "$T/plain" --include="*.html"'

texts "$T/clean"
ok "approved texts go in" 'scripts/export.sh "$T/with" "$T/clean" >/dev/null 2>&1 && grep -q "<b>text</b>" "$T/with/terms.html" && grep -q "href=\"privacy.html\"" "$T/with/privacy.html"'
ok "and those pages pass the checks" 'python3 scripts/check-text.py "$T/with" >/dev/null'

for note in '[REVISAR: L1 — decide]' '[COMPLETAR: date]' '> **DRAFT. Do not publish.**'; do for f in terms.en terminos.es privacy-notice.en aviso-de-privacidad.es; do
  rm -rf "$T/draft" "$T/out"; texts "$T/draft"; printf '\n%s\n' "$note" >> "$T/draft/$f.md"
  ok "refuses $f with $note" '! scripts/export.sh "$T/out" "$T/draft" >/dev/null 2>&1 && [ ! -e "$T/out" ]'
done; done

if [ -n "$REAL" ]; then
  ok "today's texts: refused while they have notes" 'if grep -lqE "\[(REVISAR|COMPLETAR)" "$REAL"/{terms.en,terminos.es,privacy-notice.en,aviso-de-privacidad.es}.md; then ! scripts/export.sh "$T/real" "$REAL" >/dev/null 2>&1 && [ ! -e "$T/real" ]; else scripts/export.sh "$T/real" "$REAL" >/dev/null; fi'
fi
exit $FAILED
