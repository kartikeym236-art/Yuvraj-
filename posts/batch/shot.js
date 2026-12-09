const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
const fs=require('fs');const bad=[];
for(const f of fs.readdirSync(__dirname+'/h').sort()){await p.goto('file://'+__dirname+'/h/'+f);
 // fit: compute available height for cards/rows
 const r=await p.evaluate(()=>{const g=document.getElementById('G');const grid=g.style.display=='grid';
  const top=g.getBoundingClientRect().top;const avail=(grid?1350-110:1350-130)-top;
  const n=grid?4:6;const gap=grid?20:14;const h=Math.floor((avail-gap*(n-1))/n)-(grid?0:0);
  document.body.style.setProperty('--h',(grid?h:Math.min(h,170))+'px');
  let over=0;for(const c of g.children){if(c.scrollHeight>c.clientHeight+1)over++;}
  return {h,over}});
 if(r.over||r.h<140)bad.push(f+' '+JSON.stringify(r));
 await p.waitForTimeout(80);await p.screenshot({path:__dirname+'/out/'+f.replace('.html','.png')});}
console.log('BAD',bad.join('\n'));await b.close()})()
