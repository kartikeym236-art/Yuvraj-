"""7 Dec 2026: build the short (9:16) and long (16:9) specs + scripts from one story list.
A beat with S=... is also in the short video (S=True: same words; S="text": shorter words)."""
import json, os, re

D = "/home/user/Yuvraj-/news24/days/2026-12-07"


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
def story(kicker, title, camera, location, *beats, short=True):
    return dict(kicker=kicker, title=title, camera=camera, location=location, beats=list(beats), short=short)



RIYADH = [46.68, 24.71]; FARASAN = [41.83, 16.70]; SANAA = [44.21, 15.35]; GOMAN = [58.6, 24.4]; HORMUZ = [56.3, 26.4]
TEHRAN = [51.39, 35.69]; JERUSALEM = [35.21, 31.77]; KHANYOUNIS = [34.3, 31.35]; LONDON = [-0.13, 51.5]; KYIV = [30.52, 50.45]
MOSCOW = [37.62, 55.75]; KARACHI = [67.0, 24.86]; REKO = [62.07, 29.03]; DAKAR = [-17.45, 14.69]; NOUADHIBOU = [-17.03, 20.94]
BANJUL = [-16.58, 13.45]; ZHUHAI = [113.58, 22.27]; BEIJING = [116.4, 39.9]; NYC = [-73.99, 40.71]; YAS = [54.6, 24.47]
PARIS = [2.35, 48.86]; LOME = [1.22, 6.13]; CONAKRY = [-13.7, 9.64]; WASH = [-77.04, 38.9]; AUSTIN = [-97.74, 30.27]
STOCKHOLM = [18.07, 59.33]; TOKYO = [139.69, 35.69]; NEWDELHI = [77.21, 28.61]; PEARL = [-157.95, 21.36]; RABAT = [-6.84, 34.02]
SANTACLARA = [-121.95, 37.37]; HAWTHORNE = [-118.35, 33.92]; PRAGUE = [14.42, 50.08]; OTTAWA = [-75.7, 45.42]; BRUSSELS = [4.35, 50.85]

