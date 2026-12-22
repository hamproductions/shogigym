export default {
  id: 'ibisha-vs-hayaishida--42gyoku',
  title: '早石田への４二玉：王手の線を外して中央を整える',
  titleEn: '△4二玉 against Haya-Ishida: Leave the Checking Diagonal and Develop',
  myStrategy: 'ibisha',
  opponentStrategy: 'sankenbisha',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '早い７五歩に対する４二玉と、通常の石田流に対する中央の配置を独立して構成。新ペタショック定跡（MIT）で序盤候補を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation:
    '後手は先手の７五歩に４二玉と動いてから、石田流の浮き飛車に備える。銀を６三から５四へ進めて６五を支え、それから歩６五で６六へ接触する。玉の移動と、中央の駒の利きを別々に確認する。',
  goalLabel: '王手の線と歩の接触を確認する',
  ideas: [
    {
      ja: '角道が開いたまま相手が攻めの歩を急いだら、角を打って王手する筋を狙っています。飛車の前の歩を伸ばす前に、玉を一つずらして王手の斜線から外します。',
      en: 'When they rush an attacking pawn with the bishop line still open, a bishop drop with check is part of their plan. Step your king off that diagonal before you push the pawn in front of your rook.',
    },
    {
      ja: '大駒を交換する前に、取り返した相手の歩がどこへ動くかを見ます。歩が前へ出ると後ろに穴ができます。そこへ打って二つの駒に当たるなら、交換を歓迎できます。',
      en: 'Before trading rooks, see where their recapturing pawn ends up. It leaves a hole behind it, and if a rook dropped there hits two pieces, you can welcome the trade.',
    },
    {
      ja: '飛車が狙われたら、逃げる前に、その飛車が何を守っていたかを見ます。逃げたあとに桂を取られ、もう一度飛車を追われるなら、その場で交換するほうがよい選択です。',
      en: 'When your rook is attacked, ask what it was guarding before you move it. If running means losing a knight and being chased again, trading on the spot is the better choice.',
    },
  ],
  goalSfen: 'ln4gnl/1r2gsk2/p1p1ppbpp/4s1p2/1pPp5/2RP4P/PPNSPPPP1/1B2G1SK1/L4G1NL b - 1',
  rootComment:
    '先手が三手目に７五歩と突く早石田に、後手が玉を先に４二へ動かして対抗する形です。玉が５一にいると角の王手で飛車先の受けが乱れることがあるので、先にその筋を避けます。その後は６筋と８筋から先手の浮き飛車に働きかけ、角交換になれば自分の角打ちを狙ってください。',
  rootCommentEn:
    'Sente aims for the quick Ishida with a push to 7e on move three, and Gote responds by moving the king to 4b first. A king on 5a can be hit by an awkward bishop check, so it steps off that line in advance. Then Gote presses the floating rook from the sixth and eighth files, and looks for bishop drops if the bishops are traded.',
  line: {
    moves: '7g7f 3c3d 7f7e 5a4b',
    notes: {
      2: '▲７五歩は、飛車を７筋に振って浮き飛車に構える早石田の意思表示です。',
      3: '△４二玉で、９五から５一へ通る斜線を外しました。これで飛車先を伸ばしたあとに角で王手される心配が減ります。',
    },
    notesEn: {
      2: '▲7五歩 announces the quick Ishida: the rook will go to the seventh file and rise to its fourth rank.',
      3: '△4二玉 leaves the diagonal from 9e to 5a, so a bishop check there no longer troubles Gote after the rook’s pawn advances.',
    },
    asks: {
      3: '角道が開いたまま、先手は攻撃的に構えようとしています。飛車先を急がず、角の王手を受けにくい場所へ玉を移してください。',
    },
    asksEn: {
      3: 'The bishops’ diagonal is open and Sente is setting up aggressively. Before pushing your rook’s pawn, move the king off the line of a bishop check.',
    },
    branches: [
      {
        kind: 'main',
        moves: '6g6f 8c8d 2h7h 8d8e 7h7f 7a6b 5i4h 6c6d 4h3h 6b6c 6i5h 4b3b 3h2h 3a4b 3i3h 4a3a 8i7g 2b3c 7i6h 6a5b 6h6g',
        notes: {
          0: '▲６六歩と先手が角道を止めました。激しい角交換の戦いは避けられ、駒組みになります。',
          3: '△８五歩で飛車先を伸ばし、先手の飛車が７筋に行ったあとの８筋を狙います。',
          4: '▲７六飛が浮き飛車です。横に動いて８六も守っています。',
          5: '△６二銀で７筋の攻めに備え始めます。',
          7: '△６四歩で銀が６三へ上がる場所を作ります。',
          9: '△６三銀で７四に利かせます。▲７四歩と来ても銀で取り返せるので、先手は楽に攻められません。',
          11: '△３二玉で飛車のいる側からさらに離れます。',
          13: '△４二銀で玉の横を固めます。',
          15: '△３一金で玉の下を守り、飛車を打ち込まれたときに備えます。',
          16: '▲７七桂は８五の歩に当て、６五へも跳べる石田流の形です。',
          17: '△３三角で６六の歩に利かせます。２二も空くので、玉がさらに深く入ることもできます。',
          19: '△５二金で中央と６三の銀を支えます。',
        },
        notesEn: {
          0: '▲6六歩 closes the diagonal. The game avoids a sharp bishop trade and turns to development.',
          3: '△8五歩 advances on the eighth file, which Sente’s rook has left.',
          4: '▲7六飛 is the floating rook. It also covers 8f sideways.',
          5: '△6二銀 begins preparing for play on the seventh file.',
          7: '△6四歩 makes room for the silver on 6c.',
          9: '△6三銀 covers 7d. The silver can answer a pawn push there, so Sente cannot attack there freely.',
          11: '△3二玉 moves farther from the rook’s side.',
          13: '△4二銀 firms up the king’s side.',
          15: '△3一金 guards below the king against a later rook drop.',
          16: '▲7七桂 attacks the pawn on 8e and can also jump to 6e, a typical Ishida shape.',
          17: '△3三角 bears on the pawn on 6f. It also frees 2b as a deeper square for the king.',
          19: '△5二金 supports the center and the silver on 6c.',
        },
        asks: {
          9: '先手の浮き飛車は、７筋の歩を突いて攻める構えです。歩がぶつかる場所へ、銀の利きを足してください。',
        },
        asksEn: {
          9: 'Sente’s floating rook is ready to back a seventh-file pawn push. Add your silver’s control to the point where the pawns would meet.',
        },
        comment: '次は６筋の歩をぶつけたいところですが、今の６三の銀は６五に利いていません。角の利きだけで歩を突くのと、銀を足してから突くのとを比べます。',
        commentEn:
          'Gote would like to push the sixth-file pawn next, but the silver on 6c does not reach 6e yet. Compare pushing with only the bishop behind it and pushing after adding the silver.',
        branches: [
          {
            kind: 'main',
            moves: '6c5d 1g1f 6d6e',
            asks: {
              0: '６筋から仕掛けたいのに、６五で歩を取られると取り返す駒がありません。先に、その升へ利きを足す手はどれですか？',
              2: '銀の応援が届き、角も６六をにらんでいます。先手の歩に、動くか取るかを迫る手はどれですか？',
            },
            asksEn: {
              0: 'You want to open play on the sixth file, but nothing can recapture on 6e yet. Which move first adds a piece that covers that square?',
              2: 'The silver now helps and your bishop eyes 6f. Which move forces Sente’s pawn to make a decision?',
            },
            notes: {
              0: '△５四銀で６五に利かせます。仕掛ける前に、取り返す駒を用意する手です。',
              1: '▲１六歩。先手は玉の逃げ道を作りました。',
              2: '△６五歩とぶつけます。▲同桂なら△同銀と桂を取れ、▲同歩なら３三の角の利きが７七の桂まで届きます。',
            },
            notesEn: {
              0: '△5四銀 covers 6e. Prepare the piece that will recapture before starting the fight.',
              1: '▲1六歩 gives Sente’s king some air.',
              2: '△6五歩 makes contact. If ▲同桂, △同銀 wins the knight; if ▲同歩, Gote’s bishop reaches the knight on 7g.',
            },
            comment:
              '先手の６六歩、６七銀、７六飛に対し、後手は６五歩、５四銀、３三角です。△４二玉の一手で序盤が終わるわけではありません。歩がぶつかる升に銀と角の利きを重ねたことが、この仕掛けの土台です。',
            commentEn:
              'Sente has a pawn on 6f, a silver on 6g and a rook on 7f; Gote has a pawn on 6e, a silver on 5d and a bishop on 3c. △4二玉 only starts the plan. The silver and bishop working on the same contact point are what make this push possible.',
            branches: [
              {
                kind: 'alt',
                moves: '4g4f 8e8f 7f8f',
                notes: {
                  0: '▲４六歩は６筋の接触に応じず、駒組みを続けた手です。',
                  1: '△８六歩と突きます。▲同飛なら飛車どうしがぶつかり、玉の固い後手から交換を狙えます。',
                  2: '▲同飛で飛車どうしが向かい合いました。７六にいた飛車が離れ、７五の歩の支えも減っています。▲同歩と取るほうが、先手は交換を避けられました。',
                },
                notesEn: {
                  0: '▲4六歩 continues developing and leaves the contact on the sixth file alone.',
                  1: '△8六歩 strikes. If ▲同飛 the rooks meet, and with the king tucked away Gote can go for the trade.',
                  2: '▲同飛 puts the rooks face to face. The rook has left 7f, so the pawn on 7e has less support. Taking with the pawn would have avoided the trade.',
                },
                asks: {
                  1: '先手は６筋の接触に応じませんでした。浮いている飛車を８筋に呼び込み、飛車交換を迫ってください。',
                },
                asksEn: {
                  1: 'Sente did not answer the contact on the sixth file. Draw the floating rook onto the eighth file and force a rook trade.',
                },
                comment:
                  '飛車８二と先手飛車８六が同じ筋です。飛車を９二へ逃がすだけでは、桂８一が先手飛車の前に残ります。ここは飛車を交換する応手と、その桂を失う退避を分けます。',
                commentEn:
                  'The rooks on 8b and 8f share a file. Simply retreating to 9b leaves knight 8a exposed to Sente’s rook. Compare exchanging rooks with that retreat.',
                branches: [
                  {
                    kind: 'alt',
                    moves: '8b8f 8g8f R*8g 8h7i 8g7g+ 7i6h 7g7e',
                    notes: {
                      0: '△同飛。飛車を逃がすと、８一の桂が取られます。こちらは囲いができているので、大駒を持ち合う戦いを受けて立てます。',
                      1: '▲同歩。先手は飛車を取り返しましたが、歩が前に出たので８七に穴が空きました。',
                      2: '△８七飛打。空いた穴から、角と桂を同時に狙います。角には守りがなく、桂を守っているのはその角だけです。角が逃げれば桂が取れます。',
                      3: '▲７九角。先手は角を助けました。その代わり、桂を守る駒がいなくなりました。',
                      4: '△７七飛成。残った桂を取り、竜も作ります。両取りをかけたら、相手が助けなかったほうを取ります。',
                      5: '▲６八角。先手は角を当てて、竜を追い払いにきました。',
                      6: '△７五竜。逃げるだけでなく、支えのない歩も取ります。竜が中央に戻ると、攻めにも自陣の守りにも使えます。',
                    },
                    notesEn: {
                      0: '△同飛. If the rook runs, the knight on 8a falls. Gote’s castle is ready, so Gote can welcome a fight with rooks in hand.',
                      1: '▲同歩. Sente regains the rook, but the pawn has stepped forward and left a hole on 8g.',
                      2: '△8七飛打. From the hole, the rook attacks the bishop and the knight together. Nothing guards the bishop, and the bishop is the knight’s only guard, so if it runs the knight falls.',
                      3: '▲7九角. Sente saves the bishop, and the knight loses its only protector.',
                      4: '△7七飛成. Take the knight and make a dragon. After a double attack, collect the piece the opponent did not save.',
                      5: '▲6八角. Sente uses the bishop to chase the dragon away.',
                      6: '△7五竜. Do not just run: take the unsupported pawn on the way. In the center, the dragon serves both attack and defense.',
                    },
                    asks: {
                      2: '先手の歩が一つ進み、その後ろに穴ができました。手に入れた飛車で、二つの駒を同時に困らせる打ち場所はどこですか？',
                      4: '角は逃げましたが、その角が守っていた駒が残っています。次に何をしますか？',
                    },
                    asksEn: {
                      2: 'Sente’s pawn has moved up and left a hole behind it. Where do you drop your rook so that it troubles two pieces at once?',
                      4: 'The bishop has escaped, but it was protecting another piece. What do you do now?',
                    },
                    comment:
                      '大駒を交換するときは、交換した直後に自分が何を打つかまで考えておきます。相手の歩が動くと後ろに穴ができるので、後手が先に両取りを打てました。先手も飛車を持っているので、今度は自陣の穴を探される番です。打たれて困る場所を先に確かめてください。',
                    commentEn:
                      'Before trading major pieces, each side should know what it will drop right after the trade. Sente’s pawn had to move, which opened a hole, so Gote got the first double attack. Sente also holds a rook, so now it is Gote’s camp that will be searched for holes. Find the squares where a drop would hurt Gote.',
                  },
                  {
                    kind: 'deviation',
                    moves: '8b9b 8f8a+',
                    punishNote: '△９二飛と逃げると８一の桂を守る駒がなくなり、▲８一飛成と取られます。',
                    punishNoteEn: 'After △9二飛 nothing protects the knight on 8a, and ▲8一飛成 takes it.',
                    notes: {
                      0: '△９二飛。飛車は助かりますが、飛車が守っていた８一の桂が置き去りになります。',
                    },
                    notesEn: {
                      0: '△9二飛. The rook is safe, but the knight on 8a, which it was protecting, is left behind.',
                    },
                    comment:
                      '桂を取られたうえに、竜が９二の飛車にも当たっています。後手はもう一度逃げることになり、攻められる番が続きます。大駒を動かす前に、その駒が何を守っていたかを確かめてください。',
                    commentEn:
                      'The knight is gone and the dragon also attacks the rook on 9b, so Gote must run again while Sente keeps attacking. Before moving a major piece, check what it was protecting.',
                  },
                ],
              },
            ],
          },
          {
            kind: 'deviation',
            moves: '6d6e 6f6e',
            punishNote: '△６五歩をすぐに突くと、▲同歩と取られたときに取り返す駒がありません。歩を一枚損しただけになります。',
            punishNoteEn: 'If △6五歩 is played at once, nothing can recapture after ▲同歩. Gote has simply lost a pawn.',
            notes: {
              0: '△６五歩。角道を通す狙いですが、６三の銀は６五に届いていません。',
              1: '▲同歩。角は７七の桂に当たりますが、桂は飛車と角に守られているので、得にはなりません。',
            },
            notesEn: {
              0: '△6五歩 wants to open the bishop’s line, but the silver on 6c does not reach 6e.',
              1: '▲同歩. The bishop now hits the knight on 7g, but the rook and bishop protect it, so Gote gains nothing.',
            },
            comment: '歩をぶつける前に、その升で取り返せる駒を数えます。足りないときは、先に一枚足してから突きます。',
            commentEn: 'Before making pawn contact, count the pieces that can recapture there. If there are not enough, add one first and then push.',
          },
        ],
      },
      {
        kind: 'alt',
        moves: '2h7h 2b8h+ 7i8h B*4e',
        notes: {
          0: '▲７八飛は角道を開けたまま飛車を振る手です。後手から角を交換できます。',
          1: '△８八角成と交換し、角を持ち駒にします。玉が４二にいるので、先手から９五角と打たれても王手になりません。',
          2: '▲同銀と取り返しました。飛車が２筋を離れたため、２七の歩が守られていません。',
          3: '△４五角は６七と２七を同時に狙います。一方を受けられても、もう一方へ成り込めます。',
        },
        notesEn: {
          0: '▲7八飛 moves the rook with the diagonal still open, so Gote can trade bishops.',
          1: '△8八角成 trades to get a bishop in hand. With Gote’s king on 4b, a bishop drop on 9e would not be check.',
          2: '▲同銀 recaptures. The rook has left the second file, so the pawn on 2g is unprotected.',
          3: '△4五角 targets both 6g and 2g. If Sente covers one, the bishop can promote on the other.',
        },
        asks: {
          1: '角道が開いたままです。先手の飛車が動いた今、打ち込みに使える駒を手に入れてください。',
          3: '先手陣には、守りのない歩が左右に一枚ずつあります。両方へ同時に成り込みを狙える場所に打ってください。',
        },
        asksEn: {
          1: 'The diagonal is still open. Now that Sente’s rook has moved, obtain a piece you can drop.',
          3: 'Sente’s camp has one unprotected pawn on each side. Drop your bishop where it threatens to promote on both.',
        },
        comment:
          '角を交換したあとにも、持ち角の使い場所を調べます。４五の角が二つの歩を狙っていても、先手に受けがないとまでは判断していません。玉を移した目的と、角打ちへの応手を分けて読んでください。',
        commentEn:
          'After the exchange, inspect possible bishop drops. The bishop on 4e attacks two pawns, but this lesson does not claim that Sente has no defense. Separate the purpose of moving the king from the replies to the bishop drop.',
      },
    ],
  },
}
