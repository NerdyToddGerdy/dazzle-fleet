// Game data, saved state maths and the battle simulation. No drawing or DOM here.
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const SIZE=['','Light','Medium','Heavy'];
// slots: [x, height above deck, max weapon size]; sup: [x0,x1,base,height]; fun: funnels [x,width,base,height]
const HULLS=[
 {name:'Corvette',hp:300,armor:4,eva:14,berths:2,cost:0,L:230,H:19,slots:[[62,0,1],[-68,0,1]],sup:[[-34,36,0,20],[-8,30,20,17]],fun:[[-22,13,20,20]],mast:4},
 {name:'Destroyer',hp:520,armor:10,eva:11,berths:3,cost:1800,L:300,H:21,slots:[[92,0,2],[-50,8,1],[-104,0,1]],sup:[[-66,62,0,8],[-6,56,8,18],[8,46,26,16]],fun:[[-16,15,8,34]],mast:18},
 {name:'Cruiser',hp:900,armor:20,eva:8,berths:4,cost:6000,L:360,H:25,slots:[[118,0,2],[82,13,2],[-84,11,1],[-128,0,2]],sup:[[-98,96,0,11],[-46,66,11,17],[14,56,28,18],[22,48,46,12]],fun:[[-8,17,28,28],[-36,17,28,24]],mast:30},
 {name:'Battleship',hp:1500,armor:34,eva:4,berths:5,cost:18000,L:420,H:29,slots:[[142,0,3],[98,15,2],[-20,34,1],[-100,14,2],[-146,0,3]],sup:[[-116,114,0,13],[-62,78,13,20],[16,66,33,20],[24,58,53,16],[32,50,69,12]],fun:[[-2,19,33,32],[-46,17,33,24]],mast:41},
 {name:'Dreadnought',hp:2400,armor:50,eva:1,berths:6,cost:48000,L:480,H:33,slots:[[172,0,3],[124,17,3],[88,31,2],[-54,38,2],[-118,16,3],[-170,0,3]],sup:[[-136,140,0,15],[-78,102,15,16],[-68,70,31,14],[10,62,45,22],[18,54,67,18],[26,48,85,14]],fun:[[-14,22,45,34],[-42,22,45,30]],mast:36}];
const ARMS={
 deck:{name:'Deck gun',size:1,dmg:15,n:1,cd:2.3,opt:50,acc:.82,cost:250,kind:'shell',about:'Dependable at middle range.'},
 auto:{name:'Autocannon',size:1,dmg:6,n:4,cd:2,opt:15,acc:.8,cost:420,kind:'shell',about:'Shreds up close, scatters far off.'},
 flak:{name:'Flak battery',size:1,dmg:0,n:0,cd:1,opt:0,acc:0,cost:550,kind:'flak',about:'Shoots down incoming torpedoes and missiles.'},
 torp:{name:'Torpedo tubes',size:1,dmg:78,n:1,cd:7.5,opt:22,acc:.78,cost:800,kind:'torp',pierce:1,about:'Slow and close. Ignores armour.'},
 twin:{name:'Twin cannon',size:2,dmg:36,n:2,cd:3.8,opt:52,acc:.8,cost:1700,kind:'shell',about:'The backbone of a gun line.'},
 fire:{name:'Fire mortar',size:2,dmg:42,n:1,cd:4.6,opt:35,acc:.8,cost:2100,kind:'shell',burn:1,about:'Sets decks alight for lasting damage.'},
 miss:{name:'Missile rack',size:2,dmg:52,n:3,cd:7,opt:88,acc:.93,cost:3200,kind:'miss',about:'Best at long range. Flak can stop it.'},
 heavy:{name:'Triple heavy gun',size:3,dmg:98,n:3,cd:7,opt:70,acc:.76,cost:7500,kind:'shell',about:'Three great shells per salvo.'},
 rail:{name:'Railgun',size:3,dmg:360,n:1,cd:8.5,opt:90,acc:.86,cost:15000,kind:'rail',pierce:1,about:'One bolt, straight through armour.'}};
