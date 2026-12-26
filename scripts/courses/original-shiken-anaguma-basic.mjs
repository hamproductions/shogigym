export default {
  id: 'shikenbisha-vs-anaguma--basic',
  title: '四間飛車対穴熊：ふたが閉まる前に攻めの形を作る',
  titleEn: 'Fourth File Rook vs Anaguma: Get Ready While They Build',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'ibisha',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '四間飛車から居飛車穴熊へ向き合う標準的な６四歩・７四歩・７三桂の構想を、新ペタショック定跡（MIT）の候補手と照合して独立に構成。説明はこのアプリ用に新しく執筆。',
  goalFormation: '後手は飛車４二、角３三、銀５四、桂７三が前を向き、歩は４五と９五まで伸びた。先手は玉９九・銀８八で穴熊のふたを閉めたところ。',
  goalLabel: 'ふたが閉まるまでに攻め駒を並べ終えた形',
  ideas: [
    {
      ja: '玉が隅へ向かったら、香、玉、銀の順に進むと覚えておきます。いまどこまで済んだかを見れば、ふたが閉まるまでの残り手数が分かります。',
      en: 'When their king heads for the corner, remember the order: lance, king, then silver. See which step they are on, and you know how many moves remain before the lid closes.',
    },
    {
      ja: '相手が囲いに一手使ったら、こちらは攻め駒を一枚前へ出します。堅さでは追いつけないので、使える桂や銀の数で差をつけます。',
      en: 'Each time they spend a move on the castle, bring one attacker forward. You will not match their castle, so build your lead in active knights and silvers.',
    },
    {
      ja: '早く戦いたいときは、玉を一番奥まで入れず、銀と金が隣に来たところで止めます。節約した一手は、相手のふたが閉まる前に使えて初めて生きます。',
      en: 'When you want an early fight, stop your king once a silver and gold are beside it instead of going all the way. The saved move counts only if you use it before their lid closes.',
    },
  ],
  goalSfen: 'l1kg3nl/2s1gr3/1pn1p1bpp/2pps1p2/p4p1P1/2PPP1P2/PPBGSP2P/LS5R1/KN1G3NL b - 1',
  rootComment:
    '先手が玉を９九の隅まで運ぶ囲いが「穴熊」です。完成すると堅い代わりに手数がかかるので、後手四間飛車はその間に銀と桂、６筋と７筋の歩を前へ出します。先手玉の隣に銀の「ふた」が付いたかどうかを、一手ごとに見てください。',
  rootCommentEn:
    'Learn how Gote’s Fourth File Rook prepares while Sente walks the king into the corner for an Anaguma. That castle is very solid once finished but takes many moves, so Gote uses the time to place the silver, knight and the sixth- and seventh-file pawns for attack. Watch whether the silver lid beside Sente’s king is in place yet.',
  line: {
    moves: '2g2f 3c3d 7g7f 4c4d 2f2e',
    notes: {
      1: '△３四歩で角の道を開けます。先手も角道を開ければ、二枚の角が向かい合います。',
      3: '△４四歩で角交換を避けます。この歩を後で突けば、角道を好きな時に開けます。',
    },
    notesEn: {
      1: '△3四歩 opens the bishop’s line. If Sente opens a line too, the bishops will face each other.',
      3: '△4四歩 avoids a bishop trade. Pushing it later will open the line at a time of Gote’s choosing.',
    },
    branches: [
      {
        moves: '2b3c',
        notes: {
          0: '△３三角で２四を守ります。角道が開けば、この角は先手玉のいる隅の方向をにらみます。',
        },
        notesEn: {
          0: '△3三角 guards 2d. Once the line opens, this bishop will point toward Sente’s king in the corner.',
        },
        asks: {
          0: '２筋の歩が伸びてきました。▲２四歩からの交換を受ける手はどれですか？',
        },
        asksEn: {
          0: 'The second-file pawn has advanced. Which move meets a trade starting with ▲2四歩?',
        },
        branches: [
          {
            moves: '3i4h 8b4b 5g5f 3a3b 5i6h 5a6b 6h7h 7a7b 4i5h 6b7a 8h7g',
            notes: {
              1: '△４二飛と、飛車を４筋へ移すのが「四間飛車」です。４四の歩を支え、伸ばした後も後ろから押せます。',
              3: '△３二銀は、銀を前へ出す第一歩です。次に４三へ上がれば、４四の歩を守れます。',
              5: '△６二玉と、飛車のいる４筋から玉を遠ざけます。戦いが起きる場所に玉を置かないためです。',
              7: '△７二銀で玉の横に守りを置きます。',
              9: '△７一玉。８二まで入らず一手を節約し、攻めの準備に回します。',
            },
            notesEn: {
              1: '△4二飛 moves the rook to the fourth file: Fourth File Rook. It supports the pawn on 4d and stays behind it when it advances.',
              3: '△3二銀 is the silver’s first step forward. From 4c it will guard the pawn on 4d.',
              5: '△6二玉 moves the king away from the rook’s file, where the fighting will start.',
              7: '△7二銀 places a defender beside the king.',
              9: '△7一玉 stops short of 8b and saves a move for the attack.',
            },
            branches: [
              {
                moves: '4a5b 6g6f 6c6d 4h5g 3b4c 7h8h 7c7d 9i9h 8a7c 8h9i 4d4e',
                notes: {
                  0: '△５二金で６一の金と連結し、玉の横を固めます。',
                  2: '△６四歩は、６五で歩をぶつける準備です。桂が跳ねれば、その地点の利きが増えます。',
                  4: '△４三銀で４四の歩を守り、歩を伸ばした後は４四へ出られるようにします。',
                  5: '▲８八玉。角が上がって空いた場所を通り、隅へ向かっています。',
                  6: '△７四歩で７三を空け、８一の桂が跳ねる場所を作ります。',
                  7: '▲９八香は、玉が９九へ入る場所を作る穴熊特有の手です。',
                  8: '△７三桂で６五と８五に利かせます。△６五歩と合わせれば、７七の角にも近づけます。',
                  9: '▲９九玉で隅に入りましたが、銀はまだ７九です。▲８八銀とふたをするには、もう一手必要です。',
                  10: '△４五歩で角道を開きます。６六の歩に角が当たり、先手の右の銀が４六へ出る道もふさぎました。',
                },
                notesEn: {
                  0: '△5二金 links with the gold on 6a and firms up the king’s side.',
                  2: '△6四歩 prepares a contact on 6e. A knight jump will later add control of that square.',
                  4: '△4三銀 guards the pawn on 4d and can follow it to 4d after it advances.',
                  5: '▲8八玉 passes through the square the bishop left on its way to the corner.',
                  6: '△7四歩 clears 7c for the knight on 8a.',
                  7: '▲9八香 clears 9i for the king, the typical Anaguma move.',
                  8: '△7三桂 covers 6e and 8e. Together with △6五歩 it can press toward the bishop on 7g.',
                  9: '▲9九玉 reaches the corner, but the silver is still on 7i. Closing the lid with ▲8八銀 needs one more move.',
                  10: '△4五歩 opens the bishop’s line. The bishop now hits the pawn on 6f, and the pawn stops Sente’s right silver from stepping to 4f.',
                },
                asks: {
                  4: '角道を開く準備として、４四の歩の守りを増やします。守りながら前にも出られる手はどれですか？',
                  6: '先手の玉は隅へ向かっています。右の桂を攻めに使えるよう、通り道を作る手はどれですか？',
                  8: '先手は香を上げ、玉が隅に入る場所を作りました。その間に攻め駒を一枚増やす手はどれですか？',
                  10: '先手の玉は隅に入りましたが、隣の銀のふたがまだありません。今のうちに角を働かせる手はどれですか？',
                },
                asksEn: {
                  4: 'Before you open the bishop’s line, the pawn on 4d needs more support. Which move protects it and also steps forward?',
                  6: 'Sente’s king is heading for the corner. Which move makes way for your right knight to join the attack?',
                  8: 'Sente has lifted the lance to let the king into the corner. Which move uses that time to add an attacker?',
                  10: 'The king is in the corner, but the silver lid beside it is still missing. Which move activates your bishop now?',
                },
                branches: [
                  {
                    moves: '7i8h',
                    notes: {
                      0: '▲８八銀でふたが閉まりました。ここからは、一つの駒だけで攻めても崩せません。',
                    },
                    notesEn: {
                      0: '▲8八銀 closes the lid. From here one attacker alone cannot break the castle.',
                    },
                    branches: [
                      {
                        moves: '4c5d 3g3f 9c9d 5h6g 9d9e',
                        notes: {
                          0: '△５四銀と出て、飛車の前を開けます。４五の歩は飛車と銀の両方が守っています。',
                          1: '▲３六歩は、桂や飛車を３筋で使う準備です。',
                          2: '△９四歩から端の歩を伸ばします。隅の玉は９筋のすぐ後ろにいるので、端が攻めの入口になります。',
                          3: '▲６七金で６六の歩を支え、中央を固めました。',
                          4: '△９五歩まで伸ばしました。後で△９六歩とぶつけ、７三の桂も跳ねれば、玉の頭を二枚で攻められます。',
                        },
                        notesEn: {
                          0: '△5四銀 steps out and clears the rook’s file. The rook and the silver both guard the pawn on 4e.',
                          1: '▲3六歩 prepares to use the knight or the rook on the third file.',
                          2: '△9四歩 starts up the edge. The cornered king sits right behind the ninth file, so the edge is a way in.',
                          3: '▲6七金 supports the pawn on 6f and firms up the center.',
                          4: '△9五歩 gains the edge. Later △9六歩 and a jump by the knight on 7c can attack in front of the king together.',
                        },
                        asks: {
                          0: '先手のふたが閉まりました。急がず、飛車の通り道を開けながら攻め駒を一枚前へ出してください。',
                          2: '先手玉は隅にいます。その玉の正面へ、時間をかけて近づく準備を始めてください。',
                        },
                        asksEn: {
                          0: 'The lid is closed. Without rushing, bring one more attacker forward and clear the way for your rook.',
                          2: 'Sente’s king sits in the corner. Start preparing a slow approach right in front of it.',
                        },
                        comment:
                          '角、銀、桂、飛車がすべて前を向き、端の歩も伸びました。穴熊は堅いので、一か所ではなく端と中央を組み合わせて攻めます。次は△８四歩や△６三金で自陣も整えます。',
                        commentEn:
                          'Bishop, silver, knight and rook all face forward, and the edge pawn has advanced. The Anaguma is solid, so combine the edge with the center instead of attacking in one place. △8四歩 and △6三金 are useful next steps at home.',
                      },
                      {
                        kind: 'deviation',
                        punishNote:
                          'ふたが閉まった直後の△６五歩は急ぎすぎです。▲同歩△７七角成▲同桂で角は交換できても、取られた歩を取り返せません。先に△５四銀で攻め駒を増やします。',
                        punishNoteEn:
                          '△6五歩 is too hasty right after the lid closes. ▲同歩 △7七角成 ▲同桂 trades the bishops, but the lost pawn does not come back. Add an attacker with △5四銀 first.',
                        moves: '6d6e 6f6e 3c7g+ 8i7g B*3c 5h6g',
                        notes: {
                          1: '▲同歩で歩を取られ、角と角の間が開きました。',
                          2: '△７七角成と交換して攻めを続けます。',
                          3: '▲同桂で取り返され、この桂は６五の歩も守っています。',
                          4: '△３三角と打ち、７七の桂を遠くから狙います。',
                          5: '▲６七金と桂を守られ、攻めが止まりました。',
                        },
                        notesEn: {
                          1: '▲同歩 wins a pawn and opens the line between the bishops.',
                          2: '△7七角成 trades bishops to keep going.',
                          3: '▲同桂 recaptures, and the knight also protects the pawn on 6e.',
                          4: '△3三角 aims at the knight on 7g from a distance.',
                          5: '▲6七金 protects the knight, and the attack stops.',
                        },
                        comment: '後手は歩を損し、先手玉のふたも閉まったままです。攻め始める前に、続けて使える駒が何枚あるか数えます。',
                        commentEn: 'Gote has lost a pawn and the lid is still shut. Before starting an attack, count how many pieces can follow up.',
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    slip: true,
                    moves: '4g4f 4e4f 5g4f 4c5d P*4g 5d4e 4f4e 4b4e',
                    notes: {
                      0: '▲４六歩と、伸びてきた歩にぶつけてきました。ふたはまだ開いたままです。',
                      1: '△同歩と取ります。４筋の歩がなくなれば、４二の飛車が働きます。',
                      2: '▲同銀で歩を取り返し、銀が前へ出てきました。',
                      3: '△５四銀と横へよけると、４二の飛車が４六の銀に当たります。',
                      4: '▲４七歩と打って銀を守りました。先手は持ち歩を守りに使っています。',
                      5: '△４五銀とぶつけます。後ろに飛車がいるので、取られても取り返せます。',
                      6: '▲同銀と取ってきました。',
                      7: '△同飛で取り返し、飛車が中央の段へ出ました。持ち駒には銀が入りました。',
                    },
                    notesEn: {
                      0: '▲4六歩 meets the advanced pawn. The lid is still open.',
                      1: '△同歩 takes. With the pawns gone from the fourth file, the rook on 4b gets to work.',
                      2: '▲同銀 regains the pawn and brings the silver forward.',
                      3: '△5四銀 steps aside, and the rook on 4b now attacks the silver on 4f.',
                      4: '▲4七歩 protects the silver. Sente had to spend a pawn in hand on defense.',
                      5: '△4五銀 makes contact. The rook stands behind it, so it can be recaptured.',
                      6: '▲同銀 takes.',
                      7: '△同飛 recaptures. The rook reaches the middle of the board, and Gote has a silver in hand.',
                    },
                    asks: {
                      1: 'あなたの飛車がいる筋で、歩がぶつかりました。その筋を開くには、どう応じますか？',
                      3: '４筋の歩がなくなりました。飛車の前を開けて、出てきた駒に当てるにはどうしますか？',
                      5: '飛車が後ろで支えています。その力を借りて、相手の守り駒に交換を迫ってください。',
                    },
                    asksEn: {
                      1: 'The pawns have met on the file where your rook stands. How do you answer so that this file opens?',
                      3: 'The pawns on the fourth file are gone. How do you open the rook’s path so that it hits the piece that came forward?',
                      5: 'Your rook gives support from behind. Use it to force a trade with the defender.',
                    },
                    comment:
                      '銀を交換し、飛車の前が開きました。先手玉にはまだふたがなく、中央を守る銀も消えています。飛車が追われたら△４二飛と引き、持ち駒の銀を打つ場所を探します。',
                    commentEn:
                      'The silvers are traded and the rook’s file is open. Sente’s king has no lid and has lost a central defender. If the rook is chased, go back with △4二飛 and look for a place to drop the silver.',
                  },
                  {
                    kind: 'alt',
                    slip: [4],
                    moves: '2e2d 2c2d 3g3f 4b2b 2h3h 2d2e 2i3g 2e2f',
                    notes: {
                      0: '▲２四歩と突いてきました。歩を捨てて、２筋と３筋から攻めようとしています。',
                      1: '△同歩と取ります。▲同飛なら△同角と飛車を取れるので、先手はすぐに取り返せません。',
                      2: '▲３六歩で、次に桂を３七へ跳ねる準備です。',
                      3: '△２二飛と回ります。相手が突いてきた筋に飛車を合わせれば、守りがそのまま攻めになります。',
                      4: '▲３八飛と、飛車も３筋へ移ってきました。２筋を守る駒がいなくなりました。',
                      5: '△２五歩と伸ばします。後ろに飛車がいるので、歩がどんどん進めます。',
                      6: '▲３七桂で２五の歩に当ててきました。',
                      7: '△２六歩とかわしながら前へ進みます。次は△２七歩成です。',
                    },
                    notesEn: {
                      0: '▲2四歩 gives up a pawn to attack on the second and third files.',
                      1: '△同歩 takes. After ▲同飛 the bishop would win the rook, so Sente cannot recapture at once.',
                      2: '▲3六歩 prepares to bring the knight to 3g.',
                      3: '△2二飛 swings across. With the rook on the file Sente opened, defense becomes attack.',
                      4: '▲3八飛 shifts the rook to the third file and leaves the second file unguarded.',
                      5: '△2五歩 advances. The rook stands behind the pawn, so it can keep running.',
                      6: '▲3七桂 attacks the pawn on 2e.',
                      7: '△2六歩 slips past and moves on. △2七歩成 comes next.',
                    },
                    asks: {
                      1: '先手が歩を捨てて攻めてきました。飛車で取り返されても困らないように、いちばん安い駒で応じてください。',
                      3: '先手は２筋から攻めてきました。角と力を合わせて、その筋で逆に攻める手はどれですか？',
                      5: '先手の飛車がよそへ移りました。空いた筋で何を進めますか？',
                    },
                    asksEn: {
                      1: 'Sente gives up a pawn to attack. Answer with your cheapest piece, so that you need not fear the rook taking back.',
                      3: 'Sente attacked on the second file. Which move works with your bishop and turns the attack around on that same file?',
                      5: 'Sente’s rook has left the file. What can you advance there now?',
                    },
                    comment: '次の△２七歩成で、歩が金と同じ動きの「と金」になります。▲４五桂と跳ねてきたら、慌てず△４四角とかわして歩を成ります。',
                    commentEn:
                      'Next △2七歩成 turns the pawn into a tokin, which moves like a gold. If ▲4五桂 jumps at the bishop, sidestep with △4四角 and then promote.',
                  },
                ],
              },
              {
                kind: 'alt',
                moves: '4d4e 7g3c+',
                notes: {
                  0: '△４五歩と、早めに角道を開ける手もあります。角と角が直接向かい合います。',
                  1: '▲３三角成と、先手から角を交換してきました。',
                },
                notesEn: {
                  0: '△4五歩 can also open the bishop’s line early. The bishops then face each other directly.',
                  1: '▲3三角成 trades the bishops at once.',
                },
                branches: [
                  {
                    moves: '3b3c 4h5g 7c7d',
                    notes: {
                      0: '△同銀と、銀で取り返します。桂が２一に残るので、１一の香と２二の空き場所を守れます。',
                      1: '▲５七銀と、中央に備えてきました。',
                      2: '△７四歩と陣形を整えます。角を打ち込まれる場所を作らずに、ゆっくり戦えます。',
                    },
                    notesEn: {
                      0: '△同銀 recaptures with the silver. The knight stays on 2a, so the corner around 1a and 2b stays covered.',
                      1: '▲5七銀 gets ready in the center.',
                      2: '△7四歩 improves the camp. Gote can play slowly, leaving no hole for a bishop drop.',
                    },
                    asks: {
                      0: '角を取り返せる駒は二つあります。左の隅に空き場所を作らない取り方はどちらですか？',
                    },
                    asksEn: {
                      0: 'Two pieces can take back. Which one leaves no hole in your left corner?',
                    },
                    comment: '角交換型の戦いになりました。おたがいに角を持っているので、駒を動かした後にできる空き場所へ角を打たれないかを毎回確かめます。',
                    commentEn: 'Both sides now hold a bishop. After every move, check whether it leaves an empty spot where a bishop could be dropped.',
                  },
                  {
                    kind: 'deviation',
                    punishNote:
                      '桂で取り返すと、桂のいた２一が空いて左の隅が手薄になります。▲２二角と打たれ、１一の香を取りながら角が強い「馬」に成ります。銀で取れば防げました。',
                    punishNoteEn:
                      'Taking back with the knight empties 2a and leaves the left corner thin. After ▲2二角 the bishop takes the lance on 1a and becomes a horse. Taking back with the silver avoids this.',
                    moves: '2a3c B*2b 4e4f 4g4f 4b4f 2b1a+',
                    notes: {
                      1: '▲２二角と、空いた隅に打たれました。１一の香が狙われています。',
                      2: '△４六歩で攻め合いますが、香は守れません。',
                      3: '▲同歩と落ち着いて取られました。',
                      4: '△同飛で歩を取り返します。',
                      5: '▲１一角成で香を取られ、馬まで作られました。',
                    },
                    notesEn: {
                      1: '▲2二角 drops into the empty corner and attacks the lance on 1a.',
                      2: '△4六歩 counterattacks, but the lance cannot be saved.',
                      3: '▲同歩 takes calmly.',
                      4: '△同飛 regains the pawn.',
                      5: '▲1一角成 wins the lance and makes a horse.',
                    },
                    comment: '先手は香を得して馬もできました。取り返せる駒が二つあるときは、その駒が動いた後に空く場所を比べます。',
                    commentEn: 'Sente has won a lance and made a horse. When two pieces can recapture, compare the holes each one leaves behind.',
                  },
                ],
              },
            ],
          },
          {
            kind: 'alt',
            slip: [0, 2],
            moves: '2e2d 2c2d 2h2d 3c2d',
            notes: {
              0: '▲２四歩とすぐにぶつけてきました。歩を交換して、飛車を前へ出す狙いです。',
              1: '△同歩と取ります。２四には３三の角が利いているので安心です。',
              2: '▲同飛は、角の利きを見落とした手です。',
              3: '△同角で飛車を取りました。この角を取り返せる駒は先手にありません。',
            },
            notesEn: {
              0: '▲2四歩 strikes at once, hoping to trade pawns and bring the rook out.',
              1: '△同歩 takes. The bishop on 3c covers 2d, so this is safe.',
              2: '▲同飛 overlooks the bishop.',
              3: '△同角 wins the rook. Sente has no piece that can take the bishop back.',
            },
            asks: {
              1: '歩がぶつかりました。取れる駒は二枚あります。角の見張りを残すには、どちらで応じますか？',
              3: '先手の飛車が目の前まで出てきました。その場所に、あなたのどの駒が利いていますか？',
            },
            asksEn: {
              1: 'The pawns have met, and two of your pieces can take. Which one leaves your bishop on watch?',
              3: 'Sente’s rook has come right up to you. Which of your pieces covers the square it stands on?',
            },
            comment: '飛車を一枚得しました。▲４四角と歩を取られたら△３三角とぶつけます。角を交換しても、持ち駒の飛車を打つ楽しみが残ります。',
            commentEn: 'Gote is a rook ahead. If ▲4四角 takes a pawn, △3三角 offers a trade, and Gote still has a rook to drop.',
          },
        ],
      },
      {
        kind: 'deviation',
        punishNote:
          '△４二飛を先にすると、２筋の受けが間に合いません。▲２四歩△同歩▲同飛で飛車に出られ、△２三歩と打っても守る駒がいないので▲同飛成と龍を作られます。角を３三へ上がるのが先です。',
        punishNoteEn:
          '△4二飛 comes one move too early. After ▲2四歩 △同歩 ▲同飛 the rook is out, and a pawn dropped on 2c has no protector, so ▲同飛成 makes a dragon. The bishop had to go to 3c first.',
        slip: [4],
        moves: '8b4b 2e2d 2c2d 2h2d P*2c 2d2c+',
        notes: {
          1: '▲２四歩。２四に利くのは後手の歩だけです。歩交換の後に飛車を出す狙いです。',
          2: '△同歩。２三の歩で取って、▲２三歩成を防ぎます。',
          3: '▲同飛で、飛車が何にも邪魔されずに出てきました。',
          4: '△２三歩で飛車を止めようとしますが、２三を守る駒がいません。',
          5: '▲同飛成。打った歩を取られ、強い「龍」を作られました。',
        },
        notesEn: {
          1: '▲2四歩 invites a pawn trade. The pawn on 2c is the only piece Gote has covering 2d, so the trade clears the way for Sente’s rook.',
          2: '△同歩 takes with the pawn from 2c to stop ▲2三歩成.',
          3: '▲同飛 brings the rook out with nothing in its way.',
          4: '△2三歩 tries to stop the rook, but nothing protects 2c.',
          5: '▲同飛成 takes the dropped pawn and makes a dragon.',
        },
        comment: '先手に龍ができ、２筋を破られました。飛車を振る前に、相手の飛車が次に出てくる場所を守ります。',
        commentEn:
          'Sente has a dragon and the second file is broken. Guard the square where the other rook wants to come out first, and swing the rook across afterwards.',
      },
    ],
  },
}
