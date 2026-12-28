// Your own fleet: every ship you have outgrown sails again beside your flagship, in Fleet Battles.
// Fleet Battles have their own ladder of ranks. Refits have no top level, so there is always another rank to reach.
const LINE=3,MATES=['Little Sister','Second Wind','Old Reliable','Big Brother'];
const TITLES=['Lieutenant','Commander','Captain','Commodore','Rear Admiral','Vice Admiral','Admiral','Admiral of the Fleet'];
const MODES={focus:['Focus fire','Every ship attacks your target.'],spread:['Spread out','Each ship picks its own target, so more enemies are under fire.'],screen:['Shield me','Your ships draw fire away from you, but shoot 25% weaker.']};
const newMate=(h,on)=>({on,l:1,name:MATES[h],look:'',arms:HULLS[h].slots.map(s=>({1:'deck',2:'twin',3:'heavy'}[s[2]]))});
// Makes sure every outgrown hull has its ship. Runs when a save loads and when a new hull is built.
function muster(S){S.navy??={rank:1,ships:{}};for(let h=0;h<S.hull;h++)S.navy.ships[h]??=newMate(h,true);const on=lineUp(S);for(const h of on.slice(LINE))S.navy.ships[h].on=false;if(S.capt>=S.hull)S.capt=null;if(typeof fitDeep==='function')fitDeep(S);return S}
const lineUp=S=>Object.keys(S.navy?.ships||{}).map(Number).filter(h=>h<S.hull&&S.navy.ships[h].on).sort((a,b)=>b-a);
const navyRank=S=>Math.max(S.navy.rank,S.stage-8),title=r=>TITLES[Math.min(TITLES.length-1,Math.floor((r-1)/6))];
const REFIT=1.1,REGUN=1.12,refitCost=(S,h)=>Math.round([160,380,1000,2800][h]*1.17**(S.navy.ships[h].l-1)/10)*10;
const mateMax=(S,h)=>Math.round(HULLS[h].hp*(1+sysLv(S,'plate')*.06)*REFIT**(S.navy.ships[h].l-1));
const matePaint=(S,m,h)=>({...S.paint,...(m.look!==''&&S.designs[+m.look]||{}),name:m.name,num:String(h+1)});
function mateUnit(S,h){const m=S.navy.ships[h],H=HULLS[h],arms=m.arms.map(id=>({id,l:4})),max=mateMax(S,h);
 return{...side({hp:max,max,armor:H.armor+sysLv(S,'plate')*4,eva:H.eva+sysLv(S,'engine')*2,acc:sysLv(S,'fcs')*3,mul:REGUN**(m.l-1),rl:1-sysLv(S,'loader')*.05,arms,spd:0,fix:.12+sysLv(S,'pumps')*.02,ord:1}),sink:0,ship:{hull:h,paint:matePaint(S,m,h),mounts:arms}}}
// Sailing an older ship yourself: her own guns and refits, with your whole crew aboard. captView stands in for the save when drawing her.
function captView(S,h=captAt(S)){if(h>=S.hull)return S;const m=S.navy.ships[h],v={...S,hull:h,paint:matePaint(S,m,h),arms:m.arms.map((id,i)=>({u:'m'+i,id,l:4})),mounts:m.arms.map((_,i)=>'m'+i)};v.hp=maxHp(v);return v}
const captMax=(S,h)=>Math.round(mateMax(S,h)*(1+crewB(S,'bosun')/100));
function captUnit(S,h){const u=flagUnit(captView(S,h)),max=captMax(S,h);return{...u,flag:false,hp:max,max,mul:u.mul*REGUN**(S.navy.ships[h].l-1)}}
// Who sails beside you. If you captain an older ship, the flagship takes a place in the line.
function lineMates(S){const h=captAt(S),m=lineUp(S).filter(x=>x!==h).map(x=>mateUnit(S,x));if(h<S.hull)m.unshift({...flagUnit(S),sink:0,ship:{hull:S.hull,paint:S.paint,mounts:S.mounts.map(u=>u&&arm(S,u))}});return m.slice(0,LINE)}
// The enemy fleet for a rank: everyone in sight from the start. thin keeps high-rank battles from dragging on.
const NAVY={hp:1.7,dps:1.7,flagHp:1.2,flagDps:.85};
function navyCon(S){const r=navyRank(S),st=r+6,n=r<5?2:3,sd=S.battles*31+9001,lv=1,thin=.985**Math.max(0,st-25),scale=(f,h,d)=>({...f,max:Math.round(f.max*h*thin),mul:f.mul*d}),flag=scale(makeFoe(st,sd,lv,true),NAVY.flagHp,NAVY.flagDps);
 const esc=Array.from({length:n},(_,i)=>{const f=scale(makeFoe(st,sd+(i+1)*53,lv,false,-1),NAVY.hp/n,NAVY.dps/n);return{...f,name:FOES[(FOES.indexOf(flag.name)+1+i*5)%FOES.length],paint:{...flag.paint,bow:'none',pat:i%2?'plain':'stripe'}}});
 return{kind:'Fleet Battle',about:'Your fleet against theirs. Your older ships sail beside you.',i:4,navy:r,open:true,stage:st,pay:payFor(st,1.7),foe:flag,fleet:[...esc,flag]}}
