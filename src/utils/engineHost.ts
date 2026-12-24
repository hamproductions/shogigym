import { loadScript } from './engineFiles'
import type { EngineSpec, PageEngine, UsiModule } from './engineKinds'

export const HOST_SCRIPT = `${import.meta.env.BASE_URL}engines/host.js`

type FromHost = string | { ready?: true; files?: boolean; unsupported?: true; error?: string }

export type Starting = { engine: Promise<UsiModule>; stop: () => void }

const fromPage = ({ FS, ...engine }: PageEngine): UsiModule => ({
  ...engine,
  writeFile: FS && ((path, bytes, owned = false) => FS.writeFile(path, bytes, { canOwn: owned })),
})

async function startInPage({ script, factory }: EngineSpec) {
  await loadScript(script, () => window[factory])
  return fromPage(await window[factory]!())
}

function fromHost(worker: Worker, listeners: Set<(line: string) => void>, files: boolean | undefined): UsiModule {
  return {
    addMessageListener: (listener) => void listeners.add(listener),
    postMessage: (command) => worker.postMessage(command),
    terminate: () => worker.terminate(),
    writeFile: files ? (path, bytes, owned = false) => worker.postMessage({ path, bytes }, owned ? [bytes.buffer as ArrayBuffer] : []) : undefined,
  }
}

export function startEngine(spec: EngineSpec): Starting {
  const worker = new Worker(`${HOST_SCRIPT}?${new URLSearchParams({ script: new URL(spec.script, location.href).href, factory: spec.factory })}`)
  const listeners = new Set<(line: string) => void>()
  let stopped = false
  let stop = () => {}
  const engine = new Promise<UsiModule>((resolve, reject) => {
    const fail = (error: Error) => {
      worker.terminate()
      reject(error)
    }
    stop = () => {
      stopped = true
      fail(new Error('engine switched'))
    }
    worker.onerror = (event) => fail(new Error(event.message || `failed to load ${spec.script}`))
    worker.onmessage = ({ data }: MessageEvent<FromHost>) => {
      if (typeof data === 'string') return listeners.forEach((listener) => listener(data))
      if (data.error) return fail(new Error(data.error))
      if (data.ready) return resolve(fromHost(worker, listeners, data.files))
      worker.terminate()
      startInPage(spec).then((started) => (stopped ? started.terminate() : resolve(started)), reject)
    }
  })
  return { engine, stop }
}
