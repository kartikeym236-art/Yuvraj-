"""US "Top 10 News" countdown video (16:9, 1280x720, 25 fps).

Style (matches the reference reels the user sent):
  intro   satellite map of the US -> flag fills the country -> yellow state lines,
          then a black card "TOP 10 NEWS" + yellow date
  story   white card with a big black number while "Number N" is said, then
          full-screen visuals with hard cuts; the first one carries a red
          headline box bottom-left
  outro   black card "THAT'S FOR TODAY" (white), then "FOLLOW FOR TOMORROW" (yellow)

Visual types: photo, article (white headline card), snippet (dark search-result
card with blue highlight), stats (big yellow numbers).

  python3 engine/top10.py spec.json out.mp4
"""
from __future__ import annotations

import json
import re
import os
import subprocess
import sys

os.environ["NEWS24_ASPECT"] = "16:9"
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import geo  # noqa: E402
import voiceover  # noqa: E402

W, H, FPS = 1280, 720, 25
FONTS = os.path.join(HERE, "..", "assets", "fonts")
RED = (254, 2, 0)
YELLOW = (255, 230, 0)
_f = {}
ZOOM = 0.10  # photo zoom range per shot
STATES_URL = "https://raw.githubusercontent.com/PublicaMundi/MappingAPI/master/data/geojson/us-states.json"


def font(name, size):
    k = (name, size)
    if k not in _f:
        _f[k] = ImageFont.truetype(os.path.join(FONTS, name), size)
    return _f[k]


def wrap(text, f, maxw, draw):
    words, lines, cur = text.split(), [], ""
    for w in words:
        t = (cur + " " + w).strip()
        if draw.textlength(t, font=f) <= maxw or not cur:
            cur = t
        else:
            lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


# ------------------------------------------------------------------ intro map
def build_intro():
    lo0, la0, lo1, la1 = -125.0, 24.5, -66.5, 49.5
    geo.add_region(lo0 - 12, la0 - 8, lo1 + 12, la1 + 8, 0.03)
    cam = geo.fit_cam(lo0, la0, lo1, la1, fill_w=0.70, fill_h=0.66, cy=H * 0.52)
    base = Image.fromarray(np.clip(geo.render_base(cam), 0, 255).astype(np.uint8))
    sp = os.path.join(HERE, "..", "assets", "cache", "us-states.geojson")
    if not os.path.exists(sp):  # cache is gitignored: fetch once
        import urllib.request
        urllib.request.urlretrieve(STATES_URL, sp)
    feats = json.load(open(sp))["features"]
    polys = []
    for f in feats:
        if f["properties"].get("name") in ("Alaska", "Hawaii", "Puerto Rico"):
            continue
        g = f["geometry"]
        rings = [g["coordinates"][0]] if g["type"] == "Polygon" else [p[0] for p in g["coordinates"]]
        for r in rings:
            r = np.array(r)
            x, y, _ = geo.forward(r[:, 0], r[:, 1], cam)
            polys.append(list(zip(x.tolist(), y.tolist())))
    mask = Image.new("L", (W, H), 0)
    md = ImageDraw.Draw(mask)
    for p in polys:
        md.polygon(p, fill=255)
    bb = mask.getbbox()
    flag = us_flag(bb[2] - bb[0], bb[3] - bb[1])
    flag_full = Image.new("RGB", (W, H))
    flag_full.paste(flag, bb[:2])
    lines = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ld = ImageDraw.Draw(lines)
    for p in polys:
        ld.line(p + [p[0]], fill=YELLOW + (255,), width=2)
    shadow = mask.filter(ImageFilter.GaussianBlur(6))
    cx, cy = (bb[0] + bb[2]) / 2, (bb[1] + bb[3]) / 2
    return dict(base=base, mask=mask, flag=flag_full, lines=lines, shadow=shadow, c=(cx, cy))


def us_flag(w, h):
    """Rectangular 50-star US flag drawn at size (supersampled)."""
    S = 3
    W2, H2 = w * S, h * S
    im = Image.new("RGB", (W2, H2), "white")
    d = ImageDraw.Draw(im)
    red, blue = (191, 10, 48), (0, 40, 104)
    sh = H2 / 13
    for i in range(0, 13, 2):
        d.rectangle((0, i * sh, W2, (i + 1) * sh), fill=red)
    cw, ch = W2 * 0.4, sh * 7
    d.rectangle((0, 0, cw, ch), fill=blue)
    import math
    r = min(cw / 12, ch / 10) * 0.42
    for row in range(9):
        n, off = (6, 1) if row % 2 == 0 else (5, 2)
        for k in range(n):
            cx = cw * (off + 2 * k) / 12
            cy = ch * (row + 1) / 10
            pts = []
            for j in range(10):
                a = -math.pi / 2 + j * math.pi / 5
                rr = r if j % 2 == 0 else r * 0.38
                pts.append((cx + rr * math.cos(a), cy + rr * math.sin(a)))
            d.polygon(pts, fill="white")
    return im.resize((w, h), Image.LANCZOS)


