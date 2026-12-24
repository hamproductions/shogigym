const bishopsFacing = [
  {
    kind: 'main',
    moves: '4c4d',
    asks: {
      0: '角どうしが向かい合い、いつでも交換できる形です。ゆっくり玉を囲うには、何をしておきますか？',
    },
    asksEn: {
      0: 'The bishops face each other and can be traded at any moment. What do you do so that you have time to castle?',
    },
    notes: {
      0: '△４四歩で角の通り道を閉じ、角交換を防ぎます。自分の角も止まりますが、玉を囲った後にこの歩を進めて開き直します。',
    },
    notesEn: {
      0: '△4四歩 closes the line and prevents a bishop trade. Gote’s own bishop is blocked too, but this pawn will advance again once the king is safe.',
    },
    branches: [
      {
        kind: 'main',
        moves: '2f2e 2b3c',
        asks: {
          1: '先手は次に飛車の前の歩をぶつけてきます。２筋を先に守る手はどれですか？',
        },
        asksEn: {
          1: 'Next, Sente will push the pawn in front of the rook into yours. How do you guard the second file in advance?',
        },
        notes: {
          0: '▲２五歩は、次に▲２四歩とぶつけて飛車の前を開く狙いです。',
          1: '△３三角で２四を守ります。先手が２筋の歩を交換しに来ても、飛車が出てくれば角で取れます。',
        },
        notesEn: {
          0: '▲2五歩 prepares ▲2四歩, which would open the file in front of the rook.',
          1: '△3三角 guards 2d. If Sente trades pawns there, the bishop can take the rook when it comes forward.',
        },
        branches: [
          {
            kind: 'main',
            moves: '3i4h 8b4b 5g5f 3a3b 5i6h 5a6b 6h7h 6b7b 4i5h 7b8b 7i6h 7a7b 6h5g 4a5b 3g3f 3b4c',
            asks: {
              9: '美濃囲いは、玉の隣に銀を置く囲いです。その銀の場所を空けるには、どう指しますか？',
              15: '次に伸ばしたい４筋の歩を、もう一枚の駒で支えたいところです。まだ働いていない駒を探してください。',
            },
            asksEn: {
              9: 'In a Mino castle a silver stands right beside the king. How do you clear the square for that silver?',
              15: 'You want to advance the fourth-file pawn soon. Find a piece that is not doing anything yet and use it as support.',
            },
            notes: {
              1: '△４二飛で四間飛車です。飛車が４四の歩を後ろから支え、元いた側には玉を囲う場所ができます。',
              3: '△３二銀は、次に４三へ上がって４筋の歩を守る準備です。',
              5: '△６二玉。先手の飛車がいる２筋から、玉を遠ざけ始めます。',
              7: '△７二玉。もう一歩奥へ進みます。攻められていない今のうちに運ぶのが安全です。',
              9: '△８二玉で２筋からいちばん遠い側に入り、銀が来る７二を空けました。',
              11: '△７二銀で玉の横を守ります。銀の後ろには６一の金がいて、取られても取り返せます。',
              13: '△５二金で、横から来る飛車に備えます。銀一枚と金二枚が並ぶ、美濃囲いの完成です。',
              15: '△４三銀で４四の歩を守ります。歩が進めば、銀も後ろから４四へ出られます。',
            },
            notesEn: {
              1: '△4二飛 is Fourth File Rook. The rook backs the pawn on 4d and leaves its old side free for the king.',
              3: '△3二銀 prepares to go to 4c, where the silver will guard the fourth-file pawn.',
              5: '△6二玉 starts moving the king away from the second file, where Sente’s rook is.',
              7: '△7二玉 goes one step further. Nobody is attacking yet, so this is the safe time to walk.',
              9: '△8二玉 reaches the side farthest from the second file and clears 7b for the silver.',
              11: '△7二銀 guards the king’s side. The gold on 6a stands behind it and can recapture.',
              13: '△5二金 prepares for a rook attacking from the side. One silver and two golds in a row complete the Mino castle.',
              15: '△4三銀 guards the pawn on 4d. When the pawn advances, the silver can follow it to 4d.',
            },
            branches: [
              {
                kind: 'main',
                moves: '6g6f 4d4e',
                asks: {
                  1: '先手は自分の歩で角道を閉じました。角交換の心配がない今、こちらの角を働かせてください。',
                },
                asksEn: {
                  1: 'Sente has just shut the bishop in behind a pawn. A trade is no longer a worry, so bring your own bishop to life.',
                },
                notes: {
                  0: '▲６六歩で先手の角道が閉じました。角交換がなくなり、４筋の歩を動かしやすくなりました。',
                  1: '△４五歩で角道が開き、３三の角が６六の歩に当たります。歩は銀の守りを離れたので、次は支える手も考えます。',
                },
                notesEn: {
                  0: '▲6六歩 shuts in Sente’s bishop. No trade is possible now, so the fourth-file pawn is free to move.',
                  1: '△4五歩 opens the line, and the bishop on 3c attacks the pawn on 6f. The pawn has left the silver’s protection, so think about support next.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '6f6e',
                    notes: {
                      0: '▲６五歩で角の当たりを外しました。８八と３三の角が直接向かい合い、また交換できる形です。',
                    },
                    notesEn: {
                      0: '▲6五歩 steps out of the attack. The bishops on 8h and 3c now face each other, so a trade is possible again.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '4c4d',
                        asks: {
                          0: '二枚の角がまた向かい合い、伸ばした歩には支えがありません。両方を一度に解決する手を探してください。',
                        },
                        asksEn: {
                          0: 'The bishops face each other again, and your advanced pawn has no support. Find one move that fixes both.',
                        },
                        notes: {
                          0: '△４四銀で４五の歩を守り、向かい合った角の間も銀でふさぎます。一手で二つの心配が消えました。',
                        },
                        notesEn: {
                          0: '△4四銀 guards the pawn on 4e and also stands between the bishops. One move removes both worries.',
                        },
                        comment:
                          '伸ばした歩を銀が支える形になりました。玉は８二で美濃囲いに守られています。ここから先手が待てば囲いを強くし、攻めてくれば駒の取り合いに応じます。',
                        commentEn:
                          'The silver now supports the advanced pawn, and the king on 8b sits in its Mino castle. If Sente waits, Gote improves the castle. If Sente attacks, Gote answers the captures.',
                        branches: [
                          {
                            kind: 'main',
                            moves: '9g9f 8c8d 1g1f 7b8c 7f7e 5b6b 6i6h 6b7b 4g4f 4e4f 2e2d 2c2d 5g4f 9c9d',
                            asks: {
                              1: '先手は攻めずに待っています。玉の上へ銀を動かして囲いを強くするには、まず何をしますか？',
                              7: '銀が上がって、玉のすぐ横に穴が空いています。先手が動く前に直してください。',
                              9: '先手の歩が、伸ばした歩の正面に来ました。放っておくと何が起こるかを考えて、手を選んでください。',
                            },
                            asksEn: {
                              1: 'Sente is waiting instead of attacking. You want a silver above your king to strengthen the castle. What has to happen first?',
                              7: 'The silver went up and left a hole right beside your king. Repair it before Sente strikes.',
                              9: 'A pawn has come up to face your advanced pawn. Ask what happens if you ignore it, then choose your move.',
                            },
                            notes: {
                              0: '▲９六歩。先手はまだ攻めてきません。待ってくれるなら、囲いをもう一段強くできます。',
                              1: '△８四歩。美濃囲いは玉の上から攻められると弱い形です。そこへ銀を置くため、先に歩を進めて場所を空けます。',
                              2: '▲１六歩。先手はもう一度待ちました。囲いに使える手がまた一つ増えました。',
                              3: '△８三銀で玉の上が厚くなりました。代わりに７二が空いたので、金で埋めるまでが一組です。',
                              4: '▲７五歩。先手は玉に近い７筋の歩を伸ばし、上からの攻めを見せています。',
                              5: '△６二金。攻められていないうちに、空いた７二へ金を近づけます。',
                              6: '▲６八金。先手も囲いを固めました。次は戦いを始めてくると考えておきます。',
                              7: '△７二金で穴がふさがりました。玉の上に銀、横に金がいるこの囲いを銀冠と呼びます。',
                              8: '▲４六歩。次に▲４五歩と取り、そのまま４四の銀を追う狙いです。',
                              9: '△同歩。放っておくと歩を取られ、銀も追われます。囲いの手を止めて先に取ります。',
                              10: '▲２四歩。先手は飛車の前を開きに来ました。',
                              11: '△同歩と歩で取ります。角を３三に残せば、４四の銀を後ろから支え続けられます。',
                              12: '▲４六銀。歩を取り返した銀が前へ出ました。次は桂も使い、４五を取り返す狙いです。',
                              13: '△９四歩。歩の取り合いが落ち着いたので、玉の逃げ道を作ります。９三へ逃げられるだけで、終盤に詰まされにくくなります。',
                            },
                            notesEn: {
                              0: '▲9六歩. Sente is not attacking yet. As long as Sente waits, Gote can strengthen the castle.',
                              1: '△8四歩. A Mino castle is weak against attacks from above the king. Gote wants a silver there, so the pawn moves up first to make room.',
                              2: '▲1六歩. Sente waits again, which gives Gote one more move for the castle.',
                              3: '△8三銀 strengthens the area above the king. It leaves a hole on 7b, so the job is finished only when a gold fills it.',
                              4: '▲7五歩. Sente advances a pawn near Gote’s king and hints at an attack from above.',
                              5: '△6二金 brings the gold closer to the hole on 7b while nobody is attacking.',
                              6: '▲6八金. Sente strengthens the castle too. Expect a fight to start next.',
                              7: '△7二金 closes the hole. With a silver above the king and a gold beside it, this castle is called Silver Crown.',
                              8: '▲4六歩. Sente’s idea is ▲4五歩, taking the pawn and chasing the silver on 4d at the same time.',
                              9: '△同歩. If Gote ignores the contact, the pawn is lost and the silver is chased. Pause the castle and capture first.',
                              10: '▲2四歩. Sente starts to open the file in front of the rook.',
                              11: '△同歩 captures with the pawn. The bishop stays on 3c and keeps supporting the silver on 4d.',
                              12: '▲4六銀. The silver regains the pawn and comes forward. Sente’s next idea is to bring a knight and take over 4e.',
                              13: '△9四歩. The captures have settled, so Gote makes an escape square on 9c. One way out makes the king much harder to mate later.',
                            },
                            branches: [
                              {
                                kind: 'main',
                                moves: '2i3g 3d3e 2h2f P*4e 4f5g 5c5d',
                                asks: {
                                  1: '桂が跳ねて、４五を狙う駒が増えました。その桂を守る歩に働きかけてください。',
                                  3: '先手は次に、あなたの銀へ歩を打って追い払うつもりです。相手が欲しがっている場所を、先に使えませんか？',
                                },
                                asksEn: {
                                  1: 'A knight has joined the fight for 4e. Put pressure on the pawn that shields it.',
                                  3: 'Sente’s next idea is a pawn drop that chases your silver away. Can you use the square Sente wants first?',
                                },
                                notes: {
                                  0: '▲３七桂。桂が４五に利き、今度は▲４五歩と打つ手が本当の狙いになります。',
                                  1: '△３五歩。桂は前にしか跳べないので、すぐ前から攻められると困ります。次に△３六歩と進み、桂を狙います。',
                                  2: '▲２六飛。飛車が３六を守りに回りました。守りに使った分だけ、先手の攻めは遅れます。',
                                  3: '△４五歩と打ち、４六の銀に当てます。先手が歩を打ちたかったマスを先に取りました。４四の銀が後ろで守っています。',
                                  4: '▲５七銀。攻めに出た銀が、元の場所まで帰りました。',
                                  5: '△５四歩。５五へ先手の歩が来て銀を追うのを防ぎます。５三も空き、銀の引き場所が増えました。',
                                },
                                notesEn: {
                                  0: '▲3七桂. The knight covers 4e, so a pawn drop there is now a real threat.',
                                  1: '△3五歩. A knight cannot step back, so it suffers when attacked from the front. The next idea is △3六歩, hitting the knight.',
                                  2: '▲2六飛. The rook has to guard 3f. Every piece tied to defense slows Sente’s attack.',
                                  3: '△4五歩 drops a pawn that attacks the silver on 4f. Gote takes the square Sente wanted, and the silver on 4d protects it.',
                                  4: '▲5七銀. The silver that came out to attack has gone all the way back.',
                                  5: '△5四歩 stops a Sente pawn from reaching 5e and chasing the silver. It also opens 5c as a retreat.',
                                },
                                comment:
                                  '４筋の攻めを追い返し、４五の歩と銀が残りました。玉は銀冠で守られ、９三への逃げ道もあります。次は△３六歩の筋と、角道が開く瞬間を見ながら、飛車を４筋で働かせます。',
                                commentEn:
                                  'Gote has pushed back the fourth-file attack and kept the pawn on 4e with its silver. The king has Silver Crown and an exit on 9c. Next, watch for △3六歩 and for the moment the bishop line opens, and use the rook on the fourth file.',
                              },
                              {
                                kind: 'alt',
                                slip: true,
                                moves: 'P*4e 4d4e 4f4e 4b4e',
                                asks: {
                                  1: '銀に歩を当てられました。逃げる前に、打たれた歩を守る駒と、こちらの利きを数えてください。',
                                  3: '銀を取られました。数えた通りに取り返してください。',
                                },
                                asksEn: {
                                  1: 'A pawn attacks your silver. Before running, count who protects that pawn and who on your side can reach it.',
                                  3: 'Your silver was captured. Recapture as you counted.',
                                },
                                notes: {
                                  0: '▲４五歩とすぐ打ってきました。桂の応援がまだなく、守っているのは４六の銀だけです。',
                                  1: '△同銀と取ります。４二の飛車が後ろにいるので、銀を取られても取り返せます。',
                                  2: '▲同銀で銀を取られました。先手には、もう４五を守る駒がありません。',
                                  3: '△同飛。銀どうしの交換になり、歩一枚の得です。飛車も前へ出て、先手陣の４筋に直接利きました。',
                                },
                                notesEn: {
                                  0: '▲4五歩 comes at once. The knight is not helping yet, so only the silver on 4f protects this pawn.',
                                  1: '△同銀 takes the pawn. The rook on 4b stands behind, so the silver can be recaptured.',
                                  2: '▲同銀 takes the silver. Sente now has nothing left that guards 4e.',
                                  3: '△同飛. The silvers are traded and Gote is a pawn ahead. The rook has come forward and bears straight down the fourth file.',
                                },
                                comment:
                                  '先手は桂を使う前に攻め、歩を損しました。後手は銀を持ち、飛車が４筋の前線にいます。次は▲３七桂の当たりに注意しながら、４七へ歩を打つ攻めを狙います。',
                                commentEn:
                                  'Sente attacked before the knight was ready and lost a pawn. Gote holds a silver, and the rook stands on an open file. Watch out for ▲3七桂 hitting the rook, and aim for a pawn drop on 4g.',
                              },
                            ],
                          },
                          {
                            kind: 'alt',
                            slip: [6],
                            moves: '3f3e 4d3e 8h3c+ 2a3c 2e2d 2c2d 2h2d 3e2d',
                            asks: {
                              1: '３筋の歩がぶつかってきました。前へ出ながら取れる駒はありますか？',
                              3: '角を取られ、敵の馬が目の前にいます。取り返しながら働く駒を選んでください。',
                              7: '飛車が目の前に飛び込んできました。前に出た駒の、後ろへの利きも見てください。',
                            },
                            asksEn: {
                              1: 'A pawn bumps into you on the third file. Which piece can take it while coming forward?',
                              3: 'Your bishop was taken and a horse stands in your camp. Recapture with a piece that gets better by doing so.',
                              7: 'The rook has jumped right in. Remember that your advanced piece also covers squares behind it.',
                            },
                            notes: {
                              0: '▲３五歩と早めに攻めてきました。銀を４四からどかして、角交換に持ち込むつもりです。',
                              1: '△同銀で歩を取ります。角道は開きますが、角を取られても桂で取り返せるので大丈夫です。',
                              2: '▲３三角成で角を交換しに来ました。',
                              3: '△同桂で角を取り返し、桂も前へ出ました。ここまで後手は歩一枚の得です。',
                              4: '▲２四歩。飛車を通そうと、先手は２筋へ急ぎます。',
                              5: '△同歩と取ります。飛車で取り返してきたら、３五の銀が待っています。',
                              6: '▲同飛は、斜め後ろに下がれる銀の利きを見落とした手です。',
                              7: '△同銀で飛車を取りました。銀は斜め後ろへも動けるので、前に出たあとも２四を守っていました。',
                            },
                            notesEn: {
                              0: '▲3五歩 attacks early. Sente wants to lure the silver away from 4d and trade bishops.',
                              1: '△同銀 takes the pawn. The bishop line opens, but the knight can recapture on 3c, so this is fine.',
                              2: '▲3三角成 goes for the bishop trade.',
                              3: '△同桂 regains the bishop and develops the knight. So far Gote is a pawn ahead.',
                              4: '▲2四歩. Sente hurries to open the second file for the rook.',
                              5: '△同歩 captures. If the rook takes back, the silver on 3e is waiting.',
                              6: '▲同飛 overlooks that a silver can also move diagonally backward.',
                              7: '△同銀 wins the rook. A silver moves diagonally backward too, so it was still guarding 2d after going forward.',
                            },
                            comment:
                              '歩の取り合いのすえに、飛車を丸ごと取りました。先手の玉は、飛車を打ち込まれる側になります。次は持ち駒の飛車を敵陣の一番奥へ打つ場所を探します。',
                            commentEn:
                              'Gote gave up only pawns and won a whole rook. Now it is Sente’s king that must fear a rook drop. Next, look for a square deep in Sente’s camp for the rook in hand.',
                          },
                        ],
                      },
                      {
                        kind: 'deviation',
                        moves: '8c8d 8h3c+ 2a3c 2e2d 2c2d 2h2d',
                        punishNote: '角が向かい合ったまま囲いを続けると、角交換から２筋を破られます。先に△４四銀で線をふさぎます。',
                        punishNoteEn:
                          'Going on with the castle while the bishops face each other allows a trade and a breakthrough on the second file. Block the line with △4四銀 first.',
                        notes: {
                          0: '△８四歩は囲いを強くする手ですが、一手早すぎます。角の通り道が開いたままです。',
                          1: '▲３三角成。２四を守っていた角が、盤から消えます。',
                          2: '△同桂で角は取り返せますが、桂では２四を守れません。',
                          3: '▲２四歩。守りの角がいないので、２筋がすぐに開きます。',
                          4: '△同歩と取っても、次に飛車が出てくるのを止められません。',
                          5: '▲同飛。次に２三へ飛車が成る手を止めるのが難しくなりました。',
                        },
                        notesEn: {
                          0: '△8四歩 is a good castling move played one move too early. The bishop line is still open.',
                          1: '▲3三角成 removes the bishop that was guarding 2d.',
                          2: '△同桂 regains the bishop, but a knight on 3c does not guard 2d.',
                          3: '▲2四歩. Without the bishop, the second file opens at once.',
                          4: '△同歩 takes the pawn but does not stop the rook from coming next.',
                          5: '▲同飛. Promotion on 2c comes next, and it is hard to stop.',
                        },
                        comment: '囲いの一手と引き換えに、飛車の侵入を許しました。角が向かい合ったら、囲いの前に線を見てください。',
                        commentEn: 'One castling move cost Gote the second file. When bishops face each other, check that line before improving the castle.',
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    moves: '4g4f',
                    notes: {
                      0: '▲４六歩と、すぐに歩をぶつけてきました。６六の歩は角に狙われたままです。',
                    },
                    notesEn: {
                      0: '▲4六歩 challenges the pawn at once, leaving the pawn on 6f under the bishop’s attack.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        slip: [3],
                        moves: '4e4f 5g4f 4c5d 4f4e 5d4e',
                        asks: {
                          0: '歩がぶつかりました。取れる歩は二つありますが、取り返されて損をしない方を選んでください。',
                          2: '先手の銀が前へ出てきました。銀が次に進みたい場所を、こちらの駒で見張ってください。',
                          4: '銀がさらに進んできました。守っている駒があるか、確かめてから応じてください。',
                        },
                        asksEn: {
                          0: 'Pawns have met, and there are two you could capture. Choose the one that does not cost you a piece.',
                          2: 'Sente’s silver has come forward. Place a piece so that it watches the square the silver wants next.',
                          4: 'The silver advances again. Check whether anything protects it, then answer.',
                        },
                        notes: {
                          0: '△同歩。ぶつかった歩を歩で取ります。取り返されても、歩と歩の交換です。',
                          1: '▲同銀で歩を取り返し、銀が前へ出ました。',
                          2: '△５四銀。銀と４二の飛車が、二枚で４五を見張ります。',
                          3: '▲４五銀は進みすぎです。４五には後手の駒が二枚利き、先手の守りはありません。',
                          4: '△同銀で銀を取りました。取り返す駒が先手にないので、銀がそのまま得になります。',
                        },
                        notesEn: {
                          0: '△同歩 takes the pawn that made contact. If Sente recaptures, it is only pawn for pawn.',
                          1: '▲同銀 regains the pawn and brings the silver forward.',
                          2: '△5四銀. The silver and the rook on 4b now both watch 4e.',
                          3: '▲4五銀 goes too far. Two Gote pieces cover 4e and nothing of Sente’s protects it.',
                          4: '△同銀 takes the silver. Sente cannot recapture, so Gote is simply a silver ahead.',
                        },
                        comment:
                          '前へ出た銀を、二枚の駒で待ち受けて取りました。銀得のまま、４筋の飛車も先手陣に向かって働いています。次は歩を４六へ打ち、先手の守りをさらに押し込みます。',
                        commentEn:
                          'Gote waited for the advancing silver with two pieces and won it. The rook also bears down the fourth file. Next, drop a pawn on 4f to press the defenders further back.',
                      },
                      {
                        kind: 'deviation',
                        moves: '3c6f 8h6f',
                        punishNote: '６六の歩は８八の角が守っています。歩一枚のために角を取られました。取る前に、相手の利きを斜めの遠くまで見ます。',
                        punishNoteEn:
                          'The bishop on 8h protects the pawn on 6f, so Gote loses a bishop for one pawn. Before capturing, follow the enemy’s long diagonals.',
                        notes: {
                          0: '△６六角は、ただに見える歩を取る手です。',
                          1: '▲同角。７七が空いているので、８八の角は６六まで届いていました。',
                        },
                        notesEn: {
                          0: '△6六角 grabs a pawn that looks free.',
                          1: '▲同角. The bishop on 8h reaches 6f through the empty square on 7g.',
                        },
                        comment: '角と歩の交換では大きな損です。ぶつかっている４六の歩を先に取れば、損はありませんでした。',
                        commentEn: 'A bishop for a pawn is a big loss. Taking the pawn on 4f, where contact was made, would have cost nothing.',
                      },
                    ],
                  },
                ],
              },
              {
                kind: 'alt',
                moves: '3f3e',
                notes: {
                  0: '▲３五歩と、囲いもそこそこに攻めてきました。取らせた後に銀を４六へ出し、３筋を攻める狙いです。',
                },
                notesEn: {
                  0: '▲3五歩 attacks before the castle is finished. Sente plans to let the pawn be taken, bring the silver to 4f, and press the third file.',
                },
                branches: [
                  {
                    kind: 'main',
                    slip: [3],
                    moves: '3d3e 5g4f 4c3d 4f3e 3d3e',
                    asks: {
                      0: '先手の角は、まだこちらへ利いています。角の通り道を開かずに応じてください。',
                      2: '先手の銀が、３五の歩を取りに来ました。その歩を守れる駒はどれですか？',
                    },
                    asksEn: {
                      0: 'Sente’s bishop still points at you. Answer without opening its line.',
                      2: 'Sente’s silver is coming for your pawn on 3e. Which piece can protect it?',
                    },
                    notes: {
                      0: '△同歩と素直に取り、一歩得します。４四の歩は動かさず、角の通り道を閉じたままにします。',
                      1: '▲４六銀。銀で３五の歩を取り返すつもりです。',
                      2: '△３四銀で３五の歩を守ります。先手が取ってくれば、銀で取り返せます。',
                      3: '▲３五銀と取ってきましたが、先手の銀を支える駒がありません。',
                      4: '△同銀で銀を取りました。先手の飛車は２筋にいて、３五までは届きません。',
                    },
                    notesEn: {
                      0: '△同歩 simply wins a pawn. The pawn on 4d stays put and keeps the bishop line closed.',
                      1: '▲4六銀. The silver wants to take back the pawn on 3e.',
                      2: '△3四銀 protects the pawn on 3e. If Sente captures it, the silver takes back.',
                      3: '▲3五銀 captures, but nothing supports Sente’s silver.',
                      4: '△同銀 wins the silver. Sente’s rook is on the second file and does not reach 3e.',
                    },
                    comment:
                      '早い攻めを慌てずに受け、銀を一枚得しました。４四の歩を動かさなかったので、角交換の隙もありません。次に▲３四歩と角に当てられたら、角を２二へ引いて落ち着きます。',
                    commentEn:
                      'Gote answered the early attack calmly and won a silver. Because the pawn on 4d never moved, there was no chance for a bishop trade. If ▲3四歩 attacks the bishop next, step back to 2b and stay calm.',
                  },
                  {
                    kind: 'deviation',
                    moves: '4d4e 8h3c+ 2a3c 2e2d 2c2d 2h2d',
                    punishNote: '先手の角道が開いている間に４四の歩を突くと、角を交換され、２筋も破られます。▲６六歩で閉じるまで待ちます。',
                    punishNoteEn:
                      'While Sente’s bishop line is open, moving the pawn from 4d lets Sente trade bishops and break the second file. Wait until ▲6六歩 closes the line.',
                    notes: {
                      0: '△４五歩で角道を開きました。けれど今は、先手の角道も開いています。',
                      1: '▲３三角成。２四を守る角が消えます。',
                      2: '△同桂。角の枚数は戻りましたが、２四の守りは戻りません。',
                      3: '▲２四歩。すぐに飛車の前を開きます。',
                      4: '△同歩。取らなければ、２三の歩を取られて成り込まれます。',
                      5: '▲同飛。２三に歩も守りの駒もなく、次に飛車が成ります。',
                    },
                    notesEn: {
                      0: '△4五歩 opens Gote’s line. This time Sente’s line is open as well.',
                      1: '▲3三角成 takes away the bishop that guarded 2d.',
                      2: '△同桂. The bishop trade is even, but the guard of 2d is gone.',
                      3: '▲2四歩 opens the file in front of the rook at once.',
                      4: '△同歩. Otherwise the pawn captures on 2c and promotes.',
                      5: '▲同飛. No pawn or defender stands on 2c, so the rook promotes next.',
                    },
                    comment: '同じ△４五歩でも、先手が角道を閉じた後なら良い手です。突く前に、相手の角の前に歩があるかを見てください。',
                    commentEn: 'The same △4五歩 is a good move once Sente’s bishop is shut in. Before pushing, look for a pawn in front of the enemy bishop.',
                  },
                ],
              },
            ],
          },
          {
            kind: 'alt',
            slip: [0, 2],
            moves: '2e2d 2c2d 2h2d 3c2d',
            asks: {
              1: '先手がすぐに歩をぶつけてきました。落ち着いて、まず歩の損得を合わせてください。',
              3: '飛車が前へ飛び出してきました。先に動かしておいた駒の利きを思い出してください。',
            },
            asksEn: {
              1: 'Sente pushes a pawn into you right away. Stay calm and keep the pawn count even.',
              3: 'The rook has rushed forward. Remember what your last developing move was guarding.',
            },
            notes: {
              0: '▲２四歩と、準備なしにぶつけてきました。３三の角が２四に利いているのを見落としています。',
              1: '△同歩。まず歩で取ります。角は３三に残り、２四を守り続けます。',
              2: '▲同飛は歩を取り返す手ですが、角の利きに飛び込みました。',
              3: '△同角で飛車を取りました。△３三角の一手が、そのまま罠になりました。',
            },
            notesEn: {
              0: '▲2四歩 attacks without preparation. Sente has missed that the bishop on 3c covers 2d.',
              1: '△同歩 takes with the pawn first. The bishop stays on 3c and keeps guarding 2d.',
              2: '▲同飛 regains the pawn but lands on a square the bishop covers.',
              3: '△同角 takes the rook. The quiet move △3三角 has turned into a trap.',
            },
            comment: '早くも飛車を一枚得しました。慌てて攻める必要はありません。角を３三へ戻し、玉を囲ってから、持ち駒の飛車を打つ場所を探します。',
            commentEn:
              'Gote is a whole rook ahead already, so there is no hurry. Bring the bishop back to 3c, castle the king, and then look for a square to drop the rook.',
          },
        ],
      },
      {
        kind: 'alt',
        slip: true,
        moves: '8h4d 2b4d 7i8h B*9e 8h7g 4d7g+ 8i7g 9e7g+',
        notes: {
          0: '▲同角と、角で歩を取ってきました。',
          1: '△同角と取り返します。２二の角の道は、３三を通って４四まで届いています。歩一枚と引きかえに角が取れました。',
          2: '▲８八銀と、角に入られる場所を守りました。',
          3: '△９五角と、取った角を打って王手をかけます。',
          4: '▲７七銀と、道をふさいで受けました。',
          5: '△同角左成と銀を取り、また王手です。９五の角も７七に利いているので、取られても取り返せます。',
          6: '▲同桂と取りました。',
          7: '△同角成と桂も取り、また王手です。',
        },
        notesEn: {
          0: '▲同角 takes a pawn with the bishop.',
          1: '△同角 takes back. The bishop on 2b sees through 3c to 4d, so Gote wins a bishop for one pawn.',
          2: '▲8八銀 guards the square where the bishop could come in.',
          3: '△9五角 drops the captured bishop with check.',
          4: '▲7七銀 blocks the road.',
          5: '△同角左成 takes the silver with check. The other bishop on 9e also covers 7g, so Gote can take back.',
          6: '▲同桂 takes.',
          7: '△同角成 takes the knight too, with another check.',
        },
        asks: {
          1: '取れる駒はありますか。',
          3: '相手の玉まで、斜めの道が通っています。取った駒をすぐに使ってください。',
          5: '道をふさいだ駒に、角が二枚とも利いています。盤の真ん中にいる角で取ってください。',
        },
        asksEn: {
          1: 'Is there a piece you can take?',
          3: 'A diagonal leads straight to their king. Use the piece you have just won.',
          5: 'Both of your bishops reach the piece that blocks the road. Take it with the one in the middle of the board.',
        },
        comment: '歩一枚で銀と桂を得して、馬もできました。角の道を歩で閉じていても、その歩を取った角は取り返せます。',
        commentEn: 'Gote won a silver and a knight for one pawn and has a horse. A pawn that closes the bishop’s line is guarded by that bishop.',
      },
    ],
  },
]