stories = [
 story("Middle East · Saudi Arabia", "Houthi drone hits Riyadh tower", {"center": [45.0, 21.5], "span": 16}, RIYADH,
  beat("In Saudi Arabia, a Houthi drone hit the Al Faisaliah Tower in the heart of Riyadh, with a loud blast, but no injuries.",
       "Drone hits [Al Faisaliah Tower]",
       hl("SAU"), hl("YEM", 0.2), label("SAUDI ARABIA", [45.0, 23.2]), pin("Riyadh", "Al Faisaliah Tower", RIYADH, 1.2), label("YEMEN", [47.5, 15.6], 1.6),
       S=True),
  beat("It's the second Houthi attack on Saudi Arabia in a matter of days. A power plant on Farasan Island in the Red Sea was also hit.",
       "Power plant on [Farasan] hit",
       pin("Farasan Island", "power plant hit", FARASAN, 0.4), arc(SANAA, FARASAN, 0.8),
       S="It's the second Houthi attack on Saudi Arabia in days. A power plant on Farasan Island was also hit."),
  beat("The Houthis say it's revenge for Saudi air strikes on Sanaa, after the truce between them collapsed.",
       "Revenge for strikes on [Sanaa]",
       pin("Sanaa", "Houthi-held capital", SANAA, 0.4), photo("img/riyadh.jpg", "Archive · Riyadh skyline", "Al Faisaliah Tower", "Riyadh", "Drone strike"),
       S="The Houthis say it's revenge for Saudi strikes on Sanaa, after their truce collapsed."),
  beat("Al Faisaliah is one of the most famous buildings on the Riyadh skyline, and the Houthis had already threatened the city's towers over the weekend.",
       "Threats came [first]", badge("Weekend threat carried out", 0.5)),
  beat("Nobody was hurt in either attack, but the strikes show the Houthis can still reach deep inside Saudi Arabia.",
       "Reach deep into [Saudi Arabia]", badge("No injuries", 0.5)),
 ),
 story("Middle East · Gulf of Oman", "US disables blockade-running tanker", {"center": [56.5, 25.5], "span": 12}, GOMAN,
  beat("In the Gulf of Oman, a US aircraft struck and disabled an oil tanker that was trying to break the American blockade of Iran.",
       "Tanker [disabled]",
       hl("IRN", 0.2), hl("OMN"), label("IRAN", [55.5, 29.5]), label("OMAN", [57.0, 21.5], 1.1), ring(GOMAN, 1.2), pin("Gulf of Oman", "tanker struck", GOMAN, 1.5),
       S=True),
  beat("The Angola-flagged tanker, Fogas, ignored repeated warnings. No crew members were hurt.",
       "[Fogas] ignored warnings",
       photo("img/tanker.jpg", "US military footage", "Tanker Fogas", "Gulf of Oman", "Disabled"), S=True),
  beat("US Central Command says one hundred and sixty-six ships have been turned back since July, and seven have now been disabled.",
       "[166] ships turned back", panel([["166", "Ships turned back"], ["7", "Ships disabled"]], "Since July"),
       S="Since July, a hundred and sixty-six ships have been turned back."),
  beat("It says more than thirty-five billion dollars' worth of Iranian oil has been blocked.",
       "[$35bn] of oil blocked", stat("35", "Billion dollars of oil blocked", 0.5)),
  beat("Iran's Revolutionary Guards accused Washington of encouraging violations at sea. And a new US amphibious group, led by the USS Makin Island, has arrived in the region.",
       "[USS Makin Island] arrives", badge("New US warships", 0.5), pin("Tehran", "IRGC", TEHRAN, 0.9)),
  beat("Gulf mediators are struggling to restart talks. Iran says the US must meet its demands first, and foreign minister Abbas Araghchi hinted that Iran could change its nuclear doctrine.",
       "Nuclear doctrine [could change]", badge("Talks stalled", 0.5),
       S="Iran says the US must meet its demands before talks can restart."),
 ),
 story("Middle East · Strait of Hormuz", "US F-16 downed by own side", {"center": [56.6, 26.0], "span": 6}, HORMUZ,
  beat("Near the Strait of Hormuz, a US F-16 fighter jet was shot down by another American aircraft.",
       "F-16 downed by [US aircraft]",
       hl("OMN"), hl("IRN", 0.2), label("STRAIT OF HORMUZ", [56.4, 27.0], 0.8, 22), ring(HORMUZ, 1.1), pin("Off Oman", "F-16 lost", [56.6, 25.6], 1.4),
       S=True),
  beat("The Pentagon blamed incorrect targeting. The pilot ejected, and was rescued in good condition.",
       "Pilot [rescued]", photo("img/f16.jpg", "Archive · US Air Force F-16", "F-16 fighter", "Strait of Hormuz", "Pilot safe"), S=True),
  beat("The Wall Street Journal reports the pilot was picked up by a drone boat.",
       "Picked up by a [drone boat]", badge("Drone boat rescue", 0.5)),
  beat("Pentagon spokesman Sean Parnell said the military will no longer use the term friendly fire. An investigation is under way.",
       "No more ['friendly fire']", badge("Investigation under way", 0.5)),
 ),
 story("Middle East · Israel", "Eisenkot set to replace Netanyahu", {"center": [35.0, 31.6], "span": 5}, JERUSALEM,
  beat("In Israel, Gadi Eisenkot has told the president he can form a new government, which would end Benjamin Netanyahu's time in power.",
       "Eisenkot [can form] a government",
       hl("ISR"), label("ISRAEL", [34.9, 30.9]), pin("Jerusalem", "Knesset", JERUSALEM, 1.1),
       photo("img/eisenkot.jpg", "Archive · Gadi Eisenkot", "Gadi Eisenkot", "Israel", "Next PM?"), S=True),
  beat("The Knesset must vote within seven days, and the confidence vote is expected no earlier than Wednesday.",
       "Vote [within 7 days]", badge("Confidence vote", 0.5), S="Parliament is expected to vote this week."),
  beat("Eisenkot is a former army chief who leads the Yashar party. He may need support from Arab parties to win a majority.",
       "Leads the [Yashar] party", badge("Former army chief", 0.5)),
  beat("His party says he is open to another joint Israeli and American attack on Iran.",
       "Open to striking [Iran]", hl("IRN", 0.3), badge("Iran policy", 0.6)),
 ),
 story("Middle East · Gaza", "Rain floods Gaza tent camps", {"center": [34.6, 31.4], "span": 2.6}, KHANYOUNIS,
  beat("In Gaza, heavy rain has flooded or damaged more than one hundred thousand tents.",
       "[100,000+] tents flooded",
       hl("PSE"), hl("ISR", 0.15), label("GAZA", [34.25, 31.45], 0.9, 24), pin("Khan Younis", "camps flooded", KHANYOUNIS, 1.2),
       stat("100000", "Tents flooded or damaged", 1.6), S=True),
  beat("More than a thousand camps have been declared disaster areas, affecting over two hundred and twenty thousand people.",
       "[1,000+] camps are disaster areas",
       photo("img/gazaflood.jpg", "Khan Younis", "Flooded tents", "Gaza Strip", "Disaster areas"), S=True),
  beat("Aid groups warn of hypothermia, with more than two million people crammed into about a third of the territory.",
       "Hypothermia [warning]", stat("2", "Million people in a third of Gaza", 0.5)),
 ),
 story("Europe · United Kingdom", "UK to send Ukraine cruise missiles", {"center": [16.0, 52.0], "span": 34}, LONDON,
  beat("In London, Prime Minister Andy Burnham promised Ukraine a large package of long-range cruise missiles, starting next month.",
       "Long-range [cruise missiles]",
       hl("GBR"), hl("UKR"), label("UK", [-2.0, 53.5]), label("UKRAINE", [31.5, 49.0], 1.0), pin("London", "Zelensky visit", LONDON, 1.2), arc(LONDON, KYIV, 1.6),
       S=True),
  beat("Volodymyr Zelensky warned that Russia sees Britain as a prime enemy, and is planning more hybrid attacks on London's financial system.",
       "Russia sees UK as [prime enemy]",
       photo("img/zelensky.jpg", "Archive · Downing Street", "Zelensky in London", "Downing Street", "Missile deal"),
       S="Zelensky warned that Russia sees Britain as a prime enemy."),
  beat("He also said a prisoner exchange of more than a thousand people may be coming soon.",
       "Prisoner swap of [1,000+]", stat("1000", "Prisoners in possible swap", 0.5)),
  beat("And he warned Ukraine will strike Russian warships in international waters, if its own ships are attacked.",
       "Warning to [Russian warships]", hl("RUS", 0.2), badge("Black Sea warning", 0.6)),
 ),
 story("Asia · Pakistan", "Mine siege victims flown home", {"focus": ["PAK"], "zoom": 1.0}, KARACHI,
  beat("In Pakistan, the bodies of the Australian and two South Africans killed in the Reko Diq mine siege have been flown to Karachi.",
       "Victims flown to [Karachi]",
       hl("PAK"), label("PAKISTAN", [70.5, 30.6]), pin("Karachi", "bodies flown", KARACHI, 1.1), pin("Reko Diq", "mine siege", REKO, 1.5),
       S=True),
  beat("The Balochistan Liberation Front threatened more attacks on foreign investments.",
       "Threat to [foreign investment]",
       photo("img/rekodiq.jpg", "Archive · Reko Diq site", "Reko Diq mine", "Balochistan", "New threats"), S=True),
  beat("Candlelight vigils were held for the victims. South Africa called the attack a breach of human rights.",
       "Vigils for the [victims]", hl("ZAF", 0.2), badge("Candlelight vigils", 0.5)),
  beat("And the mine's Canadian operator, Barrick, has halted work at the site.",
       "[Barrick] halts work", badge("Operations halted", 0.5)),
 ),
 story("Africa · Senegal", "Dakar marches for EU visas", {"center": [-15.5, 16.5], "span": 14}, DAKAR,
  beat("In Senegal, hundreds marched in Dakar, demanding easier visas for Europe.",
       "March for [easier visas]",
       hl("SEN"), hl("MRT", 0.2), label("SENEGAL", [-14.5, 14.4]), pin("Dakar", "visa march", DAKAR, 1.1),
       photo("img/dakar.jpg", "Dakar", "Visa march", "Senegal", "Easier visas"), S=True),
  beat("It follows a boat disaster off Mauritania, where two hundred and twenty-four people are believed to have died.",
       "[224] feared dead", pin("Off Mauritania", "boat sank", NOUADHIBOU, 0.4), stat("224", "Believed dead", 0.9), S=True),
  beat("About one hundred and seventy people were rescued. Protesters say strict visa refusals push young people onto deadly sea routes.",
       "About [170] rescued", badge("Deadly sea routes", 0.5)),
  beat("More than ten million Schengen visas were issued last year.",
       "[10 million] Schengen visas", stat("10", "Million Schengen visas last year", 0.5)),
 ),
 story("Africa · The Gambia", "Barrow wins third term", {"center": [-15.6, 13.5], "span": 5}, BANJUL,
  beat("In The Gambia, President Adama Barrow has won a third term, with about thirty-nine percent of the vote.",
       "Barrow wins [third term]",
       hl("GMB"), hl("SEN", 0.15), label("THE GAMBIA", [-15.3, 13.2], 0.9, 22), pin("Banjul", "capital", BANJUL, 1.2),
       S=True),
  beat("Opposition leader Ousainou Darboe got about thirty-four percent, in a tight race.",
       "Darboe [34%]", panel([["39%", "Barrow"], ["34%", "Darboe"]], "Approximate vote share"),
       S="Opposition leader Ousainou Darboe got about thirty-four percent."),
  beat("Critics say Barrow broke his earlier promises to limit his time in office.",
       "[Broken] promises?", photo("img/gambia.jpg", "Archive · Banjul", "Election", "The Gambia", "Third term")),
 ),
 story("Asia · China", "Zhuhai air show opens", {"center": [113.6, 23.5], "span": 14}, ZHUHAI,
  beat("In China, the Zhuhai air show has opened, showing off J-20A stealth fighters, the GJ-12 drone, and robots.",
       "[J-20A] stealth fighters",
       hl("CHN"), label("CHINA", [110.0, 27.5]), pin("Zhuhai", "Airshow China", ZHUHAI, 1.1),
       photo("img/zhuhai.jpg", "Archive · Zhuhai air show", "J-20 fighters", "Zhuhai", "Air show"), S=True),
  beat("China's plane maker COMAC announced orders for more than two hundred C919 passenger jets.",
       "[200+] C919 orders", stat("200", "C919 jets ordered", 0.5), S=True),
  beat("More than eleven hundred companies from about fifty countries are taking part, and US Air Force officials are attending. The show runs until the thirteenth of December.",
       "[1,100+] companies", badge("Until 13 December", 0.5)),
 ),
 story("USA · New York", "China demands justice for chef", {"center": [-74.0, 40.7], "span": 1.4}, NYC,
  beat("China has demanded that the US severely punish the children accused of beating Chinese chef Liang Jie Cai to death on a New York subway train.",
       "China demands [punishment]",
       hl("USA"), pin("New York", "subway attack", NYC, 0.9), S=True),
  beat("Thousands marched across the Brooklyn Bridge, and a thirteen-year-old has been charged.",
       "March across [Brooklyn Bridge]",
       photo("img/brooklyn.jpg", "Brooklyn Bridge", "Justice march", "New York", "13-year-old charged"), S=True),
  beat("Marchers called for justice and for safer subways, and Beijing says it is watching the case closely.",
       "Calls for [justice]", badge("Beijing watching", 0.5)),
 ),
 story("Business · Markets", "Tesla tumbles as merger talks end", {"center": [-98.0, 38.0], "span": 40}, WASH,
  beat("On Wall Street, Tesla shares fell more than eleven percent, after Tesla and SpaceX called off their merger talks.",
       "Tesla [-11.6%]",
       hl("USA"), pin("Austin", "Tesla", AUSTIN, 0.9), pin("Hawthorne", "SpaceX", HAWTHORNE, 1.2), stat("11.6", "Tesla fall (%)", 1.5),
       S=True),
  beat("Nvidia dropped almost seven percent after it delayed its quarterly report, and the Nasdaq fell more than one percent.",
       "Nvidia [-6.9%]", pin("Santa Clara", "Nvidia", SANTACLARA, 0.4), badge("Report delayed", 0.8),
       S="Nvidia also slid, after delaying its quarterly report."),
  beat("Both Tesla and SpaceX are run by Elon Musk. Investors are now waiting for the Federal Reserve's interest rate decision on Wednesday.",
       "Fed decision [Wednesday]", badge("Fed on Wednesday", 0.5)),
 ),
 story("Sport · Formula One", "Verstappen wins in Abu Dhabi", {"center": [54.6, 24.4], "span": 3}, YAS,
  beat("In Formula One, Max Verstappen won the season-ending Abu Dhabi Grand Prix.",
       "[Verstappen] wins",
       hl("ARE"), pin("Yas Marina", "Abu Dhabi GP", YAS, 0.9),
       photo("img/verstappen.jpg", "Yas Marina", "Max Verstappen", "Abu Dhabi", "Race winner"), S=True),
  beat("Pole-sitter Isack Hadjar lost rear downforce and dropped back. And McLaren's one-stop strategy failed, with Lando Norris fading late on.",
       "Hadjar's race [ruined]", badge("McLaren gamble fails", 0.5),
       S="Pole-sitter Isack Hadjar's race was ruined by a car problem."),
  beat("Hadjar walked away frustrated, after starting from his first ever pole position.",
       "First pole, [no win]", badge("Frustrated", 0.4)),
 ),
]

