export default {
  id: 'kanikani-gin--basic',
  title: 'カニカニ銀：二枚の銀で、矢倉ができる前の中央を破る',
  titleEn: 'Crab-Crab Silver: Two Silvers Break the Center Before the Yagura Is Ready',
  myStrategy: 'kanikani',
  opponentStrategy: 'yagura',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '組み方は公開されている定跡の手順（事実）を参照し、出だしは新ペタショック定跡（やねうら王、MIT、https://github.com/yaneurao/YaneuraOu）、その先の攻めと失敗例はエンジンで検証。正しく受けられると先手が少し苦しい奇襲寄りの作戦。説明はすべて書き下ろし。',
  goalFormation: '飛車が５四に立ち、持ち駒に金が二枚。二枚の銀と桂を使って、後手の中央の金を両方とも取った形。',
  goalLabel: '中央を破り、金を二枚取る',
  ideas: [
    {
      ja: '前の駒が歩で追われたら、逃げる前に次の駒を探します。桂や銀がすぐ続けるなら、取られている間に相手の駒を取り返せます。',
      en: 'When a pawn chases your front piece, look for the next attacker before you run. If a knight or silver can follow at once, you win a piece back while they take yours.',
    },
    {
      ja: '自分の飛車と相手の玉の間に、自分の駒だけがあるときは、その駒を動かすと王手になります。駒を取りながらどかしましょう。',
      en: 'When only your own piece stands between your rook and their king, moving it away gives check. Move it somewhere it takes something.',
    },
    {
      ja: '歩がぶつからない筋では、攻めは始まりません。相手がまんなかの歩を突かなければ、銀と歩を隣の筋へ回します。',
      en: 'An attack cannot start on a file where the pawns never meet. If they keep the middle pawn at home, take your silver and a pawn to the next file.',
    },
  ],
  goalSfen: 'ln3kbnl/3r5/p1p3spp/1p1pRpp2/7P1/P1P6/BP1P1PP1P/9/L2GKG1NL w 2GSP2snp 1',
  rootComment:
    'カニカニ銀は、二枚の銀をカニのはさみのように進め、飛車・角・桂も中央へ集める攻めです。玉は動かしません。相手の矢倉が完成する前に戦えるのが長所で、正しく受けられると少し苦しくなるのが短所です。本線では相手が最後に間違えます。よい受けをされたときと、中央の歩を突かれないときの指し方も練習します。',
  rootCommentEn:
    'Crab-Crab Silver marches two silvers forward like the claws of a crab and gathers rook, bishop and knight at the center. The king does not move. You get to fight before the Yagura is finished, but good defense leaves Sente slightly worse. In the main line Gote goes wrong near the end. You also practice against the best defense, and against a Gote who never pushes the middle pawn.',
  line: {
    moves: '7g7f 8c8d 7i6h 3c3d 6h7g 7a6b 5g5f',
    notes: {
      0: '▲７六歩で角の道を開けます。左の銀が通る７七も空きます。',
      2: '▲６八銀と、左のはさみになる銀から動かします。',
      4: '▲７七銀と上がり、角の交換を防ぎます。▲６六歩と突かないのが、この作戦の決まりです。６六は銀が使います。',
      6: '▲５六歩と、銀が通る５七を空けます。この歩は、あとで中央の道を開ける役です。',
    },
    notesEn: {
      0: '▲7六歩 opens the bishop’s line and clears 7g for the left silver.',
      2: '▲6八銀 starts the left claw.',
      4: '▲7七銀 prevents a bishop trade. Sente does not play ▲6六歩 in this opening, because the silver needs 6f.',
      6: '▲5六歩 clears 5g for the right silver. Later this pawn opens the road in the center.',
    },
    asks: { 4: '相手も角の道を開けました。左のはさみをもう一歩進めて、角の交換を防いでください。' },
    asksEn: { 4: 'They opened their bishop’s line too. Take your left claw one step further and prevent a bishop trade.' },
    branches: [
      {
        kind: 'main',
        moves: '5c5d 3i4h 3a4b 2g2f 6a5b 2f2e 4b3c 4h5g 4c4d 5g4f 5b4c 2h5h',
        notes: {
          0: '△５四歩と突きました。中央で歩がぶつかるので、カニカニ銀の出番です。',
          1: '▲４八銀と、右のはさみも動かします。',
          3: '▲２六歩と、飛車の前の歩を進めます。いまの目的は飛車の攻めではなく、相手の銀を呼ぶことです。',
          5: '▲２五歩。放っておくと▲２四歩から飛車が出られるので、相手は△３三銀と受けたくなります。',
          6: '△３三銀と上がりました。２四は守れますが、自分の角の前がふさがり、中央の守りも一枚減りました。',
          7: '▲５七銀と、右のはさみを中央の歩の後ろへ進めます。',
          9: '▲４六銀と出ます。右のはさみが、中央の歩の横に並びました。',
          11: '▲５八飛と、中央の歩の後ろへ回ります。▲２五歩の仕事は終わったので、飛車は２筋を離れて大丈夫です。',
        },
        notesEn: {
          0: '△5四歩. The pawns can meet in the center, and that is what this opening needs.',
          1: '▲4八銀 starts the right claw too.',
          3: '▲2六歩 is not a rook attack for now. It is there to call one of Gote’s silvers away.',
          5: '▲2五歩 threatens ▲2四歩 and an active rook, so Gote wants to defend with △3三銀.',
          6: '△3三銀 guards 2d, but it blocks Gote’s own bishop and takes a guard away from the center.',
          7: '▲5七銀 brings the right claw up behind the middle pawn.',
          9: '▲4六銀 puts the right claw beside the middle pawn.',
          11: '▲5八飛 stands behind the middle pawn. The pawn on 2e has done its job, so the rook can leave that file.',
        },
        asks: {
          5: '相手の銀を、中央から遠い側へ呼びたい場面です。飛車の前の歩を使ってください。',
          9: '中央の歩の右隣が空いています。右のはさみを出してください。',
          11: '銀だけでは中央を破れません。いちばん強い攻めの駒を、中央の歩の真後ろに連れてきてください。',
        },
        asksEn: {
          5: 'You want one of their silvers to go to the side, away from the center. Use the pawn in front of your rook.',
          9: 'The square to the right of your middle pawn is free. Bring out the right claw.',
          11: 'Silvers alone will not break the center. Bring your strongest attacker onto the file of the middle pawn.',
        },
        branches: [
          {
            kind: 'main',
            moves: '6b5c 9g9f',
            notes: {
              0: '△５三銀と、中央に守りを足しました。よい受けです。',
              1: '▲９六歩と、角の席を９七に作ります。７七には銀がいるので、角は端から使います。',
            },
            notesEn: {
              0: '△5三銀 adds a guard to the center. That is good defense.',
              1: '▲9六歩 makes a seat for the bishop on 9g. The silver on 7g blocks its old line, so the bishop will work from the edge.',
            },
            asks: { 1: '自分の銀が角の前にいます。角を左の端から使えるように、場所を作ってください。' },
            asksEn: { 1: 'Your own silver blocks your bishop. Make room so that the bishop can work from the left edge.' },
            branches: [
              {
                kind: 'main',
                moves: '2b3a 8h9g 6c6d 7g6f',
                notes: {
                  0: '△３一角と引きました。３三の銀の後ろから、角を使い直す手です。',
                  1: '▲９七角と出ます。８六、７五、６四を通って、５三の銀をにらみます。',
                  2: '△６四歩と、角の線を止めてきました。',
                  3: '▲６六銀と、左のはさみを出します。４六と６六に銀、その間に歩、後ろに飛車。カニの完成です。',
                },
                notesEn: {
                  0: '△3一角 steps back to use the bishop again from behind the silver on 3c.',
                  1: '▲9七角 looks through 8f, 7e and 6d at the silver on 5c.',
                  2: '△6四歩 blocks that line.',
                  3: '▲6六銀 brings out the left claw. Silvers on 4f and 6f, a pawn between them and the rook behind: the crab is complete.',
                },
                asks: { 3: 'カニのはさみは、まだ右しか出ていません。形を完成させてください。' },
                asksEn: { 3: 'Only the right claw is out so far. Complete the shape.' },
                branches: [
                  {
                    kind: 'main',
                    moves: '8b6b 8i7g 4a5b 5f5e 5d5e',
                    notes: {
                      0: '△６二飛と、中央の近くへ飛車を回しました。守りにも攻めにも使える、よい受けです。',
                      1: '▲７七桂と跳ねます。次に▲６五桂と跳ねれば、５三の銀に当たります。すぐ▲５五歩と始めるのも有力です。',
                      2: '△５二金と、もう一枚の金も中央へ寄せました。',
                      3: '▲５五歩とぶつけます。銀二枚、桂、飛車がそろったので、相手の玉が中央にいるうちに始めます。',
                      4: '△同歩と取りました。',
                    },
                    notesEn: {
                      0: '△6二飛 brings the rook close to the center, ready for defense and attack. A good reply.',
                      1: '▲7七桂 prepares to jump to 6e, where it attacks the silver on 5c. Starting at once with ▲5五歩 is strong too.',
                      2: '△5二金 brings the other gold to the center.',
                      3: '▲5五歩 makes contact. Both silvers, the knight and the rook are ready, and Gote’s king still stands in the middle.',
                      4: '△同歩 takes.',
                    },
                    asks: {
                      1: '相手の守りも増えました。二つのはさみに続く三枚目の攻め駒を、左から用意してください。',
                      3: '相手の玉は、まだ中央にいます。準備した道を開けてください。',
                    },
                    asksEn: {
                      1: 'They have more defenders now. Get a third attacker ready on the left to follow the two claws.',
                      3: 'Their king is still in the middle. Open the road you prepared.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '6f5e P*5d',
                        notes: {
                          0: '▲同銀左と、６六の銀で取ります。４六の銀は二番手に残し、５五で続けて使います。',
                          1: '△５四歩と、銀を追ってきました。よい受けです。',
                        },
                        notesEn: {
                          0: '▲同銀左 takes with the silver from 6f. The one on 4f stays behind as number two for the same square.',
                          1: '△5四歩 chases the silver. That is good defense.',
                        },
                        asks: { 0: '取れる銀は二枚あります。右のはさみを二番手に残して、もう一方で取り返してください。' },
                        asksEn: { 0: 'Two silvers can take back. Keep the right claw in reserve and use the other one.' },
                        branches: [
                          {
                            kind: 'main',
                            moves: '7g6e 5d5e',
                            notes: {
                              0: '▲６五桂と跳ねます。銀を逃がす代わりに、５三の銀へ当て返しました。',
                              1: '△５五歩と、銀を取りました。',
                            },
                            notesEn: {
                              0: '▲6五桂 attacks the silver on 5c and leaves Sente’s own silver where it is.',
                              1: '△5五歩 takes the silver.',
                            },
                            asks: { 0: '銀が歩に追われています。逃げずに、相手の銀へ当て返せる駒を探してください。' },
                            asksEn: { 0: 'A pawn attacks your silver. Do not run: find a piece that can attack one of their silvers in return.' },
                            branches: [
                              {
                                kind: 'main',
                                moves: '6e5c+ 5b5c 4f5e',
                                notes: {
                                  0: '▲５三桂成と、銀を取り返して成ります。銀と銀の取り合いになり、次は金と飛車に当たります。',
                                  1: '△同金と、成った桂を取りました。',
                                  2: '▲５五銀と、二番手の銀で歩を取ります。一枚目と同じ場所に、もう一つのはさみが立ちました。',
                                },
                                notesEn: {
                                  0: '▲5三桂成 takes a silver back and promotes. It is silver for silver, and the promoted knight now attacks golds and the rook.',
                                  1: '△同金 takes the promoted knight.',
                                  2: '▲5五銀 takes the pawn with the reserve silver. The second claw stands where the first one stood.',
                                },
                                asks: {
                                  0: '銀を一枚取られました。同じ値段の駒を、成りながら取り返してください。',
                                  2: '桂も取られました。残しておいた二番手の出番です。',
                                },
                                asksEn: {
                                  0: 'You lost a silver. Take a piece of the same value and promote at the same time.',
                                  2: 'The knight is gone too. Time for the piece you kept in reserve.',
                                },
                                branches: [
                                  {
                                    kind: 'main',
                                    slip: [0, 2],
                                    moves: '5a4a P*5d 5c5d 5e5d 4c5d 5h5d',
                                    notes: {
                                      0: '△４一玉と逃げました。自然な手ですが、間違いです。△６三銀と打って金を支えるほうが、よい受けでした。',
                                      1: '▲５四歩と、金の前に打ちます。後ろの銀が支えているので、取れば取り返せます。',
                                      2: '△同金と取りました。これは大きな間違いで、金を横へ逃がすべきでした。',
                                      3: '▲同銀と、金を取ります。',
                                      4: '△同金と、もう一枚の金で銀を取ってきました。',
                                      5: '▲同飛と取り返します。中央にいた金が、二枚とも持ち駒になりました。',
                                    },
                                    notesEn: {
                                      0: '△4一玉 runs. It looks natural, but it is a mistake. Dropping a silver on 6c to support the gold was the better defense.',
                                      1: '▲5四歩 is dropped right in front of the gold. The silver behind supports it, so whatever takes it can be taken.',
                                      2: '△同金 takes, and that is a big mistake. The gold should have stepped aside.',
                                      3: '▲同銀 takes the gold.',
                                      4: '△同金 takes the silver with the other gold.',
                                      5: '▲同飛 takes back. Both golds from the center are now in Sente’s hand.',
                                    },
                                    asks: {
                                      1: '相手の金が、あなたの銀と飛車の前にいます。いちばん安い持ち駒で、金を呼び出してください。',
                                      5: '銀は取られましたが、後ろに強い駒がいます。最後に取るのはあなたです。',
                                    },
                                    asksEn: {
                                      1: 'Their gold stands in front of your silver and rook. Use your cheapest piece in hand to call it forward.',
                                      5: 'They took your silver, but a strong piece stands behind it. You get the last capture.',
                                    },
                                    comment:
                                      '持ち駒に金が二枚入り、後手の玉のそばから金がいなくなりました。先手がはっきり優勢です。飛車を狙われたら５八へ引き、金を使って玉に近い所から攻めます。',
                                    commentEn:
                                      'Sente holds two golds, and no gold is left beside Gote’s king. That is a clear advantage. If the rook is attacked, go back to 5h, then use the golds close to the king.',
                                  },
                                  {
                                    kind: 'alt',
                                    moves: 'S*6c P*5d 4c5d 5e5d 6c5d P*5e',
                                    notes: {
                                      0: '△６三銀と打って、金を支えました。いちばんよい受けの一つです。',
                                      1: '▲５四歩と、それでも同じ所を叩きます。中央の守りを前へ呼び出す手です。',
                                      2: '△同金と、４三の金で取りました。',
                                      3: '▲同銀と、金を取ります。',
                                      4: '△同銀と取り返しました。',
                                      5: '▲５五歩と打ちます。飛車で取ると金に取り返されるので、歩で銀を追います。',
                                    },
                                    notesEn: {
                                      0: '△6三銀 supports the gold. It is one of the best defenses.',
                                      1: '▲5四歩 strikes the same square anyway and calls the defenders forward.',
                                      2: '△同金 takes with the gold from 4c.',
                                      3: '▲同銀 takes the gold.',
                                      4: '△同銀 takes back.',
                                      5: '▲5五歩 chases the silver. If the rook took it instead, a gold would take the rook.',
                                    },
                                    asks: {
                                      1: '金がしっかり支えられました。それでも、いちばん安い駒なら同じ所を叩けます。',
                                      5: 'いま飛車で銀を取ると、金に飛車を取られます。安い駒で銀を追ってください。',
                                    },
                                    asksEn: {
                                      1: 'The gold is well supported now. Your cheapest piece can still strike there.',
                                      5: 'If your rook takes the silver now, a gold takes your rook. Chase the silver with something cheap.',
                                    },
                                    comment:
                                      '銀と金を交換して、ほぼ互角です。桂を渡しているので、大きな得はありません。次は▲７八金と左を守り、持ち駒の金を打つ場所を探します。',
                                    commentEn:
                                      'A silver was traded for a gold and the game is about even, because Sente also gave up a knight. Next, guard the left with ▲7八金 and look for a good place to drop the gold.',
                                  },
                                ],
                              },
                              {
                                kind: 'deviation',
                                moves: '4f5e 6d6e',
                                notes: {
                                  0: '▲５五銀と、歩のほうを取りました。',
                                  1: '△６五歩と、桂も取られました。',
                                },
                                notesEn: {
                                  0: '▲5五銀 takes the pawn instead.',
                                  1: '△6五歩 takes the knight as well.',
                                },
                                punishNote:
                                  '桂は、いま取られそうな駒です。先に桂で５三の銀を取ってから、歩を取り返せば間に合います。順番が逆だと、銀と桂を両方失います。',
                                punishNoteEn:
                                  'Your knight was about to be taken. Let it take the silver on 5c first; the pawn can wait. In the wrong order you lose both a silver and a knight.',
                              },
                            ],
                          },
                          {
                            kind: 'deviation',
                            moves: '5e6f 5a4a',
                            notes: {
                              0: '▲６六銀と、銀を下げました。',
                              1: '△４一玉と、中央から玉を逃がされました。守りの銀も残っています。',
                            },
                            notesEn: {
                              0: '▲6六銀 takes the silver back.',
                              1: '△4一玉 walks the king out of the center, and the defending silver is still there.',
                            },
                            punishNote:
                              'いま引くと、攻めは止まり、相手だけが玉を安全にできます。桂がすぐ跳ねられるときは、銀を取らせている間に銀を取り返せます。',
                            punishNoteEn:
                              'Stepping back stops your attack, and only their king gets safer. When the knight is ready to jump, you can win a silver back while they take yours.',
                          },
                        ],
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    moves: '9c9d 5f5e 5d5e 6f7e 8b6b 4f5e P*5d 7e6d 5c6d 5e5d 4c5d 5h5d',
                    notes: {
                      0: '△９四歩と、角をいじめる準備をしてきました。次に△９五歩とぶつける狙いです。',
                      1: '▲５五歩と、端を攻められる前に始めます。',
                      2: '△同歩と取りました。',
                      3: '▲７五銀と、銀を斜め前へ出します。狙いは６四の歩。角が後ろから支えています。',
                      4: '△６二飛と、６四を飛車で守りました。',
                      5: '▲５五銀と、右の銀で歩を取ります。二つのはさみが、どちらも前へ出ました。',
                      6: '△５四歩と、銀を追ってきました。',
                      7: '▲６四銀と、歩を取って飛び込みます。守りの銀を５三から引き離す手です。',
                      8: '△同銀と取りました。５四を守る銀がいなくなりました。',
                      9: '▲５四銀と、もう一枚の銀も進みます。',
                      10: '△同金と取りました。',
                      11: '▲同飛と取り返し、飛車が相手の陣地の前に立ちました。',
                    },
                    notesEn: {
                      0: '△9四歩 prepares △9五歩, which would trouble the bishop on the edge.',
                      1: '▲5五歩 starts before Gote can attack the edge.',
                      2: '△同歩 takes.',
                      3: '▲7五銀 steps out to the side and aims at the pawn on 6d. The bishop supports it from behind.',
                      4: '△6二飛 guards 6d with the rook.',
                      5: '▲5五銀 takes the pawn with the right silver. Both claws are far forward now.',
                      6: '△5四歩 chases the silver.',
                      7: '▲6四銀 takes a pawn and pulls the defending silver away from 5c.',
                      8: '△同銀 takes. That silver no longer guards 5d.',
                      9: '▲5四銀 steps in with the other silver.',
                      10: '△同金 takes.',
                      11: '▲同飛 takes back, and the rook stands right in front of Gote’s camp.',
                    },
                    asks: {
                      1: '次に端の歩をぶつけられると、角が困ります。相手より先に、あなたの戦いを始めてください。',
                      3: 'まだ歩を取り返しません。角の線を止めている歩に当たるように、左のはさみを斜め前へ出してください。',
                      7: '中央の歩を守る銀を、どかしたい場面です。左のはさみで歩を取りながら呼び出してください。',
                      9: '守りの銀がいなくなりました。残っているはさみで、中央の歩を取ってください。',
                    },
                    asksEn: {
                      1: 'If they strike on the edge next, your bishop is in trouble. Start your own fight first.',
                      3: 'Do not take the pawn back yet. Step your left claw diagonally forward, so that it attacks the pawn that blocks your bishop.',
                      7: 'You want to pull away the silver that guards their middle pawn. Take a pawn with the left claw and make it come.',
                      9: 'The guard is gone. Take the middle pawn with the claw you have left.',
                    },
                    comment:
                      '銀を二枚渡して、金一枚と歩三枚を取りました。中央は破れましたが、ほぼ互角で、後手がわずかに指しやすい形です。銀で飛車を追われたら５八へ引き、▲７七桂と次の駒を足します。',
                    commentEn:
                      'Sente gave two silvers for a gold and three pawns. The center is open, but the game is close to even and slightly easier for Gote. If a silver chases the rook, go back to 5h and add the next piece with ▲7七桂.',
                  },
                ],
              },
              {
                kind: 'alt',
                slip: [8],
                moves: '8d8e 8h9g 4a4b 7g6f 5a4a 8i7g 1c1d 7g6e 4a3b 6e5c+ 4b5c 5f5e 5d5e 4f5e',
                notes: {
                  0: '△８五歩と、左から攻めてくる形です。',
                  1: '▲９七角と出ます。５三の銀を狙いながら、８六も守る一石二鳥の手です。',
                  2: '△４二金と、中央に近づけました。',
                  3: '▲６六銀と、カニの形を作ります。',
                  4: '△４一玉と、玉を囲いのほうへ動かしました。',
                  5: '▲７七桂と、三枚目の攻め駒を用意します。すぐ▲５五歩と始める手もあります。',
                  6: '△１四歩と、端の歩を突きました。急がない手です。',
                  7: '▲６五桂と跳ねます。６四に歩がないので、角と桂の両方が５三の銀に当たっています。',
                  8: '△３二玉と囲いに入りましたが、間違いです。５三の銀を逃がすべきでした。',
                  9: '▲５三桂成と、銀を取ります。桂一枚で銀が取れました。',
                  10: '△同金と取り返しました。',
                  11: '▲５五歩と、ここで飛車の道を開けます。',
                  12: '△同歩と取りました。',
                  13: '▲同銀右と、右のはさみで取り返します。',
                },
                notesEn: {
                  0: '△8五歩 comes down the left side.',
                  1: '▲9七角 aims at the silver on 5c and also guards 8f.',
                  2: '△4二金 moves closer to the center.',
                  3: '▲6六銀 completes the crab.',
                  4: '△4一玉 walks toward the castle.',
                  5: '▲7七桂 gets the third attacker ready. Starting at once with ▲5五歩 is possible too.',
                  6: '△1四歩 is a slow move on the edge.',
                  7: '▲6五桂 jumps. With no pawn on 6d, bishop and knight both attack the silver on 5c.',
                  8: '△3二玉 enters the castle, and that is a mistake. The silver on 5c had to move away.',
                  9: '▲5三桂成 wins a silver for a knight.',
                  10: '△同金 takes back.',
                  11: '▲5五歩 now opens the road for the rook.',
                  12: '△同歩 takes.',
                  13: '▲同銀右 takes back with the right claw.',
                },
                asks: {
                  1: '角の席はできています。左から来る歩も見張れる所へ、角を出してください。',
                  7: '角の線が、５三の銀まで通っています。同じ銀に、もう一枚当ててください。',
                  9: '相手は玉を動かし、狙われた銀を忘れました。安いほうの駒で取って、成ってください。',
                  11: '桂の仕事が終わりました。次は飛車が働けるように、道を開けてください。',
                },
                asksEn: {
                  1: 'The seat is ready. Bring your bishop out to where it also watches the pawn coming down the left.',
                  7: 'Your bishop’s line reaches the silver on 5c. Attack the same silver with one more piece.',
                  9: 'They moved the king and forgot the silver. Take it with the cheaper of your two pieces and promote.',
                  11: 'The knight has done its job. Now open the road for the rook.',
                },
                comment: '桂と銀の交換で得をして、銀と飛車が中央を押さえています。先手が指しやすい形です。次は▲５四歩と打ち、５三の金を追います。',
                commentEn:
                  'Sente won a silver for a knight, and silver and rook control the center. Sente is better. Next, drop a pawn on 5d and chase the gold on 5c.',
              },
            ],
          },
          {
            kind: 'alt',
            slip: [4],
            moves: '4a3b 5f5e 5d5e 4f5e 8d8e 5e4d 5a4b 4d4c+',
            notes: {
              0: '△３二金と、中央より囲いを急ぎました。玉の前の５二と５三は、空いたままです。',
              1: '▲５五歩と、左のはさみを待たずに始めます。相手の玉が、飛車と同じ筋にいるからです。',
              2: '△同歩と取りました。',
              3: '▲同銀と取り返します。飛車と玉の間にいるのは、この銀だけになりました。',
              4: '△８五歩と、左から攻めてきました。大きな間違いで、△４一玉と逃げるべきでした。',
              5: '▲４四銀と、歩を取りながら銀がどきます。後ろの飛車が玉に王手をかけています。',
              6: '△４二玉と逃げました。',
              7: '▲４三銀成と、金を取って成ります。王手なので、相手はゆっくりできません。',
            },
            notesEn: {
              0: '△3二金 hurries with the castle. The squares in front of the king, 5b and 5c, are empty.',
              1: '▲5五歩 does not wait for the left claw, because Gote’s king stands on the same file as the rook.',
              2: '△同歩 takes.',
              3: '▲同銀 takes back. Now this silver is the only piece between rook and king.',
              4: '△8五歩 attacks on the left. It is a big mistake; the king had to leave with △4一玉.',
              5: '▲4四銀 takes a pawn and steps out of the way, so the rook behind it gives check.',
              6: '△4二玉 runs.',
              7: '▲4三銀成 takes the gold and promotes with check, so Gote has no time for anything else.',
            },
            asks: {
              1: '相手の玉の前が空いています。玉がどの筋にいるかを見て、始めてください。',
              5: 'あなたの飛車と相手の玉の間に、銀が一枚だけいます。得をしながら、銀をどかしてください。',
              7: '王手で玉が動きました。銀が当たっている駒のうち、高いほうを取って、成ってください。',
            },
            asksEn: {
              1: 'The squares in front of their king are empty. Look which file the king is on, and start.',
              5: 'Only your silver stands between your rook and their king. Move it away and win something with the same move.',
              7: 'The check made the king move. Of the pieces your silver attacks, take the more valuable one and promote.',
            },
            comment:
              '銀は取り返されますが、金一枚と歩二枚が手に入り、玉で取れば、後手の玉は前へ引き出されます。先手が優勢です。次は▲７八金と、左を守ってから攻めを続けます。',
            commentEn:
              'Gote takes the silver back, but Sente has a gold and two pawns, and if the king does the taking, it is pulled forward. Sente is ahead. Next, guard the left with ▲7八金 and then go on attacking.',
          },
        ],
      },
      {
        kind: 'alt',
        moves: '3a4b 3i4h 4a3b 2g2f 4b3c 2f2e 4c4d 4h5g 5a4a 5g4f 6a5b 3g3f 5b4c 8h7i 7c7d 3f3e 3d3e 4f3e 6b7c 2e2d',
        notes: {
          0: '△４二銀と、中央の歩を突かずに囲いを作ってきました。５五で歩がぶつからない、かしこい受けです。',
          1: '▲４八銀と、右のはさみの準備は同じです。',
          3: '▲２六歩と、飛車の前の歩を進めます。この変化では、飛車はこの筋で働きます。',
          5: '▲２五歩と伸ばします。あとで２四でぶつける歩です。',
          7: '▲５七銀と、右のはさみを進めます。',
          9: '▲４六銀と出ます。中央がだめなら、ここから３五へ行けます。',
          11: '▲３六歩と、銀が進む３筋の歩を突きます。中央で歩がぶつかる本線では、急がなくてよい手です。',
          13: '▲７九角と引きます。銀が３五へ出ると、この角が後ろから支えます。',
          15: '▲３五歩とぶつけます。中央の代わりに、３筋で道を開けます。',
          16: '△同歩と取りました。',
          17: '▲同銀と取り返します。銀が２四まであと一歩です。',
          18: '△７三銀と、反対側で銀を使ってきました。',
          19: '▲２四歩とぶつけます。銀と飛車が２四に利き、角も銀の後ろで待っています。',
        },
        notesEn: {
          0: '△4二銀 builds the castle and leaves the middle pawn at home. That is clever: the pawns cannot meet on 5e.',
          1: '▲4八銀 prepares the right claw as usual.',
          3: '▲2六歩 advances the pawn in front of the rook. In this variation the rook works on this file.',
          5: '▲2五歩 goes on. Later this pawn makes contact on 2d.',
          7: '▲5七銀 brings the right claw up.',
          9: '▲4六銀. If the center stays closed, the silver can go to 3e from here.',
          11: '▲3六歩 opens the file for the silver. In the main line, where the pawns meet in the center, there is no hurry for this move.',
          13: '▲7九角 steps back. When the silver goes to 3e, the bishop supports it from behind.',
          15: '▲3五歩 makes contact on the third file instead of the center.',
          16: '△同歩 takes.',
          17: '▲同銀 takes back. The silver is one step from 2d.',
          18: '△7三銀 uses a silver on the other side.',
          19: '▲2四歩 makes contact. Silver and rook reach 2d, and the bishop waits behind the silver.',
        },
        asks: {
          11: '相手の中央の歩は、動いていません。右のはさみが進めるように、別の筋の道を用意してください。',
          13: '左の銀が角の前にいます。角を、右側を向く場所へ引いてください。',
          15: '中央の代わりに使う筋の準備ができました。歩をぶつけてください。',
          19: '銀と飛車が同じマスを狙っていて、角も後ろにいます。先頭の歩で始めてください。',
        },
        asksEn: {
          11: 'Their middle pawn has not moved. Prepare a road on another file for your right claw.',
          13: 'Your left silver blocks your bishop. Step the bishop back to where it faces the right side.',
          15: 'The file you use instead of the center is ready. Make contact.',
          19: 'Silver and rook aim at the same square, and the bishop stands behind the silver. Start with the leading pawn.',
        },
        branches: [
          {
            kind: 'main',
            moves: '2c2d 3e2d 3c2d 7i2d P*2c 2d6h',
            notes: {
              0: '△同歩と取りました。正しい受けです。',
              1: '▲同銀と取り返し、３三の銀にぶつけます。',
              2: '△同銀と、銀を取り合います。',
              3: '▲同角と、引いておいた角で取り返します。',
              4: '△２三歩と、角を追って飛車の道も止めました。',
              5: '▲６八角と、安全な所へ戻ります。角は、もう一度２四を見ています。',
            },
            notesEn: {
              0: '△同歩 takes. That is the right defense.',
              1: '▲同銀 takes back and challenges the silver on 3c.',
              2: '△同銀 trades silvers.',
              3: '▲同角 takes back with the bishop that stepped back earlier.',
              4: '△2三歩 chases the bishop and closes the rook’s file.',
              5: '▲6八角 goes back to safety and still looks at 2d.',
            },
            asks: {
              3: '銀を取られました。遠くからこのマスを見ていた駒で取り返してください。',
              5: '角が歩に当てられました。来た道を戻り、出発した所の一つ手前で止めてください。',
            },
            asksEn: {
              3: 'They took your silver. Take back with the piece that has been watching this square from far away.',
              5: 'A pawn attacks your bishop. Go back the way it came and stop one square before the place it started from.',
            },
            comment:
              '攻める銀で、３三にいた守りの銀を一枚はがしました。玉がまだ家にいるので、ここで一休みします。▲７八金から▲６九玉と動かせば、次の攻めを安心して考えられます。形勢は互角か、先手がわずかに指しやすいくらいです。',
            commentEn:
              'Sente’s attacking silver took one defending silver off the board. The king is still at home, so take a rest here: after ▲7八金 and ▲6九玉 you can plan the next attack in peace. The game is even, or a touch easier for Sente.',
          },
          {
            kind: 'alt',
            slip: true,
            moves: 'P*3d',
            notes: { 0: '△３四歩と打って、銀を追ってきました。自然に見えますが、間違いです。△２四同歩と取るべきでした。' },
            notesEn: { 0: '△3四歩 is dropped to chase the silver. It looks natural, but it is a mistake. Gote had to take the pawn on 2d.' },
            branches: [
              {
                kind: 'main',
                moves: '2d2c+ 3b2c 2h2c+ 3d3e',
                notes: {
                  0: '▲２三歩成と、銀を逃がさずにと金を作ります。角と金に当たります。',
                  1: '△同金と取りました。',
                  2: '▲同飛成と取り返し、龍ができました。２二の角にも当たっています。',
                  3: '△３五歩と、後手は銀を取りました。',
                },
                notesEn: {
                  0: '▲2三歩成 makes a tokin and leaves the silver where it is. The tokin attacks bishop and gold.',
                  1: '△同金 takes.',
                  2: '▲同飛成 takes back and makes a dragon. It attacks the bishop on 2b too.',
                  3: '△3五歩 takes the silver.',
                },
                asks: {
                  0: '銀が歩に当てられました。逃げるより速く、もっと大きな得をする手があります。',
                  2: 'と金は取られましたが、後ろに飛車がいます。取り返して成ってください。',
                },
                asksEn: {
                  0: 'A pawn attacks your silver. There is something faster than running, and it wins more.',
                  2: 'They took your tokin, but the rook stands behind it. Take back and promote.',
                },
                comment: '銀を渡して、金と龍が手に入りました。先手がはっきり優勢です。次は龍で２二の角を狙い続け、持ち駒の金を足します。',
                commentEn:
                  'Sente gave a silver and got a gold and a dragon, a clear advantage. Next, keep the dragon on the bishop at 2b and bring in the gold from hand.',
              },
              {
                kind: 'deviation',
                moves: '3e4f 3c2d',
                notes: {
                  0: '▲４六銀と、銀を逃がしました。',
                  1: '△２四銀と、先頭の歩をただで取られました。飛車の道も閉じています。',
                },
                notesEn: {
                  0: '▲4六銀 runs with the silver.',
                  1: '△2四銀 takes the leading pawn for free, and the rook’s file is closed.',
                },
                punishNote: '銀を守ったかわりに、攻めがなくなりました。飛車の道が通っているときは、銀を取らせて、と金と龍を作るほうが得です。',
                punishNoteEn:
                  'You saved the silver and lost the attack. When the rook’s road is open, let them take the silver and make a tokin and a dragon instead.',
              },
            ],
          },
        ],
      },
    ],
  },
}
