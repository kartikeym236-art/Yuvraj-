"""Turn a story spec (JSON) into a vertical news-briefing video.

    python3 engine/render.py spec.json out.mp4 [--preview 3.5,12,40] [--workers N]
"""
from __future__ import annotations

import argparse
import os as _os
import sys as _sys
if "--landscape" in _sys.argv:  # geo reads this at import
    _os.environ["NEWS24_ASPECT"] = "16:9"
import json
import math
import multiprocessing as mp
import os
import re
import subprocess
import sys
import tempfile

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import geo  # noqa: E402
import tts  # noqa: E402
from geo import Cam, H, W, D2R, LANDSCAPE  # noqa: E402

FPS = 30
FONT_DIR = os.path.join(geo.ASSETS, "fonts")
YELLOW = (255, 197, 49)
RED = (255, 59, 59)
COLORS = {"red": (255, 59, 59), "blue": (95, 165, 255), "yellow": (255, 197, 49),
          "green": (70, 220, 140), "orange": (255, 140, 40), "white": (240, 240, 245)}
MARGIN = 64 if LANDSCAPE else 52
DEFAULT_FLAGS = ["in", "us", "gb", "jp", "fr", "de", "it", "es", "br", "ca", "au", "kr", "ae", "mx"]
FLAG_DIR = os.path.join(ROOT_DIR, "assets", "flags")


# ------------------------------------------------------------------ easing
def clamp(x, a=0.0, b=1.0):
    return a if x < a else b if x > b else x


def ease_io(u):
    u = clamp(u)
    return 4 * u ** 3 if u < 0.5 else 1 - (-2 * u + 2) ** 3 / 2


def ease_out(u):
    u = clamp(u)
    return 1 - (1 - u) ** 3


def ease_back(u):
    u = clamp(u)
    c1, c3 = 1.9, 2.9
    return 1 + c3 * (u - 1) ** 3 + c1 * (u - 1) ** 2


def life(t, t0, t1, fin=0.35, fout=0.3):
    """opacity of an element alive in [t0,t1]."""
    if t < t0 or t > t1:
        return 0.0
    return min(ease_out((t - t0) / fin), ease_out((t1 - t) / fout) if t1 < 1e8 else 1.0)


# ------------------------------------------------------------------ text helpers
_fonts = {}


def font(size, weight="Bold"):
    k = (size, weight)
    if k not in _fonts:
        _fonts[k] = ImageFont.truetype(os.path.join(FONT_DIR, f"Poppins-{weight}.ttf"), size)
    return _fonts[k]


def text_w(s, f, spacing=0):
    if not s:
        return 0
    return f.getlength(s) + spacing * (len(s) - 1)


def draw_spaced(d, xy, s, f, fill, spacing=0):
    x, y = xy
    if spacing == 0:
        d.text((x, y), s, font=f, fill=fill)
        return
    for ch in s:
        d.text((x, y), ch, font=f, fill=fill)
        x += f.getlength(ch) + spacing


def wrap(s, f, maxw):
    words, lines, cur = s.split(), [], ""
    for w_ in words:
        t = (cur + " " + w_).strip()
        if text_w(t.replace("[", "").replace("]", ""), f) <= maxw or not cur:
            cur = t
        else:
            lines.append(cur)
            cur = w_
    if cur:
        lines.append(cur)
    return lines


def rich(d, xy, s, f, base=(255, 255, 255), hl=YELLOW):
    """Draw text where [bracketed] parts are highlighted."""
    x, y = xy
    for part in re.split(r"(\[[^\]]*\])", s):
        if not part:
            continue
        col = hl if part.startswith("[") else base
        part = part.strip("[]")
        d.text((x, y), part, font=f, fill=col)
        x += f.getlength(part)


def paste(img, patch, x, y, alpha=1.0):
    if alpha <= 0.003:
        return
    if alpha < 0.999:
        a = patch.getchannel("A").point(lambda v: int(v * alpha))
        patch = patch.copy()
        patch.putalpha(a)
    img.alpha_composite(patch, (int(round(x)), int(round(y))))


def shadowed(patch, radius=6, strength=170):
    """Add a soft dark shadow under an RGBA patch (for legibility on maps)."""
    pad = radius * 3
    w, h = patch.size
    out = Image.new("RGBA", (w + 2 * pad, h + 2 * pad), (0, 0, 0, 0))
    sh = Image.new("RGBA", out.size, (0, 0, 0, 0))
    a = Image.new("L", out.size, 0)
    a.paste(patch.getchannel("A"), (pad, pad))
    a = a.filter(ImageFilter.GaussianBlur(radius)).point(lambda v: min(255, int(v * strength / 100)))
    sh.putalpha(a)
    out.alpha_composite(sh)
    out.alpha_composite(patch, (pad, pad))
    return out, pad


_patch_cache = {}


def cached(key, fn):
    if key not in _patch_cache:
        _patch_cache[key] = fn()
    return _patch_cache[key]


# ------------------------------------------------------------------ static layers
def gradients():
    def make():
        y = np.arange(H, dtype=np.float32)
        top = np.clip(1 - y / (300 if LANDSCAPE else 430), 0, 1) ** 1.6 * 0.92
        bot = np.clip((y - H * 0.72) / (H * 0.28), 0, 1) ** 1.5 * 0.65
        a = np.maximum(top, bot)
        arr = np.zeros((H, W, 4), np.uint8)
        arr[..., 0], arr[..., 1], arr[..., 2] = 4, 7, 16
        arr[..., 3] = (a * 255).astype(np.uint8)[:, None]
        return Image.fromarray(arr, "RGBA")
    return cached("grad", make)


# ------------------------------------------------------------------ UI patches
def header_patch(kicker, title):
    def make():
        f_k, f_t = font(15, "Bold"), font(40, "ExtraBold")
        lines = wrap(title, f_t, 520)
        h = 26 + len(lines) * 46
        img = Image.new("RGBA", (W - MARGIN, h), (0, 0, 0, 0))
        d = ImageDraw.Draw(img)
        d.ellipse((0, 7, 7, 14), fill=RED)
        draw_spaced(d, (14, 0), kicker.upper(), f_k, (225, 228, 236), 1.6)
        for i, ln in enumerate(lines):
            d.text((0, 20 + i * 46), ln, font=f_t, fill=(255, 255, 255))
        return img
    return cached(("hdr", kicker, title), make)


def sub_patch(sub):
    def make():
        f = font(23, "SemiBold")
        img = Image.new("RGBA", (W - MARGIN, 36), (0, 0, 0, 0))
        rich(ImageDraw.Draw(img), (0, 0), sub, f)
        return img
    return cached(("sub", sub), make)


def label_patch(text, size=30):
    def make():
        f = font(size, "ExtraBold")
        sp = size * 0.16
        w = int(text_w(text, f, sp)) + 4
        img = Image.new("RGBA", (w, int(size * 1.5)), (0, 0, 0, 0))
        draw_spaced(ImageDraw.Draw(img), (2, 0), text, f, (255, 255, 255), sp)
        return shadowed(img, 7, 230)
    return cached(("lbl", text, size), make)


def pin_text_patch(name, sub):
    def make():
        f1, f2 = font(21, "SemiBold"), font(14, "Medium")
        w = int(max(text_w(name, f1), text_w(sub or "", f2))) + 8
        img = Image.new("RGBA", (w, 52), (0, 0, 0, 0))
        d = ImageDraw.Draw(img)
        d.text(((w - text_w(name, f1)) / 2, 0), name, font=f1, fill=(255, 255, 255))
        if sub:
            d.text(((w - text_w(sub, f2)) / 2, 28), sub, font=f2, fill=(190, 196, 210))
        return shadowed(img, 6, 220)
    return cached(("pin", name, sub), make)