def intro_frame(I, t, dur):
    u = t / max(dur, 0.01)
    img = I["base"].copy()
    fa = np.clip((u - 0.12) / 0.33, 0, 1)
    if fa > 0:
        dark = Image.new("RGB", (W, H), (0, 0, 0))
        img = Image.composite(dark, img, I["shadow"].point(lambda v: int(v * 0.5 * fa)))
        img = Image.composite(I["flag"], img, I["mask"].point(lambda v: int(v * (0.55 + 0.4 * fa) * fa)))
    la = np.clip((u - 0.5) / 0.3, 0, 1)
    if la > 0:
        ln = I["lines"].copy()
        ln.putalpha(I["lines"].getchannel("A").point(lambda v: int(v * la)))
        img = img.convert("RGBA")
        img.alpha_composite(ln)
        img = img.convert("RGB")
    z = 1.0 + 0.22 * (1 - (1 - u) ** 2)
    return zoom(img, z, I["c"])


def zoom(img, z, c):
    cw, ch = W / z, H / z
    x0 = min(max(c[0] - cw / 2, 0), W - cw)
    y0 = min(max(c[1] - ch / 2, 0), H - ch)
    return img.resize((W, H), Image.BICUBIC, box=(x0, y0, x0 + cw, y0 + ch))


# ------------------------------------------------------------------ cards
def title_card(date):
    img = Image.new("RGB", (W, H), (0, 0, 0))
    d = ImageDraw.Draw(img)
    d.text((W / 2, H * 0.49), "TOP 10 NEWS", font=font("Poppins-ExtraBold.ttf", 62), fill="white", anchor="ms")
    d.text((W / 2, H * 0.49 + 34), date, font=font("Poppins-ExtraBold.ttf", 21), fill=YELLOW, anchor="ms")
    return img


def number_card(n):
    img = Image.new("RGB", (W, H), "white")
    ImageDraw.Draw(img).text((W / 2, H / 2), str(n), font=font("Poppins-ExtraBold.ttf", 230), fill="black", anchor="mm")
    return img


def outro_card(text, col):
    img = Image.new("RGB", (W, H), (0, 0, 0))
    ImageDraw.Draw(img).text((W / 2, H / 2), text, font=font("Poppins-ExtraBold.ttf", 46), fill=col, anchor="mm")
    return img


def article_card(v):
    img = Image.new("RGB", (W, H), (0, 0, 0))
    d = ImageDraw.Draw(img)
    f = font("Inter-SemiBold.ttf", 46)
    lines = wrap(v["headline"], f, 860, d)
    lh = 58
    sub = (v.get("source", "") + ("  ·  " if v.get("source") else "") + v.get("date", "")).upper()
    ch = len(lines) * lh + 90
    cw = 960
    x0, y0 = (W - cw) / 2, (H - ch) / 2
    d.rectangle((x0, y0, x0 + cw, y0 + ch), fill="white")
    for i, ln in enumerate(lines):
        d.text((W / 2, y0 + 40 + i * lh + lh / 2), ln, font=f, fill=(20, 20, 20), anchor="mm")
    d.text((W / 2, y0 + ch - 30), sub, font=font("Poppins-SemiBold.ttf", 17), fill=(225, 30, 30), anchor="mm")
    return img


