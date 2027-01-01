import os
S = [
("In Hinduism, dead bodies are cremated.", "Respectful solemn scene in a green riverside forest in India: a few stick figures stand quietly with heads bowed around a stack of wooden logs with a simple cloth-wrapped shape on top, a gentle flame and thin smoke rising, a river and palm trees behind."),
("Muslims bury their dead.", "Respectful solemn scene in a quiet desert burial ground: a few stick figures with heads bowed stand around a simple grave mound in sand, with a small domed mosque and palm tree in the distance, soft golden light."),
("Christians place the body in a coffin and bury it.", "Respectful solemn scene in a green cemetery with a stone church and a bare tree: a few stick figures with heads bowed stand around a simple wooden coffin beside an open grave, cool misty light."),
("And in Zoroastrianism, the Parsi faith,", "A round white stone tower with a flat open top stands on a quiet green hill, a few stick figures standing at a distance below in respectful stillness, soft sky with a few clouds above."),
("the body is exposed to the open sky.", "A wide open sky above a round stone tower on a hill, a few small birds circling high above it in a calm blue sky, drawn gently and not graphic, a lone stick figure watching quietly from far away."),
("Why is that?", "A stick figure stands in the center with a curious tilted head and one finger on the chin, four small thought bubbles around the head with simple pictures: a fire, a grave, a coffin and the open sky."),
("It is because all religions", "A stick figure stands on a grassy hill by a lake gazing at four small simple symbolic building silhouettes (a temple, a mosque dome, a church, a tower) arranged in a gentle arc on the horizon."),
("are tied to a specific geography.", "A hand-drawn globe on a wooden stand with four small colored pins stuck at different places, a stick figure pointing at the globe with a thoughtful expression, lakeside background."),
("Hinduism originated in India,", "A hand-drawn parchment map of the Indian subcontinent in warm green tones with a small pin on it, a stick figure standing beside the map holding a pointer stick. Hand-lettered label: India."),
("a land of forests where wood is readily available.", "A lush dense green forest with tall trees, and a stick figure carrying a bundle of wooden logs on its back, stacks of cut wood piled near the path, sunlight through leaves."),
("Therefore, Hindus cremate bodies", "A stick figure standing beside a stack of wooden logs in a forest clearing, thoughtful pose with one hand on a log, a thought bubble above showing a small flame."),
("by placing them on piles of wood.", "A neat pyramid of stacked wooden logs on a riverbank at dusk with a gentle flame at its base and thin smoke rising, a few respectful stick figures standing at a distance with heads bowed."),
("Islam began in the deserts of the Middle East,", "A hand-drawn parchment map of the Middle East in warm sand tones with a small pin on it, next to a sunny desert with dunes and a camel, a stick figure with a pointer stick beside the map. Hand-lettered label: Middle East."),
("where finding wood was difficult,", "A wide empty desert of sandy dunes under a hot sun, a stick figure walking alone with a sweaty brow looking around for wood, a single dry bare twig on the sand, no trees."),
("so bodies were buried instead.", "A stick figure in the desert kneeling to dig in the sand with a small shovel, a simple soft mound of sand beside, the sun low in the sky, quiet and calm."),
("Christianity spread largely across Europe,", "A hand-drawn parchment map of Europe in cool green tones with a small pin on it, next to a picture of a stone church among rolling green hills, a stick figure holding a pointer stick. Hand-lettered label: Europe."),
("where cold temperatures prevented bodies", "A snowy cold European landscape with frosty fields, a stick figure shivering in a scarf, a big thermometer drawn beside it showing a low reading, snowflakes falling."),
("from decomposing easily in the soil.", "A cross-section view of cold dark frozen soil under snow, with small ice crystals in the earth, a stick figure peering at it from above with a puzzled look, a shovel stuck in the frozen ground."),
("For that reason, Christians buried bodies inside coffins", "A cross-section of a grave in the ground showing a simple wooden coffin lying inside a small earthen pit, snow on the surface above, a few stick figures standing respectfully at the edge."),
("so the enclosed, warmer environment", "A cross-section of a closed wooden coffin box in the earth with a small warm glowing orange aura inside it, cold blue frost around it in the soil, a thermometer symbol beside it."),
("would help them decompose faster.", "A stick figure thoughtfully pointing at a simple diagram on a small wooden signboard showing a closed box warmer than the cold soil around it, an arrow indicating faster change, a calm study scene."),
("This simply shows that every religion and its rituals", "A stick figure stands on a hill looking at four small path-like roads leading to four different landscapes (a forest, a desert, a snowy field, a mountain), gentle sunlight above."),
("are directly linked to local geography.", "A hand-drawn globe in the center with thin lines connecting to four small circles around it showing a forest, desert, snowy field and mountain, a stick figure standing beside it with a thoughtful face."),
("For example, you will never find a mention of dinosaurs", "A stick figure holds an old closed parchment scroll in its hands, looking at a faded dinosaur sketch floating in a thought bubble above, with a big crossed-out mark over the dinosaur."),
("in any religious scripture,", "A stick figure sits at a wooden desk, turning pages of a large old book by candlelight in a cozy study, with a puzzled look as it searches the pages, a small question mark above the head."),
("because when these texts were written,", "A stick figure in simple ancient robes writing on a long scroll with a feather quill under a tree, a distant ancient village behind, a warm sunset sky."),
("people had no idea", "A group of ancient stick figures with blank, wondering faces look at the sky with empty thought bubbles above their heads, an open meadow and distant hills behind."),
("that creatures called dinosaurs had ever walked the Earth.", "A big friendly cartoon dinosaur skeleton fossil lying buried half-visible in the dirt of a hillside, while a group of small ancient stick figures walk past unaware."),
# CTA inserted after scene 28
("By the way,", "A stick figure looks at the viewer with one finger raised, a small speech bubble above it with a light bulb inside, calm lakeside background."),
("if you want more reels on religion,", "A stick figure holds a large clipboard with a simple list of small icons, a dotted path leads from it to a glowing screen, hills behind."),
("then this page is for you,", "A stick figure gestures a warm welcome toward a small wooden signpost with a simple arrow on it, lakeside background with a tree."),
("so follow along.", "A stick figure with a big smile holds a small flag pointing toward a bell icon, a calm lakeside with a tree and hills."),
("In Hinduism, you will find mentions of elephants, horses,", "A friendly scene in an Indian village landscape with a large elephant and a horse standing together under a banyan tree, a stick figure standing beside them with a smile."),
("monkeys, snakes, and lions,", "A jungle scene showing a monkey hanging from a tree branch, a coiled snake on the ground and a lion resting in tall grass, painted gently in muted tones, a stick figure watching from a safe distance."),
("but you will never find a mention of kangaroos.", "A stick figure holds an open old scroll with a list of drawings: elephant, horse, monkey, snake, lion, with a clear empty gap at the end of the list, a cartoon kangaroo silhouette drawn faintly crossed out with a question mark."),
("Kangaroos live in Australia,", "A friendly kangaroo hopping across red Australian outback land with a eucalyptus tree and a wide blue sky, a small hand-drawn map of Australia in the corner with a pin. Hand-lettered label: Australia."),
("thousands of kilometers away,", "A long winding dotted line stretching across a hand-drawn map from India to Australia over a blue ocean, a tiny stick figure at one end and a tiny kangaroo at the other. Hand-lettered label: 8,000 km."),
("completely outside India's geographic scope.", "A hand-drawn map of the Indian subcontinent circled with a dotted line labeled with a magnifier symbol, Australia shown far outside the circle on the edge of the parchment, a stick figure looking at it. Hand-lettered label: India."),
("The use of tulsi leaves in Indian rituals", "A small potted tulsi plant with green leaves in an Indian courtyard beside a small oil lamp, a stick figure gently touching the plant with a respectful, calm expression."),
("because they grow abundantly there,", "A wide green field full of many small tulsi plants growing everywhere on an Indian hillside, a stick figure standing among them with open arms, delighted."),
("the consumption of bread and wine during Christian communion,", "A simple wooden table set with a round loaf of bread and a goblet of wine, with grapevines and wheat fields in the green background of a European countryside, a stick figure standing by respectfully."),
("or Muslims eating dates to break their fast—", "A stick figure sits on a mat at sunset in a desert oasis with a bowl of dates on the ground in front of it, date palm trees behind and a glowing orange sky, calm peaceful mood."),
("all of this points to one reality:", "A stick figure stands at a crossroads with four small circular pictures around it showing tulsi leaves, bread and wine, dates and wood logs, all connected by arrows to its head, an aha sparkle above."),
("religion reflects regional geography.", "A large hand-drawn globe with small icons on different regions (forest, desert, snow, farms) glowing softly and linked to small religion-neutral buildings, a stick figure presenting it proudly to the viewer."),
("Now consider this simple question:", "A stick figure sits on a hill at night looking at the sky, deep in thought, with a large floating question mark glowing above its head, stars and moon in the sky."),
("if religious scriptures know nothing beyond their immediate territory,", "A stick figure holds up an old scroll and looks over its edge toward a faraway horizon, a small circle drawn on a map around a tiny territory with a fence line drawn around it."),
("and do not even know", "A stick figure holds an old closed scroll with a blank thoughtful face, a blank empty thought bubble above its head, a pen resting in its other hand, in a quiet study."),
("that a creature called a kangaroo lives 8,000 kilometers away,", "Split composition: on the left a stick figure in a green Indian landscape looking toward the right, on the right a distant kangaroo hopping in red outback land, a long dotted line connecting them across the middle. Hand-lettered label: 8,000 km."),
("how could they possibly know who created the Earth,", "A stick figure looks at a large, detailed round planet Earth floating in space with blue oceans and green lands, a big question mark floating beside it, stars in the black sky."),
("the Sun, the solar system,", "A stick figure stands small at the bottom of the picture looking up at a bright glowing yellow Sun and several planets circling it in neat orbit rings, drawn in muted painterly colors."),
("the Milky Way, all the planets,", "A wide painted spiral Milky Way galaxy swirling across a dark starry sky, a tiny stick figure standing on a hilltop at the bottom looking up in awe."),
("galaxies, and the entire universe?", "An immense dark cosmic scene full of many small spiral galaxies and glowing stars, a very tiny stick figure standing on a small hill at the bottom, dwarfed by the huge universe."),
("If you don't know about an animal living 8,000 kilometers away,", "A stick figure holds a scroll and points toward a faraway kangaroo on the horizon with a puzzled face, a dotted line stretching between them, a thought bubble with a question mark. Hand-lettered label: 8,000 km."),
("how can you claim to know who created the universe?", "A tiny stick figure at the bottom of the scene on a small hill points up toward an enormous glowing universe of stars and galaxies above, with a big question mark hovering in the sky above it."),
("Share your thoughts in the comments:", "A stick figure smiling at the viewer and holding up a large speech bubble with three typed dots inside it, a small comment-box shape floating beside it, lakeside background with a tree."),
("did God create the universe,", "A stick figure gazes up at a bright starry night sky with a gentle glow of light above, one hand raised toward the sky with a thoughtful expression, a question mark in a small bubble."),
("or did humans create God?", "A group of thoughtful ancient stick figures sit around a campfire under the stars, a glowing thought bubble above the group containing a simple drawing of light rays and clouds, a question mark beside it."),
("Follow for", "A friendly stick figure waving at the viewer with a big smile, a calm lakeside background with a tree and hills."),
("more", "A small heart floating above a friendly stick figure waving at the viewer, a calm lakeside background with a tree and hills."),
("content.", "A small bell icon floating above a friendly stick figure waving at the viewer, a calm lakeside background with a tree and hills."),
]
assert len(S) == 60, len(S)
BASE = ("Square 1:1 hand-drawn storybook stick-figure doodle illustration on warm beige parchment paper texture. "
"Characters are simple black-outline stick figures with round cream-colored heads, small dot eyes, tiny minimal faces, thin line limbs, and a small tuft of hair strands on top. "
"A soft painterly muted earthy scene in olive green, dusty blue and sandy brown, with light pencil-sketch shading and gentle paper grain. "
"Calm, respectful, thoughtful mood. No watermark.")
POS = ["Top-left", "Top-right", "Bottom-left", "Bottom-right"]
script = " ".join(p for p, _ in S)
out = ["# Religion & Geography: 2x2 grid prompts (15 grids = 60 scenes)", "",
"Each box is self-contained: copy it, paste it, and generate one 1:1 image with four scenes. Attach the same clean reference frames every time. Reading order: top-left, top-right, bottom-left, bottom-right.", ""]
for g in range(15):
    chunk = S[g*4:(g+1)*4]
    a, b = g*4+1, g*4+4
    out += [f"## Grid {g+1:02d} (scenes {a}-{b})", ""]
    out += [f"{i+1}. {POS[i]}: {p}" for i, (p, _) in enumerate(chunk)]
    out += ["", "```text", BASE,
            "GRID: Exactly four equal square panels, two on top and two below. One thin, straight, plain white vertical line and one horizontal line cross at the exact centre of the image; no outer border. Each panel is a complete, independent scene that fills its square. Nothing crosses the dividing lines. All four panels share the same art style and line thickness."]
    for i, (_, d) in enumerate(chunk):
        out.append(f"{POS[i]} panel: {d} No letters, words or numbers unless a hand-lettered label is named above.")
    out += ["COMPOSITION: Each panel shows one clear idea, readable at a glance on a phone, with an uncluttered background. Left and right are exact; never mirror a panel.",
            "AVOID: panel numbers, panel labels, merged or uneven panels, rounded panel corners, captions, subtitles, titles, watermarks, brand logos, national flags, social-media interface, black bars, photorealism, 3D render, glossy shading, neon or saturated colours, anime style, white heads, detailed human anatomy, blood or gore.", "```", ""]
open("prompts/religion_geography/grid_prompts.md", "w").write("\n".join(out))
open("prompts/religion_geography/script.txt", "w").write(script + "\n")
print("ok", len(S))
