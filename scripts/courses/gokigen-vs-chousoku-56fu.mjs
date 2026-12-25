export default {
  id: 'gokigen-vs-chousoku--56fu',
  title: 'ゴキゲン中飛車対超速３七銀：中央の歩を交換して受ける',
  titleEn: 'Gokigen Central Rook vs Super-fast Silver: Trade the Center Pawn in Time',
  myStrategy: 'nakabisha',
  opponentStrategy: 'ibisha',
  mySide: 'gote',
  userSide: 'gote',
  source: '手順は定跡の基本形をもとに、やねうら王の新ペタショック定跡(MIT)の候補手とエンジン検証で構成。解説はこのアプリのために書き下ろし。',
  goalFormation: '△5六歩から飛車で歩を取り、角交換を経て7六の歩まで取った形。歩を2枚得て、飛車を7筋に回して先手の右辺の攻めに備える。',
  goalLabel: '銀が届く前に中央の歩を交換し、飛車を横に使う',
  ideas: [
    {
      ja: '相手の銀が一手ずつ、あなたの伸ばした中央の歩へ近づいてきたら、次は角と二枚でその歩を取るつもりです。銀が届く前に歩をぶつけて交換すれば、標的が消え、飛車も前へ出られます。',
      en: 'When a silver walks step by step toward your advanced central pawn, they mean to win it with silver and bishop together. Trade the pawn before the silver arrives: the target disappears and your rook gets out.',
    },
    {
      ja: '飛車が中央へ出たら、縦の筋だけでなく横の段も端まで見ます。玉や角が動いたあとの相手陣には、守る駒のいない歩が残っていることがあるからです。',
      en: 'When your rook reaches the middle of the board, look along the rank as well as up the file. After their king and bishop have moved, a pawn over there may have nothing guarding it.',
    },
    {
      ja: '角どうしの道を自分から開くなら、その前に角の後ろへ銀を置きます。交換されても銀で取り返せば、桂は動かずに済み、相手の飛車の前も守れます。',
      en: 'Before you open the line between the bishops, put a silver behind yours. If they trade, the silver recaptures, your knight stays home and the file in front of their rook stays guarded.',
    },
  ],
  goalSfen: 'lnsg1g1nl/2k6/pppp1pspp/2r3p2/7P1/P4SP2/1PNP1P2P/2K4R1/L1SG1G1NL b BPb2p 1',
  rootComment:
    '後手のゴキゲン中飛車に対し、先手が右銀を急いで繰り出す超速を選んだ形です。銀が４六まで来ると５五の歩が狙われるので、その前に△５六歩と突いて歩を交換し、飛車を中央から横へ働かせます。角交換にもなりやすいため、３三で取り返せる駒と、先手の守りのない歩を見ておいてください。',
  rootCommentEn:
    'Sente meets Gote’s Gokigen Central Rook with the rapid silver plan. Once the silver reaches 4f, Gote’s pawn on 5e becomes a target, so Gote strikes first with △5六歩 and uses the rook sideways after the pawn trade. Bishops are often exchanged along the way, so keep track of what can recapture on 3c and which of Sente’s pawns are unprotected.',
  line: {
    moves: '7g7f 3c3d 2g2f 5c5d 2f2e 8b5b 5i6h 5d5e',
    notes: {
      1: '△３四歩。角道を開けます。ゴキゲン中飛車は、この道を閉じずに戦う作戦です。',
      3: '△５四歩。飛車が中央に来たときに押し出す歩を、先に進めておきます。',
      5: '△５二飛。５四の歩を支え、中央から攻める準備です。角道は開いたままです。',
      7: '△５五歩。角どうしの斜めの線を止め、先手からの角交換を防ぎます。中央の広さも得ました。',
    },
    notesEn: {
      1: '△3四歩 opens the bishop diagonal. Gokigen Central Rook fights without closing it.',
      3: '△5四歩 advances the pawn that the rook will push from behind once it reaches the center.',
      5: '△5二飛 supports the pawn on 5d and prepares central play, with the diagonal still open.',
      7: '△5五歩 blocks the line between the bishops, so Sente cannot trade them. It also gains central space.',
    },
    asks: {
      5: '角道を開けたまま、中央の歩を攻めに使います。後ろから力を加える手はどれですか？',
      7: '角交換をせずに、中央を広く使いたい場面です。両方をかなえる手はどれですか？',
    },
    asksEn: {
      5: 'You keep the diagonal open and want to attack with the central pawn. Which move puts power behind it?',
      7: 'You prefer to keep bishops on the board and gain space in the center. Which move does both?',
    },
    branches: [
      {
        moves: '3i4h 2b3c 3g3f 3a4b 6h7h 5a6b 4h3g 6b7b 9g9f 5e5f',
        notes: {
          0: '▲４八銀。３七から４六へ進み、５五の歩を攻める準備です。',
          1: '△３三角。２四に利かせ、飛車先の歩交換を防ぎます。',
          2: '▲３六歩。銀が通る３七を空けました。',
          3: '△４二銀。３三の角を支えます。角交換になれば、この銀で取り返せます。',
          4: '▲７八玉。中央から玉を離しました。８八の角も玉が守っています。',
          5: '△６二玉。飛車が動ける中央から玉を外し、８筋の方へ囲い始めます。',
          6: '▲３七銀。次に４六へ出れば、銀と角の二枚で５五の歩を狙えます。',
          7: '△７二玉。これから開く５筋から、玉をさらに遠ざけます。',
          8: '▲９六歩。玉の逃げ場所を広げた手です。銀の進出は一手遅れました。',
          9: '△５六歩。銀が４六に着く前に歩をぶつけます。先手が取れば飛車が中央へ飛び出せます。角どうしの道も開くので、３三の守りがあることが前提です。',
        },
        notesEn: {
          0: '▲4八銀 begins the route through 3g to 4f against the pawn on 5e.',
          1: '△3三角 covers 2d and prevents the rook-pawn exchange.',
          2: '▲3六歩 clears 3g for the silver.',
          3: '△4二銀 supports the bishop on 3c, so the silver can recapture if bishops are traded.',
          4: '▲7八玉 moves the king out of the center, where it also protects the bishop on 8h.',
          5: '△6二玉 takes the king off the central file and starts castling toward the eighth file.',
          6: '▲3七銀 is one step from 4f, where the silver and bishop would both attack the pawn on 5e.',
          7: '△7二玉 steps farther from the fifth file, which is about to open.',
          8: '▲9六歩 gives the king more room, but delays the silver by a move.',
          9: '△5六歩 strikes before the silver reaches 4f. If Sente captures, the rook leaps forward. It also opens the line between the bishops, which works because 3c is protected.',
        },
        asks: {
          1: '先手は２筋の歩をあと一つ進めて、交換を狙っています。その場所に利きを作る手はどれですか？',
          9: '先手の銀が４六へ出ると、中央に作った足場が狙われます。その前に戦いを始めて、飛車の道を開くにはどうしますか？',
        },
        asksEn: {
          1: 'Sente wants to push the second-file pawn once more and trade it. Which move covers that square?',
          9: 'When Sente’s silver reaches 4f, your foothold in the center becomes a target. How do you start the fight first and open your rook’s path?',
        },
        branches: [
          {
            moves: '5g5f 5b5f',
            notes: {
              0: '▲同歩。中央に食い込んだ歩を取りますが、取った歩には守りがありません。',
              1: '△同飛。取り返しながら、横の利きで７六と３六の歩を同時に狙います。守りがないのは７六の歩です。',
            },
            notesEn: {
              0: '▲同歩 removes the wedge in the center, but the capturing pawn is unprotected.',
              1: '△同飛 recaptures and attacks the pawns on 7f and 3f along the rank. The one on 7f is unprotected.',
            },
            asks: {
              1: '先手の歩には守りがありません。取り返した駒が横に何を狙うかも確かめて指してください。',
            },
            asksEn: {
              1: 'The capturing pawn is unprotected. Take it back, and check what your piece attacks sideways.',
            },
            branches: [
              {
                moves: '8h3c+ 4b3c 3g4f 5f7f 8i7g',
                notes: {
                  0: '▲３三角成。飛車が５二を離れたところで角を交換しました。',
                  1: '△同銀。桂を残したまま取り返し、２四にも利かせます。２筋の歩交換への備えが続きます。',
                  2: '▲４六銀。５五に利かせて、飛車の近くへ銀を出しました。',
                  3: '△７六飛。守りのない歩を取り、７七が空いているので７八の玉への王手にもなりました。',
                  4: '▲７七桂。王手を桂で受けます。この桂は玉が守っています。',
                },
                notesEn: {
                  0: '▲3三角成 exchanges bishops now that the rook has left 5b.',
                  1: '△同銀 recaptures while keeping the knight at home. The silver covers 2d, so the second file stays guarded.',
                  2: '▲4六銀 controls 5e and brings the silver close to the rook.',
                  3: '△7六飛 takes the unprotected pawn. With 7g empty, it also checks the king on 7h.',
                  4: '▲7七桂 blocks the check with a knight protected by the king.',
                },
                asks: {
                  1: '取り返せる駒は二つあります。桂を残し、２筋の守りも強くする取り方はどちらですか？',
                  3: '前へ出た駒の、横の利きをたどってください。守りのない駒を取りながら、先手玉に迫る手があります。',
                },
                asksEn: {
                  1: 'Two pieces can recapture. Which one keeps the knight at home and strengthens the second file?',
                  3: 'Follow your advanced piece along the rank. There is a move that takes something unprotected and also bothers the king.',
                },
                branches: [
                  {
                    moves: '7f7d',
                    notes: {
                      0: '△７四飛。７三の歩が守るマスまで引き、７七の桂をにらみ続けます。取った歩を生かすため、飛車を捕まらない場所へ戻しました。',
                    },
                    notesEn: {
                      0: '△7四飛 returns to a square protected by the pawn on 7c while still eyeing the knight on 7g. The rook gets to safety with its extra pawn.',
                    },
                    asks: {
                      0: '王手は桂で止まりました。守りのあるマスへ戻りながら、その桂への当たりを残すにはどうしますか？',
                    },
                    asksEn: {
                      0: 'A knight has blocked the check. How do you return to a protected square and keep pressure on that knight?',
                    },
                    comment:
                      '後手は角と歩二枚、先手は角と歩一枚を持ちます。中央の歩を狙われる前に交換し、飛車で横の歩も取れました。次は７七の桂への圧力と、２筋の守りの両方を考えます。',
                    commentEn:
                      'Gote holds a bishop and two pawns, Sente a bishop and one pawn. The central pawn was exchanged before it became a target, and the rook picked up another pawn on the side. Next, combine pressure on the knight on 7g with defense of the second file.',
                  },
                  {
                    kind: 'deviation',
                    punishNote:
                      '桂を取れそうに見えますが、７七の桂は７八の玉が守っています。△７七飛成と取っても▲同玉で、飛車と桂の交換になって大きな損です。取る前に、取り返す駒がいないか見ます。',
                    punishNoteEn:
                      'The knight looks free, but the king on 7h protects 7g. After △7七飛成 ▲同玉 Gote has given a rook for a knight. Before taking, look for a piece that can take back.',
                    moves: '7f7g+ 7h7g',
                    notes: {
                      1: '▲同玉と取り返されました。玉も隣の駒を守っています。',
                    },
                    notesEn: {
                      1: '▲同玉 takes back. A king protects the squares next to it too.',
                    },
                    comment: '飛車を失い、手に入ったのは桂だけです。当たっている駒は、守りの数を数えてから取ります。',
                    commentEn: 'The rook is gone for a knight. Count the defenders before capturing.',
                  },
                ],
              },
              {
                kind: 'alt',
                slip: true,
                moves: 'P*5g 5f5g+ 4i5h 5g5b',
                notes: {
                  0: '▲５七歩打と、歩で飛車の道を止めようとしました。でも５七を守る駒がいません。',
                  1: '△同飛成。歩を取りながら敵陣に入り、飛車が強い「龍」に成りました。',
                  2: '▲５八金右と追ってきました。',
                  3: '△５二龍と自陣へ帰ります。守りにも攻めにも使える龍が、中央の筋に残りました。',
                },
                notesEn: {
                  0: '▲5七歩打 tries to shut the rook out, but nothing protects 5g.',
                  1: '△同飛成 takes the pawn, enters the camp and promotes to a dragon.',
                  2: '▲5八金右 chases the dragon.',
                  3: '△5二龍 comes home. The dragon stays on the central file, useful for both defense and attack.',
                },
                asks: {
                  1: '目の前に打たれた歩を、守っている駒はありますか？確かめてから指してください。',
                  3: '強くなった駒が狙われました。欲張らず、玉の近くで働ける安全な場所へ戻るには？',
                },
                asksEn: {
                  1: 'Does anything protect the pawn that was dropped in front of you? Check, then move.',
                  3: 'Your promoted piece is being chased. How do you bring it back to a safe place where it still works?',
                },
                comment: '歩を得して、龍もできました。角道は開いたままなので、次は△８二玉と囲ってから中央をもう一度攻めます。',
                commentEn: 'Gote has gained a pawn and a dragon. The bishops still face each other, so castle with △8二玉 and then attack the center again.',
              },
            ],
          },
          {
            kind: 'alt',
            slip: true,
            moves: '3g4f 5f5g+ 4i5h 3c8h+ 7i8h 5g5h 6i5h',
            notes: {
              0: '▲４六銀と、ぶつかった歩を無視して銀を進めてきました。',
              1: '△５七歩成で「と金」を作ります。金と同じ動きをする駒が、玉のすぐ近くにできました。',
              2: '▲５八金右と、と金に当ててきました。',
              3: '△８八角成と先に王手で交換し、先手の形を乱します。',
              4: '▲同銀と取り返しました。',
              5: '△５八とで金を取ります。と金は元が歩なので、取られても損は歩一枚です。',
              6: '▲同金と取りました。',
            },
            notesEn: {
              0: '▲4六銀 ignores the pawn contact and keeps advancing the silver.',
              1: '△5七歩成 makes a tokin, a promoted pawn that moves like a gold, right next to the king.',
              2: '▲5八金右 attacks the tokin.',
              3: '△8八角成 trades with check first and disturbs Sente’s shape.',
              4: '▲同銀 recaptures.',
              5: '△5八と takes the gold. The tokin was only a pawn, so losing it costs one pawn.',
              6: '▲同金 recaptures.',
            },
            asks: {
              1: '先手は中央を無視して銀を進めました。ぶつけておいた駒で、もっと大きな得をするには？',
              5: '成った駒が当てられています。逃げる前に、交換して得になる相手がいないか見てください。',
            },
            asksEn: {
              1: 'Sente ignored the center and moved a silver. How do you gain more with the piece already in contact?',
              5: 'Your promoted piece is under attack. Before it runs, look for something worth trading it for.',
            },
            comment: '歩一枚で金を取りました。飛車の前も開いているので、次は△５六歩打と拠点を作り、持ち駒の金を打ち込みます。',
            commentEn: 'Gote won a gold for a pawn. The rook’s file is open, so △5六歩打 can build a foothold for dropping the gold.',
          },
          {
            kind: 'alt',
            moves: '8h3c+ 4b3c 5g5f 5b5f 3g4f 5f7f 8i7g 7f5f',
            notes: {
              0: '▲３三角成。歩を取る前に角交換を済ませて、後手の出方を見る順です。',
              1: '△同銀。２四に利く銀で取り返します。５六の歩は飛車が支えているので残せます。',
              2: '▲５六歩。ここで歩を取り、本線と同じ歩交換に戻りました。',
              3: '△同飛。取り返して、再び７六と３六の歩を横に狙います。',
              4: '▲４六銀。３六の歩への飛車の利きを止めながら、銀を中央へ出しました。',
              5: '△７六飛。守りのない歩を取りながら王手です。',
              6: '▲７七桂。王手を止めました。',
              7: '△５六飛。中央へ戻り、４六の銀と９六の歩に横から当てます。７筋へ引く本線とは違い、攻めの位置に残る選択です。',
            },
            notesEn: {
              0: '▲3三角成 trades bishops before taking the pawn, to see how Gote replies.',
              1: '△同銀 recaptures with a silver that covers 2d. The rook supports the pawn on 5f, so it can stay there.',
              2: '▲5六歩 now takes the pawn and returns to the same exchange as the main line.',
              3: '△同飛 recaptures and again attacks the pawns on 7f and 3f along the rank.',
              4: '▲4六銀 blocks the rook’s line to the pawn on 3f and brings the silver to the center.',
              5: '△7六飛 captures the unprotected pawn with check.',
              6: '▲7七桂 blocks the check.',
              7: '△5六飛 returns to the center and attacks the silver on 4f and pawn on 9f along the rank. Unlike the main-line retreat, the rook stays in an attacking position.',
            },
            asks: {
              1: '取り返せる駒は二枚あります。２筋の守りにも役立つほうを選んでください。',
            },
            asksEn: {
              1: 'Two of your pieces can take back. Choose the one that also helps guard the second file.',
            },
            comment:
              '角交換が先でも、５六の歩を飛車で取り返し、横の利きで７六の歩を取る狙いは変わりません。違いは最後の飛車の位置で、５六では先手の駒に近いぶん、追われたときの逃げ道も確かめます。',
            commentEn:
              'Even when the bishops go first, the idea is the same: recapture on 5f with the rook and use its sideways reach to take on 7f. The difference is the rook’s final square. On 5f it stands close to Sente’s pieces, so check its escape routes too.',
          },
        ],
      },
      {
        kind: 'alt',
        moves: '2e2d 2c2d 2h2d 5e5f 5g5f 2b8h+ 7i8h B*3e B*4f 3e2d',
        notes: {
          0: '▲２四歩と、角が３三へ上がる前に突いてきました。',
          1: '△同歩と取ります。',
          2: '▲同飛で飛車が前へ出ました。先手玉は６八にいて、まわりの守りがまだ薄い形です。',
          3: '△５六歩と突いて角道を開けます。飛車を追うより、玉に近い所で戦いを起こします。',
          4: '▲同歩と取ると、５七が空いて玉への斜めの道ができます。',
          5: '△８八角成と角を交換して、持ち駒にします。',
          6: '▲同銀と取り、銀が８八へ上がりました。',
          7: '△３五角打。６八の玉への王手と、２四の飛車への当たりを一手で作ります。「王手飛車」です。',
          8: '▲４六角打と、王手を防ぎながら角に当ててきました。',
          9: '△２四角で飛車を取ります。▲同角と取り返されても、飛車と角の交換なので後手の得です。',
        },
        notesEn: {
          0: '▲2四歩 strikes before the bishop has reached 3c.',
          1: '△同歩 takes.',
          2: '▲同飛 brings the rook out. Sente’s king on 6h has few guards yet.',
          3: '△5六歩 opens the bishop’s line. Instead of chasing the rook, Gote starts a fight close to the king.',
          4: '▲同歩 takes, but it empties 5g and opens a diagonal to the king.',
          5: '△8八角成 trades bishops to get one in hand.',
          6: '▲同銀 takes back with the silver.',
          7: '△3五角打 checks the king on 6h and attacks the rook on 2d at once, a fork of king and rook.',
          8: '▲4六角打 blocks the check and attacks the bishop.',
          9: '△2四角 takes the rook. Even after ▲同角, Gote has given a bishop for a rook, which is a gain.',
        },
        asks: {
          1: '歩がぶつかりました。反撃の前に、角のすぐ前を破られないように応じてください。',
          3: '先手の飛車が前へ出てきました。受けるより先に、先手玉のほうへ角の道を開く手はどれですか？',
          5: '道が開きました。二つの駒を同時に狙う「両取り」に使う駒を、先に手に入れるにはどうしますか？',
          7: '玉と飛車が、同じ斜めの線で結べます。二つに同時に当たる場所を探してください。',
        },
        asksEn: {
          1: 'The pawns have met. Before you strike back, make sure Sente cannot break in right in front of your bishop.',
          3: 'Sente’s rook has come out. Instead of defending, which move opens a line toward Sente’s king?',
          5: 'The line is open. How do you get a piece in hand for a double attack?',
          7: 'The king and the rook can be reached along diagonals from one square. Find the drop that hits both.',
        },
        comment: '飛車が手に入りました。▲同角は王手なので、△４二銀と受けてから、飛車を敵陣に打つ場所を探します。',
        commentEn: 'Gote now has a rook in hand. ▲同角 gives check, so answer with △4二銀 and then look for a place to drop the rook in Sente’s camp.',
      },
    ],
  },
}
