const { chromium } = require('playwright'); const fs=require('fs');
(async()=>{const b=await chromium.launch();
for (const d of ['da','db']) for (const f of fs.readdirSync(d).filter(x=>x.endsWith('.html')&&x[0]!='_')){ let h=fs.readFileSync(d+'/'+f,'utf8');
 const s=h.indexOf('<sc-if value="{{ exact }}"'); const e=h.indexOf('<sc-if value="{{ editable }}"');
 let body=h.slice(h.indexOf('>',s)+1, e); body=body.replace(/<\/sc-if>\s*$/,'');
 const st=(h.match(/<helmet>([\s\S]*?)<\/helmet>/)||[,''])[1];
 fs.writeFileSync(d+'/_r.html','<!doctype html><html><head>'+st+'</head><body style="margin:0">'+body+'</body></html>');
 const p=await b.newPage({deviceScaleFactor:2,viewport:{width:1600,height:1000}});
 await p.goto('file://'+process.cwd()+'/'+d+'/_r.html',{waitUntil:'load'});
 await p.waitForTimeout(300);
 const el=await p.$('body > div'); await el.screenshot({path:'shots/'+f.replace('.html','.png')});
 await p.close();}
await b.close();})();
