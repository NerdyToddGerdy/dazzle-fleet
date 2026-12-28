// Under the sea and in the air: what submarine and carrier battles share. Upgrades, squadrons, and the art for planes, submarines and carriers.
const DEEP={
 hunt:{name:'Submarine hunt',hull:1,about:'Raider submarines are hiding below. Find them with sonar and drop depth charges.',tag:'Hunter'},
 prowl:{name:'Silent hunter',hull:1,about:'You are the submarine. Sink their supply ships and slip away unheard.',tag:'Submariner'},
 strike:{name:'Carrier strike',hull:2,about:'Send your squadrons against a carrier group far over the horizon.',tag:'Air boss'}};
// Upgrades, ten levels each. [name, what l levels do]
const GEAR={
 sonar:['Sonar set',l=>`Pings recharge ${l*4}% faster and show submarines ${l*8}% longer`],
 racks:['Depth charge racks',l=>`Reload ${l*4}% faster, ${l*4}% wider blast, ${4+Math.floor(l/3)} charges`],
 shell:['Pressure hull',l=>`${l*4}% less damage from depth charges`],
 quiet:['Quiet motors',l=>`${l*5}% less noise`],
 tubes:['Torpedo tubes',l=>`Reload ${l*4}% faster, ${2+Math.floor(l/4)} torpedoes`],
 deck:['Flight deck',l=>`Planes are rearmed and replaced ${l*4}% faster`],
 belt:['Armoured deck',l=>`${l*4}% less damage from raids`],
 fighter:['Pilot training',l=>`${l*5}% stronger attacks, ${l*4}% fewer losses`],dive:['Pilot training',l=>`${l*5}% stronger attacks, ${l*4}% fewer losses`],torp:['Pilot training',l=>`${l*5}% stronger attacks, ${l*4}% fewer losses`]};
const GMAX=10,gearCost=l=>Math.round(450*1.55**l/10)*10,gear=(S,k)=>S.deep.gear[k];
const WINGS={fighter:'Fighters',dive:'Dive bombers',torp:'Torpedo planes'};
// Plane models. v speed, loss how easily shot down, hit damage. The silly ones only change the look.
const FRAMES={classic:['Monoplane','A good all-rounder.',0,{v:1,loss:1,hit:1}],bi:['Biplane','Slow, but very hard to shoot down.',0,{v:.85,loss:.72,hit:1}],racer:['Racer','Fast, but fragile.',600,{v:1.25,loss:1.2,hit:1}],twin:['Twin-engine','A little slow, with a bigger punch.',1200,{v:.9,loss:1,hit:1.18}],
 duck:['Rubber duck','Flies like a monoplane. Somehow.',1500,{v:1,loss:1,hit:1}],shark:['Flying shark','Flies like a monoplane, with teeth.',2500,{v:1,loss:1,hit:1}]};
const MARKS={plain:'Plain',bands:'Two bands',tips:'Nose and tail',stripe:'Long stripe',checks:'Checkers',teeth:'Shark teeth',stars:'Stars'};
const WING0={fighter:{name:'Wasps',frame:'classic',body:'#e9c03f',trim:'#17363c',mark:'bands',emb:'star'},dive:{name:'Hailstorm',frame:'classic',body:'#2b8f97',trim:'#f3f1e7',mark:'tips',emb:'bolt'},torp:{name:'Sea Dogs',frame:'classic',body:'#e58b2b',trim:'#17363c',mark:'stripe',emb:'anchor'}};
const RED={frame:'classic',body:'#a33a22',trim:'#2c2220',mark:'plain',emb:'skull'};
function fitDeep(S){const d=S.deep||{};S.deep={rank:{hunt:1,prowl:1,strike:1,...d.rank},gear:{...Object.fromEntries(Object.keys(GEAR).map(k=>[k,0])),...d.gear},boat:{name:'Quiet Nellie',look:'',...d.boat},flat:{name:'Windward',look:'',escort:[S.hull],...d.flat},
 wings:Object.fromEntries(Object.keys(WINGS).map(k=>[k,{...WING0[k],...d.wings?.[k]}]))};S.deep.flat.escort=S.deep.flat.escort.filter(h=>h<=S.hull).slice(0,2);return S}
