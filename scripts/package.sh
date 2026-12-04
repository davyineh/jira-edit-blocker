#!/usr/bin/env bash
# Build a Chrome Web Store upload zip: dist/edit-blocker-<version>.zip
set -euo pipefail

cd "$(dirname "$0")/.."

VERSION=$(node -p 'require("./manifest.json").version')
OUT="dist/edit-blocker-${VERSION}.zip"

# Fail early on syntax errors.
for f in src/*.js popup/*.js; do node --check "$f"; done

mkdir -p dist
rm -f "$OUT"
zip -q -r -X "$OUT" manifest.json src popup \
  icons/icon16.png icons/icon32.png icons/icon48.png icons/icon128.png \
  -x '*.DS_Store'

echo "Built $OUT"
unzip -l "$OUT"
