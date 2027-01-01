"""Split 2x2 grid images into four square panels, skipping dividers and paper margins.
    python pipeline/split_grids.py <grid_dir> <out_dir> ['{"g10":[50,40]}']
gNN.png -> gNN_1..4.png (top-left, top-right, bottom-left, bottom-right). Values are
[outer, inner] crops in px on a 1024 grid. Run remove_marks.py on the grids first."""
import sys, json, cv2
from pathlib import Path
src, dst = Path(sys.argv[1]), Path(sys.argv[2]); ov = json.loads(sys.argv[3]) if len(sys.argv) > 3 else {}
dst.mkdir(parents=True, exist_ok=True)
for f in sorted(src.glob("g*.png")):
    im = cv2.imread(str(f)); k = im.shape[0] / 1024; o, i = ov.get(f.stem, [10, 16])
    lo, hi = (round(o*k), round((512-i)*k)), (round((512+i)*k), round((1024-o)*k))
    for n, (y, x) in enumerate([(lo, lo), (lo, hi), (hi, lo), (hi, hi)], 1):
        cv2.imwrite(str(dst / f"{f.stem}_{n}.png"), cv2.resize(im[y[0]:y[1], x[0]:x[1]], (1024, 1024), interpolation=cv2.INTER_LANCZOS4))
