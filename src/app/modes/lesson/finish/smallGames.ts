import { InitialPositionSFEN } from 'tsshogi'
import { loadGames } from '@/app/games'
import { isFinished } from '@/app/path'
import { finishedChapters } from '@/data/curriculum'
import type { Text } from '@/data/strategies'
import type { SheetBoard } from '@/features/sheets/types'
import type { Course } from '@/utils/model'

type Kind = 'take' | 'race' | 'hunt' | 'battle'
export type SmallGame = { id: string; kind: Kind; after: string; name: Text; about: Text; picture: SheetBoard; possible?: number; take?: number }

const PAWN_RACE: SmallGame = {
  id: 'pawnRace',
  kind: 'race',
  after: 'rules-promotion',
  name: { ja: '歩の競走', en: 'Pawn race' },
  about: { ja: '歩を敵陣（奥の三段）に入れて、先に裏返したら勝ちです。', en: 'Get a pawn into the last three rows and flip it. First to flip wins.' },
  picture: { sfen: '4k4/9/2p1p1p2/9/9/9/2P1P1P2/9/4K4 b - 1', crop: [8, 3, 2, 7] },
}

const FOUR_GOLDS: SmallGame = {
  id: 'fourGolds',
  kind: 'hunt',
  after: 'rules-checkmate',
  name: { ja: '金四枚で王をつかまえる', en: 'Catch the king: four golds' },
  about: { ja: '相手は王だけ。歩に守られるマスへ、金を打ちましょう。', en: 'They have only a king. Drop your golds where a pawn protects them.' },
  picture: { sfen: '4k4/9/3P1P3/9/9/9/9/9/4K4 b 4G 1', crop: [7, 1, 3, 5] },
  possible: 2,
}

const TWO_ROOKS: SmallGame = {
  id: 'twoRooks',
  kind: 'hunt',
  after: 'basics-mate-words',
  name: { ja: '飛車二枚で王をつかまえる', en: 'Catch the king: two rooks' },
  about: { ja: '王に取られないように、離れたマスから追いましょう。', en: 'Chase the king from far away, where it cannot take your rooks.' },
  picture: { sfen: '4k4/9/9/9/9/9/9/9/4K4 b 2R 1', crop: [7, 1, 3, 5] },
  possible: 2,
}

const ROOK_AND_BISHOP: SmallGame = {
  id: 'rookAndBishop',
  kind: 'hunt',
  after: 'endgame-mate1',
  name: { ja: '飛車と角で王をつかまえる', en: 'Catch the king: rook and bishop' },
  about: { ja: '敵陣に入れて裏返すと、王の逃げ道をもっとふさげます。', en: 'Flip them in the enemy camp. Then they close even more exits.' },
  picture: { sfen: '4k4/9/9/9/9/9/9/1B5R1/4K4 b - 1' },
  possible: 4,
}

const RUNAWAY: SmallGame = {
  id: 'runaway',
  kind: 'hunt',
  after: 'basics-endgame',
  name: { ja: '逃げ出した王をつかまえる', en: 'Catch the king: out in the open' },
  about: {
    ja: '王は八方向へ逃げられます。飛車を打って、王が通れない線を作りましょう。',
    en: 'The king can run in eight directions. Use a rook to close a whole line.',
  },
  picture: { sfen: '9/9/4k4/9/9/9/9/9/4K4 b 2RG 1', crop: [7, 1, 3, 5] },
  possible: 3,
}

const PAWNS: SmallGame = {
  id: 'pawns',
  kind: 'take',
  take: 3,
  after: 'rules-game',
  name: { ja: '歩と金の小さな将棋', en: 'Pawns and golds' },
  about: { ja: '玉と金と歩だけ。先に駒を三枚取ったら勝ちです。', en: 'Kings, golds and pawns. First to take three pieces wins.' },
  picture: { sfen: '3gkg3/9/ppppppppp/9/9/9/PPPPPPPPP/9/3GKG3 b - 1', crop: [7, 6, 3, 9] },
}

