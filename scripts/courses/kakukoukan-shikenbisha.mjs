export default {
  id: 'shikenbisha-vs-ibisha--kakukoukan',
  title: '角交換四間飛車：すき間を埋めてから左の銀を出す',
  titleEn: 'Bishop-Exchange Fourth File Rook: Close the Gaps, Then Send the Silver',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'ibisha',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '角交換四間飛車の標準的な駒組みを題材に、候補手を新ペタショック定跡（MIT）と照合し、合法手・エンジンで検証した独自の比較教材。日々頓死の記事 https://hibitonshi.com/kakukoukan-shiken/ は戦法の概念を確認する参考資料で、記事の図・分岐構成・文章は使用していない。',
  goalFormation:
    '先手は玉を２八、銀を３八、金を５八と７八に置いて、角を打ち込まれる隙を減らした。６筋の歩を交換してから飛車を６九へ引き、左の銀が６六まで安全に出ている。おたがいに角を持ったまま、次の戦いに備えている。',
  goalLabel: '隙を埋めて、左の銀を６六へ出す',
  ideas: [
    {
      ja: '角交換を自分からするなら、先に玉を中央から離します。角を打たれて王手になる心配が減ります。交換のあとは、角のいたマスを自分の銀の通り道に使います。',
      en: 'If you are the one trading bishops, move your king off the center first, so drops with check are less of a worry. Then use the square your bishop left as a road for your silver.',
    },
    {
      ja: '角を持ち合うと、相手はあなたの駒ではなく、駒と駒の間の空いたマスを見ています。銀を上げたら、その後ろを金で埋めて、打ち込めるマスを先に減らします。',
      en: 'With bishops in hand, they are studying the gaps between your pieces. When a silver goes up, fill the space behind it with a gold before they find a square to drop on.',
    },
    {
      ja: '銀の通り道を空けるために歩をぶつけたら、取った相手の歩が次にどこへ利くかを見ます。空いたマスへ銀を急ぐと、その歩に取られます。先に歩を片づけてから銀を出します。',
      en: 'When you push a pawn to clear a road for your silver, look at what the capturing pawn now attacks. Often it is the square you cleared, so deal with that pawn before the silver steps in.',
    },
    {
      ja: '角が二か所で成ろうとしてきたら、あわてずに今ある守りを数えます。片方がもう守られていれば、残った片方に一手使うだけで足ります。',
      en: 'When a bishop threatens to promote in two places, count the guards you already have. If one place is covered, a single move for the other is enough.',
    },
  ],
  goalSfen: 'ln5nl/1r2ggk2/p3spsp1/2ppp1p1p/1p7/2PSP3P/PP3PPP1/2G1G1SK1/LN1R3NL w BPb 1',
  rootComment:
    '四間飛車は、飛車を左から４筋目に置く戦法です。ここでは角の道を開けたまま飛車を動かし、自分から角を交換します。おたがいに角を持つと、駒の間の空いたマスが角を打ち込まれる場所になります。左の銀と金でその隙間を埋め、相手が先に隙を見せたら、すぐに角を打ちます。',
  rootCommentEn:
    'Fourth File Rook puts the rook on the fourth file from the left. In this version Sente leaves the bishop’s diagonal open and starts the bishop trade. With a bishop in each hand, every empty square between the pieces is a landing spot. Sente closes those gaps with the left silver and gold, and drops the bishop as soon as Gote leaves a gap first.',
  line: {
    moves: '7g7f 3c3d 2h6h',
    asks: {
      2: 'この戦法では、角の道を閉じずに角の交換を歓迎します。その方針のまま、攻めの主役を左側へ移してください。',
    },
    asksEn: {
      2: 'This strategy keeps the diagonal open and welcomes a bishop trade. Stay with that plan and move your main attacker to the left side.',
    },
    notes: {
      0: '▲７六歩。角の前を開けます。この戦法では、この斜めの道をずっと開けたままにします。',
      1: '△３四歩。後手も角の道を開け、角どうしが向かい合いました。交換はどちらからでもできます。',
      2: '▲６八飛。飛車を左から４筋目に置きます。▲６六歩と角の道を閉じないので、角の交換はいつでも歓迎です。',
    },
    notesEn: {
      0: '▲7六歩 opens the bishop’s diagonal. In this strategy it stays open for the whole opening.',
      1: '△3四歩 opens Gote’s diagonal too. The bishops face each other, and either side can trade.',
      2: '▲6八飛 puts the rook on the fourth file from the left. Sente does not close the diagonal with ▲6六歩, so a bishop trade is always welcome.',
    },
    branches: [
      {
        kind: 'main',
        moves: '8c8d 5i4h 8d8e 8h2b+ 3a2b 7i8h',
        asks: {
          1: 'もうすぐ角を持ち合う戦いになります。その前に、王手をかけられやすい駒を動かしてください。',
          3: '準備ができました。相手を待たずに、自分から局面を動かしてください。',
          5: '後手は次に８筋を攻めてきます。角がいなくなった場所を使って、受けを用意してください。',
        },
        asksEn: {
          1: 'Soon both sides will hold a bishop. Before that, move the piece that is easiest to check.',
          3: 'You are ready. Do not wait for Gote. Start the action yourself.',
          5: 'Gote will attack the eighth file next. Use the space your bishop left to prepare a defense.',
        },
        notes: {
          0: '△８四歩。飛車の前の歩を伸ばし、８筋から攻めるつもりです。',
          1: '▲４八玉。角を持ち合うと、真ん中の玉は王手をかけられやすくなります。交換の前に動かします。',
          2: '△８五歩。次に△８六歩とぶつけ、飛車を前へ出すつもりです。',
          3: '▲２二角成。玉が動いたので、自分から交換します。角がいた８八は、次に左の銀が使います。',
          4: '△同銀。銀で角を取り返しました。これで双方が角を持っています。',
          5: '▲８八銀。８七の歩を後ろから支えて、△８六歩からの攻めに備えます。７八は、あとで金が入るために空けておきます。',
        },
        notesEn: {
          0: '△8四歩 advances the rook’s pawn to attack on the eighth file.',
          1: '▲4八玉. When both sides hold a bishop, a king in the center is easy to check. Sente moves it before the trade.',
          2: '△8五歩 plans △8六歩 next, to bring the rook forward.',
          3: '▲2二角成. The king has moved, so Sente starts the trade. The left silver will use the square the bishop left.',
          4: '△同銀 takes the bishop back. Now both sides hold one.',
          5: '▲8八銀 supports the pawn on 8g against △8六歩. The square 7h stays empty so that a gold can move in later.',
        },
        branches: [
          {
            kind: 'main',
            moves: '5a4b 4h3h 7a6b 3h2h 4b3b 3i3h 2b3c 4i5h 6a5b',
            asks: {
              5: '玉が隅に着きました。その横を守ってください。',
              7: '玉と真ん中の間が空いています。角を打たれないように、間をつないでください。',
            },
            asksEn: {
              5: 'Your king has reached its corner. Guard its side.',
              7: 'There is a gap between your king and the center. Link them, so that no bishop can be dropped there.',
            },
            notes: {
              0: '△４二玉。後手も玉を真ん中から離します。',
              1: '▲３八玉。玉をもう一歩、隅へ近づけます。飛車がいなくなった右側が玉の住まいになります。',
              2: '△６二銀。右の銀を中央へ使う準備です。',
              3: '▲２八玉。玉が隅に着きました。角を打たれても、すぐには王手になりにくい場所です。',
              4: '△３二玉。玉が２二の銀に近づき、守りが一枚増えました。',
              5: '▲３八銀。玉の横を固めます。左の銀は戦い、右の銀は玉のそばに残る、と役割を分けます。',
              6: '△３三銀。２四と４四に利かせ、角を打ち込まれる場所を減らしました。',
              7: '▲５八金。玉と真ん中の間を金でつなぎ、空いたマスを減らします。',
              8: '△５二金。後手も同じように、金で隙間を埋めました。',
            },
            notesEn: {
              0: '△4二玉 moves Gote’s king off the center too.',
              1: '▲3八玉 takes the king one step closer to the corner. The side the rook left becomes its home.',
              2: '△6二銀 prepares to use the right silver in the center.',
              3: '▲2八玉 reaches the corner, where a bishop drop rarely gives check.',
              4: '△3二玉 comes next to the silver on 2b, which now has one more protector.',
              5: '▲3八銀 guards the king’s side. The left silver will fight, and the right one stays with the king.',
              6: '△3三銀 covers 2d and 4d, leaving fewer places for a bishop drop.',
              7: '▲5八金 links the king with the center and leaves fewer empty squares.',
              8: '△5二金 fills a gap with a gold in the same way.',
            },
            branches: [
              {
                kind: 'main',
                moves: '6i7h 4a4b 8h7g 1c1d 1g1f 5c5d 5g5f 6c6d',
                asks: {
                  0: '左側には、まだ角を打ち込まれるマスがあります。銀の後ろを一枚で埋めてください。',
                  2: '後手は△８六歩から歩を交換したがっています。そのマスに利きを足してください。',
                  4: '形はほとんど完成です。金や銀は動かさず、端に玉の逃げ道を作りながら一手待ってください。',
                },
                asksEn: {
                  0: 'There are still squares on the left where a bishop could land. Fill the space behind your silver with one piece.',
                  2: 'Gote would like to trade a pawn with △8六歩. Add control of that square.',
                  4: 'Your formation is almost ready. Wait one move without touching a gold or a silver, and give your king a way out at the edge.',
                },
                notes: {
                  0: '▲７八金。８七、７七、６七を一枚で守ります。角を打たれるマスが減り、銀が前へ出ても後ろに金が残ります。',
                  2: '▲７七銀。８六に利かせて、飛車の前の歩の交換を防ぎます。銀は次に６六へ出ることも考えています。',
                  4: '▲１六歩。端を突いて玉の逃げ道を作ります。形を崩さずに一手待つ手でもあります。',
                  6: '▲５六歩。５五に利かせて、後手の銀が中央へ出てくるのを抑えます。',
                  7: '△６四歩。６五に利かせて、先手の飛車がいる６筋の動きを抑えました。',
                },
                notesEn: {
                  0: '▲7八金 guards 8g, 7g and 6g with one piece. Fewer squares are open to a bishop, and the gold stays behind when the silver advances.',
                  2: '▲7七銀 covers 8f and stops the rook-pawn trade. The silver also thinks about 6f next.',
                  4: '▲1六歩 gives the king a way out. It is also a waiting move that keeps the formation intact.',
                  6: '▲5六歩 covers 5e, so Gote’s silver cannot easily enter the center.',
                  7: '△6四歩 covers 6e and holds back Sente’s play on the sixth file, where the rook stands.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '6g6f 6b5c 6f6e',
                    asks: {
                      0: '攻めの駒が前へ出る道は、まだふさがっています。飛車のいる筋で、戦いの準備を始めてください。',
                      2: '銀の出たい場所がふさがっています。そこを空けながら、後手の駒にぶつけてください。',
                    },
                    asksEn: {
                      0: 'The road for your attacking silver is still closed. Start preparing a fight on the file where your rook stands.',
                      2: 'Something blocks the square your silver wants. Clear it, and run into one of Gote’s pieces at the same time.',
                    },
                    notes: {
                      0: '▲６六歩。飛車の前の歩を伸ばし、６筋で戦う準備をします。',
                      1: '△５三銀。６四の歩を銀で支えました。',
                      2: '▲６五歩。歩をぶつけて、銀のために６六を空けます。この歩は飛車が後ろから支えています。',
                    },
                    notesEn: {
                      0: '▲6六歩 advances the pawn in front of the rook to prepare a fight on the sixth file.',
                      1: '△5三銀 supports the pawn on 6d.',
                      2: '▲6五歩 makes contact and clears 6f for the silver. The rook supports this pawn from behind.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '6d6e',
                        notes: { 0: '△同歩。後手が歩を取りました。この歩は、空いたばかりの６六に利いています。' },
                        notesEn: { 0: '△同歩 takes the pawn. From 6e it covers 6f, the square Sente cleared a move ago.' },
                        branches: [
                          {
                            kind: 'main',
                            moves: '6h6e P*6d 6e6i 7c7d 7g6f',
                            asks: {
                              0: '銀の行き先は空きました。でも、相手の歩がそこに利いています。銀より先に、何を片づけますか？',
                              2: '大きな駒が追われました。角を打ち込まれにくいように、いちばん下の段を横に見張れる場所まで帰ってください。',
                              4: '邪魔な歩はもうありません。最初から出たかった場所へ、攻めの駒を進めてください。',
                            },
                            asksEn: {
                              0: 'The square for your silver is empty, but an enemy pawn covers it. What do you clear away before the silver moves?',
                              2: 'Your big piece is being chased. Bring it home to where it watches the bottom rank sideways, so that a bishop is harder to drop there.',
                              4: 'The pawn in the way is gone. Move your attacker to the square it wanted from the start.',
                            },
                            notes: {
                              0: '▲同飛。先に歩を取り返します。６六に利いていた歩がなくなりました。',
                              1: '△６四歩。手に入れた歩を打って、飛車を追い返しに来ました。',
                              2: '▲６九飛。いちばん下の段まで引きます。下の段を横に見張れるので、角を打ち込まれる場所が減ります。',
                              3: '△７四歩。桂が跳ねる場所を空けました。',
                              4: '▲６六銀。今度は６六に利く歩がないので、銀が安全に前へ出られました。',
                            },
                            notesEn: {
                              0: '▲同飛 wins the pawn back first. Nothing covers 6f any more.',
                              1: '△6四歩 drops the captured pawn to chase the rook away.',
                              2: '▲6九飛 goes all the way back. From the bottom rank the rook watches sideways, so there are fewer squares for a bishop drop.',
                              3: '△7四歩 makes room for the knight.',
                              4: '▲6六銀. This time no pawn covers 6f, so the silver comes forward safely.',
                            },
                            comment:
                              '銀の通り道が安全になり、持ち駒の歩も一枚増えました。△８六歩と来たら、▲同歩△同飛▲８七歩と受けます。次は銀を５五や７五へ進める機会を探します。',
                            commentEn:
                              'The silver’s road is safe, and Sente has gained a pawn in hand. If Gote plays △8六歩, answer ▲同歩 △同飛 ▲8七歩. Next, look for a chance to move the silver to 5e or 7e.',
                          },
                          {
                            kind: 'deviation',
                            moves: '7g6f 6e6f 6h6f',
                            punishNote: '空いた６六へすぐ銀を出すと、△同歩で銀を取られます。歩を取った相手の歩が、ちょうどそのマスに利いているからです。',
                            punishNoteEn:
                              'Stepping into the empty square at once loses the silver to △同歩. The pawn that made the capture covers exactly that square.',
                            notes: {
                              1: '△同歩。歩に銀を取られました。',
                              2: '▲同飛。歩は取り返しましたが、銀と歩の交換では大きな損です。',
                            },
                            notesEn: {
                              1: '△同歩. A pawn takes the silver.',
                              2: '▲同飛 takes the pawn, but a silver for a pawn is a bad trade.',
                            },
                            comment: '空いているマスと、安全なマスは別です。駒を進める前に、そのマスに利いている相手の駒を確かめます。',
                            commentEn: 'An empty square is not always a safe one. Before a piece steps forward, check which enemy pieces cover the square.',
                          },
                        ],
                      },
                      {
                        kind: 'alt',
                        slip: [0, 2],
                        moves: '7c7d 6e6d 5c6d 6h6d',
                        asks: {
                          1: 'ぶつけた歩を放っておかれました。取れるものを取って、前へ進んでください。',
                          3: '銀が前へ出てきました。そのマスを後ろから見ている駒はありませんか？',
                        },
                        asksEn: {
                          1: 'They left your pawn alone. Take what you can and move forward.',
                          3: 'A silver has stepped forward. Is one of your pieces looking at that square from behind?',
                        },
                        notes: {
                          0: '△７四歩。ぶつけられた歩には触れず、７筋の歩を進めました。',
                          1: '▲６四歩。歩を取りました。この歩の後ろには６八の飛車がいます。',
                          2: '△同銀。銀で取り返したつもりですが、飛車の道の上に出てしまいました。',
                          3: '▲同飛。飛車が後ろから進んで、銀を取りました。',
                        },
                        notesEn: {
                          0: '△7四歩 ignores the contact and advances on the seventh file.',
                          1: '▲6四歩 takes a pawn, with the rook on 6h behind it.',
                          2: '△同銀 takes back, but steps right into the rook’s path.',
                          3: '▲同飛 comes up from behind and takes the silver.',
                        },
                        comment: '歩を一枚ずつ取り合ったうえに、銀を得しました。飛車が前に出ているので、歩で追われたら６八か６九へ帰します。',
                        commentEn:
                          'The pawns were traded evenly, and Sente is a silver ahead. The rook stands far forward, so when a pawn chases it, bring it back to 6h or 6i.',
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    moves: '9g9f 9c9d',
                    notes: {
                      0: '▲９六歩。金と銀の形を崩さずに、一手待ちます。隙を見せないまま、後手に先に動いてもらう考え方です。',
                      1: '△９四歩。後手も端の歩で応じました。',
                    },
                    notesEn: {
                      0: '▲9六歩 waits a move without disturbing the golds and silvers. Sente shows no gap and lets Gote commit first.',
                      1: '△9四歩 answers on the edge.',
                    },
                    comment:
                      '待つのも立派な作戦です。待つ間も、相手が角を打てるマスと、△８六歩からの歩の交換を毎回確かめます。戦いたくなったら▲６六歩から始めます。',
                    commentEn:
                      'Waiting is a plan too. Meanwhile, keep checking where a bishop could be dropped and whether △8六歩 is coming. To start a fight, begin with ▲6六歩.',
                  },
                ],
              },
            ],
          },
          {
            kind: 'alt',
            slip: true,
            moves: '8e8f 8g8f 8b8f B*7e 8f8c 7e5c+',
            asks: {
              1: '歩がぶつかりました。まず取って、飛車が出てくるかどうかを見てください。',
              3: '前へ出た飛車と、守りのない真ん中の歩が見えます。持ち駒を一枚打って、両方を同時に狙ってください。',
              5: '飛車は逃げました。残ったほうの狙いを実行してください。',
            },
            asksEn: {
              1: 'A pawn has run into yours. Take it first, and see whether the rook comes out.',
              3: 'You can see an advanced rook and a center pawn that nothing protects. Drop one piece that aims at both.',
              5: 'The rook ran away. Carry out the other half of your threat.',
            },
            notes: {
              0: '△８六歩。玉を動かさないまま、急いで８筋の歩をぶつけてきました。',
              1: '▲同歩。歩で取ります。飛車が出てくれば、角を打つ目標ができます。',
              2: '△同飛。飛車が前へ出てきました。後手の５三の歩を守る駒はありません。',
              3: '▲７五角。８六の飛車に当てながら、反対側の斜めの先では５三に成る狙いです。',
              4: '△８三飛。飛車は助かりましたが、５三までは守れません。',
              5: '▲５三角成。歩を取って、玉のすぐ近くに馬（成った角）を作りました。',
            },
            notesEn: {
              0: '△8六歩 rushes into contact on the eighth file without moving the king first.',
              1: '▲同歩 takes. If the rook comes out, it becomes a target for a bishop drop.',
              2: '△同飛 brings the rook forward. Nothing protects Gote’s pawn on 5c.',
              3: '▲7五角 attacks the rook on 8f, and in the other direction it aims to promote on 5c.',
              4: '△8三飛 saves the rook but cannot guard 5c as well.',
              5: '▲5三角成 takes a pawn and makes a horse, a promoted bishop, close to the king.',
            },
            comment: '玉の近くに馬ができ、歩も得しました。金で追われたら、馬を７五へ引きます。広い場所にいる馬は、攻めにも守りにも働きます。',
            commentEn:
              'Sente has a horse close to the king and an extra pawn. If a gold chases it, bring the horse back to 7e. In open space it works for attack and defense.',
          },
        ],
      },
      {
        kind: 'alt',
        moves: '2b8h+ 7i8h B*4e',
        asks: {
          1: '角を取られました。飛車でも銀でも取り返せます。飛車が今の場所でしている仕事を考えて選んでください。',
        },
        asksEn: {
          1: 'Your bishop was taken. The rook or the silver can take back. Think about the job your rook is doing where it stands.',
        },
        notes: {
          0: '△８八角成。今度は後手のほうから、すぐに角を交換してきました。',
          1: '▲同銀。銀で取ります。飛車を動かさないので、６七の歩は飛車が守ったままです。',
          2: '△４五角。２七と６七の二か所で、成る狙いを見せています。',
        },
        notesEn: {
          0: '△8八角成. This time Gote starts the bishop trade, right after the rook swing.',
          1: '▲同銀 takes with the silver. The rook stays put and keeps protecting the pawn on 6g.',
          2: '△4五角 threatens to promote in two places, on 2g and on 6g.',
        },
        branches: [
          {
            kind: 'main',
            moves: '3i3h 5a4b 4g4f 4e5d 8h7g',
            asks: {
              0: '角が二か所で成ろうとしています。もう守られているほうは放っておき、残ったほうを、金は動かさずに３筋から守ってください。',
              2: '前に出てきた強い駒は、安い駒に追われるのが苦手です。追い払ってください。',
              4: '下がった角の、斜めの先を見てください。次に取られそうなものを、駒を前へ使いながら守ってください。',
            },
            asksEn: {
              0: 'The bishop wants to promote in two places. Leave the one that is already guarded, and guard the other from the third file without moving a gold.',
              2: 'A strong piece that comes forward hates being chased by a cheap one. Drive it away.',
              4: 'Look along the diagonal of the bishop that stepped back. Protect what it would take next, and develop a piece while doing so.',
            },
            notes: {
              0: '▲３八銀。２七を守ります。６七は飛車が守っているので、これで二か所とも受かりました。',
              1: '△４二玉。後手は玉を動かしました。',
              2: '▲４六歩。歩で角に当てます。角はどこかへ動くしかありません。',
              3: '△５四角。角が下がりました。今度は斜めの先の７六の歩を狙っています。',
              4: '▲７七銀。７六の歩を守りながら、銀を前へ使います。',
            },
            notesEn: {
              0: '▲3八銀 guards 2g. The rook already guards 6g, so both places are safe now.',
              1: '△4二玉 moves Gote’s king.',
              2: '▲4六歩 attacks the bishop with a pawn, so it has to move.',
              3: '△5四角 steps back and now aims at the pawn on 7f.',
              4: '▲7七銀 protects the pawn on 7f and brings the silver forward.',
            },
            comment: '角は何も取れないまま追われました。次に▲５六歩から▲５五歩と突けば、逃げ場の少ない角をもう一度追えます。玉を囲う手も忘れないでください。',
            commentEn:
              'The bishop was chased away with nothing to show for it. Next, ▲5六歩 and ▲5五歩 would chase it again, and it has few squares left. Do not forget to castle.',
          },
          {
            kind: 'deviation',
            moves: '6i5h 4e2g+',
            punishNote: '６七は飛車がもう守っています。同じ場所を二重に守っても、空いている２七で成られ、馬（成った角）を作られます。',
            punishNoteEn: 'The rook already guards 6g. Guarding it twice leaves 2g open, and the bishop promotes there into a horse.',
            notes: {
              1: '△２七角成。守りのないほうで成られました。歩も取られ、馬が先手の陣に残ります。',
            },
            notesEn: {
              1: '△2七角成 promotes on the side that was left open. It takes a pawn too, and the horse stays in Sente’s camp.',
            },
            comment: '二か所を狙われたら、まず今ある守りを数えます。守られていないほうにだけ、一手を使います。',
            commentEn: 'When two places are attacked, count the guards that are already there. Then spend the move only on the place that has none.',
          },
        ],
      },
    ],
  },
}
