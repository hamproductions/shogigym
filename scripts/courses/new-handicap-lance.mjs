import edgeRook from './branches/lance-handicap-edge.mjs'

export default {
  id: 'handicap--lance',
  title: '香落ち：端の香を渡して、龍を作る',
  titleEn: 'Lance Handicap: Give a Lance on the Edge, Get a Dragon',
  startSfen: 'lnsgkgsn1/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1',
  myStrategy: 'komaochi-shitate',
  opponentStrategy: 'komaochi-uwate',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '上手三間飛車に下手が１筋から仕掛けるという考え方と、よくある受け方を、事実として参照（https://book.mynavi.jp/shogi/detail/id=143680 、https://amashogi.com/kyoochi1/ ）。本線は９手目から独自の順で、このアプリ用に組みました。△４二銀を先に上がって△３五歩と伸ばす変化だけは、公開されている定跡と最長24手目まで同じ進行です。全体をエンジン（YaneuraOu https://github.com/yaneurao/YaneuraOu ）で検討しました。説明は新しく執筆。',
  goalFormation: '１六の龍が、２五へ跳んだ桂に当たっている形。香一枚を渡して端を破り、玉は舟囲いの中にいます。',
  goalLabel: '端で龍を作り、桂を狙う',
  ideas: [
    {
      ja: '相手に足りない駒がある筋を探します。守りが一枚少ない所なら、香を渡しても飛車で破れます。',
      en: 'Look for the file where a piece of theirs is missing. With one guard less, you can give up your lance and still break in with the rook.',
    },
    {
      ja: '受けに打たれた歩は、すぐに取るか、飛車を先に回すかで結果が変わります。取られそうな駒を先に使ってください。',
      en: 'When they block with a pawn, the order of your moves matters. First use the piece that is about to be taken, then bring up the rook.',
    },
    {
      ja: '敵陣で龍を作ったら、そこに居続けなくてもかまいません。守りのない駒を狙える所まで引けば、攻めと守りが一手でできます。',
      en: 'A new dragon does not have to stay in their camp. Bring it back to where it attacks an unguarded piece, and one move serves attack and defense.',
    },
  ],
  goalSfen: 'ln1g5/1ks1gsr2/1pppp1bp1/p4pp2/7n1/2P5+R/PP1PPPP2/1BK1GS3/LNSG3N1 w 2Plp 1',
  rootComment:
    '香落ちの上手（強いほうの人）は、左の香だけがいません。そこで上手はよく飛車を振り、玉を端から遠い側へ囲います。下手のあなたは、飛車を動かさずに舟囲いを作り、香のいない端から攻めます。差は香一枚だけなので、攻めが続く順番が大切です。上手から先に指します。',
  rootCommentEn:
    'In the lance handicap Gote, the stronger side, is missing only one lance. So Gote often swings the rook and castles on the far side. You keep your rook at home, build a Boat castle and attack the edge without a lance. One lance is a small lead, so the order of your moves matters. Gote moves first.',
  line: {
    moves: '3c3d 7g7f 4c4d 2g2f 8b3b 2f2e 2b3c 1g1f',
    notes: {
      0: '△３四歩。',
      1: '▲７六歩で角の道を開けます。',
      2: '△４四歩と、角の交換を防ぎました。',
      3: '▲２六歩と飛車の前を伸ばします。端のほかに、もう一つ攻める筋を用意します。',
      4: '△３二飛と振りました。飛車が端の近くに残り、玉は遠くへ行けます。',
      5: '▲２五歩と進め、△３三角と受けさせます。',
      6: '△３三角と、２筋を守りました。',
      7: '▲１六歩。ここが香のいない筋です。',
    },
    notesEn: {
      0: '△3四歩 opens the bishop’s line.',
      1: '▲7六歩 opens the bishop’s line.',
      2: '△4四歩 prevents a bishop trade.',
      3: '▲2六歩 starts the pawn in front of the rook. It prepares a second place to attack besides the edge.',
      4: '△3二飛 swings the rook. It stays near the weak edge while the king goes far away.',
      5: '▲2五歩 goes on and makes Gote guard with the bishop.',
      6: '△3三角 guards the second file.',
      7: '▲1六歩 advances on the file without a lance.',
    },
    asks: { 7: '相手の駒が一枚足りない筋はどこですか？そこの歩を進めてください。' },
    asksEn: { 7: 'On which file is one of their pieces missing? Advance your pawn there.' },
    branches: [
      {
        kind: 'main',
        moves: '5a6b 1f1e 6b7b 3i4h 7b8b 5i6h',
        notes: {
          0: '△６二玉と、端から離れていきます。',
          1: '▲１五歩と、ぶつかる一歩手前まで進めます。',
          2: '△７二玉。',
          3: '▲４八銀と、玉の右側を守ります。',
          4: '△８二玉。香のいない端から、いちばん遠い所です。',
          5: '▲６八玉と、戦いになる右側から離れます。',
        },
        notesEn: {
          0: '△6二玉 walks away from the edge.',
          1: '▲1五歩 stops one step before the pawns meet.',
          2: '△7二玉 goes on.',
          3: '▲4八銀 guards the right side of the king.',
          4: '△8二玉 is as far as possible from the missing lance.',
          5: '▲6八玉 steps away from the side where the fight will be.',
        },
        asks: { 5: '端で戦いが始まる前に、玉を安全なほうへ動かしてください。' },
        asksEn: { 5: 'Before the fight on the edge begins, move your king toward the safe side.' },
        branches: [
          {
            kind: 'main',
            moves: '4a5b 6h7h 7a7b 4i5h 3a4b 1e1d 1c1d 1i1d P*1c',
            notes: {
              0: '△５二金左。',
              1: '▲７八玉と、角の隣まで進みます。',
              2: '△７二銀と、囲いを固めました。',
              3: '▲５八金右で、舟囲いの完成です。',
              4: '△４二銀。',
              5: '▲１四歩とぶつけます。囲いができたので、もう待ちません。',
              6: '△同歩。',
              7: '▲同香と走ります。相手には、取り返す香がいません。',
              8: '△１三歩と、香の前に歩を打って受けました。',
            },
            notesEn: {
              0: '△5二金左 tightens the castle.',
              1: '▲7八玉 stands beside the bishop.',
              2: '△7二銀 tightens it further.',
              3: '▲5八金右 completes the Boat castle.',
              4: '△4二銀 develops.',
              5: '▲1四歩 makes contact. The castle is ready, so there is no reason to wait.',
              6: '△同歩 takes.',
              7: '▲同香 runs up. Gote has no lance to take back with.',
              8: '△1三歩 blocks with a pawn in front of the lance.',
            },
            asks: { 5: '囲いができました。相手の守りがいちばん薄い所で、戦いを始めてください。' },
            asksEn: { 5: 'Your castle is ready. Start the fight where their defense is thinnest.' },
            branches: [
              {
                kind: 'main',
                moves: '1d1c+ 2a1c 2h1h',
                notes: {
                  0: '▲同香成。どうせ取られる香なので、歩を取って成り、桂を呼び出します。',
                  1: '△同桂と取りました。',
                  2: '▲１八飛と回ります。端に出てきた桂を狙います。',
                },
                notesEn: {
                  0: '▲同香成 takes and promotes. The lance would be lost anyway, so it pulls the knight out.',
                  1: '△同桂 takes.',
                  2: '▲1八飛 swings to the edge and aims at the knight there.',
                },
                asks: {
                  0: '香が歩に当てられました。先に飛車を回すのと、香を敵陣で強くするのと、どちらですか？',
                  2: '桂が端に出てきました。正面から狙える駒を回してください。',
                },
                asksEn: {
                  0: 'A pawn attacks your lance. Do you swing the rook first, or promote the lance now?',
                  2: 'The knight came out to the edge. Bring a piece that attacks it head-on.',
                },
                branches: [
                  {
                    kind: 'main',
                    slip: [0],
                    moves: '1c2e 1h1c+ 9c9d 1c1f',
                    notes: {
                      0: '△２五桂と歩を取って逃げましたが、間違いです。端ががら空きになりました。△１二飛と守るほうが、よい手でした。',
                      1: '▲１三飛成。香を渡して、龍ができました。',
                      2: '△９四歩と、玉の逃げ道を広げました。',
                      3: '▲１六龍と引きます。２五の桂に当たり、自分の陣地の前も守れます。',
                    },
                    notesEn: {
                      0: '△2五桂 takes a pawn and runs, but it is a mistake: nobody guards the edge now. Guarding with △1二飛 was better.',
                      1: '▲1三飛成 makes a dragon. It cost one lance.',
                      2: '△9四歩 gives the king more room.',
                      3: '▲1六龍 comes back. It attacks the knight on 2e and guards the squares in front of Sente’s camp.',
                    },
                    asks: {
                      1: '桂がいなくなりました。飛車の前には何が残っていますか？',
                      3: '龍ができました。自分の陣地のすぐ前まで引いて、跳んできた桂を狙ってください。',
                    },
                    asksEn: {
                      1: 'The knight has left. What still stands in front of your rook?',
                      3: 'You have a dragon. Bring it back to the row right in front of your camp and attack the knight that jumped out.',
                    },
                    comment: '香一枚と引きかえに龍ができ、桂にも当たっています。下手が優勢です。相手が桂を守らなければ、次に▲２五龍と取れます。',
                    commentEn:
                      'Sente gave one lance for a dragon, and the dragon attacks the knight. Sente is better. If Gote does not guard the knight, ▲2五龍 takes it next.',
                  },
                ],
              },
              {
                kind: 'deviation',
                moves: '2h1h 1c1d 1h1d L*1a',
                notes: {
                  0: '▲１八飛と、先に飛車を回しました。',
                  1: '△１四歩と、香を歩に取られました。',
                  2: '▲同飛と取り返しても、取れたのは歩だけです。',
                  3: '△１一香と、取った香で飛車を狙われました。',
                },
                notesEn: {
                  0: '▲1八飛 swings the rook first.',
                  1: '△1四歩 takes the lance.',
                  2: '▲同飛 takes back, but wins only a pawn.',
                  3: '△1一香 uses that lance to attack the rook.',
                },
                punishNote: '香を歩で取られ、その香で飛車まで追われました。▲１三香成なら、同じ香を渡しても桂を端へ呼び出せます。',
                punishNoteEn:
                  'You lost the lance to a pawn, and it chases your rook. With ▲1三香成 you give the same lance but pull the knight out to the edge.',
                comment: '香を損して、端の守りも堅くなりました。取られそうな駒は、先に使います。',
                commentEn: 'A lance is gone and their edge is stronger than before. Use the piece that is about to be taken first.',
              },
            ],
          },
          edgeRook,
        ],
      },
      {
        kind: 'alt',
        moves: '3a4b 1f1e 5a6b 3i4h 6b7b 5i6h',
        notes: {
          0: '△４二銀。',
          1: '▲１五歩と、ぶつかる一歩手前まで進めます。',
          2: '△６二玉と、端から離れていきます。',
          3: '▲４八銀と、玉の右側を守ります。',
          4: '△７二玉。',
          5: '▲６八玉と、戦いになる右側から離れます。',
        },
        notesEn: {
          0: '△4二銀 develops.',
          1: '▲1五歩 stops one step before the pawns meet.',
          2: '△6二玉 walks away from the edge.',
          3: '▲4八銀 guards the right side of the king.',
          4: '△7二玉 goes on.',
          5: '▲6八玉 steps away from the side where the fight will be.',
        },
        asks: { 5: '端で戦いが始まる前に、玉を安全なほうへ動かしてください。' },
        asksEn: { 5: 'Before the fight on the edge begins, move your king toward the safe side.' },
        branches: [
          {
            kind: 'main',
            moves: '3d3e 6h7h 7b8b 4i5h 4a5b 1e1d 1c1d 1i1d',
            notes: {
              0: '△３五歩と、反撃の準備をします。',
              1: '▲７八玉と、角の隣まで進みます。',
              2: '△８二玉。香のいない端から、いちばん遠い所です。',
              3: '▲５八金右で、舟囲いの完成です。',
              4: '△５二金左。',
              5: '▲１四歩とぶつけます。囲いができたので、もう待ちません。',
              6: '△同歩。',
              7: '▲同香と走ります。相手には、取り返す香がいません。',
            },
            notesEn: {
              0: '△3五歩 prepares a counterattack.',
              1: '▲7八玉 stands beside the bishop.',
              2: '△8二玉 is as far as possible from the missing lance.',
              3: '▲5八金右 completes the Boat castle.',
              4: '△5二金左 tightens the castle.',
              5: '▲1四歩 makes contact. The castle is ready, so there is no reason to wait.',
              6: '△同歩 takes.',
              7: '▲同香 runs up. Gote has no lance to take back with.',
            },
            asks: { 5: '囲いができました。相手の守りがいちばん薄い所で、戦いを始めてください。' },
            asksEn: { 5: 'Your castle is ready. Start the fight where their defense is thinnest.' },
            branches: [
              {
                kind: 'main',
                moves: 'P*1c',
                notes: { 0: '△１三歩と、すぐに受けました。' },
                notesEn: { 0: '△1三歩 blocks at once.' },
                branches: [
                  {
                    kind: 'main',
                    moves: '1d1c+ 2a1c 2h1h 3b1b',
                    notes: {
                      0: '▲同香成と、取られる前に成り込みます。',
                      1: '△同桂。',
                      2: '▲１八飛と、桂を狙います。',
                      3: '△１二飛と、飛車で端を守りました。よい受けです。',
                    },
                    notesEn: {
                      0: '▲同香成 goes in before the lance is taken.',
                      1: '△同桂 takes.',
                      2: '▲1八飛 aims at the knight.',
                      3: '△1二飛 guards the edge with the rook. Good defense.',
                    },
                    asks: { 0: '香が歩に当てられました。先に飛車を回すのと、香を敵陣で強くするのと、どちらですか？' },
                    asksEn: { 0: 'A pawn attacks your lance. Do you swing the rook first, or promote the lance now?' },
                    branches: [
                      {
                        kind: 'main',
                        moves: '3g3f 7a7b 3f3e 4b4c 2i3g',
                        notes: {
                          0: '▲３六歩と、飛車がいなくなった筋で歩をぶつけます。',
                          1: '△７二銀。',
                          2: '▲３五歩と取り、次に▲３四歩で角を追う形ができました。',
                          3: '△４三銀と、３四を守りました。',
                          4: '▲３七桂と、右の桂も攻めに加えます。歩が前へ出たので、跳ぶ道ができました。',
                        },
                        notesEn: {
                          0: '▲3六歩 strikes on the file the rook has left.',
                          1: '△7二銀 tightens the castle.',
                          2: '▲3五歩 takes, and next ▲3四歩 would chase the bishop.',
                          3: '△4三銀 guards 3d.',
                          4: '▲3七桂 adds the right knight to the attack. The pawn has moved up and cleared the way.',
                        },
                        asks: {
                          0: '飛車が端の守りに行きました。飛車がいなくなった筋で、歩をぶつけてください。',
                          4: '飛車と歩だけでは足りません。まだ働いていない右の駒を、攻めに加えてください。',
                        },
                        asksEn: {
                          0: 'Their rook went to guard the edge. Strike with a pawn on the file it has left.',
                          4: 'Rook and pawn are not enough. Add the piece on the right that is not working yet.',
                        },
                        comment: '端に飛車を呼び、３筋の歩を取りました。下手が少し指しやすい局面です。端と３筋の両方を狙えば、守りが足りなくなります。',
                        commentEn:
                          'The rook was drawn to the edge and Sente won the pawn on the third file. Sente is slightly better. Aim at both files, and Gote runs short of guards.',
                      },
                      {
                        kind: 'deviation',
                        moves: 'P*1d 1c2e 1d1c+ P*1g 1c1b 1g1h+',
                        notes: {
                          0: '▲１四歩と、すぐに桂を取りに行きました。',
                          1: '△２五桂と逃げられました。',
                          2: '▲１三歩成と飛車に当てます。',
                          3: '△１七歩と、こちらの飛車の頭に打たれました。',
                          4: '▲１二とと飛車を取りますが、',
                          5: '△１八歩成と、飛車を取られて「と金」を作られました。',
                        },
                        notesEn: {
                          0: '▲1四歩 goes after the knight at once.',
                          1: '△2五桂 gets away.',
                          2: '▲1三歩成 attacks the rook.',
                          3: '△1七歩 is dropped right in front of Sente’s rook.',
                          4: '▲1二と takes the rook, but',
                          5: '△1八歩成 takes the rook too and makes a tokin.',
                        },
                        punishNote:
                          '飛車どうしが向かい合う筋で桂を動かすと、相手の飛車も働きます。飛車を取り合ったあと、相手のと金があなたの桂と銀に迫ります。先に３筋を突きます。',
                        punishNoteEn:
                          'The rooks face each other, so chasing the knight away frees Gote’s rook too. After the rooks are traded, Gote’s tokin closes in on your knight and silver. Push on the third file first.',
                        comment:
                          'おたがいにと金ができました。でも相手の玉は遠く、相手のと金はあなたの桂のすぐ横です。桂は、逃げられない形になってから取りに行きます。',
                        commentEn:
                          'Both sides have a tokin, but Gote’s king is far away and Gote’s tokin stands right next to Sente’s knight. Go after a knight only when it has nowhere to run.',
                      },
                    ],
                  },
                  {
                    kind: 'deviation',
                    moves: '2h1h 1c1d 1h1d L*1a',
                    notes: {
                      0: '▲１八飛と、先に飛車を回しました。',
                      1: '△１四歩と、香を歩に取られました。',
                      2: '▲同飛と取り返しても、取れたのは歩だけです。',
                      3: '△１一香と、取った香で飛車を狙われました。',
                    },
                    notesEn: {
                      0: '▲1八飛 swings the rook first.',
                      1: '△1四歩 takes the lance.',
                      2: '▲同飛 takes back, but wins only a pawn.',
                      3: '△1一香 uses that lance to attack the rook.',
                    },
                    punishNote: '香を歩で取られ、その香で飛車まで追われました。▲１三香成なら、同じ香を渡しても桂を端へ呼び出せます。',
                    punishNoteEn:
                      'You lost the lance to a pawn, and it chases your rook. With ▲1三香成 you give the same lance but pull the knight out to the edge.',
                    comment: '香を損して、端の守りも堅くなりました。取られそうな駒は、先に使います。',
                    commentEn: 'A lance is gone and their edge is stronger than before. Use the piece that is about to be taken first.',
                  },
                ],
              },
              {
                kind: 'alt',
                moves: '3e3f',
                notes: { 0: '△３六歩と、端を受けずに攻め返してきました。次に３七で成る狙いです。' },
                notesEn: { 0: '△3六歩 leaves the edge alone and hits back. It wants to promote on 3g.' },
                branches: [
                  {
                    kind: 'main',
                    moves: '2e2d',
                    notes: { 0: '▲２四歩と、先にもう一つぶつけます。△３七歩成なら▲２三歩成で、と金が飛車と角の両方に当たります。' },
                    notesEn: { 0: '▲2四歩 strikes a second place first. If △3七歩成, then ▲2三歩成 makes a tokin that attacks both rook and bishop.' },
                    asks: { 0: '歩を取る前に、もう一か所で戦いを起こせます。飛車の前を見てください。' },
                    asksEn: { 0: 'Before you take that pawn, you can open a second fight. Look in front of your rook.' },
                    branches: [
                      {
                        kind: 'main',
                        moves: '3c2d 1d1a+ 3f3g+ 4h3g 2a3c 3g3f',
                        notes: {
                          0: '△同角と、角で取りました。角が３三からいなくなりました。',
                          1: '▲１一香成と、奥まで走ります。次に２一の桂を狙います。',
                          2: '△３七歩成。',
                          3: '▲同銀と取り返します。桂で取ると、また歩を打たれて困ります。',
                          4: '△３三桂と逃げました。',
                          5: '▲３六銀と、銀も前へ出します。△４五桂と跳ばれても、銀に当たりません。',
                        },
                        notesEn: {
                          0: '△同角 takes with the bishop, which leaves 3c.',
                          1: '▲1一香成 runs to the very end and aims at the knight on 2a.',
                          2: '△3七歩成 promotes.',
                          3: '▲同銀 takes back. Taking with the knight would invite another pawn drop against it.',
                          4: '△3三桂 runs.',
                          5: '▲3六銀 comes forward too. A knight jump to 4e no longer hits the silver.',
                        },
                        asks: {
                          1: '角が動いて、端の奥が空きました。いま、いちばん遠くまで行ける駒は？',
                          3: '取り返せる駒は二つあります。前に歩を打たれても困らないほうを選んでください。',
                        },
                        asksEn: {
                          1: 'The bishop moved and the edge is open. Which piece can go all the way now?',
                          3: 'Two pieces can take back. Choose the one that does not mind a pawn dropped in front of it.',
                        },
                        comment: '香が成り、相手の攻めも止まりました。下手が指しやすい局面です。成香は２筋へ寄せて使います。',
                        commentEn:
                          'The lance has promoted and Gote’s attack has stopped. Sente is better. Bring the promoted lance toward the second file next.',
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            kind: 'alt',
            moves: '4d4e 8h3c+ 3b3c 2e2d 2c2d 2h2d 4a3a 4i5h',
            notes: {
              0: '△４五歩と、早くも角をぶつけてきました。',
              1: '▲３三角成と、こちらから取ります。',
              2: '△同飛。金と桂がまだ動いていないので、２筋の守りは薄いままです。',
              3: '▲２四歩とぶつけます。',
              4: '△同歩。',
              5: '▲同飛と走り、飛車の前が通りました。',
              6: '△３一金と桂を守り、飛車が入るのを防ぎました。',
              7: '▲５八金右と、玉を守ります。角の打ち込みに備える手です。',
            },
            notesEn: {
              0: '△4五歩 offers the bishop trade early.',
              1: '▲3三角成 takes first.',
              2: '△同飛 takes back. Gold and knight have not moved, so the second file is still thin.',
              3: '▲2四歩 makes contact.',
              4: '△同歩 takes.',
              5: '▲同飛 opens the road in front of the rook.',
              6: '△3一金 guards the knight, so the rook cannot break in.',
              7: '▲5八金右 guards the king before Gote can drop a bishop.',
            },
            asks: {
              1: '角と角が向かい合いました。先に取ると、だれが取り返しますか？守りの形を見て決めてください。',
              3: '角がいなくなり、飛車の前の守りが減りました。すぐに動いてください。',
              7: '攻めは一休みです。角を打たれる前に、玉のそばへ守りを一枚足してください。',
            },
            asksEn: {
              1: 'The bishops face each other. If you take first, what takes back? Look at their defense and decide.',
              3: 'The bishop is gone, so the file in front of your rook has one guard less. Act now.',
              7: 'Pause the attack. Add one guard beside your king before a bishop can be dropped.',
            },
            comment: '飛車の前の歩を交換して、持ち歩ができました。下手が指しやすい局面です。相手の玉が囲いに入る前に、角を打つ場所を探します。',
            commentEn:
              'Sente traded the pawn in front of the rook and has a pawn in hand. Sente is better. Look for a good square for the bishop before their king is castled.',
          },
        ],
      },
    ],
  },
}
