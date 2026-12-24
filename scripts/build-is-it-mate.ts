import { readFileSync, writeFileSync } from 'node:fs'
import { Color } from 'tsshogi'
import { answers, WAYS, waysOut } from '../src/features/is-it-mate/ways'
import { applyUsi, positionOf } from '../src/utils/shogi'

type Pick = [start: string, move: string]
type Check = { id: string; sfen: string }
type Problem = { id: string; mate: number; sfen: string; pv: string[] }

const TARGET = 'src/data/is-it-mate.json'
const ROUND = 6
const MOST_ANSWERS = 2
const ANY_PIECE = 'rbgsnlp'
const ORDERS = ['TFFTFT', 'FTTTFF', 'TTFFTF', 'FTFTTF', 'TFTFFT', 'FFTTFT']

const read = (file: string) => JSON.parse(readFileSync(file, 'utf8'))
const { rounds, fromGames } = read('data/is-it-mate.json') as { rounds: Pick[][]; fromGames: number }
const first = (read('src/data/tsume-first.json') as { puzzles: { id: string; sfen: string }[] }[]).flatMap(({ puzzles }) => puzzles)
const starts = new Map(first.map(({ id, sfen }) => [id, sfen]))
const problems: string[] = []

const distinct = (sfen: string) => new Set(answers(sfen).map(({ usi }) => usi.replace('+', ''))).size
const withFullHand = (sfen: string) => sfen.replace(/^(\S+ \S+) \S+/, `$1 ${ANY_PIECE}`)
const pieces = (sfen: string) => sfen.split(' ')[0].replace(/[^A-Za-z]/g, '').length

function checkOf([start, move]: Pick): Check {
  const sfen = applyUsi(starts.get(start) ?? start, move)
  const id = `${starts.has(start) ? start : start.split(' ')[0].replaceAll('/', '_')}|${move}`
  if (!sfen) throw new Error(`${id}: the move is not legal`)
  const { checked, color } = positionOf(sfen)
  if (!checked || color !== Color.WHITE) problems.push(`${id}: the king on top is not in check`)
  const count = distinct(sfen)
  if (count > MOST_ANSWERS) problems.push(`${id}: ${count} answers, at most ${MOST_ANSWERS}`)
  if (!count && distinct(withFullHand(sfen))) problems.push(`${id}: a piece in hand would block`)
  return { id, sfen: sfen.replace(/\d+\s*$/, '1') }
}

const isMate = ({ sfen }: Check) => !distinct(sfen)

function gameChecks(wanted: number) {
  const lines = (read('src/data/tsume.json') as Problem[]).filter(({ mate, pv }) => mate === 3 && pv.length >= 3)
  const pool = lines.flatMap(({ id, sfen, pv }) => {
    const start = pv.slice(0, 2).reduce((at, usi) => applyUsi(at, usi)!, sfen.trim())
    if (positionOf(start).color !== Color.BLACK) return []
    const next = answers(start).flatMap(({ usi }): Check[] => {
      const after = applyUsi(start, usi)!
      return positionOf(after).checked && distinct(after) <= MOST_ANSWERS ? [{ id: `${id}|${usi}`, sfen: after.replace(/\d+\s*$/, '1') }] : []
    })
    return [{ size: pieces(start), mates: next.filter(isMate), open: next.filter((check) => !isMate(check)) }]
  })
  const easiest = pool.filter(({ mates, open }) => mates.length && open.length).sort((a, b) => a.size - b.size)
  return Array.from({ length: wanted }, (_, i) => {
    const kind = ORDERS[Math.floor(i / ROUND) % ORDERS.length][i % ROUND]
    const { mates, open } = easiest[i]
    const way = WAYS[(i + 1) % WAYS.length]
    return kind === 'T' ? mates[0] : (open.find(({ sfen }) => waysOut(sfen)[way]) ?? open[0])
  })
}

const curated = rounds.map((round) => round.map(checkOf))
const checks = [...curated.flat(), ...gameChecks(fromGames)]
for (let at = 0; at < checks.length; at += ROUND) {
  const mates = checks.slice(at, at + ROUND).filter(isMate).length
  if (mates < 2 || mates > 4) problems.push(`round ${at / ROUND + 1}: ${mates} of ${ROUND} are mate`)
}
if (new Set(checks.map(({ sfen }) => sfen)).size !== checks.length) problems.push('a position is there twice')
if (problems.length) {
  console.error(problems.join('\n'))
  process.exit(1)
}
writeFileSync(TARGET, `${JSON.stringify(checks, null, 2)}\n`)
const ways = checks.map(({ sfen }) => waysOut(sfen))
const count = WAYS.map((way) => `${way} ${ways.filter((entry) => entry[way]).length}`)
console.log(`${checks.length} positions, ${checks.filter(isMate).length} mates, ways out: ${count.join(', ')}`)