// Ship systems. Parts on the tree below raise these; txt(l) describes l steps.
const SYS={
 plate:{name:'Armour',txt:l=>`+${l*6} armour, +${l*6}% hull`},
 engine:{name:'Engines',txt:l=>`+${l*2}% dodge, more speed`},
 fcs:{name:'Fire control',txt:l=>`+${l*3}% accuracy`},
 loader:{name:'Loading',txt:l=>`${l*5}% faster reload`},
 pumps:{name:'Repairs',txt:l=>`Repair party +${l*2}% hull`}};
// The tech tree: one list of rows per hull, top to bottom. [id, name, system, steps, needs...]
// Every part must be fitted before the next hull can be built. Ids are saved, so never reuse or rename one.
// Each part above the last row needs a part below it, so the lines all run down to the next ship. Steps add up to 10 per system.
const TREE=[
 [[['c1','Riveted Belt','plate',1]],
  [['c2','Triple-Expansion Engine','engine',1,'c1'],['c3','Brass Rangefinder','fcs',1,'c1']],
  [['c4','Hand Shell Hoist','loader',1,'c2','c3']]],
 [[['d1','Oil-Fired Boilers','engine',1],['d2','Splinter Shields','plate',1]],
  [['d3','Geared Turbines','engine',1,'d1'],['d4','Bilge Pumps','pumps',1,'d1','d2'],['d5','Gun Director','fcs',1,'d2']],
  [['d6','Quick-Load Racks','loader',1,'d3','d4','d5']]],
 [[['r1','Cruising Turbines','engine',1],['r2','Armoured Deck','plate',1]],
  [['r3','Fuel-Fire Foam','pumps',1,'r1'],['r4','Waterline Belt','plate',1,'r2'],['r5','Masthead Range-finder','fcs',1,'r2']],
  [['r6','Patch Team Lockers','pumps',1,'r3','r4'],['r7','Central Fire Director','fcs',1,'r5'],['r8','Electric Hoists','loader',1,'r5']]],
 [[['b1','Super-heated Boilers','engine',1]],
  [['b2','Face-Hardened Belt','plate',2,'b1'],['b3','Stereo Range-finder','fcs',2,'b1']],
  [['b4','Damage Control Centre','pumps',3,'b2'],['b5','Twin Rudders','engine',1,'b2','b3'],['b6','Powered Hoists','loader',2,'b3']],
  [['b7','Armoured Citadel','plate',1,'b4'],['b8','Plotting Room','fcs',1,'b5'],['b9','Flash-Tight Magazine','loader',1,'b6']]],
 [[['n1','High-Pressure Turbines','engine',2],['n2','Layered Deck Armour','plate',2]],
  [['n3','Quad Screws','engine',2,'n1'],['n4','Counter-Flooding Valves','pumps',2,'n2'],['n5','Fire Control Radar','fcs',2,'n2']],
  [['n6','Emergency Generators','pumps',1,'n3','n4'],['n7','Torpedo Bulges','plate',1,'n4'],['n8','Auto-loading Turrets','loader',2,'n5']],
  [['n9','Master Repair Gang','pumps',1,'n6','n7'],['n10','Ballistic Computer','fcs',1,'n7','n8'],['n11','Ready Shell Rooms','loader',2,'n8']]]];
const TIER=['I','II','III','IV','V'],PARTCOST=[140,340,760,1700,6000];
const PARTS=TREE.flatMap((rows,h)=>rows.flatMap((r,row)=>r.map(([id,name,sys,n,...needs])=>({id,name,sys,n,needs,h,row,cost:Math.round(PARTCOST[h]*n**.85*(1+row*.2)/10)*10}))));
const partsOf=h=>PARTS.filter(p=>p.h===h),part=id=>PARTS.find(p=>p.id===id),has=(S,id)=>S.mods.includes(id);
const fitted=(S,h)=>partsOf(h).filter(p=>has(S,p.id)).length,shipDone=(S,h)=>fitted(S,h)===partsOf(h).length;
const canFit=(S,p)=>p.h===S.hull&&!has(S,p.id)&&p.needs.every(n=>has(S,n));
// Parts stay with you from ship to ship. S.sys is a floor: levels bought before the tree existed.
const sysLv=(S,k)=>Math.max(S.sys[k]||0,PARTS.reduce((a,p)=>p.sys===k&&has(S,p.id)?a+p.n:a,0));
// Saves from before the tree: earlier ships count as finished, and each level already bought fits the part that gives it
function oldMods(d){const sum={};return PARTS.filter(p=>{sum[p.sys]=(sum[p.sys]||0)+p.n;return p.h<d.hull||(d.sys?.[p.sys]||0)>=sum[p.sys]}).map(p=>p.id)}
const WMAX=20,ROLES={
 captain:{name:'Captain',per:4,txt:v=>`Orders recharge ${v}% faster`},
 gunner:{name:'Gunner',per:3,txt:v=>`+${v}% weapon damage`},
 spotter:{name:'Spotter',per:1.2,txt:v=>`+${v}% accuracy`},
 engineer:{name:'Engineer',per:1,txt:v=>`+${v}% dodge`},
 bosun:{name:'Bosun',per:2.5,txt:v=>`+${v}% hull strength`},
 purser:{name:'Purser',per:3,txt:v=>`+${v}% battle pay`}};