const ONE_EACH: SmallGame = {
  id: 'oneEach',
  kind: 'take',
  take: 3,
  after: 'rules-moves',
  name: { ja: '一枚ずつの将棋', en: 'One of each' },
  about: { ja: '金・銀・桂・香を一枚ずつ。先に駒を三枚取ったら勝ちです。', en: 'One gold, silver, knight and lance each. First to take three wins.' },
  picture: { sfen: 'lnsgk4/9/ppppppppp/9/9/9/PPPPPPPPP/9/4KGSNL b - 1', crop: [5, 6, 1, 9] },
}

const SMALL_PIECES: SmallGame = {
  id: 'smallPieces',
  kind: 'take',
  take: 5,
  after: 'rules-setup',
  name: { ja: '飛車と角のない将棋', en: 'No rook, no bishop' },
  about: { ja: '飛車と角は、まだ箱の中。先に駒を五枚取ったら勝ちです。', en: 'No rook or bishop yet. First to take five pieces wins.' },
  picture: { sfen: 'lnsgkgsnl/9/ppppppppp/9/9/9/PPPPPPPPP/9/LNSGKGSNL b - 1', crop: [9, 6, 1, 9] },
}

const BIG_PIECES: SmallGame = {
  id: 'bigPieces',
  kind: 'battle',
  after: 'rules-drops',
  name: { ja: '飛車と角の将棋', en: 'Rook and bishop' },
  about: {
    ja: '相手の王をつかまえたら勝ちです。飛車や角は、敵陣に入れて裏返すと強くなります。',
    en: 'Catch their king to win. Your rook and bishop get stronger when you flip them in the enemy camp.',
  },
  picture: { sfen: '3gkg3/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/3GKG3 b - 1', crop: [8, 6, 2, 9] },
}

const WHOLE_BOARD: SmallGame = {
  id: 'wholeBoard',
  kind: 'battle',
  after: 'rules-tsume',
  name: { ja: '全部の駒で一局', en: 'The whole army' },
  about: { ja: '二十枚の駒を全部並べた、本当の一局です。', en: 'All twenty pieces in their places. This is the real game.' },
  picture: { sfen: InitialPositionSFEN.STANDARD, crop: [9, 6, 1, 9] },
}

export const SMALL_GAMES = [PAWNS, ONE_EACH, SMALL_PIECES, PAWN_RACE, FOUR_GOLDS, TWO_ROOKS, ROOK_AND_BISHOP, RUNAWAY, BIG_PIECES, WHOLE_BOARD]

const unitOf = ({ setupId }: Pick<Course, 'setupId'>) => setupId.slice('lesson-'.length)

export const smallGameAfter = (course: Pick<Course, 'setupId'>): SmallGame | undefined => SMALL_GAMES.find(({ after }) => after === unitOf(course))

export const smallGameAt = (sfen: string) => SMALL_GAMES.find(({ picture }) => picture.sfen === sfen)

export function hasOwnRules(start: string) {
  const kind = smallGameAt(start)?.kind
  return kind === 'take' || kind === 'race'
}

export const smallGoal = ({ id }: SmallGame) => (id === WHOLE_BOARD.id ? 'first' : 'small')

export const ownMoves = (moves: string[]) => Math.ceil(moves.length / 2)

const gamesOf = ({ picture }: SmallGame) => loadGames().filter((game) => game.vsAi && game.start === picture.sfen)

export const winsOf = (game: SmallGame) => gamesOf(game).filter(({ result }) => result === 'win')

export function smallGameRecord(game: SmallGame) {
  const wins = winsOf(game).map(({ moves }) => ownMoves(moves))
  return { played: gamesOf(game).length > 0, won: wins.length > 0, best: wins.length ? Math.min(...wins) : undefined }
}

export const smallGameFollowing = ({ id }: SmallGame) => SMALL_GAMES[(SMALL_GAMES.findIndex((game) => game.id === id) + 1) % SMALL_GAMES.length]

export const knowsSmallGame = ({ after }: SmallGame, finished = finishedChapters()) => isFinished([after], finished)

export const smallGameForToday = (finished = finishedChapters()): SmallGame | undefined =>
  SMALL_GAMES.find((game) => knowsSmallGame(game, finished) && !smallGameRecord(game).won)
