export default {
  id: 'shikenbisha-vs-45hayashikake--gote-2',
  title: '後手四間飛車対４五歩早仕掛け：４筋の歩を進める',
  titleEn: 'Gote Fourth-File Rook vs Early P4e: Advance the Fourth-File Pawn',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'hayashikake45',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '四間飛車と４五歩早仕掛けの基本配置をもとに、やねうら王の新ペタショック定跡（MIT）の候補手とエンジン検証で手順を構成。解説はこのアプリのために書き下ろし。',
  goalFormation:
    '後手は４二飛の前で歩を４六まで進め、角３三から８八の角を交換した。先手は銀８八で取り返してから７七へ出し、双方が角を持つ。後手玉７二・先手玉７八で、４六歩の後ろにいる飛車の利きと角の打ち込み先を次に数える。',
  goalLabel: '４五歩の交換後の飛車と持ち角',
  ideas: [
    {
      ja: '早い段階で歩を一枚得したら、次の戦いを急がず、その歩で相手の銀の行き先をふさぎます。攻め駒が動けない間に、玉を囲う手数が手に入ります。',
      en: 'When you win a pawn early, do not rush into another fight; use the pawn to take away the next square of their silver. While that attacker is stuck, you gain the moves to castle.',
    },
    {
      ja: '相手の角を守る駒が銀一枚だけなら、自分から角を交換します。取り返した銀は中央から離れるので、戻すのに手数がかかります。',
      en: 'When a single silver is all that protects their bishop, start the trade yourself. The recapture drags that silver away from the center, and bringing it back costs moves.',
    },
    {
      ja: '角が盤上から消えたら、その角だけが守っていた升を数えます。相手は次に飛車先の歩でそこを突いてくるので、銀と金を先に近づけておきます。',
      en: 'When your bishop leaves the board, list the squares it alone was guarding. Their rook’s pawn will come there next, so bring a silver and a gold close before it does.',
    },
  ],
  goalSfen: 'lnsg3nl/2k2rg2/1pppp1spp/p5p2/7P1/P1PP1p3/1PS1P1P1P/2K1GS1R1/LN1G3NL b Bbp 1',
  rootComment:
    '先手の早い▲４五歩を取り、手に入れた歩得を守りながら４筋の歩をさらに伸ばす指し方です。伸ばした歩は先手の銀の動きを抑えますが、角交換の後は自陣に角を打たれる隙も気になります。角道が開く瞬間と、玉や金銀で隙を埋める順番に注目してください。',
  rootCommentEn:
    'Gote captures Sente’s early ▲4五歩, keeps the extra pawn and pushes it further up the fourth file. The advanced pawn restrains Sente’s silver, but after the bishops are traded Gote must also close the holes where a bishop could be dropped. Watch when the diagonal opens and how the king, silver and gold cover those gaps.',
  line: {
    moves: '7g7f 3c3d 2g2f 4c4d 2f2e 8b4b 4g4f 2b3c 4f4e 4d4e',
    asks: {
      7: '先手は２筋の歩交換も４筋の仕掛けも狙っています。両方に利く受けの手はどれですか？',
      9: '先手が歩をぶつけてきました。飛車の支えがあることを確かめて応じてください。',
    },
    asksEn: {
      7: 'Sente can trade on the second file or break on the fourth. Which defensive move helps on both?',
      9: 'Sente has made contact. Check your rook’s support, then respond.',
    },
    notes: {
      3: '△４四歩で角道を閉じます。ここが先手の仕掛けの目標になります。',
      5: '△４二飛で４筋を支えます。歩がぶつかった後に、飛車がそのまま前へ利きます。',
      7: '△３三角で２四と４四を守ります。角を交換されても、２一の桂で取り返せます。',
      8: '▲４五歩。玉も銀も動かさず、角道を開かせて攻めを急ぐ手です。',
      9: '△同歩で一歩得です。４四が空いて角が向かい合いますが、４五の歩は飛車に支えられています。',
    },
    notesEn: {
      3: '△4四歩 closes the diagonal and becomes the target of Sente’s break.',
      5: '△4二飛 supports the fourth file, where the rook will bear forward once pawns are exchanged.',
      7: '△3三角 guards 2d and 4d. If the bishops are traded, the knight on 2a can recapture.',
      8: '▲4五歩 rushes to open the diagonal before the king or silver has moved.',
      9: '△同歩 wins a pawn. The bishops face each other through 4d, while the rook supports the pawn on 4e.',
    },
    branches: [
      {
        kind: 'main',
        moves: '3i4h 5a6b 5i6h 4e4f 4i5h 3c8h+ 7i8h 6b7b 9g9f 9c9d 6h7h 3a2b 6g6f 2b3c 8h7g 4a3b',
        asks: {
          1: '歩を得した側は、戦いを急ぐ必要がありません。４筋から玉を離す手はどれですか？',
          3: '得した歩を生かして、先手の銀の前進を抑える手はどれですか？',
          5: '先手の角を守る駒は銀だけです。こちらから交換して、その銀を囲いから離れた場所へ動かす手はどれですか？',
          13: '角がいなくなり、２四と４四の守りが薄くなりました。二か所へ同時に利かせる手はどれですか？',
          15: '前に出た銀の後ろに、角を打たれそうな隙間があります。銀を支えながら埋める手はどれですか？',
        },
        asksEn: {
          1: 'You are a pawn ahead and need not hurry. Which move starts taking the king away from the fourth file?',
          3: 'How can you use the extra pawn to restrain Sente’s silver?',
          5: 'Only a silver protects Sente’s bishop. Which move starts a trade and pulls that silver to the far side?',
          13: 'With the bishop gone, 2d and 4d are thinly guarded. Which move covers both squares at once?',
          15: 'There are gaps behind your advanced silver where a bishop could be dropped. Which move fills them and supports the silver?',
        },
        notes: {
          0: '▲４八銀と一度構えます。角交換を急がず、４筋の歩への圧力を残します。',
          1: '△６二玉。歩得を保ちながら、玉を戦いの筋から遠ざけます。',
          3: '△４六歩で４七に利かせ、４八の銀を真っすぐ出させません。４五が空いたので、飛車も前へ利きを伸ばします。',
          4: '▲５八金で４七を守り、次の△４七歩成に備えます。',
          5: '△８八角成で交換を迫ります。先手は７九の銀で取り返すしかなく、その銀は中央から遠くなります。',
          6: '▲同銀で角の交換が終わりました。ここからは、互いに角の打ち込みを警戒します。',
          7: '△７二玉で玉をさらに奥へ寄せ、８三や６三も守ります。',
          11: '△２二銀は、角がいた側の守りを作り直す手です。２三と３三に利かせました。',
          13: '△３三銀で２四と４四に利かせます。角がしていた２筋の守りを、今度は銀が引き受けました。',
          14: '▲７七銀は、８八に離れた銀を中央へ戻す手です。',
          15: '△３二金で銀を支え、２二や４一の近くに打ち込まれる隙を減らします。４二の飛車も横から守っています。',
        },
        notesEn: {
          0: '▲4八銀 develops first and keeps the bishop trade in reserve.',
          1: '△6二玉 keeps the extra pawn and moves the king away from the fight.',
          3: '△4六歩 covers 4g, so the silver on 4h cannot step forward. The rook’s reach also extends up to this pawn.',
          4: '▲5八金 guards 4g against △4七歩成.',
          5: '△8八角成 trades bishops. Only the silver on 7i can recapture, and that takes it away from the center.',
          6: '▲同銀 completes the trade. From now on both sides must watch for bishop drops.',
          7: '△7二玉 moves deeper and guards 8c and 6c.',
          11: '△2二銀 rebuilds the side the bishop left, covering 2c and 3c.',
          13: '△3三銀 covers 2d and 4d. The silver takes over the defense of the second file from the bishop.',
          14: '▲7七銀 brings the silver back from 8h toward the center.',
          15: '△3二金 supports the silver and reduces the gaps around it. It also protects the rook on 4b from the side.',
        },
        comment:
          '後手は先手４五歩を取って４六まで伸ばしましたが、角交換で双方に角が渡りました。４六歩を飛車４二が支える一方、角打ちの隙も増えるので、玉の位置と打ち込みを見ながら次を選びます。',
        commentEn:
          'Gote captured on 4e and pushed the pawn to 4f, then traded bishops. The rook on 4b supports the pawn, but there are more squares for bishop drops, so choose the next move with the king’s position in mind.',
      },
      {
        kind: 'alt',
        moves: '8h3c+ 2a3c',
        asks: {
          1: '馬が飛車と香に当たっています。取り返しながら２五の歩も狙う手はどれですか？',
        },
        asksEn: {
          1: 'The horse attacks your rook and lance. Which recapture also targets the pawn on 2e?',
        },
        notes: {
          0: '▲３三角成とすぐ交換してきた場合です。馬は放っておけません。',
          1: '△同桂で角を取り返し、桂が２五の歩に当たりました。先手が手をかけた２筋の歩が、逆に目標になります。',
        },
        notesEn: {
          0: '▲3三角成 trades immediately, and the horse cannot be ignored.',
          1: '△同桂 regains the bishop and attacks the pawn on 2e, turning Sente’s advanced pawn into a target.',
        },
        comment: '角交換を急ぐ順では後手の桂が３三へ跳ねます。先手は角の持ち駒だけでなく２五歩への利きも数えます。',
        commentEn: 'When Sente rushes the trade, Gote’s knight jumps to 3c. Sente has to consider the pawn on 2e as well as the bishop in hand.',
      },
    ],
  },
}
