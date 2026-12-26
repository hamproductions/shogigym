import assert from 'node:assert/strict'
import { firstVisit, shouldRequestTraining } from '../src/boot/firstVisit'

const storage = new Map<string, string>()
Object.defineProperty(globalThis, 'localStorage', { value: { getItem: (key: string) => storage.get(key) ?? null } })

assert.equal(firstVisit(), true)
assert.equal(shouldRequestTraining(true, true), true)
assert.equal(shouldRequestTraining(false, true), false)
assert.equal(shouldRequestTraining(false, undefined), false)
assert.equal(shouldRequestTraining(true, undefined), undefined)
assert.equal(shouldRequestTraining(true, firstVisit()), true)
storage.set('joseki-practice:level:v1', 'new')
storage.set('joseki-practice:games:v1', JSON.stringify([{ moves: ['7g7f'] }]))
assert.equal(firstVisit(), false)
assert.equal(shouldRequestTraining(true, firstVisit()), false)

storage.set('joseki-practice:session:v2', JSON.stringify({ mode: 'spar', spar: { moves: ['7g7f'] } }))
assert.equal(shouldRequestTraining(true, false), true)
assert.equal(shouldRequestTraining(true, undefined), true)
assert.equal(shouldRequestTraining(false, false), false)
