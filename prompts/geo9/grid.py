G=("FORMAT: ONE single square 1:1 image divided into a 2x2 GRID of FOUR equal square panels, separated only by thin straight uniform white gutter lines; no outer border, no panel numbers. Each panel is a separate full-bleed illustration with its own composition. All four panels share exactly the same art style, character design, colours and lighting. "
"STYLE: Hand-drawn illustration. Simple stick-figure characters: a large perfectly round head in soft beige-peach with a thin black ink outline, light pencil shading on one side, a small curl of a few hair strands on top, tiny black dot eyes, a small faint mouth, a soft blush on the cheek, and a body, arms and legs drawn as single thin black ink lines. Backgrounds painted in loose muted watercolour washes, gentle paper texture. Calm, minimal compositions with lots of empty space; desaturated palette of sepia, sand, sage and slate, with soft colour accents only where the scene is about a colour. NO text, letters, numbers, captions or words anywhere in the image, including on signs, maps, screens, papers and labels. Do not write any sentence from the script into the picture.")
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
md=["# Geography & geopolitics x10 — 2x2 GRID image prompts\n\nEach prompt makes ONE square image with 4 scenes (read top-left → top-right → bottom-left → bottom-right). Save in order as `001.png`, `002.png`... per reel. I cut each grid into its 4 scenes. The last grid of a reel may have fewer than 4 panels described: leave the rest as a plain scenic background.\n"]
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
