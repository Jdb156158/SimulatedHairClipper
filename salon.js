const head=$('#head'), brush=$('#hand'),paint=head.getContext('2d');
const fur=document.createElement('canvas');fur.width=900;fur.height=620;
const hair=fur.getContext('2d');
const trim=document.createElement('canvas');trim.width=900;trim.height=620;
const shortHair=trim.getContext('2d');shortHair.scale(2,2);
let coatPixels;
let guestIndex=0,win=false,points=[],left=0,drag=null,lastCut=0,confetti=[],anim=0;
const pets=[
 ['泡芙小羊','#fffde7','#ffefce','#ca8745','#8d482a','#ffe0a1','#e28952','#e9563f'],
 ['肉桂小熊','#ffd478','#d77830','#993f19','#6b2e20','#ffca75','#b9602b','#119684'],
 ['蜜桃猫咪','#fff3e0','#ffaf90','#d45443','#852e29','#ffead1','#e5987d','#cd5262']
];
paint.scale(2,2);hair.scale(2,2);
function blob(p,x,y,rx,ry,fill,stroke,width=3){
 p.beginPath();p.ellipse(x,y,rx,ry,0,0,Math.PI*2);
 if(fill){p.fillStyle=fill;p.fill()}
 if(stroke){p.lineWidth=width;p.strokeStyle=stroke;p.stroke()}
}
function face(t){
 const p=paint,kind=guestIndex%pets.length,pet=pets[kind],outline='#582b20';
 const ell=(...a)=>blob(p,...a);
 p.clearRect(0,0,450,480);
 p.save();p.lineCap='round';p.lineJoin='round';
 const grad=p.createLinearGradient(130,390,335,390);grad.addColorStop(0,'#652e26');grad.addColorStop(.45,'#b65d38');grad.addColorStop(1,'#612f22');
 p.fillStyle=grad;p.beginPath();p.roundRect(56,287,338,167,50);p.fill();p.lineWidth=5;p.strokeStyle=outline;p.stroke();
 ell(225,453,199,15,'#10232037');
 p.beginPath();p.moveTo(51,435);p.bezierCurveTo(60,310,390,310,399,435);p.quadraticCurveTo(225,492,51,435);p.fillStyle=pet[7];p.fill();p.stroke();
 p.save();p.clip();for(let i=-9;i<=9;i++){
 p.strokeStyle='#fff2b991';p.lineWidth=12;p.beginPath();p.moveTo(225+i*12,356);p.lineTo(225+i*26,470);p.stroke()
 }p.restore();
 ell(225,368,87,36,'#fff3cb',outline,4);
 for(const x of [94,356]){
   if(kind===2){
    p.save();p.translate(x,149);p.scale(x<225?1:-1,1);
    p.beginPath();p.moveTo(-26,94);p.quadraticCurveTo(-61,-78,-17,-63);p.lineTo(78,7);p.closePath();p.fillStyle='#fff2db';p.fill();p.lineWidth=5;p.strokeStyle=outline;p.stroke();
    p.beginPath();p.moveTo(-16,42);p.lineTo(-24,-42);p.lineTo(49,6);p.fillStyle='#ff8b8d';p.fill();p.restore()
   }else{
     const y=kind===0?273:163;
     ell(x,y,49,46,pet[5],outline,5);ell(x,y,34,29,'#da7e54');ell(x,y+3,29,24,'#ffb796')
   }
 }
 const faceG=p.createRadialGradient(191,241,42,225,246,158);
 faceG.addColorStop(0,'#fff3d6');faceG.addColorStop(.66,pet[5]);faceG.addColorStop(1,pet[6]);
 ell(225,244,141,137,faceG,outline,5);
 p.save();p.shadowColor='#63240855';p.shadowBlur=11;p.shadowOffsetY=7;
 p.drawImage(trim,0,0,450,310);p.restore();
 for(const s of [-1,1]){
   const x=225+s*65;
   ell(x+19*s,309,23,12,'#fa856d99');
   if(win||t%4200<139){
     p.beginPath();p.moveTo(x-15,284);p.quadraticCurveTo(x,260,x+15,284);p.lineWidth=8;p.strokeStyle=outline;p.stroke()
   }else{
     ell(x,280,15,20,'#352323','#5f3328',2);ell(x-4,272,6,7,'#fffef2');ell(x+6,286,2.8,3,'#ffe5cc')
   }
   if(kind===2)for(let i=-1;i<=1;i++){
     p.beginPath();p.moveTo(x+s*36,311+i*6);p.lineTo(x+s*75,308+i*15);p.strokeStyle='#6c4435';p.lineWidth=3;p.stroke()
   }
 }
 ell(225,312,42,30,'#fff4d7');
 if(win){ell(225,321,16,14,'#782d26');ell(225,327,12,6,'#ff9481')}
 p.strokeStyle=outline;p.lineWidth=4;p.stroke(new Path2D('M202 313 Q212 329 225 308 Q238 329 248 313'));
 ell(225,301,13,9,kind===2?'#f28278':'#50251a');ell(222,298,4,2,'#ffffffaa');
 for(const s of [-1,1]){
   ell(225+124*s,423,33,22,pet[5],outline,4);
   for(const a of [-6,6])ell(225+124*s+a,435,2,6,pet[6])
 }
 ell(225,418,17,17,'#ffdb69',outline,4);ell(221,411,7,3,'#fff9cb');ell(225,424,4,5,'#8c4624');
 p.restore();
 if(!win){
   p.save();p.shadowColor='#46180088';p.shadowBlur=15;p.shadowOffsetY=9;
   p.drawImage(fur,0,0,450,310);p.restore()
 }
}
// Draw the coat once per guest. Neighbouring strands share a direction and lighting,
// but have individual lengths, taper and curl.
function coat(p,kind,short,rand){
 const {sin,cos,sqrt}=Math;
 const palette=[
   ['#ad7649','#d9ab76','#ebc999','#f8e2be','#fff1d6','#fffbed','#ffffff'],
   ['#4a1e18','#7c341a','#a34820','#c76429','#e68b3e','#ffba6b','#ffdf9d'],
   ['#86382c','#b95334','#e27748','#fa986f','#ffb799','#ffdebc','#fff6da']
 ][kind];
 const color=t=>{
   const i=Math.min(5.99,Math.max(0,t)),a=palette[Math.floor(i)],b=palette[Math.floor(i)+1];
   const mix=k=>Math.round(parseInt(a.slice(k,k+2),16)*(1-i%1)+parseInt(b.slice(k,k+2),16)*(i%1));
   return 'rgb('+mix(1)+','+mix(3)+','+mix(5)+')'
 };
 const tones=Array.from({length:96},(_,i)=>color(i/16));
 const width=short?126:[148,134,127][kind], height=short?61:87, cy=short?157:137;
 const curl=[1.32,.52,.27][kind]*(short ? .55 : 1);
 const count=short?13500:21800;
 const radius=short?[13,10,16][kind]:[38,33,43][kind];
 p.clearRect(0,0,450,480);
 blob(p,225,cy,width-5,height-7,palette[2]);
 // Grow from the crown, blending groups of fine hairs into a soft fringe.
 for(let i=0;i<count;i++){
   const v=(i/count)*2-1,u=(rand()*2-1)*sqrt(1-v*v);
   const z=sqrt(Math.max(0,1-u*u-v*v));
   const x=225+width*u;
   const fringe=short?[6*sin(15*u),-12*u,11*sin(6*u)][kind]:0;
   const y=cy+height*v+u*(kind===2?-10:0)+fringe*Math.max(0,v);
   const flow=sin(x*.086+y*.042+sin(.06*y)*1.4)+.55*sin(x*.16-y*.096);
   const sweep=[.19,-.36,.48][kind];
   const direction=Math.atan2(.46+v*.85+.12*sin(x*.062),u*.91+sweep+.17*cos(.046*y))+.26*flow*curl+(rand()-.5)*.27;
   const len=radius*(.69+rand()*.39+.08*flow)*(rand()<.04?1.19:1);
   const dx=len*cos(direction),dy=len*sin(direction);
   const wave=curl*(.39*sin(x*.06-y*.067)+.18*flow)+(rand()-.5)*.25;
   const bend=wave+.21*cos(.075*x+.108*y)*curl;
   const shine=sin(.148*x+.045*y+flow)+.32*cos(x*.28-y*.22);
   const light=1.12+z*2.66-u*.6-v*.64+.45*flow+.32*shine+.5*sin(.068*y+.9*flow)-(short ? .62 : 0);
   const tint=light+(rand()+rand()-1)*2.08+(rand()<.08?1.42:0);
   const w=.24+rand()*.53;
   p.fillStyle=tones[Math.max(0,Math.min(95,Math.floor(tint*16)))];
   const ax=x+.28*dx-wave*dy,ay=y+.28*dy+wave*dx;
   const bx=x+.74*dx+bend*dy,by=y+.74*dy-bend*dx;
   const offsetX=-dy*w/len,offsetY=dx*w/len;
   p.beginPath();p.moveTo(x,y);
   p.bezierCurveTo(ax+offsetX,ay+offsetY,bx+offsetX*.53,by+offsetY*.53,x+dx,y+dy);
   p.bezierCurveTo(bx-offsetX*.53,by-offsetY*.53,ax-offsetX,ay-offsetY,x,y);
   p.fill()
 }
}
function client(){
 win=false;drag=null;lastCut=0;confetti=[];points=[];
 let seed=guestIndex*763+17;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 coat(shortHair,guestIndex%3,true,rand);
 coat(hair,guestIndex%3,false,rand);
 coatPixels=hair.getImageData(0,0,fur.width,fur.height);
 const {data}=coatPixels;
 for(let y=1;y<310;y+=3)for(let x=1;x<450;x+=3)
   if(data[(y*2*900+2*x)*4+3]>120)points.push({x,y,cut:false});
 left=points.length;
 $('#guest').textContent=pets[guestIndex%3][0]+' · 第 '+(guestIndex+1)+' 位';
 $('#progress').textContent='0%';$('#fill').style.width=0;
 $('#next').hidden=true;brush.hidden=false;$('#task').textContent='按住拖动推子，修剪蓬松的毛发';
 moveTool(360,209);redraw()
}
function moveTool(x,y){
 const rect=head.getBoundingClientRect(),area=head.parentElement.getBoundingClientRect();
 brush.style.left=rect.left-area.left+x*rect.width/450+'px';
 brush.style.top=rect.top-area.top+y*rect.height/480+'px';
 brush.style.width=rect.width*.21+'px';
 brush.style.transform='translate(-50%, -2%) rotate('+(drag?0:-17)+'deg)';
 brush.style.transformOrigin='50% 2%'
}
// The colour variation along a fibre determines where its tip breaks.
// Only touch the bounding box of the new stroke, never resample the entire head.
function clipTips(x,y,dx,dy,d,r){
 const {width,height,data}=coatPixels;
 const margin=r+6;
 const x0=Math.max(0,Math.floor((Math.min(x,drag.x)-margin)*2));
 const y0=Math.max(0,Math.floor((Math.min(y,drag.y)-margin)*2));
 const x1=Math.min(width,Math.ceil((Math.max(x,drag.x)+margin)*2));
 const y1=Math.min(height,Math.ceil((Math.max(y,drag.y)+margin)*2));
 if(y1<=y0)return;
 for(let j=y0;j<y1;j++)for(let i=x0;i<x1;i++){
   const index=4*(j*width+i);
   if(!data[index+3])continue;
   const a=i*.5-drag.x,b=j*.5-drag.y;
   const t=d?Math.max(0,Math.min(1,(a*dx+b*dy)/d)):0;
   const dist=(a-t*dx)**2+(b-t*dy)**2;
   if(dist>margin*margin)continue;
   if(dist<(r-6)**2){data[index+3]=0;continue}
   const tone=data[index+2];
   const tip=3.5*Math.sin(tone*.054+i*.015+j*.01)+1.6*Math.sin(i*.24+j*.32);
   const alpha=Math.max(0,Math.sqrt(dist)-r-tip+.5);
   data[index+3]=Math.min(data[index+3],255*alpha)
 }
 hair.putImageData(coatPixels,0,0,x0,y0,x1-x0,y1-y0)
}
function shave(x,y){
 const r=[28,35,43][level];
 const dx=x-drag.x,dy=y-drag.y,d=dx*dx+dy*dy;
 let n=0;
 for(const pt of points)if(!pt.cut){
  const u=d?Math.max(0,Math.min(1,((pt.x-drag.x)*dx+(pt.y-drag.y)*dy)/d)):0;
  if((pt.x-drag.x-u*dx)**2+(pt.y-drag.y-u*dy)**2<=r*r){pt.cut=true;left--;n++}
 }
 if(n)clipTips(x,y,dx,dy,d,r);
 drag.x=x;drag.y=y;moveTool(x,y);
 if(!n)return;
 lastCut=performance.now();setLoad(true);
 const percent=(1-left/points.length)*100;
 win=percent>=95;
 for(let i=0;i<(win?70:Math.min(5,1+n/67));i++){
  confetti.push({x:win?225:x,y:win?220:y,v:(Math.random()-.5)*(win?720:230),w:-Math.random()*(win?490:146),r:2+Math.random()*6,t:lastCut,gold:win})
 }
 $('#progress').textContent=win?'100%':Math.floor(percent)+'%';
 $('#fill').style.width=win?'100%':percent+'%';
 if(win){
   hair.clearRect(0,0,450,480);brush.hidden=true;
   $('#next').hidden=false;$('#task').textContent='修剪完成！客人很满意';
   releaseTool()
 }
}
function redraw(){
 cancelAnimationFrame(anim);
 if(mode!=='salon'||document.hidden)return;
 const t=performance.now();
 if(drag&&t-lastCut>115)setLoad(false);
 face(t);
 confetti=confetti.filter(f=>t-f.t<850);
 for(const f of confetti){
   const a=(t-f.t)/1000;
   paint.save();paint.globalAlpha=Math.max(0,1-a/.85);
   paint.translate(f.x+f.v*a,f.y+f.w*a+650*a*a);paint.rotate(a*11);
   if(f.gold)blob(paint,0,0,3,9,['#fff392','#ff952e','#5becdf'][Math.floor(f.r)%3]);
   else {
     paint.lineCap='round';
     for(let j=0;j<3;j++){
       paint.lineWidth=.4+j*.14;paint.strokeStyle=pets[guestIndex%3][3-j];
       paint.beginPath();paint.moveTo(-f.r,j*.9);
       paint.bezierCurveTo(-f.r*.4,-f.r+j,f.r*.6,f.r-j,f.r,j-3);paint.stroke()
     }
   }
   paint.restore()
 }
 anim=requestAnimationFrame(redraw)
}
function pos(e){
 const b=head.getBoundingClientRect();
 return [Math.max(0,Math.min(450,(e.clientX-b.left)*450/b.width)),Math.max(0,Math.min(480,(e.clientY-b.top)*480/b.height))]
}
head.onpointerdown=e=>{
 if(win||drag||e.button!==0)return;
 const [x,y]=pos(e);drag={id:e.pointerId,x,y};
 head.setPointerCapture(e.pointerId);setPower(true);shave(x,y)
};
head.onpointermove=e=>{if(drag&&e.pointerId===drag.id)shave(...pos(e))};
function releaseTool(){
 if(!drag)return;
 drag=null;setPower(false);if(!win)moveTool(360,209)
}
head.onpointercancel=head.onpointerup=head.onlostpointercapture=releaseTool;
$('#next').onclick=()=>{guestIndex++;client()};
window.addEventListener('resize',()=>{if(mode==='salon'&&!drag)moveTool(360,209)})
