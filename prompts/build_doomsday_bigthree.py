"""Doomsday loopholes as 2x2 grids in the 'What the Big Three Agreed' style (prompts/bigthree/scenes.py). No CTA."""
import re, pathlib
STYLE=re.sub(r'"\s*\n\s*"',"",re.search(r'STYLE = \("(.*?)"\)\n',open("prompts/bigthree/scenes.py").read(),re.S)[1])
GRID="GRID: Exactly four equal square panels in a 2x2 layout, two on top and two below, separated only by one thin straight plain white vertical line and one thin straight plain white horizontal line crossing at the exact centre. No outer border. Each panel is a complete, independent scene painted fully to its edges and corners, and nothing crosses the lines. All four panels share the same art style and line thickness, and each character looks the same in every panel."
P=["Top-left","Top-right","Bottom-left","Bottom-right"]
C={"THE MASKED KING":"tall man in full grey metal armour and a grey metal face mask, long dark green hooded cloak","THE SHIELD HERO":"tall athletic man with short neat blond hair, plain dark blue combat suit, plain round steel shield","THE INVENTOR":"man with short dark hair and a neat dark goatee, dark red jacket","THE MAGNET LORD":"older man with a dark red metal helmet, white hair showing at the sides, long purple cape","THE CLAW HERO":"stocky man with two pointed tufts of black hair, thick sideburns, yellow and blue suit, three long metal claws on each hand","THE RED FIGHTER":"slim man in a full red suit and full red mask with two black eye patches","THE STAR GIRL":"teenage girl with long dark wavy hair, denim jacket with a small star on the back","THE TINY HERO":"man in a rounded silver helmet and a red and black suit","THE THUNDER GOD":"muscular man with long blond hair and short beard, dark armour, red cape, short square hammer","THE TRICKSTER":"slim pale man with black shoulder-length hair, green cloak, curved golden horned helmet","THE GIANT":"gigantic man in purple armour and a tall square horned purple helmet","THE GUY":"young man with big curly black hair, teal-grey button-up shirt with rolled sleeves, black jeans"}
T='''So, guys, Doom ended the multiverse,|HOOK, DRAMATIC: THE MASKED KING stands on a cliff with one armoured fist raised, several planet Earths above him cracking apart at once in a dark green stormy sky, burning pieces raining down behind him.
and the writers of Doomsday ended its logic,|Four tired film writers in a messy office at night, throwing script pages into the air, a big board of story notes and red string collapsing off the wall behind them.
because after watching the movie,|A crowd pours out of a big cinema at night under a plain lit marquee, some with open mouths, some scratching their heads, spilled popcorn on the wet pavement.
fans are grabbing every single scene and asking,|THE GUY in a dark bedroom full of superhero toys, pausing a film on a big monitor and leaning in with a magnifying glass, long strips of film hanging all around him.
"Bro, how did you even do that?"|THE GUY jumping up from a cinema seat with both hands on his head in disbelief, popcorn flying everywhere, two friends beside him staring at the lit screen.
Where the very first question comes up:~1|A hand turning the page of a thick notebook on a wooden desk, a big hand-drawn number "1" circled in red marker, a coffee cup and film tickets beside it.
after living in the Fantastic Four universe for 12 years,~12 years|THE SHIELD HERO in a 1960s retro-future city street with flying cars and round towers, looking at a wall calendar in a shop window that reads "12 years".
why couldn't Steve Rogers recognize|Close-up of THE SHIELD HERO squinting in confusion at a framed portrait covered by a dark cloth in an old gallery, one hand rubbing his chin.
the face of Victor Von Doom|THE MASKED KING on a stone throne in a dark castle hall, slowly lifting the metal mask away from his face, the face still hidden in deep shadow, green torches burning beside him.
—who is a Nobel Prize winner|A scientist in a dark green suit, seen from behind, receiving a large gold medal on a grand stage with red curtains, an elegant audience clapping in balcony seats.
in a very old setting—|A busy 1960s American street with rounded cars, a chrome diner, men in hats and women in full skirts, old television sets glowing in a shop window.
that he looks just like Tony Stark?|THE INVENTOR looks into a tall ornate mirror in a dark hall, and his reflection has exactly the same face and goatee but wears grey armour and a dark green hooded cloak.
I mean, back then scientists and all|A group of proud 1960s scientists in white lab coats standing with folded arms in front of a huge silver rocket on a launch pad, reporters taking photos.
were promoted quite a lot,|A scientist in a white coat waving from an open-top car in a big city parade, confetti falling between tall buildings, cheering crowds on both sides of the street.
especially in a world like the Fantastic Four.|A team of four heroes in matching light blue suits on a skyscraper roof: one man with a very long stretched arm, one half-transparent woman, one man on fire, one big man made of orange rocks.
Did he never read TV or a newspaper?|THE SHIELD HERO walking past a newsstand full of papers with pictures of a man with a goatee and a shop window of old TVs showing the same face, looking the other way and whistling.
And even after that, Steve never found out.|THE SHIELD HERO calmly drinking coffee at a diner counter, while THE INVENTOR in a dark green cloak sits on the very next stool, a waitress staring at them both in shock.
After that, the second loophole comes up:~2|THE GUY at a crime-investigation wall of photos and red string in a dim office, pinning up a card with a big number "2", a desk lamp lighting his face.
how does Doom's infamous black smoke solve things?|Close-up of THE MASKED KING opening one armoured hand, thick black smoke swirling up from the palm and filling a dark throne room, his eyes narrow behind the mask.
In the movie, it takes out several heroes in seconds|A huge wave of black smoke bursts through a ruined city street, throwing three costumed heroes backward off their feet, a round shield spinning through the air.
and gets them captured,|Four costumed heroes trapped inside tall cages made of black smoke in a dungeon, gripping the smoky bars with worried faces, green light coming through a small window.
and on that, fans are asking:|A packed fan convention hall, a crowd of people in home-made hero costumes all raising their hands with questions, THE GUY in front holding a microphone.
if the job could be done with this smoke alone,|THE MASKED KING relaxing on his stone throne with his feet up and a goblet in hand, while a ribbon of black smoke ties up a whole group of heroes by itself.
why was Doom throwing punches for the entire movie?|THE MASKED KING and THE SHIELD HERO in a fierce fist fight on a broken rooftop in the rain, an armoured fist hitting the round steel shield, sparks flying.
Meaning, someone who has a cheat code,|A gamer in a dark green hoodie in a neon-lit room, secretly reading a small folded note under his desk with a sly grin, a big game screen in front of him.
who has hacking-like abilities,|THE MASKED KING in a dark control room, moving floating green holographic squares with his fingers and lifting a small model city off the table without touching it.
why is he fighting the boss fight manually?|THE MASKED KING sitting on a sofa in a messy living room, furiously mashing a game controller, sweat on his mask, a giant monster on the TV screen, an unused red button beside him.
After that, the third loophole comes up:~3|A cinema screen in a dark hall showing an old film countdown circle with a big number "3", the silhouettes of the audience in front, dust floating in the projector beam.
the world is ending, two Earths are colliding,|Two giant planet Earths crash into each other in space, continents cracking, orange fire and rock exploding along the line where they touch.
and not a single common person is visible on screen.|A completely empty big city avenue with abandoned taxis and a rolling paper cup, no people at all, a second giant Earth filling the red sky above the skyscrapers.
Nobody is seen running away, nor hiding.|An empty underground shelter with neat rows of unused beds, water bottles and lamps, the heavy steel door wide open, no people at all, red light coming in from outside.
I mean, in a desolate universe it makes sense,|A ruined dead world of grey desert and broken skyscrapers under a dusty orange sky, no life anywhere, THE GUY alone in the middle nodding and shrugging.
but everywhere?|THE GUY in a security room pointing in shock at a wall of monitors, each showing a different empty place: a stadium, a beach, a market, a train station.
Whereas in the first Avengers,|Six heroes standing back to back in a circle in a wrecked city street: a shield fighter, an archer, a red-haired spy, a man in red and gold armour, a caped man with a hammer, a huge green man.
half the final fight goes into saving people,|THE SHIELD HERO holding up a falling concrete beam on his shoulders while families climb out of a city bus and run to safety, smoke and dust in the street.
and incursions are a huge event|A professor in a lecture hall pointing at a big blackboard with a chalk drawing of two planets smashing together, students in the rows gasping.
where common humans themselves will be affected|A frightened family of four on the porch of a small suburban house at dusk, holding each other and looking up at a giant second Earth in the sky.
—those very people would be in chaos.|A panicked crowd running through a city street with suitcases, pets and children, cars jammed behind them, a giant Earth looming low over the buildings.
Then the fourth loophole comes up:~4|THE GUY at a big classroom blackboard writing a huge number "4" in chalk, four crumpled movie tickets and a long list of notes on the desk beside him.
an entire planet is blowing up,|A whole planet explodes in space in a gigantic orange and white blast, huge pieces of rock flying toward the viewer, a small moon thrown aside.
and Magneto survives right in the middle of it.|THE MAGNET LORD floating calmly with crossed arms in the exact centre of a giant exploding planet, fire and rocks all around him, not a single scratch on him.
And if he's powerful enough|THE MAGNET LORD standing on a harbour with one hand raised, lifting a huge cargo ship, a steel bridge and dozens of cars high into the stormy air.
to survive a whole planet's explosion|Close-up of THE MAGNET LORD inside a thick ball of bent steel plates in space, calmly looking out through a gap at a wall of fire.
and, bro, destroy an entire planet,|THE MAGNET LORD pulling his hands apart in space, and the planet in front of him splits into two halves with a burning core in between.
why did he send the other fellow mutants|THE MAGNET LORD in a dark war room pointing at a glowing battle map on the table, THE CLAW HERO and THE RED FIGHTER standing opposite with worried looks.
—Wolverine and Deadpool—|THE CLAW HERO and THE RED FIGHTER standing back to back in a dramatic hero pose on a destroyed street at sunset, claws out, two swords drawn.
to die?|A pair of metal claws and a torn red mask lying on dusty ground in front of two simple blank gravestones, rain falling, dark clouds behind.
I mean, up to that time|An old photo album open on a wooden desk showing a big happy group picture of thirty costumed students in front of a mansion, most of the faces faded away to grey.
there were already fewer mutants left,|A grand school dining hall with a very long table set for fifty, only three costumed people sitting at it among empty chairs, dusty light through tall windows.
so why did he send two more to die?|THE CLAW HERO and THE RED FIGHTER walking away into a wall of fire and smoke, THE MAGNET LORD watching from a high balcony behind them with folded arms.
Then amid all this,|THE GUY buried up to his chest in a mountain of comics, film reels and notes in his bedroom, one hand raised with a finger pointing up.
where is the multiversal traveler America Chavez?|THE GUY as a detective with a torch in a dark alley, shining light on a large blank poster with only a star-shaped hole in it.
In Multiverse of Madness|A wizard with a long red cloak and a grey-streaked beard falling through a tunnel of broken mirrors, each mirror showing a different strange city.
she was pretty important for the multiverse.|THE STAR GIRL punching the air on a rooftop at night and opening a huge star-shaped portal of white light, a colourful other world visible through it.
Then after that, how did Ant-Man talk to his daughter|THE TINY HERO, only as tall as a coffee cup, standing on a kitchen table and talking up to his teenage daughter, who leans down with a surprised smile.
—did he go to the quantum realm|THE TINY HERO falling through a strange glowing microscopic world of giant purple bubbles, floating crystals and swirling lights.
or somewhere else?|THE TINY HERO riding a flying ant over a crowded city at sunset, holding an upside-down map and shrugging with one hand.
Where was Doom during the Galactus event?|THE GIANT towering over New York skyscrapers with clouds around his shoulders, tiny people below, and a small empty stone throne standing alone on a rooftop in front.
And after that, the biggest thing:~5|A giant glowing number "5" on a huge stadium screen, a stunned crowd below pointing at it, THE GUY in front turning to the viewer with wide eyes.
Thor is getting visions of his brother,|THE THUNDER GOD sitting up in bed at night, sweating, a ghostly green image of THE TRICKSTER floating in the dark above him.
so why isn't he going to investigate them?|THE THUNDER GOD lying on a sofa eating chips in front of a TV, while a ghostly green hand behind him points urgently at the open door.
Because remember, in Avengers 1 when he gets visions,|THE THUNDER GOD in the middle of a battlefield suddenly gripping his head with both hands, eyes shut tight, lightning flashing around him, robots frozen mid-attack.
he leaves right in the middle of the battle|THE THUNDER GOD flying up into a stormy sky with his hammer stretched forward, THE SHIELD HERO on the smoking battlefield below shouting after him with open arms.
to go find his visions.|THE THUNDER GOD standing waist-deep in a dark underground cave pool, blue lightning running over the water, strange pictures shimmering on the surface.
So why didn't he go here?|THE GUY standing in a doorway and pointing outside with an annoyed face, THE THUNDER GOD sitting in an armchair beside him looking away and holding a mug.
His brother was giving him a vision saying,|THE TRICKSTER appearing as a ghostly green figure in a foggy forest at night, reaching out one hand toward THE THUNDER GOD, who has stopped in surprise.
"Brother, find me"|Close-up of THE TRICKSTER alone on a stone seat in a dark endless void, looking straight at the viewer with sad pleading eyes, thin green threads of light around him.
—was he saying it out loud?|THE TRICKSTER shouting through a huge megaphone right into the ear of THE THUNDER GOD in a stone hall, who squints with his hair blown sideways.
And still he didn't go.|THE THUNDER GOD asleep in a hammock on a sunny beach with a coconut drink, his hammer in the sand, the ghostly green TRICKSTER behind him covering his face with his palm.
So what do you think is the biggest loophole among these,|THE GUY as a game-show host on a lit stage, pointing at five closed doors of growing size behind him, looking at the viewer with raised eyebrows.
and which loophole did you notice|THE GUY leaning toward the viewer and holding out a magnifying glass, one eye huge through the lens, strips of film and photos on the wall behind.
that should have an answer?|THE GUY sitting on the edge of a cinema stage holding up a phone with a big empty speech bubble coming out of it, a waiting audience behind him.'''
src=open("prompts/build_tactics_doomsday.py").read(); OB=re.search(r'OB="""(.*?)"""',src,re.S)[1]
S=[]
for l in T.split("\n"):
    a,d=l.split("|"); a,_,lab=a.partition("~"); S.append((a,lab,d)); assert not lab or f'"{lab}"' in d
