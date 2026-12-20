#!/usr/bin/env bash
# CheapCheapHosting one-line deployer
# Usage: CCH_API_KEY=cch_... curl -fsSL https://cheapcheaphosting.com/deploy.sh | bash -s -- [dir] [static|php|node]
set -euo pipefail

DIR="${1:-.}"
RUNTIME="${2:-static}"
API_BASE="${CCH_API_BASE:-https://cheapcheaphosting.com}"

if [[ -z "${CCH_API_KEY:-}" ]]; then
  echo "Error: Set CCH_API_KEY=cch_... in your environment first." >&2
  echo "Get a free key at https://cheapcheaphosting.com/agents" >&2
  exit 1
fi

case "$RUNTIME" in
  static|php|node) ;;
  *) echo "Error: runtime must be static, php, or node (got: $RUNTIME)" >&2; exit 1 ;;
esac

if [[ ! -d "$DIR" ]]; then
  echo "Error: directory not found: $DIR" >&2
  exit 1
fi

TMPZIP="$(mktemp /tmp/cch-deploy-XXXXXX.zip)"
trap 'rm -f "$TMPZIP"' EXIT

if command -v zip >/dev/null 2>&1; then
  (cd "$DIR" && zip -qr "$TMPZIP" . -x ".git/*" "*/.git/*" "node_modules/*" "*/node_modules/*" ".DS_Store" "*/.DS_Store")
elif command -v python3 >/dev/null 2>&1; then
  python3 - "$DIR" "$TMPZIP" <<'PY'
import os, sys, zipfile
src, dst = os.path.abspath(sys.argv[1]), sys.argv[2]
skip = {".git", "node_modules", ".DS_Store"}
with zipfile.ZipFile(dst, "w", zipfile.ZIP_DEFLATED) as zf:
    for root, dirs, files in os.walk(src):
        dirs[:] = [d for d in dirs if d not in skip]
        for f in files:
            if f in skip: continue
            full = os.path.join(root, f)
            zf.write(full, os.path.relpath(full, src))
PY
else
  echo "Error: zip or python3 is required to package files." >&2
  exit 1
fi

RESP="$(curl -sS -w "\n%{http_code}" -X POST "$API_BASE/api/v1/deploy/$RUNTIME" \
  -H "Authorization: Bearer $CCH_API_KEY" \
  -H "Content-Type: application/zip" \
  --data-binary "@$TMPZIP")"

HTTP_CODE="$(printf "%s" "$RESP" | tail -n1)"
BODY="$(printf "%s" "$RESP" | sed '$d')"

if [[ "$HTTP_CODE" -lt 200 || "$HTTP_CODE" -ge 300 ]]; then
  echo "Deploy failed (HTTP $HTTP_CODE): $BODY" >&2
  exit 1
fi

URL="$(printf "%s" "$BODY" | sed -n 's/.*"url":"\([^"]*\)".*/\1/p' | head -n1)"
if [[ -n "$URL" ]]; then
  echo "$URL"
else
  echo "$BODY"
fi
