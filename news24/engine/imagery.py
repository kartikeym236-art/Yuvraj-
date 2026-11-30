"""NASA GIBS imagery (public domain) — Blue Marble + shaded relief + bathymetry.

Tiles come from the EPSG:4326 WMTS endpoint. Tile geometry for these sets:
level z has 0.5625 / 2**z degrees per pixel, 512px tiles, origin (-180, 90).
Tiles are cached on disk so repeat renders don't refetch.
"""
from __future__ import annotations

import io
import math
import os
import concurrent.futures as cf
import urllib.request

import numpy as np
from PIL import Image

LAYER = "BlueMarble_ShadedRelief_Bathymetry"
URL = ("https://gibs.earthdata.nasa.gov/wmts/epsg4326/best/" + LAYER +
       "/default/2004-08-01/500m/{z}/{row}/{col}.jpeg")
TILE = 512
MAX_Z = 7
HERE = os.path.dirname(os.path.abspath(__file__))
CACHE = os.path.join(HERE, "..", "assets", "cache", "tiles")


def deg_per_px(z: int) -> float:
    return 0.5625 / (2 ** z)


def _tile_counts(z):
    span = TILE * deg_per_px(z)
    return math.ceil(360 / span), math.ceil(180 / span)


def _fetch(z, row, col):
    path = os.path.join(CACHE, str(z), f"{row}_{col}.jpg")
    if os.path.exists(path) and os.path.getsize(path) > 0:
        return path
    os.makedirs(os.path.dirname(path), exist_ok=True)
    url = URL.format(z=z, row=row, col=col)
    for attempt in range(4):
        try:
            with urllib.request.urlopen(url, timeout=30) as r:
                data = r.read()
            Image.open(io.BytesIO(data)).verify()
            with open(path, "wb") as f:
                f.write(data)
            return path
        except Exception:  # noqa: BLE001 - retry any network hiccup
            if attempt == 3:
                return None
    return None


class Layer:
    """A georeferenced RGB float32 raster covering [lon0,lon1]x[lat1,lat0]."""

    def __init__(self, arr, lon0, lat0, dpp, wrap=False):
        self.arr = arr
        self.lon0, self.lat0, self.dpp = lon0, lat0, dpp
        self.h, self.w = arr.shape[:2]
        self.lon1 = lon0 + self.w * dpp
        self.lat1 = lat0 - self.h * dpp
        self.wrap = wrap

    def contains(self, lon, lat):
        return (lon >= self.lon0) & (lon <= self.lon1) & (lat <= self.lat0) & (lat >= self.lat1)

    def sample(self, lon, lat):
        x = (lon - self.lon0) / self.dpp - 0.5
        y = (self.lat0 - lat) / self.dpp - 0.5
        if self.wrap:
            x = np.mod(x, self.w)
        x0 = np.floor(x).astype(np.int32)
        y0 = np.floor(y).astype(np.int32)
        fx = (x - x0)[..., None]
        fy = (y - y0)[..., None]
        if self.wrap:
            x0 = np.mod(x0, self.w)
            x1 = (x0 + 1) % self.w
        else:
            x0 = np.clip(x0, 0, self.w - 1)
            x1 = np.clip(x0 + 1, 0, self.w - 1)
        y0c = np.clip(y0, 0, self.h - 1)
        y1 = np.clip(y0 + 1, 0, self.h - 1)
        a = self.arr
        top = a[y0c, x0].astype(np.float32) * (1 - fx) + a[y0c, x1] * fx
        bot = a[y1, x0].astype(np.float32) * (1 - fx) + a[y1, x1] * fx
        return top * (1 - fy) + bot * fy


def build(z, lon_min=-180.0, lat_min=-90.0, lon_max=180.0, lat_max=90.0, max_tiles=400):
    """Mosaic tiles at level z covering the bbox. Returns a Layer."""
    z = min(z, MAX_Z)
    dpp = deg_per_px(z)
    span = TILE * dpp
    ncol, nrow = _tile_counts(z)
    c0 = max(0, int((lon_min + 180) // span)); c1 = min(ncol - 1, int((lon_max + 180) // span))
    r0 = max(0, int((90 - lat_max) // span)); r1 = min(nrow - 1, int((90 - lat_min) // span))
    while (c1 - c0 + 1) * (r1 - r0 + 1) > max_tiles and z > 0:
        return build(z - 1, lon_min, lat_min, lon_max, lat_max, max_tiles)
    jobs = [(z, r, c) for r in range(r0, r1 + 1) for c in range(c0, c1 + 1)]
    with cf.ThreadPoolExecutor(16) as ex:
        paths = list(ex.map(lambda j: _fetch(*j), jobs))
    W = (c1 - c0 + 1) * TILE
    H = (r1 - r0 + 1) * TILE
    mosaic = np.zeros((H, W, 3), np.uint8)
    for (zz, r, c), p in zip(jobs, paths):
        if p is None:
            continue
        im = np.asarray(Image.open(p).convert("RGB"))
        mosaic[(r - r0) * TILE:(r - r0) * TILE + im.shape[0], (c - c0) * TILE:(c - c0) * TILE + im.shape[1]] = im
    lon0 = -180 + c0 * span
    lat0 = 90 - r0 * span
    # crop anything past the world edge
    max_w = int(round((180 - lon0) / dpp)); max_h = int(round((lat0 + 90) / dpp))
    mosaic = mosaic[:max_h, :max_w]
    full_world = c0 == 0 and c1 == ncol - 1
    return Layer(grade(mosaic), lon0, lat0, dpp, wrap=full_world)


def grade(rgb_u8):
    """Colour grade to the moody 'briefing' look: darker, slightly desaturated, cool."""
    a = rgb_u8.astype(np.float32) / 255.0
    lum = a @ np.array([0.299, 0.587, 0.114], np.float32)
    a = lum[..., None] + (a - lum[..., None]) * 0.82  # desaturate
    a = np.clip(a, 0, 1) ** 1.15 * 0.86               # deepen
    a[..., 2] = np.clip(a[..., 2] * 1.06 + 0.012, 0, 1)  # cool tint
    return (a * 255).astype(np.uint8)


_GLOBAL = None


def global_layer(z=4):
    global _GLOBAL
    if _GLOBAL is None:
        npy = os.path.join(CACHE, f"global_z{z}.npy")
        if os.path.exists(npy):
            arr = np.load(npy)
            _GLOBAL = Layer(arr, -180.0, 90.0, deg_per_px(z), wrap=True)
        else:
            _GLOBAL = build(z, max_tiles=10_000)
            os.makedirs(CACHE, exist_ok=True)
            np.save(npy, _GLOBAL.arr)
    return _GLOBAL
