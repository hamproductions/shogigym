import { Color, PieceType, Square, type Piece } from 'tsshogi'
import { applyUsi, positionOf } from '@/utils/shogi'
import type { Lang } from '@/appearance/settings'
import type { Text } from '@/data/strategies'
import { sees } from './pieces'

type Scene = {
  sfen: string
  to: Square
  from: Square | null
  moved: PieceType
  facing: Piece | null
  targets: Square[]
  king: Square | undefined
  supported: boolean
  attackers: Piece[]
  mine: (sq: Square) => boolean
}
type Look = Text & { when?: (scene: Scene) => boolean }

export type Tesuji = Text & { explain: Text; look: Look[] }

const VALUABLE = new Set([PieceType.ROOK, PieceType.BISHOP, PieceType.GOLD, PieceType.SILVER, PieceType.DRAGON, PieceType.HORSE])

const STRAIGHT = new Set([PieceType.ROOK, PieceType.LANCE, PieceType.DRAGON])
const DIAGONAL = new Set([PieceType.BISHOP, PieceType.HORSE])

const guards = (sfen: string, target: Square, by?: (sq: Square) => boolean) => {
  const { board } = positionOf(sfen)
  const owner = board.at(target)?.color
  return board.listNonEmptySquares().filter((sq) => (by ? by(sq) : board.at(sq)!.color === owner) && sees(sfen, sq).some((seen) => seen.equals(target)))
}

const guardedBy = (sfen: string, file: number, rank: number, by: (sq: Square) => boolean) =>
  file >= 1 && file <= 9 && rank >= 1 && rank <= 9 && guards(sfen, new Square(file, rank), by).length > 0

const blocksOwnLine = (sfen: string, pawn: Square, mine: (sq: Square) => boolean) => {
  const { board } = positionOf(sfen)
  return guards(sfen, pawn, mine).some((sq) => {
    const straight = sq.file === pawn.file || sq.rank === pawn.rank
    if (!(straight ? STRAIGHT : DIAGONAL).has(board.at(sq)!.type)) return false
    const file = pawn.file + Math.sign(pawn.file - sq.file)
    const rank = pawn.rank + Math.sign(pawn.rank - sq.rank)
    return file >= 1 && file <= 9 && rank >= 1 && rank <= 9 && !mine(new Square(file, rank))
  })
}

const MAJOR = new Set([PieceType.ROOK, PieceType.BISHOP, PieceType.DRAGON, PieceType.HORSE])

const coversGold = (sfen: string, to: Square, step: number, mine: (sq: Square) => boolean) => {
  const { board } = positionOf(sfen)
  const above = to.rank + step
  if (above < 1 || above > 9) return false
  const over = new Square(to.file, above)
  const camp = (sq: Square) => Math.abs(sq.rank - to.rank) <= 2
  return (
    mine(over) &&
    board.at(over)!.type === PieceType.GOLD &&
    board.listNonEmptySquares().some((sq) => !mine(sq) && MAJOR.has(board.at(sq)!.type) && sees(sfen, sq).some(camp))
  )
}

