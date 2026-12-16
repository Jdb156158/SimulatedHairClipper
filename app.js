let mode='toy',level=1,powered=false,loaded=false,sound=true;
const speeds=[4800,6400,7800],canVibrate=typeof navigator.vibrate==='function';
let vibration=canVibrate,engine,pulse,timer;
function tip(s){
 const toast=$('#notice');toast.textContent=s;toast.className='show';
 clearTimeout(timer);timer=setTimeout(()=>toast.className='',1800)
}
// One loop contains 100 cycles of the motor. The second loop adds the irregular rasp of cutting.
function makeEngine(){
 const a=new AudioContext(),main=a.createGain(),clip=a.createDynamicsCompressor();
 main.gain.value=0;clip.threshold.value=-13;main.connect(clip).connect(a.destination);
 const layers=[];
 for(let k=0;k<2;k++){
  const buffer=a.createBuffer(1,a.sampleRate,a.sampleRate),out=buffer.getChannelData(0);
  let noise=0,wobble=0,bite=0;
  for(let i=0;i<out.length;i++){
    const t=i/out.length,rand=Math.random()*2-1;
    if(i%480===0)wobble=Math.random()*.18;
    noise=.76*noise+.24*rand;
    const phase=t*100+.015*Math.sin(t*6*Math.PI)+.006*Math.sin(t*94*Math.PI);
    const x=phase%1,p=Math.sin(phase*2*Math.PI),tap=Math.exp(-x*16)-Math.exp(-x*40);
    if(Math.random()<.0025)bite=Math.random();
    bite*=.994;
    out[i]=k?(rand*.33+noise*.72)*(.18+bite*2.4)*(.6+Math.abs(p)):
      Math.tanh((p*.52+Math.sin(phase*4*Math.PI)*.33+Math.sin(phase*8*Math.PI)*.23+tap*2+noise*.22)*(1+wobble))
  }
  const src=a.createBufferSource(),gain=a.createGain(),filter=a.createBiquadFilter();
  src.buffer=buffer;src.loop=true;gain.gain.value=0;
  filter.type=k?'bandpass':'lowpass';filter.frequency.value=k?2150:1830;filter.Q.value=.48;
  src.connect(filter).connect(gain).connect(main);src.start();layers.push({src,gain})
 }
 return {a,layers,main}
}
function refreshAudio(){
 if(!engine)return;
 const {a,layers,main}=engine,t=a.currentTime;
 const fade=(p,v,d)=>{p.cancelScheduledValues(t);p.setTargetAtTime(v,t,d)};
 fade(main.gain,powered&&sound?.42:0,.021);
 layers.forEach(({src,gain},i)=>{
  fade(src.playbackRate,speeds[level]/6000*(loaded?.91:1)*(powered?1:.46),.051);
  fade(gain.gain,i?(loaded?.94:0):(.6+level*.078),.026)
 })
}
function unlock(){
 if(!sound||!window.AudioContext)return;
 engine??=makeEngine();if(engine.a.state==='suspended')engine.a.resume()
}
function rumble(){
 if(pulse){clearInterval(pulse);pulse=null;navigator.vibrate(0)}
 if(!canVibrate||!vibration||!powered)return;
 const vibrate=()=>navigator.vibrate(loaded?[65,23,65,23,65]:[24,112,24]);
 vibrate();pulse=setInterval(vibrate,loaded?300:630)
}
function update(){
 document.body.classList.toggle('on',powered);document.body.classList.toggle('loaded',loaded);
 $('#power').setAttribute('aria-pressed',powered);
 $('#cue span').textContent=!powered?'轻点电源键开机':loaded?'剃发中 · 松开回到空转':'空转中 · 按住机身剃发';
 document.querySelectorAll('.rpm').forEach(el=>el.textContent=powered?Math.round(speeds[level]*(loaded?.91:1)/10)*10:'OFF');
 document.querySelectorAll('.lamp').forEach((el,i)=>el.style.opacity=i%3<=level?'1':'.15');
 $('#sound').innerHTML=icon(sound?'sound':'mute');
 $('#sound').classList.toggle('off',!sound);
 $('#sound').setAttribute('aria-pressed',sound);
 $('#haptic').classList.toggle('off',!vibration);
 $('#haptic').setAttribute('aria-pressed',vibration);
 document.querySelectorAll('[data-level]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.level===level));
 refreshAudio();rumble()
}
function setPower(flag){
 if(flag)unlock();
 powered=flag;loaded=false;update()
}
function setLoad(flag){
 if(!powered||loaded===flag)return;
 loaded=flag;update()
}
function stop(){releaseTool();if(powered)setPower(false)}
$('#power').onclick=()=>setPower(!powered);
const press=$('#press');
press.onpointerdown=e=>{
 if(e.button!==0)return;
 if(!powered){tip('先点圆形电源键开机');return}
 press.setPointerCapture(e.pointerId);setLoad(true)
};
press.onpointerup=press.onpointercancel=press.onlostpointercapture=()=>setLoad(false);
press.oncontextmenu=e=>e.preventDefault();
$('#sound').onclick=()=>{sound=!sound;if(powered)unlock();update();tip(sound?'声音已开':'声音已关')};
$('#haptic').onclick=()=>{
 if(!canVibrate){tip('当前浏览器不支持振动');return}
 vibration=!vibration;update();
 if(vibration&&!powered)navigator.vibrate(50);
 tip(vibration?'振动已开':'振动已关')
};
$('#support').textContent=canVibrate?'此浏览器提供振动接口，实际反馈取决于设备和系统设置。':'当前浏览器不支持网页振动，你仍然可以体验马达声和刀头动作。';
$('#help').onclick=()=>{stop();$('#rules').showModal()};
function chooseColor(color){
 document.body.dataset.color=color;
 document.querySelectorAll('button[data-color]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.color===color))
}
document.querySelectorAll('button[data-color]').forEach(b=>b.onclick=()=>chooseColor(b.dataset.color));
document.querySelectorAll('[data-level]').forEach(b=>b.onclick=()=>{level=+b.dataset.level;update()});
function changeMode(next){
 if(mode===next)return;
 stop();mode=next;
 $('#toy').hidden=mode!=='toy';$('#salon').hidden=mode!=='salon';
 $('#simulate').setAttribute('aria-pressed',mode==='toy');
 $('#challenge').setAttribute('aria-pressed',mode==='salon');
 if(mode==='salon'){
   unlock();
   if(!points.length)client();else{moveTool(360,209);redraw()}
 }
}
$('#simulate').onclick=()=>changeMode('toy');$('#challenge').onclick=()=>changeMode('salon');
document.addEventListener('keydown',e=>{
 if($('#rules').open||mode!=='toy'||e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.code==='Space'||e.code==='Enter'){
   if(e.target.matches('button:focus-visible')&&e.target.id!=='power'&&e.target.id!=='press')return;
   e.preventDefault();if(e.repeat)return;
   if(e.code==='Space')setPower(!powered);else setLoad(true)
 }
 if(e.key==='Escape')stop()
});
document.addEventListener('keyup',e=>{if(e.code==='Enter')setLoad(false)});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else if(mode==='salon')redraw()});
window.addEventListener('blur',stop);window.addEventListener('pagehide',stop);
chooseColor('red');update();
