from PIL import Image,ImageDraw,ImageFont
import numpy as np,os
W,H=1080,1350;F=os.path.expanduser('~/.fonts/Anton-Regular.ttf');FB=os.path.expanduser('~/.fonts/BarlowCondensed-ExtraBold.ttf')
S=[("02","TOP 10 STUPIDEST THINGS TRUMP HAS SAID","SWIPE ->",None),
("33","\"IS THERE A WAY WE CAN DO SOMETHING LIKE THAT, BY INJECTION INSIDE?\"","APRIL 2020 · ON INJECTING DISINFECTANT TO TREAT COVID","#10"),
("22","\"THEY'RE EATING THE DOGS. THEY'RE EATING THE CATS.\"","SEPTEMBER 2024 · PRESIDENTIAL DEBATE, ON MIGRANTS IN OHIO","#9"),
("03","\"THEY SAY THE NOISE CAUSES CANCER\"","APRIL 2019 · ON WIND TURBINES","#8"),
("06","\"OUR ARMY... TOOK OVER THE AIRPORTS\"","JULY 4, 2019 · ON THE REVOLUTIONARY WAR OF 1775","#7"),
("15","\"DESPITE THE CONSTANT NEGATIVE PRESS COVFEFE\"","MAY 2017 · A TWEET THAT JUST ENDED THERE","#6"),
("08","\"I AM A VERY STABLE GENIUS\"","JANUARY 2018 · ON TWITTER","#5"),
("17","\"THE CONCEPT OF GLOBAL WARMING WAS CREATED BY AND FOR THE CHINESE\"","NOVEMBER 2012 · ON TWITTER","#4"),
("05","\"NOBODY KNEW HEALTH CARE COULD BE SO COMPLICATED\"","FEBRUARY 2017 · TO STATE GOVERNORS","#3"),
("04","\"FREDERICK DOUGLASS IS AN EXAMPLE OF SOMEBODY WHO'S DONE AN AMAZING JOB\"","FEBRUARY 2017 · DOUGLASS DIED IN 1895","#2"),
("14","\"I LOVE THE POORLY EDUCATED\"","FEBRUARY 2016 · NEVADA CAUCUS VICTORY SPEECH","#1")]
def wrap(t,f,mw,d):
    L=[""]
    for w in t.split():
        s=(L[-1]+" "+w).strip()
        if d.textlength(s,font=f)<=mw: L[-1]=s
        else: L.append(w)
    return L
os.makedirs('out',exist_ok=True)
for n,(k,t,sub,rank) in enumerate(S):
    im=Image.open(f'src/{k}.jpg').convert('RGB');ih=1000
    s=max(W/im.width,ih/im.height);im=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS)
    x=(im.width-W)//2;y=max(0,int((im.height-ih)*0.25))
    c=Image.new('RGB',(W,H),'black');c.paste(im.crop((x,y,x+W,y+ih)),(0,0))
    a=np.array(c).astype(float);r=np.arange(H);g=np.clip(1-(r-620)/380,0,1);g[r>=1000]=0
    c=Image.fromarray((a*g[:,None,None]**1.3).astype('uint8'));d=ImageDraw.Draw(c)
    sf=ImageFont.truetype(FB,38);sy=H-48-38
    d.text((W/2,sy),sub,font=sf,fill=(255,200,22) if n==0 else (190,190,190),anchor='ma')
    for sz in range(110 if n==0 else 96,50,-2):
        f=ImageFont.truetype(F,sz);L=wrap(t,f,W-90,d)
        if len(L)<=(3 if n==0 else 4): break
    lh=int(sz*1.07);ty=sy-26-lh*len(L)
    for i,l in enumerate(L): d.text((W/2,ty+i*lh),l,font=f,fill='white',anchor='ma')
    ly=ty-46;tf=ImageFont.truetype(F,30);tag="THINGS EXPLAINED";tw=d.textlength(tag,font=tf)
    d.line([(60,ly),(W/2-tw/2-22,ly)],fill=(200,200,200),width=2);d.line([(W/2+tw/2+22,ly),(W-60,ly)],fill=(200,200,200),width=2)
    d.text((W/2,ly),tag,font=tf,fill='white',anchor='mm')
    if rank:
        rf=ImageFont.truetype(F,80);bw=d.textlength(rank,font=rf)+50
        d.rectangle([40,40,40+bw,150],fill=(255,200,22));d.text((40+bw/2,95),rank,font=rf,fill='black',anchor='mm')
    c.save(f'out/{n:02d}.jpg',quality=95)
