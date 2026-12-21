"""Overlay the Predis screen recordings (9:16 full frame) on the demo lines of the base reel,
re-burn captions on top of them, and add the required CTA text."""
import csv,subprocess,re
SP=1.05
C={1:'clips/Record_2026-12-17-22-12-32.mp4',2:'clips/Record_2026-12-17-22-14-17.mp4',3:'clips/Record_2026-12-17-22-16-46.mp4'}
# scene number -> (clip, source start, source end)
SRC={15:(1,3.0,6.2),16:(1,6.5,12.5),17:(1,18.0,20.5),18:(1,12.6,14.6),19:(1,21.0,23.0),20:(1,24.0,31.0),
     21:(1,33.5,37.0),22:(1,37.5,41.0),23:(2,47.0,49.5),24:(2,23.6,27.0),25:(2,3.0,8.0),26:(3,0.0,5.6),30:(1,41.5,44.5)}
rows=list(csv.DictReader(open('out/timeline.csv')))
segs=[]
for r in rows:
    n=int(r['scene'])
    if n in SRC:
        c,a,b=SRC[n]; t0=float(r['start'])/SP; t1=float(r['end'])/SP
        segs.append((c,a,b,t0,t1))
inp=['-i','out/predis.mp4']+sum((['-i',C[k]] for k in (1,2,3)),[])
fc=[];last='0:v'
for i,(c,a,b,t0,t1) in enumerate(segs):
    f=(t1-t0)/(b-a)
    fc.append(f"[{c}:v]trim={a}:{b},setpts=(PTS-STARTPTS)*{f:.4f}+{t0:.3f}/TB,fps=30,scale=1080:2400,crop=1080:1920:0:150,setsar=1[s{i}]")
    fc.append(f"[{last}][s{i}]overlay=0:0:enable='between(t,{t0:.3f},{t1-0.001:.3f})':eof_action=pass[o{i}]"); last=f'o{i}'
# captions only during clip intervals, plus CTA text
ass=open('out/subs.ass').read()
head,ev=ass.split('[Events]')
def sec(s):h,m,x=s.split(':');return int(h)*3600+int(m)*60+float(x)
keep=[]
for l in ev.splitlines():
    if ',Cap,' in l:
        st=sec(l.split(',')[1])
        if any(t0-0.01<=st<t1 for _,_,_,t0,t1 in segs): keep.append(l.replace(',Cap,',',CapBox,'))
cta0=float(rows[27]['start'])/SP
def at(t):h=int(t//3600);m=int(t%3600//60);return f"{h}:{m:02d}:{t%60:05.2f}"
end=sec(max((l.split(',')[2] for l in ev.splitlines() if l.startswith('Dialogue')),key=sec))+1
head=head.rstrip()+"\nStyle: CapBox,Montserrat ExtraBold,64,&H001BE0FF,&H001BE0FF,&H00000000,&HB4000000,0,0,0,0,100,100,0,0,3,12,0,5,0,0,0,1\nStyle: CTA,Montserrat ExtraBold,58,&H00FFFFFF,&H00FFFFFF,&H00000000,&H96000000,0,0,0,0,100,100,0,0,3,14,0,2,40,40,170,1\n"
keep.append(f"Dialogue: 2,{at(cta0)},{at(end)},CTA,,0,0,0,,COMMENT PREDIS {{\\fnDejaVu Sans}}↓{{\\fnMontserrat ExtraBold}}  |  3-DAY FREE TRIAL")
open('out/overlay.ass','w').write(head+'\n[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n'+"\n".join(keep)+"\n")
fc.append(f"[{last}]ass=out/overlay.ass:fontsdir=../../pipeline/fonts,format=yuv420p[v]")
subprocess.run(['ffmpeg','-v','error','-y',*inp,'-filter_complex',";".join(fc),'-map','[v]','-map','0:a','-c:v','libx264','-crf','19','-preset','medium','-c:a','copy','-map_metadata','-1','out/predis_final.mp4'],check=True)
print(len(segs),'clips; cta from',round(cta0,2))
