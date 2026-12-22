export default {
  id: 'tateishi--gote',
  title: '後手立石流：３筋へ浮く条件',
  titleEn: 'Gote Tateishi Style: When the Rook Can Shift to the Third File',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'ibisha',
  mySide: 'gote',
  userSide: 'gote',
  source: '後手四間飛車と立石流の基本形をもとに、やねうら王の新ペタショック定跡（MIT）の候補手とエンジン検証で手順を構成。解説はこのアプリのために書き下ろし。',
  goalFormation:
    '後手は４二飛から４五歩で４四を空け、飛車４四へ浮いた。３五歩に先手が応じて３五で歩を取り、３四への飛車移動は先手歩３五に取られるため保留。後手玉は８二へ進み、先手玉は６八。',
  goalLabel: '３筋の歩が飛車の横移動を変える',
  ideas: [
    {
      ja: '前へ浮いた飛車を横へ動かす前に、行き先に相手の歩が利いていないかを見ます。利いていれば玉を囲って待ち、利いていなければすぐ回ります。歩の位置が一つ違うだけで、選ぶ手が変わります。',
      en: 'Before you slide a floating rook sideways, check whether an enemy pawn covers the landing square. If it does, castle and wait; if it does not, go at once. One pawn step decides which plan is right.',
    },
    {
      ja: '歩をぶつけたのに相手が別の手を指したら、まずその歩を取り込みます。それから飛車を同じ筋へ回すと、前へ出た歩を後ろから支えられ、一歩得したまま攻めの拠点が残ります。',
      en: 'When you make pawn contact and they play elsewhere, take the pawn first. Then swing your rook to the same file: it supports the advanced pawn from behind, and you stay a pawn up with a base for the attack.',
    },
    {
      ja: '飛車が早くから前へ出ていると、相手は中央の歩を伸ばし、飛車の近くへ働きかけてきます。追われる前に、飛車のすぐ後ろへ銀を上げておくと、守りがあるので慌てずに済みます。',
      en: 'When your rook is out early, expect them to push central pawns toward it. Place a silver right behind the rook before that happens: a guarded rook does not have to panic.',
    },
  ],
  goalSfen: 'lns2g1nl/1kg4b1/1pppps1pp/p4r3/5pPP1/P1PPP4/1P1S1P2P/1B1KGS1R1/LN1G3NL b P 1',
  rootComment:
    '後手四間飛車が４筋の歩を伸ばし、飛車をその後ろへ浮かせて横にも使う立石流の組み方です。３筋の歩もぶつけて、飛車が３四へ回る機会を作ります。先手がその歩を取ると、３五の歩が３四をにらむので、すぐ回るか、玉を囲いながら待つかを選び分けてください。',
  rootCommentEn:
    'In the Tateishi Style, Gote’s Fourth File Rook pushes the fourth-file pawn and floats the rook behind it so that it can also move sideways. A pawn contact on the third file creates a chance to swing the rook to 3d. If Sente captures, the pawn on 3e guards 3d, so decide between shifting at once and castling patiently.',
  line: {
    moves: '7g7f 4c4d 2g2f 8b4b 2f2e 4d4e 6g6f 4b4d 3g3f 3c3d 3i4h 3d3e',
    asks: {
      3: '突いた歩が先手の角に狙われています。それを守りながら、戦法を決める手はどれですか？',
      5: '飛車を前へ浮かせるには、場所を空ける必要があります。どの手で準備しますか？',
      7: '歩が前に出て場所ができました。飛車を縦だけでなく横にも使える位置へ動かしてください。',
      11: '３六の歩にぶつけながら、飛車が横へ動く先も空ける手はどれですか？',
    },
    asksEn: {
      3: 'Sente’s bishop attacks the pawn you pushed. Which move protects it and settles your strategy?',
      5: 'The rook wants to float forward and needs a free square. Which move prepares for that?',
      7: 'The pawn has made room. Move the rook to a post where it can work sideways as well as forward.',
      11: 'Which move makes contact with the pawn on 3f and also clears a square for the rook to slide to?',
    },
    notes: {
      1: '△４四歩は、４筋の歩を伸ばす立石流の出だしです。角道を開けていないので、角に狙われる点には注意が必要です。',
      3: '△４二飛で４四の歩を守り、この歩を後ろから押し上げる形にします。',
      5: '△４五歩で４四を空けました。先手の銀や桂が４六や４五を使いにくくもなります。',
      6: '▲６六歩は角道を閉じ、角交換の戦いを避ける手です。',
      7: '△４四飛と浮きます。四段目なら左右に動けるので、相手の弱い筋へすぐ回れます。',
      8: '▲３六歩は、桂や銀を使う準備ですが、後手の３筋の歩がぶつかる目標にもなります。',
      9: '△３四歩で、次に３五へぶつける準備をします。',
      11: '△３五歩で３六の歩にぶつけ、３四を空けました。先手が取らなければ、こちらから３六の歩を取り込めます。',
    },
    notesEn: {
      1: '△4四歩 starts the Tateishi plan of advancing on the fourth file. Sente’s bishop can already attack this pawn.',
      3: '△4二飛 protects the pawn on 4d and is ready to push it forward.',
      5: '△4五歩 clears 4d and also makes it harder for Sente’s silver or knight to use 4f and 4e.',
      6: '▲6六歩 closes the diagonal and avoids a bishop trade.',
      7: '△4四飛 floats the rook. On the fourth rank it can move left or right toward a weak file.',
      8: '▲3六歩 prepares the knight or silver but also gives Gote’s third-file pawn something to attack.',
      9: '△3四歩 prepares a pawn contact on 3e.',
      11: '△3五歩 contacts the pawn on 3f and clears 3d. If Sente does not capture, Gote can take on 3f.',
    },
    branches: [
      {
        kind: 'main',
        moves: '3f3e 5a6b 7i7h 6b7b 4i5h 9c9d 9g9f 3a3b 7h6g 3b4c 5i6h 7b8b 5g5f 6a7b',
        asks: {
          1: '先手の歩が３四をにらみ、飛車はすぐ横へ回れません。攻めを急がず、玉を囲い始める手はどれですか？',
          9: '浮いた飛車を後ろから支え、３四にも利かせる手はどれですか？',
          13: '飛車はこのまま使えます。玉の隣を固めておく手はどれですか？',
        },
        asksEn: {
          1: 'Sente’s pawn guards 3d, so the rook cannot slide there yet. Which move stays patient and starts castling?',
          9: 'Which move supports the floating rook from behind and also covers 3d?',
          13: 'The rook can stay where it is. Which move strengthens the square beside your king?',
        },
        notes: {
          0: '▲同歩と取られ、３五の歩が３四に利きます。今△３四飛と回ると歩で取られます。',
          1: '△６二玉。飛車が自陣を離れているので、攻め合う前に玉を中央から動かします。',
          3: '△７二玉でもう一歩、戦いになる３筋と４筋から遠ざかります。',
          7: '△３二銀。飛車の代わりに自陣の右側を守り、中央へ出る準備をします。',
          8: '▲６七銀で６六の歩を支え、中央の守りも厚くします。',
          9: '△４三銀で４四の飛車を守り、３四にも利かせました。３筋で歩がぶつかったときに、銀も取り合いに参加できます。',
          11: '△８二玉で玉を深く囲います。３五の歩が残る間は、飛車を４四に置いたまま待つのが安全です。',
          12: '▲５六歩は、▲５五歩と突いて浮いた飛車に働きかける手も見ています。',
          13: '△７二金で玉の横を守ります。飛車と銀で前線を保ったまま、囲いを進められました。',
        },
        notesEn: {
          0: '▲同歩 leaves a pawn on 3e that covers 3d. Playing △3四飛 now would lose the rook to that pawn.',
          1: '△6二玉. With the rook away from home, the king leaves the center before the fighting starts.',
          3: '△7二玉 moves another step away from the third and fourth files.',
          7: '△3二銀 guards the side the rook left and prepares to come to the center.',
          8: '▲6七銀 supports the pawn on 6f and strengthens the center.',
          9: '△4三銀 protects the rook on 4d and covers 3d, so the silver can join any exchange on the third file.',
          11: '△8二玉 takes the king deeper. As long as the pawn stays on 3e, it is safer for the rook to wait on 4d.',
          12: '▲5六歩 also has ▲5五歩 in mind to challenge the area beside the floating rook.',
          13: '△7二金 guards the king’s side. Gote has castled while the rook and silver hold the front.',
        },
        comment:
          '先手の歩が３五にある限り、４四の飛車を３四へ寄せると歩に取られます。後手は無理に決まった形へ進めず、４筋の浮き飛車と玉・銀の配置を生かしながら、次に歩がぶつかる機会を待ちます。',
        commentEn:
          'With Sente’s pawn on 3e, shifting the rook from 4d to 3d allows a pawn capture. Gote keeps the floating rook on the fourth file and develops the king and silver while watching for the next contact.',
      },
      {
        kind: 'deviation',
        moves: '5i6h 3e3f 4i5h 4d3d',
        asks: {
          1: '先手は歩を取らずに玉を動かしました。ぶつかったままの３筋で、先に得をする手はどれですか？',
          3: '３六まで進んだ歩には、まだ支えがありません。浮いた飛車の横の動きを生かすにはどうしますか？',
        },
        asksEn: {
          1: 'Sente moved the king instead of capturing. Which move makes a gain first on the third file, where the pawns are still in contact?',
          3: 'Your pawn has reached 3f but has no support yet. How do you use the sideways mobility of your floating rook?',
        },
        notes: {
          0: '▲６八玉は囲いの一手ですが、３筋の歩がぶつかったままです。',
          1: '△３六歩と取り込みます。先に飛車を３四へ回すと、▲３五歩△同飛と飛車が前へ出され、先手の駒に追われやすくなります。',
          2: '▲５八金右。先手は囲いを続け、３筋を受けていません。',
          3: '△３四飛と回り、３六の歩を後ろから支えます。飛車が４四から離れたので、２二の角も６六の歩まで利くようになりました。',
        },
        notesEn: {
          0: '▲6八玉 is a castle move, but the pawns on the third file are still in contact.',
          1: '△3六歩 captures. If the rook swung to 3d first, ▲3五歩 △同飛 would draw it forward to where Sente’s pieces can chase it.',
          2: '▲5八金右 continues castling and leaves the third file undefended.',
          3: '△3四飛 supports the pawn on 3f from behind. With the rook off 4d, the bishop on 2b also reaches the pawn on 6f.',
        },
        punishNote: '▲６八玉と一手遅らせると、△３六歩と取り込まれます。続けて飛車が３四へ回り、先手は歩損のうえに３筋を押さえられます。',
        punishNoteEn: '▲6八玉 gives Gote time to capture on 3f. The rook then swings to 3d, and Sente is a pawn down with the third file under pressure.',
        comment:
          '後手は一歩得し、３六の歩と３四の飛車で３筋を押さえました。飛車は自陣に近い四段目にいるので、すぐには追われません。相手が受けを省いたときも、取る手と回る手の順番を確かめます。',
        commentEn:
          'Gote is a pawn up and holds the third file with the pawn on 3f and the rook on 3d. The rook stays on the fourth rank, where it is not easy to chase. Even when the opponent skips a defense, think about the order: capture first, then swing.',
      },
    ],
  },
}
