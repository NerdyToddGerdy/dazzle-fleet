// Saving the fleet to a file, and reading one back. A file can hold anything, so nothing in it is used as it stands:
// readSave builds a fresh save from the parts it recognises. Numbers are kept in range, ids must be ones the game
// has, colours must be colours and names are cut to length. Whatever fails is left for adopt() to fill in.
// A new setting or field in the save must be added here too, or loading a file will drop it.
const FILEMAX=1e6,FILEGAME='dazzle-fleet',DAYMS=864e5;
const writeSave=S=>JSON.stringify({game:FILEGAME,format:1,version:VERSION,exported:Date.now(),save:S});

const obj=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{},list=(v,n)=>Array.isArray(v)?v.slice(0,n):[];
const int=(v,a,b,d=a)=>Number.isFinite(v)?clamp(Math.round(v),a,b):d;
const text=(v,n,d='')=>typeof v==='string'?v.replace(/[\u0000-\u001f\u007f]/g,'').slice(0,n):d;
const known=(o,k)=>typeof k==='string'&&Object.hasOwn(o,k);
const isColour=v=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v),isId=v=>typeof v==='string'&&/^[a-z0-9]{1,24}$/i.test(v);
const isLook=v=>typeof v==='string'&&(v===''||Array.from({length:DESIGNS},(_,i)=>String(i)).includes(v));

// Only the look settings that are valid come back, so anything else keeps its default.
function cleanPaint(v){const p=obj(v),out={},put=(k,ok)=>{if(ok(p[k]))out[k]=p[k]},one=a=>x=>a.includes(x),of=o=>x=>known(o,x);
 for(const k of['hull','trim','trim2','boot','smoke','tracer','numc','flag','f2','f3','ec'])put(k,isColour);
 for(const k of['tower','guns','band'])put(k,x=>x===''||isColour(x));
 put('pat',of(PATS));put('bow',of(BOWS));put('deco',of(DECO));put('fl',of(LAYOUTS));put('fs',of(SHAPES));put('emb',of(EMBS));
 put('ps',one(['0.65','1','1.6']));put('on',one(['all','hull']));put('ez',one(['0.65','1','1.4']));put('ep',one(['mid','mast','corner']));put('fz',one(['0.8','1','1.4','1.9']));put('sn',one(['off','on']));
 put('px',x=>x===''||typeof x==='string'&&x.length===GW*GH&&/^[.a-l]+$/.test(x));return out}

