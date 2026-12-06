"""6 Dec 2026: build the short (9:16) and long (16:9) specs + scripts from one story list.
A beat with S=... is also in the short video (S=True: same words; S="text": shorter words)."""
import json, os, re

D = "/home/user/Yuvraj-/news24/days/2026-12-06"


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


REKO = [62.07, 29.03]; ISB = [73.05, 33.69]; HORMUZ = [56.3, 26.4]; DOHA = [51.53, 25.29]; TEHRAN = [51.39, 35.69]
RIYADH = [46.68, 24.71]; SANAA = [44.21, 15.35]; ZAP = [35.14, 47.84]; KYIV = [30.52, 50.45]; LONDON = [-0.13, 51.5]
MOSCOW = [37.62, 55.75]; NYC = [-73.97, 40.75]; BEIRUT = [35.5, 33.89]; CARACAS = [-66.9, 10.5]; GUANARE = [-69.75, 9.04]
BANJUL = [-16.58, 13.45]; YAS = [54.6, 24.47]; HAVANA = [-82.37, 23.13]; KEYWEST = [-81.78, 24.56]; SFAX = [10.76, 34.74]
LAMPEDUSA = [12.6, 35.5]; SANTACLARA = [-121.95, 37.37]; WASH = [-77.04, 38.9]; TASHKENT = [69.24, 41.3]
CAYENNE = [-52.33, 4.93]; PARIS = [2.35, 48.86]; MANCH = [-2.24, 53.48]; HOOD = [-97.78, 31.13]; NINGDE = [119.53, 26.66]
NEWDELHI = [77.21, 28.61]

