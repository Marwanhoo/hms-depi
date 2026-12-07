#!/bin/bash
# Local preview — exactly what Firebase Hosting will serve.
#   ./preview.sh        then open  http://localhost:5080
# Edit any file under public/ and just refresh the browser (nothing to build).
# Stop with Ctrl+C.

cd "$(dirname "$0")" || exit 1

PORT=5080
URL="http://localhost:$PORT"

if command -v firebase >/dev/null 2>&1; then
  ( sleep 6; open "$URL" 2>/dev/null ) &
  exec firebase emulators:start --only hosting
else
  # No Firebase CLI? Any static server works, e.g. Python's.
  ( sleep 1; open "$URL" 2>/dev/null ) &
  exec python3 -m http.server "$PORT" --directory public
fi
