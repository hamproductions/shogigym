export default {
  id: 'shikenbisha-vs-anaguma--sabaki',
  title: '四間飛車対穴熊：６筋から飛角をさばく',
  titleEn: 'Fourth-File Rook vs Anaguma: Open the Sixth File',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'ibisha-anaguma',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '四間飛車と居飛車穴熊の基本形をもとに、序盤の候補手はやねうら王の新ペタショック定跡（MIT）を参照。６筋の交換と角交換の順序はエンジンで検証して独自に構成し、解説は書き下ろし。',
  goalFormation:
    '先手は６八飛で６筋の歩を交換し、６五から飛車を６八へ引いた。６六の歩が前進して角道が開く。後手は１一玉・１二香・３二金の穴熊を築き、２二銀で角を取り返して３三へ出る。双方が角を持つため、飛車の位置と打ち込みの升を改めて確認する。',
  goalLabel: '６筋の歩を交換し、角を持って飛車を引く',
  ideas: [
    {
      ja: '前に出た飛車が歩と角の交換を済ませたら、狙われる前に自陣へ引きます。歩のいない筋なら、離れていても敵陣まで利きが届きます。',
      en: 'When your advanced rook has done its job and the pawns and bishops are traded, bring it home before it is attacked. On a file with no pawns it still reaches their camp from a distance.',
    },
    {
      ja: '角を持ったら、すぐに打たず、相手の飛車か銀が前へ出るのを待ちます。前に出た駒は支えが薄く、当てながら守る一打や、逃げた後に成り込める一打が見つかりやすくなります。',
      en: 'When you have a bishop in hand, wait for their rook or silver to come forward before dropping it. Pieces that step out have less support, so one drop can attack them and also defend you, or promote once they move away.',
    },
    {
      ja: '穴熊の銀が角を取り返して前へ出たら、次にどちらへ動くかを見ます。元の場所へ戻れば守り、さらに中央へ出れば攻めの合図で、そのとき玉の守りは一枚減っています。',
      en: 'When an Anaguma silver recaptures and leaves the king, watch where it goes next. Back means defense; further toward the center means attack, and then the king has one guard fewer.',
    },
  ],
  goalSfen: 'ln1g3nk/1rs3g1l/p1p1ppspp/6p2/1p7/P1P6/1P2PPPPP/2SRG1SK1/LNG4NL w BPbp 1',
  rootComment:
    '穴熊に対して、６筋の歩をぶつけて飛車と角を軽く動かす「さばき」を学びます。穴熊の守り駒を直接はがすより先に、眠っている大駒を交換や前進で働かせるのが目的です。飛車が前に出たら角の打ち込みを警戒し、８筋で反撃されたときに角をどこへ打てるかも考えておきます。',
  rootCommentEn:
    'Learn sabaki against the Anaguma: a pawn break on the sixth file that frees Sente’s rook and bishop. The aim is to activate the idle major pieces through exchanges and advances before trying to strip the castle’s defenders. Once the rook comes forward, watch for bishop drops, and know where Sente’s own bishop belongs if Gote counterattacks on the eighth file.',
  line: {
    moves:
      '7g7f 3c3d 6g6f 8c8d 7i7h 8d8e 8h7g 2b3c 2h6h 5a4b 5i4h 4b3b 4h3h 3b2b 3h2h 1a1b 4i5h 2b1a 3i3h 3a2b 6i7i 4a3b 9g9f 6c6d 6f6e 6d6e 6h6e 7a7b 7g3c+ 2b3c 6e6h',
    asks: {
      6: '８筋の歩交換に備えながら、後で交換できる位置に角を置く手はどれですか？',
      18: '後手玉は隅に入りました。こちらも戦いの前に、玉の横を守る手はどれですか？',
      24: '後手が６筋の歩を突いて受けました。歩をぶつけて、眠っている大駒を動かし始めてください。',
      26: '歩を取られ、飛車の前が開きました。歩を取り返しながら、飛車を中央の段へ進めてください。',
      28: '角どうしが向かい合っています。交換して、穴熊の守り駒を一枚前へ引き出す手はどれですか？',
      30: '双方が角を持ちました。前に出たままの飛車は狙われやすいので、先に落ち着かせます。どこへ動かしますか？',
    },
    asksEn: {
      6: 'Which move meets a pawn trade on the eighth file and puts the bishop where it can be exchanged later?',
      18: 'Gote’s king is in the corner. Which move guards the side of your own king before the fight?',
      24: 'Gote has met you on the sixth file with a pawn. Make contact there and start waking up your major pieces.',
      26: 'Your pawn is gone and the rook’s path is clear. Regain the pawn and bring the rook to the middle of the board.',
      28: 'The bishops face each other. Which trade draws one of the castle’s defenders forward?',
      30: 'Both sides now hold a bishop, and your advanced rook is an easy target. Where do you put it to stay safe?',
    },
    notes: {
      2: '▲６六歩で角交換を避け、囲いを作る時間を得ます。',
      4: '▲７八銀で７七を支えます。角を交換されたとき、銀で取り返せます。',
      6: '▲７七角で８六に利かせます。△８六歩▲同歩△同飛なら、角で飛車を取れます。',
      8: '▲６八飛。６筋の歩を突けば、飛車がそのまま前へ働く形です。',
      14: '▲２八玉。穴熊の完成より先に戦えるよう、こちらは短い手数で囲います。',
      17: '△１一玉と隅に入りました。王手のかかりにくい場所ですが、金銀を引き寄せる手数がまだ必要です。',
      18: '▲３八銀で美濃囲いの形になり、飛車を交換しても耐えられる準備ができました。',
      19: '△２二銀で入口をふさぎます。３三の角が交換されたときに取り返す駒でもあります。',
      20: '▲７九金で８八と７八を支えます。角や飛車を打ち込まれやすい左側の守りです。',
      22: '▲９六歩で端に余裕を作り、相手の出方を見ます。',
      24: '▲６五歩で開戦です。６六が空いて角が向かい合い、飛車も歩の後ろから押しています。',
      26: '▲同飛で歩を取り返しました。飛車は横で８五の歩に当たり、縦では６一の金をにらみます。',
      27: '△７二銀は６一の金を守り、飛車の成り込みに備えた手です。',
      28: '▲３三角成と交換します。働きの重かった角を、好きな場所に打てる持ち駒に変えました。',
      29: '△同銀と取り返したので、穴熊の入口をふさいでいた銀が２二から離れました。',
      30: '▲６八飛と引き、角で両取りをかけられる危険を避けます。６筋に歩がいなくなり、飛車は６一の金まで直接にらんでいます。',
    },
    notesEn: {
      2: '▲6六歩 avoids a bishop trade and gains time for the castle.',
      4: '▲7八銀 supports 7g, so the silver can recapture if the bishops are traded there.',
      6: '▲7七角 covers 8f. After △8六歩 ▲同歩 △同飛 the bishop could take the rook.',
      8: '▲6八飛 sets the rook behind the sixth-file pawn, ready to act when it advances.',
      14: '▲2八玉 castles in few moves, so that Sente can be ready to fight early.',
      17: '△1一玉 enters the corner, where checks are hard to give. Gote still needs moves to bring in the golds and silvers.',
      18: '▲3八銀 forms the Mino, preparing the king for a possible rook exchange.',
      19: '△2二銀 closes the entrance and can also recapture if the bishop on 3c is traded.',
      20: '▲7九金 supports 8h and 7h on the left, where drops are likely.',
      22: '▲9六歩 makes room on the edge and waits for Gote’s plan.',
      24: '▲6五歩 starts the fight. The bishops face each other through 6f, and the rook pushes from behind.',
      26: '▲同飛 regains the pawn. The rook attacks the pawn on 8e along the rank and eyes the gold on 6a down the file.',
      27: '△7二銀 protects the gold on 6a against the rook.',
      28: '▲3三角成 trades the bishop, turning a clumsy piece into one that can be dropped anywhere.',
      29: '△同銀 recaptures, and the silver that closed the castle has left 2b.',
      30: '▲6八飛 retreats before a bishop drop can fork it. With no pawns left on the file, the rook still bears directly on the gold on 6a.',
    },
    comment: '先手は６筋の歩と角を交換した。後手穴熊の金銀は残っており、直ちに崩れたわけではない。持ち角の打ち込みと８筋の反撃を読み、次の攻めを選ぶ。',
    commentEn:
      'Sente has traded the sixth-file pawn and the bishops. Gote’s Anaguma still has its defenders, so it has not collapsed. Consider bishop drops and Gote’s eighth-file counterplay before choosing the next attack.',
    branches: [
      {
        kind: 'alt',
        moves: '8e8f 8g8f 8b8f B*9g 8f8b 9g5c+',
        asks: {
          3: '後手の飛車が前へ出てきました。持ち角で飛車に当て、飛車が逃げたら敵陣へ成り込める打ち場所はどこですか？',
        },
        asksEn: {
          3: 'Gote’s rook has come forward. Where can you drop the bishop so that it attacks the rook and can promote when the rook runs away?',
        },
        notes: {
          0: '△８六歩で反撃です。角が７七からいなくなったので、８筋は手薄になっています。',
          1: '▲同歩で、△８七歩成と成り込まれるのを防ぎます。',
          2: '△同飛と走り、７六や９六の歩にも横から当てています。',
          3: '▲９七角打。端の歩を突いておいたので、ここに角を打てます。飛車の後ろには７五、６四、５三と空いた斜線が続きます。',
          4: '△８二飛と自陣へ戻りました。飛車がどいたので、角の道が開いています。',
          5: '▲５三角成。歩を取って馬を作り、後手陣の中央に攻めの拠点ができました。',
        },
        notesEn: {
          0: '△8六歩 counterattacks. With the bishop gone from 7g, the eighth file is thinly defended.',
          1: '▲同歩 prevents △8七歩成.',
          2: '△同飛 rushes forward and attacks the pawns on 7f and 9f from the side.',
          3: '▲9七角打. The edge pawn moved earlier, so this square is free. Behind the rook the diagonal runs through 7e and 6d to 5c.',
          4: '△8二飛 goes home, and that opens the bishop’s line.',
          5: '▲5三角成 takes a pawn and makes a horse, giving Sente a base in the middle of Gote’s camp.',
        },
        comment:
          '飛車は取れませんが、逃げた後に馬ができました。▲７七角打も飛車に当たりますが、△８二飛と引かれると続く狙いが乏しくなります。角を打つときは、当てた駒が逃げた後に何が残るかで場所を選びます。',
        commentEn:
          'The rook got away, but its escape let Sente make a horse. ▲7七角打 would also attack the rook, yet after △8二飛 there is little to follow up with. Choose the square for a bishop drop by what remains after the attacked piece has moved.',
      },
      {
        kind: 'alt',
        moves: '3c4d B*7g',
        asks: {
          1: '穴熊の銀が中央へ出てきました。持ち角で銀に当て、８筋の守りにも役立つ打ち場所はどこですか？',
        },
        asksEn: {
          1: 'A silver has left the castle for the center. Where can you drop the bishop to attack it and help guard the eighth file?',
        },
        notes: {
          0: '△４四銀は中央を厚くする手ですが、玉の周りから守り駒が一枚離れます。',
          1: '▲７七角は６六、５五を通って４四の銀に当たり、８六にも利かせています。攻めと守りを一枚で兼ねました。',
        },
        notesEn: {
          0: '△4四銀 strengthens the center but takes a defender away from the king.',
          1: '▲7七角 attacks the silver on 4d through 6f and 5e and also covers 8f, serving attack and defense together.',
        },
        comment: '角交換後は銀の進出にも持ち角で応じられる。一方、角を手放すと後手の別の打ち込みにも目を配る必要がある。',
        commentEn:
          'After the trade, the bishop in hand can answer the silver’s advance. Once it has been dropped, however, watch for the drops Gote still has.',
      },
    ],
  },
}
