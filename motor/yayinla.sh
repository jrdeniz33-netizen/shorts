#!/bin/bash
# yayinla.sh video.mp4 kisa_ad [dal=yayin]  -> videoyu 'yayin' dalina koyar (dal her seferinde sifirlanir, depo sismez), herkese acik linki yazar
set -euo pipefail
D=${3:-yayin}; K=$(cd "$(dirname "$0")/.." && pwd); T=$(mktemp -d); U=$(git -C "$K" remote get-url origin)
ffmpeg -y -loglevel error -i "$1" -c:v libx264 -preset veryfast -b:v ${BIT:-8M} -maxrate ${MAX:-11M} -bufsize 16M -pix_fmt yuv420p -c:a copy -movflags +faststart "$T/$2.mp4"
B=$(stat -c %s "$T/$2.mp4"); [ "$B" -lt 95000000 ] || { echo "HATA: dosya cok buyuk $B"; exit 1; }
cd "$T"; git init -q -b "$D"; git config user.name "$(git -C "$K" log -1 --format=%an)"; git config user.email "$(git -C "$K" log -1 --format=%ae)"
git add "$2.mp4"; git commit -q -m "video: $2"; git push -q -f "$U" "$D"
R=$(echo "$U" | sed 's#.*github.com[/:]##;s#\.git$##'); L="https://raw.githubusercontent.com/$R/$(git rev-parse HEAD)/$2.mp4"
sleep 4; curl -sI -o /dev/null -w "durum %{http_code}\n" "$L"; echo "boyut $B"; echo "LINK $L"
