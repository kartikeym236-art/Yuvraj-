import numpy as np, json, re, subprocess
SR=44100
a=np.fromfile('vo44.f32',dtype=np.float32).reshape(-1,2)
dur=len(a)/SR
sil=[]
out=subprocess.run(['ffmpeg','-v','info','-f','f32le','-ar','44100','-ac','2','-i','vo44.f32','-af','silencedetect=n=-38dB:d=0.15','-f','null','-'],capture_output=True,text=True).stderr
st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',out)]; en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',out)]
KEEP=0.13
cuts=[]  # (old_start, old_end) removed
for s,e in zip(st,en):
    if e>=dur-0.01: # trailing silence: keep 0.5s tail for outro
        if e-s>0.5: cuts.append((s+0.5,dur))
        continue
    L=e-s
    if L>KEEP+0.02: cuts.append((s+KEEP/2, e-KEEP/2))
# splice with 4ms crossfades
segs=[];prev=0.0
for s,e in cuts: segs.append((prev,s)); prev=e
segs.append((prev,dur))
F=int(0.004*SR); outp=[]
for s,e in segs:
    x=a[int(s*SR):int(e*SR)].copy()
    if len(x)>2*F:
        r=np.linspace(0,1,F)[:,None]; x[:F]*=r; x[-F:]*=r[::-1]
    outp.append(x)
y=np.concatenate(outp)*1.5
print('peak',float(np.abs(y).max()),'new dur',len(y)/SR,'removed',dur-len(y)/SR)
y.astype(np.float32).tofile('vo_tight.f32')
def f(t): # old->new
    r=0
    for s,e in cuts:
        if t>=e: r+=e-s
        elif t>s: r+=t-s
    return t-r
def inv(tn): # new->old (exact, jumps at cuts)
    t=tn
    for s,e in cuts:
        if f(s)<=tn: 
            if t>=s: t+= (e-s)
    return t
# exact inverse by search
newdur=len(y)/SR
grid=np.arange(0,dur,0.001); fg=np.array([f(t) for t in grid])
def invx(tn): return float(np.interp(tn,fg,grid))
fps=30; N=int(np.ceil(newdur*fps))
# smoothed warp: average exact inverse over +-0.45s window
warp=[]
for n in range(N):
    tn=n/fps; ws=np.linspace(tn-0.45,tn+0.45,31)
    vals=[invx(min(max(w,0),newdur)) + (w - min(max(w,0),newdur)) for w in ws]
    warp.append(round(float(np.mean(vals)),4))
words=json.loads(open('words.js').read()[len('const WORDS='):-1])
wn=[[round(f(t),3),w] for t,w in words]
open('warp.js','w').write('const WARP='+json.dumps(warp)+';\nconst WORDS_NEW='+json.dumps(wn)+';\nconst NEW_DUR='+str(round(newdur,3))+';')
print('thunder', round(f(9.85),3), round(f(33.96),3))
