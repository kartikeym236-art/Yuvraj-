"""Did Steve become unworthy? 2x2 grids in the Big Three style. No CTA in the script."""
import sys; sys.path.insert(0,"prompts")
from bigthree_grids import build
T=" ".join("""At the end of Doomsday, when Steve Rogers calls Mjolnir, it doesn't respond. So does that mean Steve has become unworthy?
Well, it's complicated. When Doom tells Steve that he had already gotten his last dance and that because of his selfish act, Doom's world ended, Steve initially doesn't accept it. But by the end, somewhere or other, he starts believing that maybe Doom is telling the truth. Is there any proof of this? No. But Steve still feels guilty, and because of that, he accepts that he's unworthy. Mjolnir's biggest catch is that it judges worthiness on the basis of how big a sacrifice a person can make and how good they are, whereas judging unworthiness has a very different criterion. If a worthy person realizes that they made a mistake and starts believing they're unworthy, Mjolnir will stop responding.
And yes, if you're thinking this could also happen because Thor died, no. Mjolnir was created long before Thor was born; in Thor: Ragnarok, Hela wields it. And if you're thinking that if Mjolnir isn't connected to Thor, then how did Steve Rogers or Jane Foster get Thor's lightning powers—that's because of Mjolnir's enchantment: "Whosoever holds this hammer, if he be worthy, shall possess the power of Thor." So if any worthy person lifts Mjolnir, they automatically get Thor's power. That's Mjolnir's own power, not something it's borrowing from Thor.""".split())
C={"THE HAMMER":"heavy war hammer with one big plain rectangular grey metal head and a short straight brown leather-wrapped handle with a small loop at the end, always this same hammer, never a staff, axe or spear",
"THE MASKED KING":"tall man in full grey metal armour and a grey metal face mask, long dark green hooded cloak, no crown, always the same outfit",
"THE SHIELD HERO":"tall athletic man with short neat blond hair, clean-shaven, plain dark blue combat suit, plain round steel shield",
"THE BRUNETTE":"woman with wavy chin-length brown hair and red lipstick, 1950s dark blue dress",
"THE THUNDER GOD":"muscular man with long blond hair and short beard, dark armour, red cape",
"THE DARK QUEEN":"tall pale woman with long straight black hair, dark green and black suit, tall black headdress with many curved antler-like spikes",
"THE LIGHTNING WOMAN":"strong woman with long light brown hair, silver winged helmet, silver armour, red cape",
"THE GUY":"young man with big curly black hair, teal-grey button-up shirt with rolled sleeves, black jeans"}
R='''At the end of Doomsday,|HOOK: THE SHIELD HERO on his knees in a ruined battlefield under a dark green stormy sky, one arm stretched out with an open empty hand, THE HAMMER lying far away from him in the rubble in the foreground.
when Steve Rogers calls Mjolnir, it doesn't respond.|Close-up of THE HAMMER lying completely still in cracked stone and dust, the small blurred shape of THE SHIELD HERO reaching towards it in the background.
So does that mean Steve has become unworthy?|THE SHIELD HERO staring at his own empty open palm in shock, light rain falling, his cracked shield on the ground beside him.
Well, it's complicated.|THE GUY sitting on the floor in front of a wall covered with film photos and tangled red string, a piece of string looped around his own head, scratching his hair.
When Doom tells Steve|THE MASKED KING bending down towards THE SHIELD HERO in a dark stone hall and speaking to him with one armoured finger pointing at his chest, green torches behind them.
that he had already gotten his last dance|THE SHIELD HERO in a plain brown 1940s suit slowly dancing with THE BRUNETTE in a cosy living room, warm lamp light, an old record player turning in the corner.
and that because of his selfish act,|THE SHIELD HERO walking happily through a round glowing doorway of light towards a cosy house, a thin red crack spreading across the floor behind his feet.
Doom's world ended,|THE MASKED KING standing alone on a cliff with his back to the viewer, a whole city and its mountains breaking apart and falling into a bright white sky in front of him.
Steve initially doesn't accept it.|THE SHIELD HERO shaking his head angrily with one hand raised to say stop, turning away from THE MASKED KING, who stands calmly with folded arms.
But by the end, somewhere or other,|THE SHIELD HERO sitting alone on broken castle steps at dusk, elbows on his knees, his shield leaning beside him, smoke rising over the ruins.
he starts believing that maybe Doom is telling the truth.|THE SHIELD HERO looking into a big cracked mirror in a dark hall, the shadowy reflection of THE MASKED KING standing right behind him with a hand on his shoulder.
Is there any proof of this? No.|THE GUY in a detective coat opening a big evidence box on a desk and finding it completely empty, a small moth flying out, his eyebrows raised.
But Steve still feels guilty,|THE SHIELD HERO walking slowly uphill, bent under a gigantic heavy stone tied to his back with ropes, his face sad, grey clouds above.
and because of that, he accepts that he's unworthy.|THE SHIELD HERO turning his back on THE HAMMER and lowering his reaching hand, his head hanging down, one thin ray of light falling on the hammer behind him.
Mjolnir's biggest catch is|THE HAMMER hanging from a giant metal fishing hook in the middle of a dark cave, THE GUY walking around it with a lantern and looking at it with suspicion.
that it judges worthiness|THE HAMMER lying on the high desk of a grand courtroom in the judge's place, THE SHIELD HERO standing small in front of it, a silent crowd on the benches.
on the basis of how big a sacrifice a person can make|THE SHIELD HERO throwing himself forward with his arms spread to protect a group of frightened villagers from a huge wave of fire, his shield raised.
and how good they are,|THE SHIELD HERO kneeling in a wrecked street and giving his own coat to a small shivering child, warm light around them, THE HAMMER glowing softly in the background.
whereas judging unworthiness has a very different criterion.|A big stone balance scale in a dark hall, THE HAMMER on the left plate and a small glowing human heart made of glass on the right plate, the scale tipping to the right.
If a worthy person realizes that they made a mistake|A proud knight in shining silver armour on a hilltop holding THE HAMMER, suddenly looking back in horror at a small burning village behind him.
and starts believing they're unworthy,|The same knight in silver armour sitting on the ground at night with his face in his hands, his own dark shadow behind him growing huge and pointing at him.
Mjolnir will stop responding.|THE HAMMER on a flat rock, its last small blue sparks fading out into thin smoke, a hand in a silver glove pulling at the handle without moving it.
And yes, if you're thinking this could also happen|THE GUY lying on his bed with a bowl of popcorn, suddenly sitting up with one finger raised and a bright light bulb glowing above his head.
because Thor died, no.|THE HAMMER resting beside a torn red cape on cracked stone in soft evening light, THE GUY standing next to it and shaking his head with crossed arms.
Mjolnir was created long before Thor was born;|Three giant bearded blacksmiths hammering a glowing hot block of metal inside a huge forge under a dying star, sparks flying, the finished shape of THE HAMMER beginning to appear.
in Thor: Ragnarok, Hela wields it.|THE DARK QUEEN standing on a battlefield of golden shields and holding THE HAMMER high in one hand, her cape blowing, a fierce smile, an old golden palace behind her.
And if you're thinking that if Mjolnir isn't connected to Thor,|THE THUNDER GOD on the left and THE HAMMER floating on the right, a thick rope between them snapping in the middle, stormy clouds behind.
then how did Steve Rogers|THE SHIELD HERO swinging THE HAMMER above his head on a dusty battlefield, bright blue lightning running down from the clouds into it, his shield on the other arm.
or Jane Foster get Thor's lightning powers—|THE LIGHTNING WOMAN flying through dark storm clouds with THE HAMMER stretched out in front of her, blue lightning wrapped around her arm.
that's because of Mjolnir's enchantment:|An old one-eyed king with a long white beard and golden armour holding THE HAMMER close to his mouth and whispering to it, glowing golden light flowing from his breath into the metal.
"Whosoever holds this hammer, if he be worthy,|A long line of very different people waiting on a desert path to pull at THE HAMMER, stuck in a rock: a farmer, a wrestler, an old woman, a businessman, all straining or waiting.
shall possess the power of Thor."|One glowing hand closing around the handle of THE HAMMER, a gigantic bolt of blue lightning striking down from the sky, the rock below cracking with light.
So if any worthy person lifts Mjolnir,|An ordinary shy waitress in an apron easily lifting THE HAMMER from the floor of a diner, the big strong men at the counter staring with their mouths open.
they automatically get Thor's power.|The same waitress floating above the street outside the diner, now in silver armour and a red cape, blue lightning around her, looking at her own hands in amazement.
That's Mjolnir's own power,|A cutaway view inside THE HAMMER, its metal head opened like a machine, a tiny raging thunderstorm with clouds and lightning swirling inside.
not something it's borrowing from Thor.|THE THUNDER GOD and THE HAMMER standing far apart on two separate mountain peaks, each with its own lightning storm above, no lightning passing between them.'''
build("mjolnir_unworthy","Did Steve Become Unworthy",R,C,T,r"Marvel|Doom|\bThor\b|Loki|Mjolnir|Steve|Stark|Hela|Jane|Odin|Avengers|Rogers")
