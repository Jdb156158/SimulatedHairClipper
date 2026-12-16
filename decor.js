const $=s=>document.querySelector(s);
const icons={
 cut:'M10 16a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM22 16a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM8.5 13 19 2M15.5 13 5 2',
 clip:'M6 7V3h12v4L16 10v9q0 2-2 2h-4q-2 0-2-2v-9ZM6 7h12M10 3v3m4-3v3m-2 8v2',
 paw:'M14.4 11.2Q12 8 9.6 11.2L5 16.8Q2.7 23 10 20.4q2-.8 4 0 7.3 2.6 5-3.6ZM4.8 8.4a1.7 2.4 0 1 1-3 1.8 1.7 2.4 0 1 1 3-1.8ZM10.7 5a1.8 2.5 0 1 1-3.6 0 1.8 2.5 0 1 1 3.6 0ZM17 5a1.8 2.5 0 1 1-3.6 0 1.8 2.5 0 1 1 3.6 0ZM22.2 10a1.7 2.4 0 1 1-3-1.8 1.7 2.4 0 1 1 3 1.8Z',
 sound:'M3 9h4l5-4v14l-5-4H3ZM16 9q3 3 0 6m3-9q6 6 0 12',
 mute:'M3 9h4l5-4v14l-5-4H3ZM16 10l5 5m-5 0 5-5',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM9 9a3 3 0 1 1 5 2q-2 1-2 3m0 3v.1',
 vibrate:'M9 4h6q1 0 1 1v14q0 1-1 1H9q-1 0-1-1V5q0-1 1-1ZM5 7q-2 5 0 10M19 7q2 5 0 10M1.5 9q-1 3 0 6M22.5 9q1 3 0 6'
};
const icon=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>';
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
$('#machine').innerHTML=clipper('large');
$('#hand').innerHTML=clipper('small');
for(const pole of document.querySelectorAll('.pole'))pole.innerHTML='<i></i><b></b><i></i>';
function bottle(x,y,s,shade,logo){
 return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="1" rx="44" ry="6" fill="#321b174d"/>
    <rect x="-27" y="-155" width="54" height="41" rx="7" fill="url(#brass)"/>
    <path d="M-15 -120H15Q13 -110 31 -105Q42 -100 42 -84V-12Q42 0 31 0H-31Q-42 0 -42 -12V-84Q-42 -100 -31 -105Q-13 -110 -15 -120" fill="${shade}" stroke="#573124" stroke-width="2"/>
    <rect x="-42" y="-103" width="84" height="102" rx="12" fill="url(#glass)"/>
    <rect x="-37" y="-82" width="74" height="57" rx="5" fill="#ffe8b4"/>
    <rect x="-33" y="-78" width="66" height="49" rx="4" fill="none" stroke="#985533" stroke-width="2"/>
    <text y="-52" font-size="17" fill="#602919" font-family="Georgia" font-weight="bold" font-style="italic" text-anchor="middle">${logo}</text>
    <text y="-39" font-size="9" text-anchor="middle" fill="#753022">★ ★ ★</text>
    <path d="M-30 -90v-8l14 -6M-30 -18v8" stroke="#ffffff8a" stroke-width="5" stroke-linecap="round"/></g>`
}
$('#shelf').innerHTML=`<svg viewBox="0 0 1400 320" width="100%" height="100%" preserveAspectRatio="none">
  <defs><linearGradient id="brass"><stop stop-color="#744433"/><stop offset=".28" stop-color="#ffe1a1"/><stop offset=".48" stop-color="#d0a06e"/><stop offset=".83" stop-color="#97522a"/><stop offset="1" stop-color="#e7ae62"/></linearGradient>
  <linearGradient id="glass"><stop stop-color="#0003"/><stop offset=".16" stop-color="#fff4"/><stop offset=".35" stop-color="#fff1"/><stop offset=".77" stop-color="#2203003d"/><stop offset="1" stop-color="#0001"/></linearGradient>
  <linearGradient id="towel" x2="0" y2="1"><stop stop-color="#fff9db"/><stop offset=".6" stop-color="#ffebcd"/><stop offset="1" stop-color="#ce9b6a"/></linearGradient></defs>
  <g transform="translate(65 263)">
  ${Array.from({length:11},(_,i)=>`<path d="M0 0 Q-31 -51 0 -${118+36*Math.sin(i*9)} Q36 -47 0 0" transform="rotate(${i*14-70})" fill="${['#356e52','#204d40','#6a965a','#437951'][i%4]}" stroke="#203b2b" stroke-width="1"/>`).join('')}
  <path d="M-61 -27H61L48 48H-48Z" fill="#cb6841" stroke="#74402f" stroke-width="3"/>
  <rect x="-62" y="-28" width="124" height="22" fill="#e5875a" rx="3"/></g>
  ${bottle(191,309,1.16,'#934225','Tonic')}${bottle(282,312,.85,'#286563','Fresh')}
  <g transform="translate(1072 311)">
  <path d="M-49 -176l37 94M15 -90l54 -91" stroke="#cfc6ab" stroke-width="12"/>
  <path d="M-47 -222L-28 -114M-35 -215L-19 -115M-22 -216L-10 -107M-9 -219L-2 -116" stroke="#392b23" stroke-width="10"/>
  <g transform="rotate(17)"><rect x="-28" y="-202" width="17" height="102" rx="6" fill="#ad3b26"/>${Array.from({length:12},(_,i)=>`<path d="M-21 ${-195+i*6}h-25" stroke="#ad3b26" stroke-width="4"/>`).join('')}</g>
  <path d="M-52 -118H52L39 0H-39Z" fill="url(#brass)" stroke="#673820" stroke-width="2"/>
  <ellipse cy="-117" rx="53" ry="5" fill="#f3d7ac"/></g>
  ${bottle(1162,314,.89,'#a4412d','Oil')}
  <g transform="translate(1214 311)">
    ${[0,1,2].map(i=>`<g transform="translate(${i*6} ${-39*i})"><rect x="0" y="-39" width="192" height="40" rx="19" fill="url(#towel)" stroke="#ac7958" stroke-width="2"/><path d="M34 -38V0M46 -38V0" stroke="${i===1?'#b95438':'#387d72'}" stroke-width="6"/><path d="M90 -19H192" stroke="#966c4e77" stroke-width="3"/></g>`).join('')}
  </g></svg>`;
