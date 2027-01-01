import json,os,sys
from PIL import Image,ImageDraw,ImageFont
import numpy as np
W,H=1080,1350;F=os.path.expanduser('~/.fonts/Anton-Regular.ttf');FB=os.path.expanduser('~/.fonts/BarlowCondensed-ExtraBold.ttf')
A=json.load(open('all100.json'))
CTA="You might never see our page if you don't follow us, so follow along"
def wrap(t,f,mw,d):
    L=[""]
    for w in t.split():
        s=(L[-1]+" "+w).strip()
        if d.textlength(s,font=f)<=mw: L[-1]=s
        else: L.append(w)
    return L
def slide(img,head,sub,out,cover=False,yellow=False):
    try: im=Image.open(img).convert('RGB')
    except Exception: im=Image.new('RGB',(W,1000),(25,25,35))
    ih=1000 if cover else 900
    s=max(W/im.width,ih/im.height);im=im.resize((round(im.width*s)+1,round(im.height*s)+1),Image.LANCZOS)
    x=(im.width-W)//2;y=max(0,int((im.height-ih)*0.3))
    c=Image.new('RGB',(W,H),'black');c.paste(im.crop((x,y,x+W,y+ih)),(0,0))
    a=np.array(c).astype(float);r=np.arange(H);g=np.clip(1-(r-(ih-330))/330,0,1);g[r>=ih]=0
    c=Image.fromarray((a*g[:,None,None]**1.3).astype('uint8'));d=ImageDraw.Draw(c)
    sf=ImageFont.truetype(FB,40);SL=wrap(sub.upper(),sf,W-110,d) if sub else []
    col=(255,200,22) if yellow else (200,200,200)
    sy=H-50-44*len(SL) if SL else H-40
    for i,l in enumerate(SL): d.text((W/2,sy+i*44),l,font=sf,fill=col,anchor='ma')
    for sz in range(118 if cover else 100,48,-2):
        f=ImageFont.truetype(F,sz);L=wrap(head.upper(),f,W-90,d)
        if len(L)<=(3 if cover else 3): break
    lh=int(sz*1.07);ty=sy-24-lh*len(L)
    for i,l in enumerate(L): d.text((W/2,ty+i*lh),l,font=f,fill='white',anchor='ma')
    ly=ty-46;tf=ImageFont.truetype(F,30);tag="THINGS EXPLAINED";tw=d.textlength(tag,font=tf)
    d.line([(60,ly),(W/2-tw/2-22,ly)],fill=(200,200,200),width=2);d.line([(W/2+tw/2+22,ly),(W-60,ly)],fill=(200,200,200),width=2)
    d.text((W/2,ly),tag,font=tf,fill='white',anchor='mm')
    c.save(out,quality=90)
os.makedirs('out',exist_ok=True)
for i,p in enumerate(A):
    d=f'out/{i:03d}';os.makedirs(d,exist_ok=True)
    slide(f'img/{i:03d}_c.jpg',p['cover'],'SWIPE ->',f'{d}/0.jpg',cover=True,yellow=True)
    for j,s in enumerate(p['slides']): slide(f'img/{i:03d}_{j}.jpg',s['h'],s['t'],f'{d}/{j+1}.jpg')
    slide(f'img/{i:03d}_z.jpg',CTA,'',f'{d}/{len(p["slides"])+1}.jpg',yellow=True)
print('ok')