# long-only stories
long_only = {
 "after:Dakar marches for EU visas": story("World in 24h", "Stay updated every day", {"center": [20.0, 20.0], "R": 300}, [20.0, 20.0],
  beat("On this channel, I upload the last 24 hours of world updates every day, so subscribe if you want to stay updated.",
       "New briefing [every day]", {"type": "subscribe", "delay": 0.3}), short=False),
}
LONG_EXTRA = [
 ("Barrow wins third term", story("Africa · Morocco", "Bus crash kills 10", {"focus": ["MAR"], "zoom": 1.0}, RABAT,
  beat("In Morocco, ten people were killed and forty-five injured when a bus overturned.",
       "[10] killed, [45] injured", hl("MAR"), label("MOROCCO", [-6.5, 31.8]), panel([["10", "Killed"], ["45", "Injured"]], "Bus overturned", 1.0)),
  short=False)),
 ("China demands justice for chef", story("USA · Hawaii", "Pearl Harbor: 85 years", {"center": [-157.95, 21.4], "span": 2}, PEARL,
  beat("The United States is marking eighty-five years since the Japanese attack on Pearl Harbor, which brought America into the Second World War.",
       "[85] years since Pearl Harbor", hl("USA"), pin("Pearl Harbor", "Hawaii", PEARL, 0.9), stat("85", "Years since the attack", 1.3)),
  short=False)),
 ("Verstappen wins in Abu Dhabi", story("Europe · France", "Bolloré slapped at court", {"center": [-2.0, 25.0], "span": 40}, PARIS,
  beat("In Paris, French billionaire Vincent Bolloré was slapped by a bystander as he walked into court for his corruption trial.",
       "Slapped at [court]", hl("FRA"), pin("Paris", "court", PARIS, 0.9),
       photo("img/bollore.jpg", "Paris", "Vincent Bolloré", "Paris", "Corruption trial")),
  beat("He is accused of using election campaign work in Togo and Guinea, between two thousand nine and two thousand eleven, to win contracts to run their ports.",
       "Ports for [campaign help]?", hl("TGO", 0.2), hl("GIN", 0.4), pin("Lomé", "Togo", LOME, 0.6), pin("Conakry", "Guinea", CONAKRY, 0.9)),
  beat("The trial runs until the seventeenth of December.", "Until [17 December]", badge("Trial to 17 Dec", 0.4)),
  short=False)),
 ("Verstappen wins in Abu Dhabi", story("Europe · United Kingdom", "Banksy honours Michael Caine", {"center": [-0.13, 51.5], "span": 1.2}, LONDON,
  beat("In London, Banksy has paid tribute to actor Michael Caine, who died last week, aged ninety-three.",
       "Tribute to [Michael Caine]", hl("GBR"), pin("Whitehall", "London", LONDON, 0.9)),
  beat("The artist turned two CCTV cameras off Whitehall into Caine's famous glasses, with a spray-painted nose and smile.",
       "CCTV cameras as [glasses]", photo("img/banksy.jpg", "Whitehall, London", "New Banksy", "London", "RIP Michael Caine")),
  short=False)),
 ("Verstappen wins in Abu Dhabi", story("World · Climate", "El Niño could cost trillions", {"center": [-140.0, 0.0], "span": 90}, [-140.0, 0.0],
  beat("A study from the Peterson Institute says the strongest El Niño on record could cost the world economy between one and seven trillion dollars over five years.",
       "Up to [$7 trillion]", ring([-140.0, 0.0], 0.6), stat("7", "Trillion dollars, worst case", 1.0)),
  short=False)),
 ("Verstappen wins in Abu Dhabi", story("World · Defence", "Arms makers hit record sales", {"center": [18.07, 59.33], "span": 30}, STOCKHOLM,
  beat("The Stockholm International Peace Research Institute says revenue at the world's biggest arms makers hit a record, up seven point seven percent.",
       "Arms sales [+7.7%]", pin("Stockholm", "SIPRI", STOCKHOLM, 0.8), stat("7.7", "Revenue growth (%)", 1.2)),
  beat("Companies working on military artificial intelligence grew fastest.", "Military [AI] grows fastest", badge("Military AI", 0.4)),
  short=False)),
 ("Verstappen wins in Abu Dhabi", story("Asia · Japan", "Japan, US to coordinate on yen", {"focus": ["JPN"], "zoom": 1.0}, TOKYO,
  beat("Japan's Prime Minister Sanae Takaichi said Japan and the US will coordinate on the yen, with the Bank of Japan expected to raise interest rates this month.",
       "Yen [coordination]", hl("JPN"), pin("Tokyo", "Bank of Japan", TOKYO, 0.9), badge("Rate hike expected", 1.4)),
  short=False)),
 ("Verstappen wins in Abu Dhabi", story("Asia · India", "Modi plans four-nation tour", {"center": [-30.0, 45.0], "span": 120}, NEWDELHI,
  beat("And Indian Prime Minister Narendra Modi will visit the Czech Republic, Canada, the United States and Belgium, from the tenth to the seventeenth of December.",
       "[4] countries in [8] days", hl("IND"), hl("CZE", 0.4), hl("CAN", 0.6), hl("USA", 0.8), hl("BEL", 1.0),
       arc(NEWDELHI, PRAGUE, 1.0), arc(PRAGUE, OTTAWA, 1.4), arc(OTTAWA, WASH, 1.8), arc(WASH, BRUSSELS, 2.2)),
  short=False)),
]