const T = {
  sokofu: {
    ja: '底歩',
    en: 'Bottom pawn',
    explain: {
      ja: '自陣の一番下に打つ歩。横からの飛車や龍の利きを止めます。「金底の歩、岩より堅し」といいます。',
      en: 'A pawn dropped on your own back rank stops a rook attacking from the side. The proverb calls a pawn under a gold harder than rock.',
    },
    look: [
      {
        when: ({ sfen, to, mine }) => [-1, 1].some((step) => coversGold(sfen, to, step, mine)),
        ja: '相手の大駒が自陣を攻めていて、金の下のマスが空いている',
        en: 'An enemy rook or bishop attacks your back ranks, and the square under your gold is empty.',
      },
      {
        ja: '自陣の一番下のマスが空いていて、その筋に自分の歩がない',
        en: 'A square on your back rank is empty, and you have no pawn of your own on that file.',
      },
    ],
  },
  awase: {
    ja: '合わせの歩',
    en: 'Matching pawn',
    explain: {
      ja: '相手の歩の前に、持ち駒の歩を向かい合わせに打つ手。歩を取らせて前へ呼び、筋を開けます。',
      en: 'A pawn from hand placed face to face with the enemy pawn, to open the file or pull the pawn forward.',
    },
    look: [
      {
        ja: '相手の歩のすぐ前が空いていて、その筋に自分の歩がない',
        en: 'The square in front of an enemy pawn is empty, and you have no pawn of your own on that file.',
      },
    ],
  },
  shoten: {
    ja: '焦点の歩',
    en: 'Focal pawn',
    explain: {
      ja: 'いくつもの駒の利きが重なる場所に打つ歩。どの駒で取っても、もとの守りが一つ外れます。',
      en: 'Dropped where several enemy pieces meet: whichever piece takes, another one loses its job.',
    },
    look: [{ ja: '相手の駒が二枚以上利いている空きマスがある', en: 'An empty square that two or more enemy pieces guard.' }],
  },
  tataki: {
    ja: '叩きの歩',
    en: 'Striking pawn',
    explain: {
      ja: '相手の駒のすぐ前に打つ歩。取れば形が崩れ、逃げれば守りが薄くなります。',
      en: 'A pawn dropped right in front of an enemy piece to pull it forward or make it move out of place.',
    },
    look: [
      {
        when: ({ facing }) => facing?.type === PieceType.KING,
        ja: '玉のすぐ前のマスが空いていて、歩を打てば王手になる',
        en: 'The square right in front of the king is empty, so a pawn dropped there is check.',
      },
      {
        when: ({ facing }) => facing?.type === PieceType.GOLD || facing?.type === PieceType.SILVER,
        ja: '金や銀のすぐ前のマスが空いている',
        en: 'The square right in front of an enemy gold or silver is empty.',
      },
      {
        ja: '相手の駒のすぐ前のマスが空いていて、そこに歩を打てる',
        en: 'The square right in front of an enemy piece is empty, and you can drop a pawn there.',
      },
    ],
  },
  tare: {
    ja: '垂れ歩',
    en: 'Dangling pawn',
    explain: {
      ja: '次に成れる場所に打っておく歩。放っておけば「と金」になるので、相手は受けに手を使います。',
      en: 'A pawn dropped a little way from the enemy, ready to promote next move. It is hard to stop.',
    },
    look: [
      {
        when: ({ attackers }) => !attackers.length,
        ja: '敵陣の一つ手前に、相手の駒が利いていない空きマスがある',
        en: 'An empty square just outside the enemy camp that no enemy piece guards.',
      },
      {
        ja: '敵陣の一つ手前のマスが空いていて、その先のマスも空いている',
        en: 'A square just outside the enemy camp is empty, and so is the square after it.',
      },
    ],
  },
  tsukisute: {
    ja: '突き捨ての歩',
    en: 'Pawn sacrifice',
    explain: {
      ja: '取られるのを承知で歩をぶつける手。飛車や角、桂の通り道が開きます。',
      en: 'A pawn pushed into the enemy pawn on purpose, to open a line for your rook or bishop.',
    },
    look: [
      {
        when: ({ sfen, from, mine }) => blocksOwnLine(sfen, from!, mine),
        ja: '自分の歩が、自分の飛車や角、香の道をふさいでいる',
        en: 'Your own pawn stands in the way of your rook, bishop or lance.',
      },
      {
        when: ({ supported }) => supported,
        ja: '自分の歩と相手の歩が一マスあけて向かい合い、間のマスに自分の別の駒が利いている',
        en: 'Your pawn and an enemy pawn face each other across one empty square, and another of your pieces guards that square.',
      },
      { ja: '自分の歩と相手の歩が、一マスあけて向かい合っている', en: 'Your pawn and an enemy pawn face each other across one empty square.' },
    ],
  },
  ohteHisha: {
    ja: '王手飛車取り',
    en: 'Check and rook fork',
    explain: {
      ja: '王手と飛車取りを同時にかける手。玉が逃げる間に飛車を取れます。',
      en: 'Check and attack the rook at once: the king must escape and the rook falls.',
    },
    look: [{ ja: '自分の駒が、玉と飛車の両方に届くマスがある', en: 'One square from which your piece reaches both the king and the rook.' }],
  },
  ohteTori: {
    ja: '王手両取り',
    en: 'Check and fork',
    explain: {
      ja: '王手をしながら、別の大事な駒も狙う手。玉が逃げたあとに、その駒を取れます。',
      en: 'Check and attack another valuable piece at once: after the king escapes, you take the piece.',
    },
    look: [{ ja: '自分の駒が、玉と角の両方に届くマスがある', en: 'One square from which your piece reaches both the king and the bishop.' }],
  },
  fundoshi: {
    ja: 'ふんどしの桂',
    en: 'Knight fork',
    explain: {
      ja: '桂一枚で二つの駒を同時に狙う手。桂は飛び越えるので、間に駒を打って防げません。',
      en: 'A knight attacking two pieces at once. Knights jump, so the fork cannot be blocked.',
    },
    look: [{ ja: '大事な駒が二つ、一筋あけて同じ段に並んでいる', en: 'Two valuable pieces on the same rank with one file between them.' }],
  },
  wariuchi: {
    ja: '割り打ちの銀',
    en: 'Splitting silver',
    explain: {
      ja: '二つの駒の間の奥に銀を打ち、斜め後ろの利きで両方を狙う手。',
      en: 'A silver dropped between two pieces so its diagonal steps back attack both.',
    },
    look: [
      {
        when: ({ to, targets }) =>
          targets.filter((sq) => sq.rank !== to.rank && targets.some((other) => other.rank === sq.rank && Math.abs(other.file - sq.file) === 2)).length >= 2,
        ja: '大事な駒が二つ、一筋あけて同じ段に並び、その間の一つ奥が空いている',
        en: 'Two valuable pieces on the same rank with one file between them, and an empty square just behind the gap.',
      },
      { ja: '銀を打つと、大事な駒二つに同時に届く空きマスがある', en: 'An empty square where a silver would attack two valuable pieces.' },
    ],
  },
  ryodori: {
    ja: '両取り',
    en: 'Fork',
    explain: { ja: '一手で二つの大事な駒を狙う手。相手は片方しか守れません。', en: 'One move attacks two valuable pieces; the opponent can only save one.' },
    look: [
      {
        when: ({ sfen, targets }) => targets.filter((sq) => !guards(sfen, sq).length).length >= 2,
        ja: 'ほかの駒に守られていない大事な駒が二つあり、その両方に届くマスがある',
        en: 'Two valuable pieces that nothing defends, and one square from which your piece reaches both.',
      },
      { ja: '自分の駒が、大事な駒二つに同時に届くマスがある', en: 'One square from which your piece attacks two valuable pieces.' },
    ],
  },
  atamakin: {
    ja: '頭金',
    en: 'Gold on the head',
    explain: {
      ja: '玉のすぐ前に打つ金。支えがあれば、そのまま詰むことが多い手です。',
      en: 'A gold dropped right in front of the king. When it is protected, this is often mate.',
    },
    look: [
      {
        when: ({ supported }) => supported,
        ja: '玉のすぐ前のマスが空いていて、自分の別の駒が利いている',
        en: 'The square in front of the king is empty, and another of your pieces already guards it.',
      },
      { ja: '玉のすぐ前のマスが空いている', en: 'The square right in front of the king is empty.' },
    ],
  },
  ryooute: {
    ja: '両王手',
    en: 'Double check',
    explain: {
      ja: '二枚の駒で同時に王手をかける手。合駒でも、片方を取っても防げず、玉は逃げるしかありません。',
      en: 'Two pieces give check at once. Blocking or capturing cannot stop both, so the king must move.',
    },
    look: [
      {
        ja: '玉を狙う飛車や角、香の前に自分の駒がいて、その駒も動いた先で王手になる',
        en: 'Your own piece blocks your rook, bishop or lance from the king, and it can give check where it lands.',
      },
    ],
  },
  akiOute: {
    ja: '空き王手',
    en: 'Discovered check',
    explain: {
      ja: '前の駒を動かして、後ろの駒で王手をかける手。動いた駒は、同時に別の仕事ができます。',
      en: 'Moving one piece uncovers check from another behind it, so the moved piece can grab something for free.',
    },
    look: [
      { ja: '玉と自分の飛車や角、香の間に、自分の駒が一枚だけいる', en: 'Only one of your own pieces stands between your rook, bishop or lance and the king.' },
    ],
  },
  shirikin: {
    ja: '尻金',
    en: 'Gold from behind',
    explain: {
      ja: '玉の後ろから打つ金。玉を前へ追い出し、待っている自分の駒の方へ向かわせます。',
      en: 'A gold dropped behind the king. It pushes the king up into your attackers.',
    },
    look: [
      {
        when: ({ sfen, king, to, mine }) => [-1, 0, 1].some((side) => guardedBy(sfen, king!.file + side, 2 * king!.rank - to.rank, mine)),
        ja: '玉の後ろのマスが空いていて、玉の前のマスには自分の駒が利いている',
        en: 'The square behind the king is empty, and your pieces already guard a square in front of it.',
      },
      { ja: '玉の後ろのマスが空いている', en: 'The square right behind the king is empty.' },
    ],
  },
  katagin: {
    ja: '肩銀',
    en: 'Shoulder silver',
    explain: {
      ja: '玉の斜め前に打つ銀。王手をしながら、玉が逃げたい場所も押さえます。',
      en: 'A silver dropped diagonally in front of the king: check, and it covers the squares the king would run to.',
    },
    look: [
      {
        when: ({ supported }) => supported,
        ja: '玉の斜め前のマスが空いていて、そこに自分の別の駒が利いている',
        en: 'An empty square diagonally in front of the king that another of your pieces guards.',
      },
      { ja: '玉の斜め前のマスが空いている', en: 'The square diagonally in front of the king is empty.' },
    ],
  },
  ikkenryu: {
    ja: '一間竜',
    en: 'Dragon one gap away',
    explain: {
      ja: '玉から一マスあけて、龍で王手をする形。玉は龍を取れず、間に駒を打っても狙われ続けます。',
      en: 'A dragon giving check from two squares away. The king cannot attack it, and the gap is hard to block.',
    },
    look: [
      {
        when: ({ moved }) => moved === PieceType.DRAGON,
        ja: '龍が玉と同じ筋か段に入れて、間が一マスになる',
        en: 'Your dragon can reach the king’s file or rank with exactly one square between them.',
      },
      {
        ja: '飛車が成って玉と同じ筋か段に並び、間が一マスになる',
        en: 'Your rook can promote on the king’s file or rank with exactly one square between them.',
      },
    ],
  },
  tsurushikei: {
    ja: '吊るし桂',
    en: 'Hanging knight',
    explain: {
      ja: '玉の二つ前に打つ桂。玉の左右の逃げ道を同時に押さえます。',
      en: 'A knight dropped two squares in front of the king: it covers the squares on both sides of the king.',
    },
    look: [
      {
        ja: '玉の二つ前のマスが空いている。そこからは、玉の左右のマスに桂が利く',
        en: 'The square two in front of the king is empty. From there a knight covers the squares on both sides of the king.',
      },
    ],
  },
  sutegoma: {
    ja: '捨て駒の王手',
    en: 'Sacrifice check',
    explain: {
      ja: '取られる駒でわざと王手をする手。玉や守りの駒を、その場所へ引き寄せます。',
      en: 'A check with a piece that can be taken. Pulling the king or a defender onto that square opens the mate.',
    },
    look: [
      {
        when: ({ attackers }) => attackers.every((piece) => piece.type === PieceType.KING),
        ja: '玉だけが利いているマスで、王手をかけられる',
        en: 'You can give check on a square that only the king guards.',
      },
      { ja: '相手の守りの駒が利いているマスで、王手をかけられる', en: 'You can give check on a square that an enemy defender guards.' },
    ],
  },
  haragin: {
    ja: '腹銀',
    en: 'Belly silver',
    explain: {
      ja: '玉の真横に打つ銀。玉のすぐ前と後ろのマスを同時に押さえます。',
      en: 'A silver dropped beside the king. It covers the squares right in front of and right behind the king.',
    },
    look: [
      {
        ja: '玉の真横のマスが空いている。そこからは、玉の前と後ろのマスに銀が利く',
        en: 'The square beside the king is empty. From there a silver covers the squares in front of and behind the king.',
      },
    ],
  },
} satisfies Record<string, Tesuji>

