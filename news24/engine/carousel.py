"""Instagram carousel (1080x1350 per slide): full-bleed photo, dark lower gradient,
big headline (one highlighted phrase in [brackets]), short body, Things Explained
branding, slide counter, and a final follow-CTA slide.

Spec: {"out": "slides", "slides": [{"photo", "focus":[x,y], "title", "body", "tag"}...],
       "cta": {"photo", "line1", "line2"}}
Run: python3 engine/carousel.py spec.json   (paths relative to the spec)
"""
import json, os, re, sys
from PIL import Image, ImageDraw, ImageFilter, ImageFont
HERE = os.path.dirname(os.path.abspath(__file__))
F = lambda n, s: ImageFont.truetype(os.path.join(HERE, "..", "assets", "fonts", n), s)
W, H, M = 1080, 1350, 72
YEL, BLUE, NAVY, WHITE = (255, 204, 0), (28, 92, 168), (10, 22, 48), (255, 255, 255)
HANDLE = "@things__explained"


def cover(im, w, h, fx=0.5, fy=0.5):
    im = im.convert("RGB"); s = max(w / im.width, h / im.height)
    im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    x = int((im.width - w) * fx); y = int((im.height - h) * fy)
    return im.crop((x, y, x + w, y + h))


def gradient(img, start, alpha=235):
    g = Image.new("L", (W, H), 0); d = ImageDraw.Draw(g)
    for y in range(start, H):
        t = (y - start) / (H - start); d.line((0, y, W, y), fill=int(alpha * min(1, t * 1.5) ** 1.1))
    top = 230
    for y in range(top):
        d.line((0, y, W, y), fill=int(185 * (1 - y / top) ** 1.4))
    img.paste((0, 0, 0), (0, 0), g)


def wrap(d, text, font, width):
    """Wrap text that may contain [highlight] spans; returns list of [(word, hl)] lines."""
    words, hl = [], False
    for tok in re.findall(r"\[|\]|[^\s\[\]]+", text):
        if tok == "[": hl = True
        elif tok == "]": hl = False
        else: words.append((tok, hl))
    lines, cur = [], []
    for w in words:
        test = " ".join(x for x, _ in cur + [w])
        if cur and d.textlength(test, font=font) > width:
            lines.append(cur); cur = [w]
        else:
            cur.append(w)
    return lines + ([cur] if cur else [])


def draw_words(d, x, y, line, font, col, hcol):
    sp = d.textlength(" ", font=font)
    for w, h in line:
        d.text((x, y), w, font=font, fill=hcol if h else col)
        x += d.textlength(w, font=font) + sp


def brand(d, i, n):
    d.rounded_rectangle((M - 4, 52, M + 58, 114), 14, fill=BLUE)
    d.text((M + 27, 83), "TE", font=F("Poppins-ExtraBold.ttf", 30), fill=WHITE, anchor="mm")
    d.text((M + 76, 58), "THINGS EXPLAINED", font=F("Poppins-ExtraBold.ttf", 30), fill=WHITE)
    d.text((M + 77, 94), HANDLE, font=F("Poppins-Medium.ttf", 20), fill=(220, 225, 235))
    t = f"{i}/{n}"; f = F("Poppins-Bold.ttf", 26); tw = d.textlength(t, font=f)
    d.rounded_rectangle((W - M - tw - 30, 62, W - M, 106), 22, fill=(0, 0, 0, 0), outline=WHITE, width=2)
    d.text((W - M - tw / 2 - 15, 84), t, font=f, fill=WHITE, anchor="mm")


