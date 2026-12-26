export type Text = { ja: string; en: string }

export type Wing = 'ibisha' | 'furibisha'

export type Level = 1 | 2 | 3

export type Strategy = {
  id: string
  side: Wing
  family: string
  ja: string
  en: string
  level: Level
  castles: string[]
  about?: Text
  generic?: boolean
}

export type Matchup = {
  id: string
  main: string
  vs: string
  plan: Text
  level: Level
  courseIds: string[]
  title?: Text
  basics?: boolean
  sources?: string[]
}

export type Technique = { id: string; ja: string; en: string; intro: Text; plan: Text; sources: string[]; courseIds: string[] }

export const FAMILIES: Record<string, Text> = {
  shiken: { ja: '四間飛車', en: 'Fourth File Rook' },
  sanken: { ja: '三間飛車', en: 'Third File Rook' },
  naka: { ja: '中飛車', en: 'Central Rook' },
  mukai: { ja: '向かい飛車', en: 'Opposing Rook' },
  kakukoukan: { ja: '角交換振り飛車', en: 'Bishop-Exchange Ranging Rook' },
  aiibisha: { ja: '相居飛車', en: 'Double Static Rook' },
  silver: { ja: '銀の戦法', en: 'Silver attacks' },
  kyusen: { ja: '急戦', en: 'Rapid attacks' },
  jikyu: { ja: '持久戦', en: 'Slow games' },
  kishu: { ja: '奇襲', en: 'Surprise openings' },
  taikou: { ja: '対抗形', en: 'Static vs Ranging' },
}

