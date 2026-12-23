"""24 Dec 2026: three shorts (9:16), different stories each. Captions2 (karaoke) style only."""
import json, os, re, sys
sys.path.insert(0, "/home/user/Yuvraj-/news24/engine")
from captions_variant import variant

D = "/home/user/Yuvraj-/news24/days/2026-12-24"


def hl(c, fill=None):
    d = {"type": "highlight", "country": c}
    if fill: d["fill"] = fill
    return d
def label(t, at, delay=0.9, size=None):
    d = {"type": "label", "text": t, "at": at, "delay": delay}
    if size: d["size"] = size
    return d
def pin(n, sub, at, delay=1.3): return {"type": "pin", "name": n, "sub": sub, "at": at, "delay": delay}
def badge(t, delay=0.6, at=None, dy=-110, y=0.8):
    d = {"type": "badge", "text": t, "delay": delay}
    if at: d.update(at=at, dy=dy)
    else: d["y"] = y
    return d
def stat(v, cap, delay=0.6): return {"type": "stat", "value": v, "from": 0, "caption": cap, "y": 0.76, "delay": delay}
def panel(stats, footer, delay=0.4): return {"type": "panel", "stats": stats, "footer": footer, "y": 0.78, "delay": delay}
def photo(p, arch, title, place, tag, focus=None, zoom=None):
    d = {"type": "photo", "path": p, "archive": arch, "title": title, "place": place, "tag": tag}
    if focus: d["focus"] = focus  # [fx, fy] of the subject's face(s) in the image: the crop centres on it
    if zoom: d["zoom"] = zoom    # < 1 zooms out so people far apart both stay in the frame
    return d
def ring(at, delay=1.6): return {"type": "ring", "at": at, "delay": delay}
def arc(a, b, delay=1.0): return {"type": "arc", "from": a, "to": b, "delay": delay}
def beat(say, sub, *show, S=None, Ssub=None):
    b = {"say": say, "sub": sub, "show": list(show)}
    if S: b["S"] = S
    if Ssub: b["Ssub"] = Ssub
    return b
def story(kicker, title, camera, location, *beats, short=True, part=None):
    return dict(kicker=kicker, title=title, camera=camera, location=location, beats=list(beats), short=short, part=part)

def paras(p):
    t = open(f"{D}/elevenlabs-short-part{p}.txt").read().strip().split("\n\n")
    return [x.strip() for x in t[1:-1]]
P = {p: paras(p) for p in (1, 2, 3)}

KYIV = [30.52, 50.45]; ZAP = [35.14, 47.84]; PALM = [-80.04, 26.68]; GAZA = [34.45, 31.45]; CARMEL = [-121.92, 36.55]
BARMAL = [69.53, 32.73]; DHAKA = [90.41, 23.81]; DELHI = [77.21, 28.61]; SEOUL = [126.98, 37.57]; URUMQI = [87.62, 43.82]
MANGYSTAU = [51.5, 44.0]; TASHKENT = [69.24, 41.31]; MADRID = [-3.70, 40.42]; MINE = [-68.4, -15.4]; LAPAZ = [-68.15, -16.5]
LAGOS = [3.38, 6.52]; WASHINGTON = [-77.04, 38.9]; DUBLIN = [-6.26, 53.35]; JERUSALEM = [35.21, 31.77]

