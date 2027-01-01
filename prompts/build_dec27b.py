"""Ten 'X Explained' scripts (Dec 27), Big Three style 2x2 grids + one shared follow grid. Source text: prompts/explained10/source.txt"""
import re, sys, pathlib; sys.path.insert(0,"prompts")
from bigthree_grids import build
GUY="young man with big curly black hair, teal-grey button-up shirt with rolled sleeves, black jeans"
CTA="This page explains Everything, so if you want to become dangerously educated while scrolling, then follow Things Explained."
G={"THE GUY":GUY}
R={}
R["fermi_paradox"]=("Fermi Paradox",{**G,"THE ALIEN":"small friendly pale green alien with a big round head, large black eyes and a silver suit","THE SCIENTIST":"man with thinning dark hair combed back, 1940s grey suit and dark tie"},'''There are billions of galaxies in the observable universe,|HOOK: THE GUY as a tiny figure on a dark hilltop under a gigantic sky packed with glowing spiral galaxies in every colour, his mouth open in wonder.
and each contains billions of stars.|One huge spiral galaxy filling the scene, THE GUY floating close to it in a space suit without a helmet cap, holding a magnifying glass over a dense sea of stars.
Some of those stars are billions of years older than our Sun.|A huge old red star with a wrinkled face, long white beard and walking stick beside a small bright yellow sun with a baby face and a dummy in its mouth.
So shouldn't someone out there have discovered us by now?|THE GUY standing on top of a tiny planet Earth, waving both arms at the dark starry sky like someone waiting to be picked up.
Think about it. Even if intelligent life is incredibly rare,|THE GUY digging through a giant heap of grey lifeless planets and holding up one single glowing green one.
the universe has had billions of years|A giant golden hourglass floating in space, filled with glowing stars instead of sand, already a huge pile at the bottom.
for civilizations to emerge,|A row of three small planets, the first with a camp fire and huts, the second with stone temples, the third with shining towers.
develop advanced technology,|THE ALIEN in a bright futuristic workshop, building a sleek silver rocket with floating tools around it.
and potentially explore other star systems.|A fleet of sleek silver spaceships leaving a glowing purple planet and heading for many bright stars.
Yet, we've never found convincing evidence|THE GUY dressed as a detective with a magnifying glass in front of a cork board full of blurry sky photos, shrugging.
of extraterrestrial civilizations.|An empty museum glass case on a velvet stand under a spotlight, a small alien-shaped outline marked on the empty cushion.
No confirmed signals.|THE GUY with big headphones at a radio desk in front of a huge white dish antenna at night, the screen showing one flat green line.
No verified contact.|An old red telephone on a rock on the surface of the Moon, covered in dust and a cobweb, planet Earth in the black sky behind.
Nothing.|THE GUY alone on a small wooden chair in the middle of endless empty black space with only a few faint stars.
And this creates one of the strangest questions in science:|A giant glowing question mark made of stars and galaxies hanging above a mountain observatory at night, THE GUY staring up at it.
If intelligent life should be possible across such an enormous universe,|A giant dark apartment block floating in space with hundreds of round windows, a different colourful planet inside each window.
why haven't we found anyone?|THE GUY knocking on a big metal door that stands alone on a grey empty planet, nobody answering.
Physicist Enrico Fermi famously raised this question,|THE SCIENTIST at a 1950s canteen lunch table, putting down his fork and pointing up at the ceiling, three colleagues in suits staring at him.
which eventually became known as the Fermi Paradox.|THE SCIENTIST standing between two halves of a sky, on the left a sky crowded with glowing planets, on the right a completely empty black sky.
There are several possible explanations.|THE GUY in a dark space corridor with three glowing doors, one green, one red and one blue, scratching his head.
Perhaps intelligent life is extremely rare.|A huge grey desert of cracked dry planets with one tiny green sprout growing under a glass dome, THE GUY kneeling next to it.
Maybe civilizations destroy themselves|Two crowned rulers on a small planet pushing big red buttons at each other, the planet between them cracking with orange light.
before becoming advanced enough to explore space.|A half-built rocket on a launch pad overgrown with vines in an empty ruined city, dusty orange evening light.
Or perhaps we're simply among the first technological civilizations to emerge.|THE GUY arriving first at a huge empty party hall in space with hundreds of empty chairs and balloons, holding a gift.
But here's an unsettling possibility:|THE GUY in a dark room with a torch lighting his worried face from below, a huge shadow growing on the wall behind him.
What if intelligent civilizations exist,|Many planets glowing with city lights far apart in the dark, THE ALIEN looking out of a round window on the nearest one.
but something prevents them from surviving long enough to contact others?|A gigantic dark wall across space with broken silver spaceships drifting in front of it, THE ALIEN looking up at it from a small ship.
We still don't know.|THE GUY sitting on the roof of a house at night beside a telescope, hugging his knees and looking up at a quiet starry sky.''')
R["halo_effect"]=("Halo Effect",{**G,"THE PLAIN MAN":"man with messy brown hair, round glasses, slightly crooked nose and a plain grey suit","THE HANDSOME MAN":"man with perfect wavy blond hair, strong jaw, bright smile and the same plain grey suit","THE INTERVIEWER":"woman with a black bob haircut, red glasses and a navy blazer","THE BRAIN":"cute round pink cartoon brain character with small arms and legs and big eyes"},'''Imagine two strangers applying for the exact same job.|HOOK: THE PLAIN MAN and THE HANDSOME MAN sitting side by side on two chairs in an office hallway, a bright golden halo glowing above only THE HANDSOME MAN.
They have identical qualifications,|Two exactly identical framed diplomas with red seals side by side on a wall, THE PLAIN MAN and THE HANDSOME MAN each pointing at one.
identical experience,|THE PLAIN MAN and THE HANDSOME MAN working at two identical desks with identical stacks of folders and identical coffee cups, like a mirror picture.
and perform equally well in their interviews.|THE INTERVIEWER holding up two identical score cards, each with five gold stars, one in each hand.
But one of them is considerably more attractive.|THE HANDSOME MAN flicking his hair in a beam of golden light with sparkles, THE PLAIN MAN next to him looking at him sideways.
Surprisingly, the interviewer might unconsciously consider that person more intelligent,|THE INTERVIEWER with a dreamy look, imagining in a thought bubble THE HANDSOME MAN with a graduation cap in front of a pile of books.
more trustworthy,|THE INTERVIEWER happily handing a big golden safe key to THE HANDSOME MAN, who smiles with a hand on his heart.
and even more capable.|THE HANDSOME MAN lifting a whole office building with one hand while THE INTERVIEWER claps, THE PLAIN MAN standing ignored behind them.
But how can someone's appearance influence your judgment|THE GUY as a judge at a wooden bench, his eyes covered by a shiny hand mirror showing the smile of THE HANDSOME MAN.
of qualities that have absolutely nothing to do with their appearance?|THE GUY confused in front of a big set of scales, a bottle of hair gel on one side and a glowing toolbox on the other.
Your brain does something fascinating.|THE BRAIN stepping onto a small theatre stage in a spotlight and opening a red curtain.
Instead of evaluating every characteristic independently,|THE BRAIN at a desk with six separate empty drawers and a pile of unsorted cards, throwing the cards over its shoulder.
it sometimes allows one positive impression|THE BRAIN holding one single glowing golden star in both hands and looking at it with love.
to influence your entire perception of a person.|THE BRAIN pouring a big bucket of golden paint over a grey statue of a man, the whole statue turning gold.
Psychologists call this the Halo Effect.|A giant glowing golden halo floating above the head of THE HANDSOME MAN on a small podium, two scientists in white coats looking up at it.
And it doesn't just happen with physical attractiveness.|THE GUY opening a big closet full of glowing golden halos in different shapes and sizes hanging on hooks.
Someone who speaks confidently might automatically seem more intelligent.|A confident man with a microphone and big gestures on a stage, a golden halo above him, the crowd below nodding with open mouths.
Someone famous might appear more trustworthy.|A movie star in sunglasses on a red carpet with camera flashes holding up a plain medicine bottle, THE GUY in the crowd eagerly reaching for it.
Even a beautifully designed product|A sleek shiny white phone on a glass stand under a spotlight in an elegant shop, THE GUY pressing his nose against the window.
can make us assume it's better engineered.|THE GUY looking behind the same sleek white phone and finding only tape, loose wires and a small spring inside.
But there's a darker side.|The golden halo cracking in the middle and turning dark red in a gloomy room, THE GUY stepping back.
If one negative characteristic|A single small coffee stain on the white shirt of THE PLAIN MAN shown through a big magnifying glass.
influences your entire judgment of someone,|THE BRAIN pouring a bucket of dark red paint over a grey statue of a man, the whole statue turning red.
you're experiencing something closely related called the Horn Effect.|THE PLAIN MAN standing politely in an office while his big shadow on the wall has two curved horns, THE INTERVIEWER staring at the shadow.
The dangerous part is|THE GUY walking with a smile and closed eyes towards the edge of an open manhole in a quiet street.
that you might genuinely believe you're making an objective judgment.|THE GUY in a white lab coat proudly holding a clipboard and a ruler, unaware that he wears glasses with heart-shaped pink lenses.
When, in reality,|THE GUY lifting the heart-shaped pink glasses off his eyes, the pink world around him turning grey and normal behind them.
your brain has already made up its mind.|THE BRAIN sitting in a tiny judge chair, slamming down a wooden hammer while THE GUY is still reading the first page of a thick file.''')
R["godel_incompleteness"]=("Gödel's Incompleteness Theorem",{**G,"THE MATHEMATICIAN":"thin young man with slicked-back dark hair, round black glasses, 1930s dark suit and tie","THE PROOF MACHINE":"huge brass machine with gears, pipes, a big funnel on top, a green lamp and a red lamp, and a slot that puts out paper cards"},'''Imagine creating a mathematical system with enough rules|HOOK: THE GUY pulling the lever of THE PROOF MACHINE, which glows and fills a whole dark hall, numbers and symbols flying into its funnel.~1
to prove thousands, millions,|THE PROOF MACHINE with its green lamp on, shooting out a stream of paper cards with green ticks, THE GUY catching them with both arms.
or even billions of statements.|THE GUY standing on top of a mountain of paper cards with green ticks that reaches above the clouds.
Now imagine discovering that no matter how powerful your system becomes,|THE GUY on a ladder adding even more engines and pipes to THE PROOF MACHINE, which is now as tall as a skyscraper.
there will always be certain mathematical truths|One single golden glowing card floating just outside the reach of the machine arms, high above a dark factory floor.
it cannot prove using its own rules.|THE PROOF MACHINE with its red lamp on, steam bursting from its pipes, the golden glowing card stuck in its slot.
Sounds impossible, right?|THE GUY raising one eyebrow with crossed arms, an endless impossible staircase loop behind him.
But in 1931, a mathematician named Kurt Gödel~1931|THE MATHEMATICIAN walking into a grand old lecture hall in Vienna with a thin stack of papers, a wall calendar reading "1931".
demonstrated something remarkably close to this.|THE MATHEMATICIAN writing the last symbol on a huge blackboard, old professors in the front row dropping their pipes.
He showed that any consistent formal mathematical system|A perfectly neat tower of white building blocks with number symbols, every block fitting exactly, THE MATHEMATICIAN inspecting it with a magnifying glass.
powerful enough to express basic arithmetic|THE GUY as a small schoolboy counting coloured beads on a big wooden abacus, warm classroom light.
contains statements that cannot be proven within that system.|THE MATHEMATICIAN opening a small hidden door in the tower of white blocks, a glowing golden card locked behind iron bars inside.
In simpler terms, there can be mathematical statements that are true,|THE GUY holding up a golden glowing card that shines like a small sun, his face lit with joy.
but whose truth cannot be established|THE GUY in a court room showing the golden glowing card to a judge, who points at an empty evidence table.
using the rules of the very system you're working in.|THE GUY inside a big glass box trying to lift the same glass box with his own hands.
And he didn't stop there.|THE MATHEMATICIAN turning to a second clean blackboard and picking up a new piece of chalk, the professors behind him wiping sweat.
His second incompleteness theorem showed|THE MATHEMATICIAN placing a second heavy stone tablet covered in symbols next to a first one on a museum floor.
that such a system generally cannot establish its own consistency|THE PROOF MACHINE bending its own metal arm around to stamp a green tick on itself and missing.
using only its own resources.|THE GUY sinking in a swamp and trying to pull himself out by his own hair.
This was a massive problem for mathematicians|A group of old professors in black suits in a library, holding their heads while papers rain down around them.
who hoped to build mathematics on a completely self-contained foundation.|Old professors in suits with yellow helmets watching a big crack run through the foundation stone of a grand white temple they are building.
But here's what makes it fascinating.|THE GUY leaning in with wide sparkling eyes over an old book that glows from inside.
Gödel wasn't proving that mathematics is unreliable|THE GUY walking safely across a strong stone bridge built from big number blocks, a deep valley below.
or that every mathematical question is impossible to solve.|THE GUY happily fitting the last piece into a large colourful jigsaw puzzle on the floor, many finished puzzles on the wall.
He was revealing something much deeper:|THE MATHEMATICIAN with a lantern going down a spiral staircase under a library into a huge glowing cave of floating symbols.
There are fundamental limits|THE GUY in a small wooden boat reaching the edge of a painted sea, touching a tall smooth wall where the map ends.
to what formal systems can prove.|THE PROOF MACHINE standing on a small round island, golden glowing cards floating like stars far out of its reach over dark water.
Even logic has boundaries.|THE MATHEMATICIAN sitting on a low fence at the end of a perfectly straight checkerboard floor, wild starry fog beyond it.''')
R["dead_internet"]=("Dead Internet Theory",{**G,"THE BOT":"grey robot with a square screen head showing a fixed smiling face, thin metal arms and a blinking red antenna"},'''What if the person arguing with you in a comment section|HOOK: THE GUY typing angrily on a phone in a dark bedroom, his face lit blue, the huge shadow of a robot with an antenna rising from the phone onto the wall.
isn't a person?|A human face mask being lifted off by a metal hand, showing THE BOT underneath in front of a glowing computer.
What if the thousands of likes on a viral post,|A huge waterfall of red hearts and blue thumbs pouring out of a giant phone, THE GUY under it with an umbrella.
the comments under a video,|A long wall of empty speech bubbles in rows, each with the same small robot antenna sticking out of the top.
and even some of the accounts you're interacting with are automated?|THE GUY waving at a street of friendly people whose backs all have a big wind-up key and a power cable.
This is the unsettling idea behind the Dead Internet Theory.|A foggy graveyard at night where the gravestones are old computer monitors with cracked dark screens, THE GUY walking through with a lantern.
The theory suggests that the internet has gradually become dominated by bots,|Planet Earth wrapped in glowing cables, hundreds of copies of THE BOT standing all over it.
artificial engagement, and machine-generated content|A factory line where robot arms stamp red hearts and blank pictures onto endless cards on a conveyor belt.
rather than genuine human activity.|An abandoned playground with an empty swing and one forgotten teddy bear, a giant glowing screen towering behind it.
And when you think about it, some things do feel strange.|THE GUY at a kitchen table with a phone, slowly turning his head as the hair on his neck stands up.
You can find hundreds of nearly identical comments under popular videos.|A choir of hundreds of identical copies of THE BOT holding identical blank speech bubbles in perfect rows.
Entire accounts post continuously|THE BOT at a desk hammering on six keyboards with six arms, a window behind showing day and night at once.
without showing any genuine personality.|A gallery wall of framed portraits of blank smooth egg-shaped faces without eyes or mouths, THE GUY shivering in front of it.
Artificial engagement can make certain opinions|THE GUY on a small wooden box with a megaphone while THE BOT pumps air into a giant balloon crowd behind him.
appear far more popular than they really are.|View behind a big cheering crowd that turns out to be flat cardboard figures held up by wooden sticks, only one real person among them.
And now, artificial intelligence makes it easier than ever|THE BOT pressing one single big glowing green button on an empty clean desk, sparks of light flying out.
to generate realistic conversations, images,|THE BOT moving two hand puppets that look like chatting people, a freshly printed landscape picture coming out of its chest.
articles, and online personalities.|THE BOT in front of a dressing-room mirror choosing between many human wigs and masks, a stack of newspapers beside it.
But there's an important distinction.|THE GUY holding up one hand to stop, standing on a clean white line that splits a dark room and a bright room.
There's no reliable evidence that most of the internet is secretly controlled by bots|THE GUY as a detective opening a big secret filing cabinet and finding it completely empty except for a moth.
or that human activity has largely disappeared.|A lively sunny town square full of different real people taking photos, laughing and showing each other their phones.
However, automated accounts,|THE BOT climbing out of a phone screen with a fake moustache and a name badge without writing, THE GUY catching it in a net.
engagement manipulation,|A shady man in a trench coat opening his coat on a street corner, rows of shiny red hearts and blue thumbs for sale inside.
and AI-generated content are real problems.|THE GUY examining a beautiful framed portrait through a magnifying glass and noticing the hand in it has seven fingers.
And that raises an uncomfortable question.|THE GUY sitting on the edge of his bed at night, staring at a glowing phone lying face up on the floor.
When you're interacting with someone online,|THE GUY smiling and typing on a laptop, a glowing cable running from it through a dark tunnel into the distance.
how certain are you|THE GUY holding a pair of old scales with a small human figure on one side and a small robot figure on the other, perfectly balanced.
that there's actually a human on the other side?|The other end of the glowing cable in a dark empty room: THE BOT sitting alone at a computer, its fixed smile lit by the screen.''')
R["eternalism"]=("Eternalism",{**G,"THE CHILD":"small boy with big curly black hair, yellow T-shirt and blue shorts","THE OLD MAN":"old man with big curly white hair, white beard, teal-grey cardigan and a wooden cane","THE PHYSICIST":"old man with wild white hair, a bushy grey moustache and a brown wool jumper"},'''What if your childhood, this exact moment,|HOOK: A long glowing hallway floating in space with three open doors, THE CHILD in the first, THE GUY in the second, THE OLD MAN in the third, all looking at each other.
and the final day of your life all exist right now?|THE CHILD, THE GUY and THE OLD MAN sitting together on one park bench under a sky that is sunrise on the left and starry night on the right.
Not as memories.|THE GUY closing an old photo album and pushing it away on a wooden table.
Not as predictions.|THE GUY covering a glowing crystal ball with a dark cloth in a fortune teller tent.
But as equally real moments in the universe.|Three glass globes of the same size and brightness floating in space, THE CHILD in one, THE GUY in one and THE OLD MAN in one.
It sounds like something from a science-fiction movie,|THE GUY in a cinema seat with popcorn, a glowing time machine flying across the big screen.
but there's a serious philosophical position built around this idea.|A group of thinkers in robes and suits debating around a stone table with a big glowing clock lying flat in the middle.
Imagine watching a movie.|THE GUY sinking into a big red cinema chair in the dark, a warm beam of light from the projector above him.
The characters experience the story one scene at a time.|A cowboy character walking inside one single lit film frame, the frames before and after him dark.
They don't know what happens next,|The cowboy character walking calmly towards a corner, a huge bear waiting right behind it, seen from above.
and they cannot return to previous scenes.|The cowboy character pushing with both hands against a closed glass wall, his old house visible behind it.
But the entire movie already exists on the film.|THE GUY in a projection room holding up a long strip of film against a lamp, all the little pictures visible at once.
Eternalism proposes something similar about time.|A giant film strip winding through space like a road, each frame showing a different season of the same tree.
According to this view, the past, present, and future|One long landscape with dinosaurs on the left, a modern street in the middle and a shining future city on the right, joined without a gap.
are all equally real parts of a four-dimensional structure called spacetime.|A huge transparent glowing block floating in space with the whole curved path of planet Earth frozen inside it, THE GUY touching its side.
This idea connects closely with Einstein's theory of relativity,|THE PHYSICIST at a chalkboard with drawings of a bent grid and a planet sinking into it, chalk dust in the air.
which shows that different observers can disagree|THE GUY on a station platform and a woman in a yellow coat at the window of a very fast train, each pointing at their own watch and arguing.
about which distant events are happening simultaneously.|Two lightning bolts hitting both ends of a long railway track at once, THE GUY in the middle turning his head between them.
That challenges the idea of one universal present shared by everyone.|One giant wall clock breaking into many small clocks that all show different times, floating away from each other.
But here's where things become even stranger.|THE GUY pulling back a starry curtain and finding another starry sky with a second curtain behind it.
If the future already exists,|THE GUY standing at a window and seeing THE OLD MAN calmly watering flowers in a garden outside, waving at him.
does that mean your entire life is predetermined?|THE GUY as a puppet on long strings walking along a straight railway track towards a tunnel, looking up at the strings.
Not necessarily.|THE GUY cutting one of the strings above him with small scissors and grinning.
Eternalism doesn't automatically prove that free will is impossible|THE GUY at a crossroads with five paths, stepping boldly onto one of them by his own choice.
or that every future event is fixed.|A big book of blank pages lying open on a hill, THE GUY standing on it with a pen as tall as himself.
It simply challenges our ordinary understanding of time.|THE GUY holding a melting soft pocket watch that hangs over his hands like dough, one eye wide open.
Perhaps time isn't something that flows.|A wide river frozen completely still in mid-wave, THE GUY standing on its solid surface with his arms spread.
Perhaps we're simply experiencing different parts of something that already exists.|THE GUY walking with a lantern through a gigantic dark painting of a whole life, his light showing only the part he is standing in.''')
R["big_bang"]=("Big Bang Theory",{**G,"THE SCIENTIST":"woman with a grey hair bun, round glasses and a white lab coat"},'''Everything you see around you, the Earth, the Sun,|HOOK: THE GUY holding one tiny blinding white spark between two fingers, planet Earth, the Sun and planets swirling out of it around him.
distant galaxies, and even the atoms inside your body,|THE GUY looking down at his own see-through chest, filled with tiny glowing galaxies and atoms.
traces its history back to an unimaginably hot and dense early universe.|A glowing path of stars leading backwards into one small intensely bright white and orange point, THE GUY walking along it shielding his eyes.
But here's something strange.|THE GUY leaning out of a round space station window and squinting suspiciously at the stars.
The Big Bang wasn't actually an explosion that happened somewhere in space.|THE GUY crossing out a poster of a cartoon bomb blast in space with a big red brush.
There was no giant fireball expanding into an existing empty universe.|THE GUY sweeping a small cartoon fireball out of an empty black room with a broom.
Instead, space itself was expanding.|THE GUY blowing up a big dark blue balloon covered with small painted galaxies, the galaxies moving away from each other.
Around 13.8 billion years ago,~13.8 billion years ago|THE GUY turning back the hands of a giant golden clock in space, a wooden sign on it reading "13.8 billion years ago".
the observable universe was in an extremely hot, dense state.|A glowing white-hot ball packed tight with swirling orange and yellow light in a pair of huge tongs, THE GUY sweating next to it.
As it expanded, it gradually cooled.|A large glowing cloud spreading out, white and orange in the centre and calm dark blue at the edges, THE GUY putting on a scarf.
Fundamental particles formed,|Countless tiny round colourful glowing balls popping like popcorn out of a hot golden soup.
followed by simple atomic nuclei,|Small red and blue balls snapping together in little clusters with bright sparks, THE GUY watching through a magnifying glass.
and eventually atoms.|One big simple atom with a red and blue centre and a small glowing ball circling around it, THE GUY riding on the small ball.
Gravity then pulled enormous clouds of gas together,|Two giant soft hands of purple light gathering huge pink and blue gas clouds into a ball.
creating the first stars and galaxies.|The first bright blue star bursting into light in total darkness, small young galaxies beginning to spin behind it.
Inside those stars, nuclear reactions produced heavier elements.|A star cut open like a kitchen oven, small glowing balls being baked into bigger metal balls inside, THE GUY in an apron looking in.
When stars eventually died, many of those elements spread into space,|A giant red star bursting open and scattering glittering golden and silver dust in a huge colourful ring.
helping form new stars, planets,|Glittering dust swirling around a young yellow star and clumping into small round planets, seen from above.
and eventually the ingredients necessary for life.|A warm blue ocean on a young planet with glittering dust raining into it, one tiny green sprout growing on the shore.
And here's the incredible part.|THE GUY grabbing the edge of his desk with both hands, his hair blown back and his eyes shining.
Scientists can still detect radiation left over from the early universe.|THE SCIENTIST beside a giant horn-shaped metal antenna on a hill at night, faint orange waves coming down from the whole sky.
It's called the Cosmic Microwave Background,|THE GUY inside a huge round dome whose walls glow with an oval pattern of blue, green, yellow and orange speckles.
and it gives us a picture of the universe|THE SCIENTIST pulling a glowing speckled baby photo out of an old camera, holding it by the corner.
when it was only around 380,000 years old.~380,000 years|A cute baby universe with a round starry face in a cradle, a wooden tag on the cradle reading "380,000 years".
But one enormous mystery remains.|A gigantic closed stone door floating in black space with thin light under it, THE GUY tiny in front of it.
We have strong evidence explaining how the universe evolved from its early hot, dense state.|THE SCIENTIST walking proudly along a long museum wall of pictures from a glowing point to galaxies to planet Earth.
But what happened before that?|THE GUY lifting the left edge of the first picture on the museum wall and finding only deep darkness behind it.
We still don't know whether that question even has a meaningful answer.|THE GUY standing on the exact top of a snowy north pole globe with a compass whose needle spins wildly, looking for something even further north.''')
R["blond_islanders"]=("Blue-Eyed Islanders",{**G,"THE ISLANDERS":"friendly Melanesian people with dark brown skin, dark brown eyes and short curly black hair, modern colourful T-shirts and shorts","THE BLOND CHILD":"happy Melanesian child with dark brown skin, dark brown eyes and naturally bright golden blond curly hair, red T-shirt","THE RESEARCHER":"woman with a black ponytail, round glasses and a white lab coat"},'''Imagine visiting an island in the Pacific Ocean|HOOK: THE GUY arriving in a small boat at a bright green tropical island in turquoise water, THE BLOND CHILD standing on the beach and waving.
where most people have naturally dark hair and dark eyes.|THE ISLANDERS laughing together at a colourful village market under palm trees, THE GUY among them with a backpack.
But then you notice something unusual.|THE GUY stopping in the middle of a village path, lowering his sunglasses with wide eyes.
Some people have naturally blond hair,|Close view of THE BLOND CHILD smiling in warm sunlight, the golden curls glowing, palm trees behind.
despite having no recent European ancestry to explain it.|THE BLOND CHILD sitting between dark-haired parents and grandparents of THE ISLANDERS in front of a wooden house, holding a family photo.
This isn't a fictional mystery.|THE GUY closing a storybook with a dragon on the cover and looking up at a real sunny island village.
It actually happens among the indigenous Melanesian populations|THE ISLANDERS and THE BLOND CHILD paddling a long carved wooden canoe together over clear blue water.
of the Solomon Islands.~Solomon Islands|View from the air of a chain of green islands with white beaches in a deep blue ocean, a wooden sign on the nearest beach reading "Solomon Islands".
For a long time, this unusual feature attracted attention|Old-time explorers with wooden ships and telescopes on a beach, writing in notebooks and staring at THE BLOND CHILD, who looks back curiously.
because people often assumed blond hair|THE GUY with a thought bubble showing a blond man in a snowy mountain village.
was almost exclusively associated with European ancestry.|An old wall map of the world with a pile of golden yellow pins stuck only in Europe, THE GUY holding one spare pin over the Pacific Ocean.
But researchers discovered something fascinating.|THE RESEARCHER jumping up from a microscope in a bright laboratory, one finger raised, papers flying.
A genetic variant in a gene called TYRP1~TYRP1|A giant glowing spiral DNA ladder with one golden rung, a small tag on it reading "TYRP1", THE RESEARCHER on a ladder pointing at it.
is responsible for much of the naturally blond hair found in these Solomon Islanders.|The golden rung of a DNA ladder shining a warm ray of light onto the golden curls of THE BLOND CHILD.
And here's the surprising part.|THE GUY and THE RESEARCHER peeking together into a half-open glowing box on a laboratory table.
This genetic variant is different|Two glowing DNA ladders side by side, the golden rung in a different place on each one, THE RESEARCHER comparing them.
from the variants commonly associated with blond hair in Europeans.|THE BLOND CHILD and a pale blond European child standing back to back, a different coloured DNA ladder floating beside each of them.
In other words, two populations can develop remarkably similar physical characteristics|Two islands far apart in the sea, on each one a different tree carrying exactly the same golden fruit.
through completely different genetic pathways.|Two very different winding paths, one through a jungle and one through snowy mountains, meeting at the same golden gate.
This is a fascinating example|THE GUY pointing excitedly at a glowing glass display case in a natural history museum.
of how evolution can produce similar results independently.|A shark and a dolphin swimming side by side in blue water with almost the same body shape, THE GUY in a diving mask between them.
So the next time you assume someone must have a particular ancestry|THE GUY about to stick a yellow pin into a world map while looking at a stranger on a bus.
based on their appearance, remember:|THE GUY looking into a mirror whose reflection shows many different faces of many different people.
Human genetics is far more complicated than appearances suggest.|THE GUY and THE BLOND CHILD standing at the foot of a gigantic glowing DNA ladder that winds up into the stars, countless coloured rungs above them.''')
R["entropy"]=("Entropy",{**G,"THE SCIENTIST":"man with grey side whiskers, a full grey beard, small glasses and a brown Victorian suit"},'''If you drop a glass on the floor,|HOOK: A glass of water falling in mid-air in a kitchen, frozen in time just above the floor, THE GUY lunging to catch it.
it might shatter into hundreds of pieces.|The glass exploding into hundreds of glittering pieces and water drops on kitchen tiles, THE GUY covering his face.
But have you ever seen those pieces spontaneously jump back together|Hundreds of glass pieces flying up from the kitchen floor in a swirl by themselves, THE GUY staring with an open mouth.
and form the original glass?|A perfect whole glass of water standing on the table with a last sliver sliding into place, THE GUY poking at it carefully.
Of course not.|THE GUY kneeling on the kitchen floor with a dustpan and brush, looking tired at the broken pieces.
And there's a deeper reason why this happens.|THE GUY lifting a kitchen floor tile and finding a glowing universe of tiny moving balls underneath.
Imagine a perfectly organized room.|A perfectly tidy bedroom with neat shelves, folded clothes and books sorted by colour, THE GUY proudly standing in the middle.
There are relatively few ways for everything to be arranged neatly,|THE GUY looking at just three small neat room models on a clean white table.
but countless ways for objects to be scattered around randomly.|THE GUY in a huge warehouse with endless shelves full of small messy room models reaching into the distance.
Physics describes this through a concept called entropy.|THE SCIENTIST beside a glass box where neat rows of blue and red balls on the left turn into a wild mix on the right.
More precisely, entropy measures how many microscopic arrangements|THE SCIENTIST looking through a giant microscope at tiny coloured balls that keep swapping places, many small sketches of them pinned around him.
are compatible with a particular large-scale state.|One calm cup of tea in the centre with dozens of different patterns of tiny coloured balls floating around it like bubbles.
The second law of thermodynamics tells us|THE SCIENTIST placing a heavy stone tablet with a carved upward arrow on a pedestal, lightning in the window behind.
that the total entropy of an isolated system|A sealed glass dome with a small messy town inside, no pipes or doors, THE GUY looking in from outside.
tends not to decrease over time.|A big brass gauge whose needle is pushed up while THE GUY hangs on it with his whole weight and cannot pull it down.
That's why many everyday processes have a preferred direction.|THE GUY on a one-way street where leaves, balls, water and bicycles all roll the same way downhill.
Heat naturally flows from hotter objects to colder ones,|A steaming red cup of coffee beside a blue ice cube, glowing orange waves moving from the cup to the melting ice.
rather than spontaneously moving from cold objects to hot ones.|THE GUY holding an ice cube against a boiling pot and shaking his head, blue arrows bouncing off the pot.
And here's where things get really interesting.|THE GUY rubbing his hands with a big grin in front of a heavy door with bright light in its cracks.
Entropy is closely connected to something we experience every second: Time.|A giant hourglass in which a neat sand castle at the top crumbles into loose sand at the bottom, THE GUY leaning against it.
We remember the past, but not the future.|THE GUY on a path, behind him a row of clear bright framed pictures, in front of him only empty frames in thick fog.
We watch things break,|A blue vase tipping off a shelf and breaking next to a cracked phone and a snapped pencil, THE GUY wincing.
age, and change,|One row showing the same house new and bright, then with peeling paint, then as an overgrown ruin.
but never spontaneously reverse those processes.|THE GUY holding up a big remote control at a pile of ashes, pressing its rewind button with no effect.
This is connected to the thermodynamic arrow of time.|A gigantic glowing golden arrow flying to the right through space, neat stars at its tail and swirling chaos at its tip, THE GUY riding on it.
So perhaps one of the deepest reasons|THE GUY in a diving bell with a lamp sinking deep into a dark sea of tiny glowing balls.
we experience time moving in a particular direction|THE GUY on a moving walkway in a tunnel of clocks, trying to run backwards but carried forward.
is connected to the universe's tendency toward increasing entropy.|THE GUY sitting on a small rock in space, watching a tight bright ball of stars slowly spread out into a huge loose cloud.''')
R["doorway_effect"]=("Doorway Effect",{**G,"THE BRAIN":"cute round pink cartoon brain character with small arms and legs, big eyes and tiny white gloves"},'''You walk into your kitchen to get something.|HOOK: THE GUY stepping through a glowing kitchen doorway, his thoughts being pulled out of his head as bright sparks that stay behind on the other side.
You stand there for a few seconds, looking around, completely confused.|THE GUY frozen in the middle of a tidy kitchen with one arm half raised, three small question-mark-shaped wisps of steam above the kettle.
Why did you come here?|THE GUY with his head inside an open fridge, staring blankly at the food, cold light on his face.
You try remembering, but nothing comes to mind.|THE BRAIN inside a dark room pulling open an empty filing cabinet, a moth flying out.
Then you walk back into your bedroom,|THE GUY shuffling back through a hallway towards a cosy bedroom with a lamp and an unmade bed.
and suddenly, you remember exactly what you wanted.|THE GUY slapping his forehead in his bedroom, a glowing thought bubble with a pair of scissors above him.
How is that even possible?|THE GUY standing in a doorway with one foot in each room, looking left and right in disbelief.
Your brain might be experiencing something called the Doorway Effect.|A giant doorway shaped like a head seen from the side, THE BRAIN standing in it and holding the door handle.
Researchers have found that moving between different environments|Two scientists in white coats with clipboards watching THE GUY walk from a blue room into an orange room through a glass wall.
can sometimes make recently active memories harder to retrieve.|THE BRAIN stretching to reach a glowing glass jar on a very high shelf, standing on its toes.
Here's one possible explanation.|THE BRAIN in a tiny teacher outfit pulling down a blank white projection screen with a pointer in its hand.
Your brain organizes experiences into separate events.|THE BRAIN sorting small glowing pictures into separate coloured boxes on a long table.
For example, sitting at your desk and walking into the kitchen|Two pictures side by side: on the left THE GUY at a desk with a laptop, on the right THE GUY entering a kitchen.
might be processed as two different situations.|THE BRAIN as a film director closing a clapperboard between two separate stage sets, a desk set and a kitchen set.
When you cross a doorway,|Close view from the floor of the shoe of THE GUY stepping over a wooden doorstep, light changing from blue to yellow.
your brain may update its mental representation of the current environment,|THE BRAIN quickly rolling away a painted bedroom backdrop and pulling in a painted kitchen backdrop on a small stage.
making information associated with the previous situation less accessible.|THE BRAIN pushing a glowing box behind a heavy curtain, only a little light still shining through.
Interestingly, experiments have found similar effects even in virtual environments.|THE GUY in a virtual reality headset in an empty white room, walking through a glowing digital doorway made of blue lines.
So it's not necessarily the physical doorway itself that's responsible.|A plain wooden door on trial in a court room with small handcuffs on its handle, THE GUY as a judge letting it go.
It's the transition between events.|A long train made of rooms, THE GUY stepping across the gap from one wagon to the next.
And this explains why something as ordinary as walking into another room|THE GUY in slippers walking through a normal house at evening with an empty mug in his hand, whistling.
can occasionally make you forget what you were thinking about.|A soap bubble with a small glowing picture inside popping above the head of THE GUY in a doorway.
The next time this happens, don't immediately blame your memory.|THE GUY pointing angrily at his own head in the bathroom mirror, THE BRAIN on his shoulder raising both hands innocently.
Your brain might simply have switched contexts at the worst possible moment.|THE BRAIN at a big railway switch lever, sending a small train of thoughts onto the wrong track, looking embarrassed.''')
R["anarchism"]=("Anarchism",{**G,"THE VILLAGERS":"mixed group of ordinary people: a baker in a white apron, a farmer woman in a straw hat, an old man in a green jumper and a woman in blue overalls"},'''Imagine waking up tomorrow in a society|HOOK: THE GUY in pyjamas opening his curtains and seeing a huge empty golden throne standing alone in the middle of a quiet city square.
where there is no president, no parliament,|A grand white government building with a dome, its doors wide open, empty desks inside and papers blowing down the steps.
no king, and no centralized government.|A golden crown lying forgotten in the grass of a city park, a small bird sitting inside it.
Who would make the rules?|THE GUY scratching his head in front of a huge blank stone tablet and a chisel in the middle of a town square.
Who would organize schools, hospitals,|A school building and a hospital building floating loose above the city like balloons, THE GUY holding on to their ropes.
transportation, and public services?|A busy crossroads with all traffic lights dark, a bus, a tram and a rubbish truck facing each other, THE GUY in the middle.
And most importantly, would society completely collapse?|A tall city made of playing cards wobbling dangerously in the wind, THE GUY holding his breath next to it.
Surprisingly, some political thinkers believe|Bearded thinkers in 19th century coats debating around a small lamp-lit table full of books and coffee cups.
society could function without centralized rulers.|THE VILLAGERS calmly rowing a large wooden boat together in the sunshine, the captain's chair at the back empty.
Their ideas form the foundation of Anarchism.|An old book lying open on a table, a small lively town with people growing out of its pages like a pop-up picture.
But contrary to popular belief, anarchism doesn't simply mean chaos, violence,|THE GUY crossing out a picture of a burning street and a broken shop window with a big red brush.
or everyone doing whatever they want.|THE GUY watching a man in a bathrobe drive a lawn mower through a supermarket while another man paints a cow blue.
It's a political philosophy that challenges coercive authority|THE GUY standing calmly in front of a gigantic hand in a dark suit sleeve that points down at him.
and unjustified hierarchies, particularly the authority of the state.|A tall stone pyramid of people standing on each other's shoulders with one crowned man resting on top, the people at the bottom looking up and frowning.
Many anarchists believe people can organize themselves|THE VILLAGERS sitting in a circle of simple chairs on green grass, one woman speaking and the others listening.
through voluntary cooperation, mutual aid,|THE VILLAGERS lifting the wooden frame of a new barn together with ropes, smiling in warm light.
and self-governing communities.|A small green town with gardens, windmills and a round meeting house in the centre, people raising their hands to vote inside.
Different branches have different approaches.|A big old tree with two strong branches growing in different directions, a small village on each branch.
Anarcho-communists support collective ownership and shared resources,|THE VILLAGERS around one long table, all taking food, tools and bread from the same big shared pile.
while mutualists emphasize voluntary exchange and reciprocal cooperation.|The baker of THE VILLAGERS handing over a loaf of bread and getting a basket of apples from the farmer woman, both smiling.
But here's where the debate gets interesting.|Two groups leaning over a round table from both sides, THE GUY between them with popcorn.
What happens when someone commits a serious crime?|A masked thief running away with a sack through a dark street, THE VILLAGERS looking at each other, an empty police box beside them.
How would large-scale infrastructure be coordinated?|A giant bridge being built from both sides of a river, the two halves not meeting in the middle, THE GUY holding a rolled-up plan.
And how would communities defend themselves against external threats?|THE VILLAGERS behind a low wooden fence, a huge dark army with banners standing on the hill in front of them.
These are difficult questions, and anarchist thinkers have proposed different answers.|Three thinkers in old coats each holding up a differently shaped key in front of one big locked wooden door.
Whether you agree with the philosophy or not,|THE GUY standing on a line in the middle of a room, a group nodding on one side and a group shaking their heads on the other.
it challenges one of society's biggest assumptions:|THE GUY pulling one large block out of the bottom of a giant stone statue of a crowned ruler, the statue tilting.
That human beings necessarily need rulers to organize themselves.|A lively sunny city square where THE VILLAGERS and THE GUY build, plant and cook together around the old empty throne, now covered in flowers.''')
R["cta_everything"]=("Shared follow line (use this one grid for all ten reels)",{**G,"THE HELPER ROBOT":"friendly white robot with a round head, two glowing blue eyes and thin arms"},'''This page explains Everything,|THE GUY opening a giant glowing book, a planet, a brain, a clock, an atom, a crown and an island flying out of it.
so if you want to become dangerously educated|THE GUY in a graduation cap and dark sunglasses walking coolly away from a pile of glowing books, sparks of light around him.
while scrolling,|THE GUY lying upside down on a sofa and swiping on his phone, small glowing light bulbs flying from the screen into his curly hair.
then follow Things Explained.~Follow|A giant phone in a bright library showing one big blue button reading "Follow", THE GUY and THE HELPER ROBOT pressing it together.''')
R["godel_incompleteness"]=(R["godel_incompleteness"][0],R["godel_incompleteness"][1],R["godel_incompleteness"][2].replace("funnel.~1\n","funnel.\n"))
D=pathlib.Path("prompts/explained10"); src=(D/"source.txt").read_text()
parts=re.split(r"(?m)^(.+?) Explained\.\.\.\s*$",src); T={a.strip():" ".join(b.split()) for a,b in zip(parts[1::2],parts[2::2])}
assert len(T)==10
ban=r"Fermi|Enrico|Einstein|Gödel|Kurt|\blogo"
allt=[]
for n,(t,c,rows) in R.items():
    if n=="cta_everything": build(n,t,rows,c,CTA,ban); continue
    full=T[t]; assert full.endswith(CTA),t
    k=len(rows.strip().split("\n")); assert k%4==0,(n,k)
    build(n,t+" Explained",rows,c,full[:-len(CTA)].strip(),ban)
    (pathlib.Path("prompts")/n/f"{n}_script.txt").write_text(full+"\n")
(D/"all_10_scripts.txt").write_text(src.strip()+"\n")
