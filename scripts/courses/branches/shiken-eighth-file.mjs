export default [
  {
    kind: 'main',
    moves: '7a6b 3i3h 5a4b 5i4h 4b3b 4h3i 5c5d 3i2h 6a5b 7i7h 3a4b 6i5h 4b5c 5g5f 4c4d 4g4f',
    asks: {
      5: '銀が先に上がったので、玉の正面がふさがっています。玉はどこを通って奥へ進みますか？',
      11: 'まだ囲いに加わっていない守りの駒を使って、玉の横を固めてください。',
    },
    asksEn: {
      5: 'The silver went up first and blocks the king’s way. Which path takes the king toward the corner?',
      11: 'One of your defenders has not joined the castle yet. Use it to strengthen the king’s side.',
    },
    notes: {
      1: '▲３八銀。玉の隣に銀が立つ美濃囲いを作るため、銀を先に置きます。',
      3: '▲４八玉。後手が攻めてくる８筋から、玉を遠ざけ始めます。',
      5: '▲３九玉。上がった銀の下を通って、奥へ進みます。',
      7: '▲２八玉。後手の飛車がいる８筋からいちばん遠い側に着き、銀が玉の隣に並びました。',
      9: '▲７八銀。左の銀を中央へ運び、６筋の歩を守りに行きます。',
      11: '▲５八金で４九の金とつながり、横からの攻めに備えます。美濃囲いの完成です。',
      13: '▲５六歩で５五のマスを見張り、後手の歩や銀が中央へ進むのを抑えます。',
      14: '△４四歩で、後手は自分の角を閉じ込めました。斜めの線が止まり、先手の飛車が動きやすくなります。',
      15: '▲４六歩で４五を見張ります。後手が△４五歩と角道を開き直しに来たら、この歩で取れます。',
    },
    notesEn: {
      1: '▲3八銀 comes first. In a Mino castle the silver stands right beside the king.',
      3: '▲4八玉 starts moving the king away from the eighth file, where Gote will attack.',
      5: '▲3九玉 passes underneath the silver on its way to the corner side.',
      7: '▲2八玉 reaches the side farthest from Gote’s rook, with the silver right beside the king.',
      9: '▲7八銀 brings the left silver toward the center to guard the sixth-file pawn.',
      11: '▲5八金 connects with the gold on 4i against attacks from the side. The Mino castle is complete.',
      13: '▲5六歩 watches 5e and holds back Gote’s pawns and silver in the center.',
      14: '△4四歩 shuts in Gote’s own bishop. With that diagonal closed, Sente’s rook can move more freely.',
      15: '▲4六歩 watches 4e. If Gote plays △4五歩 to reopen the bishop line, this pawn can take it.',
    },
    branches: [
      {
        kind: 'main',
        moves: '5b4c 7h6g 1c1d 6h8h 4a3a 8g8f',
        asks: {
          1: '飛車を８筋へ回したいのに、途中に自分の駒がいます。どいた先でも役に立つように動かしてください。',
          3: '後手の角は閉じ込められ、横の道も空きました。伸びてきた後手の歩を、正面から狙ってください。',
          5: '後手は囲いに一手使いました。８筋の歩を、逆に目標にしてください。',
        },
        asksEn: {
          1: 'You want your rook on the eighth file, but your own piece is in the way. Move it to a square where it still has a job.',
          3: 'Gote’s bishop is shut in and a sideways path has opened. Take aim, from straight ahead, at the pawn that ran forward.',
          5: 'Gote has just spent a move on the castle. Turn the advanced eighth-file pawn into your target.',
        },
        notes: {
          0: '△４三金で４四の歩を支えました。後手は中央を固める方針です。',
          1: '▲６七銀。飛車の横の道を空けながら、６六の歩を守ります。どいた先でも働く場所です。',
          3: '▲８八飛。伸びてきた８筋の歩の正面へ飛車を回し、こちらから歩をぶつける準備をします。',
          4: '△３一金。後手はもう一手、囲いに使いました。',
          5: '▲８六歩とぶつけます。角と飛車の二枚が８六に利き、後手の角は閉じているので、８筋を開いても安全です。',
        },
        notesEn: {
          0: '△4三金 supports the pawn on 4d. Gote wants to hold the center.',
          1: '▲6七銀 clears the rook’s path along the rank and guards the pawn on 6f. The silver still has a job after moving.',
          3: '▲8八飛 brings the rook to face the advanced pawn. Sente is now ready to push a pawn into it.',
          4: '△3一金. Gote spends another move on the castle.',
          5: '▲8六歩 makes contact. Bishop and rook both cover 8f, and Gote’s bishop is shut in, so opening this file is safe.',
        },
        branches: [
          {
            kind: 'main',
            moves: '8e8f 7g8f',
            asks: {
              1: '飛車で取ると、飛車どうしの交換になります。自分の飛車を残したいとき、どう取り返しますか？',
            },
            asksEn: {
              1: 'If the rook recaptures, the rooks can be traded. How do you take back if you want to keep yours?',
            },
            notes: {
              0: '△同歩。放っておくと歩を取られるので、後手も取りました。',
              1: '▲同角。飛車は８八に残り、角を後ろから守ります。交換したくない駒は後ろに置いておきます。',
            },
            notesEn: {
              0: '△同歩. If Gote ignored the contact, the pawn on 8e would be lost, so Gote takes.',
              1: '▲同角. The rook stays on 8h and protects the bishop from behind. Keep the piece you do not want to trade at the back.',
            },
            comment: '８筋の歩が消え、飛車どうしが同じ筋に立ちました。間にいるのは先手の角だけです。この角を動かすときは、飛車が取られないかを必ず見ます。',
            commentEn:
              'The eighth-file pawns are gone and the rooks stand on the same file, with only Sente’s bishop between them. Whenever that bishop moves, check that the rook behind it is safe.',
            branches: [
              {
                kind: 'main',
                moves: '6c6d',
                notes: {
                  0: '△６四歩。次に△６五歩とぶつけ、６六の歩から崩す狙いです。',
                },
                notesEn: {
                  0: '△6四歩. Gote’s next idea is △6五歩, breaking in through the pawn on 6f.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '5h5g 7c7d 9g9f',
                    asks: {
                      0: '次に６筋で歩がぶつかります。その前に、守りを一枚近づけてください。',
                      2: '前へ出た角に歩を打たれる前に、動ける場所を増やしてください。',
                    },
                    asksEn: {
                      0: 'Pawns are about to meet on the sixth file. Bring one more defender closer before that happens.',
                      2: 'A pawn drop could soon attack your advanced bishop. Give it more room first.',
                    },
                    notes: {
                      0: '▲５七金。６六を銀と金の二枚で支えます。ぶつかる前に守りを足せば、△６五歩にも落ち着いて応じられます。',
                      1: '△７四歩。７三を空けて桂を跳ね、６五を攻める駒を増やすつもりです。',
                      2: '▲９六歩で９七が空き、角の行き先が増えました。次に△８五歩と打たれても慌てずに済みます。',
                    },
                    notesEn: {
                      0: '▲5七金. Silver and gold now both support 6f, so Sente can answer △6五歩 calmly.',
                      1: '△7四歩 clears 7c for the knight, which will add force to an attack on 6e.',
                      2: '▲9六歩 opens 9g and gives the bishop another place to go. A pawn drop on 8e will not be a problem.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: 'P*8e 8f6h 8a7c 7f7e',
                        asks: {
                          1: '強い駒に歩を当てられました。後ろの飛車も安全なことを確かめて、落ち着ける場所を選んでください。',
                          3: '後手の桂が上がってきました。桂は後ろへ戻れません。その前にいる歩に働きかけてください。',
                        },
                        asksEn: {
                          1: 'A pawn attacks one of your strong pieces. Check that the rook behind it stays safe, and choose a calm square for the retreat.',
                          3: 'Gote’s knight has come up, and knights cannot go back. Challenge the pawn in front of it.',
                        },
                        notes: {
                          0: '△８五歩と打ち、角を追ってきました。代わりに８筋は歩でふさがり、後手の飛車も止まりました。',
                          1: '▲６八角。中央へ戻り、８六の守りも続けます。９七もありますが、端の角は歩で攻められやすくなります。',
                          2: '△７三桂。桂を使って６五を攻めるつもりですが、桂の頭が弱点になります。',
                          3: '▲７五歩とぶつけます。△同歩なら７四が空き、桂の頭に歩を打てます。',
                        },
                        notesEn: {
                          0: '△8五歩 drops a pawn to chase the bishop. It also blocks the eighth file, so Gote’s own rook is stuck behind it.',
                          1: '▲6八角 returns to the center and still covers 8f. The square 9g was possible too, but pawns can attack a bishop at the edge more easily.',
                          2: '△7三桂. The knight wants to join an attack on 6e, but the square in front of it is now weak.',
                          3: '▲7五歩 challenges the pawn. If Gote takes, 7d is empty and a pawn can be dropped there against the knight.',
                        },
                        branches: [
                          {
                            kind: 'main',
                            moves: '7d7e P*7d 7c6e 6f6e',
                            asks: {
                              1: '桂のすぐ前が空きました。持ち駒を使って、逃げ道の少ないその駒を攻めてください。',
                              3: '桂が跳んで逃げてきました。取れる駒を探してください。',
                            },
                            asksEn: {
                              1: 'The square in front of the knight is empty. Use what you hold in hand to attack this piece, which has few ways out.',
                              3: 'The knight has jumped away. Find a piece that can take it.',
                            },
                            notes: {
                              0: '△同歩で歩を取られましたが、狙い通り７四が空きました。',
                              1: '▲７四歩と桂の頭に打ちます。桂は後ろに下がれないので、取られるか前へ跳ぶしかありません。',
                              2: '△６五桂と跳びました。取られても、６四の歩で一歩は取り返すつもりです。',
                              3: '▲同歩で桂を取りました。渡したのは歩だけなので、桂がまるまる得になります。',
                            },
                            notesEn: {
                              0: '△同歩 takes the pawn, and 7d is empty just as Sente wanted.',
                              1: '▲7四歩 attacks the knight from the front. It cannot step back, so it must be lost or jump forward.',
                              2: '△6五桂 jumps forward. If it is taken, Gote’s pawn on 6d can at least win back a pawn.',
                              3: '▲同歩 takes the knight. Sente has given up only pawns, so the knight is pure profit.',
                            },
                            comment:
                              '歩だけを使って桂を一枚得しました。７四の歩も、後手陣のすぐ前に残っています。後手が△４五歩や△６五歩で角と歩を使ってくるので、中央の金銀を離さずに受けます。',
                            commentEn:
                              'Sente won a knight using only pawns, and the pawn on 7d stays right in front of Gote’s camp. Gote will strike back with △4五歩 or △6五歩, so keep the silver and gold together in the center.',
                          },
                          {
                            kind: 'alt',
                            moves: '8e8f 8h8f 8b8f 6h8f',
                            asks: {
                              1: '歩が伸びてきて、飛車の前が開きました。取ったあと、取り返せる駒がいるかを数えてください。',
                              3: '飛車を取られました。さっき引いた駒の利きを思い出してください。',
                            },
                            asksEn: {
                              1: 'The pawn moves up and the file opens. Count whether you can recapture after taking it.',
                              3: 'Your rook was taken. Remember what the piece you just retreated is guarding.',
                            },
                            notes: {
                              0: '△８六歩と突き、桂を攻められる前に飛車の交換を迫ってきました。',
                              1: '▲同飛と歩を取ります。後手が飛車で取ってきても、６八の角が８六を守っています。',
                              2: '△同飛で、飛車どうしの交換になります。',
                              3: '▲同角で取り返しました。おたがいに飛車を持ったので、玉の堅い美濃囲いの先手が戦いやすくなります。',
                            },
                            notesEn: {
                              0: '△8六歩 offers a rook trade before the knight comes under attack.',
                              1: '▲同飛 takes the pawn. If Gote’s rook captures, the bishop on 6h covers 8f.',
                              2: '△同飛 trades the rooks.',
                              3: '▲同角 recaptures. Both sides now hold a rook, and Sente’s king in its Mino castle is the safer one.',
                            },
                            comment:
                              '飛車を交換し、先手は歩も一枚多く取りました。飛車の打ち合いになれば、先に桂や香を取った方が攻めを続けられます。後手が先に飛車を打ってきたら、こちらも空いた８筋の奥へ打ち返します。',
                            commentEn:
                              'The rooks are off and Sente has picked up a pawn. In a rook-drop race, the side that first collects a knight or lance keeps attacking. If Gote drops a rook first, answer with Sente’s own drop deep on the open eighth file.',
                          },
                        ],
                      },
                    ],
                  },
                  {
                    kind: 'deviation',
                    moves: '8f7g 8b8h+ 7g8h R*8g 8h7g 8g8i+',
                    punishNote: '角を引くと、８筋で向かい合う飛車の間に何もなくなります。先に飛車を取られ、打ち込みから桂も失います。',
                    punishNoteEn:
                      'Pulling the bishop back leaves nothing between the two rooks. Gote takes first, then drops a rook and wins the knight as well.',
                    notes: {
                      0: '▲７七角は安全な場所へ戻る手に見えますが、飛車の前が空きました。',
                      1: '△８八飛成。後手の飛車が一直線に進み、先手の飛車を取りました。',
                      2: '▲同角で飛車は取り返せますが、次は後手の番です。',
                      3: '△８七飛と打ち、角に当てながら敵陣で成る準備をします。',
                      4: '▲７七角と逃げると、後ろの桂まで飛車の道が通ってしまいます。',
                      5: '△８九飛成で桂を取られ、龍も作られました。',
                    },
                    notesEn: {
                      0: '▲7七角 looks like a safe retreat, but it clears the space in front of the rook.',
                      1: '△8八飛成. Gote’s rook runs straight down the file and takes Sente’s rook.',
                      2: '▲同角 regains the rook, but now it is Gote’s turn.',
                      3: '△8七飛 drops a rook that attacks the bishop and is ready to promote.',
                      4: '▲7七角 saves the bishop but opens the rook’s path to the knight on 8i.',
                      5: '△8九飛成 wins the knight and makes a dragon.',
                    },
                    comment: '飛車が向かい合う筋では、間の駒が盾になっています。盾を動かすのは、筋がふさがってからにします。',
                    commentEn: 'When rooks face each other, the piece between them is a shield. Move it only after something else blocks the file.',
                  },
                ],
              },
              {
                kind: 'alt',
                slip: true,
                moves: '8b8f 8h8f 7c7d 8f8a+',
                asks: {
                  1: '角を取られてしまいました。その後ろに何を残しておいたかを見てください。',
                  3: '飛車の前に歩がいません。奥に残った駒を取りながら、どう攻め込みますか？',
                },
                asksEn: {
                  1: 'Your bishop has been taken. Look at what you left standing behind it.',
                  3: 'No pawn stands in the way now. What can you take as you break into Gote’s camp?',
                },
                notes: {
                  0: '△同飛と角を取ってきました。角の後ろに先手の飛車がいることを忘れています。',
                  1: '▲同飛で飛車を取り返します。角と飛車を交換し、８筋にはもう歩がありません。',
                  2: '△７四歩。８筋に歩を打たず、桂の行き先を空けました。桂はまだ８一です。',
                  3: '▲８一飛成で桂を取り、龍を作りました。龍は飛車に斜め一歩の動きが加わった、強い駒です。',
                },
                notesEn: {
                  0: '△同飛 takes the bishop, forgetting that Sente’s rook stands behind it.',
                  1: '▲同飛 takes back. Sente traded a bishop for a rook. Neither player has a pawn left on the eighth file.',
                  2: '△7四歩. Gote could drop a pawn to block the file. Instead, the pawn on 7c moves to give the knight room. The knight is still on 8a.',
                  3: '▲8一飛成 takes the knight and makes a dragon, a rook that can also step one square diagonally.',
                },
                comment:
                  '飛車を持ち駒にし、盤上には龍もいます。大きな得です。後手から△７九角と打たれる手だけ気をつけ、次は９一の香も取って攻めの駒を増やします。',
                commentEn:
                  'Sente has a rook in hand and a dragon on the board, a huge gain. Watch for a bishop drop on 7i, then take the lance on 9a to add another attacker.',
              },
            ],
          },
          {
            kind: 'alt',
            slip: true,
            moves: '6c6d 8f8e',
            asks: {
              1: '後手はぶつかった歩を放っておきました。放っておかれた歩をどうしますか？',
            },
            asksEn: {
              1: 'Gote has ignored the contact. What happens to a pawn that nobody looks after?',
            },
            notes: {
              0: '△６四歩。後手はぶつかった歩に応じず、６筋の攻めを急ぎました。',
              1: '▲８五歩で一歩得です。８八の飛車に守られた歩が、次に８四、８三と進む狙いもできました。',
            },
            notesEn: {
              0: '△6四歩. Gote ignores the contact and hurries to attack on the sixth file.',
              1: '▲8五歩 wins a pawn. Backed by the rook, it also threatens to run on to 8d and 8c.',
            },
            branches: [
              {
                kind: 'main',
                slip: true,
                moves: '7c7d 8e8d 8a7c 8d8c+',
                asks: {
                  1: '８五の歩を止める駒が、すぐには来ません。いちばん小さな駒に働いてもらってください。',
                  3: 'あと一歩で敵陣です。後手の飛車がどこにいるかも見てください。',
                },
                asksEn: {
                  1: 'Nothing is coming to stop your pawn right away. Let your smallest piece do the work.',
                  3: 'One more step and you are in Gote’s camp. Notice where Gote’s rook stands.',
                },
                notes: {
                  0: '△７四歩は桂を使う準備を急ぎすぎました。先に△７一銀から７二へ回れば、８三を守れます。',
                  1: '▲８四歩。次に８三で「と金」になります。成った歩は、金と同じ動きができます。',
                  2: '△７三桂。桂は逃げましたが、歩は止まりません。',
                  3: '▲８三歩成。と金が８二の飛車に当たります。飛車で取られても、８八の飛車で取り返せます。',
                },
                notesEn: {
                  0: '△7四歩 makes room for the knight too soon. Bringing the silver back to 7a and then to 7b would help guard 8c.',
                  1: '▲8四歩. On 8c it will become a tokin, a promoted pawn that moves like a gold.',
                  2: '△7三桂. The knight gets away, but the pawn keeps coming.',
                  3: '▲8三歩成. The tokin attacks the rook on 8b. If the rook takes it, Sente’s rook on 8h takes back.',
                },
                comment:
                  'ぶつかった歩を放っておかれたら、取って進むだけで大きな攻めになります。後手の飛車は逃げるしかなく、次はと金で、９一の香を取りに行きます。',
                commentEn:
                  'When a challenge is ignored, simply taking and advancing becomes a strong attack. Gote’s rook has to run, and next the tokin heads for the lance on 9a.',
              },
              {
                kind: 'alt',
                slip: true,
                moves: '8b8e 8h8e P*8c 8e8c+',
                asks: {
                  1: '後手の飛車が歩を取り返しました。そのマスを見ている自分の駒を探してください。',
                  3: '歩で飛車の道をふさいできました。その歩を守る駒があるか調べてください。',
                },
                asksEn: {
                  1: 'Gote’s rook took the pawn back. Find your piece that is looking at that square.',
                  3: 'A pawn blocks your rook’s way. Check whether anything protects it.',
                },
                notes: {
                  0: '△同飛と取り返しましたが、８筋には先手の飛車も利いています。',
                  1: '▲同飛で飛車を取りました。渡したのは歩一枚だけです。',
                  2: '△８三歩と打って、飛車が入るのを止めようとします。',
                  3: '▲同飛成。この歩を守る駒はなく、歩を取りながら龍ができました。',
                },
                notesEn: {
                  0: '△同飛 takes back, but Sente’s rook looks down the same file.',
                  1: '▲同飛 takes the rook. It cost Sente only one pawn.',
                  2: '△8三歩 tries to keep the rook out.',
                  3: '▲同飛成. Nothing protects the pawn, so Sente captures it and makes a dragon.',
                },
                comment:
                  '龍を作り、飛車も持ち駒にしました。後手の玉へ、持ち駒の飛車を横から打つ手も狙えます。急いで王手をかけるより、桂や香を取って駒を増やします。',
                commentEn:
                  'Sente has a dragon and a rook in hand, which can also be dropped to attack the king from the side. Instead of rushing with checks, collect the knight and lance first.',
              },
              {
                kind: 'alt',
                moves: '6b7a 8e8d 7a7b',
                notes: {
                  0: '△７一銀。いったん引いて、８筋に銀を近づけます。',
                  1: '▲８四歩。飛車が後ろから支えるうちに歩を進めます。',
                  2: '△７二銀。８三を守る駒が飛車と銀の二枚になりました。',
                },
                notesEn: {
                  0: '△7一銀 steps back so the silver can reach the eighth file.',
                  1: '▲8四歩 pushes while the rook still supports this pawn from behind.',
                  2: '△7二銀 brings a second defender to 8c. Both the rook and the silver cover it now.',
                },
                asks: { 1: '後手の銀がこちらへ向かっています。飛車の前の歩を、取られずにどこまで進められますか？' },
                asksEn: { 1: 'A silver is coming over. How far can the pawn in front of the rook go safely?' },
                branches: [
                  {
                    kind: 'main',
                    moves: '7g6h 7c7d 7f7e 7d7e 6h9e',
                    notes: {
                      0: '▲６八角。７七を桂のために空け、４六の歩を守ります。９五に出る道も残っています。',
                      1: '△７四歩。後手は８三を守ってから桂の道を空けました。',
                      2: '▲７五歩。後手が突いたばかりの歩にぶつけます。',
                      3: '△同歩。７四が空き、後手の手に歩が一枚入りました。',
                      4: '▲９五角。８四の歩を斜めから支えます。歩が進めば、角の道は７三を通ります。',
                    },
                    notesEn: {
                      0: '▲6八角 clears 7g for the knight and protects the pawn on 4f. The bishop still has a path to 9e.',
                      1: '△7四歩 makes room for the knight after securing 8c.',
                      2: '▲7五歩 challenges the pawn Gote just pushed.',
                      3: '△同歩 takes, leaving 7d empty. Gote now has a pawn in hand.',
                      4: '▲9五角 guards the pawn on 8d. If the pawn advances, the bishop will see through to 7c.',
                    },
                    asks: {
                      0: '８三には守りが二枚います。飛車の道をふさがずに、角をどこへ動かしますか？',
                      4: '８四の歩に、飛車とは別の方向から味方を足してください。',
                    },
                    asksEn: {
                      0: 'Two pieces guard 8c. Where can the bishop move without getting in the rook’s way?',
                      4: 'The rook backs the pawn on 8d. How can you support it from another direction?',
                    },
                    comment: '銀が寄ったので、すぐ成るのをやめて角を使いました。次は８四の歩が動いた後、９五からどこまで角が届くかを見ます。',
                    commentEn: 'When the silver came over, Sente brought the bishop into play. Look along its diagonal again when the pawn leaves 8d.',
                  },
                  {
                    kind: 'alt',
                    moves: '7g9e',
                    notes: { 0: '▲９五角と一気に端へ出る手もあります。８八の飛車の道をふさがずに８四の歩を支えました。' },
                    notesEn: { 0: '▲9五角 goes straight to the edge. The bishop protects the pawn on 8d without blocking the rook on 8h.' },
                    comment: '８四の歩を飛車と角で守りました。ただし、８三に進むと角の利きから外れます。すぐ成る前に、７二の銀を見ましょう。',
                    commentEn: 'The rook and bishop both guard 8d. The bishop cannot follow the pawn to 8c, where the silver on 7b is waiting.',
                  },
                  {
                    kind: 'deviation',
                    moves: '7g8f 8b8d',
                    punishNote: '８六の角が、８八の飛車と８四の歩の間に入ります。角は正面に進めないので、歩を守れません。',
                    punishNoteEn: 'A bishop on 8f blocks the rook on 8h. It cannot go straight up the file to protect the pawn on 8d itself.',
                    notes: { 0: '▲８六角。味方の飛車の道をふさいでしまいました。', 1: '△８四飛。後手の飛車が歩を取りました。' },
                    notesEn: { 0: '▲8六角 cuts off the support from Sente’s own rook.', 1: '△8四飛 takes the pawn.' },
                    comment: '角を端へ出すなら、８六を通り過ぎて９五まで進みます。８六で止まると、飛車の邪魔になります。',
                    commentEn: 'To help from the edge, the bishop needs to go through 8f to 9e. Stopping on 8f blocks the rook.',
                  },
                  {
                    kind: 'deviation',
                    slip: [2],
                    moves: '8d8c+ 7b8c 8h8c+ 8b8c',
                    punishNote: '今は銀が８三のと金を取り、飛車が銀の後ろに控えています。すぐに成ると、歩を失います。',
                    punishNoteEn: 'The silver can take the promoted pawn on 8c. Gote’s rook stands behind the silver, ready to take back.',
                    notes: {
                      0: '▲８三歩成。銀が近づく前と同じつもりで成ってしまいました。',
                      1: '△同銀。飛車を動かさずに、と金を取れます。',
                      2: 'さらに▲同飛成と銀を取るのも失敗です。成っても、すぐ後ろに後手の飛車がいます。',
                      3: '△同飛。後手が龍を取り、持ち駒に飛車が加わりました。',
                    },
                    notesEn: {
                      0: '▲8三歩成 ignores the new defender.',
                      1: '△同銀 takes the promoted pawn and leaves the rook in place.',
                      2: '▲同飛成 makes a second mistake. The rook takes a silver and promotes, but Gote’s rook is just one square away.',
                      3: '△同飛 takes the dragon. Gote gets a rook in hand.',
                    },
                    comment: '銀が８三に来たところで止めれば、失うのは歩だけです。そこで取り返すと、飛車まで渡してしまいます。',
                    commentEn: 'Stopping after the silver takes costs a pawn. Taking the silver in return costs the rook too.',
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        kind: 'alt',
        moves: '4d4e 4f4e 5d5e 5f5e 2b5e 5h4g',
        asks: {
          1: '後手は角の通り道を開き直しに来ました。この日のために用意した駒を使ってください。',
          3: '中央でも歩がぶつかりました。取ったあとの角の行き先も見て決めてください。',
          5: '後手の角が中央に出てきました。玉の近くへ入られないように、守りの駒を一つ動かしてください。',
        },
        asksEn: {
          1: 'Gote wants to reopen the bishop line. Use what you prepared for this moment.',
          3: 'Pawns meet in the center too. Decide after looking at where Gote’s bishop could go.',
          5: 'Gote’s bishop has come to the center. Move one defender so that it cannot get near your king.',
        },
        notes: {
          0: '△４五歩と、すぐに角の通り道を開いてきました。先手が▲４六歩と備えたところです。',
          1: '▲同歩で一歩得します。４五を先に見張っておいた効果です。',
          2: '△５五歩。後手は中央の歩も渡して、角を前へ出そうとします。',
          3: '▲同歩と取ります。角に取り返されても、差し引きで一歩多く持っています。',
          4: '△同角。角が中央に出て、４六や３七をにらみます。',
          5: '▲４七金。４六を金で守り、角が玉の近くへ入る道を閉じます。',
        },
        notesEn: {
          0: '△4五歩 opens the bishop line right away, exactly where Sente prepared with ▲4六歩.',
          1: '▲同歩 wins a pawn, because 4e was already being watched.',
          2: '△5五歩. Gote gives up a center pawn as well to bring the bishop forward.',
          3: '▲同歩 takes. Even if the bishop recaptures, Sente is still a pawn ahead.',
          4: '△同角. The bishop stands in the center and eyes 4f and 3g.',
          5: '▲4七金 guards 4f and closes the bishop’s path toward the king.',
        },
        comment:
          '一歩得のまま、玉の守りも崩れていません。前へ出た後手の角は、歩や銀で追う目標になります。次は▲６七銀と中央へ銀を出し、角を追いながら駒を前へ進めます。',
        commentEn:
          'Sente is a pawn ahead and the castle is intact. Gote’s advanced bishop is now something to chase. Next, bring the silver to 6g and gain ground while the bishop runs.',
      },
    ],
  },
]
