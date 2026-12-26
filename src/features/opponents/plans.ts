const MINO = '5a6b 6b7b 7b8b 7a7b 4a5b'
const BOAT = '7a6b 5a4b 4b3b 5c5d 6a5b'
const RAPID = `8c8d 3c3d 8d8e ${BOAT} 3a4b 4b5c 4a4b 7c7d`
const RANGING = '3c3d 4c4d'
const SIDE_PAWN = '3c3d 8c8d 8d8e 4a3b 8e8f 8b8f 2c2d 8f7f'
const TRADE = '3c3d 8c8d 2b8h+|2b7g+|2b6f+ 3a2b 4a3b'
const TOWARDS_YAGURA = '8c8d 3c3d 3a4b 5c5d 4a3b 4c4d 4b3c'

/** Steps behind a `;` wait until every step before it was played. */
const PLANS_AS_GOTE: Record<string, string> = {
  nakabisha: `5c5d 8b5b 3c3d 5d5e ${MINO} 3a4b 4b5c 5c4d`,
  gokigen: `3c3d 5c5d 8b5b 5d5e 2b3c ${MINO} 3a4b 4b5c 5c4d`,
  shikenbisha: `${RANGING} 8b4b ${MINO} 3a3b 2b3c 6c6d`,
  sankenbisha: `${RANGING} 2b3c 8b3b ${MINO} 3a4b 4b4c 6c6d`,
  mukaibisha: `${RANGING} 2b3c 8b2b ${MINO} 3a4b 2c2d 4b4c`,
  'kakukoukan-furi': `3c3d 8b4b 2b8h+|2b7g+ 5a6b 6b7b 3a2b 7b8b 7a7b 2b3c 6a5b 4a3b`,
  hayaishida: '3c3d 3d3e 8b3b 5a6b 6b7b 7b8b 7a7b 4a5b',
  ishida: '3c3d 3d3e 8b3b 3b3d 4c4d 5a6b 6b7b 7b8b 7a7b 3a4b 4b4c 1c1d 2b1c 2a3c',
  tomahawk: '3c3d 8b3b 2b3c 4c4d 3a4b 7a7b 9c9d 9d9e 4b4c 4c5d 5a6b 8a9c',
  onigoroshi: '3c3d 2a3c 8b3b 3d3e 3c4e 5a6b 6b7b 7b8b',
  pacman: `4c4d 8b4b 3c3d ${MINO}`,
  ibisha: `8c8d 3c3d 8d8e 4a3b 7a6b 5a4a 5c5d 6a5b 7c7d 6b7c`,
  aigakari: '8c8d 8d8e 4a3b 8e8f 8b8f 8f8d 7a7b 3c3d 7b8c 2c2d 5a4a',
  bougin: '8c8d 8d8e 7a7b 7b8c 8c8d 3c3d 4a3b 8d7e|8d9e 8e8f 7e8f 8b8f 5a4a',
  yagura: `${TOWARDS_YAGURA} 5a4a 2b3a 3a6d|3a7e 4a3a 3a2b 6a5b 5b4c 7a6b`,
  suzume: `${TOWARDS_YAGURA} 7c7d 7a6b 6b7c 2b3a 9c9d 8d8e 9a9c 8b9b 7c8d`,
  'kyusen-yagura': '8c8d 3c3d 6a5b 3a4b 5c5d 4b5c 4a3b 7c7d 8a7c 6c6d 5c4d 5d5e',
  gangi: '3c3d 4c4d 3a4b 5c5d 7a6b 4a3b 4b4c 6b5c 6a5b 8c8d 5a4a 2b3a',
  migigyoku: '8c8d 3c3d 4a3b 7a6b 6c6d 6b6c 7c7d 8a7c 8b8a 6a5b 5a6b 4c4d',
  kakugawari: `${TRADE} 8d8e 2b3c 7a6b 6c6d 6b6c 5a4b 7c7d 6c5d 6a5b`,
  hayakurigin: `${TRADE} 8d8e 7a7b 7c7d 7b7c 7c6d 2b3c 5a4b 7d7e`,
  maruyama: `3c3d 8c8d 2b8h+|2b7g+ 3a2b ${BOAT} 6b5c`,
  yokofudori: `${SIDE_PAWN} 3a2b 5a5b 7a7b`,
  'yoko-aono': `${SIDE_PAWN} 5a5b 7c7d 8a7c 7a7b`,
  'yoko-yuuki': `${SIDE_PAWN} 5a4b 7c7d 8a7c`,
  'yoko-85hi': '3c3d 8c8d 8d8e 4a3b 8e8f 8b8f 8f8b|8f8d 2c2d 8b8e 5a4a 7a7b',
  migishiken: '3c3d 6c6d 7a6b 6b6c 6c5d 8b6b 7c7d 8a7c 5a4b 4b3b 6d6e 7c6e',
  'funa-kyusen': `3c3d 8c8d 8d8e ${BOAT} 6b5c 5c6d 7c7d 7d7e`,
  hayashikake45: `${RAPID} 6c6d 6d6e`,
  hayashikake35: `${RAPID} 7d7e 5c6d`,
  naname: `${RAPID} 5c6d 7d7e 6d7e`,
  saginomiya: `${RAPID} 8b7b 7d7e 5c6d`,
  kei37: `${RAPID} 6c6d 8a7c 6d6e`,
  henachoko: '8c8d 3c3d 8d8e 7a6b 5a4b 4b3b 6a5b 7c7d 8a7c 6c6d',
  ponponkei: `${RAPID} 8a7c 7c6e`,
  chousoku: '3c3d 8c8d 8d8e 7a6b 7c7d 6b7c 7c6d 5a4b 4b3b 3a4b 4b3c 6a5b',
  torisashi: '3a4b 5c5d 4b5c 8c8d 8d8e 2b3a 5a4b 4b3b 7a6b 7c7d 5c6d 7d7e',
  sujichigai: '3c3d 2b8h+|2b7g+ B*6e 6e7f 7f5d 3a2b 2b3c 7a6b 4a3b',
  ahiru: '8c8d 8d8e 8b8d 1c1d 2b1c 7a6b 6a7a 5a5b 3a4b 4a3a',
  elmo: '3c3d 8c8d 7a6b 5a4b 4b3b 5c5d 6b5c 7c7d 8d8e 3a4b 4a3a 7d7e',
  bougold: '3c3d 8c8d 5a4b 8d8e 4b3b 7a6b 6a7b 7b8c 8c8d 3a4b 8d9e',
  'ibisha-anaguma': '8c8d 3c3d 5c5d 2b3c 5a4b 4b3b 3b2b 1a1b 2b1a 3a2b 4a3a 7a6b 6a5b 5b4b',
  hidarimino: '3c3d 8c8d 5a4b 4b3b 2b3c 3b2b 3a3b 6a5b 7a6b 5c5d 4c4d 5b4c',
  millennium: '8c8d 3c3d 7a6b 5a4b 4b3b 5c5d 2b4d 3a2b 6a5b 2a3c 4a3a 3b2a',
  'sakata-mukaibisha': '3c3d 4a3b 2b3c 3b3c 8b2b ; 3a4b 5a6b 6b7b 7b8b 7a7b 2c2d 3c2d 2d2e 2e2f',
  kakutoufu: '3c3d 2c2d 2b8h+|2b7g+ 2a3c 4a3b 8b4b 5a6b 6b7b 7b8b 7a7b',
  kanikani: '3c3d 8c8d 3a4b 4b3c 5c5d 7a6b 6b5c 5c6d 8d8e 8b5b 3c4d 1c1d 2b1c 2a3c 5d5e 4d5e|6d5e 3c4e',
  murata: '8c8d 4a3b 7a6b 3a4b 5c5d 8d8e 6b5c 5a4a 7c7d 3c3d 5c6d 7d7e 8a7c 6a5b',
  sodebisha: '3c3d 4a3b 3a4b 4b3c 7c7d 7a6b 6b7c 7c6d 8b7b 5a4b 7d7e 6d7e 7b7d 8a7c 6c6d',
  hikikaku: '8c8d 3a3b 7a6b 5c5d 8d8e 2b3a 3a5c 6a5b 5a4b 4b3a 3a2b 7c7d 6b7c 7c6d 7d7e',
  'sanken-32hi': '8b3b 5a6b 3c3d 6b7b 3d3e 7b8b 7a7b 3b3d 2a3c 9c9d 4a5b',
  'yoryu-shikenbisha': '3c3d 4c4d 8b4b 5a6b 6b7b 6a6b 3a3b 2b3c 9c9d 9d9e 7c7d 3b4c 4c5d 8a7c 4a5b 7a8b 4d4e 8c8d 4b4a 9a9c 4a9a',
}

