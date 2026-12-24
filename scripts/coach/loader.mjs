import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { createRequire, registerHooks } from 'node:module'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = fileURLToPath(new URL('../../', import.meta.url))
const SRC = `${ROOT}src`
const ts = createRequire(import.meta.url)('typescript')
const FACTS = 'virtual:english-move-facts'
const ENDINGS = ['', '.ts', '.tsx', '.mjs', '.js', '/index.ts', '/index.mjs', '/index.js']

const json = (path) => JSON.parse(readFileSync(path, 'utf8'))
const file = (path) => ENDINGS.map((ending) => path + ending).find((name) => existsSync(name) && statSync(name).isFile())
const asModule = (value) => ({ format: 'module', source: `export default ${JSON.stringify(value)}`, shortCircuit: true })
const parts = () => Object.fromEntries(readdirSync(`${SRC}/locales/parts`).map((name) => [name, json(`${SRC}/locales/parts/${name}`)]))

function compile(path) {
  const code = readFileSync(path, 'utf8')
    .replace(/import\.meta\.glob<Part>\([^\n]*?\}\)/, () => `(${JSON.stringify(parts())} as any)`)
    .replace(/import\.meta\.env/g, '({} as any)')
    .replace(/import\.meta\.glob(<[^(]*>)?\(/g, '((..._: any[]) => ({} as any))(')
  return ts.transpileModule(code, { compilerOptions: { target: 'ES2022', module: 'ESNext', jsx: 'react-jsx' }, fileName: path }).outputText
}

registerHooks({
  resolve(name, context, next) {
    if (name === FACTS) return { url: FACTS, shortCircuit: true }
    const near = /^\.{1,2}\//.test(name) && context.parentURL?.startsWith('file:')
    const path = name.startsWith('@/')
      ? file(resolve(SRC, name.slice(2)))
      : name.startsWith('styled-system/')
        ? file(ROOT + name)
        : near && file(resolve(dirname(fileURLToPath(context.parentURL)), name))
    return path ? { url: pathToFileURL(path).href, shortCircuit: true } : next(name, context)
  },
  load(url, context, next) {
    if (url === FACTS) return asModule(json(`${SRC}/locales/en.json`).moveFacts)
    if (!url.startsWith('file:') || url.includes('node_modules')) return next(url, context)
    const path = fileURLToPath(url)
    if (path.endsWith('.json')) return asModule(json(path))
    return /\.tsx?$/.test(path) ? { format: 'module', source: compile(path), shortCircuit: true } : next(url, context)
  },
})

globalThis.localStorage ??= { getItem: () => null, setItem() {}, removeItem() {}, length: 0, key: () => null }
