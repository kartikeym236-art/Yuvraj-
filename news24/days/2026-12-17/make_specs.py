"""17 Dec 2026: build one 2-minute short (9:16) and the long (16:9) spec + scripts from one story list.
A beat with S=... is also in the short video (S=True: same words; S="text": shorter words)."""
import json, os, re, sys
sys.path.insert(0, "/home/user/Yuvraj-/news24/engine")
from captions_variant import variant

D = "/home/user/Yuvraj-/news24/days/2026-12-17"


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

MANILA = [120.98, 14.6]; WASHINGTON = [-77.04, 38.9]; HERMON = [35.85, 33.32]; KATHMANDU = [85.32, 27.7]; DAMASCUS = [36.28, 33.51]
ZAP = [35.14, 47.84]; KHARKIV = [36.23, 49.99]; DNIPRO = [35.05, 48.46]; RYAZAN = [39.74, 54.63]; MINSK = [27.56, 53.9]; KYIV = [30.52, 50.45]
BRUSSELS = [4.35, 50.85]; DELHI = [77.21, 28.61]; HORMUZ = [56.4, 26.55]; JAZAN = [42.55, 16.89]; PYONGYANG = [125.75, 39.03]; BEIJING = [116.4, 39.9]; BASRA = [47.78, 30.5]; ASANSOL = [86.98, 23.68]
ABUJA = [7.49, 9.07]; LAGOS = [3.38, 6.52]; SANTACLARA = [-121.96, 37.35]; NEWPORT = [-3.0, 51.59]

