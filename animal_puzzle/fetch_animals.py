#!/usr/bin/env python3
"""
Download animal photos from iNaturalist (only CC0 / CC BY / CC BY-SA licensed,
i.e. free to reuse, also commercially, with credit) and cut them out into
transparent PNGs, ready for make_puzzle.py.

How it works
  1. For each animal it asks iNaturalist for the most-liked, research-grade
     photos with a reusable licence.
  2. It downloads photos and removes the background with the ISNet
     "general-use" model (Apache-2.0), run locally with onnxruntime.
     The model (~170 MB) is downloaded from Hugging Face on first use.
  3. A cut-out counts only if it is one clear, whole animal (not cut off by
     the photo edge, not tiny). Of the good ones, the biggest/cleanest wins.
  Photographer credits (needed for CC BY) are written to animals/CREDITS.txt.

Usage
  python fetch_animals.py                     # default animal list
  python fetch_animals.py lion owl panda      # your own list
  python fetch_animals.py --random 8          # 8 random animals from the list

Requires: pillow, numpy, onnxruntime
"""

import argparse
import io
import json
import os
import random
import time
import urllib.parse
import urllib.request
from collections import deque

import numpy as np
from PIL import Image, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
UA = "AnimalPuzzleMaker/1.0 (hobby puzzle script; python urllib)"
MODEL_URL = "https://huggingface.co/x-Liola-x/isnet-general-use-onnx/resolve/main/isnet-general-use.onnx"
MODEL_PATH = os.path.join(HERE, "models", "isnet-general-use.onnx")

# short name -> scientific name on iNaturalist
ANIMALS = {
    "cat": "Felis catus", "dog": "Canis familiaris", "fox": "Vulpes vulpes", "rabbit": "Oryctolagus cuniculus",
    "owl": "Tyto alba", "parrot": "Ara macao", "penguin": "Aptenodytes forsteri", "lion": "Panthera leo",
    "tiger": "Panthera tigris", "panda": "Ailuropoda melanoleuca", "koala": "Phascolarctos cinereus",
    "horse": "Equus caballus", "cow": "Bos taurus", "pig": "Sus scrofa domesticus", "sheep": "Ovis aries",
    "goat": "Capra hircus", "duck": "Anas platyrhynchos", "chicken": "Gallus gallus domesticus",
    "hamster": "Mesocricetus auratus", "squirrel": "Sciurus vulgaris", "deer": "Odocoileus virginianus",
    "elephant": "Loxodonta africana", "giraffe": "Giraffa camelopardalis", "zebra": "Equus quagga",
    "frog": "Agalychnis callidryas", "turtle": "Chelonoidis niger", "monkey": "Macaca fuscata",
    "bear": "Ursus arctos", "wolf": "Canis lupus", "raccoon": "Procyon lotor",
    "hedgehog": "Erinaceus europaeus", "kangaroo": "Osphranter rufus", "meerkat": "Suricata suricatta",
    "red_panda": "Ailurus fulgens", "otter": "Enhydra lutris", "flamingo": "Phoenicopterus ruber",
    "toucan": "Ramphastos toco", "alpaca": "Vicugna pacos", "capybara": "Hydrochoerus hydrochaeris",
    "sloth": "Bradypus variegatus", "chameleon": "Chamaeleo calyptratus", "polar_bear": "Ursus maritimus",
    "cheetah": "Acinonyx jubatus", "peacock": "Pavo cristatus", "camel": "Camelus dromedarius",
    "donkey": "Equus asinus", "leopard": "Panthera pardus", "hippo": "Hippopotamus amphibius",
    "rhino": "Ceratotherium simum", "gorilla": "Gorilla gorilla", "chimpanzee": "Pan troglodytes",
    "swan": "Cygnus olor", "goose": "Anser anser", "turkey": "Meleagris gallopavo", "pigeon": "Columba livia",
    "crocodile": "Crocodylus niloticus", "iguana": "Iguana iguana", "lemur": "Lemur catta",
    "beaver": "Castor canadensis", "moose": "Alces alces", "bison": "Bison bison", "llama": "Lama glama",
    "ostrich": "Struthio camelus", "eagle": "Haliaeetus leucocephalus", "chipmunk": "Tamias striatus",
    "guinea_pig": "Cavia porcellus", "seal": "Phoca vitulina", "badger": "Meles meles", "lynx": "Lynx lynx",
}
LICENSES = "cc0,cc-by,cc-by-sa"