const TALENT=[['Steady',1],['Sharp',1.3],['Ace',1.7]],CMAX=20;
const NAMES='Marlowe,Okafor,Lindqvist,Tanaka,Reyes,Haddad,Novak,Pereira,Callahan,Ibarra,Fenwick,Osei,Drummond,Kaur,Varga,Mbeki,Solberg,Quill,Castellan,Yilmaz,Bright,Nakamura,Duarte,Hollis,Petrov,Adeyemi,Strand,Moreau,Kealoha,Rowe'.split(',');
const NICK='Barnacle,Two-Bells,Salty,Lucky,Compass,Thunder,Gull,Anchor,Biscuit,Foghorn,Cinder,Squall,Rudder,Marlin,Patch,Kettle'.split(',');
const FOES='Grim Tide,Black Gannet,Iron Widow,Sea Jackal,Cold Harrow,Red Kestrel,Ash Leviathan,Bone Lantern,Storm Usurer,Hollow Crown,Rust Viper,Night Tax,Salt Reaper,Drowned King,Copper Wasp,Last Argument'.split(',');

let uidN=0;const uid=()=>Date.now().toString(36)+(uidN++).toString(36);
// Every look setting. Older saves are filled in from here, so these defaults keep their look. '' means "match".
const PAINT0={ps:'1',on:'all',trim2:'#f3f1e7',tower:'',guns:'',boot:'#b23a22',band:'',smoke:'#465054',tracer:'#ffd257',numc:'#ffffff',sn:'off',deco:'nodeco',bow:'none',
 flag:'#cf3a1f',f2:'#17363c',f3:'#f3f1e7',fl:'solid',fs:'rect',fz:'1',emb:'star',ec:'#ffffff',ez:'1',ep:'mid',px:''};
const DESIGNS=12; // saved looks; older saves with fewer are padded when they load
function freshState(){const S={v:1,run:0,savedAt:0,battles:0,wins:0,coins:900,stage:1,hull:0,hp:300,sys:{plate:0,engine:0,fcs:0,loader:0,pumps:0},mods:[],arms:[{u:'a0',id:'deck',l:1}],mounts:['a0',null],
 crew:[{u:'c0',name:'Lucky Marlowe',role:'gunner',l:1,xp:0,t:0,s:7}],pool:[],paint:{name:'Resolute',num:'07',hull:'#8fa3a5',trim:'#17363c',pat:'dazzle',...PAINT0},own:['plain','stripe','dazzle','none'],mute:false,navy:{rank:1,ships:{}},story:{run:{},done:{}},designs:Array(DESIGNS).fill(null)};
 S.pool=recruits(S);return S}
