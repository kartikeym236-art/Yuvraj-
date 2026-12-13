"""13 Dec 2026: build the short (9:16) and long (16:9) specs + scripts from one story list.
A beat with S=... is also in the short video (S=True: same words; S="text": shorter words)."""
import json, os, re

D = "/home/user/Yuvraj-/news24/days/2026-12-13"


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



BARIC = [20.26, 44.65]; BELGRADE = [20.46, 44.82]; SAADA = [43.76, 16.94]; SANAA = [44.21, 15.35]; JEDDAH = [39.17, 21.49]
YANBU = [38.06, 24.09]; RIYADH = [46.68, 24.71]; JERUSALEM = [35.21, 31.77]; GAZA = [34.45, 31.5]; DORAL = [-80.36, 25.82]
KYIV = [30.52, 50.45]; MOSCOW = [37.62, 55.75]; BRUSSELS = [4.35, 50.85]; BARCELONA = [2.17, 41.39]; MILWAUKEE = [-87.91, 43.04]
BATONROUGE = [-91.19, 30.45]; OTTAWA = [-75.7, 45.42]; NEWDELHI = [77.21, 28.61]; CARREFOUR = [-72.40, 18.54]; PAP = [-72.34, 18.55]
LIMA = [-77.04, -12.05]; ROME = [12.49, 41.89]; TEHRAN = [51.39, 35.69]; QOM = [50.88, 34.64]; CAIRO = [31.24, 30.04]
LOSGATOS = [-121.96, 37.23]; NYC = [-73.99, 40.71]; ICHIKAWA = [139.93, 35.72]; HANOI = [105.85, 21.03]
ZAP = [35.14, 47.84]; KANLAON = [123.13, 10.41]; BATO = [124.8, 10.33]; PARIS = [2.35, 48.86]; WASH = [-77.03, 38.87]
CAMBRIDGE = [0.12, 52.2]; BOSTON = [-71.06, 42.36]; YEKAT = [60.6, 56.84]

