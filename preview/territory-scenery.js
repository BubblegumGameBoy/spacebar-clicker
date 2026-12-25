/* Each region's battlefield: a tint over the shared meadow plus props off the marching road. Drawing only; no rules. */
window.TerritoryScenery=(()=>{
 'use strict';
 const TREE=0,ROCK=1,PINE=3;
 // filter: applied to the meadow picture. tint: colour washed over the tree and rock sprites. props: [kind, x, y, height].
 const REGIONS=[
  {filter:'none',tint:null,props:[[TREE,300,265,120],[PINE,470,250,120],[TREE,760,245,105],[PINE,240,790,150],[TREE,560,830,150],[PINE,930,800,140]]},
  {filter:'sepia(.4) hue-rotate(-14deg) saturate(1.6)',tint:'#c4702a88',props:[[TREE,280,265,125],[TREE,520,245,115],[TREE,870,250,110],[TREE,360,810,155],[TREE,760,830,155],['banner',620,265,80],['banner',1010,760,95]]},
  {filter:'saturate(.35) brightness(.95)',tint:'#80808066',props:[[ROCK,290,270,105],[ROCK,610,250,95],[ROCK,900,255,110],[ROCK,250,800,130],[ROCK,690,830,140],['banner',460,265,85],['banner',980,780,95]]},
  {filter:'hue-rotate(28deg) saturate(.8) brightness(.72)',tint:'#2d5a4a77',props:[['pond',360,250,70],['pond',800,245,60],['pond',330,770,95],['pond',820,800,105],['mushroom',560,275,48],['mushroom',1010,290,42],['mushroom',580,760,58],['mushroom',200,690,46]]},
  {filter:'hue-rotate(95deg) saturate(.6) brightness(.48)',tint:'#18244caa',props:[[PINE,270,265,135],[PINE,410,245,120],[PINE,720,250,130],[PINE,940,255,120],[PINE,260,815,165],[PINE,620,840,170],[PINE,960,800,155],['torch',560,290,55],['torch',800,700,65]]},
  {filter:'saturate(.45) brightness(1.08) contrast(.78)',tint:'#c5cfc677',props:[['stone',300,270,75],['stone',420,260,65],['stone',540,270,75],['stone',830,265,75],['stone',320,760,95],['stone',500,780,85],['stone',680,760,95],['torch',360,700,60],['torch',620,700,60]]},
  {filter:'sepia(.8) saturate(.95) brightness(.6)',tint:'#6b432577',props:[['hole',330,260,44],['hole',640,250,38],['hole',930,265,42],['hole',300,760,58],['hole',720,790,62],[ROCK,480,255,80],[ROCK,520,820,125],[ROCK,960,790,110]]},
  {filter:'saturate(.1) brightness(1.42) contrast(.82)',tint:'#e9f2f7aa',props:[[PINE,270,265,130],[ROCK,480,255,85],[PINE,760,250,125],[PINE,980,265,115],[PINE,260,810,160],[ROCK,560,820,120],[PINE,860,820,155]]},
  {filter:'sepia(.75) hue-rotate(-26deg) saturate(1.5) brightness(.48)',tint:'#2a1712bb',props:[['stake',300,270,55],['stake',420,260,55],['stake',860,265,55],['fire',600,275,55],['fire',980,280,50],['stake',300,760,70],['stake',470,775,70],['fire',680,760,75],[ROCK,900,820,120]]},
  {filter:'hue-rotate(185deg) saturate(.85) brightness(.5)',tint:'#4a2470aa',props:[['crystal',300,270,80],['crystal',560,255,70],['crystal',880,265,85],['crystal',280,780,115],['crystal',640,820,125],['crystal',970,780,105],[TREE,440,250,110],[TREE,450,830,150]]}
 ];
 const tinted=new Map();
 function sprite(objects,crops,i,region){const key=region+':'+i;if(tinted.has(key))return tinted.get(key);const c=crops[i];if(!c||!objects.complete)return null;const canvas=document.createElement('canvas');canvas.width=c.w;canvas.height=c.h;const x=canvas.getContext('2d');x.drawImage(objects,c.x,c.y,c.w,c.h,0,0,c.w,c.h);const tint=REGIONS[region].tint;if(tint){x.globalCompositeOperation='source-atop';x.fillStyle=tint;x.fillRect(0,0,c.w,c.h);}tinted.set(key,canvas);return canvas;}
 function poly(ctx,points,fill){ctx.fillStyle=fill;ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill();}
 function oval(ctx,x,y,rx,ry,fill){ctx.fillStyle=fill;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fill();}
 function glow(ctx,y,r,color){const g=ctx.createRadialGradient(0,y,0,0,y,r);g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');ctx.fillStyle=g;ctx.fillRect(-r,y-r,r*2,r*2);}
 // Props are drawn in a unit box: feet at (0,0), top at (0,-1).
 const SHAPES={
  pond(c){oval(c,0,-.3,1.15,.36,'#28483c');oval(c,0,-.31,1.05,.3,'#4b7d6d');oval(c,-.3,-.36,.4,.08,'#83b29b');oval(c,.45,-.24,.2,.05,'#9ac7ac');},
  mushroom(c){poly(c,[[-.12,0],[.12,0],[.08,-.6],[-.08,-.6]],'#d9d3b4');oval(c,0,-.62,.46,.3,'#7f9c3c');oval(c,0,-.5,.46,.1,'#56702c');oval(c,-.15,-.75,.09,.06,'#dbe59a');oval(c,.18,-.68,.07,.05,'#dbe59a');},
  banner(c){poly(c,[[-.03,0],[.03,0],[.03,-1],[-.03,-1]],'#4c3a28');poly(c,[[.03,-.97],[.52,-.93],[.4,-.74],[.52,-.55],[.03,-.5]],'#a6463e');poly(c,[[.12,-.84],[.3,-.82],[.3,-.65],[.12,-.63]],'#e0c27c');},
  torch(c){glow(c,-.82,.6,'#ffb84a88');poly(c,[[-.05,0],[.05,0],[.07,-.68],[-.07,-.68]],'#4c3a28');poly(c,[[-.14,-.66],[.14,-.66],[.09,-.88],[0,-1.05],[-.09,-.88]],'#f08a32');poly(c,[[-.07,-.67],[.07,-.67],[0,-.9]],'#ffe08a');},
  stone(c){oval(c,0,0,.36,.09,'#0003');poly(c,[[-.26,0],[.26,0],[.22,-.82],[.08,-1],[-.14,-.96],[-.24,-.78]],'#8d958c');poly(c,[[.1,0],[.26,0],[.22,-.82],[.08,-1]],'#6c756d');poly(c,[[-.12,-.7],[.06,-.7],[.06,-.62],[-.12,-.62]],'#b8d5b4');poly(c,[[-.07,-.78],[.01,-.78],[.01,-.38],[-.07,-.38]],'#b8d5b4');},
  hole(c){oval(c,0,-.28,1.05,.42,'#8a6243');oval(c,.02,-.26,.8,.28,'#2a1c13');oval(c,-.8,-.05,.22,.12,'#75513a');oval(c,.8,-.1,.18,.1,'#75513a');},
  stake(c){for(const x of [-.5,-.17,.17,.5])poly(c,[[x-.09,0],[x+.09,0],[x+.14,-.72],[x+.04,-1],[x-.06,-.72]],'#a07a52');poly(c,[[-.66,-.34],[.7,-.44],[.7,-.36],[-.66,-.26]],'#cda673');},
  fire(c){glow(c,-.4,.95,'#ff7a2a88');poly(c,[[-.4,0],[.4,0],[.34,-.12],[-.34,-.12]],'#2b1a12');poly(c,[[-.3,-.08],[.3,-.08],[.24,-.5],[.1,-.42],[0,-.95],[-.12,-.5],[-.24,-.6]],'#e0602a');poly(c,[[-.14,-.08],[.16,-.08],[.06,-.5],[-.06,-.36]],'#ffd27a');},
  crystal(c){glow(c,-.4,.75,'#b57cff66');poly(c,[[-.14,0],[.14,0],[.18,-.7],[0,-1],[-.18,-.7]],'#9a6be0');poly(c,[[0,0],[.14,0],[.18,-.7],[0,-1]],'#6b3fb0');poly(c,[[-.36,0],[-.14,0],[-.2,-.42],[-.36,-.55]],'#b590ef');poly(c,[[.16,0],[.36,0],[.42,-.38],[.26,-.5]],'#7a4cc0');}
 };
 const region=id=>Math.min(REGIONS.length-1,Math.max(0,Math.ceil(id/3)-1));
 let applied='';
 // id 0 is the home clearing, which keeps its own colours.
 function dress(id){const filter=id?REGIONS[region(id)].filter:'none';if(filter===applied)return;applied=filter;const image=document.getElementById('bgImg');if(image)image.style.filter=filter;}
 function draw(ctx,v,id,objects,crops){const r=region(id);for(const [kind,x,y,h] of REGIONS[r].props){const px=v.ox+x*v.z,py=v.oy+y*v.z,size=h*v.z;
   if(typeof kind==='number'){const s=sprite(objects,crops,kind,r);if(s){const w=size*s.width/s.height;ctx.drawImage(s,px-w/2,py-size,w,size);}continue;}
   ctx.save();ctx.translate(px,py);ctx.scale(size,size);SHAPES[kind](ctx);ctx.restore();}}
 return {dress,draw,REGIONS};
})();
