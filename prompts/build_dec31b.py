"""Doomsday fan theories: is Spider-Man alive, and Doom as Infamous Iron Man. 2x2 grids in the Big Three style."""
import sys; sys.path.insert(0,"prompts")
from bigthree_grids import build
GUY="young man with big curly black hair, teal-grey button-up shirt with rolled sleeves, black jeans"
C={"THE MASKED KING":"tall man in full grey metal armour and a grey metal face mask, long dark green hooded cloak, no crown, always the same outfit",
"THE WALL CLIMBER":"slim man in a bright red and blue suit, full red mask with two large white eye shapes and thin dark lines",
"THE YOUNG CLIMBER":"short slim teenage hero in a red and black suit, full red mask with two round white eye shapes, clearly a different suit from the red and blue one",
"THE MAGNET LORD":"older man with a dark red metal helmet, white hair showing at the sides, long purple cape",
"THE CLAW HERO":"stocky man with two pointed tufts of black hair, thick sideburns, yellow and blue suit, three long metal claws on each hand",
"THE RED FIGHTER":"slim man in a full red suit and full red mask with two black eye patches",
"THE THUNDER GOD":"muscular man with long blond hair and short beard, dark armour, red cape",
"THE STRETCH SCIENTIST":"slim man with short brown hair and white streaks at the temples, plain light blue suit with a black belt",
"THE INVENTOR":"man with short dark hair and a neat dark goatee, dark red jacket",
"THE RED ARMOUR":"hero in shiny dark red and gold metal armour, closed gold faceplate, small round white light on the chest",
"THE GREY ARMOUR":"hero in plain matte grey metal armour with a closed grey faceplate, small round white light on the chest, long dark green hood and cape over it",
"THE HEALED KING":"man with neat swept-back brown hair and a smooth clean face, dark green tunic, no mask",
"THE ROCK MAN":"huge friendly man made of orange rocks, plain dark blue trousers",
"THE RED DEVIL":"tall thin devil with red skin, long black hair, pointed chin and a dark red high-collared cape",
"THE GUY":GUY}
BAN=r"(?i)spider|tobey|peter|parker|wolverine|deadpool|magneto|doom|stark|tony|thor|marvel|mcu|rdj|downey|holland|reed|richards|mephisto|shield agent|s\.h\.i|iron man|avenger|the thing\b"
T1=" ".join('''The Spider-Man you all got emotional watching die at the start of Doomsday might not even be dead. Because the movie starts with Tobey's Spider-Man, who goes up against Wolverine and Deadpool alone to save his Earth. But at the end, he loses to Magneto, falls down, and Magneto sets off a bomb that destroys his entire Earth. Seeing that, everyone in the theater felt like, "Okay, that's it, the story's over." But there is still a twist. When that Earth broke apart, Wolverine and Deadpool were also on that same Earth, and neither of them died. Instead, we later find out that Doom kept them frozen in stasis in his castle. So think about it: if Doom can pull Wolverine and Deadpool out of that Earth, why couldn't he pull Spider-Man and his villains out too? Still, hold on and don't get excited too soon, because the frozen Spider-Man we see in Doom's castle is, according to reports, the Tom Holland Spider-Man, not Tobey's. Now, a lot of fans are assuming Marvel has left the door open for Tobey in Secret Wars, and besides, this wasn't the main-universe Tobey anyway—but Marvel hasn't confirmed anything yet. Whether it's Secret Wars or something else, the answer is hidden in the comics, because in the comics' Secret Wars too, when the last two Earths collided, everything was wiped out. And some heroes escape on a life raft, where Peter is also hiding on a ship. Eight years later, he comes out beyond Battleworld, and he isn't alone there—there are other Peter Parkers alive on Battleworld too. Looking at all of this, only one thing makes sense: pop-culture movies follow one rule—the world can end, but our Spider-Man never does. Still, tell me: the Doom who saved Wolverine—do you think he really would have let his Spider-Man die?'''.split())
R1='''The Spider-Man you all got emotional watching die|HOOK: THE WALL CLIMBER falling backward through a burning orange sky towards the viewer, one hand stretched up, a giant planet Earth cracking apart right behind him.
at the start of Doomsday|A row of people in a dark cinema crying and hugging each other, tissues and popcorn everywhere, warm orange light from the screen on their faces.
might not even be dead.|Close-up of a red gloved hand with thin dark lines bursting up out of grey rubble and dust, its fingers wide open, a single beam of light falling on it.
Because the movie starts with Tobey's Spider-Man,|THE WALL CLIMBER crouching on the edge of a tall city rooftop at sunrise, looking out over the skyscrapers, long shadows on the streets below.
who goes up against Wolverine and Deadpool alone|THE WALL CLIMBER standing alone in the middle of a wide empty city avenue, facing THE CLAW HERO and THE RED FIGHTER, who stand side by side ready to fight.
to save his Earth.|THE WALL CLIMBER with his feet dug in and both arms stretched out, holding a small glowing planet Earth together with thick white webbing.
But at the end, he loses to Magneto,|THE MAGNET LORD floating high above a city street and throwing a storm of bent metal beams and cars at THE WALL CLIMBER, who is knocked backward through the air.
falls down,|THE WALL CLIMBER lying on his side on a cracked street, trying to push himself up on one arm, his suit dusty, smoke drifting around him.
and Magneto sets off a bomb|THE MAGNET LORD raising one hand over a huge round metal bomb glowing bright orange through its seams, his purple cape flying in the wind.
that destroys his entire Earth.|Planet Earth seen from space exploding into huge burning pieces, a bright white and orange flash at its centre, the moon lit up beside it.
Seeing that, everyone in the theater felt like,|A packed cinema seen from the front, every person frozen with an open mouth, one man with his popcorn box tipped over in his lap.
"Okay, that's it, the story's over."|THE GUY standing up in a cinema row and sadly putting on his coat, wiping one eye, the big screen behind him completely black.
But there is still a twist.|THE GUY spinning around on the cinema stairs with wide eyes and one finger raised, a bright beam from the projector hitting him from behind.
When that Earth broke apart,|A city street splitting into floating chunks of road and buildings, cars and lamp posts drifting upward into a red sky.
Wolverine and Deadpool were also on that same Earth,|THE CLAW HERO and THE RED FIGHTER standing back to back on one small floating piece of street while everything around them breaks apart.
and neither of them died.|THE RED FIGHTER sitting on a rock with both thumbs up beside THE CLAW HERO, who rolls his eyes with folded arms, both covered in dust and smoke.
Instead, we later find out|THE GUY pushing open a huge heavy castle door just a little and peeking inside, cold blue light shining out onto his surprised face.
that Doom kept them frozen in stasis in his castle.|THE CLAW HERO and THE RED FIGHTER standing with closed eyes inside two tall glass tubes filled with icy blue light, THE MASKED KING looking at them in a dark stone hall.
So think about it:|THE GUY sitting cross-legged on the floor and tapping the side of his head, a glowing light bulb floating above his curly hair.
if Doom can pull Wolverine and Deadpool out of that Earth,|THE MASKED KING reaching one giant armoured arm through a round green glowing portal and lifting THE CLAW HERO and THE RED FIGHTER out of a burning planet.
why couldn't he pull Spider-Man|THE MASKED KING standing beside a green glowing portal and stretching his open hand towards THE WALL CLIMBER, who is falling through the smoke on the other side.
and his villains out too?|Four villains in silhouette inside four dark glass tubes: one with four long metal arms, one on a flying glider, one made of sand, one crackling with yellow electricity.
Still, hold on and don't get excited too soon,|THE GUY holding up both palms to stop a cheering crowd of fans in front of him, a party popper going off by accident behind him.
because the frozen Spider-Man we see in Doom's castle|THE YOUNG CLIMBER standing still inside one tall glass tube full of icy blue light in a dark castle hall, frost on the glass, green torches on the walls.
is, according to reports, the Tom Holland Spider-Man, not Tobey's.|THE GUY holding up a small photo of THE YOUNG CLIMBER in one hand and a small photo of THE WALL CLIMBER in the other, comparing them with raised eyebrows.
Now, a lot of fans are assuming|A group of fans squeezed around one laptop in a messy bedroom at night, pointing at the screen and arguing excitedly, pizza boxes on the floor.
Marvel has left the door open for Tobey in Secret Wars,|A single tall door standing half open in dark empty space, warm golden light pouring out, the shadow of THE WALL CLIMBER stretching across the floor from the doorway.
and besides, this wasn't the main-universe Tobey anyway|THE WALL CLIMBER in the middle of a hall of tall mirrors, every mirror showing a slightly different version of him in a different pose.
—but Marvel hasn't confirmed anything yet.|An empty press stage with a wooden podium and many microphones, nobody standing there, a bored reporter in the front row resting his chin on his hand.
Whether it's Secret Wars or something else,|THE GUY standing at a fork in a misty forest path, looking at two blank wooden signs that point in opposite directions.
the answer is hidden in the comics,|THE GUY on his knees in front of a wooden chest full of old comic books, holding one open while golden light shines up out of its pages.
because in the comics' Secret Wars too,~SECRET WARS|A thick old comic book lying on a wooden desk, its cover showing two planets about to touch and the title "SECRET WARS", a lamp shining on it.
when the last two Earths collided,|Two giant planet Earths crashing into each other in dark space, a bright line of white fire where they touch.
everything was wiped out.|A completely white empty world with a few last pieces of buildings, trees and roads crumbling into dust and blowing away.
And some heroes escape on a life raft,|A round silver spaceship flying away from a wall of white fire in space, the small faces of several heroes pressed against its round windows.
where Peter is also hiding on a ship.|THE WALL CLIMBER curled up behind metal crates in a dark spaceship storage room, peeking out with one finger over his mask where his lips would be.
Eight years later,~8 years|A dusty cracked calendar hanging on a metal spaceship wall covered with cobwebs, a big page reading "8 years", a thin beam of light falling on it.
he comes out beyond Battleworld,|THE WALL CLIMBER stepping out of an open silver spaceship hatch and shading his eyes, looking at a strange planet stitched together from desert, jungle, ice and city.
and he isn't alone there|THE WALL CLIMBER turning around in surprise in a lively market street, noticing the long shadow of another masked figure in the same pose beside his own.
—there are other Peter Parkers alive on Battleworld too.|A row of masked web heroes in different suits hanging upside down from one long web and waving: one all black, one white with a hood, one red and gold, one in an old knight's costume.
Looking at all of this, only one thing makes sense:|THE GUY in front of a cork board full of blank photos and red string, all the strings leading to one glowing point that he taps with his finger.
pop-culture movies follow one rule|A big old golden rule book lying open on a red velvet cushion under a spotlight in a cinema hall, film reels standing beside it.
—the world can end,|A tiny broken planet lying on the ground like a smashed snow globe in the dark, its last lights going out one by one.
but our Spider-Man never does.|THE WALL CLIMBER swinging on a white web straight towards the viewer between glowing skyscrapers at sunset, one arm stretched forward, full of energy.
Still, tell me:|THE GUY sitting on a sofa and leaning towards the viewer, holding out a microphone with a curious smile.
the Doom who saved Wolverine|THE MASKED KING walking out of thick smoke and flames carrying THE CLAW HERO asleep in his arms, his green cloak glowing at the edges.
—do you think he really would have let|Close-up of THE MASKED KING seen from the side in deep shadow, one hand resting on a glass tube that is completely covered in frost.
his Spider-Man die?|A dark castle hall with a long row of glass tubes, all of them cold and blue, only the very last one glowing warm red with the silhouette of THE WALL CLIMBER inside.'''

