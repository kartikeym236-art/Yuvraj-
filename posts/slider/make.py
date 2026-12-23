import os,sys
from PIL import Image,ImageDraw,ImageFont
import numpy as np
W,H=1080,1350
F=os.path.expanduser('~/.fonts/Anton-Regular.ttf');FB=os.path.expanduser('~/.fonts/BarlowCondensed-ExtraBold.ttf')
C='posts/c100/img/'
POSTS={
'science':{'cover':'If Colour Isn\'t Real, What Are You Seeing?','cover_img':C+'050_c.jpg',
 'slides':[('Colour Is Made by Your Brain','human eye cornea',C+'050_0.jpg'),
  ('Eyes Catch Light Differently','mantis shrimp eye',C+'014_0.jpg'),
  ('Humans Have Three Colour Receptors','morning light',C+'083_1.jpg'),
  ('380 to 700 Nanometres','eye close up',C+'050_0.jpg')],
 'cta':'Follow our page for more reels on science.','cta_img':C+'050_c.jpg'},
'business':{'cover':'You Are Not Choosing Between Brands','cover_img':C+'091_1.jpg',
 'slides':[('Coca-Cola Owns Many Drinks','shop shelves',C+'091_1.jpg'),
  ('PepsiCo Owns Snack Brands','billboard',C+'027_1.jpg'),
  ('Mondelez Owns Biscuits','gold coins',C+'034_2.jpg'),
  ('Unilever Owns Household Brands','busy street',C+'025_0.jpg'),
  ('Same Few Companies Collect the Money','coins',C+'034_2.jpg')],
 'cta':'Follow our page for more reels on business.','cta_img':C+'091_1.jpg'},
}
def wrap(t,f,mw,d):
    L=[""]
    for w in t.split():
        s=(L[-1]+" "+w).strip()
        if d.textlength(s,font=f)<=mw: L[-1]=s
        else: L.append(w)
    return L
def slide(img,head,out,tag='THINGS EXPLAINED'):
    im=Image.open(img).convert('RGB')
    ih=1000
    s=max(W/im.width,ih/im.height);im=im.resize((round(im.width*s)+1,round(im.height*s)+1),Image.LANCZOS)
    x=(im.width-W)//2;y=max(0,int((im.height-ih)*0.3))
    c=Image.new('RGB',(W,H),'black');c.paste(im.crop((x,y,x+W,y+ih)),(0,0))
    a=np.array(c).astype(float);r=np.arange(H);g=np.clip(1-(r-(ih-420))/420,0,1);g[r>=ih]=0
    c=Image.fromarray((a*g[:,None,None]**1.3).astype('uint8'));d=ImageDraw.Draw(c)
    for sz in range(118,48,-2):
        f=ImageFont.truetype(F,sz);L=wrap(head.upper(),f,W-90,d)
        if len(L)<=3: break
    lh=int(sz*1.07);ty=H-60-lh*len(L)
    for i,l in enumerate(L): d.text((W/2,ty+i*lh),l,font=f,fill='white',anchor='ma')
    ly=ty-46;tf=ImageFont.truetype(F,30);tw=d.textlength(tag,font=tf)
    d.line([(60,ly),(W/2-tw/2-22,ly)],fill=(200,200,200),width=2);d.line([(W/2+tw/2+22,ly),(W-60,ly)],fill=(200,200,200),width=2)
    d.text((W/2,ly),tag,font=tf,fill='white',anchor='mm')
    c.save(out,quality=92)
for name,p in POSTS.items():
    d=f'posts/slider/out/{name}';os.makedirs(d,exist_ok=True)
    slide(p['cover_img'],p['cover'],f'{d}/0.jpg')
    for j,(h,_,img) in enumerate(p['slides']): slide(img,h,f'{d}/{j+1}.jpg')
    slide(p['cta_img'],p['cta'],f'{d}/{len(p["slides"])+1}.jpg')
print('ok')