stories = [
 story("Asia · Pakistan", "Gold mine siege ends in bloodshed", {"focus": ["PAK"], "zoom": 1.0}, REKO,
  beat("In Pakistan, the siege at the giant Reko Diq gold and copper mine is over, and it ended in bloodshed.",
       "Reko Diq [siege] is over",
       hl("PAK"), label("PAKISTAN", [70.5, 30.6]), pin("Reko Diq", "copper-gold mine", REKO, 1.3), pin("Islamabad", "capital", ISB, 1.6), badge("Balochistan", 2.0, REKO, 90),
       S="In Pakistan, the siege at the Reko Diq gold and copper mine is over."),
  beat("Eight hostages were killed: one Australian, two South Africans and five Pakistanis.",
       "[8] hostages killed", stat("8", "Hostages killed", 0.5), S=True),
  beat("A soldier also died. Pakistan's army says all seven attackers were killed in the rescue operation.",
       "All [7] attackers killed",
       photo("img/rekodiq.jpg", "Archive · Reko Diq site", "Reko Diq mine", "Chagai, Balochistan", "Siege over"),
       S="Security forces say all seven attackers are dead."),
  beat("The militants stormed the site on Thursday, and took dozens of workers hostage. Around nine hundred and fifty people were rescued.",
       "About [950] rescued", stat("950", "People rescued", 0.5)),
  beat("The Balochistan Liberation Front said it carried out the attack. The mine is run by Canada's Barrick, and it is one of the biggest untapped copper and gold deposits in the world.",
       "Run by Canada's [Barrick]", badge("Claimed by the BLF", 0.6)),
  beat("Pakistan's prime minister sent condolences to Australia and South Africa.",
       "Condolences to [Australia] and [South Africa]", badge("PM's condolences", 0.5)),
  beat("Pakistan also hinted at outside support for the attackers. India rejected that as baseless propaganda.",
       "India: [baseless propaganda]", hl("IND", 0.15), label("INDIA", [78.5, 23.0], 0.5), pin("New Delhi", "rejects claim", NEWDELHI, 0.9),
       S="Pakistan hinted at outside support, and India called that baseless propaganda."),
 ),
 story("Middle East · Doha Forum", "UN chief offers Iran war exit", {"center": [53.0, 28.5], "span": 18}, DOHA,
  beat("At the Doha Forum in Qatar, UN Secretary-General António Guterres has offered a way out of the war between Iran and the United States.",
       "A way out of the [Iran war]",
       hl("IRN", 0.2), hl("QAT"), label("IRAN", [54.5, 32.5]), pin("Doha", "Doha Forum", DOHA, 1.2), ring(HORMUZ, 1.6),
       S="At the Doha Forum, UN chief António Guterres offered a way out of the Iran-US war."),
  beat("His idea: Iran reopens the Strait of Hormuz, and in return, the US accepts Iran's right to enrich uranium for peaceful use, under the nuclear treaty.",
       "Hormuz for [enrichment rights]",
       badge("Strait of Hormuz", 0.4, HORMUZ, 90), photo("img/guterres.jpg", "Today · Doha Forum", "António Guterres", "UN Secretary-General", "Peace offer"),
       S="Iran reopens the Strait of Hormuz, and in return, the US accepts Iran's right to enrich uranium for peaceful use."),
  beat("The US has been blockading Iran's oil exports, and the strait, a key route for the world's oil, is still shut.",
       "Strait still [shut]", badge("Oil route shut", 0.5)),
  beat("Iran's foreign minister Abbas Araghchi told the forum the war could spiral out of control at any moment.",
       "Could [spiral] at any moment", pin("Tehran", "Araghchi", TEHRAN, 0.4),
       S="Iran's foreign minister warned the war could spiral out of control at any moment."),
  beat("Gulf leaders at the forum voiced frustration that there is still no clear exit plan.",
       "No clear [exit plan]", badge("Gulf frustration", 0.5)),
 ),
 story("Middle East · Strait of Hormuz", "Downed F-16 pilot is safe", {"center": [56.4, 25.6], "span": 11}, HORMUZ,
  beat("There's an update on the US F-16 that went down near the Strait of Hormuz.",
       "Update on the [F-16]", hl("IRN", 0.12), hl("OMN"), label("OMAN", [57.3, 23.4], 1.1), ring(HORMUZ, 1.2)),
  beat("The US military says the pilot is in good condition. He ejected near Oman and was picked up by a drone boat.",
       "Pilot in [good condition]",
       photo("img/f16.jpg", "Archive · US Air Force F-16s", "F-16 Fighting Falcon", "Down near Hormuz", "Pilot safe")),
  beat("The cause of the crash is still under investigation.", "Cause [under investigation]", badge("Under investigation", 0.4)),
  short=False),
 story("Middle East · Saudi Arabia", "Houthis threaten Riyadh towers", {"center": [45.5, 20.0], "span": 16}, RIYADH,
  beat("Yemen's Houthis have threatened to strike two landmarks in the Saudi capital: the Al Faisaliah Tower, and the headquarters of Aramco.",
       "Targets in [Riyadh]",
       hl("YEM"), hl("SAU", 0.1), label("YEMEN", [46.0, 15.4]), pin("Riyadh", "Saudi capital", RIYADH, 1.0), pin("Sanaa", "Houthi-held", SANAA, 1.3), arc(SANAA, RIYADH, 1.7),
       S="Yemen's Houthis have threatened Riyadh's Al Faisaliah Tower and the headquarters of Aramco."),
  beat("They told workers to leave those buildings, and said Saudi airspace is no longer safe for airlines.",
       "Airspace [not safe], Houthis say",
       photo("img/riyadh.jpg", "Archive · Riyadh", "Al Faisaliah Tower", "Riyadh, Saudi Arabia", "Threatened"), S=True),
  beat("The threat follows Saudi-led strikes on Sanaa, after a truce between the two sides broke down.",
       "After strikes on [Sanaa]", badge("Truce broken", 0.5)),
 ),
 story("Europe · Ukraine", "Drones hit Christmas tree crowd", {"focus": ["UKR"], "zoom": 1.0}, ZAP,
  beat("In Ukraine, Russian drones hit people who had gathered around a newly lit Christmas tree in the city of Zaporizhzhia.",
       "Drones hit [Christmas tree] crowd",
       hl("UKR"), label("UKRAINE", [31.5, 49.2]), pin("Zaporizhzhia", "city centre", ZAP, 1.1), pin("Kyiv", "capital", KYIV, 1.4),
       S="In Ukraine, Russian drones hit people gathered around a new Christmas tree in Zaporizhzhia."),
  beat("Five people were wounded, including two small children.", "[2] children among wounded",
       stat("5", "Wounded", 0.4), S="Five people were wounded, including two small children. Zelensky called it vile and cynical."),
  beat("President Zelensky called it a vile, brutal and completely cynical attack on civilians.", "[Vile and cynical]: Zelensky",
       photo("img/zap.jpg", "Today · Zaporizhzhia", "Christmas tree strike", "Zaporizhzhia, Ukraine", "5 wounded")),
  beat("Russian missiles and drones also kept hitting other cities across the country.", "Strikes [across Ukraine]",
       badge("Overnight strikes", 0.5)),
 ),
 story("Europe · United Kingdom", "MI6: 600,000 Russian troops dead", {"center": [20.0, 52.0], "span": 40}, LONDON,
  beat("Britain's spy chief says more than six hundred thousand Russian troops have been killed in Ukraine since the full-scale invasion.",
       "[600,000+] Russian troops killed",
       hl("GBR"), hl("RUS", 0.15), pin("London", "MI6", LONDON, 0.9), pin("Moscow", "Kremlin", MOSCOW, 1.2), stat("600,000", "Russian troops killed", 1.2),
       S="Britain's MI6 chief says more than six hundred thousand Russian troops have been killed in Ukraine."),
  beat("Speaking in Doha, MI6 chief Blaise Metreweli warned of Russian sabotage, assassinations and cyber attacks across Europe.",
       "[Sabotage] across Europe",
       photo("img/mi6.jpg", "Today · Doha Forum", "Blaise Metreweli", "Chief of MI6", "Warning"),
       S="Blaise Metreweli also warned of Russian sabotage, assassinations and cyber attacks across Europe."),
  beat("She said Britain does not seek Russia's strategic defeat, and that conflict with Moscow is not inevitable.",
       "Conflict [not inevitable]", badge("No strategic defeat", 0.5)),
  beat("She also urged the world to act now on the dangers of AI in war.", "Act now on [AI] threat", badge("AI warning", 0.5)),
 ),
 story("World · United Nations", "No one to replace Guterres", {"center": [-73.97, 40.75], "span": 4}, NYC,
  beat("Guterres also says the UN Security Council is too divided to choose his successor.",
       "Council [too divided]",
       hl("USA", 0.12), pin("UN headquarters", "New York", NYC, 0.9), S=True),
  beat("His term ends on the thirty-first of December, and there is still no new Secretary-General.",
       "Term ends [31 December]",
       photo("img/unsc.jpg", "Archive · UN Security Council", "Security Council", "New York", "Deadlocked"), S=True),
  beat("He blamed the split between the big powers, especially the US and Russia, and called for Security Council reform.",
       "Call for [reform]", badge("US-Russia split", 0.5)),
  beat("He also said the next Secretary-General must stay independent of powerful countries.",
       "Next chief must be [independent]", badge("Independence", 0.5)),
 ),
 story("World in 24h", "Stay updated every day", {"center": [20.0, 20.0], "R": 300}, [20.0, 20.0],
  beat("On this channel, I upload the last 24 hours of world updates every day, so subscribe if you want to stay updated.",
       "New briefing [every day]", {"type": "subscribe", "delay": 0.3}),
  short=False),
 story("Middle East · Lebanon", "Hezbollah vows more protests", {"focus": ["LBN"], "zoom": 0.8}, BEIRUT,
  beat("In Lebanon, Hezbollah leader Naim Qassem has vowed more protests against the government.",
       "More [protests] vowed",
       hl("LBN"), label("LEBANON", [35.9, 34.1], 0.9), pin("Beirut", "capital", BEIRUT, 1.2), S=True),
  beat("It comes after the government sent a case about smuggled explosives linked to the group to the Judicial Council.",
       "Explosives case [referred]",
       photo("img/qassem.jpg", "Archive · Hezbollah", "Naim Qassem", "Hezbollah leader", "Protests"),
       S="It comes after the government referred an explosives smuggling case linked to the group to the Judicial Council."),
  beat("Qassem accused the government of trying to criminalise Hezbollah, after it banned the group's military activity.",
       "Military activity [banned]", badge("Ban on armed activity", 0.5)),
  beat("Security forces clashed with protesters earlier this week, and several people were hurt.", "Earlier [clashes]",
       badge("Clashes", 0.5)),
 ),
 story("Africa · Tunisia", "23 migrants die off Tunisia", {"center": [11.8, 35.0], "span": 9}, SFAX,
  beat("At least 23 migrants, including four children, have died after their boat sank off Tunisia's eastern coast.",
       "[23] dead, [4] children",
       hl("TUN"), label("TUNISIA", [9.4, 33.8]), pin("Sfax", "eastern coast", SFAX, 1.0), pin("Lampedusa", "Italy", LAMPEDUSA, 1.4), arc(SFAX, LAMPEDUSA, 1.8)),
  beat("Fifteen people were rescued. Most of those on board came from sub-Saharan Africa, trying to reach Europe.",
       "[15] rescued",
       photo("img/tunisia.jpg", "Archive · Sfax", "Migrant boats", "Tunisia", "23 dead"), stat("15", "Rescued", 0.9)),
  beat("The search for survivors went on into the night.", "Search [continues]", badge("Search continues", 0.4)),
  short=False),
 story("Asia · China", "Tunnel fire toll stays at 26", {"center": [118.6, 26.4], "span": 10}, NINGDE,
  beat("In China, the death toll from Friday's highway tunnel fire in Fujian stands at 26, one of the deadliest tunnel fires in years.",
       "[26] dead in tunnel fire",
       hl("CHN", 0.12), label("FUJIAN", [117.9, 26.0], 0.9, 24), pin("Ningde", "Jikeng tunnel", NINGDE, 1.3), stat("26", "Killed", 1.6)),
  beat("Police say the truck driver unhooked his burning trailer and drove away. He has been detained.",
       "Driver [detained]", photo("img/tunnel.jpg", "Archive · Jikeng tunnel", "Highway tunnel fire", "Ningde, Fujian", "Driver held")),
  short=False),
 story("Americas · Venezuela", "Stones hit Machado's convoy", {"focus": ["VEN"], "zoom": 1.0}, GUANARE,
  beat("In Venezuela, opposition leader María Corina Machado's convoy was attacked with stones and bottles.",
       "Convoy hit with [stones]",
       hl("VEN"), label("VENEZUELA", [-64.5, 7.0]), pin("Caracas", "capital", CARACAS, 1.0), pin("Portuguesa", "convoy attacked", GUANARE, 1.3), S=True),
  beat("No one was hurt, and the convoy carried on to its destination in Portuguesa state.",
       "[No one] hurt",
       photo("img/machado.jpg", "Today · Venezuela", "María Corina Machado", "Opposition leader", "Convoy attacked"), S=True),
  beat("It is the most serious threat to Machado since she returned to Venezuela in October. The government has not commented.",
       "Back since [October]", badge("No government comment", 0.5)),
 ),
 story("Americas · Cuba", "Leaflet plane angers Havana", {"center": [-81.6, 23.8], "span": 6}, HAVANA,
  beat("In Cuba, a small plane flown by a Canadian pilot dropped leaflets over Havana, calling for free elections and free speech.",
       "Leaflets over [Havana]",
       hl("CUB"), label("CUBA", [-79.0, 21.9]), pin("Havana", "capital", HAVANA, 1.0), pin("Key West", "Florida", KEYWEST, 1.3), arc(KEYWEST, HAVANA, 1.7)),
  beat("President Miguel Díaz-Canel called it a flagrant violation of Cuba's airspace. The US State Department says it was not involved.",
       "[Flagrant violation]: Díaz-Canel",
       photo("img/havana.jpg", "Archive · Small plane", "Leaflet flight", "Havana, Cuba", "Airspace row")),
  beat("Relations between Washington and Havana are already strained by a US fuel blockade.", "US [fuel blockade]", badge("Fuel blockade", 0.5)),
  short=False),
 story("Africa · Gambia", "Gambia awaits election result", {"focus": ["GMB"], "zoom": 0.9}, BANJUL,
  beat("In The Gambia, polls have closed in the presidential election, and turnout appeared high.",
       "Polls [closed]",
       hl("GMB"), label("GAMBIA", [-15.4, 13.9]), pin("Banjul", "capital", BANJUL, 1.2), S=True),
  beat("More than one point one million people were registered to vote, by dropping marbles into drums.",
       "[1.14 million] voters", stat("1.14M", "Registered voters", 0.5)),
  beat("President Adama Barrow is seeking a third term, against six challengers. His main rival is Ousainou Darboe.",
       "Barrow vs [Darboe]",
       photo("img/gambia.jpg", "This week · Gambia", "Presidential election", "Banjul, Gambia", "Results soon"),
       S="President Adama Barrow is seeking a third term against six challengers. Results are expected soon."),
  beat("A poll last month had Barrow on about 38 percent, and Darboe on 24. Voters say jobs and the cost of living are the big issues.",
       "Jobs and [prices]", panel([["37.9%", "Barrow"], ["24.2%", "Darboe"]], "Pre-election poll")),
  beat("Results are expected within days.", "Results [within days]", badge("Results soon", 0.4)),
 ),
 story("USA · Texas", "Fort Hood gunman faces firing squad", {"center": [-98.2, 31.2], "span": 9}, HOOD,
  beat("In the US, the Army was set to execute Fort Hood gunman Nidal Hasan by firing squad on Saturday.",
       "Execution set for [Saturday]",
       hl("USA", 0.12), label("TEXAS", [-100.0, 31.8], 0.8, 24), pin("Fort Hood", "army base", HOOD, 1.2)),
  beat("He killed 13 people and wounded more than 30 at the Texas base in 2009.", "[13] killed in 2009",
       stat("13", "People killed in 2009", 0.4)),
  beat("The Supreme Court refused a last-minute delay. It would be the US military's first execution in more than 60 years.",
       "First in [60+ years]", badge("Firing squad", 0.5, HOOD)),
  short=False),
 story("USA · Washington", "Waltz takes the podium", {"center": [-77.0, 38.9], "span": 5}, WASH,
  beat("President Trump's new press secretary is Mike Waltz, his ambassador to the United Nations.",
       "New [press secretary]",
       hl("USA", 0.12), pin("White House", "Washington, DC", WASH, 0.9),
       photo("img/waltz.jpg", "Official portrait", "Mike Waltz", "US ambassador to the UN", "Press secretary")),
  beat("Waltz lost his job as national security adviser last year, after a journalist was added to a Signal chat about strikes on the Houthis.",
       "The [Signal chat] row", badge("Signalgate", 0.6)),
  short=False),
 story("Business · USA", "Nvidia shares tumble", {"center": [-121.95, 37.37], "span": 6}, SANTACLARA,
  beat("On Wall Street, Nvidia shares fell almost 8 percent on Friday, to close at 138 dollars and 81 cents.",
       "Nvidia [down 7.8%]",
       hl("USA", 0.12), pin("Santa Clara", "Nvidia HQ", SANTACLARA, 0.9), stat("-7.8%", "Nvidia on Friday", 1.2)),
  beat("Investors were spooked by reports of a delay to a key company filing, and by a weak US jobs report.",
       "Filing [delay] fears", badge("Filing delay", 0.5)),
  beat("It also emerged that in an interview with lawmakers, chief executive Jensen Huang said I do not recall 138 times.",
       "'I do not recall' x [138]", stat("138", "Times: I do not recall", 0.5)),
  short=False),
 story("Asia · Uzbekistan", "World Bank seeks $100bn for poorest", {"center": [69.24, 41.3], "span": 30}, TASHKENT,
  beat("The World Bank says it wants to raise 100 billion dollars for the world's poorest countries, matching its record.",
       "[$100bn] goal",
       hl("UZB"), pin("Tashkent", "donor talks", TASHKENT, 0.9), stat("$100bn", "Funding goal", 1.2)),
  beat("The money funds IDA, which gives grants and cheap loans to 78 countries. Donors are meeting in Tashkent, but many face tight budgets.",
       "[78] poorest countries", badge("Donors squeezed", 0.5)),
  short=False),
 story("Americas · French Guiana", "Human zoo victims come home", {"center": [-53.0, 4.3], "span": 6}, CAYENNE,
  beat("In French Guiana, six Amerindians who died in a human zoo in Paris have been laid to rest, 134 years later.",
       "Home after [134 years]",
       label("FRENCH GUIANA", [-53.2, 3.9], 0.8, 22), pin("Cayenne", "ceremony", CAYENNE, 1.1), stat("134", "Years later", 1.5)),
  beat("Four men and two women were put on display in France in 1892. Shamans led a ceremony with music and traditional rituals.",
       "Shamans lead [ceremony]",
       photo("img/guiana.jpg", "This week · French Guiana", "Return of the remains", "Cayenne", "Laid to rest")),
  short=False),
 story("Sport · England", "United fans block team bus", {"center": [-2.24, 53.48], "span": 5}, MANCH,
  beat("In football, more than 100 Manchester United fans blocked the team bus at the club's training ground, in a protest against the owners.",
       "Fans [block the bus]",
       hl("GBR", 0.12), pin("Manchester", "Carrington", MANCH, 0.9),
       photo("img/manutd.jpg", "Today · Carrington", "Fans' protest", "Manchester", "Bus blocked")),
  beat("Manager Mauricio Pochettino went out to talk to them, and the match against Coventry kicked off late.",
       "[Late] kick-off", badge("Kick-off delayed", 0.5)),
  short=False),
 story("Sport · Abu Dhabi", "Hadjar takes first F1 pole", {"center": [54.6, 24.47], "span": 4}, YAS,
  beat("And in Formula One, Isack Hadjar has taken his first ever pole position, at the Abu Dhabi Grand Prix.",
       "First career [pole]",
       hl("ARE"), pin("Yas Marina", "Abu Dhabi GP", YAS, 0.9),
       photo("img/hadjar.jpg", "Today · Yas Marina", "Isack Hadjar", "Red Bull", "Pole position"), S=True),
  beat("The Red Bull driver beat Kimi Antonelli and George Russell. Max Verstappen is fourth on the grid.",
       "Antonelli [2nd], Russell [3rd]",
       panel([["P1", "Hadjar"], ["P2", "Antonelli"], ["P3", "Russell"]], "Abu Dhabi qualifying"),
       S="Kimi Antonelli starts second, and George Russell third."),
  beat("The final race of the season starts on Sunday.", "Race on [Sunday]", badge("Race day Sunday", 0.4)),
 ),
]

