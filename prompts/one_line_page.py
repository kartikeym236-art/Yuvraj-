"""Turn <name>_image_prompts.md into a page of one-line copy boxes (same wording).
    python prompts/one_line_page.py prompts/<name>/<name>_image_prompts.md"""
import re, sys, html, pathlib
p=pathlib.Path(sys.argv[1]); t=p.read_text()
S=re.findall(r'^### (\d+)\. "(.*)"\n\n```text\n(.*)\n```$',t,re.M); assert len(S)==t.count("```text")
title=re.match(r"# ([^:\n]+)",t)[1]
rows="\n".join(f'<section><h2>{n}. {html.escape(l)}</h2><div class="b"><input readonly aria-label="Prompt {n}" value="{html.escape(x)}"><button>Copy</button></div></section>' for n,l,x in S)
p.with_suffix(".html").write_text(f'''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{html.escape(title)}</title>
<style>:root{{color-scheme:light}}body{{margin:0 auto;max-width:720px;padding:16px;background:#faf7ef;color:#2b2b28;font:16px/1.35 system-ui,sans-serif}}h1{{font-size:20px;margin:0 0 12px}}
section{{padding:8px 0}}h2{{font-size:15px;font-weight:600;margin:0 0 5px}}.b{{display:flex;gap:8px}}input{{flex:1;min-width:0;height:44px;box-sizing:border-box;padding:0 10px;border:1px solid #cfc8b6;border-radius:8px;background:#fff;color:#55534c;font:16px ui-monospace,monospace;text-overflow:ellipsis}}
button{{width:84px;height:44px;border:0;border-radius:8px;background:#3f5a4c;color:#fff;font:600 15px system-ui,sans-serif}}button.ok{{background:#b9c9bd;color:#24382d}}</style></head><body>
<h1>{html.escape(title)}: {len(S)} prompts</h1>
{rows}
<script>document.querySelectorAll(".b").forEach(d=>{{const i=d.children[0],b=d.children[1];b.onclick=async()=>{{let ok=false;try{{await navigator.clipboard.writeText(i.value);ok=true}}catch(e){{i.focus();i.setSelectionRange(0,i.value.length);try{{ok=document.execCommand("copy")}}catch(_){{}}}}b.textContent=ok?"Copied":"Selected";b.className=ok?"ok":""}}}})</script></body></html>''')
print(p.with_suffix(".html"),len(S))