# ---------------------------------------------------------------- depth for the long video, extra short lines
def T(title): return next(x for x in stories + [s for _, s in LONG_EXTRA] if x["title"] == title)
def add(title, *beats, at=None):
    bl = T(title)["beats"]
    if at is None: bl.extend(beats)
    else: bl[at:at] = list(beats)

# short top-ups
T("US F-16 downed by own side")["beats"][2]["S"] = True
T("Dakar marches for EU visas")["beats"][2]["S"] = "About a hundred and seventy people were rescued."
T("Tesla tumbles as merger talks end")["beats"][2]["S"] = "Both companies are run by Elon Musk."

add("Houthi drone hits Riyadh tower",
    beat("The Houthis control much of northern Yemen, including the capital, Sanaa. Saudi Arabia has fought them since two thousand fifteen, and a fragile truce had held for years before it broke down.",
         "Truce has [collapsed]", badge("Saudi-Houthi truce over", 0.5)),
    beat("Saudi Arabia has not yet said how it will respond.", "Saudi [response]?", badge("Waiting for Riyadh", 0.4)))
add("US disables blockade-running tanker",
    beat("The US blockade of Iranian oil began in July, as part of the war between Iran and the United States, and it has squeezed Iran's most important source of money.",
         "Blockade since [July]", badge("Iran's oil income squeezed", 0.5)), at=4)