const deepOpen=(S,k)=>S.hull>=DEEP[k].hull;
const deepPaint=(S,o)=>({...S.paint,...(o.look!==''&&S.designs[+o.look]||{}),name:o.name});
// These battles have their own levels. rise() climbs quickly at first and never quite reaches 1, so no level is impossible.
const rise=r=>(r-1)/(r+9);
const deepCon=(S,k)=>{const r=S.deep.rank[k];return{deep:k,kind:DEEP[k].name,rank:r,stage:S.stage,pay:payFor(S.stage,Math.min(1.5,.7+.08*(r-1))),foe:{name:''}}};
const wingStats=(S,k)=>{const w=S.deep.wings[k],f=(FRAMES[w.frame]||FRAMES.classic)[3],l=gear(S,k);return{v:f.v,loss:f.loss*(1-.04*l),hit:f.hit*(1+.05*l)}};
const escorts=S=>S.deep.flat.escort.map(h=>h===S.hull?{hull:h,paint:S.paint,mounts:S.mounts.map(u=>u&&arm(S,u))}:{hull:h,paint:matePaint(S,S.navy.ships[h],h),mounts:S.navy.ships[h].arms.map(id=>({id,l:4}))});
const escortFlak=e=>.07+e.hull*.04+(e.mounts.some(m=>m&&m.id==='flak')?.14:0);

