import sys,json,re,os,shutil,subprocess
sys.path.insert(0,'prompts/geo7');import spoken
S='/tmp/claude-0/s/284555284849/scratchpad'
R=spoken.reels()
names=['adgm','usrussia','predict27','nosnow','bombay','alaska','communist']
titles=['THE NEW CENTRE OF GLOBAL *FINANCE*',"WHY CAN'T AMERICA JUST ATTACK *RUSSIA*?",'10 PREDICTIONS FOR *2027*',
'WHY IS THERE NO *SNOW* THIS WINTER?','CAN YOU GUESS THIS MEGA *STATE*?',"WHY ALASKA DOESN'T FEEL LIKE *AMERICA*",
'ONLY 5 *COMMUNIST* COUNTRIES ARE LEFT']
def nwords(t):
    t=re.sub(r'\{[^|}]*\|([^}]*)\}',r'\1',t)
    return len([w for w in re.split(r"[\s\-—]+",t) if re.search(r"[A-Za-z0-9]",w)])
base=json.load(open('settings_base.json')) if 0 else {"captions":"yellow","caption_case":"lower","caption_scale":0.78,"caption_stroke":1.15,"title_highlight":"#FB6E06","speech_check":False,"music":"start","watermark":False,"grade":None,"speed":1.05,"max_gap":0.1,"alignment":"cached"}
for grp,idx in (('all7a',range(0,3)),('all7b',range(3,7))):
    A=json.load(open(f'{S}/{grp}/out/word_alignment.json'));pos=0
    counts=[sum(nwords(spoken.conv(l)) for l in R[i]) for i in idx]
    print(grp,counts,sum(counts),len(A))
    assert sum(counts)==len(A)
    bounds=[]
    for c in counts:bounds.append((pos,pos+c));pos+=c
    for j,(i,(a,b)) in enumerate(zip(idx,bounds)):
        st=0 if a==0 else (A[a-1][2]+A[a][1])/2
        en=None if b==len(A) else (A[b-1][2]+A[b][1])/2
        p=f'projects/{names[i]}';os.makedirs(p+'/out',exist_ok=True);os.makedirs(p+'/images',exist_ok=True)
        cmd=['ffmpeg','-y','-loglevel','error','-i',f'{S}/{grp}/voiceover.mp3','-ss',str(st)]+(['-to',str(en)] if en else [])+['-c:a','libmp3lame','-q:a','2',p+'/voiceover.mp3']
        subprocess.run(cmd,check=True)
        json.dump([[w,s-st,e-st] for w,s,e in A[a:b]],open(p+'/out/word_alignment.json','w'))
        lines=[spoken.conv(l) for l in R[i]]
        open(p+'/script.txt','w').write(' '.join(lines)+'\n')
        sc=[]
        for k,l in enumerate(lines):
            g,q=k//4+1,k%4+1;f=f'{g:03d}_{q}.png'
            shutil.copy(f'/home/user/g7cut/r{i+1}/{f}',f'{p}/images/{f}');sc.append({'line':l,'image':f})
        json.dump(sc,open(p+'/scenes.json','w'),ensure_ascii=False,indent=1)
        json.dump(base,open(p+'/settings.json','w'))
        open(p+'/title.txt','w').write(titles[i]+'\n')
        shutil.copy('music/paris.mp3',p+'/music.mp3')
        print(names[i],len(sc),'scenes',round(st,2),en and round(en,2))
