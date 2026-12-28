// The two submarine battles, seen from the side. Hunt: you are on the surface, looking for them. Prowl: you are the submarine.
// Each battle is an object with make, step, draw, tap, act (buttons), hud and sync. q (0 to 1) is how hard this level is.
const Hunt=(()=>{const R=Math.random;let g,SEA=150;
const make=(w,h,S,top=95)=>{const r=S.deep.rank.hunt,q=rise(r),v=captView(S),H=HULLS[v.hull];SEA=seaLine(top,H,.46,v.paint);const so=gear(S,'sonar'),ra=gear(S,'racks'),n=3+(r>=5)+(r>=12);return g={w,h,t:0,q,view:{hull:v.hull,paint:v.paint,mounts:v.mounts.map(u=>u&&arm(v,u))},half:H.L*.23+6,x:w*.5,v:0,dir:0,hp:100,ping:0,rings:[],quiet:0,chMax:4+Math.floor(ra/3),ch:4,chT:0,drops:[],torps:[],fx:[],over:null,shake:0,
 speed:(168-v.hull*13)*(1+crewB(S,'engineer')/100),hurt:13*(1+.35*q)/(1+v.hull*.15+crewB(S,'bosun')/100),pingCd:4.5*(1-.04*so)/(1+crewB(S,'captain')/200),show:3.6*(1+.08*so)*(1+crewB(S,'spotter')/50),load:2.1*(1-.04*ra),blast:58*(1+.04*ra),fire:1.4/(1+.25*q),
 subs:Array.from({length:n},(_,i)=>({x:w*(.12+.76*i/(n-1)),y:SEA+(h-SEA)*[.4,.62,.85,.5,.74][i],d:i%2?-1:1,sp:(16+i%3*5)*(1+.4*q),hp:i===2?2:1,big:i===2,ghost:null,fire:7+i*4,noise:0,sink:0}))}};
const live=()=>g.subs.filter(s=>s.hp>0);
const act={left:on=>g.dir=on?-1:g.dir<0?0:g.dir,right:on=>g.dir=on?1:g.dir>0?0:g.dir,
 ping(){if(g.ping>0||g.over)return;g.ping=g.pingCd;g.rings.push({x:g.x,y:SEA+6,r:0,hit:new Set});boom('ping');for(const s of live())s.fire=Math.min(s.fire,1.6+R()*3.5)}, // they hear it too
 quick(){act.drop(g.x,SEA+(g.h-SEA)*.6)},
 drop(x,y){if(g.over||g.ch<1||y<SEA+20)return;g.ch--;x=clamp(x,g.x-230,g.x+230);g.drops.push({x0:g.x,x,y:SEA-34,to:Math.min(y,g.h-14),u:0});boom('whoosh',1)}};
function step(dt){if(g.over)g.end=(g.end||0)+dt;g.t+=dt;g.ping=Math.max(0,g.ping-dt);g.shake*=Math.exp(-dt*6);if(g.ch<g.chMax&&(g.chT+=dt)>g.load){g.ch++;g.chT=0}
 g.v+=(g.dir*g.speed-g.v)*Math.min(1,dt*2.2);if(g.over==='lost')g.v*=.95;g.x=clamp(g.x+g.v*dt,75,g.w-75);g.quiet=Math.abs(g.v)<12?g.quiet+dt:0;
 for(const s of g.subs){if(s.hp<=0){s.sink+=dt;continue}s.x+=s.d*s.sp*dt;if(s.x<60)s.d=1;if(s.x>g.w-60)s.d=-1;if(s.ghost&&(s.ghost.a-=dt/g.show)<=0)s.ghost=null;
  if(g.quiet>1&&(s.noise-=dt)<=0){s.noise=1.5+R();g.fx.push({k:'hear',x:s.x+(R()-.5)*90,y:s.y+(R()-.5)*60,t:0,d:1.4})}
  if(!g.over&&(s.fire-=dt)<=0){s.fire=(s.big?6.5+R()*3:9+R()*5)*g.fire;const a=Math.atan2(SEA-s.y,g.x+g.v*.9-s.x);g.torps.push({x:s.x+Math.cos(a)*46,y:s.y+Math.sin(a)*20,a,t:0});g.fx.push({k:'hear',x:s.x,y:s.y,t:0,d:1.6});boom('whoosh',1)}}
 for(const r of g.rings){r.r+=430*dt;for(const s of live())if(!r.hit.has(s)&&Math.hypot(s.x-r.x,s.y-r.y)<r.r){r.hit.add(s);s.ghost={x:s.x,y:s.y,d:s.d,a:1};boom('blip')}}g.rings=g.rings.filter(r=>r.r<g.w*1.3);
 for(const d of g.drops){if(d.u<1){d.u+=dt/.55;d.y=SEA-34-Math.sin(Math.min(1,d.u)*Math.PI)*46+Math.min(1,d.u)*34;continue}d.y+=165*dt;if(d.y>=d.to){d.done=1;g.fx.push({k:'boom',x:d.x,y:d.y,t:0,d:.7,r:g.blast});g.shake=4;boom('hit',2);
  for(const s of live()){const q=Math.hypot((s.x-d.x)*.72,s.y-d.y);if(q<g.blast){s.hp-=1;s.ghost={x:s.x,y:s.y,d:s.d,a:1};g.fx.push({k:'say',s:s.hp>0?'Direct hit':'Sunk',x:s.x,y:s.y-30,t:0,d:1.6});if(s.hp>0){s.sp*=1.5;s.d*=-1}}else if(q<g.blast+52){s.ghost={x:s.x,y:s.y,d:s.d,a:.7};g.fx.push({k:'say',s:'Close!',x:d.x,y:d.y-30,t:0,d:1})}}
  for(const o of g.torps)if(Math.hypot(o.x-d.x,o.y-d.y)<70)o.done=1}}g.drops=g.drops.filter(d=>!d.done);
 for(const o of g.torps){o.t+=dt;const want=Math.atan2(SEA+4-o.y,g.x-o.x);o.a+=clamp(Math.atan2(Math.sin(want-o.a),Math.cos(want-o.a)),-.22*dt,.22*dt);o.x+=Math.cos(o.a)*112*dt;o.y+=Math.sin(o.a)*112*dt;
  if(o.y<=SEA+8){o.done=1;const hit=Math.abs(o.x-g.x)<g.half;g.fx.push({k:hit?'boom':'splash',x:o.x,y:SEA,t:0,d:.7});if(hit&&!g.over){g.hp-=g.hurt;g.shake=10;boom('hit',3)}}if(o.x<-40||o.x>g.w+40)o.done=1}g.torps=g.torps.filter(o=>!o.done);
 for(const f of g.fx)f.t+=dt;g.fx=g.fx.filter(f=>f.t<f.d);if(!g.over){if(!live().length)g.over='won';else if(g.hp<=0)g.over='lost'}}
const foe=(c,x,y,d,big,a,f='#9ff5e4')=>{c.save();c.translate(x,y);c.scale(d*(big?1.35:1),big?1.35:1);c.globalAlpha=clamp(a,0,1);c.fillStyle=f;c.beginPath();c.moveTo(-46,0);c.quadraticCurveTo(-40,-11,-10,-11);c.lineTo(26,-11);c.quadraticCurveTo(46,-10,46,0);c.quadraticCurveTo(46,10,26,11);c.lineTo(-10,11);c.quadraticCurveTo(-40,10,-46,0);c.fill();c.fillRect(-4,-22,18,12);c.fillRect(6,-30,2.5,9);c.fillRect(-52,-9,7,18);c.fillStyle='#04191d';for(const q of[-14,2,18]){c.beginPath();c.arc(q,-1,2.6,0,7);c.fill()}c.restore()};
function draw(c,t){const{w,h}=g;if(!still)c.translate(Math.sin(t*60)*g.shake,Math.cos(t*50)*g.shake);deepSea(c,w,h,SEA,t,'dusk');
 for(const r of g.rings){c.lineWidth=3;for(let i=0;i<3;i++){c.strokeStyle=`rgba(159,245,228,${Math.max(0,(.75-i*.25)*(1-r.r/(w*1.3)))})`;c.beginPath();c.arc(r.x,r.y,Math.max(0,r.r-i*16),0,Math.PI);c.stroke()}}
 for(const s of g.subs){if(s.hp<=0){if(s.sink<4){c.save();c.translate(s.x,s.y+s.sink*30);c.rotate(s.sink*.12*s.d);foe(c,0,0,s.d,s.big,1-s.sink/4,'#ff9a7c');c.restore()}continue}if(s.ghost){const G=s.ghost;foe(c,G.x,G.y,G.d,s.big,G.a);c.globalAlpha=clamp(G.a*.8,0,1);c.fillStyle='#9ff5e4';for(let i=0;i<3;i++){const x=G.x+G.d*(74+i*13)*(s.big?1.2:1);c.beginPath();c.moveTo(x,G.y-5);c.lineTo(x+G.d*7,G.y);c.lineTo(x,G.y+5);c.fill()}c.globalAlpha=1}if(g.over==='lost')foe(c,s.x,s.y,s.d,s.big,.35)}
 for(const o of g.torps)torpedo(c,o,t,'#ff6b4a');
 for(const d of g.drops){const x=d.u<1?d.x0+(d.x-d.x0)*Math.min(1,d.u):d.x;c.fillStyle='#ffd257';c.beginPath();c.roundRect(x-6,d.y-7,12,14,3);c.fill();if(d.u>=1){c.strokeStyle='#ffd25777';c.lineWidth=2;c.setLineDash([4,6]);c.beginPath();c.moveTo(x,d.y+10);c.lineTo(x,d.to);c.stroke();c.setLineDash([]);c.beginPath();c.arc(x,d.to,9,0,7);c.stroke()}}
 c.save();c.translate(g.x,SEA+4+(still?0:Math.sin(t*1.4)*2));c.rotate(g.v*.0002+(g.over==='lost'?.25*Math.min(1,g.end||0):0));c.scale(.46*(g.face=g.v<-14?-1:g.v>14?1:g.face||1),.46);drawShip(c,g.view,{t,hp:g.hp/100});c.restore();sea(c,w,SEA+22,SEA+6,2.4,t,1,'#2b8f97aa');deepFx(c,g.fx)}
return{make,step,act,draw,get g(){return g},live,get SEA(){return SEA},
 hud:()=>[[g.view.paint.name||HULLS[g.view.hull].name,g.hp/100,''],[`${live().length} ${live().length===1?'submarine':'submarines'} left`,null,g.quiet>1?'Listening for engines':'Too noisy to listen']],
 rules:['<b>Ping</b> to light them up for a moment. They hear it, and shoot back.','<b>Tap the water</b> to throw a depth charge to that spot. Aim ahead of them, because it takes time to sink.','<b>Move</b> to dodge torpedoes. <b>Hold still</b> to hear their engines, shown as yellow rings.'],
 won:'The sea is quiet. Every submarine is on the bottom.',lost:'One torpedo too many. A tug brought you home, and the navy paid for the repairs.',
 ctl:()=>`<div class="pads three"><button data-hold="left">◀ Left</button><button class="go" data-act="xdo" data-arg="ping" id="xping"><i></i>Ping<small>They hear it too</small></button><button data-hold="right">Right ▶</button></div><p class="dim" id="xtip"></p>`,
 sync(){const b=$('xping');b.disabled=g.ping>0;b.firstChild.style.transform=`scaleX(${1-g.ping/g.pingCd})`;put($('xtip'),`Depth charges ready: ${g.ch} of ${g.chMax}. Tap the water to drop one. Keys: arrows to move, space to ping, D to drop straight down.`)},
 tap:(x,y)=>act.drop(x,y),keys:{ArrowLeft:'left',ArrowRight:'right',' ':'ping',d:'quick'}}})();

