// Flags: layouts, shapes, emblems and the hand-drawn grid. The mast is on the right, as it looks on the ship.
const COL=['#8fa3a5','#4f6b70','#17363c','#f3f1e7','#cf3a1f','#e58b2b','#e9c03f','#3f8f6b','#2b8f97','#3566a8','#7b4f6d','#e08da0'];
const COLN=['Haze grey','Slate','Ink','Ivory','Signal red','Orange','Gold','Green','Teal','Blue','Plum','Pink'];
const LAYOUTS={solid:'Solid',half:'Two bands',tri:'Three bands',vtri:'Three columns',stripes:'Stripes',quarters:'Quarters',diag:'Diagonal',saltire:'Saltire',nordic:'Offset cross',cross:'Centre cross',border:'Border',chevron:'Chevron',canton:'Corner box',checks:'Checks',rays:'Sunburst',lozenge:'Diamond'};
const SHAPES={rect:'Rectangle',swallow:'Swallowtail',pennant:'Pennant',wavy:'Scalloped',torn:'Battle-torn'};
const EMBS={noemb:'None',star:'Star',sun:'Sun',cross:'Cross',bars:'Bars',skull:'Skull',bones:'Crossbones',anchor:'Anchor',moon:'Crescent',bolt:'Lightning',trident:'Trident',crown:'Crown',heart:'Heart',fish:'Fish',wheel:'Ship wheel',kraken:'Kraken'};
const GW=24,GH=15,EMPTY='.'.repeat(GW*GH);
function emblem(c,k,x,y,r,col='#fff',back='#16181a'){c.save();c.translate(x,y);c.scale(r,r);c.fillStyle=c.strokeStyle=col;c.lineCap=c.lineJoin='round';c.beginPath();const P=a=>{a.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath()};
 if(k==='star')P(Array.from({length:10},(_,i)=>{const a=i*Math.PI/5-Math.PI/2,q=i%2?.42:1;return[Math.cos(a)*q,Math.sin(a)*q]}));
 if(k==='sun'){for(let i=0;i<12;i++){const a=i*Math.PI/6;P([[Math.cos(a-.13)*.6,Math.sin(a-.13)*.6],[Math.cos(a)*1.05,Math.sin(a)*1.05],[Math.cos(a+.13)*.6,Math.sin(a+.13)*.6]])}c.moveTo(.55,0);c.arc(0,0,.55,0,7)}
 if(k==='cross'){c.rect(-.9,-.22,1.8,.44);c.rect(-.22,-.9,.44,1.8)}if(k==='bars'){c.rect(-1.4,-.8,2.8,.42);c.rect(-1.4,-.18,2.8,.36);c.rect(-1.4,.38,2.8,.42)}
 if(k==='skull'||k==='bones'){if(k==='bones'){c.lineWidth=.2;for(const s of[1,-1]){c.moveTo(-1*s,.95);c.lineTo(1*s,.05)}c.stroke();c.beginPath();for(const s of[1,-1])for(const[p,q]of[[-1,.95],[1,.05]])for(const d of[-.1,.1]){c.moveTo(p*s+.16+d,q+d);c.arc(p*s+d,q+d,.16,0,7)}}c.moveTo(.7,-.2);c.arc(0,-.2,.7,0,7);c.rect(-.4,.25,.8,.5);c.fill();c.fillStyle=back;c.beginPath();c.arc(-.28,-.15,.19,0,7);c.arc(.28,-.15,.19,0,7);c.moveTo(0,.08);c.lineTo(-.1,.27);c.lineTo(.1,.27);for(const q of[-.2,0,.2])c.rect(q-.03,.5,.06,.25)}
 if(k==='anchor'){c.lineWidth=.2;c.arc(0,-.75,.17,0,7);c.moveTo(0,-.55);c.lineTo(0,.85);c.moveTo(-.4,-.3);c.lineTo(.4,-.3);c.moveTo(-.8,.2);c.quadraticCurveTo(-.65,.85,0,.88);c.quadraticCurveTo(.65,.85,.8,.2);c.stroke();c.beginPath();for(const s of[1,-1])P([[s*.98,.38],[s*.78,.02],[s*.52,.32]])}
 if(k==='moon'){c.arc(0,0,.9,.75,5.53);c.arc(.33,0,.68,5.35,.93,true)}
 if(k==='bolt')P([[.25,-1],[-.6,.15],[-.05,.15],[-.25,1],[.6,-.2],[.05,-.2]]);
 if(k==='trident'){c.lineWidth=.18;c.moveTo(0,-.8);c.lineTo(0,1);c.moveTo(-.6,-.55);c.lineTo(-.6,-.2);c.quadraticCurveTo(-.55,.2,0,.2);c.quadraticCurveTo(.55,.2,.6,-.2);c.lineTo(.6,-.55);c.stroke();c.beginPath();for(const q of[-.6,0,.6])P([[q-.2,q?-.5:-.7],[q,q?-.9:-1.1],[q+.2,q?-.5:-.7]])}
 if(k==='crown'){P([[-.9,.55],[-1,-.45],[-.45,.02],[0,-.75],[.45,.02],[1,-.45],[.9,.55]]);c.rect(-.9,.64,1.8,.2)}
 if(k==='heart'){c.moveTo(0,.85);c.bezierCurveTo(-1.6,-.2,-.75,-1.2,0,-.45);c.bezierCurveTo(.75,-1.2,1.6,-.2,0,.85)}
 if(k==='fish'){c.ellipse(-.15,0,.85,.45,0,0,7);P([[.5,0],[1.15,-.5],[1.15,.5]]);c.fill();c.fillStyle=back;c.beginPath();c.arc(-.6,-.1,.1,0,7)}
 if(k==='wheel'){c.lineWidth=.16;c.arc(0,0,.62,0,7);for(let i=0;i<8;i++){const a=i*Math.PI/4;c.moveTo(0,0);c.lineTo(Math.cos(a)*.98,Math.sin(a)*.98)}c.stroke();c.beginPath();c.arc(0,0,.24,0,7)}
 if(k==='kraken'){c.lineWidth=.17;for(const s of[1,-1])for(const[a,b,e]of[[.25,.5,.2],[.45,.75,.55],[.5,.35,.95]]){c.moveTo(s*.15,.1);c.quadraticCurveTo(s*a,b+.35,s*e,b);c.quadraticCurveTo(s*(e+.18),b-.2,s*(e-.05),b-.25)}c.stroke();c.beginPath();c.ellipse(0,-.35,.48,.65,0,0,7);c.fill();c.fillStyle=back;c.beginPath();c.arc(-.18,-.08,.11,0,7);c.arc(.18,-.08,.11,0,7)}
 c.fill();c.restore()}
