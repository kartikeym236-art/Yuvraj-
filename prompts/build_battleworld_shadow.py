import sys; sys.path.insert(0,"prompts")
from bigthree_grids import build
GUY="young man with big curly black hair, teal-grey button-up shirt with rolled sleeves, black jeans"
BS="""What is Battleworld? In the comics, it's what's left after every universe dies. The Beyonders, god-like beings from outside the multiverse, are wiping it out, so Doctor Doom steals their power. He can't save everything, so he grabs the pieces he can and stitches them into one planet, like a patchwork quilt. Every patch is its own kingdom. One is the Deadlands, overrun by zombies. Another is Technopolis, where a disease forces everyone to live in Iron Man-style armor. There's also a Wild West town where Steve Rogers is the sheriff. Each kingdom has a baron, and the police are an army of Thors, all from different universes. Everyone living there believes Doom made the world, so they worship him as a god. And with all that power, what he really wants is Reed Richards' life. Sue is now his wife, and her kids call him dad. Her brother Johnny speaks out against Doom, and he gets turned into the sun. But Doom missed someone. Reed survived in a ship built to outlast the end of everything. And when the two finally fight, Molecule Man, the real source of Doom's power, hands it to Reed. Reed uses it to bring the universes back. So Battleworld was a whole planet built on one man's grudge. This page is all about explaining stuffs that you find confusing. So follow along"""
BC={"THE MASKED KING":"tall man in full grey metal armour and a grey metal face mask, long dark green hooded cloak, always the same outfit",
"THE STRETCH SCIENTIST":"slim man with short brown hair and white streaks at the temples, plain light blue suit with a black belt, very long stretchy arms",
"THE BLONDE QUEEN":"woman with long straight blonde hair, long white dress with a dark green sash",
"THE FIRE HERO":"young man with short blond hair, plain light blue suit, orange flames on his shoulders and hands",
"THE COSMIC GIANTS":"three gigantic faceless figures made of smooth white light, tall and thin, with glowing gold outlines",
"THE HAMMER GUARDS":"soldiers of many different shapes, each with a silver winged helmet, a red cape and a short square hammer",
"THE SHERIFF":"tall man with short neat blond hair, brown cowboy hat, dark blue waistcoat, plain round steel shield on his back",
"THE LIGHTNING MAN":"thin shy man with messy brown hair, plain dark green jumpsuit, jagged pink lightning-shaped marks on his cheeks",
"THE GUY":GUY}
B='''What is Battleworld?|HOOK: a strange round planet floating in dark space, made of completely different lands stitched together with giant threads, one patch desert, one jungle, one neon city, one ice, THE MASKED KING towering behind it with both hands around it.
In the comics,|THE GUY lying on his bed at night with a torch, reading a big open comic book, colourful light and tiny planets bursting up out of the pages onto his amazed face.
it's what's left after every universe dies.|A vast black empty space full of drifting broken planets and dying stars, one single small glowing patchwork planet left alone in the centre.
The Beyonders, god-like beings from outside the multiverse,|THE COSMIC GIANTS standing outside a cluster of glowing glass bubbles, each bubble holding a tiny galaxy, looking down at them like toys.
are wiping it out,|THE COSMIC GIANTS popping glowing galaxy bubbles with their fingertips one after another, bursts of white light, shards and stars scattering through the dark.
so Doctor Doom steals their power.|THE MASKED KING with both arms stretched out, pulling huge streams of white and gold energy out of THE COSMIC GIANTS, who bend backward in shock, his armour glowing.
He can't save everything,|THE MASKED KING floating in space and reaching out with one hand as dozens of planets crumble into dust and slip away between his metal fingers.
so he grabs the pieces he can|Close-up of two giant grey metal hands scooping up broken chunks of different worlds from space, one with a castle, one with skyscrapers, one with a jungle.
and stitches them into one planet,|THE MASKED KING bent over a work table in space, sewing pieces of land together into one round planet with a huge glowing green needle and thread.
like a patchwork quilt.|A cosy old bed covered with a big patchwork quilt where every square shows a different tiny living landscape: snow, desert, city, forest, volcano and sea, a needle and thread beside it.
Every patch is its own kingdom.|A view from high above of a wide land divided by thick glowing stitched borders, each patch with its own castle and its own weather, flags without symbols on the towers.
One is the Deadlands, overrun by zombies.~DEADLANDS|A foggy ruined wasteland at night behind a gigantic stone wall, a crowd of green cartoon zombies in torn clothes stumbling forward with stretched arms, a crooked wooden sign reading "DEADLANDS".
Another is Technopolis,~TECHNOPOLIS|A gleaming futuristic city of chrome towers and blue neon at dusk, flying armoured figures between the buildings, a huge lit archway over the road reading "TECHNOPOLIS".
where a disease forces everyone to live in Iron Man-style armor.|An ordinary family at a breakfast table, father, mother, child and even the dog all wearing full red and gold metal suits with glowing round chest lights, a tiny green germ floating in the air.
There's also a Wild West town|A dusty Wild West main street at high noon with wooden saloons, horses tied to a rail, a rolling tumbleweed and red desert cliffs behind.
where Steve Rogers is the sheriff.|THE SHERIFF standing in the middle of a dusty street with his thumbs in his belt and a gold star badge on his chest, townspeople peeking out from behind barrels and windows.
Each kingdom has a baron,|A long candle-lit stone hall with five very different barons on tall thrones in a row: a cowboy boss, a woman in chrome armour, a pirate, a snow king in furs and a jungle warrior.
and the police are an army of Thors, all from different universes.|A huge army of THE HAMMER GUARDS standing in rows under a stormy sky, a tall woman, a big frog, a robot and an old bearded man among them, lightning flashing from their raised hammers.
Everyone living there believes Doom made the world,|A teacher in a small village school pointing at a big painting of THE MASKED KING holding a glowing planet in his palm, children on wooden benches listening with wide eyes.
so they worship him as a god.|A massive crowd kneeling with raised hands in a grand square in front of a gigantic stone statue of THE MASKED KING, green torches burning, light beams breaking through the clouds.
And with all that power,|THE MASKED KING on a high throne made of twisted tree roots, a tiny sun, a moon and small planets circling slowly above his open metal palm.
what he really wants is Reed Richards' life.|THE MASKED KING alone in a dark room, holding a framed family photo of THE STRETCH SCIENTIST, a blonde woman and two children, his head bowed in envy.
Sue is now his wife,|THE BLONDE QUEEN and THE MASKED KING standing side by side on a castle balcony above a crowd, her hand on his metal arm, her face calm and a little sad.
and her kids call him dad.|THE MASKED KING kneeling in a castle nursery with open arms while a small blond girl and a teenage boy run to hug him, toys on the carpet, THE BLONDE QUEEN watching from the door.
Her brother Johnny speaks out against Doom,|THE FIRE HERO standing on a table in a crowded royal hall, shouting and pointing angrily at THE MASKED KING on his throne, the guests gasping.
and he gets turned into the sun.|THE FIRE HERO floating high above the patchwork planet, curled up inside a gigantic burning ball of golden fire that lights up all the lands below.
But Doom missed someone.|THE MASKED KING at a huge table map with hundreds of small figures, staring at one empty spot, while a small shadowy figure sneaks past in the dark doorway behind him.
Reed survived in a ship built to outlast the end of everything.|THE STRETCH SCIENTIST at the controls of a sleek round white spaceship flying out of a giant exploding universe, white light and debris rushing past the window.
And when the two finally fight,|THE STRETCH SCIENTIST with one giant stretched fist and THE MASKED KING with a glowing green fist crash into each other in a crumbling throne room, stones flying.
Molecule Man, the real source of Doom's power,|THE LIGHTNING MAN sitting alone in a secret stone chamber under a castle, glowing threads of white energy flowing from his chest up through the ceiling.
hands it to Reed.|THE LIGHTNING MAN placing a brilliant ball of white energy into the open hands of THE STRETCH SCIENTIST, THE MASKED KING on his knees behind them, reaching out in panic.
Reed uses it to bring the universes back.|THE STRETCH SCIENTIST with arms spread wide in space, rows of new glowing galaxy bubbles bursting to life all around him, bright colours filling the dark.
So Battleworld was a whole planet|The stitched patchwork planet slowly coming apart in space, its threads snapping and each piece of land floating off into its own beam of golden light.
built on one man's grudge.|THE MASKED KING sitting alone on the steps of an empty throne room, his mask lying in one hand, his face hidden in the shadow of the hood, a torn family photo at his feet.
This page is all about explaining stuffs that you find confusing.|THE GUY at a big desk pulling one end of a giant tangled ball of string and turning it into a neat straight line, a confused little crowd beside him starting to smile.
So follow along~Follow|THE GUY smiling and pointing at a giant phone standing next to him, the screen showing only a big blue button reading "Follow", tiny planets floating around it.'''
SS="""What if the parts of yourself you try hardest to hide… are the very parts that control you the most?

The anger you pretend you don't feel. The jealousy you refuse to admit. The desires you bury just to appear like a good person.

What if none of them ever really disappeared?

Psychologist Carl Jung called this hidden side of human personality the Shadow Self.

It's everything you refuse to accept about yourself, pushed so deep into your unconscious that you begin pretending it doesn't exist.

But here's where things get interesting.

Sometimes, the qualities you hate most in others are the very ones you refuse to recognize within yourself.

Your shadow doesn't vanish when you ignore it. It simply finds another way to express itself.

Jung believed that true self-discovery begins when you stop running from your darkness and finally turn around to face it.

Because becoming whole doesn't mean becoming perfect.

It means accepting that even the parts of you that you hide deserve to be understood.
If you want more reels on psychology, then this page is for you, so follow along"""
SC={"THE GUY":GUY,"THE SHADOW":"solid black smoky figure with exactly the same body and big curly hair shape as the young man, no face except two round glowing white eyes",
"THE OLD DOCTOR":"older man with thin white hair, small round glasses and a short white moustache, brown tweed three-piece suit"}
S='''What if the parts of yourself you try hardest to hide…|HOOK: THE GUY pressing his whole back against a bulging closet door in a dark bedroom, sweating and faking a smile, black smoke and two glowing white eyes pushing out through the gap.
are the very parts that control you the most?|THE SHADOW towering behind THE GUY in a dark room, holding wooden puppet bars, the strings tied to the wrists and ankles of THE GUY, who has not noticed.
The anger you pretend you don't feel.|THE GUY smiling politely at an office desk with a red face, steam coming from his ears, a pencil snapping in half in his fist, a small volcano erupting on the desk behind his back.
The jealousy you refuse to admit.|THE GUY clapping with a stiff smile at a friend's party, while his reflection in the window behind him has glowing green eyes and glares at the friend's golden trophy.
The desires you bury|THE GUY in a moonlit garden shovelling earth over a glowing treasure chest in a deep hole, looking nervously over his shoulder.
just to appear like a good person.|THE GUY on a small stage holding a smiling white mask with a golden halo in front of his tired face, an audience applauding below.
What if none of them ever really disappeared?|The same moonlit garden at night, black smoky hands bursting out of the fresh earth, THE GUY in the lit doorway of his house dropping his mug in shock.
Psychologist Carl Jung|THE OLD DOCTOR sitting in a leather armchair in a warm study full of old books, writing in a big notebook by lamp light, looking up thoughtfully at the viewer.
called this hidden side of human personality|THE OLD DOCTOR lifting the corner of a large painted portrait of THE GUY on a wall, showing a dark secret staircase hidden behind it.
the Shadow Self.|THE GUY standing in a spotlight on a bare stone floor, his shadow on the wall behind him risen up as THE SHADOW, three times his size, with glowing white eyes.
It's everything you refuse to accept about yourself,|THE GUY in a messy attic stuffing broken masks, torn photos and an angry little red monster toy into an overfull trunk, sitting on the lid to close it.
pushed so deep into your unconscious|A cut-open view of a giant head of THE GUY as a tall house, a tidy bright living room at the top, and a long ladder down to a dark locked cellar where THE SHADOW sits.
that you begin pretending it doesn't exist.|THE GUY relaxing in an armchair with headphones and closed eyes, a huge lump under the carpet in front of him with two glowing white eyes peeking out.
But here's where things get interesting.|THE OLD DOCTOR leaning over his desk toward the viewer with raised eyebrows, holding a candle and slowly opening a mysterious wooden box with golden light inside.
Sometimes, the qualities you hate most in others|THE GUY on a busy street angrily pointing at a loud arrogant man in a shiny gold jacket who is showing off to a crowd.
are the very ones you refuse to recognize within yourself.|THE GUY pointing angrily at a tall mirror, his reflection wearing the same shiny gold jacket and pointing straight back at him with a smug grin.
Your shadow doesn't vanish|THE GUY scrubbing the floor on his knees with a brush and soap, trying to wash away his own black shadow, which looks back up at him with glowing white eyes.
when you ignore it.|THE GUY walking down an evening street whistling with his eyes closed, THE SHADOW walking right behind him and growing taller than the street lamps.
It simply finds another way to express itself.|THE GUY shouting at a small spilled coffee cup in a kitchen while his friends stare, THE SHADOW behind him moving his jaw like a puppeteer.
Jung believed that true self-discovery begins|THE OLD DOCTOR holding a lantern at the entrance of a dark cave and pointing the way inside, THE GUY beside him looking in nervously.
when you stop running from your darkness|THE GUY skidding to a stop in the middle of a long dark forest path, out of breath, a giant wave of black smoke rolling toward him from behind.
and finally turn around to face it.|THE GUY seen from the side, standing face to face with THE SHADOW in a misty clearing, holding up a small lantern, both looking into each other's eyes.
Because becoming whole|THE GUY and THE SHADOW kneeling on the floor of a bright room, putting the last piece into a big round puzzle that is half white and half black.
doesn't mean becoming perfect.|THE GUY smiling next to a cracked clay vase repaired with shining gold lines, a row of flawless plain vases standing on a shelf behind him.
It means accepting that even the parts of you that you hide|THE GUY opening a heavy cellar door at the bottom of stone steps, warm light falling on THE SHADOW, who sits small and scared in the corner hugging its knees.
deserve to be understood.|THE GUY sitting on the cellar floor with one arm around the small THE SHADOW, both holding warm mugs, a lantern glowing between them.
If you want more reels on psychology,|THE GUY and THE SHADOW sitting on a sofa sharing popcorn and looking at a phone, a big glowing cartoon brain floating above the screen.
then this page is for you, so follow along~Follow|THE GUY and THE SHADOW standing on both sides of a giant phone and pointing at it with a smile, the screen showing only a big blue button reading "Follow".'''
S=S.replace("the small THE SHADOW","THE SHADOW, now child-sized")
ban=r"Marvel|Doom|Thor\b|Reed|Johnny|\bSue\b|Iron Man|Rogers|Jung|stick"
build("battleworld","Battleworld, Big Three style",B,BC,BS,ban)
build("shadow_self","The Shadow Self, Big Three style",S,SC,SS,ban)
