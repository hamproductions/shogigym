export default {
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
                          comment: '銀を渡して桂と香を取り、馬もできました。次に▲２四歩と攻められたら△同歩と取り、飛車を４筋へ回して４八の銀を狙います。',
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
                          comment: '銀と桂を渡しましたが、飛車を丸ごと手に入れ、馬も先手陣に残りました。次は持ち駒の飛車を、先手の陣地へ打ち込みます。',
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
                  punishNote: '△４二銀なら桂から逃げられますが、２四に利くのは歩だけです。▲２四歩から歩を交換されると、２四に出た飛車を銀で取れません。',
                  punishNoteEn:
                    '△4二銀 saves the silver from the knight, but only a pawn covers 2d now. After ▲2四歩 and a pawn trade, the silver can no longer take the rook on 2d.',
                  notes: {
                    2: '△同歩。先手の歩を取ると、次は飛車が２四に出てきます。',
                  },
                  notesEn: {
                    2: '△同歩 takes Sente’s pawn. The rook can now come out to 2d.',
                  },
                  comment: '逃げるだけの手は、相手に攻めの時間を渡します。▲４五桂のあとにできた、斜めの道を思い出してください。',
                  commentEn: 'A move that only runs gives Sente time to attack. Remember the diagonal that ▲4五桂 left open.',
                },
                {
                  kind: 'deviation',
                  moves: '5f5g+ 4h5g',
                  punishNote: '△５七歩成は▲同銀で消されます。銀がどいた４八が飛車の逃げ場所になり、次の角打ちの効き目も弱まります。',
                  punishNoteEn: '△5七歩成 is taken by the silver. That frees 4h for the rook, so the bishop drop that follows loses much of its force.',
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
                  comment: '桂どうしの交換になれば、銀が３三に戻って２筋の守りも固まります。次は、△４五桂と桂を取る手と、飛車に当てる△５五角が狙いです。',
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
      punishNote: '△５五角で角を交換すると、２四に利くのは２三の歩だけです。その歩を交換されると、先手の飛車が２四に出て、２三で成る狙いが生まれます。',
      punishNoteEn:
        'Taking with △5五角 trades off the bishop. Only the pawn on 2c still covers 2d. After the pawns trade, Sente’s rook can come out to 2d and threaten to promote on 2c.',
      notes: {
        2: '△同歩。取り返しても、３三はもう空いています。',
        4: '△同歩。２三の歩が２四に進みました。３三の角はもういません。',
      },
      notesEn: {
        2: '△同歩 recaptures, but 3c is empty now.',
        4: '△同歩 takes with the pawn from 2c. There is no longer a bishop on 3c to protect it.',
      },
      comment: '取る前に、その駒が今どのマスを守っているかを思い出します。守りの角は、動かさずにすむなら残します。',
      commentEn: 'Before a piece captures, remember which square it is guarding now. If the bishop is a guard, let another piece do the taking.',
    },
  ],
}
