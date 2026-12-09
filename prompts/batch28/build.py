"""batch28: math (complement rule) + remember (5 things) in the '52!' creamy stick-figure style (copied from prompts/dreamlife)."""
import re
from pathlib import Path
HERE=Path(__file__).parent
STYLE=("Square 1:1 hand-drawn storybook stick-figure doodle illustration on a smooth, plain, soft creamy off-white background with a creamy theme, "
 "with no paper grain, no texture noise and no speckles. No title and no heading anywhere in the image. Characters are simple thin-line stick figures "
 "drawn with a very thin, delicate dark-charcoal line, with round pale cream-colored heads, small dot eyes, tiny minimal faces, thin line limbs, and a "
 "small tuft of hair strands on top. A soft painterly natural outdoor scene (beaches, meadows, hills, oceans, sky) with a very weak, subtle, muted and "
 "desaturated palette: pale sage green, dusty gray-blue, light sand, soft cream and faded beige. Low saturation, low contrast, low brightness, soft and "
 "quiet, no flash, no glow, no sparkles, no strong or vivid colors, no harsh shadows. Light pencil-sketch shading. Calm, curious, thoughtful mood. No watermark. ")
NOTEXT=" No text or letters anywhere in the image."
lab=lambda t:f' A small hand-lettered label reading "{t}" in thin dark-charcoal pencil, and no other text anywhere in the image.'
R={}
R["math"]=("The Only Way to Lose Is to Stop Trying",[
("What if I told you","A stick figure sitting on a grassy hill turns toward the viewer, one finger raised as if about to share a secret.",""),
("you can turn a {99%|ninety nine percent} chance of failure","A tall pale stone wall almost completely blocking a meadow path, a tiny stick figure standing small before it.",lab("99% FAIL")),
("into a {99%|ninety nine percent} chance of success","The same meadow path now open, the stick figure walking through toward a sunlit hilltop.",lab("99% SUCCESS")),
("by following a simple mathematical rule?","A stick figure holding a small slate board with a few simple chalk lines on it, standing by a lake.",""),
("It's called the complement rule,","A stick figure presenting a large wooden easel in a meadow, its board showing a simple circle split into two halves.",""),
("and it says that if you keep trying,","A stick figure climbing a gentle hill again after slipping, small dust marks behind it.",""),
("it becomes almost impossible for you to fail.","A stick figure standing on top of a hill with arms raised, many faint footprints winding up behind it.",""),
("It's mathematically provable.","A stick figure tapping a small chalkboard beside a lake with a confident nod.",""),
("The equation looks like this.","A large wooden board standing in a meadow with a stick figure pointing at it.",lab("1 − (FAIL)ⁿ")),
("You take the odds of failing.","A stick figure holding a small grey stone in its open palm, looking at it closely.",""),
("Multiply them by themselves","Many identical small grey stones lined up in a long row along the shore.",""),
("once for every try","A stick figure tossing a pebble into a calm lake, several ripple rings from earlier throws still spreading.",""),
("and subtract that from one.","A stick figure lifting one grey stone off a small pile, leaving a single warm-coloured stone behind.",""),
("Say you have a dream","A stick figure lying on the grass at night looking up, a dotted dream bubble above showing a tiny house on a hill.",""),
("that has a {1%|one percent} chance of working.","A single tiny pale star in an otherwise empty dusky sky, the stick figure pointing up at it.",lab("1%")),
("If you try once,","A stick figure tossing one paper boat onto a calm lake.",""),
("there's a {99%|ninety nine percent} chance you'll fail.","The paper boat sinking quietly in the lake, the stick figure watching from the shore.",lab("99%")),
("But if you try a hundred times,","Dozens of paper boats floating across a calm lake, the stick figure folding another on the shore.",lab("100 TRIES")),
("the chances that you fail drop to {37%|thirty seven percent}.","A simple tall wooden bar beside the lake shrinking to about a third of its height.",lab("37%")),
("Which means that there's a {63%|sixty three percent} chance","A second wooden bar growing taller beside the first, the stick figure looking up at it.",lab("63%")),
("that it worked at least once.","One paper boat reaching the far shore of the lake where a tiny lit house waits.",""),
("At {230|two hundred and thirty} tries,","A stick figure on the shore surrounded by a large heap of folded paper boats.",lab("230")),
("there's a {90%|ninety percent} chance you succeed,","A stick figure halfway up a sunny hill, the summit close.",lab("90%")),
("and at {459,|four hundred and fifty nine}","An enormous fleet of paper boats spreading across the whole lake.",lab("459")),
("it goes up to {99%,|ninety nine percent}","The stick figure standing at the summit of the hill, arms wide.",lab("99%")),
("which is basically a guarantee.","A stick figure shaking hands warmly with another stick figure on the hilltop, a small sealed envelope between them.",""),
("So, according to the math,","A stick figure sitting by the lake beside a chalkboard full of simple faint lines, thinking.",""),
("success isn't the opposite of failure,","Two stick figures standing back to back on a hill, one slumped, one cheerful, a faint line between them crossed out.",""),
("but what's left over","A stick figure brushing away a big pile of sand on the beach, revealing a small shining shell underneath.",""),
("after enough of it.","A long winding trail of footprints across a beach leading to the stick figure holding the shell up proudly.",""),
("Follow our page for more reels on life lessons.","A smiling stick figure pointing at a big rounded Follow button floating beside it on a hill by the lake.",lab("Follow"))])
R["remember"]=("Five Things People Learn Too Late",[
("Five things people learn","A stick figure standing by a lake holding up one open hand with five fingers spread.",""),
("too late in life.","An old stick figure with a cane looking back along a long path through the hills at sunset.",""),
("One,","A small wooden post in a meadow with a single carved notch, a stick figure beside it.",lab("1")),
("the less you say,","A quiet stick figure sitting calmly with hands folded while others around it talk with big gestures.",""),
("the more your words will matter.","Everyone on the hill leaning in to listen as the quiet stick figure finally speaks.",""),
("Two,","A small wooden post with two carved notches in the meadow.",lab("2")),
("don't take everything personally.","A stick figure walking calmly as small paper arrows fly past it and fall into the grass.",""),
("Not everyone thinks about you","A crowd of stick figures on a beach each looking at their own thing: kites, shells, the sea.",""),
("as much as you do.","A lone stick figure on the beach looking at a giant dotted thought bubble filled with its own face.",""),
("Three,","A small wooden post with three carved notches.",lab("3")),
("you meet people for a reason.","Two stick figures meeting on a narrow footbridge over a stream, both pausing.",""),
("Either you need them to change your life,","One stick figure reaching a hand down to help the other climb up a small rocky ledge.",""),
("or you're the one that will change theirs.","The roles reversed: the second stick figure now pulling the first up onto a hilltop.",""),
("Four,","A small wooden post with four carved notches.",lab("4")),
("never be afraid to try something new.","A stick figure stepping carefully onto a little rowboat at the edge of a calm lake.",""),
("It's boring when you stay","A stick figure sitting alone inside a small drawn circle on the grass, yawning.",""),
("within the limits of what you already know.","The stick figure stepping out over the circle's line toward misty hills and an open sea.",""),
("Five,","A small wooden post with five carved notches.",lab("5")),
("you will never truly know the value of a moment","Two stick figures laughing together on a blanket by the lake at golden hour.",""),
("until it becomes a memory.","An old stick figure alone on the same blanket, holding a faded photograph, the lake calm.",""),
("Follow our page for more reels on life lessons.","A smiling stick figure pointing at a big rounded Follow button floating beside it by the lake.",lab("Follow"))])
disp=lambda s:re.sub(r"\{([^|}]*)\|[^}]*\}",r"\1",s)
for k,(title,sc) in R.items():
  out=[f"# {title}: Self-Contained Image Prompts, '52!' Creamy Theme ({len(sc)} scenes)\n\nEach prompt is complete on its own. Copy the whole prompt, nothing else needed.\n\n---\n"]
  for i,(l,d,x) in enumerate(sc,1): out.append(f'### {i}. "{disp(l)}"\n\n```\n{STYLE}{d}{x or NOTEXT}\n```\n')
  (HERE/f"{k}_image_prompts.md").write_text("\n".join(out))
  (HERE/f"{k}_script.txt").write_text(" ".join(disp(l) for l,_,_ in sc)+"\n")
