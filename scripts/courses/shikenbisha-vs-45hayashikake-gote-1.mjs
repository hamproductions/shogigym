import rookChase from './branches/rook-chase.mjs'

export default {
  id: 'shikenbisha-vs-45hayashikake--gote-1',
  title: '後手四間飛車対４五歩早仕掛け：飛車で角を追いかける',
  titleEn: 'Gote Fourth File Rook vs the Early 4e Pawn Attack: Chase the Bishop with the Rook',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'hayashikake45',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '四間飛車と４五歩早仕掛けの基本配置をもとに、やねうら王の新ペタショック定跡（MIT）の候補手とエンジン検証で手順を構成。解説はこのアプリのために書き下ろし。',
  goalFormation:
    '後手は４六の歩を飛車で支え、玉を７二へ寄って８三と６三を守りました。４四に浮いた飛車で７四の角を追い、中央の歩を交換します。５五に進んだ飛車が、６五の角に横から当たり、逃げ道の５六も押さえています。',
  goalLabel: '飛車で先手の角を追う',
  ideas: [
    {
      ja: '角交換になりそうなときは、交換の前に、自分の飛車へ斜めに届くマスを探しておきます。角を持った相手が最初に狙うのは、たいてい飛車だからです。',
      en: 'When a bishop trade is coming, look beforehand for squares that reach your rook diagonally. The rook is usually the first thing an opponent with a bishop in hand will aim at.',
    },
    {
      ja: '伸ばした歩の後ろで飛車が狙われたら、同じ筋のまま後ろへ引きます。縦の支えが残るので、逃げた後も歩を前へ進められます。',
      en: 'When your rook is attacked behind an advanced pawn, drop back along the same file. The pawn keeps its support, so it can still move forward afterwards.',
    },
    {
      ja: '一枚の角に二か所から成り込まれそうなときは、両方に利く駒を探します。一か所ずつ守ると一手足りないので、玉が寄るだけで済むなら一番得です。',
      en: 'When one bishop threatens to promote on two squares, look for a single piece that covers both. Guarding them one at a time leaves you a move short, and a king step that does it also takes you toward safety.',
    },
  ],
  goalSfen: 'lnsg1g2l/2k3s2/pp1p2npp/6p2/3Br2P1/2P2p3/PP1P2P1P/2K1GS1R1/LNSG3NL b 2Pb2p 1',
  rootComment:
    '先手が玉を囲う前に▲４五歩と突き、角交換から速い攻めを狙う早仕掛けに対する指し方です。後手は歩を取って角道が開くのを受け入れ、交換後の角の打ち込みに飛車と玉を対応させます。角が飛車に当たる斜めの線と、８三や６三の歩の守りを毎回確かめてください。',
  rootCommentEn:
    'Sente attacks before castling, pushing ▲4五歩 to force a bishop trade and quick play. Gote accepts the pawn, lets the diagonal open and then adjusts the rook and king to the bishop drops that follow. Keep checking the diagonals that reach Gote’s rook and the protection of the pawns on 8c and 6c.',
  line: {
    moves: '7g7f 3c3d 2g2f 4c4d 2f2e',
    notes: {
      1: '△３四歩で角道を開けます。先手が攻めてきたとき、角がすぐ働ける形です。',
      3: '△４四歩で角道を閉じます。先手の早仕掛けは、この歩にすぐぶつかってきます。',
    },
    notesEn: {
      1: '△3四歩 opens the bishop’s diagonal, so the bishop is ready when Sente attacks.',
      3: '△4四歩 closes the diagonal. The early attack will strike at this pawn immediately.',
    },
    branches: [
      {
        kind: 'main',
        moves: '2b3c 4g4f 8b4b',
        asks: {
          0: '先手の飛車が歩を取り返しに出てくるとしたら、どこで待ち受けますか？',
          2: '２筋での交換は防ぎました。次に歩がぶつかる筋を見て、後ろから支えを足すには？',
        },
        asksEn: {
          0: 'If the pawns trade, their rook can come out to take back. How would you meet it?',
          2: 'The second file is safe for now. Where are the pawns about to clash? Back yours up from behind.',
        },
        notes: {
          0: '△３三角で２四に利かせます。２四で歩を交換して先手の飛車が出てきたら、その飛車を取れます。',
          1: '▲４六歩。先手は２筋を見送って、４五で歩をぶつける準備です。',
          2: '△４二飛で四間飛車です。４四の歩を角と飛車が支え、４五で取ったあとも飛車の支えが残ります。',
        },
        notesEn: {
          0: '△3三角 guards 2d. After a pawn trade, your bishop could take the rook there.',
          1: '▲4六歩 shifts the threat. Sente is getting ready to push to 4e.',
          2: '△4二飛 completes Fourth File Rook. The bishop and rook both guard the pawn on 4d. If it takes on 4e, the rook will still guard it.',
        },
        branches: [
          {
            kind: 'main',
            slip: [2],
            moves: '3i4h 5a6b 4f4e 4d4e 5g5f',
            asks: {
              1: '仕掛けが迫っています。戦いになる４筋から玉を離し始める手はどれですか？',
              3: '取れば角道が開きますが、こちらの角には桂の守りがあります。このぶつかった歩にどう応じますか？',
            },
            asksEn: {
              1: 'The attack is close. Which move starts taking your king away from the fourth file?',
              3: 'Capturing opens the diagonal, but your bishop is protected by the knight. How do you answer the pawn contact?',
            },
            notes: {
              0: '▲４八銀は、仕掛けの後に銀を前へ使うための準備です。',
              1: '△６二玉。先手は玉を囲わないまま攻めてくるので、こちらは一手でも玉を戦場から離しておきます。',
              2: '▲４五歩は角道を開かせる狙いですが、急ぎすぎました。４八の銀はまだ４五に届きません。',
              3: '△同歩で歩を得ます。角どうしが向かい合いますが、３三は桂に守られています。',
              4: '▲５六歩は、角交換の後に中央を使うための手です。',
            },
            notesEn: {
              0: '▲4八銀 prepares to bring the silver forward once the fight begins.',
              1: '△6二玉 takes a step away from the fight while Sente’s king is still in the center.',
              2: '▲4五歩 tries to open the diagonal too soon. The silver on 4h still cannot take back on 4e.',
              3: '△同歩 wins a pawn. The bishops now face each other, but the knight guards 3c.',
              4: '▲5六歩 prepares central play after the bishop trade.',
            },
            branches: [
              {
                kind: 'main',
                moves: '4b4c 8h3c+ 2a3c B*6e',
                asks: {
                  0: '角が向かい合いました。先に交換する手と、相手に交換させる手を比べましょう。',
                  2: '飛車でも桂でも馬を取り返せます。眠っていた駒を使い、２五の歩にも当てる取り方はどちらですか？',
                },
                asksEn: {
                  0: 'The bishops face each other. Would you trade first or leave that choice to Sente?',
                  2: 'The rook or the knight can take the horse. Which capture develops an idle piece and also hits the pawn on 2e?',
                },
                notes: {
                  0: '△４三飛は３三を横から守りますが、少し遅い手です。角交換の後、飛車が斜めから狙われます。先に角を交換する手や、歩を伸ばす手もあります。',
                  1: '▲３三角成と交換します。馬が飛車に当たるので、すぐ取り返す必要があります。',
                  2: '△同桂で桂が前に出て、２五の歩に当たりました。飛車で取るより、４筋の飛車をそのまま使えます。',
                  3: '▲６五角は、５四を通って４三の飛車に当てる手です。反対側では８三も狙っています。',
                },
                notesEn: {
                  0: '△4三飛 guards 3c from the side. This slower move gives Sente a target for a bishop drop after the trade. Trading first or pushing the pawn is faster.',
                  1: '▲3三角成 trades. The horse attacks the rook, so it must be captured at once.',
                  2: '△同桂 develops the knight with an attack on 2e, and the rook can stay on the fourth file.',
                  3: '▲6五角 attacks the rook on 4c through 5d. In the other direction it also aims at 8c.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '4c4b 5i6h 4e4f',
                    notes: {
                      0: '△４二飛と一つ引けば角の斜めの線から外れます。４五の歩への縦の利きも残りました。',
                      2: '△４六歩で４七に利かせ、４八の銀が真っすぐ出られないようにします。飛車がこの歩を後ろから支えています。',
                    },
                    notesEn: {
                      0: '△4二飛 steps off the diagonal and still supports the pawn on 4e along the file.',
                      2: '△4六歩 covers 4g, so the silver on 4h cannot step straight ahead. The rook supports the pawn from behind.',
                    },
                    asks: {
                      0: '角に飛車を狙われました。４筋の歩を支え続けられる逃げ場所はどこですか？',
                      2: '飛車に支えられた歩があります。先手の銀が前へ出るのを抑える手はどれですか？',
                    },
                    asksEn: {
                      0: 'The bishop attacks your rook. Where can it go and still support the fourth-file pawn?',
                      2: 'Your rook supports a pawn on its file. Which move uses it to hold back Sente’s silver?',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '4i5h 7c7d 5f5e 3a3b 6e7d',
                        notes: {
                          1: '△７四歩で８三への斜めの線を止めます。この歩自体は角に取られますが、いきなり馬を作られるのは防げます。',
                          3: '△３二銀で３三の桂を後ろから支えます。桂が動いた後の３筋を補強する手です。',
                          4: '▲７四角と歩を取り、８三と６三への成り込みを同時に狙います。',
                        },
                        notesEn: {
                          1: '△7四歩 blocks the line to 8c. The bishop can take this pawn, but it cannot promote right away.',
                          3: '△3二銀 supports the knight on 3c from behind and strengthens the third file.',
                          4: '▲7四角 takes the pawn and threatens to promote on 8c or 6c.',
                        },
                        asks: {
                          1: '６五の角は８三への成り込みを狙っています。その斜めの線を遮る手はどれですか？',
                        },
                        asksEn: {
                          1: 'The bishop on 6e wants to promote on 8c. Which move blocks that diagonal?',
                        },
                        branches: [
                          {
                            kind: 'main',
                            moves: '6b7b',
                            notes: {
                              0: '△７二玉で８三と６三の両方を守りました。玉を寄せる手が、そのまま受けになっています。',
                            },
                            notesEn: {
                              0: '△7二玉 guards both 8c and 6c. The king moves toward safety and defends at the same time.',
                            },
                            asks: {
                              0: '角は８三と６三の両方を狙っています。一手で二か所を守り、玉も戦いの場所から遠ざける手はどれですか？',
                            },
                            asksEn: {
                              0: 'The bishop now aims at both 8c and 6c. Which single move guards both and also takes your king away from the fight?',
                            },
                            comment:
                              '玉が寄るだけで、８三と６三の両方を守れました。歩は一枚取られましたが、先手の角は前に出たままです。次は飛車を使って、その角を追います。',
                            commentEn:
                              'One king step guarded both 8c and 6c. Gote lost a pawn, but Sente’s bishop is still out in the open. Next, use the rook to chase it.',
                            branches: [
                              rookChase,
                              {
                                kind: 'alt',
                                slip: true,
                                moves: '7d8c+ 7b8c 6h7h 7a7b',
                                notes: {
                                  0: '▲８三角成と、守りを無視して飛び込んできました。',
                                  1: '△同玉で馬を取ります。玉は危険な筋にいないので、安心して取れます。',
                                  3: '△７二銀と、前へ出た玉のそばに守りを置きます。',
                                },
                                notesEn: {
                                  0: '▲8三角成 jumps in without looking at the guard.',
                                  1: '△同玉 takes the horse. No Sente piece reaches that square, so the king can capture safely.',
                                  3: '△7二銀 brings a defender next to the king that stepped forward.',
                                },
                                asks: {
                                  1: '馬が玉のすぐ隣に来ました。取った後に取り返されるかを確かめて応じてください。',
                                  3: '角を得しました。玉が一段上がったままなので、近くに守りの駒を寄せてください。',
                                },
                                asksEn: {
                                  1: 'A horse has landed next to your king. Check whether anything could recapture, then respond.',
                                  3: 'You have won a bishop. Your king has moved up a rank, so bring a defender next to it.',
                                },
                                comment: '先手は歩二枚のために角を失いました。二枚持った角はいつでも打てるので、先に玉を下の段へ戻して安全にします。',
                                commentEn:
                                  'Sente lost a bishop for two pawns. Gote now holds two bishops and can drop them at any time, so make the king safe first.',
                              },
                            ],
                          },
                          {
                            kind: 'deviation',
                            moves: '4a5b 7d8c+ 7a7b 8c5f',
                            punishNote: '７四の角は８三と６三の両方へ成れます。囲いを急ぐと▲８三角成で、歩を取られて馬を作られます。',
                            punishNoteEn: 'The bishop on 7d can promote on 8c or 6c. If Gote hurries to castle, ▲8三角成 takes a pawn and makes a horse.',
                            notes: {
                              0: '△５二金は囲いの基本の手ですが、８三を守っていません。',
                              1: '▲８三角成と、歩を取って馬ができました。',
                              2: '△７二銀と馬に当てて追い返します。',
                              3: '▲５六馬と引かれ、先手だけが強い馬を持つ形になりました。',
                            },
                            notesEn: {
                              0: '△5二金 is a normal castling move, but it does not guard 8c.',
                              1: '▲8三角成 takes a pawn and makes a horse.',
                              2: '△7二銀 attacks the horse and drives it off.',
                              3: '▲5六馬 retreats. Only Sente has a strong horse now.',
                            },
                            comment: '囲う手と受ける手が両方必要なら、二つを兼ねる手を探します。ここでは玉が寄るだけで、８三も６三も守れました。',
                            commentEn:
                              'When you need both a castling move and a defensive move, look for one that does both. Here a single king step guards 8c and 6c.',
                          },
                        ],
                      },
                      {
                        kind: 'alt',
                        slip: true,
                        moves: '4h4g 4f4g+ 6h7h 4b4e',
                        notes: {
                          0: '▲４七銀と、歩の前へ銀を出してきました。そこには４六の歩が利いています。',
                          1: '△同歩成で銀を取り、歩が金と同じ動きの「と金」になりました。',
                          2: '▲７八玉と逃げましたが、銀は戻りません。',
                          3: '△４五飛と進み、横に並んだ６五の角に当てます。',
                        },
                        notesEn: {
                          0: '▲4七銀 puts the silver in front of the pawn on 4f, which covers that square.',
                          1: '△同歩成 takes the silver and makes a tokin.',
                          2: '▲7八玉 moves the king away, but the silver is gone.',
                          3: '△4五飛 advances and attacks the bishop on 6e along the rank.',
                        },
                        asks: {
                          1: '先手の銀が前へ出てきました。そのマスに利いている自分の駒はありますか？',
                          3: '４筋が開きました。前へ動けるようになった駒で、横にいる相手の駒にも当ててください。',
                        },
                        asksEn: {
                          1: 'Sente’s silver has stepped forward. Does one of your pieces cover that square?',
                          3: 'The fourth file is open. Use the piece that can now advance to attack something sideways.',
                        },
                        comment: '伸ばした歩が銀を取り、と金になりました。飛車は角にも当たっています。次は角が逃げた後、と金で金を狙います。',
                        commentEn:
                          'The advanced pawn took a silver and became a tokin, and the rook now attacks the bishop. Once the bishop runs, use the tokin against the golds.',
                      },
                    ],
                  },
                  {
                    kind: 'deviation',
                    moves: '4e4f 6e4c+ 4a4b 4c3d',
                    punishNote: '６五の角は、５四を通って４三の飛車に当たっています。歩を伸ばしている間に▲４三角成と飛車を取られます。',
                    punishNoteEn: 'The bishop on 6e attacks the rook on 4c through 5d. While Gote pushes the pawn, ▲4三角成 takes the rook.',
                    notes: {
                      0: '△４六歩は後で役に立つ手ですが、今は飛車が取られそうになっています。',
                      1: '▲４三角成と飛車を取られ、馬まで作られました。',
                      2: '△４二金と馬に当てますが、馬には逃げ場があります。',
                      3: '▲３四馬と、歩を取りながら逃げられました。',
                    },
                    notesEn: {
                      0: '△4六歩 is useful later, but right now the rook is under attack.',
                      1: '▲4三角成 takes the rook and makes a horse as well.',
                      2: '△4二金 attacks the horse, but it has somewhere to go.',
                      3: '▲3四馬 escapes and picks up a pawn.',
                    },
                    comment: '打たれた角が何に当たっているかを、自分の手を考える前に確かめます。△４二飛と一つ引けば、歩も飛車も守れました。',
                    commentEn:
                      'Before planning your own move, check what a dropped bishop attacks. One step back with △4二飛 would have kept both the pawn and the rook.',
                  },
                ],
              },
              {
                kind: 'alt',
                moves: '3c8h+ 7i8h 4a3b 6i5h 4e4f',
                notes: {
                  0: '△８八角成。先に角を交換すれば、飛車は４二に置いたままです。',
                  1: '▲同銀。おたがいに角を打てるようになりました。',
                  2: '△３二金。角がいなくなったので、２筋の歩を交換された後の飛車の成り込みに備えます。金が２三に利いています。',
                  3: '▲５八金左。６九の金が４七を守り、４八の銀を支えます。',
                  4: '△４六歩で４七を押さえ、銀がまっすぐ出るのをけん制します。',
                },
                notesEn: {
                  0: '△8八角成 starts the trade with the rook still on 4b.',
                  1: '▲同銀 takes back. Both players now have a bishop to drop.',
                  2: '△3二金 guards 2c. After a pawn trade on the second file, the gold could take a rook that tried to promote there.',
                  3: '▲5八金左 brings the gold from 6i to guard 4g and back up the silver on 4h.',
                  4: '△4六歩 covers 4g, right in front of the silver.',
                },
                comment: '角が３三を離れた後は、歩交換を止める代わりに、その先で飛車を成らせないようにします。金が守るのは２四ではなく、その一つ奥の２三です。',
                commentEn: 'The bishop has left 3c. Sente can trade pawns on 2d now. Look one square farther up the file. The gold keeps the rook out of 2c.',
              },
              {
                kind: 'alt',
                moves: '4e4f 6i5h 3c8h+ 7i8h 2a3c',
                notes: {
                  0: '△４六歩。先に歩を伸ばし、４七で成る手を見せます。',
                  1: '▲５八金左と６九の金を上げます。４七に歩が成っても金で取れます。',
                  2: '△８八角成。角を交換し、３三を空けました。',
                  3: '▲同銀。８八に進んだ銀は、次に７七へ上がれます。',
                  4: '△３三桂と跳ね、２五の歩を狙います。今は２八の飛車が歩を守っています。',
                },
                notesEn: {
                  0: '△4六歩 threatens to promote on 4g.',
                  1: '▲5八金左 brings up the gold from 6i. It can take a pawn that promotes on 4g.',
                  2: '△8八角成 starts a bishop trade and frees up 3c.',
                  3: '▲同銀 takes back. The silver can step up to 7g next.',
                  4: '△3三桂 attacks the pawn on 2e. The rook on 2h still guards it.',
                },
                comment: '飛車を４二に置いたままでも、歩を支える役目があります。３三に出た桂は２五を狙いますが、元の角と違って２四には利きません。',
                commentEn: 'From 4b the rook still backs up the pawn on 4f. The knight took the bishop’s old square on 3c, but it attacks 2e instead of 2d.',
              },
            ],
          },
          {
            kind: 'alt',
            slip: true,
            moves: '4f4e 4d4e 3i4h 5a6b',
            asks: {
              1: '先手は銀を動かす前に歩をぶつけてきました。この早い仕掛けにどう応じますか？',
            },
            asksEn: {
              1: 'Sente makes contact before developing a silver. How do you answer this even earlier break?',
            },
            notes: {
              0: '▲４五歩とすぐ突く順です。先手の右銀はまだ３九にいます。',
              1: '△同歩で一歩を得て、角道も開きます。４二の飛車が４五の歩を支えています。',
              2: '▲４八銀と、先手は遅れて銀を上げました。',
              3: '△６二玉。歩を取ったあと、玉を４筋から遠ざけます。',
            },
            notesEn: {
              0: '▲4五歩 comes at once, with Sente’s right silver still on 3i.',
              1: '△同歩 wins a pawn and opens the diagonal. The rook on 4b supports the pawn on 4e.',
              2: '▲4八銀 finally brings up the silver, too late to save the pawn.',
              3: '△6二玉 moves the king farther from the fourth file.',
            },
            comment: '先に銀が出た手順と同じ局面です。４五に後手の歩が残り、角は向かい合っています。先手が角を取ったら、どの駒で取り返すか考えます。',
            commentEn:
              'This is the same position as when Sente moved the silver first. Gote has the extra pawn and the bishops face each other. If Sente takes, what can take back?',
          },
          {
            kind: 'alt',
            slip: [0, 2],
            moves: '2e2d 2c2d 2h2d 3c2d',
            notes: {
              0: '▲２四歩は早すぎます。３三の角がまだ２四に利いています。',
              1: '△同歩で後手が一歩得です。先手が飛車で取り返すと、３三の角に飛車を取られます。',
              2: '▲同飛は、角の利きを見落とした手です。',
              3: '△同角で飛車を取ります。先に角を上げておいた一手が働きました。',
            },
            notesEn: {
              0: '▲2四歩 offers a pawn too soon. The bishop on 3c still covers 2d.',
              1: '△同歩 wins Gote a pawn. If Sente’s rook takes it back, the bishop on 3c takes the rook.',
              2: '▲同飛 overlooks the bishop.',
              3: '△同角 takes the rook. Developing the bishop first has paid off.',
            },
            asks: {
              1: '歩をぶつけられました。取った後に飛車が来ても困らないか、２四に利く駒を数えて決めてください。',
              3: '先手の飛車が目の前まで来ました。取れる駒はどれですか？',
            },
            asksEn: {
              1: 'Sente offers a pawn trade. Count what covers 2d, then decide whether the rook’s arrival would worry you.',
              3: 'Sente’s rook has come right up to you. Which piece can take it?',
            },
            comment: '飛車を丸ごと得しました。次は玉を△６二玉、△７二玉と囲いへ運びます。持った飛車はその後に打っても間に合います。',
            commentEn: 'Gote has won a whole rook. Next, walk the king to 6b and 7b. There is time to drop the rook after that.',
          },
        ],
      },
      {
        kind: 'deviation',
        moves: '8b4b',
        punishNote: '先に飛車を振ると、２四で歩を交換する隙ができます。３三に角がいれば、２四に出た飛車を取れました。',
        punishNoteEn: 'Moving the rook first lets Sente trade pawns on 2d. A bishop on 3c could have taken the rook after the trade.',
        notes: { 0: '△４二飛は一手早く、角が２二に残っています。' },
        notesEn: { 0: '△4二飛 comes a move too soon. The bishop is still on 2b.' },
        branches: [
          {
            kind: 'main',
            moves: '2e2d 2c2d 2h2d 4d4e 2d2h',
            notes: {
              0: '▲２四歩とすぐにぶつけてきました。',
              1: '△同歩。先手は飛車で取り返せます。',
              2: '▲同飛。２二の角は斜めに動くので、目の前の２四には届きません。',
              3: '△４五歩。角道を開けて、８八の角を狙います。',
              4: '▲２八飛は一例です。飛車が戻り、次に打てる歩が一枚残りました。',
            },
            notesEn: {
              0: '▲2四歩 starts the trade right away.',
              1: '△同歩 takes. Sente can take back with the rook.',
              2: '▲同飛 lands on 2d. Your bishop on 2b moves diagonally, so it cannot take the rook straight ahead.',
              3: '△4五歩 opens the diagonal to the bishop on 8h.',
              4: '▲2八飛 is one option. The rook goes home and Sente keeps a pawn in hand.',
            },
            comment: 'おたがいに歩を一枚持ちました。２四に利かせてから飛車を振れば、先手にこの歩を渡さずに済みます。',
            commentEn: 'Both sides have a pawn in hand. Covering 2d before moving the rook would have discouraged the trade.',
          },
          {
            kind: 'alt',
            slip: true,
            moves: '4g4f 2b3c 3i4h 5a6b',
            notes: {
              0: '▲４六歩。先手は２筋で歩を交換する機会を逃しました。',
              1: '△３三角で間に合いました。２四に飛車が出てきても、今なら角で取れます。',
              2: '▲４八銀。先手は銀を進めて４筋の攻めに備えます。',
              3: '△６二玉。先手の飛車から玉を遠ざけます。',
            },
            notesEn: {
              0: '▲4六歩 misses the chance to trade on the second file.',
              1: '△3三角 gets there in time. The bishop can now take a rook that comes out to 2d.',
              2: '▲4八銀 prepares to support the attack on the fourth file.',
              3: '△6二玉 takes the king farther from Sente’s rook.',
            },
            asks: { 1: '先手がすぐに攻めなかったので、まだ間に合います。飛車を振る前にしておきたかった受けは何ですか？' },
            asksEn: { 1: 'They gave you another turn. What danger did you overlook when you moved the rook?' },
            comment: '手順が違っても同じ形に戻れました。ただし、先手がすぐに歩をぶつけてきたら、この受けは間に合いません。',
            commentEn:
              'The moves came in a different order, but the position is the same as in the main line. An immediate pawn trade would have denied Gote that second chance.',
          },
        ],
      },
    ],
  },
}
