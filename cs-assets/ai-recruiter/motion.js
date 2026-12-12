const { chromium } = require('playwright'); const fs=require('fs'); const {execSync}=require('child_process');
const src=fs.readFileSync('out/air-hero.html','utf8');
// reuse composed hero, add motion layers
const css=`<style>
@keyframes f1{0%,100%{transform:translateY(0)}50%{transform:translateY(-18px)}}
@keyframes f2{0%,100%{transform:translateY(0)}50%{transform:translateY(14px)}}
@keyframes f3{0%,100%{transform:translate(0,0)}50%{transform:translate(-10px,-12px)}}
@keyframes orb{0%{transform:translate(0,0) scale(1)}33%{transform:translate(-260px,120px) scale(1.15)}66%{transform:translate(-80px,260px) scale(.9)}100%{transform:translate(0,0) scale(1)}}
@keyframes chip{0%,30%{background:#3b3bf5;color:#fff;box-shadow:0 18px 40px -12px rgba(59,59,245,.7)}36%,100%{background:rgba(255,255,255,.85);color:#3a3f63;box-shadow:0 10px 30px -16px rgba(20,20,80,.3)}}
@keyframes scan{0%{transform:translateY(-120px);opacity:0}10%{opacity:.9}60%{opacity:.9}70%,100%{transform:translateY(760px);opacity:0}}
@keyframes ping{0%{transform:scale(.6);opacity:.9}100%{transform:scale(2.4);opacity:0}}
#p>div:nth-of-type(n){will-change:transform}
.orb{position:absolute;right:-120px;top:-200px;width:900px;height:900px;border-radius:50%;background:radial-gradient(circle,rgba(59,59,245,.35),transparent 65%);animation:orb 8s ease-in-out infinite}
.chips{position:absolute;left:60px;top:392px;display:flex;gap:14px}
.chips b{font:600 22px Figtree,Inter,sans-serif;padding:14px 24px;border-radius:999px;animation:chip 8s linear infinite}
.chips b:nth-child(2){animation-delay:-5.333s}.chips b:nth-child(3){animation-delay:-2.666s}
.scan{position:absolute;left:480px;width:1240px;top:110px;height:90px;background:linear-gradient(180deg,transparent,rgba(127,224,200,.35),transparent);animation:scan 4s ease-in-out infinite;pointer-events:none}
.dot{position:absolute;left:96px;top:520px;width:18px;height:18px;border-radius:50%;background:#7fe0c8}
.dot::after{content:'';position:absolute;inset:0;border-radius:50%;background:#7fe0c8;animation:ping 2s ease-out infinite}
</style>`;
let html=src.replace('</head>',css+'</head>').replace('<div id=p style="','<div id=p style="').replace(/(<div id=p[^>]*>)/,'$1<div class=orb></div>');
// tag the three main layers with float animations (they are the last three absolutely positioned children)
let n=0; html=html.replace(/<div style="position:absolute;left:(480|60|1500)px;top:(90|470|40)px;/g,(m,x)=>m.replace('<div style="','<div style="animation:'+({480:'f3 8s',60:'f1 4s',1500:'f2 4s'}[x])+' ease-in-out infinite;'));
html=html.replace(/<\/div><\/body>/,`<div class=scan></div><div class=chips><b>Screen</b><b>Schedule</b><b>Feedback</b></div></div></body>`);
fs.writeFileSync('out/hero-motion.html',html);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1880,height:882},deviceScaleFactor:1});
await p.goto('file://'+process.cwd()+'/out/hero-motion.html',{waitUntil:'load'});await p.waitForTimeout(500);
fs.rmSync('frames',{recursive:true,force:true});fs.mkdirSync('frames');
const F=30,D=8;
for(let i=0;i<F*D;i++){await p.evaluate(t=>document.getAnimations().forEach(a=>{a.pause();a.currentTime=t}),i*1000/F);
 await p.screenshot({path:`frames/${String(i).padStart(4,'0')}.png`,clip:{x:0,y:0,width:1880,height:882}});}
await b.close();
execSync('ffmpeg -y -loglevel error -framerate 30 -i frames/%04d.png -vf scale=1880:882 -c:v libx264 -pix_fmt yuv420p -crf 22 -preset slow -movflags +faststart out/air-hero.mp4');
execSync('ffmpeg -y -loglevel error -framerate 30 -i frames/%04d.png -c:v libvpx-vp9 -b:v 0 -crf 36 -row-mt 1 out/air-hero.webm');
fs.copyFileSync('frames/0000.png','out/air-hero-poster.png');
})();
