import { execFileSync } from 'node:child_process'
import { mkdirSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const site = process.argv[2] ?? 'http://localhost:5173'
const out = 'public/look'
const browser = (...args) => execFileSync('agent-browser', ['--session', 'build-look', ...args], { encoding: 'utf8', maxBuffer: 1 << 28 })

const views = [
  [1280, 800],
  [390, 844],
]

for (const folder of [out, 'public/previews/pieces']) mkdirSync(folder, { recursive: true })
try {
  for (const [width, height] of views) {
    browser('open', `${site}/dev/look`)
    browser('set', 'viewport', String(width), String(height), '1')
    browser('open', `${site}/dev/look`)
    browser('wait', '--fn', 'typeof window.buildLook === "function"')
    const files = JSON.parse(JSON.parse(browser('eval', 'localStorage.clear(); buildLook().then((files) => JSON.stringify(files))')))
    for (const [name, content] of Object.entries(files)) {
      const file = join(out, name)
      writeFileSync(file, name.endsWith('.json') ? content : Buffer.from(content.slice(content.indexOf(',') + 1), 'base64'))
      console.log(`${name} ${Math.round(statSync(file).size / 1024)} KB`)
    }
  }
} finally {
  browser('close')
}
