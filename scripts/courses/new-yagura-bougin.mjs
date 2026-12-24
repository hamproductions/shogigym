const climbingSilver = [
  {
    kind: 'main',
    moves: '2e2d 2c2d',
    notes: {
      0: '▲２四歩とぶつけます。銀と飛車の二枚が２四を支えています。',
      1: '△同歩と取りました。',
    },
    notesEn: {
      0: '▲2四歩 makes contact. Silver and rook both support 2d.',
      1: '△同歩 takes.',
    },
    asks: { 0: '銀の準備ができました。相手の守りの銀を、交換の場所へ呼び出してください。' },
    asksEn: { 0: 'Your silver is in place. Force the defending silver to come out and trade.' },
    branches: [
      {
        kind: 'main',
        moves: '1e2d 3c2d 2h2d',
        notes: {
          0: '▲同銀と銀で取ります。取られても、後ろから飛車で取り返せます。',
          1: '△同銀と取り、銀どうしの交換になりました。',
          2: '▲同飛と取り返します。後手の囲いから銀が一枚消えました。',
        },
        notesEn: {
          0: '▲同銀 takes with the silver. If it is captured, the rook takes back.',
          1: '△同銀 takes, and the silvers are traded.',
          2: '▲同飛 takes back. Gote’s castle has lost a silver.',
        },
        asks: { 0: '２四の歩を取れる駒は二つあります。先に出してもよいのはどちらですか。' },
        asksEn: { 0: 'Two of your pieces can take on 2d. Which one should go first?' },
        branches: [
          {
            kind: 'main',
            moves: 'P*2c 2d3d 5b4b 4i3h 1c1d 3d3f 6b5c 3f2f',
            notes: {
              0: '△２三歩と、飛車を追いました。',
              1: '▲３四飛と横へ動いて歩を取ります。３三の銀がいなくなり、守る駒がありません。',
              2: '△４二金と玉の近くを守りました。',
              3: '▲３八金と上がり、２八や２七に銀を打たれる隙を消します。',
              5: '▲３六飛と引きます。前に出すぎた飛車を、追われる前に戻します。',
              7: '▲２六飛と２筋へ戻し、好きなときに攻め直せる形にします。',
            },
            notesEn: {
              0: '△2三歩 chases the rook.',
              1: '▲3四飛 slides over and takes a pawn. With the silver gone from 3c, nothing protects it.',
              2: '△4二金 guards near the king.',
              3: '▲3八金 closes 2h and 2g, where Gote could drop a silver.',
              5: '▲3六飛 comes back before it is chased.',
              7: '▲2六飛 returns to the second file, ready to attack again.',
            },
            asks: { 1: '飛車が歩に当てられました。ただ戻る前に、横を見てください。' },
            asksEn: { 1: 'A pawn attacks your rook. Before going home, look sideways.' },
            comment: '銀と歩を手に持ち、左の守りもそのままです。形勢は先手が少しよい程度です。玉を７九のほうへ動かし、次の攻めを準備します。',
            commentEn:
              'Sente has a silver and pawns in hand, and the left side is intact. It is a small edge. Walk the king toward 7i and prepare the next attack.',
          },
          {
            kind: 'alt',
            moves: '8e8f 7g8f P*2c 2d2h',
            notes: {
              0: '△８六歩と、２筋を放っておいて攻めてきました。',
              1: '▲同銀と取って受けます。８筋は金と銀で守られています。',
              2: '△２三歩と、あとから２筋を受けました。',
              3: '▲２八飛と引きます。歩を一枚多く持ち、相手の攻めも止まりました。',
            },
            notesEn: {
              0: '△8六歩 ignores the second file and attacks.',
              1: '▲同銀 takes. Gold and silver hold the eighth file.',
              2: '△2三歩 now has to defend after all.',
              3: '▲2八飛 goes home. Sente is a pawn ahead, and Gote’s attack has stopped.',
            },
            asks: { 1: '相手も急に攻めてきました。攻めを続ける前に、守りの駒で受けられませんか。' },
            asksEn: { 1: 'Gote suddenly attacks too. Can one of your defenders deal with it before you go on?' },
            comment: '一歩得で、銀も手に持っています。８七に歩を打って守りを直してから、次の攻めに移ります。',
            commentEn: 'Sente is a pawn up with a silver in hand. Repair the defense with a pawn on 8g, then attack again.',
          },
        ],
      },
      {
        kind: 'deviation',
        moves: '2h2d 3c2d',
        notes: {
          0: '▲同飛と、飛車で先に取りました。２四は３三の銀が守っています。',
          1: '△同銀と、飛車を取られました。',
        },
        notesEn: {
          0: '▲同飛 takes with the rook first. The silver on 3c guards 2d.',
          1: '△同銀 takes the rook.',
        },
        punishNote: '銀で取り返しても、飛車と銀の交換は大損です。価値の低い銀から先に出します。',
        punishNoteEn: 'Even if you take back, a rook for a silver is a terrible trade. Send the cheaper piece, the silver, first.',
      },
    ],
  },
]

