import re, sys, os
sys.path.insert(0, "prompts")
from lists_two import FLAT, EXP
POS = ["Top-left", "Top-right", "Bottom-left", "Bottom-right"]
BASE = ("Square 1:1 hand-drawn storybook stick-figure doodle illustration on warm beige parchment paper texture. "
"Characters are simple black-outline stick figures with round cream-colored heads, small dot eyes, tiny minimal faces, thin line limbs, and a small tuft of hair strands on top. "
"A soft painterly muted earthy scene in olive green, dusty blue and sandy brown, with light pencil-sketch shading and gentle paper grain. "
"Calm, respectful, thoughtful mood. No watermark.")
CTA_TOPIC = {"flat": "science", "exp": "money"}
CTA_STATIC = [
 ("By the way,", "A stick figure looks at the viewer with one finger raised, a small speech bubble with a light bulb."),
 ("if you want more reels on TOPIC,", "A stick figure holds a clipboard with simple icons, a dotted path to a glowing screen."),
 ("then this page is for you,", "A stick figure gestures a warm welcome toward a small wooden signpost with an arrow."),
 ("so follow along.", "A stick figure with a big smile points toward a bell icon, calm lakeside background."),
]
def content(items):
    return [x for x in items if not x[0].startswith(("By the way,", "if you want more reels", "then this page is for you", "so follow along"))]
def cta(topic):
    return [(p.replace("TOPIC", topic), d) for p, d in CTA_STATIC]
def merge(items, pairs):
    # pairs: list of (index_a, index_b) with b == a+1 in the content list; merge text and description
    out = list(items)
    for a, b in sorted(pairs, reverse=True):
        p = out[a][0] + " " + out[b][0]
        d = out[a][1] + " " + out[b][1]
        out[a:b+1] = [(p, d)]
    return out
def build(key, items, topic, folder, title, merges, splits):
    c = content(items)
    for a, b in sorted(merges, reverse=True):
        c = merge(c, [(a, b)])
    for idx, (p1, d1), (p2, d2) in sorted(splits, reverse=True):
        c[idx:idx+1] = [(p1, d1), (p2, d2)]
    mid = len(c) // 2
    seq = c[:mid] + cta(topic) + c[mid:]
    assert len(seq) % 4 == 0, (key, len(seq))
    os.makedirs(f"prompts/{folder}", exist_ok=True)
    out = [f"# {title}: 2x2 grid prompts ({len(seq)//4} grids = {len(seq)} scenes)", "",
           "Each box is self-contained: copy it, paste it, and generate one 1:1 image with four scenes. Reading order: top-left, top-right, bottom-left, bottom-right. No title text in any image.", ""]
    for g in range(len(seq)//4):
        chunk = seq[g*4:(g+1)*4]
        out += [f"## Grid {g+1:02d} (scenes {g*4+1}-{g*4+4})", ""]
        out += [f"{i+1}. {POS[i]}: {p}" for i,(p,_) in enumerate(chunk)]
        out += ["", "```text", BASE,
                "GRID: Exactly four equal square panels, two on top and two below. One thin, straight, plain white vertical line and one horizontal line cross at the exact centre of the image; no outer border. Each panel is a complete, independent scene that fills its square. Nothing crosses the dividing lines. All four panels share the same art style and line thickness."]
        for i,(_,d) in enumerate(chunk):
            out.append(f"{POS[i]} panel: {d} No letters, words or numbers.")
        out += ["COMPOSITION: Each panel shows one clear idea, readable at a glance on a phone, with an uncluttered background. Left and right are exact; never mirror a panel.",
                "AVOID: panel numbers, panel labels, merged or uneven panels, rounded panel corners, captions, subtitles, titles, watermarks, brand logos, national flags, social-media interface, black bars, photorealism, 3D render, glossy shading, neon or saturated colours, anime style, white heads, detailed human anatomy, blood or gore.", "```", ""]
    open(f"prompts/{folder}/grid_prompts.md","w").write("\n".join(out))
    open(f"prompts/{folder}/script.txt","w").write(" ".join(p for p,_ in seq) + "\n")
    print(key, "scenes", len(seq), "grids", len(seq)//4, "cta at scene", mid+1)

# Flat: 27 content scenes. Split one scene into two for a total of 28 (+4 CTA = 32).
flat_split_idx = None
for i,(p,d) in enumerate(content(FLAT)):
    if p.startswith("Because gravity would pull everything toward the center, forming a giant ball."):
        flat_split_idx = i
build("flat", FLAT, "science", "prompts/flat_earth", "Is the Earth flat?", [],
      [(flat_split_idx, ("Because gravity would pull everything toward the center,", "Everything pulled inward toward a central point."),
                        ("forming a giant ball.", "A round planet forming from pulled-in matter, a stick figure looking at it."))])
# Expensive: merge two pairs of content scenes to get a multiple of 4.
ec = content(EXP)
def idx(prefix):
    return [i for i,(p,_) in enumerate(ec) if p.startswith(prefix)][0]
m1 = idx("Then in 1911"); m2 = idx("Still, even if you combined both")
build("exp", EXP, "money", "prompts/expensive_things", "Most expensive things in the world", [(m1, m1+1), (m2, m2+1)], [])
