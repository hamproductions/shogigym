export default {
  id: 'shikenbisha-vs-hidarimino--2',
  title: '四間飛車対左美濃：８筋を守ってから歩を得する',
  titleEn: 'Fourth File Rook vs Left Mino: Guard the Eighth File, Then Win Pawns',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'hidarimino',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '四間飛車と左美濃の基本形をもとに、序盤の候補手はやねうら王の新ペタショック定跡（MIT）を参照。８筋の受けと６筋の歩交換はエンジンで検証して独自に構成し、解説は書き下ろし。',
  goalFormation:
    '先手は玉を２八に囲い、８筋を８七の銀で守った。６筋から飛車を出して歩を二枚得し、飛車を６八へ帰してから、７八の金で左側を埋めている。後手は左美濃のまま、４五歩で角の道を開けてきた。',
  goalLabel: '歩を二枚得して、飛車を無事に帰す',
  ideas: [
    {
      ja: '角だけで守っている筋があったら、攻めを始める前に銀を一枚足します。角は交換や攻めでいなくなる駒なので、頼り切ると後で穴になります。',
      en: 'When your bishop is the only guard of a file, add a silver before you start anything. A bishop tends to leave by trade or attack, and whatever it guarded alone becomes a hole.',
    },
    {
      ja: '角道を止められても、飛車の筋が生きていれば、その歩をさらに突いてぶつけます。取らせて取り返すだけで、飛車が一手で前線に出られます。',
      en: 'When your bishop is blocked but the rook’s file is alive, keep pushing that pawn until it makes contact. Let them take, recapture, and the rook reaches the front in a single move.',
    },
    {
      ja: '飛車が敵陣の近くまで出たら、相手は次に銀を近づけて追ってきます。歩を取って喜ぶ前に、一番近い銀の動けるマスと飛車の帰り道を見ておきます。',
      en: 'When your rook reaches the edge of their camp, they will bring a silver closer to chase it. Before grabbing more pawns, check where the nearest silver can step and how your rook gets home.',
    },
  ],
  goalSfen: 'ln3g1nl/1r1sg1sk1/p5bpp/4p1p2/2P2p3/1P7/PSB1PPPPP/2GRG1SK1/LN5NL w 3Pp 1',
  rootComment:
    '左美濃は、玉を２二に入れて３二の銀で守る後手の囲いです。そこから後手は８筋の歩をぶつけてきます。先手は角と銀の二枚で８筋を守り、守りが足りたところで６筋の歩を突いて飛車を前へ出します。先に守りを数え、それから攻める。この順番を身につけるコースです。',
  rootCommentEn:
    'In a Left Mino, Gote’s king sits on 2b behind a silver on 3b. From there Gote starts a pawn trade on the eighth file. Sente guards that file with two pieces, the bishop and a silver. Once the guard is sufficient, Sente pushes the sixth-file pawn and brings the rook to the front. The lesson is the order: count the defenders first, then attack.',
  line: {
    moves: '7g7f 3c3d 6g6f 8c8d 7i7h 8d8e 8h7g 2b3c 2h6h 5a4b 5i4h 4b3b 4h3h 3b2b 3h2h 6a5b 3i3h 3a3b 4i5h 8e8f',
    asks: {
      6: '後手は次に８筋の歩をぶつけてきます。７八の銀は残して別の駒を使い、飛車が前へ出てきたら取り返せるようにしてください。',
      16: '玉が隅に着きました。戦いになる前に、玉の横を固めてください。',
      18: '玉と真ん中の間が空いています。戦いが始まる前に、まだ動いていない駒のうち、玉に近いほうで埋めてください。',
    },
    asksEn: {
      6: 'Gote will push a pawn into yours on the eighth file. Leave the silver on 7h and use another piece, so that you can take the rook if it comes forward.',
      16: 'Your king has reached its corner. Strengthen its side before the fight begins.',
      18: 'There is a gap between your king and the center. Before the fight starts, fill it with the unmoved piece that stands nearer your king.',
    },
    notes: {
      0: '▲７六歩。角が外へ出る道を作ります。',
      1: '△３四歩。後手も角の道を開けました。',
      2: '▲６六歩。角の交換を避けて、先に玉を囲います。この歩は、あとで反撃の先頭に立ちます。',
      3: '△８四歩。飛車の前の歩を伸ばし、８筋を攻める準備です。',
      4: '▲７八銀。中央へも、８七へも進める場所です。このコースでは８筋の守りに使います。',
      5: '△８五歩。あと一歩で先手の歩とぶつかります。',
      6: '▲７七角。８六に角を利かせました。△８六歩▲同歩△同飛と来たら、▲同角で飛車を取れます。',
      7: '△３三角。玉を２二へ入れるために、場所を空けました。',
      8: '▲６八飛。６六の歩の真後ろに飛車を置きます。あとで歩を突くと、飛車も一緒に前へ出られます。',
      10: '▲４八玉。攻められる８筋から、玉を右へ遠ざけ始めます。',
      12: '▲３八玉。後手も玉を動かしている間に、もう一歩進めます。',
      13: '△２二玉。左美濃の玉の位置に入りました。',
      14: '▲２八玉。８筋からいちばん遠い隅です。飛車を取り合う戦いになっても、王手されにくくなります。',
      16: '▲３八銀。玉の横に銀を置きます。左側で戦っている間、この銀は玉のそばに残ります。',
      17: '△３二銀。左美濃の骨組みができました。',
      18: '▲５八金。玉と真ん中の間を金で埋めます。左で戦いが始まっても、玉の横まで攻めが届きにくくなります。',
      19: '△８六歩。歩を交換して、飛車の通り道を開けようとしています。',
    },
    notesEn: {
      0: '▲7六歩 makes a path for the bishop.',
      1: '△3四歩 opens Gote’s diagonal too.',
      2: '▲6六歩 avoids a bishop trade so that Sente can castle first. Later this pawn will lead the counterattack.',
      3: '△8四歩 advances the rook’s pawn to attack on the eighth file.',
      4: '▲7八銀 can go to the center or to 8g. In this course it will guard the eighth file.',
      5: '△8五歩 is one step away from touching Sente’s pawn.',
      6: '▲7七角 covers 8f. If Gote plays △8六歩 ▲同歩 △同飛, then ▲同角 takes the rook.',
      7: '△3三角 clears 2b for the king.',
      8: '▲6八飛 stands right behind the pawn on 6f. When that pawn advances later, the rook comes along.',
      10: '▲4八玉 starts moving the king away from the eighth file, where Gote will attack.',
      12: '▲3八玉 takes one more step while Gote is moving the king too.',
      13: '△2二玉 reaches the Left Mino square.',
      14: '▲2八玉 is the corner farthest from the eighth file. Even if the rooks are traded, this king is hard to check.',
      16: '▲3八銀 puts a silver beside the king. It will stay there while the other pieces fight on the left.',
      17: '△3二銀 completes the frame of the Left Mino.',
      18: '▲5八金 fills the space between the king and the center. When the fight starts on the left, it will not easily reach the king.',
      19: '△8六歩 offers a pawn trade to open the file for the rook.',
    },
    branches: [
      {
        kind: 'main',
        moves: '8g8f',
        asks: {
          0: '歩でも角でも取れます。角を今の場所に残せる取り方を選んでください。',
        },
        asksEn: {
          0: 'A pawn or the bishop can take. Choose the capture that lets the bishop stay where it is.',
        },
        notes: {
          0: '▲同歩。角は７七に残り、８六を見張り続けます。△同飛と来れば、▲同角で飛車を取れます。',
        },
        notesEn: {
          0: '▲同歩 keeps the bishop on 7g, still watching 8f. If △同飛, then ▲同角 takes the rook.',
        },
        branches: [
          {
            kind: 'main',
            moves: '7c7d',
            notes: {
              0: '△７四歩。飛車で取るのはあきらめ、７筋からも攻められるように準備しました。',
            },
            notesEn: {
              0: '△7四歩 gives up on taking with the rook and prepares play on the seventh file as well.',
            },
            branches: [
              {
                kind: 'main',
                moves: '7h8g 7a6b 6f6e',
                asks: {
                  0: '８六の歩は角だけが守っています。角が攻めに出ても困らないように、もう一枚足してください。',
                  2: '８筋の守りは足りました。角の道を開きながら、飛車の前も広げてください。',
                },
                asksEn: {
                  0: 'Only the bishop guards your pawn on 8f. Add one more defender, so the bishop is free to attack later.',
                  2: 'The eighth file is safe. Open your bishop’s diagonal and make room for your rook at the same time.',
                },
                notes: {
                  0: '▲８七銀。８六の歩を銀でも守ります。これで角が別の仕事に出ても、８筋は破れません。',
                  1: '△６二銀。右の銀を中央へ使い始めました。',
                  2: '▲６五歩。角の道が開き、３三の角に当たります。飛車の前の歩も一つ進みました。',
                },
                notesEn: {
                  0: '▲8七銀 adds a silver behind the pawn on 8f. Even if the bishop leaves for other work, the eighth file holds.',
                  1: '△6二銀 begins to bring the right silver to the center.',
                  2: '▲6五歩 opens the diagonal against the bishop on 3c, and the pawn in front of the rook moves up a step.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '4c4d 6e6d',
                    asks: {
                      1: '角の道はふさがれましたが、飛車の道は生きています。一時的に損をしてでも、飛車が前へ出る道を開いてください。',
                    },
                    asksEn: {
                      1: 'Your bishop is blocked again, but your rook’s file is alive. Open a way forward for the rook, even if it costs something for a moment.',
                    },
                    notes: {
                      0: '△４四歩。角の交換を避けて、歩で道をふさぎました。',
                      1: '▲６四歩。ただで渡すように見えますが、△同歩なら▲同飛で、飛車が一手で前線に出ます。',
                    },
                    notesEn: {
                      0: '△4四歩 blocks the diagonal to avoid a bishop trade.',
                      1: '▲6四歩 looks like a free pawn for Gote. But after △同歩 ▲同飛 the rook reaches the front in one move.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '6c6d 6h6d',
                        asks: {
                          1: '大きな駒の前が開きました。渡した分を取り返しながら、その駒を働かせてください。',
                        },
                        asksEn: {
                          1: 'The road in front of your big piece is open. Win back what you gave and put that piece to work.',
                        },
                        notes: {
                          0: '△同歩。先手の歩を取りましたが、６八の飛車から６四まで道が通りました。',
                          1: '▲同飛。歩を取り返し、飛車が前線に出ました。横の７四の歩にも当たっています。',
                        },
                        notesEn: {
                          0: '△同歩 takes the pawn, and now the path from 6h to 6d is open.',
                          1: '▲同飛 takes the pawn back and brings the rook to the front, where it also attacks the pawn on 7d.',
                        },
                        branches: [
                          {
                            kind: 'main',
                            moves: '7d7e 7f7e 5c5d 6d6h 4d4e 6i7h',
                            asks: {
                              1: '逃げた歩が、今度はこちらの歩にぶつかりました。取ったあとに取り返されるかどうかを確かめて応じてください。',
                              3: '後手の銀が、もうすぐ前へ出てきます。得をした強い駒を、追われる前に元の場所まで帰してください。',
                              5: '角どうしがぶつかり、いつ交換されてもおかしくありません。まだ動いていない駒で、８七の銀を支えながら左側を固めてください。',
                            },
                            asksEn: {
                              1: 'The pawn dodged your rook and ran into your pawn. Check whether anything can take back, then answer.',
                              3: 'Gote’s silver is about to come forward. Your strong piece has made its profit. Bring it back to where it started before it gets chased.',
                              5: 'The bishops face each other and could be traded at any moment. Use a piece that has not moved yet to firm up the left side and support the silver on 8g.',
                            },
                            notes: {
                              0: '△７五歩。飛車に狙われた歩が逃げながら、７六の歩にぶつかってきました。',
                              1: '▲同歩。６二の銀はまだ７五に届かないので、取り返されません。これで歩を二枚得しました。',
                              2: '△５四歩。銀が５三へ出る道を作り、飛車を追う準備をしました。',
                              3: '▲６八飛。銀に追われる前に、自分から帰ります。歩を得したので、飛車の仕事はもう終わっています。',
                              4: '△４五歩。角の道を開け直し、７七の角に当ててきました。',
                              5: '▲７八金。左側の空いたマスを金で埋めます。角を交換されても打ち込まれにくく、８七の銀も後ろから支えられます。',
                            },
                            notesEn: {
                              0: '△7五歩 dodges the rook and runs into the pawn on 7f.',
                              1: '▲同歩. The silver on 6b does not reach 7e yet, so nothing can take back. Sente is now two pawns ahead.',
                              2: '△5四歩 clears 5c for the silver, which would then chase the rook.',
                              3: '▲6八飛 goes home before a silver can chase it. The rook came out to win pawns, and that job is done.',
                              4: '△4五歩 opens the diagonal again and attacks the bishop on 7g.',
                              5: '▲7八金 fills the empty squares on the left. After a bishop trade there is less room for a drop, and the silver on 8g gets support from behind.',
                            },
                            comment:
                              '歩を二枚得して、飛車も無事に帰りました。持ち駒の歩が三枚あります。後手が攻めてきたら歩で受け、落ち着いたら▲７四歩と伸ばして７筋から攻めます。',
                            commentEn:
                              'Sente is two pawns ahead and the rook is safely home. With three pawns in hand, Sente can block an attack with a pawn, and later push ▲7四歩 to attack on the seventh file.',
                          },
                          {
                            kind: 'alt',
                            moves: '6b6c',
                            notes: {
                              0: '△６三銀。銀を一つ上げて、前へ出た飛車を追ってきました。',
                            },
                            notesEn: {
                              0: '△6三銀 steps up to chase the advanced rook.',
                            },
                            branches: [
                              {
                                kind: 'main',
                                moves: '6d6h 4d4e 6i7h',
                                asks: {
                                  0: '銀が強い駒に当たっています。隣の歩を取ってもよいか、取った先に利いている駒を見てから決めてください。',
                                  2: '後手は角の交換を迫っています。交換のあとで角を打ち込まれそうな場所を、先に埋めてください。',
                                },
                                asksEn: {
                                  0: 'A silver attacks your strong piece. Before you grab the pawn beside it, see what covers that square, then decide.',
                                  2: 'Gote is pressing for a bishop trade. Fill the place where a bishop could be dropped afterwards.',
                                },
                                notes: {
                                  0: '▲６八飛。来た道をまっすぐ帰ります。飛車は無事で、持ち駒の歩は二枚あります。',
                                  1: '△４五歩。角の道を開けて、角の交換を迫ってきました。',
                                  2: '▲７八金。左側の空いたマスを金で埋めます。角を交換したあと、打ち込まれる場所が少なくなります。',
                                },
                                notesEn: {
                                  0: '▲6八飛 goes straight home. The rook is safe, and Sente holds two pawns.',
                                  1: '△4五歩 opens the diagonal and presses for a bishop trade.',
                                  2: '▲7八金 fills the empty squares on the left, so a traded bishop has fewer places to land.',
                                },
                                comment: '歩を一枚得して、飛車も無事です。次は角の交換に備えながら、持ち駒の歩を打つ場所を探します。',
                                commentEn:
                                  'Sente is a pawn ahead and the rook is safe. Next, stay ready for the bishop trade and look for a good square to drop a pawn.',
                              },
                              {
                                kind: 'deviation',
                                moves: '6d7d 6c7d',
                                punishNote: '▲７四飛と歩を取ると、△同銀で飛車を取られます。６三へ上がった銀は、斜め前の７四にも利いています。',
                                punishNoteEn:
                                  'Taking the pawn with ▲7四飛 loses the rook to △同銀. From 6c the silver also covers 7d, diagonally in front of it.',
                                notes: {
                                  1: '△同銀。飛車を渡して、もらったのは歩一枚です。',
                                },
                                notesEn: {
                                  1: '△同銀. Sente gave a rook and got one pawn.',
                                },
                                comment: '銀が一つ動くと、守られるマスも変わります。前の手までただで取れた歩でも、取る前にもう一度確かめます。',
                                commentEn:
                                  'When a silver steps, the squares it covers change too. A pawn that was free a move ago needs a second look before it is taken.',
                              },
                            ],
                          },
                          {
                            kind: 'alt',
                            moves: 'P*6c 6d7d 6b7c 7d7e',
                            asks: {
                              1: '歩で追われました。逃げる先は後ろだけではありません。取り返されずに得をできる場所を探してください。',
                              3: '銀が当たってきました。その銀が届かず、まだ前に残れる場所を選んでください。',
                            },
                            asksEn: {
                              1: 'A pawn chases you. Backward is not the only way out. Find a place where you gain something and cannot be taken.',
                              3: 'A silver attacks you now. Choose a square it does not reach, but stay in front.',
                            },
                            notes: {
                              0: '△６三歩。歩を打って飛車を追ってきました。銀は６二にいるままです。',
                              1: '▲７四飛。横の歩を取ります。６三にいるのは銀ではなく歩なので、今度は取り返されません。',
                              2: '△７三銀。銀を上げて、飛車にもう一度当ててきました。',
                              3: '▲７五飛。一つ下がって銀をかわします。飛車は取られず、歩を二枚得しました。',
                            },
                            notesEn: {
                              0: '△6三歩 drops a pawn to chase the rook. The silver stays on 6b.',
                              1: '▲7四飛 takes the pawn beside it. A pawn, not the silver, stands on 6c, so this time nothing can take back.',
                              2: '△7三銀 steps up and attacks the rook again.',
                              3: '▲7五飛 steps back out of the silver’s reach. The rook is safe, and Sente is two pawns ahead.',
                            },
                            comment: '同じ歩でも、銀が６二なら取れて、６三なら取れません。次は銀の動きを見ながら、飛車を自分の陣へ帰す機会を探します。',
                            commentEn:
                              'The same pawn is free with the silver on 6b and poisoned with the silver on 6c. Next, watch that silver and look for a chance to bring the rook home.',
                          },
                        ],
                      },
                      {
                        kind: 'alt',
                        moves: '5c5d 6d6c+ 6b6c P*6d 6c7b',
                        asks: {
                          1: 'ぶつけた歩を放っておかれました。その歩があと一歩進むと何が起きますか？',
                          3: '銀が歩の届くところへ出てきました。飛車の後押しを生かし、いちばん安い駒で追い返してください。',
                        },
                        asksEn: {
                          1: 'They ignored the pawn you pushed. What happens if it goes one step further?',
                          3: 'The silver has come within reach of a pawn. With your rook behind it, use your cheapest piece to drive the silver back.',
                        },
                        notes: {
                          0: '△５四歩。ぶつけられた歩には触れず、中央の歩を進めました。',
                          1: '▲６三歩成。取られない歩は、そのまま成ります。と金（金と同じ動きになった歩）は放っておけないので、後手は取るしかありません。',
                          2: '△同銀。と金を取りましたが、銀が６筋の飛車の正面に出てきました。',
                          3: '▲６四歩。銀のすぐ前に歩を打ちます。△同銀なら▲同飛で銀を取れるので、銀は引くしかありません。',
                          4: '△７二銀。銀が引かされ、６四の歩が残りました。',
                        },
                        notesEn: {
                          0: '△5四歩 leaves the pawn on 6d alone and advances in the center.',
                          1: '▲6三歩成. A pawn that nobody takes promotes. A tokin, a promoted pawn that moves like a gold, cannot be ignored, so Gote has to take it.',
                          2: '△同銀 takes the tokin, but now the silver stands on the file of Sente’s rook.',
                          3: '▲6四歩 drops a pawn right in front of the silver. After △同銀, ▲同飛 takes the silver, so it has to retreat.',
                          4: '△7二銀 goes back, and the pawn on 6d stays.',
                        },
                        comment: '６四に歩が残り、後手は６三を守り続けなければなりません。次は▲１六歩など玉のまわりを整えながら、▲６三歩成の機会を待ちます。',
                        commentEn:
                          'The pawn on 6d stays, and Gote must keep guarding 6c. Next, tidy up around the king with moves like ▲1六歩 and wait for a chance to play ▲6三歩成 again.',
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    slip: [2],
                    moves: '3c7g+ 8i7g 8b8f 8g8f',
                    asks: {
                      1: '角を取られました。８筋を守っている駒は動かさずに取り返してください。',
                      3: '守りの角がいなくなり、飛車が飛び込んできました。この筋を守る駒は、もう残っていませんか？',
                    },
                    asksEn: {
                      1: 'Your bishop was taken. Take back without moving the piece that guards the eighth file.',
                      3: 'The guarding bishop is gone, and the rook has jumped in. Does anything still protect this file?',
                    },
                    notes: {
                      0: '△７七角成。角の道が開いたので、後手から交換してきました。８六を守る角を消す狙いです。',
                      1: '▲同桂。桂で取り返します。８七の銀は動かさず、８筋の守りを続けます。',
                      2: '△８六飛。角がいなくなったので、もう取れると思ったようです。',
                      3: '▲同銀。飛車を取りました。先に▲８七銀と上げておいたので、角がいなくても８六は守られていました。',
                    },
                    notesEn: {
                      0: '△7七角成 trades bishops as soon as the diagonal opens. Gote wants to remove the bishop that guards 8f.',
                      1: '▲同桂 takes back with the knight. The silver stays on 8g and keeps guarding the file.',
                      2: '△8六飛. With the bishop gone, Gote thinks this pawn is free.',
                      3: '▲同銀 takes the rook. Thanks to the earlier ▲8七銀, the pawn was still protected.',
                    },
                    comment:
                      '飛車を丸ごと得しました。守りを二枚にしておいたので、一枚が交換されても筋は破れませんでした。次は持ち駒の飛車と角を打つ場所を探します。',
                    commentEn:
                      'Sente has won a whole rook. With two defenders, the file held even after one of them was traded. Next, look for squares to drop the rook and the bishop.',
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
}
