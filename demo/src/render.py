import sys, math, random, subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageOps, ImageEnhance
from scipy import ndimage

S = "/tmp/claude-0/s/452028075721/scratchpad"
W, H, FPS, DUR = 1920, 1080, 24, 10.0
N = int(DUR * FPS)
OUT = sys.argv[1] if len(sys.argv) > 1 else f"{S}/work/video_noaudio.mp4"
ONLY = [float(x) for x in sys.argv[2].split(",")] if len(sys.argv) > 2 else None

# ---------------- fonts ----------------
FI = "/usr/share/fonts/opentype/inter/"
def F(path, size): return ImageFont.truetype(path, size)
inter_med = lambda s: F(FI + "Inter-Medium.otf", s)
inter_semi = lambda s: F(FI + "Inter-SemiBold.otf", s)
inter_bold = lambda s: F(FI + "InterDisplay-Bold.otf", s)
serif = lambda s: F(f"{S}/fonts/InstrumentSerif-Regular.ttf", s)
pixel = lambda s: F(f"{S}/fonts/Silkscreen-Bold.ttf", s)
mono = lambda s: F(f"{S}/fonts/SpaceMono-Regular.ttf", s)
black = lambda s: F(f"{S}/fonts/UnifrakturMaguntia-Book.ttf", s)

RED = (214, 28, 36)
BG = (6, 7, 10)

# ---------------- helpers ----------------
def clamp(x, a=0.0, b=1.0): return max(a, min(b, x))
def prog(t, a, b): return clamp((t - a) / (b - a)) if b > a else float(t >= a)
def ease_out(x): return 1 - (1 - x) ** 3
def ease_in_out(x): return 3 * x * x - 2 * x * x * x
def expo_out(x): return 1 if x >= 1 else 1 - 2 ** (-10 * x)

def load(name): return Image.open(f"{S}/{name}")

def cover(img, w=W, h=H, extra=1.0):
    s = max(w / img.width, h / img.height) * extra
    return img.resize((int(img.width * s + 0.5), int(img.height * s + 0.5)), Image.LANCZOS)

def view(img, zoom, cx=0.5, cy=0.5, dx=0, dy=0):
    """crop a W×H view out of img (already >= W×H) at given zoom (1 = cover)."""
    base = max(W / img.width, H / img.height)
    s = base * zoom
    cw, ch = W / s, H / s
    x0 = cx * img.width - cw / 2 + dx / s
    y0 = cy * img.height - ch / 2 + dy / s
    x0 = clamp(x0, 0, img.width - cw); y0 = clamp(y0, 0, img.height - ch)
    return img.transform((W, H), Image.EXTENT, (x0, y0, x0 + cw, y0 + ch), Image.BICUBIC), (x0, y0, s)

def bw(img, contrast=1.35, bright=1.0, gamma=1.0):
    a = img.convert("RGBA") if img.mode == "RGBA" else None
    g = ImageOps.autocontrast(img.convert("L"), cutoff=1)
    g = ImageEnhance.Contrast(g).enhance(contrast)
    g = ImageEnhance.Brightness(g).enhance(bright)
    if gamma != 1.0:
        g = g.point(lambda v: 255 * (v / 255) ** gamma)
    out = Image.merge("RGB", (g, g, g))
    if a is not None:
        out = out.convert("RGBA"); out.putalpha(a.getchannel("A"))
    return out

def grade_doc(img):
    """warm/teal documentary grade like the reference's colour shot"""
    a = np.asarray(img.convert("RGB")).astype(np.float32) / 255
    lum = a @ np.array([0.299, 0.587, 0.114], np.float32)
    a = lum[..., None] + (a - lum[..., None]) * 0.72            # desaturate
    a = np.clip((a - 0.5) * 1.18 + 0.47, 0, 1)                    # contrast
    a = a ** 1.12
    sh = (1 - lum)[..., None] ** 2; hi = lum[..., None] ** 2
    a = a + sh * np.array([-0.02, 0.01, 0.03]) + hi * np.array([0.05, 0.02, -0.04])
    a = np.clip(a, 0, 1) * 0.94 + 0.015                           # lifted, crushed
    return Image.fromarray((a * 255).astype(np.uint8))

