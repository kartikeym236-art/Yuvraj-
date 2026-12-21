#!/usr/bin/env python3
"""Build the posting plan: per Page, 100 videos + 100 images in random order,
random 2-11 min gaps, all between START and END (UTC epoch).
Usage: python3 build_plan.py START END OUT.json"""
import csv, json, random, sys
from schedule import plan

RAW = "https://raw.githubusercontent.com/kartikeym236-art/Yuvraj-/ccr-62397978-v4vcuv/find_the_number/"
PAGES = [("My Craft", "1274395632416318", range(1, 101), 11),
         ("PuzzleVerse", "1250711031449634", range(101, 201), 22)]
CAPTIONS = [
    "Find the {t} 👀 Comment the row and column!",
    "Can you spot {t} in 15 seconds? ⏱️ Drop your answer below 👇",
    "Only sharp eyes can find {t} 🔍 Did you get it?",
    "Where is {t}? 🤔 Tag a friend who can find it faster!",
    "Quick brain test: find {t} 🧠 Comment where you found it!",
    "{t} is hiding somewhere 👀 Can you find it?",
    "Spot {t} before time runs out ⏳ Answer in the comments!",
    "99% miss the {t}… can you find it? 🔎",
    "Eye test 👁️ Find the {t}! Row and column in the comments 👇",
    "How fast can you find {t}? ⚡ Be honest in the comments!",
]
TAGS = ["#puzzle #brainteaser #findthenumber", "#eyetest #puzzlechallenge #iqtest",
        "#brainchallenge #puzzles #findit", "#numberpuzzle #focus #challenge",
        "#mindgames #puzzletime #spotit", "#brainteasers #riddle #puzzlegame"]

def rows(path):
    return list(csv.reader(open(path), delimiter="\t"))[1:]

start, end, out = int(sys.argv[1]), int(sys.argv[2]), sys.argv[3]
def video_rows(count=200, seed=2412):
    """Same puzzle sequence mycraft.py renders with this seed (no rendering)."""
    import mycraft as m
    rng, used, out = random.Random(seed), set(), []
    for n in range(1, count + 1):
        d = m.design((n - 1) // m.PER_DESIGN)
        t, dis = m.make_pair(rng, used)
        _, pos = m.make_frame(d, t, dis, rng)
        out.append([f"{n:03d}", "", t, dis, f"row {pos[0]}, column {pos[1]}"])
    return out

vids, imgs = video_rows(), rows("image_batch/answers.tsv")
posts = []
for name, pid, idx, seed in PAGES:
    rng = random.Random(seed)
    kinds = ["video"] * 100 + ["image"] * 100
    rng.shuffle(kinds)
    kinds.remove("video"); kinds.insert(0, "video")      # lead with a video
    times = plan(start, end, 200, seed)
    vq, iq = list(idx), list(idx)
    for k, (kind, t) in enumerate(zip(kinds, times)):
        n = (vq if kind == "video" else iq).pop(0)
        row = (vids if kind == "video" else imgs)[n - 1]
        target = row[2]
        fname = (f"mycraft_batch/{n:03d}_find_{target}.mp4" if kind == "video"
                 else f"image_batch/{n:03d}_find_{target}.jpg")
        cap = rng.choice(CAPTIONS).format(t=target) + "\n\n" + rng.choice(TAGS)
        posts.append(dict(page=name, page_id=pid, slot=k + 1, kind=kind, n=n, target=target,
                          answer=row[4], time=t, url=RAW + fname, file=fname, caption=cap))
json.dump(posts, open(out, "w"), indent=1, ensure_ascii=False)
for name, *_ in PAGES:
    p = [x for x in posts if x["page"] == name]
    g = [(b["time"] - a["time"]) / 60 for a, b in zip(p, p[1:])]
    print(name, len(p), "posts; videos", sum(x["kind"] == "video" for x in p),
          "; gaps", round(min(g), 1), "-", round(max(g), 1), "min; last at", p[-1]["time"])
