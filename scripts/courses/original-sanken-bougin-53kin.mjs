export default {
  id: 'sankenbisha-vs-bougin--53kin',
  title: '三間飛車対棒銀：金と銀で歩を守る',
  titleEn: 'Third File Rook vs Climbing Silver: Gold and Silver Guard the Pawns',
  myStrategy: 'sankenbisha',
  opponentStrategy: 'ibisha',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '三間飛車の５三金・４三銀型という標準的な守備配置を新ペタショック定跡（MIT）の候補手と照合し、独立した比較手順を構成。説明はこのアプリ用に新しく執筆。',
  goalFormation:
    '後手は玉８二・銀７二に、金５三と銀４三で中央を守る。先手の銀を３七まで追い返し、飛車を３四、角を７三へ出して、守りの駒を反撃に使える形にする。',
  goalLabel: '銀を追い返し、飛車と角を反撃に使う',
  ideas: [
    {
      ja: '相手の銀が飛車の前の歩のすぐ後ろへ来たら、次は隣の筋で歩をぶつけ、取り返しながら銀が前へ出てきます。その前に、狙われる二つの歩へ金と銀を利かせておきます。',
      en: 'When their silver settles right behind the rook’s pawn, they will clash on the next file and bring the silver forward by recapturing. Before that, cover the pawns it is heading for with a gold and a silver.',
    },
    {
      ja: '攻められる筋で、自分の飛車の前に角がいたら、歩が交換される前に角を引きます。飛車がその筋を直接守れるようになり、角は別の斜めの線から反撃に回れます。',
      en: 'When your bishop stands in front of your rook on the file they are attacking, pull it back before the pawns are traded. The rook then defends the file directly, and the bishop can return on another diagonal as a counterattacker.',
    },
    {
      ja: '歩交換で前へ出た銀には、手に入れた歩をその正面へ打ちます。守りのあるマスなら、銀は下がるか、損な取り合いに入るかしかありません。攻めが一度止まり、あなたの手番が生まれます。',
      en: 'When a silver comes forward through a pawn trade, drop the pawn you gained right in front of it, on a guarded square. It must go back or enter a losing exchange, and their attack pauses while you get time.',
    },
    {
      ja: '同じマスを金と銀のどちらでも取り返せるなら、銀から取ります。相手にもう一枚取られるかもしれないので、先に出す駒は安いほうがよく、最後に取る駒は手元に残ります。',
      en: 'If a gold or a silver can recapture on the same square, take with the silver first. The piece that goes in first may be taken, so let it be the cheaper one; the last to capture stays on the board.',
    },
  ],
  goalSfen: 'ln1g3n1/1ks5l/ppb1gs1p1/2p1ppr1p/P2p2pP1/2P1PP2P/1P1PS1S2/1BKGG2R1/LN5NL b P 1',
  rootComment:
    '後手の三間飛車に、先手が右の銀を２六まで進めて３筋を破ろうとします。飛車の近くへ銀をまっすぐ出すこの攻めを「棒銀」といいます。後手は金を５三、銀を４三に置いて歩を守り、角を３筋からどかして飛車を働かせます。前へ出てきた銀を歩で追い返すのが目標です。',
  rootCommentEn:
    'Gote plays Third File Rook, and Sente sends the right silver to 2f to break the third file. This straight silver attack is called Climbing Silver. Gote guards the pawns with a gold on 5c and a silver on 4c, then moves the bishop off the third file so the rook can work. The goal is to drive the silver back with a pawn.',
  line: {
    moves:
      '2g2f 3c3d 7g7f 4c4d 2f2e 2b3c 3i4h 8b3b 5g5f 3a4b 5i6h 5a6b 6h7h 6b7b 4i5h 7b8b 7i6h 7a7b 6h5g 4a5b 3g3f 5c5d 4g4f 6c6d 4h3g 5b5c 3g2f 4b4c 1g1f 1c1d',
    notes: {
      0: '▲２六歩。先手は飛車の前の歩を伸ばし、２筋から攻めるつもりです。',
      1: '△３四歩。角の通り道を開けます。この歩は、後で飛車が守る３筋の先頭になります。',
      3: '△４四歩。角の交換を避け、玉を囲う時間を作ります。',
      5: '△３三角。２四に利かせて、飛車先の歩交換を防ぎます。',
      7: '△３二飛。３三の角を支え、先手が攻めてくる３筋を飛車でも守れるようにします。',
      9: '△４二銀。３三の角を支えながら、４三へ上がる準備をします。',
      11: '△６二玉。攻められる２筋と３筋から、玉を反対側へ運び始めます。',
      13: '△７二玉。もう一歩、戦いの起きる場所から離れます。',
      15: '△８二玉。棒銀が来る２筋と３筋から、玉を遠ざけました。',
      17: '△７二銀。玉の横に壁を作り、飛車側で戦いが始まっても玉に響きにくくします。',
      19: '△５二金。囲いにつなげながら、次に５三へ出て中央を守ることもできます。',
      21: '△５四歩。先手の５筋の歩を止め、金が５三へ上がる場所を作ります。',
      23: '△６四歩。中央の歩を並べ、後で角を反対側で使うときの道も用意します。',
      24: '▲３七銀。２六か４六へ出て、３筋の攻めに加わる準備です。',
      25: '△５三金。４四の歩を守る仕事を角から引き継ぎます。これで角は自由に動けます。金は玉から離れますが、７二の銀が玉を守っています。',
      26: '▲２六銀。次に▲３五歩とぶつけ、銀を３五へ進めるのが棒銀の狙いです。',
      27: '△４三銀。３四の歩を守ります。４四の歩も、金と銀の二枚で守れました。',
      28: '▲１六歩。端からも攻められるようにしました。',
      29: '△１四歩。先手の歩が１五まで伸びるのを防ぎます。２六の銀が１五へ出る道も、歩で見張れます。',
    },
    notesEn: {
      0: '▲2六歩 pushes the pawn in front of the rook. Sente plans to attack on the second file.',
      1: '△3四歩 opens the bishop’s path. It also leads the third file, which the rook will defend later.',
      3: '△4四歩 avoids a bishop exchange and gives time to castle.',
      5: '△3三角 covers 2d and prevents the rook-pawn exchange.',
      7: '△3二飛 supports the bishop on 3c and brings the rook to the file Sente will attack.',
      9: '△4二銀 supports the bishop on 3c and prepares to rise to 4c.',
      11: '△6二玉 starts taking the king away from the second and third files, where Sente will attack.',
      13: '△7二玉 takes another step away from the coming fight.',
      15: '△8二玉 moves the king away from the side where the climbing silver will come.',
      17: '△7二銀 builds a wall beside the king, so a fight near the rook has less effect on it.',
      19: '△5二金 joins the castle and can also step to 5c to guard the center.',
      21: '△5四歩 stops Sente’s fifth-file pawn and clears 5c for the gold.',
      23: '△6四歩 lines up the central pawns and prepares a path for the bishop to work from the other side later.',
      24: '▲3七銀 can go to 2f or 4f to join an attack on the third file.',
      25: '△5三金 takes over the job of guarding 4d, so the bishop is free to move. The gold leaves the king, but the silver on 7b still protects it.',
      26: '▲2六銀 prepares ▲3五歩 and an advance of the silver to 3e. That is the idea of Climbing Silver.',
      27: '△4三銀 guards the pawn on 3d. The gold and silver now both guard 4d as well.',
      28: '▲1六歩 adds the option of an edge attack.',
      29: '△1四歩 stops Sente’s edge pawn from reaching 1e. The pawn also watches 1e in case the silver on 2f steps there.',
    },
    asks: {
      7: '先手の右の銀が動き始めました。３三の角を支えながら、攻められそうな筋を守れる形にしてください。',
      25: '４四の歩は角だけが守っています。角が自由に動けるように、その仕事を別の駒へ引き継いでください。',
      27: '先手は次に３筋の歩をぶつけられます。３四の歩に守りを付けておいてください。',
    },
    asksEn: {
      7: 'Sente’s right silver is on the move. Support the bishop on 3c and defend the file likely to be attacked.',
      25: 'Only the bishop guards your pawn on 4d. Hand that job to another piece so the bishop is free to move.',
      27: 'Sente can challenge the third-file pawn next. Give your pawn on 3d a defender.',
    },
    comment:
      '３四と４四の歩を、金と銀で守れました。先手の銀が前へ出るには、３筋の歩をぶつけるしかありません。残る宿題は、３筋で飛車の前に立っている角を、いつどかすかです。',
    commentEn:
      'The gold and silver now guard the pawns on 3d and 4d. To advance, Sente’s silver needs a pawn clash on the third file. One job is left: when to move the bishop that stands in front of Gote’s rook on that file.',
    branches: [
      {
        kind: 'alt',
        moves: '3f3e',
        notes: { 0: '▲３五歩。２六の銀を支えに、３筋から攻め始めました。' },
        notesEn: { 0: '▲3五歩 starts the third-file attack, supported by the silver on 2f.' },
        branches: [
          {
            moves: '1a1b',
            notes: {
              0: '△１二香。すぐに歩を取らず、８八の角がにらむ斜めの線の端から香をどかします。４筋の歩が動いても、香を取られません。',
            },
            notesEn: {
              0: '△1二香 does not take yet. It moves the lance off the far end of the diagonal from the bishop on 8h, so the lance stays safe if the fourth file opens.',
            },
            branches: [
              {
                moves: '2h3h',
                notes: { 0: '▲３八飛。飛車と銀を３筋に集め、交換に備えます。次に▲３四歩と取られると、３三の角に当たります。' },
                notesEn: { 0: '▲3八飛 gathers the rook and silver on the third file. Next, ▲3四歩 would capture and attack the bishop on 3c.' },
                branches: [
                  {
                    moves: '3c5a 9g9f 3d3e 2f3e',
                    notes: {
                      0: '△５一角。交換に巻き込まれる前に３筋から離し、飛車の縦の利きを通します。角は後で７三へ回れます。',
                      1: '▲９六歩。先手は３筋を急がず、様子を見ました。',
                      2: '△３五同歩。角がどいて３二の飛車が３筋を守っているので、歩を取って戦えます。',
                      3: '▲３五同銀。銀が前へ出ました。４四の歩にも当たりますが、そこは金と銀が守っています。',
                    },
                    notesEn: {
                      0: '△5一角 leaves the third file before it is caught in the exchange and opens the rook’s line. The bishop can later go to 7c.',
                      1: '▲9六歩. Sente waits and leaves the third file alone for a move.',
                      2: '△3五同歩 is possible now. The bishop has left, so the rook on 3b defends the third file.',
                      3: '▲3五同銀 brings the silver forward. It also attacks the pawn on 4d, but a gold and a silver guard that.',
                    },
                    asks: {
                      0: '先手は飛車と銀を３筋に集めました。自分の飛車の力が通るように、歩が交換される前に準備してください。',
                      2: '飛車が３筋を守れるようになりました。ぶつかったままの歩をどうしますか？',
                    },
                    asksEn: {
                      0: 'Sente has gathered the rook and silver on the third file. Get ready before the pawns are traded so that your own rook can work.',
                      2: 'Your rook now defends the third file. What do you do with the pawns that are still in contact?',
                    },
                    branches: [
                      {
                        moves: 'P*3d',
                        notes: {
                          0: '△３四歩打。交換で得た歩を、銀と飛車に守られたマスへ打って先手の銀を追います。３筋の穴もふさがりました。',
                        },
                        notesEn: {
                          0: '△3四歩打 drops the captured pawn on a square guarded by the silver and rook. It attacks Sente’s silver and closes the third file.',
                        },
                        asks: {
                          0: '先手の銀が３五まで来ました。交換で得たものを使い、守りのあるマスから追い返すにはどうしますか？',
                        },
                        asksEn: {
                          0: 'Sente’s silver has reached 3e. How can you use what you gained in the exchange to drive it back from a protected square?',
                        },
                        branches: [
                          {
                            moves: '3e2f 7c7d 9f9e 6d6e',
                            notes: {
                              0: '▲２六銀。銀が元のマスへ戻り、先手の攻めは一度止まりました。',
                              1: '△７四歩。５一の角が７三へ出る場所を作ります。',
                              2: '▲９五歩。先手は玉側の端で歩を伸ばしました。',
                              3: '△６五歩。６四を空け、７三から先手陣へ向かう角の道を通します。',
                            },
                            notesEn: {
                              0: '▲2六銀 returns the silver to its earlier square, and the attack pauses.',
                              1: '△7四歩 makes room for the bishop on 5a to come out to 7c.',
                              2: '▲9五歩. Sente gains space on the edge near Gote’s king.',
                              3: '△6五歩 clears 6d and opens the diagonal from 7c toward Sente’s camp.',
                            },
                            asks: {
                              1: '攻めが止まり、手番が来ました。５一で待っている角の出口を作ってください。',
                              3: '出口はできましたが、その先の道に自分の歩が立っています。先手陣まで見通せるようにしてください。',
                            },
                            asksEn: {
                              1: 'The attack has stopped and it is your turn. Make an exit for the bishop waiting on 5a.',
                              3: 'The exit is ready, but your own pawn stands on the road beyond it. Open the view toward Sente’s camp.',
                            },
                            comment:
                              '角を７三へ出す準備ができました。先手が待つなら角で反撃し、端を攻めてきたら先に受けます。相手の次の手を見て選び分けてください。',
                            commentEn:
                              'The bishop is ready to come out to 7c. If Sente waits, use it to strike back; if Sente attacks the edge, defend first. Look at the next move before choosing.',
                            branches: [
                              {
                                kind: 'alt',
                                moves: '6i6h 5a7c 2f3g 3d3e 3h2h 3b3d',
                                notes: {
                                  0: '▲６八金上。先手は玉の横を固めました。すぐの攻めではありません。',
                                  1: '△７三角。４六の歩と９五の歩を同時ににらみます。３筋で邪魔だった角が、反対側から攻めに加わりました。',
                                  2: '▲３七銀。４六の歩を守るため、攻めの銀がさらに下がりました。',
                                  3: '△３五歩。銀が下がったので、歩を進めて場所を取ります。３二の飛車が後ろから支えています。',
                                  4: '▲２八飛。３筋の攻めをあきらめ、飛車が２筋へ戻りました。',
                                  5: '△３四飛。飛車が前線へ出ます。３五の歩を支え、横からは２四も守ります。攻めにも受けにも働く位置です。',
                                },
                                notesEn: {
                                  0: '▲6八金上 closes the king’s side and makes no immediate threat.',
                                  1: '△7三角 eyes the pawns on 4f and 9e together. The bishop that was in the way on the third file has joined the attack from the other side.',
                                  2: '▲3七銀. The attacking silver goes back again to guard the pawn on 4f.',
                                  3: '△3五歩 takes space now that the silver has gone back. The rook on 3b supports the pawn from behind.',
                                  4: '▲2八飛. Sente gives up on the third file and the rook returns to the second.',
                                  5: '△3四飛 brings the rook to the front. It supports the pawn on 3e and guards 2d sideways, so it works for attack and defense.',
                                },
                                asks: {
                                  1: '先手は囲いに手を戻しました。道が開いた今、待たせておいた反撃を始めてください。',
                                  3: '先手の銀が下がり、３筋の前が空きました。後ろの飛車を頼りに、場所を広げてください。',
                                  5: '３筋の歩が前へ進み、後ろに空いたマスができました。攻めにも守りにも動ける形を作ってください。',
                                },
                                asksEn: {
                                  1: 'Sente has gone back to castling. The road is open, so start the counterattack you have been preparing.',
                                  3: 'Sente’s silver has gone back and left space on the third file. Take more ground with your rook behind you.',
                                  5: 'Your third-file pawn has moved up and left an empty square behind it. Set up for both attack and defense.',
                                },
                                comment:
                                  '棒銀の銀は３七まで下がり、後手の飛車と角はどちらも前で働いています。形勢はまだほぼ互角です。次は角の利きを生かして、４六か９五の歩を狙う攻めを組み立てます。',
                                commentEn:
                                  'The climbing silver is back on 3g, while Gote’s rook and bishop both work in front. The game is still close to even. Next, build an attack on the pawn at 4f or 9e, where the bishop already points.',
                              },
                              {
                                kind: 'alt',
                                moves: '1f1e',
                                notes: { 0: '▲１五歩。今度は銀と香を使って端を攻めてきました。' },
                                notesEn: { 0: '▲1五歩 turns to the edge, backed by the silver and lance.' },
                                branches: [
                                  {
                                    slip: [1],
                                    moves: '1d1e 2f1e 1b1e 1i1e 5a1e 3h1h 1e3c',
                                    notes: {
                                      0: '△同歩。反撃の準備ができていても、先に届く攻めを受けます。',
                                      1: '▲同銀。先手は銀で取り返しました。',
                                      2: '△同香。香で銀を取ります。１二に上がっておいた香が、端の守りに働きました。',
                                      3: '▲同香。香を取り返されましたが、香と銀の交換なので後手の得です。',
                                      4: '△同角。５一から１五まで斜めの道が空いています。守りのない香も取れました。',
                                      5: '▲１八飛。飛車を端へ回し、角を追ってきました。',
                                      6: '△３三角。取るものを取ったら、安全な場所へ戻ります。２四と４四も守れます。',
                                    },
                                    notesEn: {
                                      0: '△同歩. Even with a counterattack ready, Gote answers the threat that arrives first.',
                                      1: '▲同銀. Sente recaptures with the silver.',
                                      2: '△同香 takes the silver. The lance on 1b was already in place to guard the edge.',
                                      3: '▲同香 takes back, but Gote has traded a lance for a silver, which is a gain.',
                                      4: '△同角. The diagonal from 5a to 1e is empty, and nothing protects the lance, so Gote wins that too.',
                                      5: '▲1八飛 brings the rook to the edge to chase the bishop.',
                                      6: '△3三角 goes back to safety after collecting the gains. It also guards 2d and 4d.',
                                    },
                                    asks: {
                                      0: '先手は端に攻めを移しました。放っておくと１四に攻めの足場を作られます。先にどう応じますか？',
                                      2: '先手は銀で取り返してきました。その銀に利いている駒を確かめて、続きを指してください。',
                                      4: '端に出てきた香には守りがありません。盤の反対側から届く駒を探してください。',
                                      6: '飛車に追われました。守りにも役立つ、安全な場所へ下がってください。',
                                    },
                                    asksEn: {
                                      0: 'Sente has switched to the edge. If you ignore it, a base for the attack appears on 1d. What comes first?',
                                      2: 'Sente recaptured with the silver. Check which of your pieces reaches it, then continue.',
                                      4: 'Nothing protects the lance that came forward. Look for a piece that reaches it from across the board.',
                                      6: 'The rook is chasing you. Step back to a safe place that also helps the defense.',
                                    },
                                    comment:
                                      '後手は香を一枚渡して、銀と香を取りました。早い端攻めは、受ける駒がそろっていれば怖くありません。次は手に入れた銀と香を使い、１筋の守りを固めてから反撃します。',
                                    commentEn:
                                      'Gote gave one lance and won a silver and a lance. An early edge attack is not frightening when enough defenders are ready. Next, use the new pieces to secure the first file, then strike back.',
                                  },
                                  {
                                    kind: 'deviation',
                                    slip: [2],
                                    moves: '5a7c 1e1d 1b1d 1i1d',
                                    notes: {
                                      0: '△７三角。準備していた反撃を急ぎました。しかし、先手の攻めのほうが先に届きます。',
                                      1: '▲１四歩。端の歩を取り、１二の香を誘い出します。',
                                      2: '△同香。歩は取れますが、香が前へつり出されます。',
                                      3: '▲同香。香を取られ、端の守りが崩れました。',
                                    },
                                    notesEn: {
                                      0: '△7三角 hurries with the planned counterattack, but Sente’s attack arrives first.',
                                      1: '▲1四歩 takes the edge pawn and tempts the lance on 1b to come forward.',
                                      2: '△同香 wins the pawn, but the lance is pulled forward.',
                                      3: '▲同香 takes the lance, and the edge defense falls apart.',
                                    },
                                    punishNote: '攻め合うと▲１四歩と取り込まれます。そこで香で取り返すと、１九の香に取られます。',
                                    punishNoteEn:
                                      'If Gote attacks elsewhere, ▲1四歩 breaks in. Taking back with the lance puts it in reach of Sente’s lance on 1i.',
                                    comment:
                                      '反撃の手そのものは良くても、順番が逆でした。相手の次の一手で駒を失うなら、先に受けます。次からは△同歩と取り、銀が出てきたところを香で取ってください。',
                                    commentEn:
                                      'The counterattack was a good move in the wrong order. If their next move wins a piece, defend first. Next time, take with △同歩 and capture the silver with the lance when it comes.',
                                  },
                                ],
                              },
                            ],
                          },
                          {
                            kind: 'alt',
                            slip: true,
                            moves: '3e4d 4c4d 8h4d 5c4d',
                            notes: {
                              0: '▲４四銀。先手は下がらず、歩を取って突っ込んできました。しかし、そこは二枚で守っているマスです。これは誤りです。',
                              1: '△同銀。まず銀で取ります。取り返される駒は、金より安い銀のほうがよいからです。',
                              2: '▲同角。先手は角で銀を取りました。４四は敵陣の外なので、角は成れません。',
                              3: '△同金。控えていた金で角を取ります。二枚で守っていたので、最後に取るのは後手です。',
                            },
                            notesEn: {
                              0: '▲4四銀. Sente takes a pawn instead of retreating, but two Gote pieces guard that square. This is a mistake.',
                              1: '△同銀. Take with the silver first. If a piece will be captured next, let it be the cheaper silver, not the gold.',
                              2: '▲同角. The bishop takes the silver. 4d is outside the enemy camp, so it cannot promote.',
                              3: '△同金. The waiting gold takes the bishop. With two defenders, Gote makes the last capture.',
                            },
                            asks: {
                              1: '４四は二枚で守っています。次に取り返されてもよいのは、どちらの駒ですか？',
                              3: '角が守りのマスに飛び込んできました。もう一枚の守りを働かせてください。',
                            },
                            asksEn: {
                              1: 'Two of your pieces guard 4d. Which one can you better afford to have captured next?',
                              3: 'The bishop has jumped onto a guarded square. Put your second defender to work.',
                            },
                            comment:
                              '後手は銀と歩を渡し、銀と角を取りました。角一枚の大きな得です。先手の攻めは止まったので、次は飛車を働かせて攻めに回ります。',
                            commentEn:
                              'Gote gave a silver and a pawn and won a silver and a bishop, a whole bishop ahead. Sente’s attack is over, so Gote can bring the rook into play and attack next.',
                          },
                        ],
                      },
                      {
                        kind: 'deviation',
                        moves: '3b3e 3h3e P*3d 3e3i',
                        notes: {
                          0: '△同飛。目の前の銀を取りましたが、後ろに先手の飛車がいます。',
                          1: '▲同飛。飛車を取られました。銀一枚と飛車の交換です。',
                          2: '△３四歩打。今から歩を打っても、もう遅すぎます。',
                          3: '▲３九飛。先手の飛車は安全に下がり、持ち駒にも飛車があります。',
                        },
                        notesEn: {
                          0: '△同飛 grabs the silver, but Sente’s rook stands behind it.',
                          1: '▲同飛 takes the rook. Gote has given a rook for a silver.',
                          2: '△3四歩打. Dropping the pawn now is too late.',
                          3: '▲3九飛. Sente’s rook retreats safely, and another rook is in hand.',
                        },
                        punishNote: '３五の銀は３八の飛車が守っています。飛車で取ると▲同飛と取り返され、銀と飛車の交換になります。',
                        punishNoteEn:
                          'The rook on 3h protects the silver on 3e. If Gote’s rook takes, ▲同飛 recaptures, and Gote has traded a rook for a silver.',
                        comment:
                          '取れる駒でも、守りがあれば高い駒で取ってはいけません。後ろに何がいるかを先に見ます。次からは、手に入れた歩を△３四歩と打ち、安い駒で銀を追い返してください。',
                        commentEn:
                          'Do not use an expensive piece to take something protected. Look at what stands behind it first. Next time, drop the pawn with △3四歩 and drive the silver back with your cheapest piece.',
                      },
                    ],
                  },
                  {
                    kind: 'deviation',
                    slip: [2],
                    moves: '7c7d 3e3d 4c3d 3h3d',
                    notes: {
                      0: '△７四歩。後の角の出口を先に作りましたが、角はまだ飛車の前にいます。',
                      1: '▲３四歩。角に当てました。角が３三にいる間、後手の飛車は３四に届きません。',
                      2: '△同銀。角は助かりますが、銀が先手の飛車の正面に出ました。',
                      3: '▲同飛。銀をただで取られました。３二の飛車は、自分の角が前にいるので取り返せません。',
                    },
                    notesEn: {
                      0: '△7四歩 prepares the bishop’s later exit, but the bishop still stands in front of the rook.',
                      1: '▲3四歩 attacks the bishop on 3c. While the bishop stays there, it blocks Gote’s rook from reaching 3d.',
                      2: '△同銀 saves the bishop, but the silver now faces Sente’s rook.',
                      3: '▲同飛 wins the silver for free. Gote’s rook on 3b cannot recapture because its own bishop is in the way.',
                    },
                    punishNote: '角をどかすのが一手遅れました。▲３四歩が角に当たり、取り返した銀も飛車に取られます。',
                    punishNoteEn: 'The bishop leaves one move too late. ▲3四歩 attacks it, and the silver that recaptures falls to Sente’s rook.',
                    comment:
                      '飛車が後ろにいても、間に自分の角がいると守りになりません。相手の飛車が同じ筋へ来たら、ほかの準備より先に角をどかします。次からは△５一角を急いでください。',
                    commentEn:
                      'A rook behind is no protection when Gote’s own bishop stands in between. When their rook comes to the same file, move the bishop before anything else. Next time, hurry with △5一角.',
                  },
                ],
              },
              {
                kind: 'alt',
                slip: [4],
                moves: '3e3d 4c3d 2h3h 3c5a 2f3e 3d3e 3h3e 3b3e',
                notes: {
                  0: '▲３四歩。先手は準備をせず、すぐに歩を取ってきました。',
                  1: '△同銀。４三に上がっておいた銀で取り返します。角への当たりも消えました。',
                  2: '▲３八飛。今度は飛車で３四の銀を狙います。',
                  3: '△５一角。３四の銀は、飛車の力が届けば守れます。間にいる角をどかします。',
                  4: '▲３五銀。先手の誤りです。後ろに飛車がいるので大丈夫だと考えました。',
                  5: '△同銀。ぶつかってきた銀を取ります。３五は、後手の飛車もにらんでいるマスです。',
                  6: '▲同飛。先手は飛車で銀を取り返しました。',
                  7: '△同飛。飛車を取りました。角を先にどかしておいたので、飛車の力が３五まで届きました。',
                },
                notesEn: {
                  0: '▲3四歩. Sente grabs the pawn at once, without preparing.',
                  1: '△同銀. The silver on 4c was ready for this. It recaptures, and the attack on the bishop is gone.',
                  2: '▲3八飛. Now the rook aims at the silver on 3d.',
                  3: '△5一角. The rook can protect the silver on 3d if its path is open, so the bishop steps out of the way.',
                  4: '▲3五銀 is a mistake. Sente trusts the rook behind it to keep it safe.',
                  5: '△同銀 takes the silver. Gote’s rook also looks at 3e.',
                  6: '▲同飛. Sente’s rook takes the silver back.',
                  7: '△同飛 takes the rook. Because the bishop had already moved away, Gote’s rook reaches 3e.',
                },
                asks: {
                  1: '歩を取られ、角にも当たっています。この瞬間のために上がっておいた駒で応じてください。',
                  3: '３四の銀が飛車に狙われています。守れるはずの味方の道が、ふさがっていませんか？',
                  5: '銀がぶつかってきました。３五で取り合いになったとき、最後に取れるのはどちらですか？',
                  7: '先手の飛車が前へ出てきました。あなたの駒の道は、そこまで通っていますか？',
                },
                asksEn: {
                  1: 'They took a pawn and attack your bishop. Answer with the piece you prepared for this moment.',
                  3: 'The rook is aiming at your silver on 3d. Is something blocking the friend that should protect it?',
                  5: 'Their silver has run into yours. If captures continue on 3e, who takes last?',
                  7: 'Sente’s rook has come forward. Is the road from your piece to that square open?',
                },
                comment:
                  '銀どうしを交換し、さらに飛車を取りました。取り合いの前に角をどかした一手が効いています。次は△３九飛成と先手陣へ入り、桂や香を取りながら攻めます。',
                commentEn:
                  'Silvers were traded and Gote won a rook on top. Moving the bishop before the captures made it work. Next, promote the rook on 3i and attack while picking up the knight and lance.',
              },
            ],
          },
          {
            kind: 'alt',
            moves: '3c5a 2h3h 3d3e 2f3e P*3d 3e2f 7c7d',
            notes: {
              0: '△５一角。香を上げずに、角を先に３筋から外す指し方です。４四の歩は金と銀が守っているので、角が離れても残ります。',
              2: '△３五同歩。３二の飛車の道が通ったので取れます。',
              3: '▲３五同銀。４四の歩に、角と銀の二枚が当たりました。',
              4: '△３四歩打。銀に当て、３筋を閉じます。先手は銀を引くか、４四で取り合うかを決める必要があります。',
              5: '▲２六銀。銀が引き、攻めが止まりました。',
              6: '△７四歩。香を上げなかった分、角の出口を一手早く作れました。',
            },
            notesEn: {
              0: '△5一角 skips the lance move and takes the bishop off the file at once. The gold and silver still guard the pawn on 4d.',
              2: '△3五同歩 is possible because the path of the rook on 3b is open.',
              3: '▲3五同銀. The silver joins the bishop in attacking the pawn on 4d.',
              4: '△3四歩打 attacks the silver and closes the file. Sente must choose between retreating and exchanging on 4d.',
              5: '▲2六銀. The silver goes back and the attack stops.',
              6: '△7四歩. Without the lance move, Gote makes the bishop’s exit one move earlier.',
            },
            comment:
              '同じ形に一手早く着きました。その代わり、１一の香は８八の角の斜めの線に残っています。中央の歩を動かすときは、香を取られないかを先に確かめてください。',
            commentEn:
              'Gote reaches the same setup one move faster. In return, the lance on 1a stays on the diagonal of the bishop on 8h. Before moving a central pawn, check that this lance is safe.',
          },
        ],
      },
      {
        kind: 'alt',
        slip: true,
        moves: '2f1e 1d1e 1f1e 3d3e 1e1d 3e3f',
        notes: {
          0: '▲１五銀。先手は準備を待たず、銀だけで端へ突っ込んできました。これは誤りです。',
          1: '△同歩。１四の歩で銀を取ります。前の手で突いておいた歩が、１五を見張っていました。',
          2: '▲同歩。先手が取り返したのは歩一枚だけです。',
          3: '△３五歩。銀のいなくなった３筋で攻め返します。先手の端攻めは、一枚足りないので急ではありません。',
          4: '▲１四歩。先手は端を進めてきました。',
          5: '△３六歩。歩が敵陣の一歩手前まで来ました。次に成れば、先手の飛車のすぐ近くに入り込めます。',
        },
        notesEn: {
          0: '▲1五銀 is a mistake. The silver charges at the edge alone, without preparation.',
          1: '△同歩 takes the silver. The pawn pushed to 1d on the last move was watching 1e.',
          2: '▲同歩. All Sente gets back is one pawn.',
          3: '△3五歩 hits back on the third file, which the silver has left. The edge attack is a piece short, so it is not urgent.',
          4: '▲1四歩. Sente pushes on at the edge.',
          5: '△3六歩. The pawn is one step from Sente’s camp. If it promotes next, it lands close to Sente’s rook.',
        },
        asks: {
          1: '銀が一枚で飛び込んできました。そのマスを見張っている駒はありますか？',
          3: '銀を一枚得しました。攻めの駒がいなくなった筋で、飛車を生かして攻め返してください。',
          5: '端の攻めと、あなたの攻めのどちらが早いですか？飛車の前をもう一歩進めてください。',
        },
        asksEn: {
          1: 'A single silver has jumped in. Is one of your pieces watching that square?',
          3: 'You are a silver ahead. Hit back with your rook’s help on the file their attacker has left.',
          5: 'Whose attack is faster, the one on the edge or yours? Take one more step in front of your rook.',
        },
        comment:
          '後手は歩と交換で銀を取り、３筋の歩も敵陣の前まで進みました。端の歩を突いておいた一手が役に立っています。次は△３七歩成で、先手の飛車のそばに成り駒を作ります。',
        commentEn:
          'Gote won a silver for a pawn, and the third-file pawn stands in front of Sente’s camp. Pushing the edge pawn earlier paid off. Next, △3七歩成 makes a promoted pawn beside Sente’s rook.',
      },
    ],
  },
}
