#!/bin/bash
set -euo pipefail
rev="${1:?Usage: $0 FULL_GITHUB_SHA}"
[[ "$rev" =~ ^[a-f0-9]{40}$ ]]
origin=http://nextlife.localhost
options=(--silent --show-error --fail --max-time 6 --noproxy '*' --resolve 'nextlife.localhost:80:127.0.0.1')
curl "${options[@]}" "$origin/assets/frontend-version.json" | python3 -c 'import json,sys; d=json.load(sys.stdin); assert d == {"provider":"nextdesign","revision":sys.argv[1]}, "Unexpected frontend version"; print(d["revision"])' "$rev"
for endpoint in / /home /nextdeveloper /nextapi /id/realms/nextlife/.well-known/openid-configuration; do
  curl "${options[@]}" -o /dev/null "$origin$endpoint"
done
printf 'Localhost frontend revision and entry responses verified. Check signed-in visuals separately.\n'
