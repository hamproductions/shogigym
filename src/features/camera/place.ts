const PLACE_KEY = 'joseki-practice:camera-panel:v1'

export type Place = { x?: number; y?: number; collapsed?: boolean; mute?: boolean; debug?: boolean }

export function readPlace(): Place {
  try {
    return JSON.parse(localStorage.getItem(PLACE_KEY) ?? '{}')
  } catch {
    return {}
  }
}

export function writePlace(place: Place) {
  try {
    localStorage.setItem(PLACE_KEY, JSON.stringify(place))
  } catch {
    return
  }
}
