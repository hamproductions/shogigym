import { STRENGTH, type AiStrength } from '@/appearance/settings'
import i18n from '@/utils/i18n'
import type { Text } from './strategies'

export type Opponent = {
  id: string
  name: Text
  mark: string
  strength: AiStrength
  aiStrategy: string
  watch: Text
  help: { unit: string; label: Text }
  board: { sfen: string; move?: string }
}

export const OPPONENTS: Opponent[] = [
  {
    id: 'chick',
    name: { ja: 'ひよこ', en: 'Chick' },
    mark: '雛',
    strength: 'first',
    aiStrategy: 'nakabisha',
    watch: {
      ja: '飛車を真ん中の列に置きます。取られそうな駒によく気づかないので、ただで取れる駒を探しましょう。',
      en: 'Puts the rook on the middle file. Often misses that a piece can be taken, so look for free pieces.',
    },
    help: { unit: 'basics-value', label: { ja: '駒の価値と駒得', en: 'What each piece is worth' } },
    board: { sfen: 'lnsgkgsnl/1r5b1/pppp1pppp/4p4/9/2P4P1/PP1PPPP1P/1B5R1/LNSGKGSNL w - 1', move: '8b5b' },
  },
  {
    id: 'rabbit',
    name: { ja: 'うさぎ', en: 'Rabbit' },
    mark: '兎',
    strength: 'novice',
    aiStrategy: 'aigakari',
    watch: {
      ja: '飛車の前の歩をどんどん進めます。歩がぶつかる場所を、金や銀で先に守っておきましょう。',
      en: 'Runs the pawn in front of the rook. Guard the square where it will arrive with a gold or silver first.',
    },
    help: { unit: 'basics-opening', label: { ja: '駒を働かせて玉を守る', en: 'Bring pieces out, keep the king safe' } },
    board: { sfen: 'lnsgkgsnl/1r5b1/p1ppppppp/1p7/9/2P6/PP1PPPPPP/1B1S3R1/LN1GKGSNL w - 1', move: '8d8e' },
  },
  {
    id: 'boar',
    name: { ja: 'いのしし', en: 'Boar' },
    mark: '猪',
    strength: 'novice',
    aiStrategy: 'bougin',
    watch: {
      ja: '銀がまっすぐ攻めてきます。後ろに飛車がいるので、攻める駒と守る駒の数を数えましょう。',
      en: 'A silver charges straight at you with the rook behind it. Count the attackers and your defenders.',
    },
    help: { unit: 'basics-attack-defense', label: { ja: '攻めと受けの読み方', en: 'Count attackers and defenders' } },
    board: { sfen: 'ln1gkgsnl/1r5b1/psppppppp/9/1p7/2P6/PPBPPPPPP/1SG4R1/LN1K1GSNL w - 1', move: '8c8d' },
  },
  {
    id: 'turtle',
    name: { ja: 'かめ', en: 'Turtle' },
    mark: '亀',
    strength: 'learner',
    aiStrategy: 'yagura',
    watch: {
      ja: '金と銀で玉の家を作ってから攻めます。家ができる前に、あなたも玉を守りましょう。',
      en: 'Builds a house of golds and silvers for the king, then attacks. Use that time to guard your own king.',
    },
    help: { unit: 'castles-first', label: { ja: '最初に覚える囲い', en: 'First castles for your king' } },
    board: { sfen: 'ln4bnl/1r1sg1k2/3p1gspp/ppp1ppp2/9/P1PPPPP2/1PSGB2PP/2G2S1R1/LNK4NL w - 1', move: '3b2b' },
  },
  {
    id: 'fox',
    name: { ja: 'きつね', en: 'Fox' },
    mark: '狐',
    strength: 'learner',
    aiStrategy: 'migishiken',
    watch: {
      ja: '飛車・銀・桂で同じ場所をねらいます。歩がぶつかる前に、そこを守る駒を増やしましょう。',
      en: 'Rook, silver and knight all aim at one spot. Add a defender there before the pawns meet.',
    },
    help: { unit: 'shiken-vs-migishiken', label: { ja: '右四間飛車の受け方', en: 'Defend against this attack' } },
    board: { sfen: 'l2gkgsnl/3r3b1/ppn1pp1pp/2pps1p2/9/2PP5/PPB1PPPPP/2SRG1S2/LN3GKNL w - 1', move: '6d6e' },
  },
  {
    id: 'shino',
    name: { ja: 'シノ', en: 'Shino' },
    mark: 'シノ',
    strength: 'beginner',
    aiStrategy: 'shikenbisha',
    watch: {
      ja: '飛車を横へ動かし、玉は反対側へ逃がします。攻めると、空いた場所へ飛車や角が出てきます。',
      en: 'Slides the rook sideways and walks the king the other way. When you attack, the rook and bishop come out through the gaps.',
    },
    help: { unit: 'taifuri-basics', label: { ja: '振り飛車と戦う', en: 'Playing against a rook that moves sideways' } },
    board: { sfen: 'lnsgkgsnl/1r5b1/ppppp2pp/5pp2/9/2P4P1/PP1PPPP1P/1B3S1R1/LNSGKG1NL w - 1', move: '8b4b' },
  },
  {
    id: 'bear',
    name: { ja: 'くま', en: 'Bear' },
    mark: '熊',
    strength: 'club',
    aiStrategy: 'ibisha-anaguma',
    watch: {
      ja: '玉を盤のすみに隠します。とても固いので、隠れる前に動くか、端の歩から攻めます。',
      en: 'Hides the king in the corner. It is very solid there, so act before it hides, or attack along the edge.',
    },
    help: { unit: 'attack-anaguma', label: { ja: '穴熊のくずし方', en: 'Break the corner castle' } },
    board: { sfen: 'lnsg1gsn1/1r5kl/p1pp1pbpp/1p2p1p2/9/2PP5/PP2PPPPP/1BSRG1SK1/LN3G1NL w - 1', move: '2b1a' },
  },
  {
    id: 'fumiriya',
    name: { ja: 'フミリヤ', en: 'Fumiriya' },
    mark: 'フミ',
    strength: 'club',
    aiStrategy: 'kakugawari',
    watch: {
      ja: '早く角を交換します。そのあと角を打たれるので、自分の陣地に空いた場所を作らないようにします。',
      en: 'Trades bishops early. A bishop can then be dropped anywhere, so leave no open squares in your camp.',
    },
    help: { unit: 'kakugawari-basics', label: { ja: '角を交換する戦い方', en: 'Games where bishops are traded' } },
    board: { sfen: 'lnsgkgsnl/1r5b1/p1pppp1pp/6p2/1p7/2P4P1/PPBPPPP1P/1S5R1/LN1GKGSNL w - 1', move: '2b7g+' },
  },
  {
    id: 'hawk',
    name: { ja: 'たか', en: 'Hawk' },
    mark: '鷹',
    strength: 'strong',
    aiStrategy: 'mukaibisha',
    watch: {
      ja: '飛車をあなたの飛車の正面に置きます。飛車の前の歩がぶつかったら、どちらが得かを先に数えましょう。',
      en: 'Puts the rook face to face with yours. When the pawns between them meet, count who gains before you take.',
    },
    help: { unit: 'mukai-build', label: { ja: '向かい飛車のねらい', en: 'What this opening wants' } },
    board: { sfen: 'lnsgkgsnl/1r7/ppppp1bpp/5pp2/7P1/2P6/PP1PPPP1P/1B3S1R1/LNSGKG1NL w - 1', move: '8b2b' },
  },
  {
    id: 'dragon',
    name: { ja: 'りゅう', en: 'Dragon' },
    mark: '龍',
    strength: 'max',
    aiStrategy: 'random',
    watch: {
      ja: '毎回ちがう戦い方で来ます。すきを見せるとすぐ攻められます。負けた一局を見直すと力がつきます。',
      en: 'Plays a different opening every time and punishes every gap. Go back over the game afterwards to learn from it.',
    },
    help: { unit: 'endgame-defense', label: { ja: '玉の守り方', en: 'How to defend your king' } },
    board: { sfen: 'lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1' },
  },
]

