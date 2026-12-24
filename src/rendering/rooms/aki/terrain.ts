import { ramp } from '../kit'
import { GROUND } from './looks'

export function level(x: number, z: number) {
  const bank = 0.34 * Math.exp(-(((z + 9.25) / 0.75) ** 2)) * (1 + 0.35 * Math.sin(x * 1.1 + 1) + 0.2 * Math.sin(x * 2.7))
  const out = ramp(-z, 9.4, 10.2)
  return (
    GROUND +
    0.06 * Math.sin(x * 1.3 + 0.6) * Math.cos(z * 1.1) +
    0.03 * Math.sin(x * 3.1 + z * 2.3) +
    0.12 * Math.exp(-((x + 2.6) ** 2 + (z + 6.9) ** 2) / 1.4) +
    bank -
    0.6 * out
  )
}