stories = [
 story("Asia · Philippines", "Sara Duterte removed from office", {"center": [121.5, 13.0], "span": 16}, MANILA,
  beat("In the Philippines, Vice President Sara Duterte has been convicted by the Senate in her impeachment trial, and removed from office.",
       "VP [convicted]",
       hl("PHL"), pin("Manila", "Senate impeachment court", MANILA, 0.8),
       photo("img/duterte.jpg", "Manila, Philippines", "Sara Duterte", "Vice President", "Convicted", focus=[0.47, 0.28]), S=True),
  beat("Fifteen senators voted guilty, one more than needed, on charges that she amassed wealth she could not explain.",
       "[15] votes to convict", panel([["15", "Guilty"], ["14", "Needed"]], "Senate verdict"), S=True),
  beat("She is the highest elected official in the country's history to be removed by impeachment, and she is now banned from public office for life, ending her plans to run for president in twenty twenty-eight.",
       "Banned [for life]", badge("No 2028 presidential run", 0.6),
       S="She is now banned from public office for life, ending her plans to run for president in twenty twenty-eight."),
  beat("Duterte, the daughter of former president Rodrigo Duterte, did not attend, and called the trial political persecution. President Ferdinand Marcos must now choose a new vice president.",
       "'Political [persecution]'", badge("Marcos to pick a new VP", 0.6)),
  beat("Protesters gathered outside the Senate as the verdict was read. Her father is himself on trial at the International Criminal Court.",
       "Father on trial at the [ICC]", badge("Protest outside the Senate", 0.6)),
 ),
 story("Americas · United States", "Trump vetoes Epstein files bill", {"center": [-85.0, 38.0], "span": 40}, WASHINGTON,
  beat("In the United States, Donald Trump has vetoed a bill to force the release of more Epstein files, just twenty minutes before it would have become law.",
       "Epstein bill [vetoed]",
       hl("USA"), pin("Washington", "White House", WASHINGTON, 0.8),
       photo("img/trump.jpg", "Washington, DC", "Donald Trump", "US President", "Veto", focus=[0.53, 0.3]), S=True),
  beat("The bill passed the House by four hundred and nineteen votes to four, and the Senate without a single vote against. Trump called it patently unconstitutional.",
       "Passed [419–4]", panel([["419", "Yes"], ["4", "No"]], "House vote"),
       S="The bill passed Congress almost unanimously, and the House is expected to vote to override the veto today."),
  beat("The House is expected to vote today to override the veto, which needs a two-thirds majority in both chambers.",
       "Override vote [today]", badge("Two-thirds needed", 0.6)),
  beat("Even Republican Senator Tom Cotton said he strongly disagrees with the veto, and Democratic leader Chuck Schumer called it one of the most pathetic presidential vetoes.",
       "'Strongly [disagree]'", badge("Republicans split", 0.6)),
  beat("More than three million Epstein documents were released last year under the first law. And Democrats take control of both chambers of Congress on January the third.",
       "[3 million] documents so far", stat("3", "Million documents released", 0.5)),
 ),
 story("Middle East · Golan Heights", "UN peacekeepers killed", {"center": [36.2, 33.2], "span": 7}, HERMON,
  beat("In the Golan Heights, an Israeli artillery shell hit a United Nations position near Mount Hermon, killing four peacekeepers from Nepal and wounding twelve.",
       "[4] peacekeepers killed",
       hl("SYR"), hl("ISR", 0.2), label("GOLAN HEIGHTS", [36.6, 32.9], 0.9, 20), ring(HERMON, 1.1), pin("Mount Hermon", "UN position", HERMON, 1.3), S=True),
  beat("Israel expressed deep regret and called it inadvertent, and Foreign Minister Yair Lapid phoned Nepal's government.",
       "'Deep [regret]'", badge("Israel: inadvertent", 0.6)),
  beat("Nepal's Prime Minister, Balendra Shah, called the attack unacceptable and demanded an investigation, while Syria called it a blatant violation.",
       "Nepal demands [probe]", badge("'Unacceptable'", 0.6)),
  beat("The peacekeepers belong to a UN force that has watched over the ceasefire line between Israel and Syria since nineteen seventy-four.",
       "UN force since [1974]", badge("UNDOF mission", 0.6)),
 ),
 story("Europe · Ukraine", "Strikes kill eight in Ukraine", {"center": [33.5, 49.5], "span": 16}, ZAP,
  beat("In Ukraine, Russian strikes killed at least eight people, four in the Zaporizhzhia region, including a child, and four in the Kharkiv region.",
       "[8] killed",
       hl("UKR"), hl("RUS", 0.2), ring(ZAP, 0.8), pin("Zaporizhzhia", "4 killed", ZAP, 1.0), ring(KHARKIV, 1.2), pin("Kharkiv", "4 killed", KHARKIV, 1.4), S=True),
  beat("Russia says it also hit two bridges in Dnipro, and Ukrainian drones struck the Russian city of Ryazan.",
       "Drones hit [Ryazan]", pin("Dnipro", "Bridges hit", DNIPRO, 0.5), pin("Ryazan", "Drone strike", RYAZAN, 0.9)),
  beat("Volodymyr Zelensky called Donald Trump's claim that he doesn't want a peace deal nonsense, and said Trump is taking Russia's side.",
       "'[Nonsense]'", pin("Kyiv", "Zelensky", KYIV, 0.5)),
  beat("It comes after the largest prisoner swap of the war, with more than two thousand prisoners exchanged in Belarus over two days, watched by US envoys Steve Witkoff and Jared Kushner.",
       "[2,004] prisoners swapped", hl("BLR", 0.2), pin("Minsk", "Belarus", MINSK, 0.5),
       photo("img/swap.jpg", "Belarus–Ukraine border", "Freed Ukrainian prisoner", "Largest swap of the war", "2,004 freed", focus=[0.48, 0.42]),
       S="It comes after the largest prisoner swap of the war, with more than two thousand prisoners exchanged in two days."),
  beat("Russia and Ukraine have also agreed three forty-eight-hour ceasefires over Christmas and New Year.",
       "Three [48-hour] truces", stat("3", "Holiday ceasefires", 0.5)),
  beat("Meanwhile, the European Union extended its sanctions on Russia, and Ursula von der Leyen said Ukraine is taking step after step towards membership.",
       "EU [sanctions] extended", badge("'Step after step' to EU", 0.6)),
 ),
 story("Asia · India", "India and EU sign trade deal", {"center": [40.0, 38.0], "span": 90}, BRUSSELS,
  beat("India and the European Union have signed a free trade deal in Brussels, ending almost two decades of talks.",
       "India–EU [deal signed]",
       hl("IND"), pin("Brussels", "EU–India summit", BRUSSELS, 0.8), pin("New Delhi", "Narendra Modi", DELHI, 1.0), arc(DELHI, BRUSSELS, 1.2),
       photo("img/modi.jpg", "Brussels, Belgium", "Von der Leyen, Modi and Costa", "EU–India summit", "Deal signed", focus=[0.5, 0.3], zoom=0.42), S=True),
  beat("Ursula von der Leyen called it the mother of all deals. It covers a market of nearly two billion people and about a quarter of the world's economy.",
       "'Mother of all [deals]'", stat("2", "Billion people covered", 0.5), S=True),
  beat("Tariffs will be cut on over ninety-six percent of EU exports to India, and duties on European wine will fall from a hundred and fifty percent to twenty.",
       "Wine duty [150% → 20%]", panel([["96", "% of EU exports"], ["99", "% of Indian exports"]], "Trade freed up")),
  beat("It caps a remarkable week for Narendra Modi, after trade deals with the United States and Canada.",
       "[3 deals] in a week", hl("USA", 0.2), hl("CAN", 0.3), badge("US · EU · Canada", 0.6)),
  beat("India will also open its protected car market, letting in up to three hundred thousand European cars a year at lower duties by the fourteenth year. The deal still needs approval from the European Parliament.",
       "[300,000] EU cars a year", stat("300000", "European cars a year, by year 14", 0.5)),
 ),
 story("Middle East · Gulf", "Four tankers ablaze in Hormuz", {"center": [52.5, 27.5], "span": 14}, HORMUZ,
  beat("In the Gulf, Iran's Revolutionary Guards say four oil tankers are on fire in the Strait of Hormuz after explosions, and they've announced a new phase of management of the waterway.",
       "[4] tankers on fire",
       hl("IRN"), hl("OMN", 0.2), label("STRAIT OF HORMUZ", [56.6, 25.6], 0.9, 20), ring(HORMUZ, 1.1), pin("Hormuz", "Tankers ablaze", HORMUZ, 1.3),
       S="In the Gulf, Iran says four oil tankers are on fire in the Strait of Hormuz after explosions."),
  beat("Drones also hit two tankers loading fuel near Iraq's port of Basra, and another tanker was struck off Saudi Arabia.",
       "Drones hit [Basra]", hl("IRQ", 0.2), hl("SAU", 0.3), pin("Basra", "Two tankers hit", BASRA, 0.6)),
  beat("Separately, a Houthi attack hit a power plant in Jazan, in southern Saudi Arabia.",
       "Houthis hit [Jazan]", pin("Jazan", "Power plant", JAZAN, 0.6)),
  beat("Oil prices jumped more than three percent, with Brent crude settling at eighty-six dollars a barrel.",
       "Oil [+3%]", stat("86", "Dollars a barrel, Brent", 0.5)),
  beat("And at the United Nations, the Security Council failed for the eleventh time to agree on who should succeed Secretary-General Antonio Guterres.",
       "UN vote fails, [11th] time", stat("11", "Failed votes on a new UN chief", 0.5)),
 ),
 story("Asia · India", "Mine blast toll rises to 33", {"center": [86.5, 23.5], "span": 9}, ASANSOL,
  beat("In eastern India, the death toll from a coal mine explosion in West Bengal has risen to thirty-three.",
       "[33] dead",
       hl("IND"), label("WEST BENGAL", [88.0, 22.6], 0.9, 22), ring(ASANSOL, 1.1), pin("Asansol", "Chinakuri mine", ASANSOL, 1.3),
       photo("img/mine.jpg", "Asansol, West Bengal", "Chinakuri No. 3 mine", "West Bengal, India", "33 dead", focus=[0.6, 0.6]), S=True),
  beat("Rescuers have found fifteen more bodies, and nearly thirty miners are still trapped at the Chinakuri mine, with hopes of finding survivors fading.",
       "[~30] still trapped", stat("30", "Miners still trapped", 0.5),
       S="Nearly thirty miners are still trapped underground, and hopes of finding survivors are fading."),
  beat("Toxic gas is hampering rescue teams. It could become India's deadliest coal mine disaster since nineteen ninety-five.",
       "Deadliest since [1995]?", badge("Toxic gas slows rescue", 0.6)),
  beat("Some bodies are so badly decomposed that relatives are giving blood samples for DNA tests. One mother told Reuters she just wants her son back.",
       "'I need my son [back]'", badge("DNA tests for families", 0.6)),
 ),
 story("Africa · Nigeria", "Nigeria plunged into darkness", {"center": [8.0, 9.0], "span": 14}, ABUJA,
  beat("Nigeria has been hit by a nationwide blackout after its national power grid collapsed, affecting more than two hundred and forty million people.",
       "[240 million] without power",
       hl("NGA"), pin("Abuja", "Capital", ABUJA, 0.8), pin("Lagos", "Biggest city", LAGOS, 1.0),
       photo("img/nigeria.jpg", "Nigeria", "Blackout", "Nationwide grid collapse", "240m affected", focus=[0.4, 0.4]), S=True),
  beat("Four transmission lines tripped at the same time on Wednesday afternoon, cutting more than eight hundred megawatts of power.",
       "[838 MW] lost", stat("838", "Megawatts cut", 0.5)),
  beat("Nigeria can in theory produce more than thirteen thousand megawatts, but last year it averaged only about four thousand.",
       "Capacity vs [reality]", panel([["13625", "MW installed"], ["4223", "MW average"]], "Nigeria's power, 2024")),
  beat("It's the latest in a string of grid collapses, and many homes and businesses now rely on expensive petrol and diesel generators.",
       "Back to [generators]", badge("Third collapse this year", 0.6)),
 ),
 story("Asia · North Korea", "Kim orders more weapons", {"center": [127.0, 39.5], "span": 10}, PYONGYANG,
  beat("In North Korea, Kim Jong Un has visited a munitions factory and called for a steady expansion in the production of key weapons, state media say.",
       "Kim wants [more weapons]", hl("PRK"), pin("Pyongyang", "Kim Jong Un", PYONGYANG, 0.8)),
  beat("He set production targets for next year, days after visiting a nuclear weapons base, where he set targets for the nuclear programme.",
       "[2027] targets set", badge("Nuclear base visit on Monday", 0.6)),
 short=False),
 story("Asia · China", "China's emissions set to fall", {"center": [105.0, 35.0], "span": 40}, BEIJING,
  beat("And China's carbon emissions are set to fall this year for the first time in a decade, analysts say, as oil demand slumps and renewable energy surges.",
       "First fall in a [decade]", hl("CHN"), pin("Beijing", "World's top emitter", BEIJING, 0.8)),
  beat("China is the world's biggest polluter, and an early peak in its emissions would be a big boost for global climate goals.",
       "Peak [emissions]?", badge("Coal use still rising", 0.6)),
 short=False),
 story("Americas · Technology", "Nvidia boss questioned", {"center": [-110.0, 38.0], "span": 40}, SANTACLARA,
  beat("Nvidia boss Jensen Huang has admitted, in a closed hearing of the House Intelligence Committee, to relationships with more foreign nationals than he had previously acknowledged.",
       "Huang [questioned]", hl("USA"), pin("Santa Clara", "Nvidia", SANTACLARA, 0.8)),
  beat("Huang was reinstated as chief executive just weeks after resigning in November over an affair with an alleged Chinese spy. His spokesperson says there have been no affairs since January twenty twenty-three.",
       "Reinstated as [CEO]", badge("Resigned in November", 0.6)),
 short=False),
 story("Europe · Wales", "Banksy confirms Newport mural", {"center": [-3.0, 51.6], "span": 6}, NEWPORT,
  beat("And Banksy has confirmed that a new mural in Newport, in Wales, is his work.",
       "It's a [Banksy]",
       hl("GBR"), pin("Newport", "Skinner Street", NEWPORT, 0.8),
       photo("img/banksy.jpg", "Newport, Wales", "The Office Party", "By Banksy", "Confirmed", focus=[0.5, 0.5], zoom=0.75), S=True),
  beat("Called The Office Party, it shows a smiling yellow balloon crashing into electricity pylons as people run away below.",
       "'The Office [Party]'", badge("Confirmed on Instagram", 0.6)),
  beat("Locals say it's putting the city on the map for a good reason.",
       "Newport on the [map]", badge("Spotted on 20 November", 0.6)),
 ),
]

