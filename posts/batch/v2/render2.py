import json,html,sys
R=json.load(open('posts.json'))
E=html.escape
ACC=["#FFC816","#4ADE80","#60A5FA","#F472B6","#A78BFA","#FB923C"]
def title(t):
  w=t.split(); return E(" ".join(w[:-2]))+f' <span class="hl">{E(" ".join(w[-2:]))}</span>' if len(w)>2 else f'<span class="hl">{E(t)}</span>'
def band(r):
  rows="".join(f'''<div class="r" style="--a:{ACC[i%6]}"><div class="ic"><span>{g["e"]}</span></div><div class="t"><h2>{E(g["t"])}</h2>{"".join(f'<div class="l"><b>{E(a)}</b><span>{E(d)}</span></div>' for a,d in g["items"])}</div></div>''' for i,g in enumerate(r['groups']))
  return f'''<div class="tag">SAVE THIS ✦ {E(r["niche"].upper())}</div><h1>{title(r["title"])}</h1><div id="G">{rows}</div><div class="tl">{E(r.get("tagline",""))}</div>'''
def grid(r):
  cards="".join(f'<div class="c" style="--a:{ACC[i%6]}"><div class="n">{i+1:02d}</div><span class="e">{x["e"]}</span><h3>{E(x["t"])}</h3><p>{E(x["d"])}</p></div>' for i,x in enumerate(r['items']))
  return f'''<div class="tag">SAVE THIS ✦ {E(r["niche"].upper())}</div><h1>{title(r["title"])}</h1><div id="G" class="g">{cards}</div>'''
CSS='''body{margin:0;width:1080px;height:1350px;overflow:hidden;display:flow-root;font-family:Inter;color:#F1F5F9;
background:radial-gradient(circle at 15% 0%,#1E3A8A 0,transparent 45%),radial-gradient(circle at 100% 100%,#4C1D95 0,transparent 45%),#0B1020;position:relative}
body:before{content:"";position:absolute;inset:0;background-image:radial-gradient(#ffffff10 1.5px,transparent 1.5px);background-size:28px 28px}
.tag{position:relative;margin:44px auto 0;width:max-content;font:800 22px Inter;letter-spacing:3px;color:#0B1020;background:#FFC816;padding:8px 20px;border-radius:40px}
h1{position:relative;text-align:center;font:900 70px/1.02 'Inter Display';margin:20px 40px 30px;text-transform:uppercase;letter-spacing:-1.5px}
.hl{color:#FFC816}
#G{position:relative;margin:0 40px}
.r{display:flex;align-items:center;background:#ffffff0d;border:1.5px solid #ffffff1f;border-left:8px solid var(--a);border-radius:22px;margin-bottom:14px;padding:12px 24px;height:var(--h);box-sizing:border-box;overflow:hidden}
.ic{width:92px;height:92px;flex:none;border-radius:50%;background:color-mix(in srgb,var(--a) 22%,transparent);display:grid;place-items:center;margin-right:24px}
.ic span{font-family:'Noto Color Emoji';font-size:50px}
h2{margin:0 0 6px;font:800 26px Inter;color:var(--a);letter-spacing:.5px}
.l{display:flex;font-size:19.5px;line-height:1.32}.l b{width:240px;flex:none;font-weight:700;color:#fff}.l span{color:#CBD5E1}
.tl{position:relative;text-align:center;font:600 italic 26px Inter;color:#E2E8F0;margin-top:6px}
.g{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.c{position:relative;background:#ffffff0d;border:1.5px solid #ffffff1f;border-top:7px solid var(--a);border-radius:22px;height:var(--h);padding:16px;box-sizing:border-box;overflow:hidden}
.n{font:900 24px Inter;color:var(--a)}.e{position:absolute;right:14px;top:10px;font:42px 'Noto Color Emoji'}
h3{margin:10px 0 8px;font:800 26px/1.15 Inter;color:#fff}p{margin:0;font:500 21.5px/1.36 Inter;color:#CBD5E1}
.ft{position:absolute;bottom:34px;left:0;right:0;text-align:center;font:700 26px Inter;color:#94A3B8}.ft b{color:#FFC816}'''
for k in map(int,sys.argv[1:]):
  r=R[k-1]
  open(f"v2/{k:03d}.html","w").write(f'<html><head><meta charset="utf-8"><style>{CSS}</style></head><body>{(grid if r["kind"]=="grid" else band)(r)}<div class="ft">follow <b>@things__explained</b> for more</div></body></html>')
