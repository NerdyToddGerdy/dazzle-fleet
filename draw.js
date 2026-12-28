// Canvas art: ships, weapons, sea and sky.
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// ---- light. The sun sits up and to the right of your ship and up and to the left of the enemy, so every bow catches it.
// SUN is the colour of the light in this scene; GLOOM is how much a dim sky darkens a ship.
let SUN='#fff7dc',GLOOM=0;const DIM={night:.2,ember:.13,dusk:.08,storm:.1},dark=a=>`rgba(4,20,30,${a})`;
const lightFrom=k=>{SUN=SKIES[k][2];GLOOM=DIM[k]||0};
const grad=(c,x0,y0,x1,y1,...st)=>{const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach(([p,f])=>g.addColorStop(p,f));return g};
// rounds off a box: lit top right, dark bottom left (f=-1 when the drawing is mirrored)
function shade(c,x,y,w,h,f=1,rad=0){c.fillStyle=grad(c,f>0?x+w:x,y,f>0?x:x+w,y+h,[0,SUN+'8c'],[.35,SUN+'14'],[.6,dark(.12)],[1,dark(.5)]);c.beginPath();c.roundRect(x,y,w,h,rad);c.fill()}
// the ship's shadow on the water, and the glints on its bright side
function waterShade(c,q,t){for(let i=0;i<5;i++){const w=q.H.L*q.s*(.95-i*.15),h=(5-i*.5)*q.s+1,y=q.y+(5+i*7)*q.s,x=q.x-q.f*i*8*q.s+(still?0:Math.sin(t*1.6+i*1.4)*3);c.fillStyle=dark(.34-i*.055);c.beginPath();c.roundRect(x-w/2,y,w,h,h/2);c.fill()}
 c.fillStyle=SUN;for(let i=0;i<4;i++){c.globalAlpha=.34-i*.06;const w=(34-i*6)*q.s;c.fillRect(q.x+q.f*(q.H.L*(.5-i*.02)*q.s)-w/2+(still?0:Math.sin(t*2+i*2)*4),q.y+(6+i*8)*q.s,w,1.6)}c.globalAlpha=1}
// Bow badges won in campaigns: colour and shape, in a 24 by 24 box
const BADGE={
 compass:[['#f3f1e7','M12 1a11 11 0 100 22 11 11 0 000-22zm0 3a8 8 0 110 16 8 8 0 010-16z'],['#ff6b4a','M12 4l3 8H9z'],['#ffffff','M12 20l3-8H9z']],
 shell:[['#ffb8a3','M12 21L2 12C1 5 6 2 12 2s11 3 10 10z'],['#d9775f','M11.500 20L7 4h1.500zM12.500 20L17 4h-1.500zM11.300 3h1.400v17h-1.400z'],['#ffffff','M12 14a4 4 0 100 8 4 4 0 000-8z']],
 bell:[['#ffd257','M10.500 1h3v3c4 1 5 4 5 8 0 3 1 4 3 6v1h-19v-1c2-2 3-3 3-6 0-4 1-7 5-8z'],['#ff9a3c','M9 20h6a3 3 0 01-6 0z']],
 cup:[['#e8eef0','M6 2h12v7a6 6 0 01-12 0zM10.800 14h2.400v5h-2.400zM7 19h10v3H7z'],['#ffd257','M6 4H1v3c0 3 2 5 5 5v-2C4 10 3 9 3 7V6h3zM18 4h5v3c0 3-2 5-5 5v-2c2 0 3-1 3-3V6h-3z']],
 dove:[['#ffffff','M2 9c4 0 6 1 8 3l2-10c5 2 7 6 6 10l4 1-4 2c-2 5-7 7-12 5l3-3c-4-1-6-4-7-8z'],['#7ed08a','M18 17c3 0 4 2 4 5-3 0-5-2-4-5z']],
 moon:[['#e9f4ee','M15 2a10 10 0 100 20c2 0 4-1 5-2A9 9 0 0115 2z'],['#9fe6df','M19 6l1 3 3 1-3 1-1 3-1-3-3-1 3-1z']],
 bolt:[['#ffd257','M14 1L4 14h6l-2 9 12-14h-7z']],
 trident:[['#5fd8c9','M10.800 8h2.400v15h-2.400zM12 0l3 6-1.800 2h-2.400L9 6zM2 3l4 1-1 3c0 4 3 5 7 5s7-1 7-5l-1-3 4-1v5c0 5-4 7-10 7S2 13 2 8z']],
 mountain:[['#8a5a48','M1 22L9 8h6l8 14z'],['#ff6b3c','M9 8h6l1.500 3-2 3-2-2-2 5-2-6z'],['#ffd257','M12 0l2 5-2 2-2-2zM5 2l3 3-1 2zM19 2l-3 3 1 2z']],
 sunrise:[['#ffd257','M4 15a8 8 0 0116 0zM11 1h2v4h-2zM2 6l2-1 3 3-2 1zM22 6l-2-1-3 3 2 1z'],['#5fd8c9','M1 16.500h22v2H1zM4 20h16v2H4z']]};
const deckY=(H,x)=>{const u=x/(H.L/2);return-(H.H+(u>0?u*u*H.H*.5:u*u*H.H*.12))};
function hullPath(c,H){const a=H.L/2;c.beginPath();c.moveTo(-a,deckY(H,-a));for(let x=-a;x<=a;x+=a/12)c.lineTo(x,deckY(H,x));c.lineTo(a+6,-H.H*1.52);c.quadraticCurveTo(a-6,-H.H*.6,a-15,12);c.lineTo(-a+16,12);c.quadraticCurveTo(-a+2,2,-a,deckY(H,-a));c.closePath()}
const poly=(c,p,f)=>{c.fillStyle=f;c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()};
function pattern(c,p,L,top){const z=+(p.ps||1),a=(L/2+10)/z,h=top/z+20,w2=p.trim2||'#f3f1e7';c.save();c.scale(z,z);
 if(p.pat==='stripe'){poly(c,[[a*.52,20],[a*.66,20],[a*.66+h*.5,-h],[a*.52+h*.5,-h]],p.trim);poly(c,[[a*.42,20],[a*.46,20],[a*.46+h*.5,-h],[a*.42+h*.5,-h]],p.trim)}
 if(p.pat==='dazzle')for(let i=0,x=-a;x<a;i++){const w=[30,16,42,12,24][i%5],k=i%2?-.75:.9;poly(c,[[x,20],[x+w,20],[x+w*.6-k*h*.6,-h],[x-k*h*.6,-h]],i%3===1?w2:p.trim);x+=w+[14,22,9,26][i%4]}
 if(p.pat==='splinter')for(let i=0,x=-a;x<a;i++){poly(c,i%2?[[x,20],[x+52,-h*.3],[x+20,-h]]:[[x,-h],[x+60,-h*.6],[x+34,20]],i%3?p.trim:w2);x+=44}
 if(p.pat==='waves'){c.strokeStyle=p.trim;c.lineWidth=5;for(let y=8;y>-h;y-=15){c.beginPath();for(let x=-a;x<=a;x+=6)c.lineTo(x,y+Math.sin(x/11)*4);c.stroke()}}
 if(p.pat==='checks')for(let x=-a,i=0;x<a;x+=16,i++)for(let y=0;y<h/16+1;y++)if((i+y)%2){c.fillStyle=p.trim;c.fillRect(x,8-y*16,16,16)}
 if(p.pat==='hazard')for(let x=-a-h;x<a+20;x+=36){poly(c,[[x,20],[x+18,20],[x+18+h,-h],[x+h,-h]],p.trim)}
 if(p.pat==='bands')for(let y=-h,i=0;y<20;y+=9,i++){c.fillStyle=i%2?p.trim:i%4?w2:'#0000';c.fillRect(-a,y,a*2,9)}
 if(p.pat==='fade'){const g=c.createLinearGradient(-a,0,a,0);g.addColorStop(0,p.trim);g.addColorStop(.5,p.trim+'00');g.addColorStop(1,w2);c.fillStyle=g;c.fillRect(-a,-h,a*2,h+20)}
 if(p.pat==='tiger')for(let x=-a,i=0;x<a;x+=21,i++){const q=i%3*5;c.fillStyle=p.trim;c.beginPath();c.moveTo(x,-h);c.quadraticCurveTo(x+15,-h*.55,x+3+q,4-q);c.quadraticCurveTo(x+20,-h*.6,x+11,-h);c.fill();c.beginPath();c.moveTo(x+8,20);c.quadraticCurveTo(x+18,-4,x+12,-15-q);c.quadraticCurveTo(x+22,-2,x+17,20);c.fill()}
 if(p.pat==='blotch'){const r=rng(11);for(let i=0;i<h*a/150;i++){c.fillStyle=i%3?p.trim:w2;const x=(r()*2-1)*a,y=20-r()*(h+20);for(let j=0;j<3;j++){c.beginPath();c.ellipse(x+(r()-.5)*22,y+(r()-.5)*9,8+r()*10,4+r()*5,r()*3,0,7);c.fill()}}}
 if(p.pat==='scales'){c.lineWidth=2;for(let y=-h,i=0;y<24;y+=8,i++)for(let x=-a+(i%2?8:0);x<a;x+=16){c.fillStyle=i%2?p.trim:p.hull;c.strokeStyle=w2;c.beginPath();c.arc(x,y,8,0,Math.PI);c.fill();c.stroke()}}
 if(p.pat==='stars')for(let y=8,i=0;y>-h;y-=17,i++)for(let x=-a+(i%2?13:0);x<a;x+=26)emblem(c,'star',x,y-6,6,(i+Math.round(x))%2?p.trim:w2);
 c.restore()}
