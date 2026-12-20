"""20 Dec 2026: three separate ~2-minute shorts (9:16), each with different stories (part=1/2/3).
No long video today. Each part ships as original + reels clone + karaoke clone."""
import json, os, re, sys
sys.path.insert(0, "/home/user/Yuvraj-/news24/engine")
from captions_variant import variant

D = "/home/user/Yuvraj-/news24/days/2026-12-20"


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

ZAP = [35.14, 47.84]; KERCH = [36.5, 45.3]; KYIV = [30.52, 50.45]; VATICAN = [12.45, 41.9]; TELAVIV = [34.78, 32.08]
HORMUZ = [56.4, 26.55]; WASHINGTON = [-77.04, 38.9]; TOKYO = [139.69, 35.69]; PIPELINE = [-158.05, 21.66]
PARIS = [2.35, 48.86]; GOPALGANJ = [89.82, 23.0]; KASUR = [74.45, 31.12]; ASANSOL = [86.98, 23.68]
DEIR = [34.35, 31.42]; MULTAN = [71.47, 30.2]; PHOENIX = [-112.07, 33.45]; KARAK = [35.7, 31.18]
RAS_ISA = [42.6, 15.2]; JEDDAH = [39.17, 21.54]; CANBERRA = [149.13, -35.28]; CARIB = [-72.0, 15.0]