def snippet_card(v):
    img = Image.new("RGB", (W, H), (0, 0, 0))
    d = ImageDraw.Draw(img)
    f = font("Inter-SemiBold.ttf", 38)
    lead, hi = v["text"], v.get("highlight", "")
    words = [(w, False) for w in lead.split()] + [(w, True) for w in hi.split()]
    maxw, x, y, lh = 1000, 0, 0, 52
    pos = []
    for w, h in words:
        ww = d.textlength(w, font=f)
        if x + ww > maxw and x > 0:
            x, y = 0, y + lh
        pos.append((x, y, w, h, ww))
        x += ww + d.textlength(" ", font=f)
    ch = y + lh + 70
    cw = maxw + 80
    x0, y0 = (W - cw) / 2, (H - ch) / 2
    d.rectangle((x0, y0, x0 + cw, y0 + ch), fill=(32, 33, 36))
    for px, py, w, h, ww in pos:
        X, Y = x0 + 40 + px, y0 + 35 + py
        if h:
            d.rectangle((X - 3, Y - 2, X + ww + d.textlength(" ", font=f), Y + lh - 8), fill=(40, 60, 200))
        d.text((X, Y), w, font=f, fill="white")
    if v.get("ago"):
        lx, ly = pos[-1][0] + pos[-1][4], pos[-1][1]
        d.text((x0 + 40 + lx + 18, y0 + 35 + ly + 12), v["ago"], font=font("Inter-SemiBold.ttf", 20), fill=(170, 170, 170))
    return img


def stats_card(v):
    img = Image.new("RGB", (W, H), (0, 0, 0))
    if v.get("bg"):
        bg = cover(Image.open(v["bg"]).convert("RGB"), v.get("focus")).filter(ImageFilter.GaussianBlur(14))
        img = Image.blend(bg, img, 0.72)
    d = ImageDraw.Draw(img)
    d.text((W / 2, 120), v["title"].upper(), font=font("Poppins-ExtraBold.ttf", 40), fill="white", anchor="mm")
    items = v["items"]
    n = len(items)
    for i, (num, lab) in enumerate(items):
        cx = W * (i + 0.5) / n
        d.text((cx, H * 0.50), num, font=font("Poppins-ExtraBold.ttf", 120 if n < 3 else 96), fill=YELLOW, anchor="mm")
        for j, ln in enumerate(wrap(lab.upper(), font("Poppins-Bold.ttf", 26), W / n - 60, d)):
            d.text((cx, H * 0.50 + 95 + j * 34), ln, font=font("Poppins-Bold.ttf", 26), fill="white", anchor="mm")
    return img


# ------------------------------------------------------------------ photos
def cover(im, focus=None, w=W, h=H):
    focus = focus or [0.5, 0.5]
    s = max(w / im.width, h / im.height)
    nw, nh = int(im.width * s + 0.5), int(im.height * s + 0.5)
    im = im.resize((nw, nh), Image.LANCZOS)
    x0 = int(min(max(focus[0] * nw - w / 2, 0), nw - w))
    y0 = int(min(max(focus[1] * nh - h / 2, 0), nh - h))
    return im.crop((x0, y0, x0 + w, y0 + h))


