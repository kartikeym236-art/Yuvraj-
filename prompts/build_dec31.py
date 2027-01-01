"""World groups (G20, BRICS, NATO...) and China's EAST reactor: 2x2 grids, Big Three style. User's own scripts, word for word."""
import sys; sys.path.insert(0,"prompts")
from bigthree_grids import build
G="young man with big curly black hair, teal-grey button-up shirt with rolled sleeves, black jeans"
C={"THE GUY":G,
"THE INDIA LEADER":"dignified woman with black hair in a low bun, a saffron-orange sari with a thin green border",
"THE AMERICA LEADER":"tall man with neat light brown hair, navy blue suit, red tie",
"THE CHINA LEADER":"broad man with short straight black hair, dark red high-collar jacket with gold buttons",
"THE RUSSIA LEADER":"stern man with pale blond hair, long grey winter coat with a fur collar",
"THE JAPAN LEADER":"slim older man with grey hair and thin glasses, white suit, small red round pin",
"THE AUSTRALIA LEADER":"cheerful woman with short blonde hair, dark green blazer, yellow scarf",
"THE BRAZIL LEADER":"smiling man with curly dark hair and a short beard, bright green suit, yellow tie",
"THE SOUTH AFRICA LEADER":"tall woman with a colourful patterned headwrap and a purple dress",
"THE BRITAIN LEADER":"thin man with ginger hair and a moustache, dark striped suit and a black umbrella",
"THE GERMANY LEADER":"sturdy woman with short straight brown hair, black blazer and a mustard-yellow blouse"}
B=r"Trump|Modi|Putin|Xi\b|Biden|Stalin"
s1="""Why do world leaders hold meetings every few months? Sometimes the G20, sometimes BRICS—why did we need so many groups? Understand this, and you'll understand half the game of geopolitics. Look, after World War II, the UN was created so countries could sit and talk instead of fighting. But in reality, only five countries really call the shots because they have veto power. If even one of them says no, the matter ends right there. That's why other countries form their own groups so they can make their own decisions. After the war, Russia—then the Soviet Union—gradually started controlling Europe. That scared the rest of Europe, so it teamed up with America to form NATO: if even one country is attacked, everyone will fight together. Then in the 1970s, oil prices suddenly quadrupled, and the economies of rich countries were shaken. So seven wealthy nations—America, Britain, Germany, Japan, and others—came together to form the G7 so they could sit and make big financial decisions. But by then, countries like India and China were also growing fast, and it became clear the world wouldn't run on rich countries alone. So they were brought in too, forming the G20. Still, the real power stayed with America and Europe. So Brazil, Russia, India, China, and South Africa formed their own group, BRICS. India is in it because we don't want America alone to run the world. But in BRICS, China has the most sway, and we don't want China to become the boss of Asia either. That's why India is also in the Quad, with America, Japan, and Australia. In short, India is at every table, but on its own terms. What do you think—going forward, will India have the biggest voice among all these groups? If you want to understand geopolitics, then this page is for you. So follow along"""
r1='''Why do world leaders hold meetings every few months?|HOOK: THE AMERICA LEADER, THE CHINA LEADER, THE INDIA LEADER and THE RUSSIA LEADER around a giant round table shaped like a glowing globe, all leaning in and staring at each other with suspicious eyes.
Sometimes the G20, sometimes BRICS—~G20~BRICS|Two big conference doors side by side in a long hallway, one door sign reads "G20" and the other door sign reads "BRICS", leaders in suits hurrying between them.
why did we need so many groups?|THE GUY scratching his head in front of a wall covered with many different round tables drawn on paper, all tangled together with coloured strings.
Understand this, and you'll understand half the game of geopolitics.|A giant chessboard with a world map printed on it, small leader figures standing as chess pieces, half of the board brightly lit and half in shadow.
Look, after World War II,|A quiet ruined European city street at sunrise, broken buildings, an old parked tank with flowers growing on it, one family looking at the light.
the UN was created so countries could sit and talk~UNITED NATIONS|A large round assembly hall full of leaders in different national clothes sitting and talking calmly, a big wall sign that reads "UNITED NATIONS".
instead of fighting.|Two soldiers in different plain uniforms putting their helmets and rifles down on the ground and shaking hands across a broken wall.
But in reality, only five countries really call the shots|Exactly five large golden chairs on a high platform with five serious leaders in dark suits, a big crowd of other leaders looking up at them from below.
because they have veto power.~VETO|Close view of a hand holding a big red rubber stamp above a paper, the paper has a red stamped word that reads "VETO".
If even one of them says no,~NO|One leader in a dark suit at a long table raising a red card that reads "NO", the four leaders beside him with green cards raised.
the matter ends right there.|A thick document falling into a waste bin beside a long meeting table, many disappointed leaders watching it fall.
That's why other countries form their own groups so they can make their own decisions.|A group of leaders in colourful national clothes walking out of a huge hall and setting up their own small round table outside in the sunshine.
After the war, Russia—then the Soviet Union—~SOVIET UNION|THE RUSSIA LEADER standing on a snowy balcony in front of red brick towers, a large red banner behind him that reads "SOVIET UNION".
gradually started controlling Europe.|A big paper map of Europe on a table, a slow red shadow shaped like a hand spreading from the right side across the eastern countries.
That scared the rest of Europe,|THE BRITAIN LEADER and THE GERMANY LEADER huddled together behind a stone wall with frightened faces, a huge red shadow growing towards them.
so it teamed up with America to form NATO:~NATO|THE AMERICA LEADER shaking hands with THE BRITAIN LEADER while other European leaders gather around, a dark blue flag behind them that reads "NATO".
if even one country is attacked, everyone will fight together.|One small castle hit by an arrow of light while soldiers from many countries step in front of it and join their shields into one long wall.
Then in the 1970s, oil prices suddenly quadrupled,~1970s|An old petrol station with a long line of vintage cars, a shocked driver looking at a towering stack of oil barrels, a wall calendar that reads "1970s".
and the economies of rich countries were shaken.|Tall shiny bank towers wobbling and cracking on shaking ground, coins and papers falling, worried people in suits holding on to lamp posts.
So seven wealthy nations—America, Britain, Germany, Japan, and others—|Exactly seven well-dressed leaders standing in one row with leather briefcases, THE AMERICA LEADER, THE BRITAIN LEADER, THE GERMANY LEADER and THE JAPAN LEADER among them.
came together to form the G7~G7|Seven hands of different leaders stacked together in the centre of a polished wooden table, a golden table sign that reads "G7".
so they could sit and make big financial decisions.|THE AMERICA LEADER, THE GERMANY LEADER and THE JAPAN LEADER at a table by a fireplace, moving big stacks of gold coins across a world map.
But by then, countries like India and China were also growing fast,|THE INDIA LEADER and THE CHINA LEADER each standing on a fast-rising city of new towers, cranes and factories, both growing taller than the clouds.
and it became clear the world wouldn't run on rich countries alone.|A giant globe-shaped machine with seven small gears that are stuck, engineers in suits looking at a big pile of unused gears of many colours beside it.
So they were brought in too, forming the G20.~G20|A very long table being extended with new chairs, THE INDIA LEADER and THE CHINA LEADER taking their seats, a large wall sign that reads "G20".
Still, the real power stayed with America and Europe.|THE AMERICA LEADER and THE GERMANY LEADER holding one big steering wheel at the front of a ship, many other leaders sitting as passengers behind them.
So Brazil, Russia, India, China, and South Africa|THE BRAZIL LEADER, THE RUSSIA LEADER, THE INDIA LEADER, THE CHINA LEADER and THE SOUTH AFRICA LEADER walking side by side towards the viewer down a wide road at sunrise.
formed their own group, BRICS.~BRICS|THE BRAZIL LEADER, THE RUSSIA LEADER, THE INDIA LEADER, THE CHINA LEADER and THE SOUTH AFRICA LEADER building a wall together, each laying one coloured stone, a plate on the wall that reads "BRICS".
India is in it|THE INDIA LEADER sitting down confidently on a saffron-orange chair at a round table with four other coloured chairs.
because we don't want America alone to run the world.|THE AMERICA LEADER trying to spin a giant globe all alone with one finger, THE INDIA LEADER calmly placing her hand on the globe to stop it.
But in BRICS, China has the most sway,|THE CHINA LEADER sitting on one side of a large seesaw that is tipped fully down on his side, four other leaders lifted high on the other side.
and we don't want China to become the boss of Asia either.|THE CHINA LEADER reaching for a big golden crown lying on a map of Asia, THE INDIA LEADER covering the crown with her hand and a firm look.
That's why India is also in the Quad,~QUAD|THE INDIA LEADER opening a dark blue door that leads to a bright room by the ocean, a sign on the door that reads "QUAD".
with America, Japan, and Australia.|THE INDIA LEADER, THE AMERICA LEADER, THE JAPAN LEADER and THE AUSTRALIA LEADER standing together on the deck of a ship on a wide blue ocean.
In short, India is at every table,|THE INDIA LEADER in the centre of a big hall with four different round tables around her, one empty saffron-orange chair waiting at each table.
but on its own terms.|THE INDIA LEADER at a desk, calmly pushing away a contract from one side and signing her own paper with a golden pen.
What do you think—going forward,|THE GUY pointing at the viewer with a curious smile, a long road behind him leading to a glowing globe on the horizon.
will India have the biggest voice among all these groups?|THE INDIA LEADER speaking into a giant golden microphone on a stage, many leaders at tables below turning towards her.
If you want to understand geopolitics, then this page is for you.|THE GUY sitting on a sofa with a phone in his hand, a glowing world map with small flags and chess pieces rising out of the screen.
So follow along~FOLLOW|THE GUY pointing with both hands at a giant red button on a wall that reads "FOLLOW".'''
build("world_groups","Why world leaders need so many groups",r1,C,s1,B)

