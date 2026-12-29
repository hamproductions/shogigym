import { inCheck, isMate, legalMoves, letter, parse, squareOf } from './rules.mjs'
import { courses, lessons, nodes } from './collect.mjs'

const NAMES = {
  玉: 'K',
  王: 'K',
  飛車: 'R',
  飛: 'R',
  角: 'B',
  金: 'G',
  銀: 'S',
  桂: 'N',
  桂馬: 'N',
  香: 'L',
  香車: 'L',
  歩: 'P',
  と金: '+P',
  と: '+P',
  龍: '+R',
  馬: '+B',
  成銀: '+S',
  成桂: '+N',
  成香: '+L',
}
const ENGLISH = { king: 'K', rook: 'R', bishop: 'B', gold: 'G', silver: 'S', knight: 'N', lance: 'L', pawn: 'P', tokin: '+P', dragon: '+R', horse: '+B' }
const RANKS = '一二三四五六七八九'
const FILES = '１２３４５６７８９'
const usiSquare = (file, rank) => `${FILES.includes(file) ? FILES.indexOf(file) + 1 : file}${'abcdefghi'[RANKS.indexOf(rank)]}`

const PIECE = '(と金|成銀|成桂|成香|桂馬|香車|飛車|玉|王|飛|角|金|銀|桂|香|歩|龍|馬)'
const JA_AT = new RegExp(`([1-9１-９])([一二三四五六七八九])の${PIECE}`, 'g')
const EN_AT = /\b(king|rook|bishop|gold|silver|knight|lance|pawn|tokin|dragon|horse) (?:on|at) ([1-9])([a-i]|[一二三四五六七八九])/gi
const JA_MOVE = /([▲△▽])([1-9１-９])([一二三四五六七八九])(と|成銀|成桂|成香|玉|王|飛|角|金|銀|桂|香|歩|龍|竜|馬)([右左上引寄直]*)(不成|成|打)?/g

function movesNamed(text) {
  return [...text.matchAll(JA_MOVE)].map(([all, side, file, rank, name, , how]) => ({
    all,
    side: side === '▲' ? 1 : -1,
    to: usiSquare(file, rank),
    piece: NAMES[name === '竜' ? '龍' : name],
    how,
  }))
}
const piecesNamed = (text) => [
  ...[...text.matchAll(JA_AT)].map(([all, file, rank, name]) => ({ all, to: usiSquare(file, rank), piece: NAMES[name] })),
  ...[...text.matchAll(EN_AT)].map(([all, name, file, rank]) => ({
    all,
    to: RANKS.includes(rank) ? usiSquare(file, rank) : file + rank.toLowerCase(),
    piece: ENGLISH[name.toLowerCase()],
  })),
]

const findings = []
const say = (kind, where, text, detail) => findings.push({ kind, where, text, detail })

function isPlayed(position, usi, { side, to, piece, how }) {
  if (position.turn !== side || usi.slice(2, 4) !== to) return false
  if (usi[1] === '*') return usi[0] === piece && (!how || how === '打')
  if (letter(position.cells[squareOf(usi)]) !== piece || how === '打') return false
  return (how === '成') === (usi[4] === '+')
}

function below(node, depth, visit, position = parse(node.sfen)) {
  for (const branch of node.branches ?? []) {
    visit(position, branch.usi, branch.child)
    if (depth > 1) below(branch.child, depth - 1, visit)
  }
}

function check(course) {
  const all = [...nodes(course)]
  const parents = new Map(all.map(({ node, parent, edge }) => [node, { parent, edge }]))
  for (const { node, path, edge, parent } of all) {
    const texts = [node.comment, node.commentEn].filter(Boolean)
    const notes = edge ? [edge.note, edge.noteEn, edge.punishNote, edge.punishNoteEn].filter(Boolean) : []
    if (!texts.length && !notes.length) continue
    const where = `${course.id} [${path.join(' ') || 'start'}]`
    const position = parse(node.sfen)
    const past = []
    for (let at = node; parents.get(at)?.parent; at = parents.get(at).parent) past.push([parse(parents.get(at).parent.sfen), parents.get(at).edge.usi, at])
    const future = []
    below(node, 12, (from, usi, child) => future.push([from, usi, child]))
    const siblings = []
    for (const [, , at] of past.slice(0, 4)) below(parents.get(at).parent, 6, (from, usi, child) => siblings.push([from, usi, child]))
    for (const text of [...texts, ...notes]) {
      for (const named of movesNamed(text)) {
        if ([...past, ...future, ...siblings].some(([from, usi]) => isPlayed(from, usi, named))) continue
        const now = { ...position, turn: named.side }
        const before = parent && { ...parse(parent.sfen), turn: named.side }
        if ([now, before].filter(Boolean).some((from) => legalMoves(from).some((usi) => isPlayed(from, usi, named)))) {
          say('move not on any line but legal', where, text, named.all)
          continue
        }
        say('move named that nobody can play', where, text, named.all)
      }
      for (const { all: words, to, piece } of piecesNamed(text)) {
        const square = squareOf(to)
        const stands = (from) => from.cells[square] && letter(from.cells[square]) === piece
        if (stands(position)) continue
        if (past.slice(0, 3).some(([from]) => stands(from))) continue
        if ([...past, ...future, ...siblings].some(([, , child]) => stands(parse(child.sfen))))
          say('piece stands there only at another time', where, text, words)
        else say('piece never stands there', where, text, words)
      }
    }
    const [ja = '', en = ''] = [node.comment ?? '', node.commentEn ?? '']
    const near = [node, parent, ...future.slice(0, 3).map(([, , child]) => child), ...past.slice(0, 4).map(([, , child]) => child)].filter(Boolean)
    const checked = near.some(({ sfen }) => inCheck(parse(sfen)))
    if (/王手/.test(ja) && !/王手(も|が|は)?(は?ない|なく|を防|に備|にな(らな|る)|の(筋|心配)|をか|から|が来)/.test(ja) && !checked)
      say('speaks of check without one nearby', where, ja, '王手')
    if (/(詰みです|詰みました|詰みになり|これで詰み|詰んでい)/.test(ja) && !near.some(({ sfen }) => isMate(parse(sfen))))
      say('speaks of mate without one nearby', where, ja, '詰み')
    if (/\b(is|it is|that is) (check)?mate\b/i.test(en) && !near.some(({ sfen }) => isMate(parse(sfen))))
      say('speaks of mate without one nearby', where, en, 'mate')
  }
}

const only = process.argv.slice(2).filter((arg) => !arg.startsWith('--'))
for (const course of [...lessons(), ...courses()]) if (!only.length || only.some((id) => course.id.includes(id))) check(course)
const kinds = [...new Set(findings.map(({ kind }) => kind))]
for (const kind of kinds) {
  const group = findings.filter((finding) => finding.kind === kind)
  console.log(`\n## ${kind}: ${group.length}`)
  for (const { where, text, detail } of group) console.log(`- ${where} «${detail}» ${text.replace(/\n/g, ' / ').slice(0, 260)}`)
}