function layoutOn(c,p){const W=96,H=60,A=p.flag,B=p.f2||'#17363c',D=p.f3||'#f3f1e7',R=(f,x,y,w,h)=>{c.fillStyle=f;c.fillRect(x,y,w,h)},P=(f,a)=>{c.fillStyle=f;c.beginPath();a.forEach(([x,y])=>c.lineTo(x,y));c.fill()},L=(f,w,a)=>{c.strokeStyle=f;c.lineWidth=w;c.beginPath();a.forEach(([x,y,X,Y])=>{c.moveTo(x,y);c.lineTo(X,Y)});c.stroke()};R(A,0,0,W,H);
 ({solid(){},half(){R(B,0,30,W,30)},tri(){R(B,0,20,W,20);R(D,0,40,W,20)},vtri(){R(B,32,0,32,H);R(D,64,0,32,H)},stripes(){for(let i=1;i<7;i+=2)R(B,0,i*H/7,W,H/7)},quarters(){R(B,48,0,48,30);R(B,0,30,48,30)},diag(){P(B,[[0,0],[W,H],[0,H]])},
 saltire(){L(D,17,[[0,0,W,H],[0,H,W,0]]);L(B,9,[[0,0,W,H],[0,H,W,0]])},nordic(){R(D,56,0,18,H);R(D,0,21,W,18);R(B,61,0,8,H);R(B,0,26,W,8)},cross(){R(D,38,0,20,H);R(D,0,20,W,20);R(B,43,0,10,H);R(B,0,25,W,10)},border(){R(B,0,0,W,H);R(D,6,6,W-12,H-12);R(A,9,9,W-18,H-18)},
 chevron(){R(D,0,30,W,30);P(B,[[W,0],[W-46,30],[W,H]])},canton(){for(let i=1;i<7;i+=2)R(D,0,i*H/7,W,H/7);R(B,52,0,44,H*4/7)},checks(){for(let i=0;i<8;i++)for(let j=0;j<5;j++)if((i+j)%2)R(B,i*12,j*12,12,12)},rays(){for(let i=0;i<12;i++){const a=i*Math.PI/6;P(B,[[48,30],[48+90*Math.cos(a),30+90*Math.sin(a)],[48+90*Math.cos(a+.262),30+90*Math.sin(a+.262)]])}},lozenge(){P(D,[[48,1],[95,30],[48,59],[1,30]]);P(B,[[48,7],[85,30],[48,53],[11,30]])}})[p.fl||'solid']()}
