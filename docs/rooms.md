# Rooms

Updated 2026-12-24. The two 3D looks with a room are `traditional` (tatami room in the morning) and `casual` (night room). The saved setting names are unchanged. Rules for the code are in `CLAUDE.md` under "3D rendering"; this page explains how a room is built, what it may cost and how to test it.

## How a room is built

Everything is three.js code. There is no modelling tool, no baked light and no model download. The tatami room downloads its sky pictures; the night room downloads no picture at all.

| Part                     | File                                                   | What it does                                                                                                                                                                                                                                                                                         |
| ------------------------ | ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Loader                   | `src/rendering/board3d/surroundings.ts`                | Imports the room module on the first tilt or look-around, or three seconds after the board when idle.                                                                                                                                                                                                |
| Entry                    | `src/rendering/rooms/traditional.ts`, `casual.ts`      | Light values, shadow blocks, cutaway rules, sky. Room parts live in `washitsu/` and `yoru/`.                                                                                                                                                                                                         |
| Kit                      | `src/rendering/rooms/kit.ts`                           | `box`, `lathe`, `tube`, `add`. Sizes are metres with the board centre at the origin and the floor at `y = 0`. Every part gets a `Look` (detail tile, tile size, tint, gloss, flags). All parts of one cutaway group merge into one mesh.                                                             |
| Tiles                    | `src/rendering/rooms/tiles.ts`, `tiles/`               | Small tiling detail (rush weave, cloth, wood grain, plaster, paper, moss, stone) drawn in code in a worker: seven layers at 1024 px, five at 512 px. The fourth channel is height, used for bump and for the direction shimmer of mats and cloth. A 512 px soft layer adds stains and the sun spots. |
| Light                    | `src/rendering/rooms/shader.ts`, `material.ts`         | One shader for the whole room: tile x vertex tint x light. Light is computed, not stored: paper doors as area lights, the sun through the open doors with eave and leaf shadows, two-tone ambient light, darkness in corners and towards the ceiling, soft contact shadows from a list of boxes.     |
| Shadows of moving things | `rooms/build.ts` (`liveBlocks`), `washitsu/shadows.ts` | Board, stands and seated characters are boxes in the same list, read every frame. The floor of the room takes no real-time shadow. Pieces keep their real-time shadow on the board.                                                                                                                  |
| Cutaway                  | `src/rendering/rooms/cutaway.ts`                       | Each wall group hides when the camera is outside it. The sky is a dome that follows the camera; the visible sector is a second, sharper picture.                                                                                                                                                     |
| Furniture                | `src/rendering/board3d/furniture/`                     | Board with end grain, carved legs, piece stands for the floor (`stands.ts`) and for the table (`lowStand.ts`), night table, clock table, arm rests, piece box. Board, legs and stands are lit by the scene; the rest belongs to the room.                                                            |
| First-load floor         | `src/rendering/roomFloor.ts`                           | The floor that is there before the room loads and in the top view. It draws the same mats and the same soft shadows into canvas pictures, so the top view barely changes when the room arrives. The room hides it.                                                                                   |

Vertex paint (`ao`, `paint`, `shade` options of the kit) carries darkness under and inside things. Flags on a look: `RECEIVER` takes contact shadows, `PAPER` glows with the light behind it, `CLOTH` has no highlight and a soft edge sheen, `FOLIAGE` is lit from both sides, `SWAY` moves with the breeze.

Life in the room (leaf shadows, leaves, steam, the cat) runs from one clock in `build.ts`. It advances only while the camera has moved in the last nine seconds, the page is visible, the view is not the top view and reduced motion is off. Because the clock is a material value, `picture.ts` sees the change and draws; nothing else needs to be recorded there.

`startRoom` owns the memory of a room. When a room is left, also halfway through building, it frees every mesh of the kit and everything the room added below `holder` or `root` while `ready` ran: geometry, materials and all textures, including those in shader values. A room only returns a function from `ready` for other things, such as showing a hidden object again. Objects added later than `ready` must be freed by the room itself.

A room that fails to build never stops the board: `startRoom` frees what it had, shows the floor again and ends its tile worker, and `surroundings.ts` tries again after ten seconds, three times in all. Work that can fail, such as asking for a canvas, belongs into a model step or `ready`, not into `buildRoom` itself. Leaving a room ends its tile worker at once. Reduced motion is asked in every tick, so a change of the setting counts immediately.

## Seat, camera and the whole screen

