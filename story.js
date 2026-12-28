// Campaigns: a story told in chapters, each one a scene and then a battle. Kept apart from the quick battles in Missions:
// story wins pay coin and experience but never move the player to new waters.
// A chapter: {name, sky, fx, text, who, line, foe, plus, n, ships, open}
//   text and line may use {ship}. n = escorts beside foe (none means a duel); open = the flagship is there from the start.
//   plus = how far above the campaign's own strength this fight is. Ids and chapter order are saved, so only add to the end.
const CAST={quill:{name:'Harbourmaster Quill',role:'captain',s:41},pip:{name:'Pip Ibarra, lookout',role:'spotter',s:12},okafor:{name:'Chief Engineer Okafor',role:'engineer',s:77},
 solberg:{name:'Doctor Solberg',role:'purser',s:23},varga:{name:'Commodore Varga',role:'captain',s:9},reyes:{name:'Gunner Reyes',role:'gunner',s:58}};
const CAMPAIGNS=[
{id:'lantern',name:'The Lantern Thief',min:1,prize:'lantern',about:'Harbour lights are going out along the coast, and ships are running onto the rocks. Someone is getting rich from it.',ch:[
 {name:'Dark Harbour',sky:'night',foe:'Night Tax',plus:0,text:'The lighthouse went dark at midnight. By one o’clock a stranger was slipping out of the harbour with no lamps lit and something heavy under canvas.',who:'quill',line:'That’s our lamp on their deck. You’re the only ship with steam up, {ship}. Go!'},
 {name:'Wreckers’ Reef',sky:'dusk',n:1,foe:'Rust Viper',ships:['Copper Wasp'],plus:0,text:'The Night Tax’s logbook names a meeting place: a reef where three merchant ships were lost this month. Two wreckers are picking over the latest one.',who:'pip',line:'There’s a light on the rocks, right where no light should be. That’s how they lure them in.'},
 {name:'False Lights',sky:'storm',fx:'fog',foe:'Sea Jackal',plus:1,text:'Fog rolls in thick as wool. A lamp blinks ahead, then another behind. One of them is a friendly port. The other has guns.',who:'okafor',line:'Port lamps don’t move, Captain. That one just did.'},
 {name:'The Bone Lantern',sky:'night',n:2,foe:'Bone Lantern',ships:['Grim Tide','Black Gannet'],plus:1,text:'Out past the last buoy, every stolen lamp on the coast burns from the masts of one ship. Her captain has seen you, and isn’t running.',who:'quill',line:'Bring our lights home, {ship}. Every sailor on this coast is counting on you.'}],
 end:{name:'Home by Lamplight',sky:'dusk',port:1,text:'One by one the lamps go back up, and the coast glows from end to end. That night, eleven ships that had been waiting at sea come safely in.',who:'quill',line:'We’ve painted a lantern for your bow. Wherever you sail now, they’ll know who lit the way.'}},
{id:'winter',name:'The Winter Convoy',min:8,prize:'polestar',about:'A town in the far north is frozen in and out of medicine. The only way through is a sea full of raiders.',ch:[
 {name:'Last Ship North',sky:'day',foe:'Red Kestrel',plus:0,text:'The hold is packed with medicine for the town of Hallow Sound. You’re barely out of harbour when a raider turns to follow.',who:'solberg',line:'Four hundred people are waiting on those crates. Please don’t let anyone shoot at them.'},
 {name:'The Toll Takers',sky:'storm',n:2,foe:'Storm Usurer',ships:['Iron Widow','Salt Reaper'],plus:0,text:'Three ships block the strait and signal the price of passage: half your cargo. The doctor reads the message twice, then tears it up.',who:'reyes',line:'I’ve got a different payment ready. It’s already loaded.'},
 {name:'Ice Fever',sky:'ice',fx:'snow',foe:'Cold Harrow',plus:0,text:'The sea turns white and the rails grow teeth of ice. A grey shape breaks through the snow, close enough to hear her engines.',who:'okafor',line:'The boilers hate this cold as much as I do. Keep her moving or she’ll freeze where she sits.'},
 {name:'Ambush at Hallow Sound',sky:'ice',fx:'snow',n:1,open:1,foe:'Ash Leviathan',ships:['Hollow Crown'],plus:0,text:'You can see the town’s chimneys now. So can the two warships waiting on either side of the channel.',who:'pip',line:'They knew we were coming, Captain. Somebody told them our route.'},
 {name:'The Drowned King',sky:'night',fx:'snow',n:2,foe:'Drowned King',ships:['Grim Tide','Black Gannet'],plus:1,text:'The medicine is ashore, but the raiders’ leader has sealed the bay behind you. Along the frozen quay, the whole town has come out to watch.',who:'solberg',line:'They’re lighting candles for us, all four hundred of them. Let’s not keep them out in the cold.'}],
 end:{name:'The Thaw',sky:'ice',port:1,text:'The bay opens, and by morning the fever is breaking. In the wreck’s safe you find your own route, written on navy paper and signed with a crown.',who:'solberg',line:'The town has named a star after {ship}. They’d like you to wear it on your bow.'}},
{id:'crown',name:'The Hollow Crown',min:16,prize:'crown',about:'The navy paper leads home. An admiral wants to be king, and has been building a ship to make it so.',ch:[
 {name:'Friendly Fire',sky:'day',foe:'Iron Widow',plus:0,text:'You bring the signed orders to Commodore Varga. Before the ink can be checked, a navy ship opens fire on you in your own waters.',who:'varga',line:'That’s one of ours. Admiral Strand must have turned the whole squadron. Defend yourself, {ship}!'},
 {name:'The Paper Fleet',sky:'dusk',n:3,foe:'Storm Usurer',ships:['Copper Wasp','Night Tax','Sea Jackal'],plus:0,text:'Strand’s supply ships carry steel plate, far more than any normal warship needs. Follow the steel and you’ll find the shipyard.',who:'reyes',line:'Nobody guards scrap metal with four ships. Whatever they’re building, it’s big.'},
 {name:'A Friend’s Colours',sky:'storm',fx:'fog',foe:'Red Kestrel',plus:0,text:'A ship you’ve sailed beside for years comes out of the fog and swings her guns towards you. No signal. No greeting.',who:'pip',line:'I know that crew, Captain. Aim for her engines if you can. Maybe they’ll thank us tomorrow.'},
 {name:'Fire in the Shipyard',sky:'ember',fx:'ember',n:1,open:1,foe:'Ash Leviathan',ships:['Rust Viper'],plus:0,text:'The hidden shipyard is burning, set alight by its own workers. In the smoke, two guard ships are covering something enormous as it leaves the dock.',who:'okafor',line:'I’ve seen dreadnoughts, and that is no dreadnought. That’s a floating castle.'},
 {name:'The Long Night',sky:'night',n:3,foe:'Last Argument',ships:['Cold Harrow','Black Gannet','Salt Reaper'],plus:1,text:'Strand’s fleet stands between you and the capital. Behind you, ship after ship lights a lantern at the mast. The whole coast has come.',who:'quill',line:'You brought our lights home once. Did you think we’d let you do this alone?'},
 {name:'The Hollow Crown',sky:'ember',fx:'ember',n:2,foe:'Hollow Crown',ships:['Bone Lantern','Drowned King'],plus:1,text:'Dawn comes up red over the capital. Strand’s giant fills the harbour mouth, flying a crown that no one gave.',who:'varga',line:'One ship can end this before the city wakes. I’d trust no other but {ship}.'}],
 end:{name:'No King But the Sea',sky:'day',port:1,text:'The Hollow Crown goes down as the bells begin to ring. Strand is taken off a lifeboat, still holding the hat. The squadron comes home under its own flag.',who:'varga',line:'They asked who should wear the crown now. I told them to paint it on your bow and get back to work.'}}];