function gun(c,x,y,r,ang,barrels,len,th,col,rec,f=1){c.save();c.translate(x,y);c.fillStyle='#22383c';c.fillRect(-r*.8,-3,r*1.6,4);c.save();c.translate(r*.3,-r*.62);c.rotate(-ang);c.fillStyle='#2b4247';for(let i=0;i<barrels;i++){c.fillRect(-rec*7,-th/2-i*(th+1),len,th);c.fillStyle=SUN+'70';c.fillRect(-rec*7,-th/2-i*(th+1),len,th*.32);c.fillStyle='#40595e'}c.restore();
 c.beginPath();c.moveTo(-r,-1);c.lineTo(-r*.85,-r);c.lineTo(r*.45,-r*1.15);c.lineTo(r,-r*.35);c.lineTo(r,-1);c.closePath();c.fillStyle=col;c.fill();c.fillStyle=grad(c,r*f,-r*1.1,-r*f,0,[0,SUN+'99'],[.35,SUN+'1c'],[.6,dark(.16)],[1,dark(.58)]);c.fill();c.fillStyle=dark(.22);c.fillRect(-r,-r*.28,r*2,r*.28);c.strokeStyle='#fff7';c.lineWidth=1.2;c.beginPath();c.moveTo(-r*.85,-r);c.lineTo(r*.45,-r*1.15);c.stroke();c.restore()}
function drawArm(c,id,x,y,flip,col,rec=0,ang=.16){c.save();c.translate(x,y);const f=flip?-1:1;c.fillStyle=dark(.34);c.beginPath();c.ellipse(-5,1,{deck:14,auto:12,twin:19,heavy:26,rail:24}[id]||16,3,0,0,7);c.fill();if(flip)c.scale(-1,1);
 if(id==='deck')gun(c,0,0,10,ang,1,25,4,col,rec,f);
 if(id==='auto'){gun(c,0,0,8,ang+.25,2,17,2.4,col,rec,f)}
 if(id==='twin')gun(c,0,0,13,ang,2,34,4,col,rec,f);
 if(id==='heavy')gun(c,0,0,18,ang,3,50,4.6,col,rec,f);
 if(id==='flak'){c.fillStyle='#22383c';c.fillRect(-7,-6,14,6);for(let i=0;i<3;i++){c.save();c.translate(-3+i*3,-6);c.rotate(-1.15+i*.2);c.fillRect(0,-1.2,19,2.4);c.restore()}c.fillStyle=col;c.beginPath();c.arc(0,-6,7,Math.PI,0);c.fill();c.fillStyle=grad(c,6*f,-13,-7*f,-5,[0,SUN+'99'],[.5,SUN+'00'],[1,dark(.5)]);c.fill()}
 if(id==='torp'){c.fillStyle='#22383c';c.fillRect(-5,-5,10,5);for(let i=0;i<2;i++){c.fillStyle=i?col:'#4b6469';c.beginPath();c.roundRect(-16,-11-i*6,32,5.4,2.7);c.fill();c.fillStyle=grad(c,0,-11-i*6,0,-5.6-i*6,[0,SUN+'99'],[.4,SUN+'00'],[1,dark(.5)]);c.fill();c.fillStyle='#cf3a1f';c.beginPath();c.arc(15-rec*8,-8.3-i*6,2.6,0,7);c.fill()}}
 if(id==='fire'){c.fillStyle='#22383c';c.fillRect(-10,-6,20,6);c.save();c.translate(0,-6);c.rotate(-.95);c.fillStyle=col;c.fillRect(-4-rec*5,-6,24,12);c.fillStyle=grad(c,0,6*f,0,-6*f,[0,SUN+'80'],[.45,SUN+'00'],[1,dark(.5)]);c.fillRect(-4-rec*5,-6,24,12);c.fillStyle='#e8672c';c.fillRect(16-rec*5,-6,4,12);c.restore()}
 if(id==='miss'){c.fillStyle='#22383c';c.fillRect(-6,-7,12,7);c.save();c.translate(-3,-9);c.rotate(-.42);c.fillStyle=col;c.fillRect(-15,-13,32,17);shade(c,-15,-13,32,17,f);for(let i=0;i<2;i++){c.fillStyle='#f3f1e7';c.beginPath();c.arc(17,-8+i*8,3.2-rec*2,0,7);c.fill()}c.restore()}
 if(id==='rail'){c.fillStyle='#22383c';c.fillRect(-13,-4,26,4);c.fillStyle=col;c.beginPath();c.roundRect(-17,-19,32,16,4);c.fill();shade(c,-17,-19,32,16,f,4);c.save();c.translate(8,-12);c.rotate(-ang*.7);c.fillStyle='#2b4247';c.fillRect(0,-6,54,4);c.fillRect(0,2,54,4);c.fillStyle=rec>.1?'#d8fffa':'#5fd8c9';c.fillRect(2,-2,50,3);c.restore()}
 c.restore()}
function dress(c,p,H,a,top,t){const ends=[[a-4,-H.H*1.5],[-a+6,deckY(H,-a)]];for(const[x,y]of ends){const at=q=>[H.mast+(x-H.mast)*q,top+(y-top)*q+Math.sin(q*Math.PI)*9],n=Math.round(Math.abs(x-H.mast)/15);c.strokeStyle='#2b4247';c.lineWidth=1.1;c.beginPath();for(let i=0;i<=12;i++)c.lineTo(...at(i/12));c.stroke();
 for(let i=1;i<n;i++){const[X,Y]=at(i/n);if(p.deco==='bunting')poly(c,[[X-5,Y],[X+5,Y],[X+Math.sin(t*4+i)*2,Y+11]],[p.flag,p.f2,p.f3][i%3]||'#fff');
  if(p.deco==='lights'){const f=['#ffe08a','#ff8d7a','#8df0e2'][i%3];c.fillStyle=f;c.globalAlpha=.28;c.beginPath();c.arc(X,Y+3,7+Math.sin(t*3+i)*1.5,0,7);c.fill();c.globalAlpha=1;c.beginPath();c.arc(X,Y+3,2.8,0,7);c.fill()}
  if(p.deco==='gulls'&&i%4===1){poly(c,[[X-8,Y-5],[X-2,Y-8],[X+4,Y-10],[X+6,Y-5],[X,Y]],'#fff');poly(c,[[X-9,Y-5],[X-2,Y-7],[X+1,Y-3]],'#8fa3a5');c.fillStyle='#fff';c.beginPath();c.arc(X+5,Y-10,3,0,7);c.fill();poly(c,[[X+7,Y-11],[X+12,Y-9],[X+7,Y-8]],'#e58b2b')}
  if(p.deco==='signals'){c.fillStyle=COL[(i*5+4)%12];c.fillRect(X-5,Y,10,9);c.fillStyle=COL[(i*7+3)%12];if(i%3===0)c.fillRect(X-5,Y+3,10,3);else if(i%3===1)c.fillRect(X-2,Y+2,4,5);else c.fillRect(X,Y,5,9)}}}}
