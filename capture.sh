#!/usr/bin/env bash
set -uo pipefail

cd "$(cd "$(dirname "$0")" && pwd)"

: "${CAPTURE_URL:?Set CAPTURE_URL to the exact preview URL.}"
: "${CAPTURE_DIR:?Set CAPTURE_DIR for screenshot output.}"

if [[ ! "$CAPTURE_URL" =~ ^https?:// ]]; then
  echo "CAPTURE_URL must be an http(s) URL: $CAPTURE_URL" >&2
  exit 1
fi

/usr/bin/time -p mkdir -p "$CAPTURE_DIR"

RUNTIME_DIR="${RUNTIME_DIR:-/home/runner/work/_temp/omgithub-runtime}"
/usr/bin/time -p node "$RUNTIME_DIR/scripts/default-capture.mjs"
status=$?

case "$status" in
  0) exit 0 ;;
  75) exit 75 ;;
  *) exit 1 ;;
esac
