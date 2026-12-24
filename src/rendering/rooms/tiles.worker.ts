import { COARSE, FINE, makeTile, softLayer, type TileName } from './tiles'

export type TileSheets = { fine: Uint8Array; coarse: Uint8Array; soft: Uint8Array }
export type TileOrder = { fine: number; coarse: number; soft: number }

function stack(names: readonly TileName[], size: number) {
  const data = new Uint8Array(size * size * 4 * names.length)
  names.forEach((name, layer) => data.set(makeTile(name, size).data, layer * size * size * 4))
  return data
}

self.onmessage = (event: MessageEvent<TileOrder>) => {
  const sheets: TileSheets = { fine: stack(FINE, event.data.fine), coarse: stack(COARSE, event.data.coarse), soft: softLayer(event.data.soft).data }
  self.postMessage(sheets, { transfer: [sheets.fine.buffer, sheets.coarse.buffer, sheets.soft.buffer] })
}
