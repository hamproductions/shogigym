export default {
  id: 'yokofu-vs-45kaku',
  title: '横歩取り対△４五角：逃げながら攻め返す',
  titleEn: 'Side Pawn Capture vs a Bishop on 4e: Escape and Attack in One Move',
  myStrategy: 'yokofudori',
  opponentStrategy: 'yoko-45kaku',
  mySide: 'sente',
  userSide: 'sente',
  source: '横歩取りと△４五角の基本配置をもとに、やねうら王の新ペタショック定跡（MIT）の候補手とエンジン検証で手順を構成。解説はこのアプリのために書き下ろし。',
  goalFormation:
    '先手は３四の横歩を取り、２筋へ回った後手の飛車を歩２八・金３八・銀２八で受けた。角２五に当てられた飛車は８四へ逃げ、２三と２四に続けて打った歩で後手の飛車を取った。龍８一と、と金２三が後手玉を挟み、後手の馬２八も先手玉に迫る攻め合いの局面。',
  goalLabel: '飛車を追われても、逃げながら攻め返す',
  ideas: [
    {
      ja: '二枚を同時に狙われて両方は助からないなら、大きいほうの駒を、次に敵陣へ成り込める場所へ動かします。相手が一つ取る間に、あなたも駒を取りながら入れます。',
      en: 'When two pieces are attacked and you cannot save both, move the bigger one to where it can promote next. While they take one piece, you go in with a capture of your own.',
    },
    {
      ja: '同じ逃げ場所でも、いつも安全とは限りません。飛車を動かす前に、その筋に相手の飛車がいないか、相手が角を手に持っていないかの二つを確かめます。',
      en: 'The same escape square is not safe every time. Before your rook moves there, check two things: is their rook on that file, and do they have a bishop in hand?',
    },
    {
      ja: '飛車を自陣の近くまで引くと、横の守りが生き返ります。守りの金を引き離す攻めが来ても、飛車が横から取り返せます。',
      en: 'A rook pulled back near your own camp guards the whole rank from side to side. If they lure your gold away, the rook can still take back from the side.',
    },
    {
      ja: '自分の飛車や金を狙われたら、守る前に、相手の飛車へ歩をぶつけられないかを見ます。大きい駒どうしの取り合いなら、先に当てたほうが得をします。',
      en: 'When your rook or gold is attacked, see whether a pawn can hit their rook before you defend. In a trade of big pieces, the side that strikes first comes out ahead.',
    },
  ],
  goalSfen: 'l+Rsgkgsnl/9/p1pppp1+Pp/9/9/2P6/P2PP1P1P/1SG4+b1/LN2K2NL w RBNPgs4p 1',
  rootComment:
    '横歩取りは、前へ出た飛車で後手の「横の歩」を取り、歩の得から戦いを始める作戦です。その代わり、飛車は角に狙われやすい場所に立ちます。後手は角を交換し、その角や自分の飛車で、先手の飛車を追ってきます。狙われるたびに、逃げながら攻められる場所を探すのがこのレッスンの練習です。',
  rootCommentEn:
    'Sente’s rook comes forward and takes a pawn standing to its side, so the fight starts with Sente a pawn ahead. The price is that the rook now stands where bishops can chase it. Gote trades bishops and attacks that rook with a bishop or with the other rook. Each time, look for an escape that also attacks.',
  line: {
    moves: '7g7f 3c3d 2g2f 8c8d 2f2e 8d8e 6i7h 8e8f 8g8f 8b8f 2e2d 2c2d 2h2d 8f8b 2d3d 2b8h+',
    notes: {
      0: '▲７六歩で角の前を開けます。横歩取りでは、角と飛車の二枚がすぐに働き始めます。',
      1: '△３四歩で後手も角の道を開けました。この３四の歩が、後で先手の飛車に狙われます。',
      2: '▲２六歩。飛車の前の歩を進め、飛車が出ていく道を作ります。',
      3: '△８四歩。後手も同じように、飛車の前の歩を進めます。',
      4: '▲２五歩。もう一つ進んで▲２四歩とぶつければ、飛車の前が開きます。',
      5: '△８五歩。後手も、ぶつける一歩手前まで来ました。',
      6: '▲７八金で、８八の角と８七の歩を一枚で守ります。次に８筋を攻められても、飛車に成り込まれません。',
      7: '△８六歩。歩をぶつけて、飛車の道を開けにきました。',
      8: '▲同歩。取らないと△８七歩成と歩を取られ、と金（成った歩）を作られます。',
      9: '△同飛。歩の交換が終わり、後手の飛車が前へ出ました。',
      10: '▲２四歩。先手も同じ交換をします。受けに回らず、自分の番を攻めに使います。',
      11: '△同歩と取りました。',
      12: '▲同飛。飛車が前へ出て、２二の角に当たりました。ここからは横にも動けます。',
      13: '△８二飛。飛車を安全な場所へ戻し、２二の角も横から守りました。',
      14: '▲３四飛。これが横歩取りです。歩を一枚得しますが、飛車は角に狙われやすい場所に立ちます。',
      15: '△８八角成。角を交換し、飛車を狙うための角を手に入れました。',
    },
    notesEn: {
      0: '▲7六歩 opens the bishop’s path. In this opening the bishop and rook start working right away.',
      1: '△3四歩 opens Gote’s bishop too. This pawn on 3d is the one Sente’s rook will take later.',
      2: '▲2六歩 moves the pawn in front of the rook, so the rook will have a road forward.',
      3: '△8四歩. Gote does the same on the other side.',
      4: '▲2五歩. One more push to ▲2四歩 will open the file in front of the rook.',
      5: '△8五歩. Gote is one step from a pawn trade as well.',
      6: '▲7八金 protects the bishop on 8h and the pawn on 8g with one piece. Gote’s rook cannot break in on the eighth file.',
      7: '△8六歩 pushes into Sente’s pawn to open the file.',
      8: '▲同歩 has to take. Otherwise △8七歩成 wins a pawn and makes a tokin, a promoted pawn.',
      9: '△同飛. The pawns are traded and Gote’s rook has come forward.',
      10: '▲2四歩. Sente makes the same trade instead of defending, and uses the move to attack.',
      11: '△同歩 takes.',
      12: '▲同飛 brings the rook forward against the bishop on 2b. From here it can also move sideways.',
      13: '△8二飛 returns to safety and also guards the bishop on 2b along the rank.',
      14: '▲3四飛 takes the side pawn. Sente is a pawn ahead, but the rook stands where bishops can chase it.',
      15: '△8八角成 trades bishops, so Gote now has a bishop to use against the rook.',
    },
    asks: {
      6: '次に後手が歩をぶつけてきます。角とその前の歩を、一枚の駒で両方守ってください。',
      14: '前へ出た駒は横にも動けます。すぐ近くに、守りのない獲物がいます。',
    },
    asksEn: {
      6: 'Gote will push a pawn into yours next. Protect your bishop and the pawn in front of it with a single piece.',
      14: 'Your advanced piece can also move sideways. Something unprotected stands close by.',
    },
    branches: [
      {
        kind: 'main',
        moves: '7i8h',
        notes: {
          0: '▲同銀と、金ではなく銀で取ります。後手の飛車が８八の銀に当たっていますが、７八の金が守っています。',
        },
        notesEn: {
          0: '▲同銀 takes with the silver and leaves the gold on 7h. Gote’s rook attacks the silver on 8h, but the gold protects it.',
        },
        asks: {
          0: '成った角を取れる駒は二枚あります。守りの要を動かさずに済むのは、どちらの取り方ですか？',
        },
        asksEn: {
          0: 'Two of your pieces can take the promoted bishop. Which capture leaves your key defender where it is?',
        },
        branches: [
          {
            kind: 'main',
            moves: '8b2b P*2h',
            notes: {
              0: '△２二飛。飛車を２筋へ回しました。先手の飛車がいなくなった筋から、奥の２九の桂を狙っています。',
              1: '▲２八歩。得した歩をここで使い、飛車の道を止めます。後ろの３九の銀が支えています。',
            },
            notesEn: {
              0: '△2二飛 swings the rook to the file Sente’s rook has left. It aims at the knight on 2i.',
              1: '▲2八歩 spends the extra pawn to block the file. The silver on 3i supports it.',
            },
            asks: {
              1: '後手の飛車が、あなたの陣地の奥まで見通しています。得した駒を使い、銀が後ろから支える場所で道をふさいでください。',
            },
            asksEn: {
              1: 'Gote’s rook sees all the way into your camp. Use the piece you won to close the road on a square your silver supports.',
            },
            branches: [
              {
                kind: 'main',
                moves: 'P*2g 4i3h 2g2h+ 3i2h B*2e 3d8d',
                notes: {
                  0: '△２七歩。歩をぶつけて、道をもう一度こじ開けるつもりです。',
                  1: '▲３八金。２八を守る駒が、金と銀の二枚になりました。成り込まれても取り返せます。',
                  2: '△２八歩成。歩を取って、と金になりました。',
                  3: '▲同銀。と金を取り、金と銀が支え合う形が残りました。',
                  4: '△２五角。３四の飛車に当て、反対側では４七の歩も狙っています。',
                  5: '▲８四飛。横へ逃げながら、８一の桂を狙います。後手の飛車が２筋へ移ったので、８筋には守りがいません。',
                },
                notesEn: {
                  0: '△2七歩 pushes a pawn at the block to open the file again.',
                  1: '▲3八金. A gold and a silver now both guard 2h, so whatever promotes there can be taken.',
                  2: '△2八歩成 takes the pawn and becomes a tokin.',
                  3: '▲同銀 takes the tokin. The gold and silver are left protecting each other.',
                  4: '△2五角 attacks the rook on 3d and, the other way, the pawn on 4g.',
                  5: '▲8四飛 escapes sideways and aims at the knight on 8a. Gote’s rook moved to the second file, so nothing guards the eighth.',
                },
                asks: {
                  1: 'ふさいだ場所をもう一度攻められました。成り込まれても取り返せるように、守りを一枚増やしてください。',
                  5: '強い駒が角に狙われました。後手の飛車がいなくなった側へ目を向け、攻めにもなる逃げ場所を選んでください。',
                },
                asksEn: {
                  1: 'Your block is under attack again. Add one more defender, so that you can take back whatever promotes there.',
                  5: 'A bishop attacks your strong piece. Look at the side Gote’s rook has left, and choose an escape that also attacks.',
                },
                comment:
                  '逃げる手が、そのまま攻めになりました。▲８四飛がよいのは、後手の飛車が８筋を離れ、角も盤に打った後だからです。後手が何をしてきても、次は後手の飛車を狙えないかを先に見ます。',
                commentEn:
                  'The escape became an attack. ▲8四飛 works because Gote’s rook has left the eighth file and Gote’s bishop is already on the board. Whatever Gote tries next, first look for a way to hit Gote’s rook.',
                branches: [
                  {
                    kind: 'main',
                    moves: '2e4g+',
                    notes: {
                      0: '△４七角成。歩を取って馬（成った角）になり、３八の金に当ててきました。金で取れる場所ですが、後手には狙いがあります。',
                    },
                    notesEn: {
                      0: '△4七角成 takes a pawn, becomes a horse, a promoted bishop, and attacks the gold on 3h. The gold could take it, but Gote has something in mind.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: 'P*2c 2b2c P*2d 4g3h 2d2c+ 3h2h 8d8a+',
                        notes: {
                          0: '▲２三歩。馬にも金にも構わず、いちばん大きい飛車に歩をぶつけます。',
                          1: '△同飛。歩を取りましたが、飛車はまだ２筋にいます。',
                          2: '▲２四歩。もう一度、飛車の頭を歩でたたきます。８四の飛車が横から支えているので、取られても取り返せます。',
                          3: '△３八馬。飛車をあきらめて、金を取ってきました。',
                          4: '▲２三歩成。飛車を取り、と金もできました。',
                          5: '△２八馬。銀も取り、馬が先手の玉へ近づいてきました。',
                          6: '▲８一飛成。桂を取って龍（成った飛車）になりました。これで飛車は二枚とも先手のものです。',
                        },
                        notesEn: {
                          0: '▲2三歩 ignores the horse and the gold and hits the biggest piece, the rook, with a pawn.',
                          1: '△同飛 takes the pawn, but the rook is still on the second file.',
                          2: '▲2四歩 strikes at the rook’s head again. The rook on 8d supports the pawn from the side, so it can be recaptured.',
                          3: '△3八馬 gives up the rook and takes the gold.',
                          4: '▲2三歩成 takes the rook, and a tokin appears as well.',
                          5: '△2八馬 takes the silver too, and the horse comes closer to Sente’s king.',
                          6: '▲8一飛成 takes the knight and makes a dragon, a promoted rook. Both rooks now belong to Sente.',
                        },
                        asks: {
                          0: '馬は取れそうに見えますが、取りに行くと、守りを失う駒はどれですか？もっと大きい駒を、安い駒で狙ってください。',
                          2: '一枚目は取られましたが、狙いは変わりません。横から支えのある場所で、もう一度たたいてください。',
                          4: '後手は取り合いを選びました。いちばん大きい駒をいただいてください。',
                          6: '馬が近づいてきましたが、ここは攻め合いです。後手の飛車がいた側には、まだ誰も守りに来ていません。',
                        },
                        asksEn: {
                          0: 'The horse looks free. But if you go and take it, which of your pieces loses its protection? Hit a bigger piece with a cheap one instead.',
                          2: 'The first one was taken, but the target has not changed. Strike again on a square your rook supports from the side.',
                          4: 'Gote has chosen a trade. Help yourself to the biggest piece.',
                          6: 'The horse is coming closer, but this is a race. Nobody has come to guard the side Gote’s rook left.',
                        },
                        comment:
                          '後手は金と銀、先手は飛車と桂を取りました。龍と、と金が後手玉を左右から狙います。先手の玉も守りが薄いので、△２九馬と近づかれたら▲６八玉と早めに離れてください。',
                        commentEn:
                          'Gote took a gold and a silver, Sente a rook and a knight. The dragon and the tokin press Gote’s king from both sides. Sente’s king is thinly guarded too, so when △2九馬 comes closer, step away early with ▲6八玉.',
                      },
                      {
                        kind: 'deviation',
                        moves: '3h4g 2b2h+',
                        punishNote: '▲４七同金と馬を取ると、金に支えられていた２八の銀が一人になります。△２八飛成と銀を取られ、龍を作られます。',
                        punishNoteEn: 'If ▲4七同金 takes the horse, the silver on 2h loses the gold behind it. △2八飛成 takes that silver and makes a dragon.',
                        notes: {
                          1: '△２八飛成。２筋の奥で待っていた飛車が、銀を取って入ってきました。次は２九の桂も狙われます。',
                        },
                        notesEn: {
                          1: '△2八飛成. The rook waiting on the second file takes the silver and comes in. The knight on 2i is next.',
                        },
                        comment: 'ただで取れそうな駒を見たら、取りに行く駒が今、何を守っているかを先に確かめます。',
                        commentEn: 'When a piece looks free, first check what your capturing piece is guarding right now.',
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    slip: true,
                    moves: 'P*8c P*2c 2b2c P*2d 8c8d 2d2c+',
                    notes: {
                      0: '△８三歩。８四の飛車の前に歩を打って、追い返しにきました。',
                      1: '▲２三歩。逃げずに、後手の飛車にも歩をぶつけます。おたがいに飛車を取れる形です。',
                      2: '△同飛。目の前の歩を取りました。',
                      3: '▲２四歩。もう一度、同じ場所をたたきます。飛車を取り合っても、先手にはと金が残ります。',
                      4: '△８四歩。後手も飛車を取ってきました。',
                      5: '▲２三歩成。飛車を取り返し、と金ができました。このと金をすぐ取れる後手の駒はありません。',
                    },
                    notesEn: {
                      0: '△8三歩 drops a pawn in front of the rook on 8d to drive it back.',
                      1: '▲2三歩 does not run. It hits Gote’s rook with a pawn too, so both rooks can be taken.',
                      2: '△同飛 takes the pawn in front of it.',
                      3: '▲2四歩 strikes the same spot again. Even if the rooks are traded, Sente will have a tokin left.',
                      4: '△8四歩. Gote takes the rook as well.',
                      5: '▲2三歩成 takes the other rook and makes a tokin. No Gote piece can take it right away.',
                    },
                    asks: {
                      1: '強い駒が歩に当てられました。引き下がる代わりに、後手の飛車にも同じことをしてください。',
                      3: '歩は取られましたが、後手の飛車はまだ当てやすい場所にいます。手をゆるめずに続けてください。',
                      5: '飛車を取られました。用意しておいた一手で取り返してください。',
                    },
                    asksEn: {
                      1: 'A pawn attacks your strong piece. Instead of backing off, do the same to Gote’s rook.',
                      3: 'Your pawn was taken, but Gote’s rook still stands on an easy square to hit. Keep up the pressure.',
                      5: 'Your rook was taken. Take back with the move you prepared.',
                    },
                    comment:
                      '飛車どうしの交換ですが、と金が残ったのは先手だけです。と金は急いで寄せると銀に取られます。２三に残したまま、取った飛車を打ち込む場所を探します。',
                    commentEn:
                      'The rooks were traded, but only Sente has a tokin left in the enemy camp. Do not rush it forward, because a silver would take it. Leave it on 2c and look for a square to drop the captured rook.',
                  },
                ],
              },
              {
                kind: 'alt',
                moves: 'P*3c',
                notes: {
                  0: '△３三歩。３四の飛車に歩をぶつけてきました。後手は、まだ角を手に持っています。',
                },
                notesEn: {
                  0: '△3三歩 attacks the rook on 3d with a pawn. Gote still has a bishop in hand.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '3d3f 6a7b 7f7e 7a8b 5i5h',
                    notes: {
                      0: '▲３六飛。今度は手前へ引きます。ここなら、角を打たれても玉と一緒に狙われません。',
                      1: '△７二金。後手は陣地を整えます。',
                      2: '▲７五歩。飛車が横に動ける道を、六段目に作ります。',
                      3: '△８二銀。８筋の守りを固めました。',
                      4: '▲５八玉。玉を真ん中に置き、左右の金で支えます。歩は一枚得したままです。',
                    },
                    notesEn: {
                      0: '▲3六飛 steps back this time. No bishop drop can hit the rook and the king together from here.',
                      1: '△7二金 tidies up Gote’s camp.',
                      2: '▲7五歩 clears the sixth rank so that the rook can slide sideways.',
                      3: '△8二銀 firms up the eighth file.',
                      4: '▲5八玉 puts the king in the middle with a gold on each side. Sente is still a pawn ahead.',
                    },
                    asks: {
                      0: '強い駒が歩に当てられました。後手は角を手に持っています。玉と一緒に狙われず、味方の歩が支えてくれる場所へ引いてください。',
                      4: '大きい駒は安全になりました。左右どちらから攻められてもよいように、いちばん大事な駒を真ん中の筋のまま整えてください。',
                    },
                    asksEn: {
                      0: 'A pawn attacks your strong piece, and Gote has a bishop in hand. Step back to a square that one of your pawns supports and where it cannot be hit together with your king.',
                      4: 'Your big piece is safe. Now settle your most important piece, and keep it on the center file so that an attack from either side is no problem.',
                    },
                    comment: '飛車は安全で、歩も一枚得しています。次は▲３八金と右側も固め、８筋へ回る機会を待ちます。',
                    commentEn:
                      'The rook is safe and Sente is a pawn ahead. Next, close the right side with ▲3八金 and wait for a chance to swing the rook to the eighth file.',
                  },
                  {
                    kind: 'deviation',
                    moves: '3d8d B*9e B*6h 9e8d',
                    punishNote: '後手が角を手に持っている時に▲８四飛と逃げると、△９五角と打たれます。玉への王手と飛車取りが同時なので、飛車は助かりません。',
                    punishNoteEn:
                      'If ▲8四飛 is played while Gote still has a bishop in hand, △9五角 checks the king and attacks the rook at the same time. The rook cannot be saved.',
                    notes: {
                      1: '△９五角。片方の斜めは５九の玉へ王手、もう片方は８四の飛車に当たっています。',
                      2: '▲６八角。王手は必ず受けるので、飛車を逃がす時間がありません。',
                      3: '△８四角。飛車を取られました。',
                    },
                    notesEn: {
                      1: '△9五角 checks the king on 5i along one diagonal and attacks the rook on 8d along the other.',
                      2: '▲6八角 answers the check, which leaves no time to save the rook.',
                      3: '△8四角 takes the rook.',
                    },
                    comment:
                      '本線で▲８四飛がよかったのは、後手が角を盤に打った後だったからです。相手の手に角があるうちは、玉へ続く斜めの道を先に見てください。',
                    commentEn:
                      'In the main line ▲8四飛 was good because Gote’s bishop was already on the board. While they hold a bishop, look at the diagonals to your king first.',
                  },
                ],
              },
            ],
          },
          {
            kind: 'alt',
            moves: 'B*4e',
            notes: {
              0: '△４五角。３四の飛車と６七の歩を同時に狙います。二枚を一度に狙うこの手を、両取りと呼びます。',
            },
            notesEn: {
              0: '△4五角 attacks the rook on 3d and the pawn on 6g at once. This is a fork: one piece, two targets.',
            },
            branches: [
              {
                kind: 'main',
                moves: '3d2d',
                notes: {
                  0: '▲２四飛。角から逃げながら、次に２一の桂を取って成る手を見せます。６七は守らず、攻め合いにします。',
                },
                notesEn: {
                  0: '▲2四飛 leaves the bishop’s reach and threatens to take the knight on 2a and promote. Sente lets 6g go and races.',
                },
                asks: {
                  0: '二か所を同時に狙われ、両方は守れません。大きいほうの駒を、次に敵陣へ成り込める場所へ動かしてください。',
                },
                asksEn: {
                  0: 'Two places are attacked and you cannot guard both. Move the bigger piece to where it can promote next.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '4e6g+ 7h6g 8b8h+ 2d2a+',
                    notes: {
                      0: '△６七角成。歩を取って馬（成った角）になりました。７八の金に取られるのは承知のうえです。',
                      1: '▲同金。馬を取ります。ただし金が７八から離れ、８八の銀を守る駒がなくなりました。',
                      2: '△８八飛成。銀を取り、龍（成った飛車）ができました。後手はこの手のために角を捨てています。',
                      3: '▲２一飛成。桂を取って、先手も龍を作ります。隣の銀と香にも当たり、手には角が二枚あります。',
                    },
                    notesEn: {
                      0: '△6七角成 takes the pawn and becomes a horse, a promoted bishop. Gote knows the gold on 7h will take it.',
                      1: '▲同金 takes the horse. But the gold has left 7h, and nothing protects the silver on 8h now.',
                      2: '△8八飛成 takes the silver and makes a dragon, a promoted rook. Gote gave up the bishop for this.',
                      3: '▲2一飛成 takes the knight and makes a dragon too. It attacks the silver and lance beside it, and Sente holds two bishops.',
                    },
                    asks: {
                      3: '後手に龍を作られました。ここで守りに回るより、用意しておいた攻めのほうが得です。',
                    },
                    asksEn: {
                      3: 'Gote has a dragon. Rather than defend now, carry out the attack you prepared.',
                    },
                    comment: 'どちらも龍を作りましたが、先手は角二枚と桂、後手は銀一枚です。△８九龍と王手されたら、▲４八玉と龍から離れれば、駒の得が残ります。',
                    commentEn:
                      'Both sides have a dragon, but Sente holds two bishops and a knight, Gote only a silver. If △8九龍 gives check, step away with ▲4八玉 and the extra pieces remain.',
                  },
                  {
                    kind: 'alt',
                    moves: 'P*2c',
                    notes: {
                      0: '△２三歩。飛車が成る道を先にふさぎ、飛車にも当ててきました。',
                    },
                    notesEn: {
                      0: '△2三歩 closes the rook’s road first and attacks the rook as well.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        slip: [1],
                        moves: '2d2h 4e6g+ 7h6g 8b8h+ 2h8h',
                        notes: {
                          0: '▲２八飛。元の場所まで引きます。ここなら横に長く利き、７八の金が動いても８八の銀まで見張れます。',
                          1: '△６七角成。飛車が引いたのを見て、また金を引き離しにきました。',
                          2: '▲同金。今度は、金が離れても困りません。２八と８八の間が空き、飛車の横利きが通りました。',
                          3: '△８八飛成。銀を取って龍になりましたが、飛車の横利きに入っています。',
                          4: '▲同飛。龍を横から取り返しました。後手は角と飛車を渡し、もらったのは銀と歩だけです。',
                        },
                        notesEn: {
                          0: '▲2八飛 goes all the way home. From here the rook guards the whole rank, so it watches 8h even if the gold leaves 7h.',
                          1: '△6七角成. Gote tries to pull the gold away again.',
                          2: '▲同金. This time nothing is lost when the gold moves: the rank from 2h to 8h is now clear for the rook.',
                          3: '△8八飛成 takes the silver and promotes, but right on the rook’s rank.',
                          4: '▲同飛 takes the dragon from the side. Gote gave a bishop and a rook and got only a silver and a pawn.',
                        },
                        asks: {
                          0: '前の道をふさがれ、引く番です。どこまで引けば、左側の守りも手伝えますか？',
                          4: '守りの駒を引き離されました。でも、さっき引いた駒が横から見張っています。',
                        },
                        asksEn: {
                          0: 'The road ahead is closed and you must retreat. How far back should you go so that you also help your left side?',
                          4: 'Your defender was lured away. But the piece you pulled back is watching from the side.',
                        },
                        comment: '先手の手には角が二枚と飛車があり、後手に渡したのは銀と歩だけです。次は、この大きな駒を守りの薄い後手の陣地へ打ち込みます。',
                        commentEn:
                          'Sente holds two bishops and a rook and has given only a silver and a pawn. Next, drop those big pieces into Gote’s thinly guarded camp.',
                      },
                      {
                        kind: 'deviation',
                        moves: '2d2f 4e6g+ 7h6g 8b8h+',
                        punishNote:
                          '▲２六飛と途中で止まると、横の守りが８八まで届きません。△６七角成▲同金と金を引き離され、△８八飛成と銀を取られて龍を作られます。',
                        punishNoteEn:
                          'Stopping halfway with ▲2六飛 leaves 8h outside the rook’s rank. △6七角成 ▲同金 lures the gold away, and △8八飛成 takes the silver and makes a dragon.',
                        notes: {
                          1: '△６七角成。金を７八から引き離します。',
                          2: '▲同金。角は取れましたが、８八の銀が一人になりました。',
                          3: '△８八飛成。銀を取られ、龍が玉の近くに入りました。飛車が２八にいれば、この龍を取れました。',
                        },
                        notesEn: {
                          1: '△6七角成 lures the gold away from 7h.',
                          2: '▲同金 wins the bishop, but the silver on 8h is left alone.',
                          3: '△8八飛成 takes the silver, and a dragon stands near Sente’s king. A rook on 2h could have taken it.',
                        },
                        comment: '飛車が引くときは、逃げるだけでなく、どの横の段を守れるかを見ます。二つ下がるだけで、守れる場所が変わります。',
                        commentEn:
                          'When your rook retreats, do not only ask whether it is safe. Ask which rank it guards. Two steps make all the difference here.',
                      },
                    ],
                  },
                ],
              },
              {
                kind: 'deviation',
                moves: '3d8d 8b8d',
                punishNote: '▲８四飛は、後手の飛車が８筋を離れている時の逃げ方です。ここでは８二に飛車がいるので、△同飛とただで取られます。',
                punishNoteEn: '▲8四飛 is an escape for when Gote’s rook has left the eighth file. Here the rook is still on 8b, so △同飛 takes for nothing.',
                notes: {
                  1: '△同飛。８筋には、まだ後手の飛車がいました。',
                },
                notesEn: {
                  1: '△同飛. Gote’s rook was still on the eighth file.',
                },
                comment: '似た形でも、同じ手が通るとは限りません。飛車を動かす前に、その筋の奥に何がいるかを見てください。',
                commentEn: 'A similar position does not mean the same move works. Before your rook moves, look at what stands at the far end of that file.',
              },
            ],
          },
          {
            kind: 'alt',
            moves: '3a2b P*8c 8b8c B*6e 8c8b 6e4c+',
            notes: {
              0: '△２二銀。角のいた場所を埋めて、２筋を固めました。落ち着いた手ですが、その間に先手が攻められます。',
              1: '▲８三歩。飛車の頭に歩を打ちます。わざと取らせて、飛車を８三へ呼び出す狙いです。',
              2: '△同飛。歩をただで取りました。でも、飛車が狙われやすい場所へ来ています。',
              3: '▲６五角。８三の飛車と４三の歩を同時に狙います。今度は先手の両取りです。',
              4: '△８二飛。飛車は元の場所へ逃げましたが、４三の歩までは守れません。',
              5: '▲４三角成。歩を取り、５一の玉の近くに馬を作りました。',
            },
            notesEn: {
              0: '△2二銀 fills the bishop’s old square and firms up the second file. It is solid, but it gives Sente time to attack.',
              1: '▲8三歩 drops a pawn right in front of the rook. Sente wants it to be taken, to pull the rook up to 8c.',
              2: '△同飛 takes a pawn for nothing, but the rook now stands on an easy target square.',
              3: '▲6五角 attacks the rook on 8c and the pawn on 4c at once. This time Sente has the fork.',
              4: '△8二飛 runs home, but the pawn on 4c cannot be saved as well.',
              5: '▲4三角成 takes the pawn and makes a horse close to the king on 5a.',
            },
            asks: {
              1: '後手が守りに一手使いました。小さな駒を渡してでも、飛車を狙いやすい場所へ呼び出してください。',
              3: '飛車が前へ出てきました。手の中の駒を使って、二か所を同時に狙えないか探してください。',
              5: '飛車には逃げられましたが、もう一つの狙いが残っています。',
            },
            asksEn: {
              1: 'Gote spent a move on defense. Pull the rook to a square where you can hit it, even if that costs you something small.',
              3: 'The rook has come up. Look in your hand for a drop that attacks two places at once.',
              5: 'The rook got away, but your other target is still there.',
            },
            comment:
              '歩を一枚渡し、歩を取り返しながら馬（成った角）を作りました。馬が玉のすぐ近くにいるので、後手は落ち着いて陣地を整えられません。次は飛車と馬の二枚で３筋を攻めます。',
            commentEn:
              'Sente gave one pawn, won one back and made a horse. It stands so close to the king that Gote cannot settle down. Next, attack the third file with the rook and horse together.',
          },
        ],
      },
    ],
  },
}
