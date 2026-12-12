#!/bin/bash
# uso: bash encode.sh <W> <pasta_destino>  -> codifica src/conn_<i>.mp4 e src/conn_<i>-m.mp4 para a página
W="$1"; OUT="$2"; mkdir -p "$OUT"
enc()  { ffmpeg -v error -y -i "$1" -an -vf "unsharp=5:5:0.8:5:5:0.0" -c:v libx264 -preset slow -crf 20 -pix_fmt yuv420p \
         -g 8 -keyint_min 8 -sc_threshold 0 -movflags +faststart "$2" && echo "enc  $(basename "$2") $(du -h "$2" | cut -f1)"; }
encm() { ffmpeg -v error -y -i "$1" -an -vf "scale=720:-2,unsharp=5:5:0.6:5:5:0.0" -c:v libx264 -preset slow -crf 23 -pix_fmt yuv420p \
         -g 4 -keyint_min 4 -sc_threshold 0 -movflags +faststart "$2" && echo "encm $(basename "$2") $(du -h "$2" | cut -f1)"; }
for i in 1 2 3 4; do
  [ -f "$W/src/conn_$i.mp4" ]   && enc  "$W/src/conn_$i.mp4"   "$OUT/conn$i.mp4"
  [ -f "$W/src/conn_$i-m.mp4" ] && encm "$W/src/conn_$i-m.mp4" "$OUT/conn$i-m.mp4"
done
