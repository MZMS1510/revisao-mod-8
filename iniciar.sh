#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
PORT="${1:-8765}"
echo "Iniciando Plataforma de Estudos Inteli CC08 em http://127.0.0.1:${PORT}/"
if command -v xdg-open >/dev/null 2>&1; then
  (sleep 1 && xdg-open "http://127.0.0.1:${PORT}/" >/dev/null 2>&1) &
fi
exec python3 server.py "${PORT}"