def badge_patch(text, color=RED):
    def make():
        f = font(18, "Bold")
        sp = 2.0
        tw = text_w(text.upper(), f, sp)
        w, h = int(tw + 36), 40
        img = Image.new("RGBA", (w + 4, h + 4), (0, 0, 0, 0))
        d = ImageDraw.Draw(img)
        d.rounded_rectangle((2, 2, w + 1, h + 1), radius=7, fill=color + (255,), outline=(255, 255, 255), width=2)
        draw_spaced(d, (2 + 18, 2 + 7), text.upper(), f, (255, 255, 255), sp)
        return shadowed(img, 8, 160)
    return cached(("badge", text, color), make)


def stat_patch(value, caption):
    f_v, f_c = font(88, "ExtraBold"), font(17, "Bold")
    vw = text_w(value, f_v)
    cw = text_w(caption.upper(), f_c, 1.2)
    w = int(max(vw, cw + 30)) + 10
    img = Image.new("RGBA", (w, 160), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    d.text(((w - vw) / 2, 0), value, font=f_v, fill=YELLOW)
    bx0 = (w - cw - 30) / 2
    d.rectangle((bx0, 112, bx0 + cw + 30, 146), fill=(8, 12, 24, 235))
    d.rectangle((bx0, 112, bx0 + 4, 146), fill=RED)
    draw_spaced(d, (bx0 + 17, 117), caption.upper(), f_c, (255, 255, 255), 1.2)
    return shadowed(img, 10, 200)


def panel_patch(stats, footer):
    def make():
        f_v, f_c, f_f = font(52, "ExtraBold"), font(14, "Medium"), font(16, "SemiBold")
        cols = len(stats)
        cw = 230 if cols > 1 else 330
        w = cw * cols + 30
        h = 128 + (44 if footer else 0)
        img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
        d = ImageDraw.Draw(img)
        d.rounded_rectangle((0, 0, w - 1, h - 1), radius=12, fill=(10, 14, 28, 215), outline=(255, 255, 255, 40), width=1)
        for i, s in enumerate(stats):
            cx = 15 + cw * i + cw / 2
            v, c = s[0], s[1]
            d.text((cx - text_w(v, f_v) / 2, 14), v, font=f_v, fill=(255, 255, 255))
            d.text((cx - text_w(c, f_c) / 2, 86), c, font=f_c, fill=(190, 196, 210))
        if footer:
            d.line((24, 122, w - 24, 122), fill=(255, 255, 255, 40), width=1)
            d.text(((w - text_w(footer, f_f)) / 2, 132), footer, font=f_f, fill=(255, 255, 255))
        return shadowed(img, 12, 150)
    return cached(("panel", json.dumps(stats), footer), make)


def photo_caption_patch(archive, title, place, tag):
    def make():
        f_a, f_t, f_p, f_g = font(13, "SemiBold"), font(34, "ExtraBold"), font(16, "Medium"), font(15, "Bold")
        img = Image.new("RGBA", (W - MARGIN, 140), (0, 0, 0, 0))
        d = ImageDraw.Draw(img)
        y = 0
        if archive:
            draw_spaced(d, (0, y), archive.upper(), f_a, (200, 205, 215), 1.2)
            y += 22
        d.text((0, y), title, font=f_t, fill=(255, 255, 255))
        y += 46
        if place:
            d.text((0, y), place, font=f_p, fill=(220, 224, 232))
            y += 26
        if tag:
            tw = text_w(tag, f_g)
            d.rectangle((0, y + 2, tw + 16, y + 28), fill=YELLOW)
            d.text((8, y + 3), tag, font=f_g, fill=(20, 20, 20))
        return shadowed(img, 8, 200)
    return cached(("cap", archive, title, place, tag), make)


def caption_band(yfrac):
    def make():
        y = np.arange(H, dtype=np.float32)
        c = H * yfrac + 60
        a = np.exp(-((y - c) / 170) ** 2) * 0.62
        arr = np.zeros((H, W, 4), np.uint8)
        arr[..., 0], arr[..., 1], arr[..., 2] = 4, 7, 16
        xs = np.clip(1.25 - np.arange(W) / W, 0.35, 1.0) if not LANDSCAPE else np.clip(1.15 - np.arange(W) / (W * 0.8), 0.15, 1.0)
        arr[..., 3] = (a[:, None] * xs[None, :] * 255).astype(np.uint8)
        return Image.fromarray(arr, "RGBA")
    return cached(("band", yfrac), make)


_photos = {}


def photo_focus(im):
    """Where the subject is, as (fx, fy) fractions of the image: the faces found by OpenCV
    (all of them if they fit in a portrait crop, else the biggest), or None."""
    try:
        import cv2
    except ImportError:
        return None
    g = np.asarray(im.convert("L"))
    k = 900 / max(g.shape)
    if k < 1:
        g = cv2.resize(g, (int(g.shape[1] * k), int(g.shape[0] * k)))
    else:
        k = 1.0
    faces = []
    for name in ("haarcascade_frontalface_default.xml", "haarcascade_profileface.xml"):
        cc = cv2.CascadeClassifier(cv2.data.haarcascades + name)
        mn = max(24, int(min(g.shape) * 0.06))
        for (x, y, w, h) in cc.detectMultiScale(g, 1.1, 6, minSize=(mn, mn)):
            faces.append((x / k, y / k, w / k, h / k))
    if not faces:
        return None
    big = max(f[2] for f in faces)
    faces = [f for f in faces if f[2] >= 0.45 * big]      # drop small background faces
    x0 = min(f[0] for f in faces); x1 = max(f[0] + f[2] for f in faces)
    y0 = min(f[1] for f in faces); y1 = max(f[1] + f[3] for f in faces)
    crop_w = im.height * W / H                              # width a cover-fit portrait crop keeps
    if x1 - x0 > crop_w * 0.9:
        f = max(faces, key=lambda f: f[2]); x0, x1, y0, y1 = f[0], f[0] + f[2], f[1], f[1] + f[3]
    return ((x0 + x1) / 2 / im.width, (y0 + y1) / 2 / im.height)


def load_photo(path, focus=None, zoom=1.0):
    """Cover-fit a photo into the frame. The crop is centred on `focus` ([fx, fy] fractions,
    from the spec) or else on the faces in the picture, so people are never cropped out."""
    key = (path, tuple(focus) if focus else None, zoom)
    if key not in _photos:
        im = Image.open(path).convert("RGB")
        fx, fy = focus or photo_focus(im) or (0.5, 0.5)
        # cover-fit into a slightly oversized canvas for the Ken Burns move
        tw, th = int(W * 1.12), int(H * 1.12)
        s = max(tw / im.width, th / im.height)
        if zoom < 1.0 and W < H:  # vertical only; 16:9 already fits both
            # zoom out (spec "zoom" < 1) so subjects far apart both fit; a blurred, darkened copy
            # of the photo fills the space above and below
            bg = im.resize((int(im.width * s + 1), int(im.height * s + 1)), Image.LANCZOS)
            bl, bt = (bg.width - tw) // 2, (bg.height - th) // 2
            bg = bg.crop((bl, bt, bl + tw, bt + th)).filter(ImageFilter.GaussianBlur(28))
            bg = Image.fromarray((np.asarray(bg).astype(np.float32) * 0.55).astype(np.uint8))
            s2 = s * zoom
            fg = im.resize((int(im.width * s2 + 1), int(im.height * s2 + 1)), Image.LANCZOS)
            fx, fy = focus or photo_focus(im) or (0.5, 0.5)
            l = int(np.clip(fx * fg.width - tw / 2, 0, max(0, fg.width - tw)))
            fg = fg.crop((l, 0, l + min(tw, fg.width), fg.height))
            bg.paste(fg, ((tw - fg.width) // 2, int(th * 0.56 - fg.height / 2)))
            arr = np.asarray(bg).astype(np.float32) * 0.82
            _photos[key] = Image.fromarray(arr.astype(np.uint8))
            return _photos[key]
        im = im.resize((int(im.width * s + 1), int(im.height * s + 1)), Image.LANCZOS)
        # faces sit a little above the middle of the frame
        l = int(np.clip(fx * im.width - tw / 2, 0, im.width - tw))
        t = int(np.clip(fy * im.height - th * 0.42, 0, im.height - th))
        im = im.crop((l, t, l + tw, t + th))
        arr = np.asarray(im).astype(np.float32) * 0.82
        _photos[key] = Image.fromarray(arr.astype(np.uint8))
    return _photos[key]


def bell_patch():
    def make():
        S = 4  # supersample
        w, h = 150 * S, 150 * S
        img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
        d = ImageDraw.Draw(img)
        cx = w / 2
        pts = []
        for i in range(0, 181):  # bell body outline from left rim, over top, to right rim
            a = math.pi * i / 180
            x = -math.cos(a)
            body_y = 0.95 - 0.9 * math.sin(a) ** 0.55
            flare = 1.0 + 0.25 * (1 - math.sin(a)) ** 3
            pts.append((cx + x * 46 * S * flare, 20 * S + body_y * 90 * S))
        d.polygon(pts, fill=(255, 196, 40))
        d.rounded_rectangle((cx - 60 * S, 100 * S, cx + 60 * S, 112 * S), radius=6 * S, fill=(255, 196, 40))
        d.ellipse((cx - 13 * S, 108 * S, cx + 13 * S, 132 * S), fill=(255, 196, 40))
        d.ellipse((cx - 7 * S, 6 * S, cx + 7 * S, 22 * S), fill=(255, 196, 40))
        # shading
        sh = Image.new("RGBA", (w, h), (0, 0, 0, 0))
        ImageDraw.Draw(sh).polygon([(cx + 10 * S, 20 * S), (cx + 60 * S, 20 * S), (cx + 60 * S, 112 * S), (cx + 25 * S, 112 * S)], fill=(200, 120, 0, 90))
        img = Image.composite(Image.alpha_composite(img, sh), img, img.getchannel("A"))
        return img.resize((150, 150), Image.LANCZOS)
    return cached("bell", make)


# ------------------------------------------------------------------ word captions
def flag_patch(code, d):
    """Round flag icon with a white rim and soft shadow (cached per size)."""
    def make():
        src = Image.open(os.path.join(FLAG_DIR, code + ".png")).convert("RGBA").resize((d, d), Image.LANCZOS)
        rim = 3
        out = Image.new("RGBA", (d + 2 * rim, d + 2 * rim), (0, 0, 0, 0))
        ImageDraw.Draw(out).ellipse((0, 0, out.width - 1, out.height - 1), fill=(255, 255, 255, 255))
        out.alpha_composite(src, (rim, rim))
        return shadowed(out, 7, 150)
    return cached(("flag", code, d), make)


def draw_flags(img, it, t):
    """Intro ticker: round flags pop in from the centre, glide left, and the one
    passing the centre swells slightly; edges fade out."""
    codes = it["codes"]
    n = len(codes)
    gap, d0 = 100, 78
    y = it.get("y", 250 if LANDSCAPE else 272)
    out = clamp((t - (it["t1"] - 0.35)) / 0.35)
    if out >= 1:
        return
    lay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    shift = (t - it["t0"]) * it.get("speed", 105)
    span = n * gap
    left = W / 2 - span / 2
    for i, c in enumerate(codes):
        k = i if i <= n // 2 else i - n  # first flag starts in the centre, the rest fan out both ways
        x = (W / 2 + k * gap - shift - left) % span + left
        if x < -gap or x > W + gap:
            continue
        pop = ease_back(clamp((t - it["t0"] - 0.08 * abs(k)) / 0.45))
        if pop <= 0.01:
            continue
        focus = max(0.0, 1 - abs(x - W / 2) / 130)
        d = max(8, int(d0 * pop * (1 + 0.16 * focus * focus)))
        d -= d % 2
        p, pad = flag_patch(c, d)
        edge = clamp(min(x, W - x) / 110)
        a = edge * clamp(pop) * (1 - out)
        paste(lay, p, x - p.width / 2, y - p.height / 2 - 14 * out, a)
    img.alpha_composite(lay)


def caption_chunks(words, max_words=3, max_chars=20):
    """Group word timings into short on-screen chunks: [(t0, t1, text), ...]."""
    chunks, cur = [], []
    for w in words:
        txt = " ".join(x[2] for x in cur + [w])
        if cur and (len(cur) >= max_words or len(txt) > max_chars):
            chunks.append(cur)
            cur = []
        cur.append(w)
    if cur:
        chunks.append(cur)
    out = []
    for i, c in enumerate(chunks):
        t0 = c[0][0]
        t1 = chunks[i + 1][0][0] if i + 1 < len(chunks) else c[-1][1] + 0.35
        text = " ".join(x[2] for x in c).strip(" .,;:!?")
        out.append((t0, t1, text, [x[0] for x in c]))
    return out


CAPTION_STYLE = {}  # spec "caption_style": {"font": "Anton-Regular.ttf", "size": 64, "upper": true, "highlight": "#FFD23F"}


def caption_patch_styled(text, active):
    """Display-font caption; the word being spoken is drawn in the highlight colour, or in
    "active_font" (e.g. bold) when the style sets one. "wrap" (px) breaks it into lines."""
    st = CAPTION_STYLE
    def make():
        size = st.get("size", 64)
        f = ImageFont.truetype(os.path.join(FONT_DIR, st.get("font", "Anton-Regular.ttf")), size)
        fa = ImageFont.truetype(os.path.join(FONT_DIR, st["active_font"]), size) if st.get("active_font") else f
        words = text.split()
        if st.get("upper", True):
            words = [w.upper() for w in words]
        sp = f.getlength(" ") * st.get("space", 1.0)
        ws = [max(f.getlength(w), fa.getlength(w)) for w in words]
        # break into lines
        wrap = st.get("wrap", 10 ** 6)
        lines, cur, cw = [], [], 0
        for i, ww in enumerate(ws):
            if cur and cw + sp + ww > wrap:
                lines.append(cur); cur, cw = [], 0
            cw = cw + (sp if cur else 0) + ww
            cur.append(i)
        lines.append(cur)
        stroke = st.get("stroke", 5)
        lh = int(size * st.get("line_h", 1.2))
        lw = [sum(ws[i] for i in ln) + sp * (len(ln) - 1) for ln in lines]
        w = int(max(lw)) + 2 * stroke + 24
        h = lh * (len(lines) - 1) + int(size * 1.45) + 2 * stroke
        img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
        d = ImageDraw.Draw(img)
        hl = st.get("highlight", "#FFD23F")
        fut = st.get("future")          # karaoke: words not yet spoken in this colour
        keys = st.get("keys")           # regex of key words drawn in key_color once spoken
        for li, ln in enumerate(lines):
            x = (w - lw[li]) / 2
            for i in ln:
                on = i == active
                col = hl if on else (255, 255, 255)
                if fut:
                    col = (255, 255, 255) if i <= active else fut
                    if keys and i <= active and re.fullmatch(keys, re.sub(r"[^\w'-]", "", words[i]).lower()):
                        col = st.get("key_color", "#E3262F")
                d.text((x, stroke + 4 + li * lh), words[i], font=fa if on else f, fill=col,
                       stroke_width=stroke, stroke_fill=(0, 0, 0))
                x += ws[i] + sp
        return shadowed(img, st.get("shadow", 6), 220)
    return cached(("cap_s", text, active, st.get("font"), st.get("active_font"), st.get("size")), make)


def caption_patch(text):
    def make():
        f = ImageFont.truetype(os.path.join(FONT_DIR, "DejaVuSans-Bold.ttf"), 44)
        w = int(f.getlength(text)) + 20
        img = Image.new("RGBA", (w, 64), (0, 0, 0, 0))
        ImageDraw.Draw(img).text((10, 4), text, font=f, fill=(255, 255, 255),
                                 stroke_width=2, stroke_fill=(0, 0, 0))
        return shadowed(img, 5, 260)
    return cached(("cap_w", text), make)


CAPTION_Y = 0.78  # spec "caption_y" moves word captions (e.g. below badges/panels)


def add_captions(tl, t, words):
    st = CAPTION_STYLE
    for (c0, c1, text, starts) in caption_chunks(words, st.get("max_words", 3), st.get("max_chars", 20)):
        tl.items.append(dict(type="caption", text=text, t0=t + c0, t1=t + c1, y=CAPTION_Y,
                             starts=[t + x for x in starts]))


# ------------------------------------------------------------------ timeline
class Timeline:
    def __init__(self, spec, work):
        self.spec = spec
        self.work = work
        self.items = []         # dict(type, t0, t1, ...)
        self.cam_keys = []      # (t, from_cam, to_cam, dur)
        self.headers = []       # (t0, t1, kicker, title)
        self.subs = []          # (t0, t1, text)
        self.audio = []         # (t, path)
        self.whoosh = []
        self.total = 0.0

    # camera -------------------------------------------------------------
    def cam_at(self, t):
        cam = self.cam_keys[0][2]
        hold_from = self.cam_keys[0][0]
        for (k_t, a, b, dur) in self.cam_keys:
            if t < k_t:
                break
            u = (t - k_t) / dur if dur > 0 else 1
            if u >= 1:
                cam, hold_from = b, k_t + dur
                continue
            cam, hold_from = fly(a, b, u), None
        if hold_from is not None:  # gentle creep-in while holding
            dt = min(t - hold_from, 9.0)
            cam = Cam(cam.lon, cam.lat, cam.R * math.exp(0.016 * dt), cam.cy)
        return cam

    def move_cam(self, t, to, dur):
        frm = self.cam_at(t) if self.cam_keys else to
        self.cam_keys.append((t, frm, to, dur))
        self.cam_keys.sort(key=lambda k: k[0])
        # make sure hi-res imagery exists for the destination
        half_w = W / 2 / to.R / D2R / max(math.cos(to.lat * D2R), 0.2)
        half_h = H / 2 / to.R / D2R
        if 1 / to.R / D2R < 0.03:
            geo.add_region(to.lon - half_w * 1.6, to.lat - half_h * 1.4, to.lon + half_w * 1.6,
                           to.lat + half_h * 1.4, 1 / to.R / D2R / 1.25)


def fly(a: Cam, b: Cam, u):
    e = ease_io(u)
    dlon = ((b.lon - a.lon + 180) % 360) - 180
    lon = a.lon + dlon * e
    lat = a.lat + (b.lat - a.lat) * e
    la, lb = math.log(a.R), math.log(b.R)
    # angular distance -> how far to pull back mid-flight
    ang = math.acos(clamp(math.sin(a.lat * D2R) * math.sin(b.lat * D2R) +
                          math.cos(a.lat * D2R) * math.cos(b.lat * D2R) * math.cos(dlon * D2R), -1, 1))
    lr = la + (lb - la) * e
    span = ang * min(a.R, b.R) / W  # in screen widths
    dip = clamp(math.log(1 + span) * 0.9, 0, 2.6) * math.sin(math.pi * u)
    lr = max(lr - dip, min(math.log(290 if LANDSCAPE else 430), la, lb))
    return Cam(lon, lat, math.exp(lr), a.cy + (b.cy - a.cy) * e)


def story_cam(cfg, fallback=None):
    if cfg is None:
        return fallback
    if "center" in cfg:
        lon, lat = cfg["center"]
        span = cfg.get("span", 12)
        R = cfg.get("R") or (H * 0.9 if LANDSCAPE else W * 0.9) / (span * D2R * max(math.cos(lat * D2R), 0.3))
        return Cam(lon, lat, R, cfg.get("cy", H * (0.56 if LANDSCAPE else 0.57)))
    if "focus" in cfg:
        bb = geo.country_bbox(cfg["focus"], mainland=cfg.get("mainland", True))
        cam = geo.fit_cam(*bb)
        cam.R *= cfg.get("zoom", 1.0)
        if "shift" in cfg:  # [dlon, dlat] nudge
            cam.lon += cfg["shift"][0]; cam.lat += cfg["shift"][1]
        return cam
    return fallback


class Voice:
    """Narration source: built-in TTS (lines laid out back to back) or a human
    voiceover recording aligned to the script (lines at their recorded times)."""

    LEAD = 0.0  # voice starts on the first frame (a lead-in loses viewers)

    def __init__(self, spec, tl):
        self.tl = tl
        self.lines = [spec.get("intro", {}).get("say", DEFAULT_INTRO)]
        for s in spec["stories"]:
            self.lines += [b["say"] for b in s["beats"]]
        self.lines.append(spec.get("outro", {}).get("say", DEFAULT_OUTRO))
        self.i = 0
        self.vo = spec.get("voiceover")
        self.al = None
        if self.vo:
            import voiceover
            self.al = voiceover.align(self.vo, self.lines)
            tl.audio.append((self.LEAD, self.vo))
            for line, a in zip(self.lines, self.al):
                flag = "" if a["matched"] >= 0.6 else "   <-- check: weak match"
                print(f"  {a['start'] + self.LEAD:6.2f}s  {int(a['matched'] * 100):3d}%  {line[:60]}{flag}", flush=True)

    def start(self, t):
        """When the next line begins (VO: its recorded time; TTS: t)."""
        if self.al:
            return self.al[self.i]["start"] + self.LEAD
        return t

    def speak(self, text, t, words=False):
        """Returns (duration, word timings relative to the line start or None)."""
        if self.al:
            a = self.al[self.i]
            self.i += 1
            rel = [(w0 - a["start"], w1 - a["start"], w) for (w0, w1, w) in a["words"]]
            return a["end"] - a["start"], (rel if words else None)
        self.i += 1
        if words:
            path, d, wl = tts.synth_words(text)
        else:
            (path, d), wl = tts.synth(text), None
        self.tl.audio.append((t, path))
        return d, wl


DEFAULT_INTRO = "Here's what happened in the world in the last 24 hours."
DEFAULT_OUTRO = "Follow for your daily world briefing."
CTA = "FOLLOW"  # end-card button text; set by --cta (e.g. SUBSCRIBE)


def build_timeline(spec, work):
    global CAPTION_Y, CAPTION_STYLE
    CAPTION_Y = spec.get("caption_y", 0.78)
    CAPTION_STYLE = spec.get("caption_style") or {}
    tl = Timeline(spec, work)
    voice = Voice(spec, tl)
    t = voice.start(0.35)
    gap, sgap = 0.22, 0.4

    # intro --------------------------------------------------------------
    intro = spec.get("intro", {})
    story_locs = []
    for s in spec["stories"]:
        loc = s.get("location")
        if not loc:
            cam = story_cam(s.get("camera") or {"focus": s.get("focus", [])})
            loc = [cam.lon, cam.lat]
        story_locs.append(loc)
    pins = intro.get("pins", story_locs)
    first_cam = story_cam(spec["stories"][0].get("camera") or {"focus": spec["stories"][0].get("focus", [])})
    lon_start = intro.get("start_lon", max(p[0] for p in pins) + 35)
    GR = 300 if LANDSCAPE else 445
    g0 = Cam(lon_start, 18, GR, H * (0.70 if LANDSCAPE else 0.60))
    tl.cam_keys.append((0.0, g0, g0, 0.0))
    say = intro.get("say", DEFAULT_INTRO)
    d, words = voice.speak(say, t, words=intro.get("captions", True))
    if words:
        add_captions(tl, t, words)
    intro_end = t + d + 0.5
    if voice.al:  # never let the intro run into the first story's line
        intro_end = min(intro_end, voice.start(0) - 0.05)
    # spin the globe across the pins while the intro line plays
    g1 = Cam(first_cam.lon + 25, max(min(first_cam.lat, 35), -10), GR * 470 / 445, H * (0.70 if LANDSCAPE else 0.60))
    tl.cam_keys.append((0.0, g0, g1, intro_end))
    tl.headers.append((0, intro_end, "Global briefing", intro.get("title", "The last 24 hours")))
    tl.subs.append((0, intro_end, "[" + spec.get("date_label", "") + "]"))
    for i, p in enumerate(pins):
        tl.items.append(dict(type="ring", at=p, t0=0.5 + i * 0.35, t1=intro_end + 0.6))
    flags = intro.get("flags", DEFAULT_FLAGS)
    if flags:
        tl.items.append(dict(type="flags", codes=[c.lower() for c in flags], t0=0.25, t1=intro_end))
    t = voice.start(intro_end)

    # stories ------------------------------------------------------------
    prev_cam = g1
    for si, s in enumerate(spec["stories"]):
        s_t0 = t
        cam = story_cam(s.get("camera") or {"focus": s.get("focus", [])}, prev_cam)
        tl.move_cam(t - 0.1, cam, s.get("fly", 2.0))
        tl.whoosh.append(t - 0.1)
        beat_times = []
        for bi, b in enumerate(s["beats"]):
            t = voice.start(t)
            d, words = voice.speak(b["say"], t, words=bool(b.get("captions") or spec.get("captions")))
            if words:
                add_captions(tl, t, words)
            beat_times.append((t, t + d))
            if b.get("camera"):
                c2 = story_cam(b["camera"], cam)
                tl.move_cam(t + b.get("camera_delay", 0.1), c2, b["camera"].get("dur", 1.4))
                cam = c2
            t += d + gap
        s_t1 = t - gap + 0.25
        if voice.al:
            s_t1 = max(beat_times[-1][1] + 0.05, voice.start(0) - 0.15)
        tl.headers.append((s_t0, s_t1, s.get("kicker", ""), s["title"]))
        for bi, b in enumerate(s["beats"]):
            b0, b1 = beat_times[bi]
            nxt = beat_times[bi + 1][0] if bi + 1 < len(beat_times) else s_t1
            if b.get("sub"):
                tl.subs.append((b0, nxt if bi + 1 < len(beat_times) else s_t1, b["sub"]))
            for it in b.get("show", []):
                it = dict(it)
                n = it.pop("beats", None)
                default_persist = it["type"] in ("highlight", "label", "pin", "arc", "ring")
                if n is None:
                    end = s_t1 if default_persist else nxt
                else:
                    end = beat_times[min(bi + n, len(beat_times)) - 1][1] + gap if bi + n <= len(beat_times) else s_t1
                    if bi + n < len(beat_times):
                        end = beat_times[bi + n][0]
                it["t0"] = b0 + it.pop("delay", 0.15 if bi or it["type"] not in ("highlight",) else 0.9)
                it["t1"] = end
                tl.items.append(it)
        prev_cam = cam
        t = s_t1 + sgap - 0.25
        if voice.al:  # next story starts when its first line is spoken
            t = voice.start(t)

    # outro --------------------------------------------------------------
    outro = spec.get("outro", {})
    say = outro.get("say", DEFAULT_OUTRO)
    if voice.al:
        t_line = voice.start(t)
        t = t_line - 0.3
    else:
        t_line = t + 0.3
    d, _ = voice.speak(say, t_line)
    tl.items.append(dict(type="outro", t0=t, t1=1e9))
    tl.total = t_line + d + 1.6
    if voice.al:
        tl.total = max(tl.total, Voice.LEAD + tts.duration(voice.vo) + 0.3)
    return tl


# ------------------------------------------------------------------ drawing
def draw_borders(ov, cam, alpha):
    pts, breaks = geo.all_borders()
    x, y, vis = geo.forward(pts[:, 0], pts[:, 1], cam)
    on = vis & (x > -200) & (x < W + 200) & (y > -200) & (y < H + 200)
    d = ImageDraw.Draw(ov)
    col = (255, 255, 255, int(70 * alpha))
    width = 1 if cam.R < 1500 else 2
    for xs, ys, ons in zip(np.split(x, breaks), np.split(y, breaks), np.split(on, breaks)):
        if not ons.any():
            continue
        # split into visible runs
        idx = np.flatnonzero(ons)
        runs = np.split(idx, np.flatnonzero(np.diff(idx) > 1) + 1)
        for r in runs:
            if len(r) > 1:
                d.line(list(zip(xs[r].tolist(), ys[r].tolist())), fill=col, width=width)


def project_rings(rings, cam):
    out = []
    for r in rings:
        x, y, vis = geo.forward(r[:, 0], r[:, 1], cam)
        if vis.mean() < 0.5:
            continue
        out.append(np.stack([x, y], 1))
    return out


def partial(poly, p):
    if p >= 1:
        return poly
    seg = np.sqrt(((np.diff(poly, axis=0)) ** 2).sum(1))
    cum = np.concatenate([[0], np.cumsum(seg)])
    cut = cum[-1] * p
    k = np.searchsorted(cum, cut)
    return poly[:max(k, 2)]


def draw_highlights(base, items, t, cam):
    """Fill tint on the float base + returns (stroke layer, glow mask) for strokes."""
    glows = {}
    strokes = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    sd = ImageDraw.Draw(strokes)
    for it in items:
        a = life(t, it["t0"], it["t1"], 0.5, 0.4)
        if a <= 0:
            continue
        col = COLORS.get(it.get("color", "red"), RED)
        rings = cached(("rings", it["country"]), lambda: geo.country_rings(it["country"], "10m"))
        polys = project_rings(rings, cam)
        if not polys:
            continue
        if col not in glows:
            glows[col] = Image.new("L", (W // 2, H // 2), 0)
        gd = ImageDraw.Draw(glows[col])
        p_draw = ease_io((t - it["t0"]) / it.get("draw", 1.1))
        fill_a = a * ease_out((t - it["t0"] - 0.5) / 0.6) * it.get("fill", 0.42)
        if fill_a > 0:
            m = Image.new("L", (W, H), 0)
            md = ImageDraw.Draw(m)
            for pl in polys:
                if len(pl) > 2:
                    md.polygon([tuple(v) for v in pl.tolist()], fill=255)
            mk = np.asarray(m, np.float32)[..., None] / 255 * fill_a
            tint = np.array(col, np.float32) * 0.75
            base *= (1 - mk * 0.55)
            base += tint * mk * 0.55 + base * mk * 0.25
        for pl in polys:
            pp = partial(pl, p_draw)
            if len(pp) < 2:
                continue
            gd.line([tuple(v) for v in (pp / 2).tolist()], fill=int(255 * a), width=6)
            sd.line([tuple(v) for v in pp.tolist()], fill=col + (int(255 * a),), width=4, joint="curve")
            light = tuple(int(c + (255 - c) * 0.65) for c in col)
            sd.line([tuple(v) for v in pp.tolist()], fill=light + (int(230 * a),), width=1)
    return strokes, glows


def draw_arc(ov, it, t, cam):
    a = life(t, it["t0"], it["t1"])
    if a <= 0:
        return
    pts = cached(("gc", tuple(it["from"]), tuple(it["to"])), lambda: geo.great_circle(it["from"], it["to"], 160))
    x, y, vis = geo.forward(pts[:, 0], pts[:, 1], cam)
    p = ease_io((t - it["t0"]) / it.get("draw", 1.3))
    n = max(2, int(len(x) * p))
    lift = np.sin(np.linspace(0, math.pi, len(x))) * it.get("lift", 0.18) * np.hypot(x[-1] - x[0], y[-1] - y[0])
    yy = y - lift
    col = COLORS.get(it.get("color", "yellow"), YELLOW)
    seg = [(float(x[i]), float(yy[i])) for i in range(n) if vis[i]]
    gl = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(gl)
    if len(seg) > 1:
        gd.line(seg, fill=col + (int(200 * a),), width=9, joint="curve")
    gl = gl.filter(ImageFilter.GaussianBlur(6))
    ov.alpha_composite(gl)
    d = ImageDraw.Draw(ov)
    if len(seg) > 1:
        d.line(seg, fill=col + (int(255 * a),), width=3, joint="curve")
        hx, hy = seg[-1]
        d.ellipse((hx - 6, hy - 6, hx + 6, hy + 6), fill=(255, 255, 255, int(255 * a)))
    for (px, py, v) in ((x[0], y[0], vis[0]), (x[-1], y[-1], vis[-1])):
        if v:
            d.ellipse((px - 5, py - 5, px + 5, py + 5), fill=col + (int(255 * a),), outline=(255, 255, 255, int(255 * a)), width=2)


def draw_frame(tl: Timeline, t: float) -> np.ndarray:
    cam = tl.cam_at(t)
    base = geo.render_base(cam).copy()
    items = [it for it in tl.items if it["t0"] - 0.01 <= t <= it["t1"] + 0.5]

    strokes, glows = draw_highlights(base, [i for i in items if i["type"] == "highlight"], t, cam)

    # outro darkening
    out_it = next((i for i in items if i["type"] == "outro"), None)
    if out_it:
        k = ease_out((t - out_it["t0"]) / 0.8)
        base *= (1 - 0.62 * k)

    img = Image.fromarray(np.clip(base, 0, 255).astype(np.uint8)).convert("RGBA")

    # photo (full-bleed, replaces the map)
    photo_it = next((i for i in items if i["type"] == "photo" and i["t0"] <= t <= i["t1"] + 0.4), None)
    photo_a = 0.0
    if photo_it:
        photo_a = life(t, photo_it["t0"], photo_it["t1"], 0.45, 0.4)
        ph = load_photo(photo_it["path"], photo_it.get("focus"), photo_it.get("zoom", 1.0))
        u = clamp((t - photo_it["t0"]) / max(photo_it["t1"] - photo_it["t0"], 1))
        s = 1.0 + 0.06 * u
        cw_, ch_ = int(ph.width / s), int(ph.height / s)
        l = (ph.width - cw_) // 2; tp = (ph.height - ch_) // 2
        frame = ph.crop((l, tp, l + cw_, tp + ch_)).resize((W, H), Image.BILINEAR).convert("RGBA")
        img = Image.blend(img, frame, photo_a)
        paste(img, caption_band(photo_it.get("y", 0.50)), 0, 0, photo_a)

    if photo_a < 0.999:
        ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        border_a = 1.0 - 0.6 * clamp((cam.R - 3000) / 6000)
        draw_borders(ov, cam, border_a * (1 - photo_a))
        # highlight glow + strokes
        for gcol, glow in glows.items():
            g = glow.filter(ImageFilter.GaussianBlur(7)).resize((W, H), Image.BILINEAR)
            gl = np.zeros((H, W, 4), np.uint8)
            gl[..., :3] = gcol
            gl[..., 3] = np.clip(np.asarray(g, np.float32) * 1.4, 0, 255).astype(np.uint8)
            ov.alpha_composite(Image.fromarray(gl, "RGBA"))
        ov.alpha_composite(strokes)
        for it in items:
            if it["type"] == "arc":
                draw_arc(ov, it, t, cam)
        paste(img, ov, 0, 0, 1 - photo_a)

    # map-anchored labels/pins/rings/badges
    for it in items:
        typ = it["type"]
        if typ not in ("label", "pin", "ring", "badge", "stat", "panel"):
            continue
        a = life(t, it["t0"], it["t1"])
        if a <= 0:
            continue
        a *= (1 - photo_a)
        at = it.get("at")
        if at is not None:
            x, y, v = geo.forward([at[0]], [at[1]], cam)
            if not v[0]:
                continue
            x, y = float(x[0]), float(y[0])
        if typ == "ring":
            lay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
            d = ImageDraw.Draw(lay)
            ph = ((t - it["t0"]) % 1.5) / 1.5
            r0 = 9 + 16 * ph
            d.ellipse((x - r0, y - r0, x + r0, y + r0), outline=RED + (int(220 * a * (1 - ph)),), width=3)
            d.ellipse((x - 14, y - 14, x + 14, y + 14), outline=RED + (int(255 * a),), width=3)
            d.ellipse((x - 4, y - 4, x + 4, y + 4), fill=RED + (int(255 * a),))
            img.alpha_composite(lay)
        elif typ == "label":
            p, pad = label_patch(it["text"], it.get("size", 30))
            dy = 10 * (1 - ease_out((t - it["t0"]) / 0.4))
            paste(img, p, x - p.width / 2, y - p.height / 2 + dy, a)
        elif typ == "pin":
            lay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
            d = ImageDraw.Draw(lay)
            ph = ((t - it["t0"]) % 1.6) / 1.6
            r0 = 7 + 20 * ph
            col = COLORS.get(it.get("color", "yellow"), YELLOW)
            d.ellipse((x - r0, y - r0, x + r0, y + r0), outline=col + (int(200 * a * (1 - ph)),), width=2)
            d.ellipse((x - 7, y - 7, x + 7, y + 7), fill=col + (int(255 * a),), outline=(255, 255, 255, int(255 * a)), width=2)
            img.alpha_composite(lay)
            p, pad = pin_text_patch(it["name"], it.get("sub", ""))
            paste(img, p, x - p.width / 2, y - 66 - pad + 10, a)
        elif typ == "badge":
            p, pad = badge_patch(it["text"], COLORS.get(it.get("color", "red"), RED))
            s = ease_back((t - it["t0"]) / 0.45)
            if s <= 0.02:
                continue
            ps = p.resize((max(1, int(p.width * s)), max(1, int(p.height * s))), Image.BILINEAR)
            if at is not None:
                cx, cy = x, y + it.get("dy", -70)
            else:
                cx, cy = W / 2, H * it.get("y", 0.34)
            paste(img, ps, cx - ps.width / 2, cy - ps.height / 2, a)
        elif typ == "stat":
            u = ease_out((t - it["t0"]) / it.get("count", 1.2))
            val = it["value"]
            m = re.search(r"[\d,.]+", val)
            if m and "from" in it:
                num = float(m.group().replace(",", ""))
                cur = it["from"] + (num - it["from"]) * u
                dec = len(m.group().split(".")[1]) if "." in m.group() else 0
                txt = f"{cur:,.{dec}f}"
                val = val[:m.start()] + txt + val[m.end():]
            p, pad = stat_patch(val, it["caption"])
            dy = 18 * (1 - ease_out((t - it["t0"]) / 0.45))
            paste(img, p, W / 2 - p.width / 2, H * it.get("y", 0.66) - pad + dy, a)
        elif typ == "panel":
            p, pad = panel_patch(it["stats"], it.get("footer", ""))
            s = 0.9 + 0.1 * ease_back((t - it["t0"]) / 0.45)
            ps = p.resize((int(p.width * s), int(p.height * s)), Image.BILINEAR)
            paste(img, ps, W / 2 - ps.width / 2, H * it.get("y", 0.47) - ps.height / 2, a)

    # photo caption on top of photo
    if photo_it and photo_a > 0:
        p, pad = photo_caption_patch(photo_it.get("archive", ""), photo_it.get("title", ""),
                                     photo_it.get("place", ""), photo_it.get("tag", ""))
        dx = 24 * (1 - ease_out((t - photo_it["t0"] - 0.2) / 0.5))
        paste(img, p, MARGIN - pad + dx, H * photo_it.get("y", 0.50) - pad, photo_a * clamp((t - photo_it["t0"] - 0.15) / 0.4))

    # gradients + header
    if not out_it or t < out_it["t0"] + 0.6:
        ga = 1.0 if not out_it else 1 - clamp((t - out_it["t0"]) / 0.6)
        paste(img, gradients(), 0, 0, ga)
        draw_header(img, tl, t, ga)
    for it in items:
        if it["type"] == "flags" and it["t0"] <= t <= it["t1"]:
            draw_flags(img, it, t)
    if out_it:
        draw_outro(img, tl, t - out_it["t0"])

    for it in items:
        if it["type"] == "subscribe" and it["t0"] - 0.01 <= t <= it["t1"] + 0.5:
            draw_sub_card(img, it, t)
    for it in items:
        if it["type"] == "caption" and it["t0"] <= t < it["t1"]:
            if CAPTION_STYLE:
                active = sum(1 for x in it.get("starts", []) if x <= t) - 1
                p, pad = caption_patch_styled(it["text"], active)
            else:
                p, pad = caption_patch(it["text"])
            paste(img, p, W / 2 - p.width / 2, H * it.get("y", 0.78) - p.height / 2)

    return np.asarray(img.convert("RGB"))


def draw_header(img, tl, t, ga):
    y0 = 92
    hdr = None
    for (h0, h1, k, title) in tl.headers:
        if h0 - 0.01 <= t <= h1 + 0.3:
            a = life(t, h0, h1, 0.35, 0.25) * ga
            if a <= 0:
                continue
            p = header_patch(k, title)
            dy = 14 * (1 - ease_out((t - h0) / 0.4))
            paste(img, p, MARGIN + 10, y0 + dy, a)
            hdr = (p, a)
    if hdr is None:
        return
    p, a = hdr
    sy = y0 + p.height + 6
    for (s0, s1, sub) in tl.subs:
        sa = life(t, s0, s1, 0.3, 0.2) * ga
        if sa > 0:
            sp = sub_patch(sub)
            dx = 10 * (1 - ease_out((t - s0) / 0.35))
            paste(img, sp, MARGIN + 10 + dx, sy, sa)
    lay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(lay).rectangle((MARGIN - 6, y0 + 2, MARGIN - 2, sy + 30), fill=RED + (int(255 * a),))
    img.alpha_composite(lay)


def draw_sub_card(img, it, t):
    """Mid-video lower-third: bell + red SUBSCRIBE pill + channel line, bottom right."""
    a = life(t, it["t0"], it["t1"], 0.4, 0.35)
    if a <= 0:
        return
    u = t - it["t0"]
    s = ease_back(u / 0.5)
    if s <= 0.02:
        return
    label = it.get("text", "SUBSCRIBE")
    line = it.get("line", "New world briefing every day")
    f = font(26, "Bold"); f2 = font(17, "Bold")
    tw = text_w(label, f, 3)
    bw, bh = int(tw + 70), 56
    bell = bell_patch().resize((64, 64), Image.LANCZOS)
    ang = 16 * math.sin(u * 8) * math.exp(-u * 1.2)
    bell = bell.rotate(ang, resample=Image.BICUBIC, center=(32, 4))
    cw = 64 + 14 + bw
    lay = Image.new("RGBA", (cw + 40, 140), (0, 0, 0, 0))
    d = ImageDraw.Draw(lay)
    d.rounded_rectangle((78, 20, 78 + bw, 20 + bh), radius=bh / 2, fill=(225, 30, 40), outline=(255, 255, 255), width=2)
    draw_spaced(d, (78 + bw / 2 - tw / 2, 20 + bh / 2 - 18), label, f, (255, 255, 255), 3)
    lay.alpha_composite(bell, (4, 16))
    lw = f2.getlength(line)
    d.text((78 + bw / 2 - lw / 2, 86), line, font=f2, fill=(235, 238, 245))
    lay = shadowed(lay, 8, 160)[0]
    ps = lay.resize((max(1, int(lay.width * s)), max(1, int(lay.height * s))), Image.BILINEAR)
    x = W - MARGIN + 24 - lay.width / 2 - ps.width / 2
    y = H * it.get("y", 0.80) - ps.height / 2
    paste(img, ps, x, y, a)


def draw_outro(img, tl, u):
    spec = tl.spec
    brand = spec.get("brand", "World in 24h")
    tag = spec.get("tagline", "DAILY WORLD BRIEFING")
    cy = H * (0.40 if LANDSCAPE else 0.44)
    # bell drops in and swings
    a = ease_out(u / 0.4)
    if a <= 0:
        return
    bell = bell_patch()
    ang = 14 * math.sin(u * 7) * math.exp(-u * 1.4)
    b = bell.rotate(ang, resample=Image.BICUBIC, center=(75, 10))
    drop = -40 * (1 - ease_back(u / 0.5))
    paste(img, b, W / 2 - 75, cy - 150 + drop, a)
    lay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(lay)
    na = ease_back((u - 0.5) / 0.35)
    if na > 0:
        r = 15 * na
        bx, by = W / 2 + 40, cy - 130 + drop
        d.ellipse((bx - r, by - r, bx + r, by + r), fill=RED + (255,), outline=(255, 255, 255), width=2)
        if na > 0.6:
            f = font(17, "Bold")
            d.text((bx - f.getlength("1") / 2, by - 12), "1", font=f, fill=(255, 255, 255))
    ta = ease_out((u - 0.7) / 0.5)
    if ta > 0:
        f = font(58, "ExtraBold")
        p = cached(("brand", brand), lambda: shadowed(_txt(brand, f), 10, 200))
        paste(img, p[0], W / 2 - p[0].width / 2, cy + 20 - p[1] + 10 * (1 - ta), ta)
        lw = 150 * ease_out((u - 0.9) / 0.5)
        d.rectangle((W / 2 - lw / 2, cy + 104, W / 2 + lw / 2, cy + 106), fill=RED + (int(255 * ta),))
        f2 = font(16, "Bold")
        tw = text_w(tag, f2, 2.4)
        draw_spaced(d, (W / 2 - tw / 2, cy + 120), tag, f2, (235, 238, 245, int(255 * ease_out((u - 1.1) / 0.5))), 2.4)
    fa = ease_back((u - 1.4) / 0.45)
    if fa > 0.02:
        f3 = font(22, "Bold")
        tw = text_w(CTA, f3, 3)
        w_, h_ = (tw + 64) * fa, 50 * fa
        x0, y0 = W / 2 - w_ / 2, cy + 175 - h_ / 2 + 25
        d.rounded_rectangle((x0, y0, x0 + w_, y0 + h_), radius=h_ / 2, fill=(225, 30, 40), outline=(255, 255, 255), width=2)
        if fa > 0.85:
            draw_spaced(d, (W / 2 - tw / 2, y0 + h_ / 2 - 16), CTA, f3, (255, 255, 255), 3)
    img.alpha_composite(lay)


def _txt(s, f):
    w = int(f.getlength(s)) + 6
    im = Image.new("RGBA", (w, int(f.size * 1.4)), (0, 0, 0, 0))
    ImageDraw.Draw(im).text((3, 0), s, font=f, fill=(255, 255, 255))
    return im


# ------------------------------------------------------------------ audio
SR = 44100


def decode(path):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"],
                       capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.float32)


def whoosh_sound():
    n = int(SR * 0.9)
    rng = np.random.default_rng(3)
    noise = rng.standard_normal(n).astype(np.float32)
    # simple swept low-pass: running average with shrinking window
    out = np.zeros(n, np.float32)
    acc = 0.0
    for i in range(0, n, 64):
        k = i / n
        alpha = 0.02 + 0.25 * math.sin(math.pi * k)
        seg = noise[i:i + 64]
        for j, v in enumerate(seg):
            acc += alpha * (v - acc)
            out[i + j] = acc
    env = np.sin(np.linspace(0, math.pi, n)) ** 2
    return out * env * 0.35


def build_audio(tl, path, music=None):
    n = int(SR * (tl.total + 0.5))
    mix = np.zeros(n, np.float32)
    for (t, p) in tl.audio:
        a = decode(p)
        i = int(t * SR)
        mix[i:i + len(a)] += a[: n - i]
    if music and os.path.exists(music):
        m = decode(music)
        reps = int(math.ceil(n / len(m)))
        m = np.tile(m, reps)[:n] * 0.12
        fade = int(SR * 2)
        m[-fade:] *= np.linspace(1, 0, fade)
        mix += m
    peak = np.abs(mix).max() or 1
    mix = mix / peak * 0.92
    stereo = np.repeat(mix[:, None], 2, 1)
    raw = path + ".f32"
    stereo.astype(np.float32).tofile(raw)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", raw, path], check=True)
    os.remove(raw)


# ------------------------------------------------------------------ main
_TL = None


def _init(tl):
    global _TL
    _TL = tl


def _render(i):
    return draw_frame(_TL, i / FPS).tobytes()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("spec")
    ap.add_argument("out")
    ap.add_argument("--preview", help="comma separated times; writes PNGs instead of a video")
    ap.add_argument("--workers", type=int, default=max(1, (os.cpu_count() or 2) - 1))
    ap.add_argument("--music", help="music bed; also writes <out>-music.mp4 (off unless given or set in the spec)")
    ap.add_argument("--no-music", action="store_true", help="ignore a music bed set in the spec")
    ap.add_argument("--cta", help="end-card button text (default FOLLOW, or the spec's \"cta\")")
    ap.add_argument("--voiceover", help="human narration recording; overrides the built-in voice")
    ap.add_argument("--landscape", action="store_true", help="16:9 (1280x720, upscaled to 1920x1080) for the long YouTube video")
    ap.add_argument("--tts", action="store_true", help="ignore the spec's voiceover; use the built-in voice (guide/draft)")
    args = ap.parse_args()
    with open(args.spec) as f:
        spec = json.load(f)
    spec_dir = os.path.dirname(os.path.abspath(args.spec))
    for s in spec["stories"]:
        for b in s["beats"]:
            for it in b.get("show", []):
                if it["type"] == "photo" and not os.path.isabs(it["path"]):
                    it["path"] = os.path.join(spec_dir, it["path"])
    if spec.get("voiceover") and not os.path.isabs(spec["voiceover"]):
        spec["voiceover"] = os.path.join(spec_dir, spec["voiceover"])
    if args.voiceover:
        spec["voiceover"] = os.path.abspath(args.voiceover)
    if args.tts:
        spec.pop("voiceover", None)
    global CTA
    CTA = (args.cta or spec.get("cta") or CTA).upper()
    work = tempfile.mkdtemp(prefix="news24_")
    tl = build_timeline(spec, work)
    print(f"duration {tl.total:.1f}s, {int(tl.total * FPS)} frames", flush=True)

    if args.preview:
        os.makedirs(args.out, exist_ok=True)
        for ts in args.preview.split(","):
            Image.fromarray(draw_frame(tl, float(ts))).save(os.path.join(args.out, f"t{float(ts):06.2f}.png"))
        return

    wav = os.path.join(work, "audio.wav")
    build_audio(tl, wav)
    nframes = int(tl.total * FPS)
    enc = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}",
                            "-r", str(FPS), "-i", "-", "-i", wav, "-c:v", "libx264", "-preset", "medium", "-crf", "22",
                            *(["-vf", "scale=1920:1080:flags=lanczos"] if LANDSCAPE else []),
                            "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart",
                            args.out], stdin=subprocess.PIPE)
    ctx = mp.get_context("fork")
    with ctx.Pool(args.workers, initializer=_init, initargs=(tl,)) as pool:
        for i, fr in enumerate(pool.imap(_render, range(nframes), chunksize=4)):
            enc.stdin.write(fr)
            if i % 150 == 0:
                print(f"frame {i}/{nframes}", flush=True)
    enc.stdin.close()
    enc.wait()
    print("wrote", args.out)
    music = args.music or spec.get("music")
    if spec.get("music") and not os.path.isabs(spec["music"]) and not args.music:
        music = os.path.join(spec_dir, spec["music"])
    if music and not args.no_music and os.path.exists(music):
        from add_music import add_music
        out_m = os.path.splitext(args.out)[0] + "-music.mp4"
        add_music(args.out, music, out_m, start=float(spec.get("music_start", 10)))
        print("wrote", out_m)


if __name__ == "__main__":
    main()
