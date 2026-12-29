import { expect, test } from 'bun:test'
const texts = new Map<string, string>()
let full = false
const listeners: ((e: { key: string }) => void)[] = []
Object.assign(globalThis, {
  localStorage: {
    getItem: (k: string) => texts.get(k) ?? null,
    removeItem: (k: string) => void texts.delete(k),
    setItem: (k: string, v: string) => {
      if (full) throw new DOMException('full', 'QuotaExceededError')
      texts.set(k, v)
    },
  },
  window: {
    addEventListener: (type: string, listener: (e: { key: string }) => void) => type === 'storage' && listeners.push(listener),
    matchMedia: () => ({ matches: false, addEventListener() {} }),
  },
  document: {
    documentElement: { dataset: {}, style: { setProperty() {} }, classList: { add() {}, remove() {}, toggle() {} }, setAttribute() {}, removeAttribute() {} },
    querySelector: () => null,
    querySelectorAll: () => [],
    addEventListener() {},
  },
})
const { KEY } = await import('../../src/appearance/settings/saved')
const one = await import('../../src/appearance/settings/store')
const path = '../../src/appearance/settings/store?second'
const two: typeof one = await import(path)
test('two tabs keep the settings of each other', () => {
  one.setSettings({ mainStrategy: 'yagura' })
  two.setSettings({ sound: false })
  expect(JSON.parse(texts.get(KEY)!)).toMatchObject({ mainStrategy: 'yagura', sound: false })
  listeners.forEach((listener) => listener({ key: KEY }))
  expect(one.getSettings().sound).toBe(false)
})
test('with a full storage a setting still holds until the page closes', () => {
  full = true
  one.setSettings({ sound: true })
  one.setSettings({ mainStrategy: 'shikenbisha' })
  expect(one.getSettings()).toMatchObject({ mainStrategy: 'shikenbisha', sound: true })
  full = false
  one.setSettings({ assist: false })
  expect(JSON.parse(texts.get(KEY)!)).toMatchObject({ mainStrategy: 'shikenbisha', sound: true, assist: false })
})
