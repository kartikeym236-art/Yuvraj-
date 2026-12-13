"""14 Dec 2026: build three 1-minute shorts (9:16) and the long (16:9) spec + scripts from one story list.
A beat with S=... is also in the short video (S=True: same words; S="text": shorter words)."""
import json, os, re, sys
sys.path.insert(0, "/home/user/Yuvraj-/news24/engine")
from captions_variant import variant

D = "/home/user/Yuvraj-/news24/days/2026-12-14"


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
def photo(p, arch, title, place, tag): return {"type": "photo", "path": p, "archive": arch, "title": title, "place": place, "tag": tag}
def ring(at, delay=1.6): return {"type": "ring", "at": at, "delay": delay}
def arc(a, b, delay=1.0): return {"type": "arc", "from": a, "to": b, "delay": delay}
def beat(say, sub, *show, S=None, Ssub=None):
    b = {"say": say, "sub": sub, "show": list(show)}
    if S: b["S"] = S
    if Ssub: b["Ssub"] = Ssub
    return b
def story(kicker, title, camera, location, *beats, short=True, part=None):
    return dict(kicker=kicker, title=title, camera=camera, location=location, beats=list(beats), short=short, part=part)




TELAVIV = [34.78, 32.08]; JERUSALEM = [35.21, 31.77]; DORAL = [-80.36, 25.82]; PALMBEACH = [-80.04, 26.68]; BEIJING = [116.4, 39.9]
KYIV = [30.52, 50.45]; MOSCOW = [37.62, 55.75]; BARIC = [20.26, 44.65]; BELGRADE = [20.46, 44.82]; SAADA = [43.76, 16.94]
RIYADH = [46.68, 24.71]; VATICAN = [12.45, 41.9]; NYC = [-73.99, 40.71]; PARIS = [2.35, 48.86]; LONDON = [-0.13, 51.5]
ADDIS = [38.75, 9.03]; ZAGREB = [15.98, 45.81]; MLIMAKIU = [37.25, -1.75]; NAIROBI = [36.82, -1.29]; MOMBASA = [39.67, -4.04]
CHENNAI = [80.27, 13.08]; VIZAG = [83.22, 17.69]; EMIRATES = [-0.11, 51.55]; DOHA = [51.53, 25.29]; BUNIA = [30.25, 1.56]
EPAC = [-95.0, 10.0]; DEIR = [34.35, 31.42]; HANOI = [105.85, 21.03]; MOGADISHU = [45.32, 2.05]; MINNEAPOLIS = [-93.27, 44.98]; VALDISERE = [6.98, 45.45]; MANCHESTER = [-2.24, 53.48]; LA = [-118.24, 34.05]; MADRID = [-3.7, 40.42]