add("US F-16 downed by own side",
    beat("It's a rare and embarrassing mistake, in one of the busiest and most tense stretches of sea in the world, where US, Iranian and Gulf forces all operate close together.",
         "A [rare] mistake", badge("Crowded skies", 0.5)))
add("Eisenkot set to replace Netanyahu",
    beat("Eisenkot was Israel's military chief from two thousand fifteen to two thousand nineteen. His son was killed fighting in Gaza in two thousand twenty-three.",
         "Army chief [2015 to 2019]", badge("Former chief of staff", 0.5)), at=2)
add("Eisenkot set to replace Netanyahu",
    beat("If the vote passes, it would be the end of an era. Netanyahu is Israel's longest-serving prime minister.",
         "End of an [era]?", badge("Longest-serving PM", 0.5)))
add("Rain floods Gaza tent camps",
    beat("Families have been living in tents and makeshift shelters for months, and many have no way to keep warm or dry.",
         "No way to [keep warm]", badge("Winter storms", 0.5)),
    beat("The United Nations says aid restrictions are making it harder to get tents, blankets and fuel into the territory.",
         "Aid [restrictions]", badge("Tents, blankets, fuel", 0.5)))
add("UK to send Ukraine cruise missiles",
    beat("Long-range missiles let Ukraine hit targets far behind the front line, such as airfields, fuel depots and supply routes.",
         "Far behind the [front line]", badge("Deep strikes", 0.5)), at=1)
