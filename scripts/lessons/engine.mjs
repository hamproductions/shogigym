import { copyFileSync, existsSync, mkdirSync, readFileSync, renameSync } from 'node:fs'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

const require = createRequire(import.meta.url)
const folder = (path) => fileURLToPath(new URL(`../../${path}/`, import.meta.url))

function place(from, to) {
  if (existsSync(to) && readFileSync(from).equals(readFileSync(to))) return
  const draft = `${to}.${process.pid}`
  copyFileSync(from, draft)
  renameSync(draft, to)
}

export async function openEngine({ kp = false, model: name = 'tsuyoura-mini', hash = 32 } = {}) {
  setInterval(() => undefined, 1000)
  let engine
  if (kp) engine = await require('@mizarjp/yaneuraou.k-p')()
  else {
    const model = folder(`public/engines/${name}`)
    const cache = folder(`node_modules/.cache/${name}`)
    mkdirSync(cache, { recursive: true })
    place(`${model}yaneuraou.js`, `${cache}yaneuraou.cjs`)
    place(`${model}yaneuraou.wasm`, `${cache}yaneuraou.wasm`)
    engine = await require(`${cache}yaneuraou.cjs`)()
    for (const file of ['nn.bin', 'progress.bin']) engine.FS.writeFile(`/${file}`, readFileSync(model + file))
  }
  let listener = null
  engine.addMessageListener((line) => listener?.(line))
  const send = (command, terminator, onLine) =>
    new Promise((resolve) => {
      listener = (line) => {
        onLine?.(line)
        if (line.startsWith(terminator)) resolve()
      }
      engine.postMessage(command)
    })
  const options = ['Threads value 1', `USI_Hash value ${hash}`, 'USI_OwnBook value false']
  if (!kp) options.push('EvalDir value /', 'EvalFile value nn.bin', 'FV_SCALE value 24')
  await send('usi', 'usiok')
  for (const option of options) engine.postMessage(`setoption name ${option}`)
  await send('isready', 'readyok')
  return { post: (command) => engine.postMessage(command), send }
}