| Part           | File                                           | What it does                                                                                                                                                                                             |
| -------------- | ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Views          | `src/rendering/board3d/seatView.ts`, `pose.ts` | Where the eye is for each view, screen and kind of room, and which one fits the place.                                                                                                                   |
| Canvas         | `src/rendering/board3d/stage.ts`               | Fills the app; the lens is shifted so that the board stays in its own place.                                                                                                                             |
| Looking around | `src/rendering/board3d/around.ts`              | Turn, zoom and move as an offset to the chosen view. Drag on free space turns, wheel or two fingers zoom, right button or two fingers move, double tap on free space, key 0 or the arrow button go back. |
| Buttons        | `src/app/stage/CameraButtons.tsx`              | Hide all bars (H), next view (T), back.                                                                                                                                                                  |

`hold` in `VIEWS.seat` is the top of the hair of the person opposite: it stays `at` pixels below the upper edge. When people sit lower or higher, change `hold` or `across.low`, not the lens.

Frame times on the shared Tesla T4 on 2026-12-25, middle of 60 frames drawn one after another. "Stage only" is the same scene drawn as large as the board's place, as before.

| Room          | Screen          | Stage only | Seat    | Tilted  | Above  |
| ------------- | --------------- | ---------- | ------- | ------- | ------ |
| `sakura`      | 1440 x 900 at 2 | 7.6 ms     | 9.2 ms  | 7.6 ms  | 5.7 ms |
| `traditional` | 1440 x 900 at 2 | 8.9 ms     | 9.8 ms  | 8.8 ms  | 4.9 ms |
| `casual`      | 1440 x 900 at 2 | 7.9 ms     | 10.8 ms | 7.4 ms  | 5.9 ms |
| `momiji`      | 1440 x 900 at 2 | 11.2 ms    | 14.9 ms | 11.1 ms | 8.0 ms |
| `sakura`      | 390 x 844 at 3  | 7.2 ms     | 5.9 ms  | 5.9 ms  | 4.1 ms |
| `traditional` | 390 x 844 at 3  | 7.7 ms     | 7.7 ms  | 6.8 ms  | 4.9 ms |
| `casual`      | 390 x 844 at 3  | 7.4 ms     | 6.8 ms  | 6.0 ms  | 3.7 ms |
| `momiji`      | 390 x 844 at 3  | 7.3 ms     | 8.0 ms  | 8.2 ms  | 5.5 ms |

The stage was always drawn first, so its numbers include warming up; differences under 2 ms mean nothing.

## Adding to a room

1. Add a look in `washitsu/looks.ts` or `yoru/looks.ts`. Reuse a tile before drawing a new one; a new fine tile costs 5.6 MB of graphics memory.
2. Build the part with the kit inside one of the room's part functions. Give it the cutaway group it belongs to (`px`, `nx`, `pz`, `nz`, `up`, `items`, `floor`, `garden`, `veranda`, `tall`).
3. If it stands on the floor near the board, add a box to `blocks` in the entry file, and to the room's own arena in `src/rendering/board3d/arena.ts` so flying pieces bounce off it. An arena has boxes to lie on, pits (the hearth), walls to bounce off and the limits of the room; a new room needs one.
4. Keep `src/utils/roomMetrics.ts` in step with the room size.

## Budgets and what the rooms cost

Measured on this Mac (M2 Pro, Metal, headless Chrome, 1600 x 1000 at ratio 2) on 2026-12-24.

|                                         | Budget      | Tatami room                                                                                         | Night room                                                                                 |
| --------------------------------------- | ----------- | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Download                                | 4 MB        | 0.73 MB (two sky pictures) plus 0.17 MB for the scroll's font files                                 | no picture; 35 KB script for the room                                                      |
| Triangles                               | 150,000     | 88,714                                                                                              | 89,267                                                                                     |
| Draw calls                              | 60          | 13 for the room; 56 to 60 per frame with board, pieces and their shadow pass                        | 15 for the room; 54 per frame with board, pieces and their shadow pass                     |
| Graphics memory                         | 90 MB       | about 77 MB by size of textures and buffers (tiles 46, geometry 16, sky 9, soft layer and scroll 6) | about 62 MB (textures 47, geometry 14)                                                     |
| First tilt to finished room             | about 1.5 s | 0.93 to 1.17 s, first and later visits alike                                                        | 1.26 to 1.55 s, measured while the Mac was heavily loaded                                  |
| Longest block of the page while loading | none        | 50 to 58 ms                                                                                         | 104 to 169 ms, same load, measured before the sky was painted in bands; not measured again |
| Frame time while turning                | as before   | 16.7 ms, the display's limit, also at 390 x 844 ratio 3                                             | 16.7 ms, the display's limit; the same at 390 x 844 ratio 3                                |

The triangle counts are from the final build. Board, legs and both stands add 11,030 triangles to the scene.

### On the test machine with a Tesla T4 (not comparable with the table above)

