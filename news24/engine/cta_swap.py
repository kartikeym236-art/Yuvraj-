"""Make the "subscribe" voiceover: splice the user's subscribe clip over the outro's "Follow".

    python3 engine/cta_swap.py voiceover.mp3 assets/voice/subscribe.mp3 voiceover-subscribe.mp3

Finds the last "Follow" in the recording (faster-whisper word times, refined on the
waveform). If the clip is a whole line ("Subscribe for your daily world briefing") it
replaces the whole outro line; if it is just the word, it replaces only "Follow". The
clip is trimmed of silence and level-matched to the narration around it.
"""
from __future__ import annotations

import os
import subprocess
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import voiceover  # noqa: E402

SR = 44100
WIN = int(0.01 * SR)  # 10 ms energy frames


def decode(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"],
                         check=True, capture_output=True).stdout
    return np.frombuffer(raw, np.float32).copy()


def energy(x):
    n = len(x) // WIN
    return np.sqrt((x[:n * WIN].reshape(n, WIN) ** 2).mean(1) + 1e-12)


def word(w):
    return voiceover._norm(w[2])


def onset(x, a, b, thr, run=5):
    """Start of the first stretch of `run` frames louder than thr in [a, b) seconds
    (a breath or click is too short to count)."""
    e = energy(x)
    i0, i1 = int(a * 100), min(int(b * 100), len(e))
    for i in range(i0, i1):
        if (e[i:i + run] > thr).all():
            j = i
            while j > i0 and e[j - 1] > thr * 0.25:  # back up to the soft start of the word
                j -= 1
            return j / 100
    return a


def dip(x, a, b):
    """Quietest 10 ms frame in [a, b) seconds (boundary between two words)."""
    e = energy(x)
    i0, i1 = int(a * 100), min(int(b * 100), len(e))
    return (i0 + int(np.argmin(e[i0:i1]))) / 100


def trim(x, thr):
    e = energy(x)
    on = np.where(e > thr)[0]
    if not len(on):
        return x
    a = max(0, on[0] * WIN - int(0.03 * SR))
    b = min(len(x), (on[-1] + 1) * WIN + int(0.06 * SR))
    return x[a:b]


def fade(x, ms=12):
    n = min(len(x) // 2, int(ms / 1000 * SR))
    r = np.linspace(0, 1, n, dtype=np.float32)
    x = x.copy()
    x[:n] *= r
    x[-n:] *= r[::-1]
    return x


def main(vo_path, clip_path, out):
    vo, clip = decode(vo_path), decode(clip_path)
    words = voiceover.transcribe(vo_path)
    clip_words = [voiceover._norm(w[2]) for w in voiceover.transcribe(clip_path)]
    idx = max(i for i, w in enumerate(words) if word(w) == "follow")
    speech_thr = np.percentile(energy(vo), 70) * 0.3
    prev_end = words[idx - 1][1] if idx else 0.0
    start = onset(vo, prev_end, words[idx][1] + 0.3, speech_thr) - 0.02
    full_line = len(clip_words) > 2
    if full_line:
        end = words[-1][1] + 0.08 if idx < len(words) - 1 else words[idx][1]
    else:
        nxt_end = words[idx + 1][1] if idx + 1 < len(words) else words[idx][1] + 0.4
        end = dip(vo, max(words[idx][1] - 0.05, start + 0.2), nxt_end + 0.05)
    c = trim(clip, np.percentile(energy(clip), 70) * 0.12)
    seg = vo[int(start * SR):int(end * SR)]
    gain = np.sqrt((seg ** 2).mean() + 1e-12) / np.sqrt((c ** 2).mean() + 1e-12)
    c = fade(c * min(gain, 4.0))
    gap = np.zeros(int((0.0 if full_line else 0.04) * SR), np.float32)
    head = fade(vo[:int(start * SR)])
    tail = vo[int(end * SR):]
    res = np.concatenate([head, c, gap, tail]) if not full_line else np.concatenate([head, c, tail])
    res = np.clip(res, -1, 1)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ac", "1", "-ar", str(SR), "-i", "-",
                    "-c:a", "libmp3lame", "-b:a", "192k", out], input=res.tobytes(), check=True)
    print(f"replaced {start:.2f}-{end:.2f}s ({'whole line' if full_line else 'word'}) with "
          f"{len(c) / SR:.2f}s clip, gain {gain:.2f}; wrote {out} ({len(res) / SR:.2f}s)")


if __name__ == "__main__":
    if len(sys.argv) != 4:
        sys.exit(__doc__)
    main(*sys.argv[1:])