// ---- art
// A plane, side on, nose to the right, about 60 long. w is a squadron's look.
function drawPlane(c,x,y,s,d,w,t=0){const B=w.body,T=w.trim,f=w.frame,dk='#17262a';c.save();c.translate(x,y);c.scale(s*d,s);c.lineJoin=c.lineCap='round';
 const prop=(px,py,r)=>{c.fillStyle='#ffffff8c';c.beginPath();c.ellipse(px,py,1.6,r*(still?1:.75+.25*Math.abs(Math.sin(t*40+px))),0,0,7);c.fill();c.fillStyle=dk;c.beginPath();c.arc(px-1,py,2,0,7);c.fill()};
 const body=()=>{c.beginPath();if(f==='shark'){c.moveTo(31,1);c.quadraticCurveTo(16,-13,-8,-8);c.quadraticCurveTo(-20,-5,-27,0);c.quadraticCurveTo(-14,11,6,10);c.quadraticCurveTo(24,9,31,1)}
  else if(f==='duck'){c.moveTo(-28,-9);c.quadraticCurveTo(-18,-3,-4,-5);c.quadraticCurveTo(2,-7,3,-10);c.arc(12,-12,10.5,Math.PI,Math.PI*2.3);c.quadraticCurveTo(22,12,0,12);c.quadraticCurveTo(-26,12,-28,-9)}
  else if(f==='racer'){c.moveTo(33,0);c.quadraticCurveTo(12,-7.5,-10,-6);c.lineTo(-30,-3);c.lineTo(-30,1);c.quadraticCurveTo(0,8,33,0)}
  else if(f==='twin'){c.moveTo(30,0);c.quadraticCurveTo(28,-8,12,-8);c.lineTo(-30,-4);c.lineTo(-31,0);c.quadraticCurveTo(0,10,16,8);c.quadraticCurveTo(29,7,30,0)}
  else{c.moveTo(26,-1);c.quadraticCurveTo(25,-8,10,-8);c.lineTo(-28,-4);c.lineTo(-29,0);c.quadraticCurveTo(-6,9,12,8);c.quadraticCurveTo(25,7,26,-1)}c.closePath()};
 // tail
 c.fillStyle=w.mark==='tips'?T:B;c.beginPath();if(f==='shark'){c.moveTo(-23,0);c.lineTo(-37,-14);c.lineTo(-31,1);c.lineTo(-36,11);c.closePath();c.moveTo(-6,-7);c.lineTo(-11,-21);c.lineTo(6,-9)}else if(f!=='duck'){c.moveTo(-19,-4);c.lineTo(-31,-18);c.lineTo(-24.5,-18);c.lineTo(-10,-6);c.closePath();c.moveTo(-18,-1);c.lineTo(-33,-3);c.lineTo(-33,0);c.lineTo(-20,2)}c.fill();
 if(f==='bi'){c.fillStyle=T;c.beginPath();c.roundRect(-7,-20,24,4,2);c.fill();c.strokeStyle=dk;c.lineWidth=1.3;c.beginPath();c.moveTo(-3,-17);c.lineTo(-1,4);c.moveTo(12,-17);c.lineTo(10,4);c.stroke()}
 // cockpit
 if(f!=='duck'&&f!=='shark'){c.fillStyle='#17363c';c.beginPath();if(f==='bi'){c.arc(-3,-9,4,0,7)}else c.ellipse(f==='racer'?-6:2,-7.5,f==='racer'?7:9,5,0,0,7);c.fill();c.fillStyle='#bfe6ea';c.beginPath();c.ellipse(f==='racer'?-5:4,-9,3.4,1.8,-.3,0,7);c.fill()}
 body();c.fillStyle=B;c.fill();c.save();body();c.clip();c.fillStyle=c.strokeStyle=T;
 if(w.mark==='bands'){c.fillRect(-22,-20,4,40);c.fillRect(-15,-20,4,40)}if(w.mark==='tips'){c.fillRect(18,-26,20,50);c.fillRect(-40,-20,17,40)}if(w.mark==='stripe')c.fillRect(-40,-1.5,80,3.6);if(w.mark==='checks')for(let i=0;i<6;i++)for(let j=0;j<6;j++)if((i+j)%2)c.fillRect(-30+i*4,-10+j*4,4,4);if(w.mark==='stars')for(const[X,Y]of[[-20,0],[4,5],[16,-2]])emblem(c,'star',X,Y,3.6,T,B);
 if(w.mark==='teeth'||f==='shark'){c.fillStyle='#7d1f16';c.beginPath();c.moveTo(34,1);c.lineTo(12,3);c.lineTo(30,9);c.fill();c.fillStyle='#fff';for(let i=0;i<4;i++){c.beginPath();c.moveTo(27-i*4,.9+i*.5);c.lineTo(23-i*4,1.4+i*.5);c.lineTo(25-i*4,4.8);c.fill()}}
 c.fillStyle=grad(c,0,-12,0,11,[0,'#ffffff73'],[.4,'#ffffff00'],[1,'#04141e73']);c.fillRect(-40,-26,80,52);c.restore();
 // eye, bill
 if(f==='shark'||w.mark==='teeth'){c.fillStyle='#fff';c.beginPath();c.arc(17,-3,2.6,0,7);c.fill();c.fillStyle='#111';c.beginPath();c.arc(18,-3,1.3,0,7);c.fill()}
 if(f==='duck'){c.fillStyle='#e8702a';c.beginPath();c.moveTo(21,-14);c.quadraticCurveTo(32,-13,31,-9);c.quadraticCurveTo(26,-7,21,-8);c.fill();c.fillStyle='#111';c.beginPath();c.arc(15,-15,1.9,0,7);c.fill()}
 // roundel, then the near wing over it
 if(w.emb!=='noemb'&&w.mark!=='checks'){const ex=f==='duck'?-17:-12,ey=f==='duck'?3:0;c.fillStyle='#f3f1e7';c.beginPath();c.arc(ex,ey,5,0,7);c.fill();emblem(c,w.emb,ex,ey,4,T==='#f3f1e7'||T==='#ffffff'?'#17363c':T,'#f3f1e7')}
 c.fillStyle=mix(B,'#04141e',.32);c.beginPath();if(f==='bi')c.roundRect(-9,2,25,5,2.5);else if(f==='racer'){c.moveTo(8,1);c.lineTo(-17,13);c.lineTo(-23,13);c.lineTo(-8,1)}else if(f==='shark'){c.moveTo(6,5);c.quadraticCurveTo(-8,20,-17,18);c.lineTo(-5,4)}else if(f==='duck')c.ellipse(-3,2,10,5.5,-.2,0,7);else{c.moveTo(13,1);c.lineTo(2,13);c.quadraticCurveTo(-4,16,-8,13);c.lineTo(-6,1)}c.fill();
 if(f==='twin'){c.fillStyle=T;c.beginPath();c.roundRect(0,5,17,7,3.5);c.fill();prop(18,8.5,8)}else if(f==='shark')prop(33,1,9);else if(f==='duck')prop(33,-10,8);else prop(f==='racer'?34:27,-1,10);c.restore()}