Measured on 2026-12-24, 1600 x 1000 at ratio 2, on a shared Colab machine with 8 cores and a load of 12 to 25 from builds and other browsers. These numbers show that the rooms work there, not how fast they are.

|                                  | Tatami room                                            | Night room                                      |
| -------------------------------- | ------------------------------------------------------ | ----------------------------------------------- |
| First tilt to finished room      | 3.8 to 4.2 s, of which 3.5 to 3.8 s wait for the tiles | 8.3 s, of which 7.6 to 7.9 s wait for the tiles |
| Longest block of the page        | 175 to 190 ms                                          | 336 to 500 ms                                   |
| Frame time while turning, median | 50 ms                                                  | 50 ms                                           |
| Draw calls per frame             | 55                                                     | 54                                              |
| Triangles per frame              | 141,442                                                | 137,239                                         |

The longest block has not been measured again on the Mac since the sky is painted in bands.

The load time is the tile drawing in the worker (0.9 s on the Mac). The room parts are built in turns during that time and added over several frames. A press waits for the model step that is running, so keep steps short: the longest one of the traditional room takes 20 ms on the Mac.

### Spring room (`sakura`, folder `haru/`)

Measured on 2026-12-24 on a shared Colab machine (Tesla T4, 1600 x 1000 at ratio 2), not on the Mac. Do not compare its times with the table above.

- Download: 49 KB of scripts, no picture.
- Triangles: 146,408 with all walls (kit 77,695, blossom cards 58,474, petals 6,480, koi 1,935, sky 960, water 864). The pond draws 105,341 of them a second time for its reflection when the camera moves.
- Draw calls: 16 for the room, three of them for the reflection; 60 per frame with board, pieces and their shadow pass. The board side alone takes 44.
- Graphics memory: about 77 MB (textures 58, geometry 15, reflection buffers 3).
- Leak check: `.cache/swarm/audit/rooms/finish/leak3.sh` changes between the rooms twelve times, then eight times in haste, then twice more, and counts live WebGL textures and buffers. Each room must return to its own count every time (2026-12-24, final furniture: night room 100 textures and 253 buffers, tatami room 102 and 256, whole scene). On a busy machine a room takes up to 16 s; a shorter limit reports rooms that are only late as missing.
- Longest block and frame time are open: the machine was overloaded (longest block 107 to 541 ms, frame median 50 to 133 ms). Measure both on the Mac.
- `.cache/swarm/audit/rooms/haru-split.sh` counts draw calls and triangles by part of the picture.
- Noise in a sky shader needs a hash on whole numbers. The usual `fract(sin(...))` showed hard rectangles in the clouds on the NVIDIA card.

### Autumn room (`momiji`, folder `aki/`)

Measured on 2026-12-25 on the same shared Colab machine (Tesla T4, load 9 to 25), not on the Mac. Do not compare its times with the first table.

- Download: 85 KB of scripts (35 KB compressed), no picture. 21 KB of it is shared with the tatami room.
- Triangles: 142,766 with all walls (kit 95,540, leaves 44,854). About 205,000 per frame with board, pieces and their shadow pass; the tatami room has 143,000.
- Draw calls: 56 per frame while turning, 53 from the seat, with board, pieces and their shadow pass.
- Graphics memory: 76 MB (textures 63, geometry 13). `aki/compact.ts` stores normals, tints and material values in small number types just before a mesh is shown.
- Longest block: 61 ms while the parts are built, then 159 and 123 ms for the first two drawn frames, 140 ms for the first task. An ordinary frame blocked for 65 to 100 ms there. The tatami room, measured at the same moment, had 350 ms.
- Frame time while turning, median: 67 and 100 ms, tatami room at the same moment 83 and 67 ms. Measure on the Mac.
- Leaves are built while the tiles are drawn, so the trees are never bare. Leaves, fire and the far view join one frame after another.
- Leaf edges use alpha to coverage and must keep the alpha of the picture (`blendDstAlpha: OneFactor`); otherwise the page shines through as pale fringes.
- Leak check: `momiji.sh` with `MODE=switch` and `momiji-haste.sh`, both in `.cache/swarm/audit/rooms/`. The whole scene returns to 95 textures and 252 buffers, also after eight hasty exits.

## Sound

Each room has a quiet sound of its own, computed in the browser: no recording, no download, no library. Code: `src/appearance/ambience/`.

