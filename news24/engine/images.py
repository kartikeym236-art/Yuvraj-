"""Download the first usable photo from a list of candidate image URLs.

    python3 engine/images.py days/<date>/img/duterte.jpg URL1 URL2 URL3 ...

Tries each URL in order and keeps the first one that is a real image of at least
700px on its short side (falls back to the largest valid one). Candidate URLs
come from a Google Images search (Composio SERPER_SEARCH_IMAGES: `imageUrl`).
"""
from __future__ import annotations

import io
import sys
import urllib.request

from PIL import Image

UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/124.0 Safari/537.36")
MIN_SHORT = 700


def fetch(url, timeout=25):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "image/*,*/*"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        data = r.read(25_000_000)
    im = Image.open(io.BytesIO(data))
    im.load()
    return im.convert("RGB")


def main(out, urls):
    best = None
    for u in urls:
        try:
            im = fetch(u)
        except Exception as e:  # noqa: BLE001
            print(f"skip ({type(e).__name__}): {u[:90]}")
            continue
        short = min(im.size)
        print(f"ok {im.size[0]}x{im.size[1]}: {u[:90]}")
        if best is None or short > min(best[0].size):
            best = (im, u)
        if short >= MIN_SHORT:
            break
    if best is None:
        print("FAILED: no candidate downloaded")
        sys.exit(1)
    im, u = best
    im.save(out, quality=92)
    print(f"saved {out} ({im.size[0]}x{im.size[1]}) from {u}")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2:])
