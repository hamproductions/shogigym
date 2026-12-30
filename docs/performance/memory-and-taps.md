# Memory and taps

Updated 2026-12-24.

## Result

390 x 844, processor slowed down 4 times, old and new build in turn on the same machine, middle of three rounds, longest time the page was blocked after a tap:

|                                 | Before | After       |
| ------------------------------- | ------ | ----------- |
| First move of a game            | 632 ms | 192 ms      |
| Learn                           | 283 ms | 82 ms       |
| Leaving a lesson                | 262 ms | 117 ms      |
| Strategy page                   | 170 ms | 74 ms       |
| Strategy page, tab of lessons   | 104 ms | 51 ms       |
| Starting a lesson               | 102 ms | under 50 ms |
| Opening the app, processor time | 316 ms | 310 ms      |

Memory of the page, four page loads in a row with the engine started, then the app is left (all series in which every page had started its engine):

|                       | Before            | After                                  |
| --------------------- | ----------------- | -------------------------------------- |
| At the fourth load    | 1,360 to 1,376 MB | 314 to 875 MB, with one running engine |
| After leaving the app | 1,323 to 1,349 MB | 253 to 313 MB                          |

One page without a reload, 28 rounds in 6.5 minutes with 28 games and 84 changes of place: 766 to 794 MB from the second round on, no growth. A long run with many quizzes and cheat sheets in one page is still missing.

What cost the time, largest first: the first move opened the audio connection, which waits until the browser has started its audio process (0.3 to 1.5 s); the Learn page parsed the start position of every course before the progress index had arrived; scrolling to the top forced a layout in the middle of an update.

## Rules

- **The engine runs in a worker of its own** (`public/engines/host.js`, started by `src/utils/engineHost.ts`). Ending that worker frees the engine's memory at once. When the page itself starts the engine, its memory belongs to the page and stays until the browser collects it. Browsers keep pages a player has left for the back button, so four page loads added up to 1.4 GB. The host also takes the start of the engine off the page's thread.
- Safari before 16.4 has no workers inside workers. The host reports that and the engine starts in the page, as before.
- Nothing may ask the browser for layout or style in the middle of an update. `scrollPanelTop` waits for the next frame, and a board animation is ended through its own handle, never by searching the whole board.
- Course files that are asked for together announce themselves once (`loadCourses`). Every announcement draws the whole app again.
- `new AudioContext()` blocks the page until the browser's audio process runs. `enumerateDevices()` starts that process without blocking and without a prompt. `loadSounds` calls it once the app has settled or at the first touch, whichever comes first. During the start of the app it would compete with the board.
- The noise of the clacks is computed as soon as `loadSounds` has the code, one voice in each task (`draftClacks`). The press that plays the first clack only finishes what is still missing.
- A press comes before the building of the 3D board (`src/utils/pressFirst.ts`). From the finger going down until the answer is painted, 0.4 s at most, the unfinished board draws no picture and `nextTask` and the steps of a room do not go on. Long work that is cut into steps should wait for `pressFirst` between them. Not solved: on the finished board the characters wake up every few seconds in one block of 0.2 to 0.3 s (`wake` in `avatars/controller.ts`, processor slowed down 4 times), and a press in that moment waits for it.
- While today's exercise is on its way, only the first picture is shown (`data-arriving` on the shell). Without that the controls of the placeholder mode flash for half a second.
- `sideToMove` reads the position text. Parse a position only when its pieces are needed.

## Size of the engine

Default model, measured as WebAssembly memory: 572 MB with 4 threads and 64 MB hash (computer), 354 MB with 2 threads and 32 MB hash (phone). Each thread brings its own history tables, and the shared tables grow with the number of threads. This memory never shrinks while the engine runs. Fewer threads would save memory and cost playing strength.

## Measuring

- Keep the browser's page cache on when measuring page loads. With `--disable-features=BackForwardCache` the growth does not show.
- Measure the processes, not the JavaScript heap: the heap was 13 to 45 MB while the page held 1.4 GB.
- `Performance.enable` with `timeDomain: 'threadTicks'` counts the page's own processor time. Use it on a busy machine, where times on the clock differed by a factor of two for the same build.
- Slow the processor with `Emulation.setCPUThrottlingRate`, use real mouse input, and compare old and new builds on the same machine at the same time.
- Keep `joseki-practice:boot:v1` when measuring layout shifts of a returning player. It holds the place of the board from the last visit.
