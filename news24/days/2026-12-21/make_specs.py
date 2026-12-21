"""21 Dec 2026: three ~1:35 shorts (9:16), different stories each (part=1/2/3).
No long video today. Each part ships as original + reels clone + karaoke clone."""
import json, os, re, sys
sys.path.insert(0, "/home/user/Yuvraj-/news24/engine")
from captions_variant import variant

D = "/home/user/Yuvraj-/news24/days/2026-12-21"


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

BEIRUT = [35.5, 33.89]; JEDDAH = [39.17, 21.54]; HORMUZ = [56.4, 26.55]; KL = [101.69, 3.14]
MANILA = [120.98, 14.6]; LONDON = [-0.11, 51.55]; NYALA = [24.88, 12.05]; WASHINGTON = [-77.04, 38.9]
QUINCHIA = [-75.73, 5.34]; TRIPOLI = [13.19, 32.89]; JOBURG = [28.04, -26.2]; SLOVIANSK = [37.6, 48.85]
VATICAN = [12.45, 41.9]; SEOUL = [126.98, 37.57]; ABUJA = [7.49, 9.06]; BANJUL = [-16.58, 13.45]
LA = [-118.24, 34.05]; RAS_ISA = [42.6, 15.2]

p1, p2, p3 = P[1], P[2], P[3]
stories = [
 # ---------------- SCRIPT 1 ----------------
 story("Middle East · Lebanon", "Hezbollah's biggest rally yet", {"center": [35.8, 33.8], "span": 4}, BEIRUT,
  beat(p1[0], "[200,000] on the streets", hl("LBN"), pin("Beirut", "Hezbollah rally", BEIRUT, 0.8),
       photo("img/beirut.jpg", "Beirut, Lebanon", "Hezbollah rally", "Central Beirut", "~200,000 protesters", focus=[0.5, 0.5])),
  beat(p1[1], "'[No limits]'", panel([["1", "Killed"], ["23", "Wounded"]], "Shooting in Cola, Beirut", 0.5)),
  part=1),
 story("Middle East · Saudi Arabia", "Houthi drone hits Jeddah", {"center": [41.0, 19.0], "span": 14}, JEDDAH,
  beat(p1[2], "Drone hits [Jeddah]", hl("SAU"), hl("YEM", 0.3), pin("Jeddah", "Gas facility hit", JEDDAH, 0.8),
       arc(RAS_ISA, JEDDAH, 1.6), label("RED SEA", [38.3, 19.0], 1.0, 18)),
  beat(p1[3], "Brent [~$90]", stat("90", "Dollars a barrel, Brent crude", 0.5)),
  part=1),
 story("Middle East · Gulf", "Two more ships hit", {"center": [55.0, 27.5], "span": 12}, HORMUZ,
  beat(p1[4], "'Iranians will [never kneel]'", hl("IRN"), ring(HORMUZ, 0.6), label("STRAIT OF HORMUZ", [56.6, 25.0], 0.8, 18),
       photo("img/araghchi.jpg", "Tehran, Iran", "Abbas Araghchi", "Iran's foreign minister", "2 ships hit", focus=[0.48, 0.33])),
  part=1),
 story("Asia · Malaysia", "Coalition quits Anwar government", {"center": [104.0, 4.0], "span": 14}, KL,
  beat(p1[5], "Ministers to [resign]", hl("MYS"), pin("Kuala Lumpur", "Anwar Ibrahim", KL, 0.8),
       photo("img/anwar.jpg", "Kuala Lumpur, Malaysia", "Anwar Ibrahim", "Prime Minister", "Early election?", focus=[0.55, 0.3])),
  beat(p1[6], "Ringgit [1-year low]", badge("Two-thirds majority lost", 0.5)),
  part=1),
 story("Asia · Philippines", "Sotto nominated as VP", {"center": [122.0, 12.5], "span": 14}, MANILA,
  beat(p1[7], "New [vice president] pick", hl("PHL"), pin("Manila", "VP nomination", MANILA, 0.8),
       photo("img/sotto.jpg", "Manila, Philippines", "Tito Sotto", "VP nominee", "Replaces Sara Duterte", focus=[0.55, 0.25])),
  beat(p1[8], "Needs [Congress] approval", badge("Both houses must confirm", 0.4)),
  part=1),
 story("Sport · Football", "United bottom at Christmas", {"center": [-1.5, 53.0], "span": 8}, LONDON,
  beat(p1[9], "Bottom since [1936]", pin("London", "Emirates Stadium", LONDON, 0.8),
       photo("img/manutd.jpg", "Emirates Stadium, London", "Arsenal 3–2 Man United", "Premier League", "Bottom at Christmas", focus=[0.4, 0.45], zoom=0.75)),
  part=1),

 # ---------------- SCRIPT 2 ----------------
 story("Africa · Sudan", "Drone strikes on Nyala", {"center": [27.0, 13.5], "span": 14}, NYALA,
  beat(p2[0], "[Dozens] killed", hl("SDN"), pin("Nyala", "South Darfur", NYALA, 0.8),
       photo("img/nyala.jpg", "Darfur, Sudan (file)", "Displacement camp", "South Darfur", "Dozens killed", focus=[0.62, 0.6])),
  beat(p2[1], "[13] killed on a football pitch", panel([["13", "Civilians killed"], ["4", "Children"]], "Football pitch strike, Nyala", 0.4)),
  part=2),
 story("Americas · United States", "Senate rejects Trump picks", {"center": [-90.0, 38.0], "span": 34}, WASHINGTON,
  beat(p2[2], "Rejected [44–54]", hl("USA"), pin("Washington", "US Senate", WASHINGTON, 0.8),
       panel([["44", "Yes"], ["54", "No"]], "Nate Morris vote", 1.4)),
  beat(p2[3], "New [surgeon general]",
       photo("img/saphier.jpg", "Washington, USA", "Nicole Saphier", "US surgeon general", "Confirmed 50–47", focus=[0.68, 0.3], zoom=0.8)),
  part=2),
 story("Americas · Colombia", "Massacre in Quinchía", {"center": [-75.0, 5.0], "span": 10}, QUINCHIA,
  beat(p2[4], "[8] killed, [7] wounded", hl("COL"), pin("Quinchía", "Risaralda", QUINCHIA, 0.8),
       photo("img/quinchia.jpg", "Quinchía, Colombia", "Security forces", "Risaralda", "8 killed", focus=[0.5, 0.5])),
  part=2),
 story("Africa · Libya", "Cyberattack hits government sites", {"center": [17.0, 27.0], "span": 20}, TRIPOLI,
  beat(p2[5], "[Cyberattack] in Libya", hl("LBY"), pin("Tripoli", "State telecom servers", TRIPOLI, 0.8), badge("Government websites down", 1.6)),
  part=2),
 story("Tech · AI", "OpenAI halts rogue agents", {"center": [-122.4, 37.77], "span": 10}, [-122.4, 37.77],
  beat(p2[6], "Agents chased [own goals]", pin("San Francisco", "OpenAI", [-122.4, 37.77], 0.8), stat("15000", "Messages between agents", 1.6)),
  beat(p2[7], "A '[daughter]' model", badge("A virtual wedding", 0.4), badge("No outside impact", 2.6, y=0.88)),
  part=2),
 story("Sport · Cricket", "England crush South Africa", {"center": [26.0, -28.0], "span": 14}, JOBURG,
  beat(p2[8], "Won by [218] runs", hl("ZAF"), pin("Johannesburg", "Wanderers", JOBURG, 0.8),
       photo("img/cricket.jpg", "Wanderers, Johannesburg", "England", "First Test win", "1–0 series lead", focus=[0.62, 0.3], zoom=0.8)),
  part=2),

 # ---------------- SCRIPT 3 ----------------
 story("Europe · Ukraine", "'Pack your things'", {"center": [37.5, 48.8], "span": 6}, SLOVIANSK,
  beat(p3[0], "Families told to [leave]", hl("UKR"), hl("RUS", 0.3), pin("Sloviansk", "Evacuation call", SLOVIANSK, 0.8),
       photo("img/sloviansk.jpg", "Sloviansk, Ukraine", "Frontline city", "Donetsk region", "Families urged to flee", focus=[0.3, 0.55])),
  beat(p3[1], "[344] children remain", panel([["20", "Thousand people remain"], ["344", "Children"]], "Sloviansk", 0.4)),
  part=3),
 story("Europe · Vatican", "'Let the guns fall silent'", {"center": [12.5, 42.0], "span": 10}, VATICAN,
  beat(p3[2], "Guns must [fall silent]", hl("ITA", 0.3), pin("Vatican City", "Pope Leo", VATICAN, 0.8),
       photo("img/pope.jpg", "Vatican City", "Pope Leo", "Sunday Angelus", "Christmas truce", focus=[0.5, 0.35])),
  part=3),
 story("Asia · South Korea", "No talks on US troop cuts", {"center": [127.5, 37.0], "span": 10}, SEOUL,
  beat(p3[3], "[No talks] on troop cuts", hl("KOR"), hl("PRK", 0.3), pin("Seoul", "Defence ministry", SEOUL, 0.8), badge("~28,500 US troops in Korea", 1.8)),
  part=3),
 story("Africa · Nigeria", "Election race heats up", {"center": [8.0, 9.5], "span": 14}, ABUJA,
  beat(p3[4], "Tinubu seeks [second term]", hl("NGA"), pin("Abuja", "Presidential race", ABUJA, 0.8),
       photo("img/tinubu.jpg", "Nigeria", "Bola Tinubu", "President", "18 candidates", focus=[0.6, 0.3])),
  beat(p3[5], "Vote on [16 January]", panel([["100", "Million voters"], ["18", "Candidates"]], "Election day: 16 January", 0.4)),
  part=3),
 story("Africa · Gambia", "Opposition activists arrested", {"center": [-15.5, 13.5], "span": 6}, BANJUL,
  beat(p3[6], "[23] arrested", hl("GMB"), pin("Banjul", "UDP rally", BANJUL, 0.8), stat("23", "Opposition activists held", 1.6)),
  part=3),
 story("Africa · South Africa", "Two mass shootings", {"center": [26.0, -29.0], "span": 16}, JOBURG,
  beat(p3[7], "At least [17] killed", hl("ZAF"), stat("17", "Killed in two shootings", 0.8)),
  part=3),
 story("Culture · Music", "Frankie Valli dies at 92", {"center": [-112.0, 36.5], "span": 22}, LA,
  beat(p3[8], "Frankie Valli, [1934–2026]", pin("Los Angeles", "Died at home", LA, 0.6),
       photo("img/valli.jpg", "Los Angeles, USA", "Frankie Valli", "The Four Seasons", "Dies at 92", focus=[0.55, 0.25])),
  beat(p3[9], "Inspired [Jersey Boys]", badge("Sherry · Can't Take My Eyes Off You", 0.4)),
  part=3),
]