# ---------------------------------------------------------------- network ---

def get(url, tries=5):
    """GET with polite retries."""
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=90) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code == 404 or i == tries - 1:
                raise
            time.sleep(min(60, 8 * (i + 1)))
        except Exception:  # noqa: BLE001
            if i == tries - 1:
                raise
            time.sleep(5)


def inat_photos(taxon, n=12):
    """Most-liked research-grade photos of a species with a reusable licence."""
    q = urllib.parse.urlencode({
        "taxon_name": taxon, "photo_license": LICENSES, "quality_grade": "research",
        "order_by": "votes", "per_page": n, "photos": "true",
    })
    data = json.loads(get("https://api.inaturalist.org/v1/observations?" + q))
    out = []
    for o in data.get("results", []):
        for p in o.get("photos", [])[:1]:
            if p.get("license_code") not in LICENSES.split(","):
                continue
            out.append({
                "url": p["url"].replace("square", "large"),
                "credit": p.get("attribution", ""),
                "page": f"https://www.inaturalist.org/photos/{p['id']}",
            })
    return out


# ------------------------------------------------------ background removal ---

_session = None


def model():
    global _session
    if _session is None:
        import onnxruntime as ort
        if not os.path.exists(MODEL_PATH):
            os.makedirs(os.path.dirname(MODEL_PATH), exist_ok=True)
            print("Downloading background-removal model (~170 MB, one time)...")
            urllib.request.urlretrieve(MODEL_URL, MODEL_PATH)
        _session = ort.InferenceSession(MODEL_PATH, providers=["CPUExecutionProvider"])
    return _session


def cutout(img):
    """Return an RGBA image with the background removed."""
    img = img.convert("RGB")
    x = np.asarray(img.resize((1024, 1024), Image.BILINEAR), dtype=np.float32)
    x = x / max(x.max(), 1e-6) - 0.5
    x = x.transpose(2, 0, 1)[None]
    s = model()
    pred = s.run(None, {s.get_inputs()[0].name: x})[0][0, 0]
    pred = (pred - pred.min()) / max(pred.max() - pred.min(), 1e-6)
    mask = Image.fromarray((pred * 255).astype(np.uint8)).resize(img.size, Image.BILINEAR)
    mask = keep_largest(mask)
    out = img.convert("RGBA")
    out.putalpha(mask)
    return out


