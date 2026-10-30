#!/usr/bin/env bash
set -euo pipefail
pnpm install --frozen-lockfile
pnpm check
npm run build
node --check worker.js
node --check public/sw.js
[[ -f dist/index.html && -f dist/es/index.html && -f dist/en/index.html && -f dist/404.html ]]
if grep -RInE 'example\.com|localhost|chrome-extension://' dist; then
  echo 'Unexpected public URL in build' >&2
  exit 1
fi
