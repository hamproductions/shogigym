const query = new URLSearchParams(location.search)
const script = query.get('script')
const inFolder = (file) => new URL(file, script).href

if (!self.Worker) postMessage({ unsupported: true })
else {
  const { fetch: load, Worker: Thread } = self
  self.fetch = (url, init) => load(String(url).endsWith('.wasm') ? inFolder(String(url).split('/').at(-1)) : url, init)
  self.Worker = class extends Thread {
    constructor(url, options) {
      super(String(url) === location.href ? script : url, options)
    }
  }
  importScripts(script)
  self[query.get('factory')]({ mainScriptUrlOrBlob: script, locateFile: inFolder }).then(
    (engine) => {
      engine.addMessageListener((line) => postMessage(line))
      self.onmessage = ({ data }) => (typeof data === 'string' ? engine.postMessage(data) : engine.FS.writeFile(data.path, data.bytes, { canOwn: true }))
      postMessage({ ready: true, files: !!engine.FS })
    },
    (error) => postMessage({ error: String(error) }),
  )
}
