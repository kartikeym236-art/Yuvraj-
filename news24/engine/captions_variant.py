"""Make the captioned short's spec from a day's spec.json.

    python3 engine/captions_variant.py days/<date>/spec.json [out.json]

Captions version: word captions the whole time in the user's Reels style (see STYLE), the alternate photo set
(img/alt/<name>, same file names as img/), and the music bed assets/music/else-paris.mp3.
"""
import json, os, sys

# Reels-style captions (user's reference, 15 Dec 2026): white sentence-case TikTok Sans with a thin
# dark outline, the spoken word in bold, up to 4 words over 1-2 lines, in the upper part of the frame.
STYLE = {"font": "TikTokSans-Medium.ttf", "active_font": "TikTokSans-Bold.ttf", "size": 52,
         "upper": False, "highlight": "#FFFFFF", "stroke": 3, "shadow": 4, "wrap": 420,
         "line_h": 1.12, "space": 0.8, "max_words": 4, "max_chars": 24}
CAPTION_Y = 0.30
MUSIC = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets", "music", "else-paris.mp3")


def variant(spec_path, out_path=None):
    d = os.path.dirname(os.path.abspath(spec_path))
    spec = json.load(open(spec_path))
    spec.update(captions=True, caption_y=CAPTION_Y, caption_style=STYLE, music=os.path.abspath(MUSIC))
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
