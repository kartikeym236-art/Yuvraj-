"""15 Dec 2026: build one 2-minute short (9:16) and the long (16:9) spec + scripts from one story list.
A beat with S=... is also in the short video (S=True: same words; S="text": shorter words)."""
import json, os, re, sys
sys.path.insert(0, "/home/user/Yuvraj-/news24/engine")
from captions_variant import variant

D = "/home/user/Yuvraj-/news24/days/2026-12-15"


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




DORAL = [-80.36, 25.82]; PALMBEACH = [-80.04, 26.68]; BEIJING = [116.4, 39.9]; MOSCOW = [37.62, 55.75]; VALDAI = [33.24, 57.98]
KYIV = [30.52, 50.45]; MINSK = [27.56, 53.9]; LONDON = [-0.13, 51.5]; PARIS = [2.35, 48.86]; DELHI = [77.21, 28.61]; HANOI = [105.85, 21.03]
HUINING = [105.05, 35.69]; ASANSOL = [86.98, 23.68]; HORMUZ = [56.4, 26.55]; DOHA = [51.53, 25.29]; PADILLA = [-76.31, 3.22]
BOGOTA = [-74.07, 4.71]; CARACAS = [-66.9, 10.48]; SYDNEY = [151.21, -33.87]; JFK = [-73.78, 40.64]; XINGU = [-53.0, -10.5]
BRASILIA = [-47.88, -15.79]; HULL = [-0.37, 53.74]

