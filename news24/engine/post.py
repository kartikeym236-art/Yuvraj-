"""Square (1:1) news posts: full-bleed photo, dark fade, rule with the World in 24h mark, big headline.

    python3 engine/post.py days/<date>/posts.json

posts.json: {"posts": [{"photo": "img/x.jpg", "headline": "TEXT", "name": "x", "focus": 0.35}, ...]}
  photo     path relative to the posts.json folder
  headline  any case (drawn uppercase); put a word in [brackets] to draw it yellow
  focus     0..1 vertical crop position of the photo (0 top, 1 bottom; default 0.4)
Writes <folder>/posts/<name>.jpg at 1080x1080.
"""
import json, os, re, sys
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
FONT = os.path.join(ROOT, "assets", "fonts", "Anton-Regular.ttf")
S = 1080
YELLOW = (255, 210, 63)


def cover(im, w, h, focus):
    im = im.convert("RGB")
    k = max(w / im.width, h / im.height)
    im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    x = (im.width - w) // 2
    y = round((im.height - h) * focus)
    return im.crop((x, y, x + w, y + h))


def wrap(words, font, maxw, draw):
    lines, cur = [], []
    for w in words:
        t = " ".join(x for x, _ in cur + [(w[0], 0)])
        if cur and draw.textlength(t, font=font) > maxw:
            lines.append(cur); cur = []
        cur.append(w)
    if cur:
        lines.append(cur)
    return lines


def layout(headline, draw, maxw=990, max_lines=3):
    toks = re.findall(r"\[[^\]]+\]|\S+", headline.upper())
    words = []
    for t in toks:
        if t.startswith("["):
            words += [(x, True) for x in t[1:-1].split()]
        else:
            words.append((t, False))
    for size in range(104, 60, -4):
        f = ImageFont.truetype(FONT, size)
        lines = wrap(words, f, maxw, draw)
        if len(lines) <= max_lines:
            break
    # balance: narrowest width that keeps the same number of lines (no lonely last word)
    n, w = len(lines), maxw
    while w > 300:
        t = wrap(words, f, w - 10, draw)
        if len(t) > n:
            break
        lines, w = t, w - 10
    return f, lines, size


def make(photo, headline, out, focus=0.4):
    img = cover(Image.open(photo), S, S, focus)
    d0 = ImageDraw.Draw(img)
    f, lines, size = layout(headline, d0)
    lh = round(size * 1.04)
    block = lh * len(lines)
    top = S - 52 - block                     # headline top
    rule_y = top - 46

    # dark fade: from ~150px above the rule to solid black under the headline
    fade = Image.new("L", (1, S), 0)
    a0 = max(0, rule_y - 380)
    a1 = top + 40
    for y in range(S):
        if y < a0:
            v = 0
        elif y < a1:
            u = (y - a0) / (a1 - a0)
            v = int(248 * u * u * (3 - 2 * u))
        else:
            v = 248
        fade.putpixel((0, y), v)
    fade = fade.resize((S, S))
    img = Image.composite(Image.new("RGB", (S, S), (6, 8, 12)), img, fade)
    d = ImageDraw.Draw(img)

    # rule with centred mark
    mark_f = ImageFont.truetype(FONT, 26)
    mark = "WORLD IN 24H"
    mw = d.textlength(mark, font=mark_f)
    cx = S // 2
    gap = mw / 2 + 22
    d.line([(60, rule_y), (cx - gap, rule_y)], fill=(235, 235, 235), width=2)
    d.line([(cx + gap, rule_y), (S - 60, rule_y)], fill=(235, 235, 235), width=2)
    d.text((cx, rule_y), mark, font=mark_f, fill=(255, 255, 255), anchor="mm")
    d.ellipse([cx - mw / 2 - 14, rule_y - 4, cx - mw / 2 - 6, rule_y + 4], fill=YELLOW)

    # headline, centred, word by word so bracketed words can be yellow
    sp = d.textlength(" ", font=f)
    for i, line in enumerate(lines):
        y = top + i * lh
        w = sum(d.textlength(t, font=f) for t, _ in line) + sp * (len(line) - 1)
        x = (S - w) / 2
        for t, hl in line:
            d.text((x, y), t, font=f, fill=YELLOW if hl else (255, 255, 255))
            x += d.textlength(t, font=f) + sp
    os.makedirs(os.path.dirname(out), exist_ok=True)
    img.save(out, quality=92)
    return out


def main(path):
    base = os.path.dirname(os.path.abspath(path))
    cfg = json.load(open(path))
    for p in cfg["posts"]:
        out = os.path.join(base, "posts", p["name"] + ".jpg")
        make(os.path.join(base, p["photo"]), p["headline"], out, p.get("focus", 0.4))
        print("wrote", out)


if __name__ == "__main__":
    main(sys.argv[1])
