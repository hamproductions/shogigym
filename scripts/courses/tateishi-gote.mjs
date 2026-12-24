export default {
  id: 'tateishi--gote',
  title: '後手立石流：待ってから飛車を横へ回す',
  titleEn: 'Gote Tateishi Style: Wait, Then Slide the Rook Sideways',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'ibisha',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '後手四間飛車と立石流の基本形をもとに、やねうら王の新ペタショック定跡（MIT）の候補手とエンジン検証で手順を構成。相手の別の応手と失敗例もエンジンで確かめた。解説はこのアプリのために書き下ろし。',
  goalFormation:
    '後手は飛車を４四へ浮かせ、玉を８二に囲って待った。先手が５筋の歩を突いてきたので飛車を８四へ大きく回し、開いた斜めの道から角が５五の歩を取った。角は２八の飛車にも当たっている。',
  goalLabel: '待ってから飛車を横へ回し、角も働かせる',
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
      ja: '飛車を四段目に浮かせると、横一列にも利きます。相手がその段へ歩を進めてきたら、別の駒で受ける前に、飛車で横から取れないかを見てください。',
      en: 'A rook floating on your fourth rank covers the whole rank. When they push a pawn onto it, see whether the rook can take from the side before you defend with anything else.',
    },
    {
      ja: '大きな駒を前へ出す前に、相手の角の斜めの道が開いているかを確かめます。開いている間は飛車を引いたまま、先に玉を囲います。',
      en: 'Before you bring a strong piece forward, check whether their bishop’s diagonal is open. While it is open, keep the rook back and castle first.',
    },
  ],
  goalSfen: 'lns2g1nl/1kg6/1pppps1pp/pr7/4bpPP1/P1PP5/1P1S1P2P/1BK1GS1R1/LN1G3NL b Pp 1',
  rootComment:
    '「立石流」は、飛車を４四まで前へ出して、縦にも横にも使う作戦です。これを「飛車を浮かせる」と言います。まず４筋の歩を進めて飛車の居場所を作り、次に３筋の歩をぶつけます。３四が空けば、飛車が横へすべり込めます。ただし、先手の歩が３四をにらんでいる間は動けません。いつ回り、いつ待つかを見分けましょう。',
  rootCommentEn:
    'In the Tateishi style, Gote “floats” the rook: it comes forward to 4d and works both up the board and sideways. First the fourth-file pawn advances to make room, then the third-file pawn makes contact. Once 3d is free, the rook can slide over. But while a Sente pawn covers 3d, the rook has to stay. Learn when to swing and when to wait.',
  line: {
    moves: '7g7f 4c4d',
    notes: {
      0: '▲７六歩で角の道を開けました。この角は、斜めに４四まで見通しています。',
      1: '△４四歩。４筋の歩を伸ばし、その後ろに飛車を置く作戦です。先手の角がこの歩を狙いますが、取られても飛車で反撃できます。',
    },
    notesEn: {
      0: '▲7六歩 opens the bishop’s diagonal. The bishop can see all the way to 4d.',
      1: '△4四歩 starts the plan: advance the fourth-file pawn and put the rook behind it. Sente’s bishop aims at this pawn, but if it takes, Gote’s rook can hit back.',
    },
    branches: [
      {
        kind: 'main',
        moves: '2g2f 8b4b 2f2e 4d4e',
        notes: {
          1: '△４二飛。４四の歩を守りながら、この歩を後ろから押せる形にします。',
          2: '▲２五歩。次に▲２四歩とぶつけて、飛車を前へ出す狙いです。',
          3: '△４五歩。飛車の居場所になる４四を空けました。先手の銀や桂も前へ出にくくなります。',
        },
        notesEn: {
          1: '△4二飛 protects the pawn on 4d and stands ready to push it from behind.',
          2: '▲2五歩 plans ▲2四歩 next, to bring the rook forward.',
          3: '△4五歩 empties 4d, the rook’s future post. It also makes it harder for Sente’s silver and knight to come forward.',
        },
        asks: {
          1: '突いた歩が、先手の角に狙われています。それを守りながら、あとでその歩を後ろから押せる手はどれですか？',
          3: '強い駒を前へ出すには、場所を空ける必要があります。どの手で準備しますか？',
        },
        asksEn: {
          1: 'Sente’s bishop attacks the pawn you pushed. Which move protects it and can push it from behind later?',
          3: 'To bring a strong piece forward you need a free square. Which move prepares for that?',
        },
        branches: [
          {
            kind: 'main',
            moves: '6g6f 4b4d 3g3f 3c3d',
            asks: { 1: '先手の角の道が閉じました。強い駒を、縦だけでなく横にも使える位置へ動かしてください。' },
            asksEn: { 1: 'Sente’s diagonal has closed. Move your strong piece to a post where it works sideways as well as forward.' },
            notes: {
              0: '▲６六歩。自分から角の道を閉じ、ゆっくり組むつもりです。',
              1: '△４四飛。角の道が閉じたので、安心して飛車を浮かせます。ここなら左右にも動けます。',
              2: '▲３六歩。桂や銀を使う準備です。でも、後手の歩がぶつかる目標にもなります。',
              3: '△３四歩。次に３五へ突いて、先手の歩にぶつける準備です。',
            },
            notesEn: {
              0: '▲6六歩 closes Sente’s own diagonal. Sente wants to build slowly.',
              1: '△4四飛. With the diagonal closed, the rook can float safely. From here it can also move left and right.',
              2: '▲3六歩 prepares the knight or the silver, but it also gives Gote’s pawn a target.',
              3: '△3四歩 gets ready to step to 3e and make contact.',
            },
            branches: [
              {
                kind: 'main',
                moves: '3i4h 3d3e',
                asks: { 1: '先手の歩にぶつけながら、飛車が横へ動く先も空ける手はどれですか？' },
                asksEn: { 1: 'Which move makes contact with Sente’s pawn and also clears a square for the rook to slide to?' },
                notes: {
                  0: '▲４八銀。先手は中央の守りを固めています。',
                  1: '△３五歩。歩をぶつけながら、飛車が通る３四を空けました。取られなければ、次に３六の歩を取ります。',
                },
                notesEn: {
                  0: '▲4八銀 strengthens the center.',
                  1: '△3五歩 makes contact and clears 3d for the rook. If Sente does not take, Gote takes on 3f next.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '3f3e',
                    notes: { 0: '▲同歩と取られました。３五へ来た歩が、飛車の行き先の３四に利いています。' },
                    notesEn: { 0: '▲同歩 takes. The pawn that landed on 3e now covers 3d, the square the rook wanted.' },
                    branches: [
                      {
                        kind: 'main',
                        moves: '5a6b',
                        asks: { 0: '先手の歩が、飛車の行き先をにらんでいます。攻めを急がず、いちばん大事な駒を安全な側へ動かし始めてください。' },
                        asksEn: { 0: 'Sente’s pawn covers the square your rook wants. Do not rush: start moving your most important piece toward safety.' },
                        notes: { 0: '△６二玉。飛車が自陣を離れているので、攻め合う前に玉を中央から動かします。' },
                        notesEn: { 0: '△6二玉. With the rook away from home, the king leaves the center before the fighting starts.' },
                        branches: [
                          {
                            kind: 'main',
                            moves: '7i7h 6b7b 4i5h 9c9d 9g9f 3a3b 7h6g 3b4c 5i6h 7b8b 5g5f 6a7b',
                            asks: {
                              7: '浮いた飛車を後ろから支えたいところです。横へ動く先にも利く手はどれですか？',
                              11: '飛車はこのまま使えます。中央寄りに残っている守りの駒を、玉の隣へ寄せてください。',
                            },
                            asksEn: {
                              7: 'The floating rook needs support from behind. Which move also covers the square it wants to slide to?',
                              11: 'The rook can stay where it is. Bring the defender that is still nearer the center to the square beside your king.',
                            },
                            notes: {
                              1: '△７二玉。もう一歩、戦いになる３筋と４筋から遠ざかります。',
                              3: '△９四歩。端の歩を一つ突き、玉の逃げ道を先に作っておきます。',
                              5: '△３二銀。飛車が離れた側を銀で守り、前へ出る準備もします。',
                              6: '▲６七銀で６六の歩を支え、中央の守りも厚くします。',
                              7: '△４三銀。４四の飛車を守り、３四にも利かせました。守りの付いた飛車は、追われても慌てません。',
                              9: '△８二玉。戦いの場所からいちばん遠い所へ、玉を収めました。',
                              10: '▲５六歩。次に▲５五歩と突いて、浮いた飛車のそばを攻める手を見ています。',
                              11: '△７二金で玉の横を守ります。飛車と銀で前を支えたまま、囲いが進みました。',
                            },
                            notesEn: {
                              1: '△7二玉 moves another step away from the third and fourth files.',
                              3: '△9四歩 opens an escape square at the edge for the king.',
                              5: '△3二銀 guards the side the rook left and prepares to step forward.',
                              6: '▲6七銀 supports the pawn on 6f and strengthens the center.',
                              7: '△4三銀 protects the rook on 4d and covers 3d. A guarded rook does not have to panic when it is attacked.',
                              9: '△8二玉 tucks the king away as far from the fight as possible.',
                              10: '▲5六歩 has ▲5五歩 in mind, to stir things up next to the floating rook.',
                              11: '△7二金 guards the king’s side. Gote has castled while the rook and silver hold the front.',
                            },
                            comment: '３五の歩がある限り、飛車は４四で待ちます。形は整いました。先手が次にどの歩を動かすかを見て、飛車の行き先を決めます。',
                            commentEn:
                              'While the pawn stands on 3e, the rook waits on 4d. Gote’s setup is ready. Watch which pawn Sente moves next, and let that decide where the rook goes.',
                            branches: [
                              {
                                kind: 'main',
                                moves: '5f5e 4d8d 6h7h 2b5e',
                                asks: {
                                  1: '先手が中央の歩を突いてきました。浮かせておいた強い駒は、横にも動けます。先手陣で守りのいない歩を探してください。',
                                  3: '成り込みは受けられました。でもさっきの一手で、もう一枚の強い駒の道も開いています。',
                                },
                                asksEn: {
                                  1: 'Sente pushed a pawn in the center. Your floating piece can also move sideways. Look for a pawn in Sente’s camp that nobody guards.',
                                  3: 'Sente stopped you from promoting. But your last move also opened the way for your other strong piece.',
                                },
                                notes: {
                                  0: '▲５五歩。もう一つ進めて、飛車の横の道をふさぐつもりです。でも、この歩を守る駒はいません。',
                                  1: '△８四飛。飛車を反対側へ大きく回します。８七の歩には守りがなく、次に成り込めます。どいたあとは角の道も開きました。',
                                  2: '▲７八玉。玉で８七の歩を守り、飛車の成り込みを防ぎました。',
                                  3: '△５五角。守りのない歩を取りました。斜めの道の先には２八の飛車がいて、そちらにも当たっています。',
                                },
                                notesEn: {
                                  0: '▲5五歩 wants to go one step further and block the rook’s rank. But nothing supports this pawn.',
                                  1: '△8四飛 swings all the way across. Nobody guards the pawn on 8g, so the rook threatens to promote there. Leaving 4d also opens the bishop’s diagonal.',
                                  2: '▲7八玉 guards 8g with the king and stops the rook.',
                                  3: '△5五角 takes the unguarded pawn. At the end of the same diagonal stands the rook on 2h, so it is attacked too.',
                                },
                                comment:
                                  '一手で二つを狙ったので、片方は受けられても歩を取り返せました。▲１八飛と逃げられたら、角を４四へ引いて安全にし、飛車と角の二枚で攻めを続けます。',
                                commentEn:
                                  'One move made two threats, so Gote won the pawn back even after Sente stopped the first. If the rook runs with ▲1八飛, pull the bishop back to 4d and keep attacking with both strong pieces.',
                              },
                              {
                                kind: 'alt',
                                slip: true,
                                moves: '3e3d 4d3d P*3e 3d3e',
                                asks: {
                                  1: 'あなたを待たせていた歩が動きました。行きたかった場所を、今は何が守っていますか？',
                                  3: '歩を打たれて、強い駒が狙われました。その歩に守りがあるか確かめてください。',
                                },
                                asksEn: {
                                  1: 'The pawn that kept you waiting has moved. What guards the square you wanted now?',
                                  3: 'A dropped pawn attacks your strong piece. Check whether anything protects that pawn.',
                                },
                                notes: {
                                  0: '▲３四歩。飛車の行き先に、先手から歩を進めてきました。',
                                  1: '△同飛。待っていた時が来ました。３四をにらむ歩がいなくなったので、飛車が安心して回れます。',
                                  2: '▲３五歩。取った歩を打って、飛車を追い返そうとします。',
                                  3: '△同飛。この歩にも守りがいません。二枚目の歩も取りました。',
                                },
                                notesEn: {
                                  0: '▲3四歩 pushes a pawn onto the very square the rook wanted.',
                                  1: '△同飛. The moment has come. No pawn covers 3d any more, so the rook can swing over safely.',
                                  2: '▲3五歩 drops the captured pawn to chase the rook away.',
                                  3: '△同飛. Nothing protects this pawn either. Gote takes a second one.',
                                },
                                comment: '歩を二枚取り、飛車は目標の３筋に出ました。次は飛車を３四へ引いて安全にし、得した歩を使って攻めの形を作ります。',
                                commentEn:
                                  'Gote has taken two pawns, and the rook has reached the third file. Next, pull it back to 3d for safety and use the extra pawns to build an attack.',
                              },
                            ],
                          },
                          {
                            kind: 'alt',
                            slip: true,
                            moves: '2e2d',
                            notes: { 0: '▲２四歩。飛車を前へ出そうと、急いで歩をぶつけてきました。' },
                            notesEn: { 0: '▲2四歩 is in a hurry to bring the rook out.' },
                            branches: [
                              {
                                kind: 'main',
                                moves: '4d2d',
                                asks: { 0: '先手が２筋の歩を突いてきました。前へ浮かせておいた駒は、縦だけでなくどこまで利いていますか？' },
                                asksEn: { 0: 'Sente pushed the second-file pawn. How far does your floating piece reach, not only up the board?' },
                                notes: { 0: '△同飛。浮いた飛車は横一列に利いているので、この歩をそのまま取れます。２三の歩が後ろで支えています。' },
                                notesEn: {
                                  0: '△同飛. The floating rook covers its whole rank, so it takes the pawn directly. The pawn on 2c supports it from behind.',
                                },
                                branches: [
                                  {
                                    kind: 'main',
                                    moves: '2h2d 2c2d',
                                    asks: { 1: '強い駒が取られました。あわてずに、支えていた駒で取り返してください。' },
                                    asksEn: { 1: 'Your strong piece was taken. Stay calm and recapture with the piece that was supporting it.' },
                                    notes: {
                                      0: '▲同飛。先手は飛車どうしの交換を選びました。',
                                      1: '△同歩。渡した歩は取り返してあり、飛車も五分の交換です。先手の２筋には、もう何も残っていません。',
                                    },
                                    notesEn: {
                                      0: '▲同飛 chooses to trade rooks.',
                                      1: '△同歩. Gote has already won the lost pawn back, and the rooks are traded evenly. Nothing is left on Sente’s second file.',
                                    },
                                    comment:
                                      '先手の玉はまだ５九にいて、２筋の守りもなくなりました。後手の玉は先に動き始めています。次は△３二銀で自陣の隙を消し、それから空いた２筋へ飛車を打つ機会を待ちます。',
                                    commentEn:
                                      'Sente’s king is still on 5i, and nobody guards the second file any more. Gote’s king has already started moving. Next, close the gap at home with △3二銀, then look for a chance to drop the rook on the open second file.',
                                  },
                                  {
                                    kind: 'alt',
                                    moves: 'P*2e 2d7d 7i7h 7d7f',
                                    asks: {
                                      1: '歩を打たれて、強い駒が狙われました。同じ段で、守りのいない歩を狙える場所を探してください。',
                                      3: '先手は狙われた歩を守れていません。狙いをそのまま実行してください。',
                                    },
                                    asksEn: {
                                      1: 'A dropped pawn attacks your strong piece. Look along the same rank for a square that aims at an unguarded pawn.',
                                      3: 'Sente did not protect the pawn you were aiming at. Carry out your threat.',
                                    },
                                    notes: {
                                      0: '▲２五歩。取られた歩の代わりに歩を打って、飛車を追ってきました。',
                                      1: '△７四飛。横へ大きく逃げながら、７六の歩を狙います。この歩を守る駒はいません。',
                                      2: '▲７八銀。銀を上げましたが、二つ先の７六までは届きません。',
                                      3: '△７六飛。二枚目の歩を取りました。浮いた飛車は、横へ動くだけで次々に狙いを作れます。',
                                    },
                                    notesEn: {
                                      0: '▲2五歩 drops a pawn to chase the rook.',
                                      1: '△7四飛 swings all the way across and aims at the pawn on 7f. Nothing protects that pawn.',
                                      2: '▲7八銀 brings up the silver, but it does not reach 7f, two squares ahead.',
                                      3: '△7六飛 takes a second pawn. By sliding sideways, a floating rook keeps finding new targets.',
                                    },
                                    comment:
                                      '歩を二枚取りました。▲２六飛と守りに来られたら、飛車を７四へ引いて安全にします。次は玉を囲い、得した歩を使う機会を待ちます。',
                                    commentEn:
                                      'Gote has taken two pawns. If Sente defends with ▲2六飛, pull the rook back to 7d. Next, castle and wait for a chance to use the extra pawns.',
                                  },
                                ],
                              },
                            ],
                          },
                        ],
                      },
                      {
                        kind: 'deviation',
                        moves: '4d3d 3e3d',
                        punishNote: '△３四飛と回ると、３五の歩に▲同歩と取られます。歩一枚に飛車を渡してしまいます。',
                        punishNoteEn: 'Sliding over with △3四飛 lets the pawn on 3e take the rook with ▲同歩. That is a rook for nothing.',
                        notes: { 1: '▲同歩で飛車を取られました。ぶつけた歩を取られたので、３四はもう先手の歩の行き先になっています。' },
                        notesEn: { 1: '▲同歩 takes the rook. Since Sente captured on 3e, that pawn covers 3d.' },
                        comment: '同じ３四でも、歩を取られる前と後では安全かどうかが変わります。動く前に、行き先のすぐ前に相手の歩がないかを見ます。',
                        commentEn:
                          'The same square was safe before the capture and deadly after it. Before moving, see whether an enemy pawn stands right in front of the landing square.',
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    slip: true,
                    moves: '5i6h 3e3f 4i5h 4d3d',
                    asks: {
                      1: '先手は歩を取らずに玉を動かしました。歩がぶつかったままの筋で、先に得をする手はどれですか？',
                      3: '前へ進んだ歩には、まだ支えがありません。横へ動ける駒の出番です。',
                    },
                    asksEn: {
                      1: 'Sente moved the king instead of capturing. Which move makes a gain first where the pawns are still in contact?',
                      3: 'Your advanced pawn has no support yet. This is the moment for the piece that can move sideways.',
                    },
                    notes: {
                      0: '▲６八玉。玉を囲う手ですが、３筋では歩がぶつかったままです。',
                      1: '△３六歩。先に歩を取り込みます。飛車を先に回すと、▲３五歩と取られて前へ引き出されます。',
                      2: '▲５八金。先手は囲いを続け、３筋を受けていません。',
                      3: '△３四飛。３六の歩を後ろから支えます。飛車がどいたので、２二の角の道も通りました。',
                    },
                    notesEn: {
                      0: '▲6八玉 is a castle move, but the pawns on the third file are still in contact.',
                      1: '△3六歩 takes first. If the rook swung over first, ▲3五歩 would take the pawn and draw the rook forward.',
                      2: '▲5八金 continues castling and leaves the third file undefended.',
                      3: '△3四飛 supports the pawn on 3f from behind. With the rook off 4d, the bishop on 2b sees up its diagonal as well.',
                    },
                    comment:
                      '後手は一歩得し、３六の歩と３四の飛車で３筋を押さえました。取る手が先、回る手があとです。次は玉を囲ってから、３筋の歩をもう一つ進める時を待ちます。',
                    commentEn:
                      'Gote is a pawn up and holds the third file with the pawn on 3f and the rook on 3d. Capture first, swing second. Next, castle and wait for the moment to push that pawn again.',
                  },
                ],
              },
              {
                kind: 'alt',
                slip: true,
                moves: '3f3e 3d3e 3i4h 4d3d',
                asks: {
                  1: '先手から歩をぶつけてきました。取ったあと、あなたの強い駒はどこまで動けるようになりますか？',
                  3: '３筋の歩が前へ出て、道が空きました。その歩を後ろから支えてください。',
                },
                asksEn: {
                  1: 'Sente made contact first. After you take, how far can your strongest piece move?',
                  3: 'Your third-file pawn has advanced and the path is open. Support that pawn from behind.',
                },
                notes: {
                  0: '▲３五歩。後手が３五へ来る前に、先手からぶつけてきました。でも、この歩を守る駒はいません。',
                  1: '△同歩。歩を一枚得しました。先手には、すぐに取り返せる駒がありません。',
                  2: '▲４八銀。中央を守りました。',
                  3: '△３四飛。３筋に先手の歩がいないので、今度は安心して回れます。３五の歩も飛車が支えます。',
                },
                notesEn: {
                  0: '▲3五歩 makes contact before Gote can, but nothing supports this pawn.',
                  1: '△同歩 wins a pawn. Sente has no piece that can take back at once.',
                  2: '▲4八銀 guards the center.',
                  3: '△3四飛. Sente has no pawn left on the third file, so this time the rook can swing safely. It also supports the pawn on 3e.',
                },
                comment: '歩を一枚得し、飛車も目標の３四に回れました。次は玉を６二、７二と囲いながら、３筋の歩をさらに進める機会を待ちます。',
                commentEn:
                  'Gote is a pawn up and the rook has reached 3d. Next, castle with the king to 6b and 7b and look for the chance to push the third-file pawn again.',
              },
            ],
          },
          {
            kind: 'alt',
            moves: '3i4h',
            notes: { 0: '▲４八銀。先手は角の道を開けたままにしています。８八の角が、４四まで見通しています。' },
            notesEn: { 0: '▲4八銀 leaves the diagonal open. The bishop on 8h can see all the way to 4d.' },
            branches: [
              {
                kind: 'main',
                moves: '3c3d 8h2b+ 3a2b',
                asks: { 0: 'いつもの浮き飛車は、今は危険です。先手の角に対抗できるように、あなたの眠っている駒の道を開けてください。' },
                asksEn: { 0: 'Floating the rook as usual is dangerous right now. Wake up the piece that can stand up to Sente’s bishop.' },
                notes: {
                  0: '△３四歩。飛車を浮かせず、自分の角の道を開けて先手の角に対抗します。',
                  1: '▲２二角成。先手から角を交換してきました。',
                  2: '△同銀。角を取り返し、銀も一つ前へ出ました。',
                },
                notesEn: {
                  0: '△3四歩 does not float the rook. It opens Gote’s own diagonal to stand up to Sente’s bishop.',
                  1: '▲2二角成 trades the bishops.',
                  2: '△同銀 recaptures, and the silver has come one step forward.',
                },
                comment: '作戦を切り替えて、角を持ち合う戦いになりました。浮いた飛車は角を打たれて狙われやすいので、飛車は４二に置いたまま、先に玉を囲います。',
                commentEn:
                  'Gote has switched plans, and both sides hold a bishop. A floating rook is an easy target for a bishop drop, so leave the rook on 4b and castle first.',
              },
              {
                kind: 'deviation',
                moves: '4b4d 8h4d',
                punishNote: '△４四飛といつもの手を指すと、▲同角で飛車をただで取られます。角の道が開いていることを見落としました。',
                punishNoteEn: 'Playing the usual △4四飛 loses the rook to ▲同角. The bishop’s diagonal was open.',
                notes: { 1: '▲同角。８八から４四まで、間に駒が一枚もありませんでした。' },
                notesEn: { 1: '▲同角. There was nothing between 8h and 4d.' },
                comment: '本線では▲６六歩が角の道を閉じていました。同じ形に見えても、角の前の歩が違うだけで、飛車を浮かせてよいかが変わります。',
                commentEn: 'In the main line ▲6六歩 had closed the diagonal. The position looks alike, but one pawn decides whether the rook may float.',
              },
            ],
          },
        ],
      },
      {
        kind: 'alt',
        moves: '8h4d',
        notes: { 0: '▲同角。突いたばかりの歩を、角でただで取ってきました。' },
        notesEn: { 0: '▲同角 grabs the pawn Gote pushed a moment ago.' },
        branches: [
          {
            kind: 'main',
            moves: '8b4b',
            asks: { 0: '歩をただで取られました。歩がいなくなって開いた筋は、どの駒が使えますか？' },
            asksEn: { 0: 'You lost a pawn for nothing. But its file is open now. Which of your pieces can use it?' },
            notes: { 0: '△４二飛。角に当てながら、開いた４筋へ飛車を回します。角が逃げれば、４七の歩を取って成り込めます。' },
            notesEn: { 0: '△4二飛 attacks the bishop and takes over the open fourth file. If the bishop runs, the rook takes the pawn on 4g and promotes.' },
            branches: [
              {
                kind: 'main',
                slip: true,
                moves: '4d8h 4b4g+ 4i5h',
                asks: { 1: '角は逃げました。開いた筋を、どこまで進めますか？' },
                asksEn: { 1: 'The bishop ran away. How far can you go on the open file?' },
                notes: {
                  0: '▲８八角と、元の場所へ逃げました。',
                  1: '△４七飛成。歩を取り返し、龍（成った飛車）ができました。',
                  2: '▲５八金。金を上げて、龍を追い払いに来ました。',
                },
                notesEn: {
                  0: '▲8八角 goes back home.',
                  1: '△4七飛成 wins the pawn back and makes a dragon, a promoted rook.',
                  2: '▲5八金 steps up to chase the dragon away.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '4g4b',
                    asks: { 0: '敵陣に入った駒が、金に追われました。先手の角の道に入らない、安全な場所まで戻してください。' },
                    asksEn: { 0: 'A gold is chasing the piece you brought into Sente’s camp. Bring it back to safety, and stay off the bishop’s diagonal.' },
                    notes: { 0: '△４二龍。自陣まで戻れば安全です。龍は守りにも強い駒です。' },
                    notesEn: { 0: '△4二龍 comes all the way home, where it is safe. A dragon is a strong defender too.' },
                    comment: '取られた歩を取り返し、龍まで作れました。▲４八飛とぶつけられたら△３二龍とかわし、龍を残したまま玉を囲います。',
                    commentEn:
                      'Gote won the pawn back and made a dragon as well. If Sente offers a trade with ▲4八飛, sidestep with △3二龍, keep the dragon and castle.',
                  },
                  {
                    kind: 'deviation',
                    moves: '4g4d 8h4d',
                    punishNote: '△４四龍と引くと、▲同角でただで取られます。８八の角の道は、まだ４四まで通っています。',
                    punishNoteEn: 'Retreating to 4d with △4四龍 loses the dragon to ▲同角. The bishop on 8h still sees that square.',
                    notes: { 1: '▲同角。せっかくの龍を取られました。' },
                    notesEn: { 1: '▲同角 takes the dragon for nothing.' },
                    comment: '強い駒を引くときは、相手の角の斜めの道の上で止まらないようにします。引く前に、その道を先までたどってください。',
                    commentEn: 'When a strong piece retreats, it must not stop on the enemy bishop’s diagonal. Trace that line before choosing the square.',
                  },
                ],
              },
              {
                kind: 'alt',
                moves: '4d5c+ 3c3d 5c4b 3a4b',
                asks: {
                  1: '角に成り込まれ、あなたの強い駒も狙われています。先手の角がいなくなった斜めの道を、逆に使えませんか？',
                  3: '飛車を取られました。取れる駒は一枚ではありません。玉のそばの守りを崩さずに取り返してください。',
                },
                asksEn: {
                  1: 'The bishop promoted and attacks one of your strong pieces. Sente’s bishop has left its own diagonal. Can you use that line instead?',
                  3: 'Your rook was taken. More than one piece can recapture. Choose the one that keeps your king’s guards in place.',
                },
                notes: {
                  0: '▲５三角成。逃げながら歩を取り、馬（成った角）になりました。４二の飛車にも当たっています。',
                  1: '△３四歩。飛車を逃がさず、角の道を開けます。８八に角がいないので、９九の香まで一直線に届きます。',
                  2: '▲４二馬と飛車を取ってきました。',
                  3: '△同銀。金と玉の形を崩さずに取り返します。次に△９九角成と、香を取って馬を作れます。',
                },
                notesEn: {
                  0: '▲5三角成 escapes, takes a pawn and becomes a horse, a promoted bishop. It attacks the rook on 4b as well.',
                  1: '△3四歩 leaves the rook and opens the bishop’s diagonal instead. With no bishop on 8h, the line runs straight to the lance on 9i.',
                  2: '▲4二馬 takes the rook.',
                  3: '△同銀 recaptures without disturbing the golds or the king. Next, △9九角成 would take the lance and make a horse.',
                },
                comment: '歩を二枚取られて少し損ですが、角を二枚使って反撃できます。▲８八銀と受けられたら、△９五角の王手を狙います。',
                commentEn: 'Gote is two pawns down, but has two bishops to hit back with. If Sente defends with ▲8八銀, look for the check △9五角.',
              },
            ],
          },
        ],
      },
    ],
  },
}
