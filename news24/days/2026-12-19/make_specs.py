"""19 Dec 2026: three separate ~2-minute shorts (9:16), each with different stories (part=1/2/3).
No long video today. Each part ships as original + reels clone + karaoke clone."""
import json, os, re, sys
sys.path.insert(0, "/home/user/Yuvraj-/news24/engine")
from captions_variant import variant

D = "/home/user/Yuvraj-/news24/days/2026-12-19"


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

SEOUL = [126.98, 37.57]; PALMBEACH = [-80.04, 26.68]; PYONGYANG = [125.75, 39.02]; MOSCOW = [37.62, 55.75]
HELSINKI = [24.94, 60.17]; BERLIN = [13.4, 52.52]; HORMUZ = [56.4, 26.55]; TOKYO = [139.69, 35.69]
LAMPEDUSA = [12.6, 35.5]; ADELAIDE = [138.6, -34.93]; NYC = [-74.0, 40.71]; GAZA = [34.45, 31.5]
BARIC = [20.26, 44.65]; JURF = [44.17, 32.88]; BAGHDAD = [44.37, 33.31]; DELHI = [77.21, 28.61]; BEIJING = [116.4, 39.9]
OKC = [-97.52, 35.47]; WASHINGTON = [-77.04, 38.9]; CARACAS = [-66.9, 10.48]; GITMO = [-75.13, 19.9]
TAIZ = [44.02, 13.58]; LAX = [-118.41, 33.94]; CHICAGO = [-87.63, 41.88]

