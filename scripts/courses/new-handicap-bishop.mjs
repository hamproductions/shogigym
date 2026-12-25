export default {
  id: 'handicap--bishop',
  title: '角落ち：右四間飛車で角の道をこじ開ける',
  titleEn: 'Bishop Handicap: Force the Diagonal Open with the Right Fourth File Rook',
  startSfen: 'lnsgkgsnl/1r7/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1',
  myStrategy: 'komaochi-shitate',
  opponentStrategy: 'komaochi-uwate',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '角落ちで昔から代表とされるのは、三間飛車と矢倉です。このコースは、狙いが一つで覚えやすい右四間飛車と左美濃を選び、このアプリ用に組み立てました。駒落ちの局面は定跡データに載っていないため、エンジン（YaneuraOu https://github.com/yaneurao/YaneuraOu ）だけで検討しました。上手の指し手は一例で、説明は新しく執筆。',
  goalFormation: '玉は左美濃の中。角を渡して、銀二枚と桂を手に入れ、飛車も取り返した形。',
  goalLabel: '銀二枚・桂・飛車を手に入れる',
  ideas: [
    {
      ja: '相手にない駒が、ふだん何を守っているか考えます。角がいなければ、斜めの長い道が空いています。そこを狙います。',
      en: 'Ask what the missing piece would normally guard. Without a bishop, the long diagonal is open. Aim there.',
    },
    {
      ja: '同じマスを狙う駒と守る駒を数えます。自分が多ければ、歩のような安い駒から順に入ります。',
      en: 'Count attackers and guards of one square. If you have more, go in one by one, cheapest piece first.',
    },
    {
      ja: '守りが足りていたら、無理に破りません。歩を手に入れて引き、相手の形がゆるむのを待ちます。',
      en: 'If they have enough guards, do not force it. Win a pawn, step back, and wait until their shape loosens.',
    },
  ],
  goalSfen: '6k1l/l3g1g2/3p2npp/p3p1p2/1pp6/2P1S1P2/PP1PP2PP/1KS1G4/LN1G3NL b R2SNPrbp 1',
  rootComment:
    '角落ちの上手（強いほうの相手）には、角だけがありません。飛車も金銀もそろっているので、急いで攻めても届きません。まず４筋に飛車と銀を集め、玉を左へ囲います。そのあと４四の歩をどかして、角の道を通します。上手から先に指します。',
  rootCommentEn:
    'In a bishop handicap Gote is missing only the bishop. The rook, golds and silvers are all there, so a rushed attack will not get through. First gather rook and silver on the fourth file and castle on the left. Then remove the pawn on 4d and open the bishop’s road. Gote moves first.',
  line: {
    moves: '8c8d 7g7f 8d8e 8h7g',
    notes: {
      0: '△８四歩。',
      1: '▲７六歩で角の道を開けます。上手には角がないので、この斜めの線はあなただけのものです。',
      2: '△８五歩と、飛車の前の歩を伸ばします。',
      3: '▲７七角。８六を守りながら、同じ斜めの線に残ります。',
    },
    notesEn: {
      0: '△8四歩.',
      1: '▲7六歩 opens the bishop’s line. Gote has no bishop, so this diagonal belongs to Sente alone.',
      2: '△8五歩 pushes the pawn in front of the rook.',
      3: '▲7七角 guards 8f and stays on the same diagonal.',
    },
    asks: { 3: '８筋の歩が、次に進もうとしています。攻めの線を手放さずに守ってください。' },
    asksEn: { 3: 'The pawn on the eighth file wants to come closer. Guard against it without giving up your attacking line.' },
    branches: [
      {
        kind: 'main',
        moves: '4c4d 4g4f 3a4b 2h4h 4b4c 3i3h 4a3b 3h4g 7a6b 4g5f 6a5b',
        notes: {
          0: '△４四歩で、角の道を閉じました。この歩が、これから狙う目標です。',
          1: '▲４六歩。同じ筋の歩を進めて、ぶつける準備をします。',
          2: '△４二銀。',
          3: '▲４八飛と、歩の後ろに回ります。この形が右四間飛車です。',
          4: '△４三銀と、４四の歩を支えました。',
          5: '▲３八銀。右の銀も攻めに使います。',
          6: '△３二金。',
          7: '▲４七銀と、飛車のすぐ前へ進みます。',
          8: '△６二銀。',
          9: '▲５六銀。飛車の前が空き、銀は４五に利きます。攻めの形ができました。',
          10: '△５二金。',
        },
        notesEn: {
          0: '△4四歩 closes the bishop’s road. This pawn is the target from now on.',
          1: '▲4六歩 prepares to push into it on the same file.',
          2: '△4二銀.',
          3: '▲4八飛 stands behind the pawn. This is the Right Fourth File Rook.',
          4: '△4三銀 guards the pawn on 4d.',
          5: '▲3八銀 brings the right silver into the attack.',
          6: '△3二金.',
          7: '▲4七銀 steps right in front of the rook.',
          8: '△6二銀.',
          9: '▲5六銀 clears the rook’s file, and the silver reaches 4e. The attack is set up.',
          10: '△5二金.',
        },
        asks: {
          3: '４四の歩が、角の道をふさいでいます。いちばん押す力の強い駒を、４筋に使ってください。',
          9: '銀が飛車の前に立っています。真ん中の筋へ出して、４五を狙いながら飛車の道を空けてください。',
        },
        asksEn: {
          3: 'The pawn on 4d closes your bishop’s road. Bring your strongest pusher to the fourth file.',
          9: 'Your silver stands in front of your rook. Bring it to the middle file, so that the rook’s road is clear and the silver still aims at 4e.',
        },
        branches: [
          {
            kind: 'main',
            moves: '5i6h 5c5d 7i7h 6b5c 6h7i 7c7d 4i5h',
            notes: {
              0: '▲６八玉。戦いは右で起こるので、玉は左へ動きます。',
              1: '△５四歩。',
              2: '▲７八銀と、玉の壁を作ります。',
              3: '△５三銀。銀が二枚とも、４四の歩を守る形になりました。',
              4: '▲７九玉と、銀の下に入ります。',
              5: '△７四歩。',
              6: '▲５八金。右の金も玉に近づけます。',
            },
            notesEn: {
              0: '▲6八玉 heads left, because the fight will be on the right.',
              1: '△5四歩.',
              2: '▲7八銀 builds a wall for the king.',
              3: '△5三銀. Now both silvers guard the pawn on 4d.',
              4: '▲7九玉 goes under the silver.',
              5: '△7四歩.',
              6: '▲5八金 brings the right gold closer to the king.',
            },
            asks: { 0: '攻める前に、玉を安全にします。戦いになる筋から離れる向きへ動いてください。' },
            asksEn: { 0: 'Make the king safe before you attack. Move it away from the file where the fight will be.' },
            branches: [
              {
                kind: 'main',
                moves: '5a4b 7i8h 9c9d 3g3f',
                notes: {
                  0: '△４二玉。',
                  1: '▲８八玉。美濃囲いを左右反対にした「左美濃」の完成です。角の後ろに玉がいても、狙ってくる相手の角はいません。８筋の飛車は、角と歩が見張ります。',
                  2: '△９四歩。',
                  3: '▲３六歩。桂が３七へ跳ぶ場所を空けておきます。',
                },
                notesEn: {
                  0: '△4二玉.',
                  1: '▲8八玉 completes the Left Mino, a Mino castle in a mirror. The king stands behind the bishop, but no enemy bishop aims at it. Bishop and pawn watch the rook on the eighth file.',
                  2: '△9四歩.',
                  3: '▲3六歩 makes room for the knight on 3g.',
                },
                asks: { 1: 'あと一手で囲いが完成します。玉をさらに奥へ、銀の左隣まで入れてください。' },
                asksEn: { 1: 'One move completes the castle. Take the king one step deeper, to the left of the silver.' },
                branches: [
                  {
                    kind: 'main',
                    slip: true,
                    moves: '3c3d 4f4e',
                    notes: {
                      0: '△３四歩。自然に見えますが、間違いです。４四の歩がいなくなれば、角の道が隅まで通る形になりました。',
                      1: '▲４五歩とぶつけます。取られると角の道が開きます。',
                    },
                    notesEn: {
                      0: '△3四歩 looks natural, but it is a mistake. Now only the pawn on 4d keeps the bishop from the corner.',
                      1: '▲4五歩 makes contact. If Gote takes, the bishop’s road opens.',
                    },
                    asks: { 1: '角の道をふさいでいる歩は、あと一枚です。その歩を動かしにいってください。' },
                    asksEn: { 1: 'Only one pawn still closes your bishop’s road. Make it move.' },
                    branches: [
                      {
                        kind: 'main',
                        moves: '2a3c',
                        notes: { 0: '△３三桂と、歩を取らずに道をふさぎました。しぶとい受けです。' },
                        notesEn: { 0: '△3三桂 blocks the road instead of taking the pawn. A stubborn defense.' },
                        branches: [
                          {
                            kind: 'main',
                            moves: '4e4d 5c4d',
                            asks: { 0: '４四を攻める駒と、守る駒の数をかぞえてください。多ければ、安い駒から入ります。' },
                            asksEn: { 0: 'Count who attacks 4d and who guards it. If you have more, go in with the cheapest piece.' },
                            notes: { 0: '▲４四歩と取ります。攻めは歩・飛車・角の三枚、守りは銀二枚。安い歩から入ります。', 1: '△同銀と取り返しました。' },
                            notesEn: {
                              0: '▲4四歩 takes. Pawn, rook and bishop attack this square, two silvers guard it, and the cheap pawn goes first.',
                              1: '△同銀 takes back.',
                            },
                            branches: [
                              {
                                kind: 'main',
                                moves: '4h4d 4c4d 7g4d',
                                asks: {
                                  0: '歩は取られましたが、攻めの駒はまだ二枚います。角は最後まで残して、数えたとおりに続けてください。',
                                  2: '飛車を取られました。最後の攻め駒で取り返してください。',
                                },
                                asksEn: {
                                  0: 'The pawn is gone, but you still have two attackers. Go on as you counted, and keep the bishop for last.',
                                  2: 'They took your rook. Take back with the last attacker.',
                                },
                                notes: {
                                  0: '▲同飛と銀を取ります。後ろには角がいます。',
                                  1: '△同銀と、飛車を取りました。',
                                  2: '▲同角で二枚目の銀を取ります。飛車一枚と銀二枚の交換で、得をしました。',
                                },
                                notesEn: {
                                  0: '▲同飛 takes the silver, with the bishop behind it.',
                                  1: '△同銀 takes the rook.',
                                  2: '▲同角 takes the second silver. Two silvers for one rook is a good trade.',
                                },
                                branches: [
                                  {
                                    kind: 'main',
                                    moves: '4b3a 4d7a+ 8b9b 7a8a 7d7e 8a9b 9a9b',
                                    notes: {
                                      0: '△３一玉と、角の近くから逃げました。',
                                      1: '▲７一角成で馬（成った角）を作り、飛車に当てます。',
                                      2: '△９二飛と、端へ逃げました。動ける場所の少ない所です。',
                                      3: '▲８一馬と、桂を取りながらもう一度飛車に当てます。',
                                      4: '△７五歩と、飛車を逃がさずに攻めてきました。',
                                      5: '▲９二馬で飛車を取ります。',
                                      6: '△同香と、馬は取られました。',
                                    },
                                    notesEn: {
                                      0: '△3一玉 steps away from the bishop.',
                                      1: '▲7一角成 makes a horse, a promoted bishop, and attacks the rook.',
                                      2: '△9二飛 runs to the edge, where it has little room.',
                                      3: '▲8一馬 takes the knight and attacks the rook again.',
                                      4: '△7五歩 attacks elsewhere and leaves the rook where it is.',
                                      5: '▲9二馬 takes the rook.',
                                      6: '△同香 takes the horse.',
                                    },
                                    asks: {
                                      1: '相手の飛車のそばに、守りのない所があります。飛車に当てながら角を成ってください。',
                                      3: '飛車は端へ逃げました。駒を取りながら、もう一度追いかけてください。',
                                    },
                                    asksEn: {
                                      1: 'There is an unguarded spot beside their rook. Promote your bishop where it attacks the rook.',
                                      3: 'The rook ran to the edge. Chase it again, and win a piece with the same move.',
                                    },
                                    comment:
                                      '飛車を取り返しました。角一枚を渡して、銀二枚と桂が手に入り、玉は囲いの中です。次は飛車を敵陣へ打ち、銀と桂を玉の近くに使って攻めます。',
                                    commentEn:
                                      'Sente has won the rook back. In all, a bishop was traded for two silvers and a knight, and the king is still in its castle. Next, drop the rook in Gote’s camp and use silvers and knight near the king.',
                                  },
                                ],
                              },
                              {
                                kind: 'alt',
                                moves: '7g4d 4c4d 4h4d',
                                notes: {
                                  0: '▲同角と、角から入るのも同じくらいよい手です。',
                                  1: '△同銀と、角を取りました。',
                                  2: '▲同飛で二枚目の銀を取ります。角一枚と銀二枚の交換です。',
                                },
                                notesEn: {
                                  0: '▲同角 goes in with the bishop, and that is about as good.',
                                  1: '△同銀 takes the bishop.',
                                  2: '▲同飛 takes the second silver: two silvers for one bishop.',
                                },
                                comment: '銀が二枚手に入り、飛車も残りました。飛車が狙われたら下がり、取った銀で攻めを続けます。',
                                commentEn: 'Sente has two silvers and keeps the rook. If the rook is attacked, step back and go on with the silvers.',
                              },
                            ],
                          },
                          {
                            kind: 'deviation',
                            moves: '7g4d 4c4d 4e4d',
                            punishNote: '高い角から入ると、銀に取られます。歩で取り返しても、角と銀の交換で損です。安い歩から入ります。',
                            punishNoteEn:
                              'If the expensive bishop goes in first, a silver takes it. The pawn takes back, but a bishop for a silver is a bad trade. Start with the cheap pawn.',
                            notes: {
                              0: '▲４四角と、角から取りにいきました。',
                              1: '△同銀と、角を取られました。',
                              2: '▲同歩と取り返しますが、手に入ったのは銀一枚です。',
                            },
                            notesEn: {
                              0: '▲4四角 takes with the bishop first.',
                              1: '△同銀 takes the bishop.',
                              2: '▲同歩 takes back, but it wins only a silver.',
                            },
                            comment: '一番大事な角がなくなり、攻めが止まりました。同じマスに入るなら、順番は安い駒からです。',
                            commentEn: 'The bishop is gone and the attack stops. When several pieces go to one square, the cheapest goes first.',
                          },
                        ],
                      },
                      {
                        kind: 'alt',
                        moves: '4d4e',
                        notes: { 0: '△同歩と取りました。４四が空いて、角の道が開きます。' },
                        notesEn: { 0: '△同歩 takes. 4d is empty and the bishop’s road is open.' },
                        branches: [
                          {
                            kind: 'main',
                            moves: '7g1a+ 2a3c 1a1b',
                            notes: {
                              0: '▲１一角成と隅まで走ります。香を取り、馬（成った角）ができました。',
                              1: '△３三桂と、馬の帰り道をふさぎました。',
                              2: '▲１二馬と、別の道から出ます。桂に帰り道をふさがれても、端から戻れます。',
                            },
                            notesEn: {
                              0: '▲1一角成 runs to the corner, takes the lance and becomes a horse, a promoted bishop.',
                              1: '△3三桂 closes the way back.',
                              2: '▲1二馬 takes another way out. The horse can return along the edge.',
                            },
                            asks: {
                              0: '歩を取り返す前に、斜めの道をいちばん奥まで見てください。何がいますか？',
                              2: '帰り道が桂でふさがれました。馬は、まっすぐにも一マス動けます。閉じこめられる前に動いてください。',
                            },
                            asksEn: {
                              0: 'Before you take the pawn back, look along the diagonal to its far end. What stands there?',
                              2: 'A knight blocks the way back. A horse can also step one square straight. Move before it gets shut in.',
                            },
                            comment: '歩一枚で香を取り、馬もできました。玉は囲いの中なので安心です。次は取った香を２六へ打ち、馬と二枚で２筋を攻めます。',
                            commentEn:
                              'One pawn bought a lance and a horse, and Sente’s king is safe in its castle. Next, drop the lance on 2f and attack the second file together with the horse.',
                          },
                          {
                            kind: 'deviation',
                            moves: '4h4e 2a3c 4e4h',
                            punishNote: '飛車で歩を取り返すと、△３三桂が飛車に当たり、角の道も閉じます。先に▲１一角成です。',
                            punishNoteEn: 'If the rook takes the pawn back, △3三桂 attacks it and closes the bishop’s road. ▲1一角成 has to come first.',
                            notes: {
                              0: '▲同飛と、目の前の歩を取り返しました。',
                              1: '△３三桂が飛車に当たり、角の道も閉じました。',
                              2: '▲４八飛と、元の場所へ逃げました。',
                            },
                            notesEn: {
                              0: '▲同飛 takes back the nearest pawn.',
                              1: '△3三桂 attacks the rook and closes the road.',
                              2: '▲4八飛 runs back to where it came from.',
                            },
                            comment: '歩の交換だけで終わり、香を取る機会を逃しました。取り返す前に、開いた道の先を見ます。',
                            commentEn: 'Only pawns were traded, and the chance to win the lance is gone. Look down the open road before you take back.',
                          },
                        ],
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    moves: '4b3a 2i3g 3a2b 4f4e 4d4e 5f4e P*4d',
                    notes: {
                      0: '△３一玉と、３三の歩を動かさずに玉を奥へ入れます。いちばん手ごわい指し方です。',
                      1: '▲３七桂。桂も４五を狙います。',
                      2: '△２二玉。',
                      3: '▲４五歩とぶつけて、相手の守りを試します。',
                      4: '△同歩と取りました。',
                      5: '▲同銀と取り返します。歩が一枚、手に入りました。',
                      6: '△４四歩と打って、道を閉め直しました。銀にも当たっています。',
                    },
                    notesEn: {
                      0: '△3一玉 leaves the pawn on 3c at home and tucks the king away. This is the toughest defense.',
                      1: '▲3七桂. The knight aims at 4e too.',
                      2: '△2二玉.',
                      3: '▲4五歩 makes contact and tests the defense.',
                      4: '△同歩 takes.',
                      5: '▲同銀 takes back and leaves Sente with a pawn in hand.',
                      6: '△4四歩 drops a pawn, closes the road again and attacks the silver.',
                    },
                    asks: { 5: '歩を取られました。このマスを狙うために前へ出しておいた駒で、取り返してください。' },
                    asksEn: { 5: 'They took your pawn. Take back with the piece you brought up early to aim at this square.' },
                    branches: [
                      {
                        kind: 'main',
                        slip: [1],
                        moves: '4e5f 3c3d P*4e 8a7c 4e4d',
                        notes: {
                          0: '▲５六銀と引きます。銀が前にいて歩から入れないので、無理をしません。',
                          1: '△３四歩。玉が角の道の先にいるので、これは間違いです。',
                          2: '▲４五歩と打ちます。４四の歩が取ると、角が玉に当たります。だから取れません。',
                          3: '△７三桂と、反対側で攻めの準備をしました。△１二玉と道から外れれば、しっかり受けられました。',
                          4: '▲４四歩と、動けない歩を取ります。',
                        },
                        notesEn: {
                          0: '▲5六銀 steps back. With the silver in front, no pawn can go in first, so Sente does not force it.',
                          1: '△3四歩 is a mistake here, because Gote’s king stands at the end of the bishop’s road.',
                          2: '▲4五歩 drops the pawn. If the pawn on 4d takes it, the bishop hits the king, so it cannot take.',
                          3: '△7三桂 prepares an attack on the other side. Stepping off the diagonal with △1二玉 would have held better.',
                          4: '▲4四歩 takes the pawn that could not move.',
                        },
                        asks: {
                          0: '４四には銀が二枚利いていて、こちらは銀が前なので歩から入れません。銀を取られない場所へ戻してください。',
                          2: '角の道の先に、相手の玉がいます。間にいる歩は動けません。手に入れた歩で攻めてください。',
                          4: '相手は受けませんでした。動けない駒を取ってください。',
                        },
                        asksEn: {
                          0: 'Two silvers guard 4d, and your own silver stands where a pawn would have to go in first. Bring it back to safety.',
                          2: 'Their king stands at the end of your bishop’s road, so the pawn in between cannot move. Attack it with the pawn in your hand.',
                          4: 'They did not defend. Take the piece that cannot move.',
                        },
                        comment: '一度引いても、歩を持って攻め直せました。歩が敵陣の目の前まで進み、次は４三の銀も狙えます。取られても、飛車と角が続きます。',
                        commentEn:
                          'Sente stepped back once and came again with the extra pawn. That pawn now stands at the edge of Gote’s camp and threatens the silver on 4c. If it is taken, rook and bishop follow.',
                      },
                      {
                        kind: 'deviation',
                        moves: '4e4d 4c4d 4h4d 5c4d 7g4d',
                        punishNote: '歩から入れないので、銀と飛車を渡すことになります。もらえるのは銀二枚と歩一枚だけで、攻めも続きません。',
                        punishNoteEn:
                          'No pawn went in first, so this costs a silver and a rook. All it brings is two silvers and a pawn, and the attack runs dry.',
                        notes: {
                          0: '▲４四銀と、銀から突っ込みました。',
                          1: '△同銀。',
                          2: '▲同飛と取り返します。',
                          3: '△同銀と、飛車も取られました。',
                          4: '▲同角。銀は二枚取りましたが、銀と飛車を渡しています。',
                        },
                        notesEn: {
                          0: '▲4四銀 crashes in with the silver first.',
                          1: '△同銀.',
                          2: '▲同飛 takes back.',
                          3: '△同銀 takes the rook too.',
                          4: '▲同角 wins a second silver, but a silver and a rook are gone.',
                        },
                        comment: '本線では歩を渡しましたが、ここでは銀を渡しました。その分だけ損です。先頭に立てる歩がないときは、引いて待ちます。',
                        commentEn:
                          'In the main line a pawn went first. Here it was a silver, and that is the difference. With no pawn to lead, step back and wait.',
                      },
                    ],
                  },
                ],
              },
              {
                kind: 'alt',
                slip: [6],
                moves: '7d7e 7f7e 5c6d 4f4e 6d7e 4e4d 4c4d 7g4d',
                notes: {
                  0: '△７五歩と、左から先に攻めてきました。',
                  1: '▲同歩と取ります。',
                  2: '△６四銀と、７五の歩を取りに出ます。その代わり、４四の守りが一枚減りました。',
                  3: '▲４五歩。相手の銀が離れたので、攻め返します。',
                  4: '△７五銀と歩を取りました。',
                  5: '▲４四歩と、こちらも歩を取ります。',
                  6: '△同銀は間違いです。△３四銀と逃げるほうが粘れました。',
                  7: '▲同角と、銀をただで取りました。もう取り返せる銀はいません。',
                },
                notesEn: {
                  0: '△7五歩 attacks first, on the left.',
                  1: '▲同歩 takes.',
                  2: '△6四銀 goes for the pawn on 7e. In return, 4d has lost one guard.',
                  3: '▲4五歩 hits back, now that the silver has left.',
                  4: '△7五銀 takes the pawn.',
                  5: '▲4四歩 takes a pawn as well.',
                  6: '△同銀 is a mistake. Running with △3四銀 would have held out longer.',
                  7: '▲同角 wins the silver for free. No other silver is there to take back.',
                },
                asks: {
                  3: '相手の銀が、攻めに出ていきました。その銀は、さっきまで何を守っていましたか？',
                  7: '４四を守る駒を、もう一度数えてください。取り返されますか？ 斜めの駒で取ると、次に飛車のそばへ成れます。',
                },
                asksEn: {
                  3: 'Their silver went off to attack. What was it guarding a moment ago?',
                  7: 'Count the guards of 4d again. Can they take back? If you take along the diagonal, you can promote beside their rook next.',
                },
                comment: '銀を得しました。角は飛車の近くの７一にも成れます。攻めてきた駒が、もといた場所を守れなくなったときが、攻め返す機会です。',
                commentEn:
                  'Sente is a silver ahead, and the bishop can promote on 7a, next to the rook. When a defender leaves to attack, hit the place it left.',
              },
            ],
          },
          {
            kind: 'deviation',
            moves: '5f4e 4d4e 4f4e',
            punishNote: '４四の歩が、銀をただ同然で取ります。前へ出るのは、歩をぶつけてからです。先に玉を囲います。',
            punishNoteEn: 'The pawn on 4d takes the silver for next to nothing. Push the pawn first, not the silver, and castle before that.',
            notes: {
              0: '▲４五銀と、囲う前に銀だけで出ました。',
              1: '△同歩と、銀を取られました。',
              2: '▲同歩と取り返しても、銀と歩の交換です。',
            },
            notesEn: {
              0: '▲4五銀 rushes out with the silver alone, before castling.',
              1: '△同歩 takes the silver.',
              2: '▲同歩 takes back, but that is a pawn for a silver.',
            },
            comment: '攻めの主役の銀がいなくなりました。歩の利いているマスへ、歩より高い駒を先に出さないようにします。',
            commentEn: 'The star of the attack is gone. Do not put an expensive piece where a pawn can take it.',
          },
        ],
      },
      {
        kind: 'alt',
        slip: true,
        moves: '3c3d 7g1a+ 3a3b 1a7g',
        notes: {
          0: '△３四歩。角の道を閉じる前にこの歩を動かすのは、大きな間違いです。',
          1: '▲１一角成と、隅の香をただで取ります。',
          2: '△３二銀と、馬の近くを固めました。',
          3: '▲７七馬と、来た道を戻ります。８六もまた守れます。',
        },
        notesEn: {
          0: '△3四歩 moves this pawn before the road is closed. That is a big mistake.',
          1: '▲1一角成 takes the lance in the corner for free.',
          2: '△3二銀 tightens the area around the horse.',
          3: '▲7七馬 returns the way it came and guards 8f again.',
        },
        asks: {
          1: '相手の歩が一つ動きました。角の道は、どこまで通っていますか？',
          3: '馬の仕事は終わりました。道が閉じる前に、出発したマスへ戻して、守りにも使ってください。',
        },
        asksEn: {
          1: 'One of their pawns moved. How far does your bishop’s road reach now?',
          3: 'The horse has done its job. Before the road closes, bring it back to the square it came from, where it also defends.',
        },
        comment: '早くも香を取り、馬もできました。次は銀を上げて玉を囲い、香を持ち駒にしてゆっくり攻めます。',
        commentEn: 'Sente already has a lance in hand and a horse. Next, bring up a silver, castle, and attack without hurry.',
      },
    ],
  },
}