const KEY = 'joseki-practice:opponents:v1'

export type Win = { date: string; moves: number }
type Stored = { last?: string; beaten: Record<string, Win> }

function read(): Stored {
  try {
    return { beaten: {}, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') }
  } catch {
    return { beaten: {} }
  }
}

function write(next: Stored) {
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch (error) {
    console.warn('opponents not persisted', error)
  }
}

export const beatenOpponents = () => read().beaten

export const rememberOpponent = (id: string) => write({ ...read(), last: id })

export function currentOpponent(strength: AiStrength): Opponent | undefined {
  const { last } = read()
  return OPPONENTS.find((opponent) => opponent.id === last && opponent.strength === strength)
}

export const opponentAt = (strength: AiStrength) => currentOpponent(strength) ?? OPPONENTS.find((opponent) => opponent.strength === strength)!

export function opponentName(strength: AiStrength) {
  const name = currentOpponent(strength)?.name
  return name ? (i18n.language === 'ja' ? name.ja : name.en) : i18n.t('plate.ai', { level: STRENGTH[strength].label })
}

export function recordWin(strength: AiStrength, moves: number, now = new Date()) {
  const opponent = currentOpponent(strength)
  if (!opponent) return
  const stored = read()
  const best = stored.beaten[opponent.id]
  if (best && best.moves <= moves) return
  const date = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((part) => String(part).padStart(2, '0')).join('-')
  write({ ...stored, beaten: { ...stored.beaten, [opponent.id]: { date, moves } } })
}
