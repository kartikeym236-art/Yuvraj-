"""Shorten pauses > 0.55s (keep 0.225s each side) and cut all leading silence so speech starts at 0."""
import json, subprocess, sys
src, words_json, out = sys.argv[1:4]
w = json.load(open(words_json))
dur = float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",src]))
keep, t = [], 0.0
for i in range(len(w) - 1):
    a, b = w[i][1], w[i + 1][0]
    if b - a > 0.55:
        keep.append((t, a + 0.225)); t = b - 0.225
keep.append((t, dur))
parts = "".join(f"[0:a]atrim={s:.3f}:{e:.3f},asetpts=PTS-STARTPTS,afade=t=in:d=0.015,afade=t=out:st={max(0,e-s-0.015):.3f}:d=0.015[a{i}];" for i, (s, e) in enumerate(keep))
fc = parts + "".join(f"[a{i}]" for i in range(len(keep))) + f"concat=n={len(keep)}:v=0:a=1,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.02[o]"
subprocess.run(["ffmpeg","-loglevel","error","-y","-i",src,"-filter_complex",fc,"-map","[o]","-c:a","libmp3lame","-b:a","128k",out], check=True)
print(len(keep) - 1, "pauses cut")
