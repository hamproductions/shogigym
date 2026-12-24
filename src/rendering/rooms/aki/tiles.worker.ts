import { softLayer, type Tile } from '../tiles'
import type { TileOrder, TileSheets } from '../tiles.worker'
import { cloth, tatami, washi, woodFlat, woodStraight } from '../tiles/indoor'
import { flat } from '../tiles/outdoor'
import { COARSE, FINE, type AutumnTile } from './tileNames'
import { bark, clay, leaves, stone, straw, thatch } from './tiles'

const MAKERS: Record<AutumnTile, (size: number) => Tile> = {
  tatami,
  cloth,
  wood: woodStraight,
  wood2: woodFlat,
  clay,
  washi,
  straw,
  flat,
  leaves,
  stone,
  thatch,
  bark,
}

function stack(names: readonly AutumnTile[], size: number) {
  const data = new Uint8Array(size * size * 4 * names.length)
  names.forEach((name, layer) => data.set(MAKERS[name](size).data, layer * size * size * 4))
  return data
}

self.onmessage = (event: MessageEvent<TileOrder>) => {
  const sheets: TileSheets = { fine: stack(FINE, event.data.fine), coarse: stack(COARSE, event.data.coarse), soft: softLayer(event.data.soft).data }
  self.postMessage(sheets, { transfer: [sheets.fine.buffer, sheets.coarse.buffer, sheets.soft.buffer] })
}
