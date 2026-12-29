import type { Text, Wing } from './strategies'
import { saveText } from '@/utils/saving'

export type StrategyPage = {
  id: string
  wing: Wing | 'both'
  name: Text
  about: Text
  units: string[]
  mains: string[]
  /** Units in which the learner plays the opening, on a page that is mostly about facing it. */
  played?: string[]
}

export type Stage = {
  id: string
  name: Text
  goal: Text
  units: string[]
  curious?: string[]
  strategies?: string[]
  rivals: string[]
}

export const STRATEGY_PAGES: StrategyPage[] = [
  {
    id: 'bougin',
    wing: 'ibisha',
    name: { ja: '棒銀', en: 'Climbing Silver' },
    about: {
      ja: '右の銀をまっすぐ進め、飛車と一緒に２筋を破ります。最初の居飛車におすすめです。',
      en: 'March the right silver straight up and break the second file with the rook. A good first Static Rook plan.',
    },
    units: ['bougin-basics', 'game-bougin', 'ibisha-basics', 'bougin-middlegame', 'bougin-castles', 'bougin-vs-furibisha'],
    mains: ['bougin', 'ibisha'],
  },
  {
    id: 'migishiken',
    wing: 'ibisha',
    name: { ja: '右四間飛車', en: 'Right Fourth File Rook' },
    about: {
      ja: '飛車を４筋へ回し、銀・桂・角と一緒に４五を攻めます。矢倉にも四間飛車にも使えます。',
      en: 'Swing the rook to the fourth file and attack 4五 with silver, knight and bishop. Works against Yagura and Fourth File Rook.',
    },
    units: ['migishiken-basics', 'game-migishiken', 'kishu-migishiken-hidarimino'],
    mains: ['migishiken'],
  },
  {
    id: 'sodebisha',
    wing: 'ibisha',
    name: { ja: '袖飛車', en: 'Sleeve Rook' },
    about: { ja: '飛車を一つ隣の３筋へ寄せ、銀と歩と一緒に３筋を破ります。使う駒が少なく、覚えやすい作戦です。', en: 'The rook steps one file over to the third and breaks it with a silver and a pawn. Few pieces, easy to remember.' },
    units: ['sode-basics', 'sode-after', 'sode-silver'],
    mains: ['sodebisha'],
  },
  {
    id: 'murata',
    wing: 'ibisha',
    name: { ja: '村田システム', en: 'Murata System' },
    about: { ja: '角の道を閉じたまま組み、相手の角がどいたら道を開けます。右の銀が攻めの先頭です。多くの相手に同じ組み方が使えますが、急いで来る銀には早めに道を開けます。', en: 'Build with the bishop line closed and open it when their bishop steps aside. The right silver leads the attack. The same setup works against many opponents, but open the line early against a fast silver.' },
    units: ['murata-basics', 'murata-after', 'murata-reply'],
    mains: ['murata'],
  },
  {
    id: 'yagura',
    wing: 'ibisha',
    name: { ja: '矢倉', en: 'Yagura' },
    about: { ja: '金二枚と銀一枚の壁を玉の前に作り、上からの攻めに備えます。', en: 'Build a wall of two golds and a silver in front of the king, strong against attacks from above.' },
    units: ['yagura-build', 'yagura-bougin', 'yagura-aiyagura', 'yagura-37gin', 'yagura-suzume', 'yagura-waki', 'yagura-kanikani', 'yagura-vs-bougin', 'yagura-vs-migishiken', 'yagura-vs-hidarimino', 'tutorial-kyusen-yagura'],
    mains: ['yagura', 'kyusen-yagura', 'suzume', 'kanikani'],
  },
  {
    id: 'gangi',
    wing: 'ibisha',
    name: { ja: '雁木', en: 'Gangi' },
    about: { ja: '銀を二枚、横に並べて中央を守ります。角の道は、初めは閉じておきます。', en: 'Two silvers side by side guard the center. The bishop line stays closed at first.' },
    units: ['gangi', 'gangi-attack'],
    mains: ['gangi'],
  },
  {
    id: 'migigyoku',
    wing: 'ibisha',
    name: { ja: '右玉', en: 'Right King' },
    about: { ja: '玉を右へ動かして広く構え、相手に攻めさせてから反撃します。', en: 'Move the king to the right, stand wide, let them attack and hit back.' },
    units: ['migigyoku'],
    mains: ['migigyoku'],
  },
  {
    id: 'kakugawari',
    wing: 'ibisha',
    name: { ja: '角換わり', en: 'Bishop Exchange' },
    about: {
      ja: '早いうちに角を交換し、右の銀で攻めます。角を打たれるすき間を作らないことが大切です。',
      en: 'Trade bishops early, then attack with the right silver. Leave no gaps where a bishop can be dropped.',
    },
    units: ['kakugawari-basics', 'kakugawari-bougin', 'kakugawari-hayakuri', 'kakugawari-koshikake', 'kakugawari-45kei', 'kakugawari-ittezon'],
    mains: ['kakugawari', 'ittezon', 'hayakurigin', 'koshikakegin'],
  },
  {
    id: 'aigakari',
    wing: 'ibisha',
    name: { ja: '相掛かり', en: 'Double Wing Attack' },
    about: { ja: 'おたがいに飛車の前の歩を伸ばして交換します。早くから自由に戦えます。', en: 'Both sides push the pawn in front of the rook and trade it. The fight is open from early on.' },
    units: ['aigakari-basics', 'aigakari-bougin', 'hineribisha'],
    mains: ['aigakari'],
  },
  {
    id: 'yokofudori',
    wing: 'ibisha',
    name: { ja: '横歩取り', en: 'Side Pawn Capture' },
    about: { ja: '先手が飛車で３四の歩を取り、早くから激しい戦いになります。', en: 'Sente’s rook takes the pawn on 3四, and a sharp fight starts early.' },
    units: ['yokofu-basics', 'yokofu-23fu', 'yokofu-45kaku', 'aiyokofu', 'yokofu-85hisha', 'tutorial-yoko-85hi', 'yokofu-aono', 'yokofu-yuuki', 'yokofu-avoid'],
    mains: ['yokofudori', 'yoko-85hi', 'yoko-45kaku', 'yoko-aono', 'yoko-yuuki', 'yoko-aiyoko'],
  },
  {
    id: 'taifuri',
    wing: 'ibisha',
    name: { ja: '居飛車の対振り飛車', en: 'Static Rook against Ranging Rook' },
    about: {
      ja: '相手が飛車を横へ振ってきたときの戦い方です。早く攻めるか、玉を堅く囲うかを選びます。',
      en: 'How to play when the opponent swings the rook sideways: attack early, or build a solid castle first.',
    },
    units: [
      'taifuri-basics',
      'tutorial-funa-kyusen',
      'taifuri-bougin',
      'taifuri-46gin',
      'tutorial-saginomiya',
      'tutorial-yamada',
      'tutorial-hayashikake35',
      'tutorial-kei37',
      'tutorial-henachoko',
      'taifuri-45hayashikake',
      'taifuri-ponpon',
      'taifuri-elmo',
      'tutorial-hidarimino',
      'taifuri-iijima',
      'taifuri-anaguma',
      'taifuri-millennium',
      'taifuri-vs-hayaishida',
      'taifuri-bougin-ishida',
      'taifuri-chousoku',
      'tutorial-maruyama',
      'taifuri-vs-kakukoukan',
    ],
    mains: ['funa-kyusen', 'hayashikake45', 'hayashikake35', 'kei37', 'henachoko', 'naname', 'yamada', 'saginomiya', 'ponponkei', 'chousoku', 'maruyama', 'ibisha-anaguma', 'hidarimino', 'millennium', 'elmo', 'bougold', 'hikikaku'],
  },
  {
    id: 'shikenbisha',
    wing: 'furibisha',
    name: { ja: '四間飛車', en: 'Fourth File Rook' },
    about: {
      ja: '飛車は自分から見て左から四つ目の筋へ。玉は右の美濃囲いへ。相手が攻めてきたら、手薄になった所を探します。',
      en: 'Your rook plays on the fourth file from your left. Your king shelters in Mino on the right. When they attack, look for what they’ve left open.',
    },
    units: ['shiken-basics', 'shiken-after', 'shiken-reply', 'shiken-vs-naka', 'game-shiken', 'shiken-castles', 'shiken-patterns', 'shiken-vs-igyoku-bougin', 'shiken-vs-funa-bougin', 'shiken-vs-yagura', 'shiken-vs-migishiken', 'shiken-vs-anaguma', 'shiken-yoryu'],
    mains: ['shikenbisha', 'yoryu-shikenbisha'],
  },
  {
    id: 'fujii',
    wing: 'furibisha',
    name: { ja: '藤井システム', en: 'Fujii System' },
    about: { ja: '玉を囲う前に攻める形を作り、相手が玉を隅に囲い終わる前に仕掛けます。', en: 'Keep your king at home and strike before the opponent’s king is safe in the corner.' },
    units: ['fujii-build', 'fujii-vs-anaguma', 'fujii-vs-hidarimino', 'fujii-vs-kyusen'],
    mains: [],
  },
  {
    id: 'kakukoukan',
    wing: 'furibisha',
    name: { ja: '角交換振り飛車', en: 'Bishop-Exchange Ranging Rook' },
    about: { ja: '角の道を開けたまま飛車を振り、角を交換して戦います。', en: 'Swing the rook with the bishop line open and trade bishops.' },
    units: ['kakukoukan-shiken', 'kakukoukan-gyakubougin', 'direct-mukai', 'legspe'],
    mains: ['kakukoukan-furi'],
  },
  {
    id: 'sankenbisha',
    wing: 'furibisha',
    name: { ja: '三間飛車', en: 'Third File Rook' },
    about: {
      ja: '飛車を左から３つ目の筋（７筋）へ振ります。相手がよく攻めてくる場所に近い筋です。',
      en: 'Swing the rook to the third file from the left (file 7), close to where Static Rook usually attacks.',
    },
    units: ['sanken-basics', 'sanken-vs-bougin', 'sanken-tomahawk', 'sanken-32hi'],
    mains: ['sankenbisha', 'tomahawk', 'sanken-32hi'],
  },
  {
    id: 'ishida',
    wing: 'furibisha',
    name: { ja: '石田流', en: 'Ishida' },
    about: { ja: '７筋の歩を伸ばし、その後ろの７六へ飛車を浮かせて攻めます。', en: 'Push the seventh-file pawn, float the rook behind it on 7六 and attack.' },
    units: ['ishida-basics', 'ishida-honkumi', 'ishida-attack', 'hayaishida', 'ishida-43'],
    mains: ['ishida', 'hayaishida'],
  },
  {
    id: 'nakabisha',
    wing: 'furibisha',
    name: { ja: '中飛車', en: 'Central Rook' },
    about: {
      ja: '飛車を真ん中の５筋へ振り、歩を伸ばして攻めます。ゴキゲン中飛車は、角の道を開けたまま戦います。',
      en: 'Swing the rook to the center and push the central pawn. Gokigen Central Rook keeps the bishop line open.',
    },
    units: ['gokigen-basics', 'nakabisha-sente', 'game-nakabisha', 'gokigen-castles', 'gokigen-attack', 'gokigen-vs-choukyusen', 'gokigen-vs-chousoku', 'gokigen-vs-anaguma'],
    mains: ['nakabisha', 'gokigen'],
  },
  {
    id: 'mukaibisha',
    wing: 'furibisha',
    name: { ja: '向かい飛車', en: 'Opposing Rook' },
    about: {
      ja: '飛車を、相手の飛車の真正面へ振ります。先手なら８筋、後手なら２筋です。',
      en: 'Swing the rook straight in front of the opponent’s: the eighth file for Sente, the second for Gote.',
    },
    units: ['mukai-build', 'mukai-attack', 'mukai-sakata'],
    mains: ['mukaibisha', 'sakata-mukaibisha'],
  },
  {
    id: 'aifuri',
    wing: 'furibisha',
    name: { ja: '相振り飛車', en: 'Double Ranging Rook' },
    about: { ja: '二人とも飛車を振る戦いです。囲う場所も攻める場所も、いつもと変わります。', en: 'Both players swing the rook. Where you castle and where you attack both change.' },
    units: ['aifuri-basics', 'aifuri-ishida-vs-naka', 'aifuri-vs-ishida', 'aifuri-hidari-anaguma'],
    mains: [],
  },
  {
    id: 'kishu',
    wing: 'both',
    name: { ja: '奇襲戦法と対策', en: 'Surprise openings and answers' },
    about: {
      ja: '鬼殺し・筋違い角・パックマン・アヒルなど、変わった作戦とその受け方です。',
      en: 'Surprise openings such as Oni-goroshi, the Wrong-diagonal Bishop, Pac-Man and the Duck, and how to meet them.',
    },
    units: ['tutorial-onigoroshi', 'kishu-onigoroshi', 'tutorial-sujichigai', 'kishu-sujichigai', 'kishu-pacman', 'tutorial-ahiru', 'kishu-ahiru', 'kishu-kakutoufu'],
    mains: ['sujichigai', 'onigoroshi', 'pacman', 'ahiru', 'kakutoufu'],
    played: ['kishu-onigoroshi', 'kishu-pacman', 'kishu-kakutoufu'],
  },
  {
    id: 'ureshino',
    wing: 'ibisha',
    name: { ja: '嬉野流', en: 'Ureshino style' },
    about: { ja: '最初に▲６八銀と上がり、左の銀をどんどん前へ出す、変わった作戦です。', en: 'An unusual opening: start with ▲6八銀 and send the left silver forward.' },
    units: ['ureshino-basics', 'ureshino-new', 'ureshino-vs-bougin', 'ureshino-vs-shiken', 'ureshino-counter'],
    mains: ['torisashi'],
  },
  {
    id: 'handicap',
    wing: 'both',
    name: { ja: '駒落ち', en: 'Handicap games' },
    about: { ja: '強いほうが駒を減らして指す将棋です。駒の少ない相手から、勝ち方を覚えます。', en: 'The stronger player starts with fewer pieces. Learn how to win from there.' },
    units: ['handicap-8', 'handicap-6', 'handicap-4', 'handicap-2', 'handicap-rook', 'handicap-bishop', 'handicap-lance'],
    mains: ['komaochi-shitate'],
  },
]

