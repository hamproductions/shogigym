import { readFileSync, readdirSync } from 'node:fs'
import './loader.mjs'
import { searcher } from './engine.mjs'
import { IDEA_CLAIMS, hintHolds } from './ideaClaims.mjs'
import { exchangeHolds, MESSAGE_CLAIMS, PROBLEM_CLAIMS } from './messageClaims.mjs'
import { at, costOf, gain, lostBy, mated, netOf, other, play } from './rules.mjs'
import { reader } from './templates.mjs'

const { default: i18n } = await import('@/utils/i18n')
const { classify, negate } = await import('@/utils/analysis')
const { insightAt } = await import('@/utils/coach/insight')
const { exchangeLesson, exchangeText } = await import('@/utils/coach/exchangeLesson')
const { messageOf, stripText } = await import('@/utils/coach/message')
const { hintSteps } = await import('@/utils/coach/hint')
const { ideaOf } = await import('@/utils/coach/ideas')
const { ideaText } = await import('@/utils/coach/ideas')
const { presentsOf } = await import('@/utils/coach/presents')
const { parseInfo } = await import('@/utils/engineResults')
const { colorSide } = await import('@/utils/shogi')

const [dir, ...flags] = process.argv.slice(2)
const only = flags
  .find((flag) => /^\d+-\d+$/.test(flag))
  ?.split('-')
  .map(Number) ?? [1, 1e9]
const deep = flags.includes('--engine')
const locale = (lang, name) => JSON.parse(readFileSync(new URL(`../../src/locales/${name.replace('*', lang)}`, import.meta.url), 'utf8'))
const read = Object.fromEntries(
  ['en', 'ja'].map((lang) => [lang, { ideas: reader(locale(lang, 'ideas.*.json').ideas), says: reader(locale(lang, 'parts/coach.json')[lang].coachSays) }]),
)
const SOLID = ['brilliant', 'great', 'best', 'excellent', 'good']
const FAIR_CP = 150
const STRIP = { ja: 37, en: 86 }
const MATED = { bestmove: 'resign', candidates: [{ move: 'resign', score: { mate: -1 }, pv: [] }] }

const counts = {}
const wrong = []
const later = []
const tally = (key) => (counts[key] = (counts[key] ?? 0) + 1)
const fail = (kind, where, text) => wrong.push({ kind, where, text })
const squaresIn = (text) => [...text.matchAll(/(?<![☗☖]\s?)(?<!\d)([1-9][一二三四五六七八九])/g)].map((found) => found[1]).sort()

function judge(claims, kind, key, scene, values, text, where) {
  tally(`${kind}.${key}`)
  const claim = claims[key]
  let holds = false
  try {
    holds = claim ? claim(scene, values) : false
  } catch (error) {
    holds = false
    text += ` (${error.message})`
  }
  if (!holds) fail(claim ? key : `no check for ${key}`, where, text)
}

function readIdea(text, scene, where) {
  const found = read.en.ideas(text)
  if (!found) return fail('unread idea', where, text)
  judge(IDEA_CLAIMS, 'idea', found.key, scene, found.values, text, where)
}

const engineClaim = (sfen, moves, text, where) => (later.push({ sfen, moves, text, where }), true)

function reviewsOf(game) {
  return game.moves.map((usi, i) => {
    const before = game.before[i]
    if (!before?.candidates.length) return null
    const known = before.candidates.find((candidate) => candidate.move === usi && candidate.pv.length > 1)
    const after = known
      ? { bestmove: known.pv[1], candidates: [{ ...known, move: known.pv[1], pv: known.pv.slice(1), score: negate(known.score) }] }
      : mated(at(game.sfens[i + 1]))
        ? MATED
        : game.before[i + 1]
    return after?.candidates.length ? classify({ sfen: game.sfens[i], usi, before, after, inBook: false }) : null
  })
}

function sceneAt(game, review, ply, usi, approved, text, where) {
  const before = at(game.sfens[ply - 1])
  const last = game.moves[ply - 2]
  return {
    before,
    move: before.createMoveByUSI(usi),
    after: play(before, usi),
    me: before.color,
    previous: last,
    previousTook: ply > 1 && !!at(game.sfens[ply - 2]).createMoveByUSI(last)?.capturedPieceType,
    approved,
    review,
    engineMate: (count) => engineClaim(play(before, usi).sfen, -count, text, where),
  }
}

