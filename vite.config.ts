import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, realpathSync, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import pandacss from '@pandacss/vite'
import { reactRouter } from '@react-router/dev/vite'
import { build, defineConfig, type Connect, type Plugin } from 'vite'
import { basePath } from './scripts/build-target.ts'
import { compactJoseki, courseIndex } from './scripts/course-index.ts'
import { sharedPreviewPlugin } from './scripts/shared-preview-assets.mjs'

const crossOriginIsolation = {
  'Cross-Origin-Embedder-Policy': 'require-corp',
  'Cross-Origin-Opener-Policy': 'same-origin',
}

function renderVersion() {
  const root = fileURLToPath(new URL('.', import.meta.url))
  const hash = createHash('sha256').update(readFileSync(`${root}node_modules/three/package.json`))
  const add = (dir: string, content: boolean) => {
    for (const name of readdirSync(`${root}${dir}`, { recursive: true, encoding: 'utf8' }).sort()) {
      const file = `${root}${dir}/${name}`
      const stat = statSync(file)
      if (stat.isFile()) hash.update(name).update(content ? readFileSync(file) : String(stat.size))
    }
  }
  add('src/rendering', true)
  add('src/appearance', true)
  add('public/pieces', false)
  add('public/boards', false)
  return hash.digest('hex').slice(0, 12)
}

const isolate: Connect.NextHandleFunction = (_request, response, next) => {
  for (const [name, value] of Object.entries(crossOriginIsolation)) response.setHeader(name, value)
  next()
}

const isolationHeaders = (): Plugin => ({
  name: 'cross-origin-isolation',
  enforce: 'pre',
  configureServer(server) {
    server.middlewares.use(isolate)
  },
  configurePreviewServer(server) {
    server.middlewares.use(isolate)
  },
})

const fontFaces = (css: string) => css.split(/(?=\/\*[^*]*\*\/\s*@font-face)/).filter((face) => face.includes('@font-face'))

function interleavedWeights(css: string, file: string) {
  if (!css.includes('@font-face') || !/@fontsource[\\/]zen-kaku-gothic-new[\\/]400\.css$/.test(file)) return css
  const weights = [css, ...['500', '700'].map((weight) => readFileSync(file.replace(/400\.css$/, `${weight}.css`), 'utf8'))].map(fontFaces)
  return weights[0].flatMap((_, index) => weights.map((faces) => faces[index])).join('\n')
}

const woff2Only = (): Plugin => ({
  name: 'woff2-only',
  enforce: 'pre',
  transform(code, id) {
    const file = id.split('?')[0]
    if (!file.includes('@fontsource') || !file.endsWith('.css')) return
    const stable = /@fontsource[\\/](zen-kaku-gothic-new|shippori-mincho-b1)[\\/]/.test(file)
    const css = interleavedWeights(code, file).replace(/,\s*url\([^)]*\.woff\) format\('woff'\)/g, '')
    return stable ? css.replace(/font-display:\s*swap/g, 'font-display: optional') : css
  },
})

const alias = {
  '@': fileURLToPath(new URL('./src', import.meta.url)),
  'styled-system': fileURLToPath(new URL('./styled-system', import.meta.url)),
}

const bootLook = (): Plugin => {
  const id = 'virtual:boot-look'
  const entry = fileURLToPath(new URL('./src/boot/look.ts', import.meta.url))
  let script: Promise<string> | null = null
  const bundle = async () => {
    const result = await build({
      configFile: false,
      publicDir: false,
      logLevel: 'warn',
      base: basePath,
      resolve: { alias },
      build: { write: false, minify: true, lib: { entry, formats: ['iife'], name: 'bootLook', fileName: 'boot-look' } },
    })
    const [output] = [result].flat()
    if (!('output' in output)) throw new Error('boot look not bundled')
    return output.output[0].code
  }
  return {
    name: 'boot-look',
    resolveId: (source) => (source === id ? `\0${id}` : undefined),
    async load(source) {
      if (source !== `\0${id}`) return
      this.addWatchFile(entry)
      return `export default ${JSON.stringify(await (script ??= bundle()))}`
    },
    watchChange() {
      script = null
    },
  }
}

const englishMoveFacts = (): Plugin => {
  const id = 'virtual:english-move-facts'
  const file = fileURLToPath(new URL('./src/locales/en.json', import.meta.url))
  return {
    name: 'english-move-facts',
    resolveId: (source) => (source === id ? `\0${id}` : undefined),
    load(source) {
      if (source !== `\0${id}`) return
      this.addWatchFile(file)
      return `export default ${JSON.stringify(JSON.parse(readFileSync(file, 'utf8')).moveFacts)}`
    },
  }
}

export default defineConfig({
  base: basePath,
  define: { __RENDER_VERSION__: JSON.stringify(renderVersion()) },
  resolve: {
    dedupe: ['three'],
    alias,
  },
  optimizeDeps: {
    include: [
      '@ark-ui/react',
      '@ark-ui/react/anatomy',
      '@ark-ui/react/checkbox',
      '@ark-ui/react/collection',
      '@ark-ui/react/dialog',
      '@ark-ui/react/factory',
      '@ark-ui/react/field',
      '@ark-ui/react/file-upload',
      '@ark-ui/react/locale',
      '@ark-ui/react/portal',
      '@ark-ui/react/segment-group',
      '@ark-ui/react/select',
      '@ark-ui/react/slider',
      '@ark-ui/react/switch',
      '@ark-ui/react/tabs',
      '@ark-ui/react/utils',
      '@dimforge/rapier3d-compat',
      '@pixiv/three-vrm',
      'i18next',
      'react',
      'react-dom',
      'react-dom/client',
      'react-i18next',
      'react-router',
      'react-router/dom',
      'react/jsx-dev-runtime',
      'react/jsx-runtime',
      'three',
      'three/examples/jsm/controls/OrbitControls.js',
      'three/examples/jsm/environments/RoomEnvironment.js',
      'three/examples/jsm/geometries/RoundedBoxGeometry.js',
      'three/examples/jsm/loaders/GLTFLoader.js',
      'three/examples/jsm/objects/Sky.js',
      'three/examples/jsm/postprocessing/OutputPass.js',
      'three/examples/jsm/utils/BufferGeometryUtils.js',
      'tsshogi',
    ],
  },
  plugins: [sharedPreviewPlugin(), bootLook(), isolationHeaders(), compactJoseki(), courseIndex(), englishMoveFacts(), woff2Only(), pandacss(), reactRouter()],
  build: {
    chunkSizeWarningLimit: 1500,
    rolldownOptions: {
      output: {
        advancedChunks: {
          groups: [
            { name: 'three', test: /node_modules[\\/]three/ },
            { name: 'shogi', test: /node_modules[\\/]tsshogi/ },
            { name: 'react', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/ },
          ],
        },
      },
    },
  },
  server: { fs: { allow: ['.', realpathSync('node_modules')] } },
})