export const STAGES: Stage[] = [
  {
    id: 'rules',
    name: { ja: 'ルールを覚える', en: 'Learn the rules' },
    goal: { ja: '駒の動き、成り、持ち駒、反則を覚えて、一局を最後まで指せるようになる。', en: 'Learn how the pieces move, promotion, drops and fouls, and play a game to the end.' },
    units: ['rules-game', 'rules-moves', 'rules-setup', 'rules-promotion', 'rules-drops', 'rules-checkmate', 'rules-fouls', 'rules-draws', 'rules-tsume'],
    rivals: ['chick'],
  },
  {
    id: 'basics',
    name: { ja: '指し方の基本', en: 'How to play' },
    goal: { ja: '駒の損得、攻めと受け、3手詰。序盤・中盤・終盤で何を考えるかを知る。', en: 'Material, attack and defense, mate in three, and what to think about in the opening, middlegame and endgame.' },
    units: [
      'handicap-8',
      'basics-value',
      'basics-attack-defense',
      'basics-mate-words',
      'basics-opening',
      'endgame-mate1',
      'basics-plan',
      'basics-middlegame',
      'basics-endgame',
      'basics-forks',
      'basics-bishop-trade',
      'endgame-mate3',
    ],
    rivals: ['rabbit'],
  },
  {
    id: 'first-strategy',
    name: { ja: '最初の戦法を一つ覚える', en: 'Learn your first strategy' },
    goal: { ja: '居飛車なら棒銀か右四間飛車、振り飛車なら四間飛車か中飛車を一つ選び、初手から攻め方まで指せるようにする。', en: 'Pick one: Climbing Silver or Right Fourth File Rook for Static Rook, Fourth File Rook or Central Rook for Ranging Rook. Learn it from move one to the attack.' },
    units: ['castles-first'],
    strategies: ['bougin', 'migishiken', 'shikenbisha', 'nakabisha'],
    rivals: ['boar'],
  },
  {
    id: 'think',
    name: { ja: '考え方を身につける', en: 'Think like a player' },
    goal: { ja: '相手の狙いを読み、三手先を考え、足りない駒を足して攻める。どの戦法でも使える考え方を覚える。', en: 'See what they are up to, look three moves ahead and bring one more piece to the attack. Ideas for any opening.' },
    units: ['think-their-threat', 'think-landing', 'think-bishop-fork', 'think-three-moves', 'think-sleeping-pieces', 'think-one-more-attacker', 'think-trades', 'think-defend-calmly'],
    rivals: ['turtle'],
  },
  {
    id: 'tesuji',
    name: { ja: '駒ごとの手筋', en: 'Tactics for each piece' },
    goal: { ja: '歩から飛車まで、駒ごとによく出る手筋を覚えて、中盤で使えるようにする。', en: 'The standard tactics of each piece, from pawn to rook, ready for use in the middlegame.' },
    units: ['tesuji-pawn', 'tesuji-lance', 'tesuji-knight', 'tesuji-silver', 'tesuji-gold', 'tesuji-bishop', 'tesuji-rook', 'proverb-three-pawns', 'proverb-gold-last', 'proverbs-famous'],
    rivals: ['fox'],
  },
  {
    id: 'endgame',
    name: { ja: '寄せと詰み', en: 'Mating attacks' },
    goal: { ja: '5手詰を解き、詰めろと必至で相手の玉を追い詰め、自分の玉を守り切る。', en: 'Solve five-move mates, chase the king with mating threats, and keep your own king safe.' },
    units: ['endgame-mate-tesuji', 'endgame-yose', 'endgame-tsumero', 'endgame-defense', 'think-race', 'endgame-mate5', 'endgame-tsume-study', 'judgment-four-factors', 'think-winning-ahead', 'think-behind', 'think-entering-king'],
    curious: ['think-entering-king'],
    rivals: ['shino'],
  },
  {
    id: 'castles',
    name: { ja: '囲いと囲い崩し', en: 'Castles and how to break them' },
    goal: { ja: '主な囲いの形と弱点を知り、美濃・矢倉・穴熊・舟囲いを崩す筋を覚える。', en: 'The main castles and their weak points, and how to break Mino, Yagura, Anaguma and the Boat castle.' },
    units: [
      'castles-funa',
      'castles-mino',
      'castles-yagura',
      'castles-hidarimino',
      'castles-anaguma',
      'castles-nakazumai',
      'castles-aifuri',
      'castles-other',
      'attack-funa',
      'attack-mino-side',
      'attack-mino-kobin',
      'attack-mino-aifuri',
      'attack-yagura-side',
      'attack-yagura-head',
      'attack-anaguma',
      'attack-kinmusou',
      'attack-edge',
    ],
    curious: ['castles-hidarimino', 'castles-anaguma', 'castles-nakazumai', 'castles-aifuri', 'castles-other', 'attack-mino-aifuri', 'attack-kinmusou'],
    rivals: ['bear'],
  },
  {
    id: 'strategies',
    name: { ja: '戦法の定跡を深める', en: 'Go deeper into strategies' },
    goal: { ja: '自分の戦法の定跡と、よく当たる相手の戦法への対策を覚える。', en: "Learn your strategy's main lines and how to meet the strategies you face most." },
    units: [],
    strategies: ['bougin', 'migishiken', 'sodebisha', 'shikenbisha', 'nakabisha', 'sankenbisha', 'ishida', 'mukaibisha', 'taifuri', 'yagura', 'gangi', 'migigyoku', 'murata', 'kishu', 'ureshino', 'handicap'],
    rivals: ['fumiriya'],
  },
  {
    id: 'advanced',
    name: { ja: '有段者とプロの戦型', en: 'Dan-level and professional openings' },
    goal: { ja: 'プロでも指される角換わり・相掛かり・横歩取り・藤井システム・相振り飛車などを学ぶ。', en: 'Bishop Exchange, Double Wing Attack, Side Pawn Capture, Fujii System, Double Ranging Rook and other openings played by professionals.' },
    units: [],
    strategies: ['kakugawari', 'aigakari', 'yokofudori', 'fujii', 'kakukoukan', 'aifuri'],
    rivals: ['hawk', 'dragon'],
  },
]

