"""YouTube thumbnail (1280x720) in the video's style: satellite globe with glowing country
outlines and pins, big headline with a yellow keyword, date tag and a flag row.

    python3 engine/thumbnail.py days/<date>/spec-long.json days/<date>/thumbnail.jpg \
        --countries PAK,IRN,UKR,SAU --headline "THE WORLD IN|24 HOURS" --tag "6 DEC 2026"

The headline uses "|" for line breaks; the last line is drawn in yellow.
"""
import argparse
import math
import os
import sys

os.environ["NEWS24_ASPECT"] = "16:9"
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np  # noqa: E402
from PIL import Image, ImageDraw, ImageFilter  # noqa: E402

import geo  # noqa: E402
import render  # noqa: E402
from geo import Cam, W, H  # noqa: E402

RED, YELLOW = render.RED, render.YELLOW


def globe(countries, pins, lon, lat, R, cx_shift):
    cam = Cam(lon, lat, R, H * 0.52)
    base = geo.render_base(cam).copy()
    img = Image.fromarray(np.clip(base, 0, 255).astype(np.uint8)).convert("RGBA")
    ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    render.draw_borders(ov, cam, 1.0)
    glow = Image.new("L", (W, H), 0)
    gd, od = ImageDraw.Draw(glow), ImageDraw.Draw(ov)
    fill = Image.new("L", (W, H), 0)
    fd = ImageDraw.Draw(fill)
    for c in countries:
        for pl in render.project_rings(geo.country_rings(c, "10m"), cam):
            pts = [tuple(v) for v in pl.tolist()]
            fd.polygon(pts, fill=95)
            gd.line(pts, fill=255, width=9)
            od.line(pts, fill=RED + (255,), width=4)
            od.line(pts, fill=(255, 190, 190, 230), width=1)
    tint = Image.new("RGBA", (W, H), RED + (0,))
    tint.putalpha(fill)
    img.alpha_composite(tint)
    g = glow.filter(ImageFilter.GaussianBlur(9))
    gl = Image.new("RGBA", (W, H), RED + (0,))
    gl.putalpha(g.point(lambda v: min(255, int(v * 1.5))))
    img.alpha_composite(gl)
    img.alpha_composite(ov)
    d = ImageDraw.Draw(img)
    for p in pins:
        x, y, v = geo.forward([p[0]], [p[1]], cam)
        if v[0]:
            x, y = float(x[0]), float(y[0])
            d.ellipse((x - 18, y - 18, x + 18, y + 18), outline=YELLOW + (150,), width=3)
            d.ellipse((x - 8, y - 8, x + 8, y + 8), fill=YELLOW + (255,), outline=(255, 255, 255), width=2)
    # shift the globe right, keep the left for text
    out = Image.new("RGBA", (W, H), (3, 5, 12, 255))
    out.alpha_composite(img, (int(cx_shift), 0))
    if cx_shift > 0:
        out.alpha_composite(img.crop((0, 0, 1, H)).resize((int(cx_shift), H)), (0, 0))
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("spec")
    ap.add_argument("out")
    ap.add_argument("--countries", default="PAK,IRN,UKR,SAU")
    ap.add_argument("--pins", default="")
    ap.add_argument("--headline", default="THE WORLD IN|24 HOURS")
    ap.add_argument("--tag", default="")
    ap.add_argument("--kicker", default="WORLD IN 24H · DAILY BRIEFING")
    ap.add_argument("--flags", default="pk,sa,us,gb,in,ru,au,za")
    ap.add_argument("--center", default="50,30")
    args = ap.parse_args()

    lon, lat = map(float, args.center.split(","))
    pins = [list(map(float, p.split(":"))) for p in args.pins.split(";") if p]
    img = globe(args.countries.split(","), pins, lon, lat, 520, 330)

    # dark fade on the left for the text
    xs = np.linspace(0, 1, W, dtype=np.float32)
    a = np.clip(1.15 - xs / 0.62, 0, 1) ** 1.3 * 0.94
    shade = np.zeros((H, W, 4), np.uint8)
    shade[..., :3] = (3, 5, 12)
    shade[..., 3] = (a[None, :] * 255).astype(np.uint8)
    img.alpha_composite(Image.fromarray(shade, "RGBA"))
    vy = np.linspace(0, 1, H, dtype=np.float32)
    vb = (np.clip((vy - 0.78) / 0.22, 0, 1) ** 1.5 * 0.8)
    shade[..., 3] = (vb[:, None] * np.ones(W)[None, :] * 255).astype(np.uint8)
    img.alpha_composite(Image.fromarray(shade, "RGBA"))

    d = ImageDraw.Draw(img)
    x0 = 64
    # kicker
    fk = render.font(24, "Bold")
    d.ellipse((x0, 96, x0 + 14, 110), fill=RED)
    render.draw_spaced(d, (x0 + 26, 88), args.kicker, fk, (235, 238, 245), 3)
    # headline
    lines = args.headline.split("|")
    size = 118
    fh = render.font(size, "ExtraBold")
    while max(fh.getlength(l) for l in lines) > 700 and size > 60:
        size -= 4
        fh = render.font(size, "ExtraBold")
    y = 140
    txt = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    td = ImageDraw.Draw(txt)
    for i, l in enumerate(lines):
        col = YELLOW if i == len(lines) - 1 else (255, 255, 255)
        td.text((x0, y), l, font=fh, fill=col)
        y += int(size * 1.02)
    sh = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    sh.putalpha(txt.getchannel("A").filter(ImageFilter.GaussianBlur(10)).point(lambda v: min(255, v * 2)))
    img.alpha_composite(sh)
    img.alpha_composite(txt)
    # red bar beside the headline
    d.rectangle((x0 - 24, 150, x0 - 14, y - 10), fill=RED)
    # date tag
    if args.tag:
        ft = render.font(34, "ExtraBold")
        tw = render.text_w(args.tag, ft, 2)
        ty = y + 22
        d.rounded_rectangle((x0, ty, x0 + tw + 48, ty + 62), radius=31, fill=(225, 30, 40), outline=(255, 255, 255), width=3)
        render.draw_spaced(d, (x0 + 24, ty + 8), args.tag, ft, (255, 255, 255), 2)
    # flags row
    codes = [c for c in args.flags.split(",") if c]
    fx = x0
    for c in codes:
        p, pad = render.flag_patch(c, 58)
        img.alpha_composite(p, (int(fx - pad), int(H - 104 - pad)))
        fx += 70
    img.convert("RGB").save(args.out, quality=92)
    print("wrote", args.out)


if __name__ == "__main__":
    main()
