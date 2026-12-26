export default {
  id: 'shikenbisha-vs-bougin--gote',
  title: '後手四間飛車対棒銀：歩を打って銀を追い返す',
  titleEn: 'Gote Fourth File Rook vs Climbing Silver: Drive the Silver Back with a Pawn',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'bougin',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '四間飛車と棒銀の一般的な駒組みを起点に、序盤の候補手はやねうら王の新ペタショック定跡（MIT）を参照。角交換後の３筋の歩打ち、４筋の応手、龍を作った後の攻めと各変化はエンジンで検証して独自に構成し、解説は書き下ろし。',
  goalFormation:
    '先手棒銀が３五へ出た瞬間に、後手は４五歩で角道を開いて角を交換する。６四角で飛車を動かし、３四歩で銀を追い返す。４筋の歩交換から飛車を４七へ成り込み、角と引きかえに銀と桂を取って龍を３七に残す。',
  goalLabel: '銀を追い返し、龍で銀と桂を取る',
  ideas: [
    {
      ja: '相手の銀が飛車の前を上がってきたら、次は隣の筋の歩を突いて、銀の道を作りに来ます。先に自分の銀を近くへ上げておくと、角や銀を取られてもすぐ取り返せます。',
      en: 'When a silver climbs in front of their rook, expect a pawn push on the next file to clear its path. Have your own silver nearby first, so that you can recapture whatever gets traded.',
    },
    {
      ja: '攻めの銀がいちばん前に着いた瞬間に、閉じていた角の道を開きます。相手は次の一歩の前に角の始末が必要になり、攻めが止まります。玉の囲いをもう一手足すのは、そのあとです。',
      en: 'The moment the attacking silver reaches the front, open your closed bishop line. They have to deal with the bishops before the next step, so the attack stalls. One more castling move can wait until then.',
    },
    {
      ja: '前に出た銀を追うときは、先に後ろの飛車を狙って動かします。飛車の支えがなくなれば、歩一枚で銀を追い返せます。',
      en: 'Before you chase an advanced silver, attack the rook behind it and make it move. Once the rook’s support is gone, a single pawn is enough to send the silver home.',
    },
    {
      ja: '大駒を狙われたら、下がる前に二つ確かめます。狙ってきた駒を取れないか、前へ進んで成れないか。下がる場所に相手の角の線が通っていることもあります。',
      en: 'When your rook or bishop is attacked, check two things before you retreat: can you take the attacker, and can you move forward and promote? A retreat square may lie on their bishop’s line.',
    },
  ],
  goalSfen: 'lnsg1g1nl/1k5P1/ppppp1s1p/6pp1/9/2P6/PP1P2+r1P/1B2G3R/LNS1KG2L b BPsn3p 1',
  rootComment:
    '先手は右の銀を２筋からどんどん前へ出してきます。これが棒銀です。後手は飛車を４筋へ回す四間飛車で、玉を反対側へ逃がしながら待ちます。銀が前まで来たら、閉じていた角の道を開いて反撃です。銀の帰り道と、先手の飛車まで届く斜めの線に注目してください。',
  rootCommentEn:
    'Sente marches the right silver up the second file: this is Climbing Silver. Gote answers with Fourth File Rook, moving the rook to the fourth file and walking the king to the other side. When the silver arrives at the front, Gote opens the closed bishop line and strikes back. Watch the silver’s way home and the diagonal that reaches Sente’s rook.',
  line: {
    moves: '7g7f 3c3d 2g2f 4c4d 2f2e',
    notes: {
      1: '△３四歩で角の通り道を開けます。３三のマスも空くので、あとで角がそこへ上がれます。',
      2: '▲２六歩は飛車の前の歩です。２筋から攻めるという合図です。',
      3: '△４四歩で角の道をいったん閉じます。早い角交換を避けて、玉を囲う時間を作ります。',
      4: '▲２五歩。次に▲２四歩とぶつけて、飛車を前へ出すつもりです。２六も空いて、銀の通り道ができました。',
    },
    notesEn: {
      1: '△3四歩 opens the bishop’s path. It also empties 3c, so the bishop can step up there later.',
      2: '▲2六歩 pushes the pawn in front of the rook, a sign that the attack will come on the second file.',
      3: '△4四歩 closes the bishop’s path for now. That avoids an early bishop trade and buys time to castle.',
      4: '▲2五歩 plans ▲2四歩 next, to trade pawns and bring the rook forward. It also empties 2f for the silver.',
    },
    branches: [
      {
        kind: 'main',
        moves: '2b3c',
        asks: {
          0: '先手は次に歩をぶつけて、飛車を前へ出したいようです。ぶつかる場所を、先に守ってください。',
        },
        asksEn: {
          0: 'Sente wants to trade pawns next and bring the rook forward. Guard the point of contact before it happens.',
        },
        notes: {
          0: '△３三角で２四を守ります。先手の飛車が２四へ出てきたら、角で取れます。',
        },
        notesEn: {
          0: '△3三角 guards 2d. If Sente’s rook comes out to 2d, the bishop can take it.',
        },
        branches: [
          {
            kind: 'main',
            moves: '8h7g 8b4b 3i3h 5a6b 3h2g 6b7b 2g2f 7b8b',
            asks: {
              3: '先手の攻めは２筋から来ます。戦いが始まる前に、いちばん大事な駒をどちら側へ動かしますか？',
            },
            asksEn: {
              3: 'The attack will come on the second file. Before the fight starts, which way should your most valuable piece go?',
            },
            notes: {
              1: '△４二飛で４四の歩を後ろから支えます。あとでこの歩を進めて、飛車を前へ出す作戦です。',
              3: '△６二玉。先手は２筋から攻めてくるので、玉は遠い側へ逃げ始めます。',
              4: '▲２七銀。右の銀を攻めに使う棒銀が始まりました。',
              5: '△７二玉でもう一歩離れます。飛車が先に動いたので、玉の通る道が空いています。',
              6: '▲２六銀。飛車のすぐ前まで銀が来ました。次は隣の３筋の歩を動かして、銀の道を開けに来ます。',
              7: '△８二玉。２筋の戦いから十分に離れました。これで思い切った反撃ができます。',
            },
            notesEn: {
              1: '△4二飛 backs the pawn on 4d. The plan is to push this pawn later and bring the rook forward behind it.',
              3: '△6二玉 starts the king toward the far side, because Sente will attack on the second file.',
              4: '▲2七銀 begins Climbing Silver, using the right silver as an attacker.',
              5: '△7二玉 takes one more step away. The rook moved first, so the king’s path is clear.',
              6: '▲2六銀 puts the silver right in front of the rook. Next Sente will move the third-file pawn to clear a path for it.',
              7: '△8二玉 is far enough from the fight on the second file. Now Gote can counterattack boldly.',
            },
            branches: [
              {
                kind: 'main',
                slip: [2],
                moves: '3g3f 3a3b 3f3e 3d3e 2f3e',
                asks: {
                  1: '先手は３筋から来て、角の交換も狙っています。角を取られたときに取り返せる駒を、近くに用意してください。',
                },
                asksEn: {
                  1: 'Sente is coming on the third file and may trade bishops. Bring up a piece that can recapture if your bishop is taken.',
                },
                notes: {
                  0: '▲３六歩。銀を３五へ進めるために、歩で道を開ける準備です。',
                  1: '△３二銀で３三を守ります。角を交換されたとき、この銀で取り返せます。',
                  2: '▲３五歩は銀を前に出す狙いですが、先手玉はまだ５九です。▲６八玉と寄ってから攻めれば、角道が開いたときに７七の角を玉でも守れます。',
                  3: '△同歩。銀を３五へ誘います。ここで△４五歩と先に角道を開く手もあります。',
                  4: '▲同銀で銀が前線に出ました。次は▲２四歩と突いて、飛車も攻めに加えるつもりです。',
                },
                notesEn: {
                  0: '▲3六歩 prepares to clear 3e for the silver.',
                  1: '△3二銀 guards 3c. If the bishops are traded, this silver can recapture.',
                  2: '▲3五歩 offers a pawn to bring the silver out while Sente’s king is still on 5i. With ▲6八玉 first, the king would guard the bishop on 7g when the diagonal opens.',
                  3: '△同歩 draws the silver to 3e. Gote could also open the bishops’ diagonal immediately with △4五歩.',
                  4: '▲同銀 brings the silver to the front. Next Sente wants ▲2四歩, so that the rook joins the attack.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '4d4e',
                    asks: {
                      0: '銀が目の前まで来ました。守りを足すより先に、閉じ込めていた大駒を働かせてください。',
                    },
                    asksEn: {
                      0: 'The silver is right in front of you. Instead of adding a defender, wake up the big piece you had shut in.',
                    },
                    notes: {
                      0: '△４五歩で角の道を開きます。角どうしが向かい合い、先手は銀を進める前に角の始末が必要になりました。',
                    },
                    notesEn: {
                      0: '△4五歩 opens the bishop’s path. The bishops now face each other, and Sente has to deal with that before the silver can go on.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '7g3c+ 3b3c B*8h B*6d 2h1h P*3d',
                        asks: {
                          1: '取り返せる駒は二つあります。先手の銀が進みたい場所も一緒に守れるのは、どちらですか？',
                          3: '先手の飛車まで、斜めの線がまっすぐ通っています。取られない場所から飛車を狙ってください。',
                          5: '飛車の支えがなくなりました。前に出たままの銀を、いちばん安い駒で追い払ってください。',
                        },
                        asksEn: {
                          1: 'Two pieces can recapture. Which one also guards the squares where Sente’s silver wants to go?',
                          3: 'A clear diagonal runs all the way to Sente’s rook. Attack the rook from a square where you cannot be captured.',
                          5: 'The rook no longer supports the silver at the front. Chase the silver with your cheapest piece.',
                        },
                        notes: {
                          0: '▲３三角成。角が成ると馬になります。飛車と銀の両方に当たっているので、すぐ取り返します。',
                          1: '△同銀。銀で取ると３四と２四も守れるので、先手の銀は進みにくくなります。桂で取ると、この守りが残りません。',
                          2: '▲８八角。遠くから３三の銀を狙っています。',
                          3: '△６四角は２八の飛車に当たります。先手は攻めを続ける前に、飛車を何とかしなければなりません。',
                          4: '▲１八飛。飛車は助かりましたが、２筋の攻めから外れてしまいました。',
                          5: '△３四歩で銀に当てます。取られても３三の銀で取り返せます。歩一枚で攻めの主役を追う手です。',
                        },
                        notesEn: {
                          0: '▲3三角成 promotes the bishop to a horse. It attacks the rook and the silver at once, so Gote recaptures right away.',
                          1: '△同銀 also guards 3d and 2d, so Sente’s silver can hardly go on. Recapturing with the knight would leave those squares weaker.',
                          2: '▲8八角 aims at the silver on 3c from far away.',
                          3: '△6四角 attacks the rook on 2h. Sente has to do something about the rook before continuing the attack.',
                          4: '▲1八飛 saves the rook, but it has left the attack on the second file.',
                          5: '△3四歩 attacks the silver. If Sente takes the pawn, the silver on 3c recaptures. One pawn chases Sente’s main attacker.',
                        },
                        branches: [
                          {
                            kind: 'main',
                            moves: '3e2f 4e4f 4g4f 4b4f',
                            asks: {
                              1: '銀が下がりました。飛車と角の力が重なっている筋で、今度はこちらから攻めを始めてください。',
                              3: '取り返せる駒は二つあります。下がった銀に横から当たるのは、どちらですか？',
                            },
                            asksEn: {
                              1: 'The silver has gone back. Now start your own attack on the file where your rook and bishop work together.',
                              3: 'Two pieces can recapture. Which one also attacks the retreated silver from the side?',
                            },
                            notes: {
                              0: '▲２六銀。前へ進んだ銀が、元の場所へ戻りました。先手は攻めに使った手を損しています。',
                              1: '△４六歩とぶつけます。飛車と角がどちらも４六に利いているので、▲同歩なら取り返せます。',
                              3: '△同飛で飛車が前へ出ました。同じ段の２六の銀と７六の歩に当たり、縦では先手陣をにらんでいます。',
                            },
                            notesEn: {
                              0: '▲2六銀 goes back to where the silver came from. The moves spent on the attack are lost.',
                              1: '△4六歩 makes contact. The rook and the bishop both cover 4f, so ▲同歩 can be recaptured.',
                              3: '△同飛 brings the rook forward. Sideways it hits the silver on 2f and the pawn on 7f, and straight ahead it looks into Sente’s camp.',
                            },
                            branches: [
                              {
                                kind: 'main',
                                moves: '2f3g',
                                notes: {
                                  0: '▲３七銀。銀を逃がしながら、４六の飛車を狙ってきました。',
                                },
                                notesEn: {
                                  0: '▲3七銀 saves the silver and attacks the rook on 4f.',
                                },
                                branches: [
                                  {
                                    kind: 'main',
                                    moves: '4f4g+ 2e2d 2c2d P*2b 6d3g+ 2i3g 4g5g 6i5h 5g3g',
                                    asks: {
                                      0: '大駒が銀に狙われました。下がらずに、逃げながらもっと強くなれる場所を探してください。',
                                      4: '先手は桂を取りに来ました。受けるより先に、味方の大駒が二枚とも狙っている駒を見てください。',
                                      6: '目の前の桂はあとでも取れます。先に、先手が必ず応じる手で一つ得をしてください。',
                                    },
                                    asksEn: {
                                      0: 'The silver attacks your big piece. Do not go back: find a square where escaping also makes it stronger.',
                                      4: 'Sente is going after your knight. Before defending, look for the piece that both of your big pieces are attacking.',
                                      6: 'The knight in front of you will still be there. First gain something with a move Sente has to answer.',
                                    },
                                    notes: {
                                      0: '△４七飛成。飛車が成ると龍になり、斜めにも一マス動けます。逃げながら、今度は３七の銀に当てています。',
                                      1: '▲２四歩。先手は守らずに、攻め合いを選びました。',
                                      2: '△同歩。放っておくと▲２三歩成とされ、歩が金と同じ強さになるので、落ち着いて取ります。',
                                      3: '▲２二歩。次に▲２一歩成で桂を取る狙いです。',
                                      4: '△３七角成で銀を取ります。取り返されても、龍の横の利きが３七に残っています。',
                                      5: '▲同桂。先手も角を取りました。銀と角の交換です。',
                                      6: '△５七龍は、歩を取りながらの王手です。次に３七の桂を取る順番も残っています。',
                                      7: '▲５八金で王手を防ぎ、龍にも当ててきました。',
                                      8: '△３七龍。龍が逃げながら桂を取りました。角一枚で、銀と桂を手に入れたことになります。',
                                    },
                                    notesEn: {
                                      0: '△4七飛成 promotes the rook to a dragon, which can also step one square diagonally. It escapes and now attacks the silver on 3g.',
                                      1: '▲2四歩 is a counterattack instead of a defense.',
                                      2: '△同歩 takes calmly. If Gote ignores it, ▲2三歩成 gives Sente a promoted pawn as strong as a gold.',
                                      3: '▲2二歩 threatens ▲2一歩成, winning the knight.',
                                      4: '△3七角成 takes the silver. Even if Sente recaptures, the dragon still covers 3g from the side.',
                                      5: '▲同桂 takes the bishop, so a silver has been traded for a bishop.',
                                      6: '△5七龍 takes a pawn with check, and the knight on 3g can still be captured next.',
                                      7: '▲5八金 blocks the check and attacks the dragon.',
                                      8: '△3七龍 escapes and takes the knight. For one bishop, Gote has won a silver and a knight.',
                                    },
                                    comment:
                                      '後手は角一枚を渡して銀と桂を取り、龍を先手陣に残しました。玉も戦場から遠い８二にいます。▲２一歩成で桂は取られますが、次は△４六歩と打って龍の攻めに味方を足します。',
                                    commentEn:
                                      'Gote gave one bishop for a silver and a knight, and the dragon stays inside Sente’s camp. The king on 8b is far from the fight. Sente will take a knight with ▲2一歩成, but next △4六歩 brings help to the dragon.',
                                  },
                                  {
                                    kind: 'deviation',
                                    moves: '4f4d 8h4d',
                                    notes: {
                                      1: '▲同角と飛車を取られました。△同銀と取り返しても、飛車と角の交換でこちらが損をします。',
                                    },
                                    notesEn: {
                                      1: '▲同角 takes the rook. Gote can recapture with △同銀, but giving a rook for a bishop is a loss.',
                                    },
                                    punishNote: '△４四飛と下がると、８八の角の斜めの線に入ってしまいます。４四は遠くから狙われている場所でした。',
                                    punishNoteEn:
                                      'Retreating to 4d puts the rook on the long diagonal of the bishop on 8h, which was aiming at that square from far away.',
                                    comment: '大駒が下がる前には、相手の角の線をはしからはしまで見ます。ここは前へ進んで成るのが正解でした。',
                                    commentEn:
                                      'Before a big piece retreats, trace the enemy bishop’s line from end to end. Here the right way was forward, with promotion.',
                                  },
                                ],
                              },
                              {
                                kind: 'alt',
                                slip: true,
                                moves: '2f3e 3d3e P*3d 3c4d',
                                asks: {
                                  1: '大駒が銀に狙われました。動かす前に、狙ってきた銀をこちらが取れないか見てください。',
                                  3: '今度は歩が、あなたの駒を狙ってきました。大駒の力が縦に届く場所へ動かしてください。',
                                },
                                asksEn: {
                                  1: 'The silver attacks your big piece. Before moving it, check whether you can take the silver.',
                                  3: 'Now a pawn attacks one of your pieces. Move it to a square that a big piece protects along the file.',
                                },
                                notes: {
                                  0: '▲３五銀は飛車に当てる手ですが、そこは３四の歩のすぐ前です。先手の失敗です。',
                                  1: '△同歩で銀をただで取りました。飛車への当たりも消えています。',
                                  2: '▲３四歩。歩で３三の銀を狙ってきました。',
                                  3: '△４四銀とかわします。４六の飛車が縦に守っているので、▲同角なら△同飛と角を取れます。',
                                },
                                notesEn: {
                                  0: '▲3五銀 attacks the rook, but it steps right in front of the pawn on 3d. That is a mistake.',
                                  1: '△同歩 takes the silver for nothing, and the rook is no longer attacked.',
                                  2: '▲3四歩 attacks the silver on 3c with a pawn.',
                                  3: '△4四銀 steps aside. The rook on 4f protects it along the file, so ▲同角 △同飛 would win the bishop.',
                                },
                                comment: '後手は銀をまるまる一枚得しました。次は△４七飛成と龍を作る手が狙いです。',
                                commentEn: 'Gote is a whole silver ahead. The next aim is △4七飛成, making a dragon.',
                              },
                            ],
                          },
                        ],
                      },
                      {
                        kind: 'alt',
                        slip: true,
                        moves: '3e4d 3c4d 7g4d 4b4d',
                        asks: {
                          1: '銀がさらに進んで、大駒に当たりました。その場所に利いている駒を、両方の側で数えてください。',
                          3: '角どうしが交換になります。後ろで待っていた大駒の出番です。',
                        },
                        asksEn: {
                          1: 'The silver steps in and attacks your big piece. Count how many pieces on each side cover that square.',
                          3: 'The bishops are coming off. Bring in the big piece that has been waiting behind.',
                        },
                        notes: {
                          0: '▲４四銀と角に当ててきました。でも４四には、後手の角と飛車の両方が利いています。',
                          1: '△同角。こちらは角と飛車の二枚、先手の守りは角の一枚だけなので、安心して取れます。',
                          2: '▲同角と取り返しました。先手の守りは、これでなくなりました。',
                          3: '△同飛。角どうしは交換になり、先に取った銀がそのまま得になりました。',
                        },
                        notesEn: {
                          0: '▲4四銀 attacks the bishop, but Gote’s bishop and rook both cover 4d.',
                          1: '△同角 is safe to play: two attackers, bishop and rook, against one defender, the bishop.',
                          2: '▲同角 recaptures, and now Sente has nothing left covering the square.',
                          3: '△同飛 completes the count. The bishops were traded, and the silver taken first is pure profit.',
                        },
                        comment: '後手は銀を一枚得して、角も持ち駒になりました。次は△５五角と打って、２八の飛車と９九の香を同時に狙えます。',
                        commentEn: 'Gote has won a silver and holds a bishop. Next, △5五角 can attack the rook on 2h and the lance on 9i at the same time.',
                      },
                    ],
                  },
                  {
                    kind: 'deviation',
                    moves: '7a7b P*3d 3c2b 2e2d 2c2d 2h2d',
                    notes: {
                      1: '▲３四歩。先手は交換で手に入れた歩を打って、３三の角を追います。',
                      2: '△２二角と引くと、２四に利くのは２三の歩だけになります。',
                      3: '▲２四歩。守りの角が下がった、その瞬間を狙ってきました。',
                      4: '△同歩と取りますが、２三に穴があきます。',
                      5: '▲同飛で飛車が前へ出てきました。３五の銀と２四の飛車が、そろって後手陣に迫ります。',
                    },
                    notesEn: {
                      1: '▲3四歩 uses the pawn Sente gained in the trade to chase the bishop from 3c.',
                      2: '△2二角 retreats from the pawn. Only the pawn on 2c still covers 2d.',
                      3: '▲2四歩 comes at the very moment the guarding bishop has stepped back.',
                      4: '△同歩 takes, but it leaves a hole on 2c.',
                      5: '▲同飛 brings the rook forward. The silver on 3e and the rook on 2d now press on Gote’s camp together.',
                    },
                    punishNote: '△７二銀と囲う手は一手遅れです。角の道が閉じたままなので、先手は▲３四歩と角を追ってから２筋を攻められます。',
                    punishNoteEn:
                      'One more castling move is one move too late. The bishop’s path is still closed, so Sente can chase the bishop with ▲3四歩 and then attack on the second file.',
                    comment: '玉の守りは大切ですが、銀が前線に着いたら反撃が先です。角の道を開ける手なら、先手は角の始末に追われました。',
                    commentEn:
                      'Castling matters, but once the silver reaches the front, the counterattack comes first. Opening the bishop’s path would have kept Sente busy with the bishops.',
                  },
                ],
              },
              {
                kind: 'alt',
                slip: true,
                moves: '2f1e 3c1e 1g1f 1e3c',
                asks: {
                  1: '銀が端まで出てきました。その銀を守る駒はありますか？こちらの駒の利きも、遠くまでたどってください。',
                  3: '得をした駒が、歩に追われました。大事な見張りの仕事に戻してください。',
                },
                asksEn: {
                  1: 'The silver has gone out to the edge. Does anything protect it? Follow the lines of your own pieces all the way.',
                  3: 'The piece that made the gain is chased by a pawn. Send it back to its important guard duty.',
                },
                notes: {
                  0: '▲１五銀と端へ出ました。ところが、３三の角から１五まで、斜めの線がまっすぐ通っています。',
                  1: '△同角で銀をただで取りました。１五を守る先手の駒はありません。',
                  2: '▲１六歩で、角を追ってきました。',
                  3: '△３三角と元の場所へ戻ります。２四の守りも元どおりです。',
                },
                notesEn: {
                  0: '▲1五銀 goes to the edge, but a clear diagonal runs from the bishop on 3c straight to 1e.',
                  1: '△同角 takes the silver for nothing. No Sente piece protects 1e.',
                  2: '▲1六歩 chases the bishop.',
                  3: '△3三角 returns home, and 2d is guarded again.',
                },
                comment: '後手は銀を一枚得しました。攻めの主役がいないので、２筋の攻めは続きません。次は△３二銀と上がって、角のまわりを固めます。',
                commentEn:
                  'Gote is a silver ahead, and without its main attacker Sente’s plan on the second file is over. Next, △3二銀 strengthens the area around the bishop.',
              },
            ],
          },
          {
            kind: 'alt',
            slip: [0, 2],
            moves: '2e2d 2c2d 2h2d 3c2d',
            asks: {
              1: '先手は準備をせずに攻めてきました。ぶつかったマスに利くあなたの駒を数え、安いほうで応じてください。',
              3: 'いちばん強い駒が飛び込んできました。先に守っておいた手が、ここで生きます。',
            },
            asksEn: {
              1: 'Sente attacks without preparation. Count your pieces that cover the contact square, and answer with the cheaper one.',
              3: 'Sente’s strongest piece has jumped in. This is where the square you guarded in advance pays off.',
            },
            notes: {
              0: '▲２四歩とすぐに攻めてきました。守りの角を見落としています。',
              1: '△同歩。２三の歩が動いても、３三の角が２四を守っています。先手の飛車が歩を取り返すと、その飛車を角で取れます。',
              2: '▲同飛と進みましたが、２四は３三の角が見張っている場所です。',
              3: '△同角で飛車を取りました。先に角を上げておいた手が、そのまま罠になっています。',
            },
            notesEn: {
              0: '▲2四歩 attacks at once and overlooks the bishop on guard.',
              1: '△同歩 takes with the pawn from 2c. If Sente’s rook takes back, Gote’s bishop on 3c can take the rook.',
              2: '▲同飛 comes forward, but the bishop on 3c is watching that very square.',
              3: '△同角 wins the rook. Bringing the bishop up first has turned into a trap.',
            },
            comment: '後手は歩一枚を渡して飛車を取りました。次は角を安全な３三へ戻し、取った飛車を先手陣に打つ場所を探します。',
            commentEn: 'Gote gave one pawn and won a rook. Next, bring the bishop back to safety on 3c and look for a square in Sente’s camp to drop the rook.',
          },
        ],
      },
    ],
  },
}