# ---------------------------------------------------------------- depth for the long video, extra short lines
def T(title): return next(x for x in stories if x["title"] == title)
def add(title, *beats, at=None):
    st = T(title)
    if at is None: st["beats"].extend(beats)
    else: st["beats"][at:at] = list(beats)

st = T("Gold mine siege ends in bloodshed")
st["beats"][2]["S"] = True; st["beats"][3]["S"] = "Earlier, around nine hundred and fifty workers had been rescued."
add("Gold mine siege ends in bloodshed",
    beat("Balochistan is Pakistan's largest and poorest province, and it is rich in gas, copper and gold. Separatists accuse the state and foreign companies of taking its wealth without helping local people.",
         "Rich land, [poor province]", badge("Separatist insurgency", 0.6)),
    beat("The United States also has big interests in the mine. The attack is a major blow to Pakistan's push to bring foreign money into its mining sector.",
         "Blow to [investment]", badge("Investors rattled", 0.5)), at=5)
add("UN chief offers Iran war exit",
    beat("He said any solution must respect international law and freedom of navigation.", "[International law] first", badge("Freedom of navigation", 0.5)),
    beat("The war is now in its tenth month, and a ceasefire earlier this year collapsed. Qatar has been trying to mediate.",
         "Tenth [month] of war", pin("Doha", "mediator", DOHA, 0.3)),
    beat("Guterres, who received the Doha Forum award, also spoke about Sudan. He admitted the UN can do little to stop that war, and said ten countries are involved in it.",
         "Sudan: [10 countries] involved", hl("SDN", 0.2), stat("10", "Countries in Sudan's war", 0.8)), at=3)
