// The simulator and the smaller playable tool share this same drawing.
function clipper(prefix) {
  const chrome='#454c56 0,#fff 5,#959c9f 11,#eeeeea 20,#fff 31,#a4afb4 45,#dce4ea 61,#69747d 75,#fff 90,#a1a6a4 96,#424644 100';
  const metal='#29313a 0,#83888b 6,#edf4f5 10,#7f8d99 18,#323945 25,#677480 36,#fafefd 54,#f9fbfd 63,#868e92 80,#303340 88,#d7dde3 95,#34373f 100';
  const steel='#7f888d 0,#e7ecee 28,#fff 39,#93999c 43,#545966 55,#d0d4d6 91,#828788 100';
  const dark='#101318 0,#2d3239 7,#515b60 13,#25272c 24,#161820 66,#383c41 85,#0e0f13 100';
  const gold='#a56428 0,#ffe695 10,#fff7b1 30,#b98035 52,#ffc768 69,#fff2bf 87,#986329 100';
  const body='var(--shade) 0,var(--deep) 7,var(--tone) 17,var(--light) 32,var(--tone) 50,var(--mid) 73,var(--deep) 92,var(--shade) 100';
  const grad=(id,colors,vert=false)=>'<linearGradient id="'+id+'" '+(vert?'x2="0" y2="1"':'')+'>'+colors.split(',').map(stop=>{const [color,x]=stop.split(' ');return '<stop offset="'+x+'%" stop-color="'+color+'"/>'}).join('')+'</linearGradient>';
  const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const screw=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})">
    <circle r="11.4" fill="#242122"/><circle r="10.2" fill="url(#steel)"/><circle r="8.7" stroke="#565660" fill="url(#chrome)"/>
    <path d="M-7 -1.6H-1.6V-7H1.6V-1.6H7V1.6H1.6V7H-1.6V1.6H-7Z" fill="#252629" stroke="#ffffffa1" stroke-width=".65"/></g>`;
  const shell='M42 100 Q32 119 41 168 C67 307 38 434 53 535 Q58 576 84 583 Q130 594 176 583 Q203 577 207 535 C222 434 193 307 219 168 Q228 119 218 100 Z';
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 618" fill="none" aria-hidden="true">
  <defs>
    ${grad('chrome',chrome)}${grad('metal',metal)}${grad('steel',steel,true)}${grad('dark',dark)}${grad('gold',gold)}${grad('paint',body)}
    ${grad('black','#646a72 0,#262931 48,#121419 89,#31343d 100',true)}
    ${grad('shade','#22090b 0,#424348 33,#000 45,#999 89,#212029 100',true)}
    ${grad('edge','#fcffff 0,#a3a7ac 65,#f5f7f9 68,#6d767c 100',true)}
    <radialGradient id="button" cx="40%" cy="13%" r="87%"><stop stop-color="#63676a"/><stop offset=".65" stop-color="#25282d"/><stop offset="1" stop-color="#121517"/></radialGradient>
    <clipPath id="mask"><path d="${shell}"/></clipPath>
    <pattern id="grain" width="3" height="4" patternUnits="userSpaceOnUse"><path d="M0 0H3M0 2H3" stroke="#000" stroke-width=".35" opacity=".25"/></pattern>
  </defs>
  <rect x="106" y="570" width="48" height="42" rx="17" stroke="#1b1512" stroke-width="10"/>
  <rect x="106" y="570" width="48" height="42" rx="17" stroke="url(#metal)" stroke-width="7"/>
  <rect x="82" y="562" width="96" height="32" rx="13" fill="url(#dark)" stroke="#161518" stroke-width="3"/>
  <path d="M56 119L21 204" stroke="#202126" stroke-width="20"/>
  <path d="M52 121L21 204" stroke="url(#steel)" stroke-width="12"/>
  <rect x="6" y="185" width="38" height="25" rx="7" transform="rotate(13 23 197)" fill="url(#dark)" stroke="#101619" stroke-width="2"/>
  <path d="${shell}" fill="url(#dark)" stroke="#201921" stroke-width="4"/>
  <g clip-path="url(#mask)">
    ${rep(23,i=>`<rect x="38" y="${302+i*11}" width="184" height="6" rx="3" fill="url(#black)" stroke="#151618" stroke-width="1"/>`)}
    <path d="M40 161Q52 203 77 260 C91 305 49 438 60 534 Q64 581 102 585 H158 Q196 581 200 534 C211 438 169 305 183 260 Q208 203 220 161 L220 90H40Z" fill="url(#metal)" stroke="#120d12" stroke-width="3"/>
    <path d="M44 151C50 193 91 229 89 286 C85 383 52 493 77 554 Q86 581 130 581 Q174 581 183 554 C208 493 175 383 171 286 C169 229 210 193 216 151 L215 95H45Z" fill="url(#paint)" stroke="#661f18" stroke-opacity=".8" stroke-width="2"/>
    <path d="M42 126H217Q216 176 184 195Q130 215 69 194L42 168Z" fill="#350e1638"/>
    <path d="M62 162 Q95 221 97 279 Q109 217 83 168Z" fill="#fff" opacity=".22"/>
    <path d="M95 322 Q65 522 95 560 Q79 482 104 323Z" fill="#fff" opacity=".26"/>
    <path d="M183 451Q193 537 174 554L166 561Q182 516 176 426Z" fill="#ffffff32"/>
    <path d="M85 557 Q130 584 174 557" stroke="#ffddd4" stroke-width="3" opacity=".45"/>
    <path d="M91 321 C80 394 59 508 82 547 M169 321 C180 394 201 508 178 547" stroke="url(#gold)" stroke-width="1.6" opacity=".93"/>
  </g>
  <path d="M38 115 H222 L215 161 Q207 196 130 197 Q53 196 45 161Z" fill="url(#chrome)" stroke="#402c26" stroke-width="3"/>
  <path d="M42 138Q130 179 218 138L211 163Q130 203 49 163Z" fill="url(#dark)"/>
  ${rep(17,i=>`<path d="M${58+i*9} ${158-12*((i-8)/8)**2} l0 13" stroke="#111418" stroke-linecap="round" stroke-width="4"/>`)}
  <path d="M42 63 H218 L222 124 Q211 153 130 154 Q49 153 38 124Z" fill="url(#dark)" stroke="#141518" stroke-width="3"/>
  <path d="M64 50H196L191 119Q130 140 69 119Z" fill="url(#metal)" stroke="#11151b" stroke-width="2"/>
  <rect x="32" y="32" width="196" height="48" rx="7" fill="url(#dark)" stroke="#1d1e23" stroke-width="4"/>
  <g class="cutters" opacity=".97">${rep(28,i=>`<path transform="translate(${34+i*6.9} 11)" d="M0 33L1 0H4L6 33Z" fill="url(#chrome)" stroke="#30383e" stroke-width=".8"/>`)}</g>
  <g stroke="#393c40" stroke-width=".8">${rep(29,i=>`<path transform="translate(${30.5+i*6.9} 4)" d="M0 37 L1 1Q3 -1 5 1L6 37Z" fill="url(#edge)"/><path transform="translate(${30.5+i*6.9} 4)" d="M1 33L2 3" stroke="#fff" opacity=".9"/>`)}</g>
  <g class="cutters" fill="url(#metal)">${rep(28,i=>`<rect x="${34+i*6.9}" y="20" width="4" height="16" rx=".8"/>`)}</g>
  <path d="M30 34H230V68Q230 74 212 78L184 103Q130 117 76 103L48 78Q30 75 30 68Z" fill="url(#chrome)" stroke="#484851" stroke-width="1.6"/>
  <path d="M31 35H229V66H31Z" fill="url(#grain)"/>
  <path d="M31 38H229M44 75H216M82 102Q130 112 178 102" stroke="white" opacity=".8" stroke-width="2"/>
  <rect x="33" y="41" width="194" height="5" rx="2" fill="#434d57" opacity=".45"/>
  <path d="M69 86 H191 M94 93 H166" stroke="#4b5358" stroke-width="2"/>
  ${screw(68,59,-19)}${screw(192,59,11)}
  <g text-anchor="middle" font-family="Arial, sans-serif" font-weight="900">
    <text x="130" y="64" font-size="12" fill="#343d43" letter-spacing="2">PRECISION</text>
    <path d="M92 249 Q128 241 172 241" stroke="#5a1b17" stroke-linecap="round" stroke-width="4"/>
    <path d="M92 247 Q128 239 172 239" stroke="#ffe6aa" stroke-linecap="round" stroke-width="2.6"/>
    <g transform="translate(128 234) rotate(-6) skewX(-13)">
      <text y="3" font-family="Georgia,serif" font-size="39" font-style="italic" letter-spacing="-3" fill="#601c17">Buzz</text>
      <text font-family="Georgia,serif" font-size="39" font-style="italic" letter-spacing="-3" fill="#fff3cd">Buzz</text>
    </g>
    <text x="131" y="266" fill="#fff1be" font-size="8" letter-spacing="2">★ ★ ★</text>
  </g>
  <rect x="92" y="279" width="76" height="81" rx="20" stroke="url(#steel)" stroke-width="3.8" fill="#060e12"/>
  <rect x="97" y="284" width="66" height="70" rx="15" fill="url(#black)" opacity=".48"/>
  <g class="display" fill="#c4fff8" text-anchor="middle" font-weight="bold">
    <text class="rpm" x="130" y="313" font-size="23" font-family="monospace" letter-spacing="-1">OFF</text>
    <text x="131" y="328" font-size="9" letter-spacing="2" font-family="Arial">RPM</text>
    ${rep(3,i=>`<rect class="lamp" x="${109+15*i}" y="337" width="12" height="5" rx="1"/>`)}
  </g>
  <path d="M99 301Q99 285 114 285H159L99 333Z" fill="#ffffff12"/>
  <g class="powerface">
    <circle cx="130" cy="423" r="43" fill="#340d12" opacity=".65"/>
    <circle cx="130" cy="419" r="42" fill="url(#metal)" stroke="#431517" stroke-width="1.4"/>
    <circle cx="130" cy="419" r="36.5" fill="#12161b" stroke="url(#edge)" stroke-width="2.5"/>
    <circle class="light" cx="130" cy="419" r="31.5" stroke="#ffe6ad" stroke-width="2.8"/>
    <circle cx="130" cy="419" r="28" fill="url(#button)"/>
    <path class="light" d="M130 402V419 M121 408 A15 15 0 1 0 139 408" stroke="#fff6e2" stroke-width="4.6" stroke-linecap="round"/>
  </g>
  ${rep(4,i=>`<rect x="${100+i*3}" y="${490+i*11}" width="${60-i*6}" height="5" rx="2.5" fill="#0006"/><path d="M${102+i*3} ${496+i*11}h${56-i*6}" stroke="#ffffff52" stroke-width="1.6"/>`)}
  <text x="130" y="554" text-anchor="middle" font-weight="bold" fill="#ffebc4" letter-spacing="2" font-family="Arial" font-size="9">BC–01</text>
  </svg>`;
  return svg.replace(/id="/g,'id="'+prefix).replace(/url\(#/g,'url(#'+prefix)
}
