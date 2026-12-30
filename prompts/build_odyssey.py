"""The Odyssey (Homer's poem) Explained: 2x2 grids, Big Three style. Original character designs. Ending follows Homer."""
import sys; sys.path.insert(0,"prompts")
from bigthree_grids import build
C={"THE KING":"sturdy man with thick curly dark brown hair and a short curly beard, a small scar above one knee, a deep sea-blue tunic with a cream wave pattern along the hem and a worn brown leather belt",
"THE QUEEN":"graceful woman with long black hair in one thick braid, a wine-red dress and a cream shawl, a thin silver headband",
"THE SON":"slim young man with short curly dark brown hair and no beard, an olive green tunic and a brown travel cloak",
"THE BEGGAR":"stooped man with thick curly dark brown hair under a ragged grey hood, a short curly beard, a torn grey cloak and a wooden stick",
"THE CREW":"tired sailors with short beards, plain cream and brown tunics and simple rope belts",
"THE GIANT":"enormous one-eyed giant with one big round yellow eye, messy moss-green hair, grey stony skin and a sheepskin cloth",
"THE SEA GOD":"colossal old man made partly of sea water, a long foaming white beard, a crown of coral and a three-pronged spear",
"THE ENCHANTRESS":"tall woman with wavy copper hair, a violet dress with golden leaf patterns, holding a small glowing green cup",
"THE ISLAND NYMPH":"gentle woman with long sea-green hair with white flowers, a pale yellow dress and bare feet",
"THE WISE GODDESS":"calm woman with short silver hair, a pale grey robe, a bronze helmet pushed back on her head and a small owl on her shoulder",
"THE SKY GOD":"huge old man with a cloud-like white beard and a white robe, small lightning bolts flickering around his fingers",
"THE RIVAL":"arrogant broad man with slicked black hair and a pointed beard, an expensive purple robe and many gold rings"}
R='''The Odyssey begins twenty years after the Trojan War.|HOOK: THE KING standing alone on a small wooden raft in the middle of a huge stormy sea at sunset, a gigantic one-eyed shadow and a giant wave rising behind him, a tiny warm light of a far-off island on the horizon.
Odysseus, the king of Ithaca, has still not returned home.|An empty wooden throne in a quiet stone hall, dust on the seat, a sea-blue cloak hanging over the armrest.
His wife, Penelope, is surrounded by powerful men who want to marry her|THE QUEEN standing still in the middle of a crowded hall, rich men in bright robes holding out gifts from every side.
and take over the kingdom.|THE RIVAL reaching for a golden crown lying on an empty throne, other rich men watching greedily.
Meanwhile, their son Telemachus refuses to believe his father is dead.|THE SON standing on a cliff at dawn, holding an old sea-blue cloak and looking out over the empty sea.
He travels to Sparta,|THE SON on the front of a small sailing ship arriving at a harbour below a mountain city with red roofs.
hoping to discover what happened to him.|THE SON sitting by a fire in a bright stone palace, listening closely to an old grey-haired king who points at a map of the sea.
The story then takes us back to the fall of Troy.|A great walled city at night with fires glowing behind its high stone walls, many ships on the beach in front.
Odysseus and his Greek soldiers finally conquer the city using a clever trick:|THE KING drawing a plan in the sand with a stick, soldiers in bronze helmets leaning in around him by torchlight.
the famous Trojan Horse.|A gigantic wooden horse on wheels standing in front of a tall city gate at sunrise, tiny people staring up at it.
They hide soldiers inside the enormous wooden structure,|A cutaway view of a giant wooden horse, soldiers sitting silently in the dark belly with their shields, a finger on one man's lips.
allowing them to enter Troy and destroy it from within.|Soldiers climbing down a rope from the belly of a giant wooden horse at night, the city square quiet, a torch lighting the open gate.
But after winning the war,|THE KING on a hill, looking back at a smoking walled city with a tired and thoughtful face.
Odysseus and his men begin their journey home.|Twelve wooden ships with cream sails leaving a sunny beach, THE KING at the front of the first one, THE CREW rowing.
Their first major encounter is with a terrifying Cyclops named Polyphemus,|THE GIANT stepping into the entrance of a cave at evening, sheep walking around his feet, tiny THE CREW looking up in terror.
who traps them inside his cave|THE GIANT pushing an enormous round rock in front of a cave entrance, the last strip of daylight falling on THE KING.
and starts eating the soldiers.|THE CREW pressed against a cave wall in fear, the huge shadow of THE GIANT with an open mouth on the rock above them, empty sandals on the floor.
Odysseus manages to blind the giant|THE KING and THE CREW lifting a long wooden pole with a glowing tip together, THE GIANT asleep on his back by a fire in the cave.
and escape by hiding beneath his sheep.|THE KING clinging to the woolly belly of a big sheep walking out of a cave, a giant stone-grey hand feeling along its back.
But before leaving, he reveals his real name,|THE KING standing at the back of a departing ship, shouting proudly towards the shore with one fist on his chest.
unaware that the Cyclops is the son of Poseidon,|THE GIANT kneeling on a cliff with a cloth over his eye, arms stretched to the sea, a huge face forming in the waves below.
the god of the sea.|THE SEA GOD rising out of the deep dark ocean, whales and ships tiny beside him.
Furious, Poseidon curses Odysseus,|THE SEA GOD pointing his three-pronged spear down at one small wooden ship, black clouds circling above.
making his journey home almost impossible.|An old sea map with one small ship, the straight path home torn away and a long tangled dotted line looping through whirlpools.
Soon, the crew encounters man-eating giants called the Laestrygonians,|Several huge wild giants with red clay-painted skin and bone necklaces standing on top of high cliffs around a narrow harbour, looking down hungrily.
who destroy most of their ships|Giant boulders crashing down from cliffs onto wooden ships in a narrow harbour, masts breaking and water splashing.
and kill nearly everyone aboard.|Broken planks, torn cream sails and floating helmets on quiet grey water in a narrow harbour, one single ship escaping in the distance.
The remaining survivors eventually reach the island of Circe,|One damaged ship pulled up on the beach of a green misty island, THE CREW looking at smoke rising from a stone house in the forest.
a powerful enchantress|THE ENCHANTRESS standing in the doorway of a stone house in a forest, tame wolves and lions lying at her feet.
who transforms Odysseus's men into pigs.|THE ENCHANTRESS lifting her glowing green cup, surprised pigs in cream and brown tunics sitting at a dinner table with overturned plates.
After confronting her,|THE KING standing firmly in front of THE ENCHANTRESS, holding a small white flower in one hand, her green cup spilled on the floor.
Odysseus manages to convince Circe to restore his crew.|THE CREW laughing and hugging each other on a stone floor, a few still with pig ears, THE ENCHANTRESS smiling beside THE KING.
But their troubles continue. Storms,|A small wooden ship climbing an enormous dark wave, lightning above, THE KING holding on to the steering oar.
dangerous sea monsters|A ship passing between a giant whirlpool and a cliff cave with six long snake-like necks reaching out of it.
and the wrath of the gods|A lightning bolt splitting the mast of a small wooden ship, a huge angry cloud face above it.
gradually destroy the remaining crew|A row of empty rowing benches on a broken ship, oars drifting away on the dark water.
until Odysseus is the only survivor.|THE KING lying exhausted on a single broken mast in the middle of an endless calm sea at sunrise.
He eventually washes ashore on an island ruled by Calypso,|THE KING lying on a white beach with palm trees, THE ISLAND NYMPH kneeling beside him with a bowl of water.
who falls in love with him|THE ISLAND NYMPH putting a crown of white flowers on the head of THE KING in a cave full of vines, she smiles, he looks away sadly.
and keeps him there for seven years.|THE KING sitting alone on a rock by the sea at sunset, seven long scratch marks carved into the stone beside him.
Meanwhile, the goddess Athena intervenes|THE WISE GODDESS walking through a hall above the clouds with a determined face, the owl spreading its wings.
and convinces Zeus to allow Odysseus to return home.|THE WISE GODDESS speaking to THE SKY GOD on a throne of clouds, both looking down at a tiny island through a gap in the clouds.
After escaping Calypso,|THE KING pushing a homemade wooden raft into the waves, THE ISLAND NYMPH waving sadly from the beach.
Odysseus finally reaches Ithaca.|THE KING kneeling on a rocky beach at dawn and pressing both hands into the sand, olive trees and a small stone palace on the hill above.
However, his kingdom has changed completely.|A once beautiful stone palace courtyard full of spilled wine, broken jars and sleeping drunk guests, one old dog lying by the gate.
His wife is being pressured to remarry,|THE QUEEN at a large weaving loom at night by candlelight, long shadows of waiting men falling through the doorway.
and a powerful suitor named Antinous is plotting against his family.|THE RIVAL whispering to two men at a dark table, a small wooden figure of a young man lying knocked over in front of them.
Disguised as a beggar, Odysseus secretly returns to his palace|THE BEGGAR walking through a palace gate past laughing rich men, his eyes sharp under the hood, an old dog lifting its head.
and reunites with his son.|THE BEGGAR with his hood pushed back hugging THE SON tightly in a small wooden hut, both in tears, warm firelight.
Penelope then announces a challenge:|THE QUEEN standing at the top of a stone staircase, holding a huge old wooden bow in front of a silent crowd of men.
she will marry whoever can string her husband's legendary bow|A close view of a huge old polished wooden bow with an unattached string lying on a table, many hands reaching for it.
and shoot an arrow through a row of axe heads.|A long straight row of twelve standing axes in a stone hall, seen through the ring-shaped holes in their heads towards a far target.
Every suitor fails.|THE RIVAL red-faced and sweating, trying to bend a huge wooden bow, exhausted rich men lying on the floor behind him.
But the disguised Odysseus completes the challenge effortlessly,|THE BEGGAR calmly drawing a huge wooden bow, an arrow flying straight through a row of axe rings, shocked faces behind him.
revealing his true identity.|A torn grey cloak falling to the floor, THE KING standing tall underneath with the huge wooden bow in his hand, light pouring in behind him.
Together with Telemachus, he defeats the suitors and reclaims his home.|THE KING and THE SON standing back to back in a stone hall with a bow and a shield, rich men in bright robes running away and dropping their cups.
But Penelope still isn't sure it's really him.|THE QUEEN standing at a distance from THE KING in a quiet hall, looking at him carefully with folded hands.
So she tests him with a secret only they know:|THE QUEEN pointing down a corridor to a closed bedroom door, THE KING turning around in surprise.
their bed is carved from a living olive tree, and it can never be moved.|A wooden bed whose post is a thick living olive tree trunk growing up through the floor, green branches spreading under the ceiling.
Odysseus knows the answer, and after twenty years, they are finally together.|THE KING and THE QUEEN hugging tightly in warm golden morning light, an olive branch above them.
The families of the suitors come for revenge,|A crowd of angry men with torches and spears marching up a hill of olive trees, THE KING and THE SON waiting at the top.
but Athena steps in and brings peace to Ithaca.|THE WISE GODDESS standing between two groups of men on a green hill with raised hands, spears and shields falling into the grass.
And that is the story|THE KING, THE QUEEN and THE SON sitting together on a palace terrace, looking at the calm evening sea.
of The Odyssey.|An old blind poet with a white beard playing a small wooden lyre by a fire at night, children listening, a ship and waves forming in the smoke.'''
L=[l.split("|")[0].split("~")[0] for l in R.split("\n")]; print(len(L),"scenes")
P=[1,4,7,8,12,14,15,19,24,27,32,37,40,42,44,47,49,52,53,56,60,62,64]; T="";a=0
for p in sorted(set(P)): T+=" ".join(L[a:p])+"\n\n"; a=p
build("odyssey_explained","The Odyssey Explained",R,C,T.strip()+"\n",r"Odysseus|Penelope|Telemachus|Antinous|Circe|Calypso|Athena|Zeus|Poseidon|Polyphemus|Cyclops|Troy|Trojan|Ithaca")
