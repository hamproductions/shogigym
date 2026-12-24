# Rooms

Updated 2026-12-24. The two 3D looks with a room are `traditional` (tatami room in the morning) and `casual` (night room). The saved setting names are unchanged. Rules for the code are in `CLAUDE.md` under "3D rendering"; this page explains how a room is built, what it may cost and how to test it.

## How a room is built

Everything is three.js code. There is no modelling tool, no baked light and no model download. A room downloads only its sky pictures.

| Part                     | File                                                   | What it does                                                                                                                                                                                                                                                                                         |
| ------------------------ | ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Loader                   | `src/rendering/board3d/surroundings.ts`                | Imports the room module on the first tilt or look-around, or three seconds after the board when idle.                                                                                                                                                                                                |
| Entry                    | `src/rendering/rooms/traditional.ts`, `casual.ts`      | Light values, shadow blocks, cutaway rules, sky. Room parts live in `washitsu/` and `yoru/`.                                                                                                                                                                                                         |
| Kit                      | `src/rendering/rooms/kit.ts`                           | `box`, `lathe`, `tube`, `add`. Sizes are metres with the board centre at the origin and the floor at `y = 0`. Every part gets a `Look` (detail tile, tile size, tint, gloss, flags). All parts of one cutaway group merge into one mesh.                                                             |
| Tiles                    | `src/rendering/rooms/tiles.ts`, `tiles/`               | Small tiling detail (rush weave, cloth, wood grain, plaster, paper, moss, stone) drawn in code in a worker: seven layers at 1024 px, five at 512 px. The fourth channel is height, used for bump and for the direction shimmer of mats and cloth. A 512 px soft layer adds stains and the sun spots. |
| Light                    | `src/rendering/rooms/shader.ts`, `material.ts`         | One shader for the whole room: tile x vertex tint x light. Light is computed, not stored: paper doors as area lights, the sun through the open doors with eave and leaf shadows, two-tone ambient light, darkness in corners and towards the ceiling, soft contact shadows from a list of boxes.     |
| Shadows of moving things | `rooms/build.ts` (`liveBlocks`), `washitsu/shadows.ts` | Board, stands and seated characters are boxes in the same list, read every frame. The floor of the room takes no real-time shadow. Pieces keep their real-time shadow on the board.                                                                                                                  |
| Cutaway                  | `src/rendering/rooms/cutaway.ts`                       | Each wall group hides when the camera is outside it. The sky is a dome that follows the camera; the visible sector is a second, sharper picture.                                                                                                                                                     |
| First-load floor         | `src/rendering/roomFloor.ts`                           | The floor that is there before the room loads and in the top view. It draws the same mats and the same soft shadows into canvas pictures, so the top view barely changes when the room arrives. The room hides it.                                                                                   |

Vertex paint (`ao`, `paint`, `shade` options of the kit) carries darkness under and inside things. Flags on a look: `RECEIVER` takes contact shadows, `PAPER` glows with the light behind it, `CLOTH` has no highlight and a soft edge sheen, `FOLIAGE` is lit from both sides, `SWAY` moves with the breeze.

Life in the room (leaf shadows, leaves, steam, the cat) runs from one clock in `build.ts`. It advances only while the camera has moved in the last nine seconds, the page is visible, the view is not the top view and reduced motion is off. Because the clock is a material value, `picture.ts` sees the change and draws; nothing else needs to be recorded there.

## Adding to a room

1. Add a look in `washitsu/looks.ts` or `yoru/looks.ts`. Reuse a tile before drawing a new one; a new fine tile costs 5.6 MB of graphics memory.
2. Build the part with the kit inside one of the room's part functions. Give it the cutaway group it belongs to (`px`, `nx`, `pz`, `nz`, `up`, `items`, `floor`, `garden`, `veranda`, `tall`).
3. If it stands on the floor near the board, add a box to `blocks` in the entry file, and to `arena()` in `src/rendering/board3d/effects.ts` so flying pieces bounce off it.
4. Keep `src/utils/roomMetrics.ts` in step with the room size.

## Budgets and what room 1 costs

Measured on this Mac (M2 Pro, Metal, headless Chrome, 1600 x 1000 at ratio 2) on 2026-12-24.

|                                         | Budget      | Tatami room                                                                                         |
| --------------------------------------- | ----------- | --------------------------------------------------------------------------------------------------- |
| Download                                | 4 MB        | 0.73 MB (two sky pictures) plus 0.17 MB for the scroll's font files                                 |
| Triangles                               | 150,000     | 81,830                                                                                              |
| Draw calls                              | 60          | 13 for the room; 56 to 60 per frame with board, pieces and their shadow pass                        |
| Graphics memory                         | 90 MB       | about 77 MB by size of textures and buffers (tiles 46, geometry 16, sky 9, soft layer and scroll 6) |
| First tilt to finished room             | about 1.5 s | 0.93 to 1.17 s, first and later visits alike                                                        |
| Longest block of the page while loading | none        | 50 to 58 ms                                                                                         |
| Frame time while turning                | as before   | 16.7 ms, the display's limit, also at 390 x 844 ratio 3                                             |

The load time is the tile drawing in the worker (0.9 s). The room parts are built in turns during that time and added over several frames.

## Testing

- Build the shared test build with `.cache/swarm/audit/staging rendering/room`, then take pictures with `LOCAL=1 LOOK=real B=http://127.0.0.1:5186/shogigym/ .cache/swarm/audit/browser <name> zsh <steps>.sh`. Only `LOCAL=1` draws on a real graphics chip.
- In the test build `look <angle> <tilt> <distance> <height> <x> <z> <pause>` from `lib.sh` places the camera. The pause is the seventh value.
- `/view` has look-around on, so the room loads at once. Judge the first-load floor on `/play`.
- Clear the service worker and its caches before a capture, or the page shows the previous build.
- Judge mats and cloth at pixel ratio 2 in the tilt view.
- Leak check: switch looks in the settings and count live WebGL textures and buffers; the tatami room returns to the same count every time.

## Pictures and their sources

| File                                     | Source                                                                                    | Licence                                                                                                       |
| ---------------------------------------- | ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `public/rooms/traditional/sky.webp`      | `public/sky/ninomaru_teien.jpg`, reduced to 1536 x 768                                    | CC0, Poly Haven (https://polyhaven.com/a/ninomaru_teien, address taken from the file name, not checked again) |
| `public/rooms/traditional/sky-view.webp` | The same file, the sector seen from the room (1720 x 684 at the source's full resolution) | CC0, as above                                                                                                 |
| Scroll text                              | Drawn in the app with the Yuji Syuku font already in the project                          | SIL Open Font License                                                                                         |

Everything else (tiles, door painting, cloth pattern) is drawn by the code in `src/rendering/rooms/tiles/`.