stories = [
 story("Americas · G20", "Putin addresses Trump's G20", {"center": [-20.0, 45.0], "span": 120}, DORAL,
  beat("At Donald Trump's G20 summit in Florida, Vladimir Putin spoke to world leaders by video from his residence in Russia, and said Moscow is open to peace with Ukraine.",
       "Putin joins by [video]",
       hl("RUS"), hl("USA", 0.2), pin("Doral", "G20 summit", DORAL, 0.8), pin("Valdai", "Putin's residence", VALDAI, 1.1), arc(VALDAI, DORAL, 1.3),
       photo("img/putin.jpg", "Doral, Florida", "Vladimir Putin", "Speaking by video link", "G20 summit", focus=[0.76, 0.33]), S=True),
  beat("But he also told them the war is not an invasion, and Western leaders hit back hard.",
       "'Not an [invasion]'", badge("Western leaders hit back", 0.5), S=True),
  beat("Britain's Prime Minister, Andy Burnham, said there is one person who could end the killing now, and that is President Putin.",
       "'End the [killing] now'", hl("GBR", 0.3), pin("London", "Andy Burnham", LONDON, 0.5),
       S="Britain's Andy Burnham said there is one person who could end the killing now, and that is President Putin."),
  beat("Burnham, whose country takes over the G20 next year, later said Britain does not seek escalation with Russia, but will stand by Ukraine until the end.",
       "'By Ukraine until the [end]'", badge("UK chairs G20 in 2027", 0.5)),
  beat("The leaders of Germany, France, Italy and Canada made the same call.",
       "Allies [united]", hl("DEU", 0.2), hl("FRA", 0.2), hl("ITA", 0.2), hl("CAN", 0.2), badge("Merz · Macron · Meloni · Carney", 0.6)),
  beat("Trump announced a new Christmas ceasefire in Ukraine, from December the twenty-fourth to the twenty-sixth.",
       "[Christmas] ceasefire", hl("UKR"), badge("24–26 December", 0.5), S=True),
  beat("Kyiv and Moscow have now confirmed three forty-eight-hour truces over the holidays, including one for Orthodox Christmas in January. France's Emmanuel Macron proposed turning them into a permanent armistice.",
       "Three [48-hour] truces", stat("3", "Holiday truces", 0.5), badge("Macron: make it permanent", 1.0)),
  beat("Volodymyr Zelensky, who was not at the summit, said this is an opportunity to talk more broadly about peace.",
       "A chance for [peace]?", pin("Kyiv", "Zelensky", KYIV, 0.5)),
 ),
 story("Europe · Belarus", "Biggest prisoner swap of the war", {"center": [30.0, 52.5], "span": 18}, MINSK,
  beat("Russia and Ukraine are carrying out their biggest prisoner exchange of the war, today and tomorrow, in Belarus.",
       "Biggest [prisoner swap]",
       hl("BLR"), hl("RUS", 0.2), hl("UKR", 0.2), pin("Minsk", "Belarus", MINSK, 0.8), S=True),
  beat("Trump says about seventeen hundred and two prisoners will be freed by each side. The deal was agreed in talks last month.",
       "[1,702] each side", stat("1702", "Prisoners from each side", 0.5),
       S="Trump says about seventeen hundred and two prisoners will be freed by each side."),
 ),
 story("Asia · China", "Trump and Xi's trade dinner", {"center": [-20.0, 32.0], "span": 150}, DORAL,
  beat("Tonight, Trump and China's Xi Jinping meet for dinner at Doral, their fourth meeting this year, with their trade truce due to run out on January the tenth.",
       "Trump and Xi, [round 4]",
       hl("CHN"), hl("USA", 0.2), pin("Doral", "Trump–Xi dinner", DORAL, 0.8), pin("Beijing", "Xi Jinping", BEIJING, 1.0), arc(BEIJING, DORAL, 1.2),
       photo("img/xi.jpg", "Doral, Florida", "Xi Jinping and Donald Trump", "G20 Leaders' Summit", "Dinner tonight", focus=[0.51, 0.30], zoom=0.72), S=True),
  beat("On Monday night, Trump hosted the leaders for dinner at his Mar-a-Lago club, and Xi was the only one he greeted personally. A highway was shut in both directions for the event.",
       "Red carpet at [Mar-a-Lago]", pin("Palm Beach", "Mar-a-Lago", PALMBEACH, 0.5), badge("Xi greeted personally", 0.9)),
  beat("In his opening speech, Xi said protectionism is not the way to fix trade imbalances, and called for stable supply chains.",
       "Xi warns on [protectionism]", badge("'Unfettered trade'", 0.5)),
 ),
 story("Asia · India", "India and US sign trade deal", {"center": [-5.0, 28.0], "span": 160}, DELHI,
  beat("India and the United States have signed an interim trade deal at the summit, aiming to more than double trade between them to five hundred billion dollars a year by twenty thirty.",
       "Target: [$500 billion]",
       hl("IND"), hl("USA", 0.2), pin("New Delhi", "Narendra Modi", DELHI, 0.8), arc(DELHI, DORAL, 1.1),
       photo("img/modi.jpg", "Doral, Florida", "Narendra Modi and Donald Trump", "Trade deal signing", "G20 summit", focus=[0.51, 0.28]), S=True),
  beat("India will cut or remove tariffs on all American industrial goods, and has promised to buy five hundred billion dollars of US energy, aircraft, technology and coal over five years.",
       "[$500 bn] in US goods", stat("500", "Billion dollars of US purchases", 0.5)),
  beat("Trump called it one of the biggest deals ever. The final US tariff on Indian goods is still unclear, but it could be capped at seventeen percent, down from fifty percent this year.",
       "'One of the [biggest]'", panel([["17", "% cap"], ["50", "% this year"]], "US tariff on India")),
  beat("The United States is already India's biggest trading partner, with trade between them worth about two hundred and forty billion dollars last year.",
       "Biggest [trading partner]", stat("240", "Billion dollars of trade in 2025", 0.5)),
  beat("Trump also signed a trade document with Vietnam's President To Lam.",
       "Vietnam [signs] too", hl("VNM", 0.3), pin("Hanoi", "To Lam", HANOI, 0.5)),
 ),
 story("Asia · China", "Gansu earthquake kills 62", {"center": [104.5, 36.0], "span": 14}, HUINING,
  beat("In China, an earthquake has killed at least sixty-two people in the north-west.",
       "[62] killed",
       hl("CHN"), label("CHINA", [100.0, 34.0]), ring(HUINING, 1.0), pin("Huining", "Gansu province", HUINING, 1.3),
       photo("img/quake.jpg", "Huining, Gansu", "Rescue workers", "Gansu province, China", "62 killed"), S=True),
  beat("It struck Huining County in Gansu province at five thirteen on Monday morning, bringing down buildings and trapping people inside.",
       "Struck at [5:13 a.m.]", badge("Magnitude 5.8", 0.5),
       S="It struck Gansu province before dawn on Monday, bringing down homes, and survivors now face freezing temperatures."),
  beat("Sixty people died in Gansu and two in neighbouring Ningxia, and more than a hundred were injured. It is China's deadliest quake in years.",
       "[100+] injured", panel([["60", "Gansu"], ["2", "Ningxia"]], "Deaths by region")),
  beat("Rescuers have largely finished searching, and thousands of homes are damaged. People who lost their homes now face freezing temperatures.",
       "Homeless in the [freeze]", badge("Thousands of homes damaged", 0.5)),
 ),
 story("Asia · India", "50 miners trapped in India", {"center": [86.5, 23.5], "span": 9}, ASANSOL,
  beat("In eastern India, rescue teams are racing to reach around fifty coal miners trapped underground after an explosion late on Sunday.",
       "[50] miners trapped",
       hl("IND"), label("WEST BENGAL", [88.0, 22.6], 0.9, 22), ring(ASANSOL, 1.1), pin("Asansol", "Chinakuri mine", ASANSOL, 1.3),
       photo("img/mine.jpg", "Asansol, West Bengal", "Chinakuri No. 3 mine", "West Bengal, India", "Rescue under way"), S=True),
  beat("At least one person has died at the Chinakuri mine in West Bengal. Thirty-six hours on, there's been no contact with the trapped men.",
       "[No contact] in 36 hours", stat("36", "Hours without contact", 0.5),
       S="At least one person has died, and thirty-six hours on, there's been no contact with the trapped men."),
  beat("Thick smoke and toxic gas are slowing the rescue. Teams have pumped air down to the twenty-seventh of thirty-two levels, close to where the miners are thought to be.",
       "Level [27] of 32", badge("Smoke and toxic gas", 0.5)),
  beat("Desperate relatives have clashed with police outside the mine. In nineteen fifty-eight, an explosion at Chinakuri's number one and two pits killed one hundred and seventy-six miners.",
       "Families [wait]", badge("176 died here in 1958", 0.5)),
  beat("One man told Reuters his son-in-law is among those trapped, and that he will not eat or drink until he hears news.",
       "'Nobody is telling us [anything]'", badge("Relatives on hunger strike", 0.5)),
 ),
 story("Middle East · Gulf", "Gas tanker hit in Hormuz", {"center": [54.5, 26.0], "span": 9}, HORMUZ,
  beat("In the Gulf, a Qatari gas tanker, the Al Kharsaah, was hit by an unidentified object while sailing through the Strait of Hormuz on Monday.",
       "Tanker hit in [Hormuz]",
       hl("QAT"), hl("IRN", 0.2), hl("OMN", 0.2), label("STRAIT OF HORMUZ", [56.6, 25.6], 0.9, 20), ring(HORMUZ, 1.1), pin("Doha", "Nakilat", DOHA, 1.3)),
  beat("Its owner, Nakilat, says the crew are safe but the ship was damaged. It is the third attack on a Qatari gas carrier in recent weeks, as the war with Iran goes on.",
       "[3rd] attack in weeks", stat("3", "Qatari gas carriers hit", 0.5)),
  beat("Britain's maritime agency says the projectile started a fire in the ship's engine room.",
       "[Fire] in engine room", badge("UKMTO alert", 0.5)),
 short=False),
 story("Americas · Colombia", "Massacre at a party in Colombia", {"center": [-75.0, 4.0], "span": 12}, PADILLA,
  beat("In Colombia, gunmen burst into a house where young people had gathered for a party, and opened fire, killing at least thirteen.",
       "At least [13] killed",
       hl("COL"), ring(PADILLA, 1.0), pin("Padilla", "Cauca", PADILLA, 1.3), S=True),
  beat("It happened late on Sunday in Padilla, in the south-western region of Cauca, where armed groups fight over drug routes. The regional governor now puts the death toll at fourteen.",
       "Toll now [14]", badge("Cauca region", 0.5)),
  beat("President Abelardo de la Espriella said violence cannot keep taking lives in Cauca. His crackdown has been met by the worst wave of violence in a decade.",
       "'Those responsible must face [justice]'", pin("Bogota", "de la Espriella", BOGOTA, 0.5)),
  beat("Hours earlier, a drone packed with explosives killed six soldiers in Norte de Santander, near the border with Venezuela.",
       "[6] soldiers killed", hl("VEN", 0.2), stat("6", "Soldiers killed by a drone", 0.5)),
 ),
 story("Americas · Venezuela", "Venezuela pardons over 1,000", {"center": [-66.0, 8.0], "span": 12}, CARACAS,
  beat("Venezuela's interim president, Delcy Rodriguez, has pardoned more than a thousand people prosecuted over political unrest, calling it the largest pardon in the country's history.",
       "[1,000+] pardoned",
       hl("VEN"), pin("Caracas", "Delcy Rodriguez", CARACAS, 0.8), stat("1000", "People pardoned", 1.1)),
  beat("More than three hundred of them are in detention, and the first prisoners walked free on Monday.",
       "[300+] in detention", badge("First releases Monday", 0.5)),
  beat("Rodriguez says about two hundred more people will get other legal measures, bringing the total to around twelve hundred.",
       "Around [1,200] in all", stat("1200", "People to benefit", 0.5)),
 short=False),
 story("Asia-Pacific · Australia", "Hack empties Woolworths shelves", {"center": [140.0, -28.0], "span": 40}, SYDNEY,
  beat("In Australia, shoppers are facing empty shelves at Woolworths, the country's biggest supermarket chain, after cyberattacks disrupted its deliveries.",
       "Shelves [empty]", hl("AUS"), pin("Sydney", "Woolworths", SYDNEY, 0.8)),
  beat("Hackers struck on December the fourth and the eighth, exposing records of about fourteen million customers, and online shopping has been halted.",
       "[14 million] customers", stat("14", "Million customer records", 0.5)),
  beat("The attack has drawn attention in New Zealand too, because it threatens something basic: food on supermarket shelves.",
       "Food supply [hit]", badge("Online shopping halted", 0.5)),
 short=False),
 story("Americas · United States", "Planes collide at JFK", {"center": [-74.0, 40.7], "span": 4}, JFK,
  beat("In New York, two planes collided on the ground at JFK airport just after midnight, leaving three people with minor injuries.",
       "Tails [collide] at JFK",
       hl("USA"), ring(JFK, 1.0), pin("JFK Airport", "New York", JFK, 1.2)),
  beat("Officials say the tails of an El Al Dreamliner and a smaller Endeavor Air jet touched on a taxiway. Passengers were taken back to the terminal.",
       "[3] minor injuries", badge("El Al · Endeavor Air", 0.5)),
  beat("More than a hundred and forty firefighters and medics were sent to the scene.",
       "[141] responders", stat("141", "Fire and EMS personnel", 0.5)),
 ),
 story("Americas · Brazil", "Chief Raoni dies at 94", {"center": [-52.0, -12.0], "span": 30}, XINGU,
  beat("And Raoni Metuktire, the Amazon chief who took the fight to save the rainforest to the world, has died at an estimated age of ninety-four.",
       "Chief Raoni, [aged 94]",
       hl("BRA"), label("AMAZON", [-60.0, -5.0], 0.9, 24),
       photo("img/raoni.jpg", "Archive", "Raoni Metuktire", "Kayapo chief, Brazil", "Died aged 94"), S=True),
  beat("A chief of the Kayapo people, he became famous in the nineteen eighties campaigning alongside the singer Sting. He died on Monday after a battle with cancer.",
       "Campaigned with [Sting]", badge("Defender of the Amazon", 0.5),
       S="He became famous campaigning alongside the singer Sting in the nineteen eighties."),
  beat("His people live along the Xingu River, where the savannah meets the rainforest, and for decades he fought logging, dams and cattle ranching in the Amazon.",
       "Fought for the [forest]", label("XINGU RIVER", [-52.5, -8.5], 0.6, 20)),
  beat("President Lula has declared three days of national mourning.",
       "[3] days of mourning", pin("Brasilia", "President Lula", BRASILIA, 0.5)),
 ),
 story("Sport · Football", "Hull stun Tottenham", {"center": [-1.5, 53.0], "span": 8}, HULL,
  beat("And in the Premier League, Hull City beat Tottenham two-nil, with both goals in the first twenty-one minutes.",
       "Hull [2–0] Spurs", hl("GBR"), pin("Hull", "MKM Stadium", HULL, 0.8), panel([["2", "Hull"], ["0", "Spurs"]], "Premier League", 1.0)),
  beat("An own goal by goalkeeper Antonin Kinsky and a penalty from Oli McBurnie lift Hull to sixth, while Tottenham drop to twelfth despite eighty percent of the ball.",
       "Hull up to [sixth]", badge("Unbeaten at home", 0.5)),
  beat("Hull are now just two points off the top four, and they're still unbeaten at home this season.",
       "[2 points] off top four", stat("24", "Hull's points", 0.5)),
 short=False),
]