const camp=id=>CAMPAIGNS.find(c=>c.id===id),campOpen=(S,i)=>i===0||!!S.story.done[CAMPAIGNS[i-1].id];
// Strength is set when a campaign begins and stays put, so upgrading your ship always helps.
const campBase=(S,c)=>S.story.run[c.id]?.base??Math.max(c.min,S.stage-1);
const campPrize=(S,c)=>Math.round(payFor(campBase(S,c),c.ch.length*.6)*(S.story.done[c.id]?.5:1)/10)*10;
const STORYOPEN={hp:.5,dps:.42};
// A campaign is sailed in one go: a run lasts until it is won, lost or given up, with no harbour in between.
// PATCH is the share of the hull the crew mends at sea after each win, the only repair there is on the way.
const PATCH=.45;
function campBegin(S,id){S.story.run={[id]:{ch:0,base:Math.max(camp(id).min,S.stage-1),sweep:1}}}
const campNow=S=>Object.keys(S.story.run).find(id=>camp(id)&&S.story.run[id].ch<camp(id).ch.length);
function storyCon(S,id,ch){const c=camp(id),q=c.ch[ch],st=campBase(S,c)+q.plus,sd=CAMPAIGNS.indexOf(c)*7919+ch*613+17,n=q.n||0,lv=st<3?.8:1,last=ch===c.ch.length-1,o=q.open?STORYOPEN:null;
 const scale=(f,h,d)=>({...f,max:Math.round(f.max*h),mul:f.mul*d}),flag={...scale(makeFoe(st,sd,lv,!!n||last),n?(o?o.hp*1.2:FLEET.flagHp):1,n?(o?o.dps*1.1:FLEET.flagDps):1),name:q.foe};
 const esc=Array.from({length:n},(_,i)=>({...scale(makeFoe(st,sd+(i+1)*53,lv,false,-1),(o?o.hp:FLEET.hp)/n,(o?o.dps:FLEET.dps)/n),name:q.ships[i],paint:{...flag.paint,bow:'none',pat:i%2?'plain':'stripe'}}));
 return{kind:q.name,story:id,ch,last,open:!!q.open,sky:q.sky,fx:q.fx,stage:st,pay:payFor(st,n?1.4:1.1),foe:flag,fleet:n?[...esc,flag]:undefined}}
// After a story battle. A win moves the story on; anything else ends the campaign.
function storySettle(S,con,won,o){const c=camp(con.story),r=S.story.run[con.story];if(!r||r.ch!==con.ch)return;
 if(!won){S.story.run={};return}
 if(!con.last){r.ch++;const h=S.hp;S.hp=Math.min(maxHp(S),Math.round(S.hp+maxHp(S)*PATCH));o.patched=S.hp-h;return}
 o.prize=campPrize(S,c);S.coins+=o.prize;o.first=!S.story.done[c.id];S.story.done[c.id]=(S.story.done[c.id]||0)+1;S.story.run={};if(!S.own.includes(c.prize))S.own.push(c.prize)}