function checkRating(review, game, i, where) {
  const { sfen, usi } = { sfen: game.sfens[i], usi: game.moves[i] }
  tally(`rating.${review.label}`)
  const lost = netOf(at(sfen), usi)
  const cost = costOf(review)
  const taken = review.reply?.move.slice(2, 4) === usi.slice(2, 4)
  if (mated(play(at(sfen), usi)) && !['best', 'great', 'brilliant', 'book'].includes(review.label))
    fail('checkmate not rated best', where, `${review.label} ${usi}`)
  if (review.label === 'brilliant' && review.best.move !== usi) fail('brilliant, not the best move', where, usi)
  if (SOLID.includes(review.label) && review.best.move !== usi && lost <= -6 && taken && cost >= FAIR_CP)
    fail('praised giveaway', where, `${review.label} ${usi} ${lost} ${cost}`)
}

function turnOf(game, ply, insight) {
  const position = at(game.sfens[ply])
  const { candidates } = game.before[ply]
  const mates = (count) => candidates.filter(({ score }) => 'mate' in score && score.mate > 0 && score.mate <= Number(count))
  return {
    position,
    next: insight.next,
    tookOn: at(insight.sfen).createMoveByUSI(insight.usi).capturedPieceType ? insight.usi.slice(2, 4) : null,
    worthwhile: (square) => candidates.some((candidate) => candidate.move.slice(2, 4) === square.usi && value(candidates[0]) - value(candidate) <= 0.06),
    mateIn: (count, checks) => mates(count).some(({ move }) => play(position, move).checked === checks),
    engineMate: (count) => engineClaim(position.sfen, count, 'mate', `g${game.id}/${ply}`),
    engineThreatMate: () => engineClaim(turnedSfen(position), 99, 'threat of mate', `g${game.id}/${ply}`),
  }
}
const value = ({ score }) => ('mate' in score ? Number(score.mate > 0) : 1 / (1 + Math.exp(-score.cp / 600)))
const turnedSfen = (position) => {
  const next = position.clone()
  next.setColor(other(position.color))
  return next.sfen
}

const HONEST = ['loose', 'mate', 'mating', 'evadeTake', 'evadeMove', 'evadeBlock']

function checkPraise({ sfen, usi, idea }, approved, where) {
  if (!approved && netOf(at(sfen), usi) <= -6 && !HONEST.includes(idea.kind)) fail('praises a lost piece', where, `${idea.kind} ${usi}`)
}

function checkProblem(text, insight, game, reviews, ply, where) {
  const found = read.en.says(text)
  if (!found) return fail('unread problem', where, text)
  const before = at(game.sfens[ply - 1])
  const after = at(game.sfens[ply])
  const review = reviews[ply - 1]
  if (found.key === 'problem.allows') {
    tally('problem.allows')
    const next = { ...game, sfens: [...game.sfens.slice(0, ply + 1)], moves: [...game.moves.slice(0, ply), review.reply.move] }
    return readIdea(found.values.text, sceneAt(next, null, ply + 1, review.reply.move, true, text, where), where)
  }
  const scene = {
    before,
    after,
    me: before.color,
    review,
    usi: insight.usi,
    answer: game.moves[ply],
    engineMissed: () => engineClaim(before.sfen, 99, text, where),
    engineAllowed: () => engineClaim(after.sfen, 99, text, where),
  }
  judge(PROBLEM_CLAIMS, 'says', found.key, scene, found.values, text, where)
}

function checkMessage(message, game, reviews, ply, where) {
  tally(`message.${message.kind}`)
  if (message.kind === 'reading') return
  const { insight } = message
  if (message.kind === 'mistake') return checkProblem(message.text, insight, game, reviews, insight.ply, where)
  if (message.kind === 'idea') return readIdea(message.text, sceneAt(game, insight.review, ply, insight.usi, true, message.text, where), where)
  const found = read.en.says(message.text)
  if (!found) return fail('unread message', where, message.text)
  judge(MESSAGE_CLAIMS, 'says', found.key, turnOf(game, ply, message.insight), found.values, message.text, where)
}

