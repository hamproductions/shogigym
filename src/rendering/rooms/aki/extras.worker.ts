import { drawTwigs, drawView } from './vista'

export type ExtrasOrder = { sun: [number, number] }
export type Extra = { twigs: Uint8Array } | { view: Uint8Array }

const send = (extra: Extra, data: Uint8Array) => self.postMessage(extra, { transfer: [data.buffer] })

self.onmessage = (event: MessageEvent<ExtrasOrder>) => {
  const twigs = drawTwigs()
  send({ twigs }, twigs)
  const view = drawView(...event.data.sun)
  send({ view }, view)
}
