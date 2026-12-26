export default {
  id: 'ibisha-vs-nakabisha--gote',
  title: '後手居飛車穴熊：玉を隅へ入れ、打った角で馬を作る',
  titleEn: 'Gote Static Rook Anaguma: Hide the King, Make a Horse',
  myStrategy: 'ibisha',
  opponentStrategy: 'nakabisha',
  mySide: 'gote',
  userSide: 'gote',
  source: '先手中飛車に対する後手居飛車穴熊の標準的な配置から独立して構成。新ペタショック定跡（MIT）の候補手を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation: '玉は１一の隅で、銀と金二枚の囲いが無傷で残っている。中央で銀と角を交換し、３三から打った角で９九の香を取って馬（成った角）を作った。',
  goalLabel: '角を打ち返して馬を作る',
  ideas: [
    {
      ja: '玉を隅へ入れた直後は、逃げ場がなく、守りもまだ薄い時です。攻めの駒を動かす前に、銀で玉の斜め前をふさぎ、金を寄せて、取られても取り返せる形にします。',
      en: 'Right after the king enters the corner it has no escape and little cover. Before touching your attackers, close the diagonal with a silver and bring golds next to it, so every capture can be answered.',
    },
    {
      ja: '中央で駒がぶつかっているのに相手が端の歩を突いたら、付き合わずに中央で先に取ります。端の攻めが届くまでにはまだ手がかかるので、その間の駒得が残ります。',
      en: 'When pieces are in contact in the center and they push an edge pawn, do not answer it. Capture in the center first: the edge attack still needs time, and what you win stays won.',
    },
    {
      ja: '大駒どうしが向かい合ったら、相手も次の手で取るつもりです。自分の飛車に守りがなければ、静かな手を指さず、先に取り合いを始めます。一手遅れると、交換のはずが駒損になります。',
      en: 'When big pieces stare at each other, they plan to take next move. If your rook is unguarded, do not play a quiet move; start the exchange yourself. One move late, an even trade becomes a loss.',
    },
  ],
  goalSfen: 'ln4gnk/1r4gsl/p1pp1p1pp/6p2/1p1P5/P1P2PP1P/1P5P1/2G1R1SK1/+bN3G1NL b BS2Psl 1',
  rootComment:
    '先手は飛車を真ん中へ動かす「中飛車」です。後手は、玉を中央から遠い１一の隅へ運ぶ「穴熊」に囲います。固めたら、残った銀で中央の５五を争います。駒の取り合いになっても、玉が遠いほうは安心して戦えます。交換したばかりの角を、すぐ打ち返す場所にも注目してください。',
  rootCommentEn:
    'Sente moves the rook to the center, which is called Central Rook. Gote builds an Anaguma, a castle with the king deep in the corner on 1a. Then the remaining silver fights for 5e in the center. When pieces come off, the side with the distant king can fight without fear. Also notice where Gote drops the bishop right after trading it.',
  line: {
    moves: '5g5f 8c8d 7g7f 8d8e',
    notes: {
      1: '△８四歩。飛車の前の歩を進めます。先手の角を守りに使わせる第一歩です。',
      3: '△８五歩と伸ばし、先手の角を８六の守りに使わせます。',
    },
    notesEn: {
      1: '△8四歩 pushes the pawn in front of the rook, the first step toward tying down Sente’s bishop.',
      3: '△8五歩 makes Sente use the bishop to cover 8f.',
    },
    branches: [
      {
        kind: 'main',

        moves:
          '8h7g 3c3d 6g6f 7a6b 2h5h 5c5d 7i6h 5a4b 5i4h 4b3b 4h3h 2b3c 3h2h 1a1b 3i3h 3b2b 6h6g 2b1a 6i7h 3a2b 1g1f 4a3a 9g9f 6a5b 4g4f 5b4b 3g3f 4b3b 6f6e',
        notes: {
          1: '△３四歩で角道を開き、７七の角と向かい合います。先手に角道を止めるかどうかを迫る手です。',
          3: '△６二銀。この銀は囲いに使わず、後で中央の戦いに出します。',
          4: '▲５八飛で中飛車になりました。戦いは５筋で起こるので、玉は遠い１一を目指します。',
          5: '△５四歩で中央の５五を争う準備をします。',
          7: '△４二玉から左の隅へ向かいます。',
          9: '△３二玉。中央から離れながら、囲いを作る左の隅へ近づきます。',
          11: '△３三角で２二を空けます。６六の歩への利きも残り、２四も守っています。',
          13: '△１二香で１一を空けます。香は玉の前の壁として残ります。',
          15: '△２二玉と進み、隅まであと一歩です。',
          17: '△１一玉で隅に入りました。まだふたがないので、銀を急いで寄せます。',
          19: '△２二銀で穴熊のふたができました。玉に直接届く道がほとんどなくなります。',
          21: '△３一金で２二の銀を支え、横からの攻めにも備えます。',
          23: '△５二金。もう一枚の金も囲いへ運びます。通りながら中央も守っています。',
          25: '△４二金と、もう一枚の金も囲いへ近づけます。',
          27: '△３二金で金が二枚並びました。取られても取り返せる駒が重なり、囲いが長持ちします。',
          28: '▲６五歩で角道が開き、角どうしが向かい合いました。',
        },
        notesEn: {
          1: '△3四歩 opens the diagonal to face the bishop on 7g, asking Sente whether to close it.',
          3: '△6二銀. This silver will not join the castle. It will fight in the center later.',
          4: '▲5八飛 is Central Rook. The fight will come on the fifth file, so Gote’s king heads for distant 1a.',
          5: '△5四歩 prepares to contest 5e.',
          7: '△4二玉 sets off toward the left corner.',
          9: '△3二玉 gets away from the center and closer to the corner where the castle will stand.',
          11: '△3三角 frees 2b, still eyes the pawn on 6f and also covers 2d.',
          13: '△1二香 vacates 1a and leaves the lance as a wall in front of the king.',
          15: '△2二玉 is one step from the corner.',
          17: '△1一玉 reaches the corner. The lid is still missing, so the silver hurries over.',
          19: '△2二銀 closes the lid, leaving few direct lines to the king.',
          21: '△3一金 supports the silver on 2b and guards against attacks along the back rank.',
          23: '△5二金 starts the second gold toward the castle, guarding the center on the way.',
          25: '△4二金 brings the second gold closer.',
          27: '△3二金 puts two golds together. With recaptures stacked up, the castle can hold out longer.',
          28: '▲6五歩 opens the diagonal, and the bishops face each other.',
        },
        asks: {
          11: '玉は隅へ向かっています。通り道にいる大駒を、先手の歩をにらむ斜めの線に残したまま動かしてください。',
          13: '玉を一番奥まで入れるつもりです。その場所にいる駒を一段だけ進めてください。',
          19: '玉の斜め前が開いたままです。王手の道を減らすため、一番近い銀でふさいでください。',
          21: 'ふたの銀だけでは、取られたときに玉が裸になります。銀を支える金を寄せてください。',
        },
        asksEn: {
          11: 'Your king is heading for the corner. Move the big piece out of its way while keeping it on the diagonal that eyes Sente’s pawn.',
          13: 'You want the king in the deepest square. Advance the piece that occupies it by one rank.',
          19: 'The square diagonally in front of your king is still open. Close it with the nearest silver to cut down the checking lines.',
          21: 'If that silver is captured, nothing remains behind it. Bring a gold closer to support it.',
        },
        branches: [
          {
            kind: 'main',
            slip: [1, 3],
            moves: '6b5c 6g6f 5c4d 5f5e 4d5e',
            notes: {
              0: '△５三銀で中央を目指します。先に角を交換して、持ち角で両取りを狙う方がさらに有力でした。',
              1: '▲６六銀。先手は３三で角を取る機会を見送り、自分の角道を止めました。',
              2: '△４四銀で５五に利かせます。角道は止まりますが、５四の歩と合わせて二枚で中央を押さえました。',
              3: '▲５五歩は仕掛けを急ぎました。後手の銀がこの歩を取ると、６六の銀にも当たります。',
              4: '△同銀と銀で取ります。５四の歩が後ろで支えるので、銀を取られても歩で取り返せます。',
            },
            notesEn: {
              0: '△5三銀 brings the silver toward the center. Trading bishops first offered a stronger idea, a fork with the captured bishop.',
              1: '▲6六銀 blocks Sente’s own bishop instead of taking on 3c.',
              2: '△4四銀 covers 5e. It blocks Gote’s bishop, but silver and pawn now control the center together.',
              3: '▲5五歩 starts the fight too soon. Gote’s silver can take this pawn and attack the silver on 6f.',
              4: '△同銀 captures with the silver. The pawn on 5d supports it and can recapture.',
            },
            asks: {
              0: '相手の歩が動いて、長い斜めの道が通りました。今なら何を交換できますか？　中央に応援を送る手とも比べてみましょう。',
              2: '囲いは完成しました。残した銀を、５五の争いに力を加えられる場所へ出してください。',
              4: 'どちらで取っても支えがあります。取ったあと、６六の銀に当たるのはどちらですか？',
            },
            asksEn: {
              0: 'Their pawn opened a diagonal. What could you trade now? Compare that with bringing help to the center.',
              2: 'The castle is done. Bring your free silver to where it adds strength to the fight over 5e.',
              4: 'Both captures leave the piece protected. Which one also attacks the silver on 6f?',
            },
            branches: [
              {
                kind: 'main',
                moves: '6f5e 5d5e 7g5e',
                notes: {
                  0: '▲同銀と交換に応じ、７七の角の道も通りました。',
                  1: '△同歩で銀を取り返します。この歩には飛車と角の両方が当たっています。',
                  2: '▲同角で中央の歩を取り、角が３三の角に当たりました。次は角の交換も考える局面です。',
                },
                notesEn: {
                  0: '▲同銀 accepts the trade and opens the bishop’s line from 7g.',
                  1: '△同歩 regains the silver, but rook and bishop both attack this pawn.',
                  2: '▲同角 takes the pawn and faces Gote’s bishop on 3c, so a bishop trade is now possible.',
                },
                asks: {
                  1: '銀を取られました。後ろで支えていた駒で取り返してください。',
                },
                asksEn: {
                  1: 'Your silver was taken. Recapture with the piece that was supporting it.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '3c5e 5h5e B*3c 5e5i P*5h 5i5h 3c9i+',
                    notes: {
                      0: '△同角。先手は飛車で取り返すと、５五に飛車が出ます。後手は手に入れた角で次の狙いを作れます。',
                      1: '▲同飛と取り返し、飛車が中央に出てきました。',
                      2: '△３三角。取った角をすぐ打ち、５五の飛車に当てます。飛車の後ろには９九の香もいます。',
                      3: '▲５九飛と一番下まで逃げました。横に利いて、８九の桂も守っています。',
                      4: '△５八歩と打って、飛車を一番下の段からどかせます。',
                      5: '▲同飛と取りました。８九の桂を守る駒がいなくなりました。',
                      6: '△９九角成。香を取って馬（成った角）になり、隣の桂にも当たっています。',
                    },
                    notesEn: {
                      0: '△同角 draws Sente’s rook to 5e if it recaptures. Look along that diagonal for a way to use the bishop you just took.',
                      1: '▲同飛 recaptures, and the rook comes out to the center.',
                      2: '△3三角 drops the captured bishop at once and attacks the rook on 5e. Behind the rook, on the same line, stands the lance on 9i.',
                      3: '▲5九飛 runs to the back rank, from where it also protects the knight on 8i.',
                      4: '△5八歩 is dropped to pull the rook off the back rank.',
                      5: '▲同飛 captures, and now nothing protects the knight on 8i.',
                      6: '△9九角成 takes the lance, becomes a horse, a promoted bishop, and attacks the knight beside it.',
                    },
                    asks: {
                      0: '大きな駒どうしが向かい合いました。待つとどうなるかを考えて、手を選んでください。',
                      2: '先手の飛車が斜めの線に入りました。その後ろの隅にも駒がいます。持っている角を使ってください。',
                      4: '飛車が一番下の段を守っています。安い駒でどかせてください。',
                      6: '飛車が一番下の段から離れました。隅の駒を取ると、その隣にも当たる手を探してください。',
                    },
                    asksEn: {
                      0: 'Two big pieces face each other. Think about what happens if you wait.',
                      2: 'Sente’s rook stands on a long diagonal, with another piece behind it in the corner. Use your bishop in hand.',
                      4: 'The rook guards the back rank. Move it away with something cheap.',
                      6: 'The rook has left the back rank. Which capture in the corner would also attack the piece next to it?',
                    },
                    comment: '馬ができて、香も取りました。穴熊は一枚も崩れていません。次は隣の桂を狙いながら、取った香や銀で飛車を追いかけます。',
                    commentEn:
                      'Gote has a horse and a lance, and the castle is untouched. Next, aim at the knight and chase the rook with the lance and silver in hand.',
                  },
                  {
                    kind: 'deviation',
                    moves: '1c1d 5e3c+ 2a3c 5h5a+',
                    notes: {
                      0: '△１四歩と、静かな手で待ちました。',
                      1: '▲３三角成と、先に取られました。',
                      2: '△同桂と取り返します。',
                      3: '▲５一飛成。５筋が空いていたので、飛車が一気に龍（成った飛車）になりました。',
                    },
                    notesEn: {
                      0: '△1四歩 waits with a quiet move.',
                      1: '▲3三角成 takes first.',
                      2: '△同桂 recaptures.',
                      3: '▲5一飛成. The fifth file was empty, so the rook goes straight in and becomes a dragon, a promoted rook.',
                    },
                    punishNote: '角どうしが向かい合った時に待つと、相手が先に取ります。▲３三角成△同桂のあと、開いた５筋から▲５一飛成と攻め込まれます。',
                    punishNoteEn:
                      'If you wait while the bishops face each other, Sente takes first. After ▲3三角成 △同桂 the fifth file is open and ▲5一飛成 breaks in.',
                    comment: '角の交換は五分でも、先手だけが龍を作りました。先に△５五同角と取れば、相手の飛車を中央へ呼び出して攻められました。',
                    commentEn:
                      'The bishop trade was even, but only Sente has a dragon. Taking first with △5五同角 would have pulled Sente’s rook into the center, where Gote can attack it.',
                  },
                ],
              },
              {
                kind: 'alt',
                slip: true,
                moves: '1f1e',
                notes: {
                  0: '▲１五歩。中央を放っておいて、穴熊の弱い端を攻めてきました。',
                },
                notesEn: {
                  0: '▲1五歩 leaves the center alone and attacks the edge, the weak side of the Anaguma.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '5e6f 7g6f 3c6f',
                    notes: {
                      0: '△６六銀と、中央で先に銀を取ります。端の攻めが届くまでには、まだ手がかかります。',
                      1: '▲同角と取り返しましたが、３三の角の利きに入りました。',
                      2: '△同角で角も取りました。先手の端の歩は、まだ玉に届いていません。',
                    },
                    notesEn: {
                      0: '△6六銀 takes the silver in the center first. The edge attack still needs time.',
                      1: '▲同角 recaptures but steps onto the line of the bishop on 3c.',
                      2: '△同角 takes the bishop as well. Sente’s edge pawns are still far from the king.',
                    },
                    asks: {
                      0: '端を攻められましたが、中央ではまだ駒がぶつかっています。得が大きいほうを先に指してください。',
                      2: '先手の角が前へ出てきました。中央の駒がいなくなって、どの線が通っていますか？',
                    },
                    asksEn: {
                      0: 'They attack the edge, but pieces are still in contact in the center. Play where you gain more.',
                      2: 'Sente’s bishop has come forward. The center has cleared. Which line is open now?',
                    },
                    comment: '銀と角を取り、渡したのは銀一枚です。次は持っている角と銀で飛車を狙い、端の歩が来たら丁寧に受けます。',
                    commentEn:
                      'Gote won a silver and a bishop for one silver. Next, chase the rook with the pieces in hand, and answer the edge pawns calmly when they come.',
                  },
                  {
                    kind: 'deviation',
                    moves: '1c1d 6f5e 5d5e 7g5e',
                    notes: {
                      0: '△１四歩と端に応じました。攻められた所を、つい守りたくなります。',
                      1: '▲５五銀と、先に取られました。',
                      2: '△同歩と取り返します。',
                      3: '▲同角。先手の角が中央に出て、こちらの得はなくなりました。',
                    },
                    notesEn: {
                      0: '△1四歩 answers on the edge. It is tempting to respond where you are attacked.',
                      1: '▲5五銀 takes first.',
                      2: '△同歩 recaptures.',
                      3: '▲同角. Sente’s bishop reaches the center and Gote’s advantage is gone.',
                    },
                    punishNote: '端に付き合うと、先手が先に▲５五同銀と取ります。△６六銀と取れば得だった場面が、ただの銀の交換になります。',
                    punishNoteEn:
                      'Answering on the edge lets Sente capture first with ▲5五同銀. Gote could have won material with △6六銀, and now it is only an even trade of silvers.',
                    comment: '一手付き合っただけで、銀と角を取る機会が消えました。駒がぶつかっている場所を先に見て、それから端を見ます。',
                    commentEn:
                      'One polite answer cost the chance to win a silver and a bishop. Look first where pieces are in contact, and only then at the edge.',
                  },
                ],
              },
            ],
          },
          {
            kind: 'alt',
            moves: '3c7g+ 8i7g B*6i',
            notes: {
              0: '△７七角成で先に角を交換します。取った角は、次の手番ですぐに使えます。',
              1: '▲同桂と馬を取りました。先手の飛車と金は、同じ段に一つ間を空けて並んでいます。',
              2: '△６九角で５八の飛車と７八の金に両取りをかけます。ただし６七の銀はどちらも守っています。',
            },
            notesEn: {
              0: '△7七角成 takes the bishop. Even after Sente takes back, Gote will have a bishop to drop.',
              1: '▲同桂 takes the horse. Sente’s rook and gold are on the same rank with a gap between them.',
              2: '△6九角 attacks the rook on 5h and the gold on 7h. The silver on 6g can take back on either square.',
            },
            asks: { 2: '二枚に同時に当てられる場所はありますか？　どちらも取ったあとまで考えてみましょう。' },
            asksEn: { 2: 'Where can you attack two pieces at once? What would take back in each case?' },
            branches: [
              {
                kind: 'main',
                moves: 'B*9g',
                notes: { 0: '▲９七角と反撃に出ました。９七から斜めにたどると、３一の金が見えます。' },
                notesEn: { 0: '▲9七角 looks for counterplay. Follow its diagonal all the way to Gote’s gold on 3a.' },
                branches: [
                  {
                    kind: 'main',
                    moves: '6i5h+ 6g5h',
                    notes: {
                      0: '△５八角成。角を渡しても、飛車が手に入ります。',
                      1: '▲同銀と馬を取りました。先手の飛車は盤上から消え、後手の持ち駒になりました。',
                    },
                    notesEn: {
                      0: '△5八角成 takes the rook. Gote is willing to give up the bishop for it.',
                      1: '▲同銀 takes the horse. The rook is now in Gote’s hand.',
                    },
                    asks: { 0: 'どちらを取っても銀に取り返されます。角と引き換えに、持ち駒にしたいのはどちらですか？' },
                    asksEn: { 0: 'The silver can take back either way. Which piece would you like in hand for your bishop?' },
                    comment: '両取りでも、駒をただで取れたわけではありません。後手は飛車を、先手は角を持ちました。次は飛車を打ち込める段を探します。',
                    commentEn: 'Both targets had a guard. Gote came away with a rook to drop and Sente with a bishop. Look for an open rank for the rook.',
                  },
                  {
                    kind: 'deviation',
                    moves: '6i7h+ 6g7h',
                    punishNote: '△７八角成と金を取ると、▲同銀で馬を取られます。角と金を交換しても、先手の飛車は５八に残ります。',
                    punishNoteEn: '△7八角成 takes the gold. After ▲同銀 Gote has traded a bishop for a gold, and Sente still has a rook on 5h.',
                    notes: { 1: '▲同銀。金を取った馬を６七から銀で取りました。' },
                    notesEn: { 1: '▲同銀 brings the silver from 6g to take the horse.' },
                    comment: 'どちらも銀で取り返されるなら、ここでは飛車を取る方が得です。',
                    commentEn: 'The same silver could recapture on both squares. Taking the rook was the better trade here.',
                  },
                ],
              },
              {
                kind: 'alt',
                moves: '5h5g 6i3f+ 3h4g 3f3e',
                notes: {
                  0: '▲５七飛と逃げて５八が空きました。７八の金にはまだ６七の銀が利いています。',
                  1: '△３六角成。飛車がどいた５八を通り、歩を取って馬を作ります。',
                  2: '▲４七銀。３六の馬を取りに来ました。',
                  3: '△３五馬。馬は斜めのほか、前後左右にも一つ動けます。',
                },
                notesEn: {
                  0: '▲5七飛 vacates 5h. The silver on 6g still guards the gold on 7h.',
                  1: '△3六角成 goes through 5h, takes a pawn and makes a horse.',
                  2: '▲4七銀 attacks the horse on 3f.',
                  3: '△3五馬 steps one square straight back. Promotion lets the horse do that as well as moving diagonally.',
                },
                asks: {
                  1: '片方が逃げました。残った駒を取る前に、今開いた斜めの道をたどってみましょう。',
                  3: '銀が近づいてきました。馬になったおかげで行ける逃げ場所を探してください。',
                },
                asksEn: {
                  1: 'One target moved. Before taking the other, what else can you reach on the diagonal that opened?',
                  3: 'The silver is coming for you. Can you escape with a move a bishop could never make?',
                },
                comment: '７八の金を取れば、銀に取り返されます。３六の歩を取って成ったので、銀から逃げても馬が盤上に残りました。',
                commentEn: 'Taking the gold would have cost the bishop. Taking the pawn instead left Gote with a horse and room to escape.',
              },
            ],
          },
        ],
      },
      {
        kind: 'alt',
        slip: [0, 4],
        moves: '2h5h 8e8f 8g8f 8b8f 5i4h 8f8g+',
        notes: {
          0: '▲５八飛で中飛車にしましたが、８六で歩を交換すると、８八の角ではそこに出た飛車を取れません。',
          1: '△８六歩とすぐぶつけます。▲７七角と守られる前だけのチャンスです。',
          2: '▲同歩と取りました。',
          3: '△同飛と前へ出ます。次は８七で成る狙いです。',
          4: '▲４八玉と囲いを急ぎました。８七の守りを忘れています。',
          5: '△８七飛成。飛車が龍（成った飛車）になり、先手の陣地に入りました。',
        },
        notesEn: {
          0: '▲5八飛 moves to the center too soon. If the pawns trade on 8f, the bishop on 8h cannot take a rook there.',
          1: '△8六歩 strikes at once, before ▲7七角 can guard the file.',
          2: '▲同歩 captures.',
          3: '△同飛 comes forward and wants to promote on 8g.',
          4: '▲4八玉 hurries to castle and forgets to guard 8g.',
          5: '△8七飛成. The rook becomes a dragon, a promoted rook, inside Sente’s camp.',
        },
        asks: {
          1: '先手は守りを後回しにしました。飛車の前の筋に守りの駒がいるか、見てください。',
          5: '先手は玉を動かしました。飛車の一つ先のマスは、守られていますか？',
        },
        asksEn: {
          1: 'Sente put off a defensive move. Look whether anything guards the file in front of your rook.',
          5: 'Sente moved the king. Is the square just ahead of your rook guarded?',
        },
        comment: '龍ができました。正しい受けは▲７八金です。その時は無理をせず、飛車を引いて囲いに戻ります。',
        commentEn: 'Gote has a dragon. The right defense was ▲7八金. Against that, do not force things: pull the rook back and return to your castle.',
      },
    ],
  },
}