add("Mine siege victims flown home",
    beat("Eight hostages died when the siege ended on Saturday: one Australian, two South Africans and five Pakistanis. All seven attackers were killed.",
         "[8] hostages died", stat("8", "Hostages killed", 0.5)), at=1)
add("Mine siege victims flown home",
    beat("Reko Diq is one of the biggest untapped copper and gold deposits in the world, and Pakistan hoped it would bring billions of dollars in foreign investment.",
         "Billions in [investment] at risk", badge("Copper and gold", 0.5)))
add("Dakar marches for EU visas",
    beat("Many Senegalese migrants take the dangerous Atlantic route to Spain's Canary Islands, in wooden fishing boats called pirogues.",
         "The [Atlantic] route", badge("To the Canary Islands", 0.5), pin("Canary Islands", "Spain", [-15.5, 28.1], 0.9)))
add("Barrow wins third term",
    beat("Barrow first came to power in two thousand sixteen, ending Yahya Jammeh's twenty-two years of rule.",
         "In power since [2016]", badge("Ended Jammeh era", 0.5)), at=2)
add("Barrow wins third term",
    beat("The Gambia is one of the smallest countries in Africa, and many young Gambians, like their neighbours in Senegal, risk the sea journey to Europe.",
         "Youth [migration]", badge("Small country, big exodus", 0.5)))
add("Zhuhai air show opens",
    beat("The C919 is China's homegrown passenger jet, built to compete with Boeing and Airbus.",
         "Rival to [Boeing] and [Airbus]", badge("Made in China", 0.5)), at=2)
add("Zhuhai air show opens",
    beat("The show is China's biggest stage for its military, and is closely watched by other countries for signs of new weapons.",
         "Closely [watched]", badge("Military showcase", 0.5)))
add("China demands justice for chef",
    beat("Liang Jie Cai died after being badly beaten on a subway train. Police say the suspects are children.",
         "Suspects are [children]", badge("Juvenile suspects", 0.5)), at=1)
add("Tesla tumbles as merger talks end",
    beat("Some investors had hoped a merger would combine Tesla's cars and robots with SpaceX's rockets and satellites.",
         "Merger hopes [gone]", badge("Talks off", 0.5)), at=2)
add("Pearl Harbor: 85 years",
    beat("More than two thousand four hundred Americans were killed in the attack, on the seventh of December, nineteen forty-one.",
         "[2,400+] killed in 1941", stat("2400", "Americans killed", 0.5)))
add("Bolloré slapped at court",
    beat("Bolloré controls a large media empire in France, including the TV channel CNews, and his group ran ports across Africa for decades.",
         "Media and [ports] empire", badge("Media tycoon", 0.5)), at=2)
add("Banksy honours Michael Caine",
    beat("Caine starred in more than a hundred films, including The Italian Job and The Dark Knight, and won two Oscars.",
         "[Two] Oscars", badge("Screen legend", 0.5)))
add("El Niño could cost trillions",
    beat("El Niño is a warming of the Pacific Ocean that changes weather around the world, bringing floods to some places and droughts to others.",
         "Floods and [droughts]", badge("Pacific warming", 0.5)),
    beat("The study says poorer countries in the tropics would be hit hardest, through damaged crops and lower growth.",
         "Poorer countries [hit hardest]", badge("Crops and growth", 0.5)))
add("Arms makers hit record sales",
    beat("Wars in Ukraine and the Middle East, and rising military spending in Europe and Asia, have driven the boom.",
         "Wars drive the [boom]", badge("Record demand", 0.5)))
