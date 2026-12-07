"""Two reels -> 1:1 prompts, 2D explainer-cartoon style of the user's reference reels (Dec 7), literal to each line. Usage: python build.py"""
import re
STYLE = ("Clean 2D digital cartoon illustration in an educational explainer-reel style, square 1:1, full-bleed. Bold uniform black "
         "ink outlines, flat cel-shaded colours with one soft shadow tone, light hand-drawn hatching on rocks, fur, wood and grass tufts. "
         "People are doodle/stick-figure hybrids: a smooth plain white round head, simple black dot eyes, expressive curved eyebrows, a "
         "tiny nose nick, a simple curved line mouth, messy spiky brown hair, thin black limbs, simple flat-coloured clothes; big clear "
         "emotions (worried sweat drops, question marks, motion lines) like a comic. Animals, objects and science subjects (cells, organs, "
         "space) are drawn semi-realistically with clean outlines, like a friendly textbook illustration. Backgrounds are simplified but "
         "detailed illustrated environments with warm, slightly vivid earthy colours (sandstone yellow, ochre, terracotta, olive green, "
         "warm browns, soft sky blue) and a soft cream sky. Clear story-driven framing; the image must show exactly what the narration "
         "line says, readable at a glance. No title, heading or caption.")
NOTEXT = " No text or letters anywhere in the image."
lab = lambda t: f' The only text in the image is the small hand-lettered label "{t}", and no title or heading.'
C = {"G": "THE GUY: the main character, white round doodle head, messy spiky brown hair, plain black t-shirt."}
R = {}
R["miracle"] = ("Modern Life Is a Miracle", [
("Modern life", "THE GUY standing on a balcony at golden hour looking over a glowing modern city full of lights, planes and traffic, amazed.", "G"),
("is an actual miracle.", "An ordinary modern American home at dusk, warm lights on, a smartphone, a running tap and a full fridge, lit with a soft golden glow as if it were a miracle.", ""),
("Clean water", "Close-up of a shiny kitchen tap with a stream of crystal-clear water pouring out, sunlight sparkling in it.", ""),
("literally comes out", "THE GUY filling a glass at the kitchen tap, staring at it in wonder.", "G"),
("of your wall.", "Cutaway view of an apartment wall showing hidden pipes carrying clean blue water to the tap.", ""),
("Food from every continent", "A big table covered with dishes from around the world: sushi, tacos, pasta, curry, burgers, dumplings.", ""),
("sits just down your street.", "A cozy American street lined with small restaurants of many cuisines, warm lit windows, people walking.", ""),
("Satellites", "A satellite floating above Earth in space, solar panels glinting.", ""),
("tell you where to drive.", "THE GUY driving a car at dusk, a phone on the dashboard showing a glowing map route line.", "G"),
("You can learn almost anything", "THE GUY at a laptop in a bedroom, floating icons around him: a guitar, a brain, a paintbrush, a globe, a rocket.", "G"),
("for free.", "THE GUY watching a free online video lesson on his laptop, his wallet lying closed and untouched beside it.", "G"),
("You can start a company", "THE GUY packing boxes in a small bedroom turned into a tiny office, a laptop and shipping boxes everywhere.", "G"),
("from your bedroom.", "A cozy messy bedroom at night with a desk, laptop glow and a small plant, a dream office.", ""),
("You can reach a million people", "A huge stadium-sized crowd of people stretching to the horizon, every person looking at the same video on their phone.", ""),
("with one video.", "THE GUY holding up a phone recording himself with a small ring light, smiling.", "G"),
("You can cross the planet", "A passenger jet flying high above the curve of the Earth at sunrise.", ""),
("in a day.", "THE GUY stepping out of an airport into a sunny tropical city with palm trees, rolling suitcase behind him.", "G"),
("You can speak to anyone", "THE GUY on a video call on his phone, a smiling grandmother on the screen.", "G"),
("anywhere instantly.", "Glowing light lines connecting cities all over a night-side Earth.", ""),
("You carry nearly all of human knowledge", "A giant library of endless bookshelves pouring into a small smartphone like a waterfall.", ""),
("in your pocket.", "Close-up of a phone tucked into a jeans pocket, a soft golden glow leaking out.", ""),
("We are living inside the fantasy", "A medieval king in a castle staring in awe at a floating vision of a modern city with cars and planes.", ""),
("of every generation before us.", "A line of people from different eras (caveman, ancient Roman, medieval peasant, 1800s farmer) looking forward in wonder at a bright modern skyline.", ""),
("Do something with it.", "THE GUY rolling up his sleeves on a hilltop at sunrise, determined, looking out at the open world.", "G"),
("Follow our page for more reels on life.", "THE GUY pointing at a big rounded blue Follow button floating beside him, a bright city skyline behind.", "G", "Follow"),
])
R["secrets"] = ("There Are Secrets in the Universe", [
("This is the death of a star,", "A giant star exploding in deep space, glowing rings of gas and light spreading outward.", ""),
("and this is the birth", "A soft glowing cell dividing in two under a microscope view, warm pink and gold light.", ""),
("of a human cell.", "Close-up of a glowing human cell with a bright core, looking almost exactly like the exploding star.", ""),
("These are human blood vessels,", "A branching network of red blood vessels spreading like branches on a dark background.", ""),
("and this is a tree.", "A bare winter tree against a pale sky, its branches spreading exactly like blood vessels.", ""),
("This is a human lung,", "A pair of human lungs drawn in soft pink, the airways branching inside like a tree.", ""),
("which also looks like a tree.", "Split image: the branching airways of a lung on the left and an upside-down tree on the right, matching shapes.", ""),
("This is a map", "A scientist looking at a huge dark screen showing a glowing web of galaxies.", ""),
("of our universe.", "The cosmic web: glowing threads and clusters of galaxies connected across dark space.", ""),
("This is the universe,", "A wide view of the cosmic web of galaxies, glowing filaments in purple and gold.", ""),
("and these are human brain cells.", "A web of glowing brain neurons connected by thin threads, looking exactly like the cosmic web.", ""),
("This is a human fingerprint,", "Close-up of a fingertip pressed on glass, its swirling ridge lines clearly visible (lines only, no text).", ""),
("and this is the trunk of a tree.", "A cut tree trunk showing swirling growth rings that look like a fingerprint.", ""),
("This is lightning,", "A bright branching lightning bolt splitting a dark stormy sky over hills.", ""),
("and these are neurons.", "Glowing branching neurons firing with light, shaped just like lightning.", ""),
("We have faith", "THE GUY with his hand on his chest, eyes closed, peaceful.", "G"),
("that the food on the shelves", "Bright grocery store aisle with neatly stacked shelves of food.", ""),
("in a grocery store isn't poisonous.", "THE GUY happily dropping a box of cereal into his shopping cart without a second look.", "G"),
("We have faith that the brakes", "Close-up of a foot pressing a car brake pedal.", ""),
("are gonna work on our car,", "A car stopping smoothly at a red light on a city street, THE GUY relaxed at the wheel.", "G"),
("and we have faith", "A classroom with students listening to a teacher at a blackboard (no writing).", ""),
("that the textbooks in school are true.", "A student reading a thick textbook at a desk, nodding, trusting it.", ""),
("But we don't have faith", "THE GUY looking up at the night sky, arms crossed, skeptical frown.", "G"),
("in this?", "A breathtaking view of the Milky Way over mountains, perfect and vast.", ""),
("Thank you for making me", "THE GUY kneeling on a hilltop at sunrise, hands together, looking up gratefully.", "G"),
("so wonderfully complex.", "A detailed anatomical view of a human body showing the intricate network of veins, nerves, muscles and organs, softly glowing.", ""),
("Your workmanship is marvelous,", "Golden light breaking through clouds over a vast landscape of mountains, rivers and forest.", ""),
("how well I know it.", "THE GUY standing in a sunlit field with eyes closed and a peaceful smile, hand on his heart.", "G"),
("It takes more faith", "THE GUY, small in the frame, standing at the edge of a huge cosmic scene of galaxies and stars, looking up.", "G"),
("not to believe in God.", "THE GUY standing alone on a hilltop at sunrise, looking up at golden rays of light breaking through the clouds, humbled.", "G"),
])
disp = lambda s: re.sub(r"\{([^|}]*)\|[^}]*\}", r"\1", s)
for k, (title, sc) in R.items():
    out = [f"# {title}: image prompts ({len(sc)})", "", "Generate each as a square (1:1) image. Save as `001.png`, `002.png`, ... in order.", ""]
    for i, t in enumerate(sc, 1):
        l, d, c = t[:3]
        p = STYLE + " Scene: " + d + (" " + " ".join(C[x] for x in c) if c else "") + (lab(t[3]) if len(t) > 3 else NOTEXT)
        out += [f'## {i:03d}  ·  "{disp(l)}"', "", "```", p, "```", ""]
    open(f"{k}_image_prompts.md", "w").write("\n".join(out))
    open(f"{k}_script.txt", "w").write(" ".join(disp(s[0]) for s in sc) + "\n")
    print(k, len(sc))
