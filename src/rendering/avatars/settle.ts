import type { Character } from './character'

export function settleIn(char: Character) {
  char.update(1)
  char.settle()
  for (let i = 0; i < 8; i++) char.update(1 / 20)
}
