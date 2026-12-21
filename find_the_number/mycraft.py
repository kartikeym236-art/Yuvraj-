#!/usr/bin/env python3
"""Number-grid puzzle videos with the hand layer, in a new design every 5 videos.

Each video: 1080x1920, 15 s, puzzle card + keyed hand layer + voiceover.
Videos 1-5 use design 1, 6-10 design 2, ... so consecutive groups never
share the same font, colours, title wording, banner style or grid size.

Usage: python3 mycraft.py LAYER.mp4 VOICEOVER.mp3 OUT_DIR [COUNT] [SEED]
"""
import os, random, subprocess, sys, tempfile
from PIL import Image, ImageDraw, ImageFont

W, H, DURATION, PER_DESIGN = 1080, 1920, 15, 5
F = "/usr/share/fonts/"
FONTS = [
    F + "truetype/freefont/FreeSansBold.ttf",
    F + "opentype/inter/Inter-Black.otf",
    F + "truetype/liberation/LiberationSerif-Bold.ttf",
    F + "truetype/dejavu/DejaVuSans-Bold.ttf",
    F + "opentype/inter/InterDisplay-ExtraBold.otf",
    F + "truetype/crosextra/Caladea-Bold.ttf",
    F + "truetype/liberation/LiberationSans-Bold.ttf",
    F + "truetype/dejavu/DejaVuSerif-Bold.ttf",
    F + "truetype/crosextra/Carlito-Bold.ttf",
    F + "opentype/inter/Inter-Bold.otf",
    F + "truetype/freefont/FreeSerifBold.ttf",
    F + "opentype/tlwg/Loma-Bold.otf",
]
# (card, ink, banner, banner text, page behind the card)
PALETTES = [
    ((246, 246, 244), (17, 17, 17), None, None, (0, 0, 0)),
    ((252, 244, 222), (40, 28, 20), (214, 40, 40), (255, 248, 235), (8, 8, 8)),
    ((232, 242, 252), (16, 36, 80), (22, 70, 160), (255, 255, 255), (5, 10, 25)),
    ((255, 250, 205), (20, 20, 20), (20, 20, 20), (255, 225, 60), (0, 0, 0)),
    ((228, 246, 234), (18, 60, 36), (30, 130, 76), (255, 255, 255), (6, 18, 10)),
    ((22, 24, 32), (245, 245, 245), (255, 200, 0), (20, 20, 20), (0, 0, 0)),
    ((253, 232, 238), (90, 20, 50), (200, 40, 110), (255, 255, 255), (16, 4, 10)),
    ((240, 236, 228), (30, 30, 30), (255, 120, 0), (255, 255, 255), (14, 14, 14)),
    ((14, 40, 70), (255, 230, 120), None, None, (0, 4, 12)),
    ((244, 240, 255), (50, 20, 110), (110, 50, 200), (255, 255, 255), (8, 4, 18)),
]
TITLES = ["Find the {t}", "Can you find {t}?", "Spot the {t}", "Where is {t}?",
          "Find {t} in 15 sec", "Only geniuses see {t}", "Find the number {t}"]
GRIDS = [(9, 12), (8, 11), (10, 13), (9, 11), (8, 12), (10, 12), (9, 13)]
LOOKALIKE = {"0": "689", "1": "74", "2": "7", "3": "859", "4": "1", "5": "638",
             "6": "5809", "7": "12", "8": "36950", "9": "8063"}


def design(i):
    """Design i (0-based). Strides are co-prime with the list sizes, so neighbours differ."""
    card, ink, band, band_ink, page = PALETTES[(i * 3) % len(PALETTES)]
    return dict(font=FONTS[(i * 5) % len(FONTS)], title=TITLES[(i * 2) % len(TITLES)],
                grid=GRIDS[(i * 3) % len(GRIDS)], card=card, ink=ink, band=band,
                band_ink=band_ink, page=page, radius=[0, 28, 12, 40][i % 4],
                border=[0, 6, 0, 10, 4][i % 5], aspect=[1.25, 1.25, 1.2][i % 3],
                squeeze=[0.86, 0.9, 0.82, 0.95][i % 4])


def make_pair(rng, used):
    while True:
        d = rng.choice("123456789") + rng.choice("0123456789")
        i = rng.randrange(2)
        pool = [c for c in LOOKALIKE[d[i]] if not (i == 0 and c == "0")]
        t = list(d); t[i] = rng.choice(pool); t = "".join(t)
        if t != d and (t, d) not in used:
            used.add((t, d)); return t, d


def fit(path, text, max_w, max_h, squeeze=1.0):
    size = 10
    while True:
        f = ImageFont.truetype(path, size + 1)
        l, t, r, b = f.getbbox(text)
        if (r - l) * squeeze > max_w or (b - t) > max_h:
            return ImageFont.truetype(path, size)
        size += 1


def stamp(img, xy, text, font, colour, squeeze=1.0):
    l, t, r, b = font.getbbox(text)
    tile = Image.new("L", (r - l + 4, b - t + 4), 0)
    ImageDraw.Draw(tile).text((2 - l, 2 - t), text, font=font, fill=255)
    if squeeze != 1.0:
        tile = tile.resize((max(1, int(tile.width * squeeze)), tile.height), Image.LANCZOS)
    img.paste(colour, (int(xy[0]), int(xy[1])), tile)
    return tile.size


