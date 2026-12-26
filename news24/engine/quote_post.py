"""Quote post (1080x1350): big quote on white, speaker photo below, circular inset."""
import json, os, sys
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps
HERE = os.path.dirname(os.path.abspath(__file__))
F = lambda n, s: ImageFont.truetype(os.path.join(HERE, "..", "assets", "fonts", n), s)
W, H = 1080, 1350
BLUE, BLACK = (28, 92, 168), (12, 12, 12)

def cover(im, w, h, fx=0.5, fy=0.5):
    im = im.convert("RGB"); s = max(w / im.width, h / im.height)
    im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    x = int((im.width - w) * fx); y = int((im.height - h) * fy)
    return im.crop((x, y, x + w, y + h))

def main(spec):
    c = json.load(open(spec)); os.chdir(os.path.dirname(os.path.abspath(spec)))
    img = Image.new("RGB", (W, H), "white")
    # speaker photo: lower 66%, fading into white at the top
    ph_top = int(H * 0.34)
    src = Image.open(c["photo"]).convert("RGB")
    if c.get("photo_fit") == "width":  # tight close-up: fit width, anchor bottom
        sw = int(W * c.get("photo_scale", 1.0)); sh_ = round(src.height * sw / src.width)
        src = src.resize((sw, sh_), Image.LANCZOS)
        x0 = int((sw - W) * c.get("photo_focus", [0.5, 0.3])[0])
        ph_top = H - min(sh_, H - ph_top)
        ph = src.crop((x0, sh_ - (H - ph_top), x0 + W, sh_))
    else:
        ph = cover(src, W, H - ph_top, *c.get("photo_focus", [0.5, 0.3]))
    mask = Image.new("L", ph.size, 255); md = ImageDraw.Draw(mask)
    fade = int(ph.height * 0.30)
    for y in range(fade):
        md.line((0, y, W, y), fill=int(255 * (y / fade) ** 1.6))
    img.paste(ph, (0, ph_top), mask)
    d = ImageDraw.Draw(img)
    # quote lines: black / blue / black, auto-sized to fit
    lines = c["lines"]; cols = [BLACK, BLUE, BLACK]
    size = 92
    while max(d.textlength(l, font=F("Poppins-ExtraBold.ttf", size)) for l in lines) > W - 110:
        size -= 2
    f = F("Poppins-ExtraBold.ttf", size); lh = int(size * 1.08); y0 = 200
    for i, l in enumerate(lines):
        d.text((W / 2, y0 + i * lh), l, font=f, fill=cols[i % 3], anchor="mt")
    yb = y0 + len(lines) * lh
    # quote marks + rules
    q = F("Poppins-ExtraBold.ttf", 170)
    d.text((50, 40), "\u201c", font=q, fill=BLUE)
    d.line((165, 100, 400, 100), fill=BLUE, width=3)
    d.line((22, 110, 22, 250), fill=BLUE, width=3); d.line((22, 110, 42, 110), fill=BLUE, width=3)
    d.text((W - 150, yb - 30), "\u201d", font=q, fill=BLUE)
    d.line((W - 450, yb + 20, W - 175, yb + 20), fill=BLUE, width=3)
    d.line((W - 22, yb - 120, W - 22, yb + 10), fill=BLUE, width=3); d.line((W - 42, yb + 10, W - 22, yb + 10), fill=BLUE, width=3)
    d.text((W / 2, yb + 38), "~ " + c["speaker"], font=F("Poppins-Bold.ttf", 46), fill=BLUE, anchor="mt")
    # circular inset with blue ring
    r = 230; cx, cy = 245, int(H * 0.60)
    ins = cover(Image.open(c["inset"]), 2 * r, 2 * r, *c.get("inset_focus", [0.5, 0.5]))
    m = Image.new("L", (2 * r, 2 * r), 0); ImageDraw.Draw(m).ellipse((0, 0, 2 * r, 2 * r), fill=255)
    sh = Image.new("L", (W, H), 0); ImageDraw.Draw(sh).ellipse((cx - r, cy - r + 12, cx + r, cy + r + 12), fill=120)
    img.paste((0, 0, 0), (0, 0), sh.filter(ImageFilter.GaussianBlur(14)))
    d = ImageDraw.Draw(img)
    d.ellipse((cx - r - 9, cy - r - 9, cx + r + 9, cy + r + 9), fill=BLUE)
    img.paste(ins, (cx - r, cy - r), m)
    # brand: corner wordmark + round badge
    bf = F("Poppins-ExtraBold.ttf", 30); sf = F("Poppins-Bold.ttf", 17)
    d.text((W - 36, 34), c["brand"][0], font=bf, fill=BLACK, anchor="rt")
    d.text((W - 36, 70), c["brand"][1], font=sf, fill=BLUE, anchor="rt")
    bx, by, br = 120, H - 135, 78
    d.ellipse((bx - br, by - br, bx + br, by + br), fill=(10, 30, 70), outline="white", width=5)
    bd = c.get("badge", c["brand"])
    d.text((bx, by - 14), bd[0], font=F("Poppins-ExtraBold.ttf", c.get("badge_size", 19)), fill="white", anchor="mm")
    d.text((bx, by + 18), bd[1], font=F("Poppins-Bold.ttf", c.get("badge_size2", 13)), fill=(255, 210, 0), anchor="mm")
    out = c["out"]; img.save(out, quality=94); print("wrote", out)

if __name__ == "__main__":
    main(sys.argv[1])
