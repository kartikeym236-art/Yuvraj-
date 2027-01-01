# exec()'d inside the Composio workbench (needs run_composio_tool / proxy_execute helpers).
# State comes from Instagram itself: a plan item is done if a recent post's caption matches.
import json,time,random,requests,threading
SHA="b84d6206ada7dd5f0f6cd4435718b8d980135121"
BASE=f"https://raw.githubusercontent.com/kartikeym236-art/Yuvraj-/{SHA}/posts/c100/"
IG='29157435047217554';ACC='instagram_shend-figged'
PLAN=requests.get(BASE+"plan.json").json()
STATUS={'posted_now':[],'err':[]}
def posted_keys():
    keys=set();url=f'/{IG}/media';params={'fields':'caption','limit':'100'}
    r,e=proxy_execute('GET',url,'instagram',query_params=params)
    for m in (r or {}).get('data',[]): keys.add((m.get('caption') or '').strip()[:60])
    return keys
def todo():
    k=posted_keys();return [p for p in PLAN if p['cap'].strip()[:60] not in k]
def post_one(p):
    kids=[]
    for j in range(p['n']):
        r,e=run_composio_tool('INSTAGRAM_POST_IG_USER_MEDIA',{'ig_user_id':IG,'image_url':BASE+f"out/{p['i']:03d}/{j}.jpg",'is_carousel_item':True},account=ACC)
        if e or not r.get('data',{}).get('id'): raise Exception('child '+str(e or r)[:200])
        kids.append(r['data']['id'])
    r,e=proxy_execute('POST',f'/{IG}/media','instagram',body={'media_type':'CAROUSEL','children':','.join(kids),'caption':p['cap']})
    if e or not (r or {}).get('id'): raise Exception('carousel '+str(e or r)[:200])
    for _ in range(15):
        time.sleep(10)
        q,e2=run_composio_tool('INSTAGRAM_POST_IG_USER_MEDIA_PUBLISH',{'ig_user_id':IG,'creation_id':r['id']},account=ACC)
        if (q or {}).get('data',{}).get('id'): return q['data']['id']
    raise Exception('publish '+str(e2 or q)[:200])
def run_hour(n=4):
    # n posts spread across ~55 min with random gaps
    gaps=sorted(random.uniform(0,52) for _ in range(n));t0=time.time()
    for g in gaps:
        wait=t0+g*60-time.time()
        if wait>0: time.sleep(wait)
        t=todo()
        if not t: return
        try: STATUS['posted_now'].append(post_one(t[0]))
        except Exception as ex: STATUS['err'].append(str(ex)[:200])
