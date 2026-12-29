import { beforeEach, expect, test } from 'bun:test'

const texts = new Map<string, string>()
Object.assign(globalThis, {
  localStorage: {
    getItem: (k: string) => texts.get(k) ?? null,
    setItem: (k: string, v: string) => void texts.set(k, v),
    removeItem: (k: string) => void texts.delete(k),
  },
})
const { loadGames, storeGame } = await import('../../src/app/games')
const { addPath, allLines, emptyTree, removeBranch } = await import('../../src/app/tree')
const { isKept, keepAnalysis } = await import('../../src/app/modes/analyze/keptGame')
const { keepLive } = await import('../../src/app/modes/analyze/liveGame')
const { parseGame, exportGame } = await import('../../src/utils/kifu')
const { UnreadableGame } = await import('../../src/utils/unreadableGame')

const start = 'lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1'
const moves = ['7g7f', '3c3d', '2g2f', '8c8d']
const A = ['7g7f', '8c8d', '2g2f'],
  B = ['7g7f', '3c3d', '6g6f']
const treeOf = (...lines: string[][]) => lines.reduce((t, l) => addPath(t, l), emptyTree())
const lines = () =>
  allLines(loadGames()[0].tree!)
    .map((l) => l.join(' '))
    .sort()
const text = (...all: string[][]) => all.map((l) => l.join(' ')).sort()
const game = { start, moves }
const stored = (tree?: unknown) => storeGame({ id: 'g', title: 't', savedAt: 1, start, moves, userSide: 'sente', vsAi: true, result: 'win', tree } as never)
beforeEach(() => {
  texts.clear()
})

test('storing the finished game again keeps its variations', () => {
  stored(treeOf(moves, A))
  keepLive({ game, tree: treeOf(moves), userSide: 'sente' }, 'g', 't', 'win')
  expect(lines()).toEqual(text(moves, A))
  keepLive({ game, tree: emptyTree(), userSide: 'sente' }, 'g', 't', 'win')
  expect(lines()).toEqual(text(moves, A))
})
test('a new variation joins the saved ones', () => {
  stored(treeOf(moves, A))
  keepAnalysis({ game, tree: treeOf(moves, B), userSide: 'sente' }, 't', undefined)
  expect(loadGames()).toHaveLength(1)
  expect(lines()).toEqual(text(moves, A, B))
  expect(loadGames()[0].moves).toEqual(moves)
})
test('a variation the learner deleted stays deleted', () => {
  const opened = treeOf(moves, A, B)
  stored(opened)
  keepAnalysis({ game, tree: removeBranch(opened, A.slice(0, 2)), userSide: 'sente', opened }, 't', undefined)
  expect(lines()).toEqual(text(moves, B))
})
test('a line that differs only in the promotion is not kept yet', () => {
  storeGame({ id: 'p', title: 't', savedAt: 1, start, moves: ['7g7f', '3c3d', '8h2b+'], userSide: 'sente' } as never)
  expect(isKept({ game: { start, moves: ['7g7f', '3c3d', '8h2b'] }, userSide: 'sente' })).toBe(false)
  expect(isKept({ game: { start, moves: ['7g7f', '3c3d'] }, userSide: 'sente' })).toBe(true)
})
test('a copied record brings all its lines back', () => {
  const kif = exportGame(start, [moves, A, B])
  const parsed = parseGame(kif)
  if (parsed instanceof UnreadableGame) throw parsed
  expect(parsed.moves).toEqual(moves)
  expect(text(parsed.moves, ...parsed.variations!)).toEqual(text(moves, A, B))
  const plain = parseGame(moves.join(' '))
  if (plain instanceof UnreadableGame) throw plain
  expect(plain.variations).toEqual([])
})

test('a handicap record says who resigned and who played', () => {
  const parsed = parseGame(`手合割：二枚落ち
上手：伊藤
下手：森
手数----指手---------消費時間--
   1 ６二銀(71)
   2 ７六歩(77)
   3 投了
`)
  if (parsed instanceof UnreadableGame) throw parsed
  expect(parsed.ending).toContain('Gote')
  expect(parsed.players).toEqual({ sente: '森', gote: '伊藤' })
})
test('a copied record has the names and the day of the game', () => {
  const kif = exportGame(start, [moves], { sente: 'Ito', gote: 'Mori' }, new Date('2026-12-24T12:00:00').getTime())
  expect(kif).toContain('Ito')
  expect(kif).toContain('2026/12/24')
  expect(exportGame(start, [moves])).not.toContain('対局日')
})
test('plain moves and positions can be pasted', async () => {
  const { isBareRecord } = await import('../../src/utils/kifu')
  expect([start, '7g7f 3c3d', '7g7f'].map(isBareRecord)).toEqual([true, true, true])
  expect(['hello world', 'https://example.com', '12', ''].map(isBareRecord)).toEqual([false, false, false, false])
})

test('a stored game keeps the comments of its record', () => {
  const parsed = parseGame(exportGame(start, [moves]).replace(/(\n\s+1 [^\n]*)/, '$1\n*good move'))
  if (parsed instanceof UnreadableGame) throw parsed
  expect(parsed.comments?.[1]).toBe('good move')
})

test('moves taken back against the AI do not come back as variations', () => {
  const play = (tree: ReturnType<typeof treeOf>, line: string[], result?: 'win') =>
    keepLive({ game: { start, moves: line }, tree, userSide: 'sente' }, 'g', 't', result)
  play(treeOf(moves), moves)
  play(treeOf(B), B)
  play(treeOf(A), A, 'win')
  expect(loadGames()).toHaveLength(1)
  expect(lines()).toEqual(text(A))
})
test('the only variation can be deleted', () => {
  const opened = treeOf(moves, A)
  stored(opened)
  const open = { game, tree: removeBranch(opened, A.slice(0, 2)), userSide: 'sente' as const, opened }
  expect(isKept(open)).toBe(false)
  keepAnalysis(open, 't', undefined)
  expect(lines()).toEqual(text(moves))
  expect(isKept({ ...open, opened: open.tree })).toBe(true)
})