function drawShip(c,sh,o={}){const H=HULLS[sh.hull],p=sh.paint,t=o.t||0,a=H.L/2;c.save();c.lineJoin='round';
 // mast and flag sit behind the bridge
 const top=Math.max(...H.sup.map(s=>s[2]+s[3])),mh=Math.max(0,(p.fz||1)-1)*21,dy=-H.H;c.strokeStyle='#2b4247';c.lineWidth=3;c.beginPath();c.moveTo(H.mast,dy-top+4);c.lineTo(H.mast,dy-top-34-mh);c.moveTo(H.mast-12,dy-top-18);c.lineTo(H.mast+12,dy-top-18);c.stroke();c.strokeStyle=SUN+'a6';c.lineWidth=1;c.beginPath();c.moveTo(H.mast+1,dy-top+4);c.lineTo(H.mast+1,dy-top-34-mh);c.stroke();
 c.fillStyle='#40595e';c.beginPath();c.ellipse(H.mast+2,dy-top-9,Math.abs(Math.cos(t*1.2))*12+2,4.5,0,0,7);c.fill();
 const fz=+(p.fz||1);c.save();c.translate(H.mast,dy-top-34-mh);flyFlag(c,p,34*fz,21*fz,t);c.restore();
 if(p.deco&&p.deco!=='nodeco')dress(c,p,H,a,dy-top-32-mh,t);
 // funnels
 for(const[x,w,b,h]of H.fun){const y=dy-b-h;c.fillStyle=p.tower||p.hull;c.beginPath();c.moveTo(x-w/2,dy-b+2);c.lineTo(x-w/2-4,y);c.lineTo(x+w/2-4,y);c.lineTo(x+w/2,dy-b+2);c.fill();c.fillStyle='#1b2f33';c.fillRect(x-w/2-5,y-2,w+2,6);c.fillStyle=p.band||p.flag;c.fillRect(x-w/2-3,y+7,w,5);c.beginPath();c.moveTo(x-w/2,dy-b+2);c.lineTo(x-w/2-5,y-2);c.lineTo(x+w/2-3,y-2);c.lineTo(x+w/2,dy-b+2);c.fillStyle=grad(c,x-w/2-3,0,x+w/2-1,0,[0,dark(.6)],[.4,dark(.16)],[.72,SUN+'94'],[.88,SUN+'30'],[1,dark(.2)]);c.fill();c.fillStyle=dark(.4);c.fillRect(x-w/2-4,y+4,w,2.5);
  if(!o.dead)for(let i=0;i<4;i++){const q=((t*.22+i/4+x*.01)%1+1)%1;c.fillStyle=p.smoke||'#465054';c.globalAlpha=.4*(1-q);c.beginPath();c.arc(x-4-q*46,y-6-q*34,5+q*13,0,7);c.fill();c.globalAlpha=1}}
 // superstructure
 c.save();c.beginPath();for(const[x0,x1,b,h]of H.sup){c.moveTo(x0,dy-b+6);c.lineTo(x0+2,dy-b-h);c.lineTo(x1-5,dy-b-h);c.lineTo(x1,dy-b+6);c.closePath()}c.fillStyle=p.tower||p.hull;c.fill();c.clip();if(p.on!=='hull')pattern(c,p,H.L,H.H+top+10);
 const sx0=Math.min(...H.sup.map(q=>q[0])),sx1=Math.max(...H.sup.map(q=>q[1]));
 H.sup.forEach(([x0,x1,b,h],i)=>{const y=dy-b-h,w=x1-x0,up=H.sup[i+1],e=Math.min(20,w*.17);
  c.fillStyle=grad(c,0,y,0,y+h+6,[0,SUN+'3d'],[.4,SUN+'00'],[1,dark(.36)]);c.fillRect(x0,y,w,h+6);
  c.fillStyle=dark(.3);poly(c,[[x0,y+h+6],[x0,y],[x0+e,y],[x0+e*.72,y+h+6]],dark(.3)); // the wall turned from the sun
  c.fillStyle=grad(c,x1-e*1.5,0,x1,0,[0,SUN+'00'],[1,SUN+'85']);c.fillRect(x1-e*1.5,y,e*1.5,h+6);
  c.fillStyle=dark(.34);c.fillRect(x0,y+2,w,3);c.fillStyle=SUN+'d9';c.fillRect(x0,y,w,2);
  if(up&&up[2]>=b+h-1&&up[0]>x0+4){const l=Math.min(up[3]*.9,up[0]-x0);poly(c,[[up[0],y],[up[1],y],[up[1]-l,y+h*.75],[up[0]-l,y+h*.75]],dark(.17))}}); // shadow of the deck above
 c.fillStyle=grad(c,sx0,0,sx1,0,[0,dark(.26)],[.5,dark(0)],[1,SUN+'2e']);c.fillRect(sx0,dy-top-5,sx1-sx0,top+12);
 H.slots.forEach(([x,b],i)=>{if(sh.mounts[i]){c.fillStyle=dark(.34);c.beginPath();c.ellipse(x-13,deckY(H,x)-b-5,19,12,-.15,0,7);c.fill()}}); // guns shade the wall behind
 if(GLOOM){c.fillStyle=dark(GLOOM);c.fillRect(-a,dy-top-5,H.L,top+14)}c.restore();
 H.sup.forEach(([x0,x1,b,h],i)=>{if(h<12)return;const last=i===H.sup.length-1||h<17;c.fillStyle='#12292e';if(last){c.fillRect(x0+8,dy-b-h*.76,x1-x0-11,h*.32);c.fillStyle=GLOOM>.1?'#ffe08a':'#9fe6df';for(let x=x0+10;x<x1-7;x+=8)c.fillRect(x,dy-b-h*.7,5,h*.2)}else for(let x=x0+9;x<x1-9;x+=12){c.beginPath();c.arc(x,dy-b-h*.5,2.3,0,7);c.fillStyle=GLOOM>.1?'#ffe08a':'#12292e';c.fill()}});
 // turret plinths, then hull
 H.slots.forEach(([x,b])=>{if(b){const y=deckY(H,x)-b;c.fillStyle='#4b666b';c.fillRect(x-11,y,22,b+3);c.fillStyle=grad(c,x-11,0,x+11,0,[0,dark(.65)],[.45,dark(.2)],[.78,SUN+'70'],[1,dark(.1)]);c.fillRect(x-11,y,22,b+3)}});
 hullPath(c,H);c.save();c.fillStyle=p.hull;c.fill();c.clip();pattern(c,p,H.L,H.H*1.6);
 if(p.bow==='shark'){const x=a-16,y=-H.H*.62,q=H.H/24;poly(c,[[x+14*q,y-7*q],[x-52*q,y-2*q],[x-46*q,y+9*q],[x+10*q,y+14*q]],'#7d1f14');for(let i=0;i<6;i++){const X=x-46*q+i*10*q;poly(c,[[X,y-3*q-i*.8*q],[X+9*q,y-4*q-i*.8*q],[X+4*q,y+4*q]],'#fff');poly(c,[[X+2*q,y+10*q],[X+10*q,y+11*q],[X+6*q,y+4*q]],'#fff')}c.fillStyle='#fff';c.beginPath();c.ellipse(x-26*q,y-10*q,7*q,4*q,.1,0,7);c.fill();c.fillStyle='#111';c.beginPath();c.arc(x-24*q,y-10*q,2.6*q,0,7);c.fill()}
 if(p.bow==='eye'){const x=a-36,y=-H.H*.78,q=H.H/24;c.fillStyle='#fff';c.beginPath();c.ellipse(x,y,13*q,8*q,0,0,7);c.fill();c.fillStyle=p.flag;c.beginPath();c.arc(x+2*q,y,6*q,0,7);c.fill();c.fillStyle='#111';c.beginPath();c.arc(x+3*q,y,3*q,0,7);c.fill()}
 if(p.bow==='laurel'){c.strokeStyle='#ffd257';c.lineWidth=2.6;for(let i=0;i<3;i++){c.beginPath();c.arc(a-40-i*15,-H.H*.45,14,-2.5,.3);c.stroke()}}
 {const q=H.H/24,y=-H.H*.68;if(p.bow==='flames')for(const[k,f]of[[1,'#e8502a'],[.72,'#ffb02e'],[.42,'#fff1b0']]){c.fillStyle=f;c.beginPath();c.moveTo(a+6,-H.H*1.6);c.lineTo(a+6,14);c.lineTo(a-30*q*k,14);for(let i=0;i<4;i++){c.lineTo(a-(96-i*9)*q*k,4-i*9*q);c.lineTo(a-(38-i*3)*q*k,-i*9*q-1)}c.lineTo(a-30*q*k,-H.H*1.6);c.fill()}
 if(p.bow==='crest'){c.fillStyle=p.flag;c.beginPath();c.arc(a-36*q,y,12*q,0,7);c.fill();c.lineWidth=2*q;c.strokeStyle='#fff';c.stroke();if(p.emb!=='noemb')emblem(c,p.emb,a-36*q,y,8*q,p.ec||'#fff',p.flag)}
 if(BADGE[p.bow]){const k=.92*q,x=a-42*q,z=y-1*q;c.save();c.translate(x,z);c.scale(k,k);c.fillStyle='#12333c';c.beginPath();c.arc(0,0,10.5,0,7);c.fill();c.strokeStyle='#ffd257';c.lineWidth=1.3;c.stroke();c.scale(.66,.66);c.translate(-12,-12);for(const[f,d]of BADGE[p.bow]){c.fillStyle=f;c.fill(new Path2D(d))}c.restore()}
 if(p.bow==='lantern'){c.save();c.translate(a-42*q,y-1*q);c.scale(.7,.7);c.translate(-(a-42*q),-(y-9*q));const x=a-42*q,z=y-9*q;c.fillStyle='#12333c';c.beginPath();c.arc(x,z,14.5*q,0,7);c.fill();c.fillStyle='#ffd25766';c.beginPath();c.arc(x,z,11*q,0,7);c.fill();c.strokeStyle='#ffd257';c.lineWidth=1.8*q;c.beginPath();c.arc(x,z-8*q,3.4*q,Math.PI,0);c.stroke();c.fillStyle='#17262a';c.fillRect(x-5.5*q,z-8*q,11*q,3*q);c.fillRect(x-5.5*q,z+6*q,11*q,3*q);c.fillStyle='#ffe08a';c.fillRect(x-4.2*q,z-5*q,8.4*q,11*q);c.fillStyle='#ff9a3c';c.beginPath();c.ellipse(x,z+1.5*q,2*q,3.8*q,0,0,7);c.fill();c.restore()}
 if(p.bow==='polestar'){c.save();c.translate(a-42*q,y-1*q);c.scale(.7,.7);c.translate(-(a-42*q),-(y-7*q));const x=a-42*q,z=y-7*q;c.fillStyle='#12333c';c.beginPath();c.arc(x,z,13.5*q,0,7);c.fill();c.strokeStyle='#ffd257';c.lineWidth=1.6*q;c.stroke();for(const[r,k,f]of[[8,.785,'#9fe6df'],[12.5,0,'#ffffff']]){c.fillStyle=f;c.beginPath();for(let i=0;i<8;i++){const m=(i%2?r*.24:r)*q,w=k+i*Math.PI/4;c.lineTo(x+Math.cos(w)*m,z+Math.sin(w)*m)}c.fill()}c.restore()}
 if(p.bow==='crown'){c.save();c.translate(a-44*q,y-1*q);c.scale(.7,.7);c.translate(-(a-44*q),-(y-8.500*q));const x=a-44*q,z=y-7*q;c.strokeStyle='#17262a';c.lineWidth=4*q;c.lineJoin='round';c.beginPath();for(const[X,Y]of[[-13,8],[-15,-7],[-7,0],[0,-11],[7,0],[15,-7],[13,8]])c.lineTo(x+X*q,z+Y*q);c.closePath();c.stroke();c.fillStyle='#ffd257';poly(c,[[x-13*q,z+8*q],[x-15*q,z-7*q],[x-7*q,z],[x,z-11*q],[x+7*q,z],[x+15*q,z-7*q],[x+13*q,z+8*q]],'#ffd257');c.fillStyle='#cf3a1f';c.fillRect(x-13*q,z+3.500*q,26*q,2.6*q);for(const[X,Y]of[[-15,-8],[0,-12],[15,-8]]){c.beginPath();c.arc(x+X*q,z+Y*q,2.3*q,0,7);c.fill()}c.restore()}
 if(p.bow==='wings')for(let i=0;i<4;i++){c.fillStyle=i%2?p.trim2||'#fff':'#ffd257';c.beginPath();c.moveTo(a-12*q,y-6*q+i*4*q);c.quadraticCurveTo(a-45*q,y-12*q+i*5*q,a-(82-i*12)*q,y-7*q+i*6*q);c.quadraticCurveTo(a-45*q,y-3*q+i*5*q,a-12*q,y-1*q+i*4*q);c.fill()}
 if(p.bow==='tusks'){c.fillStyle='#fff6dd';for(const k of[0,1]){c.beginPath();c.moveTo(a-(42-k*17)*q,y-6*q);c.quadraticCurveTo(a-(42-k*17)*q,y+14*q,a-(16-k*13)*q,y+11*q);c.quadraticCurveTo(a-(31-k*15)*q,y+7*q,a-(32-k*17)*q,y-6*q);c.fill()}c.fillStyle='#ffd257';c.beginPath();c.arc(a-48*q,y-7*q,4*q,0,7);c.fill();c.fillStyle='#111';c.beginPath();c.arc(a-47*q,y-7*q,1.8*q,0,7);c.fill()}}
 const all=f=>{c.fillStyle=f;c.fillRect(-a-5,-H.H*2,H.L+20,H.H*2+14)};
 all(grad(c,0,-H.H*1.35,0,8,[0,SUN+'73'],[.28,SUN+'1f'],[.5,dark(0)],[1,dark(.55)]));all(grad(c,-a,0,a,0,[0,dark(.44)],[.3,dark(.13)],[.62,SUN+'00'],[.9,SUN+'4d'],[1,SUN+'66']));
 // the bow flares out over the water, so its foot is in shade; plate seams; the stern curves away
 c.fillStyle=grad(c,a-70,0,a-6,0,[0,dark(0)],[1,dark(.42)]);c.beginPath();c.moveTo(a-78,10);c.quadraticCurveTo(a-24,-H.H*.34,a+4,-H.H*1.1);c.lineTo(a+4,14);c.lineTo(a-78,14);c.fill();
 c.lineWidth=.8;c.strokeStyle=dark(.17);c.beginPath();for(let x=-a+24;x<a-22;x+=31){c.moveTo(x,deckY(H,x));c.lineTo(x,0)}for(const k of[.38,.7]){c.moveTo(-a,-H.H*k);c.lineTo(a,-H.H*k*(1+k*.35))}c.stroke();
 c.strokeStyle=dark(.36);c.lineWidth=3;c.beginPath();for(let x=-a;x<=a;x+=a/12)c.lineTo(x,deckY(H,x)+3);c.stroke();if(GLOOM)all(dark(GLOOM));c.fillStyle=p.boot||'#b23a22';c.fillRect(-a,-4,H.L+10,20);c.fillStyle='#f3f1e7';c.fillRect(-a,-6,H.L+10,2);c.fillStyle=grad(c,-a,0,a,0,[0,dark(.55)],[.6,dark(.12)],[1,SUN+'40']);c.fillRect(-a,-6,H.L+10,20);c.restore();
 if(p.num){c.lineJoin='round';c.font=`400 ${H.H*.72}px "Saira Stencil One",Impact,sans-serif`;c.textAlign='center';c.lineWidth=H.H*.09;c.strokeStyle='#12292e';const nx=a*.4;c.strokeText(p.num,nx,-H.H*.36);c.fillStyle=p.numc||'#fff';c.fillText(p.num,nx,-H.H*.36)}
 if(p.sn==='on'&&p.name){c.font=`700 ${H.H*.42}px Saira,sans-serif`;c.textAlign='left';c.lineWidth=H.H*.09;c.lineJoin='round';c.strokeStyle='#12292e';c.strokeText(p.name,-a+14,-H.H*.44,a*.8);c.fillStyle=p.numc||'#fff';c.fillText(p.name,-a+14,-H.H*.44,a*.8)}
 c.strokeStyle=grad(c,-a,0,a,0,[0,SUN+'59'],[.5,SUN+'b3'],[1,SUN]);c.lineWidth=1.9;c.beginPath();for(let x=-a;x<=a;x+=a/12)c.lineTo(x,deckY(H,x));c.stroke();
 c.strokeStyle='#12292e';c.lineWidth=2.4;c.beginPath();c.moveTo(a-32,-H.H*.98);c.lineTo(a-32,-H.H*.7);c.moveTo(a-37,-H.H*.76);c.quadraticCurveTo(a-32,-H.H*.55,a-27,-H.H*.76);if(p.bow==='none')c.stroke();
 H.slots.forEach(([x,b],i)=>{const m=sh.mounts[i];if(m)drawArm(c,m.id,x,deckY(H,x)-b,!o.fight&&x<0,p.guns||p.hull,o.rec?.[i]||0,o.fight?(x<60?.5:.22):.1);else if(!o.fight){c.fillStyle='#22383c';c.fillRect(x-9,deckY(H,x)-b-4,18,5)}});
 // battle damage
 if(o.hp<.65)for(let j=0;j<(o.hp<.3?3:o.hp<.5?2:1);j++){const x=[-a*.3,a*.4,-a*.7][j],y=deckY(H,x)-6;for(let i=0;i<6;i++){const q=((t*.45+i/6+j*.3)%1+1)%1;c.fillStyle=`rgba(28,30,32,${.55*(1-q)})`;c.beginPath();c.arc(x-q*32+Math.sin(i*9)*5,y-q*66,6+q*17,0,7);c.fill()}flame(c,x,y,15+j*3,t+j)}
 if(o.burn)for(let i=0;i<4;i++)flame(c,-a*.6+i*a*.4,deckY(H,0)-2,15,t+i);
 c.restore()}