add("Houthis threaten Riyadh towers",
    beat("On Friday, the Houthis also fired a ballistic missile at a Saudi port on the Farasan Islands, in the Red Sea.",
         "Missile at [Farasan] port", pin("Farasan Islands", "port hit", [41.85, 16.70], 0.4)),
    beat("The Saudi-led coalition backs Yemen's government against the Houthis. Years of war have left Yemen in one of the world's worst humanitarian crises.",
         "Yemen's [humanitarian crisis]", badge("Humanitarian crisis", 0.5)))
add("Drones hit Christmas tree crowd",
    beat("On Friday, Russia fired 25 cruise missiles and more than 120 drones, and targeted the hydroelectric dam at Kaniv, on the Dnipro river.",
         "[Kaniv] dam targeted", pin("Kaniv", "hydroelectric dam", [31.47, 49.75], 0.4), photo("img/kyiv.jpg", "This week · Kyiv", "Missile damage", "Ukraine", "Strikes go on")),
    beat("Meanwhile, Ukraine, European countries and NATO are discussing how to start peace talks with Russia.",
         "Talk of [peace talks]", badge("Peace talks?", 0.5)))
add("MI6: 600,000 Russian troops dead",
    beat("She described a world of unpeace, and predicted the world will be even more contested by 2027.", "A world of [unpeace]",
         badge("World of unpeace", 0.5)))
