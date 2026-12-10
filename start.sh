#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$PROJECT_DIR"

PORT="${PORT:-3000}"
export PORT

# Static dependencies are intentionally absent, but preserve a normal install hook.
if [[ -f package-lock.json || -f package.json ]]; then
  /usr/bin/time -p npm install --no-audit --no-fund
fi

DIST_DIR="$PROJECT_DIR/dist"
if [[ ! -f "$DIST_DIR/index.html" ]] || [[ index.html -nt "$DIST_DIR/index.html" ]]; then
  /usr/bin/time -p mkdir -p "$DIST_DIR"
  /usr/bin/time -p cp -f index.html "$DIST_DIR/index.html"
fi

WEB_DIR="${OPENCODE_WEB_DIR:-/home/runner/work/_temp/omgithub-web}"
/usr/bin/time -p mkdir -p "$WEB_DIR"
/usr/bin/time -p node -e 'const fs=require("fs"); fs.writeFileSync(process.argv[1], JSON.stringify({project:process.argv[2],directory:process.argv[3]})+"\n")' "$WEB_DIR/deployment-output.json" "$PROJECT_DIR" "$DIST_DIR"

export STATIC_DIR="$DIST_DIR"
exec /usr/bin/time -p node server.js
