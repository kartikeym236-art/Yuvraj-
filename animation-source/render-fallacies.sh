#!/bin/bash
# usage: render-fallacies.sh NN V   (reel number 01..10, variant 1|2)
# renders the reel's frames, then mixes the tightened voice with the music bed (from its first spike) and muxes.
set -e
NN=$1; V=$2
cd "$(dirname "$0")"
VOICE=${VOICE_DIR:-/tmp/claude-0/s/087737619206/scratchpad/fall}/reel$NN.wav
MUSIC=${MUSIC:-/root/.claude/uploads/8e032394-d90c-5d23-b5ee-891db11ff7a2/ce580e36-Me_And_The_Devil_InstrumentalMP3_160K.mp3}
MSTART=${MSTART:-5.5}; MGAIN=${MGAIN:--29dB}
NAMES=(x straw-man ad-hominem false-dilemma slippery-slope bandwagon appeal-to-authority post-hoc sunk-cost gamblers-fallacy red-herring)
NAME=$NN-${NAMES[$((10#$NN))]}
OUT=../output/fallacies/style-$V/$NAME.mp4
TMP=/tmp/claude-0/s/087737619206/scratchpad/rf; mkdir -p $TMP
L=$(node -e "const s=require('fs').readFileSync('reels/reel${NN}_words.js','utf8'); console.log((+s.match(/REEL_DUR\s*=\s*([\d.]+)/)[1]+1.2).toFixed(3))")
[ -n "$REMIX" ] && [ -f $TMP/v_${NN}_$V.mp4 ] || PAGE="reels/r$NN.html?v=$V" node render.js $TMP/v_${NN}_$V.mp4 30 0 $L
FO=$(python3 -c "print($L-2.5)")
ffmpeg -v error -y -i $TMP/v_${NN}_$V.mp4 -i "$VOICE" -ss $MSTART -i "$MUSIC" -filter_complex \
"[1:a]aresample=44100,aformat=channel_layouts=stereo,apad,asplit=2[v][sc];[2:a]aresample=44100,aformat=channel_layouts=stereo,volume=$MGAIN,afade=t=in:d=0.03,afade=t=out:st=$FO:d=2.5[m];[m][sc]sidechaincompress=threshold=0.05:ratio=3:attack=20:release=350[md];[v][md]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.95,atrim=0:$L[a]" \
-map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -t $L -movflags +faststart $OUT
echo "done $OUT"
