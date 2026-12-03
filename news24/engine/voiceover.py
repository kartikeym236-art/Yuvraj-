"""Align a human voiceover recording to the script, line by line and word by word.

The recording is transcribed with faster-whisper (word timestamps). The script's
words are then matched to the transcript, so each script line gets the time the
narrator actually says it, even with retakes, pauses or small wording changes.
"""
from __future__ import annotations

import difflib
import json
import os
import re
import subprocess

import numpy as np

MODEL = os.environ.get("NEWS24_ASR_MODEL", "small.en")


def _norm(w):
    w = w.lower().replace("’", "'")
    w = re.sub(r"[^a-z0-9%']+", "", w)
    return w.strip("'")


def _tokens(text):
    return [t for t in text.split() if _norm(t)]


def transcribe(path):
    cache = path + f".{MODEL}.words.json"
    if os.path.exists(cache) and os.path.getmtime(cache) > os.path.getmtime(path):
        with open(cache) as f:
            return [tuple(w) for w in json.load(f)]
    from faster_whisper import WhisperModel
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ac", "1", "-ar", "16000", "-"],
                         capture_output=True, check=True).stdout
    audio = np.frombuffer(raw, np.float32)
    model = WhisperModel(MODEL, compute_type="int8")
    segs, _ = model.transcribe(audio, word_timestamps=True, vad_filter=True, language="en")
    words = [(w.start, w.end, w.word.strip()) for s in segs for w in s.words]
    with open(cache, "w") as f:
        json.dump(words, f)
    return words


def align(path, lines):
    """lines: list of script strings in spoken order.
    Returns one dict per line: start, end (seconds in the recording) and
    words [(start, end, script_word)] with every script word timed."""
    trans = transcribe(path)
    if not trans:
        raise RuntimeError("no speech found in the voiceover")
    t_norm = [_norm(w[2]) for w in trans]
    s_tok, s_line = [], []
    for li, line in enumerate(lines):
        for tok in _tokens(line):
            s_tok.append(tok)
            s_line.append(li)
    s_norm = [_norm(t) for t in s_tok]

    # map script tokens -> transcript tokens. Use the LAST good take: matching on
    # the reversed sequences prefers later occurrences when a line was repeated.
    sm = difflib.SequenceMatcher(None, s_norm[::-1], t_norm[::-1], autojunk=False)
    match = {}
    n_s, n_t = len(s_norm), len(t_norm)
    for a, b, size in sm.get_matching_blocks():
        for k in range(size):
            match[n_s - 1 - (a + k)] = n_t - 1 - (b + k)

    # time every script token: matched ones directly, others interpolated
    times = [None] * n_s
    for si, ti in match.items():
        times[si] = (trans[ti][0], trans[ti][1])
    known = [i for i, v in enumerate(times) if v is not None]
    if not known:
        raise RuntimeError("voiceover doesn't match the script")
    for i in range(n_s):
        if times[i] is not None:
            continue
        prev = max([k for k in known if k < i], default=None)
        nxt = min([k for k in known if k > i], default=None)
        if prev is None:
            t = max(0.0, times[nxt][0] - 0.3 * (nxt - i))
            times[i] = (t, t + 0.25)
        elif nxt is None:
            t = times[prev][1] + 0.3 * (i - prev - 1)
            times[i] = (t, t + 0.25)
        else:
            a, b = times[prev][1], times[nxt][0]
            f = (i - prev) / (nxt - prev)
            t = a + (b - a) * f
            times[i] = (t, t + max(0.1, (b - a) / (nxt - prev) * 0.8))

    out = []
    for li in range(len(lines)):
        idx = [i for i in range(n_s) if s_line[i] == li]
        if not idx:
            prev_end = out[-1]["end"] if out else 0.0
            out.append(dict(start=prev_end, end=prev_end + 0.5, words=[], matched=0.0))
            continue
        words = [(times[i][0], times[i][1], s_tok[i]) for i in idx]
        # keep words monotonic
        fixed, last = [], 0.0
        for (a, b, w) in words:
            a = max(a, last)
            b = max(b, a + 0.05)
            fixed.append((a, b, w))
            last = a
        matched = sum(1 for i in idx if i in match) / len(idx)
        out.append(dict(start=fixed[0][0], end=fixed[-1][1], words=fixed, matched=matched))
    return out
