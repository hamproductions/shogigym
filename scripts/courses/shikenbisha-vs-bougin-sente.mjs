export default {
  id: 'shikenbisha-vs-bougin--sente',
  title: '先手四間飛車対棒銀：桂と金で取り返す',
  titleEn: 'Sente Fourth File Rook vs Climbing Silver: Recapture with Knight and Gold',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'bougin',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '四間飛車と棒銀の一般的な駒組みを起点に、序盤の候補手はやねうら王の新ペタショック定跡（MIT）を参照。６筋の歩、角交換、飛車と金の取り返し、後手の受け損ないはエンジンで検証して独自に構成し、解説は書き下ろし。',
  goalFormation:
    '先手は６八飛・２八玉・３八銀で後手棒銀を迎え、７筋の歩に６五歩で対応する。桂と金で大駒を取り返したあと、８筋の歩を伸ばして、前へ出ていた後手の銀を取る。',
  goalLabel: '伸びた歩で、攻めてきた銀を取る',
  ideas: [
    {
      ja: '銀を連れた歩がぶつかってきたら、取る前に、取り返す銀がどこまで来るかを見ます。前へ呼び込むだけなら放っておき、別の場所で角道を開きます。',
      en: 'When a pawn backed by a silver makes contact, first see how far the silver comes if you take. If capturing only invites it forward, leave the pawn and open your bishop line elsewhere.',
    },
    {
      ja: '角道を開くと、相手の角にこちらの角が当たります。相手が別の手を指したら角を取り込み、飛車と銀を同時に狙えるマスへ打ちます。',
      en: 'Opening your bishop line attacks their bishop. If they play elsewhere, take it and drop your new bishop where it hits a rook and a silver at once.',
    },
    {
      ja: '飛車が角に狙われたら、逃げる前に、後ろの駒まで取られないかを見ます。取られても取り返せる形にして残すほうが得なことがあります。',
      en: 'When a bishop attacks your rook, see what stands behind it before you run. Sometimes it is better to leave the rook there and make sure you can recapture.',
    },
    {
      ja: '相手が飛車を持ったら、空いたマスだけでなく、そこに利く駒も数えます。金は真後ろには利きますが、斜め後ろには利きません。',
      en: 'When they have a rook in hand, look at the empty squares and at who covers them. A gold covers the square straight behind it but not the diagonal ones.',
    },
  ],
  goalSfen: 'ln1g1gsnl/2r2k3/p2ppp1pp/1P4p2/3P5/2pG5/P1N1PPPPP/6SK1/L1SG3NL w 2BSPrp 1',
  rootComment:
    '四間飛車は、飛車を左から四つ目の筋へ動かす戦法です。後手の棒銀は、銀を飛車の前へまっすぐ進めて、８筋や７筋を破りに来ます。先手は正面で受け止めず、先に玉を囲います。攻めが始まったら角の通り道を開き、駒の交換で反撃します。',
  rootCommentEn:
    'Fourth File Rook moves the rook to the fourth file from its own left. Gote answers with Climbing Silver, marching a silver straight up in front of the rook to break the eighth or seventh file. Sente does not meet it head-on. Castle first, then open the bishop line when the attack starts and hit back through exchanges.',
  line: {
    moves: '7g7f 8c8d 6g6f 3c3d 2h6h 8d8e 8h7g 5a4b 5i4h 7c7d 4h3h 7a7b 3h2h 7b8c 3i3h',
    asks: {
      6: '後手の飛車の前の歩が迫ってきました。８筋の歩交換に備えてください。',
    },
    asksEn: {
      6: 'Gote’s rook pawn has come close. Get ready for the pawn trade on the eighth file.',
    },
    notes: {
      0: '▲７六歩で角の通り道を開きます。角はこのあと８筋の守りにも反撃にも使います。',
      2: '▲６六歩で角の通り道を閉じます。角交換は、玉を囲ってこちらの望む時まで待ちます。',
      4: '▲６八飛で６六の歩を後ろから支えます。後でこの歩を突けば、角と飛車が同時に働きます。',
      6: '▲７七角で８六を守り、△８六歩からの歩交換に備えます。',
      8: '▲４八玉。銀が攻めてくる左側から、玉を遠ざけ始めます。',
      10: '▲３八玉。後手が銀を出す準備をしている間に、もう一歩進めます。',
      12: '▲２八玉。攻められる７筋と８筋からいちばん遠い側に着きました。',
      13: '△８三銀。銀が飛車の前へ出てくる棒銀の始まりです。',
      14: '▲３八銀で玉の隣に銀を置きます。美濃囲いという、横からの攻めに強い囲いの骨組みです。',
    },
    notesEn: {
      0: '▲7六歩 opens the bishop’s line. The bishop will help defend the eighth file now and strike back later.',
      2: '▲6六歩 closes the line. The bishop trade can wait until the king is safe and it suits Sente.',
      4: '▲6八飛 backs the pawn on 6f. When that pawn advances later, bishop and rook come to life together.',
      6: '▲7七角 guards 8f and prepares for the pawn trade that △8六歩 would start.',
      8: '▲4八玉 starts moving the king away from the left side, where the silver will attack.',
      10: '▲3八玉 goes one step further while Gote is still preparing the silver.',
      12: '▲2八玉 reaches the side farthest from the seventh and eighth files.',
      13: '△8三銀. The silver steps out in front of the rook. This is Climbing Silver.',
      14: '▲3八銀 puts a silver beside the king. This is the frame of a Mino castle, which is strong against attacks from the side.',
    },
    branches: [
      {
        kind: 'main',
        moves: '8e8f 8g8f 8c8d',
        asks: {
          1: '歩でも角でも取り返せます。角を持ち場に残し、飛車の前に壁を保つにはどちらで取りますか？',
        },
        asksEn: {
          1: 'A pawn or the bishop can recapture. Which one keeps the bishop at its post and a wall in front of Gote’s rook?',
        },
        notes: {
          0: '△８六歩は、歩を交換して８四を空け、銀の通り道を作る手です。',
          1: '▲同歩。角は７七に残り、８筋には自分の歩の壁ができます。',
          2: '△８四銀。次は△７五歩とぶつけ、▲同歩なら△同銀と前へ出る狙いです。',
        },
        notesEn: {
          0: '△8六歩 trades a pawn to empty 8d and open a path for the silver.',
          1: '▲同歩 leaves the bishop on 7g and keeps a pawn wall on the eighth file.',
          2: '△8四銀. The next idea is △7五歩. After ▲同歩, △同銀 brings the silver to the front.',
        },
        branches: [
          {
            kind: 'main',
            moves: '4i5h',
            asks: {
              0: '後手の銀が出てきました。７筋で戦いが始まる前に、玉の横を固めてください。',
            },
            asksEn: {
              0: 'Gote’s silver has come forward. Strengthen the side of your king before the fight on the seventh file begins.',
            },
            notes: {
              0: '▲５八金で美濃囲いが完成します。大きな駒の交換になる前に固めました。早く攻めたいなら、ここですぐ▲６五歩と突く手も有力です。',
            },
            notesEn: {
              0: '▲5八金 completes the Mino castle before the big pieces are traded. If Sente wants to attack sooner, ▲6五歩 at once is a strong choice too.',
            },
            branches: [
              {
                kind: 'main',
                moves: '7d7e',
                notes: {
                  0: '△７五歩が棒銀の仕掛けです。▲同歩なら△同銀で、銀が前線まで出てきます。',
                },
                notesEn: {
                  0: '△7五歩 is the Climbing Silver break. After ▲同歩 △同銀 the silver reaches the front line.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '6f6e',
                    asks: {
                      0: 'ここで歩を取ると、後手の銀が前へ出てきます。７筋には構わず、角を働かせて反撃してください。',
                    },
                    asksEn: {
                      0: 'Taking this pawn would only bring the silver forward. Leave the seventh file alone and strike back by waking up your bishop.',
                    },
                    notes: {
                      0: '▲６五歩で角の通り道が開き、２二の角に当たります。後手は７筋の攻めを続ける前に、角を何とかしなければなりません。',
                    },
                    notesEn: {
                      0: '▲6五歩 opens the line and attacks the bishop on 2b. Gote has to deal with that before going on with the seventh file.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '2b7g+ 8i7g B*5e B*6f 5e6f 6h6f B*2b',
                        asks: {
                          1: '角を取られ、馬が飛車にも当たっています。取り返しながら、眠っている駒を働かせてください。',
                          3: '角が桂を狙っています。その線をふさぎ、しかも飛車に守ってもらえる場所を探してください。',
                          5: '角がぶつかり、先に取られました。予定通りの駒で取り返してください。',
                        },
                        asksEn: {
                          1: 'Your bishop was taken, and the horse also attacks your rook. Recapture in a way that wakes up a sleeping piece.',
                          3: 'A bishop is attacking your knight. Block its line on a square that your rook protects.',
                          5: 'The bishops met and Gote took first. Recapture with the piece you had planned for this.',
                        },
                        notes: {
                          0: '△７七角成と、後手から角を交換しました。角が成った馬は飛車にも当たるので、すぐ取り返します。',
                          1: '▲同桂で角を取り返し、８九にいた桂も自然に前へ出ました。',
                          2: '△５五角。７七の桂を狙い、反対側では３七の歩もにらんでいます。',
                          3: '▲６六角で桂への線をふさぎ、５五の角にも当てます。６八の飛車が守っているので、取られても取り返せます。',
                          5: '▲同飛で角を取り返し、飛車も前へ出ました。角は、おたがいの持ち駒に一枚ずつあります。',
                          6: '△２二角と打ち、遠くから６六の飛車を狙います。飛車の後ろには７七の桂もいます。',
                        },
                        notesEn: {
                          0: '△7七角成 makes the trade. The horse, a promoted bishop, also attacks the rook, so Sente must recapture at once.',
                          1: '▲同桂 regains the bishop, and the knight from 8i comes into play with the same move.',
                          2: '△5五角 attacks the knight on 7g. On the other side it eyes the pawn on 3g.',
                          3: '▲6六角 blocks the line to the knight and attacks the bishop on 5e. The rook on 6h protects it, so a trade can be answered.',
                          5: '▲同飛 regains the bishop and brings the rook forward. Each side now has one bishop in hand.',
                          6: '△2二角 attacks the rook on 6f from far away. The knight on 7g stands on the same line behind the rook.',
                        },
                        branches: [
                          {
                            kind: 'main',
                            moves: '5h6g 2b6f 6g6f',
                            asks: {
                              0: '飛車が角に狙われました。逃げると後ろの桂が危なくなります。取られても取り返せる形を作ってください。',
                              2: '飛車を取られましたが、準備は済んでいます。落ち着いて取り返してください。',
                            },
                            asksEn: {
                              0: 'The bishop attacks your rook. If it runs, the knight behind it is in danger. Make sure you can recapture instead.',
                              2: 'The rook has been taken, but you prepared for this. Calmly take back.',
                            },
                            notes: {
                              0: '▲６七金で飛車を支えます。飛車を取られても、金が角を取り返しながら前へ出られます。',
                              2: '▲同金。飛車と角の交換になり、先手は角を二枚とも持ち駒にしました。',
                            },
                            notesEn: {
                              0: '▲6七金 supports the rook. If Gote takes it, the gold recaptures the bishop and steps forward.',
                              2: '▲同金. A rook has gone for a bishop, and Sente now holds both bishops in hand.',
                            },
                            comment:
                              '先手は角二枚、後手は飛車を持ちました。先手の玉は美濃囲いの中で、後手の玉は囲いがほとんどありません。次は、飛車だけが支えている８四の銀を狙います。',
                            commentEn:
                              'Sente holds two bishops and Gote holds a rook. Sente’s king is castled, while Gote’s king has hardly any cover. The next target is the silver on 8d, which only the rook protects.',
                            branches: [
                              {
                                kind: 'main',
                                moves: '8b7b 8f8e 7e7f 8e8d',
                                asks: {
                                  1: '後手の飛車が８筋から離れました。その筋に取り残された駒を、小さな駒で攻めてください。',
                                  3: '桂に歩が当たりました。逃げる手と、もっと大きな駒を取る手を比べてください。',
                                },
                                asksEn: {
                                  1: 'Gote’s rook has left the eighth file. Attack the piece it left behind, using a small one of yours.',
                                  3: 'A pawn attacks your knight. Compare saving it with taking something bigger.',
                                },
                                notes: {
                                  0: '△７二飛。７筋へ飛車を回して△７六歩を支えますが、８四の銀を守る駒がいなくなりました。',
                                  1: '▲８五歩と突き、銀に当てます。壁にしていた８筋の歩が、そのまま攻めに使えます。',
                                  2: '△７六歩。後手は銀を逃がさず、７七の桂を取りに来ました。',
                                  3: '▲８四歩で銀を取ります。桂を取られても、銀と桂の交換なら先手の得です。',
                                },
                                notesEn: {
                                  0: '△7二飛 moves the rook to support △7六歩, but now nothing protects the silver on 8d.',
                                  1: '▲8五歩 attacks the silver. The pawn that served as a wall now joins the attack.',
                                  2: '△7六歩. Gote leaves the silver and goes for the knight on 7g.',
                                  3: '▲8四歩 takes the silver. Even if the knight is lost, a silver for a knight is a gain for Sente.',
                                },
                                comment:
                                  '棒銀の主役だった銀を、歩で取りました。次に桂は取られますが、銀と桂の交換は先手の得です。後手も飛車を持つので、勝負はこれからです。８三で歩を成る手と、▲６四歩の攻めを狙います。',
                                commentEn:
                                  'A pawn has captured the silver that led Gote’s attack. Gote will take the knight, but a silver for a knight favors Sente. Gote holds a rook, so the fight is still open. Sente’s next ideas are promoting on 8c and attacking with ▲6四歩.',
                              },
                              {
                                kind: 'alt',
                                slip: true,
                                moves: 'R*6g 6f6g 7e7f B*5e',
                                asks: {
                                  1: '飛車が打ち込まれ、金の後ろから７七の桂もにらんでいます。逃げる前に、その飛車を取れる駒を探してください。',
                                  3: '歩が桂に当たりましたが、大きな攻めの機会です。持ち駒を、二つの駒に同時に当ててください。',
                                },
                                asksEn: {
                                  1: 'A rook lands behind your gold and next to your knight. Before defending, look for a piece that can take it.',
                                  3: 'A pawn attacks your knight, but you have a bigger chance. Use a piece in hand to attack two things at once.',
                                },
                                notes: {
                                  0: '△６七飛と、金の真後ろに打ち込んできました。攻めているように見えますが、そこは金が下がれるマスです。',
                                  1: '▲同金で飛車を取ります。金は真後ろへも動けるので、背後のマスも守っています。',
                                  2: '△７六歩。後手は桂を取って、少しでも損を減らそうとします。',
                                  3: '▲５五角。８二の飛車と１一の香に同時に当たります。飛車が逃げれば、香を取って馬を作れます。',
                                },
                                notesEn: {
                                  0: '△6七飛 drops the rook right behind the gold. It looks active, but the gold can step back to that square.',
                                  1: '▲同金 takes the rook. A gold can move straight back, so it also guards the square behind it.',
                                  2: '△7六歩. Gote tries to limit the damage by winning the knight.',
                                  3: '▲5五角 attacks the rook on 8b and the lance on 1a together. If the rook runs, Sente takes the lance and makes a horse.',
                                },
                                comment:
                                  '飛車をただで取り、さらに飛車と香を狙う角も打てました。飛車を持っていても、相手の駒が利くマスへ打てば取られるだけです。次は当たっている二つのうち、残った方を取ります。',
                                commentEn:
                                  'Sente won a rook for nothing and then attacked a rook and a lance. Holding a rook does not help if it is dropped on a covered square. Next, take whichever of the two targets Gote leaves behind.',
                              },
                              {
                                kind: 'alt',
                                moves: '7e7f 6f7f 8b7b B*6g',
                                asks: {
                                  1: '歩が桂に当たっています。桂を守りながら、歩も取れる駒はどれですか？',
                                  3: '前に出た金が飛車に狙われました。持ち駒を後ろに打って、金を支えてください。',
                                },
                                asksEn: {
                                  1: 'A pawn attacks your knight. Which piece can remove the pawn and keep the knight safe?',
                                  3: 'The rook now attacks your advanced gold. Support it from behind with a piece from your hand.',
                                },
                                notes: {
                                  0: '△７六歩とすぐに桂を攻めてきました。後手のいちばん厳しい攻めです。',
                                  1: '▲同金で歩を取ります。桂への当たりが消え、金は横にも動けることを生かしました。',
                                  2: '△７二飛で、飛車が７六の金を正面から狙います。',
                                  3: '▲６七角と打ち、金を斜め後ろから支えます。取られても取り返せるので、金は逃げずに済みます。',
                                },
                                notesEn: {
                                  0: '△7六歩 goes for the knight at once. This is Gote’s most testing attack.',
                                  1: '▲同金 takes the pawn. A gold can move sideways, and the threat to the knight is gone.',
                                  2: '△7二飛 aims the rook straight at the gold on 7f.',
                                  3: '▲6七角 supports the gold from behind on the diagonal. Sente can recapture, so the gold does not have to run.',
                                },
                                comment:
                                  'いちばん厳しい攻めも、駒を足して受け止めました。形勢はまだ互角に近いので、慌てて攻め返しません。次に△７五銀と出てきたら、金と銀の交換を数えて応じます。',
                                commentEn:
                                  'Sente has met the most testing attack by adding a defender. The game is still close, so there is no rush to counterattack. If △7五銀 comes next, count the gold and silver exchange before answering.',
                              },
                            ],
                          },
                          {
                            kind: 'deviation',
                            moves: '6f5f 2b7g+',
                            punishNote: '飛車だけを逃がすと、同じ線の後ろにいた桂を取られ、馬も作られます。▲６七金と支えれば、桂も守れました。',
                            punishNoteEn:
                              'If only the rook escapes, the bishop takes the knight behind it and becomes a horse. Supporting the rook with ▲6七金 would have saved the knight too.',
                            notes: {
                              0: '▲５六飛は当たりを避ける手ですが、角の通り道から盾をどけてしまいました。',
                              1: '△７七角成。桂を取られ、自陣に馬を作られました。',
                            },
                            notesEn: {
                              0: '▲5六飛 avoids the attack but removes the shield from the bishop’s line.',
                              1: '△7七角成 takes the knight and makes a horse inside Sente’s camp.',
                            },
                            comment: '馬は９九の香も次に狙っています。狙われた駒の後ろに何があるかを見てから、逃げるか支えるかを決めます。',
                            commentEn:
                              'The horse also has its eye on the lance on 9i. Look at what stands behind an attacked piece before deciding whether to run or to support it.',
                          },
                        ],
                      },
                      {
                        kind: 'alt',
                        slip: true,
                        moves: '7e7f 7g2b+ 3a2b B*5e 8d7c 5e2b+',
                        asks: {
                          1: '後手は角をそのままにして、歩を進めてきました。どちらの駒の取り合いが得かを考えてください。',
                          3: '角が手に入りました。後手の飛車と銀がどこにいるかを見て、一手で両方に当ててください。',
                          5: '飛車への線は銀でふさがれました。もう一方の狙いはどうなっていますか？',
                        },
                        asksEn: {
                          1: 'Gote left the bishop where you can take it and pushed a pawn. Decide which capture is worth more.',
                          3: 'You have a bishop in hand. Find Gote’s rook and silver, and attack both with one move.',
                          5: 'The silver blocks the line to the rook. What about your other target?',
                        },
                        notes: {
                          0: '△７六歩と歩を取り、７七の角に当ててきました。けれど先手の角も、後手の角に当たっています。',
                          1: '▲２二角成。当てられた角で、先に後手の角を取ります。',
                          2: '△同銀と取り返しました。この銀には守りの駒がありません。',
                          3: '▲５五角。８二の飛車と２二の銀に同時に当たります。７筋の歩が進んだので、飛車への線が通りました。',
                          4: '△７三銀。攻めの銀を戻して、飛車を守りました。',
                          5: '▲２二角成で銀を取り、馬もできました。二つ同時に当てれば、片方は残ります。',
                        },
                        notesEn: {
                          0: '△7六歩 takes a pawn and attacks the bishop on 7g. But Sente’s bishop is attacking Gote’s bishop too.',
                          1: '▲2二角成. The attacked bishop takes Gote’s bishop first.',
                          2: '△同銀 recaptures. Nothing protects this silver.',
                          3: '▲5五角 attacks the rook on 8b and the silver on 2b together. The line to the rook is open because the seventh-file pawn has moved up.',
                          4: '△7三銀. The attacking silver goes back to shield the rook.',
                          5: '▲2二角成 takes the silver and makes a horse. When two pieces are attacked at once, one of them is left behind.',
                        },
                        comment:
                          '銀を得し、棒銀の銀も後ろへ戻りました。後手は△４四角と馬にぶつけてくることがあります。交換しても銀得は残るので、慌てずに応じます。',
                        commentEn:
                          'Sente is a silver ahead, and the attacking silver has gone home. Gote may offer a trade with △4四角. Even after that exchange the extra silver remains, so stay calm.',
                      },
                      {
                        kind: 'alt',
                        slip: true,
                        moves: '2b3c 6e6d 6c6d 6h6d 6a5b 6d6a+',
                        asks: {
                          1: '後手は角を一つ上げて待ちました。飛車の前の歩を、もう一歩働かせてください。',
                          3: '６筋が開きました。自分の飛車を前へ出してください。',
                          5: '後手の金が動きました。敵陣の奥を見て、飛車がいちばん強くなる場所を選んでください。',
                        },
                        asksEn: {
                          1: 'Gote moved the bishop up one step and waited. Let the pawn in front of your rook do more work.',
                          3: 'The sixth file has opened. Bring your rook forward.',
                          5: 'The gold has moved. Look deep into Gote’s camp for the square where your rook becomes strongest.',
                        },
                        notes: {
                          0: '△３三角。角に守りを付けて、交換されても桂で取れるようにしました。',
                          1: '▲６四歩とぶつけます。飛車が後ろにいるので、歩の交換で６筋を開けます。',
                          2: '△同歩と取ると、飛車の通り道ができます。',
                          3: '▲同飛。飛車が前線に出て、６一の金に当たります。金には守りの駒がありません。',
                          4: '△５二金と金を逃がし、玉の横へ寄せました。',
                          5: '▲６一飛成で龍を作ります。金がいた場所が空き、後手陣の一番奥から攻められます。',
                        },
                        notesEn: {
                          0: '△3三角 gives the bishop protection, so a knight can recapture after a trade.',
                          1: '▲6四歩 makes contact. The rook stands behind it, so trading this pawn opens the sixth file.',
                          2: '△同歩 takes and clears the way for the rook.',
                          3: '▲同飛. The rook comes to the front and attacks the gold on 6a, which nothing protects.',
                          4: '△5二金 moves the gold away and closer to the king.',
                          5: '▲6一飛成 makes a dragon, a promoted rook, on the square the gold left. It attacks from the very back of Gote’s camp.',
                        },
                        comment:
                          '後手が７筋にかけた手は、まだ何も取れていません。先手は龍を作り、玉も安全です。龍が閉じ込められないように、次は▲７一龍と動いて桂や香を狙います。',
                        commentEn:
                          'Gote’s moves on the seventh file have won nothing so far, while Sente has a dragon and a safe king. To keep the dragon from being trapped, move it to 7a next and go after the knight and lance.',
                      },
                    ],
                  },
                  {
                    kind: 'deviation',
                    moves: '7f7e 8d7e 6f6e 2b7g+ 8i7g P*7f',
                    punishNote: '歩を取ると、後手の銀が７五まで出てきます。後から▲６五歩と反撃しても、銀に支えられた歩で桂を攻められます。',
                    punishNoteEn:
                      'Taking the pawn invites the silver to 7e. If Sente then counterattacks with ▲6五歩, a pawn backed by that silver hits the knight.',
                    notes: {
                      0: '▲同歩は自然に見えますが、後手はこの手を待っています。',
                      1: '△同銀。守りの遠くにいた銀が、一手で前線に立ちました。',
                      2: '▲６五歩と角の通り道を開きますが、一手遅れました。',
                      3: '△７七角成。後手は喜んで角を交換します。',
                      4: '▲同桂と取り返した桂が、次の目標になります。',
                      5: '△７六歩。７五の銀に支えられた歩が、桂に当たりました。桂の逃げ場所は少なく、７筋も破られそうです。',
                    },
                    notesEn: {
                      0: '▲同歩 looks natural, but it is exactly what Gote wants.',
                      1: '△同銀. In one move the silver stands on the front line.',
                      2: '▲6五歩 opens the bishop line, but one move too late.',
                      3: '△7七角成. Gote is happy to trade bishops now.',
                      4: '▲同桂 recaptures, and the knight becomes the next target.',
                      5: '△7六歩. A pawn backed by the silver attacks the knight, which has few squares to run to. The seventh file is about to break.',
                    },
                    comment: '同じ▲６五歩でも、銀が８四にいるうちなら反撃になります。歩を取る前に、次に出てくる駒を見てください。',
                    commentEn: 'The same ▲6五歩 works while the silver is still on 8d. Before taking a pawn, look at the piece that will recapture.',
                  },
                ],
              },
              {
                kind: 'alt',
                moves: '8d9e 6h8h',
                asks: {
                  1: '銀が端へ出て、８六の歩を狙っています。その歩をもう一枚の駒で支えてください。',
                },
                asksEn: {
                  1: 'The silver goes to the edge and aims at your pawn on 8f. Add one more piece behind that pawn.',
                },
                notes: {
                  0: '△９五銀。端から８六の歩を取り、８筋を破る狙いです。',
                  1: '▲８八飛。攻められる筋に飛車を回し、角と二枚で８六を守ります。',
                },
                notesEn: {
                  0: '△9五銀. From the edge the silver wants to take the pawn on 8f and break the eighth file.',
                  1: '▲8八飛 brings the rook to the file under attack. Rook and bishop now both guard 8f.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '9e8d 6f6e',
                    asks: {
                      1: '銀は戻るしかありませんでした。得した手を使って、反撃を始めてください。',
                    },
                    asksEn: {
                      1: 'The silver had to go back. Use the time you gained to start your counterattack.',
                    },
                    notes: {
                      0: '△８四銀。攻めが続かず、銀が元の場所へ帰りました。後手は二手を使って、何も進んでいません。',
                      1: '▲６五歩で角の通り道を開きます。美濃囲いは完成しているので、ここから戦いを始められます。',
                    },
                    notesEn: {
                      0: '△8四銀. The attack has nowhere to go, so the silver returns. Gote has spent two moves for nothing.',
                      1: '▲6五歩 opens the bishop line. The Mino castle is finished, so Sente is ready to fight.',
                    },
                    comment: '攻められる場所に駒を足すだけで、銀を追い返しました。次は角を交換し、７九の銀や８九の桂も中央へ使います。',
                    commentEn:
                      'Adding one piece where the attack was aimed was enough to send the silver back. Next, trade bishops and bring the silver on 7i and the knight on 8i toward the center.',
                  },
                  {
                    kind: 'alt',
                    slip: [2],
                    moves: '9e8f 7g8f 8b8f 8h8f',
                    asks: {
                      1: '守りを足したのに、銀が飛び込んできました。先に取り、後ろの駒は残してください。',
                      3: '後手の飛車も取り返しに来ました。後ろに残した駒の出番です。',
                    },
                    asksEn: {
                      1: 'The silver jumps in although you added a defender. Capture first with the front piece and keep the other one behind it.',
                      3: 'Gote’s rook has taken back. Now use the piece you kept behind.',
                    },
                    notes: {
                      0: '△同銀と無理に取ってきました。８六には、攻める駒も守る駒も二枚ずつです。',
                      1: '▲同角で銀を取ります。飛車を後ろに残すと、次に取り返す駒が強く働きます。',
                      2: '△同飛で角を取られましたが、後手の攻め駒はこれで終わりです。',
                      3: '▲同飛。銀と飛車を取り、渡したのは角と歩です。８筋を飛車で支配しました。',
                    },
                    notesEn: {
                      0: '△同銀 forces matters. Gote has two attackers on 8f, and Sente has two defenders.',
                      1: '▲同角 takes the silver. With the rook kept behind, the last recapture will be a strong one.',
                      2: '△同飛 takes the bishop, but Gote has no attackers left after this.',
                      3: '▲同飛. Sente took a silver and a rook and gave up a bishop and a pawn. The eighth file now belongs to Sente.',
                    },
                    comment: '攻める駒と守る駒が同じ数なら、守る側が最後に取れます。次は８筋から飛車を成り込み、持ち駒の飛車も使って攻めます。',
                    commentEn:
                      'When attackers and defenders are equal in number, the defender makes the last capture. Next, promote the rook down the eighth file and bring in the rook in hand as well.',
                  },
                ],
              },
            ],
          },
          {
            kind: 'alt',
            moves: '6f6e 8d7c 6h8h',
            notes: {
              0: '▲６五歩とすぐに反撃する手も有力です。囲いは一手遅れますが、銀が前に出た直後を攻めます。',
              1: '△７三銀。角交換のあと▲５五角と打たれると飛車に当たるので、銀を戻して線をふさぎました。',
              2: '▲８八飛。銀が下がって薄くなった８筋へ飛車を回し、次に▲８五歩と伸ばす狙いです。',
            },
            notesEn: {
              0: '▲6五歩 at once is also strong. The castle is a move behind, but it strikes just after the silver has stepped out.',
              1: '△7三銀. After a bishop trade, ▲5五角 would hit the rook, so the silver goes back to block that line.',
              2: '▲8八飛 swings the rook to the eighth file, which the silver no longer supports. The next idea is ▲8五歩.',
            },
            comment: '棒銀の銀を一手で追い返し、今度は先手が８筋を攻める番です。玉は２八にいるので、金を上げて囲いを仕上げるのは後からでも間に合います。',
            commentEn:
              'One pawn move sent the climbing silver back, and now it is Sente who attacks on the eighth file. The king is already on 2h, so the last gold can join the castle later.',
          },
        ],
      },
      {
        kind: 'alt',
        slip: true,
        moves: '6c6d 6f6e 8c7b 6e6d 2b7g+ 8i7g 6a6b B*7a 8b9b 7a6b+',
        notes: {
          0: '△６四歩と、６筋の歩を突いてきました。',
          1: '▲６五歩とぶつけます。７七の角と６八の飛車が、同時に働きはじめます。',
          2: '△７二銀と、銀を引いて守りました。',
          3: '▲６四歩と取り込みます。',
          4: '△７七角成と、角を交換してきました。',
          5: '▲同桂と取り返します。桂も前へ出られました。',
          6: '△６二金と、６三を守りました。',
          7: '▲７一角と、相手の陣地へ打ちます。飛車と金を同時に狙う両取りです。',
          8: '△９二飛と、飛車が逃げました。',
          9: '▲６二角成と、残った金をただで取り、馬を作ります。',
        },
        notesEn: {
          0: '△6四歩 pushes the sixth-file pawn.',
          1: '▲6五歩 makes contact. The bishop on 7g and the rook on 6h start working together.',
          2: '△7二銀 brings the silver back to defend.',
          3: '▲6四歩 takes the pawn.',
          4: '△7七角成 trades bishops.',
          5: '▲同桂 takes back, and the knight comes forward.',
          6: '△6二金 guards 6c.',
          7: '▲7一角 drops into Gote’s camp. It is a fork: it attacks the rook and the gold at once.',
          8: '△9二飛 moves the rook out of danger.',
          9: '▲6二角成 takes the gold that stayed behind, for free, and makes a horse.',
        },
        asks: {
          1: '相手の歩が、あなたの飛車の正面へ近づきました。どこから反撃しますか。',
          5: '飛車はいまの筋で働いています。ほかの駒で取り返してください。',
          7: '相手の飛車と金を見比べてください。両方を斜めに狙えるマスへ、持ち駒を打てます。',
          9: '両取りです。一枚は逃げました。残ったのはどれですか。',
        },
        asksEn: {
          1: 'Their pawn has stepped closer to your rook. Where do you strike back?',
          5: 'Your rook is doing its job where it is. Take back with another piece.',
          7: 'Look at their rook and the gold near it. A piece in your hand can attack both along the diagonals.',
          9: 'You attacked two pieces. One of them ran away. Which one is left?',
        },
        comment: '金を得して、馬もできました。飛車の近くに守りの駒が集まったら、斜めの両取りを探します。',
        commentEn: 'Sente won a gold and has a horse. When guards crowd around a rook, look for a bishop fork along the diagonals.',
      },
    ],
  },
}