export function tesujiLook(kind: Tesuji, sfen: string, usi: string): Text {
  const after = applyUsi(sfen, usi)
  const to = Square.newByUSI(usi.slice(2, 4))
  if (!after || !to) return kind.look.at(-1)!
  const { board, color } = positionOf(sfen)
  const settled = positionOf(after).board
  const from = Square.newByUSI(usi.slice(0, 2)) ?? null
  const front = ahead(to, color)
  const mine = (sq: Square) => board.at(sq)?.color === color
  const theirs = (sq: Square) => !!settled.at(sq) && settled.at(sq)!.color !== color
  const scene: Scene = {
    sfen,
    to,
    from,
    moved: from ? board.at(from)!.type : settled.at(to)!.type,
    facing: front && theirs(front) ? settled.at(front) : null,
    targets: sees(after, to).filter((sq) => theirs(sq) && VALUABLE.has(settled.at(sq)!.type)),
    king: settled.listNonEmptySquares().find((sq) => theirs(sq) && settled.at(sq)!.type === PieceType.KING),
    supported: guards(sfen, to, (sq) => mine(sq) && !(from && sq.equals(from))).length > 0,
    attackers: guards(after, to, theirs).map((sq) => settled.at(sq)!),
    mine,
  }
  return kind.look.find(({ when }) => !when || when(scene))!
}

