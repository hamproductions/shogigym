import { InitialPositionSFEN } from 'tsshogi'
import { loadGames } from '@/app/games'
import type { Text } from '@/data/strategies'
import type { SheetBoard } from '@/features/sheets/types'
import type { Course } from '@/utils/model'

export type SmallGame = { id: string; name: Text; about: Text; picture: SheetBoard }

const PAWNS: SmallGame = {
  id: 'pawns',
  name: { ja: '歩と金の小さな将棋', en: 'Pawns and golds' },
  about: { ja: '玉と金と歩だけ。どれも、もう知っている駒です。', en: 'Only kings, golds and pawns: the pieces you know.' },
  picture: { sfen: '3gkg3/9/ppppppppp/9/9/9/PPPPPPPPP/9/3GKG3 b - 1', crop: [7, 6, 3, 9] },
}

const ONE_EACH: SmallGame = {
  id: 'oneEach',
  name: { ja: '一枚ずつの将棋', en: 'One of each' },
  about: { ja: '金・銀・桂・香を一枚ずつ。右側だけに並びます。', en: 'One gold, one silver, one knight and one lance, all on your right side.' },
  picture: { sfen: 'lnsgk4/9/ppppppppp/9/9/9/PPPPPPPPP/9/4KGSNL b - 1', crop: [5, 6, 1, 9] },
}

const SMALL_PIECES: SmallGame = {
  id: 'smallPieces',
  name: { ja: '飛車と角のない将棋', en: 'No rook, no bishop' },
  about: { ja: '一番下の段を全部並べます。飛車と角は、まだ箱の中です。', en: 'The whole back row in its place. The two big pieces stay in the box.' },
  picture: { sfen: 'lnsgkgsnl/9/ppppppppp/9/9/9/PPPPPPPPP/9/LNSGKGSNL b - 1', crop: [9, 6, 1, 9] },
}

const BIG_PIECES: SmallGame = {
  id: 'bigPieces',
  name: { ja: '飛車と角の将棋', en: 'Rook and bishop' },
  about: { ja: '飛車と角は遠くまで動けます。敵陣に入れて、裏返しましょう。', en: 'Your rook and bishop run far. Get one into the enemy camp and flip it.' },
  picture: { sfen: '3gkg3/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/3GKG3 b - 1', crop: [8, 6, 2, 9] },
}

const WHOLE_BOARD: SmallGame = {
  id: 'wholeBoard',
  name: { ja: '全部の駒で一局', en: 'The whole army' },
  about: { ja: '二十枚の駒を全部並べた、本当の一局です。', en: 'All twenty pieces in their places. This is the real game.' },
  picture: { sfen: InitialPositionSFEN.STANDARD, crop: [9, 6, 1, 9] },
}

export const SMALL_GAMES = [PAWNS, ONE_EACH, SMALL_PIECES, BIG_PIECES, WHOLE_BOARD]

const AFTER_UNIT: Record<string, SmallGame> = {
  'lesson-rules-game': PAWNS,
  'lesson-rules-moves': ONE_EACH,
  'lesson-rules-setup': SMALL_PIECES,
  'lesson-rules-promotion': BIG_PIECES,
  'lesson-rules-drops': BIG_PIECES,
  'lesson-rules-checkmate': WHOLE_BOARD,
}

export const smallGameAfter = ({ setupId }: Pick<Course, 'setupId'>): SmallGame | undefined => AFTER_UNIT[setupId]

export const smallGameAt = (sfen: string) => SMALL_GAMES.find(({ picture }) => picture.sfen === sfen)

export function smallGameRecord({ picture }: SmallGame) {
  const games = loadGames().filter((game) => game.vsAi && game.start === picture.sfen)
  return { played: games.length > 0, won: games.some(({ result }) => result === 'win') }
}