// A submarine, nose to the right, 100 long
function drawBoat(c,x,y,s,d,p,t,o={}){c.save();c.translate(x,y);c.scale(d*s*.5,s*.5);if(o.tilt)c.rotate(o.tilt);const path=()=>{c.beginPath();c.moveTo(-94,0);c.quadraticCurveTo(-80,-23,-20,-23);c.lineTo(54,-23);c.quadraticCurveTo(98,-20,98,1);c.quadraticCurveTo(96,22,54,23);c.lineTo(-20,23);c.quadraticCurveTo(-80,20,-94,0);c.closePath()};
 c.strokeStyle='#2b4247';c.lineWidth=4;c.beginPath();c.moveTo(16,-40);c.lineTo(16,-68);c.lineTo(26,-68);c.stroke();if(o.flag){c.save();c.translate(-4,-66);flyFlag(c,p,26,16,t);c.restore();c.lineWidth=2.5;c.beginPath();c.moveTo(-4,-40);c.lineTo(-4,-68);c.stroke()}
 c.fillStyle=p.trim;c.beginPath();c.moveTo(-84,-6);c.lineTo(-106,-26);c.lineTo(-96,-26);c.lineTo(-70,-8);c.moveTo(-84,6);c.lineTo(-106,26);c.lineTo(-96,26);c.lineTo(-70,8);c.fill();c.fillStyle='#ffffff66';c.beginPath();c.ellipse(-103,0,2.5,17*(still?1:Math.abs(Math.sin(t*14))*.6+.4),0,0,7);c.fill();
 c.save();c.beginPath();c.moveTo(-18,-18);c.lineTo(-12,-48);c.lineTo(28,-48);c.lineTo(36,-18);c.closePath();c.fillStyle=p.tower||p.hull;c.fill();c.clip();c.fillStyle=grad(c,-18,0,36,0,[0,dark(.45)],[.6,dark(0)],[1,SUN+'70']);c.fillRect(-20,-50,60,34);c.restore();
 if(p.num){c.font='700 17px "Saira Stencil One",Saira,sans-serif';c.textAlign='center';c.save();c.scale(d,1);c.lineWidth=3;c.strokeStyle='#04191d';c.strokeText(p.num,8*d,-27);c.fillStyle=p.numc||'#fff';c.fillText(p.num,8*d,-27);c.restore()}
 path();c.fillStyle=p.hull;c.fill();c.save();path();c.clip();c.translate(0,6);pattern(c,p,190,32);c.translate(0,-6);c.fillStyle=p.boot||'#b23a22';c.fillRect(-100,13,210,12);c.fillStyle=grad(c,0,-23,0,23,[0,SUN+'80'],[.35,SUN+'10'],[1,dark(.6)]);c.fillRect(-100,-24,210,50);c.restore();
 for(const q of[-34,-6,22,50]){c.fillStyle='#04191d';c.beginPath();c.arc(q,-3,6.5,0,7);c.fill();c.fillStyle='#ffe08a';c.beginPath();c.arc(q,-3,4.3,0,7);c.fill()}c.restore()}