T2=" ".join('''Our Doctor Doom has become Iron Man, and this isn't some fan theory—Marvel actually set this up ten years ago. Because in Doomsday, when Thor takes off Doom's mask and sees the face underneath, Thor says just one word: "Stark." Half the people thought, "Oh, the MCU just found an expensive workaround to bring RDJ back as Iron Man." But in the comics, that path goes somewhere completely different. In the 2015 Secret Wars too, Doom lost after becoming a god, but Reed Richards didn't kill him. He fixed Doom's ruined face and gave him a chance to become a hero. After that, following the Civil War II storyline, Tony went into a coma, so Doom took the Iron Man suit, painted it gray, put a hood over it, and out stepped the world's most notorious Iron Man—the Infamous Iron Man. Now, who's going to trust this guy that fast? "Oh, he's our hero now? Doctor Doom himself?" Because of that, to find out what was going on, S.H.I.E.L.D. sent The Thing to catch the Infamous Iron Man—and even Mephisto, the devil himself, showed up disguised as Reed Richards, just to check if Doom had actually turned over a new leaf. So think about how many sins he must have committed for even the devil in Hell to get stressed out like, "Bro, what lane did you just get into?" And then what? At the end, while saving Tony, Doom's newly healed face got ruined again. Meaning the day he truly became a hero—genuinely became a hero—was the very day his face was ruined again. And now, looking at the MCU with that in mind, Doom already has Tony's face, so the theory that comes out of this is that Doom will lose in Secret Wars, not die. And Tony, coming out of that pod, could fall in that battle again—so after that, the world would need a new Iron Man, who would be Doom, after his redemption, as the Infamous Iron Man. As a result, RDJ would stay, and his suit would stay too, just with someone else inside it. So if the man who killed Thor says "I am Iron Man" tomorrow, are you going to clap—or curse him out?'''.split())
R2='''Our Doctor Doom has become Iron Man,|HOOK: THE MASKED KING standing in a dark workshop with a glowing white light in the middle of his chest, pieces of dark red and gold armour flying in from all sides and locking onto his arms.
and this isn't some fan theory|THE GUY sweeping a messy pile of blank fan drawings and red string off a table with one arm, a serious look on his face.
—Marvel actually set this up ten years ago.~10 years ago|THE GUY digging an old metal time capsule out of the ground at night, golden light glowing from inside it, a paper tag on its lid reading "10 years ago".
Because in Doomsday, when Thor takes off Doom's mask|THE THUNDER GOD holding THE MASKED KING by the collar on a ruined battlefield and pulling the grey metal mask away, blinding white light hiding the face behind it.
and sees the face underneath,|Close-up of the shocked face of THE THUNDER GOD, the empty grey metal mask in his hand, rain and lightning behind him.
Thor says just one word: "Stark."|THE THUNDER GOD frozen with his mouth slightly open in front of the unmasked king, seen from behind: the man in grey armour and green cloak shows only the back of his short dark hair.
Half the people thought,|A cinema audience split exactly in half: the left half whispering to each other with doubtful faces, the right half staring at the screen in shock.
"Oh, the MCU just found an expensive workaround|A film producer in a suit pushing a wheelbarrow overflowing with gold coins through the gates of a film studio, sweating.
to bring RDJ back as Iron Man."|A long red carpet with flashing cameras leading to a glass display case that holds THE RED ARMOUR standing empty and still, fans cheering behind ropes.
But in the comics, that path goes|THE GUY walking along a road made of giant open comic book pages, stepping over the edge of a drawn panel.
somewhere completely different.|The same comic page road suddenly bending away from a sunny city and leading into a dark misty valley with a distant green castle, THE GUY standing at the bend.
In the 2015 Secret Wars too,~2015|A thick dusty comic book lying open on a wooden table beside a small desk calendar reading "2015", green light and tiny lightning rising from the pages.
Doom lost after becoming a god,|THE MASKED KING on his knees in front of his own broken giant throne in the clouds, golden light leaving his body and floating up into the sky.
but Reed Richards didn't kill him.|THE STRETCH SCIENTIST standing over THE MASKED KING, who is on his knees, and lowering his glowing fist, holding out an open hand to help him up instead.
He fixed Doom's ruined face|THE STRETCH SCIENTIST gently touching the grey metal mask of THE MASKED KING with a warm golden glow, the mask cracking open and smooth skin showing underneath.
and gave him a chance to become a hero.|THE HEALED KING standing at a sunny castle window and touching his own smooth cheek in wonder, the old grey metal mask lying on the windowsill.
After that, following the Civil War II storyline,|Two groups of heroes running at each other across a wide airport field, seen from the side, dust flying, their faces angry.
Tony went into a coma,|THE INVENTOR lying asleep inside a clear glass medical pod in a quiet blue hospital room, soft white light on his chest, a chair with flowers beside him.
so Doom took the Iron Man suit,|THE HEALED KING standing in a dark workshop in front of THE RED ARMOUR on its stand, one hand reaching out to touch its shoulder.
painted it gray,|THE HEALED KING spraying plain grey paint over a suit of red and gold metal armour, half of it already grey, paint cans on the floor.
put a hood over it,|THE HEALED KING pulling a long dark green hooded cape over the shoulders of an empty matte grey suit of armour in a workshop, warm lamp light.
and out stepped the world's most notorious Iron Man|THE GREY ARMOUR stepping out of a tall garage door full of white smoke, bright light behind him, his green cape flowing.
—the Infamous Iron Man.|THE GREY ARMOUR flying between city skyscrapers at dusk straight towards the viewer, white light under his boots, the green cape streaming behind him.
Now, who's going to trust this guy that fast?|THE GREY ARMOUR politely holding out his hand on a city pavement while a whole crowd of people leans away from him with suspicious faces.
"Oh, he's our hero now? Doctor Doom himself?"|THE GUY pointing with both hands at a huge city billboard showing THE GREY ARMOUR in a proud hero pose, his mouth wide open in disbelief.
Because of that, to find out what was going on,|A dark secret control room full of agents in plain black suits, all staring at a wall of screens that show THE GREY ARMOUR flying over a city.
S.H.I.E.L.D. sent The Thing|THE ROCK MAN in a dark blue coat walking down the ramp of a big black aircraft, cracking his huge stone knuckles, agents standing behind him.
to catch the Infamous Iron Man|THE ROCK MAN jumping off a rooftop with both arms open to grab THE GREY ARMOUR, who swerves away in the air just in time.
—and even Mephisto, the devil himself,|THE RED DEVIL sitting on a throne of black rock surrounded by rivers of glowing lava, his chin on his hand, a sly smile.
showed up disguised as Reed Richards,|THE RED DEVIL pulling a lifelike face mask of THE STRETCH SCIENTIST over his own red face in front of a mirror, half of his body already in a plain light blue suit.
just to check if Doom had actually turned over a new leaf.|THE STRETCH SCIENTIST with a long pointed devil shadow behind him on the wall, looking through a magnifying glass at THE HEALED KING, who calmly waters a small plant.
So think about how many sins he must have committed|An endless paper list rolling down the steps of a dark castle and out into the valley, covered with scribbled lines and red ticks, THE GUY standing on it and reading.
for even the devil in Hell to get stressed out like,|THE RED DEVIL sitting at a small desk between rivers of lava, sweating and holding his head with both hands, piles of paper around him.
"Bro, what lane did you just get into?"|THE RED DEVIL standing beside a road in a fiery red landscape with both arms spread in confusion, watching THE GREY ARMOUR walk away down a bright sunny side road.
And then what?|THE GUY sitting on the very edge of his sofa with a comic book, turning the page with wide eager eyes.
At the end, while saving Tony,|THE GREY ARMOUR shielding THE INVENTOR with his own body and spread cape as a huge wall of fire hits his back in a ruined workshop.
Doom's newly healed face got ruined again.|THE HEALED KING kneeling in smoke and covering his whole face with both hands, a broken grey faceplate lying on the ground in front of him.
Meaning the day he truly became a hero|People in a rescued city street clapping for THE GREY ARMOUR, who stands in the morning light with a small child holding his hand.
—genuinely became a hero|Close-up of the glowing white light on the chest of THE GREY ARMOUR, one hand placed over it like a heart, warm golden sunlight around him.
—was the very day his face was ruined again.|A man in a dark green tunic sitting alone in a dark hall, seen from behind, slowly lifting the old grey metal mask back up to his face.
And now, looking at the MCU with that in mind,|THE GUY holding an open comic book up next to a big cinema screen and comparing the two, light from both on his face.
Doom already has Tony's face,|THE INVENTOR looking into a tall ornate mirror in a dark hall, his reflection having exactly the same face but wearing grey metal armour and a dark green hooded cloak.
so the theory that comes out of this|THE GUY drawing one last chalk arrow on a big blackboard, joining a simple mask drawing to a simple armour drawing, chalk dust in the air.
is that Doom will lose in Secret Wars, not die.|THE MASKED KING kneeling in the rubble of his fallen castle, his cape torn, one hand on the ground, still breathing and looking up into a beam of light.
And Tony, coming out of that pod,|THE INVENTOR climbing out of an open smoking round metal pod in a crater, one hand on its edge, looking up at a strange purple sky with two moons.
could fall in that battle again|THE RED ARMOUR lying still on a dark battlefield, the round light on his chest flickering and almost out, the shapes of heroes running towards him in the distance.
—so after that, the world would need a new Iron Man,|An empty stone hero pedestal in the middle of a city square, a crowd standing around it with candles and looking up at the sky at dusk.
who would be Doom, after his redemption,|THE MASKED KING stepping out of a dark castle gate into bright morning sunlight and letting his long green cloak fall from his shoulders behind him.
as the Infamous Iron Man.|THE GREY ARMOUR standing on the empty stone hero pedestal in a city square, his green cape blowing in the wind, a beam of sunlight on him.
As a result, RDJ would stay,|A film set with a big studio camera and bright lamps, an actor's folding chair in the middle with THE INVENTOR sitting on it and relaxing with a cup of coffee.
and his suit would stay too,|THE RED ARMOUR and THE GREY ARMOUR standing side by side in a glowing row of glass display cases in a hero workshop.
just with someone else inside it.|Close-up of a grey metal faceplate lifting halfway open, only darkness and two calm glowing eyes visible inside the helmet.
So if the man who killed Thor|THE MASKED KING standing over a short square hammer that lies in cracked stone, a torn red cape blowing past him in the wind.
says "I am Iron Man" tomorrow,|THE GREY ARMOUR standing at a podium full of microphones in front of a crowd of reporters, camera flashes everywhere, one hand on the light on his chest.
are you going to clap|THE GUY standing in a cheering cinema crowd and clapping with both hands high above his head, a huge smile, confetti in the air.
—or curse him out?|THE GUY standing on his cinema seat and throwing his popcorn at the screen with an angry red face, one arm raised, kernels flying everywhere.'''
CTA=" If you want the explanation of your favourite movie, just follow Things Explained and comment the movie and I'll make it."
RC='''
If you want the explanation|THE GUY sitting in a dark cinema seat with popcorn on his lap and leaning towards the viewer with a friendly smile, the bright beam of the projector behind him.
of your favourite movie,|THE GUY standing in front of a huge wall of blank colourful film posters in a cinema lobby, spreading both arms wide, a film reel under one arm.
just follow Things Explained~FOLLOW|THE GUY pointing with both hands at a giant shiny red button on a wall that reads "FOLLOW", small bright lines bursting out around it.
and comment the movie and I'll make it.|THE GUY at a wooden desk at night drawing a film scene with a pencil, his phone beside him with many empty speech bubbles floating up out of it, a warm lamp shining.'''
T1+=CTA; T2+=CTA; R1+=RC; R2+=RC
build("spiderman_alive","Is Spider-Man alive?",R1,C,T1,BAN)
build("infamous_ironman","Infamous Iron Man",R2,C,T2,BAN)
