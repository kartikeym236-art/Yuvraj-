"""Gentle border trim for creamy storybook images: strips plain cream/white margins (rows/cols that are
almost all the corner colour), then centre-crops square and resizes to 1024. Run after remove_marks.py."""
import sys, os, cv2, numpy as np
d = sys.argv[1]; n = 0
for f in sorted(os.listdir(d)):
    im = cv2.imread(os.path.join(d, f)); h, w = im.shape[:2]; g = im.astype(int)
    bg = np.median(np.concatenate([g[:4].reshape(-1, 3), g[-4:].reshape(-1, 3), g[:, :4].reshape(-1, 3), g[:, -4:].reshape(-1, 3)]), 0)
    plain = lambda a: (np.abs(a - bg).sum(-1) < 30).mean() > 0.97
    t, b, l, r = 0, h, 0, w
    while t < h // 3 and plain(g[t]): t += 1
    while b > 2 * h // 3 and plain(g[b - 1]): b -= 1
    while l < w // 3 and plain(g[:, l]): l += 1
    while r > 2 * w // 3 and plain(g[:, r - 1]): r -= 1
    if max(t, l, h - b, w - r) > 6:
        t += 6; l += 6; b -= 6; r -= 6; s = min(b - t, r - l); cy, cx = (t + b) // 2, (l + r) // 2
        c = im[cy - s // 2:cy + s // 2, cx - s // 2:cx + s // 2]
        cv2.imwrite(os.path.join(d, f), cv2.resize(c, (1024, 1024), interpolation=cv2.INTER_LANCZOS4)); n += 1
print(f"cropped {n} of {len(os.listdir(d))}")