// A carrier, side on: long flat deck, island tower, planes parked on top
function drawCarrier(c,x,y,s,f,p,t,o={}){const sk=o.sink||0,hp=o.hp??1;c.save();c.translate(x,y+(still?0:Math.sin(t*1.1+x)*2)+sk*90);c.rotate(f*-sk*.35);c.scale(s*f,s);
 const hull=()=>{c.beginPath();for(const[a,b]of[[-190,-26],[-178,8],[150,8],[196,-26]])c.lineTo(a,b);c.closePath()};hull();c.fillStyle=p.hull;c.fill();c.save();hull();c.clip();pattern(c,p,392,34);c.fillStyle=p.boot||'#b23a22';c.fillRect(-200,1,420,10);c.fillStyle='#f3f1e7';c.fillRect(-200,-1,420,2);c.fillStyle=grad(c,0,-26,0,10,[0,SUN+'50'],[.4,SUN+'00'],[1,dark(.5)]);c.fillRect(-200,-30,420,44);c.fillStyle=grad(c,-190,0,190,0,[0,dark(.45)],[.6,dark(0)],[1,SUN+'60']);c.fillRect(-200,-30,420,44);c.restore();
 poly(c,[[-206,-36],[-200,-26],[204,-26],[214,-36]],'#4b5f63');c.fillStyle=SUN+'c0';c.fillRect(-206,-37,420,2);c.fillStyle='#22383c';for(let i=-170;i<120;i+=30)c.fillRect(i,-22,14,7);
 c.strokeStyle='#2b4247';c.lineWidth=3;c.beginPath();c.moveTo(66,-80);c.lineTo(66,-124);c.stroke();c.save();c.translate(66,-124);flyFlag(c,p,42,26,t);c.restore();
 c.fillStyle=p.tower||p.hull;c.fillRect(38,-66,56,30);c.fillRect(48,-84,34,18);c.fillStyle='#ffe08a';for(let i=0;i<4;i++)c.fillRect(44+i*12,-60,7,5);c.fillStyle=grad(c,38,0,94,0,[0,dark(.5)],[.6,dark(.05)],[1,SUN+'60']);c.fillRect(38,-84,56,48);c.fillStyle=p.band||p.flag;c.fillRect(38,-46,56,4);c.fillStyle='#22383c';c.fillRect(20,-60,13,24);
 if(p.num){c.font='26px "Saira Stencil One",Saira,sans-serif';c.textAlign='center';c.save();c.translate(150,-5);c.scale(f,1);c.lineWidth=4;c.strokeStyle='#04191d';c.strokeText(p.num,0,0);c.fillStyle=p.numc||'#fff';c.fillText(p.num,0,0);c.restore()}
 (o.park||[]).forEach((w,i)=>drawPlane(c,-178+i*31,-44,.52,1,w,0));
 if(hp<.6){for(let i=0;i<3;i++){c.fillStyle='#2a2a2acc';c.beginPath();c.arc(-60-i*16-(t*20)%16,-60-i*22-(t*20)%22,10+i*5,0,7);c.fill()}flame(c,-56,-38,11,t)}c.restore()}
// A supply ship for the convoys, 200 long
function drawCargo(c,x,y,s,d,k,t,o={}){c.save();c.translate(x,y);c.scale(s*d,s);if(o.tilt)c.rotate(o.tilt);const col=['#5b4a44','#6b2a22','#3c3f55','#5b4a34'][k%4];
 [['#c9452a','#d9a441','#7a8c8c'],['#8a5a3a','#c9452a','#b9b49a'],['#d9a441','#7a8c8c','#c9452a'],['#b9b49a','#8a5a3a','#d9a441']][k%4].forEach((q,i)=>{for(let j=0;j<(i+k)%2+1;j++){c.fillStyle=q;c.fillRect(-34+i*36,-34-j*15,33,14);c.fillStyle=dark(.25);for(let z=0;z<4;z++)c.fillRect(-30+i*36+z*8,-34-j*15,2,14)}});
 c.fillStyle='#d8d3c0';c.fillRect(-84,-56,38,36);c.fillStyle='#22383c';for(let i=0;i<3;i++)c.fillRect(-79+i*11,-50,7,6);c.fillStyle=dark(.3);c.fillRect(-84,-56,12,36);c.fillStyle='#22383c';c.fillRect(-74,-76,14,20);c.fillStyle='#c9452a';c.fillRect(-74,-70,14,5);
 poly(c,[[-100,-24],[-92,12],[86,12],[104,-26],[90,-20],[-60,-20]],col);poly(c,[[-94,3],[-92,12],[86,12],[91,3]],'#8d2d1a');c.fillStyle=grad(c,0,-22,0,12,[0,SUN+'50'],[.5,SUN+'00'],[1,dark(.5)]);c.beginPath();c.moveTo(-100,-24);c.lineTo(-92,12);c.lineTo(86,12);c.lineTo(104,-26);c.lineTo(90,-20);c.fill();c.restore()}
