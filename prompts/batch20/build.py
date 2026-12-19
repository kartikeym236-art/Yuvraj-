import re, json, shutil, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from reels1 import R as A
from reels2 import R as B
from reels3 import R as C
from reels4 import R as D
R = {**A, **B, **C, **D}
ROOT = "/home/user/Yuvraj-"
STYLE = ("Square 1:1 hand-drawn storybook stick-figure doodle illustration on a smooth, plain, soft creamy off-white background with a creamy theme, "
 "with no paper grain, no texture noise and no speckles. No title and no heading anywhere in the image. Characters are simple thin-line stick figures "
 "drawn with a very thin, delicate dark-charcoal line, with round pale cream-colored heads, small dot eyes, tiny minimal faces, thin line limbs, and a "
 "small tuft of hair strands on top. A soft painterly setting ({setting}) with a very weak, subtle, muted and desaturated palette: pale sage green, "
 "dusty gray-blue, light sand, soft cream and faded beige; skies at dusk are soft dusty slate-blue, never deep black. Low saturation, low contrast, "
 "low brightness, soft and quiet, no flash, no glow, no sparkles, no strong or vivid colors, no harsh shadows. Light pencil-sketch shading. Calm, "
 "quiet, thoughtful, curious mood. No blood, no injuries and no gore anywhere in the image. No watermark. Single scene, no panels, no grid. ")
disp = lambda s: re.sub(r"\{([^|}]*)\|[^}]*\}", r"\1", s)
spok = lambda s: re.sub(r"\{[^|}]*\|([^}]*)\}", r"\1", s)
rep = []
for name, r in R.items():
    p = f"{ROOT}/projects/{name}"; os.makedirs(f"{p}/images", exist_ok=True)
    lines = [s[0] for s in r["scenes"]]
    # newline after sentence-ending lines
    def join(f):
        out = ""
        for l in lines:
            out += f(l) + ("\n" if re.search(r"[.?!][\"']?$", l) else " ")
        return out.strip() + "\n"
    open(f"{p}/script.txt", "w").write(join(lambda x: x))
    open(f"{p}/script_tts.txt", "w").write(join(spok))
    open(f"{p}/title.txt", "w").write(r["title"] + "\n")
    json.dump({"captions": "yellow", "music": "start", "speech_check": False}, open(f"{p}/settings.json", "w"))
    shutil.copy(f"{ROOT}/music/{r['music']}.mp3", f"{p}/music.mp3")
    st = STYLE.format(setting=r["setting"])
    md = [f"# {disp(r['title']).replace('*','')}: Self-Contained Image Prompts, No Heading, Muted Creamy Theme ({len(lines)} scenes)\n",
          "Each prompt is complete on its own. Copy the whole prompt, nothing else needed.\n", "---\n"]
    for i, s in enumerate(r["scenes"], 1):
        end = (f' The only text in the image is the small hand-lettered label "{s[2]}", and no title or heading.' if len(s) > 2
               else " No text or letters anywhere in the image.")
        md.append(f'### {i}. "{disp(s[0])}"\n\n```\n{st}{s[1]}{end}\n```\n')
    open(f"{p}/image_prompts.md", "w").write("\n".join(md))
    os.makedirs(f"{ROOT}/prompts/{name}", exist_ok=True)
    json.dump([disp(l) for l in lines], open(f"{ROOT}/prompts/{name}/lines.json", "w"), indent=1)
    rep.append((name, len(lines), len(spok(" ".join(lines)).split()), r["music"]))
for x in rep: print(*x)
