#!/bin/bash
set -e
DIR="$(cd "$(dirname "$0")" && pwd)"
PORT="${PORT:-8780}"
URL="http://127.0.0.1:${PORT}/"

if lsof -iTCP:"$PORT" -sTCP:LISTEN >/dev/null 2>&1; then
  echo "Web học tập Henry đã sẵn sàng tại $URL"
  open "$URL" >/dev/null 2>&1 || true
  exit 0
fi

cd "$DIR"
echo "Đang khởi động máy chủ Henry tại $URL ..."
(sleep 1 && open "$URL" >/dev/null 2>&1 || true) &
exec python3 -m uvicorn server:app --host 127.0.0.1 --port "$PORT"
