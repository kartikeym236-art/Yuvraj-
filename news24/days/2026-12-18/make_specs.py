"""18 Dec 2026: three separate ~2-minute shorts (9:16), each with different stories (part=1/2/3).
No long video today. Each part ships as original + reels clone + karaoke clone."""
import json, os, re, sys
sys.path.insert(0, "/home/user/Yuvraj-/news24/engine")
from captions_variant import variant

D = "/home/user/Yuvraj-/news24/days/2026-12-18"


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

WASHINGTON = [-77.04, 38.9]; TOKYO = [139.69, 35.69]; ASANSOL = [86.98, 23.68]; HUANCAVELICA = [-74.97, -12.79]
BRUSSELS = [4.35, 50.85]; ZURICH = [8.54, 47.37]; KERCH = [36.5, 45.3]; MOSCOW = [37.62, 55.75]; FRANKFURT = [8.68, 50.11]
LONDON = [-0.13, 51.5]; MANILA = [120.98, 14.6]; BANGKOK = [100.5, 13.75]; PHNOMPENH = [104.92, 11.56]; BERLIN = [13.4, 52.52]
KATHMANDU = [85.32, 27.7]; NAQOURA = [35.14, 33.12]; PRETORIA = [28.19, -25.75]; HORMUZ = [56.4, 26.55]; CULIACAN = [-107.39, 24.8]
IRAPUATO = [-101.35, 20.67]; GOLAN = [35.85, 33.0]