def photo_plate(v):
    im = Image.open(v["path"]).convert("RGB")
    if im.width / im.height < 1.25 and not v.get("fill"):
        bg = cover(im, v.get("focus")).filter(ImageFilter.GaussianBlur(28))
        bg = Image.blend(bg, Image.new("RGB", (W, H)), 0.35)
        s = H / im.height
        fg = im.resize((int(im.width * s), H), Image.LANCZOS)
        bg.paste(fg, ((W - fg.width) // 2, 0))
        return bg
    return cover(im, v.get("focus"))


def label_layer(lines):
    lay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(lay)
    f = font("Poppins-ExtraBold.ttf", 34)
    lh = 42
    tw = max(d.textlength(l, font=f) for l in lines)
    y1 = 701
    y0 = y1 - (len(lines) * lh + 9)
    d.rectangle((28, y0, 28 + tw + 8, y1), fill=RED + (255,))
    for i, l in enumerate(lines):
        d.text((32, y0 + 4 + i * lh), l, font=f, fill="white")
    return lay


def plate(v):
    t = v["type"]
    if t == "photo":
        return photo_plate(v)
    if t == "article":
        return article_card(v)
    if t == "snippet":
        return snippet_card(v)
    if t == "stats":
        return stats_card(v)
    raise ValueError(t)


# ------------------------------------------------------------------ timeline
def build_timeline(spec, words):
    toks = [str(w[2]).strip().lower() for w in words]
    starts = [float(w[0]) for w in words]
    nums = [i for i, t in enumerate(toks) if t.startswith("number")]
    assert len(nums) == len(spec["stories"]), f"found {len(nums)} 'Number' words"
    thats = max(i for i, t in enumerate(toks) if t.startswith("that"))
    follow = next(i for i in range(thats, len(toks)) if toks[i].startswith("follow"))
    end = float(words[-1][1]) + 0.8
    segs = [("intro", 0.0, starts[next(i for i, t in enumerate(toks) if t.startswith("let"))], None)]
    segs.append(("title", segs[0][2], starts[nums[0]], None))
    for k, s in enumerate(spec["stories"]):
        a = nums[k]
        b = nums[k + 1] if k + 1 < len(nums) else thats
        head = a + 2
        segs.append(("number", starts[a], starts[head], k + 1))
        t0, t1 = starts[head], starts[b]
        vis = s["visuals"]
        n = len(vis)
        cuts = [t0]
        norm = [re.sub(r"[^a-z0-9]", "", t) for t in toks]
        for j in range(1, n):
            ph = vis[j].get("at")
            if ph:  # cut exactly where this phrase is spoken
                ph = [re.sub(r"[^a-z0-9]", "", w) for w in ph.lower().split()]
                hit = next((i for i in range(head, b) if norm[i:i + len(ph)] == ph), None)
                assert hit is not None, f"story {k + 1}: phrase {vis[j]['at']!r} not found"
                cuts.append(starts[hit])
                continue
            target = t0 + (t1 - t0) * (s.get("split", [None] * n)[j] or j / n)
            cuts.append(min((st for st in starts[head:b]), key=lambda st: abs(st - target)))
        assert cuts == sorted(cuts), f"story {k + 1}: cuts out of order"
        cuts.append(t1)
        for j, v in enumerate(vis):
            segs.append(("visual", cuts[j], cuts[j + 1], dict(v, label=s["label"] if j == 0 else None)))
    segs.append(("outro1", starts[thats], starts[follow], None))
    segs.append(("outro2", starts[follow], end, None))
    return segs, end


def main(spec_path, out):
    spec = json.load(open(spec_path))
    d = os.path.dirname(os.path.abspath(spec_path))
    os.chdir(d)
    vo = spec["voiceover"]
    words = voiceover.transcribe(vo)
    segs, end = build_timeline(spec, words)
    for s in segs:
        print(f"{s[1]:7.2f}-{s[2]:7.2f} {s[0]:7s} {(s[3] if s[0] != 'visual' else s[3].get('path') or s[3]['type'])}")
    intro = build_intro()
    title = title_card(spec["date"])
    raw = out.replace(".mp4", "-raw.mp4")
    p = subprocess.Popen(["ffmpeg", "-loglevel", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24",
                          "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-i", vo,
                          "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p",
                          "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", raw],
                         stdin=subprocess.PIPE)
    cache = {}
    nf = int(end * FPS)
    si = 0
    for fi in range(nf):
        t = fi / FPS
        while si + 1 < len(segs) and t >= segs[si + 1][1]:
            si += 1
        kind, a, b, x = segs[si]
        if kind == "intro":
            img = intro_frame(intro, t - a, b - a)
        elif kind == "title":
            img = title
        elif kind == "number":
            img = cache.setdefault(("n", x), number_card(x))
        elif kind in ("outro1", "outro2"):
            img = cache.setdefault(kind, outro_card("THAT'S FOR TODAY" if kind == "outro1" else "FOLLOW FOR TOMORROW",
                                                    "white" if kind == "outro1" else YELLOW))
        else:
            key = ("v", si)
            if key not in cache:
                cache.clear() if len(cache) > 40 else None
                pl = plate(x)
                lab = label_layer(x["label"]) if x.get("label") else None
                cache[key] = (pl, lab)
            pl, lab = cache[key]
            if x["type"] == "photo":
                u = (t - a) / max(b - a, 0.01)
                f = x.get("focus") or [0.5, 0.5]
                # alternate zoom in / zoom out; faster than a slow drift
                z = 1.0 + ZOOM * (u if si % 2 == 0 else 1.0 - u)
                img = zoom(pl, z, (W * 0.5 + (f[0] - 0.5) * W * 0.3, H * 0.5 + (f[1] - 0.5) * H * 0.3))
            else:
                u = (t - a) / max(b - a, 0.01)
                img = zoom(pl, 1.0 + ZOOM * 0.5 * u, (W / 2, H / 2))
            if lab is not None:
                img = img.convert("RGBA")
                img.alpha_composite(lab)
                img = img.convert("RGB")
        p.stdin.write(img.tobytes())
        if fi % 500 == 0:
            print(f"frame {fi}/{nf}", flush=True)
    p.stdin.close()
    p.wait()
    print("wrote", raw)


if __name__ == "__main__":
    main(sys.argv[1], os.path.abspath(sys.argv[2]))