const flagCache=new Map();
function flagImg(p){const key=[p.flag,p.f2,p.f3,p.fl,p.fs,p.emb,p.ec,p.ez,p.ep,p.px].join('|');let v=flagCache.get(key);if(v)return v;if(flagCache.size>150)flagCache.clear();v=document.createElement('canvas');v.width=288;v.height=180;const c=v.getContext('2d');c.scale(3,3);
 c.beginPath();const s=p.fs||'rect';if(s==='rect')c.rect(0,0,96,60);if(s==='swallow'){c.moveTo(96,0);c.lineTo(0,0);c.lineTo(24,30);c.lineTo(0,60);c.lineTo(96,60)}if(s==='pennant'){c.moveTo(96,0);c.lineTo(0,30);c.lineTo(96,60)}
 if(s==='wavy'){c.moveTo(96,0);c.lineTo(10,0);for(let i=0;i<5;i++)c.arc(10,6+i*12,6,-Math.PI/2,Math.PI/2,true);c.lineTo(96,60)}
 if(s==='torn'){c.moveTo(96,0);[[6,0],[14,7],[2,13],[17,20],[26,23],[9,28],[0,35],[15,39],[5,46],[20,51],[8,60],[42,60],[45,53],[50,60],[96,60]].forEach(q=>c.lineTo(...q));c.closePath();c.moveTo(43,14);c.arc(38,14,5,0,7,true)}
 c.clip();layoutOn(c,p);const k=+(p.ez||1),[x,y,r]={mid:[p.fs==='pennant'?66:48,30,20],mast:[76,30,15],corner:[76,17,11]}[p.ep||'mid'];if(p.emb!=='noemb')emblem(c,p.emb,x,y,r*k,p.ec||'#fff',p.flag);
 if(p.px)for(let i=0;i<p.px.length;i++){const q=p.px.charCodeAt(i)-97;if(q>=0){c.fillStyle=COL[q];c.fillRect(i%GW*4,(i/GW|0)*4,4.15,4.15)}}flagCache.set(key,v);return v}
// Draws the flag flying left from (0,0), in slices so it ripples
function flyFlag(c,p,w,h,t){const im=flagImg(p),n=w>200?144:24,sw=288/n;for(let i=0;i<n;i++){const q=1-i/n,y=Math.sin(t*4+q*4)*h*.12*q;c.drawImage(im,i*sw,0,sw,180,-w+i*w/n,y,w/n+.6,h);}}