stories = [
 # ---------------- part 1 ----------------
 story("Middle East · Israel", "Netanyahu rally rocks Tel Aviv", {"center": [35.0, 31.6], "span": 3.2}, TELAVIV,
  beat("In Israel, thousands of Benjamin Netanyahu's supporters rallied in Tel Aviv against the new government of Gadi Eisenkot. Police used water cannon, and thirty people were detained.",
       "[Water cannon] in Tel Aviv",
       hl("ISR"), label("ISRAEL", [35.25, 30.9]), ring(TELAVIV, 1.1), pin("Tel Aviv", "protest", TELAVIV, 1.4),
       photo("img/protest.jpg", "Tel Aviv", "Pro-Netanyahu rally", "Tel Aviv, Israel", "30 detained"), S=True),
  beat("Netanyahu had called the protest, and he told the crowd, we've only just begun.",
       "'We've only just [begun]'", badge("Netanyahu vows to fight on", 0.5),
       S="Netanyahu told them, we've only just begun."),
  beat("Police say five officers were hurt. The far-right politician Itamar Ben-Gvir was soaked by a water cannon as police cleared the crowd.",
       "[5] officers hurt", panel([["30", "Detained"], ["5", "Officers hurt"]], "Tel Aviv, overnight into Sunday")),
  beat("Some protesters blocked a highway through Tel Aviv, waving flags and holding up pictures of Netanyahu, who lost power after the new coalition was formed.",
       "Highway [blocked]", badge("Netanyahu out of office", 0.5)),
  beat("Prime Minister Eisenkot said freedom of protest is not a licence to incite violence.",
       "'Not a licence for [violence]'", pin("Jerusalem", "Eisenkot government", JERUSALEM, 0.4)),
  beat("Eisenkot was sworn in on Thursday, after the Knesset backed his government by fifty-eight votes to fifty. It is a minority government, relying on Arab-led parties for support.",
       "Won [58 to 50]", panel([["58", "For"], ["50", "Against"]], "Knesset vote, Thursday")),
  beat("The former army chief is Israel's fifteenth prime minister, and his government's survival depends on keeping a fragile coalition together.",
       "Israel's [15th] prime minister", badge("Fragile coalition", 0.5)),
  beat("He has promised an independent inquiry into the October the seventh attacks, and he is expected to meet Donald Trump in Florida later this month.",
       "Inquiry into [October 7]", badge("Trump meeting this month", 0.5)),
  beat("The European Union's Ursula von der Leyen congratulated him and said she is ready to reset ties with Israel.",
       "EU ready to [reset]", badge("EU reaches out", 0.5)),
  beat("In his first major speech, the new foreign minister, Yair Lapid, said relations with the Palestinians are not a zero-sum game.",
       "'Not a [zero-sum] game'", badge("Foreign minister Lapid", 0.5)),
  beat("But he ruled out a Palestinian state. He acknowledged that Palestinians in Gaza face dire conditions, and he pledged to end settler violence in the occupied West Bank.",
       "No Palestinian [state]", hl("PSE", 0.3), badge("Pledge on settler violence", 0.8)),
  part=1),
 story("Middle East · Gaza", "Girl, 7, killed in central Gaza", {"center": [34.45, 31.4], "span": 2.6}, DEIR,
  beat("In Gaza, a hospital says a seven-year-old girl was killed by Israeli gunfire east of Deir al-Balah on Sunday, one of at least six people reported killed in similar incidents across the territory.",
       "Girl, [7], killed", hl("PSE"), hl("ISR", 0.15), label("GAZA", [34.25, 31.45], 0.9, 24), pin("Deir al-Balah", "central Gaza", DEIR, 1.2)),
  beat("Gaza's health authority says one thousand seven hundred and seventy-three Palestinians have been killed since the ceasefire of October twenty twenty-five.",
       "[1,773] killed since truce", stat("1773", "Killed since the ceasefire", 0.5)),
  short=False, part=1),
 story("Americas · United States", "Xi lands in Miami for the G20", {"center": [-30.0, 38.0], "span": 110}, DORAL,
  beat("Xi Jinping has landed in Miami for the G20 summit, which Donald Trump hosts at his Doral resort on Monday and Tuesday.",
       "Xi lands for [G20]",
       hl("USA"), hl("CHN", 0.2), pin("Miami", "G20 summit", DORAL, 0.8), pin("Beijing", "Xi Jinping", BEIJING, 1.1), arc(BEIJING, DORAL, 1.3),
       photo("img/xi.jpg", "Archive", "Donald Trump and Xi Jinping", "Fourth meeting this year", "G20 Miami"), S=True),
  beat("He arrived on Sunday with his foreign minister, Wang Yi, and his top trade negotiator, He Lifeng. Trump was not there to greet him.",
       "With [Wang Yi]", badge("Top team on board", 0.5)),
  beat("Other leaders are arriving too, including from Poland, Azerbaijan and Kazakhstan. Germany's Chancellor, Friedrich Merz, says his expectations are low.",
       "Leaders [arrive]", hl("DEU", 0.2), badge("Merz: low expectations", 0.6)),
  beat("Trump will host the leaders for dinner on Monday at his Mar-a-Lago club in Palm Beach, about seventy miles up the coast, with major road closures planned.",
       "Dinner at [Mar-a-Lago]", pin("Palm Beach", "Mar-a-Lago dinner", PALMBEACH, 0.4), stat("70", "Miles from Doral", 0.9)),
  beat("Then on Tuesday, Trump and Xi have a private dinner, their fourth meeting this year. Their trade truce runs out on January the tenth, but no big announcements are expected.",
       "Truce ends [10 January]", badge("Trump–Xi dinner Tuesday", 0.5),
       S="Trump and Xi have a private dinner on Tuesday, with their trade truce due to expire on January the tenth."),
  beat("Vladimir Putin will join by video, while Sergei Lavrov leads Russia's team in person. Reuters says a weakened Trump goes into the summit in search of a win.",
       "Putin joins by [video]", hl("RUS", 0.2), pin("Moscow", "joins by video", MOSCOW, 0.5)),
  beat("The two leaders have already met in Beijing in May, in Washington in September, and in Shenzhen last month.",
       "Fourth meeting [this year]", badge("Beijing · Washington · Shenzhen", 0.5)),
  part=1),
 story("Asia · Vietnam", "Vietnam to scrap tariffs on US goods", {"center": [-20.0, 30.0], "span": 150}, HANOI,
  beat("Also at the summit, Vietnam and the United States will sign a trade deal. The top US trade negotiator, Jamieson Greer, says Vietnam will cut tariffs on all American industrial goods to zero.",
       "Tariffs cut to [zero]", hl("VNM"), hl("USA", 0.2), pin("Hanoi", "trade deal", HANOI, 0.8), arc(HANOI, DORAL, 1.1)),
  beat("Vietnam will also remove duties on almost all US farm goods. Greer did not say what tariff the US will charge on goods from Vietnam.",
       "Farm duties [removed]", badge("Deal to be signed at G20", 0.5)),
  beat("Under the deal, Vietnamese goods could face a capped US tariff of twenty percent, rather than thirty-five percent if talks had failed. Deals in aviation could also be announced.",
       "Capped at [20%]", panel([["20", "% if deal"], ["35", "% if no deal"]], "US tariff on Vietnam")),
  short=False, part=1),
 story("Europe · Britain", "Burnham's AI push at the G20", {"center": [-2.0, 53.0], "span": 12}, LONDON,
  beat("Britain's Prime Minister, Andy Burnham, is heading to Miami hoping to lead a global push for rules to keep artificial intelligence under human control.",
       "Keep AI under [human control]", hl("GBR"), pin("London", "Andy Burnham", LONDON, 0.8)),
  beat("Britain takes over the G20 presidency in Miami, and Burnham hopes to agree a deal on AI by next year's summit in Manchester.",
       "Next stop: [Manchester]", pin("Manchester", "G20 2027", MANCHESTER, 0.4), badge("UK G20 presidency", 0.8)),
  short=False, part=1),
 story("Europe · Ukraine", "Zelensky: don't welcome Russia back", {"center": [32.0, 50.0], "span": 22}, KYIV,
  beat("Volodymyr Zelensky says Russia fired around seventeen hundred and forty drones and more than eighty missiles at Ukraine in a week, and he warned allies not to welcome Moscow back onto the world stage.",
       "[1,740] drones in a week",
       hl("UKR"), hl("RUS", 0.2), label("UKRAINE", [31.5, 48.6]), pin("Kyiv", "Zelensky", KYIV, 1.0), stat("1740", "Russian drones in a week", 1.3),
       photo("img/zelensky.jpg", "Archive", "Volodymyr Zelensky", "President of Ukraine", "Warns allies"), S=True),
  beat("Russia also dropped nearly fifteen hundred glide bombs, and overnight it damaged power and water systems in six regions.",
       "[6] regions hit", panel([["1740", "Drones"], ["80", "Missiles"]], "Past week, says Zelensky")),
  beat("Zelensky said Ukraine has answered every serious peace proposal, and is ready for an unconditional ceasefire, but that Russia keeps delaying. Ukraine also needs more American Patriot interceptors, which Washington says are running short.",
       "Ready for a [ceasefire]", badge("Patriots running short", 0.5)),
  beat("Donald Trump says he told Zelensky, Russia is a big, big country, and Ukraine is not. You've got to make a deal.",
       "'You've got to make a [deal]'", arc(DORAL, KYIV, 0.4),
       S="Trump says he told him, you've got to make a deal."),
  beat("Trump also says Putin agreed to two short holiday ceasefires, from December the thirty-first to January the second, and from January the sixth to the eighth.",
       "Two [holiday] ceasefires", badge("31 Dec – 2 Jan · 6–8 Jan", 0.5)),
  beat("Zelensky says he spoke to Trump for more than fifty minutes, and that a third pause, over Christmas, from the twenty-fourth to the twenty-sixth, is also being discussed.",
       "Christmas pause [discussed]", badge("24–26 December?", 0.5)),
  beat("And a prisoner swap of seventeen hundred and two people from each side is due on Tuesday and Wednesday, the biggest of the war.",
       "Biggest [prisoner swap]", stat("1702", "Prisoners each side", 0.5)),
  beat("Zelensky also accused Russia of using a local humanitarian ceasefire around Oleshky to move up weapons, saying attacks on the city of Kherson rose by up to thirty percent.",
       "Kherson attacks [up 30%]", pin("Kherson", "under fire", [32.62, 46.64], 0.5)),
  part=1),
 story("Europe · Serbia", "Serbia blasts: death toll rises", {"center": [20.4, 44.4], "span": 7}, BARIC,
  beat("And in Serbia, the death toll from the explosions at an explosives factory near Belgrade has risen to at least thirteen. Security has been tightened at military sites.",
       "Toll rises to [13]",
       hl("SRB"), label("SERBIA", [20.9, 43.7]), ring(BARIC, 1.1), pin("Baric", "near Belgrade", BARIC, 1.4),
       photo("img/baric.jpg", "Baric, Serbia", "Damaged homes", "Baric, near Belgrade", "13 killed"), S=True),
  beat("More than seventeen hundred people have been checked for injuries, including one hundred and twenty-one children.",
       "[121] children checked", panel([["13", "Killed"], ["1727", "Checked for injuries"]], "Baric, Serbia")),
  beat("Residents are still banned from the evacuation zone, and tap water is not safe to drink. Displaced families are staying at an exhibition hall in Belgrade.",
       "Town still [off limits]", badge("Tap water unsafe", 0.5)),
  beat("Acting President Aleksandar Cupic said security has been stepped up at all military and defence industry sites, after a meeting of the National Security Council.",
       "Security [stepped up]", pin("Belgrade", "Security Council", BELGRADE, 0.4)),
  beat("The cause is still unclear. Sabotage has not been ruled out, and the case has been handed to prosecutors for organised crime.",
       "Sabotage [not ruled out]", badge("Organised crime prosecutors", 0.5)),
  beat("In Baric, residents have been sifting through the rubble of their homes, and some have started to rebuild. Reuters reports the toll has now reached fourteen.",
       "Survivors [rebuild]", badge("Reuters: toll now 14", 0.5)),
  part=1),
 # ---------------- part 2 ----------------
 story("Middle East · Yemen", "Saudi strike kills children in Saada", {"center": [44.5, 19.0], "span": 14}, SAADA,
  beat("In Yemen, Houthi officials say a Saudi air strike on a house in Saada province killed nine people, including six children.",
       "[6] children among dead",
       hl("YEM"), hl("SAU", 0.2), label("YEMEN", [47.5, 15.6]), ring(SAADA, 1.1), pin("Saada", "Sahar district", SAADA, 1.4),
       stat("9", "Killed, Houthis say", 1.6), S=True),
  beat("The Houthi-run health ministry says the strike hit the Sahar district early on Sunday. It comes a day after Houthi media said a strike on a detention centre in Saada killed fifty-five people.",
       "Second strike in [two days]", badge("Saada hit again", 0.5)),
  beat("Saudi Arabia has fought the Houthis since twenty fifteen, and the war reignited this summer as a spillover of America's conflict with Iran, which backs the Houthis.",
       "War [reignited]", pin("Riyadh", "Saudi capital", RIYADH, 0.4), badge("Iran backs the Houthis", 0.8)),
  part=2),
 story("Africa · DR Congo", "Fighting reaches MSF camp clinic", {"center": [29.0, 0.0], "span": 14}, BUNIA,
  beat("In the Democratic Republic of Congo, Doctors Without Borders says fighting between armed groups reached its health post at the Plaine Savo camp for displaced people in Ituri province.",
       "Fighting hits [health post]", hl("COD"), label("DR CONGO", [23.5, -2.5]), pin("Ituri", "Plaine Savo camp", BUNIA, 1.0)),
  beat("The charity says the clashes have disrupted its work at the camp.",
       "Aid work [disrupted]", badge("MSF operations hit", 0.5)),
  short=False, part=2),
 story("Europe · Vatican", "Pope Leo names his first cardinals", {"center": [12.0, 30.0], "span": 70}, VATICAN,
  beat("At the Vatican, Pope Leo the Fourteenth named his first new cardinals, seven of them, including the archbishops of New York, Paris and Westminster.",
       "[7] new cardinals",
       hl("VAT"), hl("ITA", 0.1), pin("Vatican", "Angelus", VATICAN, 0.8), pin("New York", "Ronald Hicks", NYC, 1.1), pin("Paris", "Laurent Ulrich", PARIS, 1.3),
       photo("img/pope.jpg", "Archive", "Archbishop Ronald Hicks", "New York", "Named a cardinal"), S=True),
  beat("He announced them after his Sunday Angelus prayer. They will be made cardinals at a ceremony in February.",
       "Ceremony in [February]", badge("First consistory", 0.5),
       S="They'll be made cardinals in February."),
  beat("They include Ronald Hicks of New York, Laurent Ulrich of Paris, Richard Moth of Westminster, and Filippo Iannone, who helps the pope choose bishops.",
       "New York, Paris, [London]", pin("London", "Richard Moth", LONDON, 0.4)),
  beat("Leo himself appointed Richard Moth to Westminster last December, and Filippo Iannone heads the Vatican office that vets new bishops, so these are close allies of the pope.",
       "Leo's [own picks]", badge("Close allies", 0.5)),
  beat("The others are the archbishops of Zagreb in Croatia, Addis Ababa in Ethiopia, and Saurimo in Angola.",
       "Croatia, Ethiopia, [Angola]", hl("HRV", 0.2), hl("ETH", 0.4), hl("AGO", 0.6)),
  part=2),
 story("Americas · Pacific", "US strike on drug boat kills 2", {"center": [-90.0, 15.0], "span": 40}, EPAC,
  beat("The US military says another strike on a suspected drug boat in the eastern Pacific killed two people.",
       "[2] killed at sea", label("EASTERN PACIFIC", [-95.0, 8.0], 0.6), ring(EPAC, 0.9), stat("2", "Killed in boat strike", 1.2), S=True),
  beat("Southern Command said the boat was carrying drugs along a known trafficking route. Critics in Congress say the strikes are illegal.",
       "[Southern Command] strike", badge("Strikes continue", 0.5)),
  beat("It is the latest in a long US campaign of strikes on boats the administration says are smuggling drugs, which has killed dozens of people.",
       "A long [campaign]", badge("Dozens killed so far", 0.5)),
  part=2),
 story("Africa · Kenya", "12 killed in Kenya highway crash", {"center": [38.0, -2.5], "span": 7}, MLIMAKIU,
  beat("In Kenya, twelve people were killed when a minibus and a bus collided head-on on the Nairobi to Mombasa highway.",
       "[12] killed on highway",
       hl("KEN"), label("KENYA", [38.2, 0.5]), pin("Nairobi", "capital", NAIROBI, 0.9), pin("Mombasa", "port city", MOMBASA, 1.1), ring(MLIMAKIU, 1.4),
       photo("img/kenya.jpg", "Mlima Kiu, Kenya", "Crash site", "Near Salama, Makueni County", "12 killed"), S=True),
  beat("It happened at Mlima Kiu, near Salama, on Sunday morning. Police say two survivors are in critical condition.",
       "[2] in critical condition", stat("12", "Killed", 0.5), S="Police say two survivors are in critical condition."),
  part=2),
 story("Africa · Somalia", "Somali Airlines flies again", {"center": [46.0, 4.0], "span": 14}, MOGADISHU,
  beat("In Somalia, the national airline is flying again for the first time in thirty-five years. Three Somali Airlines planes landed at Aden Adde International Airport in Mogadishu on Sunday.",
       "Back after [35 years]", hl("SOM"), pin("Mogadishu", "Aden Adde airport", MOGADISHU, 0.9), stat("35", "Years grounded", 1.3)),
  beat("The state-owned carrier had been grounded since the government of Mohamed Siad Barre was overthrown in nineteen ninety-one, plunging the country into decades of conflict.",
       "Grounded since [1991]", badge("National carrier returns", 0.5)),
  short=False, part=2),
 story("Americas · United States", "Fed's Kashkari: AI not a bubble", {"center": [-95.0, 40.0], "span": 35}, MINNEAPOLIS,
  beat("In the United States, Minneapolis Federal Reserve President Neel Kashkari says he is not seeing signs that the artificial intelligence industry is a complete bubble.",
       "AI [not a bubble]", hl("USA"), pin("Minneapolis", "Federal Reserve", MINNEAPOLIS, 0.8)),
  beat("Speaking on CBS, he said he does expect some short-term hiccups and bad investments along the way.",
       "Expect some [hiccups]", badge("Kashkari on CBS", 0.5)),
  short=False, part=2),
 story("Asia · India", "Runaway tiger caught in Chennai", {"center": [80.0, 15.0], "span": 14}, CHENNAI,
  beat("And in India, a tiger that escaped from a zoo in Chennai has been caught, after an eight-day search with thermal drones and trained elephants.",
       "Tiger [caught]",
       hl("IND"), pin("Chennai", "Vandalur zoo", CHENNAI, 0.9),
       photo("img/tiger.jpg", "Chennai, India", "The runaway tiger", "Vandalur, Chennai", "Caught after 8 days"), S=True),
  beat("Rescuers darted the twelve-year-old tiger, after a court blocked an order allowing it to be killed.",
       "Saved by a [court]", stat("12", "Years old", 0.5), S=True),
  beat("The aging, injured tiger escaped from the Arignar Anna Zoological Park on December the fifth, and hundreds of rescuers joined the hunt.",
       "Loose since [5 December]", badge("Hundreds of rescuers", 0.5)),
  beat("Nearby neighbourhoods were put on alert during the search. Officials say the tiger is now being checked by vets.",
       "Now with [vets]", badge("Residents relieved", 0.5)),
  part=2),
 # ---------------- part 3 ----------------
 story("Sport · Cricket", "Sri Lanka stun India in Visakhapatnam", {"center": [81.0, 14.0], "span": 22}, VIZAG,
  beat("In cricket, Sri Lanka chased down three hundred and forty-one to beat India by six wickets in Visakhapatnam.",
       "Sri Lanka win by [6 wickets]",
       hl("IND"), hl("LKA", 0.2), pin("Visakhapatnam", "first ODI", VIZAG, 0.9),
       photo("img/kohli.jpg", "Visakhapatnam", "Virat Kohli", "136 off 96 balls", "56th ODI hundred"), S=True),
  beat("Virat Kohli hit one hundred and thirty-six, his fifty-sixth one-day hundred, and Rohit Sharma also made a century.",
       "[136] for Kohli", stat("136", "Kohli's runs", 0.5),
       S="Virat Kohli hit one hundred and thirty-six, but two Sri Lankans scored centuries."),
  beat("But Sri Lanka's captain Kusal Mendis made one hundred and twenty-three, and Pavan Rathnayake one hundred and nineteen, in a stand of two hundred and forty-three. They won with forty-seven balls to spare.",
       "A [243] stand", panel([["123", "Mendis"], ["119", "Rathnayake"]], "Sri Lanka 345 for 4")),
  beat("India had been three hundred and two for three, but collapsed to three hundred and forty all out, with Asitha Fernando taking three wickets in the final over. It's the first of three one-day games, ahead of the twenty twenty-seven World Cup.",
       "India [collapse]", badge("3 wickets in the last over", 0.5)),
  part=3),
 story("Sport · Football", "Arsenal go six points clear", {"center": [-1.5, 52.5], "span": 9}, EMIRATES,
  beat("In the Premier League, Arsenal beat Bournemouth four-one, with two goals from Martin Odegaard. They're now six points clear at the top.",
       "Arsenal [6 points] clear",
       hl("GBR"), pin("London", "Emirates Stadium", EMIRATES, 0.9),
       photo("img/arsenal.jpg", "Emirates Stadium", "Arsenal 4–1 Bournemouth", "London", "Odegaard scores twice"), S=True),
  beat("It ended a run of six games without a win. Kai Havertz and Bruno Guimaraes also scored.",
       "Winless run [over]", panel([["4", "Arsenal"], ["1", "Bournemouth"]], "Premier League"), S="It ended a six-game winless run."),
  beat("Bournemouth had levelled at one-one in the first half, but Arsenal took over after the break, with Odegaard scoring a penalty and then a fine finish to seal it.",
       "Second-half [surge]", badge("Odegaard double", 0.5)),
  part=3),
 story("Sport · Football", "Italy win Under-17 World Cup", {"center": [30.0, 35.0], "span": 40}, DOHA,
  beat("Italy won the Under-17 World Cup for the first time, beating Spain three-one in the final in Qatar.",
       "Italy are [world champions]",
       hl("ITA"), hl("ESP", 0.2), pin("Qatar", "the final", DOHA, 0.9), badge("First U-17 title", 1.2), S=True),
  beat("Jacopo Landi scored in the second minute of the final.",
       "Goal in [minute 2]", panel([["3", "Italy"], ["1", "Spain"]], "U-17 World Cup final")),
  beat("The final was played at the Ahmad Bin Ali Stadium, and Spain had been chasing a second title of their own.",
       "Spain [beaten]", badge("Azzurrini crowned", 0.5)),
  part=3),
 story("Sport · Tennis", "Landaluce wins Next Gen title", {"center": [-3.7, 40.4], "span": 14}, MADRID,
  beat("In tennis, Spain's Martin Landaluce won the Next Gen ATP Finals without losing a match.",
       "[Unbeaten] champion", hl("ESP"), badge("Next Gen ATP Finals", 0.9), S=True),
  beat("The top seed beat the American Darwin Blanch in the final, and takes home five hundred and forty thousand dollars.",
       "[$540,000] prize", stat("540000", "Dollars in prize money", 0.5)),
  beat("He dropped only one set all week, in the semi-final against Japan's Rei Sakamoto, and joins past winners including Jannik Sinner and Carlos Alcaraz.",
       "Joins [Sinner] and [Alcaraz]", badge("One set dropped", 0.5)),
  part=3),
 story("Sport · Skiing", "Pinheiro Braathen's Val d'Isere double", {"center": [7.0, 46.0], "span": 8}, VALDISERE,
  beat("In skiing, Brazil's Lucas Pinheiro Braathen won the slalom in Val d'Isere, a day after winning the giant slalom there.",
       "A Val d'Isere [double]", hl("FRA"), pin("Val d'Isere", "World Cup", VALDISERE, 0.8), S=True),
  beat("It's his fifth World Cup win of the season. He said, I'm so hyped.",
       "[5th] win this season", stat("5", "Wins this season", 0.5)),
  part=3),
 story("Culture · United States", "Lee Majors dies at 87", {"center": [-98.0, 38.0], "span": 40}, LA,
  beat("And Lee Majors, star of The Six Million Dollar Man and The Fall Guy, has died at the age of eighty-seven.",
       "Lee Majors, [1939–2026]",
       hl("USA"), photo("img/majors.jpg", "Archive", "Lee Majors", "The Six Million Dollar Man", "Died aged 87"), S=True),
  beat("His wife, Faith, said he passed away peacefully on Saturday, surrounded by love.",
       "Died [peacefully]", badge("Tributes pour in", 0.5), S=True),
  beat("He also starred in The Big Valley, and played the bionic astronaut Steve Austin from nineteen seventy-four to nineteen seventy-eight.",
       "The [bionic] man", stat("87", "Years old", 0.5)),
  beat("In the eighties he played the stuntman and bounty hunter Colt Seavers in The Fall Guy. A celebration of his life is planned for the new year.",
       "[The Fall Guy]", badge("1981 to 1986", 0.5)),
  beat("Majors was married to Farrah Fawcett during the height of his fame, and he is survived by his wife Faith and four children.",
       "Survived by [Faith]", badge("A TV icon", 0.5)),
  part=3),
]

