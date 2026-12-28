// What's new, in plain words for players. The newest release comes first, and its version is the game's version.
// Same shape as GerdQuest Calendar's src/changelog.ts: version, ISO date, a short headline, and what changed.
const CHANGELOG=[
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