function flame(c,x,y,r,t){for(const[k,f]of[[1,'#e8502a'],[.6,'#ffb02e'],[.3,'#fff1b0']]){c.fillStyle=f;const h=r*k*(1.7+Math.sin(t*11+k*4)*.3);c.beginPath();c.moveTo(x-r*k*.6,y);c.quadraticCurveTo(x-r*k*.7,y-h*.5,x+Math.sin(t*8)*3*k,y-h);c.quadraticCurveTo(x+r*k*.8,y-h*.4,x+r*k*.6,y);c.fill()}}
// top sky, low sky, sun, far land, sea back, sea front
const SKIES={day:['#7cc7d6','#ffe3c4','#fff7dc','#6d9ea4','#2b8f97','#0c6068'],night:['#0b2733','#2f5d68','#e9f4ee','#17404a','#125058','#08343b'],dusk:['#7b4f6d','#ffb08a','#ffe9b8','#86576b','#2f7680','#114a55'],storm:['#3c4f57','#a9b8b4','#dfe8e0','#4c6469','#3d6a6d','#1d484d'],ice:['#a9d5e2','#f4fbf8','#ffffff','#dcecef','#4fa0ad','#1b6a78'],ember:['#4d2230','#e8623a','#ffd98a','#5a2c36','#6b3f49','#30303f']};
const isDark=()=>{const d=document.documentElement.dataset.theme;return d?d==='dark':matchMedia('(prefers-color-scheme:dark)').matches};
function sea(c,W,H,y,amp,t,k,f){c.fillStyle=f;c.beginPath();c.moveTo(0,H);for(let x=0;x<=W+10;x+=10)c.lineTo(x,y+Math.sin(x/(38*k)+t*1.1*k)*amp+Math.sin(x/(17*k)-t*.8)*amp*.4);c.lineTo(W,H);c.fill()}
const mix=(a,b,q)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-q)+parseInt(b.slice(i,i+2),16)*q).toString(16).padStart(2,'0')).join('');
function backdrop(c,W,H,P,t,hz,port){let g=c.createLinearGradient(0,0,0,hz);g.addColorStop(0,P[0]);g.addColorStop(1,P[1]);c.fillStyle=g;c.fillRect(0,0,W,hz+20);
 const sx=W*.7,sy=hz*.52,R=Math.min(W,H)*.13;c.fillStyle=P[2];c.globalAlpha=.25;c.beginPath();c.arc(sx,sy,R*1.55,0,7);c.fill();c.globalAlpha=1;c.beginPath();c.arc(sx,sy,R,0,7);c.fill();
 c.fillStyle=P[2];for(let i=0;i<5;i++){const x=((i*337+t*(5+i))%(W+320))-160,y=hz*(.16+.13*(i*2%5)),s=.7+i%3*.35;c.globalAlpha=.42;c.beginPath();c.roundRect(x-90*s,y,180*s,13*s,7*s);c.roundRect(x-45*s,y-11*s,95*s,16*s,8*s);c.fill()}c.globalAlpha=1;
 c.fillStyle=mix(P[3],P[1],.45);c.beginPath();c.moveTo(0,hz+8);for(let x=0;x<=W+20;x+=20)c.lineTo(x,hz-16-Math.abs(Math.sin(x*.006+1))*46-Math.sin(x*.021)*8);c.lineTo(W,hz+8);c.fill();
 if(port){c.fillStyle=P[3];const b=hz+8;c.fillRect(0,hz-11,W*.36,22);for(const[x,h,w]of[[.03,48,60],[.12,34,80],[.23,42,54]]){c.fillRect(W*x,hz-h,w,h);c.beginPath();c.moveTo(W*x-4,hz-h);c.lineTo(W*x+w/2,hz-h-16);c.lineTo(W*x+w+4,hz-h);c.fill()}
  for(const x of[W*.19,W*.33]){const h=Math.min(150,hz*.62);c.fillRect(x-13,hz-h,5,h);c.fillRect(x+9,hz-h,5,h);c.fillRect(x-34,hz-h-5,128,7);c.fillRect(x-4,hz-h-26,5,24);c.strokeStyle=P[3];c.lineWidth=2;c.beginPath();c.moveTo(x-2,hz-h-25);c.lineTo(x+90,hz-h-3);c.moveTo(x-2,hz-h-25);c.lineTo(x-32,hz-h-3);c.moveTo(x+72,hz-h);c.lineTo(x+72,hz-h+46);for(let y=0;y<h-22;y+=22){c.moveTo(x-10,hz-y);c.lineTo(x+11,hz-y-22)}c.stroke();c.fillRect(x+64,hz-h+44,17,10)}
  const lx=W*.93;poly(c,[[lx-46,b],[lx-20,hz-18],[lx+30,hz-20],[lx+70,b]],P[3]);poly(c,[[lx-10,hz-16],[lx-7,hz-88],[lx+7,hz-88],[lx+10,hz-16]],'#f3f1e7');poly(c,[[lx-9,hz-36],[lx-8,hz-56],[lx+8,hz-56],[lx+9,hz-36]],'#cf3a1f');c.fillStyle='#ffe08a';c.fillRect(lx-5,hz-99,10,11);poly(c,[[lx-9,hz-99],[lx,hz-109],[lx+9,hz-99]],'#cf3a1f')}
 g=c.createLinearGradient(0,hz,0,H);g.addColorStop(0,P[4]);g.addColorStop(1,P[5]);c.fillStyle=g;c.fillRect(0,hz,W,H);c.fillStyle=P[2];c.globalAlpha=.4;for(let i=0;i<9;i++){const w=R*(1.6-i*.13);c.fillRect(sx-w/2+Math.sin(t*1.4+i*2)*7,hz+5+i*i*1.6,w,2.4)}c.globalAlpha=1}
