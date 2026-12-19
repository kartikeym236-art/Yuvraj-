from PIL import Image,ImageDraw,ImageFont,ImageFilter
import numpy as np,os
W,H=1080,1350;F=os.path.expanduser('~/.fonts/Anton-Regular.ttf')
P=[("01_honey","3,000-YEAR-OLD HONEY FOUND IN EGYPTIAN TOMBS WAS STILL EDIBLE"),("02_octopus","OCTOPUSES HAVE THREE HEARTS AND BLUE BLOOD"),("03_banana","BANANAS ARE BERRIES, BUT STRAWBERRIES AREN'T"),("04_pyramid","CLEOPATRA LIVED CLOSER TO THE MOON LANDING THAN TO THE PYRAMIDS"),("05_venus","A DAY ON VENUS IS LONGER THAN ITS YEAR"),("06_shark","SHARKS EXISTED BEFORE TREES DID"),("07_wombat","WOMBATS ARE THE ONLY ANIMALS THAT POOP CUBES"),("08_oxford","OXFORD UNIVERSITY IS OLDER THAN THE AZTEC EMPIRE"),("09_eiffel","THE EIFFEL TOWER GROWS UP TO 6 INCHES TALLER IN SUMMER"),("10_nintendo","NINTENDO WAS FOUNDED IN 1889 AS A PLAYING CARD COMPANY")]
P0=[("01_netanyahu","NETANYAHU SUPPORTERS CLASH WITH POLICE IN TEL AVIV"),
("02_xi","XI JINPING LANDS IN MIAMI FOR TRUMP'S G20 SUMMIT"),
("03_zelensky","RUSSIA FIRES 1,740 DRONES AT UKRAINE IN ONE WEEK"),
("04_serbia","SERBIA EXPLOSIVES FACTORY BLAST DEATH TOLL HITS 13"),
("05_pope","POPE LEO XIV NAMES HIS FIRST 7 NEW CARDINALS"),
("06_kenya","12 KILLED IN HEAD-ON BUS CRASH ON KENYA HIGHWAY"),
("07_tiger","ESCAPED CHENNAI ZOO TIGER CAUGHT AFTER 8-DAY HUNT"),
("08_cricket","SRI LANKA CHASE 341 TO STUN INDIA DESPITE KOHLI'S 136"),
("09_arsenal","ODEGAARD DOUBLE SENDS ARSENAL SIX POINTS CLEAR"),
("10_majors","'SIX MILLION DOLLAR MAN' STAR LEE MAJORS DIES AT 87")]
def wrap(t,f,mw,d):
    ws=t.split();L=[""]
    for w in ws:
        s=(L[-1]+" "+w).strip()
        if d.textlength(s,font=f)<=mw: L[-1]=s
        else: L.append(w)
    return L
os.makedirs('out',exist_ok=True)
for k,t in P:
    im=Image.open(f'src/{k}.jpg').convert('RGB');ih=1060
    s=max(W/im.width,ih/im.height);im=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS)
    x=(im.width-W)//2;y=max(0,(im.height-ih)//2-int(im.height*0.05)) if im.height>ih else 0
    c=Image.new('RGB',(W,H),'black');c.paste(im.crop((x,y,x+W,y+ih)),(0,0))
    a=np.array(c).astype(float);g=np.ones(H);r=np.arange(H);g=np.clip(1-(r-700)/360,0,1);g[r>=1060]=0
    a*=g[:,None,None]**1.3;c=Image.fromarray(a.astype('uint8'));d=ImageDraw.Draw(c)
    # headline
    for sz in range(118,60,-2):
        f=ImageFont.truetype(F,sz);L=wrap(t,f,W-90,d)
        if len(L)<=3: break
    lh=int(sz*1.06);ty=H-50-lh*len(L)
    for i,l in enumerate(L): d.text((W/2,ty+i*lh),l,font=f,fill='white',anchor='ma')
    # tag line
    ly=ty-48;tf=ImageFont.truetype(F,30);tag="THINGS EXPLAINED";tw=d.textlength(tag,font=tf)
    d.line([(60,ly),(W/2-tw/2-22,ly)],fill=(200,200,200),width=2);d.line([(W/2+tw/2+22,ly),(W-60,ly)],fill=(200,200,200),width=2)
    d.text((W/2,ly),tag,font=tf,fill='white',anchor='mm')
    c.save(f'out/{k}.jpg',quality=95)
