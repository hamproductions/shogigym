export default {
  id: 'yokofu-yuuki',
  title: '横歩取り勇気流：玉で金を守り、桂で攻める',
  titleEn: 'Yuuki-style Side Pawn: Guard with the King, Attack with the Knight',
  myStrategy: 'yokofudori',
  opponentStrategy: 'yokofudori',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '17手目までの基本形は新ペタショック定跡（やねうら王、MIT、https://github.com/yaneurao/YaneuraOu）の候補手を参照。その先の歩打ちと桂跳ね、角交換への答えはこのアプリ用に組み立ててエンジンで検証。定跡データでは17手目▲５八玉がわずかに上で、勇気流も互角に近い手です。説明はすべて書き下ろし。',
  goalFormation: '玉は５八、金は７八。と金が３二の金を取り、２一にいる相手の飛車にも当たっている形。',
  goalLabel: '歩で守りをずらし、と金で金を取る',
  ideas: [
    {
      ja: '玉を金の隣に置くと、玉が金の守り役になります。受けに使うはずの一手を、攻めに回せます。',
      en: 'A king that stands next to a gold guards it. The move you would have spent on defense can go into your attack.',
    },
    {
      ja: '目標の駒が守られているときは、守っている駒のほうを歩で動かします。歩を一枚渡しても、守りの形がくずれれば十分です。',
      en: 'When your target is protected, use a pawn to move the piece that protects it. One pawn is a fair price for a broken defense.',
    },
    {
      ja: '大駒を取られても、すぐ取り返すとは限りません。王手で得をする手がないか、先に見ます。',
      en: 'When they take a big piece, do not take back by reflex. First look for a check that wins something.',
    },
  ],
  goalSfen: 'lns4rl/2g1k1+P2/p2pppn1p/2p6/9/1p4P2/P2PPP2P/2G1K4/LNS2GS1L w BGSrbn4p 1',
  rootComment:
    '横歩取りは、飛車で３四の歩を取って始まる作戦です。勇気流では、玉を６八へ寄せて７八の金を守ります。飛車を前に置いたまま、歩と桂で３筋を攻めます。右側が少し手薄になるので、角を打たれたときの答えも練習します。正しく受けられると、ほぼ互角の作戦です。本線では相手が何度か間違えます。どの手が間違いだったかも、見ておきましょう。',
  rootCommentEn:
    'In Side Pawn Capture, your rook takes the pawn on 3d. In the Yuuki style the king steps to 6h, where it guards the gold on 7h. The rook stays forward, and pawn and knight attack the third file. Your right side is a little thin, so you also practice the answer to a bishop drop there. Against good defense the game stays about even. In the main line Gote goes wrong more than once, so notice which moves were the mistakes.',
  line: {
    moves: '7g7f 3c3d 2g2f 8c8d 2f2e 8d8e 6i7h 4a3b 2e2d 2c2d 2h2d 8e8f 8g8f 8b8f 2d3d 2b3c',
    notes: {
      0: '▲７六歩で、角の通る道を開けます。',
      2: '▲２六歩で、飛車の前の歩を進めます。',
      4: '▲２五歩と伸ばし、２四でぶつける準備をします。',
      6: '▲７八金と上がり、８七と８八の角を先に守ります。',
      8: '▲２四歩とぶつけて、飛車の前を軽くします。',
      10: '▲同飛と取り、手に歩が一枚入りました。',
      11: '△８六歩と、後手も同じようにぶつけてきました。',
      12: '▲同歩と受けます。放っておくと８七に歩が成ってきます。',
      14: '▲３四飛と横へ動き、歩を取ります。これで一歩得です。',
      15: '△３三角と上がりました。飛車の前に、角と３二の金が縦に並んでいます。',
    },
    notesEn: {
      0: '▲7六歩 opens the bishop’s diagonal.',
      2: '▲2六歩 advances the pawn in front of the rook.',
      4: '▲2五歩 gets ready to make contact on 2d.',
      6: '▲7八金 guards 8g and the bishop on 8h in good time.',
      8: '▲2四歩 makes contact to open the rook’s file.',
      10: '▲同飛 takes, and Sente has a pawn in hand.',
      11: '△8六歩 does the same on the other side.',
      12: '▲同歩 takes. If Sente ignores it, the pawn promotes on 8g.',
      14: '▲3四飛 slides over and takes a pawn. Sente is a pawn ahead.',
      15: '△3三角 comes up. In front of the rook, the bishop and the gold on 3b now stand on one file.',
    },
    asks: { 12: '自分の攻めを続ける前に、８筋を見てください。次に何が起きそうですか。' },
    asksEn: { 12: 'Before you go on attacking, look at the eighth file. What is about to happen there?' },
    branches: [
      {
        kind: 'main',
        moves: '5i6h',
        notes: {
          0: '▲６八玉と左へ寄ります。角を交換すると、７九の銀は８八へ動いて金から離れます。玉がいれば、そのあとも７八の金は守られます。これが勇気流です。',
        },
        notesEn: {
          0: '▲6八玉 steps to the left. After a bishop trade the silver on 7i goes to 8h and leaves the gold on 7h alone. With the king beside it, the gold stays guarded. This is the Yuuki style.',
        },
        asks: { 0: '角が交換されると、７九の銀が８八へ動き、７八の金の守りがいなくなります。いちばん奥の段から駒を一つ上げて、金の守りを増やしてください。' },
        asksEn: {
          0: 'After a bishop trade your silver on 7i goes to 8h, and nothing guards the gold on 7h. Step one piece up from the back rank to guard it.',
        },
        branches: [
          {
            kind: 'main',
            moves: '8f7f',
            notes: { 0: '△７六飛と、後手も横の歩を取り返しました。金に当たっていますが、玉が守っています。' },
            notesEn: { 0: '△7六飛 takes a side pawn too. It attacks the gold, but the king guards it.' },
            branches: [
              {
                kind: 'main',
                moves: '3g3f 5a5b 2i3g',
                notes: {
                  0: '▲３六歩と、桂の通る３七を空けます。金は玉が見ているので、攻めを進められます。',
                  2: '▲３七桂と跳ねます。４五へ出れば、３三の角に当たります。',
                },
                notesEn: {
                  0: '▲3六歩 clears 3g for the knight. The king watches the gold, so Sente can get on with the attack.',
                  2: '▲3七桂 develops the knight. From 4e it would attack the bishop on 3c.',
                },
                asks: { 0: '金は守られています。まだ動いていない攻めの駒が、中央へ出る通り道を作ってください。' },
                asksEn: { 0: 'Your gold is safe. Open a path toward the center for an attacker that has not moved yet.' },
                branches: [
                  {
                    kind: 'main',
                    slip: true,
                    moves: '6a7b P*2b',
                    notes: {
                      0: '△７二金と左側を守りましたが、ここでは緩い手です。△７四飛と飛車をぶつければ、ほぼ互角でした。右側で金を守っているのは、３一の銀だけです。',
                      1: '▲２二歩と桂の前に打ちます。放っておけば▲２一歩成です。取らせて、金を守る銀をずらす狙いです。',
                    },
                    notesEn: {
                      0: '△7二金 guards the left, but it is a slip. Offering a rook trade with △7四飛 would have kept the game about even. On the right, only the silver on 3a protects the gold.',
                      1: '▲2二歩 is dropped in front of the knight and threatens to promote on 2a. The aim is to pull away the silver that guards the gold.',
                    },
                    asks: { 1: '３二の金を守っているのは、奥にいる銀です。安い駒を使って、その銀を別の場所へ誘ってください。' },
                    asksEn: { 1: 'The silver at the back protects the gold on 3b. Use something cheap to lure that silver away.' },
                    branches: [
                      {
                        kind: 'main',
                        moves: '3a2b',
                        notes: {
                          0: '△同銀と取りましたが、これは間違いです。△８八角成と、先に角を交換するのが正しい受けでした。３二の金を守る駒がいなくなりました。',
                        },
                        notesEn: {
                          0: '△同銀 takes, and that is a mistake. Trading bishops first with △8八角成 was the right defense. Now nothing protects the gold on 3b.',
                        },
                        branches: [
                          {
                            kind: 'main',
                            moves: '3g4e',
                            notes: { 0: '▲４五桂と跳ね、角に当てます。角が動けば、飛車が３二の金まで走れます。' },
                            notesEn: { 0: '▲4五桂 attacks the bishop. If the bishop leaves, the rook runs through to the gold on 3b.' },
                            asks: { 0: '金の前にいる角がじゃまです。中央に近いほうから、角に当ててください。' },
                            asksEn: { 0: 'Only the bishop stands between your rook and the gold. Attack it from the side nearer the center.' },
                            branches: [
                              {
                                kind: 'main',
                                moves: '7f7d',
                                notes: { 0: '△７四飛と引き、飛車どうしをぶつけてきました。３筋の攻めを止めにきた受けですが、もう先手がはっきり優勢です。' },
                                notesEn: { 0: '△7四飛 offers a rook trade to slow the attack on the third file, but Sente is already clearly ahead.' },
                                branches: [
                                  {
                                    kind: 'main',
                                    moves: '4e3c+ 2b3c 3d7d 7c7d',
                                    notes: {
                                      0: '▲３三桂成と、先に角を取ります。飛車は取られても、こちらも相手の飛車を取れます。',
                                      1: '△同銀と取り返し、飛車に当ててきました。',
                                      2: '▲７四飛と、飛車を交換します。角と桂の交換で、大きな得をしました。',
                                      3: '△同歩で、おたがいに飛車を手に持ちました。',
                                    },
                                    notesEn: {
                                      0: '▲3三桂成 takes the bishop first. The rooks can still be traded afterwards.',
                                      1: '△同銀 takes back and attacks the rook.',
                                      2: '▲7四飛 trades rooks. Sente has won a bishop for a knight, a big gain.',
                                      3: '△同歩 takes back. Both sides hold a rook.',
                                    },
                                    asks: {
                                      0: '飛車どうしが向かい合いました。飛車を交換する前に、桂を成って得をしてください。',
                                      2: 'あなたの飛車が銀に当てられました。横を見てください。',
                                    },
                                    asksEn: {
                                      0: 'The rooks face each other. Before you trade them, win something with your knight and promote it.',
                                      2: 'The silver attacks your rook. Look sideways.',
                                    },
                                    branches: [
                                      {
                                        kind: 'main',
                                        moves: '6h5h P*8f P*2b',
                                        notes: {
                                          0: '▲５八玉と、一つ中央へ戻ります。６八のままだと、△７六桂で玉と角を同時に狙われます。',
                                          1: '△８六歩と、反撃の足場を作りました。',
                                          2: '▲２二歩と、また桂の前に打ちます。次の▲２一歩成が受けにくい形です。',
                                        },
                                        notesEn: {
                                          0: '▲5八玉 steps back to the center. On 6h, a knight drop on 7f would hit king and bishop at once.',
                                          1: '△8六歩 prepares a counterattack.',
                                          2: '▲2二歩 is dropped in front of the knight once more and threatens to promote on 2a.',
                                        },
                                        asks: {
                                          0: '桂を渡しました。それを打たれて、王手と同時に角に当たる所があります。歩を使わずに、中央に近い側で備えてください。',
                                          2: '前へ出た銀の後ろが空きました。次に桂を取って成れるように、足場を作ってください。',
                                        },
                                        asksEn: {
                                          0: 'You gave away a knight. Dropped in the right place, it would check you and hit your bishop. Avoid that check without spending a pawn, on the side nearer the center.',
                                          2: 'The silver came forward and left space behind it. Prepare to take the knight and promote on your next move.',
                                        },
                                        branches: [
                                          {
                                            kind: 'main',
                                            moves: '3c2b P*2c 2b3c 8h3c+ 2a3c R*2a R*3a 2c2b+ 3a2a 2b3b',
                                            notes: {
                                              0: '△同銀と、銀が戻って取りました。',
                                              1: '▲２三歩と、今度は銀の前に打ちます。歩を続けて使い、守りを休ませません。',
                                              2: '△３三銀と逃げました。２三の歩が残っています。',
                                              3: '▲３三角成と、角で銀を取ります。桂が取り返すと、２一が空きます。',
                                              4: '△同桂と取り返しました。',
                                              5: '▲２一飛と、空いた所へ打ちます。２三の歩を後ろから応援できます。',
                                              6: '△３一飛と打って、飛車どうしをぶつけてきました。もう苦しい形ですが、△４五桂と跳ねて攻め合うほうが粘れました。',
                                              7: '▲２二歩成と、と金（成った歩）を作ります。飛車と金の両方に当たりました。',
                                              8: '△２一飛と飛車を取りました。',
                                              9: '▲３二とと金を取ります。と金は２一の飛車にも当たっているので、飛車も取り返せます。',
                                            },
                                            notesEn: {
                                              0: '△同銀 goes back to take the pawn.',
                                              1: '▲2三歩 now hits the silver. One pawn after another gives the defense no rest.',
                                              2: '△3三銀 moves away, and the pawn stays on 2c.',
                                              3: '▲3三角成 takes the silver with the bishop. When the knight takes back, 2a is empty.',
                                              4: '△同桂 takes back.',
                                              5: '▲2一飛 lands on the empty square and supports the pawn on 2c from behind.',
                                              6: '△3一飛 offers another rook trade. Gote is already in trouble, but hitting back with △4五桂 would have held out longer.',
                                              7: '▲2二歩成 makes a promoted pawn that attacks rook and gold.',
                                              8: '△2一飛 takes the rook.',
                                              9: '▲3二と takes the gold. The promoted pawn also attacks the rook on 2a, so Sente can win that back too.',
                                            },
                                            asks: {
                                              1: '銀が戻ってきました。もう一枚だけ歩を渡して、また動かしてください。',
                                              3: '３三の銀に、まだ一度も動いていない大駒が利いています。交換して、奥を空けてください。',
                                              5: '桂がいたマスが空きました。前へ出した歩を後ろから支えるように、いちばん強い持ち駒を使ってください。',
                                              7: '飛車で飛車を取るより、よい手があります。一枚で二つの駒に当ててください。',
                                            },
                                            asksEn: {
                                              1: 'The silver came back. Spend one more pawn to make it move again.',
                                              3: 'A big piece that has not moved all game aims at the silver on 3c. Trade it off to empty the back rank.',
                                              5: 'The knight has left its square. Use your strongest piece in hand to support your advanced pawn from behind.',
                                              7: 'There is something better than taking the rook with your rook. Attack two pieces with one.',
                                            },
                                            comment:
                                              '金を取り、飛車も取り返せるので、先手がはっきり優勢です。次は２一の飛車を取り、手に入れた金銀で玉を追います。',
                                            commentEn:
                                              'Sente has taken a gold and wins the rook back, with a clear advantage. Next, take the rook on 2a and use the captured gold and silver against the king.',
                                          },
                                        ],
                                      },
                                    ],
                                  },
                                  {
                                    kind: 'deviation',
                                    moves: '3d7d 3c8h+ 7i8h 7c7d',
                                    notes: {
                                      0: '▲７四飛と、先に飛車を交換しにいきました。',
                                      1: '△８八角成と、飛車を取り返す前に角を取られました。',
                                      2: '▲同銀と取り返します。',
                                      3: '△同歩で、飛車と飛車、角と角の交換になりました。桂で角を取る得が消えています。',
                                    },
                                    notesEn: {
                                      0: '▲7四飛 goes for the rook trade first.',
                                      1: '△8八角成 takes the bishop before taking the rook back.',
                                      2: '▲同銀 takes back.',
                                      3: '△同歩 takes the rook. Rooks and bishops are traded evenly, and the chance to win a bishop for a knight is gone.',
                                    },
                                    punishNote: '飛車はまだ交換できましたが、桂で角を取れるのは今だけでした。先に▲３三桂成と角を取ってから、飛車を交換します。',
                                    punishNoteEn:
                                      'The rooks could be traded later, but the bishop could only be won now. Take it first with ▲3三桂成, then trade rooks.',
                                  },
                                ],
                              },
                              {
                                kind: 'alt',
                                slip: true,
                                moves: '3c8h+',
                                notes: {
                                  0: '△８八角成と、当てられた角で角を取ってきました。これは大きな間違いで、△７五飛と引くほうが粘れました。王手ではないので、先手には一手の余裕があります。',
                                },
                                notesEn: {
                                  0: '△8八角成 uses the attacked bishop to take Sente’s. That is a big mistake; △7五飛 would have held out longer. It is not a check, so Sente has a free move.',
                                },
                                branches: [
                                  {
                                    kind: 'main',
                                    slip: [1],
                                    moves: '3d3b+ 5b5a G*5b',
                                    notes: {
                                      0: '▲３二飛成と、金を取って王手です。龍（成った飛車）ができました。',
                                      1: '△５一玉と逃げたのも間違いです。△４二角と打って受ければすぐには詰みませんが、それでも金を取った先手が大きく優勢です。',
                                      2: '▲５二金と打って詰みです。龍が金を支えています。',
                                    },
                                    notesEn: {
                                      0: '▲3二飛成 takes the gold with check and makes a dragon, a promoted rook.',
                                      1: '△5一玉 is another mistake. Blocking with △4二角 avoids mate for now, though Sente is far ahead with the gold in hand.',
                                      2: '▲5二金 is mate. The dragon supports the gold.',
                                    },
                                    asks: {
                                      0: '角を取られましたが、飛車の前が開きました。取り返すより先にできることは何ですか。',
                                      2: '取ったばかりの駒があります。龍が支えられる所を探してください。',
                                    },
                                    asksEn: {
                                      0: 'Your bishop is gone, but the road in front of your rook is open. What can you do before taking back?',
                                      2: 'You have a fresh piece in hand. Look for a square your dragon supports.',
                                    },
                                    comment: '角を取り返さずに詰ませました。▲２二歩で銀を動かしておいたので、金がただで取れました。',
                                    commentEn: 'Mate, without ever taking the bishop back. The pawn drop on 2b had moved the silver, so the gold was free.',
                                  },
                                  {
                                    kind: 'deviation',
                                    moves: '7i8h P*3c 3d2d P*2c 2d2i',
                                    notes: {
                                      0: '▲８八銀と、すぐに馬を取り返しました。',
                                      1: '△３三歩と打たれ、飛車の道がふさがりました。',
                                      2: '▲２四飛と逃げます。',
                                      3: '△２三歩でまた追われました。',
                                      4: '▲２九飛と帰ることになり、攻めが止まりました。',
                                    },
                                    notesEn: {
                                      0: '▲8八銀 takes the horse back at once.',
                                      1: '△3三歩 blocks the rook’s road.',
                                      2: '▲2四飛 has to run.',
                                      3: '△2三歩 chases it again.',
                                      4: '▲2九飛 goes home, and the attack is over.',
                                    },
                                    punishNote:
                                      '角は取り返せますが、３筋を歩で閉じられます。▲３二飛成なら王手で金を取れて、角を取り返すのはそのあとで間に合いました。',
                                    punishNoteEn:
                                      'You get the bishop back, but a pawn closes the third file. ▲3二飛成 takes a gold with check, and there is still time to take the bishop back afterwards.',
                                  },
                                ],
                              },
                            ],
                          },
                          {
                            kind: 'alt',
                            moves: '3g2e',
                            notes: { 0: '▲２五桂と、端に近いほうへ跳ねても角に当たります。こちらもよい手です。４五のほうが、あとで玉の近くにも利きます。' },
                            notesEn: {
                              0: '▲2五桂 also attacks the bishop and is a good move too. From 4e, though, the knight also reaches squares near the king.',
                            },
                          },
                        ],
                      },
                      {
                        kind: 'alt',
                        moves: '3c8h+ 7i8h P*3c 3d8d P*8c 8d2d 3a2b B*6f 7f7d 2d2f',
                        notes: {
                          0: '△８八角成と、歩を取らずに角を交換してきました。いちばんよい受けです。',
                          1: '▲同銀と取り返します。３一の銀がまだ金を守っているので、金を取りにいくと飛車を取られます。',
                          2: '△３三歩と、飛車の道をふさぎました。',
                          3: '▲８四飛と、左へ大きく回ります。８二に成る手を見せて、受けを使わせます。',
                          4: '△８三歩と受けました。',
                          5: '▲２四飛と戻ります。今度は２筋から、２二の歩を後押しします。',
                          6: '△２二銀と歩を取りました。',
                          7: '▲６六角と、３三や２二へ続く斜めの道に打ちます。',
                          8: '△７四飛と、２四の飛車にぶつけてきました。',
                          9: '▲２六飛と引き、開いた２筋に飛車を残します。',
                        },
                        notesEn: {
                          0: '△8八角成 trades bishops instead of taking the pawn. This is the best defense.',
                          1: '▲同銀 takes back. The silver on 3a still protects the gold, so going for the gold would cost the rook.',
                          2: '△3三歩 closes the rook’s road.',
                          3: '▲8四飛 swings left and threatens to promote on 8b, so Gote must spend another move on defense.',
                          4: '△8三歩 defends.',
                          5: '▲2四飛 comes back, now behind the pawn on 2b.',
                          6: '△2二銀 takes the pawn.',
                          7: '▲6六角 is dropped on the long diagonal that points at 3c and 2b.',
                          8: '△7四飛 lines up against the rook on 2d.',
                          9: '▲2六飛 steps back and stays on the open file.',
                        },
                        asks: {
                          1: '角を取られました。相手の銀は、まだ奥で金を守っています。攻めを急がず、７八の金を動かさずに取り返してください。',
                          3: '３筋は歩で閉じられました。相手の守りがいない筋を探してください。',
                        },
                        asksEn: {
                          1: 'They took your bishop, and their silver still guards the gold from the back. Do not rush. Take back without moving your gold on 7h.',
                          3: 'A pawn has closed the third file. Look for a file they are not guarding.',
                        },
                        comment: '先手が少し指しやすい形です。▲３八銀と右側を締めてから、角と桂で３三の歩を狙います。',
                        commentEn: 'Sente is a little better. Close the right side with ▲3八銀, then aim bishop and knight at the pawn on 3c.',
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    moves: '7f7d 3d7d 7c7d 3i3h',
                    notes: {
                      0: '△７四飛と、早めに飛車をぶつけてきました。',
                      1: '▲同飛と交換します。逃げると、せっかくの攻めの形がくずれます。',
                      2: '△同歩と取り返しました。',
                      3: '▲３八銀と上がり、２八や２九に飛車を打たれる隙を小さくします。',
                    },
                    notesEn: {
                      0: '△7四飛 offers the rook trade early.',
                      1: '▲同飛 accepts. Running away would spoil the attacking setup.',
                      2: '△同歩 takes back.',
                      3: '▲3八銀 leaves less room for a rook drop on 2h or 2i.',
                    },
                    asks: {
                      1: '飛車どうしが向かい合いました。逃げると攻めの形がくずれます。正面から応じてください。',
                      3: 'おたがいに飛車を持っています。自分の陣地で、打ち込まれやすい側を先に締めてください。',
                    },
                    asksEn: {
                      1: 'The rooks now face each other. Running away would spoil your attacking setup, so meet the challenge head on.',
                      3: 'Both sides hold a rook. Tighten the side of your camp where a drop would hurt.',
                    },
                    comment: '相手がうまく受けた形で、ほぼ互角です。右側の守りを確かめながら、桂の跳ねる機会を待ちます。',
                    commentEn: 'Gote has defended well, and the game is about even. Keep the right side safe and wait for the moment to jump with the knight.',
                  },
                ],
              },
              {
                kind: 'deviation',
                moves: '3d2d 3c2d',
                notes: {
                  0: '▲２四飛と、元の筋へ帰ろうとしました。',
                  1: '△同角と、飛車を角で取られました。',
                },
                notesEn: {
                  0: '▲2四飛 tries to go back to its old file.',
                  1: '△同角 takes the rook with the bishop.',
                },
                punishNote: '２四は、３三の角が斜めに見ているマスです。大駒を横に動かす前に、相手の角の線を確かめます。',
                punishNoteEn: 'The bishop on 3c looks along the diagonal to 2d. Before you slide a big piece sideways, check their bishop’s lines.',
              },
            ],
          },
          {
            kind: 'alt',
            moves: '8f8b 3g3f 3a2b 2i3g 3c8h+ 7i8h 2b3c P*8c 8b8c P*8d 8c8b 3d3e 8b8d B*7e 8d2d 7e5c+ 6a6b 5c7e',
            notes: {
              0: '△８二飛と、歩を取らずに帰りました。落ち着いた受けです。',
              1: '▲３六歩と、桂の道を空けます。',
              2: '△２二銀と、飛車を追う銀を出しました。',
              3: '▲３七桂と、攻めの三枚目を用意します。',
              4: '△８八角成と交換してきました。',
              5: '▲同銀と取り返します。角が手に入りました。',
              6: '△３三銀と、飛車に当ててきました。',
              7: '▲８三歩と、先に相手の飛車へ当て返します。取らせて前へ呼ぶ歩です。',
              8: '△同飛と取りました。',
              9: '▲８四歩と、もう一度当てます。',
              11: '▲３五飛と、ここで飛車を一つ引いて逃げます。',
              12: '△８四飛と歩を取りました。この飛車が角の目標になります。',
              13: '▲７五角と打ちます。飛車に当てながら、玉の前の５三も見ています。',
              14: '△２四飛と逃げながら、２九へ成る手を狙ってきました。',
              15: '▲５三角成と、歩を取って馬（成った角）を作ります。',
              16: '△６二金と、馬に当ててきました。',
              17: '▲７五馬と引きます。前にも後ろにも働く場所です。',
            },
            notesEn: {
              0: '△8二飛 goes home without taking a pawn. It is a calm defense.',
              1: '▲3六歩 clears the knight’s path.',
              2: '△2二銀 brings out the silver that will chase the rook.',
              3: '▲3七桂 adds a third attacker.',
              4: '△8八角成 trades bishops.',
              5: '▲同銀 takes back. Sente has a bishop in hand.',
              6: '△3三銀 attacks the rook.',
              7: '▲8三歩 hits Gote’s rook first and pulls it forward.',
              8: '△同飛 takes the pawn.',
              9: '▲8四歩 hits it again.',
              11: '▲3五飛 now steps back to safety.',
              12: '△8四飛 takes the pawn, and the rook becomes a target.',
              13: '▲7五角 attacks the rook and also looks at 5c in front of the king.',
              14: '△2四飛 escapes and aims to promote on 2i.',
              15: '▲5三角成 takes a pawn and makes a horse, a promoted bishop.',
              16: '△6二金 attacks the horse.',
              17: '▲7五馬 steps back to a square where it both attacks and defends.',
            },
            asks: {
              1: '後手は飛車を引いて落ち着きました。右の桂が攻めに加われるように、道を空けてください。',
              7: 'あなたの飛車が当てられました。逃げる前に、相手の飛車のほうを先に動かしてください。',
              13: '手に入れた角の出番です。飛車に当てながら、玉の前の歩も見えるマスを探してください。',
            },
            asksEn: {
              1: 'Gote has calmly pulled the rook back. Clear a path so that your right knight can join the attack.',
              7: 'Your rook is attacked. Before it moves, make their rook move first.',
              13: 'Time for the piece you won in the trade. Find a square that attacks the rook and also sees the pawn in front of the king.',
            },
            comment: '後手がよく受けたので、形勢はほぼ互角です。先手には馬がいます。次は▲２五飛と、飛車を働く筋へ回します。',
            commentEn: 'Gote defended well, so the game is about even, but Sente has a horse. Next, swing the rook to 2e, where it has a better file.',
          },
          {
            kind: 'alt',
            moves: '3c8h+ 7i8h B*2g',
            notes: {
              0: '△８八角成と、すぐに角を交換してきました。',
              1: '▲同銀と取り返します。',
              2: '△２七角と、手薄な右側に打ち込まれました。３八から４九の金までにらんでいます。',
            },
            notesEn: {
              0: '△8八角成 trades bishops right away.',
              1: '▲同銀 takes back.',
              2: '△2七角 is dropped on the thin right side. It looks through 3h at the gold on 4i.',
            },
            asks: {
              1: '角を取られました。金には今の場所で守りを続けさせ、別の駒で取り返してください。',
            },
            asksEn: {
              1: 'Your bishop was taken. Let the gold go on guarding from where it is, and take back with another piece.',
            },
            branches: [
              {
                kind: 'main',
                moves: '3i3h 2g4e+ 3d2d 3a2b B*7e 8f8b 7e5c+',
                notes: {
                  0: '▲３八銀と上がり、角の道をふさいで角に当てます。',
                  1: '△４五角成と馬を作って戻り、飛車に当ててきました。',
                  2: '▲２四飛と、逃げながら２筋の奥を見ます。３三の角はもういません。',
                  3: '△２二銀と守りました。',
                  4: '▲７五角と打ち返します。飛車に当たり、５三にも利いています。',
                  5: '△８二飛と引きました。',
                  6: '▲５三角成と歩を取り、こちらも馬を作りました。',
                },
                notesEn: {
                  0: '▲3八銀 blocks the bishop’s road and attacks it.',
                  1: '△4五角成 returns as a horse and attacks the rook.',
                  2: '▲2四飛 escapes and looks down the second file. The bishop has left 3c, so 2d is safe now.',
                  3: '△2二銀 defends.',
                  4: '▲7五角 hits back. It attacks the rook and also reaches 5c.',
                  5: '△8二飛 retreats.',
                  6: '▲5三角成 takes a pawn and makes a horse for Sente too.',
                },
                asks: {
                  0: '角が、あなたの金を狙っています。金を動かさずに道をふさぎ、角に当て返してください。',
                  2: '馬が飛車に当たっています。守りの少ない筋へ逃げてください。',
                  4: 'あなたも角を持っています。飛車に当てて、玉の前にも利く所はどこですか。',
                },
                asksEn: {
                  0: 'Their bishop aims at your gold. Leave the gold alone, block the road and attack the bishop.',
                  2: 'The horse attacks your rook. Escape to a file with few defenders.',
                  4: 'You have a bishop too. Where does it hit the rook and also reach the square in front of the king?',
                },
                comment: 'おたがいに馬ができ、先手が少し指しやすい形です。馬を守りにも使いながら、２筋を攻めます。',
                commentEn: 'Both sides have a horse, and Sente is slightly better. Let the horse help the defense while you press on the second file.',
              },
              {
                kind: 'deviation',
                moves: '3d3f 2g4i+',
                notes: {
                  0: '▲３六飛と、飛車で角に当てたつもりでした。',
                  1: '△４九角成と、角は金を取って逃げ、馬になりました。',
                },
                notesEn: {
                  0: '▲3六飛 tries to attack the bishop with the rook.',
                  1: '△4九角成 takes the gold, escapes and becomes a horse.',
                },
                punishNote: '角に当てる前に、角が何を狙っているかを見ます。▲３八銀なら、道をふさぎながら当てられました。',
                punishNoteEn: 'Before you attack the bishop, see what it attacks. ▲3八銀 blocks its road and hits it at the same time.',
              },
            ],
          },
        ],
      },
      {
        kind: 'alt',
        moves: '5i5h',
        notes: {
          0: '▲５八玉は青野流という別の指し方で、これも良い手です。中央に寄るので右側は手厚くなりますが、角を交換したあとの７八の金は守れません。',
        },
        notesEn: {
          0: '▲5八玉 is a different system, the Aono style, and also a good move. The right side is firmer, but the king does not guard the gold on 7h after a bishop trade.',
        },
      },
    ],
  },
}
