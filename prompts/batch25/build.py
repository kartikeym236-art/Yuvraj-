STYLE="Square 1:1 hand-drawn storybook stick-figure doodle illustration on a smooth, plain, soft creamy off-white background with a creamy theme, with no paper grain, no texture noise and no speckles. No title and no heading anywhere in the image. Characters are simple thin-line stick figures drawn with a very thin, delicate dark-charcoal line, with round pale cream-colored heads, small dot eyes, tiny minimal faces, thin line limbs, and a small tuft of hair strands on top. A soft painterly natural outdoor scene (beaches, meadows, hills, oceans, sky) with a very weak, subtle, muted and desaturated palette: pale sage green, dusty gray-blue, light sand, soft cream and faded beige. Low saturation, low contrast, low brightness, soft and quiet, no flash, no glow, no sparkles, no strong or vivid colors, no harsh shadows. Light pencil-sketch shading. Calm, curious, thoughtful mood. No watermark. "
NOTEXT=" No text or letters anywhere in the image."
lab=lambda t:f' The only text in the image is the small hand-lettered label "{t}", and no title or heading.'
R={}
R["enjoy"]=("Let People Enjoy Things",[
("How can you call someone's outfit ugly","A stick figure in a bright mismatched outfit with a striped scarf and polka-dot pants, another stick figure pointing at it and frowning."),
("if they think it's cool?","The same stick figure in the mismatched outfit striking a proud confident pose, smiling with sparkles around it."),
("How can you make fun of someone's music taste","A stick figure wearing big headphones bobbing happily, another stick figure behind it covering its ears and laughing mockingly."),
("if it's enjoyed by millions?","A huge crowd of tiny stick figures at an outdoor concert, all dancing happily in front of a small stage."),
("How can you judge someone's hobbies,","A stick figure happily building a tiny model ship at a table, another stick figure peeking over its shoulder with a judging squint."),
("their passions,","A stick figure painting on an easel in a sunny meadow, totally absorbed and smiling."),
("the things that make them happy,","A stick figure hugging a small fluffy cat on a cozy armchair, little hearts floating above."),
("just because they're not what you would choose?","Two stick figures in a small shop, one reaching for a plain item, the other reaching for a colorful quirky item, looking at each other confused."),
("Your preferences aren't universal truths.","A stick figure holding up a big stone tablet, the tablet visibly cracking down the middle."),
("They're just opinions,","A small speech bubble floating above a stick figure's head, drawn soft and light like a cloud."),
("shaped by your own experiences","A stick figure looking at a wall of small framed memories from its own life, a few warm moments in each frame."),
("and biases.","A stick figure wearing tinted glasses that color the whole world in front of it one tint."),
("What you find cringe,","A stick figure wincing and covering its eyes with one hand, looking away from something."),
("someone else finds joy in.","A stick figure laughing with pure joy, arms raised, dancing alone in a sunny park."),
("What you think is weird,","A stick figure raising one eyebrow at a strange spiky houseplant collection on a shelf."),
("someone else thinks is fascinating.","A stick figure kneeling close to the same spiky houseplants with a magnifying glass, eyes wide with wonder."),
("And tearing people down for liking different things","A stick figure pointing and laughing at a smaller stick figure who holds its favorite toy, the smaller one looking sad."),
("doesn't make you superior.","The mocking stick figure standing on a wobbly little box trying to look tall, the box about to tip over."),
("It just makes you someone","A lonely stick figure standing in an empty gray room, arms crossed."),
("who mistakes their taste for a personality.","A stick figure looking into a mirror where its reflection is just a giant thumbs-down sign instead of a face."),
("Let people enjoy things,","A group of stick figures each enjoying something different in a park: one skateboarding, one knitting, one reading comics, one dancing."),
("even if you don't get it,","A stick figure shrugging with a small smile while watching someone happily juggling rubber ducks."),
("because life's too short","A small hourglass on a table with sand running out, a stick figure looking at it thoughtfully."),
("to waste energy judging harmless happiness.","A stick figure dropping a heavy bag with a frown drawn on it and walking lightly toward a sunny field of smiling people."),
("Follow our page for more reels on life.","A stick figure pointing at a big rounded Follow button floating beside it, a warm sunny park behind.","Follow"),
])
import re
disp=lambda s:re.sub(r"\{([^|}]*)\|[^}]*\}",r"\1",s)
for k,(title,sc) in R.items():
    out=[f"# {title}: Self-Contained Image Prompts, No Heading, Muted Creamy Theme ({len(sc)} scenes)\n","Each prompt is complete on its own. Copy the whole prompt, nothing else needed.\n","---\n"]
    for i,s in enumerate(sc,1):
        out.append(f'### {i}. "{disp(s[0])}"\n\n```\n{STYLE}{s[1]}{lab(s[2]) if len(s)>2 else NOTEXT}\n```\n')
    open(f"{k}_image_prompts.md","w").write("\n".join(out))
    open(f"{k}_script_aligned.txt","w").write(" ".join(s[0] for s in sc)+"\n")
    open(f"{k}_script.txt","w").write(" ".join(disp(s[0]) for s in sc)+"\n")
    print(k,len(sc),len(" ".join(disp(s[0]) for s in sc).split()))
