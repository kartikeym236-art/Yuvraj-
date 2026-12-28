"""Phrase captions: 3 words at a time on one line, the spoken word turns yellow.

Used by {"captions": "phrase"}. Groups never cross a scene or a sentence end, so a
caption always belongs to the image on screen. Long groups shrink to fit max_w.
"""
import re
from pathlib import Path
from fontTools.ttLib import TTFont
from PIL import ImageFont, features

FONTS = Path(__file__).parent / "fonts"


def width(text, size, file="NotoSansDevanagari-Black.ttf", _c={}):
    assert features.check("raqm"), "Pillow needs raqm to measure Devanagari"
    if file not in _c:
        t = TTFont(FONTS / file); o = t["OS/2"]
        _c[file] = (ImageFont.truetype(str(FONTS / file), 1000), t["head"].unitsPerEm / (o.usWinAscent + o.usWinDescent))
    f, k = _c[file]                       # libass sizes a font by its line height, not its em
    return f.getlength(text) * size * k / 1000


def groups(words, breaks, n=3):
    """words: display strings; breaks: indexes after which a group must end."""
    runs, cur = [], []
    for i, w in enumerate(words):
        cur.append(i)
        if i in breaks or re.search(r"[.!?\u0964,][\"”'’]*$", w):
            runs.append(cur); cur = []
    if cur: runs.append(cur)
    out = []
    for r in runs:
        while r:
            k = 2 if len(r) == 4 else min(n, len(r))   # 4 left: 2 + 2, not 3 + a lone word
            out.append(r[:k]); r = r[k:]
    return out