export default {
  id: 'shikenbisha-vs-ibisha--basic',
  title: '後手四間飛車：４筋の歩を伸ばし、銀冠に組む',
  titleEn: 'Gote Fourth File Rook: Push the Fourth File, Build a Silver Crown',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'ibisha',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '四間飛車の美濃・４五歩と銀４四・銀冠への組み替えという標準的な構想を、新ペタショック定跡（MIT）の候補手と照合して独立に選択。先手の早い攻めへの応手と失敗例はエンジンで検証して構成し、説明を新しく執筆。',
  goalFormation: '後手は美濃囲いを作ってから４筋の歩を伸ばし、銀４四で支える。先手が待つ間に銀冠へ組み替え、最後は４五に歩を打って先手の銀を追い返す。',
  goalLabel: '４五の地点を取り、先手の銀を追い返す',
  ideas: [
    {
      ja: '相手が角道を閉じたら、自分の歩を突いて角道を開く好機です。角どうしが向かい合う間は、同じ歩を突くだけで角交換から攻め込まれます。',
      en: 'When they shut their bishop in, push your pawn and open your own line. While the bishops would face each other, the very same push lets them trade and break in.',
    },
    {
      ja: '角が向かい合ったら、囲いの続きより先に、伸ばした歩と開いた線を見ます。銀一枚で歩を守り、線もふさげるマスがあれば、そこが急所です。',
      en: 'When the bishops face each other, look at your advanced pawn and the open line before you go on castling. A square where one silver guards the pawn and blocks the line is the one you want.',
    },
    {
      ja: '守りの駒を動かすと、必ず元の場所に穴が空きます。相手が待っていて、穴を埋める手まで続けて指せるときに組み替えます。',
      en: 'Every defender you move leaves a hole behind. Rebuild your castle when they are waiting and you have time for the move that fills the hole.',
    },
    {
      ja: '相手の駒が歩を取りに出てきたら、その駒を取り返せるかを先に調べます。支えのない飛車や銀は、歩一枚の代わりにもらえます。',
      en: 'When a piece comes forward to grab a pawn, check first whether you can take it back. A rook or silver without support is yours for the price of a pawn.',
    },
  ],
  goalSfen: 'ln1g3nl/1kg2r3/1spp2b1p/pp2ps1p1/2PP1pp2/P3P1PRP/1P2S1N2/1BKGGS3/LN6L b Pp 1',
  rootComment:
    '四間飛車は、飛車を左から四つ目の筋へ動かし、空いた側に玉を囲う戦法です。まず角どうしの交換を避けて玉を安全にします。囲えたら４筋の歩を伸ばして反撃します。先手は飛車の前の歩を伸ばし、２筋を破ろうとしてきます。',
  rootCommentEn:
    'Fourth File Rook moves the rook to the fourth file from its own left and castles the king on the side the rook left. First avoid a bishop trade and get the king safe. Then hit back by advancing the fourth-file pawn. Sente will push the pawn in front of the rook and try to break through on the second file.',
  line: {
    moves: '',
    branches: [
      {
        kind: 'main',
        moves: '2g2f 3c3d 7g7f',
        notes: {
          1: '△３四歩で角の通り道を開きます。角が動けるようになり、次に２筋を守る準備にもなります。',
        },
        notesEn: {
          1: '△3四歩 opens the bishop’s line. The bishop can now move, which Gote needs for guarding the second file.',
        },
        branches: bishopsFacing,
      },
      {
        kind: 'alt',
        moves: '7g7f 3c3d 2g2f',
        notes: {
          0: '▲７六歩と、角の道から開けてきました。',
          1: '△３四歩と、こちらも角の道を開けます。初手が違っても、することは同じです。',
          2: '▲２六歩と、飛車の前の歩も突いてきました。',
        },
        notesEn: {
          0: '▲7六歩 opens the bishop’s line first.',
          1: '△3四歩 opens Gote’s bishop too. The first move was different, but the plan is the same.',
          2: '▲2六歩 adds the pawn in front of the rook.',
        },
        asks: {
          1: '相手は角の道から始めました。あなたの角も、遠くまで動けるようにしてください。',
        },
        asksEn: {
          1: 'They started with the bishop’s line. Give your bishop a long road too.',
        },
        branches: bishopsFacing,
      },
    ],
  },
}
