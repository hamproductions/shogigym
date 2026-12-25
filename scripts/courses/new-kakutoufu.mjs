export default {
  id: 'kakutoufu--basic',
  title: '角頭歩：贈り物に見える歩で、角をつかまえる',
  titleEn: 'Bishop-Head Pawn: Offer a Gap, Catch a Bishop',
  myStrategy: 'kakutoufu',
  opponentStrategy: 'ibisha',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '三手目▲８六歩から角を交換して▲７七桂と跳ねる、昔から知られた奇襲の出だしと、△８七角に▲６五角と打ち返す筋（事実）を二つの資料で確認。三手目までは新ペタショック定跡（やねうら王、MIT、https://github.com/yaneurao/YaneuraOu）と照合し、定跡データでは▲８六歩は候補の上位に入らない。その先の手順と後手の応手はエンジンで検証して組み立てた。説明はすべて書き下ろし。',
  goalFormation: '先手が歩を一枚得して、玉は２八、銀は３八の片美濃。飛車は６八にいる。後手の金は４三へ釣り出されている。',
  goalLabel: '歩を一枚得して囲う',
  ideas: [
    {
      ja: '相手の駒が自陣に飛び込んできたら、追う前に逃げ道を数えます。逃げ道をふさいでから追えば、つかまえられます。',
      en: 'When a piece jumps into your camp, count its ways out before you chase it. Close them first, and you will catch it.',
    },
    {
      ja: '取られると決まった駒は、最後に何か取ってから渡します。同じ交換でも、歩一枚の得が残ります。',
      en: 'When a piece is lost anyway, let it take something first. The trade is the same, but you keep the extra pawn.',
    },
    {
      ja: '罠は、相手が落ち着いていれば決まりません。空振りしたらすぐに玉を囲い、ふつうの将棋に戻します。',
      en: 'A trap fails against a calm opponent. When it catches nothing, castle at once and return to a normal game.',
    },
  ],
  goalSfen: 'ln1g3nl/1r4k2/p1pspgspp/1p1p2p2/9/1PP6/PSNPPPPPP/3R2SK1/L2G1G1NL w BPb 1',
  rootComment:
    '角頭歩戦法（かくとうふせんぽう）は、三手目に角のすぐ前の歩を突く奇襲です。隙に見えますが、角と桂が待っています。本線では、打ち込まれた角をつかまえて歩を一枚得します。相手が落ち着いて指せば先手が少し悪くなるので、そのときにふつうの形へ戻る指し方も練習します。',
  rootCommentEn:
    'The Bishop-Head Pawn is a surprise opening: Sente pushes the pawn right in front of the bishop on move three. It looks like a gap, but bishop and knight are waiting. In the main line Sente catches a bishop and wins a pawn. Against calm play Sente is slightly worse, so you also practice how to return to a normal game.',
  line: {
    moves: '7g7f 3c3d 8g8f',
    notes: {
      0: '▲７六歩で角の道を開けます。',
      1: '△３四歩と、後手も角の道を開けました。角と角が向かい合っています。',
      2: '▲８六歩と、角の頭（角のすぐ前）の歩を突きます。隙に見せて、相手を誘う手です。ふつうに▲２六歩と指すより少し損をします。',
    },
    notesEn: {
      0: '▲7六歩 opens the bishop’s line.',
      1: '△3四歩 opens Gote’s line too. The bishops face each other.',
      2: '▲8六歩 pushes the pawn right in front of the bishop. It looks like a gap and invites Gote in. It is slightly worse than the normal ▲2六歩.',
    },
    asks: {
      2: 'この戦法の合図になる一手です。角が自分では守れない、真ん前の弱い所をわざと開けてください。',
    },
    asksEn: {
      2: 'This move gives the opening its name. On purpose, open the weak spot straight ahead of your bishop.',
    },
    branches: [
      {
        kind: 'main',
        moves: '8c8d 8h2b+',
        notes: {
          0: '△８四歩と、突かれた所を飛車で狙ってきました。',
          1: '▲２二角成と、先に角を交換します。弱い頭を持つ角が、盤の上からいなくなります。',
        },
        notesEn: {
          0: '△8四歩 points the rook at the spot that was opened.',
          1: '▲2二角成 trades the bishops first. With no bishop on the board, its weak head is gone too.',
        },
        asks: {
          1: '相手の飛車が、角の頭を狙っています。狙われる角を、先に交換してください。',
        },
        asksEn: {
          1: 'Their rook aims at your bishop’s head. Trade that bishop before it becomes a target.',
        },
        branches: [
          {
            kind: 'main',
            moves: '3a2b 8i7g',
            notes: {
              0: '△同銀と取り返しました。',
              1: '▲７七桂と跳ねます。８五と６五を見張る、罠の中心の駒です。',
            },
            notesEn: {
              0: '△同銀 takes back.',
              1: '▲7七桂 is the heart of the trap. The knight watches 8e and 6e.',
            },
            asks: {
              1: '次に相手の歩が来たいマスがあります。そこを見張れるように、左の桂を使ってください。',
            },
            asksEn: {
              1: 'Their pawn wants to step forward on the rook’s file. Use your left knight to watch that square.',
            },
            branches: [
              {
                kind: 'main',
                moves: 'B*8g',
                slip: true,
                notes: {
                  0: '△８七角と、歩が進んで空いた所へ打ち込んできました。７六の歩を取って馬になる狙いですが、罠にかかった間違いです。',
                },
                notesEn: {
                  0: '△8七角 is dropped into the hole the pawn left behind. It wants to take on 7f and become a horse, but it walks into the trap.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: 'B*6e',
                    notes: {
                      0: '▲６五角と打ち返します。７六を守って角の逃げ道をふさぎ、４三の歩を取って成る手も見せています。',
                    },
                    notesEn: {
                      0: '▲6五角 answers with a bishop. It guards 7f, the way out for Gote’s bishop, and threatens to take on 4c and promote.',
                    },
                    asks: {
                      0: '打ち込まれた角の、ただ一つの逃げ道を探してください。そこを見張りながら、反対の先で相手の歩も狙える、取られないマスに打ちます。',
                    },
                    asksEn: {
                      0: 'Find the one way out for the bishop they dropped. From a safe square, drop a piece that watches it and also aims at a pawn at the far end.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '4a5b 7i7h',
                        notes: {
                          0: '△５二金左と、４三の歩を金で守りました。',
                          1: '▲７八銀と上がり、閉じ込めた角に当てます。',
                        },
                        notesEn: {
                          0: '△5二金左 guards the pawn on 4c with a gold.',
                          1: '▲7八銀 steps up and attacks the trapped bishop.',
                        },
                        asks: {
                          1: '逃げ道はふさぎました。次は左の銀で、角を取りに行ってください。',
                        },
                        asksEn: {
                          1: 'The way out is closed. Now go after the bishop with your left silver.',
                        },
                        branches: [
                          {
                            kind: 'main',
                            moves: '6c6d',
                            notes: {
                              0: '△６四歩と、後手も先手の角を取りに来ました。角がおたがいに取られそうです。',
                            },
                            notesEn: {
                              0: '△6四歩 attacks Sente’s bishop in return. Both bishops are about to fall.',
                            },
                            branches: [
                              {
                                kind: 'main',
                                moves: '6e4c+',
                                notes: {
                                  0: '▲４三角成と、取られる前に歩を取ります。どうせ交換なら、歩を一枚もらってから渡します。',
                                },
                                notesEn: {
                                  0: '▲4三角成 takes a pawn before the bishop falls. It is a trade anyway, so Sente collects something first.',
                                },
                                asks: {
                                  0: 'あなたの角にも歩が当たりました。どうせ交換になるなら、最後に何かもらえませんか。',
                                },
                                asksEn: {
                                  0: 'A pawn attacks your bishop too. If it will be traded anyway, what can it take first?',
                                },
                                branches: [
                                  {
                                    kind: 'main',
                                    moves: '5b4c 7h8g 5a4b 2h6h 7a7b 5i4h 2b3c 4h3h 7b6c 3h2h 4b3b 3i3h',
                                    notes: {
                                      0: '△同金と取り返されました。後手の金が、玉から離れて前へ出ています。',
                                      1: '▲８七銀と、閉じ込めておいた角を取ります。角どうしの交換で、歩が一枚多く手に入りました。',
                                      2: '△４二玉と、後手は守りを立て直します。',
                                      3: '▲６八飛と、飛車を左から四つ目の筋へ振ります。四間飛車（しけんびしゃ）です。空いた右側に玉を囲います。',
                                      4: '△７二銀と、銀を中央へ使います。',
                                      5: '▲４八玉と、玉を右へ動かし始めます。',
                                      6: '△３三銀と上がりました。',
                                      7: '▲３八玉ともう一歩。両方が角を持っているので、玉は早く安全な所へ入れます。',
                                      8: '△６三銀と、歩の後ろを支えます。',
                                      9: '▲２八玉と、飛車が始めにいたマスに入ります。',
                                      10: '△３二玉と、後手も玉を寄せました。',
                                      11: '▲３八銀と、玉の横に壁を作ります。金が一枚の美濃囲い、片美濃の完成です。',
                                    },
                                    notesEn: {
                                      0: '△同金 takes back. Gote’s gold has been pulled forward, away from the king.',
                                      1: '▲8七銀 takes the trapped bishop. It is a bishop for a bishop, and Sente is a pawn ahead.',
                                      2: '△4二玉 starts to repair Gote’s defense.',
                                      3: '▲6八飛 swings the rook to the fourth file from the left. This is Fourth File Rook, and the king will move to the right side.',
                                      4: '△7二銀 heads for the center.',
                                      5: '▲4八玉 starts the king’s walk to the right.',
                                      6: '△3三銀 comes up.',
                                      7: '▲3八玉 goes one step further. Both sides hold a bishop, so the king should find shelter soon.',
                                      8: '△6三銀 supports the pawn in front.',
                                      9: '▲2八玉 enters the square where the rook began.',
                                      10: '△3二玉 brings Gote’s king to safety too.',
                                      11: '▲3八銀 puts a wall beside the king. This is Half Mino, a Mino castle with one gold.',
                                    },
                                    asks: {
                                      1: '約束の駒を受け取る番です。閉じ込めておいた角を取ってください。',
                                      3: '歩を得したら、急いで攻めません。玉の家を右に作るため、飛車を左から四つ目の筋へ振ってください。',
                                      11: '玉が目的のマスに着きました。最後に、玉の横をふさいでください。',
                                    },
                                    asksEn: {
                                      1: 'Time to collect. Take the bishop you locked in.',
                                      3: 'You are a pawn ahead, so there is no hurry. Swing the rook to the fourth file from the left and make room for the king on the right.',
                                      11: 'The king has arrived. Close the side next to it.',
                                    },
                                    comment:
                                      '先手は歩を一枚得して、玉も囲えました。大勝ちではなく、小さくても確かな得です。次は▲６六歩から、飛車の前を伸ばします。',
                                    commentEn:
                                      'Sente is a pawn ahead and the king is castled. It is a small, solid gain and not a won game. Next, ▲6六歩 starts to push the pawn in front of the rook.',
                                  },
                                ],
                              },
                              {
                                kind: 'deviation',
                                moves: '6e5f 8g7f+',
                                notes: {
                                  0: '▲５六角と、角を逃がしました。',
                                  1: '△７六角成と、見張りがいなくなった逃げ道から出られました。歩を取られ、馬（成った角）まで作られています。',
                                },
                                notesEn: {
                                  0: '▲5六角 saves the bishop.',
                                  1: '△7六角成 gets out where nobody watches any more. It takes a pawn and becomes a horse, a promoted bishop.',
                                },
                                punishNote: '角を助けたつもりで、相手の角も助けています。角が当たり合ったら、逃げる前に「先に何が取れるか」を見ます。',
                                punishNoteEn:
                                  'You saved your bishop and freed theirs as well. When both bishops are under attack, ask what yours can take before it runs.',
                              },
                            ],
                          },
                          {
                            kind: 'alt',
                            moves: '2b3c 7h8g 6c6d 6e5f 5a4b 2h6h',
                            slip: true,
                            notes: {
                              0: '△３三銀と、自分の陣地を整えました。閉じ込められた角が取られることを忘れた、大きな間違いです。',
                              1: '▲８七銀と、角をただで取ります。先手の角はまだ取られていません。',
                              2: '△６四歩と、遅れて角を追ってきました。',
                              3: '▲５六角と、今度はゆっくり逃げます。見張る相手の角は、もういません。',
                              4: '△４二玉と、後手は玉を動かします。',
                              5: '▲６八飛と、ふつうの四間飛車に組みます。',
                            },
                            notesEn: {
                              0: '△3三銀 tidies up Gote’s camp. That is a big mistake: Gote forgot the trapped bishop.',
                              1: '▲8七銀 takes the bishop for nothing. Sente’s own bishop is still safe.',
                              2: '△6四歩 chases the bishop, one move late.',
                              3: '▲5六角 can retreat now. There is no enemy bishop left to watch.',
                              4: '△4二玉 moves the king.',
                              5: '▲6八飛 sets up a normal Fourth File Rook.',
                            },
                            asks: {
                              1: '相手は、自分の陣地の駒を動かしました。その間に取れる、いちばん大きな駒は何ですか。',
                              3: '取るものは取りました。今度は、歩に追われた角を安全な所へ引いてください。',
                            },
                            asksEn: {
                              1: 'They moved a piece in their own camp. What is the biggest piece you can take meanwhile?',
                              3: 'You have what you came for. Now take the bishop away from the pawn, to a safe square.',
                            },
                            comment: '先手は角を一枚得しました。これは大きな差です。次は玉を右へ運び、囲ってから攻めます。',
                            commentEn: 'Sente is a whole bishop ahead, a big lead. Next, take the king to the right and castle before you attack.',
                          },
                        ],
                      },
                      {
                        kind: 'alt',
                        moves: '6c6d 6e4c+ 4a3b 7i7h 3b4c 7h8g',
                        notes: {
                          0: '△６四歩と、守らずに先手の角を追ってきました。',
                          1: '▲４三角成と、守りのない歩を取って成ります。馬は、斜めの先にいる金と桂に当たっています。',
                          2: '△３二金と、金で馬に当ててきました。',
                          3: '▲７八銀と、馬を取られる代わりに、閉じ込めた角に当てます。',
                          4: '△４三金と、馬を取られました。',
                          5: '▲８七銀と、角を取り返します。やはり歩一枚の得です。',
                        },
                        notesEn: {
                          0: '△6四歩 chases the bishop and leaves 4c without a guard.',
                          1: '▲4三角成 takes the unguarded pawn and promotes. The horse now attacks a gold and a knight along its diagonals.',
                          2: '△3二金 attacks the horse with a gold.',
                          3: '▲7八銀 lets the horse go and attacks the trapped bishop instead.',
                          4: '△4三金 takes the horse.',
                          5: '▲8七銀 takes the bishop back. Again Sente is a pawn ahead.',
                        },
                        asks: {
                          1: '角が追われました。逃げながら得ができる方向を探してください。',
                          3: '馬は取られそうですが、相手の角も逃げられません。そちらを取りに行ってください。',
                        },
                        asksEn: {
                          1: 'Your bishop is chased. Look for a way to move it that also wins something.',
                          3: 'Your horse will fall, but their bishop is still locked in. Go and get it.',
                        },
                        comment: '順番は違っても、角の交換で歩を一枚得しました。後手の金も前へ釣り出されています。次は飛車を６八へ振り、玉を右に囲います。',
                        commentEn:
                          'The order was different, but the result is the same: bishop for bishop and an extra pawn. Next, swing the rook to 6h and castle on the right.',
                      },
                    ],
                  },
                  {
                    kind: 'deviation',
                    moves: '7i7h 8g7f+',
                    notes: {
                      0: '▲７八銀と、いきなり銀で追いました。',
                      1: '△７六角成と、歩を取って外へ出られました。罠から逃げられたうえに、馬ができています。',
                    },
                    notesEn: {
                      0: '▲7八銀 chases the bishop at once.',
                      1: '△7六角成 takes a pawn and gets out. The catch is gone, and Gote has a horse.',
                    },
                    punishNote: '相手の駒をつかまえるときは、追う前に逃げ道をふさぎます。▲６五角と打てば、７六へ出る道がなくなります。',
                    punishNoteEn: 'To catch a piece, close its way out before you chase it. With ▲6五角 the bishop could no longer leave through 7f.',
                  },
                ],
              },
              {
                kind: 'alt',
                moves: '8d8e',
                slip: true,
                notes: {
                  0: '△８五歩と、８筋を攻めてきました。桂が見張っているマスへ飛び込む、間違いです。',
                },
                notesEn: {
                  0: '△8五歩 attacks on the eighth file. It is a mistake, because the knight is watching that square.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '8f8e 8b8e 7g8e B*7g 2h6h 4a3b 5i4h',
                    slip: [1],
                    notes: {
                      0: '▲同歩と取ります。後ろで７七の桂が支えています。',
                      1: '△同飛と取ってきました。飛車が桂に取られる、大きな間違いです。△４五角と打つほうが粘れました。',
                      2: '▲同桂と、飛車をただで取ります。',
                      3: '△７七角と王手をかけてきました。隅の香を取って成る手も見ています。',
                      4: '▲６八飛と、飛車で王手を止めます。取られても金で取り返せます。四間飛車の場所でもあります。',
                      5: '△３二金と、後手は守りを固めます。',
                      6: '▲４八玉と、角の筋から玉をよけます。',
                    },
                    notesEn: {
                      0: '▲同歩 takes. The knight on 7g supports the pawn from behind.',
                      1: '△同飛 takes, a big mistake: the knight can take the rook. Dropping a bishop with △4五角 would have held out longer.',
                      2: '▲同桂 takes the rook for free.',
                      3: '△7七角 gives check. The bishop also wants to take the corner lance and promote.',
                      4: '▲6八飛 blocks the check with the rook. A gold can take back there, and it is also the Fourth File Rook square.',
                      5: '△3二金 strengthens the defense.',
                      6: '▲4八玉 steps off the bishop’s line.',
                    },
                    asks: {
                      0: '歩がぶつかりました。あなたの桂が見張っているマスで、取り合ってください。',
                      2: '相手の大駒が、桂の跳べるマスへ来ました。',
                      4: '王手です。玉を動かさず、飛車を働かせながら止めてください。',
                      6: '飛車を得したら、次は玉の安全です。角の通り道から、右斜め前へ出てください。',
                    },
                    asksEn: {
                      0: 'The pawns meet. Take on the square your knight is watching.',
                      2: 'Their big piece has come to a square your knight can reach.',
                      4: 'You are in check. Block it without moving the king, and put your rook to work.',
                      6: 'You are a rook ahead, so now think of the king. Step diagonally to the right, off the bishop’s line.',
                    },
                    comment: '先手は飛車を一枚得しました。相手が急いだときにだけ起こる、うまい話です。次は玉を右へ囲い、それから飛車を敵陣に打ちます。',
                    commentEn:
                      'Sente is a whole rook ahead. It only happens when Gote rushes. Next, castle on the right and then drop the rook in Gote’s camp.',
                  },
                  {
                    kind: 'deviation',
                    moves: '2h8h 8e8f',
                    notes: {
                      0: '▲８八飛と、飛車で守りに行きました。',
                      1: '△８六歩と、歩をただで取られ、陣地の目の前まで進まれました。',
                    },
                    notesEn: {
                      0: '▲8八飛 sends the rook to defend.',
                      1: '△8六歩 takes a pawn for nothing and stands right in front of Sente’s camp.',
                    },
                    punishNote: '８五には、もう桂が利いています。守りを足さず、ぶつかった歩を取れば罠が働きます。',
                    punishNoteEn: 'Your knight already covers 8e. Do not add a guard. Take the pawn, and the trap does its work.',
                  },
                ],
              },
              {
                kind: 'alt',
                moves: '5a4b 6i7h 6a5b',
                notes: {
                  0: '△４二玉と、罠に触らず玉を動かしました。いちばんよい応じ方で、形勢は後手が少しよくなります。',
                  1: '▲７八金と、桂の後ろを支えます。攻めがないときは、弱い所を先に固めます。',
                  2: '△５二金右と、後手も落ち着いて固めます。',
                },
                notesEn: {
                  0: '△4二玉 leaves the trap alone and moves the king. This is the best answer, and Gote is slightly better.',
                  1: '▲7八金 supports the knight. With nothing to attack, Sente mends the weak spots first.',
                  2: '△5二金右 builds up calmly too.',
                },
                asks: {
                  1: '相手は罠にかかりません。桂のすぐ後ろを、左の金で支えてください。',
                },
                asksEn: {
                  1: 'They did not fall for it. Support the knight from right behind with your left gold.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '2h6h',
                    notes: {
                      0: '▲６八飛と、四間飛車に切り替えます。罠をあきらめて、ふつうの将棋にします。',
                    },
                    notesEn: {
                      0: '▲6八飛 switches to Fourth File Rook. Sente gives up the trap and plays a normal game.',
                    },
                    asks: {
                      0: '罠は空振りでした。ここからは、飛車を左から四つ目の筋へ振ってください。',
                    },
                    asksEn: {
                      0: 'The trap caught nothing. Switch plans: swing the rook to the fourth file from the left.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '4b3b 5i4h 7a6b 4h3h 1c1d 1g1f 7c7d 3h2h 8a7c 3i3h',
                        notes: {
                          0: '△３二玉と、もう一つ寄ります。',
                          1: '▲４八玉と、玉を右へ動かします。銀はまだ動かしません。先に銀を上げると、２八に角を打たれます。',
                          2: '△６二銀と上がりました。',
                          3: '▲３八玉と進みます。',
                          4: '△１四歩と、端の歩を突いてきました。',
                          5: '▲１六歩と答え、玉の逃げ道を広げます。',
                          6: '△７四歩と、桂の頭を攻める準備です。',
                          7: '▲２八玉と入ります。',
                          8: '△７三桂と跳ねました。',
                          9: '▲３八銀で片美濃（金が一枚の美濃囲い）の完成です。',
                        },
                        notesEn: {
                          0: '△3二玉 goes one step further.',
                          1: '▲4八玉 starts the king’s walk. The silver waits: if it moves first, Gote can drop a bishop on 2h.',
                          2: '△6二銀 comes up.',
                          3: '▲3八玉 moves on.',
                          4: '△1四歩 pushes the edge pawn.',
                          5: '▲1六歩 answers and gives the king more room.',
                          6: '△7四歩 prepares an attack on the knight’s head.',
                          7: '▲2八玉 enters its new home.',
                          8: '△7三桂 brings out the knight.',
                          9: '▲3八銀 completes Half Mino, a Mino castle with one gold.',
                        },
                        asks: {
                          1: '相手は角を持っています。右の銀より先に、玉を動かしてください。',
                          9: '玉が家に着きました。今度こそ右の銀の出番です。',
                        },
                        asksEn: {
                          1: 'They hold a bishop. Move the king before the right silver.',
                          9: 'The king is home. Now it is the right silver’s turn.',
                        },
                        comment:
                          '後手が正しく指したので、罠の得はありません。後手が少しよい形ですが、玉は囲えて勝負はこれからです。次は▲６九飛と引き、７筋と８筋の攻めに備えます。',
                        commentEn:
                          'Gote played well, so the trap won nothing. Gote is slightly better, but the king is safe and the game is open. Next, ▲6九飛 drops the rook back and gets ready for the attack on the seventh and eighth files.',
                      },
                      {
                        kind: 'alt',
                        moves: 'B*4e 3i3h 4e5d 5i4h 4b3b 4h3i 7a6b 3i2h',
                        notes: {
                          0: '△４五角と、飛車がいなくなった２七の歩を狙って打ってきました。少し急ぎすぎです。',
                          1: '▲３八銀と、囲いに使う銀で歩を守ります。',
                          2: '△５四角と下がり、今度は７六の歩を見ています。',
                          3: '▲４八玉と、歩より玉を先にします。角が動いている間に囲いが進みます。',
                          4: '△３二玉と、後手も玉を寄せます。',
                          5: '▲３九玉と、銀の下を通ります。',
                          6: '△６二銀と上がりました。',
                          7: '▲２八玉と入り、片美濃（金が一枚の美濃囲い）が完成します。',
                        },
                        notesEn: {
                          0: '△4五角 aims at the pawn on 2g, which the rook has left. It is a little hasty.',
                          1: '▲3八銀 guards the pawn with the silver that belongs to the castle anyway.',
                          2: '△5四角 drops back and now looks at the pawn on 7f.',
                          3: '▲4八玉 puts the king before the pawn. While the bishop wanders, the castle grows.',
                          4: '△3二玉 brings Gote’s king along too.',
                          5: '▲3九玉 passes below the silver.',
                          6: '△6二銀 comes up.',
                          7: '▲2八玉 completes Half Mino, a Mino castle with one gold.',
                        },
                        asks: {
                          1: '飛車がどいた後の歩が狙われました。囲いにも使える駒で守ってください。',
                          3: '角が下がりました。相手が角に手数を使っている間に、玉を進めてください。',
                          7: '銀の下に道があります。玉を囲いの中へ入れてください。',
                        },
                        asksEn: {
                          1: 'They aim at the pawn your rook left. Guard it with a piece your castle needs too.',
                          3: 'The bishop retreats. While they spend moves on it, get your king going.',
                          7: 'There is a path below the silver. Take the king into its castle.',
                        },
                        comment:
                          '先手は囲いが完成しました。後手の角は、まだ落ち着く場所を探しています。形勢はほぼ互角です。次は▲６六歩と、飛車の前を伸ばします。',
                        commentEn:
                          'Sente’s castle is finished while Gote’s bishop still looks for a home. The game is about even. Next, ▲6六歩 pushes the pawn in front of the rook.',
                      },
                    ],
                  },
                  {
                    kind: 'deviation',
                    moves: '7g6e 6c6d 6e5c+ 5b5c',
                    notes: {
                      0: '▲６五桂と、待ちきれずに跳ねました。',
                      1: '△６四歩と突かれました。桂は後ろへ戻れません。',
                      2: '▲５三桂成と、歩を取って成り、王手をかけました。',
                      3: '△同金と取られ、歩一枚で桂を失いました。',
                    },
                    notesEn: {
                      0: '▲6五桂 jumps, too impatient to wait.',
                      1: '△6四歩 attacks it. A knight cannot go back.',
                      2: '▲5三桂成 takes a pawn, promotes and gives check.',
                      3: '△同金 takes. Sente has lost a knight for a pawn.',
                    },
                    punishNote: '相手が動かなくても、桂だけで攻めません。罠の桂は、８五と６五を見張っているだけで働いています。',
                    punishNoteEn: 'Even when they sit still, a knight cannot attack alone. The trap knight does its work by watching 8e and 6e.',
                  },
                ],
              },
            ],
          },
          {
            kind: 'alt',
            moves: '8b2b',
            slip: true,
            notes: {
              0: '△同飛と、飛車で取り返しました。８筋を空けてしまう間違いです。',
            },
            notesEn: {
              0: '△同飛 takes back with the rook. That is a mistake, because it leaves the eighth file.',
            },
            branches: [
              {
                kind: 'main',
                moves: 'B*6e 3a3b 6e8c+ 3b3c 8c5f 4a3b 2h8h',
                notes: {
                  0: '▲６五角と打ちます。４三の歩を取って成る手と、飛車のいなくなった８三で成る手を、同時に狙います。',
                  1: '△３二銀と、４三の歩を守りました。',
                  2: '▲８三角成と、守りのないほうへ進んで成ります。',
                  3: '△３三銀と上がりました。',
                  4: '▲５六馬と、馬を自陣の近くへ戻します。ここなら守りにも攻めにも働きます。',
                  5: '△３二金と、後手は守りを固めます。',
                  6: '▲８八飛と、飛車を８筋へ回します。向かいに相手の飛車はいません。',
                },
                notesEn: {
                  0: '▲6五角 makes two threats at once: take the pawn on 4c and promote, or promote on 8c, which the rook no longer guards.',
                  1: '△3二銀 guards the pawn on 4c.',
                  2: '▲8三角成 goes to the side nobody guards and promotes.',
                  3: '△3三銀 comes up.',
                  4: '▲5六馬 brings the horse close to home, where it both defends and attacks.',
                  5: '△3二金 strengthens the defense.',
                  6: '▲8八飛 moves the rook to the eighth file, where no enemy rook is left to face it.',
                },
                asks: {
                  0: '飛車が８筋からいなくなり、敵陣の入口が空きました。そこと、守りのない４三の歩を、同時に狙える場所に打ってください。',
                  2: '相手は歩のほうを守りました。守りのない、もう片方へ進んで成ってください。',
                  4: '馬が一枚で敵陣にいます。斜めに引いて、真ん中の筋まで戻してください。',
                  6: '相手の飛車がいない筋があります。自分の飛車で、そこを使ってください。',
                },
                asksEn: {
                  0: 'The rook has left the eighth file, so you can enter their camp there. Drop a piece that aims at that gap and at the unguarded pawn on 4c.',
                  2: 'They guarded the pawn. Go to the other side, where nobody guards, and promote.',
                  4: 'Your horse is alone in their camp. Bring it back along the diagonal to the middle file.',
                  6: 'One file has no enemy rook on it. Put your own rook to use there.',
                },
                comment: '先手だけが馬（成った角）を持っています。突いた８六の歩も、飛車の先頭として働きます。次は▲８五歩と進めます。',
                commentEn: 'Only Sente has a horse, a promoted bishop, and the pawn on 8f now leads the rook’s attack. Next, push it with ▲8五歩.',
              },
            ],
          },
        ],
      },
      {
        kind: 'alt',
        moves: '4c4d 8h6f 7a6b 2h8h 3a4b 8f8e 4b4c 8e8d 8c8d 6f8d P*8c 8d6f 5a4b 5i4h',
        notes: {
          0: '△４四歩と、角の道を閉じて交換を断ってきました。落ち着いた手です。',
          1: '▲６六角と上がります。角が前に出ると、８筋の歩を後ろから飛車で押せます。',
          2: '△６二銀と上がりました。',
          3: '▲８八飛と、突いた歩の後ろへ回ります。向かい飛車（相手の飛車と向かい合う形）です。',
          4: '△４二銀と、銀を中央へ動かします。',
          5: '▲８五歩と、もう一つ伸ばします。',
          6: '△４三銀と上がりました。',
          7: '▲８四歩とぶつけます。飛車の道を開ける手です。',
          8: '△同歩と取りました。',
          9: '▲同角と取り返します。歩を一枚ずつ交換しました。',
          10: '△８三歩と受けました。後手は持ち歩を守りに使っています。',
          11: '▲６六角と、元のよい場所へ戻ります。',
          12: '△４二玉と、玉を動かします。',
          13: '▲４八玉と、右へ囲い始めます。',
        },
        notesEn: {
          0: '△4四歩 closes the bishop line and refuses the trade. It is a calm move.',
          1: '▲6六角 steps out. With the bishop in front, the rook can push the eighth-file pawn from behind.',
          2: '△6二銀 comes up.',
          3: '▲8八飛 goes behind the advanced pawn. This is Opposing Rook: the two rooks face each other.',
          4: '△4二銀 heads for the center.',
          5: '▲8五歩 pushes once more.',
          6: '△4三銀 comes up.',
          7: '▲8四歩 strikes to open the rook’s file.',
          8: '△同歩 takes.',
          9: '▲同角 takes back. Each side has traded one pawn.',
          10: '△8三歩 blocks. Gote has to spend a pawn on defense.',
          11: '▲6六角 returns to its good square.',
          12: '△4二玉 moves the king.',
          13: '▲4八玉 starts to castle on the right.',
        },
        asks: {
          1: '交換はなくなりました。８筋に飛車を呼ぶため、角を斜め前へ二マス出してください。',
          3: '弱点に見えた歩を、攻めの先頭にします。後ろから押せる駒を連れてきてください。',
          7: '歩の後ろに飛車がいます。相手の歩に、こちらからぶつけてください。',
          9: '前に出しておいた駒で、歩を取り返してください。',
        },
        asksEn: {
          1: 'There will be no trade. Move the bishop two squares diagonally forward, so your rook can use the eighth file.',
          3: 'The pawn that looked weak will lead your attack. Bring the piece that can push it from behind.',
          7: 'The rook stands behind your pawn. Push it into theirs.',
          9: 'Take back with the piece you placed out in front.',
        },
        comment: '先手は持ち歩を一枚持ち、飛車の道も開きました。形勢はほぼ互角です。角の頭の歩が、攻めの歩に変わりました。次は玉を２八まで運びます。',
        commentEn:
          'Sente has a pawn in hand and an open file for the rook. The game is about even, and the odd pawn has become an attacking pawn. Next, take the king to 2h.',
      },
      {
        kind: 'alt',
        moves: '2b8h+ 7i8h 8c8d 8h7g 8d8e 8f8e 8b8e P*8f 8e8b 2h8h 3a2b 8f8e 5a4b 8e8d',
        notes: {
          0: '△８八角成と、後手から角を交換してきました。',
          1: '▲同銀と取り返します。突いた歩の後ろの８七を、銀が守る形になりました。',
          2: '△８四歩と、８筋を狙ってきました。',
          3: '▲７七銀と上がり、８六を守ります。桂の代わりに、銀が見張り役です。',
          4: '△８五歩とぶつけてきました。',
          5: '▲同歩と取ります。',
          6: '△同飛と、飛車が前へ出てきました。',
          7: '▲８六歩と、銀が支えるマスに打って止めます。',
          8: '△８二飛と帰りました。',
          9: '▲８八飛と、今度は先手の飛車が同じ筋に来ます。',
          10: '△２二銀と、後手は駒を整えます。',
          11: '▲８五歩と伸ばし、次の▲８四歩を見せます。',
          12: '△４二玉と、玉を動かしました。８筋の守りが遅れています。',
          13: '▲８四歩と、相手の陣地の目の前まで進めます。次に▲８三歩成と成る手が、飛車に当たります。',
        },
        notesEn: {
          0: '△8八角成 trades the bishops from Gote’s side.',
          1: '▲同銀 takes back. The silver now guards 8g, the hole behind the advanced pawn.',
          2: '△8四歩 aims at the eighth file.',
          3: '▲7七銀 guards 8f. This time a silver stands watch where the knight would be.',
          4: '△8五歩 strikes.',
          5: '▲同歩 takes.',
          6: '△同飛 brings the rook forward.',
          7: '▲8六歩 blocks on a square the silver supports.',
          8: '△8二飛 goes home.',
          9: '▲8八飛 brings Sente’s rook to the same file.',
          10: '△2二銀 tidies up.',
          11: '▲8五歩 advances and prepares ▲8四歩.',
          12: '△4二玉 moves the king and leaves the eighth file short of guards.',
          13: '▲8四歩 stands right in front of their camp. Next, ▲8三歩成 would promote and attack the rook.',
        },
        asks: {
          1: '取り返せるのは銀と飛車です。突いた歩の後ろが強くなるほうを選んでください。',
          3: '相手の飛車が、突いた歩を見ています。銀を斜め前へ出して守ってください。',
          7: '飛車が目の前です。銀が支えてくれるマスに、歩を打って止めてください。',
          9: '相手の飛車を追い返しました。今度はあなたの飛車で、この筋を攻めてください。',
          13: '相手は８筋を守りませんでした。飛車が後ろから支えている駒を、もう一つ前へ進めてください。',
        },
        asksEn: {
          1: 'Silver or rook can take back. Choose the one that makes the file behind your pawn stronger.',
          3: 'Their rook eyes your advanced pawn. Move the silver diagonally forward to guard it.',
          7: 'The rook is at your door. Drop a pawn where the silver supports it.',
          9: 'You sent their rook home. Now use your own rook on this file.',
          13: 'They did not guard the eighth file. Take the piece your rook supports from behind one step farther.',
        },
        comment:
          '後手の攻めを止めて、逆に８筋で先手が攻めています。先手が指しやすい形です。次に▲８三歩成とできれば、と金が飛車に当たります。守られたら、玉を右へ囲ってから攻めを続けます。',
        commentEn:
          'Sente stopped the attack and is now the one attacking on the eighth file. Sente is better. If ▲8三歩成 comes next, the new tokin attacks the rook. If Gote guards against it, castle on the right first and then go on.',
      },
    ],
  },
}