const BY_NAME = new Map<string, Tesuji>(Object.values(T).map((kind) => [kind.ja, kind]))

export const tesujiLabel = (name: string, lang: Lang) => (lang === 'ja' ? name : `${tesujiByName(name).en} (${name})`)

export const tesujiName = (name: string, lang: Lang) => (lang === 'ja' ? name : (BY_NAME.get(name)?.en ?? name))

export const tesujiByName = (name: string) => BY_NAME.get(name)!

const ahead = (sq: Square, color: Color) => {
  const rank = sq.rank + (color === Color.BLACK ? -1 : 1)
  return rank >= 1 && rank <= 9 ? new Square(sq.file, rank) : null
}

export function detectTesuji(before: string, usi: string): Tesuji | null {
  const after = applyUsi(before, usi)
  if (!after) return null
  const pos = positionOf(after)
  const prev = positionOf(before)
  const to = Square.newByUSI(usi.slice(2, 4))
  if (!to) return null
  const piece = pos.board.at(to)
  if (!piece) return null
  const me = piece.color
  const drop = usi[1] === '*'
  const front = ahead(to, me)
  const frontPiece = front ? pos.board.at(front) : null
  const enemyAhead = frontPiece && frontPiece.color !== me ? frontPiece : null
  const enemySquares = pos.board.listNonEmptySquares().filter((sq) => pos.board.at(sq)!.color !== me)
  const attackers = enemySquares.filter((sq) => sees(after, sq).some((t) => t.equals(to))).length
  const hits = sees(after, to)
    .map((sq) => pos.board.at(sq))
    .filter((p) => p && p.color !== me)
  const king = hits.some((p) => p!.type === PieceType.KING)
  const valuable = hits.filter((p) => VALUABLE.has(p!.type))

  const enemyKing = enemySquares.find((sq) => pos.board.at(sq)!.type === PieceType.KING)
  const checkers = enemyKing
    ? pos.board.listNonEmptySquares().filter((sq) => pos.board.at(sq)!.color === me && sees(after, sq).some((t) => t.equals(enemyKing)))
    : []
  if (checkers.length >= 2) return T.ryooute
  if (checkers.length === 1 && !checkers[0].equals(to)) return T.akiOute
  if (king && attackers === 0 && hits.some((p) => p!.type === PieceType.ROOK || p!.type === PieceType.DRAGON)) return T.ohteHisha
  if (king && attackers === 0 && piece.type !== PieceType.PAWN && hits.some((p) => p!.type === PieceType.BISHOP || p!.type === PieceType.HORSE))
    return T.ohteTori
  if (piece.type === PieceType.PAWN) {
    if (drop) {
      if ((me === Color.BLACK && to.rank === 9) || (me === Color.WHITE && to.rank === 1)) return T.sokofu
      if (enemyAhead?.type === PieceType.PAWN) return T.awase
      if (attackers >= 2) return T.shoten
      if (enemyAhead) return T.tataki
      const rel = me === Color.BLACK ? to.rank : 10 - to.rank
      if (rel === 4 && !frontPiece) return T.tare
    } else if (enemyAhead?.type === PieceType.PAWN && !prev.board.at(to)) return T.tsukisute
    return null
  }
  if (drop && piece.type === PieceType.GOLD && king && frontPiece?.type === PieceType.KING && frontPiece.color !== me) return T.atamakin
  if (enemyKing && drop) {
    const fwd = me === Color.BLACK ? 1 : -1
    const df = to.file - enemyKing.file
    const dr = (to.rank - enemyKing.rank) * fwd
    if (piece.type === PieceType.GOLD && df === 0 && dr === -1 && king) return T.shirikin
    if (piece.type === PieceType.SILVER && Math.abs(df) === 1 && dr === 1 && king) return T.katagin
    if (piece.type === PieceType.KNIGHT && df === 0 && dr === 2) return T.tsurushikei
  }
  if (
    enemyKing &&
    king &&
    piece.type === PieceType.DRAGON &&
    ((to.file === enemyKing.file && Math.abs(to.rank - enemyKing.rank) === 2) || (to.rank === enemyKing.rank && Math.abs(to.file - enemyKing.file) === 2))
  )
    return T.ikkenryu
  if (
    drop &&
    piece.type === PieceType.SILVER &&
    enemySquares.some((sq) => pos.board.at(sq)!.type === PieceType.KING && sq.rank === to.rank && Math.abs(sq.file - to.file) === 1)
  )
    return T.haragin
  if (valuable.length >= 2 && attackers === 0) {
    if (piece.type === PieceType.KNIGHT) return T.fundoshi
    if (drop && piece.type === PieceType.SILVER) return T.wariuchi
    return T.ryodori
  }
  if (
    king &&
    attackers > 0 &&
    enemySquares.some((from) => {
      const capture = pos.createMove(from, to)
      return capture && (pos.isValidMove(capture) || pos.isValidMove(capture.withPromote()))
    })
  )
    return T.sutegoma
  return null
}
