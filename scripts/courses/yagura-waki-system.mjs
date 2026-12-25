export default {
  id: 'yagura--waki-system',
  title: '相矢倉・脇システム：角を交換して馬を作る',
  titleEn: 'Double Yagura, Waki System: Trade Bishops, Make a Horse',
  myStrategy: 'yagura',
  opponentStrategy: 'yagura',
  mySide: 'sente',
  userSide: 'sente',
  source: '手順は相矢倉と脇システムの基本形をもとに、やねうら王の新ペタショック定跡（MIT）の候補手とエンジンで構成。解説と分岐はこのアプリのために書き下ろし。',
  goalFormation:
    '先手は向かい合った角を交換し、後手の６三の歩を６四へ誘い出した。空いた場所の後ろ、５二へ角を打ち込み、７四で歩を取って馬を作っている。玉は８八の矢倉の中にいる。',
  goalLabel: '角を交換してから、馬を作る',
  ideas: [
    {
      ja: '相手の角が早く中央へ出てきたら、歩を突いて追います。その歩突きで自分の角の道も開くなら、角が逃げる間に一手得をします。',
      en: 'When their bishop comes to the center early, chase it with a pawn. If the same push opens your own bishop’s line, you gain a move while it retreats.',
    },
    {
      ja: '角どうしが向かい合ったら、それぞれの後ろに何がいるかを見ます。先に角をどかした側は、同じ斜めの線の先にいる駒を取られやすくなります。',
      en: 'When two bishops face each other, look at what stands behind each of them. The side that moves its bishop away first may lose the piece further along that line.',
    },
    {
      ja: '角を相手の陣地に打ち込む前に、出口を数えます。二つあれば、片方をふさがれても働けます。一つしかなければ、閉じ込められて取られます。',
      en: 'Before you drop a bishop into their camp, count its exits. With two, it still works when one is closed. With only one, it gets shut in and taken.',
    },
    {
      ja: '飛車と角の二枚で歩を取れそうでも、そこに銀が一枚利いていたら待ちます。先に取った大駒が銀に取られるので、まず銀や桂を攻めに加えます。',
      en: 'When your rook and bishop both reach a pawn but a silver guards it, hold off. The first big piece to capture falls to the silver, so add a silver or knight to the attack first.',
    },
  ],
  goalSfen: 'l6nl/1r1s2gk1/2n2gspp/p1+Bpppp2/1p5P1/2PPP1P2/PPSG1PS1P/1KG4R1/LN5NL w Pb 1',
  rootComment:
    'おたがいに金と銀の壁で玉を守る矢倉を作り、角を４六と６四で向かい合わせます。この形を「脇システム」と呼びます。角はいつでも交換できるので、二つのことを見続けてください。交換したら誰が取り返すか。角がどいたら、その後ろに何がいるか。',
  rootCommentEn:
    'Both sides build Yagura, a wall of golds and silvers around the king, and the bishops come to face each other on 4f and 6d. This is called the Waki System. The bishops can be traded at any time, so keep watching two things: who takes back after a trade, and what stands behind a bishop when it moves away.',
  line: {
    moves: '7g7f 8c8d 6g6f 3c3d 7i6h 7c7d 6h7g 7a6b 2g2f 5c5d 8h7i 2b5e 5g5f',
    notes: {
      0: '▲７六歩。角の前を開けます。',
      1: '△８四歩。後手は飛車の前の歩から動きました。',
      2: '▲６六歩。角道（角の斜めの道）を閉じて、まず囲いを作ります。',
      4: '▲６八銀。後手の飛車の歩が伸びてくる前に、７七へ急ぎます。',
      6: '▲７七銀。８六を守ります。飛車が前へ出てきても、銀で取り返せます。',
      8: '▲２六歩。飛車の前の歩を進め、あとの攻めに備えます。',
      10: '▲７九角。８八を玉のために空けます。５七の歩が動けば、角は右側へも出られます。',
      11: '△５五角。角が中央へ飛び出し、６六と３七の歩を同時に見ています。',
      12: '▲５六歩。歩で角を追います。しかも５七が空いて、７九の角の道まで開きました。',
    },
    notesEn: {
      0: '▲7六歩 opens the way for the bishop.',
      1: '△8四歩. Gote starts with the pawn in front of the rook.',
      2: '▲6六歩 closes the bishop’s diagonal. The castle comes first.',
      4: '▲6八銀 hurries toward 7g before Gote’s rook pawn gets closer.',
      6: '▲7七銀 guards 8f. If the rook comes forward, the silver can take back.',
      8: '▲2六歩 advances the rook’s pawn to prepare a later attack.',
      10: '▲7九角 leaves 8h free for the king. Once the pawn on 5g moves, the bishop can come out on the right.',
      11: '△5五角 jumps into the center and looks at the pawns on 6f and 3g at the same time.',
      12: '▲5六歩 chases the bishop with a pawn. It also empties 5g, so the bishop on 7i gets an open line.',
    },
    asks: {
      6: '後手の飛車の前の歩は、まだ伸びてきます。動き始めた守りの駒をもう一つ進め、飛車が来るマスを先に守ってください。',
      10: '玉の部屋を空けたいところです。奥で動けない駒を、右側へ出られる斜めの道に乗せ替えてください。',
      12: '後手の角が中央まで出てきました。安い駒で追い払い、自分の角の道も同じ手で開けてください。',
    },
    asksEn: {
      6: 'The pawn in front of Gote’s rook will keep coming. Move the guard you already started one more step, so that it covers the rook’s landing square in time.',
      10: 'Free the king’s room. Move the piece stuck in the corner onto a diagonal that leads to the right side.',
      12: 'Gote’s bishop has come to the center. Chase it with something cheap, and open your own bishop’s line in the same move.',
    },
    branches: [
      {
        kind: 'main',
        moves: '5e6d 5i6h 4a3b 6h7h 4c4d 7h8h 6a5b 6i7h 5b4c 4i5h 3a4b 5h6g 4b3c 7i4f 5a4b 3i4h 4b3a 3g3f 3a2b 4h3g',
        notes: {
          0: '△６四角。角は６三の歩の前まで引きました。ここなら、取られても歩で取り返せます。',
          1: '▲６八玉。７八を通って８八へ向かいます。左の金は、まだ動かしません。',
          3: '▲７八玉。金が先に来ていたら、ここは通れませんでした。角の右への道も、また開きます。',
          5: '▲８八玉。玉が先に部屋へ入りました。金はこのあと、ゆっくり上がれます。',
          7: '▲７八金。玉の横で、金がふたをします。',
          9: '▲５八金。右の金も囲いへ運びます。',
          11: '▲６七金。壁の完成です。すき間が少ないので、角を打ち込まれにくくなります。',
          13: '▲４六角。６四の角の正面に出ます。４七の歩が支えているので、取られても取り返せます。',
          14: '△４二玉。後手は交換せず、玉を囲いへ運びます。',
          15: '▲４八銀。右の銀を起こします。３九にも利くので、角を打ち込まれる場所が減ります。',
          17: '▲３六歩。右の銀が通る３七を空けます。',
          18: '△２二玉。後手の玉も囲いに入りました。ここからは攻め合いです。',
          19: '▲３七銀。４六の角を支える駒が二枚になりました。交換になれば、銀が前へ出られます。',
        },
        notesEn: {
          0: '△6四角 retreats in front of the pawn on 6c. If it is taken there, the pawn takes back.',
          1: '▲6八玉 heads for 8h by way of 7h. The left gold does not move yet.',
          3: '▲7八玉. With a gold already here, the king could not pass. The bishop’s line to the right is open again too.',
          5: '▲8八玉. The king is in its room first. The gold can follow without hurry.',
          7: '▲7八金 closes the door beside the king.',
          9: '▲5八金 brings the right gold toward the castle as well.',
          11: '▲6七金 finishes the wall. It has few gaps, so a dropped bishop finds no easy way in.',
          13: '▲4六角 steps in front of the bishop on 6d. The pawn on 4g supports it and can take back.',
          14: '△4二玉. Gote does not trade and walks the king to the castle.',
          15: '▲4八銀 wakes up the right silver. It also guards 3i, one less place for a bishop drop.',
          17: '▲3六歩 clears 3g for the right silver.',
          18: '△2二玉. Gote’s king has reached its castle too. From here both sides attack.',
          19: '▲3七銀. Two pieces now support the bishop on 4f. If the bishops are traded, the silver can step forward.',
        },
        asks: {
          1: '左側に玉の部屋ができてきました。通り道が味方の駒でふさがる前に、出発してください。',
          11: '壁の最後の一枚です。前へ出ている６筋の歩を支えながら、銀と並ぶ場所へ進めてください。',
          13: '囲いは先手のほうが先にできました。後手の角とにらみ合い、いつでも交換できる立場になってください。',
          19: '角どうしがにらみ合っています。歩を突いて空けたマスへ、交換されたら取り返しながら前へ出られる駒を進めてください。',
        },
        asksEn: {
          1: 'A room for the king is taking shape on the left. Set off before one of your own pieces blocks the way.',
          11: 'One last piece for the wall. Support the advanced pawn on the sixth file and line up with the silver.',
          13: 'Your castle is finished first. Stand up to Gote’s bishop, so that you can trade whenever you like.',
          19: 'The bishops are staring at each other. Use the square your pawn move cleared for a piece that can take back and step forward if they are traded.',
        },
        branches: [
          {
            kind: 'main',
            moves: '8a7c 2f2e 8d8e',
            notes: {
              0: '△７三桂。攻めの桂が跳ねました。この桂は、８二の飛車へ続く斜めの道もふさいでいます。',
              1: '▲２五歩。飛車の前の歩を伸ばします。次から２四でぶつけられます。',
              2: '△８五歩。後手も同じように歩を伸ばしました。あと一歩でぶつかります。',
            },
            notesEn: {
              0: '△7三桂 develops the knight for attack. It also blocks the diagonal that leads to the rook on 8b.',
              1: '▲2五歩 advances the rook’s pawn. From now on, contact on 2d is possible.',
              2: '△8五歩 does the same on Gote’s side. One more step and pawns will meet.',
            },
            asks: {
              1: '後手は桂を跳ねて攻めの準備をしています。あなたも、飛車の筋で次に歩をぶつけられる形を作ってください。',
            },
            asksEn: {
              1: 'Gote has brought out a knight to attack. Get your own rook’s file ready for contact on the next move.',
            },
            comment:
              '角は５五をはさんで向かい合っています。先手から取れば、６三の歩が取り返します。交換する前に、２四を守る３三の銀と、自分の陣地で角を打たれそうな場所を確かめてください。',
            commentEn:
              'The bishops face each other across 5e. If Sente takes, the pawn on 6c takes back. Before trading, look at the silver on 3c that guards 2d, and at places in Sente’s camp where a bishop could be dropped.',
            branches: [
              {
                kind: 'main',
                moves: '4f6d 6c6d',
                notes: {
                  0: '▲６四角。先手から交換します。６三の歩を前へ誘い出し、その後ろにすき間を作るのが狙いです。',
                  1: '△同歩。これでおたがいに角を持ちました。６三が空いたことを覚えておきます。',
                },
                notesEn: {
                  0: '▲6四角 starts the trade. The idea is to lure the pawn off 6c and leave a gap behind it.',
                  1: '△同歩. Each side now holds a bishop. Remember that 6c has become empty.',
                },
                asks: {
                  0: '後手の守りの歩を一枚、持ち場から前へ誘い出してください。空いた場所は、あとで打ち込みに使えます。',
                },
                asksEn: {
                  0: 'Lure one of Gote’s guard pawns off its post. The hole it leaves will be useful for a drop later.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: 'B*5b',
                    notes: {
                      0: '▲５二角。歩がいなくなった６三を通って、７四へ出られます。反対側の４三の金にも当たっています。',
                    },
                    notesEn: {
                      0: '▲5二角. With the pawn gone from 6c, the bishop can come out to 7d. On the other side it attacks the gold on 4c.',
                    },
                    asks: {
                      0: '６三の歩が前へ出て、その後ろが空きました。持ち駒を、出口が二つある場所へ打ち込んでください。',
                    },
                    asksEn: {
                      0: 'The pawn has left 6c, and there is a hole behind it. Drop the piece in your hand on a square with two ways out.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '9c9d 5b7d+',
                        notes: {
                          0: '△９四歩。後手は端を突いて様子を見ました。△８三角と打って７四を守れば、まだ互角でした。',
                          1: '▲７四角成。歩を取って馬（成った角）ができました。７三の桂にも当たっています。',
                        },
                        notesEn: {
                          0: '△9四歩 pushes the edge pawn and waits. Dropping a bishop with △8三角 to guard 7d would have kept the game even.',
                          1: '▲7四角成 takes a pawn and becomes a horse, a promoted bishop. It also attacks the knight on 7c.',
                        },
                        asks: {
                          1: '打ち込んだ駒には出口が二つあります。取り返されずに成れるほうを選んでください。',
                        },
                        asksEn: {
                          1: 'The piece you dropped has two ways out. Choose the one where it can promote without being taken.',
                        },
                        comment:
                          '歩を一枚得し、馬ができました。角を交換して、後手の歩を前へ誘った効果です。追われたら▲７五馬と引けば、馬は攻めにも守りにも働きます。',
                        commentEn:
                          'Sente has won a pawn and made a horse, because the trade lured Gote’s pawn forward. If the horse is chased, ▲7五馬 brings it back to a square where it attacks and defends.',
                      },
                      {
                        kind: 'alt',
                        slip: true,
                        moves: '6b6c 5b6c+ 4c5c 6c5c',
                        notes: {
                          0: '△６三銀。銀で７四への道をふさぎました。でも、この銀を守っている駒がいません。',
                          1: '▲同角成。守りのない銀をただで取り、馬（成った角）ができました。',
                          2: '△５三金。金で馬を追い払いにきました。',
                          3: '▲同馬。追ってきた金にも守りがいません。逃げずに、そのまま取ります。',
                        },
                        notesEn: {
                          0: '△6三銀 blocks the way to 7d. But nothing protects this silver.',
                          1: '▲同角成 takes the unprotected silver for nothing and becomes a horse, a promoted bishop.',
                          2: '△5三金 tries to chase the horse away with a gold.',
                          3: '▲同馬. The gold that came to chase has no protection either, so the horse takes it instead of running.',
                        },
                        asks: {
                          1: '道をふさがれました。ふさいだ駒を守っている味方が、後手にいるか確かめてください。',
                          3: '追われました。逃げる前に、追ってきた駒を守っている味方が後手にいるか確かめてください。',
                        },
                        asksEn: {
                          1: 'Your way out was blocked. Check whether any Gote piece protects the blocker.',
                          3: 'You are being chased. Before you run, check whether any Gote piece protects the one that is chasing you.',
                        },
                        comment:
                          '銀と金を得しました。道をふさぐ駒にも、追いかける駒にも守りが必要です。△３一角と馬に当てられたら、▲６三馬と寄って７三の桂も狙います。',
                        commentEn:
                          'Sente has won a silver and a gold. A piece that blocks a line or gives chase needs protection too. If △3一角 attacks the horse, step over with ▲6三馬 and aim at the knight on 7c.',
                      },
                    ],
                  },
                  {
                    kind: 'deviation',
                    moves: 'B*6a 6b6c 3f3e 6c5b 6a5b+ 8b5b',
                    punishNote: '▲６一角と奥まで打つと、△６三銀から△５二銀で出口をふさがれます。角は逃げられず、銀一枚としか交換できません。',
                    punishNoteEn: 'Dropping the bishop as deep as 6a lets △6三銀 and △5二銀 close its exits. It cannot escape and is traded for only a silver.',
                    notes: {
                      0: '▲６一角。奥へ打ち込みましたが、８二の飛車が片方の出口を見張っています。',
                      1: '△６三銀。銀が動き、次にもう一つの出口をふさぐ準備をしました。',
                      2: '▲３五歩。先手は別の場所を攻めました。',
                      3: '△５二銀。最後の出口がふさがり、角が閉じ込められました。',
                      4: '▲同角成。せめて銀と交換します。',
                      5: '△同飛。先手は角を渡し、もらったのは銀だけです。',
                    },
                    notesEn: {
                      0: '▲6一角 goes in deep, but the rook on 8b already watches one of its exits.',
                      1: '△6三銀 gets ready to close the other exit.',
                      2: '▲3五歩. Sente attacks somewhere else.',
                      3: '△5二銀 closes the last exit. The bishop is locked in.',
                      4: '▲同角成 at least takes a silver.',
                      5: '△同飛. Sente gave a bishop and got only a silver.',
                    },
                    comment: '角を打ち込む前に、出口を数えます。出口が一つしかない場所では、一手でふさがれてしまいます。',
                    commentEn: 'Before dropping a bishop into the enemy camp, count its exits. Where there is only one, a single move can shut it in.',
                  },
                ],
              },
              {
                kind: 'alt',
                moves: '2e2d 2c2d',
                notes: {
                  0: '▲２四歩。飛車の前で歩をぶつけます。４六の角も２四に利いています。',
                  1: '△同歩。後手が取りました。２四には３三の銀がまだ利いています。',
                },
                notesEn: {
                  0: '▲2四歩 makes contact in front of the rook. The bishop on 4f reaches 2d as well.',
                  1: '△同歩 takes. The silver on 3c still guards 2d.',
                },
                comment: '２四の歩は飛車でも角でも取れます。でも３三の銀が見張っています。いまは取らずに、３七の銀を前へ進めて攻めの駒を増やします。',
                commentEn:
                  'Rook and bishop can both take on 2d, but the silver on 3c is watching. Do not take yet. Bring the silver on 3g forward and add an attacker first.',
                branches: [
                  {
                    kind: 'deviation',
                    moves: '2h2d 3c2d 4f2d',
                    punishNote:
                      '▲２四同飛は王手ですが、△同銀と飛車を取られます。▲同角と取り返しても、飛車を渡して銀と歩を取っただけです。見張りの銀がいるマスへ、大きな駒から入ってはいけません。',
                    punishNoteEn:
                      '▲2四同飛 gives check, but △同銀 takes the rook. Even after ▲同角, Sente has given a rook for a silver and a pawn. Do not lead with a big piece onto a square a silver is watching.',
                    notes: {
                      0: '▲同飛。王手なので強そうに見えます。でも２四は、３三の銀が見張っているマスです。',
                      1: '△同銀。飛車がただの銀に取られました。王手も消えています。',
                      2: '▲同角。銀は取り返しましたが、飛車のほうがずっと大きな駒です。',
                    },
                    notesEn: {
                      0: '▲同飛 looks strong because it is check. But 2d is the square the silver on 3c is watching.',
                      1: '△同銀 takes the rook with a silver, and the check is gone.',
                      2: '▲同角 takes the silver back, but the rook was worth much more.',
                    },
                    comment: '先に銀か桂を攻めに加えておけば、最初に取られる駒が安くて済みます。２筋を急がず、まず３七の銀を前へ進めます。',
                    commentEn:
                      'With a silver or knight added to the attack, the first piece to fall is a cheap one. Do not hurry on the second file; bring the silver on 3g forward first.',
                  },
                ],
              },
            ],
          },
          {
            kind: 'alt',
            slip: [2],
            moves: '7d7e 7f7e 6d7e 4f8b+ 8a7c 8b9a',
            notes: {
              0: '△７五歩。角で歩を取りに行こうと、７筋でぶつけてきました。',
              1: '▲同歩。歩を一枚得して、後手がどう取り返すかを見ます。',
              2: '△同角。歩は取り返しましたが、６四から角がいなくなりました。にらみ合いの線が開いています。',
              3: '▲８二角成。角が後手の陣地の奥まで届き、飛車をただで取りました。馬（成った角）もできました。',
              4: '△７三桂。馬から桂を逃がしました。',
              5: '▲９一馬。逃げ遅れた香も取ります。',
            },
            notesEn: {
              0: '△7五歩 makes contact on the seventh file, hoping to pick up a pawn with the bishop.',
              1: '▲同歩 gains a pawn and waits to see how Gote takes it back.',
              2: '△同角 wins the pawn back, but the bishop has left 6d. The line between the two bishops is open.',
              3: '▲8二角成 reaches deep into Gote’s camp and takes the rook for nothing. The bishop also becomes a horse, its promoted form.',
              4: '△7三桂 saves the knight from the horse.',
              5: '▲9一馬 picks up the lance that could not run.',
            },
            asks: {
              1: '７筋で歩がぶつかりました。角どうしはにらみ合ったままにして、まず一歩もらってください。',
              3: '後手の角が、にらみ合いをやめて動きました。ふさがれていた道の先に、何がいますか？',
              5: '一枚は逃げられました。もう一枚、動けない駒が近くに残っています。',
            },
            asksEn: {
              1: 'The pawns have met on the seventh file. Leave the bishops facing each other and win a pawn first.',
              3: 'Gote’s bishop has walked away from the stare-down. What stands at the end of the line it was blocking?',
              5: 'One piece got away. Another one nearby cannot run.',
            },
            comment: '飛車と香を得しました。にらみ合った角は、先に動いたほうが後ろの駒を取られます。次は取った飛車を、馬の近くから後手の陣地へ打ちます。',
            commentEn:
              'Sente has won a rook and a lance. When bishops face each other, whoever moves first exposes what stands behind. Next, drop the captured rook into Gote’s camp, close to the horse.',
          },
          {
            kind: 'alt',
            slip: [2],
            moves: '6d4f 3g4f B*3i 2h3h 3i5g+ 6g5g',
            notes: {
              0: '△４六角。後手のほうから角を交換してきました。',
              1: '▲同銀。歩でも取れますが、銀で取ると、攻めの銀がただで一つ前へ出ます。',
              2: '△３九角。空いた場所に角を打ち込み、２八の飛車を狙ってきました。',
              3: '▲３八飛。一つ横へ寄るだけで、今度は飛車が角に当たります。角の逃げ道は、どこも先手の駒が見張っています。',
              4: '△５七角成。逃げながら成りました。でも、そこは６七の金の隣です。',
              5: '▲同金。角をただで取りました。先手の持ち駒は角二枚です。',
            },
            notesEn: {
              0: '△4六角. This time Gote starts the bishop trade.',
              1: '▲同銀. The pawn could take as well, but with the silver Sente’s attacker steps forward for free.',
              2: '△3九角 drops a bishop into the empty corner and attacks the rook on 2h.',
              3: '▲3八飛 slides one square, and now the rook attacks the bishop. Every exit of that bishop is watched by a Sente piece.',
              4: '△5七角成 runs and promotes, but lands right beside the gold on 6g.',
              5: '▲同金 takes the bishop for nothing. Sente now holds two bishops.',
            },
            asks: {
              1: '角を取られました。取り返せる駒は二枚あります。取り返しながら前へ出て得をするのは、どちらですか？',
              3: '大きな駒が狙われました。逃げる場所を選べば、打ち込んできた駒を逆に攻められます。相手の逃げ道も見てください。',
              5: '成られても慌てません。前へ出た銀はそのまま残して、飛び込んできた駒を取ってください。',
            },
            asksEn: {
              1: 'Your bishop was taken. Two pieces can take back. Which one also gains a step forward?',
              3: 'A big piece of yours is attacked. Pick an escape that attacks the intruder in return, and look at where it could run.',
              5: 'It promoted, but stay calm. Leave your advanced silver where it is, and take the intruder.',
            },
            comment: '角を一枚得しました。角を交換したあとは、自分の陣地で打ち込まれそうな場所を見ておきます。入られても、出口をふさげば捕まえられます。',
            commentEn:
              'Sente is a bishop ahead. After a bishop trade, both sides should know where the holes in their camps are. Even if a bishop gets in, it can be caught when every way out is covered.',
          },
        ],
      },
      {
        kind: 'alt',
        slip: true,
        moves: '5e3g+ 2i3g 6b5c 7i4f',
        notes: {
          0: '△３七角成。追われた角が、歩を取って飛び込んできました。しかも王手です。',
          1: '▲同桂。あわてなくて大丈夫です。３七は２九の桂が守っていました。歩一枚で角が手に入ります。',
          2: '△５三銀。後手は次の手が見つからず、守りを固めました。',
          3: '▲４六角。空いた道を通って右へ出ると、８二の飛車まで斜めに見通せます。',
        },
        notesEn: {
          0: '△3七角成. The chased bishop takes a pawn and dives in, with check.',
          1: '▲同桂. No need to panic: the knight on 2i was guarding 3g. Sente gets a bishop for one pawn.',
          2: '△5三銀. Gote has no good follow-up and firms up the center.',
          3: '▲4六角 comes out along the open line, and sees all the way to the rook on 8b.',
        },
        asks: {
          1: '王手です。玉を動かす前に、飛び込んできた駒を取れる味方を探してください。',
          3: 'さっきの歩突きで、眠っていた駒の道が開いています。遠くの大きな駒に当ててください。',
        },
        asksEn: {
          1: 'Check! Before you move the king, find a piece that can take the intruder.',
          3: 'Your earlier pawn push opened the way for a sleeping piece. Aim it at something big far away.',
        },
        comment: '角を一枚得したうえに、８二の飛車にも当たっています。後手が飛車を守ったら、先手は落ち着いて玉を囲います。',
        commentEn: 'Sente is a bishop ahead and also attacks the rook on 8b. Once Gote has saved the rook, Sente can castle in peace.',
      },
    ],
  },
}