def slide(s, i, n, first):
    src = Image.open(s["photo"])
    if s.get("zoom", 1) > 1:  # crop around focus point before filling the frame
        z = s["zoom"]; fx, fy = s.get("focus", [0.5, 0.5]); cw, ch = src.width / z, src.height / z
        x0 = min(max(0, fx * src.width - cw / 2), src.width - cw); y0 = min(max(0, fy * src.height - ch / 2), src.height - ch)
        src = src.crop((int(x0), int(y0), int(x0 + cw), int(y0 + ch)))
    img = cover(src, W, H, *([0.5, 0.5] if s.get("zoom", 1) > 1 else s.get("focus", [0.5, 0.5])))
    title_size = s.get("size", 84 if first else 66)
    d = ImageDraw.Draw(img)
    ft = F("Poppins-ExtraBold.ttf", title_size); fb = F("Poppins-Medium.ttf", 36)
    tl = wrap(d, s["title"], ft, W - 2 * M); lh = int(title_size * 1.12)
    bl = wrap(d, s.get("body", ""), fb, W - 2 * M) if s.get("body") else []
    bh = 50
    foot = 120 if first else 96
    block = len(tl) * lh + (28 + len(bl) * bh if bl else 0) + (70 if s.get("tag") else 0)
    y = H - foot - block
    gradient(img, max(0, y - 380))
    d = ImageDraw.Draw(img)
    if s.get("tag"):
        f = F("Poppins-Bold.ttf", 28); tw = d.textlength(s["tag"], font=f)
        d.rounded_rectangle((M, y, M + tw + 36, y + 50), 10, fill=YEL)
        d.text((M + 18, y + 25), s["tag"], font=f, fill=NAVY, anchor="lm"); y += 70
    for l in tl:
        draw_words(d, M, y, l, ft, WHITE, YEL); y += lh
    if bl:
        y += 28
        for l in bl:
            draw_words(d, M, y, l, fb, (232, 236, 242), YEL); y += bh
    brand(d, i, n)
    if first:
        f = F("Poppins-Bold.ttf", 30); t = "SWIPE"; tw = d.textlength(t, font=f)
        x = W - M - tw - 70; yy = H - 78
        d.text((x, yy), t, font=f, fill=WHITE, anchor="lm")
        ax = W - M - 52
        d.line((ax, yy, ax + 46, yy), fill=YEL, width=6)
        d.polygon([(ax + 52, yy), (ax + 34, yy - 14), (ax + 34, yy + 14)], fill=YEL)
    return img


def cta(c, n):
    img = cover(Image.open(c["photo"]), W, H, *c.get("focus", [0.5, 0.5]))
    img = img.filter(ImageFilter.GaussianBlur(10))
    ov = Image.new("RGB", (W, H), NAVY); img = Image.blend(img, ov, 0.78)
    d = ImageDraw.Draw(img)
    cx, cy, r = W // 2, 400, 150
    d.ellipse((cx - r - 10, cy - r - 10, cx + r + 10, cy + r + 10), fill=YEL)
    d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=BLUE)
    d.text((cx, cy - 26), "THINGS", font=F("Poppins-ExtraBold.ttf", 52), fill=WHITE, anchor="mm")
    d.text((cx, cy + 34), "EXPLAINED", font=F("Poppins-ExtraBold.ttf", 36), fill=YEL, anchor="mm")
    y = 640
    for txt, size, col in [(c.get("line1", "Follow us"), 48, (210, 220, 235)),
                           (c.get("line2", "If you want to become"), 72, WHITE),
                           (c.get("line3", "dangerously educated"), 80, YEL)]:
        d.text((cx, y), txt, font=F("Poppins-ExtraBold.ttf", size), fill=col, anchor="mt"); y += int(size * 1.25)
    f = F("Poppins-Bold.ttf", 44); tw = d.textlength(HANDLE, font=f)
    y += 40
    d.rounded_rectangle((cx - tw / 2 - 48, y, cx + tw / 2 + 48, y + 96), 48, fill=YEL)
    d.text((cx, y + 48), HANDLE, font=f, fill=NAVY, anchor="mm")
    y += 150
    d.text((cx, y), "Like  •  Save  •  Share  •  Follow", font=F("Poppins-Medium.ttf", 34), fill=(210, 220, 235), anchor="mt")
    d.text((W - M, 84), f"{n}/{n}", font=F("Poppins-Bold.ttf", 26), fill=WHITE, anchor="rm")
    return img


def main(spec):
    c = json.load(open(spec)); os.chdir(os.path.dirname(os.path.abspath(spec)))
    out = c.get("out", "slides"); os.makedirs(out, exist_ok=True)
    n = len(c["slides"]) + 1
    for i, s in enumerate(c["slides"], 1):
        slide(s, i, n, i == 1).save(f"{out}/{i:02d}.jpg", quality=92)
    cta(c["cta"], n).save(f"{out}/{n:02d}.jpg", quality=92)
    print(f"{n} slides -> {out}/")


if __name__ == "__main__":
    main(sys.argv[1])