// ---- battle effects
const FX={list:[],rec:{me:[],foes:[]},shake:0};
function layout(W,H,B){const m=HULLS[B.S.hull],f=HULLS[B.con.foe.hull],hz=H*.52,r=B.range/100;const ms=Math.min(W*.5/m.L,H*.46/(m.L*.33+70)),fs=Math.min(W*.42/f.L,H*.36/(f.L*.33+70))*(1.08-r*.3);
 const n=B.foes.length-1,en=B.arrive/3.5;const out={W,hz,me:{x:W*.05+m.L*ms/2+(1-r)*W*.04,y:H*.86,s:ms,f:1,H:m},foes:[]};
 B.foes.forEach((u,i)=>{const h=HULLS[u.ship.hull];if(i===n)out.foes.push({x:W*.96-f.L*fs/2-(1-r)*W*.09+en*en*W*.62,y:H*(.68-.08*r),s:fs,f:-1,H:f});else{const s=Math.min(W*.27/h.L,H*.25/(h.L*.33+70))*(1.08-r*.2),p=[[.65,.6],[.85,.665],[.68,.755]][i];out.foes.push({x:W*(p[0]-(1-r)*.05),y:H*(p[1]-(r-.6)*.03),s,f:-1,H:h})}});return out}
const unit=(L,w,f)=>w==='me'?L.me:L.foes[f];
const slotXY=(q,i)=>{const[x,b]=q.H.slots[i];return[q.x+q.f*x*q.s,q.y+(deckY(q.H,x)-b-9)*q.s]};
const partXY=(q,p,r)=>{const x=(p==='guns'?q.H.slots[0][0]:p==='engine'?q.H.fun[0][0]:p==='bridge'?q.H.mast+8:0)+(r-.5)*(p==='hull'?q.H.L*.7:26);return[q.x+q.f*x*q.s,q.y-(p==='bridge'?q.H.H+38:p==='engine'?q.H.H+22:q.H.H*.7)*q.s]};
function shotXY(L,s,u){const from=unit(L,s.who,s.f),A=slotXY(from,s.i),e=unit(L,s.who==='me'?'foe':'me',s.f),Z=partXY(e,s.part,s.r);if(!s.hit&&s.w.kind!=='rail'){Z[0]+=(s.r<.5?-1:1)*(e.H.L*.35+30)*e.s;Z[1]=e.y+4}if(s.w.kind==='torp'){A[1]=from.y;Z[1]=e.y;u=clamp(u,0,1)}
 const h={shell:70+s.n*9,miss:150+s.n*16,torp:0,rail:0}[s.w.kind];return[A[0]+(Z[0]-A[0])*u,A[1]+(Z[1]-A[1])*u-Math.sin(u*Math.PI)*h]}
