G=("FORMAT: ONE single square 1:1 image divided into a 2x2 GRID of FOUR equal square panels, separated only by thin straight uniform white gutter lines; no outer border, no panel numbers. Each panel is a separate full-bleed illustration with its own composition. All four panels share exactly the same art style, character design, colours and lighting. "
"STYLE: Square 1:1 simple uncluttered hand-drawn storybook stick-figure doodle illustration on a smooth, plain, soft creamy off-white background with a creamy theme, with no paper grain, no texture noise and no speckles. No title and no heading anywhere in the image. Characters are simple stick figures with clear, dark near-black outlines (thin but strongly visible), round pale cream-colored heads, small dot eyes, tiny minimal faces, thin line limbs. Only the one or two essential elements of the line appear, with a lot of empty creamy space. A soft painterly natural outdoor setting (a lakeside path, park bench, meadow, trees, hills) with a very weak, subtle, muted and desaturated palette: pale sage green, dusty gray-blue, light sand, soft cream and faded beige. Low saturation, low contrast, low brightness, soft and quiet, no flash, no glow, no sparkles, no strong or vivid colors, no harsh shadows. Light pencil-sketch shading on the scenery only. Calm, thoughtful mood. No watermark. NO text, letters, numbers, captions or words anywhere in the image, including on signs, maps, screens, papers and labels. Do not write any sentence from the script into the picture.")
A="THE STICK MAN = the same stick figure in every panel he appears in."
CTA=[("If you want to understand geopolitics,","THE STICK MAN at a desk with a a large world map behind him, holding a small globe.",1),
("then this page is for you,","THE STICK MAN holding a tablet showing a world map.",1),
("so follow along.","THE STICK MAN pointing at a big round button with a plus icon.",1)]
R={};cur=None
for ln in open('reels.txt'):
    ln=ln.rstrip('\n')
    if ln.startswith('# '): cur=ln[2:];R[cur]=[]
    elif ln: l,s,p=ln.split('|');R[cur].append((l,s,int(p)))
pos=["TOP-LEFT","TOP-RIGHT","BOTTOM-LEFT","BOTTOM-RIGHT"]
md=["# Geography & geopolitics x10 — 2x2 GRID image prompts ('Men Who Don\'t Chase' creamy style)\n\nEach prompt makes ONE square image with 4 scenes (read top-left → top-right → bottom-left → bottom-right). Save in order as `001.png`, `002.png`... per reel. I cut each grid into its 4 scenes. The last grid of a reel may have fewer than 4 panels described: leave the rest as a plain scenic background.\n"]
for t,S in R.items():
    S=S+CTA;n=(len(S)+3)//4
    md.append("\n# %s  (%d scenes → %d grids)\n"%(t,len(S),n))
    for g in range(n):
        ch=S[g*4:g*4+4];body=[]
        for k,(l,sc,p) in enumerate(ch): body.append("%s panel: %s%s"%(pos[k],sc,"" if p else " No people."))
        for k in range(len(ch),4): body.append("%s panel: a simple calm scenic background matching the others, no people."%pos[k])
        an=("\n"+A) if any("THE STICK MAN" in sc for _,sc,_ in ch) else ""
        md.append('### Grid %02d  ·  scenes %d–%d\n\n```\n%s\n\n%s%s\n```\n'%(g+1,g*4+1,g*4+len(ch),G,"\n".join(body),an))
import re as _r
open('grid_prompts.md','w').write(_r.sub(r' ?with full (heads of )?hair','',"\n".join(md)))
print([(len(S)+3+3)//4 for S in R.values()])