long_only = {
 "after:50 miners trapped in India": story("World in 24h", "Stay updated every day", {"center": [20.0, 20.0], "R": 300}, [20.0, 20.0],
  beat("On this channel, I upload the last 24 hours of world updates every day, so subscribe if you want to stay updated.",
       "New briefing [every day]", {"type": "subscribe", "delay": 0.3}), short=False),
}
for k, st in long_only.items():
    stories.insert([x["title"] for x in stories].index(k.split(":", 1)[1]) + 1, st)

DATE = "Tuesday, 15 December 2026"
def clean(b):
    return {k: v for k, v in b.items() if k not in ("S", "Ssub")}


def build(short, part=None):
    out = []
    for s in stories:
        if short and (not s["short"] or s["part"] != part):
            continue
        beats = []
        for b in s["beats"]:
            if short:
                if not b.get("S"):
                    continue
                nb = clean(b)
                if isinstance(b["S"], str):
                    nb["say"] = b["S"]
                beats.append(nb)
            else:
                beats.append(clean(b))
        if not beats:
            continue
        st = {k: v for k, v in s.items() if k not in ("beats", "short", "part")}
        st["beats"] = beats
        out.append(st)
    return out


def words(spec):
    n = len(spec["intro"]["say"].split()) + len(spec["outro"]["say"].split())
    return n + sum(len(b["say"].split()) for s in spec["stories"] for b in s["beats"])


