"""Avengers Doomsday Explained: 2x2 grids in the Big Three style. The title is a spoken line, so it has its own scene. No CTA in the script."""
import sys; sys.path.insert(0,"prompts")
from bigthree_grids import build
T=" ".join("""Avengers Doomsday Explained..
The movie opens with the X-Men universe facing destruction as Deadpool and Wolverine attempt to stop an incoming universe from colliding with theirs. But during the chaos, Tobey Maguire's Spider-Man is killed, and an entire universe is destroyed.
Meanwhile, Reed Richards discovers that multiple Earths are colliding, an event known as an Incursion. Desperate to stop it, he approaches Doctor Doom, his former scientific collaborator.
But there's another surprise: Steve Rogers is alive, living peacefully with Peggy Carter and their son, James, in the Fantastic Four's universe. Their arrival there, however, unknowingly triggered the disaster that killed Doom's family.
Soon, Doom brings together the Avengers, Fantastic Four and X-Men, proposing a plan to save the remaining universes using three massive plasma cannons.
But while the heroes work together, Thor and Steve discover the horrifying truth: Doom murdered Loki and stole the World Heart, causing the multiverse to collapse.
And Doom has no intention of saving everyone.
He takes control of the cannons and destroys the X-Men universe. Even worse, Scott Lang sacrifices himself trying to stop the destruction.
The surviving heroes regroup for one final battle in Latveria. Thor receives the Odin-Force, while Shang-Chi, Magneto and Sentry attempt to hold the remaining universes apart.
But Doom is far too powerful.
He defeats the heroes, captures Reed Richards and reveals an entire collection of imprisoned superheroes, including Scarlet Witch.
Then comes the biggest shock: when Thor removes Doom's mask, he sees a face identical to Tony Stark. Distracted, Thor is killed.
Doom then sacrifices Steve and Peggy's son, James, to complete his spell.
The two remaining universes collide, and Doom creates an entirely new reality called Battleworld, where he rules as God Emperor.
Reed and the Fantastic Four become his servants, while Steve is forced into gladiatorial combat.
But just when everything seems lost, a spaceship crashes onto Battleworld.
And inside it? Another version of Tony Stark.
And that's where Avengers: Doomsday ends, setting the stage for Avengers: Secret Wars.""".split())
C={"THE MASKED KING":"tall man in full grey metal armour and a grey metal face mask, long dark green hooded cloak, always the same outfit",
"THE SHIELD HERO":"tall athletic man with short neat blond hair, plain dark blue combat suit, plain round steel shield",
"THE INVENTOR":"man with short dark hair and a neat dark goatee, dark red jacket",
"THE MAGNET LORD":"older man with a dark red metal helmet, white hair showing at the sides, long purple cape",
"THE CLAW HERO":"stocky man with two pointed tufts of black hair, thick sideburns, yellow and blue suit, three long metal claws on each hand",
"THE RED FIGHTER":"slim man in a full red suit and full red mask with two black eye patches",
"THE WALL CLIMBER":"slim man in a red and blue suit, full red mask with two large white eye shapes and thin dark lines",
"THE TINY HERO":"man in a rounded silver helmet and a red and black suit",
"THE THUNDER GOD":"muscular man with long blond hair and short beard, dark armour, red cape, short square hammer",
"THE TRICKSTER":"slim pale man with black shoulder-length hair, dark green and gold robe, thin gold circlet with two small horns",
"THE STRETCH SCIENTIST":"slim man with short brown hair and white streaks at the temples, plain light blue suit with a black belt, very long stretchy arms",
"THE BLUE TEAM":"woman with long straight blonde hair, young man with short blond hair, and a huge man made of orange rocks, the two humans in plain light blue suits with black belts",
"THE BRUNETTE":"woman with wavy chin-length brown hair and red lipstick, 1950s dark blue dress",
"THE LITTLE BOY":"small boy of about seven with neat blond hair, striped jumper and brown shorts",
"THE RING FIGHTER":"athletic man with short black hair, dark red jacket, five glowing gold rings on each forearm",
"THE GOLDEN MAN":"tall man with shoulder-length light hair, plain gold suit, dark blue cape, bright golden glow around him",
"THE RED SORCERESS":"woman with long wavy auburn hair, dark red cloak and a pointed dark red headpiece, soft red glow around her hands"}
R='''Avengers Doomsday Explained..|HOOK: THE MASKED KING standing huge in dark space with one armoured hand around two planet Earths that are about to touch, a small row of heroes in silhouette on a cliff looking up at him.
The movie opens with the X-Men universe facing destruction|A grand old mansion school on a green lawn, a second giant Earth filling the red sky above it, students running out of the doors and roof tiles lifting into the air.
as Deadpool and Wolverine attempt to stop|THE RED FIGHTER and THE CLAW HERO running side by side across a cracking lawn towards a blinding light, THE RED FIGHTER pointing ahead, THE CLAW HERO growling.
an incoming universe from colliding with theirs.|THE CLAW HERO and THE RED FIGHTER on a rooftop, both pushing with all their strength against the glowing curved edge of a gigantic planet coming down from the sky.
But during the chaos, Tobey Maguire's Spider-Man is killed,|A torn red mask with two large white eye shapes lying on broken rooftop stones in the rain, thin white threads drifting in the wind, a dark city skyline behind.
and an entire universe is destroyed.|A giant glass bubble holding a galaxy shattering in dark space, stars and pieces of planets spilling out and turning into grey dust.
Meanwhile, Reed Richards discovers that multiple Earths are colliding,|THE STRETCH SCIENTIST in a 1960s style laboratory, his long arms reaching to three round screens at once, each showing two planet Earths touching, his face shocked.
an event known as an Incursion.~INCURSION|A chalkboard covered with drawings of two circles moving into each other, the hand of THE STRETCH SCIENTIST underlining the big word "INCURSION".
Desperate to stop it, he approaches Doctor Doom,|THE STRETCH SCIENTIST, tired and small, standing with a folder of notes at the bottom of tall stone steps, THE MASKED KING looking down at him from the castle door.
his former scientific collaborator.|An old framed photo on a dusty desk of THE STRETCH SCIENTIST laughing beside a young man in a dark green lab coat whose face is turned away, glass beakers around them.
But there's another surprise: Steve Rogers is alive,|THE SHIELD HERO opening the front door of a cosy house and smiling into the morning sun, a coffee mug in his hand, his shield leaning on the wall behind him.
living peacefully with Peggy Carter and their son, James,|THE SHIELD HERO, THE BRUNETTE and THE LITTLE BOY having a picnic on a sunny garden lawn, the boy riding on the hero's shoulders, everyone laughing.
in the Fantastic Four's universe.|THE BLUE TEAM waving from the roof of a round white 1960s tower, flying cars and curved futuristic buildings in the bright city around them.
Their arrival there, however,|THE SHIELD HERO and THE BRUNETTE stepping hand in hand out of a round glowing doorway of light onto a quiet retro-future street, looking around with hopeful faces.
unknowingly triggered the disaster|A long thin crack of red light spreading from the footprints of THE SHIELD HERO across the street and up into the sky, THE SHIELD HERO walking on without noticing.
that killed Doom's family.|THE MASKED KING kneeling alone in the rain in a ruined castle hall, an empty wooden cradle and a fallen family portrait in front of him, his head bowed.
Soon, Doom brings together the Avengers, Fantastic Four and X-Men,|THE MASKED KING at the head of a huge round stone table, THE THUNDER GOD, THE STRETCH SCIENTIST and THE CLAW HERO sitting around it and looking at each other with suspicion.
proposing a plan to save the remaining universes|THE MASKED KING presenting a glowing green model of three galaxy bubbles held safely apart by beams of light, the heroes' faces lit up in the dark room.
using three massive plasma cannons.|Three gigantic metal cannons standing on a rocky mountain top and pointing at the sky, blue energy glowing in their barrels, tiny workers at their feet for scale.
But while the heroes work together,|THE STRETCH SCIENTIST, THE MAGNET LORD and THE TINY HERO building one giant cannon together, metal plates floating through the air, sparks flying, all of them smiling.
Thor and Steve discover the horrifying truth:|THE THUNDER GOD and THE SHIELD HERO holding a torch in a secret stone chamber under a castle, their faces frozen in shock, green light shining on them from something out of view.
Doom murdered Loki|A thin gold circlet with two small horns lying broken on cold stone steps, a dark green robe beside it, the long shadow of THE MASKED KING falling over them.
and stole the World Heart,|THE MASKED KING pulling a huge glowing golden crystal heart out of the trunk of a gigantic tree made of light, the branches of the tree going dark.
causing the multiverse to collapse.|A gigantic tree of light in space with glowing galaxy bubbles as fruit, its branches turning grey and the bubbles falling and bursting one after another.
And Doom has no intention of saving everyone.|THE MASKED KING calmly sweeping most of the small galaxy bubbles off a stone table with his arm, only two bubbles left standing in front of him.
He takes control of the cannons|THE MASKED KING at a big control desk with both hands on two heavy levers, green light spreading along thick cables to three giant cannons outside the window.
and destroys the X-Men universe.|Three beams of green light hitting one glowing galaxy bubble in space, the bubble cracking apart, a small mansion school floating away in the dust.
Even worse, Scott Lang sacrifices himself|THE TINY HERO, shrunk as small as an ant, flying bravely into the glowing blue barrel of a giant cannon, his small shape dark against the bright light.
trying to stop the destruction.|One giant cannon bursting open in a blast of blue light on the mountain top, a single rounded silver helmet rolling down the rocks in front.
The surviving heroes regroup|THE SHIELD HERO, THE THUNDER GOD, THE CLAW HERO and THE STRETCH SCIENTIST, dusty and tired, standing around a small campfire in a ruined hall and stacking their hands together.
for one final battle in Latveria.~LATVERIA|A dark mountain kingdom with a huge black castle under a stormy green sky, a line of heroes marching up the road past a stone sign reading "LATVERIA".
Thor receives the Odin-Force,|THE THUNDER GOD rising into the air with arms spread wide, golden light pouring down on him from the clouds, golden lightning around his hammer, his eyes glowing.
while Shang-Chi, Magneto and Sentry|THE RING FIGHTER, THE MAGNET LORD and THE GOLDEN MAN standing side by side on a high cliff with their hands raised, gold rings, purple energy and golden light around them.
attempt to hold the remaining universes apart.|THE GOLDEN MAN floating between two gigantic planet Earths with one hand on each, pushing them apart, glowing gold rings and bent metal beams helping to hold the gap.
But Doom is far too powerful.|THE MASKED KING walking calmly through a storm of lightning, fire and energy beams that bend away around him without touching his cloak.
He defeats the heroes,|THE MASKED KING standing on the castle steps with a wave of green energy spreading out from him, THE CLAW HERO, THE RING FIGHTER and THE SHIELD HERO thrown backward through the air.
captures Reed Richards|THE STRETCH SCIENTIST with his long stretchy arms tied in a big knot around a stone pillar with glowing green chains, THE MASKED KING standing in front of him.
and reveals an entire collection of imprisoned superheroes,|THE MASKED KING pulling back a heavy curtain from a gigantic hall of tall glass tubes filled with green light, a different costumed hero asleep inside each one.
including Scarlet Witch.|Close-up of THE RED SORCERESS asleep inside a tall glass tube, her long hair floating, a faint red glow around her hands pressing against the green light.
Then comes the biggest shock:|THE SHIELD HERO, THE BRUNETTE and THE CLAW HERO in a dark throne room, all staring at the same point out of view with wide eyes and open mouths, lightning flashing in the windows.
when Thor removes Doom's mask,|THE THUNDER GOD tearing the grey metal mask away from the head of THE MASKED KING, seen from behind, the green hood falling back and short dark hair showing.
he sees a face identical to Tony Stark.|Two halves of one face side by side: the left half THE INVENTOR in his dark red jacket, the right half the very same face with the same goatee, a scar and a dark green hood.
Distracted, Thor is killed.|A short square hammer falling from an open hand onto cracked stone, a torn red cape settling beside it, the last small golden sparks fading in the dark.
Doom then sacrifices Steve and Peggy's son, James,|THE LITTLE BOY, unhurt, standing inside a circle of soft white light on a castle floor and looking back, THE SHIELD HERO and THE BRUNETTE reaching for him from behind a wall of green energy.
to complete his spell.|THE MASKED KING with both arms raised above a huge glowing green circle on the floor, green light shooting straight up through the broken castle roof into the sky.
The two remaining universes collide,|Two giant planet Earths crashing into each other in space, a bright white line of light bursting out where they touch, cities and mountains breaking off.
and Doom creates an entirely new reality called Battleworld,~BATTLEWORLD|THE MASKED KING pressing broken pieces of different lands together into one round patchwork planet, desert, jungle, ice and city side by side, a stone plaque on its stand reading "BATTLEWORLD".
where he rules as God Emperor.|THE MASKED KING, now in a long white cloak and hood, on a colossal stone throne above the clouds, endless crowds kneeling far below him in golden light.
Reed and the Fantastic Four become his servants,|THE STRETCH SCIENTIST carrying a tray with a goblet and THE BLUE TEAM sweeping the steps in front of a giant stone throne, plain metal collars around their necks, their heads bowed.
while Steve is forced into gladiatorial combat.|THE SHIELD HERO in worn leather gladiator armour in the middle of a huge sandy arena, facing a giant armoured beast, a roaring crowd in the stone seats.
But just when everything seems lost,|THE SHIELD HERO kneeling exhausted in the sand of an empty arena at dusk, leaning on his cracked shield, one small bright light appearing in the dark sky above him.
a spaceship crashes onto Battleworld.|A sleek silver spaceship smashing into a desert next to a jungle and an ice field, a long trail of fire and smoke behind it, sand flying high.
And inside it?|The door of a smoking crashed spaceship slowly opening, bright white light and steam pouring out, only the dark shape of a man visible inside.
Another version of Tony Stark.|THE INVENTOR stepping out of a crashed spaceship with a small confident smile, brushing dust from his jacket, a round blue light glowing on his chest.
And that's where Avengers: Doomsday ends,|A crowded dark cinema from behind, a glowing patchwork planet on the big screen, people with their hands on their heads and popcorn falling to the floor.
setting the stage for Avengers: Secret Wars.|THE INVENTOR and THE MASKED KING facing each other on two cliffs above a patchwork planet, the same face shape in shadow, armies of heroes gathering behind both of them.'''
build("doomsday_explained","Avengers Doomsday Explained",R,C,T,r"Marvel|Doom|\bThor\b|Loki|Magneto|Steve|Stark|Wolverine|Deadpool|Avengers|Spider|Reed|Scott|Peggy|Sentry|stick")
