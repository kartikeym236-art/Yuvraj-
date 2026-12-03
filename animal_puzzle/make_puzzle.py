#!/usr/bin/env python3
"""
"How many animals?" puzzle generator.

Give it a PNG of any animal (transparent background works best) and it builds
a 3x3 grid that *looks* like 9 animals, but hides extra copies:

  * twin  - a duplicate placed just behind the main animal, slightly offset,
            so only a sliver of ears / back / tail peeks out.
  * baby  - a tiny copy sitting on top of the animal's body, blending into
            the fur.

It writes two images:
  <name>_puzzle.png  - the puzzle to post
  <name>_answer.png  - the same image with every hidden animal circled and
                       the total count written at the bottom

Usage:
  python make_puzzle.py dog.png
  python make_puzzle.py dog.png --hidden 6 --bg "#FDDFB0" --seed 7
  python make_puzzle.py photo.jpg --remove-white      # for white-background images

Requires: Pillow  (pip install pillow)
"""

import argparse
import os
import random

from PIL import Image, ImageChops, ImageDraw, ImageFont


# ---------------------------------------------------------------- helpers ---

def load_animal(path, remove_white=False, white_threshold=235):
    img = Image.open(path).convert("RGBA")
    if remove_white:
        px = img.load()
        w, h = img.size
        for y in range(h):
            for x in range(w):
                r, g, b, a = px[x, y]
                if r >= white_threshold and g >= white_threshold and b >= white_threshold:
                    px[x, y] = (r, g, b, 0)
    bbox = img.getchannel("A").point(lambda a: 255 if a > 20 else 0).getbbox()
    if not bbox:
        raise SystemExit("The image is fully transparent - nothing to use.")
    return img.crop(bbox)


def scale_to(img, target_h):
    ratio = target_h / img.height
    return img.resize((max(1, round(img.width * ratio)), max(1, round(target_h))), Image.LANCZOS)


def place_baby(main, baby_scale, rng, tries=400):
    """Find a spot for a tiny copy that sits fully on the main animal's body."""
    baby = scale_to(main, main.height * baby_scale)
    main_a = main.getchannel("A").point(lambda a: 255 if a > 200 else 0)
    baby_a = baby.getchannel("A").point(lambda a: 255 if a > 40 else 0)
    baby_area = baby_a.histogram()[255]

    best, best_score = None, -1.0
    for _ in range(tries):
        x = rng.randint(0, main.width - baby.width)
        # keep it off the face: lower ~65% of the animal
        y = rng.randint(int(main.height * 0.30), main.height - baby.height)
        region = main_a.crop((x, y, x + baby.width, y + baby.height))
        overlap = ImageChops.multiply(region, baby_a)
        covered = (overlap.histogram()[255]) / baby_area
        if covered > best_score:
            best, best_score = (x, y), covered
            if covered > 0.995:
                break
    return baby, best


def get_font(size):
    for name in ("DejaVuSans-Bold.ttf", "Arial Bold.ttf", "arialbd.ttf",
                 "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"):
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            continue
    return ImageFont.load_default()


# ------------------------------------------------------------------ build ---