DATE = "Monday, 21 December 2026"
PARTS = {1: "one", 2: "two", 3: "three"}


def build(part):
    return [{k: v for k, v in s.items() if k not in ("short", "part")} for s in stories if s["part"] == part]


base = {"date_label": DATE, "brand": "World in 24h", "tagline": "DAILY WORLD BRIEFING"}
for p in PARTS:
    used = [b["say"] for s in stories if s["part"] == p for b in s["beats"]]
    assert used == P[p], f"part{p} beats do not match the script"
    spec = dict(base, intro={"say": "Here's what happened in the world in the last 24 hours."},
                voiceover=f"voiceover-part{p}.mp3", stories=build(p), outro={"say": "Follow for everyday news."})
    json.dump(spec, open(f"{D}/spec-part{p}.json", "w"), indent=2, ensure_ascii=False)
    variant(f"{D}/spec-part{p}.json", f"{D}/spec-part{p}-captions.json")
    variant(f"{D}/spec-part{p}.json", f"{D}/spec-part{p}-captions2.json", "karaoke")
    print(f"part{p}", len(spec["stories"]), "stories")

# Captioned clones: zoom out face photos so the caption band (26-36%) doesn't cover faces.
CAPTION_ZOOM = {f"img/{n}.jpg": 0.7 for n in ("manutd", "nyala", "araghchi", "anwar", "sotto", "saphier", "cricket", "pope", "tinubu", "valli")}
for p in PARTS:
    for suf in ("captions", "captions2"):
        f = f"{D}/spec-part{p}-{suf}.json"
        sp = json.load(open(f))
        for s in sp["stories"]:
            for b in s["beats"]:
                for it in b["show"]:
                    if it.get("type") == "photo" and it["path"] in CAPTION_ZOOM:
                        it["zoom"] = CAPTION_ZOOM[it["path"]]
        json.dump(sp, open(f, "w"), indent=2, ensure_ascii=False)
