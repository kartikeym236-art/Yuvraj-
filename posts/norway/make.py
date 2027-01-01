from PIL import Image,ImageDraw,ImageFont
import numpy as np,os
W,H=1080,1350;F=os.path.expanduser('~/.fonts/Anton-Regular.ttf');FB=os.path.expanduser('~/.fonts/BarlowCondensed-ExtraBold.ttf')
S=[("MEET NORWAY, THE MOST UNFAIR COUNTRY IN THE WORLD","SWIPE ->"),
("THE OIL BELONGS TO EVERYONE","Instead of spending its oil money, Norway invested it in a sovereign fund worth over $1.7 trillion, owned by all Norwegians. Only about 3% can be spent each year."),
("FREE UNIVERSITY FOR ALL","Public universities charge no tuition to Norwegian and EU/EEA students, just a small semester fee. State loans and grants help cover living costs."),
("THIS IS A PRISON CELL","Prison takes away freedom, not dignity. Inmates study and train for real jobs. Only about 20% reoffend within two years, one of the lowest rates in the world."),
("CORRUPTION IS RARE","Norwegians trust each other and their institutions more than most people on Earth. That trust was built over generations."),
("HONESTY BY DESIGN","Open government, a free press and public tax records keep power in check. Norway has ranked among the least corrupt countries for decades."),
("NATURE IS A WAY OF LIFE","Friluftsliv means \"free air life.\" Thanks to the right to roam, anyone can hike, camp and paddle almost anywhere."),
("IT ALMOST FEELS UNFAIR","Oil wealth, fjords, a top quality of life and the most Winter Olympic medals in history, all for a country of about 5.6 million people.")]
def wrap(t,f,mw,d):
    L=[""]
    for w in t.split():
        s=(L[-1]+" "+w).strip()
        if d.textlength(s,font=f)<=mw: L[-1]=s
        else: L.append(w)
    return L
os.makedirs('out',exist_ok=True)
for n,(t,sub) in enumerate(S):
    im=Image.open(f'src/{n:02d}.jpg').convert('RGB');ih=1000 if n==0 else 900
    s=max(W/im.width,ih/im.height);im=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS)
    x=(im.width-W)//2;y=max(0,int((im.height-ih)*0.3))
    c=Image.new('RGB',(W,H),'black');c.paste(im.crop((x,y,x+W,y+ih)),(0,0))
    a=np.array(c).astype(float);r=np.arange(H);g=np.clip(1-(r-(ih-330))/330,0,1);g[r>=ih]=0
    c=Image.fromarray((a*g[:,None,None]**1.3).astype('uint8'));d=ImageDraw.Draw(c)
    if n==0:
        sf=ImageFont.truetype(FB,40);SL=[sub];col=(255,200,22)
    else:
        sf=ImageFont.truetype(FB,40);SL=wrap(sub.upper(),sf,W-110,d);col=(200,200,200)
    sh=44*len(SL);sy=H-50-sh
    for i,l in enumerate(SL): d.text((W/2,sy+i*44),l,font=sf,fill=col,anchor='ma')
    for sz in range(118 if n==0 else 104,50,-2):
        f=ImageFont.truetype(F,sz);L=wrap(t,f,W-90,d)
        if len(L)<=(3 if n==0 else 2): break
    lh=int(sz*1.07);ty=sy-24-lh*len(L)
    for i,l in enumerate(L): d.text((W/2,ty+i*lh),l,font=f,fill='white',anchor='ma')
    ly=ty-46;tf=ImageFont.truetype(F,30);tag="THINGS EXPLAINED";tw=d.textlength(tag,font=tf)
    d.line([(60,ly),(W/2-tw/2-22,ly)],fill=(200,200,200),width=2);d.line([(W/2+tw/2+22,ly),(W-60,ly)],fill=(200,200,200),width=2)
    d.text((W/2,ly),tag,font=tf,fill='white',anchor='mm')
    c.save(f'out/{n:02d}.jpg',quality=95)
