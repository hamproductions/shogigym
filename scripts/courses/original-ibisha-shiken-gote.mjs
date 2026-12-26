export default {
  id: 'ibisha-vs-shikenbisha--gote',
  title: '後手居飛車対四間飛車：舟囲いを組んで待つ',
  titleEn: 'Gote Static Rook vs Fourth File Rook: Build a Boat Castle and Wait',
  myStrategy: 'ibisha',
  opponentStrategy: 'shikenbisha',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '先手四間飛車に対する後手居飛車の舟囲いと中央銀の標準配置から独立して構成。新ペタショック定跡（MIT）の候補手を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation: '後手は玉３二、金４二・５二、銀５三・６二、飛車８二。６四の歩が６五を見張り、先手の６筋の攻めを待ち受ける。先手の角７七は８六を守っている。',
  goalLabel: '舟囲いを完成させ、６筋の攻めに備える',
  ideas: [
    {
      ja: '飛車の前の歩を交換する前に、ぶつかるマスを守る相手の駒を数えます。角や金が利いていれば待ち、誰も守っていなければすぐ交換します。',
      en: 'Before trading the pawn in front of your rook, count what guards the square where the pawns meet. If a bishop or gold covers it, wait. If nothing does, trade at once.',
    },
    {
      ja: 'おたがいが角を持ったら、自分の玉と飛車が同じ斜めの線に並んでいないかを見ます。並んでいたら、攻める前に玉を一歩ずらします。',
      en: 'Once both sides hold a bishop, check whether your king and rook share a diagonal. If they do, step the king aside before you attack.',
    },
    {
      ja: '相手の飛車と銀が一つの歩の後ろに並んだら、次はその歩を突いてきます。ぶつかるマスに自分の歩を利かせておけば、突かれても歩で取れます。',
      en: 'When the enemy rook and silver line up behind one pawn, that pawn is about to be pushed. Place a pawn of your own to cover the point of contact, and you can answer the push by taking it.',
    },
    {
      ja: '銀が自分の歩の正面に出てきたら、後ろに飛車が利いていても取ります。取り返されて失うのは歩だけで、銀が手に入ります。',
      en: 'When a silver steps directly in front of your pawn, take it even if a rook supports it. The recapture costs you only a pawn, and you hold a silver.',
    },
  ],
  goalSfen: 'ln5nl/1r1sggkb1/p3sp1p1/2ppp1p1p/1p7/2PPPP2P/PPBS2PP1/3RG1SK1/LN3G1NL b - 1',
  rootComment:
    '先手は飛車を６筋へ動かす「四間飛車」で攻めます。後手は飛車を動かさず、玉を３二へ運んで「舟囲い」を作ります。少ない手数でできる小さな囲いです。金と銀を中央に集め、先手が６筋の歩を突いてきた時に得をする形を目指します。',
  rootCommentEn:
    'Sente swings the rook to the sixth file, which is called Fourth File Rook, and attacks there. Gote leaves the rook at home and builds a Boat castle, a small castle that takes few moves, with the king on 3b. Golds and silvers gather in the center, so that Gote comes out ahead when Sente pushes the sixth-file pawn.',
  line: {
    moves: '7g7f 8c8d 6g6f 8d8e',
    notes: {
      1: '△８四歩で飛車の前を進めます。飛車を動かさずに８筋から攻める「居飛車」の作戦です。',
      2: '▲６六歩で角の道を止めました。飛車を横へ動かす作戦に進む合図です。',
      3: '△８五歩で次に８六の歩交換を狙います。先手は角を７七へ上げて守ることになります。',
    },
    notesEn: {
      1: '△8四歩 starts the pawn in front of the rook. Gote will attack on the eighth file with the rook at home, which is called Static Rook.',
      2: '▲6六歩 closes the diagonal, a sign that Sente will move the rook sideways.',
      3: '△8五歩 threatens a pawn trade on 8f, so Sente has to guard it with the bishop.',
    },
    asks: {
      3: '先手は角の道を止めました。飛車の筋で圧力をかけ、先手の角を守りに使わせてください。',
    },
    asksEn: {
      3: 'Sente has closed the bishop’s diagonal. Put pressure on your rook’s file and tie that bishop to defense.',
    },
    branches: [
      {
        kind: 'main',
        moves: '8h7g',
        notes: {
          0: '▲７七角で８六を守りました。この角はしばらく、８筋の守りから離れられません。',
        },
        notesEn: {
          0: '▲7七角 covers 8f. For now the bishop cannot leave that duty.',
        },
        branches: [
          {
            kind: 'main',
            moves: '3c3d 2h6h 7a6b 5i4h 5c5d 4h3h 5a4b',
            notes: {
              0: '△３四歩で角の道を開け、６六の歩をにらみます。この歩が動けば、角どうしが向かい合います。',
              1: '▲６八飛で四間飛車です。先手の攻めは６筋から来ます。',
              2: '△６二銀。攻められる６筋の近くへ銀を上げ、早めに守りを始めます。',
              4: '△５四歩で５三を空けます。銀が中央へ出るための場所です。',
              6: '△４二玉と、先手の飛車から遠い方へ歩き始めます。６筋が破られても、玉まで一緒に攻められにくくなります。',
            },
            notesEn: {
              0: '△3四歩 opens the diagonal toward the pawn on 6f. If that pawn ever moves, the bishops face each other.',
              1: '▲6八飛 is Fourth File Rook. Sente’s attack will come on the sixth file.',
              2: '△6二銀 brings a silver near the sixth file, where the attack will come.',
              4: '△5四歩 empties 5c, a square a silver will use to enter the center.',
              6: '△4二玉 starts walking away from Sente’s rook, so a break on the sixth file does not hit the king too.',
            },
            asks: {
              6: '先手の飛車がいる筋と、自分の飛車がいる筋。その両方から離れる方向へ玉を動かし始めてください。',
            },
            asksEn: {
              6: 'Start moving your king away from both the file of Sente’s rook and the file of your own.',
            },
            branches: [
              {
                kind: 'main',
                moves: '3h2h 4b3b 3i3h 6a5b 7i7h 3a4b 5g5f 7c7d 6i5h 4b5c 1g1f 1c1d 7h6g 4a4b',
                notes: {
                  1: '△３二玉で、舟囲いの玉の位置に着きました。角の隣なので、２二の角を玉が守っています。',
                  3: '△５二金を玉と中央の間に置きます。５三や６三で駒がぶつかった時も、この金が取り返せます。',
                  5: '△４二銀。角のそばに残っていた銀を、中央の５三へ運ぶ途中です。',
                  7: '△７四歩で７三を空けます。あとで桂が跳ねて、攻めに加わる道になります。',
                  9: '△５三銀で６四と４四に利かせます。先手が中央へ来ても、この銀が受け止めます。',
                  11: '△１四歩と同じように端を突き返します。玉の逃げ道が広がり、先手だけに端を攻められずに済みます。',
                  12: '▲６七銀で飛車と銀が６六の歩の後ろに並びました。次に６五へ突く準備です。',
                  13: '△４二金で、５三の銀を二枚の金が守ります。玉の隣も固まり、戦える形になりました。',
                },
                notesEn: {
                  1: '△3二玉 reaches its home in the Boat castle. Beside the bishop, the king also protects it.',
                  3: '△5二金 stands between king and center. If pieces clash on 5c or 6c, this gold can recapture.',
                  5: '△4二銀 is on its way to 5c, so a silver that was doing little joins the center.',
                  7: '△7四歩 empties 7c, so the knight can jump out later and join the attack.',
                  9: '△5三銀 covers 6d and 4d, ready to meet anything Sente sends to the center.',
                  11: '△1四歩 answers on the edge. It gives the king an escape route and stops Sente from taking more space there.',
                  12: '▲6七銀 lines up rook and silver behind the pawn on 6f, preparing the push to 6e.',
                  13: '△4二金 gives the silver on 5c the support of both golds and firms up the king’s side.',
                },
                asks: {
                  3: '戦いになりそうな中央と玉との間に、守りの駒を寄せてください。',
                  9: '先手の攻めが来る前に、移動の途中で止まっている駒があります。目的地まで進めて、盤の真ん中を見張らせてください。',
                  13: '中央の銀は、戦いになれば最初に狙われます。守りの駒二枚で支えられるように陣形を締めてください。',
                },
                asksEn: {
                  3: 'Place a defender between your king and the center, where fighting is likely.',
                  9: 'One of your pieces is still halfway to its post. Finish its trip before Sente attacks, so that it watches the middle of the board.',
                  13: 'The silver in the center will be the first target. Tighten your position so that two defenders support it.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '4g4f 6c6d',
                    notes: {
                      1: '△６四歩で６五を見張ります。▲６五歩と突かれても、△同歩と取れます。',
                    },
                    notesEn: {
                      1: '△6四歩 watches 6e. If Sente pushes ▲6五歩, Gote can simply take with △同歩.',
                    },
                    asks: {
                      1: '先手は飛車の前の歩を突く準備ができています。突かれた時に一番安い駒で取れるように備えてください。',
                    },
                    asksEn: {
                      1: 'Sente is ready to push the pawn in front of the rook. Prepare to capture it with your cheapest piece.',
                    },
                    comment: '３二の玉と金二枚の舟囲いが完成し、６四の歩が先手の仕掛けを待っています。攻めを急がず、先手がどの歩を動かすかを見て応じます。',
                    commentEn:
                      'The Boat castle is complete, and the pawn on 6d is waiting for Sente’s attack. There is no hurry. Watch which pawn Sente moves and answer it.',
                    branches: [
                      {
                        kind: 'alt',
                        slip: true,
                        moves: '6f6e',
                        notes: {
                          0: '▲６五歩は仕掛けを急ぎすぎました。６六が空いて角が向かい合いますが、後手には６四の歩が残っています。',
                        },
                        notesEn: {
                          0: '▲6五歩 starts the fight too soon. It clears 6f between the bishops, but Gote still has a pawn on 6d.',
                        },
                        branches: [
                          {
                            kind: 'main',
                            moves: '6d6e',
                            notes: {
                              0: '△同歩で後手が一歩得です。先手が角を交換しても、３二の玉が２二の馬を取り返せます。',
                            },
                            notesEn: {
                              0: '△同歩 wins Gote a pawn. If Sente takes the bishop on 2b and promotes, the king on 3b can take the horse.',
                            },
                            asks: {
                              0: '角の道も開いた仕掛けですが、自分の角は玉が守っています。用意しておいた手で応じてください。',
                            },
                            asksEn: {
                              0: 'The bishops’ diagonal opened too, but your king protects your bishop. Answer the way you prepared.',
                            },
                            branches: [
                              {
                                kind: 'main',
                                moves: '7g2b+ 3b2b B*7g B*3c 7g3c+ 2a3c',
                                notes: {
                                  0: '▲２二角成と交換して、後手の玉を引っ張り出します。',
                                  1: '△同玉で角を取り返しました。これで角の交換は五分です。',
                                  2: '▲７七角と打ち直し、玉への王手です。',
                                  3: '△３三角と角を打って止めます。後ろに玉と桂がいるので、交換されても崩れません。',
                                  5: '△同桂で取り返します。玉を動かさずに、桂も前へ出ました。',
                                },
                                notesEn: {
                                  0: '▲2二角成 trades bishops and pulls Gote’s king over.',
                                  1: '△同玉 recaptures, so the bishop trade is even.',
                                  2: '▲7七角 drops the bishop back with check.',
                                  3: '△3三角 blocks with a bishop. King and knight stand behind it, so a trade does no damage.',
                                  5: '△同桂 recaptures. The king stays put and the knight has come out.',
                                },
                                asks: {
                                  1: '角を取られました。守っていた駒で取り返してください。',
                                  3: '遠くからの王手です。取り返せる駒がそろっている場所で止めてください。',
                                  5: '取り返せる駒は三枚あります。玉のまわりの形を崩さずに済む駒を選んでください。',
                                },
                                asksEn: {
                                  1: 'Your bishop was taken. Recapture with the piece that was protecting it.',
                                  3: 'The check comes from far away. Block it where your pieces are ready to recapture.',
                                  5: 'Three of your pieces can recapture. Choose the one that leaves the king and its guards where they are.',
                                },
                                comment: '角の交換は五分で、後手は６五の歩を得したままです。次は△７三桂と跳ねて、その歩を守りながら攻めます。',
                                commentEn:
                                  'The bishops are off evenly and Gote is still a pawn up on 6e. Next, △7三桂 protects that pawn and joins the attack.',
                              },
                              {
                                kind: 'alt',
                                slip: true,
                                moves: '6g6f 6e6f 6h6f 2b6f 7g6f S*3c',
                                notes: {
                                  0: '▲６六銀で６五の歩を取りに来ました。でも、その歩の正面に出ています。',
                                  1: '△同歩で銀を取ります。取り返されても、失うのは歩一枚です。',
                                  2: '▲同飛と歩を取り返しました。今度は飛車が、後手の角の道に入りました。',
                                  3: '△６六角で飛車を取ります。角を取り返されても、飛車のほうが大きな駒です。',
                                  4: '▲同角と取り返し、その角が斜めに後手の玉の近くまで利いています。',
                                  5: '△３三銀と、取った銀を打って角の道を閉じます。大きく得をした時は、玉を固めるのが近道です。',
                                },
                                notesEn: {
                                  0: '▲6六銀 comes to win back the pawn on 6e but steps directly in front of it.',
                                  1: '△同歩 takes the silver. If Sente recaptures, Gote loses only a pawn.',
                                  2: '▲同飛 recaptures the pawn, and now the rook stands on the diagonal of Gote’s bishop.',
                                  3: '△6六角 takes the rook. Even if the bishop is recaptured, the rook is worth more.',
                                  4: '▲同角 recaptures, and this bishop looks toward Gote’s king along the diagonal.',
                                  5: '△3三銀 drops the captured silver to close the diagonal. When far ahead, a safer king is the quickest way to win.',
                                },
                                asks: {
                                  1: '銀が目の前に出てきました。後ろに飛車がいても、交換の損得を数えてください。',
                                  3: '歩を取り返した駒は、自分のどの駒の利きに入っていますか。',
                                  5: '大きく得をしました。次に狙われるのは玉です。先手の角の線をふさいでください。',
                                },
                                asksEn: {
                                  1: 'A silver has stepped up close. Even with a rook behind it, count what each side would lose.',
                                  3: 'Which of your pieces now reaches the one that took your pawn?',
                                  5: 'You are far ahead, so Sente will turn to your king. Close the line of the bishop.',
                                },
                                comment: '銀を取り、角と交換で飛車も手に入れました。次は持ち駒の飛車を先手の陣地に打って、攻めに移ります。',
                                commentEn: 'Gote won a silver and then a rook for a bishop. Next, drop the rook in Sente’s camp and go on the attack.',
                              },
                            ],
                          },
                          {
                            kind: 'deviation',
                            moves: '5c4d 6e6d',
                            punishNote: '６五の歩は、用意した６四の歩で取れました。放っておくと▲６四歩と進まれ、後手の陣地に攻めの足場を作られます。',
                            punishNoteEn:
                              'The pawn on 6e could be taken by the pawn on 6d. Left alone, it captures with ▲6四歩 and becomes a foothold in Gote’s position.',
                            notes: {
                              0: '△４四銀と、ぶつかった歩から目をそらしました。この銀は先手の角の斜めの道に入っています。',
                              1: '▲６四歩と取り込まれました。次に▲６三歩成と成る手も見えています。',
                            },
                            notesEn: {
                              0: '△4四銀 ignores the contact and also steps onto the diagonal of Sente’s bishop.',
                              1: '▲6四歩 takes the pawn, and promoting on 6c is now in the air.',
                            },
                            comment: '一歩得するはずが、一歩損になりました。歩がぶつかったら、まず取る手を調べます。',
                            commentEn: 'Gote should have won a pawn and lost one instead. When pawns meet, look at the capture first.',
                          },
                        ],
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    slip: [0, 6],
                    moves: '6f6e 2b7g+ 8i7g 8e8f 8g8f 8b8f 6h8h 8f8h+',
                    notes: {
                      0: '▲６五歩と仕掛けました。後手の６四の歩がまだなく、早い者勝ちだと考えています。',
                      1: '△７七角成と交換します。８筋を守っていた角がいなくなります。',
                      3: '△８六歩。先手の金と銀は中央へ出ているので、８筋にはもう守りがいません。',
                      5: '△同飛で前へ出ます。玉は３二にいるので、角を打たれても王手と飛車取りが重なりません。',
                      6: '▲８八飛と飛車をぶつけて受けました。でも、この飛車を守る駒がいません。',
                      7: '△８八飛成で飛車をただで取り、龍（成った飛車）になりました。',
                    },
                    notesEn: {
                      0: '▲6五歩 attacks before Gote has a pawn on 6d.',
                      1: '△7七角成 trades bishops, and the guard of the eighth file is gone.',
                      3: '△8六歩 strikes. Sente’s golds and silvers went to the center, so nobody is left on the eighth file.',
                      5: '△同飛 comes out. With the king on 3b, a bishop drop cannot give check and hit the rook together.',
                      6: '▲8八飛 offers a rook trade to defend, but nothing protects this rook.',
                      7: '△8八飛成 wins a whole rook and makes a dragon, a promoted rook.',
                    },
                    asks: {
                      1: '歩が動いて角どうしが向かい合いました。８筋の守りを減らしてください。',
                      3: '先手の金と銀がどこへ行ったか見てください。手薄な筋から攻めます。',
                      7: '飛車どうしが向かい合いました。先手の飛車を守っている駒はいますか。',
                    },
                    asksEn: {
                      1: 'The pawn moved and the bishops face each other. Reduce the defense of the eighth file.',
                      3: 'See where Sente’s golds and silvers went. Attack on the file they left.',
                      7: 'The rooks face each other. Does anything protect Sente’s?',
                    },
                    comment: '守りのいない８筋を破り、飛車を手に入れました。次は９九の香を取るか、持ち駒の飛車を打って攻めます。',
                    commentEn: 'Gote broke the undefended eighth file and won a rook. Next, take the lance on 9i or drop the captured rook.',
                  },
                ],
              },
              {
                kind: 'alt',
                moves: '6f6e 2b7g+ 8i7g',
                notes: {
                  0: '▲６五歩と、まだ囲いの途中で角の道を開けました。角どうしが向かい合っています。',
                  1: '△７七角成と先に交換します。８六を守っていた角が盤の上から消えます。',
                },
                notesEn: {
                  0: '▲6五歩 opens the diagonal while both castles are unfinished. The bishops now face each other.',
                  1: '△7七角成 trades first and removes the bishop that was guarding 8f.',
                },
                asks: {
                  1: '角どうしの間に何もなくなりました。８筋を守っている駒を消すチャンスです。',
                },
                asksEn: {
                  1: 'Nothing stands between the bishops. This is your chance to remove the piece guarding the eighth file.',
                },
                branches: [
                  {
                    kind: 'main',
                    slip: [5],
                    moves: '4b3b 3h2h 8e8f 8g8f 8b8f B*7e 8f8g+',
                    notes: {
                      0: '△３二玉と、まず玉をずらします。４二のままだと、角を打たれて玉と飛車を同時に狙われます。',
                      2: '△８六歩。玉が安全になったので、守りの減った８筋を攻めます。',
                      4: '△同飛で飛車が前に出ました。次は８七に成り込めます。',
                      5: '▲７五角で飛車を狙いました。王手ではないので、後手は飛車を前に逃がしながら成れます。',
                      6: '△８七飛成で龍（成った飛車）ができました。王手ではないので、角を気にせず進めます。',
                    },
                    notesEn: {
                      0: '△3二玉 moves the king first. On 4b, a bishop drop could hit king and rook at the same time.',
                      2: '△8六歩 attacks the weakened eighth file now that the king is safe.',
                      4: '△同飛 brings the rook out, ready to promote on 8g.',
                      5: '▲7五角 attacks the rook without giving check. That lets the rook escape by promoting.',
                      6: '△8七飛成 makes a dragon, a promoted rook. There was no check to answer, so the rook could simply go forward.',
                    },
                    asks: {
                      0: '攻めたいところですが、先手も角を持っています。自分の玉が斜めの線で狙われないか、先に確かめてください。',
                      2: '玉の用意ができました。先手の角がいなくなって弱くなった場所を攻めてください。',
                      6: '飛車が狙われました。王手ではありません。引く以外の逃げ方を考えてください。',
                    },
                    asksEn: {
                      0: 'You want to attack, but Sente holds a bishop too. First check whether your king can be hit along a diagonal.',
                      2: 'Your king is ready. Attack the place that became weak when Sente’s bishop left.',
                      6: 'Your rook is attacked, but it is not check. Think of a way to escape that is not a retreat.',
                    },
                    comment: '玉を一歩ずらしただけで、同じ攻めが成功しました。龍は▲７八銀と当てられたら動かし、次に持ち駒の角を打つ場所を探します。',
                    commentEn: 'One king step made the attack work. If ▲7八銀 attacks the dragon, move it, then look for a good square to drop the bishop.',
                  },
                  {
                    kind: 'deviation',
                    slip: [2],
                    moves: '8e8f 8g8f 8b8f B*7e 4b3b 7e8f',
                    punishNote: '玉が４二のまま攻めると、▲７五角が王手になり、８六の飛車にも当たります。先に△３二玉と寄れば防げました。',
                    punishNoteEn: 'With the king still on 4b, ▲7五角 is check and also attacks the rook on 8f. Stepping to 3b first would have prevented it.',
                    notes: {
                      0: '△８六歩とすぐ攻めました。自分の玉がいる斜めの線を見落としています。',
                      1: '▲同歩。８六に飛車が出たら、持ち駒の角で４二の玉と一緒に狙えます。',
                      2: '△同飛で、飛車と玉が一つの角で同時に狙える位置に並びました。',
                      3: '▲７五角。４二の玉への王手で、８六の飛車にも当たっています。',
                      4: '△３二玉と逃げます。王手なので、飛車を助ける時間がありません。',
                      5: '▲同角で飛車を取られました。',
                    },
                    notesEn: {
                      0: '△8六歩 attacks at once and overlooks the diagonal leading to Gote’s own king.',
                      1: '▲同歩 takes the pawn. If the rook comes to 8f, a bishop drop can attack both it and the king on 4b.',
                      2: '△同飛 puts rook and king where a single bishop can hit both.',
                      3: '▲7五角 is check to the king on 4b and attacks the rook on 8f too.',
                      4: '△3二玉 has to answer the check, so there is no time to save the rook.',
                      5: '▲同角 takes the rook.',
                    },
                    comment: '玉を寄せる一手を後回しにして、飛車を失いました。角を持ち合ったら、攻める前に自分の玉と飛車の位置を見ます。',
                    commentEn: 'Putting off one king move cost a rook. Once both sides hold bishops, look at your own king and rook before attacking.',
                  },
                ],
              },
            ],
          },
          {
            kind: 'deviation',
            slip: [2],
            moves: '8e8f 8g8f 8b8f 7g8f',
            punishNote: '８六には７七の角が利いています。歩を交換して飛車で取り返すと、▲同角で飛車を取られます。角が守っている間は待ちます。',
            punishNoteEn: 'The bishop on 7g covers 8f. After the pawn trade, recapturing with the rook loses it to ▲同角. Wait while the bishop is on guard.',
            notes: {
              0: '△８六歩は一手遅い攻めです。角が７七へ上がったので、８六には守りがいます。',
              1: '▲同歩。７七の角が８六を守っているので、飛車では取り返しにくい場所です。',
              2: '△同飛と取ると、飛車が角の斜めの道に入ってしまいます。',
              3: '▲同角で飛車を取られました。',
            },
            notesEn: {
              0: '△8六歩 comes one move too late. The bishop has reached 7g and guards 8f.',
              1: '▲同歩 takes on 8f. The bishop on 7g guards the pawn there, so the rook cannot take it safely.',
              2: '△同飛 puts the rook on the bishop’s diagonal.',
              3: '▲同角 takes the rook.',
            },
            comment: '飛車を失い、得たのは歩一枚です。角がまだ８八にいれば成り立つ攻めでした。相手の一手で何が変わったかを見る習慣をつけます。',
            commentEn: 'Gote lost the rook for one pawn. The same attack works while the bishop is still on 8h, so always ask what the last move changed.',
          },
        ],
      },
      {
        kind: 'alt',
        slip: true,
        moves: '2h6h 8e8f 8g8f 8b8f',
        notes: {
          0: '▲６八飛は一手早い振り方です。８六で歩を交換すると、８八の角では前に出た飛車を取れません。',
          1: '△８六歩とすぐぶつけます。角が７七へ上がると消えてしまうチャンスです。',
          3: '△同飛と取り返し、飛車が前に出ました。次は８七へ進んで成る狙いです。',
        },
        notesEn: {
          0: '▲6八飛 is a move too early. After the pawns trade on 8f, the bishop on 8h cannot take a rook there.',
          1: '△8六歩 strikes at once. The chance disappears if the bishop reaches 7g.',
          3: '△同飛 recaptures and brings the rook out. Next it wants to promote on 8g.',
        },
        asks: {
          1: '先手が角を動かす前に、どこで歩を交換できそうですか？',
        },
        asksEn: {
          1: 'Where can you trade pawns before Sente moves the bishop?',
        },
        branches: [
          {
            kind: 'main',
            slip: true,
            moves: '7i7h 8f8h+ 7h7g 8h9i',
            notes: {
              0: '▲７八銀で８七を守りました。ところが、８八の角を守っていたのはこの銀でした。',
              1: '△８八飛成で角を取り、飛車が龍（成った飛車）になりました。７八の銀は横へ動けないので、取り返されません。',
              2: '▲７七銀と上がり、６八の飛車で龍を狙いました。',
              3: '△９九龍と香を取りながら逃げます。隣の８九の桂にも当たっています。',
            },
            notesEn: {
              0: '▲7八銀 guards 8g, but this was the silver protecting the bishop on 8h.',
              1: '△8八飛成 takes the bishop and makes a dragon, a promoted rook. The silver on 7h cannot move sideways to recapture.',
              2: '▲7七銀 steps up so that the rook on 6h attacks the dragon.',
              3: '△9九龍 escapes while taking the lance, and also attacks the knight next to it on 8i.',
            },
            asks: {
              1: '入り口は守られました。でも、銀が動いたせいで守りの外れた駒がいませんか。',
              3: '龍が狙われました。ただ逃げるだけでなく、得をしながら動ける場所を探してください。',
            },
            asksEn: {
              1: 'The entrance is guarded. But did that silver leave something unprotected when it moved?',
              3: 'Your dragon is attacked. Do not just run. Find a place that gains something as you go.',
            },
            comment: '角と香を得して龍もできました。次は桂を取るか、手に入れた角を打って先手の玉に近づきます。',
            commentEn: 'Gote has won a bishop and a lance and made a dragon. Next, take the knight or drop the bishop to approach Sente’s king.',
          },
          {
            kind: 'alt',
            moves: '6i7h 3c3d P*8g 8f7f',
            notes: {
              0: '▲７八金が正しい守りです。８七を守り、８八の角も銀が守ったままです。',
              1: '△３四歩。飛車はまだ狙われていないので、角の道を開けて攻めの駒を増やします。',
              2: '▲８七歩と打って、飛車を追い返します。',
              3: '△７六飛と横へ動き、守りのない歩を取りました。',
            },
            notesEn: {
              0: '▲7八金 is the right defense. It guards 8g, and the silver still protects the bishop on 8h.',
              1: '△3四歩 opens the bishop’s diagonal. The rook is not under attack yet, so there is time to add a second attacker.',
              2: '▲8七歩 is dropped to drive the rook away.',
              3: '△7六飛 slides sideways and takes an unprotected pawn.',
            },
            asks: {
              1: '飛車が一枚で頑張っています。もう一枚の大きな駒も働けるようにしてください。',
              3: '飛車が当てられました。まっすぐ下がる前に、横にも道がないか見てください。',
            },
            asksEn: {
              1: 'Your rook is working alone. Let your other big piece join in.',
              3: 'Your rook is attacked. Before going straight back, see what lies to the side.',
            },
            comment: '守られても一歩得できました。飛車は前に長くいると狙われるので、次は玉を囲いながら安全な場所へ戻します。',
            commentEn: 'Even against the right defense Gote is a pawn up. A rook out front becomes a target, so next castle and bring it back to safety.',
          },
        ],
      },
    ],
  },
}
