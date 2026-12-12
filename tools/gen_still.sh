#!/bin/bash
# uso: bash gen_still.sh <W> <nome>   -> gera src/still_<nome>.png (gpt_image_2, 16:9, 2k, high)
W="$1"; n="$2"
higgsfield generate create gpt_image_2 --prompt "$(cat "$W/prompts/still_$n.txt")" \
  --aspect_ratio 16:9 --resolution 2k --quality high --wait --wait-timeout 15m --json \
  > "$W/src/still_$n.json" 2> "$W/src/still_$n.err"
url=$(python -I -c "import json,sys;d=json.load(open(sys.argv[1],encoding='utf-8'));d=d[0] if isinstance(d,list) else d;print(d.get('result_url') or '')" "$W/src/still_$n.json" 2>/dev/null)
if [ -n "$url" ] && curl -fsSL "$url" -o "$W/src/still_$n.png"; then echo "still $n ok"; else echo "still $n FAIL"; fi