const crewB=(S,role)=>S.crew.filter(c=>c.role===role).reduce((a,c)=>a+crewVal(c),0);
const crewVal=c=>Math.round(ROLES[c.role].per*c.l*TALENT[c.t][1]*10)/10;
const hireCost=c=>Math.round(80*c.l**1.7*TALENT[c.t][1]**2/5)*5;
const wage=c=>Math.round(6*c.l**1.4*TALENT[c.t][1]);
const xpNeed=l=>Math.round(45*l**1.5);
const trainCost=c=>Math.round((hireCost({...c,l:c.l+1})-hireCost(c))*.8/5)*5;
function recruits(S){const R=Math.random,r=Object.keys(ROLES);return[0,1,2,3].map(i=>({u:'r'+uid(),name:NICK[R()*NICK.length|0]+' '+NAMES[R()*NAMES.length|0],role:r[R()*r.length|0],
 l:clamp(1+Math.floor(R()*(1+S.stage*.45)),1,15),xp:0,t:R()<.12?2:R()<.4?1:0,s:R()*1e6|0}))}
const scoutCost=S=>Math.round(30*1.1**S.stage/5)*5;
const maxHp=S=>Math.round(HULLS[S.hull].hp*(1+sysLv(S,'plate')*.06+crewB(S,'bosun')/100));
const repairRate=S=>.25*(S.hull*.6+1);
const repairCost=S=>Math.ceil(Math.max(0,maxHp(S)-S.hp)*repairRate(S));
const armDmg=(id,l)=>ARMS[id].dmg*(1+.22*(l-1));
const armUp=a=>Math.round(ARMS[a.id].cost*.4*1.35**(a.l-1)/10)*10;
const armSell=a=>{let v=ARMS[a.id].cost;for(let l=1;l<a.l;l++)v+=armUp({id:a.id,l});return Math.round(v*.5)};
const arm=(S,u)=>S.arms.find(a=>a.u===u);
const armed=S=>S.mounts.some(u=>u&&arm(S,u).id!=='flak');
const payFor=(s,m)=>Math.round(190*1.18**(s-1)*m/5)*5;

function contracts(S){return[['Convoy escort','A weaker raider. Safe money.',-2,.8],['Raider duel','An even fight. Winning opens stronger waters.',0,1.15],['Flagship hunt','Tougher than you. Big purse.',2,1.6]].map(([kind,about,d,m],i)=>{
 const stage=Math.max(1,S.stage+d),lv=d<0&&S.stage<3?.7:1;return{kind,about,i,stage,pay:payFor(stage,m),foe:makeFoe(stage,S.battles*31+i*977+5,lv,i===2)}}).concat(fleetCon(S)).map(c=>({...c,foe:deepWater(c.foe,c.stage),...(c.fleet?{fleet:c.fleet.map(f=>deepWater(f,c.stage))}:{})})).concat(S.navy&&S.hull?navyCon(S):[])}
// Past waters 45 raiders toughen faster, because refitted older ships have no top level
const DEEPW=1.08,deepWater=(f,st)=>{const k=DEEPW**Math.max(0,st-45);return k===1?f:{...f,max:Math.round(f.max*k),mul:f.mul*k}};
// A fleet: escorts together, then the flagship. Shares keep the whole action about as hard as one Raider duel.
const FLEET={hp:.6,dps:.72,flagHp:.7,flagDps:.85};
function fleetCon(S){const st=S.stage,n=st<6?2:3,lv=st<3?.8:1,sd=S.battles*31+4001,scale=(f,h,d)=>({...f,max:Math.round(f.max*h),mul:f.mul*d}),flag=scale(makeFoe(st,sd,lv,true),FLEET.flagHp,FLEET.flagDps);
 const esc=Array.from({length:n},(_,i)=>{const f=scale(makeFoe(st,sd+(i+1)*53,lv,false,-1),FLEET.hp/n,FLEET.dps/n);let j=FOES.indexOf(flag.name)+1+i*5;return{...f,name:FOES[j%FOES.length],paint:{...flag.paint,bow:'none',pat:i%2?'plain':'stripe'}}});
 return{kind:'Fleet action',about:`${n===2?'Two':'Three'} escorts at once. Sink them and the flagship appears.`,i:3,stage:st,pay:payFor(st,1.6),foe:flag,fleet:[...esc,flag]}}
