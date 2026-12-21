#!/usr/bin/env python3
"""4:5 puzzle-card images for photo posts; design changes every 5 images.
Uses designs 41+ so the images never repeat a video design or puzzle seed.
Usage: python3 images.py OUT_DIR [COUNT] [SEED] [DESIGN_OFFSET]"""
import os, random, sys
import mycraft as m

out = sys.argv[1]
count = int(sys.argv[2]) if len(sys.argv) > 2 else 200
rng = random.Random(int(sys.argv[3]) if len(sys.argv) > 3 else None)
offset = int(sys.argv[4]) if len(sys.argv) > 4 else 40
os.makedirs(out, exist_ok=True)
used, lines = set(), []
for n in range(1, count + 1):
    d = m.design(offset + (n - 1) // m.PER_DESIGN)
    t, dis = m.make_pair(rng, used)
    frame, pos = m.make_frame(d, t, dis, rng)
    cw = 1000 if d["aspect"] == 1.25 else 1010
    ch = int(cw * d["aspect"])
    x, y = (m.W - cw) // 2, (m.H - ch) // 2
    m_ = 40                                        # a slim margin of page colour
    card = frame.crop((x - m_, y - m_, x + cw + m_, y + ch + m_))
    card = card.resize((1080, 1350), resample=3)   # exact 4:5
    card.save(os.path.join(out, f"{n:03d}_find_{t}.jpg"), quality=92)
    lines.append(f"{n:03d}\tdesign {offset + (n - 1) // m.PER_DESIGN + 1}\t{t}\t{dis}\trow {pos[0]}, column {pos[1]}")
with open(os.path.join(out, "answers.tsv"), "w") as f:
    f.write("image\tdesign\ttarget\tdistractor\tanswer\n" + "\n".join(lines) + "\n")
print(len(lines), "images")
