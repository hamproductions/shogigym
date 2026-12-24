const quietGame = [
  {
    kind: 'main',
    moves: '7i6h',
    notes: {
      0: '▲６八銀は７七へ上がる準備です。７七の銀は８六と６六の両方に利き、矢倉の壁の中心になります。',
    },
    notesEn: {
      0: '▲6八銀 heads for 7g. A silver there covers both 8f and 6f and forms the center of the Yagura wall.',
    },
    asks: {
      0: '後手の飛車先の歩は、やがて８筋へ伸びてきます。金の入る７八を空けたまま、８六を守る駒を前へ運び始めてください。',
    },
    asksEn: {
      0: 'Gote’s rook pawn will soon advance on the eighth file. Start bringing up a defender for 8f, and leave 7h free for a gold.',
    },
    branches: [
      {
        kind: 'main',
        moves: '7a6b 5g5f',
        notes: {
          1: '▲５六歩で５七を空けます。角を７九へ引いた後、５七へ出られるようになります。',
        },
        notesEn: {
          1: '▲5六歩 empties 5g. After the bishop drops back to 7i, it can come out to that square.',
        },
        branches: [
          {
            kind: 'main',
            moves: '5c5d 6i7h 3a4b 3i4h 4a3b 4i5h 5a4a',
            notes: {
              1: '▲７八金で８七を守ります。この金は玉が８八に入ったあとも隣で守り続けます。',
              3: '▲４八銀で右の銀も動かし、５七を守ります。囲いができた後は、攻めにも出られる銀です。',
              4: '△３二金は２三を守る手で、後手も先手と同じ形を目指しています。',
              5: '▲５八金で右の金を左へ運びます。行き先は、６六の歩を後ろから支える６七です。',
            },
            notesEn: {
              1: '▲7八金 guards 8g. The same gold stays beside the king once it reaches 8h.',
              3: '▲4八銀 develops the right silver and guards 5g. Once the castle is built, this silver can also join the attack.',
              4: '△3二金 guards 2c. Gote is aiming for the same structure.',
              5: '▲5八金 starts the right gold on its way to 6g, where it will back up the pawn on 6f.',
            },
            asks: {
              1: '８七の歩には、まだ味方の駒が利いていません。飛車先の歩交換に備えて、守りを一枚足してください。',
            },
            asksEn: {
              1: 'Nothing guards the pawn on 8g yet. Add a defender before Gote can trade pawns on the rook’s file.',
            },
            branches: [
              {
                kind: 'main',
                moves: '5h6g 7c7d 6h7g',
                notes: {
                  0: '▲６七金で６六の歩を守り、７八の金の利きにも入ります。この金を取られても、もう一枚の金で取り返せます。',
                  2: '▲７七銀で金銀三枚の壁ができました。８六への利きがあるので、８筋の歩を突かれても受けられます。',
                },
                notesEn: {
                  0: '▲6七金 protects the pawn on 6f and stands within reach of the gold on 7h, which can recapture there.',
                  2: '▲7七銀 completes the wall of two golds and a silver. It covers 8f against a push on the eighth file.',
                },
                asks: {
                  0: '右から寄せてきた金の定位置を決めます。後手の角ににらまれている歩を、後ろから支えてください。',
                },
                asksEn: {
                  0: 'Settle the gold that came over from the right. Use it to back up the pawn that Gote’s bishop is eyeing.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '6a5b 8h7i 4b3c 5i6i 2b3a 3g3f 4c4d',
                    notes: {
                      1: '▲７九角で８八を空け、角を右側の斜めの線へ向けます。ただし７九も玉の通り道なので、角はもう一度動く必要があります。',
                      3: '▲６九玉で、玉が囲いへ一歩近づきます。７九の角がどくまで、玉はここで待ちます。',
                      4: '△３一角も２二を空ける手です。後手玉は２二へ向かいます。',
                      5: '▲３六歩で３七を空け、銀や桂が出る道を作ります。囲いのあとに攻める準備です。',
                    },
                    notesEn: {
                      1: '▲7九角 vacates 8h and turns the bishop toward the right side. But 7i is on the king’s route as well, so the bishop has to move once more.',
                      3: '▲6九玉 brings the king a step closer. It waits here until the bishop leaves 7i.',
                      4: '△3一角 likewise clears 2b, where Gote’s king is headed.',
                      5: '▲3六歩 opens 3g for the silver or knight, preparing the attack that follows the castle.',
                    },
                    asks: {
                      1: '玉を入れたい８八には、まだ別の駒がいます。前の斜めの線は自分の駒で止まっているその駒を、働く場所へ移してください。',
                    },
                    asksEn: {
                      1: 'Another piece still occupies 8h, the king’s future home, and its forward diagonal is blocked by your own men. Move it somewhere more useful.',
                    },
                    comment: '金銀三枚の壁ができ、囲いの骨組みは完成です。ただし玉はまだ６九にいます。次は角をどかして、玉を８八へ運びます。',
                    commentEn:
                      'The wall of two golds and a silver is ready, but the king is still on 6i. Next, move the bishop out of the way and walk the king to 8h.',
                    branches: [
                      {
                        kind: 'alt',
                        moves: '9g9f 3b4c 4g4f 9c9d 7i5g 4a3b 6i7i 3b2b 7i8h',
                        notes: {
                          0: '▲９六歩で９七を空けます。８八へ入った玉が攻められたときの逃げ道になります。',
                          2: '▲４六歩で４七を空けます。右の銀が上がれるようになり、４筋から攻める準備にもなります。',
                          4: '▲５七角で７九を空けます。今は４六と６六の自分の歩で角道が止まっていますが、玉が通れることを優先します。',
                          5: '後手も玉を２二へ運んでいます。先に攻められる心配がないうちに、先手も玉を囲いに入れます。',
                          6: '▲７九玉。角がどいたマスを通り、次に８八へ入ります。',
                          8: '▲８八玉で、玉が囲いに入りました。７八・６七の金と７七の銀が、横と前からの攻めを受け止めます。',
                        },
                        notesEn: {
                          0: '▲9六歩 empties 9g, an escape square for the king once it has reached 8h.',
                          2: '▲4六歩 empties 4g for the right silver and prepares an attack on the fourth file.',
                          4: '▲5七角 clears 7i. Sente’s own pawns on 4f and 6f still block the bishop, but opening the king’s road comes first.',
                          5: 'Gote is also walking toward 2b. Sente finishes castling before the pieces make contact.',
                          6: '▲7九玉 uses the vacated square; 8h is next.',
                          8: '▲8八玉 completes the castle. The golds on 7h and 6g and the silver on 7g shield the king from the front and side.',
                        },
                        asks: {
                          4: '玉は６九で足止めされています。攻めにも使える形で、８八への通り道を開けてください。',
                        },
                        asksEn: {
                          4: 'Your king is stuck on 6i. Open its path to 8h while keeping the piece you move useful.',
                        },
                        comment:
                          '玉が８八に入り、矢倉が完成しました。金二枚と銀が、玉の前と横を守ります。守りが済んだので、次は右側の桂と飛車を攻めに使います。',
                        commentEn:
                          'The king is on 8h and the Yagura castle is complete. Two golds and a silver guard its front and side. Now bring the knight and rook on the right into the attack.',
                        branches: [
                          {
                            kind: 'alt',
                            moves: '1c1d 2i3g 6b7c 2h2i 7d7e 7f7e 3a7e',
                            notes: {
                              1: '▲３七桂は４五や２五へ跳ぶ準備です。同時に２九が空き、飛車を下段へ引けるようになります。',
                              3: '▲２九飛は下段を横に守りながら、２筋への縦の利きも残します。３七の桂も飛車の邪魔をしていません。',
                              4: '△７五歩は７筋の歩をぶつけ、三段目の銀が前へ出る場所を作る手です。',
                              5: '▲同歩と取ると、後手は角で取り返して持ち歩を作れます。先手も歩を一枚手に入れます。',
                              6: '△同角で、３一の角が一気に前線へ出ました。角は６六の歩にも当たっていますが、６七の金と７七の銀が守っています。',
                            },
                            notesEn: {
                              1: '▲3七桂 prepares jumps to 4e or 2e. It also vacates 2i, so the rook can drop to the back rank.',
                              3: '▲2九飛 guards the back rank sideways and still bears down the second file. The knight on 3g no longer blocks it.',
                              4: '△7五歩 offers a pawn trade that will open 7d for the silver on 7c.',
                              5: 'After ▲同歩 Gote recaptures with the bishop. Each side gains a pawn in hand.',
                              6: '△同角 swings the bishop from 3a to the front. It eyes the pawn on 6f, which the gold on 6g and the silver on 7g defend.',
                            },
                            asks: {
                              1: '玉の守りは済みました。右側で眠っている駒を起こし、攻めに参加させてください。',
                              3: '桂が跳ねて下段ががら空きになりました。２筋の攻めを残したまま、角の打ち込みなどに備える一手はどれですか？',
                            },
                            asksEn: {
                              1: 'The king is safe. Wake up an idle piece on the right and bring it into the attack.',
                              3: 'The knight’s jump leaves the back rank open. Which move covers it against drops and still keeps the pressure on the second file?',
                            },
                            branches: [
                              {
                                kind: 'main',
                                moves: '2g2f 7c7d 2f2e',
                                notes: {
                                  0: '▲２六歩で飛車の前の歩を動かします。次に２五へ進めると、２四で歩をぶつけられます。',
                                  1: '△７四銀で角の後ろを支え、銀も７筋の攻めに加わります。',
                                  2: '▲２五歩で飛車先を伸ばし、２四で歩をぶつける準備をします。',
                                },
                                notesEn: {
                                  0: '▲2六歩 starts the pawn in front of the rook. From 2e it will be ready to make contact on 2d.',
                                  1: '△7四銀 supports the bishop and joins the play on the seventh file.',
                                  2: '▲2五歩 extends the rook’s pawn and prepares contact on 2d.',
                                },
                                branches: [
                                  {
                                    kind: 'main',
                                    moves: '7e6d',
                                    notes: {
                                      0: '△６四角と引き、今度は４六の歩に狙いをつけます。角の向きが変わるたびに、守る駒を確かめてください。',
                                    },
                                    notesEn: {
                                      0: '△6四角 retreats and now targets the pawn on 4f. Recheck Sente’s defenders each time the bishop changes direction.',
                                    },
                                    comment:
                                      '桂が３七、飛車が下段に構え、攻めの形ができました。後手の角と銀も前へ出ています。次は▲４五歩と突いて、４筋から戦いを始められます。',
                                    commentEn:
                                      'With the knight on 3g and the rook on the back rank, Sente is ready to attack. Gote’s bishop and silver are active too. Next, ▲4五歩 can open the fight on the fourth file.',
                                  },
                                  {
                                    kind: 'alt',
                                    slip: true,
                                    moves: '6c6d P*7f 7e6f 7g6f',
                                    notes: {
                                      0: '△６四歩は自然に見えますが、７五の角が帰る道を自分でふさぎました。',
                                      1: '▲７六歩打で角に当てます。８六、６六、９七はどこも先手の駒が利いていて、角の逃げ場がありません。',
                                      2: '△６六角と、せめて歩を一枚取ってきました。',
                                      3: '▲同銀で角を取ります。',
                                    },
                                    notesEn: {
                                      0: '△6四歩 looks natural, but it blocks the way home for Gote’s own bishop on 7e.',
                                      1: '▲7六歩打 attacks the bishop. Sente covers 8f, 6f and 9g, so the bishop has nowhere safe to go.',
                                      2: '△6六角 at least takes a pawn on the way out.',
                                      3: '▲同銀 captures the bishop.',
                                    },
                                    asks: {
                                      1: '後手の角が動ける場所を一つずつ数えてください。帰り道がないなら、持っている駒で何ができますか？',
                                    },
                                    asksEn: {
                                      1: 'Count the squares Gote’s bishop can move to. If it has no way home, what can you do with the piece in your hand?',
                                    },
                                    comment:
                                      '渡したのは歩一枚で、角を捕まえました。大きな駒が前に出てきたら、取る手より先に帰り道を調べます。次は２四の歩交換から攻められます。',
                                    commentEn:
                                      'Sente caught a bishop and gave up only one pawn. When a big piece comes forward, look at its way back first. Next, Sente can attack with a pawn trade on 2d.',
                                  },
                                ],
                              },
                              {
                                kind: 'deviation',
                                moves: '6f6e 7e5g+ 6g5g 7c7d',
                                punishNote: '６六の歩が動くと、７五の角から５七の角まで道が通ります。△５七角成と先に交換され、陣形を崩されます。',
                                punishNoteEn:
                                  'Moving the pawn from 6f opens the line from the bishop on 7e to the one on 5g. △5七角成 lets Gote trade first and breaks up Sente’s formation.',
                                notes: {
                                  0: '▲６五歩は角の帰り道の６四をふさぐ手ですが、自分の角への道も開けてしまいました。',
                                  1: '△５七角成と、後手から先に交換できます。',
                                  2: '▲同金と取ると、７七の銀の横にいた金が５七へ離れます。▲同銀のほうがまだ囲いは残りますが、角を打たれる隙ができます。',
                                  3: '△７四銀で後手の攻めが前へ出ます。後手は角も持っているので、先手は薄くなった左側が心配です。',
                                },
                                notesEn: {
                                  0: '▲6五歩 covers 6d, the bishop’s way home, but it also opens the line to Sente’s own bishop.',
                                  1: '△5七角成. Gote gets to start the trade.',
                                  2: '▲同金 pulls away the gold that stood beside the silver on 7g. ▲同銀 would keep the castle, but it leaves gaps for a bishop drop.',
                                  3: '△7四銀 brings Gote’s attack forward. With a bishop in Gote’s hand too, Sente has to worry about the thinner left side.',
                                },
                                comment: '角どうしの間にある歩は、道をふさぐふたです。突く前に、その後ろの道が誰の役に立つかを確かめます。',
                                commentEn: 'A pawn standing between two bishops works as a lid. Before you push it, check who profits from the open line.',
                              },
                            ],
                          },
                          {
                            kind: 'alt',
                            slip: [2],
                            moves: '3a6d 2i3g 6d4f 5g4f',
                            notes: {
                              0: '△６四角で４六の歩をにらんできました。',
                              1: '▲３七桂。４六の歩は５七の角が守っているので、桂を使う準備を続けられます。',
                              2: '△４六角と歩を取りました。守りの角が見えていない手です。',
                              3: '▲同角で角を取ります。歩一枚と角の交換なので、大きな得です。',
                            },
                            notesEn: {
                              0: '△6四角 aims at the pawn on 4f.',
                              1: '▲3七桂. The bishop on 5g guards the pawn on 4f, so Sente can go on developing the knight.',
                              2: '△4六角 takes the pawn without noticing the bishop that guards it.',
                              3: '▲同角 takes the bishop. A bishop for one pawn is a big gain.',
                            },
                            asks: {
                              1: '後手の角が歩を狙っています。その歩に守りがあるかを確かめ、足りていれば右側の駒を起こしてください。',
                            },
                            asksEn: {
                              1: 'Gote’s bishop is aiming at a pawn. Check whether it is guarded, and if it is, wake up a piece on the right.',
                            },
                            comment: '角得になりました。持ち駒の角はいつでも打てるので、飛車を下段へ引いて自陣を整えてから攻めても間に合います。',
                            commentEn:
                              'Sente is a bishop ahead. It can be dropped at any time, so there is time to drop the rook back and tidy the camp before attacking.',
                          },
                        ],
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    slip: [4],
                    moves: '8d8e 8h7i 8e8f 8g8f 8b8f 7g8f',
                    notes: {
                      0: '△８五歩と、後手は囲いを後回しにして飛車の前の歩を伸ばしてきました。',
                      1: '▲７九角。８六には銀と歩が利いているので、あわてず予定の場所へ角を引きます。',
                      2: '△８六歩とぶつけてきました。',
                      3: '▲同歩と歩で取ります。後ろに銀の利きが残るので、飛車は８六へ入れません。',
                      4: '△同飛は、銀の利きを見落とした手です。',
                      5: '▲同銀で飛車を取りました。',
                    },
                    notesEn: {
                      0: '△8五歩. Gote leaves the castle for later and pushes the pawn in front of the rook.',
                      1: '▲7九角. The silver and the pawn both cover 8f, so there is no need to change the plan.',
                      2: '△8六歩 makes contact.',
                      3: '▲同歩 takes with the pawn. The silver still stands guard behind it, so the rook cannot safely come to 8f.',
                      4: '△同飛 overlooks the silver.',
                      5: '▲同銀 wins the rook.',
                    },
                    asks: {
                      1: '８筋の歩が近づいてきました。８六に利いている駒を数えてから、予定の手を続けられるか決めてください。',
                      3: '取り返せる駒は二枚あります。取った後も守りの利きが残るのは、どちらですか？',
                      5: '後手は歩を取りながら前へ出てきました。その場所に味方の利きはありますか？',
                    },
                    asksEn: {
                      1: 'The eighth-file pawn is coming closer. Count your guards of 8f, then decide whether you can carry on with your plan.',
                      3: 'Two pieces can recapture. Which one leaves a guard behind it?',
                      5: 'Gote took a pawn and came forward. Does one of your pieces cover that square?',
                    },
                    comment: '飛車を取り、代わりに渡したのは歩一枚です。次は銀を７七へ戻し、囲いを元の形に直します。',
                    commentEn: 'Sente has won a rook and lost only a pawn. Next, return the silver to 7g and repair the castle.',
                  },
                ],
              },
              {
                kind: 'deviation',
                moves: '8h7i 2b6f 6h7g 6f3c',
                punishNote: '６六の歩を守っていたのは８八の角だけです。角を先に引くと、△６六角とただで歩を取られます。',
                punishNoteEn: 'The bishop on 8h was the only guard of the pawn on 6f. If it leaves first, △6六角 takes that pawn for nothing.',
                notes: {
                  0: '▲７九角は玉の場所を空ける手ですが、まだ早すぎます。６六の歩を支える金が来ていません。',
                  1: '△６六角と歩を取られました。後手の角は、開いたままの斜めの線を一気に進めます。',
                  2: '▲７七銀と角に当てて追い返します。形は整いますが、取られた歩は戻りません。',
                  3: '△３三角と安全な場所へ帰りました。後手だけが歩を一枚持っています。',
                },
                notesEn: {
                  0: '▲7九角 makes room for the king, but it comes too early. No gold is supporting the pawn on 6f yet.',
                  1: '△6六角 takes the pawn. Gote’s bishop travels down a diagonal that is still open.',
                  2: '▲7七銀 attacks the bishop and drives it away. The shape is fine, but the lost pawn does not come back.',
                  3: '△3三角 returns to safety. Only Gote has a pawn in hand.',
                },
                comment: '駒を動かす前に、その駒が何を守っているかを見ます。先に金を６七へ上げれば、角は安心して引けます。',
                commentEn: 'Before moving a piece, look at what it guards. Bring the gold to 6g first, and the bishop is free to retreat.',
              },
            ],
          },
          {
            kind: 'alt',
            moves: '8d8e 6h7g 5c5d 6i7h 3a4b 3i4h',
            notes: {
              0: '△８五歩と、早めに８筋を伸ばしてきました。次に△８六歩と歩を交換する狙いです。',
              1: '▲７七銀と上がり、８六を守ります。この銀は、そのまま矢倉の壁になります。',
              2: '△５四歩と、中央の歩を突きました。',
              3: '▲７八金と上がり、８七も守ります。銀と金が並びました。',
              4: '△４二銀と、相手も守りを固めます。',
              5: '▲４八銀と、右の銀も動かします。このあとは、いつもの矢倉と同じように囲えます。',
            },
            notesEn: {
              0: '△8五歩 goes ahead early on the eighth file. Next Gote wants to trade pawns with △8六歩.',
              1: '▲7七銀 guards 8f. The same silver becomes part of the Yagura wall.',
              2: '△5四歩 pushes the center pawn.',
              3: '▲7八金 guards 8g as well. Silver and gold now stand together.',
              4: '△4二銀. Gote builds up too.',
              5: '▲4八銀 brings out the right silver. From here Sente castles as in the usual Yagura.',
            },
            asks: {
              1: '次に８筋の歩を交換されます。囲いに使う駒で、８六を守ってください。',
              3: '８筋の守りを、もう一枚増やしてください。玉の横にもなる場所です。',
            },
            asksEn: {
              1: 'Next they want to trade pawns on the eighth file. Guard 8f with a piece your castle needs anyway.',
              3: 'Add one more guard on the eighth file, on a square that will be beside your king.',
            },
            comment: '８筋は銀と金で止まりました。右の金を６七へ、角を７九へ動かして、玉を８八に入れます。',
            commentEn: 'Silver and gold hold the eighth file. Next bring the right gold to 6g and the bishop to 7i, and walk the king to 8h.',
          },
        ],
      },
      {
        kind: 'alt',
        slip: true,
        moves: '2b6f 8h6f 3a2b B*1e 2b3c 1e3c+ 2a3c 6f3c+',
        notes: {
          0: '△６六角と、角で歩を取ってきました。',
          1: '▲同角と取り返します。８八の角が、６六までまっすぐ利いていました。歩一枚と引きかえに角が取れます。',
          2: '△２二銀と、角がいなくなった場所を守りました。',
          3: '▲１五角と、取った角を打って王手をかけます。',
          4: '△３三銀と、道をふさいで受けました。',
          5: '▲同角右成と銀を取り、また王手です。６六の角も３三に利いているので、取られても取り返せます。',
          6: '△同桂と取りました。',
          7: '▲同角成と桂も取り、また王手です。',
        },
        notesEn: {
          0: '△6六角 takes a pawn with the bishop.',
          1: '▲同角 takes back. The bishop on 8h looked straight at 6f, so Sente wins a bishop for one pawn.',
          2: '△2二銀 guards the place the bishop has left.',
          3: '▲1五角 drops the captured bishop with check.',
          4: '△3三銀 blocks the road.',
          5: '▲同角右成 takes the silver with check. The other bishop on 6f also covers 3c, so Sente can take back.',
          6: '△同桂 takes.',
          7: '▲同角成 takes the knight too, with another check.',
        },
        asks: {
          1: '取れる駒はありますか。',
          3: '相手の玉まで、斜めの道が通っています。取った駒をすぐに使ってください。',
          5: '道をふさいだ駒に、角が二枚とも利いています。打ったばかりの角で取ってください。',
        },
        asksEn: {
          1: 'Is there a piece you can take?',
          3: 'A diagonal leads straight to their king. Use the piece you have just won.',
          5: 'Both of your bishops reach the piece that blocks the road. Take it with the one you just dropped.',
        },
        comment: '歩一枚で銀と桂を得して、馬もできました。角の道に取れる駒がいないか、相手が動くたびに見ておきます。',
        commentEn: 'Sente won a silver and a knight for one pawn and has a horse. After every move, look along the bishop’s line for something to take.',
      },
    ],
  },
]

export default {
  id: 'yagura--24te',
  title: '矢倉24手組：壁を作ってから玉を運ぶ',
  titleEn: 'The 24-Move Yagura: Build the Walls Before the King Moves In',
  myStrategy: 'yagura',
  opponentStrategy: 'yagura',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '標準的な矢倉24手組の配置と駒の経路を新ペタショック定跡（MIT）で照合。駒組み、玉の入城、大駒の配置、７筋の接触を独立して観察する手順と説明を新しく構成。',
  goalFormation:
    '24手で金７八・６七、銀７七、角７九、玉６九の矢倉の骨組みを作る。別の枝で角５七を経て玉が７九・８八へ入り、桂３七・飛車２九の配置と７筋の歩交換を読む。',
  goalLabel: '骨組みができても玉はまだ６九',
  ideas: [
    {
      ja: '角が玉の入る場所をふさいでいたら、引いて反対側の斜めの線に乗せ替えます。玉の場所を空ける手と、角の新しい働き場所を作る手を一度に済ませられます。',
      en: 'When your bishop sits where your king wants to go, pull it back onto the diagonal that faces the other side. One retreat frees the king’s square and gives the bishop new work.',
    },
    {
      ja: '相手の角が向きを変えたら、新しい斜めの線をたどり、最初に当たる自分の歩を探します。次はその歩にほかの駒も集まってくるので、今のうちに守りを数えます。',
      en: 'When the opponent’s bishop changes diagonal, follow the new line to the first pawn of yours it meets. Other pieces will join the attack on that pawn, so count its guards now.',
    },
    {
      ja: '桂が跳ねて一番下の段が空いたら、飛車をそこまで引きます。打ち込みを横の利きで防ぎながら、縦の攻めはそのまま残せます。',
      en: 'When your knight has jumped and left the back rank thin, drop the rook down to it. It guards sideways against drops and still attacks along its file.',
    },
  ],
  goalSfen: 'ln3kbnl/1r1sg1g2/p2p2spp/1pp1ppp2/9/2PPP1P2/PPSG1P1PP/2G2S1R1/LNBK3NL b - 1',
  rootComment:
    '金銀を左に集めて「矢倉」という囲いを作り、玉を８八へ入れてから、右の飛車と桂で攻める戦い方です。相手も同じように固めてくるので、先に組み上げることより、駒を動かす順番で道をふさがないことが大切です。角がどこにいると玉の邪魔になるかを見ながら進めてください。',
  rootCommentEn:
    'Gather the golds and silver on the left in a castle called Yagura, bring the king to 8h, then attack with the rook and knight on the right. Gote builds the same wall, so the order of moves matters: a piece in the wrong place blocks its own king. Keep asking where Sente’s bishop stands in the king’s way.',
  line: {
    moves: '7g7f',
    notes: {
      0: '▲７六歩で角道を開けます。７七も空き、後で左の銀が上がる場所になります。',
    },
    notesEn: {
      0: '▲7六歩 opens the bishop’s diagonal. It also empties 7g, where the left silver will stand later.',
    },
    branches: [
      {
        kind: 'main',
        moves: '8c8d 6g6f 3c3d',
        notes: {
          1: '▲６六歩で角道を止め、角交換を避けます。これで落ち着いて囲えますが、角の働きは一時的に弱くなるので、後で７九へ引いて使い直します。',
          2: '△３四歩で後手の角は６六の歩に当たります。先手はこの歩を守る金を後で用意します。',
        },
        notesEn: {
          1: '▲6六歩 closes the diagonal and avoids a bishop trade. It buys time for the castle, but the bishop loses scope and will be rerouted through 7i later.',
          2: '△3四歩 points Gote’s bishop at the pawn on 6f. Sente will bring a gold to support that pawn.',
        },
        asks: {
          1: '後手が３筋の歩を突くと、角どうしが向かい合います。交換を避けて、じっくり囲う将棋にするための一手はどれですか？',
        },
        asksEn: {
          1: 'If Gote pushes the third-file pawn, the bishops will face each other. Which move avoids the trade and keeps the game slow enough to build a castle?',
        },
        branches: quietGame,
      },
      {
        kind: 'alt',
        moves: '3c3d 6g6f 8c8d',
        notes: {
          0: '△３四歩と、角の道を開けてきました。角どうしが向かい合います。',
          1: '▲６六歩と、すぐに角の道を閉じます。矢倉は、角を交換させずに組む形です。',
          2: '△８四歩と、飛車の前の歩も突いてきました。',
        },
        notesEn: {
          0: '△3四歩 opens the bishop’s line, and the two bishops face each other.',
          1: '▲6六歩 closes the line at once. A Yagura is built without trading bishops.',
          2: '△8四歩 also starts the pawn in front of the rook.',
        },
        asks: {
          1: '角どうしが向かい合いました。間に歩を一枚はさんで、交換を止めてください。',
        },
        asksEn: {
          1: 'The bishops face each other. Put a pawn between them and stop the trade.',
        },
        branches: quietGame,
      },
    ],
  },
}
