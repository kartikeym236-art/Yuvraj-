# usage: python3 prep_voice.py WORK_DIR SCRIPT.txt KEY OUT_WAV OUT_WORDS_JS
# WORK_DIR holds words.json + vo44.f32. Cuts silences (>0.15s), boosts x1.5, remaps word
# times to the tightened audio, restores the script's spelling, strips punctuation for captions.
import json,re,difflib,subprocess,sys,os,numpy as np
WD,SCRIPT,KEY,OWAV,OJS=sys.argv[1:6]; SR=44100
W=json.load(open(os.path.join(WD,'words.json')))
norm=lambda s: re.sub(r"[^a-z0-9']","",s.lower().replace('\u2019',"'"))
sw=[];orig=[]
for w in open(SCRIPT).read().split():
    if norm(w): sw.append(norm(w)); orig.append(w)
tw=[norm(w[2]) for w in W]; txt=[w[2] for w in W]
# keep the script's spelling: exact matches, plus same-length substitutions (touch->touched, realized->realised)
for op,a0,a1,b0,b1 in difflib.SequenceMatcher(None,sw,tw,autojunk=False).get_opcodes():
    if op=='equal' or (op=='replace' and a1-a0==b1-b0):
        for k in range(a1-a0): txt[b0+k]=orig[a0+k]
seg=np.fromfile(os.path.join(WD,'vo44.f32'),dtype=np.float32).reshape(-1,2); dur=len(seg)/SR
out=subprocess.run(['ffmpeg','-v','info','-f','f32le','-ar','44100','-ac','2','-i',os.path.join(WD,'vo44.f32'),'-af','silencedetect=n=-38dB:d=0.15','-f','null','-'],capture_output=True,text=True).stderr
st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',out)]; en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',out)]
if len(en)<len(st): en.append(dur)
cuts=[]
for s,e in zip(st,en):
    if s<0.05: continue
    if e>=dur-0.02:
        if e-s>0.35: cuts.append((s+0.35,dur))
        continue
    if e-s>0.15: cuts.append((s+0.065,e-0.065))
segs=[];prev=0.0
for s,e in cuts: segs.append((prev,s)); prev=e
segs.append((prev,dur))
F=int(0.004*SR);parts=[]
for s,e in segs:
    x=seg[int(s*SR):int(e*SR)].copy()
    if len(x)>2*F:
        r=np.linspace(0,1,F)[:,None]; x[:F]*=r; x[-F:]*=r[::-1]
    parts.append(x)
y=np.concatenate(parts)*1.5
peak=float(np.abs(y).max())
if peak>0.97: y*=0.97/peak
tmp=os.path.join(WD,'tight.f32'); y.astype(np.float32).tofile(tmp)
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','44100','-ac','2','-i',tmp,'-af','loudnorm=I=-15:TP=-1.2:LRA=11,aresample=44100',OWAV],check=True)
def f(t):
    rm=0
    for s,e in cuts:
        if t>=e: rm+=e-s
        elif t>s: rm+=t-s
    return t-rm
words=[[round(f(W[i][0]),3),re.sub(r'[^A-Za-z0-9]','',txt[i])] for i in range(len(W))]
words=[w for w in words if w[1]]
nd=round(len(y)/SR,3)
open(OJS,'w').write(f'const WORDS_NEW={json.dumps(words)};\nconst REEL_DUR={nd};\n')
print(f'{dur:.2f}s -> {nd:.2f}s')
print(' '.join(f'{w[0]:.1f}:{w[1]}' for w in words))