function takeEvents(B,L){for(const e of B.ev){const add=(k,x,y,o)=>FX.list.push({k,x,y,t:0,...o});
 const q=unit(L,e.who,e.f);if(e.k==='fire'){(e.who==='me'?FX.rec.me:FX.rec.foes[e.f]||=[])[e.i]=1;const[x,y]=slotXY(q,e.i);add('flash',x+q.f*24*q.s,y-6,{d:.18,r:e.w.dmg>60?20:12});boom(e.w.kind==='rail'?'zap':e.w.kind==='miss'||e.w.kind==='torp'?'whoosh':'gun',e.w.size)}
 else if(e.k==='order')boom('bell',1);
 else if(e.k==='sunk'){add('blast',q.x,q.y-10,{d:.9,r:46});add('txt',q.x,q.y-50*q.s-20,{d:1.8,s:'Sunk',f:'#ffe08a'});boom('hit',3)}
 else if(e.k==='arrive'){add('txt',L.W/2,L.hz-14,{d:3.4,s:'Flagship on the horizon',f:'#fff',z:24});boom('bell',1)}
 else if(e.k==='out'){const[x,y]=partXY(q,e.part,.5);add('txt',x,y-26,{d:1.6,s:{guns:'Guns jammed',engine:'Engine out',bridge:'Bridge hit'}[e.part],f:'#ffe08a'})}
 else{const[x,y]=shotXY(L,e.s,1);if(e.k==='hit'){add('blast',x,y,{d:.55,r:clamp(10+e.s.w.dmg*.16,12,42)});add('txt',x,y-12,{d:.95,s:String(e.d),f:'#fff'});boom('hit',e.s.w.size);if(e.who==='me')FX.shake=Math.min(9,FX.shake+2+e.s.w.size)}
  if(e.k==='miss'&&e.s.w.kind!=='rail')add('splash',x,y,{d:.7,r:14+e.s.w.size*6});if(e.k==='stop'){const[x2,y2]=shotXY(L,e.s,.8);add('blast',x2,y2,{d:.4,r:13});add('txt',x2,y2-12,{d:1,s:'Shot down',f:'#a8fff3'})}}}B.ev.length=0}
function drawFx(c,dt){for(const f of FX.list){f.t+=dt;const q=clamp(f.t/f.d,0,1);c.globalAlpha=1-q*q;
 if(f.k==='flash'){c.fillStyle='#fff3bf';c.beginPath();c.arc(f.x,f.y,f.r*(.6+q*.6),0,7);c.fill()}
 if(f.k==='blast'){c.fillStyle='#3a2a26';c.beginPath();c.arc(f.x,f.y-q*14,f.r*(.5+q*1.1),0,7);c.fill();for(const[k,col]of[[1,'#e8502a'],[.65,'#ffb02e'],[.35,'#fff6d0']]){c.fillStyle=col;c.beginPath();c.arc(f.x,f.y,Math.max(0,f.r*k*(1.1-q)),0,7);c.fill()}c.fillStyle='#ffb02e';for(let i=0;i<7;i++){const a=i*.9+f.x;c.fillRect(f.x+Math.cos(a)*f.r*q*2.3,f.y+Math.sin(a)*f.r*q*1.8+q*q*12,3,3)}}
 if(f.k==='splash'){c.fillStyle='#eafffb';c.beginPath();const h=f.r*3*Math.sin(Math.min(1,q*1.1)*Math.PI);c.moveTo(f.x-f.r*.6,f.y);c.quadraticCurveTo(f.x-f.r*.2,f.y-h*.5,f.x-3,f.y-h);c.lineTo(f.x+3,f.y-h);c.quadraticCurveTo(f.x+f.r*.2,f.y-h*.5,f.x+f.r*.6,f.y);c.fill()}
 if(f.k==='txt'){c.font=`700 ${f.z||18}px Saira,sans-serif`;c.textAlign='center';c.lineWidth=4;c.strokeStyle='#07282d';c.strokeText(f.s,f.x,f.y-q*24);c.fillStyle=f.f;c.fillText(f.s,f.x,f.y-q*24)}}
 c.globalAlpha=1;FX.list=FX.list.filter(f=>f.t<f.d)}
