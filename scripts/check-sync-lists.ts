import assert from 'node:assert/strict'

const saved = new Map<string, string>()
Object.assign(globalThis, {
  localStorage: {
    getItem: (key: string) => saved.get(key) ?? null,
    setItem: (key: string, text: string) => saved.set(key, text),
    removeItem: (key: string) => saved.delete(key),
  },
})

const { byDate, mergeHistory, mergeNotes, newest } = await import('../src/personal/merging')
const { keepGameCard } = await import('../src/features/notebook/gameCardStore')

type Merge = (base: unknown, mine: unknown, theirs: unknown) => unknown
const entries = (from: string, count: number, at: number) => Array.from({ length: count }, (_, i) => ({ id: `${from}${i}`, at: at + i }))
const failures: string[] = []

function check(name: string, run: () => void) {
  try {
    run()
    console.log(`ok    ${name}`)
  } catch (error) {
    failures.push(name)
    console.log(`FAIL  ${name}: ${(error as Error).message.split('\n')[0]}`)
  }
}

/** Two devices with different full lists keep both, and one more entry does not push out an old one on either. */
function keepsAll(name: string, merge: Merge, size: number) {
  check(`${name}: ${size} and ${size} different ones stay ${size * 2}`, () => {
    const joined = merge(undefined, entries('mac', size, 0), entries('phone', size, 5000)) as unknown[]
    assert.equal(joined.length, size * 2)
    assert.equal((merge(joined, joined, [{ id: 'new', at: 9000 }, ...joined]) as unknown[]).length, size * 2 + 1)
  })
}

keepsAll('cards from own games', newest, 60)
keepsAll('good moves', newest, 50)
keepsAll('notes on other moves', mergeNotes, 60)
keepsAll('puzzle history', mergeHistory, 500)

check('saving one more card keeps the joined ones', () => {
  const card = (i: number) => ({ id: `${i}`, sfen: `s${i} b -`, played: '7g7f', best: '2g2f', rule: { ja: 'x', en: 'x' }, at: i })
  saved.set('joseki-practice:game-cards:v1', JSON.stringify({ cards: Array.from({ length: 120 }, (_, i) => card(i)) }))
  keepGameCard({ sfen: 'new b -', played: '7g7f', best: '2g2f', rule: { ja: 'x', en: 'x' } } as never)
  assert.equal(JSON.parse(saved.get('joseki-practice:game-cards:v1')!).cards.length, 121)
})

const node = (usi: string, ...children: unknown[]) => ({ usi, children })
const game = (...children: unknown[]) => [{ id: 'g', savedAt: 1, title: 'x', tree: node('', ...children) }]
const lines = (games: unknown) => {
  const walk = ({ usi, children }: ReturnType<typeof node>): string =>
    usi + (children.length ? `(${(children as ReturnType<typeof node>[]).map(walk).join(' ')})` : '')
  return walk((games as ReturnType<typeof game>)[0].tree)
}
const start = game(node('7g7f', node('3c3d')))

check('variations added to the same game on two devices both stay', () => {
  const mac = game(node('7g7f', node('3c3d'), node('8c8d')), node('2g2f'))
  const phone = game(node('7g7f', node('3c3d', node('2g2f'))), node('5g5f'))
  assert.equal(lines(byDate(start, mac, phone)), '(7g7f(3c3d(2g2f) 8c8d) 2g2f 5g5f)')
  assert.equal(lines(byDate(undefined, mac, phone)).length, '(7g7f(3c3d(2g2f) 8c8d) 2g2f 5g5f)'.length)
})

check('a variation deleted on one device goes, unless the other device continued it', () => {
  const both = game(node('7g7f'), node('2g2f'))
  assert.equal(lines(byDate(both, game(node('7g7f')), game(node('7g7f', node('3c3d')), node('2g2f')))), '(7g7f(3c3d))')
  assert.equal(lines(byDate(both, game(node('7g7f')), game(node('7g7f'), node('2g2f', node('8c8d'))))), '(7g7f 2g2f(8c8d))')
})

check('a line made the main line on one device stays the main line', () => {
  const both = game(node('7g7f'), node('2g2f'))
  const promoted = game(node('2g2f'), node('7g7f'))
  assert.equal(lines(byDate(both, both, promoted)), '(2g2f 7g7f)')
  assert.equal(lines(byDate(both, game(node('7g7f', node('3c3d')), node('2g2f')), promoted)), '(2g2f 7g7f(3c3d))')
})

if (failures.length) {
  console.error(`${failures.length} failed`)
  process.exit(1)
}