def make_frame(d, target, distractor, rng):
    cw = 1000 if d["aspect"] == 1.25 else 1010
    ch = int(cw * d["aspect"])
    card = Image.new("RGB", (cw, ch), d["card"])
    dr = ImageDraw.Draw(card)
    pad = 50
    title = d["title"].format(t=target)
    if d["band"]:
        bh = 175
        dr.rectangle([pad - 20, 30, cw - pad + 20, 30 + bh], fill=d["band"])
        f = fit(d["font"], title, cw - 2 * pad - 30, bh - 50)
        l, t, r, b = f.getbbox(title)
        stamp(card, ((cw - (r - l)) / 2, 30 + (bh - (b - t)) / 2), title, f, d["band_ink"])
        top = 30 + bh + 35
    else:
        f = fit(d["font"], title, cw - 2 * pad, 150)
        l, t, r, b = f.getbbox(title)
        stamp(card, ((cw - (r - l)) / 2, 45), title, f, d["ink"])
        top = 45 + (b - t) + 45
    cols, rows = d["grid"]
    x0, x1, y0, y1 = pad, cw - pad, top, ch - 45
    cwid, chei = (x1 - x0) / cols, (y1 - y0) / rows
    nf = fit(d["font"], "88", cwid * 0.80, chei * 0.78, d["squeeze"])
    tr = rng.randrange(max(1, int(rows * 0.6)))       # keep the answer above the hands
    tc = rng.randrange(cols)
    for r_ in range(rows):
        for c in range(cols):
            txt = target if (r_, c) == (tr, tc) else distractor
            l, t, r, b = nf.getbbox(txt)
            w, h = (r - l + 4) * d["squeeze"], b - t + 4
            stamp(card, (x0 + c * cwid + (cwid - w) / 2, y0 + r_ * chei + (chei - h) / 2),
                  txt, nf, d["ink"], d["squeeze"])
    if d["border"]:
        dr.rectangle([d["border"] // 2, d["border"] // 2, cw - d["border"] // 2 - 1,
                      ch - d["border"] // 2 - 1], outline=d["ink"], width=d["border"])
    mask = Image.new("L", card.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, cw - 1, ch - 1], d["radius"], fill=255)
    frame = Image.new("RGB", (W, H), d["page"])
    frame.paste(card, ((W - cw) // 2, (H - ch) // 2), mask)
    return frame, (tr + 1, tc + 1)


def main():
    layer, audio, out = sys.argv[1:4]
    count = int(sys.argv[4]) if len(sys.argv) > 4 else 100
    rng = random.Random(int(sys.argv[5]) if len(sys.argv) > 5 else None)
    os.makedirs(out, exist_ok=True)
    tmp = tempfile.mkdtemp()
    small = os.environ.get("LAYER_CACHE") or os.path.join(tmp, "layer.mp4")
    if not os.path.exists(small):
      subprocess.run(["ffmpeg", "-v", "error", "-y", "-t", str(DURATION), "-i", layer, "-an",
                    "-vf", "scale=1080:1920:flags=lanczos,fps=30", "-c:v", "libx264",
                    "-crf", "10", "-preset", "fast", "-pix_fmt", "yuv444p", small], check=True)
    used, lines = set(), []
    for n in range(1, count + 1):
        d = design((n - 1) // PER_DESIGN)
        target, distractor = make_pair(rng, used)
        frame, pos = make_frame(d, target, distractor, rng)
        mp4 = os.path.join(out, f"{n:03d}_find_{target}.mp4")
        lines.append(f"{n:03d}\tdesign {(n - 1) // PER_DESIGN + 1}\t{target}\t{distractor}\t"
                     f"row {pos[0]}, column {pos[1]}")
        print(lines[-1], flush=True)
        if os.path.exists(mp4) or os.path.exists(mp4 + ".part.mp4") \
                or n < int(os.environ.get("START_AT", 1)):   # same seed -> same puzzles
            continue
        png = os.path.join(tmp, "f.png"); frame.save(png)
        subprocess.run([
            "ffmpeg", "-v", "error", "-y", "-loop", "1", "-framerate", "30", "-i", png,
            "-i", small, "-i", audio, "-filter_complex",
            "[1:v]colorkey=0x000000:0.06:0.04[h];[0:v][h]overlay=0:0:shortest=1,"
            "format=yuv420p[v];[2:a]afade=t=out:st=14.7:d=0.3[a]",
            "-map", "[v]", "-map", "[a]", "-t", str(DURATION), "-c:v", "libx264", "-crf", "23",
            "-preset", "veryfast", "-r", "30", "-c:a", "aac", "-b:a", "160k",
            "-movflags", "+faststart", mp4 + ".part.mp4"], check=True)
        os.replace(mp4 + ".part.mp4", mp4)
    with open(os.path.join(out, "answers.tsv"), "w") as f:
        f.write("video\tdesign\ttarget\tdistractor\tanswer\n" + "\n".join(lines) + "\n")


if __name__ == "__main__":
    main()
