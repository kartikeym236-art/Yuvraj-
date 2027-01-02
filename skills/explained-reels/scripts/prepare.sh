#!/bin/bash
# usage: prepare.sh KEY VOICE.mp3 SCRIPT.txt
# -> engine/voice/KEY.wav, engine/reels/KEY_words.js, engine/reels/KEY.html; prints the word timeline.
set -e
KEY=$1; VO=$2; SCRIPT=$3; D=$(cd "$(dirname "$0")/.." && pwd); E=$D/engine
WD=$(mktemp -d); mkdir -p $E/voice
ffmpeg -v error -y -i "$VO" -ac 1 -ar 16000 -f f32le $WD/vo16.f32
ffmpeg -v error -y -i "$VO" -ac 2 -ar 44100 -f f32le $WD/vo44.f32
python3 $D/scripts/transcribe.py $WD/vo16.f32 $WD/words.json 2>/dev/null
python3 $D/scripts/prep_voice.py $WD "$SCRIPT" $KEY $E/voice/$KEY.wav $E/reels/${KEY}_words.js
cat > $E/reels/$KEY.html <<H
<!DOCTYPE html><html><head><meta charset="utf-8"><style>html,body{margin:0;background:#000}canvas{display:block}</style></head>
<body><canvas id="c" width="1080" height="1920"></canvas><script src="${KEY}_words.js"></script><script src="../noir-lib.js"></script><script src="fv-kit.js"></script><script src="$KEY.js"></script></body></html>
H
rm -rf $WD