C2={"THE GUY":G,"THE SCIENTIST":"woman with straight black hair in a ponytail, round glasses, long white lab coat, light blue shirt",
"THE PROFESSOR":"older man with messy white hair and a grey moustache, brown tweed jacket"}
s2="""China has broken a law of physics that scientists thought could never be broken—one that can boost energy output massively. China has literally built a reactor that contains the exact things inside the Sun. It's called EAST—Experimental Advanced Superconducting Tokamak. It heats plasma to over 100 million degrees, which is 10 times hotter than the core of our actual Sun. For decades, there has been a rule in fusion physics called the Greenwald limit. That's the limit on how much fuel you can pack into a reactor before the plasma becomes unstable and collapses. Every fusion experiment on Earth so far has stayed within this limit. In fact, scientists treat it like a wall you can't cross. But China has broken it. They claim they've pushed past this limit by 1.3 to 1.65 times. And if you don't know what that means, let me explain it simply: in fusion, doubling the fuel doesn't mean doubling the energy. Doubling the fuel in fusion means energy increases fourfold—quadrupling. That means smaller reactors, more power, and cheaper builds. In other words, China has built a literal star and broken the rules of physics. As for what happens next, I'll be the first to tell you as soon as any update comes out—so follow me, because this story is going to get really interesting."""
r2='''China has broken a law of physics|HOOK: THE SCIENTIST holding a small blazing sun between her two hands inside a dark laboratory, a thick glass wall in front of her shattering into bright pieces.
that scientists thought could never be broken—|THE PROFESSOR and other old scientists dropping their papers and staring with open mouths at a cracked stone tablet covered with simple shapes.
one that can boost energy output massively.|A whole night city lighting up brightly at once, a powerful beam of golden energy flowing into it from one round building.
China has literally built a reactor~CHINA|A huge round metal machine with thick pipes and cables in a giant hall, tiny workers in hard hats in front of it, a wall sign that reads "CHINA".
that contains the exact things inside the Sun.|A cutaway view of the Sun next to a cutaway view of a ring-shaped metal machine, the same glowing orange-pink swirls inside both.
It's called EAST—~EAST|Front view of a giant round silver machine with ladders and pipes, a big metal plate on it that reads "EAST".
Experimental Advanced Superconducting Tokamak.|A cutaway view of a big doughnut-shaped metal machine with rows of large blue magnet coils around it, a ring of glowing pink plasma floating inside.
It heats plasma to over 100 million degrees,~100 MILLION°|A giant thermometer beside a ring of blazing white-pink plasma, the red line bursting out of its top, a plate on it that reads "100 MILLION°".
which is 10 times hotter than the core of our actual Sun.|The Sun with a cute surprised face, sweating and fanning itself next to a much brighter small glowing ring machine.
For decades, there has been a rule in fusion physics|THE PROFESSOR in an old university classroom pointing at a chalkboard with a rising curve that stops at a thick straight line.
called the Greenwald limit.~GREENWALD LIMIT|A thick red painted line across a laboratory floor with a big warning sign standing beside it that reads "GREENWALD LIMIT".
That's the limit on how much fuel you can pack into a reactor|THE SCIENTIST pushing more and more small glowing fuel balls into an almost full ring-shaped glass machine.
before the plasma becomes unstable and collapses.|A ring of pink plasma twisting wildly and falling apart into sparks inside a metal machine, alarm lights glowing red.
Every fusion experiment on Earth so far has stayed within this limit.|A row of different round reactor machines on a world map, each one stopping just before the same long red line.
In fact, scientists treat it like a wall you can't cross.|Several scientists in white lab coats standing at the foot of an enormous smooth stone wall that reaches the clouds, looking up helplessly.
But China has broken it.|A glowing ring of plasma smashing a big hole through an enormous stone wall, THE SCIENTIST standing proudly in the light behind it.
They claim they've pushed past this limit by 1.3 to 1.65 times.~1.3~1.65|A tall measuring gauge with a thick red line in the middle and a glowing needle far above it, two marks above the red line read "1.3" and "1.65".
And if you don't know what that means, let me explain it simply:|THE GUY sitting at a table with a friendly smile, two small glowing fuel balls and an empty chalkboard in front of him.
in fusion, doubling the fuel|Two hands placing a second glowing fuel ball next to the first one on a balance plate.
doesn't mean doubling the energy.|THE GUY shaking his head beside a small table with exactly two glowing light bulbs, one hand raised to say stop.
Doubling the fuel in fusion means energy increases fourfold—quadrupling.~4x|Exactly four large light bulbs blazing brightly in a row above two small fuel balls, a wooden board beside them that reads "4x".
That means smaller reactors,|A huge old reactor building on the left and a tiny shiny reactor the size of a car on the right, an engineer resting an elbow on the small one.
more power,|One small round reactor sending thick golden power lines to a big city, a train, a factory and a hospital.
and cheaper builds.|Builders in hard hats finishing a small round reactor quickly, a big stack of leftover gold coins on the table beside the plans.
In other words, China has built a literal star|A glowing star floating inside a giant ring-shaped metal machine, red lanterns hanging in the hall, scientists watching in wonder.
and broken the rules of physics.|A thick old rule book on a desk torn in half by a beam of bright light, loose pages flying in the air.
As for what happens next, I'll be the first to tell you as soon as any update comes out—|THE GUY running towards the viewer holding a rolled newspaper high in the air, a glowing ring machine far behind him.
so follow me, because this story is going to get really interesting.~FOLLOW|THE GUY pointing with both hands at a giant red button on a wall that reads "FOLLOW", a small glowing star floating above it.'''
build("china_east","China's artificial Sun (EAST)",r2,C2,s2,B)
