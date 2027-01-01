"""After remove_marks.py: erase the faint outline the sparkle leaves on plain areas, then crop cream margins.
    python pipeline/finish_images.py <in_dir> <out_dir> ['{"s04":[x,y,side]}']   (1024px images)
Only the 1-3 px wide outline is filled from its neighbours, so drawn lines crossing it stay.
For 2x2 grids: pass --outline-only to clean in place before split_grids.py."""
import sys, json, cv2, numpy as np
from pathlib import Path
E = np.load(Path(__file__).parent / "sparkle2_outline.npy"); C, R = 853, 48   # pixels remove_marks.py leaves dark
def deoutline(im):
    m = np.zeros(im.shape[:2], np.uint8); m[C-R:C+R, C-R:C+R] = E
    line = (cv2.morphologyEx(im, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8)).astype(int) - im).max(2) > 38
    m[cv2.dilate(line.astype(np.uint8), np.ones((3, 3), np.uint8)) > 0] = 0   # keep drawn strokes
    return cv2.inpaint(im, m, 2, cv2.INPAINT_TELEA)
def box(im):
    n = im.shape[0]; b = cv2.GaussianBlur(im, (0, 0), 3).astype(int)
    bg = np.median(np.concatenate([b[:14, :14], b[:14, -14:], b[-14:, :14], b[-14:, -14:]]).reshape(-1, 3), 0)
    m = np.abs(b - bg).max(2) > 9
    x, y = np.where(m.mean(0) > .10)[0], np.where(m.mean(1) > .10)[0]
    x0, x1, y0, y1 = x[0], x[-1] + 1, y[0], y[-1] + 1
    s = int(max(x1 - x0, y1 - y0) * .95); cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    return [int(np.clip(cx - s / 2, 0, n - s)), int(np.clip(cy - s / 2, 0, n - s)), s]
if __name__ == "__main__":
    if sys.argv[-1] == "--outline-only":
        for p in Path(sys.argv[1]).glob("*.png"): cv2.imwrite(str(p), deoutline(cv2.imread(str(p))))
        sys.exit()
    src, dst = Path(sys.argv[1]), Path(sys.argv[2]); ov = json.loads(sys.argv[3]) if len(sys.argv) > 3 else {}
    dst.mkdir(parents=True, exist_ok=True)
    for p in sorted(src.glob("*.png")):
        im = deoutline(cv2.imread(str(p))); x, y, s = ov.get(p.stem) or box(im); print(p.stem, x, y, s, end="; ")
        cv2.imwrite(str(dst / p.name), cv2.resize(im[y:y+s, x:x+s], (1024, 1024), interpolation=cv2.INTER_LANCZOS4))
