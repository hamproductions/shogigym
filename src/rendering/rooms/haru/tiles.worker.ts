import { softLayer, type Tile } from '../tiles'
import type { TileOrder, TileSheets } from '../tiles.worker'
import { cloth, plaster, tatami, washi, woodFlat, woodStraight } from '../tiles/indoor'
import { bark, flat, moss, stone } from '../tiles/outdoor'
import { grass, shingle } from './drawn'
import { COARSE, FINE, type SpringTile } from './tileNames'

const MAKERS: Record<SpringTile, (size: number) => Tile> = {
  tatami,
  cloth,
  wood: woodStraight,
  wood2: woodFlat,
  plaster,
  washi,
  shingle,
  flat,
  moss,
  stone,
  grass,
  bark,
}

function stack(names: readonly SpringTile[], size: number) {
  const data = new Uint8Array(size * size * 4 * names.length)
  names.forEach((name, layer) => data.set(MAKERS[name](size).data, layer * size * size * 4))
  return data
}

self.onmessage = (event: MessageEvent<TileOrder>) => {
  const sheets: TileSheets = { fine: stack(FINE, event.data.fine), coarse: stack(COARSE, event.data.coarse), soft: softLayer(event.data.soft).data }
  self.postMessage(sheets, { transfer: [sheets.fine.buffer, sheets.coarse.buffer, sheets.soft.buffer] })
}