stories = [
 # ---------------- SCRIPT 1 ----------------
 story("Europe · Ukraine", "Strikes hit seven regions", {"center": [34.0, 48.0], "span": 12}, ZAP,
  beat("In Ukraine, President Volodymyr Zelenskyy says Russian attacks killed four people and injured sixty-five over the past day, hitting seven regions, including the city of Zaporizhzhia.",
       "[4] killed, [65] injured", hl("UKR"), hl("RUS", 0.3), pin("Zaporizhzhia", "Russian strikes", ZAP, 0.8),
       photo("img/zap.jpg", "Zaporizhzhia, Ukraine", "Zaporizhzhia", "Russian strikes", "7 regions hit", focus=[0.55, 0.55])),
  beat("Ukraine struck back at the Kerch Bridge to Crimea for the second time in days, firing more than two hundred drones and missiles. Russian-installed officials halted all traffic on the bridge.",
       "[200+] drones and missiles", pin("Kerch Bridge", "Traffic halted", KERCH, 0.6),
       photo("img/kerch.jpg", "Kerch Strait", "Kerch Bridge", "Crimea", "Traffic halted", focus=[0.45, 0.5]),
       stat("200", "Drones and missiles fired", 1.8)),
  part=1),
 story("Europe · Vatican", "Pope welcomes Christmas truce", {"center": [12.5, 42.0], "span": 10}, VATICAN,
  beat("At the Vatican, Pope Leo welcomed the Christmas truce agreed by Russia and Ukraine, praying it will open the way to a permanent ceasefire and a just and lasting peace.",
       "A [Christmas truce]", hl("ITA", 0.3), pin("Vatican City", "Pope Leo", VATICAN, 0.8),
       photo("img/pope.jpg", "Vatican City", "Pope Leo", "Angelus prayer", "'A just and lasting peace'", focus=[0.5, 0.35])),
  beat("The truce covers three forty-eight-hour pauses, for Christmas, New Year, and Orthodox Christmas in early January.",
       "Three [48-hour] pauses", panel([["3", "Pauses"], ["48", "Hours each"]], "Christmas · New Year · Orthodox Christmas", 0.4)),
  part=1),
 story("Middle East · Israel", "Netanyahu backers block highway", {"center": [35.0, 31.8], "span": 5}, TELAVIV,
  beat("In Israel, thousands of Benjamin Netanyahu's supporters blocked Tel Aviv's main highway and lit fires, in the biggest protest yet against new Prime Minister Gadi Eisenkot.",
       "Biggest protest [yet]", hl("ISR"), pin("Tel Aviv", "Ayalon highway", TELAVIV, 0.8),
       photo("img/telaviv.jpg", "Tel Aviv, Israel", "Highway protest", "Netanyahu supporters", "Fires lit", focus=[0.45, 0.45])),
  beat("Police used water cannons and arrested dozens. Netanyahu has called for the new government to be toppled, while Eisenkot says it will not surrender.",
       "'We will not [surrender]'", badge("Water cannons · dozens arrested", 0.6)),
  part=1),
 story("Middle East · Iran war", "Rubio: no closer to peace", {"center": [54.0, 27.0], "span": 14}, HORMUZ,
  beat("In the Gulf, US Secretary of State Marco Rubio says Washington is no closer to ending the war with Iran, even though oil flows through the Strait of Hormuz are about eighty percent restored.",
       "[No closer] to ending war", hl("IRN"), ring(HORMUZ, 0.6), label("STRAIT OF HORMUZ", [56.6, 25.0], 0.8, 18),
       photo("img/rubio.jpg", "Washington, USA", "Marco Rubio", "US Secretary of State", "Oil flows ~80%", focus=[0.4, 0.35])),
  beat("Iran's Revolutionary Guards say four more tankers caught fire after explosions in the strait on Saturday.",
       "[4] more tankers ablaze", stat("4", "Tankers on fire", 0.5)),
  part=1),
 story("Asia · Japan", "Record defence plan", {"center": [130.0, 33.0], "span": 30}, TOKYO,
  beat("In Japan, the government has approved a record defence plan worth about four hundred and ten billion dollars over five years, a fifty-four percent rise, aimed largely at China. The United States has welcomed it.",
       "Record [$410bn] plan", hl("JPN"), hl("CHN", 0.3), pin("Tokyo", "Defence plan", TOKYO, 0.8),
       photo("img/japan.jpg", "Tokyo, Japan", "Sanae Takaichi", "Prime Minister of Japan", "+54% defence", focus=[0.55, 0.3]),
       panel([["410", "Billion dollars"], ["54", "Percent rise"]], "Five-year plan", 1.8)),
  part=1),
 story("Sport · Surfing", "Picklum wins back-to-back", {"center": [-158.0, 21.0], "span": 8}, PIPELINE,
  beat("And in surfing, Australia's Molly Picklum won back-to-back world titles, beating Hawaii's Carissa Moore at Pipeline, while Brazil's Gabriel Medina claimed his fourth world crown.",
       "[Back-to-back] champion", pin("Pipeline", "Oahu, Hawaii", PIPELINE, 0.8),
       photo("img/picklum.jpg", "Pipeline, Hawaii", "Molly Picklum", "2026 world champion", "Back-to-back titles", focus=[0.5, 0.35]),
       badge("Medina: 4th world title", 2.0)),
  part=1),

 # ---------------- SCRIPT 2 ----------------
 story("Europe · France", "662 arrested in protests", {"center": [2.5, 47.0], "span": 10}, PARIS,
  beat("In France, police arrested six hundred and sixty-two people and fired tear gas, as protests over the cost of living hit cities across the country in the Christmas rush.",
       "[662] arrested", hl("FRA"), pin("Paris", "Cost-of-living protests", PARIS, 0.8),
       photo("img/france.jpg", "Paris, France", "Protesters", "Cost of living", "662 arrested", focus=[0.45, 0.45])),
  beat("Seventy thousand officers were deployed, and shops on the Champs-Élysées were boarded up. The protests have been running since October.",
       "[70,000] officers", stat("70000", "Police officers deployed", 0.5)),
  part=2),
 story("Asia · Bangladesh", "Deadly clashes in Gopalganj", {"center": [90.0, 23.5], "span": 8}, GOPALGANJ,
  beat("In Bangladesh, six people were killed and more than fifty injured as supporters of ousted Prime Minister Sheikh Hasina clashed with security forces.",
       "[6] killed, [50+] injured", hl("BGD"), pin("Gopalganj", "Hasina's home district", GOPALGANJ, 0.8),
       photo("img/bangladesh.jpg", "Gopalganj, Bangladesh", "Clashes", "Hasina supporters", "6 killed", focus=[0.35, 0.5])),
  beat("The violence broke out in Gopalganj, Hasina's ancestral home, where her supporters blocked highways ahead of her planned return from India. She was sentenced to death in absentia last year.",
       "Hasina's [planned return]", hl("IND", 0.3), ring(GOPALGANJ, 0.5), badge("Sentenced to death in absentia", 1.2)),
  part=2),
 story("Asia · India–Pakistan", "Diplomats summoned over shooting", {"center": [74.0, 30.0], "span": 12}, KASUR,
  beat("India and Pakistan have summoned each other's diplomats over a deadly shooting on their border. Pakistan says Indian guards killed an unarmed farmer. India says the man was an armed intruder carrying drugs.",
       "Border [shooting] row", hl("IND"), hl("PAK"), ring(KASUR, 0.8), badge("Farmer or intruder?", 1.6)),
  part=2),
 story("Asia · India", "Coal mine families told: prepare", {"center": [87.0, 23.5], "span": 10}, ASANSOL,
  beat("Also in India, families of miners missing after a coal mine explosion have been told to prepare for the worst. Army divers have joined the search, a week after the blast that killed fifty people.",
       "Army [divers] join search", hl("IND"), pin("Asansol", "Chinakuri coal mine", ASANSOL, 0.8),
       photo("img/mine.jpg", "Asansol, India", "Rescue teams", "Chinakuri mine", "50 killed", focus=[0.4, 0.4])),
  part=2),
 story("Middle East · Gaza", "Tanks cross the Yellow Line", {"center": [34.6, 31.4], "span": 3}, DEIR,
  beat("In Gaza, Israeli attacks killed at least twelve Palestinians despite the ceasefire.",
       "At least [12] killed", hl("PSE"), pin("Deir el-Balah", "Central Gaza", DEIR, 0.8), stat("12", "Palestinians killed", 1.4)),
  beat("Israeli tanks also pushed beyond the so-called Yellow Line into Deir el-Balah in central Gaza, forcing displaced families to flee once again.",
       "Beyond the [Yellow Line]",
       photo("img/gaza.jpg", "Central Gaza", "Displaced families", "Fleeing again", "Tanks advance", focus=[0.55, 0.45])),
  part=2),
 story("Sport · Cricket", "Head offered record $15m", {"center": [72.0, 20.0], "span": 40}, MULTAN,
  beat("And in cricket, Australia's Travis Head has been offered a record fifteen million dollar deal by Pakistan Super League side Multan Sultans. It would be the richest contract in franchise cricket history.",
       "Record [$15m] offer", hl("PAK"), hl("AUS", 0.3), pin("Multan", "Multan Sultans", MULTAN, 0.8),
       photo("img/head.jpg", "Multan, Pakistan", "Travis Head", "Australia batter", "Richest deal ever", focus=[0.6, 0.3], zoom=0.8)),
  beat("The three-year deal would start in twenty twenty-eight, worth about five million dollars a season. Head has not yet made a decision.",
       "[$5m] a season", panel([["15", "Million dollars"], ["3", "Years from 2028"]], "Multan Sultans offer", 0.4)),
  part=2),

 # ---------------- SCRIPT 3 ----------------
 story("Americas · United States", "Senate passes college sports law", {"center": [-90.0, 38.0], "span": 34}, WASHINGTON,
  beat("In the United States, the Senate has passed a sweeping overhaul of college sports, voting seventy-one to twenty-seven and sending it to President Trump to sign.",
       "Passed [71–27]", hl("USA"), pin("Washington", "US Senate", WASHINGTON, 0.8),
       panel([["71", "Yes"], ["27", "No"]], "Senate vote", 1.4)),
  beat("The law sets national rules on how college athletes are paid and how they move between schools.",
       "[National rules] for athletes", badge("Pay · transfers", 0.5)),
  beat("In the same overnight session, senators confirmed more than one hundred of Trump's nominees and unanimously banned sexual relations between senators and their staff. But they blocked this year's defence policy bill.",
       "[100+] nominees confirmed", stat("100", "Nominees confirmed", 0.5)),
  part=3),
 story("Americas · United States", "Vance booed at AmericaFest", {"center": [-112.0, 34.0], "span": 14}, PHOENIX,
  beat("In Arizona, Vice President JD Vance was booed and heckled by young conservatives at Turning Point's AmericaFest, with chants of \"Never Vance.\"",
       "Chants of [Never Vance]", hl("USA", 0.3), pin("Phoenix", "AmericaFest", PHOENIX, 0.8),
       photo("img/vance.jpg", "Phoenix, Arizona", "JD Vance", "Vice President", "Booed on stage", focus=[0.5, 0.3])),
  beat("Vance, seen as a likely presidential candidate in twenty twenty-eight, dismissed them as \"a few ankle biters\" and challenged one of them to come on stage.",
       "'A few [ankle biters]'", badge("Likely 2028 candidate", 0.6)),
  part=3),
 story("Middle East · Jordan", "Largest mass execution since 2017", {"center": [36.0, 31.5], "span": 6}, KARAK,
  beat("In Jordan, three men convicted of a deadly attack on a church funeral in October have been hanged. Six others were executed in separate terrorism cases, the country's largest mass execution since twenty seventeen.",
       "[9] executed", hl("JOR"), pin("Karak", "Church attack", KARAK, 0.8),
       photo("img/jordan.jpg", "Hmoud, Karak", "St George Church", "Attacked in October", "9 executed", focus=[0.5, 0.45])),
  part=3),
 story("Middle East · Yemen", "Houthis threaten Saudi ports", {"center": [41.0, 18.0], "span": 14}, RAS_ISA,
  beat("In Yemen, the Houthis have threatened to strike Jeddah and other Saudi ports on the Red Sea, after Saudi-led forces targeted ships at the Houthi-held port of Ras Isa.",
       "Threat to [Jeddah]", hl("YEM"), hl("SAU", 0.3), pin("Ras Isa", "Ships targeted", RAS_ISA, 0.6),
       pin("Jeddah", "Threatened port", JEDDAH, 1.4), arc(RAS_ISA, JEDDAH, 2.0), label("RED SEA", [38.5, 18.0], 1.0, 18)),
  part=3),
 story("Asia-Pacific · Australia", "Home Affairs cyberattack", {"center": [140.0, -28.0], "span": 40}, CANBERRA,
  beat("In Australia, the Home Affairs Department, which is responsible for national security, was hit by a cyberattack and took some online forms and portals offline.",
       "[Cyberattack] on Home Affairs", hl("AUS"), pin("Canberra", "Home Affairs", CANBERRA, 0.8), badge("Forms and portals offline", 1.4)),
  beat("It's the latest in a wave of attacks. Retailers Kmart and Aldi also reported cyber incidents this weekend.",
       "[Kmart] and [Aldi] hit", badge("A wave of attacks", 0.5)),
  part=3),
 story("Americas · Caribbean", "Strike on alleged drug boat", {"center": [-72.0, 16.0], "span": 22}, CARIB,
  beat("And in the Caribbean, the US military says it killed four people in a strike on a boat it accused of smuggling drugs.",
       "[4] killed in strike", ring(CARIB, 0.6), label("CARIBBEAN SEA", [-72.0, 13.5], 0.9, 18), stat("4", "Killed on the boat", 1.6)),
  part=3),
]