add("No one to replace Guterres",
    beat("And he said he regretted the lack of progress at the COP31 climate talks, and urged faster action to limit global warming.",
         "COP31 [disappointment]", badge("Climate warning", 0.5)))
add("Hezbollah vows more protests",
    beat("He said Hezbollah will use civil action, like demonstrations, while trying to protect national unity.",
         "Civil action, [not arms]", badge("Street protests", 0.5)),
    beat("Hezbollah has been under pressure to give up its weapons since its war with Israel, and tension with the government keeps rising.",
         "Pressure to [disarm]", badge("Disarmament pressure", 0.5)))
add("23 migrants die off Tunisia",
    beat("Tunisia and Libya are the main departure points for migrants trying to reach Italy across the central Mediterranean, one of the deadliest migration routes in the world.",
         "Deadliest [route]", badge("Central Mediterranean", 0.5)))
T("23 migrants die off Tunisia")["short"] = True
T("23 migrants die off Tunisia")["beats"][0]["S"] = True
T("23 migrants die off Tunisia")["beats"][1]["S"] = "Fifteen people were rescued, and the search went on into the night."
add("Stones hit Machado's convoy",
    beat("Violence against opposition supporters has grown since the disputed presidential election in 2024.",
         "Since the [2024] vote", badge("Rising violence", 0.5)))
T("Stones hit Machado's convoy")["beats"][0]["say"] = "In Venezuela, opposition leader María Corina Machado's convoy was attacked with stones and bottles, during a trip in the west of the country."
add("Leaflet plane angers Havana",
    beat("It brings back memories of 1996, when Cuba shot down two small planes from an exile group that had also dropped leaflets over Havana.",
         "Echoes of [1996]", badge("1996 shootdown", 0.5)))
add("Gambia awaits election result",
    beat("Barrow first won in 2016, ending Yahya Jammeh's 22 years in power. He has promised to make The Gambia a middle-income country by 2031.",
         "In power since [2016]", badge("Middle-income by 2031", 0.6)),
    beat("Critics say reforms have stalled, and many young Gambians still risk dangerous journeys to Europe in search of work.",
         "Youth [jobs] crisis", badge("Migration", 0.5)), at=4)
add("Fort Hood gunman faces firing squad",
    beat("Hasan, a former Army psychiatrist, was sentenced to death in 2013. The execution was to be carried out at the site of the shooting.",
         "Sentenced in [2013]", badge("Death sentence 2013", 0.5)))
