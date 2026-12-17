STYLE=("Original fictional characters only, not real people. Flat 2D cartoon illustration, square 1:1, full-bleed. Thick clean black outlines, simple cel shading, slightly muted palette of teal-grey, slate blue and warm orange, cinematic lighting. Caricature characters with big heads, warm orange-tan skin, small black dot eyes, rosy cheeks, expressive eyebrows. Detailed illustrated backgrounds. NO text, letters, numbers or logos anywhere. Every man has a full head of hair: NO bald or balding men, no shaved heads.")
NOP=" NO people unless described."
A="\nTHE ANALYST: young South Asian man, neat black hair, thin beard, round glasses, navy blazer over white shirt."
OWN="\nTHE OWNER: young woman with a long dark braid, green apron over a mustard t-shirt."
# (line, scene or None for a screen recording, people?)
S=[
("Explained:","THE ANALYST standing at a big glowing chalkboard in a cosy studio, pointing at it, curious look."+A,1),
("how small businesses","A row of tiny colourful shopfronts on a city street: a bakery, a soda shop, a candle store, a plant shop, warm morning light.",0),
("turn one product photo","A single bright soda can on a white table, a phone above it taking one photo with a flash.",0),
("into dozens of ads.","That one photo exploding into dozens of colourful social-media style cards flying outward like a deck of cards.",0),
("Here's the problem.","THE OWNER behind the counter of her small soda shop, staring at her phone with a tired frown."+OWN,1),
("Big brands have whole teams","A huge glass office with a large team of designers and marketers at long desks, screens everywhere.",1),
("making new posts every day.","A conveyor belt of fresh glossy ad posters rolling out of a big factory machine.",0),
("A small shop owner has one phone","THE OWNER alone in her shop at night, holding one phone, a single lamp on."+OWN,1),
("and no time.","A wall clock spinning fast with its hands blurring, boxes piling up around it.",0),
("So her page goes quiet,","A phone screen on a table showing an empty, grey, dusty social profile grid (no readable text), cobwebs on the corner.",0),
("and customers forget her.","A crowd of shoppers walking past her small shop toward a big flashy store across the street.",1),
("Now there's a shortcut.","THE ANALYST snapping his fingers with a small spark of light, grinning."+A,1),
("Tools like Predis.ai",None,0),
("start with just your website.",None,0),
("It pulls your real photos,",None,0),
("brand colours and products,",None,0),
("then builds a whole month",None,0),
("of posts in a content calendar.",None,0),
("Pick a day,",None,0),
("and the post is already made:",None,0),
("a product ad,",None,0),
("a carousel,",None,0),
("even a short video.",None,0),
("All in your brand's style.",None,0),
("That's how one photo","Back to the single soda can photo, now surrounded by a neat grid of matching colourful ad cards.",0),
("becomes a month of marketing.","A calendar on a wall where every day has a small colourful poster pinned on it, warm light.",0),
("Comment PREDIS below","THE ANALYST pointing down toward the bottom of the frame, smiling at the viewer."+A,1),
("and I'll send you the link.","THE ANALYST holding a phone toward the viewer, a glowing paper-plane icon flying out of it."+A,1),
("You can try it free for three days!","THE ANALYST giving a thumbs-up next to a big glowing gift box with a ribbon."+A,1),
]
out=["# Predis.ai sponsored reel: image prompts and shot list\n\nGenerate each image as a square (1:1). Lines marked SCREEN RECORDING are filmed in Predis (no image needed).\n"]
for i,(l,sc,p) in enumerate(S,1):
    if sc is None: out.append('## %02d  ·  "%s"\n\nSCREEN RECORDING (see shot list in brief.md)\n'%(i,l)); continue
    out.append('## %02d  ·  "%s"\n\n```\n%s%s\n\nScene: %s\n```\n'%(i,l,STYLE,"" if p else NOP,sc))
open('image_prompts.md','w').write("\n".join(out))
open('voiceover.txt','w').write(" ".join(l for l,_,_ in S)+"\n")
print(len(S), sum(1 for x in S if x[1]))