function makeFoe(st,seed,lv,boss,dh=0){const r=rng(seed),hull=clamp(Math.floor((st-1)/5)+(boss?1:0)+dh,0,4),H=HULLS[hull];
 const ids=Object.keys(ARMS);
 const mounts=H.slots.map(([, ,sz],i)=>{let o=ids.filter(k=>ARMS[k].size<=sz&&ARMS[k].size>=Math.max(1,sz-1)&&(i||k!=='flak'));if(st<4)o=o.filter(k=>k==='deck'||k==='auto');return{id:o[r()*o.length|0],l:1}});
 const pal=[['#4a3a3c','#c9452a'],['#2f3b3a','#d9d2b0'],['#5b4a34','#1f1a17'],['#3c3f55','#c7c9d6'],['#6b2a22','#f0d9b8']][r()*5|0];
 const dps=mounts.reduce((a,m)=>a+ARMS[m.id].dmg*ARMS[m.id].n/ARMS[m.id].cd,0),want=7.5*1.135**(st-1)*lv*(boss?1.1:1);
 return{name:FOES[r()*FOES.length|0],hull,mounts,mul:want/dps,max:Math.round(165*1.165**(st-1)*lv*(boss?1.15:1)),armor:Math.min(80,st*2),eva:clamp(12-hull*2+st*.3,0,18),acc:Math.min(20,st*.6),
 paint:{hull:pal[0],trim:pal[1],pat:['dazzle','stripe','splinter','plain','waves'][r()*5|0],flag:'#16181a',emb:'skull',bow:boss?'shark':'none',num:''}}}

function side(o){return{...o,burn:0,evade:0,heal:0,parts:{guns:{hp:100,out:0},engine:{hp:100,out:0},bridge:{hp:100,out:0}},cds:o.arms.map((a,i)=>a?ARMS[a.id].cd*o.rl*(.35+.12*i):0)}}
const flagUnit=S=>({...side({hp:S.hp,max:maxHp(S),armor:HULLS[S.hull].armor+sysLv(S,'plate')*6,eva:HULLS[S.hull].eva+sysLv(S,'engine')*2+crewB(S,'engineer'),acc:sysLv(S,'fcs')*3+crewB(S,'spotter'),mul:1+crewB(S,'gunner')/100,rl:1-sysLv(S,'loader')*.05,arms:S.mounts.map(u=>u?{...arm(S,u)}:null),spd:7+sysLv(S,'engine')*.7,fix:.12+sysLv(S,'pumps')*.02,ord:1+crewB(S,'captain')/100}),flag:true});
// S.capt is the older ship chosen in Missions. Stories are always sailed in the flagship.
function startBattle(S,con){const all=con.fleet||[con.foe],old=!con.story&&captAt(S)<S.hull;const B={con,mode:'focus',sel:0,sunk:0,arrive:0,get foe(){return this.foes[this.sel]},t:0,range:62,go:0,target:'hull',auto:true,over:null,ev:[],shots:[],foeT:3,foeGo:0,foeTarget:'hull',cd:{evade:0,repair:0,salvo:0},
 me:old?captUnit(S,S.capt):flagUnit(S),
 foes:all.map((f,i)=>({...side({hp:f.max,max:f.max,armor:f.armor,eva:f.eva,acc:f.acc,mul:f.mul,rl:1,arms:f.mounts,spd:5,fix:0,ord:1}),ship:f,sink:0,wait:!!con.fleet&&!con.open&&i===all.length-1}))};B.us=[B.me,...(con.navy?lineMates(S):[])];return B}
const captAt=S=>S.capt!=null&&S.navy?.ships[S.capt]?Math.min(S.capt,S.hull):S.hull;
const active=u=>!u.wait&&u.hp>0;
function pick(B,i){if(B.foes[i]&&active(B.foes[i])){B.sel=i;return true}return false}
const ORD={evade:['Evade','+35% dodge for 6 s',18],repair:['Repair party','Patch hull, put out fires',26],salvo:['Full salvo','Reload every gun now',30]};
// g is which of our ships is shooting, or being shot at: 0 is the flagship
function hitChance(B,who,a,f=B.sel,g=0){const m=who==='me'?B.us[g]:B.foes[f],e=who==='me'?B.foes[f]:B.us[g],w=ARMS[a.id];return clamp(w.acc+m.acc/100-(m.parts.bridge.out>0?.3:0)-(e.parts.engine.out>0?0:e.eva/100)-(e.evade>0?.35:0)-Math.abs(B.range-w.opt)*.006,.06,.97)}
function fireGun(B,who,i,aimed,f=B.sel,g=0){if(!active(B.foes[f]))return false;const m=who==='me'?B.us[g]:B.foes[f],a=m.arms[i];if(!a||m.hp<=0||a.id==='flak'||m.cds[i]>0||B.over)return false;const w=ARMS[a.id];m.cds[i]=w.cd*m.rl;
 const p=hitChance(B,who,a,f,g);B.ev.push({k:'fire',who,i,w,f,g});
 for(let n=0;n<w.n;n++)B.shots.push({who,f,g,i,w,n,u:-n*.09,dur:{shell:.95,torp:2.3,miss:1.7,rail:.18}[w.kind],hit:Math.random()<p,part:who==='me'?B.target:B.foeTarget,dmg:armDmg(a.id,a.l)*m.mul*(g&&who==='me'&&B.mode==='screen'?.75:1)*(aimed?1.2:1)*(.88+Math.random()*.24),r:Math.random()});return true}