p1, p2, p3 = P[1], P[2], P[3]
stories = [
 # ---------------- SCRIPT 1 ----------------
 story("Europe · Ukraine", "Deadly barrage before truce", {"center": [33.0, 49.0], "span": 10}, KYIV,
  beat(p1[0], "At least [19] killed", hl("UKR"), hl("RUS", 0.3), pin("Kyiv", "Missile strikes", KYIV, 0.8),
       panel([["76", "Missiles"], ["240", "Drones"]], "Overnight attack on Ukraine", 1.6)),
  beat(p1[1], "School hit in [Kyiv]",
       photo("img/kyiv.jpg", "Kyiv, Ukraine", "Aftermath of strikes", "23 December", "19 killed nationwide", focus=[0.5, 0.55])),
  beat(p1[2], "[48-hour] truce begins", pin("Zaporizhzhia", "9 killed", ZAP, 0.3), badge("First of three 48-hour ceasefires", 1.2)),
  part=1),
 story("Americas · United States", "Trump meets Israel's new PM", {"center": [-80.5, 27.5], "span": 10}, PALM,
  beat(p1[3], "First [Trump–Eisenkot] talks", hl("USA"), pin("Palm Beach", "Mar-a-Lago", PALM, 0.6),
       photo("img/eisenkot.jpg", "Mar-a-Lago, Florida", "Trump & Gadi Eisenkot", "First meeting", "22 December", focus=[0.4, 0.3])),
  beat(p1[4], "[$3.8bn] US aid to end", stat("3.8", "Billion dollars a year in US aid", 0.6)),
  part=1),
 story("Middle East · Israel", "Land back to Syria?", {"center": [36.0, 32.5], "span": 6}, JERUSALEM,
  beat(p1[5], "Talks with [Syria]", hl("ISR"), hl("SYR", 0.3), label("GOLAN HEIGHTS", [35.8, 33.0], 1.0, 18),
       badge("No immediate plan on Iran", 4.0)),
  beat(p1[6], "[5] killed in Gaza", pin("Gaza", "Israeli strikes", GAZA, 0.4), stat("5", "Killed in Israeli strikes", 1.2)),
  part=1),
 story("Culture · Film", "Clint Eastwood dies at 96", {"center": [-116.0, 37.0], "span": 22}, CARMEL,
  beat(p1[7], "Clint Eastwood, [1930–2026]", pin("Carmel", "Died at his ranch", CARMEL, 0.6),
       photo("img/eastwood.jpg", "Carmel, California", "Clint Eastwood", "Actor & director", "Dies at 96", focus=[0.45, 0.3])),
  part=1),

 # ---------------- SCRIPT 2 ----------------
 story("Asia · Afghanistan", "Pakistani strike kills 12", {"center": [69.5, 32.5], "span": 10}, BARMAL,
  beat(p2[0], "[12] killed in Paktika", hl("AFG"), hl("PAK", 0.3), pin("Barmal", "Paktika province", BARMAL, 0.8),
       photo("img/paktika.jpg", "Barmal, Afghanistan", "Funeral prayers", "Paktika province", "Mostly women & children", focus=[0.5, 0.55])),
  beat(p2[1], "Pakistan claims [19] fighters", panel([["12", "Killed"], ["20", "Wounded"]], "Taliban government figures", 0.4)),
  part=2),
 story("Asia · Bangladesh", "Hasina to return from exile", {"center": [84.0, 26.0], "span": 18}, DHAKA,
  beat(p2[2], "Home on [Saturday]", hl("BGD"), hl("IND", 0.3), pin("Dhaka", "Hasina's return", DHAKA, 0.8),
       photo("img/hasina.jpg", "Bangladesh (file)", "Sheikh Hasina", "Ousted prime minister", "Returns Saturday", focus=[0.5, 0.35])),
  beat(p2[3], "Dhaka wants [extradition]", arc(DELHI, DHAKA, 0.3), pin("New Delhi", "In exile since 2024", DELHI, 0.6), badge("Border reinforced", 2.0)),
  part=2),
 story("Asia · South Korea", "Students march on parliament", {"center": [127.5, 37.0], "span": 8}, SEOUL,
  beat(p2[4], "[8,500] students march", hl("KOR"), pin("Seoul", "National Assembly", SEOUL, 0.8),
       photo("img/seoul.jpg", "Seoul, South Korea", "Student march", "Against judge impeachment", "~8,500 students", focus=[0.5, 0.6])),
  beat(p2[5], "Chief justice [suspended]", badge("Constitutional Court to decide", 0.6)),
  part=2),
 story("Asia · China", "MERS cases in Xinjiang", {"center": [69.5, 44.0], "span": 50}, URUMQI,
  beat(p2[6], "First cases in [a decade]", hl("CHN"), pin("Urumqi", "3 MERS cases", URUMQI, 0.8),
       panel([["3", "Cases"], ["1", "Death"]], "MERS in Urumqi, Xinjiang", 1.8)),
  beat(p2[7], "Linked to [camels]?", hl("KAZ", 0.2), arc(MANGYSTAU, URUMQI, 0.8), badge("99.87% match to Kazakh camel virus", 2.2)),
  beat(p2[8], "[No new] infections", stat("281", "Contacts cleared", 0.4)),
  part=2),
 story("Asia · Uzbekistan", "Ex-spy chief jailed", {"center": [66.0, 41.5], "span": 14}, TASHKENT,
  beat(p2[9], "[15 years] in prison", hl("UZB"), pin("Tashkent", "Military court", TASHKENT, 0.8), stat("15", "Years for Abdusalom Azizov", 1.8)),
  part=2),

 # ---------------- SCRIPT 3 ----------------
 story("Europe · Spain", "The right takes parliament", {"center": [-3.7, 40.0], "span": 10}, MADRID,
  beat(p3[0], "PP and Vox [majority]", hl("ESP"), pin("Madrid", "New parliament", MADRID, 0.8), badge("Both houses: PP + Vox", 1.8)),
  beat(p3[1], "New speaker: [186 votes]",
       photo("img/toledo.jpg", "Spain (file)", "Cayetana Álvarez de Toledo", "Speaker of Congress", "186 votes", focus=[0.55, 0.3])),
  beat(p3[2], "Deal by [mid-January]?", badge("Feijóo for prime minister", 0.4)),
  part=3),
 story("Americas · Bolivia", "34 miners trapped", {"center": [-66.0, -17.0], "span": 14}, MINE,
  beat(p3[3], "[34] trapped underground", hl("BOL"), pin("San Lorenzo mine", "Flooded gold mine", MINE, 0.8),
       photo("img/bolivia.jpg", "La Paz department, Bolivia", "Gold-mining region", "North of La Paz", "34 miners trapped", focus=[0.5, 0.5])),
  beat(p3[4], "At least [7] dead in floods", hl("PRY", 0.3), stat("7", "Killed in floods", 0.8)),
  part=3),
 story("Africa · Nigeria", "Obi accuses Tinubu", {"center": [6.0, 8.5], "span": 14}, LAGOS,
  beat(p3[5], "Attacks on [supporters]", hl("NGA"), pin("Lagos", "Obi supporters attacked", LAGOS, 0.8),
       photo("img/obi.jpg", "Nigeria (file)", "Peter Obi", "Opposition candidate", "Vote on 16 January", focus=[0.45, 0.4])),
  beat(p3[6], "[27] killed this year", panel([["132", "Incidents"], ["27", "Deaths"]], "Election violence (Amnesty)", 0.4)),
  part=3),
 story("Americas · United States", "Red Cross HQ sold to Trump library", {"center": [-77.5, 38.9], "span": 8}, WASHINGTON,
  beat(p3[7], "Sold for [$25m]", hl("USA"), pin("Washington", "Red Cross headquarters", WASHINGTON, 0.8),
       photo("img/redcross.jpg", "Washington, USA", "Red Cross headquarters", "Sold to library foundation", "$25 million", focus=[0.5, 0.45])),
  beat(p3[8], "Valued at [$112m]", panel([["25", "Sale price ($m)"], ["112", "Assessed value ($m)"]], "Democrats plan to investigate", 0.4)),
  part=3),
 story("Europe · Ireland", "Troop bill goes to court", {"center": [-7.5, 53.3], "span": 6}, DUBLIN,
  beat(p3[9], "No more [UN mandate]?", hl("IRL"), pin("Dublin", "President Connolly", DUBLIN, 0.6),
       photo("img/connolly.jpg", "Dublin, Ireland", "Catherine Connolly", "President of Ireland", "Bill sent to Supreme Court", focus=[0.55, 0.35])),
  part=3),
]

