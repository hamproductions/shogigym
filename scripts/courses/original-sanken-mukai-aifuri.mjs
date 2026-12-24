export default {
  id: 'sankenbisha-vs-mukaibisha--aifuri',
  title: '相振り飛車：３筋の歩を交換し、玉の上を守る',
  titleEn: 'Double Ranging Rook: Trade a Pawn, Then Guard Above the King',
  myStrategy: 'sankenbisha',
  opponentStrategy: 'mukaibisha',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '後手三間飛車と先手向かい飛車の標準的な相振り構想を、新ペタショック定跡（MIT）の候補手と照合して独立に構成。別の飛車の引き場所を用いた比較枝と説明を新しく執筆。',
  goalFormation: '後手は３筋で歩を交換して飛車を３四へ戻し、玉の上は８三の歩で止めた。先手の飛車は８六まで下がり、双方が歩を一枚ずつ持つ。',
  goalLabel: '３筋の歩交換と、玉の上の受け',
  ideas: [
    {
      ja: '相手の飛車があなたの玉と同じ筋に来たら、そこで始まる前に、自分の飛車の筋で歩を交換します。王手しながら取り返せると、相手は手に入れた歩を受けに使うので、攻めに使う歩がなくなります。',
      en: 'When their rook lines up with your king, trade a pawn on your own rook’s file before they open theirs. If you take back with check, they must spend the pawn they won on the block and have none left for the attack.',
    },
    {
      ja: '飛車を歩交換に出す前に、戻るマスを銀で守っておきます。歩を打たれて追われても、同じ筋の安全な場所へ引けるので、攻めの形も持ち歩も残ります。',
      en: 'Before sending your rook out to trade pawns, guard its way home with a silver. When a dropped pawn chases it, the rook steps back safely on the same file, and you keep both your attack and your pawn in hand.',
    },
    {
      ja: '正面から飛車で王手をかけられたら、玉を逃がす前に、玉と銀が守るマスへ歩を打てないかを見ます。王手が止まり、飛車にも当たるので、相手は次の手を退却に使います。',
      en: 'When a rook checks your king from the front, do not run first. See whether you can drop a pawn on a square the king and silver guard: it stops the check and attacks the rook, so their next move is a retreat.',
    },
    {
      ja: '相手が歩を突くと、その歩がいたマスを通る斜めの道が開きます。あなたの角から相手の飛車まで届くようになっていないか、毎回確かめます。',
      en: 'Every pawn push opens the diagonal through the square it left. Each time, check whether your bishop can now reach their rook.',
    },
  ],
  goalSfen: 'ln1g3nl/1ks1g2b1/pppp1s1pp/4ppr2/9/1RPP5/P1BSPPPPP/4GGKS1/LN5NL w Pp 1',
  rootComment:
    '二人とも飛車を横へ動かす、相振り飛車の戦いです。先手の飛車は８筋から、後手玉の真上を攻めてきます。後手は先に３筋で歩を交換し、そのあとで玉の上を受けます。前へ出た飛車が帰る場所も、先に作っておいてください。',
  rootCommentEn:
    'Both players move their rooks sideways, which is called Double Ranging Rook. Sente’s rook attacks down the eighth file, straight above Gote’s king. Gote trades pawns on the third file first and then defends above the king. Before the rook goes out, prepare the square it will come home to.',
  line: {
    moves: '7g7f 3c3d 6g6f 3d3e 8h7g 8b3b',
    notes: {
      0: '▲７六歩。先手が角の前を開けました。',
      1: '△３四歩。角の前を開けます。３筋には飛車を回すので、この歩は攻めの先頭にもなります。',
      2: '▲６六歩。先手は歩で角の道を止め、角の交換を避けました。',
      3: '△３五歩。飛車より先に歩を伸ばします。先手が受けを作る前に、３筋の広い場所を取りました。',
      4: '▲７七角。８八を空け、あとで飛車を回せるようにしました。',
      5: '△３二飛。歩の真後ろに飛車を置きました。次に△３六歩とぶつけたとき、飛車が後ろから押します。',
    },
    notesEn: {
      0: '▲7六歩 opens Sente’s bishop.',
      1: '△3四歩 opens Gote’s bishop. The rook will come to this file, so the pawn also leads the attack.',
      2: '▲6六歩 closes the diagonal with a pawn, so the bishops cannot be traded.',
      3: '△3五歩 sends the pawn ahead of the rook and takes space on the third file before Sente can cover it.',
      4: '▲7七角 empties 8h, where the rook can go later.',
      5: '△3二飛 puts the rook right behind the pawn. When △3六歩 makes contact, the rook will push from behind.',
    },
    asks: {
      5: '３筋の歩は伸びましたが、一枚では攻めになりません。後ろから押す強い駒を用意してください。',
    },
    asksEn: {
      5: 'Your third-file pawn is far up the board, but it cannot attack alone. Bring a strong piece to push it from behind.',
    },
    branches: [
      {
        kind: 'main',
        moves: '7i6h 5a6b 6h6g 6b7b 2h8h 7b8b 5i4h 7a7b 4h3h 4a5b 4i4h 3a4b 6i5h 4c4d 3i2h 4b4c 8g8f 5c5d',
        notes: {
          1: '△６二玉。飛車の近くは戦場になるので、玉を反対側へ移し始めます。',
          2: '▲６七銀。６六の歩を支える銀です。',
          3: '△７二玉。囲いの場所まであと一マスです。７一の銀が玉の横へ上がれるように、さらに奥へ進みます。',
          4: '▲８八飛。先手も飛車を動かし、後手玉が向かう８筋に置きました。',
          5: '△８二玉。囲いの場所ですが、先手の飛車と同じ筋です。すぐ上の８三を守る駒を増やします。',
          7: '△７二銀。玉と銀の二枚で８三を守りました。そこへ歩を打って受けるときも、この二枚が支えになります。',
          9: '△５二金左。６一の金とつながりました。玉の横を銀と金二枚で守る、美濃囲いです。',
          11: '△４二銀。左の銀も使います。３筋の攻めを後ろから支えるため、飛車のそばへ寄せます。',
          12: '▲５八金上。金が二枚、横に並びました。先手は金無双という囲いを作っています。',
          13: '△４四歩。４三を空け、銀が上がる場所を作ります。自分の角の道は止まりますが、今は飛車で攻めるので困りません。',
          14: '▲２八銀。金無双が完成しました。',
          15: '△４三銀。３四を守りました。飛車が前へ出て追われても、銀が守るこのマスへ帰れます。',
          16: '▲８六歩。先手が動き始めました。歩を伸ばし、後手玉の上を狙っています。',
          17: '△５四歩。戦いの前に、５三へ駒が動ける余裕を作ります。飛車の帰り道はもう用意できています。',
        },
        notesEn: {
          1: '△6二玉 starts the king toward the other side, because the fight will be near the rook.',
          2: '▲6七銀 supports the pawn on 6f.',
          3: '△7二玉 is one step short of the castle. The king goes further in so that the silver on 7a can come up beside it.',
          4: '▲8八飛 moves Sente’s rook too, onto the file where Gote’s king is heading.',
          5: '△8二玉 is the castle square, but it is on the same file as Sente’s rook. The square above it, 8c, needs more guards.',
          7: '△7二銀 guards 8c together with the king. If a pawn has to be dropped there later, these two will support it.',
          9: '△5二金左 links with the gold on 6a. A silver and two golds beside the king: this is the Mino castle.',
          11: '△4二銀 brings the left silver toward the rook to support the third-file attack from behind.',
          12: '▲5八金上 puts two golds side by side. Sente is building the castle called Kin Muso.',
          13: '△4四歩 empties 4c for the silver. It closes Gote’s own bishop, but for now the rook does the attacking.',
          14: '▲2八銀 completes Kin Muso.',
          15: '△4三銀 guards 3d. If the rook goes out and is chased, it can come home to a square the silver protects.',
          16: '▲8六歩. Sente starts to move, aiming the pawn above Gote’s king.',
          17: '△5四歩 leaves room for a piece on 5c before the fight. The rook’s way home is already prepared.',
        },
        asks: {
          7: '先手の飛車は、玉の真上から攻めてきます。玉の頭を守る駒を、もう一枚増やしてください。',
          15: 'もうすぐ飛車が前へ出ます。追われたときに帰れる、味方に守られたマスを作ってください。',
        },
        asksEn: {
          7: 'Sente’s rook will attack from straight above your king. Add one more guard to the square over its head.',
          15: 'Your rook will go forward soon. Prepare a guarded square it can come home to when it is chased.',
        },
        comment: 'どちらの歩も、飛車に押されて相手の玉へ向かっています。先手の番です。先に８筋で攻められても、３筋で打ち返せる形になりました。',
        commentEn:
          'Each side has a pawn pushed by a rook toward the enemy king. It is Sente’s move. Even if the eighth file is attacked first, Gote is ready to hit back on the third.',
        branches: [
          {
            kind: 'main',
            moves: '8f8e 3e3f',
            notes: {
              0: '▲８五歩。次に８四で歩をぶつけ、後手玉の上を開くつもりです。',
              1: '△３六歩。８筋で始まる前に、３筋で先に歩をぶつけます。取られても、後ろの飛車で取り返せます。',
            },
            notesEn: {
              0: '▲8五歩 plans to clash pawns on 8d and open the file above Gote’s king.',
              1: '△3六歩 clashes on the third file before the eighth opens. If the pawn is taken, the rook behind it takes back.',
            },
            asks: {
              1: '先手は次に、玉の上で歩をぶつけてきます。その前に、あなたの飛車の力が届く筋で始めてください。',
            },
            asksEn: {
              1: 'Sente is about to clash pawns above your king. Before that, start something on the file your own rook controls.',
            },
            branches: [
              {
                kind: 'main',
                moves: '3g3f 3b3f',
                notes: {
                  0: '▲同歩。先手は歩を一枚手に入れました。',
                  1: '△同飛。歩を取り返しながら、３八の玉に王手です。間の３七に駒がないので、飛車の力が玉まで届きます。',
                },
                notesEn: {
                  0: '▲同歩. Sente gains a pawn in hand.',
                  1: '△同飛 takes the pawn back with check. Nothing stands on 3g, so the rook’s power reaches the king on 3h.',
                },
                asks: {
                  1: '歩を取り返す場面です。その筋の先には何がありますか？二つの得を一度に取ってください。',
                },
                asksEn: {
                  1: 'You can win your pawn back. What stands further down that file? Gain two things with one move.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: 'P*3g',
                    notes: {
                      0: '▲３七歩。先手は手に入れた歩を、王手を止めるためにすぐ使いました。飛車にも当たっています。',
                    },
                    notesEn: {
                      0: '▲3七歩 spends the pawn Sente won a moment ago to stop the check. It also attacks the rook.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '3f3d 8e8d 8c8d 8h8d',
                        notes: {
                          0: '△３四飛。４三の銀が守るマスへ帰ります。手に入れた歩は、まだ持ち駒に残っています。',
                          1: '▲８四歩。今度は先手が、玉の上で歩をぶつけてきました。',
                          2: '△同歩。取って、先手の飛車を前へ呼びます。飛車が出てきた瞬間に、歩を打って当てられます。',
                          3: '▲同飛。８三に何もないので、８二の玉への王手です。',
                        },
                        notesEn: {
                          0: '△3四飛 comes home to the square guarded by the silver on 4c. The pawn it won is still in hand.',
                          1: '▲8四歩. Now Sente clashes pawns above the king.',
                          2: '△同歩 takes and lets the rook come forward, where a dropped pawn can hit it at once.',
                          3: '▲同飛 checks the king on 8b, because 8c is empty.',
                        },
                        asks: {
                          0: '歩を打たれ、前へ出た駒に当てられました。同じ筋に残れて、銀が守っているマスへ帰ってください。',
                          2: '玉の上で歩がぶつかりました。あとで飛車を追い返せるように、まず応じてください。',
                        },
                        asksEn: {
                          0: 'A dropped pawn attacks your advanced piece. Go home to a square on the same file that your silver guards.',
                          2: 'Pawns have met above your king. Answer now so that you can chase the rook afterwards.',
                        },
                        branches: [
                          {
                            kind: 'main',
                            moves: 'P*8c',
                            notes: {
                              0: '△８三歩。王手を止めながら、飛車にも当てます。玉と７二の銀が守っているので、飛車はこの歩を取れません。',
                            },
                            notesEn: {
                              0: '△8三歩 stops the check and attacks the rook. The king and the silver on 7b guard the pawn, so the rook cannot take it.',
                            },
                            asks: {
                              0: '玉に王手がかかりました。逃げずに、王手を止めながら攻めてきた駒にも当てる受け方を探してください。',
                            },
                            asksEn: {
                              0: 'Your king is in check. Do not run: find a defense that stops the check and hits the attacker too.',
                            },
                            branches: [
                              {
                                kind: 'main',
                                moves: '8d8f',
                                notes: {
                                  0: '▲８六飛。角に守られたマスまで下がりました。８筋の攻めは、ここで止まりました。',
                                },
                                notesEn: {
                                  0: '▲8六飛 retreats to a square its bishop guards. The eighth-file attack has stopped.',
                                },
                                comment:
                                  '玉の上は歩で閉じ、飛車は３四で働き、歩も一枚持っています。形勢はほぼ互角です。次は△４五歩と突いて、閉じていた角の道を開け、角も攻めに加えます。',
                                commentEn:
                                  'A pawn closes the file above the king, the rook is active on 3d, and Gote still has a pawn in hand. The game is about even. Next, open the bishop with △4五歩 and bring it into the attack.',
                              },
                              {
                                kind: 'alt',
                                slip: true,
                                moves: '8d5d 4c5d 6f6e R*8g',
                                notes: {
                                  0: '▲５四飛。逃げながら、横にあった歩を取りました。',
                                  1: '△同銀。４三の銀が斜め前の５四を守っていました。飛車がただで手に入りました。',
                                  2: '▲６五歩。先手は角の道を開けて反撃してきました。',
                                  3: '△８七飛。取った飛車を敵陣へ打ち、横の７七の角に当てます。打った飛車を取れる駒はありません。',
                                },
                                notesEn: {
                                  0: '▲5四飛 escapes and grabs a pawn on the way.',
                                  1: '△同銀. The silver on 4c was guarding 5d diagonally. Gote wins a rook for free.',
                                  2: '▲6五歩 opens Sente’s bishop to fight back.',
                                  3: '△8七飛 drops the new rook in Sente’s camp, right beside the bishop on 7g. Nothing can take the rook there.',
                                },
                                asks: {
                                  1: '先手の飛車が歩を取って逃げました。そのマスを見張っていた駒はどれですか？',
                                  3: '大きな駒が手に入りました。守りの少なくなった８筋から入り、敵の角を狙ってください。',
                                },
                                asksEn: {
                                  1: 'Sente’s rook took a pawn as it ran. Which of your pieces was watching that square?',
                                  3: 'You have a big piece in hand. Enter through the empty eighth file and aim at the enemy bishop.',
                                },
                                comment: '飛車を丸ごと得し、次は７七の角も狙えます。逃げる駒が何かを取ったときは、そのマスに味方の利きがないかを必ず見ます。',
                                commentEn:
                                  'Gote is a whole rook ahead and now aims at the bishop on 7g. When a fleeing piece captures something, always look for a friendly piece that covers that square.',
                              },
                            ],
                          },
                          {
                            kind: 'deviation',
                            moves: '8b7a P*8c 7b8c 8d8c+',
                            punishNote: '△７一玉と逃げると、▲８三歩と先に打たれます。△同銀には▲同飛成で、銀を取られたうえに龍（成った飛車）まで作られます。',
                            punishNoteEn:
                              'After running with △7一玉, Sente gets to drop ▲8三歩 first. If △同銀, ▲同飛成 takes the silver and makes a dragon, a promoted rook.',
                            notes: {
                              0: '△７一玉。王手からは逃げましたが、８筋の守りから玉がいなくなりました。',
                              1: '▲８三歩。後手が打ちたかったマスに、先に打たれました。銀に当たり、次に成る手もあります。',
                              2: '△同銀。銀で取っても、玉はもうこの銀を守っていません。',
                              3: '▲同飛成。銀を取り、玉のすぐ近くに龍ができました。',
                            },
                            notesEn: {
                              0: '△7一玉 leaves the check, but the king no longer helps to guard the eighth file.',
                              1: '▲8三歩. Sente drops a pawn on the square Gote needed. It attacks the silver and threatens to promote.',
                              2: '△同銀 takes, but the king no longer protects this silver.',
                              3: '▲同飛成 wins the silver, and a dragon stands right beside the king.',
                            },
                            comment: '玉が逃げると、玉が守っていたマスも弱くなります。王手には、まず間に駒を打って止める手を考えます。',
                            commentEn:
                              'When the king runs, the squares it was guarding fall too. Against a check from a distance, first look for a drop in between.',
                          },
                        ],
                      },
                      {
                        kind: 'deviation',
                        moves: '3f6f 6g6f',
                        punishNote: '△６六飛と横の歩を取ると、▲同銀と飛車を取られます。６七の銀と７七の角が、この歩を守っていました。',
                        punishNoteEn: 'Grabbing the pawn with △6六飛 loses the rook to ▲同銀. The silver on 6g and the bishop on 7g were guarding that pawn.',
                        notes: {
                          0: '△６六飛。逃げる前に、横にある歩が取れそうに見えました。',
                          1: '▲同銀。歩一枚のために飛車がなくなりました。',
                        },
                        notesEn: {
                          0: '△6六飛. The pawn at the end of the rank seemed free to take on the way.',
                          1: '▲同銀. The rook is gone for one pawn.',
                        },
                        comment: '遠くの歩を取る前に、その歩の後ろを見ます。銀や角が控えていたら、それは飛車を呼ぶ罠です。',
                        commentEn:
                          'Before taking a distant pawn, look at what stands behind it. If a silver or bishop is there, the pawn is bait for the rook.',
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    moves: '2h3g 3f3b 3h2h P*3f 3g4f 4c3d',
                    notes: {
                      0: '▲３七銀。歩を使わず、囲いの銀で王手を止めました。',
                      1: '△３二飛。今度は一番後ろまで引きます。３四だと、前へ出てきた銀にまた追われるからです。',
                      2: '▲２八玉。先手の玉は、飛車の正面から逃げました。',
                      3: '△３六歩。銀の頭（すぐ前のマス）に、手に入れた歩を打ちます。銀が取れば、飛車で取り返せます。',
                      4: '▲４六銀。銀は逃げましたが、３六の歩が先手玉のすぐ近くに残りました。',
                      5: '△３四銀。歩の後ろに銀を足します。飛車と合わせて三枚の攻めになりました。',
                    },
                    notesEn: {
                      0: '▲3七銀 blocks with a silver from the castle instead of a pawn.',
                      1: '△3二飛 goes all the way back this time. On 3d the rook would be chased again by the advancing silver.',
                      2: '▲2八玉 leaves the file of Gote’s rook.',
                      3: '△3六歩 drops the pawn Gote won right in front of the silver. If the silver takes it, the rook takes back.',
                      4: '▲4六銀 runs, but the pawn on 3f stays right beside Sente’s king.',
                      5: '△3四銀 adds a silver behind the pawn. With the rook, three pieces now attack together.',
                    },
                    asks: {
                      1: '銀が前へ出て王手を止め、あなたの強い駒にも当たっています。その銀に追い回されず、あなたの銀にも守られている場所まで帰ってください。',
                      3: '先手の銀が囲いから離れました。飛車の後押しがある筋で、手に入れた駒を使って困らせてください。',
                      5: '銀を追い払い、攻めの足場が残りました。もう一枚、攻めに加えてください。',
                    },
                    asksEn: {
                      1: 'A silver blocked the check and attacks your strongest piece. Go home to a square your own silver guards and where that silver cannot chase you.',
                      3: 'Sente’s silver has left its castle. Trouble it with what you gained, on the file where your rook helps.',
                      5: 'You chased the silver away and kept a foothold. Bring one more piece into the attack.',
                    },
                    comment: '先手玉のまわりから銀がいなくなり、３筋には歩、銀、飛車がそろいました。次は△４五歩と４六の銀を追いながら、角の道も開けます。',
                    commentEn:
                      'Sente’s king has lost its silver, and Gote has a pawn, a silver and the rook lined up on the third file. Next, △4五歩 chases the silver on 4f and opens the bishop.',
                  },
                ],
              },
              {
                kind: 'alt',
                moves: '8e8d 3f3g+ 2h3g 8c8d 8h8d P*8c 8d8h P*3f',
                notes: {
                  0: '▲８四歩。３筋を受けずに、玉の上を攻めてきました。',
                  1: '△３七歩成。歩が成ってと金になり、３八の玉に王手です。先手は攻めを続けられません。',
                  2: '▲同銀。先手はと金を取りましたが、囲いの銀が前へ引き出されました。',
                  3: '△８四歩。王手で一手稼いだので、玉の上の歩も間に合って取れます。',
                  4: '▲同飛。飛車で王手をかけてきました。',
                  5: '△８三歩。王手を止め、飛車にも当てます。玉と銀が守っているので取られません。',
                  6: '▲８八飛。飛車は元の場所まで帰りました。',
                  7: '△３六歩。前へ出た銀の頭に歩を打ちます。銀が取れば、３二の飛車で取り返せます。',
                },
                notesEn: {
                  0: '▲8四歩 ignores the third file and attacks above the king.',
                  1: '△3七歩成 makes a tokin, a promoted pawn that moves like a gold, and checks the king on 3h. Sente’s attack has to wait.',
                  2: '▲同銀 takes the tokin, but a silver has been pulled out of the castle.',
                  3: '△8四歩. The check gained a move, so Gote is in time to take the pawn above the king.',
                  4: '▲同飛 comes forward with check.',
                  5: '△8三歩 stops the check and attacks the rook. King and silver guard the pawn.',
                  6: '▲8八飛 goes all the way home.',
                  7: '△3六歩 drops a pawn in front of the advanced silver. If the silver takes it, the rook on 3b takes back.',
                },
                asks: {
                  1: '先手は受けずに攻めてきました。歩の損得より先に、相手が必ず応じなければならない手を探してください。',
                  5: '飛車で王手をかけられました。王手を止め、同時にその飛車も追い返してください。',
                  7: '先手の銀は、囲いから前へ引き出されたままです。飛車の後押しがある筋で、その銀を困らせてください。',
                },
                asksEn: {
                  1: 'Sente attacked instead of defending. Look first for a move that Sente has to answer.',
                  5: 'The rook gives check. Stop the check and chase that rook away at the same time.',
                  7: 'Sente’s silver is still pulled out of its castle. Trouble it on the file where your rook backs you up.',
                },
                comment: '玉の上は受け止め、３六の歩が先手玉のすぐ近くに残りました。▲２八銀と引かれたら、△３四銀と銀も加えて３筋の攻めを厚くします。',
                commentEn:
                  'The attack above Gote’s king has been stopped, and a pawn on 3f stands right beside Sente’s. If the silver goes home with ▲2八銀, bring yours to 3d to strengthen that attack.',
              },
            ],
          },
        ],
      },
      {
        kind: 'alt',
        slip: true,
        moves: '3g3f 3e3f 3i4h 2b5e 2h1h 3a4b',
        notes: {
          0: '▲３六歩。飛車がいる筋で、いきなり歩をぶつけてきました。',
          1: '△同歩。後ろに飛車がいるので、安心して取れます。',
          2: '▲４八銀。先手は、と金（成った歩）を作られないように３七を守りました。',
          3: '△５五角。３七の歩が動いたので、角から２八の飛車まで斜めの道が通りました。',
          4: '▲１八飛。飛車は隅へ逃げました。ここではほとんど働けません。',
          5: '△４二銀。攻めに加わる銀を一枚送ります。３六の歩は、いつでも成れます。すぐに△３七歩成と攻めるのも有力です。',
        },
        notesEn: {
          0: '▲3六歩 clashes pawns on the very file where Gote’s rook stands.',
          1: '△同歩 takes safely with the rook behind.',
          2: '▲4八銀 guards 3g so that Gote cannot make a tokin, a promoted pawn.',
          3: '△5五角. Because the pawn has left 3g, a diagonal is open all the way to the rook on 2h.',
          4: '▲1八飛. The rook hides in the corner, where it does almost nothing.',
          5: '△4二銀 sends one more attacker, while the pawn on 3f waits one step from promotion. Attacking at once with △3七歩成 is a strong choice too.',
        },
        asks: {
          1: 'あなたの飛車がいる筋で、歩がぶつかりました。後ろの支えを確かめて応じてください。',
          3: '先手が歩を動かしたので、斜めの道が一本開きました。その先にある大きな駒を狙ってください。',
          5: '一歩得して、相手の飛車も隅に追いました。ここでは急がず、まだ動いていない攻め駒を一枚、飛車の隣へ送ってください。',
        },
        asksEn: {
          1: 'Pawns have met on your rook’s file. Check your support behind and answer.',
          3: 'By moving that pawn, Sente opened a diagonal. Aim down it at the big piece on the other end.',
          5: 'You are a pawn up and their rook is in the corner. Take your time here and send one unmoved attacker to the square beside your rook.',
        },
        comment: '歩を一枚得し、先手の飛車は隅で働けなくなりました。次は銀を３三、３四と進めて攻めを厚くします。▲５六歩と角を追われたら、４四へ引きます。',
        commentEn:
          'Gote is a pawn ahead, and Sente’s rook is shut in the corner. Next, bring the silver through 3c to 3d. If ▲5六歩 chases the bishop, step back to 4d.',
      },
    ],
  },
}
