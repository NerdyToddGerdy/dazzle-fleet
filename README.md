# Dazzle Fleet

Build a warship, arm it, paint it, hire a crew and take it into battle. Spend what you earn on repairs and upgrades, then sail again.

**Play:** https://nerdytoddgerdy.github.io/dazzle-fleet/

![A camouflaged warship in harbour](screenshot.jpg)

- Five hulls, nine weapons and a tech tree of 38 named parts that unlocks each new ship
- Real-time battles where you set range, targets and orders
- Fleet actions: sink the escorts and the flagship appears
- Thirteen story campaigns with scenes between battles
- Fleet Battles where your older ships sail beside you
- Submarine battles from both sides: hunt them with sonar, or be the one hiding
- Carrier strikes with squadrons you name, paint and upgrade
- Sail any ship you have ever built
- Six crew roles that level up, with higher wages to match
- Camouflage, bow art, rigging and a flag designer you can draw in

## Run it locally

There is no build step. Open `index.html` in a browser. Progress is saved in that browser. Settings can save the fleet to a file and load it back; the fleet it replaces is kept so it can be brought back.

| File | What it holds |
| --- | --- |
| `engine.js` | Game data, costs and the battle simulation |
| `navy.js` | Your fleet, its refits, and Fleet Battles |
| `story.js` | Campaign chapters, words and rewards |
| `flag.js` | Flag layouts, shapes and emblems |
| `draw.js` | Ships, weapons, sea and sky, drawn on canvas |
| `changelog.js` | Release notes shown in Settings. Add each release at the top; its version is the game's version |
| `deep.js` | Submarine and carrier upgrades, squadrons, and their art |
| `subs.js` | The two submarine battles |
| `planes.js` | The carrier battle |
| `deepui.js` | Screens and controls for those battles, and choosing a ship |
| `savefile.js` | The save file, and the checks on a file before it is loaded. Add any new save field here too |
| `ui.js` | Screens, controls, saving and the main loop |
