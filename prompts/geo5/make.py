STYLE=open('../geo4/make.py').read().split('STYLE=(')[1].split(')\n')[0].strip('"')
NOP=" NO people unless described."
A="\nTHE ANALYST: young South Asian man, neat black hair, thin beard, round glasses, navy blazer over white shirt."
CTA=[("If you want to understand geopolitics,","THE ANALYST at a desk with a big glowing world map behind him, smiling at the viewer, holding a small globe.",1),
("then this page is for you,","THE ANALYST holding a tablet showing a world map, giving a thumbs-up.",1),
("so follow along.","THE ANALYST pointing at a big glowing round button with a plus icon, confetti around.",1)]
R={};cur=None
for ln in open('reels.txt'):
    ln=ln.rstrip('\n')
    if ln.startswith('# '): cur=ln[2:];R[cur]=[]
    elif ln: l,s,p=ln.split('|');R[cur].append((l,s,int(p)))
md=["# Geopolitics x5 — scripts + image prompts\n\nFlat 2D cartoon (rupee/Iran) style. Square 1:1, one folder per reel, `001.png`... in order. Each scene is one short phrase (about 0.5–1.5 s on screen).\n"];txt=[]
for t,S in R.items():
    S=S+CTA;vo=" ".join(l for l,_,_ in S)
    txt.append("=== %s ===\n\n%s\n"%(t,vo));md.append("\n# %s  (%d images)\n\n**Voiceover:** %s\n"%(t,len(S),vo))
    for i,(l,sc,p) in enumerate(S,1):
        if "THE ANALYST" in sc: sc+=A
        st=STYLE if '"' not in sc else STYLE.replace("NO text, letters, numbers or logos anywhere.","No other text or logos anywhere except the hand-lettered label described.")
        md.append('### %03d  ·  "%s"\n\n```\n%s%s\n\nScene: %s\n```\n'%(i,l,st,"" if p else NOP,sc))
open('scripts_and_prompts.md','w').write("\n".join(md));open("scripts.txt","w").write("\n\n".join(t.split("\n\n",1)[1].strip() for t in txt)+"\n")
print([len(S)+3 for S in R.values()])