def lines_of(spec):
    return [spec["intro"]["say"]] + [b["say"] for s in spec["stories"] for b in s["beats"]] + [spec["outro"]["say"]]


def write_script(specs, path_md, title, target, pron):
    out = [f"# World in 24h — {DATE} — {title}", "", target, ""]
    for head, spec in specs:
        out += ["---", "", f"## {head}", "", "**INTRO**", f"1. {spec['intro']['say']}", ""]
        n = 1
        for s in spec["stories"]:
            out.append(f"**{s['kicker'].split('·')[-1].strip().upper()}**")
            for b in s["beats"]:
                n += 1
                out.append(f"{n}. {b['say']}")
            out.append("")
        out += ["**OUTRO**", f"{n + 1}. {spec['outro']['say']}", ""]
    out += ["---", "", "Pronunciation: " + pron, "",
            "Recording: any format (m4a, mp3, wav). Quiet room, phone close to your mouth, no music behind it."]
    open(path_md, "w").write("\n".join(out) + "\n")


def elevenlabs(spec, prefix, limit=4800):
    groups = [[spec["intro"]["say"]]]
    for s in spec["stories"]:
        groups.append([b["say"] for b in s["beats"]])
    groups[-1] = groups[-1] + [spec["outro"]["say"]]
    parts, cur = [], []
    for g in groups:
        if cur and len("\n\n".join(cur + g)) > limit:
            parts.append(cur); cur = []
        cur = cur + g
    parts.append(cur)
    names = []
    for i, p in enumerate(parts, 1):
        name = f"{prefix}.txt" if len(parts) == 1 else f"{prefix}-part{i}.txt"
        open(f"{D}/{name}", "w").write("\n\n".join(p) + "\n")
        names.append((name, len("\n\n".join(p))))
    return names