function order(B,k){if(B.cd[k]>0||B.over)return false;B.cd[k]=ORD[k][2]/B.me.ord;for(const m of B.us){if(m.hp<=0)continue;if(k==='evade')m.evade=6;if(k==='repair'){m.heal=4;m.burn=0;for(const p of Object.values(m.parts)){p.hp=100;p.out=0}}if(k==='salvo')m.cds=m.cds.map(()=>0)}B.ev.push({k:'order',o:k});return true}
function land(B,s){const ew=s.who==='me'?'foe':'me',g=s.g,e=ew==='me'?B.us[g]:B.foes[s.f],f=s.f;if(e.hp<=0)s.hit=false;
 if((s.w.kind==='torp'||s.w.kind==='miss')&&s.hit){const f=e.arms.filter(a=>a&&a.id==='flak').reduce((q,a)=>q*(1-Math.min(.75,.4+a.l*.04)),1);if(Math.random()>f){B.ev.push({k:'stop',who:ew,s,f:s.f,g});return}}
 if(!s.hit){B.ev.push({k:'miss',who:ew,s,f,g});return}
 let d=s.dmg*(s.w.pierce?1:100/(100+e.armor));const part=s.part!=='hull'&&e.parts[s.part];
 if(part){if(part.out<=0){part.hp-=d/e.max*620;if(part.hp<=0){part.out=9;part.hp=100;B.ev.push({k:'out',who:ew,part:s.part,f,g})}}d*=.72}
 if(s.w.burn&&Math.random()<.6)e.burn=6;
 e.hp-=d;B.ev.push({k:'hit',who:ew,s,d:Math.round(d),f,g})}
