"""Shared builder: 2x2 grid prompts in the 'What the Big Three Agreed' style. Scene rows: line~label~label|description."""
import re, pathlib
STYLE=re.sub(r'"\s*\n\s*"',"",re.search(r'STYLE = \("(.*?)"\)\n',open("prompts/bigthree/scenes.py").read(),re.S)[1])
GRID=re.search(r'^GRID="(.*?)"$',open("prompts/build_doomsday_bigthree.py").read(),re.M)[1]
P=["Top-left","Top-right","Bottom-left","Bottom-right"]
def build(name,title,rows,chars,script,banned):
    S=[]
    for l in rows.strip().split("\n"):
        a,d=l.split("|"); a,*lab=a.split("~"); S.append((a,lab,d))
        assert all(f'"{x}"' in d for x in lab) and d.count('"')==2*len(lab),a
        assert not re.search(banned,d),d
    N=lambda t: re.sub(r"\s*—\s*","—",t).split()  # a line may break at an em dash
    assert N(" ".join(x[0] for x in S))==N(script),"script words changed"
    assert len(S)%4==0,len(S)
    o=[f"# {title}: 2x2 grid prompts ({len(S)//4} grids, {len(S)} scenes)","","One box = one square image with four scenes. Order: top-left, top-right, bottom-left, bottom-right.",""]
    for g in range(0,len(S),4):
        q=S[g:g+4]; body=" ".join(x[2] for x in q)
        pan=" ".join(f"{P[i]} panel: {d} "+("The only text in this panel is "+" and ".join(f'"{x}"' for x in lab)+"." if lab else "No text in this panel.") for i,(_,lab,d) in enumerate(q))
        ch=" ".join(f"{k}: {v}." for k,v in chars.items() if k in body)
        o+=[f'### {g//4+1}. "{" / ".join(x[0] for x in q)}"',"","```text",f"{STYLE} {GRID} {pan} {ch}".strip(),"```",""]
    d=pathlib.Path("prompts")/name; d.mkdir(exist_ok=True)
    (d/f"{name}_grid_prompts.md").write_text("\n".join(o)); (d/f"{name}_script.txt").write_text(script.strip()+"\n")
    print(name,len(S),"scenes",len(S)//4,"grids, longest box",max(map(len,o)))