long_only = {
 "after:Saudi strike kills children in Saada": story("World in 24h", "Stay updated every day", {"center": [20.0, 20.0], "R": 300}, [20.0, 20.0],
  beat("On this channel, I upload the last 24 hours of world updates every day, so subscribe if you want to stay updated.",
       "New briefing [every day]", {"type": "subscribe", "delay": 0.3}), short=False),
}
for k, st in long_only.items():
    stories.insert([x["title"] for x in stories].index(k.split(":", 1)[1]) + 1, st)

DATE = "Monday, 14 December 2026"
NUM = {1: "one", 2: "two", 3: "three"}
OUTRO = {1: "Follow for part two.", 2: "Follow for part three.", 3: "Follow for your daily world briefing."}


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


PRON = ("Netanyahu = \"net-an-YAH-hoo\" · Gadi Eisenkot = \"GAH-dee AY-zen-kot\" · Doral = \"door-AL\" · Xi Jinping = \"shee jin-PING\" · "
        "Zelensky = \"zeh-LEN-skee\" · Baric = \"BAR-eech\" · Saada = \"SAH-dah\" · Houthi = \"HOO-thee\" · Westminster = \"WEST-min-ster\" · "
        "Mombasa = \"mom-BAH-sa\" · Chennai = \"CHEN-eye\" · Visakhapatnam = \"vi-SAH-ka-PUT-nam\" · Kusal Mendis = \"KOO-sal MEN-dis\" · "
        "Pavan Rathnayake = \"PAH-van RUTH-nah-ya-keh\" · Odegaard = \"OH-deh-gord\" · Landaluce = \"lan-da-LOO-theh\"")