stories = [
 story("Europe · Serbia", "Blasts at Serbian explosives plant", {"center": [20.4, 44.4], "span": 7}, BARIC,
  beat("In Serbia, a series of explosions tore through an explosives factory near Belgrade, killing eleven people, including a firefighter.",
       "[11] killed near Belgrade",
       hl("SRB"), label("SERBIA", [20.9, 43.7]), ring(BARIC, 1.1), pin("Baric", "near Belgrade", BARIC, 1.4),
       S=True),
  beat("More than one thousand seven hundred people sought medical treatment, and a mushroom cloud could be seen from miles away.",
       "[1,700+] sought treatment",
       photo("img/serbia.jpg", "Baric, near Belgrade", "Explosives plant", "Baric, Serbia", "11 killed"),
       S="More than seventeen hundred people sought treatment, and a mushroom cloud could be seen for miles."),
  beat("The government has declared three days of national mourning, starting today, and defence minister Bratislav Gasic says sabotage has not been ruled out.",
       "Sabotage [not ruled out]", badge("3 days of mourning", 0.5),
       S="Serbia has declared three days of mourning, and the defence minister isn't ruling out sabotage."),
  beat("Officials say the first blast hit a unit where explosives are dried, setting off a chain reaction. Fourteen Chinese workers are among those in hospital.",
       "A [chain reaction]", panel([["11", "Killed"], ["1700", "Sought treatment"]], "Prva Iskra plant, Baric")),
  beat("The blasts damaged hundreds of homes, and the whole town of Baric, home to about six thousand people, was evacuated. Forty-one children are being treated in hospitals in Belgrade.",
       "Whole town [evacuated]", stat("6000", "Residents evacuated", 0.5)),
  beat("It comes at a tense time. A student-backed movement won October's election, ousting Aleksandar Vucic, but has not yet formed a government. Acting President Aleksandar Cupic called the National Security Council together.",
       "Security Council [meets]", badge("No new government yet", 0.5)),
  beat("The European Union, the United States, Britain and Russia have all offered help.",
       "Offers of [help]", badge("EU, US, UK, Russia", 0.5)),
 ),
 story("Middle East · Yemen", "Saudi strike kills 55 in Saada", {"center": [43.5, 19.5], "span": 15}, SAADA,
  beat("In Yemen, the Houthi-run news agency says a Saudi air strike on a detention centre in the northern city of Saada killed at least fifty-five people.",
       "[55] killed in Saada",
       hl("YEM"), hl("SAU", 0.2), label("YEMEN", [47.5, 15.6]), label("SAUDI ARABIA", [45.0, 23.0], 1.1), ring(SAADA, 1.3), pin("Saada", "detention centre", SAADA, 1.6),
       S=True),
  beat("Saudi Arabia says it is looking into the report. It would be one of the deadliest attacks since the war in Yemen reignited this summer.",
       "Riyadh [looking into it]", stat("55", "Killed, Houthi media say", 0.5),
       S="Saudi Arabia says it's looking into it. It would be one of the deadliest attacks since the war reignited this summer."),
  beat("Reuters confirmed the location of the strike using satellite images. The Houthis seized the capital, Sanaa, in two thousand fourteen, and Saudi Arabia has fought them since the following year.",
       "Location [verified]", pin("Sanaa", "Houthi-held capital", SANAA, 0.4), badge("Satellite images", 0.8)),
  beat("The Houthis then claimed five operations against Saudi targets, including the port of Jeddah, and a pumping station on the East-West oil pipeline.",
       "Houthis target [Jeddah]", pin("Jeddah", "port targeted", JEDDAH, 0.4), arc(SANAA, JEDDAH, 0.8),
       S="The Houthis then claimed attacks on the port of Jeddah, and on a key Saudi oil pipeline."),
  beat("That pipeline carries crude oil across the desert to the Red Sea port of Yanbu, letting Saudi Arabia avoid the Strait of Hormuz.",
       "The [Hormuz] bypass", pin("Yanbu", "pipeline terminal", YANBU, 0.4), badge("East-West pipeline", 0.8)),
  beat("The fighting is a spillover of America's conflict with Iran, which backs the Houthis. There has been no Saudi comment on the Houthi claims.",
       "Spillover from [Iran] war", badge("No Saudi comment yet", 0.5)),
 ),
 story("Middle East · Saudi Arabia", "Saudi nuclear deal tied to Israel", {"center": [42.0, 27.0], "span": 22}, RIYADH,
  beat("Also on Saudi Arabia: a US official says a deal to share nuclear power technology with Riyadh will not be finalised until Saudi Arabia recognises Israel and joins the Abraham Accords.",
       "Nuclear deal [on hold]", hl("SAU"), hl("ISR", 0.3), pin("Riyadh", "nuclear talks", RIYADH, 0.9), pin("Jerusalem", "Israel", JERUSALEM, 1.2)),
  beat("A Saudi source denied that recognising Israel is a condition of the deal.",
       "Riyadh [denies] link", badge("Saudi denial", 0.5)),
  beat("The agreement had already survived a challenge in the US Congress.",
       "Survived [Congress]", badge("Congress challenge failed", 0.5)),
  short=False),
 story("Middle East · Gaza", "Strikes kill 10 in Gaza", {"center": [34.6, 31.4], "span": 2.6}, GAZA,
  beat("In Gaza, health officials say Israeli strikes killed ten people, including the basketball player Musa Khaled Musa.",
       "[10] killed", hl("PSE"), hl("ISR", 0.15), label("GAZA", [34.25, 31.45], 0.9, 24), stat("10", "Killed in strikes", 1.2)),
  beat("Doctors also delivered a baby boy by caesarean section, after his mother was killed.",
       "Baby [saved]", badge("Born after mother killed", 0.5)),
  short=False),
 story("Americas · United States", "G20 summit opens in Miami", {"center": [-30.0, 40.0], "span": 95}, DORAL,
  beat("World leaders are heading to Miami for the G20 summit, which Donald Trump is hosting at his own Doral golf resort on Monday and Tuesday.",
       "G20 at [Trump Doral]",
       hl("USA"), label("USA", [-98.0, 39.0]), pin("Miami", "G20 summit", DORAL, 1.0),
       photo("img/doral.jpg", "Archive · Trump National Doral", "Trump National Doral", "Miami, Florida", "G20 host"), S=True),
  beat("Trump says his call with Volodymyr Zelensky had a very good tone, telling him to get a deal done, in a war he says is killing twenty-five thousand people a month.",
       "'Get the deal [done]'", hl("UKR", 0.2), pin("Kyiv", "Zelensky", KYIV, 0.5), arc(DORAL, KYIV, 0.9),
       S="Trump says his call with Zelensky had a very good tone, and that he told him to get a peace deal done."),
  beat("Zelensky says he accepted Trump's proposal for holiday ceasefires, and that the largest prisoner exchange of the war is being prepared.",
       "Holiday [ceasefires]", badge("Biggest prisoner swap", 0.5),
       S="Zelensky accepted Trump's idea of holiday ceasefires, and says the biggest prisoner swap of the war is being prepared."),
  beat("But Ukraine was not invited to the summit, which has frustrated Zelensky. Vladimir Putin will join by video link, with Sergei Lavrov leading Russia's team. Trump said, Russia's a member of the G20, Zelensky's not.",
       "Ukraine [not invited]", hl("RUS", 0.2), pin("Moscow", "Putin joins by video", MOSCOW, 0.5),
       S="But Ukraine wasn't invited, and Vladimir Putin will only join by video."),
  beat("China's Xi Jinping and India's Narendra Modi will attend in person. Trump is expected to sign a trade deal with Vietnam, but no announcements are expected between the US and China.",
       "[Vietnam] trade deal", pin("Hanoi", "trade deal", HANOI, 0.5), badge("Xi and Modi attend", 0.8)),
  beat("The summit will focus on economic growth, energy security and new technology. British Prime Minister Andy Burnham is heading there hoping to make progress on artificial intelligence.",
       "Growth, energy and [AI]", badge("Three working sessions", 0.5)),
  beat("And Vice President JD Vance told business leaders in Florida that the era of globalism is over, warning companies to reward their workers better, or face a revolt.",
       "'Era of [globalism] is over'", badge("Vance warns CEOs", 0.5)),
 ),
 story("Europe · Ukraine", "Russian drone hits Zaporizhzhia bus", {"center": [33.0, 48.5], "span": 14}, ZAP,
  beat("In Ukraine, the death toll from a Russian drone strike on a city bus in Zaporizhzhia has risen to twenty-seven.",
       "[27] killed on a bus",
       hl("UKR"), hl("RUS", 0.2), label("UKRAINE", [31.5, 49.5]), ring(ZAP, 1.1), pin("Zaporizhzhia", "bus hit", ZAP, 1.4), S=True),
  beat("The bus was hit on Friday evening, just hours after another Russian drone struck a minibus in the city, killing six people.",
       "A [second] strike", stat("27", "Killed on the bus", 0.5),
       S="Hours earlier, another drone hit a minibus in the city, killing six."),
  beat("Zelensky says Russia also fired twenty-eight missiles and more than one hundred and fifty drones at twelve regions overnight, mainly targeting electricity, heating and water. The US Embassy in Kyiv suspended in-person services, citing the missile threat.",
       "[28] missiles, [150+] drones", panel([["28", "Missiles"], ["150", "Drones"]], "Across 12 regions"), pin("Kyiv", "US Embassy shut", KYIV, 0.9)),
  beat("Ukraine, for its part, kept up strikes on Russia's arms industry, in the Novgorod and Tula regions.",
       "Strikes on [Russia]", badge("Novgorod and Tula", 0.5)),
 ),
 story("Europe · Belgium", "Belgian PM resigns over budget", {"center": [4.5, 50.6], "span": 5}, BRUSSELS,
  beat("In Belgium, Prime Minister Bart De Wever has resigned, after his five-party coalition failed to agree on a budget.",
       "PM [resigns]",
       hl("BEL"), label("BELGIUM", [4.8, 50.2]), pin("Brussels", "government falls", BRUSSELS, 1.1),
       photo("img/dewever.jpg", "Archive · Belgian parliament", "Bart De Wever", "Brussels", "Resigned"), S=True),
  beat("He wanted about thirteen billion euros in cuts. The king accepted his resignation, and the government will now handle only day-to-day business.",
       "[€13bn] in cuts blocked", stat("13", "Billion euros in planned cuts", 0.5),
       S="The king accepted his resignation, and the government will now handle only day-to-day business."),
  beat("Belgium's debt is more than a hundred and thirteen percent of its economy. And the country holds the world record for the longest time without a government: five hundred and forty-one days.",
       "Record: [541] days", stat("541", "Days without a government, 2010 to 2011", 0.5)),
  beat("The main opponent of the cuts was Vooruit, a Flemish socialist party in the coalition. Belgium is also home to the headquarters of the European Union and NATO.",
       "Coalition [split]", badge("Vooruit said no", 0.5)),
 ),
 story("Europe · Spain", "Puigdemont returns from exile", {"center": [2.5, 45.5], "span": 14}, BARCELONA,
  beat("In Spain, Catalan separatist leader Carles Puigdemont has returned to Barcelona, after nine years in exile in Belgium.",
       "Back after [9 years]",
       hl("ESP"), label("SPAIN", [-3.7, 40.0]), pin("Barcelona", "Catalan parliament", BARCELONA, 1.0), arc(BRUSSELS, BARCELONA, 1.4),
       photo("img/puig.jpg", "Catalonia", "Carles Puigdemont", "Catalonia", "Home from exile"), S=True),
  beat("He came home after a Supreme Court amnesty decision, and thousands of supporters cheered him outside the Catalan parliament.",
       "[Thousands] cheer", badge("Amnesty decision", 0.5),
       S="Thousands of supporters cheered him outside the Catalan parliament."),
  beat("He fled Spain in two thousand seventeen, after a failed independence bid. He says he will unveil a new independence drive on the seventeenth of December, although polls put support for independence at about forty-three percent.",
       "Support at [43%]", stat("43", "Percent back independence", 0.5)),
  beat("He also made an emotional visit to his hometown of Amer, in the Catalan countryside.",
       "Home to [Amer]", badge("Hometown visit", 0.5)),
  beat("His return comes as the conservative People's Party and the far-right Vox negotiate to form Spain's next government, after winning November's election.",
       "A new [government] in Madrid", badge("PP and Vox in talks", 0.5)),
 ),
 story("Europe · France", "Lecornu survives no-confidence votes", {"center": [2.3, 47.0], "span": 10}, PARIS,
  beat("In France, Prime Minister Sebastien Lecornu survived two no-confidence votes over his budget, after the National Rally dropped its threat to bring down the government.",
       "Lecornu [survives]", hl("FRA"), label("FRANCE", [2.5, 46.5]), pin("Paris", "National Assembly", PARIS, 1.0)),
  short=False),
 story("USA · Wisconsin", "Gunman attacks Milwaukee mosque", {"center": [-88.0, 43.0], "span": 10}, MILWAUKEE,
  beat("In the US city of Milwaukee, a gunman opened fire outside a mosque during Friday prayers, killing a twenty-one-year-old volunteer security guard, David Alston.",
       "Mosque guard [killed]",
       hl("USA"), pin("Milwaukee", "Islamic Dawah Center", MILWAUKEE, 1.0),
       photo("img/milw.jpg", "Milwaukee, Wisconsin", "Islamic Dawah Center", "Milwaukee", "Targeted attack"),
       S="In Milwaukee, a gunman opened fire outside a mosque during Friday prayers, killing a twenty-one-year-old volunteer guard, David Alston."),
  beat("Police say it was a targeted attack on the Muslim community. The nineteen-year-old gunman wore body armour with a swastika on it, and was shot dead by a bystander.",
       "A [targeted] attack", badge("Gunman shot by bystander", 0.5),
       S="Police called it a targeted attack. The nineteen-year-old gunman was shot dead by a bystander."),
  beat("Mosque leaders say Alston's sacrifice saved lives. Hundreds of people gathered outside the mosque on Saturday, to support the Muslim community.",
       "'He [saved lives]'", badge("Hundreds show support", 0.5)),
  beat("Police say the gunman livestreamed the attack. On Saturday, a far-right activist, Jake Lang, was detained after confronting people gathered at the mosque.",
       "Activist [detained]", badge("Jake Lang detained", 0.5)),
 ),
 story("USA · Louisiana", "Republicans win Louisiana run-offs", {"center": [-91.5, 31.0], "span": 8}, BATONROUGE,
  beat("Also in the US, Republicans won both House run-off elections in Louisiana, settling the balance of power in the House of Representatives.",
       "Republicans [win] both seats", hl("USA"), pin("Louisiana", "run-off elections", BATONROUGE, 0.9)),
  beat("And the Senate voted to avoid a government shutdown.",
       "Shutdown [averted]", badge("Senate vote", 0.5)),
  beat("Gabe Firment won the fifth district, and Blake Miguez the sixth.",
       "[Firment] and [Miguez]", badge("Both seats Republican", 0.5)),
  short=False),
 story("USA · New York", "Rallies honour subway victim", {"center": [-74.0, 40.7], "span": 6}, NYC,
  beat("Rallies and vigils were held across America for Liang Jiecai, the Chinese chef who was beaten to death by youths in the New York subway.",
       "Rallies across [America]", hl("USA"), pin("New York", "vigils", NYC, 0.9)),
  beat("President Trump granted emergency visas so that his eleven-year-old son and his elderly mother could travel from China to attend.",
       "Emergency [visas]", hl("CHN", 0.3), badge("Family travels from China", 0.6)),
  short=False),
 story("USA · Washington", "Judge saves DC golf course", {"center": [-77.03, 38.88], "span": 2}, WASH,
  beat("In Washington, a federal judge blocked the Trump administration from closing East Potomac Park, putting a halt to the President's plans to turn its public golf course into a championship course.",
       "Golf plan [blocked]", hl("USA"), pin("East Potomac Park", "Washington DC", WASH, 0.9)),
  beat("Judge Ana Reyes ordered the park to stay open to the public. In October, park officials had cut down more than four hundred trees there over a holiday weekend.",
       "[400+] trees cut", stat("400", "Trees cut down in October", 0.5)),
  short=False),
 story("Americas · Canada", "Canada and India seal trade deal", {"center": [-15.0, 48.0], "span": 130}, OTTAWA,
  beat("Canada and India have concluded talks on a trade deal, after Narendra Modi met Mark Carney in Ottawa.",
       "Trade deal [done]",
       hl("CAN"), hl("IND"), label("INDIA", [79.0, 22.0], 1.0), pin("Ottawa", "Modi meets Carney", OTTAWA, 1.2), arc(NEWDELHI, OTTAWA, 1.5),
       S=True),
  beat("Under the deal, India will buy Canadian lentils and yellow peas without tariffs, up to a set amount. It helps Canada rely less on trade with the United States.",
       "Lentils and [peas]", badge("Tariff-free pulses", 0.5),
       S="India will buy Canadian lentils and peas tariff-free, helping Canada rely less on the US."),
  beat("The deal also includes pledges of new investment between the two countries.",
       "New [investment]", badge("Investment pledges", 0.5)),
  beat("Relations between the two countries collapsed only a few years ago, after a row over the killing of a Sikh activist in Canada.",
       "A [reset]", badge("Ties rebuilt", 0.5)),
  beat("Modi now heads to Miami for the G20 summit, where he is also expected to meet Donald Trump.",
       "Next stop: [Miami]", arc(OTTAWA, DORAL, 0.4), badge("On to the G20", 0.8)),
 ),
 story("Americas · Haiti", "Haitians flee by boat", {"center": [-72.6, 18.8], "span": 5}, CARREFOUR,
  beat("In Haiti, thousands of people have been evacuated by boat from Carrefour, near the capital, as an international force battles armed gangs.",
       "[Thousands] evacuated",
       hl("HTI"), label("HAITI", [-72.3, 19.2]), pin("Carrefour", "gang fighting", CARREFOUR, 1.0),
       photo("img/haiti.jpg", "Port-au-Prince", "Evacuated by boat", "Port-au-Prince", "Fleeing gangs"),
       S="In Haiti, thousands have been evacuated by boat from Carrefour, near the capital, as an international force battles gangs."),
  beat("Families, many with small children, were ferried to the main port in Port-au-Prince, as the Gang Suppression Force fights to retake the area.",
       "Ferried to [safety]", pin("Port-au-Prince", "main port", PAP, 0.4),
       S="Families with small children were ferried to the main port in Port-au-Prince."),
  beat("Reuters saw dozens of people, including children, packed onto a single vessel, while Haitian soldiers carried young children off the boats.",
       "Packed [boats]", badge("Soldiers help children ashore", 0.5)),
  beat("Gangs control most of the capital, and the violence has forced more than a million Haitians from their homes.",
       "[1 million+] displaced", stat("1", "Million+ Haitians displaced", 0.5)),
 ),
 story("Americas · Peru", "Peru moves to end mining scheme", {"focus": ["PER"], "zoom": 1.0}, LIMA,
  beat("In Peru, the Senate voted forty to thirteen to end a programme that lets informal miners keep working while they seek permits.",
       "Senate votes [40–13]", hl("PER"), label("PERU", [-75.0, -9.5]), pin("Lima", "Senate vote", LIMA, 1.0)),
  beat("It covers thirty-one thousand five hundred registered miners, and about half a million people work in informal mining. The bill now goes to President Keiko Fujimori.",
       "[500,000] informal miners", stat("500000", "People in informal mining", 0.5)),
  beat("Informal gold mining has spread across the Amazon, and is linked to pollution and organised crime.",
       "Linked to [crime]", badge("Gold rush", 0.5)),
  short=False),
 story("Europe · Italy", "Water cannon at Rome protest", {"center": [12.5, 42.0], "span": 9}, ROME,
  beat("In Italy, police used water cannon on protesters near Rome's Colosseum, after a march by tens of thousands against rising living costs.",
       "Water cannon in [Rome]",
       hl("ITA"), label("ITALY", [13.5, 42.8]), pin("Rome", "Colosseum", ROME, 1.0),
       photo("img/rome.jpg", "Rome", "Water cannon", "Near the Colosseum", "Cost of living"),
       S="In Italy, police used water cannon on protesters near Rome's Colosseum, at a march against rising living costs."),
  beat("Hooded youths threw flares at police lines. The march targeted Prime Minister Giorgia Meloni's government, over housing costs and wages.",
       "Anger at [living costs]", badge("Housing and wages", 0.5),
       S="Hooded youths threw flares at police lines."),
 ),
 story("Asia · Philippines", "Kanlaon volcano erupts", {"center": [123.5, 10.8], "span": 6}, KANLAON,
  beat("In the Philippines, the Kanlaon volcano on Negros Island erupted twice early this morning, sending ash about three kilometres into the sky.",
       "Ash [3 km] high", hl("PHL"), label("PHILIPPINES", [122.5, 12.5]), ring(KANLAON, 1.0), pin("Kanlaon", "two eruptions", KANLAON, 1.3)),
  beat("Separately, the coast guard rescued all three hundred and forty-five passengers from a ferry that ran aground on a reef off Leyte.",
       "[345] rescued", pin("Bato, Leyte", "ferry aground", BATO, 0.4), stat("345", "Passengers rescued", 0.8)),
  beat("Ash from Kanlaon fell on nearby towns, including La Carlota.",
       "[Ashfall]", badge("Ash on nearby towns", 0.5)),
  short=False),
 story("Middle East · Iran", "Khamenei rejects top cleric title", {"focus": ["IRN"], "zoom": 1.0}, TEHRAN,
  beat("In Iran, Supreme Leader Mojtaba Khamenei has rejected calls from clerics to act as a marja, one of the highest religious authorities in Shia Islam.",
       "Rejects [marja] title",
       hl("IRN"), label("IRAN", [54.0, 32.5]), pin("Tehran", "Supreme Leader", TEHRAN, 1.0)),
  beat("He took over after the death of his father, Ali Khamenei, and some critics have questioned his religious standing.",
       "Questions over [standing]", badge("Succeeded his father", 0.5)),
  beat("A marja is a senior cleric whose religious rulings are followed by millions of Shia Muslims.",
       "What is a [marja]?", badge("Top religious authority", 0.5)),
  short=False),
 story("Africa · Egypt", "IMF releases $2.3bn for Egypt", {"focus": ["EGY"], "zoom": 1.0}, CAIRO,
  beat("The International Monetary Fund has approved about two point three billion dollars for Egypt, after completing its final reviews of two loan programmes.",
       "[$2.3bn] for Egypt", hl("EGY"), label("EGYPT", [29.5, 26.5]), pin("Cairo", "IMF payout", CAIRO, 1.0), badge("$2.3 billion", 1.4)),
  beat("Egypt has leaned on IMF support as it struggles with heavy debt and a shortage of foreign currency.",
       "Heavy [debt]", badge("Foreign currency squeeze", 0.5)),
  short=False),
 story("Business · Pharma", "AstraZeneca nears $10bn deal", {"center": [-35.0, 47.0], "span": 70}, CAMBRIDGE,
  beat("In business, the Financial Times reports that AstraZeneca is close to a deal worth around ten billion dollars to buy Rhythm Pharmaceuticals, an American biotech that treats rare diseases.",
       "[$10bn] deal", hl("GBR"), hl("USA", 0.2), pin("Cambridge", "AstraZeneca", CAMBRIDGE, 0.9), pin("Boston", "Rhythm", BOSTON, 1.2), arc(CAMBRIDGE, BOSTON, 1.5)),
  beat("A deal could be announced as soon as next week.",
       "Deal [next week]?", badge("Could come next week", 0.5)),
  beat("It would value Rhythm at more than one hundred and twenty-four dollars a share, with more to come if targets are met.",
       "[$124+] a share", stat("124", "Dollars a share, at least", 0.5)),
  short=False),
 story("Sport · Football", "Netflix wins World Cup rights", {"focus": ["USA"], "zoom": 1.0}, LOSGATOS,
  beat("Netflix has reportedly won the US rights to the men's football World Cup in two thousand thirty and two thousand thirty-four.",
       "[Netflix] gets the World Cup",
       hl("USA"), pin("Netflix", "World Cup rights", LOSGATOS, 0.9), badge("2030 and 2034", 1.3), S=True),
  beat("The New York Post says the deal is worth more than three point seven five billion dollars. Netflix already has the next two women's World Cups. Critics worry fans without a subscription will miss out.",
       "[$3.75bn+] deal", badge("Reported $3.75bn+", 0.5),
       S="The deal is reported to be worth up to four billion dollars."),
  beat("It would take the World Cup away from traditional broadcast television in America, at a time when interest in football there is booming.",
       "Off [broadcast TV]", badge("Streaming takes over", 0.5)),
 ),
 story("Sport · College football", "Jeremiah Smith wins the Heisman", {"center": [-80.0, 40.0], "span": 12}, NYC,
  beat("In American college football, Ohio State wide receiver Jeremiah Smith has won the Heisman Trophy, the sport's top individual prize.",
       "[Heisman] for Smith", hl("USA"), pin("New York", "Heisman ceremony", NYC, 0.9)),
  beat("He caught twenty touchdown passes this season, the most in the country.",
       "[20] touchdowns", stat("20", "Touchdown catches", 0.5)),
  beat("He is Ohio State's first Heisman winner since two thousand six, and he also won the Biletnikoff and Maxwell awards on Friday.",
       "First since [2006]", badge("Three awards", 0.5)),
  short=False),
 story("Sport · Boxing", "Bivol keeps his titles", {"center": [60.6, 56.8], "span": 30}, YEKAT,
  beat("In boxing, Dmitry Bivol kept his light heavyweight world titles, beating Britain's Callum Smith on a unanimous decision in Yekaterinburg, Russia.",
       "Bivol [retains]", hl("RUS"), pin("Yekaterinburg", "title fight", YEKAT, 0.9), badge("WBA, IBF, WBO", 1.3)),
  beat("Bivol now has twenty-five wins and just one defeat as a professional.",
       "[25] wins, [1] loss", panel([["25", "Wins"], ["1", "Loss"]], "Dmitry Bivol")),
  short=False),
 story("Asia · Japan", "Fans mourn Punch the monkey", {"center": [139.0, 36.0], "span": 6}, ICHIKAWA,
  beat("And in Japan, fans are mourning Punch, a baby macaque who went viral clinging to a stuffed orangutan toy, after his mother abandoned him.",
       "Goodbye, [Punch]",
       hl("JPN"), pin("Ichikawa City Zoo", "near Tokyo", ICHIKAWA, 1.0),
       photo("img/punch2.jpg", "Ichikawa City Zoo", "Punch", "Ichikawa, Japan", "Viral monkey"), S=True),
  beat("Ichikawa City Zoo, near Tokyo, says Punch died on Friday, at just sixteen months old. Fans around the world have shared tributes online.",
       "Died at [16 months]", badge("Tributes pour in", 0.5), photo("img/punch.jpg", "Ichikawa City Zoo", "Punch", "Ichikawa, Japan", "16 months old"),
       S="The zoo says he died on Friday, at just sixteen months old."),
 ),
]