export const strategyPage = (id: string) => STRATEGY_PAGES.find((page) => page.id === id)

export const pageForMain = (main: string) => STRATEGY_PAGES.find((page) => page.mains.includes(main))

/** The lessons that show the chosen strategy itself, where its page starts with something else. */
const OWN_UNITS: Record<string, string[]> = {
  nakabisha: ['nakabisha-sente'],
  hayaishida: ['hayaishida'],
  tomahawk: ['sanken-basics', 'sanken-tomahawk'],
  ibisha: ['ibisha-basics'],
  suzume: ['yagura-build', 'yagura-suzume'],
  'kyusen-yagura': ['tutorial-kyusen-yagura'],
  ittezon: ['kakugawari-ittezon'],
  hayakurigin: ['kakugawari-basics', 'kakugawari-hayakuri'],
  koshikakegin: ['kakugawari-basics', 'kakugawari-koshikake'],
  'yoko-aono': ['yokofu-basics', 'yokofu-aono'],
  'yoko-yuuki': ['yokofu-basics', 'yokofu-yuuki'],
  'yoko-aiyoko': ['yokofu-basics', 'aiyokofu'],
  'yoko-85hi': ['yokofu-basics', 'tutorial-yoko-85hi'],
  'yoko-45kaku': ['yokofu-basics', 'yokofu-45kaku'],
  'funa-kyusen': ['tutorial-funa-kyusen'],
  hayashikake45: ['taifuri-45hayashikake'],
  hayashikake35: ['tutorial-hayashikake35'],
  kei37: ['tutorial-kei37'],
  henachoko: ['tutorial-henachoko'],
  naname: ['taifuri-46gin'],
  yamada: ['tutorial-yamada'],
  saginomiya: ['tutorial-saginomiya'],
  ponponkei: ['taifuri-ponpon'],
  chousoku: ['taifuri-chousoku'],
  maruyama: ['tutorial-maruyama'],
  'ibisha-anaguma': ['taifuri-anaguma'],
  hidarimino: ['tutorial-hidarimino'],
  millennium: ['taifuri-millennium'],
  elmo: ['taifuri-elmo'],
  bougold: ['taifuri-bougin-ishida'],
  hikikaku: ['taifuri-iijima'],
  kanikani: ['yagura-kanikani'],
  'yoryu-shikenbisha': ['shiken-basics', 'shiken-yoryu'],
  'sanken-32hi': ['sanken-32hi'],
  'sakata-mukaibisha': ['mukai-sakata'],
}