add("Waltz takes the podium",
    beat("Waltz is a former Green Beret and congressman from Florida. He takes over the White House briefing room.",
         "Former [Green Beret]", badge("Briefing room", 0.5)))
add("Nvidia shares tumble",
    beat("Lawmakers are widening an inquiry into Nvidia's chip dealings, and the shares fell a further three and a half percent after hours.",
         "Inquiry [widens]", badge("After-hours: -3.7%", 0.5)))
add("World Bank seeks $100bn for poorest",
    beat("The next round, known as IDA twenty-two, would cover 2028 to 2031.", "IDA22: [2028 to 2031]", badge("IDA22", 0.4)))
add("Human zoo victims come home",
    beat("Indigenous leaders said the return was about respect, and about recognising past wrongs. Another ceremony is planned in two years.",
         "Recognising [past wrongs]", badge("Ceremony in 2 years", 0.5)))
add("United fans block team bus",
    beat("Fans are angry about the club's owners and plans to leave Old Trafford, with the team struggling near the relegation zone.",
         "Near the [drop zone]", badge("Relegation fight", 0.5)))
add("Hadjar takes first F1 pole",
    beat("His lap time was one minute, 23.956 seconds. The McLarens of Oscar Piastri and Lando Norris start fifth and seventh.",
         "[1:23.956]", badge("McLarens 5th and 7th", 0.5)), at=2)
T("Hadjar takes first F1 pole")["beats"][1]["S"] = "Kimi Antonelli starts second, George Russell third, and Max Verstappen fourth."

# new stories
HB1 = [-96.95, 32.81]
stories.insert([x["title"] for x in stories].index("Nvidia shares tumble"), story("USA · Visas", "US audits H-1B visas", {"center": [-98.0, 38.0], "span": 40}, WASH,
  beat("In the US, the Labor Department's watchdog has launched a nationwide audit of H-1B work visas and employment-based green cards.",
       "Nationwide [H-1B] audit",
       hl("USA"), pin("Washington", "Labor Department", WASH, 0.9), badge("H-1B and PERM", 1.4), S="In the US, the Labor Department has launched a nationwide audit of H-1B work visas and job-based green cards."),
  beat("It will check for fraud, and whether American workers get a fair chance at jobs that are offered to foreign workers.",
       "Are Americans [sidelined]?", badge("American workers first", 0.5), S=True),
  beat("Inspector general Anthony D'Esposito called some visa filings, linked to a nearly empty office building in Texas, completely fraudulent.",
       "[Completely fraudulent]", pin("Irving", "Texas", HB1, 0.4)),
  beat("Indian workers receive most H-1B visas, so the audit is being watched closely in India.",
       "Watched closely in [India]", badge("Most visas go to Indians", 0.5)),
))
stories.insert([x["title"] for x in stories].index("Human zoo victims come home"), story("Europe · Switzerland", "Lagarde to lead Davos forum", {"center": [7.6, 48.3], "span": 9}, [6.18, 46.22],
  beat("European Central Bank chief Christine Lagarde will become chair of the World Economic Forum, the group behind Davos.",
       "Lagarde to chair the [WEF]",
       hl("CHE"), label("SWITZERLAND", [8.2, 46.6], 0.9, 22), pin("Frankfurt", "ECB", [8.68, 50.11], 1.2), arc([8.68, 50.11], [6.18, 46.22], 1.6)),
  beat("She leaves the ECB in February, and takes the new job at the end of March.", "Starts in [late March]",
       photo("img/lagarde.jpg", "Archive · European Parliament", "Christine Lagarde", "Next WEF chair", "New job")),
  short=False))

# --- round 2
T("Houthis threaten Riyadh towers")["beats"][2]["S"] = True
T("Drones hit Christmas tree crowd")["beats"][3]["S"] = True
T("Gambia awaits election result")["beats"][1]["S"] = True
add("Gold mine siege ends in bloodshed",
    beat("Officials say the attackers used a vehicle packed with explosives to force their way in.", "Explosives-laden [vehicle]",
         badge("Car bomb", 0.4)), at=4)
add("UN chief offers Iran war exit",
    beat("UN officials at the forum also criticised Israel's actions in Gaza, pointing to the humanitarian crisis there.",
         "Criticism over [Gaza]", hl("ISR", 0.2), badge("Gaza crisis", 0.6)))
add("Drones hit Christmas tree crowd",
    beat("Zaporizhzhia is close to the front line, and it is hit by Russian drones almost every day.", "Near the [front line]",
         badge("Front-line city", 0.5)), at=3)
add("MI6: 600,000 Russian troops dead",
    beat("She also said diplomacy is essential, including with Iran.", "Diplomacy [essential]", badge("Diplomacy", 0.4)))
add("Leaflet plane angers Havana",
    beat("The leaflets fell near the Capitolio building, in the heart of the capital.", "Near the [Capitolio]", badge("Central Havana", 0.4)), at=1)
add("Gambia awaits election result",
    beat("Each voter drops a marble into a drum painted with a candidate's colours and photo, and a bell rings to show the vote has been cast.",
         "One marble, [one vote]", badge("Marble voting", 0.5)), at=2)
add("Tunnel fire toll stays at 26",
    beat("The fire broke out late on Friday night, on the Shenyang to Haikou expressway, near the city of Ningde.", "Late [Friday] night",
         badge("Jikeng tunnel", 0.4, NINGDE)), at=1)
add("Fort Hood gunman faces firing squad",
    beat("It would also be the first execution by a military firing squad since 1945.", "First firing squad since [1945]", badge("Since 1945", 0.4)))
add("Nvidia shares tumble",
    beat("Nvidia is one of the world's most valuable companies, so its fall dragged other big tech stocks down with it.",
         "Tech stocks [slide]", badge("Tech sell-off", 0.5)), at=2)
