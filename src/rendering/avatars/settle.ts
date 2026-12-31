import type { Character } from './character'

export function settleIn(char: Character) {
  for (const step of settleSteps(char)) void step
}

export function* settleSteps(char: Character): Generator<void> {
  char.update(1)
  yield
  char.settle()
  yield
  for (let i = 0; i < 8; i++) {
    char.update(1 / 20)
    yield
  }
}