stories = [
 # ---------------- PART 1 ----------------
 story("Americas · United States", "Epstein veto overridden", {"center": [-85.0, 38.0], "span": 40}, WASHINGTON,
  beat("In the United States, Congress has overridden Donald Trump's veto of the Epstein files bill, the first override of his second term, so the bill is now law.",
       "Veto [overridden]", hl("USA"), pin("Washington", "US Congress", WASHINGTON, 0.8)),
  beat("The House voted four hundred and fifteen to five, and the Senate ninety-eight to one. Trump said he has nothing to hide.",
       "House [415–5]", panel([["415", "House yes"], ["98", "Senate yes"]], "Override votes", 0.4),
       photo("img/trump.jpg", "Washington, DC", "Donald Trump", "US President", "'Nothing to hide'", focus=[0.5, 0.33])),
  beat("Victims, members of Congress and states can now sue the Justice Department over files it still holds back, and some survivors have already filed.",
       "Survivors [sue]", badge("Lawsuits against the DOJ", 0.6)),
  part=1),
 story("Asia · Japan", "Japan prepares for a long war", {"center": [138.0, 36.0], "span": 18}, TOKYO,
  beat("In Japan, Prime Minister Sanae Takaichi's government has adopted a plan to prepare the country for a long war.",
       "Ready for [long war]", hl("JPN"), pin("Tokyo", "Security plan", TOKYO, 0.8),
       photo("img/takaichi.jpg", "Tokyo, Japan", "Sanae Takaichi", "Prime Minister", "War plan", focus=[0.5, 0.3])),
  beat("Civilian factories could switch to making weapons, the military will stockpile munitions and mass-produce drones, and more shelters will be built.",
       "Factories to [weapons]", badge("Drones · munitions · shelters", 0.6)),
  beat("It comes with a record defence budget of sixty-six trillion yen, about four hundred and ten billion dollars over five years, and Japan will even consider nuclear-powered submarines.",
       "[$410 bn] defence budget", stat("410", "Billion dollars over five years", 0.5)),
  part=1),
 story("Asia · India", "Coal mine toll rises to 42", {"center": [85.0, 23.0], "span": 14}, ASANSOL,
  beat("In India, the death toll in the Chinakuri coal mine near Asansol has risen to forty-two, on the sixth day of the rescue.",
       "[42] dead", hl("IND"), pin("Asansol", "Chinakuri mine", ASANSOL, 0.8),
       photo("img/mine.jpg", "West Bengal, India", "Chinakuri mine", "Rescue, day six", "42 dead", focus=[0.45, 0.5])),
  beat("More than a dozen miners are still trapped underground, with toxic gas slowing rescuers, who say reaching them could take five more days.",
       "Dozen-plus [trapped]", stat("5", "More days to reach them", 0.5)),
  part=1),
 story("Americas · Peru", "Mudslide in the Andes", {"center": [-75.0, -11.0], "span": 16}, HUANCAVELICA,
  beat("In Peru, a mudslide buried homes in the Andes region of Huancavelica, killing at least nineteen people. Thirteen more are missing.",
       "[19] killed", hl("PER"), pin("Huancavelica", "Andes", HUANCAVELICA, 0.8),
       photo("img/peru.jpg", "Huancavelica, Peru", "Rescue teams", "Andes mudslide", "19 dead", focus=[0.5, 0.4])),
  beat("Forty homes were destroyed after heavy rain, and rescuers are digging through the mud by hand.",
       "[40] homes destroyed", panel([["19", "Dead"], ["13", "Missing"]], "Huancavelica mudslide", 0.4)),
  part=1),
 story("Europe · European Union", "Record fine for TikTok", {"center": [8.0, 50.0], "span": 22}, BRUSSELS,
  beat("In Europe, the EU has fined TikTok a record two billion dollars over its addictive design, which it says harms users. TikTok has until May to present a plan to fix it.",
       "[$2 bn] fine", hl("BEL"), pin("Brussels", "European Commission", BRUSSELS, 0.8), stat("2", "Billion dollar fine", 1.0)),
  part=1),
 story("Sport · Football", "Netflix gets the World Cup", {"center": [-40.0, 35.0], "R": 260}, ZURICH,
  beat("And in sport, FIFA has confirmed that Netflix will show the twenty thirty and twenty thirty-four men's World Cups in the United States, in English and Spanish.",
       "World Cup on [Netflix]", hl("USA"), hl("MAR"), hl("PRT"), hl("ESP"), arc(ZURICH, WASHINGTON, 0.8),
       badge("2030 and 2034 World Cups", 1.0)),
  beat("The deal is worth around four billion dollars, and all one hundred and four matches will be on every Netflix plan.",
       "All [104] matches", panel([["4", "Billion dollars"], ["104", "Matches"]], "Netflix deal", 0.4)),
  part=1),

 # ---------------- PART 2 ----------------
 story("Americas · United States", "US bans Chinese cars", {"center": [-20.0, 40.0], "R": 260}, WASHINGTON,
  beat("In the United States, Congress has passed a law banning Chinese cars from American roads until at least twenty forty-two. It now goes to President Trump.",
       "Chinese cars [banned]", hl("USA"), hl("CHN", 0.2), pin("Washington", "Congress", WASHINGTON, 0.8),
       photo("img/byd.jpg", "Xi'an, China", "BYD factory", "Chinese EVs", "Banned to 2042", focus=[0.3, 0.55])),
  beat("The ban also covers Russia, Iran and North Korea. China called it protectionism, while Senator Elissa Slotkin warned Chinese cars could be an extinction-level event for American carmakers.",
       "'[Extinction-level]'", hl("RUS", 0.2), hl("IRN", 0.2), hl("PRK", 0.2), badge("China: 'protectionism'", 0.6)),
  part=2),
 story("Europe · Russia–Ukraine", "Truce to cover the Black Sea", {"center": [35.0, 47.0], "span": 16}, KERCH,
  beat("In Russia, the Kremlin says the holiday ceasefires with Ukraine will also cover the Black Sea, as long as Ukraine holds fire there too.",
       "Truce at [sea]", hl("RUS", 0.2), hl("UKR"), label("BLACK SEA", [33.5, 43.3], 0.9, 20), pin("Moscow", "Kremlin", MOSCOW, 1.2)),
  beat("There will be three ceasefires of forty-eight hours each between December the twenty-fourth and January the eighth.",
       "Three [48-hour] truces", stat("3", "Holiday ceasefires", 0.5)),
  beat("But overnight, Ukraine launched another air attack on the Kerch Bridge to Crimea, and traffic across it was halted.",
       "Kerch Bridge [attacked]", ring(KERCH, 0.6), pin("Kerch Bridge", "Traffic halted", KERCH, 0.8)),
  part=2),
 story("Europe · Economy", "ECB hikes, Bank of England holds", {"center": [3.0, 51.0], "span": 14}, FRANKFURT,
  beat("In Europe, the European Central Bank raised interest rates for the third time this year, to two point seven five percent, as the energy shock from the Iran war keeps prices high.",
       "ECB [hikes]", hl("DEU"), pin("Frankfurt", "European Central Bank", FRANKFURT, 0.8), badge("Deposit rate 2.75%", 1.1)),
  beat("But the Bank of England surprised markets and held rates at four percent, in a five to four vote.",
       "BoE [holds] at 4%", hl("GBR"), pin("London", "Bank of England", LONDON, 0.6), panel([["5", "Hold"], ["4", "Hike"]], "Bank of England vote", 0.9)),
  part=2),
 story("Asia · Southeast Asia", "Promised jobs, sent to war", {"center": [75.0, 35.0], "R": 230}, MANILA,
  beat("In Southeast Asia, the Philippines, Thailand and Cambodia are trying to bring home men who say they were promised jobs in Russia, but were sent to fight in Ukraine.",
       "Sent to [war]", hl("PHL"), hl("THA"), hl("KHM"), hl("RUS", 0.2), arc(BANGKOK, MOSCOW, 0.9)),
  beat("'They are offered a job, not a war,' one researcher said.",
       "'A job, [not a war]'", badge("Philippines · Thailand · Cambodia", 0.5)),
  part=2),
 story("Europe · Germany", "Compulsory reservist training", {"center": [10.5, 51.0], "span": 10}, BERLIN,
  beat("In Germany, parliament has approved compulsory training for army reservists of up to twelve weeks a year. The reserve will grow from about sixty thousand to at least two hundred thousand by twenty thirty-three.",
       "Reserve to [200,000]", hl("DEU"), pin("Berlin", "Bundestag", BERLIN, 0.8), panel([["60", "Thousand now"], ["200", "Thousand by 2033"]], "Army reserve", 1.2)),
  part=2),
 story("Europe · United Kingdom", "Royal passports exposed", {"center": [5.0, 15.0], "R": 240}, LONDON,
  beat("And in Britain, the government is investigating after a security researcher published passport images of Prince Harry, Meghan and other famous people.",
       "Passports [exposed]", hl("GBR"), pin("London", "Investigation", LONDON, 0.8),
       photo("img/harry.jpg", "London, UK", "Harry and Meghan", "Duke and Duchess of Sussex", "Passports leaked", focus=[0.42, 0.3], zoom=0.7)),
  beat("He says he took them from the immigration systems of six countries, including Nigeria, Ghana and Sri Lanka.",
       "[6] countries hacked", hl("NGA"), hl("GHA"), hl("LKA"), hl("ZMB"), hl("ETH"), hl("FJI"), stat("6", "Immigration systems breached", 0.8)),
  part=2),

 # ---------------- PART 3 ----------------
 story("Americas · United States", "Lutnick grilled over Nvidia chips", {"center": [-85.0, 38.0], "span": 40}, WASHINGTON,
  beat("In the United States, Commerce Secretary Howard Lutnick faced a three-hour grilling in the Senate over Nvidia chips smuggled to China.",
       "[3-hour] grilling", hl("USA"), pin("Washington", "Senate Banking Committee", WASHINGTON, 0.8),
       photo("img/lutnick.jpg", "Washington, DC", "Howard Lutnick", "Commerce Secretary", "Senate hearing", focus=[0.58, 0.38])),
  beat("Senator Andy Kim called on him to resign. Lutnick blamed other officials, and said he expects a suspect in the case to be charged very soon.",
       "Calls to [resign]", hl("CHN", 0.2), badge("Chips smuggled to China", 0.6)),
  part=3),
 story("Asia · Philippines", "Duterte accepts verdict", {"center": [121.5, 13.0], "span": 16}, MANILA,
  beat("In the Philippines, Sara Duterte, removed as vice president on Thursday, says she accepts the verdict, but still calls the trial a power struggle.",
       "'I have [accepted] it'", hl("PHL"), pin("Manila", "Former vice president", MANILA, 0.8),
       photo("img/duterte.jpg", "Manila, Philippines", "Sara Duterte", "Former Vice President", "Accepts verdict", focus=[0.47, 0.28])),
  beat("She was convicted of amassing wealth she could not explain, and is banned from office for life.",
       "Banned [for life]", panel([["15", "Guilty"], ["20", "Senators"]], "Impeachment verdict", 0.4)),
  part=3),
 story("Asia · Nepal", "Protest over peacekeepers", {"center": [60.0, 30.0], "R": 200}, KATHMANDU,
  beat("In Nepal, dozens protested outside Israel's embassy in Kathmandu, two days after an Israeli artillery shell killed four Nepali UN peacekeepers in Syria.",
       "[4] peacekeepers killed", hl("NPL"), hl("SYR", 0.2), pin("Kathmandu", "Israeli embassy", KATHMANDU, 0.8),
       photo("img/nepal.jpg", "Kathmandu, Nepal", "Candlelight vigil", "For the peacekeepers", "4 killed", focus=[0.55, 0.4])),
  beat("Israel has apologised, and Nepal's foreign minister will travel to Syria and Israel for talks.",
       "Israel [apologises]", arc(KATHMANDU, GOLAN, 0.6), badge("Minister to visit Syria and Israel", 1.0)),
  part=3),
 story("Middle East · Lebanon", "UN to wind down Lebanon force", {"center": [35.6, 33.5], "span": 5}, NAQOURA,
  beat("In Lebanon, the UN Security Council votes today on winding down its peacekeeping force, after nearly fifty years. The seven thousand five hundred troops start leaving on December the thirty-first.",
       "[7,500] troops to leave", hl("LBN"), hl("ISR", 0.2), pin("Naqoura", "UNIFIL headquarters", NAQOURA, 0.8), stat("7500", "UN peacekeepers", 1.2)),
  beat("Meanwhile, Israeli warplanes struck three areas in southern Lebanon, despite the ceasefire.",
       "[3] areas struck", ring([35.4, 33.2], 0.5), badge("Southern Lebanon", 0.8)),
  part=3),
 story("Africa · South Africa", "South Africa's G20 snub", {"center": [10.0, 0.0], "R": 230}, PRETORIA,
  beat("In South Africa, the foreign minister has criticised Nigeria and Kenya for staying silent after the US barred South Africa from the G20 summit in Florida.",
       "Silent on [G20] snub", hl("ZAF"), hl("NGA", 0.3), hl("KEN", 0.3), pin("Pretoria", "Foreign ministry", PRETORIA, 0.8)),
  part=3),
 story("Middle East · Oil", "Oil heads for weekly gain", {"center": [54.0, 26.5], "span": 10}, HORMUZ,
  beat("Oil prices are heading for a five percent weekly gain, with Brent near ninety dollars a barrel, after Iran stepped up attacks on tankers in the Gulf.",
       "Brent near [$90]", hl("IRN", 0.3), label("STRAIT OF HORMUZ", [56.6, 25.6], 0.8, 18), ring(HORMUZ, 1.0), stat("5", "Percent weekly gain", 1.2)),
  part=3),
 story("Americas · Mexico", "Influencers targeted by cartels", {"center": [-102.0, 23.0], "span": 18}, CULIACAN,
  beat("And in Mexico, a new count shows at least thirty-nine social media influencers have been killed in the past decade, most in the last three years. Some were shot during live streams.",
       "[39] influencers killed", hl("MEX"), pin("Culiacán", "Sinaloa", CULIACAN, 0.8), pin("Irapuato", "Guanajuato", IRAPUATO, 1.2), stat("39", "Influencers killed in a decade", 1.6)),
  beat("Researchers say cartels target them to send a message, and also use their live-stream tips to launder money.",
       "Tips used to [launder] money", badge("Cartels use live streams", 0.6)),
  part=3),
]