export const unitsForMain = (main: string) => [...new Set([...(OWN_UNITS[main] ?? []), ...(pageForMain(main)?.units ?? [])])]

export const pageForSetup = ({ main, vs }: { main: string | null; vs: string | null }) => {
  const trap = main === 'ibisha' && vs ? strategyPage('kishu') : undefined
  return trap?.mains.includes(vs!) ? trap : main ? pageForMain(main) : undefined
}

export const pathUnits = ({ units, curious = [] }: Stage) => units.filter((unit) => !curious.includes(unit))

const LESSON_PATH = STAGES.flatMap(pathUnits)

export const onLessonPath = (unit: string) => LESSON_PATH.includes(unit)

export function nextUnitAfter(unit: string) {
  const row = STAGES.map(pathUnits).find((units) => units.includes(unit)) ?? STRATEGY_PAGES.find(({ units }) => units.includes(unit))?.units ?? []
  const at = row.indexOf(unit)
  return at < 0 ? undefined : row[at + 1]
}

const FINISHED_KEY = 'joseki-practice:finished-chapters:v1'

export function finishedChapters(): Set<string> {
  try {
    return new Set(JSON.parse(localStorage.getItem(FINISHED_KEY) ?? '[]') as string[])
  } catch {
    return new Set()
  }
}

export function markChapterFinished(courseId: string) {
  const finished = finishedChapters()
  if (finished.has(courseId)) return
  finished.add(courseId)
  saveText(FINISHED_KEY, JSON.stringify([...finished]))
}
