"""Orthographic camera, base-map rendering and country geometry."""
from __future__ import annotations

import json
import math
import os
from dataclasses import dataclass

import numpy as np

import imagery

HERE = os.path.dirname(os.path.abspath(__file__))
ASSETS = os.path.join(HERE, "..", "assets")
# 16:9 mode for the long YouTube video: NEWS24_ASPECT=16:9 (set by render.py --landscape
# before this module is imported). Vertical 720x1280 otherwise.
LANDSCAPE = os.environ.get("NEWS24_ASPECT") == "16:9"
W, H = (1280, 720) if LANDSCAPE else (720, 1280)
D2R = math.pi / 180


@dataclass
class Cam:
    lon: float
    lat: float
    R: float          # sphere radius in px
    cy: float = H * (0.54 if LANDSCAPE else 0.56)  # screen y of the view centre

    def key(self):
        return (round(self.lon, 4), round(self.lat, 4), round(self.R, 1), round(self.cy, 1))


# ---------------------------------------------------------------- projection
def forward(lon, lat, cam: Cam):
    """lon/lat (deg, arrays) -> screen x, y, visible."""
    lon = np.asarray(lon, np.float64) * D2R
    lat = np.asarray(lat, np.float64) * D2R
    l0, p0 = cam.lon * D2R, cam.lat * D2R
    cosc = math.sin(p0) * np.sin(lat) + math.cos(p0) * np.cos(lat) * np.cos(lon - l0)
    x = np.cos(lat) * np.sin(lon - l0)
    y = math.cos(p0) * np.sin(lat) - math.sin(p0) * np.cos(lat) * np.cos(lon - l0)
    return W / 2 + x * cam.R, cam.cy - y * cam.R, cosc > 0


def inverse(x, y, cam: Cam):
    """normalised plane coords (already / R) -> lon/lat deg for rho<=1."""
    rho = np.sqrt(x * x + y * y)
    c = np.arcsin(np.clip(rho, 0, 1))
    sc, cc = np.sin(c), np.cos(c)
    p0 = cam.lat * D2R
    with np.errstate(invalid="ignore", divide="ignore"):
        lat = np.arcsin(np.clip(cc * math.sin(p0) + np.where(rho > 0, y * sc * math.cos(p0) / rho, 0), -1, 1))
        lon = cam.lon * D2R + np.arctan2(x * sc, rho * cc * math.cos(p0) - y * sc * math.sin(p0))
    lon = (lon / D2R + 180) % 360 - 180
    return lon, lat / D2R


# ---------------------------------------------------------------- base map
_YY, _XX = np.mgrid[0:H, 0:W].astype(np.float32)
_BG = None
_regions: list[imagery.Layer] = []


def background():
    global _BG
    if _BG is None:
        cy = H * 0.45
        d = np.sqrt((_XX - W / 2) ** 2 + (_YY - cy) ** 2) / max(W, H)
        top = np.array([16, 22, 40], np.float32); edge = np.array([3, 5, 12], np.float32)
        t = np.clip(d / 0.75, 0, 1)[..., None]
        bg = top * (1 - t) + edge * t
        rng = np.random.default_rng(7)
        n = 260
        sx = rng.integers(0, W, n); sy = rng.integers(0, H, n); sb = rng.uniform(40, 170, n)
        for x, y, b in zip(sx, sy, sb):
            bg[y, x] = np.maximum(bg[y, x], b)
        _BG = bg
    return _BG


def add_region(lon_min, lat_min, lon_max, lat_max, deg_per_px_needed):
    """Load a hi-res imagery patch for a story area (cached)."""
    z = 0
    while z < imagery.MAX_Z and imagery.deg_per_px(z) > deg_per_px_needed:
        z += 1
    if z <= 4:
        return
    for L in _regions:
        if (L.dpp <= imagery.deg_per_px(z) and L.lon0 <= lon_min and L.lon1 >= lon_max
                and L.lat0 >= lat_max and L.lat1 <= lat_min):
            return
    _regions.append(imagery.build(z, lon_min, lat_min, lon_max, lat_max, max_tiles=220))
    _regions.sort(key=lambda L: -L.dpp)  # coarse first, finest last


_cache = {}


