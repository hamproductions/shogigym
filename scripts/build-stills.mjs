import { execFileSync } from 'node:child_process'
import { mkdirSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const site = (process.argv[2] ?? 'http://localhost:5173').replace(/\/$/, '')
const out = process.argv[3] ?? 'public/look/rooms'
const rooms = process.argv[4]?.split(',') ?? ['traditional', 'casual', 'sakura', 'momiji']
const session = process.env.SESS ?? 'build-look'
const browser = (...args) => execFileSync('agent-browser', ['--session', session, ...args], { encoding: 'utf8', maxBuffer: 1 << 28 })
const run = (code) => JSON.parse(browser('eval', code))

const VIEWS = [
  { view: 'computer', size: [1440, 900], angle: 'seat' },
  { view: 'phone', size: [390, 844], angle: 'seat' },
  { view: 'low', size: [844, 390], angle: 'seat' },
  { view: 'columns', size: [1440, 900], angle: 'above' },
  { view: 'sides', size: [1900, 800], angle: 'above', panel: true },
  { view: 'strips', size: [390, 844], angle: 'above' },
]

const SCENE = `const el=document.querySelector('.board3d');let s=null;for(let f=el&&el[Object.keys(el).find((k)=>k.startsWith('__reactFiber'))];f&&!s;f=f.return)for(let h=f.memoizedState;h&&typeof h==='object'&&'next' in h;h=h.next){const c=h.memoizedState?.current;if(c&&c.still&&c.pieces){s=c;break}}`
const standsAre = `const at=s.stands[0].stand.position;const stands=Math.abs(at.x)<0.01?'strips':Math.abs(at.z)<0.01?'columns':'sides';`

mkdirSync(out, { recursive: true })
const views = process.argv[5]?.split(',') ?? VIEWS.map(({ view }) => view)

for (const room of rooms)
  for (const { view, size, angle, panel } of VIEWS.filter(({ view }) => views.includes(view))) {
    browser('set', 'viewport', String(size[0]), String(size[1]), '1')
    browser('open', `${site}/favicon.svg`)
    const saved = {
      'joseki-practice:settings:v1': { lang: 'ja', environment: room, characters: true },
      'joseki-practice:angle:v1': { games: angle },
      'joseki-practice:panel:v1': { hidden: !!panel, side: true },
    }
    run(
      `(()=>{localStorage.clear();localStorage.setItem('joseki-practice:level:v1','rules');const all=${JSON.stringify(saved)};for(const k in all)localStorage.setItem(k,JSON.stringify(all[k]));return 1})()`,
    )
    browser('open', `${site}/play`)
    browser('wait', '--fn', `(()=>{${SCENE}return !!s&&s.room.whole()&&s.avatars?.ready()&&el.getAttribute('aria-busy')==='false'})()`, '--timeout', '60000')
    browser('wait', '4000')
    const shape = run(`(()=>{${SCENE}${standsAre}return s.angle==='seat'?s.seat:stands})()`)
    if (shape !== view) throw new Error(`${room} ${view}: the page shows ${shape}`)
    for (const board of [false, ...(angle === 'seat' ? [true] : [])]) {
      const picture = run(`(()=>{${SCENE}return s.still('${view}',${board})})()`)
      const file = join(out, `${room}-${view}${board ? '-start' : ''}.webp`)
      writeFileSync(file, Buffer.from(picture.slice(picture.indexOf(',') + 1), 'base64'))
      console.log(`${file} ${Math.round(statSync(file).size / 1024)} KB`)
    }
  }
browser('close')