PRON = ("Putin = \"POO-tin\" · Burnham = \"BUR-num\" · Xi Jinping = \"shee jin-PING\" · Doral = \"door-AL\" · Modi = \"MOH-dee\" · "
        "Gansu = \"gahn-SOO\" · Huining = \"hway-NING\" · Asansol = \"AH-sun-sole\" · Chinakuri = \"chee-na-KOO-ree\" · "
        "Padilla = \"pa-DEE-ya\" · Raoni Metuktire = \"ha-oh-NEE meh-took-TEE-reh\" · Kayapo = \"ka-ya-POH\"")
PRON_LONG = PRON + (" · Valdai = \"val-DIE\" · Merz = \"MAIRTS\" · Meloni = \"meh-LOH-nee\" · Macron = \"ma-KRON\" · Zelensky = \"zeh-LEN-skee\" · "
                    "Mar-a-Lago = \"mar-a-LAH-go\" · To Lam = \"toh LAHM\" · Ningxia = \"ning-SHYAH\" · Al Kharsaah = \"al KHAR-sah\" · "
                    "Nakilat = \"na-KEE-lat\" · Cauca = \"KOW-ka\" · Abelardo de la Espriella = \"ah-beh-LAR-doh deh la es-pree-EH-ya\" · "
                    "Delcy Rodriguez = \"DEL-see roh-DREE-gez\" · Woolworths = \"WOOL-wurths\" · El Al = \"el AL\" · Lula = \"LOO-la\" · "
                    "Antonin Kinsky = \"AN-toh-neen KIN-skee\" · Oli McBurnie = \"OL-ee mac-BUR-nee\"")