long_only = {
 "after:India and EU sign trade deal": story("World in 24h", "Stay updated every day", {"center": [20.0, 20.0], "R": 300}, [20.0, 20.0],
  beat("On this channel, I upload the last 24 hours of world updates every day, so subscribe if you want to stay updated.",
       "New briefing [every day]", {"type": "subscribe", "delay": 0.3}), short=False),
}
for k, st in long_only.items():
    stories.insert([x["title"] for x in stories].index(k.split(":", 1)[1]) + 1, st)

DATE = "Thursday, 17 December 2026"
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



PRON = ("Duterte = \"doo-TER-tay\" · Epstein = \"EP-stine\" · Mount Hermon = \"HER-mon\" · Nepal = \"neh-PAWL\" · "
        "Zaporizhzhia = \"za-po-REEZH-zhya\" · Kharkiv = \"KHAR-kiv\" · Zelensky = \"zeh-LEN-skee\" · Hormuz = \"hor-MOOZ\" · "
        "Banksy = \"BANK-see\"")
PRON_LONG = PRON + (" · Rodrigo = \"roh-DREE-go\" · Marcos = \"MAR-kos\" · Tom Cotton = \"tom COT-n\" · Schumer = \"SHOO-mer\" · "
                    "Yair Lapid = \"ya-EER la-PEED\" · Balendra Shah = \"ba-LEN-dra SHAH\" · Dnipro = \"d-NEE-pro\" · Ryazan = \"ree-ah-ZAN\" · "
                    "Witkoff = \"WIT-koff\" · Kushner = \"KUSH-ner\" · Ursula von der Leyen = \"OOR-soo-la fon der LIE-en\" · Modi = \"MOH-dee\" · "
                    "Basra = \"BAHS-ra\" · Chinakuri = \"chee-na-KOO-ree\" · Jensen Huang = \"JEN-sen HWAHNG\" · Nvidia = \"en-VID-ee-ah\" · Jazan = \"JAH-zan\" · Guterres = \"goo-TER-esh\" · Pyongyang = \"pyong-YANG\"")

base = {"date_label": DATE, "brand": "World in 24h", "tagline": "DAILY WORLD BRIEFING"}
short = dict(base, intro={"say": "Here's what happened in the world in the last 24 hours."},
             voiceover="voiceover.mp3", stories=build(True), outro={"say": "Follow for everyday news."})
json.dump(short, open(f"{D}/spec.json", "w"), indent=2, ensure_ascii=False)
variant(f"{D}/spec.json", f"{D}/spec-captions.json")  # second short: reels captions + else-paris track
variant(f"{D}/spec.json", f"{D}/spec-captions2.json", "karaoke")  # third short: karaoke captions + broken-heart track
long = dict(base, intro={"say": "Welcome to World in 24h. Here's what happened in the world in the last 24 hours, from a vice president removed in the Philippines to a blackout across Nigeria."},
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