function checkHint(game, reviews, ply, message, where) {
  const best = game.before[ply].candidates[0]
  const steps = hintSteps(game.sfens[ply], best, message)
  if (steps.length < 2) return fail('no hint', where, best.move)
  const usi = steps[1].arrow
  if (message?.chance || message?.kind === 'mate') {
    const found = read.en.says(steps[0].text)
    judge(MESSAGE_CLAIMS, 'says', found.key, turnOf(game, ply, message.insight), found.values, steps[0].text, where)
  }
  const text = steps[1].text.slice(steps[1].text.indexOf(': ') + 2)
  const next = { ...game, moves: [...game.moves.slice(0, ply), usi] }
  const shown = game.before[ply].candidates.find((candidate) => candidate.move === usi)
  const mates = !!shown && 'mate' in shown.score && shown.score.mate > 0
  const scene = { ...sceneAt(next, null, ply + 1, usi, true, text, where), previous: undefined, mates }
  readIdea(text, scene, `${where} hint`)
  if (/checkmate/.test(text) && !mates) fail('mate of another move', where, text)
  if (message?.chance || message?.kind === 'mate') return
  const { values } = ideaOf(game.sfens[ply], usi, { approved: true, review: { after: shown.score } })
  tally('hint.first')
  if (!hintHolds(steps[0].text, scene, values)) fail('first hint', where, `${steps[0].text} | ${steps[1].text}`)
}

async function sayIn(lang, make) {
  await i18n.changeLanguage(lang)
  return make()
}

