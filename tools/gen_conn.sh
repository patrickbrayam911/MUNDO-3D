#!/bin/bash
# uso: bash gen_conn.sh <W> <i> <de> <para> <pro|std> <16:9|9:16> <sufixo: "" ou "-m">
W="$1"; i="$2"; a="$3"; b="$4"; mode="$5"; ar="$6"; sfx="$7"
out="$W/src/conn_$i$sfx"
higgsfield generate create kling3_0 --prompt "$(cat "$W/prompts/conn_$i$sfx.txt")" \
  --start-image "$W/src/scene_$a$sfx.png" --end-image "$W/src/scene_$b$sfx.png" \
  --mode "$mode" --sound off --duration 5 --aspect_ratio "$ar" \
  --wait --wait-timeout 25m --json > "$out.json" 2> "$out.err"
url=$(python -I -c "import json,sys;d=json.load(open(sys.argv[1],encoding='utf-8'));d=d[0] if isinstance(d,list) else d;print(d.get('result_url') or '')" "$out.json" 2>/dev/null)
if [ -n "$url" ] && curl -fsSL "$url" -o "$out.mp4"; then echo "conn $i$sfx ok"; else echo "conn $i$sfx FAIL"; fi