long_only = {
 "after:Puigdemont returns from exile": story("World in 24h", "Stay updated every day", {"center": [20.0, 20.0], "R": 300}, [20.0, 20.0],
  beat("On this channel, I upload the last 24 hours of world updates every day, so subscribe if you want to stay updated.",
       "New briefing [every day]", {"type": "subscribe", "delay": 0.3}), short=False),
}
for k, st in long_only.items():
    stories.insert([x["title"] for x in stories].index(k.split(":", 1)[1]) + 1, st)

INTRO = "Here's what happened in the world in the last 24 hours."
DATE = "Sunday, 13 December 2026"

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
        "Isack Hadjar = \"EE-sak ad-JAR\"")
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


PRON = ("Baric = \"BAR-eech\" · Prva Iskra = \"PUR-va EES-kra\" · Saada = \"SAH-dah\" · Houthi = \"HOO-thee\" · Jeddah = \"JED-dah\" · "
        "Doral = \"door-AL\" · Bart De Wever = \"bart duh VAY-ver\" · Carles Puigdemont = \"KAR-less pooj-duh-MON\" · "
        "Carrefour = \"kar-FOOR\" · Port-au-Prince = \"port-oh-PRINCE\" · Mojtaba = \"moj-TAH-bah\" · marja = \"MAR-jah\" · "
        "Ichikawa = \"ee-chee-KAH-wah\" · Zaporizhzhia = \"za-po-REEZH-zhya\"")
