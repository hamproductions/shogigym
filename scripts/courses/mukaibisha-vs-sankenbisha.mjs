export default {
  id: 'mukaibisha-vs-sankenbisha',
  title: '向かい飛車対三間飛車：支えをそろえて飛車を交換する',
  titleEn: 'Opposing Rook vs Third File Rook: Get Support, Then Trade Rooks',
  myStrategy: 'mukaibisha',
  opponentStrategy: 'sankenbisha',
  mySide: 'sente',
  userSide: 'sente',
  source: '基本形をもとに、やねうら王の新ペタショック定跡（MIT）の候補手とエンジン検証で手順を構成。解説はこのアプリのために書き下ろし。',
  goalFormation:
    '先手は桂を７七へ、金を５八へそろえてから８筋で歩をぶつけ、飛車を交換した。最後に取った桂が８五に進み、角６六と一緒に後手陣の８筋と９筋を狙う。',
  goalLabel: '支えをそろえてから飛車を交換する',
  ideas: [
    {
      ja: '飛車どうしが同じ筋で向き合ったら、歩をぶつける前に、最後に取り返すのがどちらかを数えます。桂など二枚目の支えがないと、先に出た飛車がただで取られます。',
      en: 'When the rooks face each other on one file, count who recaptures last before you push. Without a second supporter such as a knight, the rook that comes out first is lost for nothing.',
    },
    {
      ja: '飛車を交換する前に、玉から離れている金を玉のほうへ寄せます。交換すると相手も飛車を打てるので、離れた金は最初に狙われます。',
      en: 'Before you trade rooks, move a stray gold toward your king. After the trade they can drop a rook too, and a piece standing alone is the first thing they hit.',
    },
    {
      ja: '相手の飛車があなたの飛車の正面へ戻ってきたら、急いで歩をぶつけてくるのを待っています。玉の逃げ道を作り、角と桂を攻めに加えながら、こちらも待ちます。',
      en: 'When their rook comes back to face yours, they are hoping you rush the pawn push. Wait too, with useful moves: an escape square for the king, then the bishop and knight into the attack.',
    },
    {
      ja: '歩を一枚損したと気づいたら、取り返すマスに相手の大駒が利いていないかを先に見ます。小さな損を消そうとして飛車を失うより、一歩損のまま駒を立て直すほうが戦えます。',
      en: 'When you notice you have lost a pawn, check whether a big piece covers the square before you take back. A pawn down with your pieces in order is still a game; a rook down is not.',
    },
  ],
  goalSfen: 'ln3g1nl/1r2gskb1/p2pp2p1/1Pps1pp1p/1N7/2PBP3P/P2P1PPP1/3SG1SK1/L4G1NL w Rp 1',
  rootComment:
    '先手は８筋に飛車を置き、後手の飛車と正面から向き合います。歩をぶつけると飛車どうしが取り合いになるので、勝つのは最後に取り返せる側です。桂と金をそろえるまで待ち、支えができた瞬間に仕掛けてください。',
  rootCommentEn:
    'Sente puts the rook on the eighth file, face to face with Gote’s rook. Once pawns clash there, the rooks can take each other, and the side that captures last comes out ahead. Wait until the knight and gold are in place, then strike the moment there is enough support.',
  line: {
    moves: '7g7f 3c3d 8h7g',
    notes: {
      0: '▲７六歩。角の前を開けます。角はすぐ一つ前へ出て、飛車に場所をゆずります。',
      1: '△３四歩。後手も角の前を開けました。',
      2: '▲７七角。飛車が入る８八を空けました。ここで角を交換されても、８九の桂で取り返せます。',
    },
    notesEn: {
      0: '▲7六歩 opens the bishop. It will step forward soon and leave its square to the rook.',
      1: '△3四歩 opens Gote’s bishop too.',
      2: '▲7七角 empties 8h for the rook. If the bishops are traded here, the knight on 8i takes back.',
    },
    branches: [
      {
        kind: 'main',
        moves: '4c4d 2h8h 8b7b 5i4h 7a6b 4h3h 5a4b 3h2h 4b3b 3i3h 3a4b 8g8f',
        notes: {
          0: '△４四歩。後手は歩で角の道を止め、交換を避けました。',
          1: '▲８八飛。８筋の歩の後ろに飛車を置きます。相手の飛車がいる筋で正面から戦う、向かい飛車です。',
          2: '△７二飛。後手の飛車は一つ横へ動きました。７筋の歩を攻めに使うつもりです。',
          3: '▲４八玉。左側で戦いが始まるので、玉は飛車から離れた側へ移します。',
          5: '▲３八玉。囲いの場所まであと一マスです。飛車の近くから、もう一つ遠ざかります。',
          7: '▲２八玉。戦いになる７筋と８筋から、いちばん遠い場所に着きました。',
          9: '▲３八銀。玉の横を銀でふさぎます。８筋で飛車が交換されても、横からすぐには攻め込まれません。',
          11: '▲８六歩。角と飛車が守るマスへ歩を進めました。次は▲８五歩と伸ばし、攻める場所を広げます。',
        },
        notesEn: {
          0: '△4四歩 closes the diagonal with a pawn to avoid a bishop trade.',
          1: '▲8八飛 goes behind the eighth-file pawn. Fighting head-on on the enemy rook’s file is called Opposing Rook.',
          2: '△7二飛 steps one file across and plans to use the seventh-file pawn.',
          3: '▲4八玉. The fight will start on the left, so the king moves to the side away from the rook.',
          5: '▲3八玉 is one step short of the castle square, further from the rook’s side.',
          7: '▲2八玉 reaches the place furthest from the seventh and eighth files.',
          9: '▲3八銀 closes the side of the king. If rooks are traded on the eighth file, there is no quick way in from the side.',
          11: '▲8六歩 steps onto a square that both the bishop and the rook guard. ▲8五歩 comes next to gain room for the attack.',
        },
        asks: {
          1: '角が前に出て、その後ろが空きました。８筋の歩を後ろから押せる強い駒を置いてください。',
          9: 'あとで飛車の交換が起こりそうです。その前に、玉の横をふさいでください。',
          11: '玉の囲いができました。角と飛車の力が重なるマスから、攻めの準備を始めてください。',
        },
        asksEn: {
          1: 'The bishop has moved up and left a space behind it. Put a strong piece there to push the eighth-file pawn.',
          9: 'Rooks may be traded later. Before that happens, close the side of your king.',
          11: 'Your king is castled. Start the attack on the square where your bishop and rook both reach.',
        },
        branches: [
          {
            kind: 'main',
            slip: true,
            moves: '8c8d',
            notes: {
              0: '△８四歩。▲８五歩と伸びてきたら、歩で取れるようにしました。でも、後手の飛車はまだ７筋にいます。',
            },
            notesEn: {
              0: '△8四歩 is ready to take if the pawn comes to 8e. But Gote’s rook is still on the seventh file.',
            },
            branches: [
              {
                kind: 'main',
                moves: '7i6h 7b8b',
                notes: {
                  0: '▲６八銀。左の銀で角の後ろを支えます。ただ、後手の飛車が正面にいない今は、すぐ▲８五歩と攻めるほうが厳しい手です。',
                  1: '△８二飛。飛車が戻り、８筋で向き合いました。歩がなくなれば、飛車どうしが取り合える形です。',
                },
                notesEn: {
                  0: '▲6八銀 supports the bishop from behind and builds slowly. While Gote’s rook is away, striking at once with ▲8五歩 is even stronger.',
                  1: '△8二飛 comes back, and the rooks face each other. If the pawns disappear, either rook can take the other.',
                },
                asks: {
                  0: 'ここではゆっくり組む形を選びます。まだ働いていない駒で角の後ろを支え、真ん中にも近づけてください。',
                },
                asksEn: {
                  0: 'Here you choose to build slowly. Use a piece that is not working yet to support your bishop from behind and to get closer to the center.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '1g1f',
                    notes: {
                      0: '▲１六歩。玉の逃げ道を作りながら待ちます。今８五でぶつけると、取り返す駒が飛車だけなので損をします。',
                    },
                    notesEn: {
                      0: '▲1六歩 makes an escape square for the king and waits. A clash on 8e now would lose, because only the rook could take back.',
                    },
                    asks: {
                      0: '今８筋でぶつけると、取り返せるのは飛車だけです。攻めを待ち、端に玉の逃げ道を作ってください。',
                    },
                    asksEn: {
                      0: 'If you clash on the eighth file now, only your rook can take back. Wait, and give your king a way out at the edge.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '1c1d 5g5f 7c7d 7g6f',
                        notes: {
                          1: '▲５六歩。真ん中の歩を進め、５七に駒が動ける場所を作ります。桂を使う準備ができるまで、役に立つ手で待ちます。',
                          2: '△７四歩。銀が７三へ上がる場所を作りました。',
                          3: '▲６六角。８四と４四の歩を、二本の斜めの道でにらみます。７七も空き、桂が跳ねられるようになりました。',
                        },
                        notesEn: {
                          1: '▲5六歩 advances in the center and gives the pieces room on 5g. Until the knight is ready, Sente waits with useful moves.',
                          2: '△7四歩 makes room for a silver on 7c.',
                          3: '▲6六角 looks at the pawns on 8d and 4d along two diagonals. It also leaves 7g free for the knight.',
                        },
                        asks: {
                          3: '桂を攻めに使いたいのに、行き先を別の駒がふさいでいます。その駒を、後手の歩をにらめるところへ移してください。',
                        },
                        asksEn: {
                          3: 'You want to use the knight, but another piece stands on its square. Move that piece to where it stares at Gote’s pawns.',
                        },
                        branches: [
                          {
                            kind: 'main',
                            moves: '6b7c 8i7g 7c6d',
                            notes: {
                              0: '△７三銀。角に狙われた８四の歩を、銀でも守りました。',
                              1: '▲７七桂。８五を守る二枚目の駒です。飛車が取られても、桂で取り返せるようになりました。',
                              2: '△６四銀。真ん中へ出ようとしていますが、８四の守りからは離れました。',
                            },
                            notesEn: {
                              0: '△7三銀 adds a guard to the pawn on 8d, which the bishop attacks.',
                              1: '▲7七桂 is the second piece to cover 8e. If the rook is taken there, the knight can take back.',
                              2: '△6四銀 heads for the center but stops guarding the pawn on 8d.',
                            },
                            asks: {
                              1: '８五で駒を取り合ったとき、飛車だけに頼らない形を作ります。二枚目の支えを用意してください。',
                            },
                            asksEn: {
                              1: 'Prepare for captures on 8e without relying on the rook alone. Bring in a second supporter.',
                            },
                            branches: [
                              {
                                kind: 'main',
                                moves: '6i5h 6a5b 8f8e 8d8e 8h8e 8b8e 7g8e R*8b P*8d',
                                notes: {
                                  0: '▲５八金左。一枚だけ離れていた金を玉へ寄せます。飛車を交換したあと、奥に飛車を打たれても金を取られません。',
                                  1: '△５二金右。後手も金を玉へ寄せました。ただし、８五を守る駒は増えていません。',
                                  2: '▲８五歩。支えがそろったので仕掛けます。８五に届く駒は、先手が飛車と桂の二枚、後手は飛車だけです。',
                                  3: '△同歩。後手は歩を取りました。',
                                  4: '▲同飛。飛車から先に行きます。支えのない形なら大損ですが、今は後ろに桂がいます。',
                                  5: '△同飛。後手は飛車を取りました。',
                                  6: '▲同桂。最後に取ったのは先手です。飛車どうしの交換になり、桂も前線へ跳ねました。',
                                  7: '△８二飛。後手は持った飛車をすぐ打って、８筋を守りました。',
                                  8: '▲８四歩。６六の角が後ろで支えています。打ったばかりの飛車の前をふさぎ、敵陣のすぐ前に攻めの足場ができました。',
                                },
                                notesEn: {
                                  0: '▲5八金左 brings the stray gold to the king. After a rook trade, a rook dropped behind Sente’s lines will find no gold to take.',
                                  1: '△5二金右. Gote also moves a gold to its king, but nothing new guards 8e.',
                                  2: '▲8五歩 strikes, now that the support is ready. Sente has two pieces that reach 8e, the rook and the knight. Gote has only the rook.',
                                  3: '△同歩 takes the pawn.',
                                  4: '▲同飛. The rook goes first. Without support this would lose it for nothing, but now the knight stands behind.',
                                  5: '△同飛 takes the rook.',
                                  6: '▲同桂. Sente captured last. The rooks are traded, and the knight has jumped to the front.',
                                  7: '△8二飛 drops Gote’s new rook at once to guard the eighth file.',
                                  8: '▲8四歩 is supported by the bishop on 6f. It shuts in the rook Gote dropped and gives Sente a foothold right in front of the camp.',
                                },
                                asks: {
                                  0: '飛車を交換すると、後手も飛車を打てるようになります。その前に、離れている守りの駒を玉へ寄せてください。',
                                  2: '歩がぶつかるマスに届く駒を、両方の側で数えてください。先手のほうが多ければ、仕掛ける時です。',
                                  4: '歩を取られました。桂が後ろで支えています。どちらの駒から先に行けば、飛車どうしの交換になりますか？',
                                  6: '飛車を取られましたが、数えたとおりです。最後の一枚で取り返してください。',
                                  8: '後手は飛車を打って守りました。その飛車を、いちばん安い駒で困らせてください。',
                                },
                                asksEn: {
                                  0: 'After a rook trade, Gote can drop a rook too. Before that, bring your stray defender to the king.',
                                  2: 'Count the pieces on both sides that reach the square where the pawns will meet. If you have more, it is time to strike.',
                                  4: 'Your pawn was taken, and the knight supports you from behind. Which piece should go first so that the rooks are traded?',
                                  6: 'Your rook was taken, as you counted. Take back with your last supporter.',
                                  8: 'Gote dropped the rook to defend. Trouble it with your cheapest piece.',
                                },
                                comment:
                                  '数えてから仕掛けたので、最後に取ったのは先手でした。次は持ち駒の飛車を後手陣へ打ちます。もし後手の桂が７三にいたら、８五に届く駒が同じ数になるので、もう一度数え直します。',
                                commentEn:
                                  'Sente counted first, so Sente captured last. Next, drop the captured rook into Gote’s camp. If Gote’s knight had been on 7c, both sides would have two pieces reaching 8e, and the count would start again.',
                              },
                              {
                                kind: 'deviation',
                                moves: '8f8e 8d8e 8h8e 8b8e 7g8e R*8i R*8d 8i6i+',
                                punishNote:
                                  '桂の支えはできましたが、６九の金が離れたままです。飛車を交換すると△８九飛と打たれ、金を取られて龍を作られます。先に金を玉へ寄せます。',
                                punishNoteEn:
                                  'The knight supports 8e now, but the gold on 6i stands alone. After the rook trade, △8九飛 hits it and becomes a dragon. Bring the gold to the king first.',
                                notes: {
                                  0: '▲８五歩。支えの数は足りていますが、自分の陣の用意が一手遅れています。',
                                  2: '▲同飛。桂が後ろにいるので、飛車どうしを交換できます。',
                                  4: '▲同桂。飛車の交換まではうまくいきました。',
                                  5: '△８九飛。空いた８筋の奥へ飛車を打ち、横に並ぶ金を狙いました。',
                                  6: '▲８四飛。先手も飛車を打ち返しましたが、金の守りには間に合いません。',
                                  7: '△６九飛成。金をただで取り、先手玉の横に龍（成った飛車）ができました。',
                                },
                                notesEn: {
                                  0: '▲8五歩. There is enough support, but Sente’s own camp is one move behind.',
                                  2: '▲同飛. With the knight behind it, the rook can offer the trade.',
                                  4: '▲同桂. The rook trade itself went well.',
                                  5: '△8九飛 drops the rook deep on the open file and aims sideways at the gold.',
                                  6: '▲8四飛 drops a rook in return, but that does not save the gold.',
                                  7: '△6九飛成 takes the gold for free and leaves a dragon, a promoted rook, beside Sente’s king.',
                                },
                                comment: '駒の交換は、交換したあとに打ち込まれる場所まで見て決めます。金を寄せる一手で、同じ攻めが成功に変わります。',
                                commentEn: 'Judge a trade by what can be dropped afterwards. One move with the gold turns the same attack into a success.',
                              },
                            ],
                          },
                          {
                            kind: 'alt',
                            slip: [0, 4],
                            moves: '4d4e 6f2b+ 3b2b B*5e 4b3c 5e8b+',
                            notes: {
                              0: '△４五歩。後手は角の道を開け、６六の角に自分の角をぶつけてきました。',
                              1: '▲２二角成。交換に応じます。玉で取らせるのが狙いです。',
                              2: '△同玉。玉が２二に引き出されました。飛車は８二にいます。',
                              3: '▲５五角。右上は２二の玉、左上は８二の飛車です。王手と飛車取りを同時にかけました。',
                              4: '△３三銀。後手は王手を止めるしかありません。',
                              5: '▲８二角成。飛車をただで取り、馬（成った角）もできました。',
                            },
                            notesEn: {
                              0: '△4五歩 opens the diagonal and points Gote’s bishop at the one on 6f.',
                              1: '▲2二角成 accepts the trade, because the king will have to take back.',
                              2: '△同玉. The king has been pulled to 2b, and the rook is on 8b.',
                              3: '▲5五角 looks at the king on 2b one way and the rook on 8b the other: check and an attack on the rook at once.',
                              4: '△3三銀 has to stop the check.',
                              5: '▲8二角成 takes the rook for free and makes a horse, a promoted bishop.',
                            },
                            asks: {
                              1: '角どうしがぶつかりました。交換したら、後手はどの駒で取り返しますか？その駒が動く場所を考えてください。',
                              3: '玉と飛車が、どちらも真ん中から斜めの先にいます。両方に届く場所を探してください。',
                              5: '後手は王手を止めました。もう一つの獲物を取ってください。',
                            },
                            asksEn: {
                              1: 'The bishops face each other. If you trade, which piece takes back, and where does it end up?',
                              3: 'The king and the rook both lie on diagonals from the middle of the board. Find the square that reaches both.',
                              5: 'Gote stopped the check. Take the other prize.',
                            },
                            comment: '飛車を丸ごと得しました。角の交換では、取り返した駒がどこへ動くかまで見ると、こうした両取りが見つかります。',
                            commentEn:
                              'Sente has won a whole rook. When bishops are traded, look at where the recapturing piece lands: that is how double attacks like this appear.',
                          },
                        ],
                      },
                      {
                        kind: 'alt',
                        slip: [0, 2],
                        moves: '8d8e 8f8e 8b8e 8h8e',
                        notes: {
                          0: '△８五歩。待ちきれずに、後手から歩をぶつけてきました。',
                          1: '▲同歩。後ろに飛車がいるので安心して取れます。',
                          2: '△同飛。後手は飛車で歩を取り返しました。でも、この飛車を守る駒はありません。',
                          3: '▲同飛。最後に取ったのは先手です。飛車がただで手に入りました。',
                        },
                        notesEn: {
                          0: '△8五歩. Gote cannot wait and clashes first.',
                          1: '▲同歩 takes safely with the rook behind.',
                          2: '△同飛 takes the pawn back with the rook, but nothing protects that rook.',
                          3: '▲同飛. Sente captures last and wins a rook for free.',
                        },
                        asks: {
                          1: '今度は後手から歩をぶつけてきました。そのマスに届く駒を、両方の側で数えてから応じてください。',
                          3: '後手の飛車が前へ出てきました。それを守っている駒があるかを確かめてください。',
                        },
                        asksEn: {
                          1: 'This time Gote pushed first. Count the pieces on both sides that reach that square, then answer.',
                          3: 'Gote’s rook has come forward. See whether anything protects it.',
                        },
                        comment: '向き合った飛車は、支えなしに先に出たほうが取られます。次は８五の飛車を成り込み、２枚の飛車で攻めます。',
                        commentEn:
                          'When rooks face each other, the one that comes out first without support is lost. Next, promote on the eighth file and attack with two rooks.',
                      },
                    ],
                  },
                  {
                    kind: 'deviation',
                    moves: '8f8e 8d8e',
                    notes: {
                      0: '▲８五歩。支えは後ろの飛車だけです。後手の飛車も同じ筋で待っています。',
                      1: '△同歩。後ろに飛車がいるので、後手は安心して取れます。',
                    },
                    notesEn: {
                      0: '▲8五歩. Only the rook stands behind this push, and Gote’s rook waits on the same file.',
                      1: '△同歩. With the rook behind it, Gote takes without worry.',
                    },
                    punishNote: '飛車しか支えのない歩をぶつけると、△同歩のあと安全に取り返せず、歩を損します。',
                    punishNoteEn: 'With only the rook behind it, the push loses a pawn: after △同歩 there is no safe recapture.',
                    comment: '歩を一枚損しました。ここで意地になって飛車で取り返すと、もっと大きな損になります。小さな損で止めるのも大切な判断です。',
                    commentEn:
                      'Sente is down a pawn. Insisting on taking it back with the rook makes the loss much bigger. Stopping at a small loss is a skill too.',
                    branches: [
                      {
                        kind: 'deviation',
                        moves: '8h8e 8b8e',
                        notes: {
                          0: '▲同飛。歩は取り返せますが、この飛車を守る駒がありません。目の前には後手の飛車がいます。',
                          1: '△同飛。守りのない飛車が取られました。後手の飛車は、次に８九の桂も狙っています。',
                        },
                        notesEn: {
                          0: '▲同飛. Sente regains the pawn, but nothing protects this rook, and Gote’s rook is straight ahead.',
                          1: '△同飛. The unprotected rook is taken, and Gote’s rook now eyes the knight on 8i as well.',
                        },
                        comment:
                          '歩を取り返すために、飛車を失いました。７七へ桂を跳ねておけば、８五で飛車を取られても桂で取り返せます。仕掛ける前に「最後に取り返すのは誰か」を数えてください。',
                        commentEn:
                          'Sente lost a rook to win back a pawn. With the knight on 7g first, a rook taken on 8e can be recaptured. Before starting a fight, count who captures last.',
                        punishNote: '▲８五同飛まで進むと、守りのない飛車を後手の飛車に取られます。',
                        punishNoteEn: 'Once the rook recaptures on 8e, Gote’s rook takes it, because nothing protects it.',
                      },
                    ],
                  },
                ],
              },
              {
                kind: 'alt',
                moves: '8f8e 8d8e 8h8e P*8b 8e8h',
                notes: {
                  0: '▲８五歩。後手の飛車が正面にいない今なら、飛車一枚の支えでも仕掛けられます。',
                  1: '△同歩。後手は歩を取りました。',
                  2: '▲同飛。８五に届く後手の駒はありません。安心して取り返せて、歩が持ち駒になりました。',
                  3: '△８二歩。飛車に入られないように、後手は手持ちの歩で受けました。',
                  4: '▲８八飛。追われる前に、元の場所へ戻ります。歩を持ち駒に変え、８筋の道も開きました。',
                },
                notesEn: {
                  0: '▲8五歩. While Gote’s rook is not facing Sente’s, a single supporter is enough to strike.',
                  1: '△同歩 takes the pawn.',
                  2: '▲同飛. No Gote piece reaches 8e, so the rook takes back safely and puts a pawn in hand.',
                  3: '△8二歩 spends Gote’s pawn in hand to keep the rook out.',
                  4: '▲8八飛 goes home before it is chased. Sente has a pawn in hand and an open file.',
                },
                asks: {
                  2: '歩を取られました。そのマスに届く後手の駒があるかを確かめて、取り返してください。',
                  4: '後手は歩を打って受けました。前へ出た駒が追い回される前に、安全な場所へ戻ってください。',
                },
                asksEn: {
                  2: 'Your pawn was taken. See whether any Gote piece reaches that square, then take back.',
                  4: 'Gote dropped a pawn to defend. Bring your advanced piece back to safety before it is chased.',
                },
                comment: '後手の飛車が正面へ戻る前に、歩の交換ができました。同じ▲８五歩でも、向かいに飛車がいるかどうかで結果が変わります。',
                commentEn: 'Sente traded pawns before Gote’s rook came back. The same push ▲8五歩 wins or loses depending on whether a rook stands opposite.',
              },
            ],
          },
          {
            kind: 'alt',
            moves: '7c7d 8f8e 7d7e 8e8d 8c8d 8h8d',
            notes: {
              0: '△７四歩。８筋を受けずに、自分の攻めを急いできました。',
              1: '▲８五歩。じゃまする歩がないので、もう一つ伸ばせます。次は８四でぶつけます。',
              2: '△７五歩。後手は７筋で歩をぶつけてきました。',
              3: '▲８四歩。相手の歩を取るより先に、飛車の筋を破ります。',
              5: '▲同飛。飛車が後手陣のすぐ前まで進みました。８筋を守る後手の駒は、もうありません。',
            },
            notesEn: {
              0: '△7四歩 leaves the eighth file alone and hurries Gote’s own attack.',
              1: '▲8五歩 can go one step further, since no pawn stops it. The next clash is on 8d.',
              2: '△7五歩 clashes pawns on the seventh file.',
              3: '▲8四歩 does not stop to take. It opens the rook’s file first.',
              5: '▲同飛 reaches the edge of Gote’s camp. No Gote piece guards the eighth file any more.',
            },
            asks: {
              1: '後手は８筋を受けていません。今のうちに、攻める場所を広げてください。',
              3: '相手も歩をぶつけてきました。どちらの攻めが先に敵陣へ届くかを比べてください。',
              5: '攻める筋が開きました。敵陣に近づきながら、歩も取り返してください。',
            },
            asksEn: {
              1: 'Gote has not defended the eighth file. Gain more room there while you can.',
              3: 'They have clashed pawns too. Compare whose attack reaches the enemy camp first.',
              5: 'The attacking file is open. Get closer to the enemy camp and win your pawn back.',
            },
            comment: '次は▲８一飛成と桂を取りながら龍を作る狙いです。△８三歩や△８二歩で止められたら、持ち駒の歩を使って攻めを続けます。',
            commentEn:
              'The next threat is ▲8一飛成, taking a knight and making a dragon. If a pawn drop stops it, use Sente’s own pawn in hand to keep attacking.',
          },
        ],
      },
      {
        kind: 'alt',
        slip: [4],
        moves: '2b7g+ 8i7g B*4e 7i7h 4e2g+ 2h2g',
        notes: {
          0: '△同角成。後手はすぐに角を交換してきました。',
          1: '▲同桂。桂で取り返します。攻めに使う桂が、一手得して前へ出ました。',
          2: '△４五角。持ったばかりの角を打ち、２七と６七の二か所で成ろうとしています。',
          3: '▲７八銀。二か所のうち、守りのない６七を銀で守ります。２七はもう飛車が守っています。',
          4: '△２七角成。後手はもう一方へ飛び込みましたが、そこには飛車が利いています。',
          5: '▲同飛。歩一枚と引き換えに、角が手に入りました。',
        },
        notesEn: {
          0: '△同角成 trades bishops at once.',
          1: '▲同桂 takes back with the knight, which gains a free step toward the attack.',
          2: '△4五角 drops the new bishop and wants to promote on 2g or 6g.',
          3: '▲7八銀 guards 6g, the one of the two squares that had no protection. The rook already guards 2g.',
          4: '△2七角成 dives in on the other side, but the rook is watching that square.',
          5: '▲同飛 wins a bishop for a pawn.',
        },
        asks: {
          1: '角を取られました。あとで攻めに使いたい駒を、取り返しながら前へ進めてください。',
          3: '後手の角は二か所で成ろうとしています。守りのないほうを、金は動かさず、８七も一緒に守れる形で受けてください。',
          5: '角が飛び込んできました。そのマスを守っていた駒を思い出してください。',
        },
        asksEn: {
          1: 'Your bishop was taken. Take back with the piece you want in the attack later, so that it moves forward for free.',
          3: 'The bishop wants to promote in two places. One of them is already protected. Guard the other without moving a gold, and cover 8g with the same piece.',
          5: 'The bishop has jumped in. Remember which of your pieces was guarding that square.',
        },
        comment: '角を丸ごと得しました。次は予定どおり飛車を８八へ回します。二か所を狙われたら、守りのないほうだけを受ければ間に合います。',
        commentEn:
          'Sente has won a whole bishop. Next, bring the rook to 8h as planned. When two squares are attacked, it is enough to guard the one that has no protector.',
      },
    ],
  },
}
