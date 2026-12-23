import re, html, sys
sys.path.insert(0, '.')
from scenes_v2 import S as SC

src = open('grid.py').read()
G = eval(src[src.index('G=(')+2:src.index('\nA=')].strip())
A = "THE STICK MAN = the same stick figure in every panel he appears in."
CTA = [
 "If you want to understand geopolitics, THE STICK MAN sits at a desk with a large world map behind him, holding a small globe.",
 "Then this page is for you. THE STICK MAN holds up a tablet showing a world map, a lake and a tree behind him.",
 "So follow along. THE STICK MAN points at a big round button with a plus sign on it, a calm meadow behind him.",
]
pos = ["TOP-LEFT", "TOP-RIGHT", "BOTTOM-LEFT", "BOTTOM-RIGHT"]

titles, counts = [], []
for ln in open('reels.txt'):
    ln = ln.rstrip('\n')
    if ln.startswith('# '):
        titles.append(ln[2:]); counts.append(0)
    elif ln:
        counts[-1] += 1
assert [c for c in counts] == [len(x) - 0 for x in [[0]*c for c in counts]]
for i, c in enumerate(counts):
    assert c == len(SC[i]), (i + 1, c, len(SC[i]))

def panel(scene):
    return scene if 'stick figure' in scene else scene + " No people."

prompts = []   # (reel_title, grid_label, scenes_label, text)
for i, t in enumerate(titles):
    scenes = SC[i] + CTA
    n = (len(scenes) + 3) // 4
    for g in range(n):
        ch = scenes[g*4:g*4+4]
        body = []
        for k, sc in enumerate(ch):
            body.append("%s panel: %s" % (pos[k], panel(sc)))
        for k in range(len(ch), 4):
            body.append("%s panel: a simple calm scenic background matching the others, no people." % pos[k])
        an = ("\n" + A) if any("THE STICK MAN" in sc for sc in ch) else ""
        text = "%s\n\n%s%s" % (G, "\n".join(body), an)
        text = re.sub(r' ?with full (heads of )?hair', '', text)
        prompts.append((t, "Grid %02d" % (g+1), "scenes %d–%d" % (g*4+1, g*4+len(ch)), text))

# Markdown copy (same content)
md = ["# Geography & geopolitics x10 — 2x2 GRID image prompts (Men Who Don't Chase style)\n"]
cur = None
for t, gl, sl, text in prompts:
    if t != cur:
        md.append("\n# %s\n" % t); cur = t
    md.append("### %s  ·  %s\n\n```\n%s\n```\n" % (gl, sl, text))
open('grid_prompts.md', 'w').write("\n".join(md))

# HTML with a copy button per prompt box
cards = []
cur = None
for idx, (t, gl, sl, text) in enumerate(prompts):
    if t != cur:
        if cur is not None:
            cards.append('</section>')
        cards.append('<section><h2>%s</h2>' % html.escape(t))
        cur = t
    cards.append(
      '<div class="card"><div class="hd"><span>%s · %s</span>'
      '<button onclick="copyBox(this)">Copy</button></div>'
      '<pre>%s</pre></div>' % (gl, sl, html.escape(text)))
cards.append('</section>')

page = """<!doctype html><html><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Geo9 grid prompts</title>
<style>
:root{--bg:#fbf8f1;--fg:#222;--muted:#777;--box:#fff;--line:#e4dccb;--btn:#2d2a26;--btnfg:#fbf8f1}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){--bg:#1d1b18;--fg:#eee;--muted:#aaa;--box:#26231f;--line:#3a352d;--btn:#eee;--btnfg:#1d1b18}}
:root[data-theme="dark"]{--bg:#1d1b18;--fg:#eee;--muted:#aaa;--box:#26231f;--line:#3a352d;--btn:#eee;--btnfg:#1d1b18}
body{margin:0;background:var(--bg);color:var(--fg);font:15px/1.5 system-ui,sans-serif;padding:16px}
h1{font-size:22px;margin:0 0 4px} .sub{color:var(--muted);margin:0 0 20px}
h2{font-size:18px;margin:28px 0 10px;border-bottom:1px solid var(--line);padding-bottom:6px}
.card{background:var(--box);border:1px solid var(--line);border-radius:10px;margin:0 0 12px;overflow:hidden}
.hd{display:flex;justify-content:space-between;align-items:center;padding:8px 12px;border-bottom:1px solid var(--line);font-size:13px;color:var(--muted)}
button{background:var(--btn);color:var(--btnfg);border:0;border-radius:6px;padding:6px 12px;font-size:13px;cursor:pointer}
pre{margin:0;padding:12px;white-space:pre-wrap;word-wrap:break-word;font:13px/1.5 ui-monospace,Menlo,monospace;max-height:320px;overflow:auto}
</style></head><body>
<h1>Geo9 — 2x2 grid prompts</h1>
<p class="sub">Men Who Don't Chase creamy stick-figure style. One box per grid: press Copy, paste into the image tool, save as 001.png, 002.png… in reel order.</p>
""" + "\n".join(cards) + """
<script>
function copyBox(btn){
  var text = btn.closest('.card').querySelector('pre').innerText;
  var done = function(){ btn.textContent='Copied'; setTimeout(function(){btn.textContent='Copy';},1200); };
  if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(text).then(done, fallback); }
  else { fallback(); }
  function fallback(){
    var ta=document.createElement('textarea'); ta.value=text; document.body.appendChild(ta);
    ta.select(); try{document.execCommand('copy');done();}catch(e){} ta.remove();
  }
}
</script></body></html>"""
open('grid_prompts.html', 'w').write(page)
print("grids:", len(prompts))
