#!/usr/bin/env bash
set -euo pipefail
image="${1:?Central image required}"
container="nextdesign-smoke-${RANDOM}"
cleanup() { docker rm -f "$container" >/dev/null 2>&1 || true; }
trap cleanup EXIT
check() {
  docker run -d --name "$container" \
    -e NEXTDEVELOPER_API_URL=http://127.0.0.1:65535 \
    -e NEXTCONTRIBUTION_API_URL=http://127.0.0.1:65535 \
    -e NEXTLEDGER_API_URL=http://127.0.0.1:65535 "$1" >/dev/null
  ready=0
  for attempt in {1..20}; do
    if docker exec "$container" wget -qO- http://127.0.0.1/health >/dev/null 2>&1; then ready=1; break; fi
    sleep 1
  done
  test "$ready" = 1 || { docker logs "$container"; return 1; }
  docker exec "$container" wget -qO- http://127.0.0.1/ >/dev/null
  docker exec "$container" wget -qO- http://127.0.0.1/assets/nextdesign/native-shell.css >/dev/null
  docker exec "$container" wget -qO- http://127.0.0.1/assets/nextdesign/native-shell.js >/dev/null
  docker exec "$container" wget -qO- http://127.0.0.1/assets/nextdesign/nextlife-harran-icon.png >/dev/null
  docker exec "$container" wget -qO- http://127.0.0.1/assets/nextdesign/nextlife-harran-favicon.png >/dev/null
  docker exec "$container" cat /usr/share/nginx/html/assets/frontend-version.json
  cleanup
}
check "$image"
for module in nextdeveloper nextcontribution nextledger; do
  target="nextdesign-${module}:verify"
  docker build -f Dockerfile.native --build-arg "NEXTDESIGN_IMAGE=$image" --build-arg "NEXTDESIGN_MODULE=$module" -t "$target" .
  check "$target"
done
