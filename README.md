# The Last Lighthouse Keeper

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/muhamadfajar160299-ctrl/last-lighthouse-keeper/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/muhamadfajar160299-ctrl/last-lighthouse-keeper/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

A point and click game about a young keeper's apprentice, on the evening a storm comes in off the water. The lamp is still dark, the lamp room door is locked, and the old keeper will not hand over the matches until the new lad proves he read the tide chart.

## How to play

Click a thing to walk to it and use it. The cursor names what each spot does before you click.

The lamp has to burn before the storm hits. Oil alone will not light it. Read the tide chart on the wall, answer the keeper's question right, and he gives you the matches. The brass key in your pocket opens the lamp room door. Every thing you do brings the storm one step nearer, and the keeper remembers what you did: what he says changes after you talk to him, after you read the chart, and after the lamp is lit.

Keys 1 to 5 pick a spot, Enter uses the last spot you pointed at, Escape puts an item away. Clicking an inventory item selects it; clicking it again puts it away.

## Running it

The game is plain static files under `game/`. Serve the folder with any static server and open `index.html` in desktop Chrome. It makes no network requests: the scene is painted on canvas, the sound is made with the Web Audio API, and there are no outside assets.

`main.ts` (Node 22, standard library only) hands the entry in: it copies `game/` and `screenshots/` to the output directory and writes `dossier.json` with `buildDossier` from `vendor/makefun-game.ts`.

## What is inside

- `game/js/state.js` holds the puzzle: flags, inventory, the keeper's memory, and the storm.
- `game/js/scene.js` paints the cottage at dusk: the window, the sea, the lighthouse and its beam.
- `game/js/hotspots.js` names the clickable spots and where the apprentice stands to use them.
- `game/js/dialogue.js` shows the lines and the keeper's questions.
- `game/js/inventory.js` draws the carried items and the strip that holds them.
- `game/js/audio.js` makes the wind and the lamp-lighting chime.
- `game/js/cursor.js` says what each spot does before you click it.
- `game/js/main.js` wires it together: input, walking, actions, and the win.

Entry for the [best point and click game](https://make.fun/bounty/best-point-and-click-game-20261206-2000) competition on make.fun.