function checkExchange(game, reviews, ply, en, ja, where) {
  const review = reviews[ply - 2]
  const scene = { before: at(game.sfens[ply - 2]), after: at(game.sfens[ply - 1]), review, answer: game.moves[ply - 1] }
  const claim = read.en.says(en.reason)
  if (!claim || !exchangeHolds(scene, claim.key, claim.values)) return fail('unsupported exchange', where, en.reason)
  tally(claim.key)
  for (const pair of ['reason', 'question']) {
    const key = pair === 'reason' ? claim.key : claim.key.replace('exchange.', 'retry.')
    if (squaresIn(ja[pair]).join() !== squaresIn(en[pair]).join()) fail('exchange squares differ', where, ja[pair])
    for (const [lang, says] of Object.entries({ ja, en })) {
      const text = says[pair]
      if (read[lang].says(text)?.key !== key || /\{\{|undefined|coachSays/.test(text)) fail('exchange text', where, text)
      if (text.length > STRIP[lang]) fail('exchange too long', where, text)
    }
  }
  if (en.live?.kind === 'chance' && en.live.linked) {
    const again = read.en.says(stripText(en.live))
    if (again?.key !== 'chance.again' || !exchangeHolds(scene, again.key, again.values)) fail('second chance', where, en.live.text)
    else tally(again.key)
    if (read.ja.says(stripText(ja.live))?.key !== again?.key || squaresIn(ja.live.text).join() !== squaresIn(en.live.text).join())
      fail('second chance differs', where, ja.live.text)
  } else if (en.live?.linked && (stripText(en.live) !== en.reason || stripText(ja.live) !== ja.reason)) fail('exchange strip', where, en.live.text)
  if (en.message?.kind === 'check' || en.message?.kind === 'mate' || en.message?.kind === 'danger') {
    if (en.live?.kind !== en.message.kind || en.live.text !== en.message.text) fail('urgent move hidden', where, en.message.text)
  }
}

async function checkTurn(game, reviews, ply, side) {
  const where = `g${game.id}/${ply} for ${side}`
  const line = { sfens: game.sfens, moves: game.moves }
  const mover = colorSide(at(game.sfens[ply - 1]).color)
  const exchange = mover !== side && reviews[ply - 2] && exchangeLesson(game.sfens.slice(0, ply + 1), game.moves.slice(0, ply), reviews[ply - 2])
  const insightsNow = (bothRated) =>
    [ply, ply - 1].flatMap((n) =>
      n < 1
        ? []
        : (insightAt(line, n, side, {
            review: bothRated || (n === ply) === (mover === side) ? reviews[n - 1] : null,
            candidate: n === ply ? game.threat[ply] : undefined,
          }) ?? []),
    )
  const make = () => {
    const insights = insightsNow(false)
    const scene = { sfen: game.sfens[ply], candidates: game.before[ply].candidates }
    const message = messageOf({ ...scene, insights, asks: true })
    const watched = messageOf({ ...scene, insights: insightsNow(true), asks: false })
    const live = messageOf({ ...scene, insights, asks: true, live: true, exchange })
    return { insights, message, watched, live, reason: exchange && exchangeText(exchange, false), question: exchange && exchangeText(exchange, true) }
  }
  const ja = await sayIn('ja', make)
  const en = await sayIn('en', make)
  const { insights, message, watched } = en
  if (exchange) checkExchange(game, reviews, ply, en, ja, where)
  const [last] = insights
  const review = reviews[ply - 1]
  const approved = !review || review.label === 'book' || !lostBy(review)
  if (last.yours) {
    checkPraise(last, approved, where)
    readIdea(ideaText(last.idea).text, sceneAt(game, review, ply, last.usi, approved, ideaText(last.idea).text, where), where)
    if (review && SOLID.includes(review.label) && last.idea.kind === 'loose') fail('rating against text', where, `${review.label} ${last.usi}`)
    if (last.problem) checkProblem(last.problem, last, game, reviews, ply, where)
  }
  if (!message) return
  for (const [lang, says] of Object.entries({ ja, en }))
    for (const text of [says.message.title, says.message.text, says.message.why ?? ''])
      if (/\{\{|undefined|coachSays|ideas\./.test(text) || (lang === 'ja' && /[a-z]{3}/.test(text))) fail('broken text', where, text)
  for (const [lang, says] of Object.entries({ ja, en }))
    if (stripText(says.message).length > STRIP[lang]) fail('too long for the phone', where, `${stripText(says.message).length} ${stripText(says.message)}`)
  if (squaresIn(ja.message.text).join() !== squaresIn(message.text).join()) fail('languages differ', where, `${ja.message.text} | ${message.text}`)
  if (!last.yours) checkMessage(message, game, reviews, ply, where)
  if (!last.yours && watched && (watched.text !== message.text || watched.kind !== message.kind)) checkMessage(watched, game, reviews, ply, `${where} watching`)
  if (!last.yours && game.before[ply].candidates.length) checkHint(game, reviews, ply, message, where)
}

function checkPresents(game, reviews, side) {
  const of = (sfen, usi) => reviews[game.sfens.findIndex((entry, i) => entry === sfen && game.moves[i] === usi)] ?? undefined
  const { taken, total } = presentsOf({ start: game.sfens[0], moves: game.moves }, side, of)
  counts.presentsTaken = (counts.presentsTaken ?? 0) + taken
  counts.presents = (counts.presents ?? 0) + total
  const free = game.moves.filter((usi, i) => {
    const position = at(game.sfens[i])
    const move = position.createMoveByUSI(usi)
    return colorSide(position.color) === side && move.capturedPieceType && gain(play(position, usi), move.to) === 0
  }).length
  if (taken > total || taken > free) fail('presents', `g${game.id} ${side}`, `${taken} of ${total}, free captures ${free}`)
}

const games = readdirSync(dir)
  .filter((name) => name.endsWith('.json'))
  .map((name) => JSON.parse(readFileSync(`${dir}/${name}`, 'utf8')))
  .map((game) => ({ ...game, id: game.id ?? game.g }))
  .filter(({ id, end }) => end && id >= only[0] && id <= only[1])

for (const game of games) {
  const reviews = reviewsOf(game)
  reviews.forEach((review, i) => review && checkRating(review, game, i, `g${game.id}/${i + 1}`))
  for (let ply = 1; ply < game.sfens.length; ply++) {
    if (!game.before[ply]) continue
    for (const side of ['sente', 'gote']) await checkTurn(game, reviews, ply, side)
  }
  for (const side of ['sente', 'gote']) checkPresents(game, reviews, side)
}

if (deep && later.length) {
  const search = await searcher(parseInfo, 'tsuyoura-mini')
  const asked = new Map(later.map((claim) => [`${claim.sfen}|${Math.sign(claim.moves)}`, claim]))
  for (const { sfen, moves, text, where } of asked.values()) {
    let mate = 0
    for (const time of [300, 1500, 5000, 15000]) {
      const { candidates } = await search(sfen, 1, time)
      mate = candidates[0] && 'mate' in candidates[0].score ? candidates[0].score.mate : 0
      if (Math.sign(mate) === Math.sign(moves)) break
    }
    tally('engine.mate')
    if (Math.sign(mate) !== Math.sign(moves)) fail('mate not found by the engine', where, `${text} ${sfen}`)
  }
}

const kinds = {}
for (const { kind } of wrong) kinds[kind] = (kinds[kind] ?? 0) + 1
if (flags.includes('--counts')) console.log(counts)
console.log({
  games: games.length,
  plies: games.reduce((sum, game) => sum + game.moves.length, 0),
  claims: Object.values(counts).reduce((a, b) => a + b, 0),
  wrong: wrong.length,
  mateClaims: later.length,
})
console.log(kinds)
const seen = {}
for (const { kind, where, text } of wrong)
  if ((seen[kind] = (seen[kind] ?? 0) + 1) <= (flags.includes('--all') ? 1e9 : 4)) console.log(`${kind} | ${where} | ${text}`)
process.exit(wrong.length ? 1 : 0)