export const STRATEGIES: Strategy[] = [
  {
    id: 'shikenbisha',
    side: 'furibisha',
    family: 'shiken',
    ja: '四間飛車',
    en: 'Fourth File Rook',
    level: 1,
    castles: ['美濃囲い', '高美濃', '銀冠'],
    about: {
      ja: '飛車を、振る側から見て左から四つ目の筋へ動かす作戦です。玉は飛車のいた側へ運び、美濃囲いに入れます。先に守り、相手が攻めてきたら駒を交換して反撃します。',
      en: 'The rook swings to the fourth file from the left, and the king moves into a Mino castle on the side the rook left. Defend first, then trade pieces and hit back when they attack.',
    },
  },
  {
    id: 'sankenbisha',
    side: 'furibisha',
    family: 'sanken',
    ja: '三間飛車',
    en: 'Third File Rook',
    level: 1,
    castles: ['美濃囲い', '金無双'],
    about: { ja: '飛車を、振る側から見て左から三つ目の筋へ動かす作戦です。四間飛車より攻めを大事にし、飛車を前へ浮かせる石田流にも組み替えられます。', en: 'The rook swings to the third file from the left. It leans more toward attack than Fourth File Rook and can turn into the Ishida shape with a floating rook.' },
  },
  {
    id: 'hayaishida',
    side: 'furibisha',
    family: 'sanken',
    ja: '早石田',
    en: 'Quick Ishida',
    level: 2,
    castles: ['美濃囲い'],
    about: { ja: '三手目から７筋の歩を伸ばし、囲いを急がずに飛車と角で７筋を攻める、速い三間飛車です。', en: 'A fast Third File Rook: the seventh-file pawn runs forward from move three, and rook and bishop attack that file before the castle is finished.' },
  },
  {
    id: 'tomahawk',
    side: 'furibisha',
    family: 'sanken',
    ja: 'トマホーク',
    en: 'Tomahawk',
    level: 2,
    castles: [],
    about: { ja: '三間飛車の右の桂を端から跳ね、隅に玉を入れる穴熊囲いを、角・桂・香で攻める作戦です。', en: 'A Third File Rook plan that jumps the right knight up along the edge and attacks an Anaguma castle in the corner with bishop, knight and lance.' },
  },
  {
    id: 'ishida',
    side: 'furibisha',
    family: 'sanken',
    ja: '石田流',
    en: 'Ishida',
    level: 2,
    castles: ['美濃囲い'],
    about: { ja: '７筋の歩を７五まで伸ばし、その後ろの７六へ飛車を浮かせる三間飛車です(後手なら３筋)。浮いた飛車は横にも動けるので、７筋と８筋の両方を攻められます。', en: 'A Third File Rook that pushes its pawn to 7五 and floats the rook behind it on 7六 (the third file for Gote). The floating rook also moves sideways, so it attacks the seventh and the eighth file.' },
  },
  {
    id: 'nakabisha',
    side: 'furibisha',
    family: 'naka',
    ja: '中飛車',
    en: 'Central Rook',
    level: 1,
    castles: ['美濃囲い'],
    about: { ja: '飛車を真ん中の５筋へ動かす作戦です。銀も中央へ出し、５筋の歩を突いて攻めます。', en: 'The rook swings to the middle file. A silver joins it in the center, and the fifth-file pawn leads the attack.' },
  },
  {
    id: 'gokigen',
    side: 'furibisha',
    family: 'naka',
    ja: 'ゴキゲン中飛車',
    en: 'Gokigen Central Rook',
    level: 2,
    castles: ['美濃囲い'],
    about: { ja: '後手が、角の道を開けたまま飛車を真ん中へ動かす中飛車です。５筋の歩を５五まで伸ばし、中央を広く使います。', en: 'A Central Rook for Gote that keeps the bishop line open. The middle pawn goes up to 5五 and takes space in the center.' },
  },
  {
    id: 'mukaibisha',
    side: 'furibisha',
    family: 'mukai',
    ja: '向かい飛車',
    en: 'Opposing Rook',
    level: 2,
    castles: ['金無双', '美濃囲い'],
    about: { ja: '飛車を、相手の飛車の真正面へ動かす作戦です(先手なら８筋、後手なら２筋)。相手が歩を伸ばしてきたその筋で反撃します。', en: 'The rook moves straight in front of the opponent’s rook: the eighth file for Sente, the second for Gote. It hits back on the very file where they push their pawn.' },
  },
  {
    id: 'kakukoukan-furi',
    side: 'furibisha',
    family: 'kakukoukan',
    ja: '角交換振り飛車',
    en: 'Bishop-Exchange Ranging Rook',
    level: 2,
    castles: ['美濃囲い'],
    about: {
      ja: '角の道を開けたまま飛車を振り、自分から角を交換する作戦です。おたがいに角を持つので、打ち込まれるすき間を作らないことが大切です。',
      en: 'Swing the rook with the bishop line open and trade bishops yourself. Both sides then hold a bishop, so leave no gaps where one can be dropped.',
    },
  },
  {
    id: 'ibisha',
    side: 'ibisha',
    family: 'taikou',
    ja: '居飛車(対振り飛車)',
    en: 'Static Rook vs Ranging Rook',
    level: 1,
    castles: ['舟囲い', '居飛車穴熊'],
    generic: true,
    about: { ja: '飛車を初めの筋に置いたまま、振り飛車と戦う作戦です。玉を小さく囲い、飛車の前の歩を伸ばして攻めます。', en: 'Keep the rook on its starting file and play against a swung rook. Build a small castle, then push the pawn in front of the rook.' },
  },
  {
    id: 'yagura',
    side: 'ibisha',
    family: 'aiibisha',
    ja: '矢倉',
    en: 'Yagura',
    level: 2,
    castles: ['金矢倉'],
    about: { ja: '玉の前に金と銀を並べる「矢倉囲い」に組む作戦です。上からの攻めに強く、囲ったあとは右の銀と桂、飛車で攻めます。', en: 'Build the Yagura castle, a wall of golds and silvers in front of the king. It is strong against attacks from above. Then attack with the right silver, the knight and the rook.' },
  },
  { id: 'suzume', side: 'ibisha', family: 'aiibisha', ja: '雀刺し', en: 'Sparrow Attack', level: 2, castles: [], about: { ja: '銀・香・飛車・角を端の一マスへ向けて並べ、矢倉囲いを端から破る攻めです。', en: 'Silver, lance, rook and bishop all aim at one edge square to break a Yagura castle from the side.' } },
  {
    id: 'kakugawari',
    side: 'ibisha',
    family: 'aiibisha',
    ja: '角換わり',
    en: 'Bishop Exchange',
    level: 2,
    castles: ['片矢倉'],
    about: { ja: '早いうちに角を交換し、右の銀で攻める作戦です。おたがいにいつでも角を打てるので、駒の後ろにすき間を作らないように組みます。', en: 'Bishops come off early, and the right silver attacks. Either side can drop a bishop at any time, so build without leaving gaps behind your pieces.' },
  },
  {
    id: 'aigakari',
    side: 'ibisha',
    family: 'aiibisha',
    ja: '相掛かり',
    en: 'Double Wing Attack',
    level: 2,
    castles: ['中原囲い'],
    about: { ja: 'おたがいに飛車の前の歩をまっすぐ伸ばし、その歩を交換し合う作戦です。囲いができる前に戦いが始まることもあります。', en: 'Both sides push the pawn in front of the rook and trade it off. The fight can start before anyone has a castle.' },
  },
  { id: 'yokofudori', side: 'ibisha', family: 'aiibisha', ja: '横歩取り', en: 'Side Pawn Capture', level: 3, castles: ['中原囲い'], about: { ja: '先手が飛車で３四の歩を取り、一歩得をする作戦です。大きな駒が早くから前へ出るので、激しい戦いになります。', en: 'Sente’s rook takes the pawn on 3四 and is one pawn ahead. The big pieces come out early, so the fight gets dangerous quickly.' } },
  { id: 'yoko-aono', side: 'ibisha', family: 'aiibisha', ja: '横歩取り青野流', en: 'Side Pawn: Aono style', level: 3, castles: [], about: { ja: '横歩を取った飛車を３四に残し、玉を５八へ寄せて、右の桂ですぐに攻める指し方です。', en: 'After taking the side pawn, Sente leaves the rook on 3四, steps the king to 5八 and attacks at once with the right knight.' } },
  { id: 'yoko-yuuki', side: 'ibisha', family: 'aiibisha', ja: '横歩取り勇気流', en: 'Side Pawn: Yuuki style', level: 3, castles: [], about: { ja: '横歩を取った飛車を３四に残し、玉を６八へ寄せて金を守り、歩と桂で３筋を攻める指し方です。', en: 'After taking the side pawn, Sente leaves the rook on 3四, guards the gold with the king on 6八, and attacks the third file with pawn and knight.' } },
  { id: 'yoko-aiyoko', side: 'ibisha', family: 'aiibisha', ja: '相横歩取り', en: 'Double Side Pawn', level: 3, castles: [], about: { ja: '後手も角を交換してから、横の歩を取る指し方です。飛車が二枚とも前へ出て、すぐに大きな駒の取り合いになります。', en: 'Gote trades bishops and takes a side pawn too. Both rooks are out in front, and the big pieces clash at once.' } },
  { id: 'yoko-85hi', side: 'ibisha', family: 'aiibisha', ja: '横歩取り△８五飛', en: 'Side Pawn: Rook to 8五', level: 3, castles: ['中原囲い'], about: { ja: '後手が横歩を取らせたあと、飛車を８五へ構える指し方です。この高さの飛車は、８筋だけでなく横へも動いて攻めます。', en: 'Gote lets the side pawn go and places the rook on 8五. At that height it attacks along the eighth file and sideways as well.' } },
  { id: 'yoko-45kaku', side: 'ibisha', family: 'aiibisha', ja: '横歩取り△４五角', en: 'Side Pawn: Bishop drop on 4五', level: 3, castles: [], about: { ja: '後手が角を交換し、すぐに△４五角と打つ激しい指し方です。前へ出た先手の飛車と、６七のマスを同時に狙います。', en: 'An aggressive answer: Gote trades bishops and drops one on 4五 at once, aiming at Sente’s advanced rook and at 6七.' } },
  { id: 'ittezon', side: 'ibisha', family: 'aiibisha', ja: '一手損角換わり', en: 'Tempo-loss Bishop Exchange', level: 2, castles: ['片矢倉'], about: { ja: '後手が自分から早く角を交換する作戦です。一手遅れる代わりに、角を好きなときに打てる持ち駒にします。', en: 'Gote trades bishops early on purpose. It costs one move, but the bishop is now in hand, ready to be dropped at the right moment.' } },
  { id: 'kyusen-yagura', side: 'ibisha', family: 'aiibisha', ja: '急戦矢倉', en: 'Rapid-attack Yagura', level: 3, castles: [], about: { ja: '玉を囲い終わらないうちに銀を中央へ出し、５筋の歩をぶつけて矢倉を攻める作戦です。相手の囲いが完成する前に戦いを始めます。', en: 'Bring a silver to the center and push the middle pawn against a Yagura before your own castle is done. The fight starts while theirs is unfinished too.' } },
  { id: 'gangi', side: 'ibisha', family: 'aiibisha', ja: '雁木', en: 'Gangi', level: 2, castles: ['雁木囲い'], about: { ja: '銀を二枚、横に並べて中央を守る「雁木囲い」に組む作戦です。角の道を閉じておき、開くときを自分で選びます。', en: 'Build the Gangi castle, with two silvers side by side guarding the center. The bishop line stays closed until you choose to open it.' } },
  { id: 'migigyoku', side: 'ibisha', family: 'aiibisha', ja: '右玉', en: 'Right King', level: 2, castles: ['右玉'], about: { ja: '居飛車のまま、玉を右へ動かす作戦です。広く構えて相手に攻めさせ、前へ出てきた駒をつかまえて反撃します。', en: 'A Static Rook plan with the king on the right side. Stand wide, let them attack, then catch the pieces that come too far.' } },
  {
    id: 'bougin',
    side: 'ibisha',
    family: 'silver',
    ja: '棒銀',
    en: 'Climbing Silver',
    level: 1,
    castles: ['舟囲い'],
    about: {
      ja: '右の銀を飛車の前へまっすぐ進め、飛車と力を合わせて破る作戦です。狙いが分かりやすく攻めも速い代わりに、止められると銀が戻りにくくなります。',
      en: 'The right silver marches straight up in front of the rook, and the two break through together. The plan is simple and fast, but a stopped silver has trouble getting home.',
    },
  },
  { id: 'hayakurigin', side: 'ibisha', family: 'silver', ja: '早繰り銀', en: 'Rapid Silver', level: 2, castles: ['片矢倉'], about: { ja: '右の銀を３七、４六と急いで出し、３筋の歩をぶつけて攻める作戦です。歩で追われたとき、引かずに守りの銀と交換できるかが勝負です。', en: 'The right silver hurries through 3七 to 4六, and a pawn strikes on the third file. When a pawn chases the silver, try to trade it for a defending silver instead of retreating.' } },
  { id: 'koshikakegin', side: 'ibisha', family: 'silver', ja: '腰掛け銀', en: 'Reclining Silver', level: 3, castles: ['片矢倉'], about: { ja: '右の銀を真ん中の５六(後手なら５四)に置き、歩の前に腰掛けたように構える作戦です。桂も加えて４筋から攻めます。', en: 'The right silver sits in the middle on 5六 (5四 for Gote), right in front of a pawn. The knight joins in, and the attack goes up the fourth file.' } },
  {
    id: 'migishiken',
    side: 'ibisha',
    family: 'kyusen',
    ja: '右四間飛車',
    en: 'Right Fourth File Rook',
    level: 2,
    castles: ['舟囲い', '居飛車穴熊'],
    about: { ja: '飛車を右から四つ目の筋へ動かし、銀・桂・角と一緒に４五のマス(後手なら６五)を攻める作戦です。名前は四間飛車に似ていますが、居飛車の仲間です。', en: 'The rook moves to the fourth file from the right and attacks 4五 (6五 for Gote) together with silver, knight and bishop. Despite the name it belongs to Static Rook.' },
  },
  {
    id: 'funa-kyusen',
    side: 'ibisha',
    family: 'kyusen',
    ja: '舟囲い急戦',
    en: 'Boat castle rapid attack',
    level: 2,
    castles: ['舟囲い'],
    about: { ja: '玉を小さな「舟囲い」に入れ、銀をどんどん前へ出して早く攻める作戦です。振り飛車の囲いが完成する前に戦います。', en: 'The king sits in the small Boat castle while the silvers run forward. The attack comes before the Ranging Rook castle is complete.' },
  },
  {
    id: 'hayashikake45',
    side: 'ibisha',
    family: 'kyusen',
    ja: '４五歩早仕掛け',
    en: 'Early 4五 pawn attack',
    level: 2,
    castles: ['舟囲い'],
    about: { ja: '舟囲いから４筋の歩を早く４五へぶつけ、角の道を開けて攻める作戦です。角を交換し、飛車で２筋を破ろうとします。', en: 'From the Boat castle, a pawn strikes early on 4五 and opens the bishop line. Bishops are traded, and the rook tries to break the second file.' },
  },
  {
    id: 'saginomiya',
    side: 'ibisha',
    family: 'kyusen',
    ja: '鷺宮定跡',
    en: 'Saginomiya line',
    level: 3,
    castles: ['舟囲い'],
    about: { ja: '飛車を３八へ移し、左の銀も運んで、二枚で３筋を攻める作戦です。相手の角の頭を狙います。青野照市九段が考えました。', en: 'The rook moves to 3八, the left silver joins it, and both attack the third file, right in front of the enemy bishop. Devised by Aono Teruichi.' },
  },
  {
    id: 'yamada',
    side: 'ibisha',
    family: 'kyusen',
    ja: '山田定跡',
    en: 'Yamada line',
    level: 3,
    castles: ['舟囲い'],
    about: { ja: '相手の銀がまだ３二にいる間に３筋の歩をぶつけ、左の銀を走らせる作戦です。山田道美九段が考えました。', en: 'While the enemy silver still stands on 3二, a pawn strikes on the third file and the left silver runs forward. Devised by Yamada Michiyoshi.' },
  },
  { id: 'naname', side: 'ibisha', family: 'kyusen', ja: '斜め棒銀・４六銀左急戦', en: 'Diagonal Climbing Silver', level: 2, castles: ['舟囲い'], about: { ja: '左の銀を５七、４六と斜めに進め、３筋の歩をぶつけて角の頭を狙う作戦です。', en: 'The left silver steps diagonally through 5七 to 4六, and a pawn strikes on the third file, right in front of the enemy bishop.' } },
  { id: 'hayashikake35', side: 'ibisha', family: 'kyusen', ja: '▲３五歩早仕掛け', en: 'Early 3五 pawn attack', level: 2, castles: ['舟囲い'], about: { ja: '相手の銀が守りにつく前に３筋の歩をぶつけ、左の銀を前へ出す作戦です。三間飛車を相手に使います。', en: 'A pawn strikes on the third file before the enemy silver can defend, and the left silver comes forward. Used against Third File Rook.' } },
  { id: 'kei37', side: 'ibisha', family: 'kyusen', ja: '▲３七桂早仕掛け', en: 'Early 3七 knight attack', level: 2, castles: ['舟囲い'], about: { ja: '右の桂を３七へ跳ね、４筋の歩をぶつけて攻める作戦です。桂が４五へ跳べると、相手の角に当たります。', en: 'The right knight jumps to 3七 and a pawn strikes on the fourth file. If the knight reaches 4五, it hits the enemy bishop.' } },
  { id: 'henachoko', side: 'ibisha', family: 'kyusen', ja: 'へなちょこ急戦', en: 'Henachoko Quick Attack', level: 2, castles: ['舟囲い'], about: { ja: '５七の歩を動かさずに右桂を３七へ跳ねます。相手の銀が動いたら、４筋の歩をぶつけて角道を開ける機会です。', en: 'Leave the center pawn at home and bring the right knight out. When the silver beside their bishop moves, look for a pawn push that opens the diagonal.' } },
  { id: 'ponponkei', side: 'ibisha', family: 'kyusen', ja: 'ポンポン桂', en: 'Pon-pon Knight', level: 2, castles: ['舟囲い'], about: { ja: '右の桂を３七、４五と続けて跳ね、相手の囲いが完成する前に攻める作戦です。桂を歩で取らせている間に角を交換し、飛車で２筋を攻めます。', en: 'The right knight jumps twice, to 3七 and 4五, before the enemy castle is finished. While a pawn takes the knight, bishops are traded and the rook attacks the second file.' } },
  { id: 'chousoku', side: 'ibisha', family: 'kyusen', ja: '超速▲３七銀', en: 'Super-fast Silver', level: 2, castles: ['舟囲い'], about: { ja: '右の銀を３七、４六と急いで前へ出し、相手が伸ばした５五の歩を狙う作戦です。左の銀も６六へ出し、二枚で攻めます。', en: 'The right silver hurries through 3七 to 4六 and aims at the pawn on 5五. The left silver comes to 6六, so two silvers attack together.' } },
  { id: 'maruyama', side: 'ibisha', family: 'taikou', ja: '丸山ワクチン', en: 'Maruyama Vaccine', level: 2, castles: ['舟囲い'], about: { ja: '相手が飛車を真ん中へ動かしたら、すぐに自分から角を交換する作戦です。中飛車の形が整う前に、盤の上から角を消します。', en: 'As soon as the rook swings to the middle, Static Rook trades bishops. The bishop is gone before the Central Rook set-up is ready.' } },
  { id: 'torisashi', side: 'ibisha', family: 'kishu', ja: '鳥刺し・嬉野流', en: 'Bird Catcher (Ureshino)', level: 3, castles: [], about: { ja: '角の道を開けずに左の銀を前へ出し、角は一番下へ引いて、斜めに３筋を狙う作戦です。', en: 'The bishop line stays closed. The left silver goes forward, the bishop drops back to the last row, and both aim diagonally at the third file.' } },
  { id: 'sujichigai', side: 'ibisha', family: 'kishu', ja: '筋違い角', en: 'Wrong-diagonal Bishop', level: 2, castles: [], about: { ja: '始まってすぐに角を交換し、その角を４五へ打って、３四の歩を取る奇襲です。歩を一枚得する代わりに、角が使いにくい場所に残ります。', en: 'A surprise opening: trade bishops at once, drop yours on 4五 and take the pawn on 3四. You win a pawn, but the bishop is left on an awkward diagonal.' } },
  { id: 'onigoroshi', side: 'furibisha', family: 'kishu', ja: '鬼殺し', en: 'Oni-goroshi', level: 1, castles: [], about: { ja: '３手目に桂を跳ね、角と飛車も使って一気に攻める奇襲です。桂の行き先を先に守れば、攻めは続きません。', en: 'A surprise attack that jumps a knight on move three and adds bishop and rook. Guard the squares where the knight wants to land, and the attack stops.' } },
  { id: 'pacman', side: 'furibisha', family: 'kishu', ja: 'パックマン', en: 'Pac-Man', level: 1, castles: [], about: { ja: '後手が２手目に４筋の歩をただで差し出す奇襲です。角で取ると、その後ろへ飛車が回ってきます。取らずに２筋を攻めるのがやさしい答えです。', en: 'Gote offers the fourth-file pawn on move two. If the bishop takes it, a rook swings in behind. The easy answer is to leave the pawn and attack the second file.' } },
  { id: 'ahiru', side: 'ibisha', family: 'kishu', ja: 'アヒル戦法', en: 'Duck opening', level: 1, castles: [], about: { ja: '飛車を２六に浮かせ、角を端へ出し、金と銀を左右に広げて待つ奇襲です。前へ出た飛車と角が、反対に狙われやすくなります。', en: 'A surprise set-up with the rook floating on 2六, the bishop on the edge, and golds and silvers spread wide. The rook and bishop out in front are easy targets.' } },
  {
    id: 'elmo',
    side: 'ibisha',
    family: 'kyusen',
    ja: 'エルモ囲い急戦',
    en: 'Elmo castle rapid attack',
    level: 2,
    castles: ['エルモ囲い'],
    about: { ja: '玉のすぐ下に金、横に銀を置く小さな「エルモ囲い」を作り、相手の準備が終わる前に３筋から攻める作戦です。', en: 'Build the small Elmo castle, with a gold right below the king and a silver beside it, and attack on the third file before the opponent is ready.' },
  },
  {
    id: 'bougold',
    side: 'ibisha',
    family: 'kyusen',
    ja: '棒金',
    en: 'Climbing Gold',
    level: 2,
    castles: ['舟囲い'],
    about: { ja: '飛車の側の金をまっすぐ前へ進め、石田流の浮いた飛車の逃げ道をなくす作戦です。', en: 'March the gold on your rook’s side straight up and take away the escape squares of the floating Ishida rook.' },
  },
  {
    id: 'ibisha-anaguma',
    side: 'ibisha',
    family: 'jikyu',
    ja: '居飛車穴熊',
    en: 'Static Rook Anaguma',
    level: 2,
    castles: ['居飛車穴熊'],
    about: { ja: '玉を隅まで運び、香・銀・金でふたをする「穴熊囲い」に組む作戦です。完成するととても堅く、思い切って攻められます。その代わり、組むのに手数がかかります。', en: 'The king walks into the corner behind lance, silver and golds: the Anaguma castle. Once complete it is very hard to break and you can attack freely, but it takes many moves to build.' },
  },
  {
    id: 'hidarimino',
    side: 'ibisha',
    family: 'jikyu',
    ja: '左美濃',
    en: 'Left Mino',
    level: 2,
    castles: ['左美濃', '天守閣美濃'],
    about: { ja: '美濃囲いを左側に作り、そこへ玉を入れる作戦です。手数が少ないので、早く攻めることも、ゆっくり組むこともできます。', en: 'Build a Mino castle on the left and put the king inside. It takes few moves, so you can attack early or keep building.' },
  },
  {
    id: 'millennium',
    side: 'ibisha',
    family: 'jikyu',
    ja: 'ミレニアム',
    en: 'Millennium',
    level: 3,
    castles: ['ミレニアム'],
    about: { ja: '玉を８九まで運び、まわりを金と銀で固める作戦です。玉が相手の角の線から外れますが、完成までに手数がかかります。', en: 'The king walks to 8九 and golds and silvers close in around it. It is off the enemy bishop’s line there, but the castle takes many moves.' },
  },
  { id: 'sakata-mukaibisha', side: 'furibisha', family: 'mukai', ja: '阪田流向かい飛車', en: 'Sakata-style Opposing Rook', level: 2, castles: ['片美濃'], about: { ja: '後手の奇襲です。相手が２筋の歩を伸ばし、角を交換してきたら、金で取り返して飛車を２二へ回します。伸びてきた歩を、金と飛車で押し返します。正しく受けられると少し損です。', en: 'A surprise opening for Gote. When they push the second-file pawn and trade bishops, take back with the gold and swing the rook to 2二. Gold and rook push that pawn back. Against a correct defense it is slightly worse than normal play.' } },
  { id: 'kakutoufu', side: 'furibisha', family: 'kishu', ja: '角頭歩戦法', en: 'Bishop-Head Pawn', level: 2, castles: ['美濃囲い'], about: { ja: '３手目に角のすぐ前の歩を突き、隙に見せて相手を誘う奇襲です。角を交換して桂を跳ね、相手が急いで飛び込んでくれば、角や飛車をつかまえます。ふつうの手より少し損なので、落ち着いて指されたら四間飛車に組みます。', en: 'A surprise opening: push the pawn right in front of your bishop on move three and make it look like a gap. Trade bishops, jump the knight, and catch the bishop or rook if they rush in. It costs a little compared with normal play, so against calm play switch to Fourth File Rook.' } },
  { id: 'kanikani', side: 'ibisha', family: 'aiibisha', ja: 'カニカニ銀', en: 'Crab-Crab Silver', level: 2, castles: [], about: { ja: '二枚の銀をカニのはさみのように中央へ進め、飛車・角・桂も集めて、矢倉ができる前に攻める作戦です。玉は動かさないので、攻めが止まったときの守りも覚えましょう。', en: 'Two silvers march to the center like the claws of a crab, and rook, bishop and knight join them before the Yagura is finished. The king stays at home, so also learn how to defend when the attack stops.' } },
  { id: 'murata', side: 'ibisha', family: 'aiibisha', ja: '村田システム', en: 'Murata System', level: 2, castles: [], about: { ja: '角の道を閉じたまま金と銀を組み、相手の角がどいてから道を開ける作戦です。右の銀が攻めの先頭に立ち、相手が堅いときは桂も加わります。多くの居飛車の相手に、同じ組み方が使えます。', en: 'Build with golds and silvers while your bishop line stays closed, and open it once their bishop has stepped aside. The right silver leads the attack, and the knight joins against a solid defense. The same setup works against most Static Rook players.' } },
  { id: 'sodebisha', side: 'ibisha', family: 'kishu', ja: '袖飛車', en: 'Sleeve Rook', level: 1, castles: [], about: { ja: '飛車を一つ左の３筋(後手なら７筋)へ寄せ、銀、歩と一緒にそこを攻める作戦です。攻める場所がいつも同じで覚えやすい代わりに、正しく受けられるとやや苦しくなります。', en: 'The rook moves one file to the left, to the third file (the seventh for Gote), and attacks there with a silver and a pawn. The target never changes, so it is easy to remember, but against correct defense you stand slightly worse.' } },
  { id: 'hikikaku', side: 'ibisha', family: 'jikyu', ja: '飯島流引き角', en: 'Iijima Pulled Bishop', level: 2, castles: ['左美濃'], about: { ja: '振り飛車を相手に、角の道を閉じたまま角を７九へ引く作戦です。角は反対側の斜めの線で飛車を助け、玉は左美濃に入ります。相手から急に角を交換されません。', en: 'A plan against Ranging Rook: the bishop line stays closed and the bishop drops back to 7九. It helps the rook along the other diagonal, and the king goes into a Left Mino. The opponent cannot suddenly trade bishops.' } },
  { id: 'sanken-32hi', side: 'furibisha', family: 'sanken', ja: '２手目△３二飛', en: 'Third File Rook on move two', level: 2, castles: ['美濃囲い'], about: { ja: '相手が角の道を開けたら、後手の最初の一手で三間飛車に振ります。早く攻められたら角の交換から反撃し、ゆっくり来たら飛車を浮かせて石田流に組みます。ふつうの出だしより少しだけ苦しい作戦です。', en: 'When Sente opens the bishop’s line, Gote swings the rook to the third file with the very first move. Hit back with a bishop trade if they rush, or float the rook into the Ishida if they take their time. It is slightly worse than a normal opening.' } },
  { id: 'yoryu-shikenbisha', side: 'furibisha', family: 'shiken', ja: '耀龍四間飛車', en: 'Yoryu Fourth File Rook', level: 2, castles: ['金無双'], about: { ja: '玉を美濃囲いより一つ手前の３八で止め、金を低く並べる四間飛車です。早く組めて、飛車が玉の下を通って端へ回れます。守りは美濃囲いより薄く、組んでいる間は相手が少し指しやすくなります。相手が囲うか攻めてくるかを見て、左の金の置き場所を決めます。', en: 'A Fourth File Rook whose king stops on 3八, one square short of a Mino castle, with the golds kept low. It is quick to build, and the rook can run under the king to the edge. The castle is thinner than a Mino, and the other side is slightly better while you build. Watch whether they castle or attack before you place your left gold.' } },
  { id: 'komaochi-shitate', side: 'ibisha', family: 'handicap', ja: '駒落ち・下手', en: 'Handicap, weaker side', level: 1, castles: [], about: { ja: '全部の駒を使って戦う側です。相手にない駒が守るはずだった場所を攻めます。', en: 'The side with every piece. Attack the places their missing pieces would have guarded.' } },
  { id: 'komaochi-uwate', side: 'ibisha', family: 'handicap', ja: '駒落ち・上手', en: 'Handicap, stronger side', level: 1, castles: [], about: { ja: '駒を減らして戦う、強いほうの人です。先に指し、少ない駒で時間をかせぎます。', en: 'The stronger player, who starts with fewer pieces, moves first and plays for time.' } },
]

