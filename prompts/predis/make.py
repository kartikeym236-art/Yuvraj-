exec(open('../batch29/build.py').read().split('FOLLOW=')[0].split('import re,sys')[1].replace('sys.path.insert(0,str(HERE.parent/\'batch28\'))','').replace('HERE=Path(__file__).parent','') if False else '')
STYLE=("Hand-drawn storybook stick-figure doodle illustration on a smooth, plain, soft creamy off-white background with a creamy theme, "
 "with no paper grain, no texture noise and no speckles. No title and no heading anywhere in the image. Characters are simple thin-line stick figures "
 "drawn with a very thin, delicate dark-charcoal line, with round pale cream-colored heads, small dot eyes, tiny minimal faces, thin line limbs, and a "
 "small tuft of hair strands on top. A soft painterly natural outdoor scene (beaches, meadows, hills, oceans, sky) with a very weak, subtle, muted and "
 "desaturated palette: pale sage green, dusty gray-blue, light sand, soft cream and faded beige. Low saturation, low contrast, low brightness, soft and "
 "quiet, no flash, no glow, no sparkles, no strong or vivid colors, no harsh shadows. Light pencil-sketch shading. Calm, curious, thoughtful mood. No watermark. ")
NOTEXT=" No text or letters anywhere in the image."
lab=lambda t:f' A small hand-lettered label reading "{t}" in thin dark-charcoal pencil, and no other text anywhere in the image.'
SR=None
S=[
("This soda can","A single small soda can standing on a flat rock in a quiet meadow, a stick figure kneeling beside it holding up a phone to photograph it.",""),
("just became 30 ads.","The same soda can on the rock with thirty small blank paper posters fluttering up around it into the sky like leaves.",lab("30")),
("Explained:","A stick figure standing beside a small easel on a hilltop, turning to look at the viewer with a curious face.",""),
("how small brands","A row of tiny hand-drawn market stalls along a sandy path by the sea: a bakery stall, a soda stall, a candle stall, a plant stall.",""),
("are beating the big ones on Instagram.","A tiny stick figure on a hill pushing over a giant tall stone tower, the tower tipping.",""),
("Big brands post every single day.","A huge stone building on a far hill with dozens of small paper posters flying out of its windows every direction.",""),
("They've got designers, editors,","Three stick figures on a meadow: one drawing on a big sketch pad, one cutting a long film strip with scissors, one holding an old camera.",""),
("a whole team.","A big crowd of busy stick figures carrying paper posters across a field like a line of ants.",""),
("But the guy running a soda shop?","A single stick figure in a small apron standing behind a little wooden soda stall on the beach, looking at the viewer.",""),
("It's just him,","The same stick figure alone at his stall, sweeping the sand with a broom in one hand.",""),
("his phone,","Close-up of the stick figure's thin hand holding a small phone with a nearly empty battery drawn on it.",""),
("and zero time.","A big old clock lying in the sand with its hands spinning in a blur, the stick figure running past it carrying boxes.",""),
("So his page goes quiet.","The stick figure's small stall empty and quiet at dusk, a lone phone lying in the sand showing a blank screen, a small cobweb on it.",""),
("Here's what smart owners do now.","A stick figure on a hilltop raising one finger with a knowing smile, looking at the viewer.",""),
]+[(l,SR,"") for l in ["They paste their website into Predis.ai,","and it learns the brand on its own:","the real photos,","the colours,","the products.","Then it plans a whole month","right in a content calendar.","Tap any day.","Boom, a product ad.","Next one, a carousel.","This one's a video.","Same photos, same brand,"]]+[
("a month of posts in minutes.","The soda-stall stick figure smiling, holding up his phone, a small line of stick-figure customers queuing at his stall on the beach.",""),
("Comment PREDIS below","A smiling stick figure on a meadow pointing down toward the bottom of the frame at a small speech bubble.",lab("PREDIS")),
("and I'll send you the link.","A stick figure on a hill throwing a folded paper plane toward the viewer, the plane gliding over the grass.",""),
("You can try it free for three days!","A stick figure giving a thumbs-up beside a small wrapped gift box on the grass.",lab("3 days free")),
]
out=["# Predis.ai sponsored reel: image prompts ('52!' creamy stick-figure style, %d images)\n\nEach prompt is complete on its own. Lines marked SCREEN RECORDING are filmed in Predis, no image needed.\n\n---\n"%sum(1 for x in S if x[1])]
for i,(l,d,x) in enumerate(S,1):
    if d is None: out.append(f'### {i}. "{l}"\n\nSCREEN RECORDING (see shot list in brief.md)\n'); continue
    out.append(f'### {i}. "{l}"\n\n```\n{STYLE}{d}{x or NOTEXT}\n```\n')
open('image_prompts.md','w').write("\n".join(out))
