"""Make the captioned short's spec from a day's spec.json.

    python3 engine/captions_variant.py days/<date>/spec.json [out.json]

House style for the captions version: word captions the whole time (below badges/panels),
display-font captions with the spoken word highlighted, the alternate photo set
(img/alt/<name>, same file names as img/), and the music bed assets/music/else-paris.mp3.
"""
import json, os, sys

STYLE = {"font": "Anton-Regular.ttf", "size": 64, "upper": True, "highlight": "#FFD23F", "stroke": 5}
MUSIC = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets", "music", "else-paris.mp3")


def variant(spec_path, out_path=None):
    d = os.path.dirname(os.path.abspath(spec_path))
    spec = json.load(open(spec_path))
    spec.update(captions=True, caption_y=0.895, caption_style=STYLE, music=os.path.abspath(MUSIC))
    swapped, missing = [], []
    for s in spec["stories"]:
        for b in s["beats"]:
            for it in b["show"]:
                if it.get("type") == "photo":
                    alt = os.path.join("img", "alt", os.path.basename(it["path"]))
                    if os.path.exists(os.path.join(d, alt)):
                        it["path"] = alt; swapped.append(alt)
                    else:
                        missing.append(it["path"])
    out_path = out_path or os.path.join(d, "spec-captions.json")
    json.dump(spec, open(out_path, "w"), indent=2, ensure_ascii=False)
    print(f"wrote {out_path}: {len(swapped)} alternate photos; no alternate for: {missing or 'none'}")


if __name__ == "__main__":
    variant(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None)
