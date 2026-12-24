export default {
  id: 'sankenbisha-vs-45hayashikake--sabaki',
  title: '三間飛車の反撃：４筋を攻められたら５筋も突く',
  titleEn: 'Third File Rook Hits Back: Attacked on the Fourth File, Push the Fifth',
  myStrategy: 'sankenbisha',
  opponentStrategy: 'ibisha',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '三間飛車への４五歩早仕掛けで５筋の歩を進め、大駒の交換と再投入を考える標準的な構想から独立して構成。新ペタショック定跡（MIT）の候補手を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation:
    '後手の角が５五にいて、３三の銀を支えながら、２八の飛車と９九の香を同時に狙っている。先手の桂が４五へ跳ねて３七が空いたので、飛車までの道が通った。飛車が逃げれば香を取って馬を作る。',
  goalLabel: '５五の角で飛車と香を同時に狙う',
  ideas: [
    {
      ja: '歩がぶつかったら、囲いより先に答えます。角のいるマスを味方が何枚で支えているかを数え、足りていれば歩を取って平気です。',
      en: 'When pawns touch, answer before you go on castling. Count how many of your pieces support the bishop’s square. If there are enough, you can take the pawn without fear.',
    },
    {
      ja: '取り返せる駒がいくつもあるときは、その駒が動くと何の見張りが消えるかを比べます。飛車の前を守り続けられる駒で取ります。',
      en: 'When several pieces can recapture, compare what each one stops guarding once it moves. Take back with the piece that still keeps their rook out.',
    },
    {
      ja: '相手の桂が跳ねたら、桂がいたマスを見ます。そこから大事な駒まで斜めの道が開いていれば、角を打つチャンスです。',
      en: 'When their knight jumps, look at the square it left. If a diagonal to a big piece has opened there, you have a chance to drop a bishop.',
    },
    {
      ja: '駒を狙われたら、すぐに逃げません。先に、守りながら相手の飛車や角も狙える手を探します。',
      en: 'When a piece of yours is attacked, do not run at once. First look for a move that protects it and also threatens their rook or bishop.',
    },
  ],
  goalSfen: 'lns2g1nl/1k2g1r2/pppp2spp/6p2/4bN1P1/2P1p1P2/PP1P4P/2K1GS1R1/LNSG4L b BP2p 1',
  rootComment:
    '囲いが終わる前に、先手が４筋の歩をぶつけてきます。これを「早仕掛け」と呼びます。守るだけだと攻められ続けるので、歩を取って角の道を開き、中央の歩も進めます。最後は角一枚で二つの駒を同時に狙う「両取り」を決めます。',
  rootCommentEn:
    'Sente pushes the fourth-file pawn into Gote’s before the castles are finished. This is called an early attack. Only defending invites more of it, so Gote takes the pawn, opens the bishop’s line and pushes in the center too. The reward is a fork: one bishop that attacks two pieces at once.',
  line: {
    moves: '2g2f 3c3d 7g7f 4c4d 2f2e 2b3c',
    notes: {
      1: '△３四歩。角の前を開けます。角はこのあと３三へ上がり、２筋を守ります。',
      3: '△４四歩。向かい合った角の道を歩で閉じ、囲う時間を作ります。先手は、あとでこの歩を攻めてきます。',
      4: '▲２五歩。次は▲２四歩とぶつけて、飛車を前へ出すつもりです。',
      5: '△３三角。角で２四を見張ります。飛車が出てきたら、角で取れます。',
    },
    notesEn: {
      1: '△3四歩 opens the way for the bishop. It will step up to 3c and guard the second file.',
      3: '△4四歩 closes the line between the bishops and buys time to castle. Sente will attack this pawn later.',
      4: '▲2五歩 prepares ▲2四歩, which would bring the rook forward.',
      5: '△3三角 watches 2d. If the rook comes out there, the bishop can take it.',
    },
    asks: {
      5: '先手は次に、飛車の前の歩をぶつけてきます。飛車が出てくるマスを、先に見張ってください。',
    },
    asksEn: {
      5: 'Next, Sente will push the pawn in front of the rook. Put a guard on the square the rook wants to reach.',
    },
    branches: [
      {
        kind: 'main',
        moves: '3i4h 8b3b 5i6h 3a4b 6h7h 5a6b 5g5f 5c5d 4i5h 6b7b 3g3f 6a5b 4g4f 7b8b 4f4e',
        notes: {
          1: '△３二飛。飛車を３筋へ移すので「三間飛車」と呼びます。角の真後ろに立ち、３三を支えます。',
          3: '△４二銀。３三を守る駒を増やします。角が交換されたら、この銀で取り返す予定です。',
          5: '△６二玉。飛車がいた側へ玉を動かします。攻められる２筋から遠くなります。',
          7: '△５四歩。先手が５五へ歩を進めても取れるようにします。この歩が、あとで反撃の先頭になります。',
          9: '△７二玉。玉をもう一つ奥へ進めます。中央で戦いが始まっても巻き込まれにくくなります。',
          10: '▲３六歩。桂が３七へ跳ねる道を作りました。攻めが近い合図です。',
          11: '△５二金。５三と４三を守る金です。中央が開いても、すぐには破られません。',
          13: '△８二玉。玉は戦いから遠い場所に着きました。まだ７一の銀が動いていないので、囲いは途中です。',
          14: '▲４五歩。囲いが完成する前の攻め、早仕掛けです。４四の歩が動けば、角の道が通ります。',
        },
        notesEn: {
          1: '△3二飛 moves the rook to the third file, so this is called Third File Rook. It stands right behind the bishop and supports 3c.',
          3: '△4二銀 adds a guard to 3c. If the bishops are traded, this silver is the piece that will recapture.',
          5: '△6二玉 takes the king toward the side the rook left, far from the second file.',
          7: '△5四歩 makes sure Gote can capture if a pawn comes to 5e. Later this pawn will lead the counterattack.',
          9: '△7二玉 takes one more step, so a fight in the center will not reach the king so easily.',
          10: '▲3六歩 clears 3g for the knight. It is a sign that the attack is near.',
          11: '△5二金 guards 5c and 4c, so the center does not collapse when it opens.',
          13: '△8二玉 brings the king far from the fight. The silver on 7a has not moved, so the castle is not finished.',
          14: '▲4五歩 is the early attack, before the castle is done. If the pawn on 4d moves, the bishops’ line opens.',
        },
        asks: {
          1: '角のいるマスは、これから戦いの中心になります。後ろから支え、反撃する筋も決めてください。',
        },
        asksEn: {
          1: 'Your bishop’s square will be the center of the fight. Support it from behind and choose the file for your counterattack.',
        },
        branches: [
          {
            kind: 'main',
            moves: '4d4e',
            notes: {
              0: '△同歩。取って応じます。３三は飛車・銀・桂の三枚で支えているので、角をぶつけられても困りません。',
            },
            notesEn: {
              0: '△同歩 takes the pawn. The rook, silver and knight all support 3c, so a bishop trade is nothing to fear.',
            },
            asks: {
              0: '囲いを仕上げる時間はありません。角のいるマスを何枚で支えているか数えて、ぶつかった歩に答えてください。',
            },
            asksEn: {
              0: 'There is no time to finish the castle. Count how many pieces support your bishop’s square, then answer the pawn.',
            },
            branches: [
              {
                kind: 'main',
                moves: '5f5e',
                notes: {
                  0: '▲５五歩。開いた角の道を閉じながら、５四の歩にぶつけてきました。',
                },
                notesEn: {
                  0: '▲5五歩 closes the open diagonal and runs into the pawn on 5d.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '5d5e',
                    notes: {
                      0: '△同歩。歩で取ります。角は３三に残って２四を見張り、この歩はもう一つ前へ進めます。',
                    },
                    notesEn: {
                      0: '△同歩 takes with the pawn. The bishop stays on 3c to watch 2d, and this pawn can go one step further.',
                    },
                    asks: {
                      0: '中央の歩は、二通りの駒で取れます。２筋の見張りを残せるのはどちらですか？',
                    },
                    asksEn: {
                      0: 'Two of your pieces can take the center pawn. Which one keeps the second file guarded?',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '2i3g 5e5f',
                        notes: {
                          0: '▲３七桂。前に出た４五の歩を取るつもりです。',
                          1: '△５六歩。４五の歩は守らず、先手の金と銀のすぐ前へ進めます。いつでも成れる歩が残り、角の道も開きました。',
                        },
                        notesEn: {
                          0: '▲3七桂 wants to jump and take the advanced pawn on 4e.',
                          1: '△5六歩 leaves the pawn on 4e alone and steps right in front of Sente’s gold and silver. It can promote at any time, and the bishop’s line is open too.',
                        },
                        asks: {
                          1: '前に出た歩が一枚狙われています。守るより速く、先手の玉の近くに迫る手を探してください。',
                        },
                        asksEn: {
                          1: 'One of your advanced pawns is a target. Find something faster than guarding it, close to Sente’s king.',
                        },
                        branches: [
                          {
                            kind: 'main',
                            moves: '8h3c+ 4b3c 3g4e',
                            notes: {
                              0: '▲３三角成。歩が成られる前に、先手から角を交換してきました。',
                              1: '△同銀。銀で取り返せば、２四の守りが残ります。手に入れた角は好きなマスに打てます。',
                              2: '▲４五桂。歩を取って銀に当てました。でも桂が跳ねたので、３七のマスが空いています。',
                            },
                            notesEn: {
                              0: '▲3三角成. Sente trades bishops before Gote’s pawn can promote.',
                              1: '△同銀 recaptures with the silver, which keeps 2d guarded. The bishop now in hand can be dropped anywhere.',
                              2: '▲4五桂 takes the pawn and attacks the silver. But the jump leaves 3g empty.',
                            },
                            asks: {
                              1: '角を取られました。２筋の守りが残る駒で取り返してください。',
                            },
                            asksEn: {
                              1: 'Your bishop was taken. Take back with the piece that keeps the second file guarded.',
                            },
                            branches: [
                              {
                                kind: 'main',
                                moves: 'B*5e',
                                notes: {
                                  0: '△５五角。３三の銀を支えながら、２八の飛車と９九の香を狙います。先手は一手で一つしか助けられません。',
                                },
                                notesEn: {
                                  0: '△5五角 supports the silver on 3c and attacks both the rook on 2h and the lance on 9i. Sente can save only one of them.',
                                },
                                asks: {
                                  0: '銀が狙われましたが、桂がいたマスを通る道が開いています。守りながら、二つの駒を同時に狙ってください。',
                                },
                                asksEn: {
                                  0: 'Your silver is attacked, but a line has opened through the square the knight left. Defend and attack two pieces with one move.',
                                },
                                branches: [
                                  {
                                    kind: 'main',
                                    moves: '4e3c+ 2a3c',
                                    notes: {
                                      0: '▲３三桂成。逃げる前に、取れる銀を取ってきました。',
                                      1: '△同桂。桂で取り返します。角は５五のままなので、二つの狙いも残っています。',
                                    },
                                    notesEn: {
                                      0: '▲3三桂成. Before running, Sente takes the silver.',
                                      1: '△同桂 takes back with the knight. The bishop is still on 5e, so both threats remain.',
                                    },
                                    branches: [
                                      {
                                        kind: 'main',
                                        moves: '2h2g 5e9i+',
                                        notes: {
                                          0: '▲２七飛。大事な飛車を逃がしました。香を守る時間はありません。',
                                          1: '△９九角成。残ったほうの香を取り、馬（成った角）を作ります。',
                                        },
                                        notesEn: {
                                          0: '▲2七飛 saves the rook and leaves no time for the lance.',
                                          1: '△9九角成 takes the lance that was left behind and makes a horse, a promoted bishop.',
                                        },
                                        asks: {
                                          1: '飛車は逃げました。もう一つの狙いを思い出してください。',
                                        },
                                        asksEn: {
                                          1: 'The rook got away. Remember your other target.',
                                        },
                                        comment:
                                          '銀を渡して桂と香を取り、馬もできました。次に▲２四歩と攻められたら△同歩と取り、飛車を４筋へ回して４八の銀を狙います。',
                                        commentEn:
                                          'Gote gave a silver for a knight and a lance, and has a horse. If Sente attacks with ▲2四歩 next, take the pawn and swing the rook to the fourth file, where it aims at the silver on 4h.',
                                      },
                                      {
                                        kind: 'alt',
                                        slip: true,
                                        moves: '2e2d 5e2h+ 2d2c+ 3b4b 2c3c 4b4e',
                                        notes: {
                                          0: '▲２四歩。飛車を助けず、攻め合いにきました。',
                                          1: '△２八角成。飛車を取り、馬（成った角）を作ります。',
                                          2: '▲２三歩成。と金（成った歩）が、飛車と桂の両方に当たっています。',
                                          3: '△４二飛。飛車を逃がしながら、開いた４筋の先にいる４八の銀をにらみます。',
                                          4: '▲３三と。桂を取り、もう一度飛車に当ててきました。',
                                          5: '△４五飛。と金の届かない中央へ出ます。ここなら縦にも横にも働けます。',
                                        },
                                        notesEn: {
                                          0: '▲2四歩 does not save the rook and races instead.',
                                          1: '△2八角成 takes the rook and makes a horse, a promoted bishop.',
                                          2: '▲2三歩成 makes a tokin, a promoted pawn. It attacks both the rook and the knight.',
                                          3: '△4二飛 saves the rook and points it down the open fourth file at the silver on 4h.',
                                          4: '▲3三と takes the knight and attacks the rook once more.',
                                          5: '△4五飛 comes out to the middle, beyond the tokin’s reach, where the rook works in every direction.',
                                        },
                                        asks: {
                                          1: '相手はどちらの駒も助けませんでした。大きいほうをもらってください。',
                                          3: '二つの駒を同時に狙われました。大きいほうを、前が先手陣まで開いている筋へ逃がしてください。',
                                        },
                                        asksEn: {
                                          1: 'They saved neither piece. Take the bigger one.',
                                          3: 'Now two of your pieces are attacked at once. Move the bigger one to a file that is open all the way to Sente’s camp.',
                                        },
                                        comment:
                                          '銀と桂を渡しましたが、飛車を丸ごと手に入れ、馬も先手陣に残りました。次は持ち駒の飛車を、先手の陣地へ打ち込みます。',
                                        commentEn:
                                          'Gote gave a silver and a knight but won a whole rook, and the horse is still in Sente’s camp. Next, drop the rook inside that camp.',
                                      },
                                    ],
                                  },
                                ],
                              },
                              {
                                kind: 'deviation',
                                moves: '3c4b 2e2d 2c2d 2h2d',
                                punishNote: '△４二銀と逃げると、２四を守る駒がいなくなります。▲２四歩から飛車が前へ出て、攻められるだけになります。',
                                punishNoteEn: 'After △4二銀 nothing guards 2d any more. ▲2四歩 brings the rook forward, and Gote can only defend.',
                                notes: {
                                  2: '△同歩。取らないと、２三で歩が成ってしまいます。',
                                },
                                notesEn: {
                                  2: '△同歩 has to take, or the pawn promotes on 2c.',
                                },
                                comment: '逃げるだけの手は、相手に攻めの時間を渡します。▲４五桂のあとにできた、斜めの道を思い出してください。',
                                commentEn: 'A move that only runs gives Sente time to attack. Remember the diagonal that ▲4五桂 left open.',
                              },
                              {
                                kind: 'deviation',
                                moves: '5f5g+ 4h5g',
                                punishNote: '△５七歩成は▲同銀で消されます。銀がどいた４八が飛車の逃げ場所になり、次の角打ちの効き目も弱まります。',
                                punishNoteEn:
                                  '△5七歩成 is taken by the silver. That frees 4h for the rook, so the bishop drop that follows loses much of its force.',
                                comment: '取られるだけなら、歩は成らずに残します。いつでも成れる歩は、いるだけで相手を困らせます。',
                                commentEn:
                                  'If a promoted pawn would only be captured, let the pawn wait. A pawn that can promote at any time is a worry for Sente just by standing there.',
                              },
                            ],
                          },
                          {
                            kind: 'alt',
                            slip: true,
                            moves: '3g4e 3c8h+',
                            notes: {
                              0: '▲４五桂。角を交換しないまま跳ね、３三の角に当ててきました。',
                              1: '△８八角成。狙われた角を、先手の角と交換します。歩を成るより先に、取られそうな大駒を使います。',
                            },
                            notesEn: {
                              0: '▲4五桂 jumps without trading bishops first and attacks the bishop on 3c.',
                              1: '△8八角成 trades the bishop under attack for Sente’s. A big piece that is about to be lost comes first; the pawn can promote later.',
                            },
                            asks: {
                              1: '桂があなたの大きな駒に当たっています。歩を成るのは後にして、その駒を得な形で使ってください。',
                            },
                            asksEn: {
                              1: 'The knight attacks one of your big pieces. Leave the pawn promotion for later and make good use of that piece first.',
                            },
                            branches: [
                              {
                                kind: 'main',
                                moves: '7i8h 2a3c',
                                notes: {
                                  0: '▲同銀。先手は銀で取り返しました。',
                                  1: '△３三桂。前へ出た桂に、桂をぶつけます。交換になっても、銀と飛車で取り返せます。',
                                },
                                notesEn: {
                                  0: '▲同銀 recaptures with the silver.',
                                  1: '△3三桂 challenges the advanced knight with a knight. If they are traded, the silver and rook can recapture.',
                                },
                                asks: {
                                  1: '桂は後ろへ戻れません。前へ出すぎた桂に、駒をぶつけてください。',
                                },
                                asksEn: {
                                  1: 'A knight cannot move backward. Challenge the one that has jumped too far.',
                                },
                                comment:
                                  '桂どうしの交換になれば、銀が３三に戻って２筋の守りも固まります。次は、△４五桂と桂を取る手と、飛車に当てる△５五角が狙いです。',
                                commentEn:
                                  'If the knights are traded, the silver lands on 3c and the second file is solid again. The next ideas are △4五桂, taking the knight, and △5五角, which hits the rook.',
                              },
                              {
                                kind: 'alt',
                                slip: true,
                                moves: '7h8h B*5e 6g6f 5e2h+',
                                notes: {
                                  0: '▲同玉。玉で取り返しました。８八の玉と２八の飛車が、一枚の角で同時に狙える形です。',
                                  1: '△５五角。玉に王手をかけながら、飛車も狙います。「王手飛車」と呼ぶ両取りです。',
                                  2: '▲６六歩。王手は必ず受けなければならないので、飛車は動かせません。',
                                  3: '△２八角成。飛車を取り、馬（成った角）もできました。',
                                },
                                notesEn: {
                                  0: '▲同玉 recaptures with the king. Now one bishop can hit the king on 8h and the rook on 2h together.',
                                  1: '△5五角 checks the king and attacks the rook. It is a fork of king and rook.',
                                  2: '▲6六歩. A check must be answered, so there is no time to move the rook.',
                                  3: '△2八角成 takes the rook and makes a horse.',
                                },
                                asks: {
                                  1: '玉が前へ出て取り返しました。王手をかけながら、もう一つ大きな駒も狙えるマスを探してください。',
                                  3: '相手は王手を受けました。残った獲物を取ってください。',
                                },
                                asksEn: {
                                  1: 'The king came forward to recapture. Find a square that gives check and hits another big piece.',
                                  3: 'They answered the check. Take the prize that is left.',
                                },
                                comment: '飛車をまるごと得しました。次は持ち駒の飛車を、玉の近くへ打って攻めます。',
                                commentEn: 'Gote has won a whole rook. Next, drop it near the king and attack.',
                              },
                            ],
                          },
                        ],
                      },
                      {
                        kind: 'alt',
                        slip: true,
                        moves: '8h5e 3c5e 2h2f 5e9i+',
                        notes: {
                          0: '▲同角。ただの歩に見えて取りました。でも４四が空いているので、後手の角も５五に届きます。',
                          1: '△同角。歩一枚と引き換えに角を取りました。５五の角は、２八の飛車と９九の香も同時に狙っています。',
                          2: '▲２六飛。飛車を逃がしましたが、香は助けられません。',
                          3: '△９九角成。残ったほうの香を取り、馬（成った角）を作ります。',
                        },
                        notesEn: {
                          0: '▲同角 grabs a pawn that looks free. But 4d is empty, so Gote’s bishop reaches 5e as well.',
                          1: '△同角 wins a bishop for a pawn. From 5e this bishop also attacks the rook on 2h and the lance on 9i together.',
                          2: '▲2六飛 saves the rook, but not the lance.',
                          3: '△9九角成 takes the piece that was left and makes a horse, a promoted bishop.',
                        },
                        asks: {
                          1: '先手の大きな駒が前へ出てきました。そのマスに、あなたのどの駒が届くかを見てください。',
                          3: '飛車は逃げました。あなたの駒は、もう一つ別の駒も狙っています。',
                        },
                        asksEn: {
                          1: 'A big piece has come forward. See which of your pieces reaches that square.',
                          3: 'The rook ran away. Your piece is still aiming at something else.',
                        },
                        comment: '角と香を得して、馬もできました。次は馬が閉じ込められないように、早めに広い場所へ動かします。',
                        commentEn: 'Gote is a bishop and a lance ahead and has a horse. Next, move the horse to open space before it gets trapped.',
                      },
                    ],
                  },
                  {
                    kind: 'deviation',
                    moves: '3c5e 8h5e 5d5e 2e2d 2c2d 2h2d',
                    punishNote: '△５五角と取ると、角が交換されて２四の見張りがいなくなります。▲２四歩から飛車が前へ出て、次は龍（成った飛車）を作られます。',
                    punishNoteEn:
                      'Taking with the bishop trades it off, and nothing watches 2d any more. ▲2四歩 brings the rook forward, and a dragon, a promoted rook, comes next.',
                    notes: {
                      2: '△同歩。取り返しても、３三はもう空いています。',
                      4: '△同歩。取らないと、２三で歩が成ってしまいます。',
                    },
                    notesEn: {
                      2: '△同歩 recaptures, but 3c is empty now.',
                      4: '△同歩 has to take, or the pawn promotes on 2c.',
                    },
                    comment: '取る前に、その駒が今どのマスを守っているかを思い出します。守りの角は、動かさずにすむなら残します。',
                    commentEn: 'Before a piece captures, remember which square it is guarding now. If the bishop is a guard, let another piece do the taking.',
                  },
                ],
              },
              {
                kind: 'alt',
                moves: '8h3c+',
                notes: {
                  0: '▲３三角成。中央を突かず、すぐに角を交換してきました。',
                },
                notesEn: {
                  0: '▲3三角成 trades bishops at once, without the push in the center.',
                },
                branches: [
                  {
                    kind: 'main',
                    slip: [5],
                    moves: '4b3c 2e2d 2c2d 2i3g 3b4b 3g4e 4b4e',
                    notes: {
                      0: '△同銀。銀で取り返します。３三の銀が、角の代わりに２四を守ります。',
                      2: '△同歩。飛車が２四へ出てきたら、３三の銀で取れます。',
                      3: '▲３七桂。今度は４五の歩を取りにきました。',
                      4: '△４二飛。飛車を４五の歩の真後ろへ動かします。桂が歩を取ったら、飛車で取り返せます。',
                      6: '△同飛。飛車で桂を取ります。歩一枚と桂の交換なので、後手の得です。',
                    },
                    notesEn: {
                      0: '△同銀 recaptures with the silver. On 3c it guards 2d in place of the bishop.',
                      2: '△同歩. If the rook comes to 2d, the silver on 3c takes it.',
                      3: '▲3七桂 turns to the pawn on 4e.',
                      4: '△4二飛 puts the rook right behind the pawn on 4e. If the knight takes the pawn, the rook takes the knight.',
                      6: '△同飛 takes the knight. A knight for a pawn is a good trade.',
                    },
                    asks: {
                      0: '取り返せる駒は三つあります。動いたあとも２筋を守れるのはどれですか？',
                      4: '桂が、前に出た歩を取ろうとしています。その歩を真後ろから支えてください。',
                      6: '相手の桂が、支えのあるマスへ飛びこんできました。',
                    },
                    asksEn: {
                      0: 'Three pieces can recapture. Which one still guards the second file afterwards?',
                      4: 'The knight is about to take your advanced pawn. Support that pawn from directly behind.',
                      6: 'Their knight has jumped onto a square you support.',
                    },
                    comment: '桂を得しました。先手は角を持っているので、次は飛車を一度引いて、角で狙われない場所に置きます。',
                    commentEn: 'Gote has won a knight. Sente holds a bishop, so next bring the rook back to a square where a bishop drop cannot hit it.',
                  },
                  {
                    kind: 'deviation',
                    moves: '2a3c 2e2d 2c2d 2h2d',
                    punishNote: '△同桂では、２四を守る駒がいません。▲２四歩△同歩▲同飛と飛車が出てきて、次は龍（成った飛車）を作られます。',
                    punishNoteEn:
                      'With the knight on 3c, nothing guards 2d. After ▲2四歩 △同歩 ▲同飛 the rook is out, and a dragon, a promoted rook, comes next.',
                    notes: {
                      2: '△同歩。放っておくと、２三で歩が成ってしまいます。',
                    },
                    notesEn: {
                      2: '△同歩. Left alone, the pawn would promote on 2c.',
                    },
                    comment: '取り返すときは、「この駒は取ったあと、どこを守るか」まで見ます。ここでは銀が正解でした。',
                    commentEn: 'When recapturing, also look at what the piece will guard afterwards. Here the silver was the right one.',
                  },
                ],
              },
            ],
          },
          {
            kind: 'deviation',
            moves: '7a7b 4e4d 3c4d 8h4d',
            punishNote: '△７二銀と囲いを急ぐと、▲４四歩と取られて角に当たります。△同角と取り返しても、▲同角と角を取られます。',
            punishNoteEn:
              'Finishing the castle with △7二銀 is one move too late. ▲4四歩 takes the pawn and attacks the bishop, and after △同角 ▲同角 the bishop is lost.',
            notes: {
              1: '▲４四歩。歩を取りながら、３三の角に当てました。',
              2: '△同角。歩は取り返せますが、角が守りのないマスへ出ました。',
            },
            notesEn: {
              1: '▲4四歩 takes the pawn and attacks the bishop on 3c.',
              2: '△同角 takes back, but the bishop lands on a square nobody protects.',
            },
            comment: '歩がぶつかったら、囲いはいったん止めます。次の一手で自分の大きな駒に何が当たるかを、先に見てください。',
            commentEn: 'When pawns touch, stop castling for a moment. First see what the next capture would attack.',
          },
        ],
      },
      {
        kind: 'alt',
        slip: [0, 2],
        moves: '2e2d 2c2d 2h2d 3c2d',
        notes: {
          0: '▲２四歩。準備をせずに、いきなり２筋を攻めてきました。',
          1: '△同歩。歩で取れば、角は３三に残って２四を見張り続けます。',
          2: '▲同飛。飛車が、角の見張っているマスへ出てきました。',
          3: '△同角。飛車をただで取りました。',
        },
        notesEn: {
          0: '▲2四歩 attacks the second file right away, with no preparation.',
          1: '△同歩 takes with the pawn, so the bishop stays on 3c and keeps watching 2d.',
          2: '▲同飛. The rook steps onto the square the bishop is watching.',
          3: '△同角 takes the rook for free.',
        },
        asks: {
          1: 'いきなり歩がぶつかりました。飛車が来るマスの見張りを残したまま取ってください。',
          3: '飛車が前へ出てきました。そのマスには、あなたの駒が利いていませんか？',
        },
        asksEn: {
          1: 'A pawn runs into yours at once. Take it, but keep a guard on the square the rook wants.',
          3: 'The rook has come forward. Does one of your pieces reach that square?',
        },
        comment: '飛車をまるごと得しました。▲４四角と１一の香を狙われたら、角を３三へ戻して道をふさぎます。次は持ち駒の飛車で攻めます。',
        commentEn:
          'Gote has won a whole rook. If ▲4四角 aims at the lance on 1a, bring the bishop back to 3c to close the line. Then attack with the rook in hand.',
      },
    ],
  },
}
