import sys,json,re,os,shutil,subprocess
sys.path.insert(0,'prompts/geo9');import spoken9
S='/tmp/claude-0/s/284555284849/scratchpad'
R=spoken9.reels()
names={0:'suezcanal',1:'malacca',2:'chinatime',3:'bangladeshflood',4:'panamacanal',5:'netherlandswater',6:'boliviacoast',7:'africaborders',9:'istanbul'}
titles={0:'WHY IS THE *SUEZ CANAL* SO IMPORTANT?',1:'WHY IS THE *STRAIT OF MALACCA* SO DANGEROUS?',2:'WHY DOES CHINA HAVE *ONE TIME ZONE*?',
3:'WHY DOES *BANGLADESH* KEEP FLOODING?',4:'WHY PANAMA CONTROLS A *SHORTCUT*',5:'WHY ARE THE NETHERLANDS *FIGHTING WATER*?',
6:'WHY DID BOLIVIA LOSE ITS *COASTLINE*?',7:'WHY DOES AFRICA HAVE *STRAIGHT BORDERS*?',9:'WHY IS ISTANBUL SO *STRATEGIC*?'}
settings={"captions":"yellow","caption_case":"lower","caption_scale":0.78,"caption_stroke":1.15,"title_highlight":"#FB6E06","speech_check":False,"music":"start","watermark":False,"grade":None,"speed":1.05,"max_gap":0.1,"alignment":"cached"}
def nwords(t):
    t=re.sub(r'\{[^|}]*\|([^}]*)\}',r'\1',t)
    return len([w for w in t.split() if re.search(r"[A-Za-z0-9]",w)])
GROUPS=[('g9A',[0,1,2]),('g9B',[3,4,5]),('g9C',[6,7]),('g9D',[9])]
for grp,idx in GROUPS:
    A=json.load(open(f'{S}/{grp}/out/word_alignment.json'));pos=0
    counts=[sum(nwords(spoken9.conv(l)) for l in R[i]) for i in idx]
    print(grp,counts,sum(counts),len(A))
    assert sum(counts)==len(A),(grp,sum(counts),len(A))
    pos=0
    for i,c in zip(idx,counts):
        a,b=pos,pos+c;pos+=c
        st=0 if a==0 else (A[a-1][2]+A[a][1])/2
        en=None if b==len(A) else (A[b-1][2]+A[b][1])/2
        p=f'projects/{names[i]}';shutil.rmtree(p+'/images',ignore_errors=True)
        os.makedirs(p+'/out',exist_ok=True);os.makedirs(p+'/images',exist_ok=True)
        cmd=['ffmpeg','-y','-loglevel','error','-i',f'{S}/{grp}/voiceover.mp3','-ss',str(st)]+(['-to',str(en)] if en else [])+['-c:a','libmp3lame','-q:a','2',p+'/voiceover.mp3']
        subprocess.run(cmd,check=True)
        json.dump([[w,s-st,e-st] for w,s,e in A[a:b]],open(p+'/out/word_alignment.json','w'))
        lines=[spoken9.conv(l) for l in R[i]]
        open(p+'/script.txt','w').write(' '.join(lines)+'\n')
        sc=[]
        for k,l in enumerate(lines):
            g,q=k//4+1,k%4+1;f=f'{g:03d}_{q}.png'
            shutil.copy(f'/home/user/g9cut/r{i+1}/{f}',f'{p}/images/{f}');sc.append({'line':l,'image':f})
        json.dump(sc,open(p+'/scenes.json','w'),ensure_ascii=False,indent=1)
        json.dump(settings,open(p+'/settings.json','w'))
        open(p+'/title.txt','w').write(titles[i]+'\n')
        shutil.copy('music/paris.mp3',p+'/music.mp3')
        print(names[i],len(sc),'scenes',round(st,2),en and round(en,2))