DATE = "Thursday, 24 December 2026"
PARTS = {1: "one", 2: "two", 3: "three"}


def build(part):
    return [{k: v for k, v in s.items() if k not in ("short", "part")} for s in stories if s["part"] == part]


base = {"date_label": DATE, "brand": "World in 24h", "tagline": "DAILY WORLD BRIEFING"}
CAPTION_ZOOM = {f"img/{n}.jpg": 0.7 for n in ("eastwood", "hasina", "toledo", "obi", "connolly")}
CAPTION_ZOOM["img/eisenkot.jpg"] = 0.45
CAPTION_ZOOM["img/connolly.jpg"] = 0.5
CAPTION_ZOOM["img/toledo.jpg"] = 0.55  # wide two-shot: zoom out so both faces sit below the caption band
for p in PARTS:
    used = [b["say"] for s in stories if s["part"] == p for b in s["beats"]]
    assert used == P[p], f"part{p} beats do not match the script"
    spec = dict(base, intro={"say": "Here's what happened in the world in the last 24 hours."},
                voiceover=f"voiceover-part{p}.mp3", stories=build(p), outro={"say": "Follow for everyday news."})
    json.dump(spec, open(f"{D}/spec-part{p}.json", "w"), indent=2, ensure_ascii=False)
    f = f"{D}/spec-part{p}-captions2.json"
    variant(f"{D}/spec-part{p}.json", f, "karaoke")
    sp = json.load(open(f))
    for s in sp["stories"]:
        for b in s["beats"]:
            for it in b["show"]:
                if it.get("type") == "photo" and it["path"] in CAPTION_ZOOM:
                    it["zoom"] = CAPTION_ZOOM[it["path"]]
                if it.get("type") == "photo" and it["path"] == "img/eisenkot.jpg":
                    it["y"] = 0.76  # name label below both faces (default 0.50 covered Eisenkot)
    json.dump(sp, open(f, "w"), indent=2, ensure_ascii=False)
    print(f"part{p}", len(spec["stories"]), "stories")