w=lambda t:re.findall(r"[a-z0-9%']+",t.lower())
assert w(" ".join(x[0] for x in S))==w(OB); assert len(S)==72,len(S)
o=["# Doomsday Loopholes, Big Three style: 2x2 grid prompts (18 grids, 72 scenes)","","One box = one square image with four scenes. Order: top-left, top-right, bottom-left, bottom-right.",""]
for g in range(0,72,4):
    q=S[g:g+4]; body=" ".join(x[2] for x in q)
    pan=" ".join(f"{P[i]} panel: {d} "+(f'The only text in this panel is "{lab}".' if lab else "No text in this panel.") for i,(_,lab,d) in enumerate(q))
    ch=" ".join(f"{k}: {v}." for k,v in C.items() if k in body or k.replace("THE ","green ") in body)
    assert not re.search(r"Marvel|Doom|Thor\b|Loki|Magneto|Steve|Stark|Wolverine|Deadpool|Avengers|stick",body+ch)
    head=" / ".join(x[0] for x in q)
    o+=[f'### {g//4+1}. "{head}"',"","```text",f"{STYLE} {GRID} {pan} {ch}".strip(),"```",""]
d=pathlib.Path("prompts/doomsday_loopholes"); (d/"doomsday_loopholes_bigthree_grid_prompts.md").write_text("\n".join(o))
n=[len(x[2].split()) for x in S]; print(len(S),"desc",min(n),round(sum(n)/72,1),max(n),"box chars",max(len(x) for x in o))
