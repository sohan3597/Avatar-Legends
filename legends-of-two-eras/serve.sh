#!/usr/bin/env bash
# Avatar: Legends of Two Eras — local preview server.
#
# Usage:  ./serve.sh [port]        (default port 3000)
#
# Safe to run repeatedly: it stops the previously started server first, then
# starts a supervised one bound to 0.0.0.0 so the preview panel can reach it.
# Runtime files live in ${TMPDIR:-/tmp}/avatar-preview, never in the project.

set -u
cd "$(dirname "$0")" || exit 1

PORT="${1:-3000}"
RUN_DIR="${TMPDIR:-/tmp}/avatar-preview"
PID_FILE="$RUN_DIR/server.pid"
LOG_FILE="$RUN_DIR/server.log"
mkdir -p "$RUN_DIR"

stop_previous() {
  [ -f "$PID_FILE" ] || return 0
  local old
  old=$(cat "$PID_FILE" 2>/dev/null || true)
  case "$old" in
    ''|*[!0-9]*) ;;
    *) kill -- "-$old" 2>/dev/null || kill "$old" 2>/dev/null || true ;;
  esac
  rm -f "$PID_FILE"
  sleep 0.5
}

port_in_use() {
  python3 - "$PORT" <<'PY'
import socket, sys
s = socket.socket()
s.settimeout(0.6)
try:
    s.connect(("127.0.0.1", int(sys.argv[1])))
except OSError:
    sys.exit(1)
finally:
    s.close()
sys.exit(0)
PY
}

stop_previous

if port_in_use; then
  echo "Port $PORT is already serving something else. Stop it, or run: ./serve.sh 3001" >&2
  exit 1
fi

# Supervised server: restarts itself if the process ever dies.
setsid nohup bash -c '
  while true; do
    python3 serve.py '"$PORT"' >> "'"$LOG_FILE"'" 2>&1
    sleep 1
  done
' >/dev/null 2>&1 &
echo $! > "$PID_FILE"

for _ in 1 2 3 4 5 6 7 8 9 10; do
  if curl -sf -o /dev/null "http://127.0.0.1:$PORT/index.html"; then
    echo "Preview ready: http://localhost:$PORT  (supervisor pid $(cat "$PID_FILE"))"
    echo "Log: $LOG_FILE"
    exit 0
  fi
  sleep 0.4
done

echo "Server did not answer on port $PORT. See $LOG_FILE" >&2
exit 1
