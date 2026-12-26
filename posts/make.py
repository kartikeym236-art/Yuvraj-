import asyncio
from playwright.async_api import async_playwright
C=["#E5484D","#F59E0B","#EAB308","#22A06B","#0EA5A4","#2563EB","#7C3AED","#DB2777","#EA580C","#16A34A","#0891B2","#9333EA"]
grid=[("Confirmation Bias","🔍","You notice what proves you right and ignore what proves you wrong."),
("Anchoring","⚓","The first number you hear shapes every judgment after it."),
("Sunk Cost Fallacy","💸","You keep going because you've already invested, not because it's worth it."),
("Dunning–Kruger Effect","📈","Beginners overrate their skill; experts often underrate theirs."),
("Availability Heuristic","📰","Vivid, recent examples feel more common than they really are."),
("Bandwagon Effect","🐑","Ideas seem more right the more people believe them."),
("Survivorship Bias","✈️","You study the winners and forget the failures you never saw."),
("Hindsight Bias","🔮","After it happens, you feel you 'knew it all along'."),
("Negativity Bias","⚡","One insult outweighs five compliments in your memory."),
("Halo Effect","😇","One good trait makes you assume someone is good at everything."),
("Loss Aversion","🎲","Losing $100 hurts about twice as much as winning $100 feels good."),
("Spotlight Effect","🔦","You think people notice your mistakes far more than they do.")]
cards="".join(f'<div class="c"><div class="h" style="background:{C[i]}"><b>{i+1}</b>{t}</div><p>{d}</p><span class="e">{e}</span></div>' for i,(t,e,d) in enumerate(grid))
p1=f'''<html><body style="margin:0;width:1080px;height:1350px;background:#F4F6FB;font-family:Inter;color:#0F1B3D">
<h1 style="text-align:center;font:800 64px 'Inter Display';margin:44px 0 30px">12 Cognitive Biases Explained</h1>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:22px;padding:0 36px">{cards}</div>
<div style="text-align:center;font:600 28px Inter;margin-top:26px;color:#475569">@things__explained</div>
<style>.c{{background:#fff;border-radius:22px;box-shadow:0 4px 14px #0001;height:240px;position:relative;overflow:hidden}}
.h{{color:#fff;font:700 25px Inter;padding:13px 16px;line-height:1.15}} .h b{{background:#fff3;border-radius:50%;padding:2px 10px;margin-right:9px}}
p{{font:500 23px/1.32 Inter;margin:12px 16px;color:#1E293B}} .e{{position:absolute;right:14px;bottom:8px;font-size:44px;font-family:'Noto Color Emoji'}}</style></body></html>'''
rows=[("ARGUMENTS","🗣️","#3B82F6","#DBEAFE",[("Ad Hominem","Attacking the person instead of their argument."),("Straw Man","Twisting someone's view into a weaker version."),("Red Herring","Changing the subject to dodge the real question.")]),
("EVIDENCE","🧪","#10B981","#D1FAE5",[("Anecdotal","Using one personal story as proof of a general rule."),("Cherry Picking","Showing only the data that supports your side."),("Burden of Proof","The one making a claim must prove it, not the doubter.")]),
("CAUSE & EFFECT","🎯","#EF4444","#FEE2E2",[("Post Hoc","B came after A, so A must have caused B."),("Correlation ≠ Causation","Moving together doesn't mean one causes the other."),("Slippery Slope","Claiming one small step must lead to disaster.")]),
("CHOICES","🔀","#F59E0B","#FEF3C7",[("False Dilemma","Pretending there are only two options."),("Appeal to Nature","Assuming natural means good or safe."),("Middle Ground","Assuming the truth must lie between two extremes.")]),
("AUTHORITY","👑","#8B5CF6","#EDE9FE",[("Appeal to Authority","It's true because an expert outside their field said so."),("Appeal to Popularity","It's true because many people believe it."),("Tradition","It's right because it's always been done this way.")]),
("REASONING","🧠","#EAB308","#FEF9C3",[("Circular Reasoning","Using the conclusion as its own proof."),("Occam's Razor","The simplest explanation is usually the best start."),("Tu Quoque","'You do it too' doesn't make the argument wrong.")])]
rh="".join(f'''<div class="r" style="border-color:{c};background:{bg}"><span class="i">{e}</span><div class="t"><h2>{t}</h2>{"".join(f'<div class="l"><b>{a}</b><span>{d}</span></div>' for a,d in it)}</div></div>''' for t,e,c,bg,it in rows)
p2=f'''<html><body style="margin:0;width:1080px;height:1350px;background:#F8FAFC;font-family:Inter;color:#0F172A">
<h1 style="text-align:center;font:900 68px 'Inter Display';margin:40px 0 26px;letter-spacing:-1px">LOGIC CHEAT SHEET</h1>{rh}
<div style="text-align:center;font:500 28px Inter;margin-top:18px">Good thinking starts with spotting bad arguments.</div>
<div style="text-align:center;font:700 26px Inter;margin-top:10px;color:#475569">@things__explained</div>
<style>.r{{display:flex;align-items:center;border:4px solid;border-radius:70px;margin:0 40px 16px;padding:12px 30px;height:150px;box-sizing:border-box}}
.i{{font-family:'Noto Color Emoji';font-size:72px;width:110px}} h2{{margin:0 0 5px;font:800 27px Inter}}
.l{{display:flex;font-size:21px;line-height:1.3}} .l b{{width:270px;flex:none;font-weight:700}} .l span{{color:#1E293B}}</style></body></html>'''
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page(viewport={"width":1080,"height":1350})
    for n,h in (("biases",p1),("logic",p2)):
      await pg.set_content(h);await pg.wait_for_timeout(300);await pg.screenshot(path=f"{n}.png")
    await b.close()
asyncio.run(main())