export const TECHNIQUES: Technique[] = [
  {
    id: 'sabaki',
    ja: 'さばき',
    en: 'Sabaki',
    intro: { ja: '「さばき」は、止まっている駒を動かして働かせることです。駒を交換して、持ち駒に変える手もその一つです。定跡の中の場面と、軽く動かないほうがよい場面を練習します。', en: 'Sabaki (捌き) means getting stuck pieces working, often by trading them so they come into your hand. Practice it in scenes from the opening courses, plus one where trading is a mistake.' },
    plan: { ja: '４五へ歩を突いて角の道を開け、守っていた銀を攻めに使いましょう。相手の形によっては、先にしっかり受けます。', en: 'Push a pawn to 4五 to open the bishop line, and turn a defending silver into an attacker. Against some set-ups, defend solidly first.' },
    sources: ['https://ja.wikipedia.org/wiki/振り飛車'],
    courseIds: ['sabaki--kuboryu', 'sabaki--torisashi'],
  },
  {
    id: 'kuzushi',
    ja: '囲い崩し',
    en: 'Castle breaking',
    intro: { ja: '囲いには、桂一枚で二つの駒を同時に狙える場所があります。三つの囲いでその場所を探し、取り返されたあとまで数えましょう。', en: 'Many castles have a square where one knight hits two pieces at once. Find it in three castles, and count until the last recapture.' },
    plan: { ja: '舟囲いでは玉と角、木村美濃では金と飛車、美濃では金と角を狙います。詰ますのではなく、駒を得するのが目標です。', en: 'In the Boat castle hit king and bishop, in the Kimura Mino gold and rook, in the Mino gold and bishop. The goal is to win a piece, not to checkmate.' },
    sources: ['https://ja.wikipedia.org/wiki/美濃囲い', 'https://ja.wikipedia.org/wiki/舟囲い'],
    courseIds: ['kuzushi--mino-36kei', 'kuzushi--kimura-mino', 'kuzushi--funa-hashi'],
  },
]

export const DEFAULT_MAIN = 'shikenbisha'

export const strategyById = (id: string) => STRATEGIES.find((s) => s.id === id)
