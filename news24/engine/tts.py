"""Narration. Default: free Microsoft neural voice via edge-tts (placeholder).

Swap in another provider by implementing `synth(text, out_path)`; everything
else only needs the resulting audio file and its duration.
"""
from __future__ import annotations

import asyncio
import hashlib
import json
import os
import subprocess

if os.path.exists("/root/.ccr/ca-bundle.crt"):
    os.environ.setdefault("SSL_CERT_FILE", "/root/.ccr/ca-bundle.crt")

VOICE = os.environ.get("NEWS24_VOICE", "en-US-AndrewNeural")
RATE = os.environ.get("NEWS24_RATE", "+6%")
HERE = os.path.dirname(os.path.abspath(__file__))
CACHE = os.path.join(HERE, "..", "assets", "cache", "tts")


def _edge(text, out):
    import edge_tts
    proxy = os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy")

    async def go():
        await edge_tts.Communicate(text, VOICE, rate=RATE, proxy=proxy).save(out)

    for attempt in range(4):
        try:
            asyncio.run(go())
            if os.path.getsize(out) > 0:
                return
        except Exception:  # noqa: BLE001
            if attempt == 3:
                raise


def _edge_words(text, out):
    """Synthesize and return word timings [(start_s, end_s, word), ...]."""
    import edge_tts
    proxy = os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy")

    async def go():
        words, audio = [], bytearray()
        c = edge_tts.Communicate(text, VOICE, rate=RATE, proxy=proxy, boundary="WordBoundary")
        async for ch in c.stream():
            if ch["type"] == "audio":
                audio.extend(ch["data"])
            elif ch["type"] == "WordBoundary":
                st = ch["offset"] / 1e7
                words.append((st, st + ch["duration"] / 1e7, ch["text"]))
        with open(out, "wb") as f:
            f.write(audio)
        return words

    for attempt in range(4):
        try:
            words = asyncio.run(go())
            if os.path.getsize(out) > 0 and words:
                return words
        except Exception:  # noqa: BLE001
            if attempt == 3:
                raise
    raise RuntimeError("no word timings returned")


def synth_words(text: str):
    """Like synth() but also returns word timings (cached alongside the audio)."""
    os.makedirs(CACHE, exist_ok=True)
    h = hashlib.sha1(f"{VOICE}|{RATE}|{text}|w".encode()).hexdigest()[:16]
    out = os.path.join(CACHE, f"{h}.mp3")
    meta = out + ".words.json"
    if not (os.path.exists(out) and os.path.exists(meta)):
        words = _edge_words(text, out)
        with open(meta, "w") as f:
            json.dump(words, f)
    with open(meta) as f:
        words = [tuple(w) for w in json.load(f)]
    return out, duration(out), words


def duration(path) -> float:
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                        "-of", "csv=p=0", path], capture_output=True, text=True, check=True)
    return float(r.stdout.strip())


def synth(text: str) -> tuple[str, float]:
    os.makedirs(CACHE, exist_ok=True)
    h = hashlib.sha1(f"{VOICE}|{RATE}|{text}".encode()).hexdigest()[:16]
    out = os.path.join(CACHE, f"{h}.mp3")
    if not os.path.exists(out) or os.path.getsize(out) == 0:
        _edge(text, out)
    return out, duration(out)