add("Verstappen wins in Abu Dhabi",
    beat("It was a strong end to the season for Verstappen, who has now won the final race of the year at Yas Marina several times.",
         "A strong [finish]", badge("Season finale", 0.5)))

add("UK to send Ukraine cruise missiles",
    beat("Britain is one of Ukraine's biggest military backers, and has already sent Storm Shadow cruise missiles.",
         "Already sent [Storm Shadow]", badge("Storm Shadow", 0.5)), at=2)
add("Rain floods Gaza tent camps",
    beat("In past winters, babies in Gaza have died from the cold, and aid workers fear the same this year.",
         "Fears for [children]", badge("Cold kills", 0.5)))
add("Mine siege victims flown home",
    beat("Balochistan has a long-running separatist insurgency. Rebels accuse the government of taking the province's gas and minerals, while locals stay poor.",
         "A long [insurgency]", badge("Gas and minerals", 0.5)), at=3)
add("Tesla tumbles as merger talks end",
    beat("Nvidia is the world's most valuable chipmaker, and its delayed report has worried investors across the artificial intelligence industry.",
         "AI stocks [rattled]", badge("AI jitters", 0.5)), at=3)
add("Verstappen wins in Abu Dhabi",
    beat("Hadjar is Verstappen's team-mate at Red Bull, so it was a mixed night for the team.",
         "A mixed night for [Red Bull]", badge("Team-mates", 0.4)), at=3)

NEW = [
 ("Bus crash kills 10", story("World · Justice", "ICC states push back on US sanctions", {"center": [4.3, 52.08], "span": 8}, [4.3, 52.08],
  beat("Member states of the International Criminal Court have adopted a resolution to soften the impact of US sanctions on the court.",
       "Resolution against [sanctions]", hl("NLD"), pin("The Hague", "ICC", [4.3, 52.08], 0.9)),
  beat("Washington has sanctioned the court's prosecutor and several judges, over cases involving Israel and the United States.",
       "Judges [sanctioned]", hl("USA", 0.3), badge("US sanctions", 0.6)),
  short=False)),
 ("Pearl Harbor: 85 years", story("Americas · Caribbean", "US strike on drug boat kills 2", {"center": [-72.0, 15.0], "span": 24}, [-72.0, 15.0],
  beat("In the Caribbean, a US military strike on a suspected drug boat killed two people.",
       "[2] killed", ring([-72.0, 15.0], 0.6), pin("Caribbean Sea", "boat strike", [-72.0, 15.0], 0.9)),
  beat("It's the latest in a long campaign of strikes on boats the US says are smuggling drugs. Critics question whether the strikes are legal.",
       "Are the strikes [legal]?", badge("Long campaign", 0.5)),
  short=False)),
 ("Bolloré slapped at court", story("Europe · Greece", "Greece and Bahrain launch sea group", {"center": [38.0, 30.0], "span": 30}, [23.73, 37.98],
  beat("At the United Nations, Greece and Bahrain have launched a group to defend freedom of navigation at sea.",
       "Freedom of [navigation]", hl("GRC"), hl("BHR", 0.3), pin("Athens", "Greece", [23.73, 37.98], 0.9), pin("Manama", "Bahrain", [50.58, 26.23], 1.2)),
  beat("Shipping through the Red Sea and the Strait of Hormuz has been badly disrupted by attacks and the blockade.",
       "Shipping [disrupted]", badge("Red Sea and Hormuz", 0.5)),
  short=False)),
 ("Japan, US to coordinate on yen", story("Asia · Japan", "Rain closes Japan ski resorts", {"focus": ["JPN"], "zoom": 1.0}, [138.2, 36.7],
  beat("Also in Japan, unusually warm rain has forced several ski resorts to close, just as the winter season was getting started.",
       "Ski resorts [closed]", hl("JPN"), pin("Japanese Alps", "resorts shut", [138.2, 36.7], 0.9), badge("Warm rain", 1.3)),
  short=False)),
]
for anchor, st in NEW:
    LONG_EXTRA.append((anchor, st))

for anchor, st in LONG_EXTRA:
    stories.insert([x["title"] for x in stories].index(anchor), st)
for k, st in long_only.items():
    stories.insert([x["title"] for x in stories].index(k.split(":", 1)[1]) + 1, st)

INTRO = "Here's what happened in the world in the last 24 hours."
DATE = "Monday, 7 December 2026"


def clean(b):
    return {k: v for k, v in b.items() if k not in ("S", "Ssub")}


def build(short):
    out = []
    for s in stories:
        if short and not s["short"]:
            continue
        beats = []
        for b in s["beats"]:
            if short:
                if not b.get("S"):
                    continue
                nb = clean(b)
                if isinstance(b["S"], str):
                    nb["say"] = b["S"]
                elif isinstance(b["S"], dict):
                    nb.update(b["S"])
                beats.append(nb)
            else:
                beats.append(clean(b))
        if not beats:
            continue
        st = {k: v for k, v in s.items() if k not in ("beats", "short")}
        st["beats"] = beats
        out.append(st)
    return out


