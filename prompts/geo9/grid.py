G=("Original fictional characters only, not real people. A 2x2 grid of FOUR separate square panels in one square 1:1 image, divided by thin straight white gutters, each panel a complete full-bleed scene. Flat 2D cartoon illustration, thick clean black outlines, simple cel shading, slightly muted palette of teal-grey, slate blue and warm orange, cinematic lighting. Caricature characters with big heads, warm orange-tan skin, small black dot eyes, rosy cheeks, expressive eyebrows. Each panel shows its line's idea clearly and simply: one main subject, easy to understand at a glance, simple uncluttered background. Every man has a full head of hair: NO bald or balding men, no shaved heads. No text, letters, numbers or logos anywhere unless a hand-lettered label is described in a panel. No panel borders other than the white gutters, no panel numbers.")
A="THE ANALYST = young South Asian man, neat black hair, thin beard, round glasses, navy blazer over white shirt."
CTA=[("If you want to understand geopolitics,","THE ANALYST at a desk with a big glowing world map behind him, smiling at the viewer, holding a small globe.",1),
("then this page is for you,","THE ANALYST holding a tablet showing a world map, giving a thumbs-up.",1),
("so follow along.","THE ANALYST pointing at a big glowing round button with a plus icon, confetti around.",1)]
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
        for k,(l,sc,p) in enumerate(ch): body.append("%s panel (\"%s\"): %s%s"%(pos[k],l,sc,"" if p else " No people."))
        for k in range(len(ch),4): body.append("%s panel: a simple calm scenic background matching the others, no people."%pos[k])
        an=("\n"+A) if any("THE ANALYST" in sc for _,sc,_ in ch) else ""
        md.append('### Grid %02d  ·  scenes %d–%d\n\n```\n%s\n\n%s%s\n```\n'%(g+1,g*4+1,g*4+len(ch),G,"\n".join(body),an))
open('grid_prompts.md','w').write("\n".join(md))
print([(len(S)+3+3)//4 for S in R.values()])