base = {"date_label": DATE, "brand": "World in 24h", "tagline": "DAILY WORLD BRIEFING"}
short = dict(base, intro={"say": "Here's what happened in the world in the last 24 hours."},
             voiceover="voiceover.mp3", stories=build(True), outro={"say": "Follow for everyday news."})
json.dump(short, open(f"{D}/spec.json", "w"), indent=2, ensure_ascii=False)
variant(f"{D}/spec.json", f"{D}/spec-captions.json")  # second short: Anton captions + else-paris track
variant(f"{D}/spec.json", f"{D}/spec-captions2.json", "karaoke")  # third short: karaoke captions + broken-heart track
long = dict(base, intro={"say": "Welcome to World in 24h. Here's what happened in the world in the last 24 hours, from Putin's message to the G20 to an earthquake in China."},
            voiceover="voiceover-long.mp3", cta="SUBSCRIBE", stories=build(False),
            outro={"say": "That's the world in the last 24 hours. Subscribe for your daily world briefing."})
json.dump(long, open(f"{D}/spec-long.json", "w"), indent=2, ensure_ascii=False)
write_script([("Full script", short)], f"{D}/SCRIPT.md", "Script A: 2-minute short",
             "Read it top to bottom (target about 2:00). Pause briefly between lines. "
             "Fluffed a line? Pause and read the whole line again: the last clean take is used automatically.", PRON)
open(f"{D}/script.txt", "w").write("\n\n".join(lines_of(short)) + "\n")
w = words(short)
print("short", len(short["stories"]), "stories", w, "words ~", round(w / 2.6), "s", elevenlabs(short, "elevenlabs-short", 10**6))
ch = 1 + sum(len(s['beats']) for s in long['stories'][:[s['title'] for s in long['stories']].index('Stay updated every day')]) + 1
write_script([("Full script", long)], f"{D}/SCRIPT-long.md", "Script B: YouTube long video voiceover",
             "Read it top to bottom at your normal pace (target 7–8 minutes). Long pauses between stories are fine. "
             f"Fluffed a line? Pause and read the whole line again. Line {ch} is your channel line.", PRON_LONG)
open(f"{D}/script-long.txt", "w").write("\n\n".join(lines_of(long)) + "\n")
wl = words(long)
print("long", len(long["stories"]), "stories", wl, "words ~", round(wl / 2.6 / 60, 1), "min", elevenlabs(long, "elevenlabs-long"), "channel line", ch)
