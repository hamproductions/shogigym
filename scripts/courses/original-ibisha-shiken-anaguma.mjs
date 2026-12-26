export default {
  id: 'ibisha-vs-shikenbisha--anaguma',
  title: '四間飛車への居飛車穴熊：玉を隅まで運ぶ',
  titleEn: 'Static Rook Anaguma vs Fourth File Rook: Walk the King to the Corner',
  myStrategy: 'ibisha',
  opponentStrategy: 'shikenbisha',
  mySide: 'sente',
  userSide: 'sente',
  source: '四間飛車に対する居飛車穴熊の標準的な玉・香・銀の配置から独立して構成。新ペタショック定跡（MIT）の候補手を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation: '先手は玉９九、香９八、銀８八、金７九・５八。右銀５七は中央に残す。後手は飛車４二と歩４四で接触を準備しており、囲いだけを見て待ち続けない。',
  goalLabel: '穴熊の入口と４筋の接触を確認する',
  ideas: [
    {
      ja: '玉を隅へ運ぶ間に相手の銀と桂が前へ出てきたら、次は飛車のいる筋で歩をぶつけてきます。金銀を全部囲いに使わず、二枚を中央に残して受けに回せるようにします。',
      en: 'When the enemy silver and knight come forward while your king walks to the corner, a push on their rook’s file is next. Do not put every gold and silver into the castle; keep two in the center so they can meet it.',
    },
    {
      ja: '玉が隅に入ったら、すぐ斜め前を銀でふさぎ、その銀を金で支えます。隅の玉は逃げる場所が少ないので、ふたがない間が一番危険です。',
      en: 'When your king reaches the corner, close the square diagonally in front of it with a silver at once, then support the silver with a gold. A cornered king has few places to run, so it is weakest before the lid is on.',
    },
    {
      ja: '自分の玉が堅いときは、相手の駒が歩の前に出てきたら、まず取れないかを見ます。同じように駒を交換しても、先に玉が危なくなるのは相手です。',
      en: 'When your king is solid and an enemy piece steps in front of your pawn, first look whether you can take it. If equal pieces are exchanged, the other king is the first to be in danger.',
    },
  ],
  goalSfen: 'l2g3nl/1ks2r3/ppng1sbpp/2ppppp2/7P1/P1P1P4/1PBPSPP1P/LS2G2R1/KNG4NL b - 1',
  rootComment:
    '四間飛車に対して、玉を９九まで運び、銀と金で囲む居飛車穴熊です。玉は遠くて堅くなりますが、完成までに手数がかかるので、後手はその間に４筋や中央から動いてきます。囲いの駒と中央に残す駒を分け、４五で歩がぶつかったときの応じ方も用意してください。',
  rootCommentEn:
    'Bring the king all the way to 9i and wall it in with silver and gold: the Static Rook Anaguma. The king becomes distant and solid, but the castle takes many moves, and Gote may strike in the center meanwhile. Decide which pieces guard the king and which stay central, and be ready for contact on 4e.',
  line: {
    moves: '2g2f 3c3d 7g7f 4c4d 2f2e 8b4b',
    slip: [5],
    notes: {
      0: '▲２六歩で、飛車の前の歩を進めます。この飛車を右に置いたまま戦うのが「居飛車」です。',
      2: '▲７六歩で角の道を開けます。後で角が７七へ上がれば、玉の通り道もできます。',
      3: '△４四歩で角交換がなくなり、先手は時間をかけて囲いやすくなりました。',
      4: '▲２五歩。次に２四で歩を交換できる形です。後手は△３三角と上がれば、交換のあとに出てくる飛車を狙えます。',
      5: '△４二飛で四間飛車にしました。角を上がる前に飛車を振ったので、先手には攻める機会があります。',
    },
    notesEn: {
      0: '▲2六歩 advances the pawn in front of the rook. Keeping the rook on this side is called Static Rook.',
      2: '▲7六歩 opens the bishop’s line. When the bishop later steps to 7g, the king gets a path as well.',
      3: '△4四歩 rules out a bishop trade, which gives Sente more time for a slow castle.',
      4: '▲2五歩 sets up a pawn trade. If Gote plays △3三角, the bishop can take a rook that recaptures on 2d.',
      5: '△4二飛 sets up Fourth File Rook. Gote moved the rook before bringing out the bishop, giving Sente a chance to attack.',
    },
    asks: {
      0: '飛車を今いる筋のまま使います。前へ進めるように、最初にどこを動かしますか？',
    },
    asksEn: {
      0: 'You want to use your rook on the file where it stands. What do you move first to give it room?',
    },
    branches: [
      {
        kind: 'main',
        moves: '8h7g',
        asks: { 0: '後手の角が出てくる前に何ができますか？　攻める手と、玉の道を空ける手を比べてみましょう。' },
        asksEn: { 0: 'What can you do before their bishop comes out? Compare attacking now with clearing the king’s path.' },
        notes: { 0: '▲７七角で８八を空け、８六も守ります。囲いを急ぐと、後手に２筋の歩の交換を防ぐ時間を与えます。' },
        notesEn: { 0: '▲7七角 clears 8h for the king and covers 8f. This starts the castle, but gives Gote time to stop the pawn trade.' },
        branches: [
          {
            moves: '2b3c',
            notes: {
              0: '△３三角。先ほどはできた歩の交換が、今は危険です。２四で飛車が歩を取り返すと、その飛車を角に取られます。',
            },
            notesEn: {
              0: '△3三角 changes the trade. The bishop can now take the rook if it recaptures on 2d.',
            },
            branches: [
              {
                moves: '5i6h 3a3b 6h7h 5a6b 9i9h 7a7b 7h8h 6b7a 8h9i 6c6d 7i8h 7c7d 6i7i 3b4c 5g5f 8a7c 3i4h',
                notes: {
                  0: '▲６八玉から左の隅を目指します。７八、８八と一つずつ進みます。',
                  2: '▲７八玉と進みました。ここで止まれば早く攻める形（急戦）、さらに進めば穴熊です。',
                  4: '▲９八香で９九を空けます。これが穴熊に組む意思表示で、香は玉の前の守りになります。',
                  6: '▲８八玉と隅の手前まで来ました。',
                  8: '▲９九玉で最も遠い場所に入りました。ただし、まだ周りに守りの金銀がいません。',
                  10: '▲８八銀で穴熊のふたをします。これで王手をかけられる道が大きく減りました。',
                  11: '△７四歩で、後手は桂を跳ねて攻める準備をしています。',
                  12: '▲７九金で８八の銀を支え、横からの攻めにも備えます。',
                  13: '△４三銀で後手も攻めに使う銀を上げてきました。',
                  14: '▲５六歩で５七を空け、右の銀が中央へ出る場所を作ります。',
                  15: '△７三桂は６五への跳躍を見せ、７七の角を狙います。',
                  16: '▲４八銀で右の銀を動かします。この銀は囲いに入れず、中央の守りに使います。',
                },
                notesEn: {
                  0: '▲6八玉 starts for the corner, one square at a time through 7h and 8h.',
                  2: '▲7八玉 continues. Stopping here suits a quick attack; going on leads to the Anaguma.',
                  4: '▲9八香 vacates 9i, committing Sente to the Anaguma. The lance becomes a shield in front of the king.',
                  6: '▲8八玉 stands one step from the corner.',
                  8: '▲9九玉 reaches the farthest square, but no gold or silver stands beside it yet.',
                  10: '▲8八銀 closes the lid and greatly reduces the ways to give check.',
                  11: '△7四歩 prepares to develop Gote’s knight for an attack.',
                  12: '▲7九金 supports the silver on 8h and guards against attacks from the side.',
                  13: '△4三銀 brings up Gote’s attacking silver.',
                  14: '▲5六歩 frees 5g for the right silver.',
                  15: '△7三桂 eyes a jump to 6e that would hit the bishop on 7g.',
                  16: '▲4八銀 develops the right silver. It stays out of the castle and will guard the center.',
                },
                asks: {
                  4: '玉を隅まで入れるつもりです。そこに今いる駒を、一段だけ前へ動かしてください。',
                  10: '玉は隅に入りましたが、斜め前がまだ開いています。近くの駒でふたをしてください。',
                  12: 'ふたの駒には、後ろの支えが必要です。玉のすぐ隣で守りにもなる手はどれですか？',
                },
                asksEn: {
                  4: 'You intend to put the king in the corner. Move the piece now standing there forward one step.',
                  10: 'The king is in the corner, but the square diagonally in front of it is open. Close the lid with a nearby piece.',
                  12: 'The lid needs support from behind. Which move gives it that and also guards the square beside your king?',
                },
                branches: [
                  {
                    moves: '5c5d 4i5h 7a8b 4h5g 4a5b 9g9f 5b6c',
                    notes: {
                      1: '▲５八金で中央を守ります。囲いに寄せすぎず、後手の攻めを正面で受ける駒です。',
                      3: '▲５七銀で中央に銀を置きます。４六にも６六にも出られるので、攻められた場所に対応できます。',
                      5: '▲９六歩で端に余裕を作ります。香が９八にいるので、９筋から攻められても受けやすくなります。',
                      6: '△６三金で後手は６筋と中央を厚くしました。',
                    },
                    notesEn: {
                      1: '▲5八金 guards the center. It stays out of the castle to meet Gote’s attack head-on.',
                      3: '▲5七銀 places a silver in the center, able to go to 4f or 6f wherever Gote attacks.',
                      5: '▲9六歩 makes room on the edge. With the lance on 9h it helps against an attack there.',
                      6: '△6三金 thickens Gote’s sixth file and center.',
                    },
                    asks: {
                      3: '玉の周りは固まりました。後手が４筋や中央から動く前に、右側の駒をその受けに参加させてください。',
                    },
                    asksEn: {
                      3: 'The king is secure. Before Gote moves on the fourth file or center, bring a piece from the right to help there.',
                    },
                    comment:
                      '玉は隅に入り、香、銀、金に囲まれました。５八の金と５七の銀は中央に残り、後手が動く場所へ行けます。次は▲４六歩から自分で戦いを始めるか、▲３六歩と桂の道を開けます。',
                    commentEn:
                      'The king is in the corner behind a lance, a silver and a gold. The gold on 5h and silver on 5g stay central and can go wherever Gote strikes. Next Sente can start the fight with ▲4六歩 or open a path for the knight with ▲3六歩.',
                    branches: [
                      {
                        kind: 'alt',
                        slip: [1, 3],
                        moves: '4g4f 4d4e 4f4e 4c4d',
                        notes: {
                          0: '▲４六歩は、次に４五で歩をぶつける準備です。△６五桂と角に当てられたら、▲６八角とよけます。',
                          1: '△４五歩と後手から先にぶつけ、同時に角道も開いてきました。',
                          2: '▲同歩で歩を取ります。角を交換されても、玉が遠いので慌てる必要がありません。',
                          3: '△４四銀は歩を取り返しに来た手ですが、先手の歩のすぐ前に出てしまいました。',
                        },
                        notesEn: {
                          0: '▲4六歩 prepares contact on 4e. If △6五桂 hits the bishop, it steps back with ▲6八角.',
                          1: '△4五歩 makes contact first and opens the bishops’ diagonal.',
                          2: '▲同歩 wins the pawn. Even if bishops are traded, Sente’s distant king is in no hurry.',
                          3: '△4四銀 wants the pawn back, but the silver has stepped right in front of Sente’s pawn.',
                        },
                        branches: [
                          {
                            moves: '4e4d 3c4d 7g4d 4b4d P*4f',
                            notes: {
                              0: '▲同歩で銀を取りました。歩一枚で銀が手に入る大きな得です。',
                              1: '△同角と歩を取り返しました。',
                              2: '▲同角と角も交換します。駒を得しているときの交換は、得した側に有利です。',
                              3: '△同飛で飛車が前に出てきました。次は４九へ成り込もうとしています。',
                              4: '▲４六歩と打って飛車の道を止めます。先手は銀を得したまま、玉も堅い形です。',
                            },
                            notesEn: {
                              0: '▲同歩 takes the silver. A silver for one pawn is a big gain.',
                              1: '△同角 takes the pawn back.',
                              2: '▲同角 trades the bishops too. When ahead in material, even trades help the side that is ahead.',
                              3: '△同飛 brings the rook forward, aiming to promote on 4i.',
                              4: '▲4六歩 blocks the rook. Sente keeps the extra silver and a solid king.',
                            },
                            asks: {
                              0: '歩を取り返しに、相手の駒が目の前まで出てきました。あなたの歩が何に当たっているか見てください。',
                            },
                            asksEn: {
                              0: 'A piece has come right up to win the pawn back. Look at what your own pawn is attacking.',
                            },
                            comment: '銀を一枚得しました。持ち駒の角と銀があり、玉も堅いので、次は▲６六角と打って飛車を追い、攻めに回ります。',
                            commentEn:
                              'Sente is a silver ahead, with a bishop and a silver in hand and a solid king. Next ▲6六角打 can chase the rook and start the attack.',
                          },
                          {
                            kind: 'deviation',
                            punishNote: '▲４六銀は４五の歩を守っただけです。△同銀と歩を取られ、先手の得はなくなります。▲同歩なら銀が取れました。',
                            punishNoteEn:
                              '▲4六銀 only guards the pawn on 4e. △同銀 takes the pawn and escapes, and Sente’s gain is gone. ▲同歩 would have won the silver.',
                            moves: '5g4f 4d4e 7g3c+ 2a3c',
                            notes: {
                              1: '△４五銀と歩を取りながら、銀が危ない場所から抜け出しました。',
                              2: '▲３三角成と角を交換しても、駒の数は同じです。',
                              3: '△同桂の桂が、４五の銀を支えます。',
                            },
                            notesEn: {
                              1: '△4五銀 takes the pawn, and the silver is out of danger.',
                              2: '▲3三角成 trades bishops, but material stays even.',
                              3: '△同桂 recaptures, and the knight now supports the silver on 4e.',
                            },
                            comment: '銀を取る機会は過ぎ、駒の損得はなくなりました。相手の駒が自分の歩の前に来たら、守る手より先に取る手を探します。',
                            commentEn:
                              'The chance to win the silver has passed, and material is even. When a piece lands in front of a pawn, look for the capture before the defense.',
                          },
                        ],
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    slip: [0, 6],
                    moves: '4d4e 7g3c+ 2a3c 2e2d 2c2d 2h2d 4a3b 2d2a+',
                    notes: {
                      0: '△４五歩と、早めに角道を開けてきました。角と角が向かい合っています。',
                      1: '▲３三角成と交換します。玉が隅にいるので、角を打ち込まれても王手になりにくい形です。',
                      2: '△同桂と取り返しました。２四を守っていた角がいなくなり、２一も空いています。',
                      3: '▲２四歩と突きます。守りの角が消えた今なら、飛車が前へ出られます。',
                      4: '△同歩と取ります。',
                      5: '▲同飛と出て、次は敵陣に入り、強い駒の「龍」に成る手を見せます。',
                      6: '△３二金は２三を守りますが、飛車が通り抜けるのは止められません。２一は守りのないままです。',
                      7: '▲２一飛成。桂が跳ねて空いた所まで進み、龍ができました。',
                    },
                    notesEn: {
                      0: '△4五歩 opens the bishop’s line early. The bishops now face each other.',
                      1: '▲3三角成 trades. With the king in the corner, bishop drops rarely come with check.',
                      2: '△同桂 recaptures. The bishop no longer guards 2d, and 2a is empty.',
                      3: '▲2四歩 strikes. With the guarding bishop gone, the rook can come out.',
                      4: '△同歩 takes.',
                      5: '▲同飛 comes forward and threatens to enter the camp and become a dragon.',
                      6: '△3二金 guards 2c, but the rook can pass straight through that square to reach 2a.',
                      7: '▲2一飛成 makes a dragon on the square the knight left.',
                    },
                    asks: {
                      1: '角どうしが向かい合いました。あなたの玉は隅にいるので、交換は歓迎です。自分から仕掛けてください。',
                      3: '角の交換で、２筋を守る駒が減りました。右側の大駒を使うために、最初にどう突きますか？',
                      7: '一つ奥の守りは固められました。桂が跳ねた跡を見てください。どこまで進めますか？',
                    },
                    asksEn: {
                      1: 'The bishops face each other. Your king sits in the corner, so a trade suits you. Start it yourself.',
                      3: 'The bishop trade removed a guard from the second file. What push brings your right-side big piece to life?',
                      7: 'The nearest square is guarded. Look at the spot the knight left behind. How far can you go?',
                    },
                    comment:
                      '龍ができ、先手の玉は隅で安全です。次は１一の香を取り、持ち駒の角を打ち込む場所を探します。△２二角と打たれても▲２三歩と押さえられます。',
                    commentEn:
                      'Sente has a dragon and a safe king in the corner. Next take the lance on 1a and look for a bishop drop. If △2二角打 shuts the dragon in, ▲2三歩打 hits back.',
                  },
                  {
                    kind: 'alt',
                    slip: true,
                    moves: '7c6e',
                    notes: {
                      0: '△６五桂と、桂が一人で跳ねてきました。７七の角を狙っています。',
                    },
                    notesEn: {
                      0: '△6五桂 jumps in alone and attacks the bishop on 7g.',
                    },
                    branches: [
                      {
                        moves: '7g8f 4c5d 6g6f 4b6b 6f6e 5d6e',
                        notes: {
                          0: '▲８六角とよけながら、６四の歩をにらみます。桂は後ろへ戻れません。',
                          1: '△５四銀で桂を支えに来ました。',
                          2: '▲６六歩と突いて桂に当てます。桂は前へしか跳べず、どちらへ跳んでも取れるので、もう助かりません。',
                          3: '△６二飛と回り、取られた後に取り返す用意をしました。',
                          4: '▲６五歩で桂を取りました。歩と桂の交換なら、先手の得です。',
                          5: '△同銀と歩を取り返しましたが、後手は桂を一枚損しています。',
                        },
                        notesEn: {
                          0: '▲8六角 dodges and eyes the pawn on 6d. The knight cannot go back.',
                          1: '△5四銀 comes to support the knight.',
                          2: '▲6六歩 attacks the knight. It can only jump forward, and it has no safe landing square.',
                          3: '△6二飛 swings over, ready to recapture.',
                          4: '▲6五歩 takes the knight. Losing a pawn for it is a good deal.',
                          5: '△同銀 regains the pawn, but Gote has given up a knight for it.',
                        },
                        asks: {
                          0: '大駒が狙われました。逃げるだけでなく、相手の陣地もにらめる場所はどこですか？',
                          2: '跳ねてきた駒は後ろへ戻れません。いちばん安い駒でつかまえるにはどうしますか？',
                        },
                        asksEn: {
                          0: 'A big piece is under attack. Where does it escape and also look into Gote’s camp?',
                          2: 'The piece that jumped in cannot go back. How do you catch it with your cheapest piece?',
                        },
                        comment: '歩と交換で桂を手に入れました。次は▲５八金から▲６七金と上がり、６筋を厚くして銀も追い返します。',
                        commentEn:
                          'Sente has won a knight for a pawn. Next bring the gold up with ▲5八金 and ▲6七金 to strengthen the sixth file and push the silver back.',
                      },
                      {
                        kind: 'deviation',
                        punishNote:
                          '囲いを急いで▲５八金と上がると、△７七桂成で角を取られます。取り返しても桂一枚なので、大きな損です。相手の桂が跳ねたら、まず何が狙われたかを見ます。',
                        punishNoteEn:
                          'If ▲5八金 carries on with the castle, △7七桂成 takes the bishop. Sente gets only a knight for it. When a knight jumps, check first what it attacks.',
                        moves: '4i5h 6e7g+ 8i7g',
                        notes: {
                          1: '△７七桂成で角を取られました。',
                          2: '▲同桂と取り返しても、角と桂の交換です。',
                        },
                        notesEn: {
                          1: '△7七桂成 takes the bishop.',
                          2: '▲同桂 recaptures, but it is a bishop for a knight.',
                        },
                        comment: '角を桂と交換してしまいました。囲いの手は、狙われた駒を助けてからでも間に合います。',
                        commentEn: 'The bishop went for a knight. The castle can wait until the attacked piece is safe.',
                      },
                    ],
                  },
                ],
              },
              {
                kind: 'deviation',
                punishNote:
                  '角が３三に上がった後の▲２四歩は間に合いません。△同歩に▲同飛と取ると、３三の角に△同角と飛車を取られます。歩をぶつける前に、角の利きを斜めにたどって確かめます。',
                punishNoteEn:
                  '▲2四歩 is too late once the bishop stands on 3c. After △同歩 ▲同飛 the bishop takes the rook with △同角. Trace the bishop’s diagonal before making contact.',
                slip: [2],
                moves: '2e2d 2c2d 2h2d 3c2d',
                notes: {
                  1: '△同歩と取られました。２四には３三の角が利いています。',
                  2: '▲同飛と歩を取り返しましたが、ここは角の通り道です。',
                  3: '△同角で飛車を取られました。',
                },
                notesEn: {
                  1: '△同歩 takes, and the bishop on 3c covers 2d.',
                  2: '▲同飛 regains the pawn but steps onto the bishop’s diagonal.',
                  3: '△同角 takes the rook.',
                },
                comment: '飛車を失い、歩一枚では釣り合いません。角が３三にいる間は、先に玉を囲います。',
                commentEn: 'A rook is gone for a single pawn. While the bishop stands on 3c, work on the castle first.',
              },
            ],
          },
          {
            kind: 'alt',
            moves: '3a3b 2e2d 2c2d 2h2d P*2c 2d3d',
            notes: {
              0: '△３二銀。銀が２三を守りましたが、角はまだ２二です。',
              1: '▲２四歩。２三の歩が取ってきても、飛車で取り返せます。２二の角は２四に届きません。',
              2: '△同歩と取ります。取らなければ▲２三歩成が厳しくなります。',
              3: '▲同飛で歩を取り返し、飛車が前へ出ました。横の３四にも歩が浮いています。',
              4: '△２三歩で飛車の成り込みを防ぎました。',
              5: '▲３四飛と横の歩を取りました。３四を守る駒はいません。',
            },
            notesEn: {
              0: '△3二銀 guards 2c, but the bishop is still on 2b.',
              1: '▲2四歩 works because the rook can take back after the pawn on 2c captures. The bishop on 2b cannot reach 2d.',
              2: '△同歩 takes. Otherwise ▲2三歩成 would hurt.',
              3: '▲同飛 regains the pawn. The rook is out, and the pawn on 3d stands loose beside it.',
              4: '△2三歩 stops the rook from promoting.',
              5: '▲3四飛 takes the pawn next to it. Nothing guards 3d.',
            },
            asks: {
              1: 'いつもなら角が守っている場所が、今は空いています。飛車を働かせるチャンスです。どうしますか？',
              5: '前への道は歩でふさがれました。横を見てください。守られていない駒はありませんか？',
            },
            asksEn: {
              1: 'The square the bishop normally guards is open now. This is the rook’s chance. What do you play?',
              5: 'A pawn blocks the way forward. Look sideways. Is anything unprotected?',
            },
            comment: '歩を一枚得しました。飛車は３五か３六へ引き、狙われない場所に落ち着かせます。その後は玉を６八、７八と運びます。',
            commentEn: 'Sente is a pawn ahead. Bring the rook back to 3e or 3f where it is safe, then start moving the king to 6h and 7h.',
          },
        ],
      },
      {
        kind: 'alt',
        moves: '2e2d 2c2d 2h2d 4d4e',
        notes: {
          0: '▲２四歩。角が３三へ上がる前なら、歩を交換しても飛車を取られません。',
          1: '△同歩。後手は歩を一枚持ちました。２筋に残るのは飛車の前の後手の歩だけです。',
          2: '▲同飛で先手も歩を一枚持ちました。飛車は敵陣まであと一歩です。',
          3: '△４五歩で角道が開きました。後手の角は８八まで届きます。',
        },
        notesEn: {
          0: '▲2四歩 starts the trade while the bishop is still on 2b. It cannot take a rook on 2d from there.',
          1: '△同歩 gives Gote a pawn in hand. The last pawn on this file now stands in front of Sente’s rook.',
          2: '▲同飛 gives Sente a pawn in hand too. The rook is one step from Gote’s camp.',
          3: '△4五歩 opens the diagonal. Gote’s bishop can now reach 8h.',
        },
        asks: { 2: '歩を取り返すと、その駒は角に取られますか？　角の向きを確かめてから指してください。' },
        asksEn: { 2: 'Can their bishop take the piece that recaptures here? Trace the diagonal before you move.' },
        branches: [
          {
            kind: 'main',
            moves: '2d2h',
            notes: { 0: '▲２八飛。飛車を戻しても、歩は持ち駒に残ります。' },
            notesEn: { 0: '▲2八飛 brings the rook home. Sente keeps the pawn in hand.' },
            asks: { 0: '両方の角が向かい合いました。飛車をどこに置いて次の手を迎えますか？' },
            asksEn: { 0: 'The bishops now face each other. Where do you want your rook when Gote moves next?' },
            comment: '△８八角成には▲同銀と取れます。飛車の前に自分の歩がないので、必要になればまた前に出られます。',
            commentEn: 'If Gote takes the bishop on 8h, the silver on 7i can take back. With the pawn gone, the rook can come out again.',
          },
          {
            kind: 'alt',
            moves: '2d2c+ 2b8h+ 7i8h 4b2b',
            notes: {
              0: '▲２三飛成。角を狙いながら龍を作ります。',
              1: '△８八角成。狙われた角が先手の角を取って馬になりました。',
              2: '▲同銀。先手も角を持ち、８八には銀が残ります。',
              3: '△２二飛。角がいなくなった２二へ回り、すぐ目の前の龍を狙います。',
            },
            notesEn: {
              0: '▲2三飛成 makes a dragon and attacks the bishop on 2b.',
              1: '△8八角成 gets away from the dragon by taking Sente’s bishop and promoting.',
              2: '▲同銀 takes the horse. Now each side holds a bishop.',
              3: '△2二飛 takes the bishop’s old square and attacks the dragon right in front of it.',
            },
            branches: [
              {
                kind: 'main',
                moves: '2c2b 3a2b R*2h',
                notes: {
                  0: '▲２二龍で先に飛車を取りました。後手の銀が２二を守っています。',
                  1: '△同銀。おたがいに飛車を一枚持ち、先手の手番です。',
                  2: '▲２八飛。２二の銀へまっすぐ利いています。',
                },
                notesEn: {
                  0: '▲2二龍 takes the rook first. The silver on 3a guards 2b.',
                  1: '△同銀 takes the dragon. Both sides have a rook in hand, and Sente moves first.',
                  2: '▲2八飛 puts the rook back on the open file, attacking the silver on 2b.',
                },
                asks: {
                  0: '龍が狙われました。交換する手、守る手、王手をかける手を比べてみましょう。',
                  2: '先に打てるのは先手です。銀までまっすぐ道が通っている筋はどこですか？',
                },
                asksEn: {
                  0: 'Your dragon is under attack. Can you trade, defend it or give check?',
                  2: 'You get the first drop. Which file has a clear line to their silver?',
                },
                comment: '先に飛車を取ったので、交換のあとはこちらから銀を狙えました。後手は△３二金と寄れば銀を守れます。',
                commentEn: 'Taking first gave Sente time to attack the silver after the trade. Gote can guard it by moving the gold to 3b.',
              },
              {
                kind: 'alt',
                moves: 'P*2d',
                notes: { 0: '▲２四歩。打った歩が一つ前の２三を守ります。' },
                notesEn: { 0: '▲2四歩 puts a pawn behind the dragon. It guards 2c, one square ahead.' },
                comment: '△２三飛と龍を取られても▲同歩成と取り返せます。飛車を交換するかどうかは後手が決める番です。',
                commentEn: 'If Gote takes the dragon, the pawn can take the rook and promote. Now Gote decides whether to trade.',
              },
              {
                kind: 'alt',
                moves: '2c5c P*5b P*2c 5b5c 2c2b+ 3a2b R*2h',
                notes: {
                  0: '▲５三龍。歩を取りながら王手をかけ、飛車の前から龍を逃がします。',
                  1: '△５二歩と合駒をしました。その歩が今度は龍に当たっています。',
                  2: '▲２三歩。龍が逃げた場所へ歩を打ち、２二の飛車に当て返します。',
                  3: '△５三歩。後手は龍を取りました。',
                  4: '▲２二歩成。歩で飛車を取り、と金を作ります。',
                  5: '△同銀。これでおたがいに飛車を持ち、先手から打てます。',
                  6: '▲２八飛。２二の銀を狙います。',
                },
                notesEn: {
                  0: '▲5三龍 gets out of the rook’s way, takes a pawn and gives check.',
                  1: '△5二歩 blocks the check. That pawn now attacks the dragon.',
                  2: '▲2三歩 drops a pawn where the dragon used to be. It attacks the rook on 2b.',
                  3: '△5三歩 takes the dragon.',
                  4: '▲2二歩成 takes the rook and makes a tokin.',
                  5: '△同銀 takes the tokin. Both players now hold a rook and Sente gets the first drop.',
                  6: '▲2八飛 attacks the silver on 2b.',
                },
                asks: { 2: '龍を逃がす前に、相手の大駒にも当て返せないでしょうか？' },
                asksEn: { 2: 'Before moving the dragon again, can you threaten a big piece of theirs in return?' },
                comment: '最初に龍で飛車を取った手順と、盤上も持ち駒も同じになりました。王手をかけても、最後に得した駒は増えていません。',
                commentEn: 'Compare this with taking the rook straight away. The board and hands are identical. The check gained no extra material.',
              },
              {
                kind: 'deviation',
                moves: '2c2h 2b2h+ 3i2h',
                punishNote: '▲２八龍と引いても、２筋は後手の飛車の通り道です。△同飛成、▲同銀と交換したあと、先に飛車を打てるのは後手です。',
                punishNoteEn:
                  '▲2八龍 retreats along the very file Gote’s rook controls. After △同飛成 ▲同銀 both players hold a rook, but Gote gets the first drop.',
                notes: { 1: '△同飛成。飛車は龍を追って２八まで届きます。', 2: '▲同銀。銀で取り返せても、次は後手の手番です。' },
                notesEn: { 1: '△同飛成 follows the dragon all the way to 2h and takes it.', 2: '▲同銀 takes back, leaving Gote to move.' },
                comment: '同じ飛車交換でも、どちらの銀が動き、どちらが先に打てるかが変わります。',
                commentEn: 'Either way the rooks come off. The difference is whose silver moved and who can drop first.',
              },
            ],
          },
        ],
      },
    ],
  },
}