const RAIDER={...PAINT0,name:'',num:'',hull:'#5b4a44',trim:'#c9452a',flag:'#16181a',emb:'skull',pat:'stripe'};
// Shared bits of the two underwater views
// Where the surface sits: low enough that the tallest ship and her flag clear the status boxes. top is how far down those reach.
const seaLine=(top,H,s,p)=>Math.max(150,top+14+s*(H.H+Math.max(...H.sup.map(q=>q[2]+q[3]))+40+Math.max(0,(p.fz||1)-1)*21));
function deepSea(c,w,h,SEA,t,sky){const P=SKIES[sky];lightFrom(sky);backdrop(c,w,SEA+30,P,t,SEA-6,false);const q=c.createLinearGradient(0,SEA,0,h);q.addColorStop(0,'#1f7480');q.addColorStop(.22,'#0c4650');q.addColorStop(1,'#03141a');c.fillStyle=q;c.fillRect(-20,SEA,w+40,h);
 c.fillStyle='#dff8f210';for(let i=0;i<5;i++){const x=w*(.1+i*.22)+Math.sin(t*.3+i)*20;c.beginPath();c.moveTo(x,SEA);c.lineTo(x+34,SEA);c.lineTo(x-50,h*.8);c.lineTo(x-130,h*.8);c.fill()}
 c.fillStyle='#020d11';c.beginPath();c.moveTo(-20,h+20);for(let x=-20;x<=w+20;x+=24)c.lineTo(x,h-16-Math.sin(x*.013)*9-Math.abs(Math.sin(x*.031))*13);c.lineTo(w+20,h+20);c.fill()}
function torpedo(c,o,t,col){c.save();c.translate(o.x,o.y);c.rotate(o.a);c.fillStyle='#eafffb66';for(let i=1;i<7;i++){c.beginPath();c.arc(-10-i*9,Math.sin(t*9+i)*3,4.5-i*.5,0,7);c.fill()}c.fillStyle=col;c.beginPath();c.roundRect(-11,-4,24,8,4);c.fill();c.restore()}
function deepFx(c,L){for(const f of L){const k=f.t/f.d;c.globalAlpha=1-k;if(f.k==='hear'){c.strokeStyle='#ffe08a';c.lineWidth=2.5;for(const i of[0,1]){c.beginPath();c.arc(f.x,f.y,8+k*38+i*13,0,7);c.stroke()}}
 if(f.k==='boom'){for(const[r,C]of[[1,'#bff3ea'],[.7,'#ffd257'],[.4,'#fff']]){c.fillStyle=C;c.beginPath();c.arc(f.x,f.y,(f.r||58)*r*Math.sin(Math.min(1,k*1.5+.25)*Math.PI/2),0,7);c.fill()}}
 if(f.k==='splash'){c.fillStyle='#eafffb';c.beginPath();c.ellipse(f.x,f.y-24*Math.sin(k*3),9,30*Math.sin(k*3)+.1,0,0,7);c.fill()}
 if(f.k==='say'){c.font='700 22px Saira,sans-serif';c.textAlign='center';c.lineWidth=5;c.strokeStyle='#04191d';c.strokeText(f.s,f.x,f.y-k*20);c.fillStyle='#fff';c.fillText(f.s,f.x,f.y-k*20)}}c.globalAlpha=1}