add("United fans block team bus",
    beat("They demanded accountability from the club's bosses, after a string of departures at the top.", "Demanding [accountability]",
         badge("Protest", 0.4)), at=1)
add("Hadjar takes first F1 pole",
    beat("It caps his first season at Red Bull.", "First season at [Red Bull]", badge("Maiden pole", 0.4)), at=2)

# ================================================================ short refresh, 6 Dec midday
GAZA=[34.45,31.5]; KL=[101.69,3.14]; SIO=[93.0,-33.5]; SYDNEY=[151.21,-33.87]
for s in stories:
    if s["title"] in ("No one to replace Guterres","23 migrants die off Tunisia","US audits H-1B visas","Stones hit Machado's convoy"): s["short"]=False
def setS(title, i, **kw): T(title)["beats"][i]["S"]=kw
def onlyS(title, keep):
    for i,b in enumerate(T(title)["beats"]):
        if i not in keep: b.pop("S",None)
st=T("Gold mine siege ends in bloodshed")
onlyS(st["title"],[])
setS(st["title"],0,say="In Pakistan, the siege at the Reko Diq gold and copper mine has ended in bloodshed.")
setS(st["title"],1,say="Eight hostages were killed: one Australian, two South Africans and five Pakistanis.")
i=[b["sub"] for b in st["beats"]].index("Explosives-laden [vehicle]")
setS(st["title"],i,say="Officials say the attackers used a huge car bomb to force their way in. All seven were killed.",
     show=[{"type":"badge","text":"Huge car bomb","delay":0.4},photo("img/rekodiq.jpg","Archive · Reko Diq site","Reko Diq mine","Chagai, Balochistan","Siege over")])
st["beats"].insert(i+1, beat("x","Barrick [suspends] operations",badge("Operations suspended",0.5),stat("0","",9),
    S={"say":"Now Canada's Barrick has suspended work at the mine, a major blow to Pakistan's hopes for foreign investment.",
       "show":[badge("Barrick suspends work",0.5)]}))
stories.insert(1, story("Middle East · Gaza","Hamas military chief killed",{"center":[34.9,31.6],"span":3.2},GAZA,
  beat("x","Hamas armed-wing chief [killed]",hl("PSE"),hl("ISR",0.15),label("GAZA",[34.2,31.35],0.9,24),pin("Gaza","overnight strike",GAZA,1.2),
    S={"say":"In Gaza, Israel says it has killed Nafez Sbeih, the head of Hamas's armed wing, in an overnight strike."}),
  beat("x","[1,700+] killed since ceasefire",photo("img/gaza.jpg","Archive · Gaza","Israeli strike","Gaza Strip","Despite ceasefire"),stat("1700","Killed since the ceasefire",1.0),
    S={"say":"Hamas has not confirmed his death. More than seventeen hundred Palestinians have been killed in Israeli strikes since the ceasefire in October last year."}),
  short=False))
stories[1]["short"]=True
st=T("Hezbollah vows more protests")
onlyS(st["title"],[0,1])
setS(st["title"],0,say="In Lebanon, President Joseph Aoun has called for calm, after days of protests by Hezbollah supporters.",sub="Aoun calls for [calm]")
setS(st["title"],1,say="At least 80 soldiers and security personnel have been hurt. The protests began after an explosives case linked to the group went to the Judicial Council.",
     sub="[80] security personnel hurt",show=[stat("80","Soldiers and police hurt",0.4)])
add("Drones hit Christmas tree crowd", beat("x","CIA: no end [this winter]",hl("RUS",0.12),pin("Moscow","Kremlin",MOSCOW,0.4),
    S={"say":"And the CIA director says Russia is unlikely to end the war this winter."}))
st=T("Fort Hood gunman faces firing squad"); st["title"]="Fort Hood gunman executed"; st["short"]=True
st["beats"][0]["S"]={"say":"In the US, Fort Hood gunman Nidal Hasan has been executed by firing squad, at the Texas base where he killed 13 people in 2009.","sub":"Executed by [firing squad]",
    "show":[hl("USA",0.12),label("TEXAS",[-100.0,31.8],0.8,24),pin("Fort Hood","army base",HOOD,1.2),photo("img/hood.jpg","Archive · Fort Hood","Fort Hood gate","Texas","Executed")]}
st["beats"][1]["S"]={"say":"It is the US military's first execution in 65 years. Survivors and victims' families watched.","sub":"First in [65 years]","show":[stat("65","Years since the last one",0.4)]}
idx=[x["title"] for x in stories].index("Gambia awaits election result")
stories.insert(idx, story("Asia · Indian Ocean","MH370 search resumes",{"center":[98.0,-14.0],"span":46},SIO,
  beat("x","MH370 search [resumes]",hl("MYS"),pin("Kuala Lumpur","departed 2014",KL,0.9),ring(SIO,1.5),badge("Search zone",1.8,SIO,90),
    S={"say":"The search for Malaysia Airlines flight MH370 has resumed in the southern Indian Ocean, more than twelve years after it vanished, families say."}),
  beat("x","[239] people on board",photo("img/mh370.jpg","Archive · Ocean Infinity","Search vessel","Southern Indian Ocean","Search resumes"),stat("239","People on board",1.0),
    S={"say":"The plane disappeared with 239 people on board. Ocean Infinity will only be paid seventy million dollars if it finds the wreckage."})))
