#!/bin/bash
# usage: render.sh KEY NAME   -> output/NAME.mp4 (style 1 captions, music bed ducked under the voice)
# env: NOMUSIC=1 voice only; REMIX=1 reuse the last silent render; MUSIC, MSTART (5.5), MGAIN (-29dB)
set -e
KEY=$1; NAME=$2; D=$(cd "$(dirname "$0")/.." && pwd); cd $D/engine
VOICE=voice/$KEY.wav; MUSIC=${MUSIC:-$D/assets/music.mp3}; MSTART=${MSTART:-5.5}; MGAIN=${MGAIN:--29dB}
OUT=${OUT_DIR:-$D/output}/$NAME.mp4; mkdir -p "$(dirname "$OUT")" build
L=$(node -e "const s=require('fs').readFileSync('reels/${KEY}_words.js','utf8'); console.log((+s.match(/REEL_DUR\s*=\s*([\d.]+)/)[1]+1.2).toFixed(3))")
V=build/v_$KEY.mp4
[ -n "$REMIX" ] && [ -f $V ] || PAGE="reels/$KEY.html?v=1" node render.js $V 30 0 $L
ENC="-c:v libx264 -preset slow -b:v 9M -maxrate 11M -bufsize 22M -pix_fmt yuv420p"
if [ -n "$NOMUSIC" ]; then
  ffmpeg -v error -y -i $V -i $VOICE -filter_complex "[1:a]aresample=44100,aformat=channel_layouts=stereo,apad,alimiter=limit=0.95,atrim=0:$L[a]" -map 0:v -map "[a]" $ENC -c:a aac -b:a 192k -t $L -movflags +faststart "$OUT"
else
  FO=$(python3 -c "print($L-2.5)")
  ffmpeg -v error -y -i $V -i $VOICE -ss $MSTART -i "$MUSIC" -filter_complex \
  "[1:a]aresample=44100,aformat=channel_layouts=stereo,apad,asplit=2[v][sc];[2:a]aresample=44100,aformat=channel_layouts=stereo,volume=$MGAIN,afade=t=in:d=0.03,afade=t=out:st=$FO:d=2.5[m];[m][sc]sidechaincompress=threshold=0.05:ratio=3:attack=20:release=350[md];[v][md]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.95,atrim=0:$L[a]" \
  -map 0:v -map "[a]" $ENC -c:a aac -b:a 192k -t $L -movflags +faststart "$OUT"
fi
echo "done $OUT"
