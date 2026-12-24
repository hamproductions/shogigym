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
                        moves: '7i6h 6c6d 6h5g 5c5d 4g4f 6a6b 3f3e',
                        notes: {
                          0: '▲６八銀。もう一枚の銀を中央へ運びます。攻めの銀が出たあとの穴を、この銀が埋めます。',
                          2: '▲５七銀で中央の穴が埋まりました。必要になれば４六へ出て、攻めの応援もできます。',
                          4: '▲４六歩。あとで４五へ突き、相手の銀を動かすための歩です。',
                          6: '▲３五歩で攻め始めます。△同歩なら▲同銀と前へ出て、３三の角の正面へ迫れます。',
                        },
                        notesEn: {
                          0: '▲6八銀 brings the other silver toward the center, to fill the gap the attacking silver left behind.',
                          2: '▲5七銀 fills the gap in the center. If needed, it can step to 4f and join the attack.',
                          4: '▲4六歩 prepares a later push to 4e, whose job is to make Gote’s silver move.',
                          6: '▲3五歩 starts the attack. If △同歩, then ▲同銀 comes forward and closes in on the bishop on 3c.',
                        },
                        asks: {
                          6: '二枚の銀と飛車の準備ができました。銀が見張っている場所から戦いを始めてください。',
                        },
                        asksEn: {
                          6: 'Both silvers and the rook are ready. Start the fight at the place your silver is watching.',
                        },
                        branches: [
                          {
                            kind: 'main',
                            moves: '4b3b 2h3h 3c4b 3e3d',
                            notes: {
                              0: '△３二飛。攻められた３筋へ、飛車が応援に来ました。',
                              1: '▲３八飛。飛車どうしが向かい合いました。間の駒がなくなれば、相手の飛車を直接取れます。',
                              2: '△４二角。銀や歩に攻められる前に、角を引きました。',
                              3: '▲３四歩と歩を取ります。相手が銀で取っても飛車で取っても、次の狙いが用意してあります。',
                            },
                            notesEn: {
                              0: '△3二飛 sends the rook to help on the file under attack.',
                              1: '▲3八飛 makes the rooks face each other. If the pieces between them disappear, Sente can take Gote’s rook.',
                              2: '△4二角 steps back before a silver or pawn can attack the bishop.',
                              3: '▲3四歩 takes a pawn. Sente has a follow-up ready whether Gote recaptures with the silver or the rook.',
                            },
                            asks: {
                              1: '相手は大きな駒を守りに回しました。こちらも同じ筋に力を足してください。',
                            },
                            asksEn: {
                              1: 'They moved a big piece over to defend. Add your own strength to the same file.',
                            },
                            branches: [
                              {
                                kind: 'main',
                                moves: '4c3d 4f4e',
                                notes: {
                                  0: '△同銀。この銀が、飛車どうしの間に立つただ一枚の壁です。',
                                  1: '▲４五歩は誘いの歩です。△同銀と取れば壁がなくなり、先手の飛車が３二の飛車を取れます。',
                                },
                                notesEn: {
                                  0: '△同銀 recaptures. This silver is now the only wall between the two rooks.',
                                  1: '▲4五歩 is bait. If the silver takes it, the wall is gone and Sente’s rook captures the rook on 3b.',
                                },
                                asks: {
                                  1: '飛車どうしの間に、相手の銀が一枚だけ立っています。その銀が動きたくなる誘いを作ってください。',
                                },
                                asksEn: {
                                  1: 'One silver stands alone between the two rooks. Give it a reason to leave its post.',
                                },
                                comment:
                                  '３四の銀がいる間は、まだ相手の飛車を取れません。ただし銀も歩も、動けば後ろの道が開きます。相手の次の手が何の道を開けるかを見てください。',
                                commentEn:
                                  'While the silver stands on 3d, the rook on 3b is still safe. But when Gote’s silver or fourth-file pawn moves, a line opens behind it. Watch which line the next move opens.',
                                branches: [
                                  {
                                    kind: 'alt',
                                    slip: true,
                                    moves: 'P*3f 4e4d 3f3g+',
                                    notes: {
                                      0: '△３六歩と打ち、先手の飛車の道を止めました。次に３七へ成って、飛車に当てる狙いです。',
                                      1: '▲４四歩と取り、次に４三へ成って飛車と角の両方に当てる狙いです。相手より大きな狙いで競争します。',
                                      2: '△３七歩成。と金（歩が成った駒で、金と同じ動き）が飛車に当たりました。',
                                    },
                                    notesEn: {
                                      0: '△3六歩 blocks Sente’s rook and plans to promote on 3g with an attack on it.',
                                      1: '▲4四歩 takes a pawn. Its next step, promoting on 4c, would attack rook and bishop at once, a bigger threat than Gote’s.',
                                      2: '△3七歩成 makes a tokin, a promoted pawn that moves like a gold, and attacks the rook.',
                                    },
                                    asks: {
                                      1: '飛車の道を止められました。守りに回らず、相手の飛車と角の両方に迫る方法を探してください。',
                                    },
                                    asksEn: {
                                      1: 'Your rook is blocked. Rather than defend, look for a way to close in on their rook and bishop together.',
                                    },
                                    branches: [
                                      {
                                        kind: 'main',
                                        moves: '3h3g 3d4e 3g3b+',
                                        notes: {
                                          0: '▲同飛。と金を守る駒はいないので、飛車で取れます。４四の歩の狙いも残りました。',
                                          1: '△４五銀と、追われる前に銀が前へ出ました。飛車どうしの間の壁がなくなりました。',
                                          2: '▲３二飛成で飛車を取り、龍（成った飛車）になりました。相手はこの龍を取り返せません。',
                                        },
                                        notesEn: {
                                          0: '▲同飛 simply takes the tokin, because nothing protects it. The threat from the pawn on 4d is still there.',
                                          1: '△4五銀 steps forward, and the wall between the rooks is gone.',
                                          2: '▲3二飛成 takes the rook and makes a dragon, a promoted rook. Gote cannot recapture it.',
                                        },
                                        asks: {
                                          0: 'と金が飛車に当たっています。逃げる前に、そのと金を守る駒がいるか見てください。',
                                          2: '間に立っていた駒が動きました。自分の飛車の前に、いま何が見えますか。',
                                        },
                                        asksEn: {
                                          0: 'The tokin attacks your rook. Before running, check whether anything protects it.',
                                          2: 'The piece in between has moved. What does your rook see in front of it now?',
                                        },
                                        comment: '飛車を得して龍ができました。次は、龍が当たっている２一の桂を取るか、▲４三歩成で角にも迫ります。',
                                        commentEn:
                                          'Sente won a rook and has a dragon. Next, take the knight on 2a, which the dragon attacks, or promote on 4c to press the bishop.',
                                      },
                                      {
                                        kind: 'deviation',
                                        moves: '3h3i 3g2g',
                                        punishNote: '３七のと金はただで取れました。逃げると△２七とで、今度は２六の銀が狙われます。飛車からはもう届きません。',
                                        punishNoteEn:
                                          'The tokin on 3g was free to take. After the retreat, △2七と goes after the silver on 2f, out of the rook’s reach.',
                                        notes: {
                                          0: '▲３九飛と逃げると、と金が盤の上に残ります。',
                                          1: '△２七とと寄り、銀に当たりました。先手はまた守りの手を考えなければなりません。',
                                        },
                                        notesEn: {
                                          0: '▲3九飛 runs away and leaves the tokin on the board.',
                                          1: '△2七と steps over and attacks the silver. Sente has to find yet another defensive move.',
                                        },
                                        comment:
                                          'と金が一枚残っただけで、飛車の次は銀と、順に追われます。取れる時に取っておけば、反撃はそこで終わっていました。',
                                        commentEn:
                                          'One surviving tokin chases the rook and then the silver. Taking it in time would have ended the counterattack.',
                                      },
                                    ],
                                  },
                                  {
                                    kind: 'alt',
                                    slip: true,
                                    moves: '3d4e 3h3b+ 4b5c 3b2a',
                                    notes: {
                                      0: '△同銀と誘いに乗りました。銀が３筋を離れ、飛車どうしの間に何もなくなりました。',
                                      1: '▲３二飛成。歩一枚で飛車を取り、龍（成った飛車）になりました。',
                                      2: '△５三角。龍に当てられていた角が逃げました。',
                                      3: '▲２一龍で桂も取ります。隣の１一の香にも当たっています。',
                                    },
                                    notesEn: {
                                      0: '△同銀 takes the bait. The silver leaves the third file, and nothing is left between the rooks.',
                                      1: '▲3二飛成 wins a rook for one pawn and becomes a dragon, a promoted rook.',
                                      2: '△5三角 moves the bishop away from the dragon.',
                                      3: '▲2一龍 takes the knight as well and attacks the lance next to it on 1a.',
                                    },
                                    asks: {
                                      1: '銀が誘いに乗りました。開いた筋を使って、一番大きな得をしてください。',
                                      3: '角が逃げました。龍の周りに、守りのない駒がまだ残っていませんか。',
                                    },
                                    asksEn: {
                                      1: 'The silver took the bait. Use the open file for the biggest gain you can find.',
                                      3: 'The bishop ran. Is there another unprotected piece near your dragon?',
                                    },
                                    comment: '歩一枚が、飛車と桂に変わりました。次は香を取るか、持ち駒の飛車を相手の陣地に打って玉へ近づきます。',
                                    commentEn:
                                      'One pawn turned into a rook and a knight. Next, take the lance or drop the rook in Gote’s camp to approach the king.',
                                  },
                                  {
                                    kind: 'alt',
                                    slip: true,
                                    moves: '4d4e',
                                    notes: {
                                      0: '△同歩と取りました。４四の歩が動いたので、先手の角の道が隅まで通りました。',
                                    },
                                    notesEn: {
                                      0: '△同歩 takes the pawn. With 4d empty, Sente’s bishop now sees all the way to the corner.',
                                    },
                                    branches: [
                                      {
                                        kind: 'main',
                                        moves: '8h1a+ 4e4f 1a2a 4f4g+ 5h4g',
                                        notes: {
                                          0: '▲１一角成で香を取り、角が馬（成った角）になりました。隅に利いている相手の駒はありません。',
                                          1: '△４六歩と進め、次に成る手を狙います。',
                                          2: '▲２一馬で桂も取ります。３二の飛車にも当たり、もう一つ得ができそうです。',
                                          3: '△４七歩成。と金（成った歩）が５八の金に当たりました。',
                                          4: '▲同金。と金を守る駒はないので、取って終わりです。',
                                        },
                                        notesEn: {
                                          0: '▲1一角成 takes the lance and becomes a horse, a promoted bishop. No Gote piece covers the corner.',
                                          1: '△4六歩 pushes on and plans to promote.',
                                          2: '▲2一馬 takes the knight too, and the horse now attacks the rook on 3b.',
                                          3: '△4七歩成 makes a tokin, a promoted pawn, that attacks the gold on 5h.',
                                          4: '▲同金 takes the tokin, which had no protection.',
                                        },
                                        asks: {
                                          0: '相手の歩が動いて、長い道が開きました。その道の先に、守りのない駒がいませんか。',
                                          2: '相手の歩が迫ってきましたが、まだ間に合います。馬の隣を見てください。',
                                          4: '攻めの続きはあとにして、玉の近くに来た駒を片づけてください。',
                                        },
                                        asksEn: {
                                          0: 'Their pawn moved and a long line opened. Is there an unprotected piece at the far end?',
                                          2: 'Their pawn is coming, but there is still time. Look right next to your horse.',
                                          4: 'Leave the attack for a moment and clean up the piece that came near your king.',
                                        },
                                        comment: '香と桂を得して、馬もできました。次に飛車が逃げたら、手に入れた香を３筋に打って３四の銀を狙います。',
                                        commentEn:
                                          'Sente has won a lance and a knight and made a horse. When the rook runs, drop the lance on the third file against the silver on 3d.',
                                      },
                                      {
                                        kind: 'deviation',
                                        moves: '8h3c+ 3b3c',
                                        punishNote:
                                          '３三には飛車と角と桂が利いています。△同飛で馬をただで取られます。守りのない隅まで進めば、香を取って馬が残りました。',
                                        punishNoteEn:
                                          'Rook, bishop and knight all cover 3c, so △同飛 takes the horse for nothing. Going on to the unguarded corner wins a lance and keeps the horse.',
                                        notes: {
                                          0: '▲３三角成は、同じ道の途中で止まる手です。飛車のすぐ前なので、守りが多すぎます。',
                                          1: '△同飛。先手は何も取れないまま、大事な角を失いました。',
                                        },
                                        notesEn: {
                                          0: '▲3三角成 stops halfway along the same diagonal, right in front of the rook, where Gote has many defenders.',
                                          1: '△同飛. Sente has lost the bishop and taken nothing for it.',
                                        },
                                        comment: '道が開いたら、途中のマスに何枚の守りがいるかを数えます。守りのない一番奥まで進むのが、安全で得な手でした。',
                                        commentEn:
                                          'When a line opens, count the defenders on each square along it. Going all the way to the unguarded end was both safe and better.',
                                      },
                                    ],
                                  },
                                ],
                              },
                              {
                                kind: 'alt',
                                moves: '3b3d 2f3e 3d3b P*3d 4c3d 3e3d',
                                notes: {
                                  0: '△同飛と飛車で取り返しました。大事な飛車が、先手の銀の近くまで出てきました。',
                                  1: '▲３五銀で飛車に当てます。３八の飛車が銀を守るので、△同飛なら▲同飛で飛車が取れます。',
                                  2: '△３二飛と逃げました。先手の銀は、手番を失わずに一つ前へ進めました。',
                                  3: '▲３四歩と打って、飛車の出口にふたをします。後ろの銀がこの歩を守っています。',
                                  4: '△同銀と歩を取りましたが、先手の銀の目の前に来ました。',
                                  5: '▲同銀で銀を取りました。△同飛と取り返されても、▲同飛で飛車が手に入ります。',
                                },
                                notesEn: {
                                  0: '△同飛 recaptures with the rook, bringing a valuable piece close to Sente’s silver.',
                                  1: '▲3五銀 attacks the rook. Sente’s rook on 3h protects the silver, so △同飛 loses the rook to ▲同飛.',
                                  2: '△3二飛 runs away. Sente’s silver has gained a step without losing time.',
                                  3: '▲3四歩 puts a lid on the rook’s way out. The silver behind protects this pawn.',
                                  4: '△同銀 takes the pawn but lands right in front of Sente’s silver.',
                                  5: '▲同銀 wins the silver. If △同飛 recaptures, ▲同飛 takes the rook.',
                                },
                                asks: {
                                  1: '大きな駒が前へ出てきました。自分の飛車に守られながら、その駒に当てられる場所を探してください。',
                                  3: '相手の飛車が下がりました。また出てくる前に、出口をふさいでください。',
                                  5: '歩を取った駒を見てください。そのマスには、自分の駒が何枚利いていますか。',
                                },
                                asksEn: {
                                  1: 'A big piece has come forward. Find a place where you attack it while your own rook protects you.',
                                  3: 'Their rook went back. Block its way out before it returns.',
                                  5: 'Look at the piece that took the pawn. How many of your pieces cover that square?',
                                },
                                comment: '歩一枚で銀が手に入り、３筋は先手の駒が押さえました。次は▲４五歩で、もう一つの筋からも攻めます。',
                                commentEn: 'Sente won a silver for a pawn and controls the third file. Next, ▲4五歩 opens a second front.',
                              },
                            ],
                          },
                          {
                            kind: 'alt',
                            slip: true,
                            moves: '3d3e 2f3e P*3d 2e2d 2c2d 3e2d 3c2d 2h2d',
                            notes: {
                              0: '△同歩と取りました。歩は得しましたが、３三の角の前が空きました。',
                              1: '▲同銀。２六で待っていた銀が、取り返しながら前へ出ました。',
                              2: '△３四歩と打ち、銀を追い返そうとします。',
                              3: '▲２四歩。銀を引かずに攻めます。もし△３五歩と銀を取られても、▲２三歩成で角に当たります。',
                              5: '▲同銀。角に当たり、後ろの飛車が銀を守っています。',
                              6: '△同角と銀を取りました。角が、飛車の利いているマスに来ました。',
                              7: '▲同飛。銀を渡して、もっと強い角を手に入れました。飛車の前には何もいません。',
                            },
                            notesEn: {
                              0: '△同歩 wins a pawn, but it leaves the square in front of the bishop on 3c empty.',
                              1: '▲同銀 recaptures, and the silver that waited on 2f has moved forward.',
                              2: '△3四歩 is dropped to drive the silver back.',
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
                moves: '2e2d 2c2d 2h2d 3c2d',
                punishNote: '２四には３三の角が利いています。歩を交換して飛車で取り返すと、△同角で飛車を取られます。先に銀を運びましょう。',
                punishNoteEn:
                  'The bishop on 3c covers 2d. If Sente trades pawns and recaptures with the rook, △同角 takes the rook. Bring the silver up first.',
                notes: {
                  0: '▲２四歩は早すぎます。角が３三へ上がったので、２四には守りがいます。',
                  2: '▲同飛と取ると、飛車が角の斜めの道に入ってしまいます。',
                  3: '△同角で飛車を取られました。',
                },
                notesEn: {
                  0: '▲2四歩 is too early. The bishop has reached 3c, so 2d is guarded now.',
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
            slip: [4],
            moves: '8b4b 2e2d 2c2d 2h2d P*2c 2d2c+ 3a3b 2c2b',
            notes: {
              0: '△４二飛と先に飛車を動かしました。角がまだ２二にいるので、２四を守る駒がありません。',
              1: '▲２四歩とすぐぶつけます。角が３三へ上がると消えてしまうチャンスです。',
              3: '▲同飛と取り返し、飛車が前に出ました。次は２三へ進んで成る狙いです。',
              4: '△２三歩と打って止めに来ました。でも、この歩を守る駒がいません。',
              5: '▲同飛成。歩を取って、飛車が龍（成った飛車）になりました。２二の角にも当たっています。',
              6: '△３二銀で龍を追い払うつもりです。ところが、角を守っていたのはこの銀でした。',
              7: '▲同龍で角を取りました。３二の銀は横へ動けないので、龍を取り返せません。',
            },
            notesEn: {
              0: '△4二飛 moves the rook first. The bishop is still on 2b, so nothing guards 2d.',
              1: '▲2四歩 strikes at once. The chance disappears as soon as the bishop reaches 3c.',
              3: '▲同飛 recaptures and brings the rook forward. Next it wants to promote on 2c.',
              4: '△2三歩 tries to stop the rook, but nothing protects this pawn.',
              5: '▲同飛成 takes the pawn and makes a dragon, a promoted rook. It also attacks the bishop on 2b.',
              6: '△3二銀 tries to chase the dragon away, but this was the silver protecting the bishop.',
              7: '▲同龍 wins the bishop. A silver cannot move sideways, so the one on 3b cannot take the dragon.',
            },
            asks: {
              1: '相手は守りの一手を後回しにしました。飛車の前を守る駒がいるか、確かめてください。',
              5: '飛車の前に壁を作られました。その壁を支えている駒はいますか。',
              7: '当てられてもあわてずに、相手の銀が動いて守りの外れた駒を探してください。',
            },
            asksEn: {
              1: 'They put off a defensive move. Check whether anything guards the squares in front of your rook.',
              5: 'They put up a wall in front of your rook. Is anything holding that wall up?',
              7: 'You are under attack, but stay calm. Find the piece that lost its protection when the silver moved.',
            },
            comment: '角を得して、龍もできました。３二の銀がどくと４二の飛車が龍に届くので、次は龍を２八へ引いて安全にします。',
            commentEn: 'Sente has won a bishop and made a dragon. If the silver leaves 3b, the rook on 4b reaches the dragon, so next bring it home to 2h.',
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