def keep_largest(mask):
    """Drop stray blobs: keep only the biggest connected subject."""
    small = mask.resize((max(1, mask.width // 4), max(1, mask.height // 4)))
    m = np.asarray(small) > 128
    h, w = m.shape
    seen = np.zeros_like(m)
    best, best_size = None, 0
    for sy in range(h):
        for sx in range(w):
            if m[sy, sx] and not seen[sy, sx]:
                comp, q = [], deque([(sy, sx)])
                seen[sy, sx] = True
                while q:
                    y, x = q.popleft()
                    comp.append((y, x))
                    for ny, nx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                        if 0 <= ny < h and 0 <= nx < w and m[ny, nx] and not seen[ny, nx]:
                            seen[ny, nx] = True
                            q.append((ny, nx))
                if len(comp) > best_size:
                    best, best_size = comp, len(comp)
    if not best:
        return mask
    keep = np.zeros((h, w), np.uint8)
    ys, xs = zip(*best)
    keep[list(ys), list(xs)] = 255
    keep_img = Image.fromarray(keep).resize(mask.size, Image.NEAREST).filter(ImageFilter.MaxFilter(9))
    return Image.fromarray(np.minimum(np.asarray(mask), np.asarray(keep_img)))


def score_cutout(rgba):
    """0 = reject. Otherwise higher is better: one whole, big, cleanly-cut animal."""
    a = np.asarray(rgba.getchannel("A"))
    solid = a > 128
    h, w = solid.shape
    frac = solid.mean()
    if not (0.06 < frac < 0.70):
        return 0
    edge = max(2, min(h, w) // 100)
    top, bottom = solid[:edge].mean() > 0.01, solid[-edge:].mean() > 0.01
    left, right = solid[:, :edge].mean() > 0.01, solid[:, -edge:].mean() > 0.01
    if top or left or right or bottom:      # animal is cut off by the photo frame
        return 0
    ys, xs = np.nonzero(solid)
    bh, bw = ys.max() - ys.min() + 1, xs.max() - xs.min() + 1
    if bh < 250 or bw < 150:
        return 0
    fill = solid.sum() / (bh * bw)          # very low fill = spindly or several animals
    if fill < 0.30:
        return 0
    soft = ((a > 30) & (a < 220)).sum() / max(1, solid.sum())   # fuzzy, uncertain edges
    return bh * bw * fill / (1 + 4 * soft)


# ------------------------------------------------------------------- main ---

def fetch(name, out_dir, credits, tries=10, candidates=0):
    taxon = ANIMALS.get(name.lower(), name)
    try:
        photos = inat_photos(taxon, n=tries)
    except Exception as e:  # noqa: BLE001
        print(f"  {name}: iNaturalist search failed ({e})")
        return None
    best, best_score = None, 0
    scored = []
    for ph in photos:
        try:
            img = Image.open(io.BytesIO(get(ph["url"])))
            img.load()
        except Exception:  # noqa: BLE001
            continue
        rgba = cutout(img)
        sc = score_cutout(rgba)
        if sc > 0:
            scored.append((sc, rgba, ph))
        if sc > best_score:
            best, best_score = (rgba, ph), sc
    if candidates:
        # save the top few so a person can pick the right one by eye
        scored.sort(key=lambda t: -t[0])
        for k, (_, rgba, ph) in enumerate(scored[:candidates], 1):
            rgba = rgba.crop(rgba.getchannel("A").point(lambda v: 255 if v > 20 else 0).getbbox())
            rgba.save(os.path.join(out_dir, f"{name}__{k}.png"))
            credits.append(f"{name}__{k}: {ph['credit']} - {ph['page']}")
        print(f"  {name}: saved {min(len(scored), candidates)} candidates")
        return None
    if not best:
        print(f"  {name}: no usable photo found")
        return None
    rgba, ph = best
    rgba = rgba.crop(rgba.getchannel("A").point(lambda v: 255 if v > 20 else 0).getbbox())
    path = os.path.join(out_dir, f"{name.replace(' ', '_')}.png")
    rgba.save(path)
    credits.append(f"{name}: {ph['credit']} - {ph['page']}")
    print(f"  {name}: OK  ({ph['credit'][:70]})")
    return path


def main():
    ap = argparse.ArgumentParser(description="Download animal photos and cut them out as transparent PNGs.")
    ap.add_argument("animals", nargs="*", help=f"animal names, e.g. lion owl. Known: {', '.join(ANIMALS)}")
    ap.add_argument("--random", type=int, default=0, help="pick N random animals from the built-in list")
    ap.add_argument("--out", default=os.path.join(HERE, "animals"))
    ap.add_argument("--candidates", type=int, default=0,
                    help="save the top N cut-outs per animal (name__1.png ...) to choose from by hand")
    ap.add_argument("--tries", type=int, default=10, help="photos to try per animal (more = better odds, slower)")
    a = ap.parse_args()

    names = a.animals or (random.sample(list(ANIMALS), min(a.random, len(ANIMALS))) if a.random
                          else list(ANIMALS)[:12])
    os.makedirs(a.out, exist_ok=True)
    credits, got = [], []
    for n in names:
        p = fetch(n, a.out, credits, tries=a.tries, candidates=a.candidates)
        if p:
            got.append(p)
        time.sleep(1)  # be polite to iNaturalist
    if credits:
        with open(os.path.join(a.out, "CREDITS.txt"), "a") as f:
            f.write("\n".join(credits) + "\n")
    print(f"\nDone: {len(got)} of {len(names)} animals saved in {a.out}")


if __name__ == "__main__":
    main()