PRON_LONG = PRON + (" · Itamar Ben-Gvir = \"ee-ta-MAR ben-G'VEER\" · Knesset = \"K'NESS-et\" · Ursula von der Leyen = \"OOR-soo-la fon der LY-en\" · "
                    "Wang Yi = \"wahng YEE\" · He Lifeng = \"huh lee-FUNG\" · Mar-a-Lago = \"mar-a-LAH-go\" · Lavrov = \"LAV-rof\" · "
                    "Sahar = \"SA-har\" · Plaine Savo = \"plen SAH-vo\" · Ituri = \"ee-TOO-ree\" · Angelus = \"AN-jeh-lus\" · Laurent Ulrich = \"lo-RON OOL-rik\" · "
                    "Filippo Iannone = \"fee-LEEP-po ya-NO-neh\" · Zagreb = \"ZAH-greb\" · Addis Ababa = \"AD-dis AH-ba-ba\" · Saurimo = \"sow-REE-mo\" · "
                    "Mlima Kiu = \"m-LEE-ma KEE-oo\" · Salama = \"sa-LAH-ma\" · Arignar Anna = \"a-RIG-nar AN-na\" · Havertz = \"HAH-verts\" · "
                    "Guimaraes = \"gee-ma-RICE\" · Jacopo Landi = \"YAH-ko-po LAN-dee\" · Darwin Blanch = \"DAR-win BLANCH\"")