- `settings/roomSound.ts` decides whether a room sounds (sound on, "Room sound" on, volume above 0, page visible, a look with a room) and loads the rest after the first tap or key. `ambience/index.ts` follows the settings, fades, changes rooms and lowers the sound by 4 dB for a third of a second whenever `playSound` runs.
- `rooms.ts` is the list per room: `beds` (wind, air, fire, kettle: coloured noise with slow swells) and `calls` (birds, water, crackle, crickets: `first` and `every` are ranges in seconds). `voices.ts` computes a new version of a call each time; `air.ts` computes new noise every four seconds. Nothing is looped.
- A sound is computed in script and played by one buffer source. Do not build calls from oscillators and filters: every live node costs more than the computing. One sound at most is computed per second, up to three seconds ahead.
- There is no wall clock in the night room: a regular tick is the one thing here that gets on the nerves.
- Level: 28 to 31 dB below a piece on the board (K-weighted, average of a minute against the loudest 125 ms of the piece). Single calls stay about 20 dB below it.
- Measured on 2026-12-25 on the shared Colab machine: 0.7 to 0.9 % of one core, at most 8 nodes, 0 nodes when silent. Longest single computation 24 ms there and 10 ms on the Mac (the cat, once in several minutes).
- Test: `PART=look zsh .cache/swarm/audit/sound/go.sh all.sh` renders every room, writes levels, spectrograms and listening files; `PART=cost` measures the cost; `live.sh` and `live2.sh` check the real app.

## Testing

- Build the shared test build with `.cache/swarm/audit/staging rendering/room`, then take pictures with `LOCAL=1 LOOK=real B=http://127.0.0.1:5186/shogigym/ .cache/swarm/audit/browser <name> zsh <steps>.sh`. Only `LOCAL=1` draws on a real graphics chip.
- In the test build `look <angle> <tilt> <distance> <height> <x> <z> <pause>` from `lib.sh` places the camera. The pause is the seventh value.
- `/view` has look-around on, so the room loads at once. Judge the first-load floor on `/play`.
- Clear the service worker and its caches before a capture, or the page shows the previous build.
- Judge mats and cloth at pixel ratio 2 in the tilt view.
- Leak check: `.cache/swarm/audit/rooms/finish/leak3.sh` changes between the rooms twelve times, then eight times in haste, then twice more, and counts live WebGL textures and buffers. Each room must return to its own count every time (2026-12-24, final furniture: night room 100 textures and 253 buffers, tatami room 102 and 256, whole scene). On a busy machine a room takes up to 16 s; a shorter limit reports rooms that are only late as missing.
- Count per graphics context. Four seconds after leaving for a flat look the app gives up the whole context, and its last 5 textures and 1 buffer (three.js defaults) go with it without a delete call. A plain counter shows them as a leak of 5 textures and 1 buffer per visit; they are not.
- First load against loaded room: `.cache/swarm/audit/rooms/finish/top.sh` takes both pictures, `compare.py` compares them by area. With the final furniture the mats left of the board differ by at most 6.5 percent (82 of 90 cells within 4). The piece box and the tray are not part of the first load and appear with the room.
- Failure: `fail.sh` refuses a canvas while a room is built. The board must go on drawing on the first-load floor, and the room must appear after the retry. `workers.sh` counts tile workers during quick changes; `flip.sh` throws the table over and lists pieces outside the room or in the air.
- Reduced motion: `still.sh` takes two pictures 1.6 s apart with and without the setting; with it no pixel may change.

## Pictures and their sources

| File                                     | Source                                                                                    | Licence                                                                                                     |
| ---------------------------------------- | ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `public/rooms/traditional/sky.webp`      | `public/sky/ninomaru_teien.jpg`, reduced to 1536 x 768                                    | CC0, "Ninomaru Teien" by Greg Zaal, Poly Haven (https://polyhaven.com/a/ninomaru_teien, checked 2026-12-24) |
| `public/rooms/traditional/sky-view.webp` | The same file, the sector seen from the room (1720 x 684 at the source's full resolution) | CC0, as above                                                                                               |
| `public/previews/rooms/*.webp`           | Screenshots of the four rooms from this app, shown in the choice of rooms                 | Own work; the tatami picture shows the CC0 sky above                                                        |
| Scroll text                              | Drawn in the app with the Yuji Syuku font already in the project                          | SIL Open Font License                                                                                       |

The night room uses no picture files. Its sky (`yoru/sky.ts`), the print of Mount Fuji on the wall (`yoru/picture.ts`, an own drawing, not a copy of a known print) and the town are drawn by code; the lettering on the print uses the Shippori Mincho B1 font already in the project (SIL Open Font License).

The spring room (`sakura`, `haru/`) and the autumn room (`momiji`, `aki/`) use no picture files and no downloads either: sky, blossoms, leaves, water, fire and tiles are drawn by code in the browser.

Everything else (tiles, door painting, cloth pattern) is drawn by the code in `src/rendering/rooms/tiles/`.