def render_base(cam: Cam) -> np.ndarray:
    k = cam.key()
    if k in _cache:
        return _cache[k]
    G = imagery.global_layer()
    out = background().copy()
    x = (_XX - W / 2) / cam.R
    y = (cam.cy - _YY) / cam.R
    rho = np.sqrt(x * x + y * y)
    inside = rho <= 1.0
    idx = np.nonzero(inside)
    if idx[0].size:
        lon, lat = inverse(x[idx], y[idx], cam)
        col = G.sample(lon, lat)
        px_deg = 1.0 / cam.R / D2R
        for L in _regions:
            if L.dpp < G.dpp and px_deg < G.dpp * 1.3:
                m = L.contains(lon, lat)
                if m.any():
                    col[m] = L.sample(lon[m], lat[m])
        # limb shading + atmospheric haze near the rim (only visible at globe scale)
        r = rho[idx]
        mu = np.sqrt(np.clip(1 - r * r, 0, 1))
        shade = (0.35 + 0.65 * mu ** 0.6)[:, None]
        haze = np.exp(-(1 - r) * cam.R / 38.0)[:, None] * 0.55
        col = col * shade * (1 - haze) + np.array([90, 150, 255], np.float32) * haze
        out[idx] = col
    # outer glow
    d = (rho - 1) * cam.R
    ring = (d > 0) & (d < 60)
    if ring.any():
        g = (np.exp(-d[ring] / 13.0) * 0.85)[:, None]
        out[ring] = out[ring] * (1 - g) + np.array([70, 140, 255], np.float32) * g
    if len(_cache) > 6:
        _cache.clear()
    _cache[k] = out
    return out


# ---------------------------------------------------------------- countries
_countries = {}


def _load(res):
    if res not in _countries:
        with open(os.path.join(ASSETS, "cache", f"countries{res}.geojson")) as f:
            fc = json.load(f)
        _countries[res] = fc["features"]
    return _countries[res]


def _rings(geom):
    if geom["type"] == "Polygon":
        return [np.array(geom["coordinates"][0])]
    return [np.array(p[0]) for p in geom["coordinates"]]


def find_country(code: str, res="10m"):
    code_u = code.upper()
    for f in _load(res):
        p = f["properties"]
        if code_u in (str(p.get("ADM0_A3", "")).upper(), str(p.get("ISO_A3", "")).upper(),
                      str(p.get("ISO_A2", "")).upper(), str(p.get("NAME", "")).upper(),
                      str(p.get("NAME_LONG", "")).upper(), str(p.get("ADMIN", "")).upper()):
            return f
    raise KeyError(f"country not found: {code}")


def country_rings(code, res="10m", min_frac=0.002):
    rings = _rings(find_country(code, res)["geometry"])
    # drop tiny islands relative to the main landmass (keeps outlines clean)
    areas = [abs(_area(r)) for r in rings]
    big = max(areas)
    return [r for r, a in zip(rings, areas) if a >= big * min_frac]


def _area(r):
    x, y = r[:, 0], r[:, 1]
    return 0.5 * (np.dot(x, np.roll(y, 1)) - np.dot(y, np.roll(x, 1)))


def country_bbox(codes, mainland=True):
    pts = []
    for c in codes:
        rings = country_rings(c, "50m")
        if mainland:
            rings = [max(rings, key=lambda r: abs(_area(r)))]
        pts.extend(rings)
    a = np.concatenate(pts)
    return a[:, 0].min(), a[:, 1].min(), a[:, 0].max(), a[:, 1].max()


_border_cache = None


def all_borders():
    """Concatenated 50m rings for background borders."""
    global _border_cache
    if _border_cache is None:
        rings = []
        for f in _load("50m"):
            rings.extend(_rings(f["geometry"]))
        lens = np.array([len(r) for r in rings])
        _border_cache = (np.concatenate(rings), np.cumsum(lens)[:-1])
    return _border_cache


def fit_cam(lon_min, lat_min, lon_max, lat_max, fill_w=None, fill_h=None, cy=None):
    if fill_w is None:
        fill_w = 0.50 if LANDSCAPE else 0.80
    if fill_h is None:
        fill_h = 0.58 if LANDSCAPE else 0.42
    if cy is None:
        cy = H * (0.56 if LANDSCAPE else 0.57)
    lon = (lon_min + lon_max) / 2
    lat = (lat_min + lat_max) / 2
    wr = (lon_max - lon_min) * D2R * math.cos(lat * D2R)
    hr = (lat_max - lat_min) * D2R
    R = min(W * fill_w / max(wr, 1e-3), H * fill_h / max(hr, 1e-3))
    return Cam(lon, lat, R, cy)


def great_circle(a, b, n=120):
    (lo1, la1), (lo2, la2) = a, b
    p1 = np.array([math.cos(la1 * D2R) * math.cos(lo1 * D2R), math.cos(la1 * D2R) * math.sin(lo1 * D2R), math.sin(la1 * D2R)])
    p2 = np.array([math.cos(la2 * D2R) * math.cos(lo2 * D2R), math.cos(la2 * D2R) * math.sin(lo2 * D2R), math.sin(la2 * D2R)])
    om = math.acos(np.clip(np.dot(p1, p2), -1, 1))
    if om < 1e-6:
        return np.array([[lo1, la1]] * n)
    t = np.linspace(0, 1, n)[:, None]
    p = (np.sin((1 - t) * om) * p1 + np.sin(t * om) * p2) / math.sin(om)
    return np.stack([np.arctan2(p[:, 1], p[:, 0]) / D2R, np.arcsin(p[:, 2]) / D2R], 1)
