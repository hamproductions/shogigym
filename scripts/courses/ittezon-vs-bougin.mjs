export default {
  id: 'ittezon-vs-bougin',
  title: '一手損角換わり対棒銀：銀を追い返して一歩得する',
  titleEn: 'Tempo-loss Bishop Exchange vs Climbing Silver: Turn the Silver Back, Win a Pawn',
  myStrategy: 'ittezon',
  opponentStrategy: 'bougin',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '一手損角換わりと棒銀の基本配置をもとに、やねうら王の新ペタショック定跡（MIT）の候補手とエンジン検証で手順を構成。解説はこのアプリのために書き下ろし。',
  goalFormation:
    '後手は２四でぶつかった歩を取って一歩得し、角を交換して両方の桂を出した。２三の銀が２四の歩を守り、先手の棒銀は３七へ引き返している。おたがいに角を持ち駒にしている。',
  goalLabel: '棒銀を追い返し、歩を一枚得する',
  ideas: [
    {
      ja: 'ぶつけられた歩を取ってよいか迷ったら、相手の飛車の前を見ます。飛車のすぐ前に相手自身の銀がいる間は、飛車で取り返せません。攻め駒が多く見えても、道が詰まっていれば怖くありません。',
      en: 'Not sure whether you can take the pawn they push at you? Look in front of their rook. While their own silver stands there, the rook cannot recapture. A crowd of attackers is harmless when it blocks itself.',
    },
    {
      ja: '相手の飛車の斜め前の歩が動いたら、飛車へ続く斜めの線が開きます。持ち駒の角を、自分の歩が守る離れたマスへ打ちます。角を合わせて受けられても、交換のあと歩で取り返せます。',
      en: 'When the pawn diagonally in front of their rook moves, a line to the rook opens. Drop your bishop far away, on a square your own pawn guards: even if they block with a bishop and trade, the pawn takes back.',
    },
    {
      ja: '守られている駒を取りたいときは、その守り役を先に攻めます。守り役が動けば、守られていた駒が取れます。動かなければ、守り役のほうが取れます。',
      en: 'When you want a piece that is protected, attack its protector first. If the protector moves, the piece falls. If it stays, you take the protector.',
    },
    {
      ja: '相手の銀が自分の飛車の前を上がってきたら、次はその筋で歩をぶつけてきます。正面を銀と金で守れば端へ回ろうとするので、端の歩も突いて、銀が出るマスを先に押さえます。',
      en: 'When a silver climbs in front of their rook, a pawn clash on that file comes next. Guard the front with a silver and a gold, then push your edge pawn too, because the edge is the silver’s other way in.',
    },
  ],
  goalSfen: 'l2gk3l/1r1s2g2/p1n1ppns1/2pp2ppp/1p7/2PP2P2/PPS1PPS1P/2G4R1/LN2KG1NL b Bbp 1',
  rootComment:
    '後手は早めに自分から角を交換します。一手損をする代わりに、角を好きな場所へ打てる持ち駒にする「一手損角換わり」です。先手は右の銀を飛車の前から登らせる「棒銀」で攻めてきます。怖く見えますが、その銀は自分の飛車の道をふさいでいます。その間に取れる歩と、角の打ち場所を探してください。',
  rootCommentEn:
    'Gote trades bishops early. It costs one move, but turns the bishop into a piece that can be dropped anywhere. Sente attacks with Climbing Silver: the right silver marches up in front of the rook. It looks scary, but that silver blocks its own rook. While it does, look for a pawn to take and a square to drop the bishop.',
  line: {
    moves: '7g7f 3c3d 2g2f 8c8d 2f2e 2b8h+ 7i8h 3a2b 3i3h 4a3b 3h2g 1c1d 2g2f 7a6b 2e2d 2c2d',
    notes: {
      1: '△３四歩。角の前を開け、いつでも角を交換できる形にします。',
      2: '▲２六歩。先手は飛車の前の歩を伸ばし始めました。',
      3: '△８四歩。飛車の前の歩を一つだけ進めます。伸ばしきらずに、使い道を残しておきます。',
      4: '▲２五歩。次に▲２四歩とぶつけて、飛車の前を開けるつもりです。',
      5: '△８八角成。自分から角を交換します。一手損しますが、好きな場所へ打てる角が手に入ります。',
      6: '▲同銀。先手は取り返しながら、銀が一つ進みました。',
      7: '△２二銀。角がいた場所を埋めて、２三を守ります。',
      8: '▲３八銀。右の銀が動き出しました。',
      9: '△３二金。２三を守る駒が、銀と金の二枚になりました。',
      10: '▲２七銀。銀が飛車の前へ出ました。棒のようにまっすぐ登るので「棒銀」と呼びます。',
      11: '△１四歩。銀のもう一つの入口、１五を歩で見張ります。',
      12: '▲２六銀。銀がまた一つ登りました。でも、飛車の道は自分の銀でふさがっています。',
      13: '△６二銀。まだ動いていない銀を出し、中央の守りに加えます。',
      14: '▲２四歩。先手が歩をぶつけてきました。',
      15: '△同歩。飛車の前に銀がいるので、先手はすぐに取り返せません。後手が歩を一枚得しました。',
    },
    notesEn: {
      1: '△3四歩 opens the way for the bishop, so Gote can trade bishops at any time.',
      2: '▲2六歩. Sente starts advancing the pawn in front of the rook.',
      3: '△8四歩 takes only one step with the rook’s pawn and keeps its options for later.',
      4: '▲2五歩 plans ▲2四歩 next, to open the file in front of the rook.',
      5: '△8八角成 trades bishops on purpose. It costs a move, but Gote gets a bishop that can be dropped anywhere.',
      6: '▲同銀 takes back, and the silver has moved up for free.',
      7: '△2二銀 fills the bishop’s old square and guards 2c.',
      8: '▲3八銀. The right silver sets off.',
      9: '△3二金. Now a silver and a gold guard 2c together.',
      10: '▲2七銀 steps in front of the rook. Because it climbs straight up like a stick, this is called Climbing Silver.',
      11: '△1四歩. The pawn watches 1e, the silver’s other way in.',
      12: '▲2六銀 climbs one more step. But now the silver blocks its own rook.',
      13: '△6二銀 brings out the unmoved silver to help guard the center.',
      14: '▲2四歩 runs into Gote’s pawn.',
      15: '△同歩. With the silver in front of the rook, Sente cannot take back right away. Gote has won a pawn.',
    },
    asks: {
      5: '飛車先の歩がぶつかる前に、戦い方を決めます。一手損してでも、好きな場所へ打てる駒を手に入れてください。',
      9: '先手は飛車と銀を同じ筋に集めています。ぶつかりそうな場所に、守りをもう一枚足してください。',
      11: '正面がだめなら、銀は端から入ろうとします。その入口を、安い駒で先に見張ってください。',
      15: '歩をぶつけられました。先手の飛車の前に何がいるかを見て、どう応じるか決めてください。',
    },
    asksEn: {
      5: 'Choose your kind of game before the pawns meet. Even at the cost of a move, get a piece you can drop anywhere.',
      9: 'Sente is lining up the rook and silver on one file. Add one more guard where the clash will come.',
      11: 'If the front holds, the silver will try the edge. Use something cheap to watch that entrance first.',
      15: 'A pawn has run into yours. Look at what stands in front of Sente’s rook, then decide how to answer.',
    },
    branches: [
      {
        kind: 'main',
        moves: '3g3f 8d8e 8h7g B*6d',
        notes: {
          0: '▲３六歩。銀や桂の道を開けました。でも３七が空いて、飛車への斜めの道もできました。',
          1: '△８五歩。飛車の前の歩を伸ばし、先手に受けの一手を使わせます。',
          2: '▲７七銀。先手は８六を守りました。右側のすき間はそのままです。',
          3: '△６四角。遠くから２八の飛車を狙います。６三の歩が後ろで支えているので、取られても取り返せます。',
        },
        notesEn: {
          0: '▲3六歩 opens a path for the silver and knight. But 3g is now empty, and a diagonal to the rook has appeared.',
          1: '△8五歩 advances the rook’s pawn, so Sente has to spend a move on defense.',
          2: '▲7七銀 guards 8f. The gap on the right is still there.',
          3: '△6四角 aims at the rook on 2h from far away. The pawn on 6c supports it and can take back.',
        },
        asks: {
          3: '先手の歩が動いて、飛車まで斜めの道が通りました。持ち駒を、味方の歩が支える遠い場所から使ってください。',
        },
        asksEn: {
          3: 'A pawn moved and left a diagonal leading to Sente’s rook. Use the piece in your hand from a distance, where your own pawn supports it.',
        },
        branches: [
          {
            kind: 'main',
            moves: 'B*3g 7c7d 3g6d',
            notes: {
              0: '▲３七角。先手も角を打って、道をふさぎました。',
              1: '△７四歩。角は歩が支えているので、動かさなくて大丈夫です。桂の出口を作って、先手の出方を待ちます。',
              2: '▲６四角。先手から取ってきました。この角は、８二の飛車にも当たっています。',
            },
            notesEn: {
              0: '▲3七角 drops a bishop to block the line.',
              1: '△7四歩. The bishop is supported, so it can stay. Gote makes an exit for the knight and waits.',
              2: '▲6四角 takes, and this bishop also attacks the rook on 8b.',
            },
            asks: {
              1: '角どうしがぶつかりましたが、あなたの角は歩が支えています。慌てて動かさず、飛車の隣にいる桂が出られる道を作ってください。',
            },
            asksEn: {
              1: 'The bishops touch, but a pawn supports yours. Leave it there and make a way out for the knight next to your rook.',
            },
            branches: [
              {
                kind: 'main',
                moves: '6c6d 6i7h',
                notes: {
                  0: '△同歩。角を取り返し、飛車への当たりも消えました。一手で心配が二つ片づきます。',
                  1: '▲７八金。先手は左側の守りを急いで足しました。',
                },
                notesEn: {
                  0: '△同歩 takes the bishop back and ends the attack on the rook. One move solves two problems.',
                  1: '▲7八金 hurries to add a guard on the left.',
                },
                asks: {
                  0: '角を取られ、その駒が飛車にも当たっています。二つの問題を一度に片づけてください。',
                },
                asksEn: {
                  0: 'Your bishop was taken, and the piece that took it attacks your rook. Solve both problems at once.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '8a7c 6g6f 2a3c 2f3g 2b2c',
                    notes: {
                      0: '△７三桂。後手は歩を一枚得しています。急いで攻めず、まだ働いていない駒を前へ出します。',
                      1: '▲６六歩。先手も左側を固めました。',
                      2: '△３三桂。右の桂も出ます。２五と４五に利いて、先手の銀をさらに動きにくくします。',
                      3: '▲３七銀。行き場のなくなった銀が、とうとう引き返しました。',
                      4: '△２三銀。銀が下がって先手の飛車の道が開いたので、２四の歩を守っておきます。',
                    },
                    notesEn: {
                      0: '△7三桂. Gote is a pawn up, so there is no hurry to attack. First bring out the pieces that are not working yet.',
                      1: '▲6六歩 firms up Sente’s left side.',
                      2: '△3三桂 brings out the other knight. It covers 2e and 4e and leaves Sente’s silver even less room.',
                      3: '▲3七銀. The silver has nowhere to go and finally turns back.',
                      4: '△2三銀. With the silver gone, Sente’s rook can see down its file again, so Gote protects the pawn on 2d.',
                    },
                    asks: {
                      0: '歩を一枚得しています。急いで攻めずに、前に作っておいた出口から、働いていない駒を出してください。',
                      4: '先手の銀が下がり、飛車の前が空きました。次に何を取られそうかを見て、先に守ってください。',
                    },
                    asksEn: {
                      0: 'You are a pawn up. Do not rush: bring out the idle piece you made an exit for earlier.',
                      4: 'The silver went back and the rook’s file is open. See what Sente could take next, and protect it first.',
                    },
                    comment:
                      '棒銀は引き返し、後手は歩を一枚得したままです。守りが足りている場所では、相手の攻め駒のほうが困ります。次は玉を囲い、持ち駒の角の打ち場所を探します。',
                    commentEn:
                      'The Climbing Silver has turned back, and Gote is still a pawn up. Where the guards are in place, it is the attacker who runs out of moves. Next, castle the king and look for a square to drop the bishop.',
                  },
                  {
                    kind: 'deviation',
                    moves: '2d2e 2f2e 8a7c 2e3d',
                    punishNote:
                      '△２五歩と銀に当てても、▲同銀と取りながら前へ出られます。次の▲３四銀でまた歩を取られ、飛車の道まで開きます。得していた歩が、損に変わりました。',
                    punishNoteEn:
                      '△2五歩 hits the silver, but ▲同銀 takes the pawn and steps forward. ▲3四銀 then takes another pawn and even opens the rook’s file. Gote’s extra pawn has turned into a loss.',
                    notes: {
                      0: '△２五歩。得した歩で、銀を追い払おうとしました。',
                      1: '▲同銀。銀は逃げずに歩を取り、前へ出てきました。',
                      2: '△７三桂。後手は桂を使いますが、出てきた銀を止める手にはなっていません。',
                      3: '▲３四銀。銀がまた歩を取りました。銀が２筋からいなくなり、飛車の道も通っています。',
                    },
                    notesEn: {
                      0: '△2五歩 tries to chase the silver away with the extra pawn.',
                      1: '▲同銀 does not run. It takes the pawn and comes forward.',
                      2: '△7三桂 develops a knight but does nothing about the silver.',
                      3: '▲3四銀 takes another pawn. With the silver off the second file, the rook’s line is open too.',
                    },
                    comment: '同じ△２五歩でも、銀が３七の桂を守っている場面なら成功します。違いは、相手の駒が自由に動けるかどうかです。',
                    commentEn:
                      'The same push works when the silver has to protect a knight on 3g. The difference is whether the attacked piece is free to move.',
                  },
                ],
              },
              {
                kind: 'deviation',
                moves: '8b9b 6d4f',
                punishNote: '△９二飛と飛車だけを逃がすと、▲４六角と角も帰ってしまいます。後手は角を一枚、ただで渡しました。△６四同歩なら取り返せました。',
                punishNoteEn:
                  'If only the rook runs with △9二飛, the bishop goes home with ▲4六角. Gote has lost a bishop for nothing. △6四同歩 would have taken it back.',
                notes: {
                  0: '△９二飛。当てられた飛車に気を取られて、逃げてしまいました。',
                  1: '▲４六角。先手の角は無事に帰り、取った角まで持ち駒に残りました。',
                },
                notesEn: {
                  0: '△9二飛. Gote looks only at the attacked rook and runs.',
                  1: '▲4六角 gets home safely, and Sente still has the captured bishop in hand.',
                },
                comment: '大きな駒に当てられたら、逃げる前に、当ててきた駒を取れないか見ます。ここでは、６三の歩で角を取れました。',
                commentEn: 'When a big piece is attacked, first look for a way to take the attacker. Here the pawn on 6c could have taken the bishop.',
              },
            ],
          },
          {
            kind: 'alt',
            slip: [0, 2],
            moves: '2i3g 2d2e 2f2e 6d3g+',
            notes: {
              0: '▲３七桂。桂を跳ねて、飛車への道をふさぎました。この桂を守っているのは、２六の銀だけです。',
              1: '△２五歩。守り役の銀に歩をぶつけます。動けば桂が取れ、動かなければ銀が取れます。',
              2: '▲同銀。銀が歩を取って動きました。桂を守る駒がいなくなりました。',
              3: '△３七角成。桂を取って馬（成った角）ができ、王手と飛車取りが同時にかかりました。',
            },
            notesEn: {
              0: '▲3七桂 blocks the line with the knight. Only the silver on 2f protects that knight.',
              1: '△2五歩 attacks the protector. If the silver moves, the knight falls. If it stays, the silver falls.',
              2: '▲同銀 takes the pawn and moves away. Nothing protects the knight any more.',
              3: '△3七角成 takes the knight and becomes a horse, a promoted bishop. It gives check and attacks the rook at the same time.',
            },
            asks: {
              1: '道をふさいだ駒には、守り役が一枚だけいます。その守り役のほうを、いちばん安い駒で攻めてください。',
              3: '守り役が動きました。守られていた駒は、いまどうなっていますか？',
            },
            asksEn: {
              1: 'The piece that blocks your line has a single protector. Attack that protector with your cheapest piece.',
              3: 'The protector has moved. What about the piece it was protecting?',
            },
            comment: '桂を取ったうえに、王手と飛車取りです。先手は一度に両方は助けられません。王手を受けられたら、次は飛車を取ります。',
            commentEn: 'Gote has won a knight, with check and an attack on the rook. Sente cannot save both. Once the check is answered, take the rook.',
          },
          {
            kind: 'alt',
            slip: true,
            moves: '2h3h 6d1i+ 2i3g 1i2i',
            notes: {
              0: '▲３八飛。飛車が角の道から逃げました。でも、その後ろに香が残っています。',
              1: '△１九角成。道の先の香を取り、馬（成った角）ができました。',
              2: '▲３七桂。馬に取られないように、桂が跳んで逃げました。',
              3: '△２九馬。馬が横へ動いて、今度は３八の飛車に当たります。',
            },
            notesEn: {
              0: '▲3八飛 leaves the bishop’s line. But a lance is still standing behind it.',
              1: '△1九角成 takes the lance at the end of the line and becomes a horse, a promoted bishop.',
              2: '▲3七桂 jumps away, so the horse cannot take the knight.',
              3: '△2九馬 slides sideways and attacks the rook on 3h.',
            },
            asks: {
              1: '飛車は逃げました。同じ斜めの線をもっと先まで見てください。何が残っていますか？',
              3: '桂にも逃げられました。でも、いちばん大きな駒はまだ近くにいます。もう一度追いかけてください。',
            },
            asksEn: {
              1: 'The rook got away. Look further along the same diagonal. What is still standing there?',
              3: 'The knight got away too. But the biggest piece is still close. Chase it once more.',
            },
            comment: '香を得し、敵陣に馬ができました。長い線で狙われた駒が逃げると、その後ろの駒が取れます。次は飛車を追いながら、馬を働く場所へ動かします。',
            commentEn:
              'Gote has won a lance and has a horse in Sente’s camp. When the front piece on a long line runs, the one behind it falls. Next, keep chasing the rook while bringing the horse to a better square.',
          },
        ],
      },
      {
        kind: 'alt',
        moves: '1g1f 8d8e 1f1e 1d1e 2f1e 1a1e 1i1e S*2c',
        notes: {
          0: '▲１六歩。正面がだめなので、端から入る準備です。',
          1: '△８五歩。端は歩と香で受けられるので、先に自分の攻めを進めます。',
          2: '▲１五歩。先手が端で歩をぶつけてきました。',
          3: '△同歩。まず取ります。',
          4: '▲同銀。銀が端へ出ました。後ろで香が支えています。',
          5: '△同香。香で銀を取ります。香は取り返されますが、銀のほうが高い駒です。',
          6: '▲同香。先手も香を取りました。銀がいなくなって飛車の道が開き、端でも▲１二香成が狙いです。',
          7: '△２三銀打。取った銀をすぐ守りに使います。２四の歩と、端の１二を一枚で守れます。',
        },
        notesEn: {
          0: '▲1六歩. The front is closed, so Sente prepares to come in on the edge.',
          1: '△8五歩. A pawn and a lance already guard the edge, so Gote advances first on the other side.',
          2: '▲1五歩 makes contact on the edge.',
          3: '△同歩 takes first.',
          4: '▲同銀 brings the silver to the edge, with the lance behind it.',
          5: '△同香 takes the silver with the lance. The lance will be lost, but a silver is worth more.',
          6: '▲同香 takes the lance. With the silver gone the rook’s file is open, and ▲1二香成 threatens to break in on the edge.',
          7: '△2三銀打 uses the captured silver for defense at once. One piece guards the pawn on 2d and the edge square 1b.',
        },
        asks: {
          1: '端はもう歩と香で守られています。先手が端の準備をする間に、あなたの飛車の攻めを一歩進めてください。',
          3: '端で歩がぶつかりました。このあと銀も香も出てきます。最後まで数えて、得になるなら応じてください。',
          5: '銀が端まで来ました。取り返されても得になる取引をしてください。',
          7: '飛車の前が開き、端も狙われています。手に入れた駒で、二か所を一度に守ってください。',
        },
        asksEn: {
          1: 'A pawn and a lance already guard the edge. While Sente prepares there, take your own rook’s attack one step further.',
          3: 'Pawns meet on the edge. The silver and the lances will join in. Count to the end, and accept if you come out ahead.',
          5: 'The silver has reached the edge. Make a trade that still pays off after they take back.',
          7: 'The rook’s file is open and the edge is a target too. Use the piece you have won to guard both places at once.',
        },
        comment: '香を渡して銀を取りました。２筋も端も閉まっています。次は△１四歩と打ち、前へ出てきた先手の香を取りにいきます。',
        commentEn:
          'Gote gave a lance for a silver, and both the second file and the edge are closed. Next, drop a pawn with △1四歩 to go after the advanced lance.',
      },
      {
        kind: 'alt',
        slip: true,
        moves: '2f2e 2d2e 2h2e P*2c',
        notes: {
          0: '▲２五銀。銀が前へ出て、２四の歩のすぐ前に立ちました。',
          1: '△同歩。歩で銀を取りました。',
          2: '▲同飛。飛車が出てきましたが、先手が取り返せたのは歩だけです。',
          3: '△２三歩。飛車に入られないように、持ち歩で入口を閉めます。',
        },
        notesEn: {
          0: '▲2五銀 steps forward and lands right in front of the pawn on 2d.',
          1: '△同歩 takes the silver with a pawn.',
          2: '▲同飛 brings the rook out, but Sente got only a pawn back.',
          3: '△2三歩 closes the door with a pawn from the hand, so the rook cannot enter.',
        },
        asks: {
          1: '銀が前へ出てきました。その正面にいるのは、どちらの駒でしょうか？',
          3: '今度は飛車が前へ出てきました。入ってこられる場所を、いちばん安い駒で閉めてください。',
        },
        asksEn: {
          1: 'The silver has stepped forward. Whose piece is standing right in front of it?',
          3: 'Now the rook has come out. Close the square where it could break in, using your cheapest piece.',
        },
        comment: '銀を一枚得しました。攻めの主役が消えたので、棒銀はもう続きません。次は玉を囲い、得した銀を足してから反撃します。',
        commentEn:
          'Gote is a silver ahead, and without its leader the Climbing Silver attack is over. Next, castle the king and add the extra silver before striking back.',
      },
    ],
  },
}