def words(spec):
    n = len(spec["intro"]["say"].split()) + len(spec["outro"]["say"].split())
    return n + sum(len(b["say"].split()) for s in spec["stories"] for b in s["beats"])


PRON = ("Houthis = \"HOO-theez\" · Al Faisaliah = \"al fai-sa-LEE-ah\" · Farasan = \"fa-ra-SAN\" · Sanaa = \"sa-NAH\" · Fogas = \"FOH-gas\" · "
        "Gadi Eisenkot = \"GAH-dee AY-zen-kot\" · Knesset = \"K'NESS-et\" · Andy Burnham = \"BUR-num\" · Reko Diq = \"RAY-ko DEEK\" · "
        "Dakar = \"da-KAR\" · Adama Barrow = \"a-DAH-ma BAR-oh\" · Zhuhai = \"joo-HY\" · COMAC = \"KOH-mak\" · C919 = \"C nine one nine\" · "
        "Liang Jie Cai = \"lee-ANG jyeh TSAI\" · Isack Hadjar = \"EE-sak ad-JAR\"")
PRON_LONG = PRON + (" · Araghchi = \"a-RAHG-chee\" · Makin = \"MAK-in\" · Yashar = \"ya-SHAR\" · Balochistan = \"ba-LOCH-i-stahn\" · "
                    "Ousainou Darboe = \"oo-SY-noo DAR-boh\" · Schengen = \"SHENG-en\" · Bolloré = \"bol-or-AY\" · Conakry = \"KON-a-kree\" · "
                    "Takaichi = \"ta-ka-EE-chee\" · El Niño = \"el NEEN-yo\"")


def write_script(spec, path_md, path_txt, title, target, pron):
    lines = [f"# World in 24h — {DATE} — {title}", "", target, "", "---", "", "**INTRO**", f"1. {spec['intro']['say']}", ""]
    n = 1
    allsay = [spec["intro"]["say"]]
    for s in spec["stories"]:
        lines.append(f"**{s['kicker'].split('·')[-1].strip().upper()}**")
        for b in s["beats"]:
            n += 1
            lines.append(f"{n}. {b['say']}")
            allsay.append(b["say"])
        lines.append("")
    n += 1
    lines += ["**OUTRO**", f"{n}. {spec['outro']['say']}", "", "---", "", "Pronunciation: " + pron, "",
              "Recording: any format (m4a, mp3, wav). Quiet room, phone close to your mouth, no music behind it."]
    allsay.append(spec["outro"]["say"])
    open(path_md, "w").write("\n".join(lines) + "\n")
    open(path_txt, "w").write("\n\n".join(allsay) + "\n")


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


base = {"date_label": DATE, "brand": "World in 24h", "tagline": "DAILY WORLD BRIEFING", "intro": {"say": INTRO}}
short = dict(base, voiceover="voiceover.mp3", stories=build(True), outro={"say": "Follow for your daily world briefing."})
long = dict(base, intro={"say": "Welcome to World in 24h. Here's what happened in the world in the last 24 hours, from a Houthi drone strike on Riyadh to a new government taking shape in Israel."},
            voiceover="voiceover-long.mp3", cta="SUBSCRIBE", stories=build(False),
            outro={"say": "That's the world in the last 24 hours. Subscribe for your daily world briefing."})
json.dump(short, open(f"{D}/spec.json", "w"), indent=2, ensure_ascii=False)
json.dump(long, open(f"{D}/spec-long.json", "w"), indent=2, ensure_ascii=False)
ws, wl = words(short), words(long)
write_script(short, f"{D}/SCRIPT.md", f"{D}/script.txt", "Script A: Shorts / Reels voiceover",
             "Read it top to bottom in one take (target 2:50–2:55; it must stay under 3:00). Pause briefly between lines. "
             "Fluffed a line? Pause and read the whole line again: the last clean take is used automatically. "
             "This one recording makes both the Reels (Follow) and the YouTube Shorts (Subscribe) videos.", PRON)
write_script(long, f"{D}/SCRIPT-long.md", f"{D}/script-long.txt", "Script B: YouTube long video voiceover",
             "Read it top to bottom at your normal pace (target 12–15 minutes). You can record it in one take or pause between "
             "stories; long pauses are fine. Fluffed a line? Pause and read the whole line again. Line "
             + str(1 + sum(len(s['beats']) for s in long['stories'][:[s['title'] for s in long['stories']].index('Stay updated every day')]) + 1)
             + " is your channel line.", PRON_LONG)
print("short", len(short["stories"]), "stories", ws, "words ~", round(ws / 2.75), "s", elevenlabs(short, "elevenlabs-short", 10**6))
print("long", len(long["stories"]), "stories", wl, "words ~", round(wl / 2.75 / 60, 1), "min", elevenlabs(long, "elevenlabs-long"))
print([s["title"] for s in long["stories"]])