export default {
  id: 'yagura-vs-yagura--bougin',
  title: '矢倉棒銀：組み終わる前に銀を交換する',
  titleEn: 'Yagura Climbing Silver: Trade Silvers Before Their Castle Is Done',
  myStrategy: 'yagura',
  opponentStrategy: 'yagura',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '新ペタショック定跡（やねうら王、MIT、https://github.com/yaneurao/YaneuraOu）で出だしの候補手を確かめ、その先の銀の進出と交換はこのアプリ用に組み立ててエンジンで検証。相手が正しく受けるとほぼ互角の作戦。説明はすべて書き下ろし。',
  goalFormation: '守りの銀は７七、金は７八と３八、飛車は２六。攻めの銀を交換し、銀と歩を手に持った形。',
  goalLabel: '銀を交換して一歩得する',
  ideas: [
    {
      ja: '遠くから運んだ銀一枚が、玉のそばにいる銀一枚と一緒に盤から消えます。枚数は同じでも、玉の近くが寂しくなるのは相手だけです。',
      en: 'The silver you marched forward and the silver beside their king leave the board together. The count is even, but only their king has lost a neighbor.',
    },
    {
      ja: '取り返すときは、価値の低い駒から順に出します。銀で始め、飛車は最後に使います。',
      en: 'When you trade on one square, send the cheaper piece first. Start with the silver and let the rook take last.',
    },
    {
      ja: '歩で追われそうな駒は、追われる前に使います。前へ出た銀は、止まっていると取られます。',
      en: 'Use a piece before a pawn can chase it. A silver that has gone forward gets lost if it stands still.',
    },
  ],
  goalSfen: 'ln2k2nl/1r3ggb1/p1pps2p1/4pp2p/1p7/2P4R1/PPSPPPP1P/1BG3G2/LN2K2NL w S2Ps 1',
  rootComment:
    '矢倉囲いは、玉の前に金と銀を並べる、上からの攻めに強い囲いです。その形を左に作りながら、右の銀をまっすぐ前へ出します。相手の囲いが終わる前に２筋で銀を交換するのが狙いです。',
  rootCommentEn:
    'Yagura is a castle with golds and silvers lined up in front of the king, strong against attacks from above. Build that shape on the left while the right silver climbs straight up. The aim is to trade silvers on the second file before Gote’s castle is finished.',
  line: {
    moves: '7g7f 8c8d 7i6h 3c3d 6h7g',
    notes: {
      0: '▲７六歩で角の道を開け、銀が進む７七も空けます。',
      2: '▲６八銀と、守りに使う左の銀を動かします。',
      4: '▲７七銀と上がります。角の交換を防ぎ、８筋も守る銀です。',
    },
    notesEn: {
      0: '▲7六歩 opens the bishop’s line and clears 7g for a silver.',
      2: '▲6八銀 starts the left silver, which will defend.',
      4: '▲7七銀 blocks a bishop trade and guards the eighth file.',
    },
    asks: {
      4: '角どうしが向かい合いました。交換を防ぎながら、守りの中心を作ってください。',
    },
    asksEn: {
      4: 'The bishops face each other. Block the trade with the piece that will anchor your defense.',
    },
    branches: [
      {
        kind: 'main',
        moves: '7a6b 2g2f',
        notes: {
          1: '▲２六歩と、攻める筋の歩を進めます。',
        },
        notesEn: {
          1: '▲2六歩 advances on the file Sente will attack.',
        },
        branches: [
          {
            kind: 'main',
            moves: '3a4b 3i3h 4a3b 2f2e 4b3c 3h2g 6a5b 2g2f',
            notes: {
              1: '▲３八銀と、攻めに使う右の銀を動かします。',
              3: '▲２五歩と伸ばします。次に▲２四歩があるので、後手は２筋を守る必要があります。',
              4: '△３三銀と、２四を守りました。この銀が交換の相手になります。',
              5: '▲２七銀と、飛車の前へ出ます。',
              7: '▲２六銀と進みます。飛車・銀・歩が縦に並びました。これが棒銀です。',
            },
            notesEn: {
              1: '▲3八銀 starts the right silver, which will attack.',
              3: '▲2五歩 threatens to push on to 2d, so Gote has to guard the second file.',
              4: '△3三銀 guards 2d. This is the silver Sente wants to trade off.',
              5: '▲2七銀 steps in front of the rook.',
              7: '▲2六銀 climbs again. Rook, silver and pawn stand on one file: this is Climbing Silver.',
            },
            asks: {
              5: '２筋の歩だけでは破れません。歩のあとを追って前へ出る、応援の駒を動かしてください。',
            },
            asksEn: {
              5: 'A pawn alone will not break the second file. Send a helper up behind it.',
            },
            branches: [
              {
                kind: 'main',
                moves: '5c5d 6i7h 4c4d 2f1e',
                notes: {
                  1: '▲７八金と上がり、守りの銀と金を並べます。攻める前に、左側を先に固めます。',
                  2: '△４四歩と矢倉囲いを作りにきました。',
                  3: '▲１五銀と端から進みます。次に▲２四歩とぶつける準備です。',
                },
                notesEn: {
                  1: '▲7八金 stands next to the silver. The left side is made safe before the attack.',
                  2: '△4四歩 works on the Yagura castle.',
                  3: '▲1五銀 goes around by the edge and prepares to push to 2d.',
                },
                asks: { 3: '２四に利く駒を増やしたいのに、正面は自分の歩でふさがっています。回り道を探してください。' },
                asksEn: { 3: 'You want one more piece aiming at 2d, but your own pawn blocks the front. Look for a way around.' },
                branches: [
                  {
                    kind: 'main',
                    moves: '8d8e',
                    notes: { 0: '△８五歩と、後手も飛車の前の歩を伸ばしました。' },
                    notesEn: { 0: '△8五歩 advances the pawn in front of Gote’s own rook.' },
                    branches: climbingSilver,
                  },
                  {
                    kind: 'alt',
                    moves: '1c1d',
                    notes: { 0: '△１四歩と突いて、銀を追ってきました。次に△１五歩で銀を取るつもりです。' },
                    notesEn: { 0: '△1四歩 chases the silver and threatens to take it next.' },
                    branches: [
                      {
                        kind: 'main',
                        moves: '2e2d 3c2d 1e2d 2c2d 2h2d P*2c 2d2h',
                        notes: {
                          0: '▲２四歩と突きます。銀が取られる前に、交換してしまいます。',
                          1: '△同銀と、銀で取ってきました。',
                          2: '▲同銀と取り、銀の交換が決まりました。',
                          4: '▲同飛と取り返します。',
                          5: '△２三歩と飛車を追いました。',
                          6: '▲２八飛と引きます。１四の歩を突いた後手の端には、隙ができました。',
                        },
                        notesEn: {
                          0: '▲2四歩 pushes at once, so the silver is traded before it can be taken.',
                          1: '△同銀 takes with the silver.',
                          2: '▲同銀 takes, and the silver trade is settled.',
                          4: '▲同飛 takes back.',
                          5: '△2三歩 chases the rook.',
                          6: '▲2八飛 goes home. The pushed edge pawn leaves Gote a little weaker there.',
                        },
                        asks: { 0: '銀が歩で取られそうです。２六へ引けば助かりますが、ここまで進めた手が無駄になります。いま一番急ぐことは何ですか。' },
                        asksEn: {
                          0: 'A pawn is about to take your silver. Going back to 2f would save it, but the whole march would be for nothing. What is most urgent?',
                        },
                        comment: '銀の交換ができました。形勢はほぼ互角で、玉を囲いながら銀を打つ場所を探します。',
                        commentEn: 'The silvers are traded and the game is about even. Next, castle the king and look for a place to drop the silver.',
                      },
                      {
                        kind: 'deviation',
                        moves: '8h7i 1d1e',
                        notes: {
                          0: '▲７九角と、囲いを続けました。銀は歩に当たっています。',
                          1: '△１五歩と、銀をただで取られました。',
                        },
                        notesEn: {
                          0: '▲7九角 continues with the castle while a pawn attacks the silver.',
                          1: '△1五歩 takes the silver for nothing.',
                        },
                        punishNote: '歩が１五の銀に当たっています。囲いの続きはあとにして、すぐに▲２四歩で銀を交換します。',
                        punishNoteEn: 'A pawn attacks the silver on 1e. Leave the castle for later, and trade the silver off right away with ▲2四歩.',
                      },
                    ],
                  },
                ],
              },
              {
                kind: 'alt',
                moves: '1c1d 1g1f 8d8e 1f1e 1d1e 2f1e 1a1e 1i1e P*1c 8h7i',
                notes: {
                  0: '△１四歩と、銀が１五へ出るのを先に防ぎました。',
                  1: '▲１六歩と突き返します。端が攻める場所に変わりました。',
                  2: '△８五歩と自分の攻めを進めました。',
                  3: '▲１五歩とぶつけます。銀・香・歩の三枚が端に向いています。',
                  5: '▲同銀と前へ出ます。',
                  6: '△同香と、香で銀を取りました。',
                  7: '▲同香と取り返します。銀と香の交換で駒は少し損ですが、１筋を守る香がいなくなりました。',
                  8: '△１三歩と、香の成り込みを防ぎました。',
                  9: '▲７九角と、角も右側へ向けます。急がず、攻めの駒を増やします。',
                },
                notesEn: {
                  0: '△1四歩 stops the silver from going to 1e.',
                  1: '▲1六歩 answers, and the edge becomes the new target.',
                  2: '△8五歩 continues with Gote’s own plan.',
                  3: '▲1五歩 makes contact. Silver, lance and pawn all aim at the edge.',
                  5: '▲同銀 steps in.',
                  6: '△同香 takes the silver with the lance.',
                  7: '▲同香 takes back. A silver for a lance is a small loss, but the lance that guarded the edge is gone.',
                  8: '△1三歩 keeps the lance out.',
                  9: '▲7九角 turns the bishop toward the right. There is no hurry; add one more attacker.',
                },
                asks: { 1: '端から出る道が閉じられました。閉じた歩そのものを、攻める目標にできませんか。' },
                asksEn: { 1: 'The way around by the edge is closed. Could the pawn that closed it become your target?' },
                comment: '銀と香の交換で駒は少し損ですが、後手の端が弱くなり、形勢はほぼ互角です。持ち駒の香を１筋に重ねて打つ攻めが残っています。',
                commentEn:
                  'Sente gave a silver for a lance, but Gote’s edge is weak, so the game is about even. The lance in hand can be doubled up on the first file.',
              },
            ],
          },
          {
            kind: 'alt',
            moves: '8d8e 6i7h 3a4b 3i3h 4a3b 2f2e 4b3c 3h2g 6a5b 2g2f 5c5d 2f1e 4c4d',
            notes: {
              0: '△８五歩と、早めに８筋の歩を伸ばしてきました。',
              1: '▲７八金と上がり、８筋の守りを増やします。棒銀は、そのあとで進めます。',
              2: '△４二銀と、銀を上げました。',
              3: '▲３八銀と、攻めに使う右の銀を動かします。',
              4: '△３二金と、２三を守りました。',
              5: '▲２五歩と伸ばします。次に▲２四歩があるので、後手は２筋を守る必要があります。',
              6: '△３三銀と、２四を守りました。この銀が交換の相手になります。',
              7: '▲２七銀と、飛車の前へ出ます。',
              8: '△５二金と、中央を固めました。',
              9: '▲２六歩と、攻める筋の歩を進めます。',
              10: '△５四歩と、中央の歩を突きました。',
              11: '▲１五銀と端から進みます。次に▲２四歩とぶつける準備です。',
              12: '△４四歩。これで、いつもの棒銀と同じ局面です。',
            },
            notesEn: {
              0: '△8五歩 goes ahead early on the eighth file.',
              1: '▲7八金 adds a guard on the eighth file. The silver climbs after that.',
              2: '△4二銀 raises a silver.',
              3: '▲3八銀 starts the right silver, which will attack.',
              4: '△3二金 guards 2c.',
              5: '▲2五歩 threatens to push on to 2d, so Gote has to guard the second file.',
              6: '△3三銀 guards 2d. This is the silver Sente wants to trade off.',
              7: '▲2七銀 steps in front of the rook.',
              8: '△5二金 firms up the center.',
              9: '▲2六歩 advances on the file Sente will attack.',
              10: '△5四歩 pushes the center pawn.',
              11: '▲1五銀 goes around by the edge and prepares to push to 2d.',
              12: '△4四歩. This is the usual Climbing Silver position now.',
            },
            asks: {
              1: '８筋の歩が五段目まで来ました。攻める前に、守りを一枚増やしてください。',
              7: '２筋の歩だけでは破れません。歩のあとを追って前へ出る、応援の駒を動かしてください。',
              11: '２四に利く駒を増やしたいのに、正面は自分の歩でふさがっています。回り道を探してください。',
            },
            asksEn: {
              1: 'Their pawn has reached the fifth rank on the eighth file. Before you attack, add one more guard.',
              7: 'A pawn alone will not break the second file. Send a helper up behind it.',
              11: 'You want one more piece aiming at 2d, but your own pawn blocks the front. Look for a way around.',
            },
            branches: climbingSilver,
          },
        ],
      },
      {
        kind: 'alt',
        slip: true,
        moves: '2b7g+ 8h7g 3a2b 6i7h',
        notes: {
          0: '△同角成と、王手で銀を取ってきました。',
          1: '▲同角と取り返します。銀を渡して角を取ったので、大きな得です。',
          2: '△２二銀と、角がいなくなった場所を守りました。',
          3: '▲７八金と上がり、銀がいなくなった左側を固めます。',
        },
        notesEn: {
          0: '△同角成 takes the silver with check.',
          1: '▲同角 takes back. Sente gave a silver and got a bishop, which is a big gain.',
          2: '△2二銀 guards the place the bishop has left.',
          3: '▲7八金 firms up the left side, where the silver is missing.',
        },
        asks: {
          1: '取り返せる駒は二枚あります。桂を動かさずに取ってください。',
          3: '銀がいなくなって、左側が薄くなりました。守りを一枚足してください。',
        },
        asksEn: {
          1: 'Two of your pieces can take back. Do it without moving the knight.',
          3: 'The silver is gone and your left side is thin. Add a guard there.',
        },
        comment: '銀と角の交換で得をしました。相手の角が利いている道の先は、いつも二枚で守っておきます。',
        commentEn: 'Sente won a bishop for a silver. Keep two guards on a square their bishop aims at.',
      },
    ],
  },
}