stories = [
 # ---------------- SCRIPT 1 ----------------
 story("Asia · South Korea", "Trump threatens Korea troop pull-out", {"center": [170.0, 35.0], "R": 250}, SEOUL,
  beat("In the United States, Donald Trump has threatened to pull American troops out of South Korea unless Seoul agrees a deal on trade and military costs.",
       "Troops [out] of Korea?", hl("USA", 0.3), hl("KOR"), pin("Seoul", "South Korea", SEOUL, 0.8), arc(PALMBEACH, SEOUL, 1.2)),
  beat("Hosting South Korea's President Lee Jae Myung at Mar-a-Lago, Trump said, \"They make a lot of money. They can pay us.\" He also said he will meet North Korea's Kim Jong Un sometime next year, their first meeting since twenty nineteen.",
       "'They can [pay us]'", hl("PRK", 0.3),
       photo("img/trump.jpg", "Palm Beach, Florida", "Donald Trump", "Hosting Lee Jae Myung", "'They can pay us'", focus=[0.3, 0.3]),
       pin("Pyongyang", "Kim meeting next year", PYONGYANG, 1.4)),
  part=1),
 story("Europe · Russia", "Putin readies bases near NATO", {"center": [30.0, 60.0], "span": 22}, MOSCOW,
  beat("In Russia, Vladimir Putin has ordered the military to prepare bases for new troops near NATO's borders, blaming Finland and Sweden for joining the alliance.",
       "Troops to [NATO's borders]", hl("RUS", 0.3), hl("FIN"), hl("SWE"), pin("Moscow", "Kremlin order", MOSCOW, 0.8),
       photo("img/putin.jpg", "Moscow, Russia", "Vladimir Putin", "President of Russia", "New garrisons", focus=[0.52, 0.33])),
  beat("Russia is already expanding at least eight bases near Finland, which shares a border of more than thirteen hundred kilometres with Russia.",
       "[8] bases expanding", stat("1300", "Kilometres of border with Finland", 0.6)),
  part=1),
 story("Middle East · Shipping", "Eight nations: stop attacking ships", {"center": [35.0, 35.0], "R": 230}, BERLIN,
  beat("In Germany, foreign ministers from eight countries, including Britain, France, Saudi Arabia and Turkey, met in Berlin and called for an end to attacks on ships.",
       "[8] nations meet", hl("DEU"), hl("GBR"), hl("FRA"), hl("ITA"), hl("SAU"), hl("TUR"), hl("EGY"), hl("PAK"),
       pin("Berlin", "Foreign ministers", BERLIN, 0.8)),
  beat("It comes after Iran hit at least eight oil tankers in a single day, its most since the war began in February. Ships are also under fire in the Red Sea and the Black Sea.",
       "[8] tankers hit in a day", hl("IRN", 0.3), ring(HORMUZ, 0.5), label("STRAIT OF HORMUZ", [56.6, 25.0], 0.8, 18),
       label("RED SEA", [38.5, 20.0], 1.6, 18), label("BLACK SEA", [34.0, 43.3], 2.2, 18)),
  part=1),
 story("Asia · Japan", "Rates at a 31-year high", {"center": [138.0, 36.0], "span": 18}, TOKYO,
  beat("In Japan, the central bank has raised interest rates to one point five percent, the highest level in thirty-one years, and signalled more hikes to come as the yen stays weak.",
       "Highest in [31 years]", hl("JPN"), pin("Tokyo", "Bank of Japan", TOKYO, 0.8),
       photo("img/ueda.jpg", "Tokyo, Japan", "Kazuo Ueda", "Bank of Japan Governor", "Rate 1.5%", focus=[0.5, 0.4]),
       badge("Interest rate 1.5%", 1.6)),
  part=1),
 story("Europe · Italy", "Shipwreck off Lampedusa", {"center": [13.0, 37.0], "span": 12}, LAMPEDUSA,
  beat("In Italy, at least fifteen migrants, many of them children, died when their rubber boat hit rocks off the island of Lampedusa. The coast guard is still searching for the missing.",
       "At least [15] dead", hl("ITA"), pin("Lampedusa", "Shipwreck", LAMPEDUSA, 0.8),
       photo("img/lampedusa.jpg", "Lampedusa, Italy", "Coast guard search", "Off Lampedusa", "15 dead", focus=[0.45, 0.65]),
       stat("15", "Migrants dead", 1.8)),
  part=1),
 story("Sport · Cricket", "Head's fifth straight Adelaide ton", {"center": [138.0, -30.0], "span": 30}, ADELAIDE,
  beat("And in cricket, Australia's Travis Head has scored his fifth century in a row at the Adelaide Oval, passing five thousand Test runs, as the second Test against New Zealand stays evenly poised.",
       "[5th] straight century", hl("AUS"), hl("NZL", 0.3), pin("Adelaide", "Adelaide Oval", ADELAIDE, 0.8),
       photo("img/head.jpg", "Adelaide, Australia", "Travis Head", "Australia opener", "5th Adelaide ton", focus=[0.6, 0.4]),
       stat("5000", "Test runs passed", 1.8)),
  part=1),

 # ---------------- SCRIPT 2 ----------------
 story("Americas · United States", "Mangione gets 35 years", {"center": [-80.0, 40.0], "span": 30}, NYC,
  beat("In New York, Luigi Mangione has been sentenced to thirty-five years and five months in federal prison for stalking and killing UnitedHealthcare chief Brian Thompson.",
       "[35 years] in prison", hl("USA"), pin("New York", "Federal court", NYC, 0.8),
       photo("img/mangione.jpg", "New York, USA", "Luigi Mangione", "Sentenced", "35 years", focus=[0.62, 0.38])),
  beat("Prosecutors had asked for life, while his lawyers wanted no more than twenty-five years. Mangione still faces a separate murder trial in a New York state court.",
       "State [murder trial] next", panel([["35", "Years given"], ["25", "Defence asked"]], "Federal sentence", 0.4)),
  part=2),
 story("Middle East · Gaza", "Baby dies from the cold", {"center": [35.0, 31.5], "span": 5}, GAZA,
  beat("In Gaza, a thirty-three-day-old baby girl has died from the extreme cold, the third child to die from exposure this winter.",
       "Died from the [cold]", hl("PSE"), pin("Gaza", "Winter storms", GAZA, 0.8),
       photo("img/gaza.jpg", "Gaza", "Flooded tents", "Displaced families", "3rd child dies of cold", focus=[0.4, 0.45])),
  beat("Families are living in tents battered by winter storms. Separately, an Israeli strike killed a woman and a teenager, and Israel has sent more troops into the occupied West Bank.",
       "Troops to [West Bank]", hl("ISR", 0.3), ring([35.25, 32.0], 0.8), badge("Occupied West Bank", 1.2)),
  part=2),
 story("Europe · Serbia", "Factory blast toll rises to 16", {"center": [20.5, 44.5], "span": 8}, BARIC,
  beat("In Serbia, the death toll from the blasts at an explosives factory outside Belgrade has risen to sixteen. More than seventeen hundred people were injured, and thousands lost their homes.",
       "Death toll [16]", hl("SRB"), pin("Barič", "Explosives factory", BARIC, 0.8),
       photo("img/serbia.jpg", "Barič, Serbia", "Blast site", "Prva Iskra factory", "16 dead", focus=[0.45, 0.55]),
       panel([["16", "Dead"], ["1700", "Injured"]], "Barič blasts", 1.8)),
  part=2),
 story("Middle East · Iraq", "Militia defies Baghdad", {"center": [44.0, 33.0], "span": 10}, JURF,
  beat("In Iraq, an Iran-backed militia, Kataib Hezbollah, has defied the prime minister as his deadline ran out for its fighters to leave their stronghold, give up their weapons and disband.",
       "Deadline [defied]", hl("IRQ"), hl("IRN", 0.3), pin("Jurf al-Sakhar", "Militia stronghold", JURF, 0.8), pin("Baghdad", "Prime minister", BAGHDAD, 1.3)),
  beat("Iraqi forces have moved toward the base, and the militia's leader vowed to keep defending Iran.",
       "Forces [move in]", ring(JURF, 0.4), badge("Kataib Hezbollah", 0.8)),
  part=2),
 story("Asia · India", "Social media limits for children", {"center": [79.0, 22.0], "span": 26}, DELHI,
  beat("In India, the child-rights watchdog has proposed sweeping limits on social media for children, but not a ban.",
       "Limits, [not a ban]", hl("IND"), pin("New Delhi", "Child-rights watchdog", DELHI, 0.8)),
  beat("The plan would switch off AI chatbots for thirteen to fifteen-year-olds, stop endless scrolling and autoplay, and mute notifications during school hours and at night.",
       "No [AI chatbots] for kids", badge("No endless scroll · no autoplay", 0.6), stat("13", "Chatbots off for ages 13 to 15", 1.6)),
  part=2),
 story("Asia · China", "Dune premiere cancelled", {"center": [110.0, 33.0], "span": 30}, BEIJING,
  beat("And in China, the premiere of Dune: Part Three has been cancelled, along with some early screenings.",
       "Premiere [cancelled]", hl("CHN"), pin("Beijing", "Premiere cancelled", BEIJING, 0.8),
       photo("img/dune.jpg", "Beijing, China", "Dune: Part Three", "Cinema poster", "Premiere off", focus=[0.28, 0.5], zoom=0.85)),
  beat("It follows comments by the film's costume designer, who said she based one character on the Dalai Lama. China calls the Tibetan leader a separatist.",
       "The [Dalai Lama] row", badge("Costume designer's remark", 0.6)),
  part=2),

 # ---------------- SCRIPT 3 ----------------
 story("Americas · United States", "Oklahoma sues over Epstein files", {"center": [-92.0, 38.0], "span": 34}, OKC,
  beat("In the United States, Oklahoma has become the first state to sue the Justice Department over the Epstein files, just a day after Congress overrode Trump's veto.",
       "First state to [sue]", hl("USA", 0.3), pin("Oklahoma City", "State lawsuit", OKC, 0.8), arc(OKC, WASHINGTON, 1.4)),
  beat("It's a rare clash between a deeply Republican state and the president. Survivors have also sued, saying poor redactions exposed their identities.",
       "Survivors [sue] too", badge("Lawsuits against the DOJ", 0.6)),
  part=3),
 story("Americas · United States", "Soldier convicted over Maduro bets", {"center": [-72.0, 25.0], "span": 40}, NYC,
  beat("In New York, a US Special Forces soldier who was part of the team that captured Venezuela's Nicolás Maduro has been convicted of wire fraud.",
       "Convicted of [wire fraud]", hl("USA", 0.3), hl("VEN"), pin("New York", "Federal court", NYC, 0.8),
       photo("img/soldier.jpg", "New York, USA", "Gannon Van Dyke", "Courtroom sketch", "Convicted", focus=[0.5, 0.4])),
  beat("Gannon Van Dyke won more than four hundred thousand dollars betting on Polymarket. The jury acquitted him of four other charges, including misusing classified information.",
       "[$400,000] in bets", stat("400", "Thousand dollars won on Polymarket", 0.5)),
  part=3),
 story("Americas · Cuba", "Guantanamo detentions ruled illegal", {"center": [-77.0, 24.0], "span": 22}, GITMO,
  beat("In Washington, a federal judge has ruled that the Trump administration broke the law by holding migrants awaiting deportation at the Guantanamo Bay naval base in Cuba.",
       "Ruled [illegal]", hl("CUB"), pin("Guantanamo Bay", "US naval base", GITMO, 0.8), arc(WASHINGTON, GITMO, 1.2),
       photo("img/gitmo.jpg", "Guantanamo Bay, Cuba", "Migrant camp", "US naval base", "Ruled illegal", focus=[0.5, 0.55])),
  beat("Judge Sparkle Sooknanan said Homeland Security went beyond its legal powers.",
       "Beyond its [powers]", badge("Judge Sparkle Sooknanan", 0.5)),
  part=3),
 story("Middle East · Yemen", "Two children killed in Taiz", {"center": [45.0, 17.0], "span": 14}, TAIZ,
  beat("In Yemen, the Iran-backed Houthi rebels say an airstrike they blame on Saudi Arabia killed two children in the southwestern province of Taiz.",
       "[2] children killed", hl("YEM"), hl("SAU", 0.3), pin("Taiz", "Airstrike", TAIZ, 0.8), stat("2", "Children killed", 1.6)),
  part=3),
 story("Americas · United States", "Radar outage grounds LAX", {"center": [-118.0, 35.0], "span": 14}, LAX,
  beat("In California, a partial radar outage forced a ground stop at Los Angeles International Airport, halting flights for more than an hour on Friday evening.",
       "Flights [halted]", hl("USA", 0.3), pin("Los Angeles", "LAX", LAX, 0.8), ring(LAX, 1.2), badge("Ground stop", 1.6)),
  beat("The Federal Aviation Administration says the equipment is working again, but it's still being tested.",
       "Still being [tested]", badge("FAA: radar back up", 0.5)),
  part=3),
 story("Sport · Football", "Martínez to coach the USA", {"center": [-40.0, 40.0], "R": 250}, CHICAGO,
  beat("And in football, the United States is finalising a deal to make Roberto Martínez the new head coach of its men's national team.",
       "New [USA coach]", hl("USA"), pin("Chicago", "US Soccer", CHICAGO, 0.8),
       photo("img/martinez.jpg", "United States", "Roberto Martínez", "Former Portugal coach", "USA job", focus=[0.5, 0.35])),
  beat("The former Belgium and Portugal manager would replace Mauricio Pochettino, beating a shortlist that included former Germany coach Julian Nagelsmann. The deal is still waiting for board approval.",
       "Replacing [Pochettino]", hl("BEL", 0.3), hl("PRT", 0.3), badge("Awaiting board approval", 1.0)),
  part=3),
]

DATE = "Saturday, 19 December 2026"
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
