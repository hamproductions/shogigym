export default {
  id: 'ishida-vs-ibisha--honkumi',
  title: '石田流本組み対居飛車：桂と角をそろえて攻める',
  titleEn: 'Full Ishida vs Static Rook: Knight and Bishop Join the Rook',
  myStrategy: 'ishida',
  opponentStrategy: 'ibisha',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '石田流本組みと居飛車の基本配置をもとに、序盤の候補手はやねうら王の新ペタショック定跡（MIT）を参照。８筋と６筋の応酬は合法手とエンジンで検証して独自に構成し、解説は書き下ろし。',
  goalFormation:
    '石田流本組みから桂を６五へ跳ね、７三で成り捨てた。７筋の歩が７四まで進み、９七の角が６四へ出て８二の飛車に当たっている。先手玉は２八の美濃囲いにいる。',
  goalLabel: '組み上げた桂、歩、角を順番に使って攻める',
  ideas: [
    {
      ja: '自分の歩が角の道をふさいでいたら、角を端へ出して別の斜めの線で使います。角のいた側に桂の跳ねる場所も残り、眠っていた二枚が続けて働き始めます。',
      en: 'When your own pawn shuts in your bishop, bring the bishop out to the edge and use another diagonal. The knight keeps a free square to jump to, so two sleeping pieces wake up one after the other.',
    },
    {
      ja: '相手の角が奥でじっとしているときは、斜めの線の途中にいるあなたの駒がどくのを待っています。桂を跳ねる前に、その後ろの香まで見通されないかを確かめます。',
      en: 'A quiet bishop deep in their camp is waiting for your piece on its diagonal to move. Before your knight jumps, check whether the line behind it runs all the way to your lance.',
    },
    {
      ja: '前へ跳ねた桂が銀に追われても、桂は後ろへ戻れません。取られるのを待たず、歩を取りながら飛車に当たるマスへ成り捨てます。同じ一枚を渡すなら、相手にも一手使わせます。',
      en: 'A knight chased by a silver cannot go back. Do not wait to lose it: take a pawn with promotion on a square that hits their rook. If the piece must go, make it cost them a move.',
    },
  ],
  goalSfen: 'ln3ksnl/1r2g1g2/5pbp1/psPBp1p1p/1p7/P1R6/1P1SPPPPP/6SK1/L2G1G1NL w 2Pnp 1',
  rootComment:
    '石田流本組みは、飛車、角、桂を７筋の近くに集める攻めの形です。飛車は７六、角は９七、桂は７七に置き、玉は反対側に囲います。まず後手の８筋の攻めを止めながら形を作り、組み上がったら６筋の歩をぶつけます。',
  rootCommentEn:
    'The full Ishida formation gathers the rook, bishop and knight near the seventh file: rook on 7f, bishop on 9g, knight on 7g, with the king castled on the other side. Sente first stops Gote’s eighth-file attack while building this shape, then opens the fight with the pawn on the sixth file.',
  line: {
    moves: '7g7f 3c3d 7f7e 8c8d 2h7h 8d8e',
    notes: {
      0: '▲７六歩。角の道を開けます。この歩が、あとで攻めの先頭にもなります。',
      1: '△３四歩。後手も角の道を開けました。',
      2: '▲７五歩。７六を空けて、飛車が入る場所を作ります。',
      3: '△８四歩。後手は飛車を元の筋に置いたまま、８筋から攻めます。',
      4: '▲７八飛。歩の後ろに飛車を回します。次に７六へ上がる準備です。',
      5: '△８五歩。次に△８六歩と突いて、飛車を前へ出す狙いです。',
    },
    notesEn: {
      0: '▲7六歩 opens the bishop. This pawn will also lead the attack later.',
      1: '△3四歩 opens Gote’s bishop.',
      2: '▲7五歩 clears 7f, where the rook will stand.',
      3: '△8四歩 keeps Gote’s rook on its own file and prepares an eighth-file attack.',
      4: '▲7八飛 swings the rook behind the pawn, ready to rise to 7f.',
      5: '△8五歩 plans △8六歩 next, which would bring Gote’s rook forward.',
    },
    branches: [
      {
        kind: 'main',
        moves: '7h7f',
        notes: {
          0: '▲７六飛。飛車が横に利いて８六を守ります。後手が△８六歩と来ても、飛車先を破られません。７五の歩も後ろから支えます。',
        },
        notesEn: {
          0: '▲7六飛 guards 8f sideways, so △8六歩 no longer breaks through. The rook also supports the pawn on 7e from behind.',
        },
        asks: {
          0: '後手は次に８筋を突破しようとしています。攻めの形を崩さず、横の利きで受けてください。',
        },
        asksEn: {
          0: 'Gote wants to break through on the eighth file next. Stop it with sideways control, without spoiling your attacking shape.',
        },
        branches: [
          {
            kind: 'main',
            moves: '5a4b 6g6f 4a3b 5i4h 6a5b 4h3h 7a6b 3h2h 2b3c 3i3h 5c5d 7i6h 1c1d 6h6g 9c9d 9g9f 6c6d 8h9g 6b6c 8i7g 4b4a 6f6e',
            notes: {
              1: '▲６六歩。角の道を閉じます。飛車が前に出て８八の角の守りが減ったので、交換を避けて形を作る時間をもらいます。',
              3: '▲４八玉。飛車がどいた右側へ玉を運び始めます。戦いは反対側で起きるからです。',
              5: '▲３八玉。もう一歩、戦場から離れます。',
              7: '▲２八玉。美濃囲いで玉が入る場所に着きました。',
              9: '▲３八銀。玉の横に銀を置き、４九の金とつなげます。少ない手数で横からの攻めに強くなります。',
              11: '▲６八銀。次に６七へ上がり、飛車と６六の歩を守ります。△６五歩とぶつけられるまでに二手あるので、間に合います。',
              13: '▲６七銀。７六の飛車と６六の歩を一枚で守ります。これで角が別の場所へ動いても、中央が崩れません。',
              15: '▲９六歩。角が出ていく９七を空けます。',
              17: '▲９七角。自分の歩で止まっていた角が、８六に利くようになりました。７七も空いたままなので、桂の場所が残ります。',
              18: '△６三銀。先手が６筋でぶつけてくるのに備え、６四の歩を支えました。',
              19: '▲７七桂。６五と８五に利かせます。飛車、角、桂がそろい、石田流本組みの完成です。',
              20: '△４一玉。戦いになりそうな６筋から、玉を離しました。',
              21: '▲６五歩。桂が後ろにいるので、強くぶつけられます。取られたら、桂が歩を取りながら前へ跳べます。',
            },
            notesEn: {
              1: '▲6六歩 closes the bishop’s path. With the rook gone from 7h, the bishop on 8h has fewer protectors, so Sente avoids a trade and gains time to build.',
              3: '▲4八玉 starts the king toward the side the rook has left, away from the coming fight.',
              5: '▲3八玉 takes one more step away from the battle.',
              7: '▲2八玉 reaches the king’s place in the Mino castle.',
              9: '▲3八銀 stands beside the king and links with the gold on 4i. In few moves the castle is strong against attacks from the side.',
              11: '▲6八銀 will rise to 6g to protect the rook and the pawn on 6f. Gote needs two moves to play △6五歩, so there is time.',
              13: '▲6七銀 protects both the rook on 7f and the pawn on 6f. The center holds even after the bishop moves away.',
              15: '▲9六歩 clears 9g for the bishop.',
              17: '▲9七角 was stuck behind its own pawn and now covers 8f. It also leaves 7g free for the knight.',
              18: '△6三銀 supports the pawn on 6d before Sente attacks on the sixth file.',
              19: '▲7七桂 reaches 6e and 8e. Rook, bishop and knight are in place: the full Ishida formation is complete.',
              20: '△4一玉 steps away from the sixth file, where the fight will be.',
              21: '▲6五歩 can push hard because the knight stands behind it. If Gote takes, the knight jumps forward and wins a pawn.',
            },
            asks: {
              1: '角どうしが向かい合い、いつでも交換できます。形を作る時間をかせぐために、今は交換できないようにしてください。',
              13: '飛車は前に出ましたが、支える駒がありません。中央の歩も一緒に守れる場所へ、駒を動かしてください。',
              17: '自分の歩が、角の前をふさいでいます。桂の行き先も残しながら、この角を働かせてください。',
              19: '攻めの形まで、あと一枚です。６筋でも８筋でも戦いに加われる駒を用意してください。',
              21: '形が組み上がりました。跳ねる準備のできた駒が後押しする場所で、歩をぶつけてください。',
            },
            asksEn: {
              1: 'The bishops face each other and can be traded at any time. Rule that out for now, so you have time to build.',
              13: 'Your rook stands in front without support. Move a piece where it protects both the rook and the central pawn.',
              17: 'Your own pawn blocks your bishop. Put the bishop to work and still leave room for the knight.',
              19: 'One piece is missing from your attacking shape. Prepare something that can join a fight on the sixth or the eighth file.',
              21: 'Your formation is ready. Make pawn contact at a place backed by the piece that is ready to jump.',
            },
            branches: [
              {
                kind: 'main',
                moves: '6d6e',
                notes: {
                  0: '△同歩。歩を取りましたが、６五の歩を守る後手の駒はありません。',
                },
                notesEn: {
                  0: '△同歩 takes, but no Gote piece protects the pawn on 6e.',
                },
                comment:
                  '桂で歩を取り返せます。ただし桂が跳ねると、３三の角から９九の香まで道が通ります。もう一つの作戦は、６筋をそのままにして８筋で歩をぶつけることです。',
                commentEn:
                  'The knight can win the pawn back. But once it jumps, Gote’s bishop on 3c sees all the way to the lance on 9i. The other plan is to leave the sixth file alone and make contact on the eighth.',
                branches: [
                  {
                    kind: 'main',
                    moves: '7g6e',
                    notes: {
                      0: '▲６五桂。歩を取り返し、７三と５三に成る手を見せます。香は狙われますが、攻めのほうが速いと見ています。',
                    },
                    notesEn: {
                      0: '▲6五桂 wins the pawn back and threatens to promote on 7c or 5c. The lance is now exposed, but Sente’s attack is faster.',
                    },
                    asks: {
                      0: 'ぶつけた歩が取られました。この歩には守りがありません。後ろで待っていた駒を使ってください。',
                    },
                    asksEn: {
                      0: 'Your pawn was taken, and the piece that took it has no protector. Use the helper that was waiting behind.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '6c6d 6e7c+',
                        notes: {
                          0: '△６四銀。香を取るより先に、桂を追ってきました。桂は後ろへ戻れません。',
                          1: '▲７三桂成。どうせ取られるなら、歩を取って８二の飛車に当てます。後手はこの成桂を取るために一手使います。',
                        },
                        notesEn: {
                          0: '△6四銀 chases the knight before thinking about the lance. A knight can never step back.',
                          1: '▲7三桂成. The knight is lost anyway, so it takes a pawn and attacks the rook on 8b. Gote must spend a move capturing it.',
                        },
                        asks: {
                          1: '桂が追われましたが、桂は後ろへ戻れません。ただ取られるのを待たず、最後にひと仕事させてください。',
                        },
                        asksEn: {
                          1: 'Your knight is chased and cannot go back. Do not wait to lose it: let it do one last job.',
                        },
                        branches: [
                          {
                            kind: 'main',
                            moves: '6d7c 7e7d 7c8d 9g6d',
                            notes: {
                              0: '△同銀。桂を取ると、銀が７三へ呼び戻されました。',
                              1: '▲７四歩。その銀の頭に歩を進めます。７五が空いたので、９七の角の道も一気に開きました。',
                              2: '△８四銀。銀は歩から逃げましたが、角と飛車の間からどいてしまいました。',
                              3: '▲６四角。端で待っていた角が中央へ出て、８二の飛車に当たります。',
                            },
                            notesEn: {
                              0: '△同銀 takes the knight, and the silver is pulled back to 7c.',
                              1: '▲7四歩 pushes at that silver. It also empties 7e, so the bishop on 9g suddenly has a long open line.',
                              2: '△8四銀 dodges the pawn, but now nothing stands between Sente’s bishop and Gote’s rook.',
                              3: '▲6四角. The bishop that waited at the edge jumps to the center and attacks the rook on 8b.',
                            },
                            asks: {
                              1: '銀が呼び戻されました。その銀に当てながら、端の角の道も開けてください。一手で二つの仕事をします。',
                              3: '長い斜めの道が開き、銀も横へどきました。眠っていた駒を戦いの中心へ送ってください。',
                            },
                            asksEn: {
                              1: 'The silver was pulled back. Attack it and open the line of your edge bishop too: one move, two jobs.',
                              3: 'The long diagonal is open and the silver has stepped aside. Send your sleeping piece into the middle of the fight.',
                            },
                            comment:
                              '桂を渡して歩を二枚取り、攻め駒が前へ出ました。損得はほぼ互角です。△６二飛と角に当ててきたら、▲６五歩と打って角を支えます。飛車がほかの場所へ逃げたら、▲７三歩成と歩を成って攻めます。',
                            commentEn:
                              'Sente gave a knight for two pawns, and the attackers have moved up. The game is about even. If △6二飛 attacks the bishop, support it by dropping ▲6五歩. If the rook runs elsewhere, promote a pawn with ▲7三歩成.',
                          },
                          {
                            kind: 'alt',
                            slip: true,
                            moves: '8a7c 7e7d P*7e 7d7c+ 6d7c 7f7e',
                            notes: {
                              0: '△同桂。桂で取りました。すると銀は６四に残ったままです。',
                              1: '▲７四歩。桂の頭に当たり、角の道も開いて６四の銀に当たります。一手で二つの駒を狙いました。',
                              2: '△７五歩。角の道をふさぎ、飛車にも当ててきました。後手の工夫した受けです。',
                              3: '▲７三歩成。角が使えなくても、桂は取れます。成った歩（と金）が８二の飛車にも当たります。',
                              4: '△同銀。飛車を守るために、と金を取りました。△７六歩と飛車を取り合っても、先手のと金が残って後手が苦しい形です。',
                              5: '▲７五飛。飛車に当たっていた歩を取り、７筋の道を広く開けます。',
                            },
                            notesEn: {
                              0: '△同桂 takes with the knight, so the silver stays on 6d.',
                              1: '▲7四歩 attacks the knight and also opens the bishop’s line to the silver on 6d. One move, two targets.',
                              2: '△7五歩 blocks the bishop and attacks the rook. It is a clever defense.',
                              3: '▲7三歩成. The bishop is blocked, but the knight still falls. The promoted pawn, a tokin, attacks the rook on 8b too.',
                              4: '△同銀 removes the tokin to save the rook. If Gote trades rooks with △7六歩 instead, Sente’s tokin survives in the camp.',
                              5: '▲7五飛 takes the pawn that was attacking the rook and opens the seventh file.',
                            },
                            asks: {
                              1: '前に出た桂と、残った銀に注目してください。歩を一つ動かして、両方を困らせます。',
                              3: '一つの道はふさがれました。まだ取れる駒が目の前に残っています。',
                              5: '後手の歩があなたの飛車に当たっています。その歩に守りがあるか確かめてください。',
                            },
                            asksEn: {
                              1: 'Look at the knight that came forward and the silver left behind. One pawn step can trouble both.',
                              3: 'One line is blocked, but something is still there to be taken right in front of you.',
                              5: 'A pawn attacks your rook. Check whether anything protects that pawn.',
                            },
                            comment: '渡した桂を取り返し、歩も多く取りました。７五の飛車が７三の銀をにらんでいます。次は▲７四歩と打って、銀をさらに攻めます。',
                            commentEn:
                              'Sente won the knight back and collected extra pawns. The rook on 7e bears down on the silver on 7c. Next, drop a pawn with ▲7四歩 to press it further.',
                          },
                        ],
                      },
                      {
                        kind: 'alt',
                        moves: '3c9i+ 6e7c+ 8a7c 7e7d 6c7d 7f7d',
                        notes: {
                          0: '△９九角成。香を取って馬を作りました。でも、その馬は戦場から遠い隅にいます。',
                          1: '▲７三桂成。香は気にせず攻めます。歩を取り、飛車に当てました。',
                          2: '△同桂。後手は成桂を取りました。',
                          3: '▲７四歩。桂の真上に歩を進めます。桂はこの歩を取れません。',
                          4: '△同銀。桂を助けるために、銀で歩を取りました。',
                          5: '▲同飛。飛車で銀を取り、７三の桂にも当てます。７五が空いたので、９七の角も５三まで見通しています。',
                        },
                        notesEn: {
                          0: '△9九角成 takes the lance and makes a horse. But that horse now stands in a corner, far from the fight.',
                          1: '▲7三桂成 ignores the lance and attacks: it takes a pawn and hits the rook.',
                          2: '△同桂 takes the promoted knight.',
                          3: '▲7四歩 advances right in front of the knight, which cannot capture it.',
                          4: '△同銀 takes the pawn to save the knight.',
                          5: '▲同飛 takes the silver and attacks the knight on 7c. With 7e empty, the bishop on 9g also sees as far as 5c.',
                        },
                        asks: {
                          1: '香を取られましたが、後手の角は隅へ行きました。守りに戻らず、前へ出た駒でもう一押ししてください。',
                          3: '後手の桂が前へ出てきました。桂が取れない場所から、安い駒で攻めてください。',
                          5: '銀が歩を取って前へ出ました。その銀に守りがあるか確かめてください。',
                        },
                        asksEn: {
                          1: 'You lost a lance, but Gote’s bishop went into the corner. Do not turn back: push on with your advanced piece.',
                          3: 'Gote’s knight has come forward. Attack it with a cheap piece from a square it cannot capture.',
                          5: 'The silver took your pawn and came forward. Check whether it is protected.',
                        },
                        comment:
                          '香と桂を渡して銀と歩を取り、飛車と角が後手陣に向かっています。後手の馬は守りに間に合いません。次は７三の桂を取って、飛車を成ることを狙います。',
                        commentEn:
                          'Sente gave a lance and a knight for a silver and pawns, and the rook and bishop now point into Gote’s camp. Gote’s horse is too far away to defend. Next, aim to take the knight on 7c and promote the rook.',
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    moves: '8g8f 8e8f 9g8f P*8e',
                    notes: {
                      0: '▲８六歩。もう一つの作戦です。角と飛車が利いている８六で、後手の飛車先の歩にぶつけます。',
                      1: '△同歩。後ろに飛車がいるので、強く取ってきました。',
                      2: '▲同角。飛車は７六に残し、角の守り役にします。△同飛と角を取られても、▲同飛と取り返せます。',
                      3: '△８五歩。取った歩をすぐに打ち、角を追ってきました。この歩は８二の飛車に守られています。',
                    },
                    notesEn: {
                      0: '▲8六歩 is the other plan. It meets Gote’s rook pawn on 8f, a square that Sente’s bishop and rook both cover.',
                      1: '△同歩 captures boldly, with the rook behind the pawn.',
                      2: '▲同角 keeps the rook on 7f as the bishop’s protector. If △同飛 takes the bishop, ▲同飛 takes the rook.',
                      3: '△8五歩 drops the pawn at once to chase the bishop. The rook on 8b protects it.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '8f9g 3a4b P*6d 6c7b 6g5f',
                        notes: {
                          0: '▲９七角。角は元の場所へ戻ります。８筋の歩を一枚持ち駒にしたので、一回りして得が残りました。',
                          1: '△４二銀。後手は玉の守りを固めました。',
                          2: '▲６四歩。手に入れた歩を、６三の銀の頭に打ちます。△同銀と取れば、銀は守りから離れます。',
                          3: '△７二銀。銀は後ろへ下がりました。',
                          4: '▲５六銀。６五の歩を狙います。後手の銀が下がったので、この歩を守る駒はいません。',
                        },
                        notesEn: {
                          0: '▲9七角 goes back where it came from, but Sente now has a pawn in hand. The round trip gained something.',
                          1: '△4二銀 strengthens the king’s defense.',
                          2: '▲6四歩 drops that pawn right in front of the silver on 6c. If △同銀 takes it, the silver leaves its defensive post.',
                          3: '△7二銀 steps back.',
                          4: '▲5六銀 targets the pawn on 6e. With Gote’s silver driven back, nothing protects it.',
                        },
                        asks: {
                          0: '歩で追われました。この歩を取れる駒もありますが、取ったあとに何が起きるかを先に読んでください。',
                          2: '８筋で歩が一枚手に入りました。後手の守りの銀を困らせる使い方を探してください。',
                          4: '後手の銀が下がり、６筋に守りのない歩が残りました。それを取りに行く駒を前へ出してください。',
                        },
                        asksEn: {
                          0: 'A pawn chases your piece. Something of yours could take that pawn, but first read what happens next.',
                          2: 'You gained a pawn on the eighth file. Use it to bother the silver that defends Gote’s camp.',
                          4: 'Gote’s silver went back and left an unprotected pawn on the sixth file. Send a piece forward to win it.',
                        },
                        comment:
                          '６四の歩が後手の駒をじゃまし、５六の銀は６五の歩を取りに行けます。桂を跳ねていないので、９九の香も安全です。次は▲６五銀か▲６五桂で歩を取り返します。',
                        commentEn:
                          'The pawn on 6d cramps Gote, and the silver on 5f is ready to win the pawn on 6e. The knight has not jumped, so the lance on 9i is still safe. Next, take the pawn with the silver or the knight.',
                      },
                      {
                        kind: 'deviation',
                        moves: '7g8e 8b8e',
                        punishNote: '▲８五桂と歩を取ると、△同飛と桂を取られます。この歩は８二の飛車に守られていたので、桂と歩の交換で大きな損です。',
                        punishNoteEn:
                          '▲8五桂 takes the pawn, but △同飛 takes the knight. The rook on 8b was protecting that pawn, so Sente has lost a knight for a pawn.',
                        notes: {
                          0: '▲８五桂。目の前の歩を取りましたが、後ろの飛車を見落としています。',
                          1: '△同飛。桂を取って飛車が前へ出ました。７七が空き、９九の香も３三の角に狙われています。',
                        },
                        notesEn: {
                          0: '▲8五桂 grabs the pawn and overlooks the rook behind it.',
                          1: '△同飛 takes the knight and brings the rook forward. With 7g empty, the lance on 9i is also exposed to the bishop on 3c.',
                        },
                        comment: '打たれた歩がただに見えたら、同じ筋の奥まで見ます。飛車や香が後ろにいれば、その歩は守られています。',
                        commentEn: 'When a dropped pawn looks free, look down the whole file. If a rook or lance stands behind it, the pawn is protected.',
                      },
                    ],
                  },
                ],
              },
              {
                kind: 'alt',
                moves: '3a4b 6e6d 6c7b 6g5f 8b8d 5f6e',
                notes: {
                  0: '△４二銀。ぶつかった歩を放っておき、玉を固めました。',
                  1: '▲６四歩。先手から歩を取り込みます。６三の銀にも当たります。',
                  2: '△７二銀。銀は下がりました。△同銀なら、守りの銀が前へ引き出されます。',
                  3: '▲５六銀。６四の歩を支えに行きます。前へ出た歩は、応援がないと取られてしまいます。',
                  4: '△８四飛。飛車が横から６四の歩を狙ってきました。',
                  5: '▲６五銀。歩の真後ろに銀が着きました。飛車で歩を取られても、銀で飛車を取れます。',
                },
                notesEn: {
                  0: '△4二銀 leaves the pawn contact alone and strengthens the king.',
                  1: '▲6四歩 captures first and attacks the silver on 6c.',
                  2: '△7二銀 retreats. Taking back with the silver would pull it out of the defense.',
                  3: '▲5六銀 goes to support the pawn on 6d. An advanced pawn is lost if no helper arrives.',
                  4: '△8四飛 attacks the pawn on 6d from the side.',
                  5: '▲6五銀 stands right behind the pawn. If the rook takes it, the silver takes the rook.',
                },
                asks: {
                  1: '後手はぶつかった歩に答えませんでした。今度はあなたに選ぶ権利があります。得になるほうを選んでください。',
                  3: '歩が敵陣のすぐ前まで進みました。取られないように、応援を近づけてください。',
                  5: '飛車が横から歩を狙っています。歩を守りながら、攻め駒をもう一歩前へ出してください。',
                },
                asksEn: {
                  1: 'Gote did not answer the pawn contact, so the choice is yours. Pick the one that gains something.',
                  3: 'Your pawn stands right in front of Gote’s camp. Bring a helper closer before it is lost.',
                  5: 'A rook attacks your pawn from the side. Protect it with a move that also brings an attacker forward.',
                },
                comment: '歩を一枚得し、６四の歩と６五の銀が後手陣を押さえ込んでいます。次は▲７四歩とぶつけ、飛車と角も攻めに参加させます。',
                commentEn:
                  'Sente is a pawn ahead, and the pawn on 6d with the silver on 6e holds Gote’s camp down. Next, push ▲7四歩 to bring the rook and bishop into the attack.',
              },
            ],
          },
          {
            kind: 'alt',
            slip: [0, 2],
            moves: '8e8f 8g8f 8b8f 7f8f 2b8h+ 7i8h',
            notes: {
              0: '△８六歩。先手の受けを確かめずに突いてきました。',
              1: '▲同歩。まず歩を取ります。',
              2: '△同飛。いつもの歩の交換のつもりですが、８六には先手の飛車が横から利いています。',
              3: '▲同飛。飛車をただで取りました。７六に上がっておいた手が、そのまま罠になっています。',
              4: '△８八角成。後手はあわてて角を交換してきました。',
              5: '▲同銀。角を取り返します。飛車一枚の得はそのままです。',
            },
            notesEn: {
              0: '△8六歩 pushes without checking Sente’s defense.',
              1: '▲同歩 takes the pawn first.',
              2: '△同飛 looks like the usual pawn trade, but Sente’s rook covers 8f from the side.',
              3: '▲同飛 takes a rook for free. The earlier move to 7f had set this trap all along.',
              4: '△8八角成 trades bishops in a panic.',
              5: '▲同銀 recaptures, and Sente stays a full rook ahead.',
            },
            asks: {
              1: '取れる駒は二枚あります。安いほうで取り、後手の飛車が続いて来たらどうなるかも読んでください。',
              3: '後手の飛車が飛び込んできました。そのマスに、あなたの駒がどこから利いているか見渡してください。',
              5: '大きく得をした直後です。油断せず、取られた駒を取り返してください。',
            },
            asksEn: {
              1: 'Two of your pieces can take. Use the cheaper one, and picture what happens if Gote’s rook follows.',
              3: 'Gote’s rook has jumped in. Look around the board: which of your pieces reaches that square?',
              5: 'You have just won something big. Stay alert and take back what was taken.',
            },
            comment: '飛車を丸ごと得しました。次は▲８一飛成と桂を取り、龍を作れます。▲８二飛成だと７一の銀に取られるので注意してください。',
            commentEn:
              'Sente is a whole rook ahead. Next, ▲8一飛成 takes the knight and makes a dragon. Do not stop at 8b, because the silver on 7a could capture there.',
          },
          {
            kind: 'alt',
            moves: '2b8h+ 7i8h B*4e 7f6f 4e2g+ 7e7d 7c7d B*5e',
            notes: {
              0: '△８八角成。先手の陣形ができる前に、角を交換してきました。',
              1: '▲同銀。角を取り返します。８筋の守りにも銀が加わりました。',
              2: '△４五角。６七と２七の両方で成る手を狙っています。',
              3: '▲６六飛。飛車を一つ横へ動かして６七を守ります。８六への横の利きも残っています。',
              4: '△２七角成。後手は残ったほうに成りました。両方は守れないので、先手は代わりに攻める番をもらいます。',
              5: '▲７四歩。歩を一枚突き捨てます。後手の歩が動けば、７三に穴が空きます。',
              6: '△同歩。取らないと、歩に成り込まれます。これで８二の飛車への斜めの道が開きました。',
              7: '▲５五角。８二の飛車と１一の香を同時に狙います。先に突き捨てた歩が、この道を作りました。',
            },
            notesEn: {
              0: '△8八角成 trades bishops before Sente’s formation is ready.',
              1: '▲同銀 recaptures, and the silver also helps guard the eighth file.',
              2: '△4五角 threatens to promote on both 6g and 2g.',
              3: '▲6六飛 slides one square to protect 6g, and the rook still covers 8f sideways.',
              4: '△2七角成 promotes on the other side. Sente cannot guard both, so Sente takes the free move to attack.',
              5: '▲7四歩 gives up a pawn. If Gote’s pawn moves, a hole appears on 7c.',
              6: '△同歩 has to take, or the pawn promotes. A diagonal toward the rook on 8b is now open.',
              7: '▲5五角 attacks the rook on 8b and the lance on 1a together. The pawn given up earlier opened this line.',
            },
            asks: {
              1: '角を取られました。取り返しながら、後手の飛車が狙う筋に守りを近づけてください。',
              3: '後手の角は二か所で成ろうとしています。困るのは玉に近い中央のほうです。８筋の守りも残したまま、そこを守ってください。',
              5: '後手が馬を作る間に、攻める番が来ました。後手の飛車へ続く斜めの道を開けてください。',
              7: '道が開きました。手に入れた駒を、二つの駒に当たる場所へ使ってください。',
            },
            asksEn: {
              1: 'Your bishop was taken. Take back, and bring a guard closer to the file Gote’s rook is aiming at.',
              3: 'Gote’s bishop wants to promote in two places. The one near the center hurts more. Guard it, and keep the eighth file covered too.',
              5: 'Gote spent a move making a horse, so it is your turn to attack. Open a diagonal that leads to Gote’s rook.',
              7: 'The line is open. Use the piece you won where it hits two targets.',
            },
            comment:
              '後手には馬がありますが、先手の角も飛車と香を狙っていて、形勢はほぼ互角です。△２二銀と受けられたら、▲３六歩と突いて２七の馬の動きを狭くします。',
            commentEn:
              'Gote has a horse, but Sente’s bishop attacks the rook and lance, so the game is about even. If Gote answers △2二銀, play ▲3六歩 to give the horse on 2g less room.',
          },
        ],
      },
      {
        kind: 'deviation',
        moves: '6g6f 8e8f 8g8f 8b8f 5i4h 8f8g+',
        punishNote: '▲６六歩を先に突くと、△８六歩▲同歩△同飛と飛車に出られます。７八の飛車は８六に利いていないので、次の△８七飛成を止められません。',
        punishNoteEn: 'If ▲6六歩 comes first, Gote plays △8六歩, ▲同歩, △同飛. The rook on 7h does not reach 8f, and △8七飛成 follows.',
        notes: {
          0: '▲６六歩。角の交換は防ぎましたが、今急ぐのは８筋の受けでした。',
          1: '△８六歩。守りが間に合わないうちに突いてきます。',
          2: '▲同歩。取らないと、歩に成り込まれます。',
          3: '△同飛。飛車が前へ出て、次に８七で成ろうとしています。',
          4: '▲４八玉。玉を動かしても、８七は守れません。',
          5: '△８七飛成。龍ができ、飛車と角の両方が狙われました。',
        },
        notesEn: {
          0: '▲6六歩 prevents a bishop trade, but the urgent job was the eighth file.',
          1: '△8六歩 strikes before the defense is in place.',
          2: '▲同歩 has to take, or the pawn promotes.',
          3: '△同飛 brings the rook forward, ready to promote on 8g.',
          4: '▲4八玉 moves the king, which does nothing for 8g.',
          5: '△8七飛成 makes a dragon that attacks both the rook and the bishop.',
        },
        comment: '形を作る順番より、相手が次に突破できる場所を先に見ます。飛車を７六へ上げておけば、８筋は横から守れました。',
        commentEn:
          'Before following your plan, see where the opponent can break through next. With the rook on 7f first, the eighth file is guarded from the side.',
      },
    ],
  },
}