base = {"date_label": DATE, "brand": "World in 24h", "tagline": "DAILY WORLD BRIEFING"}
shorts = []
for p in (1, 2, 3):
    sp = dict(base, intro={"say": f"Here's what happened in the world in the last 24 hours. Part {NUM[p]}."},
              voiceover=f"voiceover-part{p}.mp3", stories=build(True, p), outro={"say": OUTRO[p]})
    json.dump(sp, open(f"{D}/spec-part{p}.json", "w"), indent=2, ensure_ascii=False)
    variant(f"{D}/spec-part{p}.json", f"{D}/spec-part{p}.json")  # house style: Anton captions + music bed
    shorts.append((f"Part {p} of 3", sp))
long = dict(base, intro={"say": "Welcome to World in 24h. Here's what happened in the world in the last 24 hours, from protests in Tel Aviv to Xi Jinping's arrival in Miami."},
            voiceover="voiceover-long.mp3", cta="SUBSCRIBE", stories=build(False),
            outro={"say": "That's the world in the last 24 hours. Subscribe for your daily world briefing."})
json.dump(long, open(f"{D}/spec-long.json", "w"), indent=2, ensure_ascii=False)
write_script(shorts, f"{D}/SCRIPT.md", "Script A: three 1-minute shorts",
             "Three separate recordings, one per part (target 0:55–1:00 each, never over 1:00). Pause briefly between lines. "
             "Fluffed a line? Pause and read the whole line again: the last clean take is used automatically.", PRON)
for (h, sp), p in zip(shorts, (1, 2, 3)):
    open(f"{D}/script-part{p}.txt", "w").write("\n\n".join(lines_of(sp)) + "\n")
    w = words(sp)
    print(f"part{p}", len(sp["stories"]), "stories", w, "words ~", round(w / 2.85), "s", elevenlabs(sp, f"elevenlabs-short-part{p}", 10**6))
ch = 1 + sum(len(s['beats']) for s in long['stories'][:[s['title'] for s in long['stories']].index('Stay updated every day')]) + 1
write_script([("Full script", long)], f"{D}/SCRIPT-long.md", "Script B: YouTube long video voiceover",
             "Read it top to bottom at your normal pace (target 12–15 minutes). You can record it in one take or pause between "
             f"stories; long pauses are fine. Fluffed a line? Pause and read the whole line again. Line {ch} is your channel line.", PRON_LONG)
open(f"{D}/script-long.txt", "w").write("\n\n".join(lines_of(long)) + "\n")
wl = words(long)
print("long", len(long["stories"]), "stories", wl, "words ~", round(wl / 2.75 / 60, 1), "min", elevenlabs(long, "elevenlabs-long"))
