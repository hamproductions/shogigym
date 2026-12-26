import thirdFile from './branches/bougin-third-file.mjs'

export default {
  id: 'ibisha-vs-shikenbisha--bougin',
  title: '四間飛車への棒銀：間に立つ銀を誘い出す',
  titleEn: 'Climbing Silver vs Fourth File Rook: Lure Away the Silver in Between',
  myStrategy: 'ibisha',
  opponentStrategy: 'shikenbisha',
  mySide: 'sente',
  userSide: 'sente',
  source: '四間飛車に対する棒銀の銀３七・２六と３筋の歩交換の構想から独立して構成。新ペタショック定跡（MIT）の候補手を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation: '右の銀が２六、左の銀が５七、飛車が３八にいる。相手の飛車は３二で、間に立つ壁は３四の銀一枚。４五の歩でその銀を誘い出す。',
  goalLabel: '飛車の間に残る銀を誘い出す',
  ideas: [
    {
      ja: '歩をぶつける前に、そのマスを守る相手の駒を数えます。守りがいなければすぐ攻めます。角が利いていれば待って、別の筋に攻めの駒を集めます。',
      en: 'Before you offer a pawn exchange, count what guards that square. If nothing does, attack at once. If a bishop covers it, wait and gather your pieces on another file.',
    },
    {
      ja: '相手の駒が歩を取りに動いたら、その駒がいたマスを見ます。止まっていた飛車や角の道が開いて、歩よりずっと大きな駒が取れることがあります。',
      en: 'When an enemy piece moves to take your pawn, look at the square it left. A line for your rook or bishop may have opened, and something far bigger than a pawn may be there.',
    },
    {
      ja: '相手が飛車で歩を取り返して前へ出てきたら、自分の飛車に守られた銀を当てます。飛車は銀と交換できずに引くので、銀が一歩進みます。',
      en: 'When the opponent recaptures a pawn with the rook, attack it with a silver your own rook protects. The rook cannot afford that trade and goes back, so your silver has gained a step.',
    },
    {
      ja: '飛車がと金に当てられたら、逃げる前にそのと金を守る駒を探します。守りがなければ取ります。逃げると、と金は次の駒を追ってきます。',
      en: 'When a tokin attacks your rook, look for its protector before you run. If it has none, take it. If you run, the tokin simply goes after your next piece.',
    },
  ],
  goalSfen: 'ln5nl/1ksggbr2/ppp4pp/3ppps2/5P1P1/2P1P2S1/PP1PS3P/1BK1G1R2/LN1G3NL w Pp 1',
  rootComment:
    '右の銀を２六まで運び、飛車と一緒に攻める作戦です。棒のようにまっすぐ銀を出すので「棒銀」と呼びます。相手は飛車を４筋へ振って待ちます。２筋は角に守られるので、隣の３筋を攻めます。最後は飛車どうしが向かい合い、間に立つ銀が動いた瞬間がチャンスです。',
  rootCommentEn:
    'Sente walks the right silver to 2f and attacks together with the rook. This plan is called Climbing Silver. Gote swings the rook to the fourth file and waits. Gote’s bishop guards the second file, so Sente attacks the third. In the end the two rooks face each other, and the chance comes the moment the silver between them moves.',
  line: {
    moves: '2g2f 3c3d 7g7f',
    notes: {
      0: '▲２六歩。飛車の前の歩を進めます。２五まで伸ばすと、相手は２四を守る手が必要になります。',
      2: '▲７六歩で角の斜めの道を開けます。角が遠くまで利くと、あとの攻めを後ろから助けてくれます。',
    },
    notesEn: {
      0: '▲2六歩 starts the pawn in front of the rook. Once it reaches 2e, Gote has to spend a move guarding 2d.',
      2: '▲7六歩 opens the bishop’s diagonal. A bishop that sees far will support the attack from behind later on.',
    },
    branches: [
      {
        kind: 'main',
        moves: '4c4d 2f2e',
        notes: {
          0: '△４四歩で角の道を止め、角の交換を避けました。',
          1: '▲２五歩。次に２四で歩をぶつけて、飛車を前へ出す狙いです。相手に受けの手を指させます。',
        },
        notesEn: {
          0: '△4四歩 blocks the diagonal and avoids a bishop trade.',
          1: '▲2五歩 threatens to push to 2d and bring the rook forward, so Gote must answer it.',
        },
        branches: [
          {
            kind: 'main',
            moves: '2b3c',
            notes: {
              0: '△３三角で２四を守りました。２筋だけでは破れないので、先手は隣の３筋を攻める計画に切り替えます。',
            },
            notesEn: {
              0: '△3三角 guards 2d. The second file will not break by itself, so Sente plans to attack the third file next to it.',
            },
            branches: [
              {
                kind: 'main',
                moves: '3i4h 8b4b 5i6h 3a3b 6h7h',
                notes: {
                  0: '▲４八銀。この右の銀が攻めの主役です。３七を通って２六まで運び、飛車と力を合わせます。',
                  1: '△４二飛。飛車を横へ動かし、４筋から戦う四間飛車にしました。',
                  2: '▲６八玉。戦いは盤の右側で起こるので、玉は左へ逃がし始めます。',
                  4: '▲７八玉で、戦う場所から玉が離れました。右側で駒を取り合っても、すぐ王手になりにくい位置です。',
                },
                notesEn: {
                  0: '▲4八銀 starts the star of this attack. The silver will go through 3g to 2f and work together with the rook.',
                  1: '△4二飛 swings the rook to the fourth file. This is Fourth File Rook.',
                  2: '▲6八玉 starts moving the king left, because the fighting will be on the right side.',
                  4: '▲7八玉 takes the king away from the battle. When pieces are traded on the right, a sudden check is less likely here.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '5a6b 5g5f 6b7b 3g3f 4a5b 4i5h 7b8b 4h3g 7a7b 3g2f 3b4c',
                    notes: {
                      1: '▲５六歩で５七のマスを空けます。あとで左の銀をここへ上げ、中央を守る準備です。',
                      3: '▲３六歩。銀の通り道になる３七を空けます。この歩は、あとで３五へ突いて攻めを始める歩にもなります。',
                      5: '▲５八金で中央を守ります。攻めの銀が出ていくと玉の近くが薄くなるので、先に補います。',
                      7: '▲３七銀。空けておいたマスへ銀が出ました。次に２六へ進めば、３五で歩を取られても取り返せます。',
                      9: '▲２六銀。３五に銀が利きました。そこで歩を取られても、銀が前へ出ながら取り返せます。',
                      10: '△４三銀で３四の歩を守りました。',
                    },
                    notesEn: {
                      1: '▲5六歩 empties 5g. The left silver will step up there later to guard the center.',
                      3: '▲3六歩 clears 3g as a path for the silver. The same pawn will start the attack later by moving to 3e.',
                      5: '▲5八金 guards the center. The area near the king gets thin once the attacking silver leaves, so this comes first.',
                      7: '▲3七銀 uses the path Sente cleared. From 2f the silver will be able to recapture on 3e.',
                      9: '▲2六銀 covers 3e. If Gote takes a pawn there, the silver recaptures and moves forward at the same time.',
                      10: '△4三銀 protects the pawn on 3d.',
                    },
                    asks: {
                      7: '玉の守りは足りています。攻めの主役を、飛車と一緒に戦える場所へ運び始めてください。',
                      9: 'もう一歩進めると、３筋で歩をぶつける準備が整います。相手の飛車がいる筋は避けてください。',
                    },
                    asksEn: {
                      7: 'Your king is safe enough. Start bringing the star of your attack to where it can fight beside the rook.',
                      9: 'One more step and you are ready to open the third file. Stay off the file where the enemy rook stands.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        slip: [5],
                        moves: '7i6h 6c6d 6h5g 5c5d 4g4f 6a6b 3f3e',
                        notes: {
                          0: '▲６八銀。もう一枚の銀を中央へ運びます。攻めの銀が出たあとの穴を、この銀が埋めます。',
                          2: '▲５七銀で中央の穴が埋まりました。必要になれば４六へ出て、攻めの応援もできます。',
                          4: '▲４六歩。あとで４五へ突き、相手の銀を動かすための歩です。',
                          5: '△６二金と囲いを固めました。ここで後手には、先に４五で歩をぶつける手もありました。',
                          6: '▲３五歩で攻め始めます。△同歩なら▲同銀と前へ出て、３三の角の正面へ迫れます。',
                        },
                        notesEn: {
                          0: '▲6八銀 brings the other silver toward the center, to fill the gap the attacking silver left behind.',
                          2: '▲5七銀 fills the gap in the center. If needed, it can step to 4f and join the attack.',
                          4: '▲4六歩 prepares a later push to 4e, whose job is to make Gote’s silver move.',
                          5: '△6二金 adds to the castle. Gote missed the chance to start the fight first with a pawn push to 4e.',
                          6: '▲3五歩 starts the attack. If △同歩, then ▲同銀 comes forward and closes in on the bishop on 3c.',
                        },
                        asks: {
                          6: '二枚の銀と飛車の準備ができました。銀が見張っている場所から戦いを始めてください。',
                        },
                        asksEn: {
                          6: 'Both silvers and the rook are ready. Start the fight at the place your silver is watching.',
                        },
                        branches: [
                          thirdFile,
                          {
                            kind: 'alt',
                            slip: [0, 2],
                            moves: '3d3e 2f3e P*3d 2e2d 2c2d 3e2d 3c2d 2h2d',
                            notes: {
                              0: '△同歩と取りました。歩は得しましたが、３三の角の前が空きました。',
                              1: '▲同銀。２六で待っていた銀が、取り返しながら前へ出ました。',
                              2: '△３四歩と銀を追いました。銀は２四へも進めるので、追い返せるとは限りません。',
                              3: '▲２四歩。銀を引かずに攻めます。もし△３五歩と銀を取られても、▲２三歩成で角に当たります。',
                              5: '▲同銀。角に当たり、後ろの飛車が銀を守っています。',
                              6: '△同角と銀を取りました。角が、飛車の利いているマスに来ました。',
                              7: '▲同飛。銀を渡して、もっと強い角を手に入れました。飛車の前には何もいません。',
                            },
                            notesEn: {
                              0: '△同歩 wins a pawn, but it leaves the square in front of the bishop on 3c empty.',
                              1: '▲同銀 recaptures, and the silver that waited on 2f has moved forward.',
                              2: '△3四歩 attacks the silver. Gote overlooks the silver’s other way forward, through 2d.',
                              3: '▲2四歩 attacks and leaves the silver where it is. If △3五歩 takes it, ▲2三歩成 makes a tokin that attacks the bishop.',
                              5: '▲同銀 attacks the bishop, and the rook behind protects the silver.',
                              6: '△同角 takes the silver, but the bishop now stands on a square the rook covers.',
                              7: '▲同飛 wins the stronger bishop for a silver. Nothing stands in front of the rook now.',
                            },
                            asks: {
                              1: 'ぶつけた歩を取られました。この時のために待たせていた駒を使ってください。',
                              3: '銀が狙われました。引く前に、銀と飛車が力を合わせられる筋を見てください。',
                              7: '銀を取った駒は、いまどの駒の利きに入っていますか。',
                            },
                            asksEn: {
                              1: 'They took the pawn you offered. Use the piece that was waiting for exactly this.',
                              3: 'Your silver is attacked. Before retreating, look for the file where silver and rook work together.',
                              7: 'Which of your pieces now reaches the one that took your silver?',
                            },
                            comment: '角と銀の交換で得をし、飛車の道も開きました。次は▲２一飛成で、桂を取りながら龍を作る狙いです。',
                            commentEn:
                              'Sente gained a bishop for a silver and opened the rook’s path. Next comes ▲2一飛成, taking the knight and making a dragon.',
                          },
                        ],
                      },
                      {
                        kind: 'deviation',
                        moves: '2f1e 3c1e',
                        punishNote: '３三の角は、２四を通って１五まで利いています。△同角で銀をただで取られます。銀は２六で３五の戦いを待ちます。',
                        punishNoteEn: 'The bishop on 3c sees through 2d to 1e. △同角 takes the silver for nothing. Keep it on 2f, waiting for the fight on 3e.',
                        notes: {
                          0: '▲１五銀は２四を攻める形に見えますが、角の斜めの道に入っています。',
                          1: '△同角で銀を取られました。１七の歩が邪魔をして、香では取り返せません。',
                        },
                        notesEn: {
                          0: '▲1五銀 looks like an attack on 2d, but it steps onto the bishop’s diagonal.',
                          1: '△同角 takes the silver. The pawn on 1g is in the way, so the lance cannot recapture.',
                        },
                        comment: '攻めの主役を、何ももらわずに失いました。駒を進める前に、相手の角の斜めの線を端まで目でたどってください。',
                        commentEn:
                          'The star of the attack is gone for nothing. Before moving a piece up, follow the enemy bishop’s diagonal all the way to the edge.',
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    slip: true,
                    moves: '4d4e 8h3c+ 3b3c B*6e 4a3b 6e8c+',
                    notes: {
                      0: '△４五歩と、玉を囲う前に角の道を開けてきました。',
                      1: '▲３三角成と、先に角を交換します。すぐに打ち込む場所があります。',
                      2: '△同銀と取り返しました。',
                      3: '▲６五角と打ちます。守りのいない８三へ成る狙いです。',
                      4: '△３二金と、右側を固めました。',
                      5: '▲８三角成と、歩を取って馬を作ります。',
                    },
                    notesEn: {
                      0: '△4五歩 opens the bishop’s line before the king is castled.',
                      1: '▲3三角成 trades bishops first. There is a good square to drop one right away.',
                      2: '△同銀 takes back.',
                      3: '▲6五角 aims to promote on 8c, where nothing stands guard.',
                      4: '△3二金 firms up the other side.',
                      5: '▲8三角成 takes the pawn and makes a horse.',
                    },
                    asks: {
                      1: '角どうしの道が通りました。相手の８筋は、飛車がいなくなって手薄です。先に動いてください。',
                      3: '飛車がいなくなった８筋に、守りのない歩があります。そこを狙って、持ち駒を打ってください。',
                    },
                    asksEn: {
                      1: 'The bishops see each other now, and their rook has left the eighth file. Act first.',
                      3: 'Their rook left the eighth file, and a pawn there has no guard. Drop a piece that aims at it.',
                    },
                    comment: '一歩を得して、馬もできました。飛車が動いた筋には、角の打ち込みがないかを見ます。',
                    commentEn: 'Sente is a pawn ahead and has a horse. When their rook leaves a file, look there for a bishop drop.',
                  },
                ],
              },
              {
                kind: 'deviation',
                slip: [2],
                moves: '2e2d 2c2d 2h2d 3c2d',
                punishNote: '２四には３三の角が利いています。歩を交換して飛車で取り返すと、△同角で飛車を取られます。先に銀を運びましょう。',
                punishNoteEn:
                  'The bishop on 3c covers 2d. If Sente trades pawns and recaptures with the rook, △同角 takes the rook. Bring the silver up first.',
                notes: {
                  0: '▲２四歩は早すぎます。角が３三へ上がったので、２四には守りがいます。',
                  1: '△同歩。３三の角が２四を守っています。飛車で取り返せば、今度は角がその飛車を取れます。',
                  2: '▲同飛と取ると、飛車が角の斜めの道に入ってしまいます。',
                  3: '△同角で飛車を取られました。',
                },
                notesEn: {
                  0: '▲2四歩 is too early. The bishop has reached 3c, so 2d is guarded now.',
                  1: '△同歩 takes on 2d. If the rook takes the pawn, the bishop on 3c can take the rook.',
                  2: '▲同飛 puts the rook right on the bishop’s diagonal.',
                  3: '△同角 takes the rook.',
                },
                comment: '飛車を失い、得たのは歩一枚です。相手の角が一つ動いただけで、同じ攻めが成り立たなくなりました。次からは角の利きを先に見ます。',
                commentEn: 'Sente lost the rook and got one pawn for it. A single bishop move made the same attack fail, so check the bishop’s reach first.',
              },
            ],
          },
          {
            kind: 'alt',
            slip: [0, 4, 6],
            moves: '8b4b 2e2d 2c2d 2h2d P*2c 2d2c+ 3a3b 2c2b',
            notes: {
              0: '△４二飛は一手早い振り方です。２四で歩を交換すると、２二の角では前に出た飛車を取れません。',
              1: '▲２四歩とすぐぶつけます。角が３三へ上がると消えてしまうチャンスです。',
              3: '▲同飛と取り返し、飛車が前に出ました。次は２三へ進んで成る狙いです。',
              4: '△２三歩と打って止めに来ました。でも、この歩を守る駒がいません。',
              5: '▲同飛成。歩を取って、飛車が龍（成った飛車）になりました。２二の角にも当たっています。',
              6: '△３二銀は龍を追うつもりですが、２二の角を守っていた銀が離れました。金を３二に上がれば、銀は角を守ったままです。',
              7: '▲２二龍で角を取りました。３二の銀は横へ動けないので、龍を取り返せません。',
            },
            notesEn: {
              0: '△4二飛 comes too soon. After the pawns trade on 2d, the bishop on 2b cannot take a rook there.',
              1: '▲2四歩 strikes at once. The chance disappears as soon as the bishop reaches 3c.',
              3: '▲同飛 recaptures and brings the rook forward. Next it wants to promote on 2c.',
              4: '△2三歩 tries to stop the rook, but nothing protects this pawn.',
              5: '▲同飛成 takes the pawn and makes a dragon, a promoted rook. It also attacks the bishop on 2b.',
              6: '△3二銀 attacks the dragon but leaves the bishop behind. Moving the gold to 3b instead would keep the silver guarding the bishop.',
              7: '▲2二龍 takes the bishop. A silver cannot move sideways, so the one on 3b cannot take the dragon.',
            },
            asks: {
              1: '後手が角を動かす前に、どこで歩を交換できそうですか？',
              5: '飛車の前に壁を作られました。その壁を支えている駒はいますか。',
              7: '当てられてもあわてずに、相手の銀が動いて守りの外れた駒を探してください。',
            },
            asksEn: {
              1: 'Where can you trade pawns before Gote moves the bishop?',
              5: 'They put up a wall in front of your rook. Is anything holding that wall up?',
              7: 'You are under attack, but stay calm. Find the piece that lost its protection when the silver moved.',
            },
            comment: '３二の銀が飛車の横の利きを止めています。△２三銀と動くと、４二の飛車が龍を狙います。そこで龍が取れる２一の桂にも目を向けます。',
            commentEn:
              'The silver on 3b blocks its own rook. If it moves to 2c, the rook on 4b attacks your dragon. Look at the knight your dragon can take on 2a.',
          },
          {
            kind: 'alt',
            moves: '8c8d 2e2d 2c2d 2h2d 4a3b 8h7g',
            notes: {
              0: '△８四歩と、飛車の前の歩を突きました。',
              1: '▲２四歩とぶつけます。角が３三にいないので、飛車が前へ出ても取られません。',
              2: '△同歩と取りました。',
              3: '▲同飛と取り返します。飛車が前へ出て、３四の歩にも当たりました。',
              4: '△３二金と、２三を守りました。',
              5: '▲７七角と上がり、８六を守ります。攻めの前に、相手の飛車先も止めておきます。',
            },
            notesEn: {
              0: '△8四歩 pushes the pawn in front of the rook.',
              1: '▲2四歩 makes contact. The bishop is not on 3c, so nothing can take the rook when it comes forward.',
              2: '△同歩 takes.',
              3: '▲同飛 takes back. The rook is out and attacks the pawn on 3d.',
              4: '△3二金 guards 2c.',
              5: '▲7七角 guards 8f, so Gote’s rook pawn is stopped before the attack goes on.',
            },
            asks: {
              1: '相手が受けを忘れました。どこを攻めますか。',
              5: '相手も飛車の前の歩を突いています。８六を見張る駒を用意してください。',
            },
            asksEn: {
              1: 'They forgot to defend. Where do you attack?',
              5: 'They are pushing their rook pawn too. Put a guard on 8f.',
            },
            comment: '歩を交換して、飛車が前へ出ました。次は３四の歩を取る手を狙います。',
            commentEn: 'The pawns are traded and the rook is out. Next Sente aims to take the pawn on 3d.',
          },
        ],
      },
      {
        kind: 'alt',
        moves: '8c8d 2f2e 4a3b 6i7h 8d8e 2e2d 2c2d 2h2d',
        notes: {
          0: '△８四歩と、飛車の前の歩を突いてきました。相手も居飛車になりそうです。',
          1: '▲２五歩と、作戦を変えずに飛車先を伸ばします。',
          2: '△３二金と、２三を守りました。',
          3: '▲７八金と、こちらも角の頭を守ります。',
          4: '△８五歩と伸ばしてきました。',
          5: '▲２四歩とぶつけて、歩を交換します。',
          6: '△同歩と取りました。',
          7: '▲同飛と取り返します。３四の歩にも当たっています。',
        },
        notesEn: {
          0: '△8四歩 pushes the rook pawn. Gote will probably keep the rook at home too.',
          1: '▲2五歩 carries on with the rook pawn. The plan does not change.',
          2: '△3二金 guards 2c.',
          3: '▲7八金 guards the square in front of Sente’s bishop as well.',
          4: '△8五歩 goes one step further.',
          5: '▲2四歩 offers a pawn trade.',
          6: '△同歩 takes.',
          7: '▲同飛 takes back and also attacks the pawn on 3d.',
        },
        asks: {
          1: '相手の作戦が変わっても、あわてません。飛車が前へ出る準備を続けてください。',
          3: '次は相手も同じように攻めてきます。８七を守ってください。',
        },
        asksEn: {
          1: 'Their plan is different, but do not worry. Go on preparing the road for your rook.',
          3: 'They will attack the same way next. Guard 8g.',
        },
        comment: 'おたがいに飛車を動かさない戦いになりました。△８六歩と来たら、同じように▲同歩と取って受けます。',
        commentEn: 'Both rooks stay on their files. If Gote answers with △8六歩, take it with ▲同歩.',
      },
    ],
  },
}