def bbox_crop(rgba):
    return rgba.crop(rgba.getchannel("A").point(lambda v: 255 if v > 20 else 0).getbbox())

def sticker(rgba, thick=14, step=5):
    """white jagged 'sticker' outline around a cutout, like the reference"""
    pad = thick + step * 2
    big = Image.new("RGBA", (rgba.width + 2 * pad, rgba.height + 2 * pad), (0, 0, 0, 0))
    big.paste(rgba, (pad, pad))
    al = np.asarray(big.getchannel("A")) > 110
    sw, sh = big.width // step, big.height // step
    small = np.asarray(Image.fromarray((al * 255).astype(np.uint8)).resize((sw, sh), Image.BOX)) > 60
    dist = ndimage.distance_transform_edt(~small)
    ring = dist <= thick / step
    ring = np.asarray(Image.fromarray((ring * 255).astype(np.uint8)).resize(big.size, Image.NEAREST)) > 0
    out = Image.new("RGBA", big.size, (0, 0, 0, 0))
    white = Image.new("RGBA", big.size, (245, 245, 245, 255))
    out.paste(white, (0, 0), Image.fromarray((ring * 255).astype(np.uint8)))
    out.alpha_composite(big)
    return out, pad

def mosaic(img, block):
    if block <= 1: return img
    w, h = img.size
    return img.resize((max(1, w // block), max(1, h // block)), Image.BOX).resize((w, h), Image.NEAREST)

_blk_cache = {}
def block_mask(p, block, seed, size=(W, H), bias=None):
    """blocky random reveal mask, p in [0,1]"""
    key = (block, seed, size)
    if key not in _blk_cache:
        rs = np.random.RandomState(seed)
        gw, gh = size[0] // block + 1, size[1] // block + 1
        thr = rs.rand(gh, gw)
        if bias is not None: thr = 0.6 * thr + 0.4 * bias(gw, gh)
        _blk_cache[key] = thr
    thr = _blk_cache[key]
    m = (thr < p).astype(np.uint8) * 255
    return Image.fromarray(m).resize((m.shape[1] * block, m.shape[0] * block), Image.NEAREST).crop((0, 0) + size)

def glitch(img, amt, seed):
    if amt <= 0: return img
    rs = np.random.RandomState(seed)
    a = np.asarray(img.convert("RGB")).copy()
    for _ in range(int(6 + 18 * amt)):
        y = rs.randint(0, H); hh = rs.randint(4, int(20 + 120 * amt))
        sh = int(rs.randn() * 120 * amt)
        a[y:y + hh] = np.roll(a[y:y + hh], sh, axis=1)
    o = int(14 * amt)
    if o:
        a[..., 0] = np.roll(a[..., 0], o, axis=1); a[..., 2] = np.roll(a[..., 2], -o, axis=1)
    return Image.fromarray(a)

GRAIN = [np.random.RandomState(i).normal(0, 1, (H // 2, W // 2)).astype(np.float32) for i in range(6)]
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
VIG = np.clip(1 - 0.55 * (((xx - W / 2) / (W * 0.62)) ** 2 + ((yy - H / 2) / (H * 0.62)) ** 2), 0.25, 1)[..., None]

def finish(img, fi, grain=9.0, vig=True):
    a = np.asarray(img.convert("RGB")).astype(np.float32)
    g = GRAIN[fi % 6]
    g = np.repeat(np.repeat(g, 2, 0), 2, 1)[..., None]
    a = a + g * grain
    if vig: a = a * VIG
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))

def text_w(font, s): return font.getlength(s)

GLYPHS = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghkmnpqrstuvwxyz0123456789#$%&"
def scramble_draw(d, xy, final, t, t0, t1, font_final, font_scr, fill, seed=0, anchor_mid=True):
    """letters resolve left->right from pixel-font noise into the final font"""
    n = len(final)
    k = int(round(prog(t, t0, t1) * n))
    rs = random.Random(seed * 1000 + int(t * 24))
    x, y = xy
    for i, ch in enumerate(final):
        if i < k:
            d.text((x, y), ch, font=font_final, fill=fill, anchor="ls")
            x += font_final.getlength(ch)
        else:
            c = ch if ch == " " else rs.choice(GLYPHS)
            d.text((x, y), c, font=font_scr, fill=fill, anchor="ls")
            x += max(font_scr.getlength(c), font_final.getlength(ch))

def caption_row(d, words, times, t, y, font, gap=48, fill=(240, 240, 240), dim=None, cx=W / 2):
    widths = [font.getlength(w) for w in words]
    total = sum(widths) + gap * (len(words) - 1)
    x = cx - total / 2
    for w, wd, tt in zip(words, widths, times):
        a = prog(t, tt, tt + 0.08)
        if a > 0:
            col = fill if dim is None else dim
            c = tuple(int(v * a) for v in col)
            d.text((x, y + (1 - a) * 6), w, font=font, fill=c, anchor="ls")
        x += wd + gap

def track_box(d, box, t, t0, col=RED, width=3):
    """red tracking box that snaps in, with the little filled tab"""
    p = expo_out(prog(t, t0, t0 + 0.18))
    if p <= 0: return
    x0, y0, x1, y1 = box
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    s = 1.35 - 0.35 * p
    hw, hh = (x1 - x0) / 2 * s, (y1 - y0) / 2 * s
    b = (cx - hw, cy - hh, cx + hw, cy + hh)
    d.rectangle(b, outline=col, width=width)
    d.rectangle((b[0], b[1] - 7, b[0] + (b[2] - b[0]) * 0.22, b[1]), fill=col)

def boxed_word(d, word, x, y, font, t, t0, inv=False, pad=(10, 4)):
    if t < t0: return
    fg, bgc = ((255, 255, 255), RED) if inv else ((10, 10, 10), (246, 246, 246))
    l, tp, r, b = d.textbbox((x, y), word, font=font, anchor="ls")
    pop = 1 if t - t0 > 0.04 else 0.0
    d.rectangle((l - pad[0], tp - pad[1] - 2, r + pad[0], b + pad[1] + 2), fill=bgc)
    d.text((x, y), word, font=font, fill=fg, anchor="ls")

def plus(d, x, y, s=7, col=(200, 200, 200)):
    d.line((x - s, y, x + s, y), fill=col, width=2); d.line((x, y - s, x, y + s), fill=col, width=2)

def serif_word(layer_d, word, font, cx, cy, t, t_in, t_out, stagger=0.035, fill=(240, 240, 238)):
    total = font.getlength(word); x = cx - total / 2
    n = len(word)
    for i, ch in enumerate(word):
        a_in = ease_out(prog(t, t_in + i * stagger, t_in + i * stagger + 0.12))
        a_out = 1 - prog(t, t_out + i * stagger * 0.6, t_out + i * stagger * 0.6 + 0.05)
        a = min(a_in, a_out)
        if a > 0.02:
            c = fill + (int(255 * a),)
            layer_d.text((x, cy + (1 - a_in) * 40), ch, font=font, fill=c, anchor="ls")
        x += font.getlength(ch)

def comp_bbox(alpha_img, min_area=400, n=None):
    a = np.asarray(alpha_img) > 100
    lab, k = ndimage.label(a)
    objs = ndimage.find_objects(lab)
    out = []
    for i, sl in enumerate(objs):
        area = (lab[sl] == i + 1).sum()
        if area >= min_area:
            out.append((sl[1].start, sl[0].start, sl[1].stop, sl[0].stop, area))
    out.sort(key=lambda b: -b[4])
    out = out[:n] if n else out
    return [b[:4] for b in out]

def map_box(b, xf):
    x0, y0, s = xf
    return ((b[0] - x0) * s, (b[1] - y0) * s, (b[2] - x0) * s, (b[3] - y0) * s)

# ---------------- assets ----------------
print("preparing assets...", flush=True)
# Statue of Liberty sticker
lib = bbox_crop(load("cut/liberty.png").convert("RGBA"))
lib = lib.resize((int(lib.width * 1750 / lib.height), 1750), Image.LANCZOS)
lib_bw = bw(lib, 1.5, 1.05)
LIB, LIBPAD = sticker(lib_bw, thick=16, step=6)
LIB_X, LIB_Y = 1080, 40         # position of sticker top-left in frame
# head box (relative to un-padded statue), tuned from a test frame
LIB_HEAD = (0.30, 0.135, 0.62, 0.235)

# planes
plane_src = load("img_raw/plane_boeing.jpg").convert("RGB")
plane_cut = load("cut/plane_boeing.png").convert("RGBA")
plane_bw = bw(plane_src, 1.25, 0.95)
plane_cut_bw = bw(plane_cut, 1.25, 0.95)
plane_boxes = comp_bbox(plane_cut.getchannel("A"), 2000, 3)

# phones
ph_src = load("img_raw/phones3.jpg").convert("RGB")
ph_cut = load("cut/phones3.png").convert("RGBA")
ph_bw = bw(ph_src, 1.3, 0.85)
ph_cut_bw = bw(ph_cut, 1.3, 1.0)
ph_boxes = comp_bbox(ph_cut.getchannel("A"), 5000, 4)

# machines
mach = bw(load("img_raw/mach1.jpg").convert("RGB"), 1.35, 0.9)

# india
ind1 = grade_doc(load("img_raw/india1.jpg").convert("RGB"))
ind3 = grade_doc(load("img_raw/india3.webp").convert("RGB"))

# lion stipple for title slam
lion = load("img_raw/lion.jpg").convert("L")
lm = np.asarray(lion) < 110
lm = ndimage.binary_fill_holes(ndimage.binary_closing(lm, iterations=3))
lion_mask = Image.fromarray((lm * 255).astype(np.uint8)).crop(Image.fromarray((lm * 255).astype(np.uint8)).getbbox())
def stipple(mask_img, width, seed=3, density=0.17, dot=3):
    m = mask_img.resize((width, int(mask_img.height * width / mask_img.width)), Image.LANCZOS)
    a = np.asarray(m) > 128
    rs = np.random.RandomState(seed)
    edge = ndimage.distance_transform_edt(a)
    yy_ = np.linspace(0, 1, a.shape[0])[:, None]
    dens = np.clip(density * (1.3 - 0.8 * yy_) + 0.55 * np.exp(-edge / 5.0), 0, 0.95)
    sel = (rs.rand(*a.shape) < dens / (dot * dot)) & a
    out = Image.new("RGBA", m.size, (0, 0, 0, 0))
    od = ImageDraw.Draw(out)
    ys, xs = np.nonzero(sel)
    for x, y in zip(xs, ys):
        od.rectangle((x, y, x + dot - 1, y + dot - 1), fill=(250, 250, 250, 255))
    return out
LION = stipple(lion_mask, 1150)

print("planes", plane_boxes, "phones", ph_boxes, flush=True)

# ---------------- scenes ----------------
def statue_layer(canvas, t, offs=(), reveal=None, seed=11):
    """draw statue sticker (with optional echo copies at x-offsets)"""
    for o in list(offs) + [0]:
        canvas.alpha_composite(LIB, (int(LIB_X + o), LIB_Y))
    if reveal is not None:
        pass

def scene_open(t, fi):
    """0 - 1.2  black, captions, statue materialises from pixel blocks, 'America' scrambles"""
    img = Image.new("RGBA", (W, H), BG + (255,))
    # statue building in from blocks (right side), like the pixel blocks in ref
    p = prog(t, 0.55, 1.2)
    if p > 0:
        layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        layer.alpha_composite(LIB, (LIB_X, LIB_Y))
        blk = 36 if p < 0.7 else 18
        lay = mosaic(layer, int(blk))
        bias = lambda gw, gh: np.tile(np.linspace(1, 0, gw)[None, :], (gh, 1))  # from the right edge
        m = block_mask(p * 0.9, 48, 5, bias=bias)
        al = np.asarray(lay.getchannel("A")).astype(np.float32) * (np.asarray(m) / 255.0) * min(1, p * 1.5)
        lay.putalpha(Image.fromarray(al.astype(np.uint8)))
        img.alpha_composite(lay)
    d = ImageDraw.Draw(img)
    f = inter_med(40)
    words = ["America", "loves", "a"]
    times = [0.0, 0.50, 0.98]
    if t < 0.92:
        caption_row(d, words, times, t, 560, f, gap=58)
    else:
        # 'America' turns into a scramble and lifts away, rest dims (as in ref)
        q = prog(t, 0.92, 1.2)
        widths = [f.getlength(w) for w in words]
        total = sum(widths) + 58 * 2
        x0 = W / 2 - total / 2
        caption_row(d, words[1:], times[1:], t, 560, f, gap=58, dim=(120, 120, 120), cx=W / 2 + (widths[0] + 58) / 2)
        fy = 560 - 200 * ease_in_out(q); fx = x0 - 140 * ease_in_out(q)
        rs = random.Random(int(t * 24))
        s = "".join(rs.choice(GLYPHS) for _ in "America")
        d.text((fx, fy), s, font=pixel(int(44 + 36 * q)), fill=(245, 245, 245), anchor="ls")
        d.line((fx + 8, fy + 40, fx + 8, fy + 90), fill=(150, 30, 30), width=3)
    return finish(img, fi, 5, False)

def scene_namecard(t, fi):
    """1.2 - 2.36  name card: United / [red] States, sticker statue, red box, echo trails"""
    lt = t - 1.2
    img = Image.new("RGBA", (W, H), BG + (255,))
    # echo trails between 0.45s and 0.95s
    offs = []
    e = prog(lt, 0.42, 0.62) * (1 - prog(lt, 0.85, 1.0))
    if e > 0:
        n = 3
        spread = 120 * ease_out(prog(lt, 0.42, 0.62)) * (1 - ease_in_out(prog(lt, 0.85, 1.0)))
        offs = [-spread * k for k in range(n, 0, -1)]
    # tiny drift
    dx = -20 * lt
    for o in offs + [0]:
        img.alpha_composite(LIB, (int(LIB_X + o + dx), LIB_Y))
    d = ImageDraw.Draw(img)
    # red head box
    hx0 = LIB_X + dx + LIBPAD + LIB_HEAD[0] * lib.width
    hy0 = LIB_Y + LIBPAD + LIB_HEAD[1] * lib.height
    hx1 = LIB_X + dx + LIBPAD + LIB_HEAD[2] * lib.width
    hy1 = LIB_Y + LIBPAD + LIB_HEAD[3] * lib.height
    track_box(d, (hx0, hy0, hx1, hy1), lt, 0.30)
    # name card text
    fb = inter_bold(104)
    tx, ty = 120, 470
    scramble_draw(d, (tx, ty), "United", lt, 0.0, 0.22, fb, pixel(92), (245, 245, 245), seed=1)
    # connector line from title to statue
    lw = fb.getlength("United")
    p = ease_out(prog(lt, 0.05, 0.35))
    lx0 = tx + lw + 14; lx1 = lx0 + (hx0 - 40 - lx0) * p
    d.line((lx0, ty - 36, lx1, ty - 36), fill=(235, 235, 235), width=3)
    if p >= 1:
        d.line((hx0 - 40, ty - 36, hx0 - 40, hy1 + 30), fill=(235, 235, 235), width=3)
        d.rectangle((hx0 - 46, hy1 + 24, hx0 - 34, hy1 + 36), outline=(190, 220, 60) if False else RED, width=3)
    # red block + States
    bp = expo_out(prog(lt, 0.08, 0.25))
    d.rectangle((tx, ty + 30, tx + 86 * bp, ty + 112), fill=RED)
    scramble_draw(d, (tx + 104, ty + 108), "States", lt, 0.10, 0.42, fb, pixel(92), (245, 245, 245), seed=2)
    # small mono subtitle under (ref: 'President & CEO of NVIDIA')
    scramble_draw(d, (tx + 104, ty + 150), "THE WORLD'S BIGGEST", lt, 0.20, 0.55, mono(22), mono(22), (200, 200, 200), seed=3)
    scramble_draw(d, (tx + 104, ty + 178), "CONSUMER MARKET", lt, 0.30, 0.62, mono(22), mono(22), (200, 200, 200), seed=4)
    # little decorative box (ref ☒)
    d.rectangle((120, 860, 148, 884), outline=(200, 200, 200), width=2)
    d.line((120, 860, 148, 884), fill=(200, 200, 200), width=2); d.line((148, 860, 120, 884), fill=(200, 200, 200), width=2)
    out = img
    # exit glitch -> pixel dissolve
    g = prog(t, 2.18, 2.36)
    out = finish(out, fi, 6, False)
    if g > 0:
        out = glitch(mosaic(out, int(1 + 30 * g)), g, fi)
    return out

def scene_planes(t, fi):
    """2.36 - 4.18  'As long as you're buying its' -> giant serif 'planes' behind cutout"""
    lt = t - 2.36
    z = 1.04 + 0.05 * lt
    bg, xf = view(plane_bw, z, 0.55, 0.5)
    cut, _ = view(plane_cut_bw, z, 0.55, 0.5)
    hit = 3.30
    if t < hit:
        bg = ImageEnhance.Brightness(bg).enhance(0.42)
    img = bg.convert("RGBA")
    if t >= hit:
        layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        serif_word(ImageDraw.Draw(layer), "planes", serif(470), W / 2, 700, t, hit, 4.06, 0.03)
        img.alpha_composite(layer)
        img.alpha_composite(cut)   # planes sit in front of the word
        d = ImageDraw.Draw(img)
        labels = ["787-10", "787-9", "787-8"]
        for k, b in enumerate(plane_boxes):
            mb = map_box(b, xf)
            mb = (mb[0] - 10, mb[1] - 10, mb[2] + 10, mb[3] + 10)
            track_box(d, mb, t, hit + 0.06 + 0.08 * k)
            if t > hit + 0.14 + 0.08 * k:
                d.text((mb[0], mb[3] + 26), labels[k % 3], font=mono(20), fill=(230, 230, 230), anchor="ls")
    d = ImageDraw.Draw(img)
    if t < hit + 0.04:
        caption_row(d, ["As", "long", "as", "you're", "buying", "its"], [2.36, 2.40, 2.58, 2.72, 2.88, 3.14], t, 560, inter_med(40), gap=52)
    out = finish(img, fi, 10)
    if t < 2.44: out = glitch(out, 1 - prog(t, 2.36, 2.44), fi)
    if hit <= t < hit + 0.05: out = glitch(out, 0.5, fi)
    return out

def scene_phones(t, fi):
    """4.18 - 4.56 'phones'"""
    lt = t - 4.18
    z = 1.02 + 0.10 * lt
    bg, xf = view(ph_bw, z, 0.5, 0.5)
    cut, _ = view(ph_cut_bw, z, 0.5, 0.5)
    img = bg.convert("RGBA")
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    serif_word(ImageDraw.Draw(layer), "phones", serif(480), W / 2, 720, t, 4.16, 9, 0.018)
    img.alpha_composite(layer)
    img.alpha_composite(cut)
    d = ImageDraw.Draw(img)
    for k, b in enumerate(sorted(ph_boxes)):
        mb = map_box(b, xf)
        track_box(d, (mb[0] - 8, mb[1] - 8, mb[2] + 8, mb[3] + 8), t, 4.20 + 0.04 * k)
    out = finish(img, fi, 10)
    if t < 4.24: out = glitch(out, 0.8, fi)
    return out

def scene_machines(t, fi):
    """4.56 - 5.40 'and machines' then pixel decay starts"""
    lt = t - 4.56
    z = 1.0 + 0.06 * lt
    bg, xf = view(mach, z, 0.5, 0.55)
    img = bg.convert("RGBA")
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ld = ImageDraw.Draw(layer)
    serif_word(ld, "machines", serif(400), W / 2, 760, t, 4.58, 9, 0.022)
    img.alpha_composite(layer)
    d = ImageDraw.Draw(img)
    boxed_word(d, "and", 300, 470, inter_semi(52), t, 4.56)
    track_box(d, (720, 330, 1080, 760), t, 4.75)
    out = finish(img, fi, 10)
    if t < 4.62: out = glitch(out, 0.7, fi)
    return out

def scene_fine(t, fi):
    """5.40 - 6.60 datamosh decay of machines into black, 'everything's fine.'"""
    lt = t - 5.40
    bg, _ = view(mach, 1.05 + 0.03 * lt, 0.5, 0.55)
    p = prog(t, 5.40, 6.05)
    blk = int(8 + 70 * p)
    m = mosaic(bg, blk)
    a = np.asarray(m).astype(np.float32)
    # random blocks drop out to black, noise, darken
    mask = np.asarray(block_mask(1 - p * 0.85, 48, 9 + fi // 3)).astype(np.float32)[..., None] / 255
    noise = np.repeat(np.repeat(GRAIN[fi % 6], 2, 0), 2, 1)[..., None]
    a = a * mask * (1 - p) ** 1.3 + noise * 18 * (1 - p * 0.6)
    img = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).convert("RGBA")
    d = ImageDraw.Draw(img)
    caption_row(d, ["everything's", "fine."], [5.54, 5.96], t, 560, inter_med(40), gap=52)
    out = finish(img, fi, 4, False)
    if t > 6.50: out = glitch(out, prog(t, 6.50, 6.60), fi)
    return out

def scene_trouble(t, fi):
    """6.60 - 7.66  graded india factory 1, single centred boxed word"""
    lt = t - 6.60
    shake = (math.sin(t * 7.3) * 4, math.cos(t * 5.1) * 3)
    bg, _ = view(ind1, 1.08 + 0.05 * lt, 0.5, 0.5, *shake)
    img = bg.convert("RGBA")
    d = ImageDraw.Draw(img)
    f = inter_semi(62)
    word = None
    for w, ts in [("The", 6.92), ("trouble", 7.04), ("starts", 7.28)]:
        if t >= ts: word = w
    if word:
        x = W / 2 - f.getlength(word) / 2
        boxed_word(d, word, x, 580, f, t, 0)
    out = finish(img, fi, 11)
    if t < 6.66: out = glitch(out, 0.8, fi)
    return out

LAYOUT = [("when", 7.70, 330, 250), ("the", 7.92, 1420, 210), ("buyer", 8.06, 240, 470),
          ("starts", 8.30, 1330, 520), ("building", 8.60, 640, 760), ("its", 8.90, 320, 930), ("own.", 9.12, 1210, 940)]

def scene_building(t, fi):
    """7.66 - 9.45  graded india factory 3, scattered boxed words accumulate"""
    lt = t - 7.66
    shake = (math.sin(t * 6.1) * 4, math.cos(t * 4.7) * 3)
    z = 1.06 + 0.07 * lt
    bg, xf = view(ind3, z, 0.5, 0.5, *shake)
    img = bg.convert("RGBA")
    d = ImageDraw.Draw(img)
    # tracking box on the phone in the worker's hands at 'building'
    hand = (815, 540, 970, 655)   # source px in india3 (1280x960)
    track_box(d, map_box(hand, xf), t, 8.60)
    f = inter_semi(64)
    for w, ts, x, y in LAYOUT:
        boxed_word(d, w, x, y, f if w != "own." else inter_bold(92), t, ts, inv=(w == "own."))
    out = finish(img, fi, 11)
    if t < 7.72: out = glitch(out, 0.6, fi)
    if t > 9.36: out = glitch(mosaic(out, int(1 + 40 * prog(t, 9.36, 9.45))), prog(t, 9.36, 9.45), fi)
    return out

def scene_title(t, fi):
    """9.45 - 10.0 red blackletter + stipple lion slam"""
    lt = t - 9.45
    img = Image.new("RGBA", (W, H), (8, 5, 6, 255))
    # red glow behind title
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    fbk = black(250)
    gd.text((W / 2, 330), "Make in India", font=fbk, fill=RED + (255,), anchor="ms")
    blur = glow.filter(ImageFilter.GaussianBlur(28))
    img.alpha_composite(blur); img.alpha_composite(blur)
    img.alpha_composite(glow)
    # stipple lion in front, slight push
    s = 1.0 + 0.06 * lt
    L = LION.resize((int(LION.width * s), int(LION.height * s)), Image.NEAREST)
    img.alpha_composite(L, (int(W / 2 - L.width / 2 - 10), int(250 - (s - 1) * 200)))
    d = ImageDraw.Draw(img)
    # typed paragraph columns (ref: wiki blurb)
    left = ["Make in India: launched in", "September 2014 to turn the", "country into a global", "manufacturing hub."]
    right = ["From phones to chips,", "India now wants to build", "what it used to buy."]
    nch = int(prog(lt, 0.0, 0.45) * 110)
    f = inter_med(24)
    c = 0
    for i, line in enumerate(left):
        k = clamp(nch - c, 0, len(line)); c += len(line)
        d.text((90, 470 + i * 32), line[:int(k)], font=f, fill=(225, 225, 225), anchor="ls")
    c = 0
    for i, line in enumerate(right):
        k = clamp(nch - c, 0, len(line)); c += len(line)
        d.text((1600, 470 + i * 32), line[:int(k)], font=f, fill=(225, 225, 225), anchor="ls")
    out = finish(img, fi, 8)
    if lt < 1 / 24 + 1e-6:   # white flash frame
        out = Image.blend(out, Image.new("RGB", (W, H), (255, 255, 255)), 0.75)
    elif lt < 0.12:
        out = glitch(out, 0.5, fi)
    return out

SCENES = [(0.0, scene_open), (1.2, scene_namecard), (2.36, scene_planes), (4.18, scene_phones),
          (4.56, scene_machines), (5.40, scene_fine), (6.60, scene_trouble), (7.66, scene_building),
          (9.45, scene_title)]

def frame(fi):
    t = fi / FPS
    fn = [f for s, f in SCENES if t >= s - 1e-9][-1]
    return fn(t, fi).convert("RGB")

if ONLY:
    for t in ONLY:
        frame(int(round(t * FPS))).save(f"{S}/work/test_{t:05.2f}.png")
    sys.exit()

ff = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS),
                       "-i", "-", "-c:v", "libx264", "-preset", "medium", "-crf", "16", "-pix_fmt", "yuv420p", OUT], stdin=subprocess.PIPE)
for fi in range(N):
    ff.stdin.write(frame(fi).tobytes())
    if fi % 24 == 0: print("frame", fi, flush=True)
ff.stdin.close(); ff.wait()
print("done", OUT)
