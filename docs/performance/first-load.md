# First load

Updated 2026-12-23. The rules for the code are in `CLAUDE.md` under "3D rendering"; this page is about results, measuring and traps.

## Result

Brand-new visit, production build, 20 Mbit/s and 40 ms per request, old and new build at the same time, middle of three runs:

|                           | Before       | After |
| ------------------------- | ------------ | ----- |
| PC, board visible         | 2.7 s        | 0.8 s |
| PC, can play              | 2.7 s        | 1.2 s |
| PC, live 3D board         | 2.7 s        | 3.1 s |
| Phone size, board visible | 3.1 s        | 0.6 s |
| Phone size, can play      | 3.1 s        | 1.0 s |
| Sent in total, browser    | up to 140 MB | 17 MB |

What cost the time, largest first: every optional file was downloaded for offline use behind the first visit, the app started twice because the page reloads once to become cross-origin isolated, the board waited for the 3D library or for pieces drawn on the device.

## Measuring

- Serve `build/client` the way GitHub Pages does: gzip, `max-age=600`, a 301 from `/play` to `/play/`, `404.html` for unknown paths, and **no** isolation headers. `vite preview` and `vite dev` send those headers, so the reload of a first visit never happens there.
- Build with full prerendering. `PRERENDER=min` leaves out `/play` and `/tsume`; they fall back to the 404 page, which has no first picture.
- Use a new browser profile per run. A first visit has two page loads, so record from the first one and keep the marks in `sessionStorage`.
- Run the old and the new build side by side and compare those. Absolute times doubled when the machine was busy.
- Watch every frame what the board area shows (`#boot-look svg`, `.app-board-scene svg [data-sq]`, `.board3d[aria-busy]`, `[data-board-host]`). That showed a wrong start position before the day's exercise, which no screenshot had caught.
- For play during loading, delay only the `Board3D-*.js` file and use real mouse input. Dispatched pointer events miss the second click.

## Traps

- Request blocking in the browser tool does not see requests that go through the service worker. Block them in the test server.
- The characters look unused in the top view, but their hands move the pieces there. They load after the AI engine and must stay.
- The engine keeps several hundred MB until its page stops it. `src/utils/engine.ts` shuts it down on `pagehide`; without that, quick reloads reached 4.2 GB.
- `BoardFlat`, `Board3D` and the first picture must agree on the box they draw in. Compare `getBoundingClientRect()` of `#boot-look svg` and `[data-board-host]`; they agreed within 0.5 px at five sizes. The bar heights for phones are constants in `src/boot/look.ts` and have to follow layout changes.