def build(animal, size=1080, grid=3, hidden=6, bg="#FDDFB0", seed=None,
          fill=0.68, twin_ratio=0.5):
    rng = random.Random(seed)
    canvas = Image.new("RGBA", (size, size), bg)
    cell = size / grid
    answers = []  # (box, kind)

    n_cells = grid * grid
    hidden = max(0, min(hidden, n_cells))
    hidden_cells = rng.sample(range(n_cells), hidden)
    n_twin = round(hidden * twin_ratio)
    kinds = {c: ("twin" if i < n_twin else "baby") for i, c in enumerate(hidden_cells)}

    for idx in range(n_cells):
        row, col = divmod(idx, grid)
        # slight size variation, like a real photo grid
        h = cell * fill * rng.uniform(0.93, 1.03)
        main = scale_to(animal, h)
        if main.width > cell * 0.85:               # very wide animals
            main = scale_to(animal, h * (cell * 0.85) / main.width)
        cx = col * cell + cell / 2 + rng.uniform(-cell * 0.03, cell * 0.03)
        cy = row * cell + cell / 2 + rng.uniform(-cell * 0.03, cell * 0.03)
        mx, my = round(cx - main.width / 2), round(cy - main.height / 2)

        kind = kinds.get(idx)
        if kind == "twin":
            # twin hides right behind: small upward + sideways shift
            side = rng.choice([-1, 1])
            dx = round(side * main.width * rng.uniform(0.05, 0.08))
            dy = round(-main.height * rng.uniform(0.01, 0.04))
            twin = scale_to(animal, main.height * rng.uniform(0.98, 1.03))
            tx = mx + dx + (main.width - twin.width) // 2
            ty = my + dy + (main.height - twin.height)
            canvas.alpha_composite(twin, (tx, ty))
            answers.append(((tx, ty, tx + twin.width, ty + twin.height), kind))

        canvas.alpha_composite(main, (mx, my))

        if kind == "baby":
            baby, (bx, by) = place_baby(main, rng.uniform(0.20, 0.27), rng)
            canvas.alpha_composite(baby, (mx + bx, my + by))
            answers.append(((mx + bx, my + by, mx + bx + baby.width, my + by + baby.height), kind))

    total = n_cells + hidden
    return canvas.convert("RGB"), answers, total


def draw_answer(puzzle, answers, total):
    img = puzzle.copy()
    d = ImageDraw.Draw(img)
    w = img.width
    lw = max(3, w // 270)
    for (x0, y0, x1, y1), kind in answers:
        color = (230, 30, 60) if kind == "twin" else (20, 120, 230)
        if kind == "twin":
            # circle just the head area of the twin, where it peeks out
            hh = (y1 - y0) * 0.45
            box = (x0 - 6, y0 - 6, x1 + 6, y0 + hh)
        else:
            pad = (x1 - x0) * 0.25
            box = (x0 - pad, y0 - pad, x1 + pad, y1 + pad)
        d.ellipse(box, outline=color, width=lw)

    # answer goes on a strip below the picture so it never hides an animal
    font = get_font(w // 18)
    text = f"Answer: {total}"
    tw, th = d.textbbox((0, 0), text, font=font)[2:]
    strip = th + w // 15
    out = Image.new("RGB", (w, img.height + strip), (255, 255, 255))
    out.paste(img, (0, 0))
    ImageDraw.Draw(out).text(((w - tw) / 2, img.height + (strip - th) / 2 - th * 0.15),
                             text, fill=(20, 20, 20), font=font)
    img = out
    return img


# -------------------------------------------------------------------- cli ---

def main():
    p = argparse.ArgumentParser(description="Make a 'how many animals?' hidden-copy puzzle.")
    p.add_argument("image", help="PNG of an animal (transparent background preferred)")
    p.add_argument("--hidden", type=int, default=6, help="number of hidden extra animals (0-9, default 6 -> 15 total)")
    p.add_argument("--twins", type=float, default=0.5, help="share of hidden ones that are 'twins behind' (rest are babies), default 0.5")
    p.add_argument("--bg", default="#FDDFB0", help="background colour (default peach #FDDFB0)")
    p.add_argument("--size", type=int, default=1080, help="output size in px (square, default 1080)")
    p.add_argument("--seed", type=int, default=None, help="random seed for a repeatable layout")
    p.add_argument("--remove-white", action="store_true", help="make a white background transparent")
    p.add_argument("--out", default=None, help="output folder (default: next to the input image)")
    a = p.parse_args()

    animal = load_animal(a.image, remove_white=a.remove_white)
    puzzle, answers, total = build(animal, size=a.size, hidden=a.hidden, bg=a.bg,
                                   seed=a.seed, twin_ratio=a.twins)
    answer = draw_answer(puzzle, answers, total)

    out_dir = a.out or os.path.dirname(os.path.abspath(a.image))
    os.makedirs(out_dir, exist_ok=True)
    base = os.path.splitext(os.path.basename(a.image))[0]
    pz = os.path.join(out_dir, f"{base}_puzzle.png")
    an = os.path.join(out_dir, f"{base}_answer.png")
    puzzle.save(pz)
    answer.save(an)
    print(f"Puzzle : {pz}")
    print(f"Answer : {an}")
    print(f"Total animals: {total}  (9 visible + {a.hidden} hidden)")


if __name__ == "__main__":
    main()
