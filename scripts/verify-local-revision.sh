#!/usr/bin/env bash
set -euo pipefail
expected="${1:-}"
if [[ -n "$expected" && ! "$expected" =~ ^[a-zA-Z0-9._-]+$ ]]; then
  echo 'Kullanım: verify-local-revision.sh [beklenen-sürüm]' >&2; exit 64
fi
origin=http://nextlife.localhost
options=(--silent --show-error --fail --max-time 6 --noproxy '*' --resolve 'nextlife.localhost:80:127.0.0.1')
curl "${options[@]}" "$origin/assets/frontend-version.json" | python3 -c '
import json,sys
d=json.load(sys.stdin)
assert d.get("provider") == "nextdesign" and d.get("revision"), "NextDesign sürüm bilgisi eksik"
print("Çalışan paket:",d["revision"])
if sys.argv[1] and d["revision"] != sys.argv[1]: raise SystemExit("Beklenen paket çalışmıyor: "+sys.argv[1])
' "$expected"
for endpoint in /home /nextdesign /id/realms/nextlife/.well-known/openid-configuration; do
  curl "${options[@]}" -o /dev/null "$origin$endpoint"
done
printf '%s\n' 'Adresler yanıt veriyor. Bu kontrol, giriş sonrası ekrandaki tasarımın doğrulandığı anlamına gelmez.'