const SAME: Record<string, string> = {
  yamada: 'naname',
  koshikakegin: 'kakugawari',
  ittezon: 'kakugawari',
  'yoko-45kaku': 'yokofudori',
  'yoko-aiyoko': 'yokofudori',
}

/** A plan that only holds after one first move of the other side; after any other first move the quieter plan is played. */
const ONLY_AFTER: Record<string, { first: string; otherwise: string }> = { 'sanken-32hi': { first: '7g7f', otherwise: 'sankenbisha' } }

/** Plans against a swung rook. While the other rook waits, only moves that fit both plans are played; once it attacks from home, the quieter plan. */
const AGAINST_SWUNG_ROOK: Record<string, { waiting: string; otherwise: string }> = {
  hikikaku: { waiting: '8c8d 7a6b 5c5d 8d8e', otherwise: 'ibisha' },
  henachoko: { waiting: '8c8d 3c3d 8d8e 7a6b', otherwise: 'ibisha' },
}

export type RookPlan = 'waiting' | 'home' | 'swung'

export function openingPlan(strategy: string, { firstMove, rook }: { firstMove?: string; rook: RookPlan }) {
  const { first, otherwise } = ONLY_AFTER[strategy] ?? {}
  const swing = AGAINST_SWUNG_ROOK[strategy]
  const id = swing && rook === 'home' ? swing.otherwise : otherwise && firstMove && firstMove !== first ? otherwise : strategy
  const plan = swing && rook === 'waiting' ? swing.waiting : PLANS_AS_GOTE[SAME[id] ?? id]
  return (plan ?? '').split(' ').filter(Boolean)
}