DATE = "Friday, 18 December 2026"
PARTS = {1: "one", 2: "two", 3: "three"}


def build(part):
    return [{k: v for k, v in s.items() if k not in ("short", "part")} for s in stories if s["part"] == part]


def words(spec):
    return sum(len(x.split()) for x in lines_of(spec))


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


PRON = ("Epstein = \"EP-stine\" · Sanae Takaichi = \"sah-NAH-eh tah-KAI-chee\" · Chinakuri = \"chee-na-KOO-ree\" · "
        "Asansol = \"AH-sun-sole\" · Huancavelica = \"wahn-ka-veh-LEE-ka\" · Elissa Slotkin = \"eh-LISS-ah SLOT-kin\" · "
        "Kerch = \"KERCH\" · Lutnick = \"LUT-nick\" · Nvidia = \"en-VID-ee-ah\" · Duterte = \"doo-TER-tay\" · "
        "Kathmandu = \"kat-man-DOO\" · Nepali = \"neh-PAW-lee\"")

base = {"date_label": DATE, "brand": "World in 24h", "tagline": "DAILY WORLD BRIEFING"}
specs = []
for p, word in PARTS.items():
    spec = dict(base, intro={"say": f"Here's what happened in the world in the last 24 hours. Part {word}."},
                voiceover=f"voiceover-part{p}.mp3", stories=build(p), outro={"say": "Follow for everyday news."})
    json.dump(spec, open(f"{D}/spec-part{p}.json", "w"), indent=2, ensure_ascii=False)
    variant(f"{D}/spec-part{p}.json", f"{D}/spec-part{p}-captions.json")             # reels captions + else-paris
    variant(f"{D}/spec-part{p}.json", f"{D}/spec-part{p}-captions2.json", "karaoke")  # karaoke captions + broken heart
    open(f"{D}/elevenlabs-short-part{p}.txt", "w").write("\n\n".join(lines_of(spec)) + "\n")
    specs.append((f"Part {word}", spec))
    w = words(spec)
    print(f"part{p}", len(spec["stories"]), "stories", w, "words ~", round(w / 2.6), "s")
write_script(specs, f"{D}/SCRIPT.md", "Three 2-minute shorts",
             "Three separate recordings, one per part (target about 2:00 each). Pause briefly between lines. "
             "Fluffed a line? Pause and read the whole line again: the last clean take is used automatically.", PRON)