function cleanSave(d){
 const hull=d.hull,H=HULLS[hull],seen=new Set(),fresh=u=>isId(u)&&!seen.has(u)&&!!seen.add(u);
 const arms=list(d.arms,500).map(obj).filter(a=>known(ARMS,a.id)&&fresh(a.u)).map(a=>({u:a.u,id:a.id,l:int(a.l,1,WMAX)}));
 if(!arms.some(a=>a.id!=='flak'))arms.push({u:'spare'+uid(),id:'deck',l:1});
 const mounted=new Set(),mounts=H.slots.map((s,i)=>{const u=list(d.mounts,H.slots.length)[i],a=arms.find(x=>x.u===u);if(!a||mounted.has(u)||ARMS[a.id].size>s[2])return null;mounted.add(u);return u});
 const hands=(v,n)=>list(v,n).map(obj).filter(c=>known(ROLES,c.role)&&fresh(c.u)).map(c=>{const l=int(c.l,1,CMAX);return{u:c.u,name:text(c.name,40)||'Sailor',role:c.role,l,xp:int(c.xp,0,xpNeed(l)),t:int(c.t,0,TALENT.length-1),s:int(c.s,0,1e9,1)}});
 const paint=cleanPaint(d.paint),dp=obj(d.paint);if(typeof dp.name==='string')paint.name=text(dp.name,22);if(typeof dp.num==='string')paint.num=text(dp.num,3);
 const ownable=[...Object.keys(PATS),...Object.keys(BOWS),...Object.keys(DECO),...Object.keys(FRAMES).map(f=>'f-'+f)];
 const navy=obj(d.navy),ships={};for(let h=0;h<hull;h++){const m=obj(navy.ships)[h];if(!m||typeof m!=='object')continue;const n=newMate(h,!!m.on);
  ships[h]={on:n.on,l:int(m.l,1,200),name:text(m.name,22,n.name),look:isLook(m.look)?m.look:'',arms:n.arms.map((std,i)=>{const id=list(m.arms,n.arms.length)[i];return known(ARMS,id)&&ARMS[id].size<=HULLS[h].slots[i][2]?id:std})}}
 const story=obj(d.story),run={},done={};for(const c of CAMPAIGNS){const n=obj(story.done)[c.id];if(n)done[c.id]=int(n,1,1e6);
  const r=obj(story.run)[c.id];if(r&&r.sweep&&!Object.keys(run).length&&Number.isInteger(r.ch)&&r.ch>=0&&r.ch<c.ch.length)run[c.id]={ch:r.ch,base:int(r.base,1,100,c.min),sweep:1}}
 const deep=obj(d.deep),vessel=(v,std)=>({name:text(obj(v).name,22,std),look:isLook(obj(v).look)?obj(v).look:''});
 const escort=Array.isArray(obj(deep.flat).escort)?[...new Set(deep.flat.escort.slice(0,9).filter(h=>Number.isInteger(h)&&h>=0&&h<=hull))].slice(0,2):[hull];
 const wings={};for(const k in WINGS){const w=obj(obj(deep.wings)[k]),std=WING0[k];
  wings[k]={name:text(w.name,18,std.name),frame:known(FRAMES,w.frame)?w.frame:std.frame,body:isColour(w.body)?w.body:std.body,trim:isColour(w.trim)?w.trim:std.trim,mark:known(MARKS,w.mark)?w.mark:std.mark,emb:known(EMBS,w.emb)?w.emb:std.emb}}
 const out={v:1,run:int(d.run,0,8.64e15),savedAt:int(d.savedAt,0,8.64e15),battles:int(d.battles,0,1e7),wins:int(d.wins,0,1e7),coins:int(d.coins,0,2e9),stage:int(d.stage,1,300),hull,hp:int(d.hp,1,1e7,H.hp),
  sys:Object.fromEntries(Object.keys(SYS).map(k=>[k,int(obj(d.sys)[k],0,10)])),arms,mounts,crew:hands(d.crew,H.berths),pool:hands(d.pool,8),paint,
  own:[...new Set(['plain','stripe','dazzle','none',...list(d.own,200).filter(x=>ownable.includes(x))])],mute:d.mute===true,
  navy:{rank:int(navy.rank,1,1e4),ships},story:{run,done},designs:Array.from({length:DESIGNS},(_,i)=>{const v=list(d.designs,DESIGNS)[i];return v&&typeof v==='object'?cleanPaint(v):null}),
  deep:{rank:Object.fromEntries(Object.keys(DEEP).map(k=>[k,int(obj(deep.rank)[k],1,1e4)])),gear:Object.fromEntries(Object.keys(GEAR).map(k=>[k,int(obj(deep.gear)[k],0,GMAX)])),boat:vessel(deep.boat,'Quiet Nellie'),flat:{...vessel(deep.flat,'Windward'),escort},wings},
  capt:Number.isInteger(d.capt)&&d.capt>=0&&d.capt<hull?d.capt:null};
 // saves from before the tech tree have no list of parts; adopt() works one out
 if(Array.isArray(d.mods))out.mods=[...new Set(d.mods.slice(0,500).filter(id=>PARTS.some(p=>p.id===id)))];
 return out}

// {save} for a file we can use, or {error} saying in plain words why not
function readSave(raw){const no=error=>({error}),bad='That isn’t a Dazzle Fleet save file.';
 if(typeof raw!=='string'||raw.length>FILEMAX)return no('That file is too big to be a Dazzle Fleet save.');
 let f;try{f=JSON.parse(raw)}catch{return no(bad)}
 if(obj(f).game!==FILEGAME)return no(bad);if(f.format!==1)return no('That save came from a newer Dazzle Fleet. Reload the page and try again.');
 const d=obj(f.save);if(d.v!==1||!Number.isInteger(d.hull)||!HULLS[d.hull])return no('That save file is damaged.');
 return{save:cleanSave(d)}}