const Prowl=(()=>{const R=Math.random;let g,SEA=150;
const make=(w,h,S,top=95)=>{SEA=seaLine(top,HULLS[1],.3,RAIDER);const r=S.deep.rank.prowl,q=rise(r),tu=gear(S,'tubes'),n=6,esc=1+(r>=3)+(r>=8);
 return g={w,h,t:0,q,paint:{...deepPaint(S,S.deep.boat),num:S.paint.num},x:w*.5,y:SEA+(h-SEA)*.62,vx:0,vy:0,keys:{},face:1,hp:100,max:2+Math.floor(tu/4),tubes:2,tubeT:0,load:4.6*(1-.04*tu),heard:0,mark:null,markT:0,left:110,need:5,sunk:0,hurt:15*(1+q)*(1-.04*gear(S,'shell')),hush:1-.05*gear(S,'quiet'),fish:[],drops:[],rings:[],fx:[],over:null,shake:0,
 ships:[...Array.from({length:n},(_,i)=>({cargo:1,k:i,x:w*(.1+.8*i/(n-1)),d:i%2?-1:1,sp:(27+i%3*9)*(1+.7*q),half:44,sink:0})),...Array.from({length:esc},(_,i)=>({x:w*(esc>1?.15+.7*i/(esc-1):.85),d:-1,sp:58*(1+.4*q),half:42,cd:4,sink:0}))]}};
const live=()=>g.ships.filter(s=>!s.dead),hold=k=>on=>{g.keys[k]=!!on};
const act={left:hold('left'),right:hold('right'),up:hold('up'),down:hold('down'),quick(){act.fire(g.x+g.face,SEA)},
 fire(x,y){if(g.over||g.tubes<1)return;g.tubes--;const oy=g.y-20;y=Math.min(y,oy-26);const a=Math.atan2(y-oy,x-g.x);g.fish.push({x:g.x+Math.cos(a)*30,y:oy+Math.sin(a)*10,a});g.heard=Math.min(1,g.heard+.36*g.hush*(1-.4*depth()));boom('whoosh',1)}};
const depth=()=>clamp((g.y-SEA)/(g.h-SEA),0,1);
function step(dt){if(g.over)g.end=(g.end||0)+dt;else g.left=Math.max(0,g.left-dt);g.t+=dt;g.shake*=Math.exp(-dt*6);if(g.tubes<g.max&&(g.tubeT+=dt)>g.load){g.tubes++;g.tubeT=0}
 const K=g.over?{}:g.keys,wx=(K.right?1:0)-(K.left?1:0),wy=(K.down?1:0)-(K.up?1:0);g.vx+=(wx*125-g.vx)*Math.min(1,dt*1.9);g.vy+=(wy*85-g.vy)*Math.min(1,dt*1.9);if(g.over==='lost')g.vy=26;
 g.x=clamp(g.x+g.vx*dt,55,g.w-55);g.y=clamp(g.y+g.vy*dt,SEA+62,g.h-30);if(Math.abs(g.vx)>14)g.face=Math.sign(g.vx);
 const sp=Math.min(1,Math.hypot(g.vx,g.vy)/125);g.heard=clamp(g.heard+(sp*.23*g.hush*(1-.65*depth())-.085)*dt,0,1);
 if(g.heard>.4&&!g.over){if((g.markT-=dt)<=0){g.markT=1.6;const e=110*(1.15-g.heard);g.mark={x:g.x+(R()-.5)*e,y:g.y+(R()-.5)*e*.8,t:0};g.fx.push({k:'hear',x:g.mark.x,y:g.mark.y,t:0,d:1.4});const s=live().find(s=>!s.cargo);if(s&&g.heard>.7){g.rings.push({x:s.x,y:SEA+6,r:0});boom('ping')}}}else if(g.heard<.25)g.mark=null;
 for(const s of g.ships){if(s.dead){s.sink=Math.min(1,s.sink+dt*.35);continue}let v=s.sp;if(!s.cargo){s.cd-=dt;if(g.mark&&!g.over){const dx=g.mark.x-s.x;if(Math.abs(dx)>16)s.d=Math.sign(dx);else v=0;v*=1.35;if(Math.abs(dx)<60&&s.cd<=0){s.cd=5.5/(1+.6*g.q);boom('whoosh',1);for(const o of[-62,0,62])g.drops.push({x:s.x+o+(R()-.5)*26,y:SEA+4,to:clamp(g.mark.y+(R()-.5)*50,SEA+60,g.h-14)})}}}
  s.x+=s.d*v*dt;if(s.x<50)s.d=1;if(s.x>g.w-50)s.d=-1}
 for(const d of g.drops){d.y+=128*dt;if(d.y>=d.to){d.done=1;g.fx.push({k:'boom',x:d.x,y:d.y,t:0,d:.7});g.shake=3;boom('hit',2);const e=Math.hypot((g.x-d.x)*.72,g.y-d.y);if(e<62&&!g.over){g.hp-=g.hurt*(e<34?1:.6);g.shake=10;g.fx.push({k:'say',s:'Hit!',x:g.x,y:g.y-40,t:0,d:1})}}}g.drops=g.drops.filter(d=>!d.done);
 for(const o of g.fish){o.x+=Math.cos(o.a)*165*dt;o.y+=Math.sin(o.a)*165*dt;if(o.y<=SEA+8){o.done=1;const s=live().find(s=>Math.abs(o.x-s.x)<s.half);g.fx.push({k:s?'boom':'splash',x:o.x,y:SEA,t:0,d:.8});if(s){s.dead=1;g.shake=6;boom('hit',3);if(s.cargo)g.sunk++;g.fx.push({k:'say',s:s.cargo?'Supply ship sunk':'Escort sunk',x:s.x,y:SEA-46,t:0,d:1.8})}}if(o.x<-30||o.x>g.w+30)o.done=1}g.fish=g.fish.filter(o=>!o.done);
 for(const r of g.rings)r.r+=430*dt;g.rings=g.rings.filter(r=>r.r<g.w*1.2);for(const f of g.fx)f.t+=dt;g.fx=g.fx.filter(f=>f.t<f.d);if(!g.over){if(g.sunk>=g.need)g.over='won';else if(g.hp<=0)g.over='lost';else if(g.left<=0){g.over='lost';g.late=1}}}
function draw(c,t){const{w,h}=g;if(!still)c.translate(Math.sin(t*60)*g.shake,Math.cos(t*50)*g.shake);deepSea(c,w,h,SEA,t,'night');
 for(const r of g.rings){c.strokeStyle=`rgba(255,140,110,${Math.max(0,.7*(1-r.r/(w*1.2)))})`;c.lineWidth=3;c.beginPath();c.arc(r.x,r.y,r.r,0,Math.PI);c.stroke()}
 for(const s of g.ships){if(s.sink>=1)continue;const y=SEA+4+(still?0:Math.sin(t*1.3+s.x*.02)*2)+s.sink*150;c.globalAlpha=1-s.sink*.9;if(s.cargo)drawCargo(c,s.x,y,.46,s.d,s.k,t,{tilt:s.sink*.5});else{c.save();c.translate(s.x,y);c.scale(.3*s.d,.3);c.rotate(s.sink*.5);drawShip(c,{hull:1,paint:RAIDER,mounts:[{id:'twin',l:1},{id:'deck',l:1},{id:'deck',l:1}]},{t,hp:1,dead:s.dead});c.restore()}c.globalAlpha=1}
 sea(c,w,SEA+22,SEA+6,2.4,t,1,'#1f7480aa');
 if(g.mark){c.strokeStyle='#ff8c6e';c.lineWidth=2.5;c.setLineDash([5,6]);c.beginPath();c.arc(g.mark.x,g.mark.y,34,0,7);c.stroke();c.setLineDash([])}
 for(const o of g.fish)torpedo(c,o,t,'#9ff5e4');for(const d of g.drops){c.fillStyle='#ffd257';c.beginPath();c.roundRect(d.x-6,d.y-7,12,14,3);c.fill()}
 c.globalAlpha=.16;c.fillStyle='#9ff5e4';c.beginPath();c.ellipse(g.x,g.y,86,44,0,0,7);c.fill();c.globalAlpha=1;drawBoat(c,g.x,g.y,.92,g.face,g.paint,t,{tilt:clamp(g.vy*.0016,-.14,.14)+(g.over==='lost'&&!g.late?.3:0)});deepFx(c,g.fx)}
return{make,step,act,draw,get g(){return g},live,get SEA(){return SEA},
 hud:()=>[[g.paint.name||'Your submarine',g.hp/100,g.heard>.7?'They found you!':g.heard>.4?'They hear something':'Silent'],[`Sunk ${g.sunk} of ${g.need} ships`,null,`${Math.ceil(g.left)} seconds left`]],
 rules:['<b>Tap a ship</b> to fire a torpedo. Aim ahead of it, because torpedoes take time to arrive.','<b>Moving and firing make noise.</b> If the escorts hear you, they drop depth charges where they last heard you.','<b>Dive deep and hold still</b> to go quiet. Rise to make a quicker shot.','Sink five supply ships before time runs out. Escorts count for nothing, but sinking one buys you peace.'],
 won:'Five supply ships gone, and they never saw you.',get lost(){return g.late?'The convoy got away. Your boat is home safe.':'The escorts found you. You limped home, and the navy paid for the repairs.'},
 ctl:()=>`<div class="noise"><b>Noise</b><div class="bar"><i id="xnoise"></i></div></div><div class="pads"><button data-hold="left">◀ Left</button><button data-hold="up">▲ Rise</button><button data-hold="down">▼ Dive</button><button data-hold="right">Right ▶</button></div><p class="dim" id="xtip"></p>`,
 sync(){const n=$('xnoise');n.style.width=g.heard*100+'%';n.style.background=g.heard>.7?'#cf3a1f':g.heard>.4?'#e58b2b':'';put($('xtip'),`Torpedoes ready: ${g.tubes} of ${g.max}. Tap a ship to fire. Keys: arrows to steer, space to fire straight up.`)},
 tap:(x,y)=>act.fire(x,y),keys:{ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down',' ':'quick'}}})();