PRON_LONG = PRON + (" · Bratislav Gasic = \"BRA-tee-slav GAH-shitch\" · Vucic = \"VOO-chitch\" · Cupic = \"CHOO-pitch\" · Yanbu = \"YAN-boo\" · "
                    "Musa Khaled Musa = \"MOO-sa KHA-led MOO-sa\" · Lavrov = \"LAV-rof\" · Vox = \"VOKS\" · Keiko Fujimori = \"KAY-ko foo-jee-MOR-ee\" · "
                    "Heisman = \"HICE-man\" · Lecornu = \"luh-cor-NOO\" · Liang Jiecai = \"lyahng jyeh-TSY\" · Kanlaon = \"kan-LAH-on\" · Leyte = \"LAY-tay\" · Vooruit = \"VOH-ruyt\" · Amer = \"a-MAIR\" · La Carlota = \"la kar-LOH-ta\" · Biletnikoff = \"bi-LET-ni-koff\" · Yekaterinburg = \"yeh-KAT-er-in-burg\"")

base = {"date_label": DATE, "brand": "World in 24h", "tagline": "DAILY WORLD BRIEFING", "intro": {"say": INTRO}}
short = dict(base, voiceover="voiceover.mp3", stories=build(True), outro={"say": "Follow for your daily world briefing."})
long = dict(base, intro={"say": "Welcome to World in 24h. Here's what happened in the world in the last 24 hours, from deadly explosions in Serbia to a G20 summit in Miami."},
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
