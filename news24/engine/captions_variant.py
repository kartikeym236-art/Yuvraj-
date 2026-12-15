"""Make a captioned short's spec from a day's spec.json.

    python3 engine/captions_variant.py days/<date>/spec.json [out.json] [style]

Every short ships as the original plus two clones (user's standing rule, 15 Dec 2026):
  reels    -> spec-captions.json  -> world-in-24h-<date>-captions.mp4
              white sentence-case TikTok Sans, thin outline, spoken word bold; track else-paris.mp3
  karaoke  -> spec-captions2.json -> world-in-24h-<date>-captions2.mp4
              one line of Inter SemiBold revealed word by word (upcoming words grey, spoken white,
              numbers and key verbs red); track a_good_man_with_a_broken_heart.mp3
Photos swap to img/alt/<name> when such a file exists.
"""
import json, os, sys

MUSIC_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets", "music")
NUM = (r"\d[\d,.]*%?|zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|"
       r"fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|"
       r"hundreds?|thousands?|millions?|billions?|percent|"
       r"[a-z]+-(one|two|three|four|five|six|seven|eight|nine)")
KEY_VERBS = r"killed|killing|died|dead|deadliest|resigned|trapped|pardoned|collided|massacre|explosion|earthquake|ceasefire|truce"

STYLES = {
    "reels": dict(
        style={"font": "TikTokSans-Medium.ttf", "active_font": "TikTokSans-Bold.ttf", "size": 52,
               "upper": False, "highlight": "#FFFFFF", "stroke": 3, "shadow": 4, "wrap": 420,
               "line_h": 1.12, "space": 0.8, "max_words": 4, "max_chars": 24},
        y=0.30, music="else-paris.mp3", out="spec-captions.json"),
    "karaoke": dict(
        style={"font": "Inter-SemiBold.ttf", "size": 34, "upper": False, "highlight": "#FFFFFF",
               "stroke": 0, "shadow": 5, "wrap": 10 ** 6, "max_words": 5, "max_chars": 32,
               "future": "#8C8C8C", "keys": f"({NUM})|({KEY_VERBS})", "key_color": "#E3262F"},
        y=0.265, music="a_good_man_with_a_broken_heart.mp3", out="spec-captions2.json"),
}
STYLE, CAPTION_Y = STYLES["reels"]["style"], STYLES["reels"]["y"]


def variant(spec_path, out_path=None, style="reels"):
    cfg = STYLES[style]
    d = os.path.dirname(os.path.abspath(spec_path))
    spec = json.load(open(spec_path))
    spec.update(captions=True, caption_y=cfg["y"], caption_style=cfg["style"],
                music=os.path.abspath(os.path.join(MUSIC_DIR, cfg["music"])))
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
    out_path = out_path or os.path.join(d, cfg["out"])
    json.dump(spec, open(out_path, "w"), indent=2, ensure_ascii=False)
    print(f"wrote {out_path} ({style}): {len(swapped)} alternate photos")


if __name__ == "__main__":
    variant(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None, sys.argv[3] if len(sys.argv) > 3 else "reels")