stories.insert(idx+1, story("Asia-Pacific · Australia","Teen ban: 1.5M accounts gone",{"focus":["AUS"],"zoom":0.9},SYDNEY,
  beat("x","[1.5 million] teen accounts removed",hl("AUS"),label("AUSTRALIA",[134.0,-25.0]),pin("Sydney","",SYDNEY,1.2),stat("1.5M","Teen accounts removed",1.6),
    S={"say":"In Australia, Meta says it has removed more than one point five million teen accounts in the first year of the country's social media ban for under-16s."}),
  beat("x","Teens [still online]",photo("img/teenban.jpg","Archive · Australia","Account locked","Under-16 ban","One year on"),
    S={"say":"But many teenagers are still online, and other countries are watching closely."})))
st=T("Gambia awaits election result"); st["title"]="Barrow takes early lead"; onlyS(st["title"],[])
st["beats"][0]["S"]={"say":"In The Gambia, President Adama Barrow has taken a big early lead, as he seeks a third term.","sub":"Barrow [leads]"}
st["beats"][1]["S"]={"say":"With 21 of 53 constituencies declared, he has about one hundred and eleven thousand votes, to fifty six thousand for Ousainou Darboe.","sub":"[21 of 53] declared",
    "show":[panel([["110,759","Barrow"],["55,547","Darboe"]],"21 of 53 constituencies")]}
st=T("Hadjar takes first F1 pole"); st["title"]="Hadjar starts from pole"
st["beats"][0]["S"]={"say":"And in Formula One, Isack Hadjar starts from his first ever pole position, at the Abu Dhabi Grand Prix today.","sub":"Pole for [Hadjar]"}

def dropS(title, say_start):
    for b in T(title)["beats"]:
        v=b.get("S"); txt=v if isinstance(v,str) else (v.get("say") if isinstance(v,dict) else b["say"]) if v else None
        if txt and txt.startswith(say_start): b.pop("S")
dropS("UN chief offers Iran war exit","Iran's foreign minister")
dropS("Houthis threaten Riyadh towers","The threat follows")
dropS("Drones hit Christmas tree crowd","Russian missiles and drones also")
T("Hamas military chief killed")["beats"][1]["S"]["say"]="Hamas has not confirmed it. More than seventeen hundred Palestinians have died in Israeli strikes since the October 2025 ceasefire."
T("MH370 search resumes")["beats"][1]["S"]["say"]="The plane vanished with 239 people on board."

for b in T("Gold mine siege ends in bloodshed")["beats"]:
    if b["sub"]=="Explosives-laden [vehicle]": b["S"]["sub"]="Huge [car bomb]"
T("Hezbollah vows more protests")["title"]="Aoun calls for calm"

INTRO = "Here's what happened in the world in the last 24 hours."
DATE = "Sunday, 6 December 2026"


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
        if short and st["title"] == "Gold mine siege ends in bloodshed" and False:
            st["title"] = "Gold mine siege ends"
        st["beats"] = beats
        out.append(st)
    return out


def words(spec):
    n = len(spec["intro"]["say"].split()) + len(spec["outro"]["say"].split())
    return n + sum(len(b["say"].split()) for s in spec["stories"] for b in s["beats"])


PRON = ("Reko Diq = \"RAY-ko DEEK\" · Balochistan = \"ba-LOCH-i-stahn\" · Barrick = \"BA-rick\" · António Guterres = \"an-TOH-nee-oo goo-TEH-resh\" · "
        "Araghchi = \"a-RAHG-chee\" · Houthis = \"HOO-theez\" · Al Faisaliah = \"al fai-sa-LEE-ah\" · Aramco = \"a-RAM-co\" · "
        "Zaporizhzhia = \"za-po-REEZH-zhya\" · Metreweli = \"met-reh-WEH-lee\" · Naim Qassem = \"na-EEM KAH-sem\" · "
        "María Corina Machado = \"ma-REE-a ko-REE-na ma-CHAH-do\" · Portuguesa = \"por-too-GAY-sa\" · Adama Barrow = \"a-DAH-ma BAR-oh\" · "
        "Ousainou Darboe = \"oo-SY-noo DAR-boh\" · Isack Hadjar = \"EE-sak ad-JAR\" · Antonelli = \"an-toh-NEL-lee\"")
PRON_LONG = PRON + (" · Díaz-Canel = \"DEE-as ka-NEL\" · Sfax = \"SFAX\" · Nidal Hasan = \"nee-DAHL HAH-san\" · Tashkent = \"tash-KENT\" · "
                    "Pochettino = \"po-che-TEE-no\" · Fujian = \"foo-JYEN\" · Ningde = \"ning-DUH\"")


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


base = {"date_label": DATE, "brand": "World in 24h", "tagline": "DAILY WORLD BRIEFING", "intro": {"say": INTRO}}
short = dict(base, voiceover="voiceover.mp3", stories=build(True), outro={"say": "Follow for your daily world briefing."})
long = dict(base, intro={"say": "Welcome to World in 24h. Here's what happened in the world in the last 24 hours, from a deadly siege in Pakistan to a new idea for ending the Iran war."}, voiceover="voiceover-long.mp3", cta="SUBSCRIBE", stories=build(False),
            outro={"say": "That's the world in the last 24 hours. Subscribe for your daily world briefing."})
json.dump(short, open(f"{D}/spec.json", "w"), indent=2, ensure_ascii=False)
ws, wl = words(short), words(long)
write_script(short, f"{D}/SCRIPT.md", f"{D}/script.txt", "Script A: Shorts / Reels voiceover",
             "Read it top to bottom in one take (target 2:50–2:55; it must stay under 3:00). Pause briefly between lines. "
             "Fluffed a line? Pause and read the whole line again: the last clean take is used automatically. "
             "This one recording makes both the Reels (Follow) and the YouTube Shorts (Subscribe) videos.", PRON)
print("short", len(short["stories"]), "stories", ws, "words ~", round(ws / 2.8 + 1.6), "s")

