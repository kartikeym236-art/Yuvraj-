import json,html
R=json.load(open('posts.json'))
C=["#E5484D","#F59E0B","#EAB308","#22A06B","#0EA5A4","#2563EB","#7C3AED","#DB2777","#EA580C","#16A34A","#0891B2","#9333EA"]
B=[("#3B82F6","#DBEAFE"),("#10B981","#D1FAE5"),("#EF4444","#FEE2E2"),("#F59E0B","#FEF3C7"),("#8B5CF6","#EDE9FE"),("#EAB308","#FEF9C3")]
E=lambda s:html.escape(s)
def grid(r,k):
  cs=C[k%12:]+C[:k%12]
  cards="".join(f'<div class="c"><div class="h" style="background:{cs[i]}"><b>{i+1}</b>{E(x["t"])}</div><p>{E(x["d"])}</p><span class="e">{x["e"]}</span></div>' for i,x in enumerate(r['items']))
  return f'''<body style="margin:0;width:1080px;height:1350px;background:#F4F6FB;font-family:Inter;color:#0F1B3D;overflow:hidden">
<h1 id="T" style="text-align:center;font:800 60px/1.05 'Inter Display';margin:40px 40px 26px">{E(r["title"])}</h1>
<div id="G" style="display:grid;grid-template-columns:repeat(3,1fr);gap:20px;padding:0 36px">{cards}</div>
<div style="position:absolute;bottom:42px;width:100%;text-align:center;font:600 28px Inter;color:#475569">@things__explained</div>
<style>.c{{background:#fff;border-radius:22px;box-shadow:0 4px 14px #0001;height:var(--h);position:relative;overflow:hidden}}
.h{{color:#fff;font:700 23px/1.15 Inter;padding:12px 14px;display:flex;align-items:center}} .h b{{background:#fff3;border-radius:50%;min-width:30px;text-align:center;padding:2px 4px;margin-right:9px}}
p{{font:500 21px/1.32 Inter;margin:10px 15px 0;color:#1E293B}} .e{{position:absolute;right:13px;bottom:6px;font-size:40px;font-family:'Noto Color Emoji'}}</style></body>'''
def band(r,k):
  bs=B[k%6:]+B[:k%6]
  rh="".join(f'''<div class="r" style="border-color:{bs[i][0]};background:{bs[i][1]}"><span class="i">{g["e"]}</span><div class="t"><h2>{E(g["t"])}</h2>{"".join(f'<div class="l"><b>{E(a)}</b><span>{E(d)}</span></div>' for a,d in g["items"])}</div></div>''' for i,g in enumerate(r['groups']))
  return f'''<body style="margin:0;width:1080px;height:1350px;background:#F8FAFC;font-family:Inter;color:#0F172A;overflow:hidden">
<h1 id="T" style="text-align:center;font:900 60px/1.05 'Inter Display';margin:38px 40px 24px;text-transform:uppercase;letter-spacing:-1px">{E(r["title"])}</h1><div id="G">{rh}</div>
<div style="text-align:center;font:500 27px Inter;margin-top:14px">{E(r.get("tagline",""))}</div>
<div style="position:absolute;bottom:34px;width:100%;text-align:center;font:700 26px Inter;color:#475569">@things__explained</div>
<style>.r{{display:flex;align-items:center;border:4px solid;border-radius:60px;margin:0 36px 14px;padding:10px 28px;height:var(--h);box-sizing:border-box;overflow:hidden}}
.i{{font-family:'Noto Color Emoji';font-size:64px;width:100px;flex:none}} h2{{margin:0 0 4px;font:800 25px Inter}}
.l{{display:flex;font-size:19px;line-height:1.28}} .l b{{width:250px;flex:none;font-weight:700}} .l span{{color:#1E293B}}</style></body>'''
for k,r in enumerate(R):
  open(f"h/{k+1:03d}.html","w").write('<html><head><meta charset="utf-8"></head>'+(grid if r['kind']=='grid' else band)(r,k)+'</html>')