function drawBattle(c,W,H,B,t,dt){const sky=B.con.sky||Object.keys(SKIES)[[0,2,3,4,5,1][Math.floor((B.con.stage-1)/3)%6]],P=SKIES[sky],L=layout(W,H,B);lightFrom(sky);takeEvents(B,L);c.save();FX.shake*=Math.exp(-dt*7);if(!still)c.translate(Math.sin(t*61)*FX.shake,Math.cos(t*53)*FX.shake);
 backdrop(c,W,H,P,t,L.hz,false);const one=(m,q,o,rec,ph)=>{const sk=m.sink||0;rec.forEach((v,i)=>rec[i]=Math.max(0,(v||0)-dt*4));c.save();c.translate(q.x,q.y+(still?0:Math.sin(t*1.3+ph)*2.5)+sk*150*q.s);c.rotate((still?0:Math.sin(t*.9+ph)*.012)+q.f*-sk*.42);c.scale(q.s*q.f,q.s);
  drawShip(c,o,{t,fight:1,hp:m.hp/m.max,burn:m.burn>0,rec,dead:sk>0});c.restore()};
 let fy=0;L.foes.map((q,i)=>[q,B.foes[i],i]).sort((a,b)=>a[0].y-b[0].y).forEach(([q,m,i])=>{if((m.wait&&!B.arrive)||m.sink>=1)return;fy=q.y;one(m,q,m.ship,FX.rec.foes[i]||=[],2+i*1.7);sea(c,W,H,q.y+3,2.5,t+i*3,.7,mix(P[4],P[5],.25+.5*(q.y/H-.55)));if(!m.sink)waterShade(c,q,t);
  if(B.foes.length>1&&i===B.sel&&active(m)){const w=q.H.L*q.s*.56,h=(q.H.L*.33+60)*q.s;c.strokeStyle='#ffe08a';c.lineWidth=3;c.beginPath();for(const a of[-1,1])for(const[y,d]of[[-h,1],[10,-1]]){c.moveTo(q.x+a*w,q.y+y+d*12);c.lineTo(q.x+a*w,q.y+y);c.lineTo(q.x+a*(w-12),q.y+y)}c.stroke()}
  if(B.foes.length>1&&active(m)&&i!==B.sel){const w=q.H.L*q.s*.3;c.fillStyle='#07282dcc';c.fillRect(q.x-w,q.y+9,w*2,5);c.fillStyle='#ff7a5c';c.fillRect(q.x-w,q.y+9,w*2*m.hp/m.max,5)}});
 fy=fy||H*.66;sea(c,W,H,fy+(L.me.y-fy)*.5,3.5,t+9,1,mix(P[4],P[5],.6));
 one(B.me,L.me,{hull:B.S.hull,paint:B.S.paint,mounts:B.me.arms},FX.rec.me,0);sea(c,W,H+20,L.me.y+3,4,t+4,1.3,mix(P[4],P[5],.85));if(!B.me.sink)waterShade(c,L.me,t);sea(c,W,H+20,L.me.y+(H-L.me.y)*.55,5,t+14,1.8,P[5]);
 weather(c,W,H,B.con.fx,t);
 for(const s of B.shots){if(s.u<0)continue;const[x,y]=shotXY(L,s,s.u),[x0,y0]=shotXY(L,s,Math.max(0,s.u-.06));c.lineCap='round';
  if(s.w.kind==='rail'){const[ax,ay]=shotXY(L,s,0),[zx,zy]=shotXY(L,s,1);c.strokeStyle='#5fd8c9';c.lineWidth=8;c.globalAlpha=1-s.u;c.beginPath();c.moveTo(ax,ay);c.lineTo(zx,zy);c.stroke();c.strokeStyle='#fff';c.lineWidth=3;c.stroke();c.globalAlpha=1}
  else if(s.w.kind==='torp'){c.strokeStyle='#eafffbaa';c.lineWidth=4;const[bx,by]=shotXY(L,s,Math.max(0,s.u-.2));c.beginPath();c.moveTo(bx,by);c.lineTo(x,y);c.stroke();c.fillStyle='#cf3a1f';c.beginPath();c.arc(x,y,4,0,7);c.fill()}
  else{c.strokeStyle=s.w.burn?'#ff8a3c':s.w.kind==='miss'?'#f3f1e7':s.who==='me'?B.S.paint.tracer||'#ffd257':'#ffd257';c.lineWidth=s.w.kind==='miss'?4:s.w.dmg>60?6:s.w.dmg<10?2.5:4;c.beginPath();c.moveTo(x0,y0);c.lineTo(x,y);c.stroke();if(s.w.kind==='miss'){c.fillStyle='#e8502a';c.beginPath();c.arc(x0,y0,3.5,0,7);c.fill()}}}
 drawFx(c,dt);c.restore()}
// Fog, snow or embers over a story scene or battle
function weather(c,W,H,k,t){if(!k)return;const m=still?0:t;c.save();
 if(k==='fog')for(let i=0;i<6;i++){const y=H*(.4+i*.085),w=W*.95,x=((i*.37*W+m*(9+i*4)*(i%2?1:-1))%(W*2)+W*2)%(W*2)-w*.55;c.fillStyle=grad(c,x,0,x+w,0,[0,'#dfe8e000'],[.5,'#dfe8e05c'],[1,'#dfe8e000']);c.fillRect(x,y,w,H*.1)}
 else if(k==='rain'){c.strokeStyle='#dfeff2';c.lineWidth=1.2;c.globalAlpha=.38;c.beginPath();for(let i=0,n=Math.min(150,W*H/3600);i<n;i++){const v=.7+(i*37%50)/80,x=(((i*193.7-m*150*v)%(W+40))+W+40)%(W+40),y=(i*127.3+m*620*v)%(H+30)-15;c.moveTo(x,y);c.lineTo(x-4*v,y+16*v)}c.stroke()}
 else if(k==='aurora'){c.globalCompositeOperation='screen';for(let b=0;b<3;b++){const C=['#3fd8a0','#4fb8d8','#9a6fe0'][b];c.beginPath();const at=x=>H*(.1+b*.07)+Math.sin(x/W*5+m*.25+b*2)*H*.05+Math.sin(x/W*13-m*.4+b)*H*.015;for(let x=0;x<=W+20;x+=20)c.lineTo(x,at(x));for(let x=W+20;x>=0;x-=20)c.lineTo(x,at(x)+H*.2);c.fillStyle=grad(c,0,H*(.08+b*.07),0,H*(.32+b*.07),[0,C+'00'],[.3,C+'70'],[1,C+'00']);c.fill()}}
 else{const snow=k==='snow',n=Math.min(110,W*H/5200);for(let i=0;i<n;i++){const v=.5+(i*37%50)/50,x=(((i*193.7+m*(snow?-26:34)*v+Math.sin(m+i)*9)%W)+W)%W,y=((i*127.3+m*(snow?52:-38)*v)%H+H)%H;c.globalAlpha=snow?.8:.35+.45*Math.abs(Math.sin(m*2+i));c.fillStyle=snow?'#ffffff':i%3?'#ff9a4c':'#ffe08a';c.beginPath();c.arc(x,y,(snow?1.9:1.6)*v+.5,0,7);c.fill()}}c.restore()}