DATE = "Sunday, 20 December 2026"
PARTS = {1: "one", 2: "two", 3: "three"}


def build(part):
    return [{k: v for k, v in s.items() if k not in ("short", "part")} for s in stories if s["part"] == part]


base = {"date_label": DATE, "brand": "World in 24h", "tagline": "DAILY WORLD BRIEFING"}
for p in PARTS:
    spec = dict(base, intro={"say": "Here's what happened in the world in the last 24 hours."},
                voiceover=f"voiceover-part{p}.mp3", stories=build(p), outro={"say": "Follow for everyday news."})
    json.dump(spec, open(f"{D}/spec-part{p}.json", "w"), indent=2, ensure_ascii=False)
    variant(f"{D}/spec-part{p}.json", f"{D}/spec-part{p}-captions.json")             # reels captions + else-paris
    variant(f"{D}/spec-part{p}.json", f"{D}/spec-part{p}-captions2.json", "karaoke")  # karaoke captions + broken heart
    print(f"part{p}", len(spec["stories"]), "stories")

# Captioned clones: the caption band (26-34% of frame height) would cover faces, so zoom those photos
# out; the shrunk photo sits lower (centred at 56%) and faces land below the captions.
CAPTION_ZOOM = {"img/pope.jpg": 0.7, "img/rubio.jpg": 0.7, "img/japan.jpg": 0.7, "img/vance.jpg": 0.7,
                "img/head.jpg": 0.7, "img/gaza.jpg": 0.7}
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