// Which of our ships an enemy shoots at. It sticks with one for a while, then thinks again.
function aim(B,m,dt){if(B.us.length<2)return 0;m.aimT=(m.aimT||0)-dt;if(m.aimT<=0||!(B.us[m.aim]?.hp>0)){m.aimT=5+Math.random()*4;const w=B.us.map((u,i)=>u.hp<=0?0:i?1:B.mode==='screen'?.3:1.2);let r=Math.random()*w.reduce((a,x)=>a+x,0);m.aim=Math.max(0,w.findIndex(x=>x>0&&(r-=x)<=0))}return m.aim}
const ownTarget=(B,g)=>{const l=B.foes.map((u,i)=>i).filter(i=>active(B.foes[i]));return l.length?l[g%l.length]:B.sel};
function step(B,dt){if(B.over)return;B.t+=dt;for(const k in B.cd)B.cd[k]=Math.max(0,B.cd[k]-dt);
 const lead=B.foes.find(active);
 B.foeT-=dt;if(B.foeT<=0){B.foeT=5+Math.random()*4;const g=(lead||B.foe).arms.filter(a=>a&&a.id!=='flak'),o=g.length?g.reduce((a,x)=>a+ARMS[x.id].opt,0)/g.length:50;B.foeGo=Math.abs(o-B.range)<8?0:Math.sign(o-B.range);B.foeTarget=['hull','hull','guns','engine','bridge'][Math.random()*5|0]}
 B.range=clamp(B.range+(B.go*(B.me.parts.engine.out>0?0:B.me.spd)+(lead&&lead.parts.engine.out<=0?B.foeGo*lead.spd:0))*dt,5,100);
 for(const m of[...B.us.filter(u=>u.hp>0),...B.foes.filter(active)]){const mine=B.us.indexOf(m),w=mine>=0?'me':'foe',g=mine>=0?mine:aim(B,m,dt),f=mine<0?B.foes.indexOf(m):mine&&B.mode==='spread'?ownTarget(B,mine):B.sel;m.evade=Math.max(0,m.evade-dt);if(m.burn>0){m.burn-=dt;m.hp-=m.max*.011*dt}if(m.heal>0){const h=Math.min(dt,m.heal);m.heal-=h;m.hp=Math.min(m.max,m.hp+m.max*m.fix*h/4)}
  for(const p of Object.values(m.parts))p.out=Math.max(0,p.out-dt);const k=m.parts.guns.out>0?.4:1;
  m.cds.forEach((c,i)=>{if(m.arms[i]&&c>0)m.cds[i]=Math.max(0,c-dt*k);if(m.cds[i]<=0&&(w==='foe'||g||B.auto))fireGun(B,w,i,false,f,g)})}
 for(const s of B.shots){s.u+=dt/s.dur;if(s.u>=1)land(B,s)}B.shots=B.shots.filter(s=>s.u<1);
 B.foes.forEach((u,i)=>{if(u.hp<=0&&!u.gone){u.gone=true;B.sunk++;B.ev.push({k:'sunk',who:'foe',f:i})}});
 B.us.forEach((u,g)=>{if(B.us.length>1&&u.hp<=0&&!u.gone){u.gone=true;B.ev.push({k:'sunk',who:'me',f:0,g})}});
 if(B.us.every(u=>u.hp<=0)){B.over='lost';return}const hid=B.foes.find(u=>u.wait);
 if(B.foes.every(u=>u.hp<=0)){B.over='won';return}
 if(hid&&!B.foes.some(active)){if(!B.arrive){B.arrive=3.5;B.sel=B.foes.indexOf(hid);B.ev.push({k:'arrive'})}else{B.arrive-=dt;if(B.arrive<=0){B.arrive=0;hid.wait=false;B.foeT=0}}}
 else if(!active(B.foe))B.sel=B.foes.findIndex(active)}
// Applies a finished battle to the save and returns the report
function settle(S,B,how){const c=B.con,won=how==='won',o={how,sunk:0,bounty:0,bonus:0,clean:0,wages:0,xp:0,ups:[],newStage:0,unpaid:false};S.battles++;S.coins|=0;
 o.bounty=won?c.pay:how==='lost'?Math.round(c.pay*.2):0;o.bonus=Math.round(o.bounty*crewB(S,'purser')/100);if(won&&B.me.hp/B.me.max>.7)o.clean=Math.round(c.pay*.15);
 if(how==='lost'&&c.fleet)o.sunk=Math.round(c.pay*.12*B.sunk);const due=S.crew.reduce((a,x)=>a+wage(x),0),have=S.coins+o.sunk+o.bounty+o.bonus+o.clean;o.wages=Math.min(due,have);o.unpaid=due>have;S.coins=have-o.wages;
 const F=B.us.find(u=>u.flag);if(F)S.hp=Math.round(Math.max(how==='lost'||F.hp<=0?.35*F.max:1,F.hp));
 o.xp=how==='fled'||o.unpaid?0:Math.round((22+9*c.stage)*(won?1:.5));for(const x of S.crew){if(x.l>=CMAX)continue;x.xp+=o.xp;while(x.l<CMAX&&x.xp>=xpNeed(x.l)){x.xp-=xpNeed(x.l);x.l++;o.ups.push([x.name,x.l])}}
 if(won){S.wins++;if(c.deep)S.deep.rank[c.deep]=o.newDeep=c.rank+1;else if(c.navy)S.navy.rank=o.newRank=Math.max(S.navy.rank,c.navy+1);else if(!c.story&&c.stage>=S.stage){S.stage=c.stage+1;o.newStage=S.stage}}S.hp=Math.min(S.hp,maxHp(S));if(c.story)storySettle(S,c,won,o);S.pool=recruits(S);return o}
