import numpy as np, subprocess, wave
S="/tmp/claude-0/s/452028075721/scratchpad"; SR=48000; DUR=10.0; N=int(SR*DUR)
def load(f, ss=0, t=DUR):
    r=subprocess.run(["ffmpeg","-v","error","-ss",str(ss),"-t",str(t),"-i",f,"-ac","2","-ar",str(SR),"-f","f32le","-"],capture_output=True).stdout
    a=np.frombuffer(r,np.float32).reshape(-1,2); out=np.zeros((N,2),np.float32); out[:min(N,len(a))]=a[:N]; return out
rs=np.random.RandomState(7)
def env(n,a=0.003,d=None):
    e=np.ones(n); na=int(a*SR); e[:na]=np.linspace(0,1,na)
    e*=np.exp(-np.linspace(0,1,n)*(d if d else 4)); return e
def glitch(dur=0.12, amp=0.35):
    n=int(dur*SR); x=rs.uniform(-1,1,n)
    hold=rs.randint(20,200); x=np.repeat(x[::hold],hold)[:n]                 # sample&hold = digital crunch
    x=np.round(x*4)/4; x*=(rs.rand(n)>0.15)
    tone=np.sign(np.sin(2*np.pi*rs.uniform(300,1400)*np.arange(n)/SR))*0.4
    return (x*0.7+tone*(np.arange(n)%int(SR*0.02)<SR*0.012))*env(n,0.002,3)*amp
def tick(amp=0.18):
    n=int(0.012*SR); return rs.uniform(-1,1,n)*np.exp(-np.linspace(0,8,n))*amp
def whoosh(dur=0.35, amp=0.25, rise=True):
    n=int(dur*SR); x=rs.randn(n); 
    # moving one-pole lowpass
    y=np.zeros(n); c=np.linspace(0.02,0.5,n) if rise else np.linspace(0.5,0.02,n); acc=0
    for i in range(n): acc+=c[i]*(x[i]-acc); y[i]=acc
    e=np.sin(np.linspace(0,np.pi,n))**2
    return y/np.abs(y).max()*e*amp
def boom(amp=0.9):
    n=int(0.9*SR); t=np.arange(n)/SR; f=35+70*np.exp(-t*9)
    x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*3.2)
    x[:int(0.02*SR)]+=rs.randn(int(0.02*SR))*np.exp(-np.linspace(0,6,int(0.02*SR)))*0.8
    return np.tanh(x*1.6)*amp
sfx=np.zeros(N)
def put(x,t,pan=0):
    i=int(t*SR); j=min(N,i+len(x)); sfx[i:j]+=x[:j-i]
put(glitch(0.10,0.22),0.92)
for k in range(10): put(tick(0.10),1.20+k*0.055)                              # scramble ticks
put(glitch(0.06,0.30),1.20)
put(whoosh(0.25,0.18),1.62)                                                     # echo trails
put(glitch(0.18,0.38),2.20)
put(whoosh(0.30,0.25),3.06); put(boom(0.35),3.30)                               # planes hit
for k in range(3): put(tick(0.25),3.36+k*0.08)
put(glitch(0.08,0.35),4.18); put(boom(0.22),4.18)
for k in range(4): put(tick(0.22),4.20+k*0.04)
put(glitch(0.08,0.35),4.56); put(boom(0.22),4.58)
dec=glitch(0.62,0.20)*np.linspace(1,0,int(0.62*SR)); put(dec,5.40)            # datamosh decay
put(glitch(0.10,0.30),6.50); put(whoosh(0.3,0.2,False),6.58)
for ts in [6.92,7.04,7.28,7.70,7.92,8.06,8.30,8.60,8.90,9.12]: put(tick(0.16),ts)
put(glitch(0.08,0.25),7.66)
put(whoosh(0.5,0.30),8.95); put(glitch(0.10,0.40),9.36)
put(boom(0.95),9.45)
for k in range(9): put(tick(0.07),9.50+k*0.045)
vo=load(f"{S}/ref/vo.mp3"); mus=load(f"{S}/ref/track.mp3")
fade=np.ones(N); fade[-int(0.25*SR):]=np.linspace(1,0,int(0.25*SR))
vo*=fade[:,None]
# duck music under voice a little + overall bed level
vl=np.convolve(np.abs(vo[:,0]),np.ones(4800)/4800,"same"); duck=1-0.35*np.clip(vl/0.05,0,1)
mus=mus*0.30*duck[:,None]*fade[:,None]
mus[:int(0.05*SR)]*=np.linspace(0,1,int(0.05*SR))[:,None]
mix=vo*1.0+mus+np.stack([sfx,sfx],1)*0.8
mix=np.tanh(mix*1.05)/np.tanh(1.05)
w=wave.open(f"{S}/work/mix.wav","wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((np.clip(mix,-1,1)*32767).astype(np.int16).tobytes()); w.close(); print("ok")