// A story scene: your ship sailing past, with the enemy as shapes on the horizon. k runs from 0 as she sails in.
function drawScene(c,W,H,q,S,t,k){const P=SKIES[q.sky],hz=H*.56,h=HULLS[S.hull],y=H*.78;lightFrom(q.sky);backdrop(c,W,H,P,t,hz,!!q.port);
 (q.foes||[]).forEach((f,i,all)=>{const g=HULLS[f.hull],lead=i===all.length-1,s=Math.min(W*(lead?.24:.15)/g.L,H*(lead?.26:.18)/(g.L*.33+70)),x=W*(lead?.8:[.62,.95,.5][i]),z=hz+H*(lead?.05:.03);c.save();c.translate(x-(still?0:Math.min(t,30)*1.5),z);c.scale(-s,s);drawShip(c,{...f,paint:{...f.paint,hull:'#22363b',trim:'#1a2a2f',tower:'#22363b',guns:'#1a2a2f'}},{t});c.restore();sea(c,W,H,z+2,1.500,t+i,.6,mix(P[4],P[5],.25))});
 sea(c,W,H,H*.68,2,t+3,.7,mix(P[4],P[5],.45));const s=Math.min(W*.6/h.L,H*.5/(h.L*.33+70)),e=still?1:1-(1-Math.min(1,k/2.6))**3,x=W*(q.port?.5:.36)-(1-e)*W*.55;
 c.save();c.translate(x,y+(still?0:Math.sin(t*1.1)*2));c.rotate(still?0:Math.sin(t*.8)*.008);c.scale(s,s);drawShip(c,{hull:S.hull,paint:S.paint,mounts:S.mounts.map(u=>u&&arm(S,u))},{t,hp:q.port?1:S.hp/maxHp(S)});c.restore();
 sea(c,W,H,y+3*s,3,t,1.2,mix(P[4],P[5],.8));waterShade(c,{x,y:y+2*s,s,f:1,H:h},t);sea(c,W,H,y+(H-y)*.5,4,t+8,1.7,P[5]);weather(c,W,H,q.fx,t)}
let portAt=null;
function drawPort(c,W,H,S,t){lightFrom(isDark()?'night':'day');const P=SKIES[isDark()?'night':'day'],hz=H*.56,h=HULLS[S.hull],s=Math.min(W*.86/h.L,W*.62/(h.L*.35+190),H*.62/(h.L*.33+70)),x=W*.5,y=H*.74;backdrop(c,W,H,P,t,hz,true);sea(c,W,H,H*.66,2,t+3,.7,mix(P[4],P[5],.4));
 c.save();c.translate(x,y+(still?0:Math.sin(t*1.1)*2));c.rotate(still?0:Math.sin(t*.8)*.006);c.scale(s,s);drawShip(c,{hull:S.hull,paint:S.paint,mounts:S.mounts.map(u=>u&&arm(S,u))},{t,hp:S.hp/maxHp(S)});c.restore();
 sea(c,W,H,y+3*s,3,t,1.2,mix(P[4],P[5],.8));waterShade(c,{x,y:y+2*s,s,f:1,H:h},t);sea(c,W,H,y+(H-y)*.5,4,t+8,1.7,P[5]);portAt={x,y,s,h}}
function thumb(cv,sh){lightFrom(isDark()?'night':'day');const d=Math.min(2,devicePixelRatio||1),W=cv.clientWidth,H=cv.clientHeight;if(!W)return;cv.width=W*d;cv.height=H*d;const c=cv.getContext('2d');c.scale(d,d);const P=SKIES[isDark()?'night':'day'];const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,P[0]);g.addColorStop(1,P[1]);c.fillStyle=g;c.fillRect(0,0,W,H);(sh.more||[]).forEach((m,i)=>{const h=HULLS[m.hull],s=W*.3/h.L;c.save();c.translate(W*[.17,.83,.5][i],H*.74);c.scale(-s,s);drawShip(c,m,{t:1});c.restore()});if(sh.more)sea(c,W,H,H*.76,1.5,5,.7,P[4]);const h=HULLS[sh.hull],s=Math.min(W*.88/h.L,H*.7/(h.L*.33+45))*(sh.more?.85:1);c.save();c.translate(W/2,H*.84);c.scale(s*(sh.flip?-1:1),s);drawShip(c,sh,{t:1});c.restore();sea(c,W,H,H*.86,1.5,2,.7,P[5])}
function portrait(m){const r=rng(m.s||1),skin=['#f0c7a2','#d99e73','#b57548','#87522f','#5e3820'][r()*5|0],hair=['#1f1a18','#5b3620','#a5522a','#d8b26a','#b9bdbd'][r()*5|0],bg=['#2b8f97','#cf3a1f','#0c6068','#d98f3a','#7b4f6d'][r()*5|0],cap=m.role==='captain',st=r()*4|0,beard=r()<.35;
 return`<svg viewBox="0 0 84 100" aria-hidden="true"><rect width="84" height="100" fill="${bg}"/><circle cx="60" cy="26" r="30" fill="#fff" opacity=".13"/><path d="M8 100C10 76 26 72 42 72s32 4 34 28z" fill="${cap?'#17363c':'#f3f1e7'}"/><path d="M30 73l12 15 12-15z" fill="${cap?'#f3f1e7':'#0c6068'}"/><path d="M34 60h16v16q-8 8-16 0z" fill="${skin}"/><path d="M34 66q8 7 16 0v5q-8 7-16 0z" fill="#0003"/>
${st===1?`<path d="M20 34h44v34q-6 5-11 1V40H31v29q-6 3-11-1z" fill="${hair}"/>`:''}<path d="M24 34h36v16q-2 18-18 18T24 50z" fill="${skin}"/><path d="M50 34h10v16q-2 16-14 18 8-14 4-34z" fill="#0002"/>${beard?`<path d="M24 48q4 5 10 5h16q6 0 10-5v5q-2 18-18 18T24 53z" fill="${hair}"/>`:st===2?`<path d="M31 55q11-6 22 0-11 4-22 0z" fill="${hair}"/>`:''}
<path d="M23 32h38v10q-3-5-9-5H32q-6 0-9 5z" fill="${hair}"/><circle cx="34" cy="47" r="2.4" fill="#1a1a1a"/><circle cx="50" cy="47" r="2.4" fill="#1a1a1a"/><path d="M36 ${beard?60:59}q6 4 12 0" stroke="#5a2418" stroke-width="2.2" fill="none" stroke-linecap="round"/>
${cap?`<path d="M17 24q25-20 50 0l-4 9H21z" fill="#fff"/><path d="M21 31h42v5H21z" fill="#17363c"/><path d="M22 36q20 9 40 0l-3 6q-17 5-34 0z" fill="#111"/><circle cx="42" cy="27" r="4" fill="#ffd257"/>`:m.role==='spotter'?`<path d="M22 33q0-18 20-18t20 18z" fill="#17363c"/><path d="M24 39h15v13H24zM45 39h15v13H45zM38 43h8v4h-8z" fill="#22383c"/><circle cx="31.500" cy="45.500" r="4.300" fill="#9fe6df"/><circle cx="52.500" cy="45.500" r="4.300" fill="#9fe6df"/>`:m.role==='gunner'?`<path d="M19 36q0-24 23-24t23 24z" fill="#5f7a72"/><path d="M17 34h50v4H17z" fill="#43594f"/>`:m.role==='engineer'?`<path d="M22 33q0-17 20-17t20 17z" fill="#d98f3a"/><path d="M26 28h32v7H26z" fill="#22383c"/><circle cx="35" cy="31" r="5" fill="#ffd257"/><circle cx="49" cy="31" r="5" fill="#ffd257"/>`:m.role==='bosun'?`<path d="M22 34q-1-19 20-19t20 19z" fill="#cf3a1f"/><path d="M21 30h42v6H21z" fill="#a32a14"/>`:`<path d="M24 21h36v9H24z" fill="#fff"/><path d="M22 29h40v5H22z" fill="#17363c"/>`}</svg>`}
