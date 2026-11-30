#!/usr/bin/env bash
# Final master for one composition: lossless PNG frames at 1080p60, then a controlled H.264 encode.
# Usage (from remotion-epigraph/):  bash scripts/final.sh Epigraph <out.mp4>
# Why not `remotion render` straight to mp4: x264 defaults put a keyframe every 250 frames and
# re-refine static text every frame, which makes held text "pop" or shimmer. Here: one GOP for the
# whole clip, no adaptive quantization / psy / mbtree, CRF 10 → static holds change by ≤ 1/255.
# Never run while CML is running.
set -euo pipefail
COMP="$1"; OUT="$2"; TMP="out/final_png_${COMP}"
rm -rf "$TMP"
npx remotion render src/index.ts "$COMP" "$TMP" --sequence --image-format=png --props='{"fps":60}' --gl=angle --concurrency=4 --log=error
N=$(ls "$TMP" | wc -l)
PAD=$(ls "$TMP" | head -1 | sed -E 's/element-([0-9]+)\.png/\1/' | tr -d '\n' | wc -c)
npx remotion ffmpeg -hide_banner -loglevel error -y -framerate 60 -i "$TMP/element-%0${PAD}d.png" \
  -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" \
  -c:v libx264 -preset slow -crf 10 \
  -x264-params "keyint=${N}:min-keyint=${N}:scenecut=0:aq-mode=0:psy=0:mbtree=0:colorprim=bt709:transfer=bt709:colormatrix=bt709:range=tv" \
  -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv \
  -movflags +faststart -an "$OUT"
echo "wrote $OUT ($N frames)"
