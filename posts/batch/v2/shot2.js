const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
for(const f of process.argv.slice(2)){await p.goto('file://'+__dirname+'/'+f+'.html');
 const r=await p.evaluate(()=>{const g=document.getElementById('G');const grid=g.classList.contains('g');
  const tl=document.querySelector('.tl');const avail=1350-95-(tl?50:0)-g.getBoundingClientRect().top;
  const n=grid?Math.ceil(g.children.length/3):g.children.length;const gap=grid?18:14;
  document.body.style.setProperty('--h',Math.min(Math.floor((avail-gap*(n-1))/n),grid?400:175)+'px');
  let o=0;for(const c of g.children)if(c.scrollHeight>c.clientHeight+1)o++;return o});
 console.log(f,'overflow',r);await p.waitForTimeout(80);await p.screenshot({path:__dirname+'/'+f+'.png'});}
await b.close()})()
