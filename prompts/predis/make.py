STYLE=("Original fictional characters only, not real people. Flat 2D cartoon illustration, square 1:1, full-bleed. Thick clean black outlines, simple cel shading, slightly muted palette of teal-grey, slate blue and warm orange, cinematic lighting. Caricature characters with big heads, warm orange-tan skin, small black dot eyes, rosy cheeks, expressive eyebrows. Detailed illustrated backgrounds. NO text, letters, numbers or logos anywhere. Every man has a full head of hair: NO bald or balding men, no shaved heads.")
NOP=" NO people unless described."
A="\nTHE ANALYST: young South Asian man, neat black hair, thin beard, round glasses, navy blazer over white shirt."
S=[
("This soda can","Close-up of a single bright pastel soda can on a white table, dramatic spotlight, tiny sparkles around it.",0),
("just became 30 ads.","The soda can photo exploding into thirty colourful social-media style poster cards flying out like a deck of cards.",0),
("Explained:","THE ANALYST at a glowing chalkboard in a cosy studio, turning to the viewer with a curious grin."+A,1),
("how small brands","A row of tiny colourful shopfronts on a street: a bakery, a soda shop, a candle store, a plant shop, warm morning light.",0),
("are beating the big ones on Instagram.","A tiny shopkeeper on a stool arm-wrestling a giant suited corporate robot on a table, and winning.",1),
("Big brands post every single day.","A huge glass office with a large team of designers at long desks, screens everywhere, posters rolling off printers.",1),
("They've got designers, editors,","Three busy creatives with full heads of hair: one at a drawing tablet, one at a video timeline, one holding a camera.",1),
("a whole team.","Wide shot of a crowded marketing war room with sticky notes and big screens.",1),
("But the guy running a soda shop?","A young shop owner with messy dark hair in a green apron behind the counter of a small soda shop, looking at the viewer.",1),
("It's just him,","The shop owner alone, sweeping the floor with one hand and holding a phone in the other.",1),
("his phone,","Close-up of his hand holding a cracked phone, battery icon nearly empty (no text).",1),
("and zero time.","A wall clock with hands spinning in a blur above a counter piled with boxes.",0),
("So his page goes quiet.","A phone lying face-up on a dusty counter showing an empty grey profile grid (no readable text), a cobweb on its corner.",0),
("Here's what smart owners do now.","THE ANALYST leaning in toward the viewer, one finger raised, a small spark of light beside him."+A,1),
("They paste their website into Predis.ai,",None,0),
("and it learns the brand on its own:",None,0),
("the real photos,",None,0),
("the colours,",None,0),
("the products.",None,0),
("Then it plans a whole month",None,0),
("right in a content calendar.",None,0),
("Tap any day.",None,0),
("Boom, a product ad.",None,0),
("Next one, a carousel.",None,0),
("This one's a video.",None,0),
("Same photos, same brand,",None,0),
("a month of posts in minutes.","The shop owner grinning, holding up his phone, a line of customers now queuing outside his little soda shop.",1),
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
