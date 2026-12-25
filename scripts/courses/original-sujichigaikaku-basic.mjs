export default {
  id: 'sujichigaikaku--basic',
  title: '筋違い角：歩を取り、８筋に駒を集める',
  titleEn: 'Wrong-diagonal Bishop: Win a Pawn, Gather on the Eighth File',
  myStrategy: 'sujichigaikaku',
  opponentStrategy: 'ibisha',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '早い角交換と４五角打という標準的な戦法の定義を新ペタショック定跡（MIT）の収録手と照合。歩を取る角、守る飛車・銀、向かい飛車の駒組みを独立した比較に組み直し、説明を新しく執筆。',
  goalFormation: '歩を一枚得した角が５六に戻り、銀が６六、桂が７七、飛車が８八に並ぶ。角と飛車の力が８三に集まり、８筋の歩を進めて攻められる。',
  goalLabel: '角・飛車・銀・桂で８筋を狙う形',
  ideas: [
    {
      ja: '早く角を交換したら、守りのない歩を二つ同時に狙えるマスへ打ちます。相手は一手で両方を守りにくく、残ったほうを取れます。どちらも守られなければ、成れるほうを選びます。',
      en: 'After an early bishop trade, drop yours where it hits two unguarded pawns. They can hardly cover both in one move, so you take the other. If they guard neither, take the one that lets you promote.',
    },
    {
      ja: '敵陣の近くで歩を取った角は、次に歩や飛車で追われます。もう一枚と欲張らず、早めに自陣へ戻します。戻り先は、相手の弱い歩をまだにらめるマスにします。',
      en: 'A bishop that has grabbed a pawn near their camp will soon be chased by pawns and rooks. Do not get greedy for another one. Bring it home early, to a square where it still eyes a weak pawn.',
    },
    {
      ja: '自分の角に歩が当たったら、逃げる前に、その歩を取れる味方を探します。銀で取れるなら、角は動かずに済み、持ち歩まで増えます。',
      en: 'When a pawn attacks your bishop, look for a piece that can take the pawn before you move away. If a silver can, the bishop stays where it is and you gain a pawn in hand.',
    },
    {
      ja: '角が遠くからにらんでいるマスへ、飛車や銀の力も重ねます。角に守られたマスなら、玉のすぐ前に歩を打っても玉では取れません。遠くの駒が支えると、歩一枚でも玉に迫れます。',
      en: 'Point your rook and silver at the square your distant bishop already eyes. A pawn dropped there, right in front of the king, cannot be taken by the king. With far-off support, even one pawn is a real threat.',
    },
  ],
  goalSfen: 'lnkg3nl/2s1gr3/pppp2spp/4pp3/9/1PPSB4/P1NPPPPPP/1RG6/L3KGSNL w Pb 1',
  rootComment:
    '始まってすぐに角を交換し、手に入れた角をいつもと違う斜めの道へ打つ奇襲です。守られていない歩を一枚取り、角を自陣へ戻します。そのあと飛車を８八へ回して、みんなで８筋を攻めます。',
  rootCommentEn:
    'This is a surprise opening. Sente trades bishops at once and drops the new one on diagonals where a bishop does not normally stand. It wins an unguarded pawn and goes home. Then the rook moves to 8h, and everyone attacks on the eighth file.',
  line: {
    moves: '7g7f 3c3d 8h2b+ 3a2b B*4e',
    notes: {
      0: '▲７六歩で角の道を開けます。これで次の手から角を使えます。',
      1: '△３四歩と、後手も角道を開けました。角どうしがまっすぐ向かい合っています。',
      2: '▲２二角成と、自分から角を交換します。手に入れた角は、好きな場所へ打てるようになります。',
      3: '△同銀と取り返され、二人とも角を一枚ずつ持ちました。',
      4: '▲４五角と打つと、３四の歩と６三の歩に同時に当たります。どちらも守る駒がいないので、片方は取れます。',
    },
    notesEn: {
      0: '▲7六歩 opens the bishop’s line, so the bishop can be used from the next move.',
      1: '△3四歩 opens Gote’s line too. The two bishops now face each other.',
      2: '▲2二角成 trades the bishops. A captured bishop can be dropped wherever it is useful.',
      3: '△同銀 takes back, and each side holds a bishop.',
      4: '▲4五角 attacks the pawns on 3d and 6c at the same time. Neither has a guard, so Sente will win one of them.',
    },
    asks: {
      4: '後手陣には、守りのない歩が二枚あります。両方を同時に狙える場所を見つけて、持っている駒を打ってください。',
    },
    asksEn: {
      4: 'Two of Gote’s pawns have no guard. Find the spot that aims at both and drop the piece in your hand there.',
    },
    comment: '角から３四と６三へ、斜めの道を目でたどってみてください。後手がどちらを守るかで、次に取る歩が決まります。',
    commentEn: 'Follow the diagonals from the bishop to 3d and to 6c. Gote’s reply decides which pawn Sente takes.',
    branches: [
      {
        kind: 'main',
        moves: '8b6b',
        notes: {
          0: '△６二飛と、６三の歩を飛車で守りました。成り込まれるのは防ぎましたが、３四の歩は守れていません。',
        },
        notesEn: {
          0: '△6二飛 guards the pawn on 6c with the rook. That stops the promotion, but the pawn on 3d is still loose.',
        },
        branches: [
          {
            kind: 'main',
            moves: '4e3d',
            notes: {
              0: '▲３四角で歩を得します。次は４三や２三の歩にも当たっています。',
            },
            notesEn: {
              0: '▲3四角 wins a pawn. The bishop now also attacks the pawns on 4c and 2c.',
            },
            asks: {
              0: '後手は、成り込まれるほうの歩を守りました。もう一枚の歩はどうなっているか、見てください。',
            },
            asksEn: {
              0: 'Gote guarded the pawn where you could promote. Look at what happened to the other one.',
            },
            branches: [
              {
                kind: 'main',
                moves: '6b4b',
                notes: {
                  0: '△４二飛と、今度は４三の歩を守りました。次に４筋の歩を伸ばして、角を追うつもりです。',
                },
                notesEn: {
                  0: '△4二飛 guards the pawn on 4c and prepares to push it against Sente’s bishop.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '3d5f',
                    notes: {
                      0: '▲５六角と戻ります。自陣なら追われにくく、斜めの先に８三の歩が見えています。ここが攻めの土台です。',
                    },
                    notesEn: {
                      0: '▲5六角 goes home. It is harder to chase here, and the pawn on 8c lies on its diagonal. The whole attack is built on this square.',
                    },
                    asks: {
                      0: '敵の近くにいる角は、すぐに追われます。得した歩を持って帰り、しかも８筋の歩をにらめる場所を探してください。',
                    },
                    asksEn: {
                      0: 'A bishop this close to the enemy will soon be chased. Take your extra pawn home, to a square that still looks at the eighth-file pawn.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '7a7b 7i8h 5a6b 8h7g 6b7a 2h8h 4a5b 8g8f 5c5d 7g6f 4c4d 8i7g 2b3c 6i7h',
                        notes: {
                          0: '△７二銀と、角が狙っていた８三を守りました。',
                          1: '▲８八銀は、攻めに使う銀の一歩目です。７七を通って６六へ向かいます。',
                          2: '△６二玉と、玉が左へ動き始めました。先手が狙う８筋に近づいています。',
                          3: '▲７七銀と進みます。８八が空いて、飛車の通る場所ができました。',
                          4: '△７一玉と、金銀の近くに玉を落ち着けました。',
                          5: '▲８八飛と回ります。角も飛車も８三を見ているので、攻める場所が一つに決まりました。',
                          6: '△５二金左と、玉の守りを固めました。',
                          7: '▲８六歩で、飛車の前の歩を伸ばし始めます。この歩が８三まで攻めの道を開きます。',
                          8: '△５四歩と、角のいる中央へ歩を伸ばしてきました。',
                          9: '▲６六銀と上がります。角の近くで中央を守り、７七は桂のために空けました。',
                          10: '△４四歩と、４筋からも押し返す準備です。',
                          11: '▲７七桂と跳ね、８五に利かせます。８筋の歩を進めるとき、桂が後ろから支えます。',
                          12: '△３三銀と、後手の銀も前へ出てきました。',
                          13: '▲７八金で飛車のそばを守ります。攻める前に、角を打ち込まれるすきを減らしておきます。',
                        },
                        notesEn: {
                          0: '△7二銀 guards 8c, the pawn the bishop was eyeing.',
                          1: '▲8八銀 is the first step for the attacking silver. It is on its way to 6f through 7g.',
                          2: '△6二玉 starts moving the king toward the side Sente wants to attack.',
                          3: '▲7七銀 moves on and leaves 8h free for the rook.',
                          4: '△7一玉 settles near its gold and silver.',
                          5: '▲8八飛 swings the rook over. Bishop and rook now both look at 8c, so the target is clear.',
                          6: '△5二金左 strengthens the king’s guard.',
                          7: '▲8六歩 starts the pawn in front of the rook. It will open the road to 8c.',
                          8: '△5四歩 advances toward the bishop in the center.',
                          9: '▲6六銀 guards the center next to the bishop and leaves 7g for the knight.',
                          10: '△4四歩 prepares to push back on the fourth file as well.',
                          11: '▲7七桂 covers 8e, so the knight supports the eighth-file pawn when it advances.',
                          12: '△3三銀 brings Gote’s silver forward.',
                          13: '▲7八金 guards the area around the rook. Before attacking, Sente leaves fewer gaps for a bishop drop.',
                        },
                        asks: {
                          5: '角は８筋の歩をにらんでいます。もう一枚の大駒も同じ筋へ向けて、攻める場所を一つにしてください。',
                          11: '銀が場所をゆずってくれました。８筋の歩を後ろから支えられる駒を、そこへ動かしてください。',
                          13: '攻めの駒はそろいました。相手も角を持っています。始める前に、飛車のそばのすきを埋めてください。',
                        },
                        asksEn: {
                          5: 'Your bishop eyes the eighth-file pawn. Point your other big piece at the same file so that you have one clear target.',
                          11: 'The silver has made room. Move in the piece that can support your eighth-file pawn from behind.',
                          13: 'Your attackers are ready, but Gote holds a bishop too. Fill the gap near your rook before you start.',
                        },
                        comment:
                          '目標の形ができました。角、飛車、銀、桂がみんな８筋の方を向いています。次は▲８五歩から８筋の歩をぶつけます。後手が何かしてきたら、先にそれを見てから攻めます。',
                        commentEn:
                          'The target shape is complete: bishop, rook, silver and knight all face the eighth file. Next, ▲8五歩 brings the pawns into contact. If Gote starts something first, deal with it and then attack.',
                        branches: [
                          {
                            kind: 'alt',
                            moves: '5d5e',
                            notes: {
                              0: '△５五歩と、５六の角を追い払いに来ました。角の目の前に歩がいます。',
                            },
                            notesEn: {
                              0: '△5五歩 tries to drive the bishop away from 5f.',
                            },
                            branches: [
                              {
                                kind: 'main',
                                moves: '6f5e 4b4c',
                                notes: {
                                  0: '▲同銀と、角を動かさずに歩を取ります。持ち歩が二枚になり、銀は４四の歩にも当たっています。',
                                  1: '△４三飛と、狙われた４四の歩を守りました。',
                                },
                                notesEn: {
                                  0: '▲同銀 takes the pawn and the bishop does not have to move. Sente now holds two pawns, and the silver also attacks the pawn on 4d.',
                                  1: '△4三飛 guards the pawn on 4d.',
                                },
                                asks: { 0: '角が歩に狙われました。逃げる前に、その歩を取れる味方がいないか見てください。' },
                                asksEn: { 0: 'A pawn attacks your bishop. Before it runs, see whether one of your other pieces can take that pawn.' },
                                branches: [
                                  {
                                    kind: 'main',
                                    moves: '5e6f',
                                    notes: {
                                      0: '▲６六銀と帰ります。得はもう手に入ったので、８筋を攻める形に戻します。▲６五角と飛車を狙う手は、さらに有力です。',
                                    },
                                    notesEn: {
                                      0: '▲6六銀 goes back. The gain is already in hand, so Sente returns to the eighth-file plan. Aiming at the rook with ▲6五角 is even stronger.',
                                    },
                                    asks: { 0: 'もう歩を得しました。前に出た駒が取り残されないように、８筋を攻める形へ戻してください。' },
                                    asksEn: {
                                      0: 'You have won your pawn. Do not leave the advanced piece alone out there. Return to the shape that attacks the eighth file.',
                                    },
                                    branches: [
                                      {
                                        kind: 'alt',
                                        slip: [4],
                                        moves: '7a8b 6f7e 1c1d 8f8e 2c2d 8e8d 8c8d P*8c 8b7a 8h8d 7a6b 8c8b+',
                                        notes: {
                                          0: '△８二玉と、玉が狙われている筋へ入ってきました。',
                                          1: '▲７五銀と出て、８四を後ろから支えます。歩がぶつかったとき、銀も攻めに加われます。',
                                          2: '△１四歩と、遠くの端を突きました。',
                                          3: '▲８五歩と進め、次に８四でぶつけます。',
                                          4: '△２四歩と、まだ危険に気づいていません。',
                                          5: '▲８四歩とぶつけます。角、銀、飛車の三枚が同じ場所を見ているので、今が始めどきです。',
                                          6: '△同歩と取りました。',
                                          7: '▲８三歩と、玉の頭に打って王手です。５六の角が支えているので、玉では取れません。',
                                          8: '△７一玉と逃げました。',
                                          9: '▲８四飛と歩を取り、飛車が前線へ出ました。８三の歩を縦から支えています。',
                                          10: '△６二玉と、さらに逃げました。',
                                          11: '▲８二歩成で、と金ができました。と金は金と同じ動きで、８一の桂と７二の銀に当たります。',
                                        },
                                        notesEn: {
                                          0: '△8二玉 walks the king onto the very file Sente is aiming at.',
                                          1: '▲7五銀 backs up 8d. When the pawns meet there, the silver can join the attack.',
                                          2: '△1四歩 plays far away on the edge.',
                                          3: '▲8五歩 advances and gets ready to make contact on 8d.',
                                          4: '△2四歩 still misses the danger.',
                                          5: '▲8四歩 makes contact. Bishop, silver and rook all look at the same place, so this is the moment.',
                                          6: '△同歩 takes the pawn.',
                                          7: '▲8三歩 drops a pawn right in front of the king, with check. The bishop on 5f supports it, so the king cannot take it.',
                                          8: '△7一玉 runs.',
                                          9: '▲8四飛 takes the pawn and brings the rook to the front, where it supports the pawn on 8c.',
                                          10: '△6二玉 runs again.',
                                          11: '▲8二歩成 makes a tokin, which moves like a gold. It attacks the knight on 8a and the silver on 7b.',
                                        },
                                        asks: {
                                          1: '玉が、あなたの狙う筋へ入ってきました。８筋で歩がぶつかる前に、もう一枚の攻め駒を近づけてください。',
                                          5: '後手は遠くで手を使っています。攻め駒は三枚そろいました。戦いを始めてください。',
                                          7: '歩を取り返す前に、もっと厳しい手があります。遠くの角に支えてもらって、玉に直接せまってください。',
                                          11: '玉が逃げていきます。敵陣にいる一番小さな駒を、大きな駒に変えてください。',
                                        },
                                        asksEn: {
                                          1: 'The king stepped onto your target file. Before the pawns meet there, bring one more attacker closer.',
                                          5: 'Gote is spending moves far away, and you have three attackers in place. Start the fight.',
                                          7: 'There is something sharper than taking the pawn back. With support from your distant bishop, go straight at the king.',
                                          11: 'The king is running. Turn your smallest piece in the enemy camp into a big one.',
                                        },
                                        comment:
                                          '８筋を破って、と金ができました。玉は守りから離れています。次は８一の桂か７二の銀を取りながら、飛車も敵陣に入れます。',
                                        commentEn:
                                          'Sente has broken through on the eighth file and made a tokin, and the king has left its shelter. Next, take the knight on 8a or the silver on 7b and bring the rook in too.',
                                      },
                                      {
                                        kind: 'alt',
                                        moves: '4c4b 8f8e B*3b 8e8d 8c8d P*8c 3b7f 8h8d',
                                        notes: {
                                          0: '△４二飛と飛車を引きました。５二の金に守られた、安全な場所です。',
                                          1: '▲８五歩で、予定どおり８筋の歩を伸ばします。',
                                          2: '△３二角と打ち、遠くから７六の歩を狙ってきました。',
                                          3: '▲８四歩とぶつけます。７六の歩を守るより、玉のそばを破るほうがずっと大きいからです。',
                                          4: '△同歩と取りました。',
                                          5: '▲８三歩と打ち、次に成り込む狙いです。５六の角が支えていて、銀で取られても取り返せます。',
                                          6: '△７六角と歩を取りました。その間に、８筋の守りが遅れています。',
                                          7: '▲８四飛と歩を取り、飛車が前線へ出ます。次に▲８二歩成とすれば、玉のすぐ隣にと金ができます。',
                                        },
                                        notesEn: {
                                          0: '△4二飛 brings the rook back to a square guarded by the gold on 5b.',
                                          1: '▲8五歩 pushes the eighth-file pawn as planned.',
                                          2: '△3二角 aims at the pawn on 7f from a distance.',
                                          3: '▲8四歩 makes contact. Breaking in next to the king is worth far more than guarding the pawn on 7f.',
                                          4: '△同歩 takes the pawn.',
                                          5: '▲8三歩 threatens to promote next. The bishop on 5f supports the pawn, so Sente can take back if the silver captures.',
                                          6: '△7六角 takes the pawn, but the defense of the eighth file is now a move late.',
                                          7: '▲8四飛 takes the pawn and brings the rook to the front. Next, ▲8二歩成 makes a tokin right beside the king.',
                                        },
                                        asks: {
                                          1: '後手の飛車は引きました。今度はあなたの番です。飛車の前の攻めを一歩進めてください。',
                                          3: '後手の角が、あなたの歩を遠くから狙っています。その歩一枚と、玉のそばの攻め。どちらが大きいか比べてください。',
                                          5: '玉のすぐ近くに、守りのうすいマスができました。遠くにいる大駒が見張っているマスです。そこに攻めの足場を作ってください。',
                                        },
                                        asksEn: {
                                          1: 'Gote’s rook has gone back. Now it is your turn. Take the attack in front of your own rook one step further.',
                                          3: 'Gote’s bishop aims at one of your pawns from far away. Compare that pawn with an attack next to the king. Which is bigger?',
                                          5: 'A thinly guarded square has opened close to the king, and one of your big pieces watches it from far away. Build a foothold there.',
                                        },
                                        comment: '歩一枚を気にせず、先に玉のそばを攻めました。次はと金を作って、守りの銀と桂を取りに行きます。',
                                        commentEn:
                                          'Sente let one pawn go and reached the king first. Next, make a tokin and go after the silver and knight that guard the king.',
                                      },
                                    ],
                                  },
                                  {
                                    kind: 'alt',
                                    moves: '5f6e 3c4b 6e4c+ 4b4c',
                                    notes: {
                                      0: '▲６五角と一つ前へ出ます。斜めの先にいる４三の飛車を狙う手です。',
                                      1: '△４二銀と引き、銀で飛車を支えました。',
                                      2: '▲４三角成で飛車を取ります。取り返されても、角を渡してもっと強い飛車が手に入ります。',
                                      3: '△同銀と馬（成った角）を取り返しました。',
                                    },
                                    notesEn: {
                                      0: '▲6五角 steps forward and aims along the diagonal at the rook on 4c.',
                                      1: '△4二銀 drops back to protect the rook with the silver.',
                                      2: '▲4三角成 takes the rook. Even if Gote takes back, Sente gives a bishop and gets the stronger rook.',
                                      3: '△同銀 takes the horse, the promoted bishop.',
                                    },
                                    comment: '角と飛車の交換で得をしました。次は▲８五歩と、並べておいた８筋の攻めを始めます。',
                                    commentEn: 'Sente traded a bishop for a rook. Next, ▲8五歩 starts the attack that was prepared on the eighth file.',
                                  },
                                ],
                              },
                              {
                                kind: 'deviation',
                                moves: '5f4e 4d4e',
                                punishNote: '逃げた先の４五には、４四の歩が利いていました。△同歩で、角を歩に取られます。',
                                punishNoteEn: 'The pawn on 4d covers 4e, the square the bishop fled to. △同歩 takes a bishop with a pawn.',
                                notes: {
                                  0: '▲４五角と、最初に打った場所へ逃げました。でも、あのときと違って４四に歩がいます。',
                                  1: '△同歩で角を取られました。',
                                },
                                notesEn: {
                                  0: '▲4五角 runs to the square where it was first dropped. This time there is a pawn on 4d.',
                                  1: '△同歩 takes the bishop.',
                                },
                                comment: '逃げる前に、当ててきた歩を取れる味方を探します。逃げるときは、行き先に歩が利いていないかも見ます。',
                                commentEn:
                                  'Before running, look for a piece that can take the attacker. If the bishop must run, check that no pawn covers its new square.',
                              },
                            ],
                          },
                          {
                            kind: 'alt',
                            moves: '4d4e 8f8e 3c4d 8e8d 8c8d P*8c 7c7d 8h8d',
                            notes: {
                              0: '△４五歩と角のそばを押さえ、次に銀も４四へ出そうとしています。',
                              1: '▲８五歩と進めます。後手の駒が反対側で動いている間に、こちらの攻めを始めます。',
                              2: '△４四銀と、後手の銀は８筋から離れたままです。',
                              3: '▲８四歩とぶつけて、飛車の道を開けます。',
                              4: '△同歩と取りました。',
                              5: '▲８三歩と打ち、次に成り込む狙いです。５六の角が、斜めの先でこの歩を支えています。',
                              6: '△７四歩と、角の斜めの道をふさいできました。',
                              7: '▲８四飛と歩を取ります。角の代わりに、今度は飛車が８三の歩を支えています。',
                            },
                            notesEn: {
                              0: '△4五歩 takes space near the bishop and prepares to bring the silver to 4d.',
                              1: '▲8五歩 advances. While Gote is busy on the other side, Sente starts the attack.',
                              2: '△4四銀 moves up, still far from the eighth file.',
                              3: '▲8四歩 makes contact to open the rook’s path.',
                              4: '△同歩 takes the pawn.',
                              5: '▲8三歩 threatens to promote next. The bishop on 5f supports this pawn from far away.',
                              6: '△7四歩 blocks the bishop’s diagonal.',
                              7: '▲8四飛 takes the pawn. Now the rook supports the pawn on 8c in place of the bishop.',
                            },
                            asks: {
                              1: '後手は反対側の歩を伸ばしました。あなたの攻め駒は、もう並んでいます。狙いの筋で動き出してください。',
                              7: '角の道がふさがれ、打った歩の支えが消えそうです。別の大駒で支え直してください。',
                            },
                            asksEn: {
                              1: 'Gote pushed a pawn on the other side. Your attackers are already lined up, so get moving on your target file.',
                              7: 'Your bishop’s line is blocked, and your dropped pawn may lose its support. Support it again with your other big piece.',
                            },
                            comment:
                              '飛車が前線に出て、８三の歩が後手陣に食い込みました。後手が△７三銀と飛車を追ってきたら、いったん引いて次の攻めを準備します。',
                            commentEn:
                              'The rook is at the front and the pawn on 8c is wedged into Gote’s camp. If △7三銀 chases the rook, step back and prepare the next wave.',
                          },
                        ],
                      },
                      {
                        kind: 'alt',
                        slip: true,
                        moves: '1c1d 5f8c+ 7a7b 8c5f 6c6d 2h8h',
                        notes: {
                          0: '△１四歩と、８三が狙われているのに気づいていません。',
                          1: '▲８三角成で、また歩を取りながら馬を作ります。馬は角の動きに、縦横一マスを足した駒です。',
                          2: '△７二銀と、おくれて馬を追ってきました。',
                          3: '▲５六馬と、同じ道を通って帰ります。馬は自陣にいると、守りにも強い駒です。',
                          4: '△６四歩と、中央から前へ出ようとしています。',
                          5: '▲８八飛と回ります。８三の歩がもういないので、８筋の攻めはさらに楽になりました。',
                        },
                        notesEn: {
                          0: '△1四歩 misses the threat to 8c.',
                          1: '▲8三角成 takes another pawn and makes a horse: a bishop that can also step one square straight.',
                          2: '△7二銀 chases the horse too late.',
                          3: '▲5六馬 returns along the same diagonal. A horse at home is also a strong defender.',
                          4: '△6四歩 gets ready to advance in the center.',
                          5: '▲8八飛 swings the rook over. The pawn on 8c is gone, so the eighth-file attack is even easier.',
                        },
                        asks: {
                          1: '後手は遠くの端を突きました。自陣に戻した角が、どこまで見通せるか確かめてください。',
                          3: '銀が追ってきました。欲張らず、できた馬を安全に連れて帰ってください。',
                        },
                        asksEn: {
                          1: 'Gote moved on the far edge. Check how far your bishop can see from home.',
                          3: 'A silver is chasing you. Do not be greedy. Bring your new horse home safely.',
                        },
                        comment: '歩を二枚得して、角が馬になりました。次は銀と桂を前に出し、８筋の歩を伸ばして攻めます。',
                        commentEn:
                          'Sente has won two pawns and turned the bishop into a horse. Next, bring out the silver and knight and push the eighth-file pawn.',
                      },
                    ],
                  },
                  {
                    kind: 'deviation',
                    moves: '3d2c+ 2b2c',
                    punishNote: '２三の歩は２二の銀が守っています。△同銀で、歩一枚と引きかえに角を失います。',
                    punishNoteEn: 'The silver on 2b guards the pawn on 2c. △同銀 takes the bishop, and Sente got only a pawn for it.',
                    notes: {
                      0: '▲２三角成と、もう一枚歩を取りに行きました。',
                      1: '△同銀で角を取られました。先に得した歩では、とても足りません。',
                    },
                    notesEn: {
                      0: '▲2三角成 goes after one more pawn.',
                      1: '△同銀 takes the bishop. The pawn won earlier does not come close to paying for it.',
                    },
                    comment: '歩を一枚得したら、いったん満足して角を帰します。次の歩を取る前に、守っている駒を必ず数えます。',
                    commentEn: 'After winning one pawn, be content and bring the bishop home. Before taking the next one, always count its guards.',
                  },
                ],
              },
              {
                kind: 'alt',
                slip: true,
                moves: '2b3c 3d4c+ 4a3b 4c5c 5a4a 5c6b 6a6b',
                notes: {
                  0: '△３三銀と、銀で角を追ってきました。でも、銀が動いただけで４三の歩は守られていません。',
                  1: '▲４三角成と、逃げながら歩を取ります。角は成ると馬になり、縦横にも一マス動けます。',
                  2: '△３二金と、金でも馬を追ってきました。',
                  3: '▲５三馬と、また歩を取りながらかわします。６二の飛車に当たり、玉にも近づきました。',
                  4: '△４一玉と逃げましたが、飛車はそのままです。',
                  5: '▲６二馬で飛車を取ります。馬は取り返されても、角より強い飛車が手に入ります。',
                  6: '△同金と馬を取り返しました。',
                },
                notesEn: {
                  0: '△3三銀 chases the bishop with a silver, but the pawn on 4c has no guard.',
                  1: '▲4三角成 escapes, takes a pawn and makes a horse: a bishop that can also step one square straight.',
                  2: '△3二金 chases the horse with a gold.',
                  3: '▲5三馬 dodges, takes another pawn and attacks the rook on 6b.',
                  4: '△4一玉 moves the king away but leaves the rook there.',
                  5: '▲6二馬 takes the rook. Even if the horse is captured, a rook is worth more than a bishop.',
                  6: '△同金 takes the horse.',
                },
                asks: {
                  1: '銀が角を追ってきました。ただ逃げるのはもったいない場面です。守りのない歩を取りながら、強い駒になってください。',
                  3: '金にも追われました。逃げ先で、もう一つ大きな駒を狙える場所を探してください。',
                  5: '玉は逃げましたが、狙っていた大きな駒が残っています。取り返されたときの損得も数えて決めてください。',
                },
                asksEn: {
                  1: 'A silver chases your bishop. Do not waste the move by only running. Take an unguarded pawn and become stronger.',
                  3: 'Now a gold chases you. Find an escape square that also attacks something big.',
                  5: 'The king ran, but your big target is still there. Count what you gain and what you lose, then decide.',
                },
                comment: '角を飛車と交換し、歩も三枚得しました。次は自分の玉を囲ってから、守りの薄い後手陣に飛車を打ち込みます。',
                commentEn: 'Sente traded a bishop for a rook and won three pawns on the way. Next, castle, then drop the rook into Gote’s thin camp.',
              },
            ],
          },
          {
            kind: 'deviation',
            moves: '4e6c+ 6b6c',
            punishNote: '６三の歩は、たった今６二の飛車に守られました。△同飛で、歩一枚のために角を失います。',
            punishNoteEn: 'The rook on 6b has just guarded the pawn on 6c. △同飛 takes the bishop, and Sente got only a pawn.',
            notes: {
              0: '▲６三角成は、馬を作れるので取りたくなる歩です。でも、後ろに飛車が来ています。',
              1: '△同飛で、できたばかりの馬を取られました。',
            },
            notesEn: {
              0: '▲6三角成 is tempting because it makes a horse, but the rook now stands behind that pawn.',
              1: '△同飛 takes the brand-new horse.',
            },
            comment: '狙っていた歩でも、相手が一手指したら、守りがついたかどうかを見直します。',
            commentEn: 'Even when a pawn has been the target for a while, look at it again after every move of the opponent. It may have gained a guard.',
          },
        ],
      },
      {
        kind: 'alt',
        slip: true,
        moves: '9c9d 4e6c+ 7a6b 6c4e 6a5b 4e3d 4a3b 3d5f',
        notes: {
          0: '△９四歩と、後手は二つの狙いのどちらも受けませんでした。',
          1: '▲６三角成で、歩を取りながら馬を作ります。３四の歩でも得ですが、成れるほうが大きな得です。',
          2: '△６二銀と馬を追ってきました。',
          3: '▲４五馬と下がります。安全な場所から、まだ３四の歩も狙っています。',
          4: '△５二金右と玉のまわりを固めましたが、３四の歩はそのままです。',
          5: '▲３四馬と、二枚目の歩も取ります。この歩を守る駒がいないので、安心して取れます。',
          6: '△３二金と、近くの歩をまとめて守りました。',
          7: '▲５六馬と引きます。残りの歩には守りが付いたので、ここで満足します。真ん中に馬がいれば、敵陣にも自分の玉の近くにもすぐ行けます。',
        },
        notesEn: {
          0: '△9四歩 answers neither of Sente’s two threats.',
          1: '▲6三角成 takes a pawn and makes a horse, a bishop that can also step one square straight. Taking on 3d is fine too, but promoting is worth more.',
          2: '△6二銀 chases the horse.',
          3: '▲4五馬 steps back to safety and still aims at the pawn on 3d.',
          4: '△5二金右 strengthens the king’s guard but leaves the pawn on 3d alone.',
          5: '▲3四馬 takes a second pawn. Nothing guards it, so this is safe.',
          6: '△3二金 guards the nearby pawns together.',
          7: '▲5六馬 drops back. The remaining pawns are guarded now, so two are enough. From the middle the horse can reach Gote’s camp or its own king quickly.',
        },
        asks: {
          1: 'どちらの歩も取れます。取ったあと、自分の駒がより強くなるほうを選んでください。',
          3: '銀が馬に当たってきました。もう一枚の歩を狙ったまま、安全な場所へ下がってください。',
          5: '後手は玉のそばを固めました。さっきから狙っている歩に守りがついたかどうか、確かめてください。',
        },
        asksEn: {
          1: 'You can take either pawn. Choose the one that leaves your piece stronger.',
          3: 'A silver attacks your horse. Step back to safety while still aiming at the other pawn.',
          5: 'Gote strengthened the king’s side. Check whether the pawn you have been aiming at has gained a guard.',
        },
        comment: '歩を二枚得して、始まってすぐに馬ができました。次は玉を囲い、飛車を８八へ回して攻めの形を作ります。',
        commentEn: 'Sente is two pawns ahead and has a horse after only a few moves. Next, castle and bring the rook to 8h to build the attack.',
      },
      {
        kind: 'alt',
        slip: true,
        moves: '2b3c 4e6c+ 6a5b 6c3f 7a7b 7i8h',
        notes: {
          0: '△３三銀と、３四の歩を銀で守りました。でも、反対側の６三はそのままです。',
          1: '▲６三角成と、守られなかったほうを取ります。角は馬になり、縦横にも一マス動けます。',
          2: '△５二金右と、金が馬に当たってきました。',
          3: '▲３六馬と、斜めにまっすぐ帰ります。追ってきた金から、一気に離れました。',
          4: '△７二銀と、破られた場所を直しています。',
          5: '▲８八銀と、攻めに使う銀を動かし始めます。馬が安全になったので、ほかの駒を出す番です。',
        },
        notesEn: {
          0: '△3三銀 guards the pawn on 3d with a silver. On the other side, 6c is still open.',
          1: '▲6三角成 takes the pawn that was not guarded and makes a horse: a bishop that can also step one square straight.',
          2: '△5二金右 attacks the horse with a gold.',
          3: '▲3六馬 slides home along the diagonal, far away from the gold.',
          4: '△7二銀 repairs the hole.',
          5: '▲8八銀 starts the attacking silver. The horse is safe, so it is time to bring out the other pieces.',
        },
        asks: {
          1: '後手は片方の歩を守りました。狙いが二つあったことを思い出してください。',
        },
        asksEn: {
          1: 'Gote guarded one pawn. Remember that you had two targets.',
        },
        comment: '歩を得して馬もできました。次は銀を７七へ上げ、飛車を８八へ回して８筋を攻めます。',
        commentEn: 'Sente has won a pawn and made a horse. Next, bring the silver to 7g and the rook to 8h for the eighth-file attack.',
      },
      {
        kind: 'alt',
        moves: '6a5b 4e3d 4a3b 3d5f 2b3c 7i8h',
        notes: {
          0: '△５二金右と、金で６三を守りました。よくある落ち着いた受けです。',
          1: '▲３四角で、守られていないほうの歩を取ります。',
          2: '△３二金と上がり、４三と２三もまとめて守りました。もう取れる歩はありません。',
          3: '▲５六角と、追われる前に帰ります。ここから８三の歩をにらみます。',
          4: '△３三銀と、後手は駒を前に出してきました。歩を損したぶん、早く動けています。',
          5: '▲８八銀と、こちらも駒を出します。得した歩は、急がなくても消えません。',
        },
        notesEn: {
          0: '△5二金右 guards 6c with a gold. This is a calm and common defense.',
          1: '▲3四角 takes the pawn that is not guarded.',
          2: '△3二金 guards 4c and 2c together. There are no more free pawns.',
          3: '▲5六角 goes home before it gets chased, and eyes the pawn on 8c from there.',
          4: '△3三銀 develops. Gote is a pawn down but has brought pieces out faster.',
          5: '▲8八銀 develops too. The extra pawn will not disappear, so there is no hurry.',
        },
        asks: {
          1: '今度は金で守られました。守りが届いていない歩が残っていないか、反対側も見てください。',
          3: '近くの歩は全部守られました。追われる前に、次の目標をにらめる場所へ帰ってください。',
        },
        asksEn: {
          1: 'This time a gold defends. Look at the other side for a pawn the guard does not reach.',
          3: 'All nearby pawns are guarded now. Go home before you are chased, to a square that eyes the next target.',
        },
        comment: '先手は歩を一枚得しましたが、後手は駒が早く出ています。次は▲７七銀、▲８八飛と、いつもの形を急いで作ります。',
        commentEn: 'Sente is a pawn ahead, while Gote has developed faster. Next, build the usual shape quickly with ▲7七銀 and ▲8八飛.',
      },
    ],
  },
}
