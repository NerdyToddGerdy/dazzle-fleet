// What's new, in plain words for players. The newest release comes first, and its version is the game's version.
// Same shape as GerdQuest Calendar's src/changelog.ts: version, ISO date, a short headline, and what changed.
const CHANGELOG=[
 {version:'0.14.1',date:'2026-12-31',title:'Shipshape on phones',changes:[
  'The Set sail button stays on one line on a phone.']},
 {version:'0.14.0',date:'2026-12-31',title:'A copy to keep',changes:[
  'Save your fleet to a file from Settings, and load it back here or on another device.',
  'Before anything is replaced you see your fleet and the file’s side by side.',
  'Loaded the wrong file? The fleet you had is kept, and you can bring it back from Settings.']},
 {version:'0.13.2',date:'2026-12-30',title:'The way home',changes:[
  'A link at the foot of the harbour goes to the rest of the Nerdy Gerdy games.']},
 {version:'0.13.1',date:'2026-12-28',title:'Ship in sight',changes:[
  'Fixed: the status boxes could hide your ship in Submarine hunt, most of all on tablets and with the biggest ships.']},
 {version:'0.13.0',date:'2026-12-28',title:'Under the sea and in the air',changes:[
  'Submarine hunt: ping with sonar, listen for engines and drop depth charges on submarines hiding in the dark.',
  'Silent hunter: now you are the submarine. Torpedo supply ships, then dive and go quiet before the escorts find you.',
  'Carrier strike: launch fighters, dive bombers and torpedo planes against an enemy carrier group.',
  'Design your squadrons in Shipyard, under Carrier: six kinds of plane, any colours, markings, badges and names. Yes, one is a rubber duck.',
  'Choose which ship to sail in Missions, even your old corvette. Pick escorts for your carrier too.']},
 {version:'0.12.0',date:'2026-12-28',title:'Command a fleet',changes:[
  'Your older ships are back. Every ship you have outgrown now sails beside you in Fleet Battles, up to three at a time.',
  'Name them, paint them and choose their guns in Shipyard, under Your fleet.',
  'Give the fleet orders in battle: focus fire, spread out, or shield me.',
  'Climb the ranks from Lieutenant to Admiral of the Fleet. Refits have no top level, so there is always another rank to reach.']},
 {version:'0.11.0',date:'2026-12-28',title:'Ten more voyages',changes:[
  'Ten new campaigns with 48 battles, for 13 in all. Each one opens when you finish the one before it.',
  'New friends and old enemies, plus rain and northern lights.',
  'Every new campaign has its own bow badge to win, from a compass to a sunrise.',
  'Campaign strength no longer climbs forever, so every story can be won however far you have sailed.']},
 {version:'0.10.0',date:'2026-12-28',title:'One long voyage',changes:[
  'Campaigns are now sailed in one go, with no harbour and no repair yard between battles.',
  'Lose, retreat or give up, and the story starts again from chapter 1.',
  'Damage follows you from battle to battle. Your crew still patches almost half the hull at sea after each win.',
  'Closing the game is safe. A voyage picks up at the chapter you were on.']},
 {version:'0.9.0',date:'2026-12-28',title:'Tales of the coast',changes:[
  'New Campaign tab: three stories told over 15 battles, separate from the quick battles in Missions.',
  'A short scene sets up every battle, with its own sky and weather and a word from your crew.',
  'Stop after any chapter and carry on later. Your crew patches part of the hull between chapters.',
  'Finish a campaign to win coins and bow art that money can’t buy.']},
 {version:'0.8.0',date:'2026-12-28',title:'The tech tree',changes:[
  'The Shipyard is now a tech tree. Every ship has its own named parts, from 4 on the corvette to 11 on the dreadnought.',
  'Parts connect from top to bottom: fit one to open the parts below it.',
  'Fit every part on your ship to unlock the next one. Parts stay with you on every later ship.',
  'Tap any ship in the line to look ahead at its tree.',
  'Already playing? You keep your ship and every upgrade you paid for, and the matching parts are already fitted.',
  'Ships have real lighting and shadows: sunlit bows, rounded funnels, shaded walls and a shadow on the water. After dark, the windows glow.']},
 {version:'0.7.0',date:'2026-12-28',title:'A bigger paint locker',changes:[
  'Save up to 12 designs under Paint → Saved, up from three. Designs you already saved are still there.',
  'Delete a design you no longer want to free its slot.']},
 {version:'0.6.1',date:'2026-12-28',title:'Steady as she goes',changes:[
  'Fixed: a fleet’s flagship shook as it sailed in. Ships now rock gently however fast they move.']},
 {version:'0.6.0',date:'2026-12-28',title:'Day or night',changes:[
  'Choose light or dark in Settings, under Appearance, or let the game match your device.',
  'The harbour follows along: sunshine in light, moonlight in dark.']},
 {version:'0.5.0',date:'2026-12-28',title:'A place for settings',changes:[
  'The new Settings menu at the top right holds the sound switch, these release notes and New game.',
  'Opening Settings during a battle pauses it.',
  'New game has moved here from Paint → Saved.']},
 {version:'0.4.0',date:'2026-12-28',title:'Open to everyone',changes:[
  'Dazzle Fleet has its own page, and anyone can play it free with no account.']},
 {version:'0.3.0',date:'2026-12-27',title:'Fleet battles',changes:[
  'A fourth mission, Fleet action: face two or three escorts at once, then their flagship.',
  'Choose which enemy to attack by tapping it on the water or using the buttons below.',
  'If you lose to a fleet, you’re still paid for each escort you sank.']},
 {version:'0.2.0',date:'2026-12-27',title:'Fly your own flag',changes:[
  'Design your flag from 16 layouts, 15 emblems and five shapes, or draw on it by hand.',
  'Seven more camouflage patterns, four new kinds of bow art, and rigging: signal flags, bunting, gulls and festoon lights.',
  'Paint the tower, guns, waterline, funnel band, smoke, lettering and shell tracers in any colour.',
  'Undo, Random, and three slots to save your favourite designs.']},
 {version:'0.1.0',date:'2026-12-27',title:'First voyage',changes:[
  'Build a warship from five hulls and nine weapons, and take it into battle.',
  'Earn coins to repair and upgrade your ship and paint it your way.',
  'Hire crew who level up. Better crew cost more.']}];
const VERSION=CHANGELOG[0].version;
