const fourthFileRook = [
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
                  3: '８筋に後手の駒がいません。途中で止まらず、いちばん奥まで攻め込んでください。',
                },
                asksEn: {
                  1: 'Your bishop has been taken. Look at what you left standing behind it.',
                  3: 'There is nothing of Gote’s on the eighth file. Go all the way in.',
                },
                notes: {
                  0: '△同飛と角を取ってきました。角の後ろに先手の飛車がいることを忘れています。',
                  1: '▲同飛で飛車を取り返します。角を飛車と交換した上に、８筋も空きました。',
                  2: '△７四歩。８筋を受ける駒が足りず、桂に道を作るくらいしかありません。',
                  3: '▲８一飛成で桂を取り、龍を作りました。龍は飛車に斜め一歩の動きが加わった、強い駒です。',
                },
                notesEn: {
                  0: '△同飛 takes the bishop, forgetting that Sente’s rook stands behind it.',
                  1: '▲同飛 takes back. Sente has swapped a bishop for a rook, and the file is now empty.',
                  2: '△7四歩. Gote has little to defend the eighth file with and only makes a path for the knight.',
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
                  0: '△７四歩。桂を使う準備ですが、８筋はそのままです。',
                  1: '▲８四歩。次に８三で「と金」になります。成った歩は、金と同じ動きができます。',
                  2: '△７三桂。桂は逃げましたが、歩は止まりません。',
                  3: '▲８三歩成。と金が８二の飛車に当たります。飛車で取られても、８八の飛車で取り返せます。',
                },
                notesEn: {
                  0: '△7四歩 prepares the knight but does nothing about the eighth file.',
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

export default {
  id: 'shikenbisha-vs-ibisha--sente',
  title: '先手四間飛車：美濃囲いから８筋へ飛車を回す',
  titleEn: 'Sente Fourth File Rook: Build Mino, Then Move the Rook to the Eighth File',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'ibisha',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '先手四間飛車の美濃と向かい飛車への転換という標準的な構想を、新ペタショック定跡（MIT）の候補手と照合。角で歩を取り返し、桂の頭を攻めるまでの手順と、後手が受けを誤る枝をエンジンで検証して独立に構成し、説明を新しく執筆。',
  goalFormation:
    '先手は玉２八・銀３八・金５八の美濃に囲い、飛車を６八から８八へ振り直す。８筋の歩を角で取り返し、金を５七へ上げて中央を支えたあと、７筋の歩で後手の桂を取る。',
  goalLabel: '７筋の歩で、前へ出た桂を取る',
  ideas: [
    {
      ja: '長く伸びた相手の歩は、攻めの足場であると同時に狙い目です。相手の角道が閉じているのを確かめたら、その筋に飛車を移し、こちらの歩をぶつけます。',
      en: 'A pawn that has run far up the board gives them a foothold, but it is also a target. Check that their bishop line is closed, move your rook to that file, and push your own pawn into it.',
    },
    {
      ja: '飛車が向かい合う筋では、間の駒を動かす前に、飛車を取られないかを見ます。自分の飛車に守りがあれば、間の駒を取った相手の飛車を取り返せます。',
      en: 'When two rooks face each other, check your rook before you move the piece between them. If the enemy rook captures that piece instead, your rook behind it can take back.',
    },
    {
      ja: '桂は前へしか跳べません。相手の桂が上がってきたら、その前の歩を交換し、空いたマスに歩を打って桂を攻めます。',
      en: 'A knight can only jump forward. When theirs comes up, trade the pawn in front of it and drop your own pawn on the empty square to attack it.',
    },
  ],
  goalSfen: 'l5gnl/1r1s2kb1/p3sg1p1/2Ppppp1p/1ppP5/P3PP3/3SG1PPP/1R1B2SK1/LN3G1NL w Np 1',
  rootComment:
    '四間飛車は、飛車を左から四つ目の筋へ動かし、空いた側に玉を囲う戦法です。後手は８筋の歩を伸ばして攻めてきます。先手は玉を安全にしてから、その８筋へ飛車を回し、伸びてきた歩を逆に狙います。',
  rootCommentEn:
    'Fourth File Rook moves the rook to the fourth file from its own left and castles the king on the side the rook left. Gote attacks by running a pawn down the eighth file. Sente first makes the king safe, then swings the rook to that same file and turns the advanced pawn into a target.',
  line: {
    moves: '7g7f',
    notes: {
      0: '▲７六歩で角の通り道を開きます。角が動けるようになり、後で８筋を守りに行けます。',
    },
    notesEn: {
      0: '▲7六歩 opens the bishop’s line. The bishop can now move and will help guard the eighth file.',
    },
    branches: [
      {
        kind: 'main',
        moves: '8c8d 6g6f',
        asks: {
          1: '後手も角の通り道を開けると、すぐ角交換になります。それを先に防いでください。',
        },
        asksEn: {
          1: 'If Gote opens the bishop line too, the bishops can be traded at once. Prevent that in advance.',
        },
        notes: {
          1: '▲６六歩で角の通り道を閉じます。角交換がないので、ゆっくり玉を囲えます。',
        },
        notesEn: {
          1: '▲6六歩 closes the line again. Without a bishop trade to fear, Sente has time to castle.',
        },
        branches: [
          {
            kind: 'main',
            moves: '8d8e',
            notes: {
              0: '△８五歩は、次に△８六歩とぶつけて飛車の前を開く狙いです。',
            },
            notesEn: {
              0: '△8五歩 prepares △8六歩, which would open the file in front of Gote’s rook.',
            },
            branches: [
              {
                kind: 'main',
                moves: '8h7g',
                asks: {
                  0: '後手は次に８筋の歩をぶつけてきます。その場所を見張れる駒を動かしてください。',
                },
                asksEn: {
                  0: 'Gote is about to push the eighth-file pawn into yours. Move a piece so that it watches the point of contact.',
                },
                notes: {
                  0: '▲７七角で８六を守ります。後手の飛車が歩を取りに出てきたら、角で取れます。',
                },
                notesEn: {
                  0: '▲7七角 guards 8f. If Gote’s rook comes there to take a pawn, the bishop can capture it.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '3c3d 2h6h',
                    notes: {
                      1: '▲６八飛で四間飛車です。６六の歩を後ろから支え、右側に玉を囲う場所を空けます。',
                    },
                    notesEn: {
                      1: '▲6八飛 is Fourth File Rook. It backs the pawn on 6f and frees the right side for the king.',
                    },
                    branches: fourthFileRook,
                  },
                  {
                    kind: 'alt',
                    slip: [0, 2],
                    moves: '8e8f 8g8f 8b8f 7g8f',
                    asks: {
                      1: '後手がもう歩をぶつけてきました。角を今の場所に残したまま応じてください。',
                      3: '飛車が歩を取りに出てきました。直前に動かした駒の利きを思い出してください。',
                    },
                    asksEn: {
                      1: 'Gote pushes the pawn into you already. Answer it and leave your bishop where it is.',
                      3: 'The rook has come out to take a pawn. Remember what your last move was guarding.',
                    },
                    notes: {
                      0: '△８六歩と、すぐに飛車の前を開きに来ました。▲７七角が８六に利いているのを見落としています。',
                      1: '▲同歩。歩で取り、角は８六を見張り続けます。',
                      2: '△同飛で歩を取り返しましたが、そこは角の利きの中です。',
                      3: '▲同角で飛車を取りました。一枚の角が、受けと罠の両方をこなしました。',
                    },
                    notesEn: {
                      0: '△8六歩 rushes to open the file, missing that the bishop on 7g covers 8f.',
                      1: '▲同歩 takes with the pawn, so the bishop keeps watching 8f.',
                      2: '△同飛 regains the pawn on a square the bishop controls.',
                      3: '▲同角 wins the rook. One bishop move served as both a defense and a trap.',
                    },
                    comment:
                      '飛車を丸ごと得しました。攻めを急がず、角を７七へ戻して玉を囲います。後手陣に飛車を打つのは、自分の玉が安全になってからで間に合います。',
                    commentEn:
                      'Sente has won a whole rook. There is no need to rush. Bring the bishop back to 7g and castle first. There will be time to drop the rook in Gote’s camp once the king is safe.',
                  },
                ],
              },
              {
                kind: 'deviation',
                moves: '2h6h 8e8f 8g8f 8b8f',
                punishNote: '先に飛車を振ると、８六を守る駒がいません。後手の飛車が前へ出て、次に８七で成る狙いができます。先に▲７七角です。',
                punishNoteEn: 'If the rook swings first, nothing guards 8f. Gote’s rook comes forward and threatens to promote on 8g. Play ▲7七角 first.',
                notes: {
                  0: '▲６八飛と、囲いを急いで飛車を振りました。８筋の受けがまだありません。',
                  1: '△８六歩。後手はすぐに飛車の前を開きます。',
                  2: '▲同歩と取るしかありませんが、これで飛車の道が開きます。',
                  3: '△同飛。次に８七へ成り込み、８八の角を取る狙いです。',
                },
                notesEn: {
                  0: '▲6八飛 swings the rook in a hurry, before the eighth file is guarded.',
                  1: '△8六歩. Gote opens the file at once.',
                  2: '▲同歩 is forced, and it clears the way for the rook.',
                  3: '△同飛. The rook threatens to promote on 8g and attack the bishop on 8h.',
                },
                comment: '順番を入れ替えるだけで、受かる形が崩れました。相手の歩が五段目まで来たら、まずその前を守ります。',
                commentEn:
                  'Changing the order was enough to ruin the defense. When the enemy rook pawn reaches the middle of the board, guard the square in front of it first.',
                branches: [
                  {
                    kind: 'deviation',
                    moves: 'P*8g 8f8g+',
                    punishNote: '８七の歩を守る駒がないので、そのまま取られて龍を作られます。受けるなら▲７八金で８七を守ります。',
                    punishNoteEn: 'Nothing protects the pawn on 8g, so the rook takes it and becomes a dragon. The way to defend is ▲7八金, which guards 8g.',
                    notes: {
                      0: '▲８七歩と打ちたくなりますが、８八の角は真上のマスを守れません。',
                      1: '△同飛成。龍ができて、目の前の角にも当たっています。',
                    },
                    notesEn: {
                      0: '▲8七歩 looks natural, but the bishop on 8h does not cover the square in front of it.',
                      1: '△同飛成. Gote has a dragon, and it attacks the bishop right in front of it.',
                    },
                    comment: '歩を打って受けるときは、その歩を守る駒が必要です。',
                    commentEn: 'A pawn dropped as a shield needs a piece behind it that protects it.',
                  },
                ],
              },
            ],
          },
          {
            kind: 'alt',
            moves: '3c3d 2h6h 8d8e 8h7g',
            notes: {
              0: '△３四歩と、８筋より先に角の道を開けてきました。',
              1: '▲６八飛と、すぐに飛車を振ります。６六の歩が角の交換を防いでいます。８筋の歩が五段目に来たら、角で受けます。',
              2: '△８五歩と、次に△８六歩を狙ってきました。',
              3: '▲７七角と上がり、８六を守ります。順番は違っても、いつもの形に戻りました。',
            },
            notesEn: {
              0: '△3四歩 opens the bishop’s line before going on with the eighth file.',
              1: '▲6八飛 swings the rook at once, because the pawn on 6f already stops the bishop trade. When the pawn reaches 8e, the bishop will answer.',
              2: '△8五歩 plans to push on to 8f.',
              3: '▲7七角 guards 8f. The order was different, but this is the usual shape again.',
            },
            asks: {
              1: '角の交換は、もう歩が止めています。この間に、四間飛車の形を作ってください。',
              3: '８筋の歩が伸びてきました。次に進みたいマスを見張ってください。',
            },
            asksEn: {
              1: 'Your pawn already stops the bishop trade. Use the time to set up Fourth File Rook.',
              3: 'The eighth-file pawn is coming. Guard the square it wants next.',
            },
            branches: fourthFileRook,
          },
        ],
      },
      {
        kind: 'alt',
        moves: '3c3d 6g6f 8c8d 2h6h 8d8e 8h7g',
        notes: {
          0: '△３四歩と、角の道を開けてきました。角どうしが向かい合います。',
          1: '▲６六歩と、すぐに角の道を閉じます。交換されずに、落ち着いて飛車を振れます。',
          2: '△８四歩と、飛車の前の歩も突いてきました。',
          3: '▲６八飛で四間飛車です。飛車が６六の歩を後ろから支えます。',
          4: '△８五歩と、次に△８六歩を狙ってきました。',
          5: '▲７七角と上がり、８六を守ります。順番は違っても、いつもの形に戻りました。',
        },
        notesEn: {
          0: '△3四歩 opens the bishop’s line, and the two bishops face each other.',
          1: '▲6六歩 closes the line at once, so the rook can be moved without a bishop trade.',
          2: '△8四歩 also starts the pawn in front of the rook.',
          3: '▲6八飛 is Fourth File Rook. The rook backs the pawn on 6f.',
          4: '△8五歩 plans to push on to 8f.',
          5: '▲7七角 guards 8f. The order was different, but this is the usual shape again.',
        },
        asks: {
          1: '角どうしが向かい合いました。間に歩を一枚はさんで、交換を止めてください。',
          3: '角の道は閉じました。次は、その歩を後ろから支えてください。',
          5: '８筋の歩が伸びてきました。次に進みたいマスを見張ってください。',
        },
        asksEn: {
          1: 'The bishops face each other. Put a pawn between them and stop the trade.',
          3: 'The line is closed. Now support that pawn from behind.',
          5: 'The eighth-file pawn is coming. Guard the square it wants next.',
        },
        branches: fourthFileRook,
      },
    ],
  },
}
