import { PHONE_SOURCE } from './phone'
import type { Calibration } from './vision'

const KEY = 'joseki-practice:camera:v1'

export type Stored = { deviceId?: string; begun?: boolean; calibrations: Record<string, Calibration> }

let unsaved: Stored | null = null

export function readStored(): Stored {
  if (unsaved) return unsaved
  try {
    const value = JSON.parse(localStorage.getItem(KEY) ?? '{}')
    return { deviceId: value.deviceId, begun: value.begun, calibrations: value.calibrations ?? {} }
  } catch {
    return { calibrations: {} }
  }
}

export function writeStored(value: Stored) {
  try {
    localStorage.setItem(KEY, JSON.stringify(value))
    unsaved = null
  } catch {
    unsaved = value
  }
}

export type CameraSource = 'here' | 'phone'

export function cameraBegun() {
  const { begun, deviceId, calibrations } = readStored()
  return !!begun || !!deviceId || Object.keys(calibrations).length > 0
}

export const beginCamera = (source: CameraSource) => writeStored({ ...readStored(), begun: true, deviceId: source === 'phone' ? PHONE_SOURCE : undefined })
