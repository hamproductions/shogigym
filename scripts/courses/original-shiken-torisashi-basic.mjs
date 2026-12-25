export default {
  id: 'shikenbisha-vs-torisashi--basic',
  title: '四間飛車対鳥刺し：銀で守ってから飛車を寄せる',
  titleEn: 'Fourth File Rook vs Bird Catcher: Guard with the Silver, Then Bring the Rook',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'ibisha',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '鳥刺しの左銀と角７九、対する四間飛車の銀４三・飛車３二という標準的な構想を、新ペタショック定跡（MIT）の候補手と照合。相手の別の応手、失敗例、高美濃への組み替えはエンジンで検証して独立に構成し、説明を新しく執筆。',
  goalFormation:
    '３四の歩を４三の銀が守り、飛車は戦いの起きる３筋へ回った。玉は８二に収まり、７二の銀と６三の金がそのまわりを固めている。急いで歩を取らず、相手に攻めさせてから反撃する形。',
  goalLabel: '銀で前を守り、玉の上を厚くして待つ',
  ideas: [
    {
      ja: '相手が角道を開けずに角を一番下へ引いたら、新しい斜めの線を先までたどります。前へ出る銀とその線が重なるマスが、次に攻められる場所です。',
      en: 'When they keep the bishop’s pawn closed and pull the bishop back to the first rank, trace its new diagonal. Where that line meets the advancing silver is where they will attack.',
    },
    {
      ja: '攻めの駒を数えるときは、名前ではなく道を見ます。角の前に自分の銀がいる間、その角は先まで届きません。届かない駒は、攻めにも守りにも数えません。',
      en: 'When you count attackers, look at the lines, not the names. While their own silver stands in front of the bishop, the bishop does not reach. A piece that does not reach counts for nothing, in attack or defense.',
    },
    {
      ja: '前の歩を守っている銀は、動かすと守りも一緒に消えます。前へ出たくなったら、残された歩と、その後ろの大事な駒がどうなるかを先に見ます。',
      en: 'When a silver guards your front pawn, the guard leaves together with the silver. Before you advance it, look at the pawn it leaves behind and at the important piece behind that pawn.',
    },
    {
      ja: 'ぶつかった歩に銀の守りが付いていれば、急いで取る必要はありません。相手から取ってくればこちらの銀が前へ出るので、その一手で玉の上を厚くします。',
      en: 'When a pawn in contact is already protected by your silver, you need not rush to take. If they capture, your silver comes forward, so use the free move to thicken the area above your king.',
    },
  ],
  goalSfen: 'ln1g3nl/1ks3r2/pp1gpsbpp/2pp1pp2/6PPP/P3PS3/1PPP1P3/2K2S1R1/LNBG1G1NL b - 1',
  rootComment:
    '「鳥刺し」は、先手が角の道を開けずに戦う作戦です。左の銀を中央から前へ出し、角は一番下へ引いて、斜めに３筋を狙います。後手は狙われる３四の歩を先に銀で守り、それから飛車も３筋へ回して迎え撃ちます。角の通る斜めの道を、一手ごとにたどってみてください。',
  rootCommentEn:
    'The Bird Catcher is a plan in which Sente never opens the bishop’s diagonal. The left silver comes forward through the center, and the bishop drops back to the first rank to aim at the third file from there. Gote first guards the pawn on 3d with a silver, then brings the rook to the third file to meet the attack. Trace the bishop’s diagonal after every move.',
  line: {
    moves: '7i6h 3c3d 5g5f 4c4d 6h5g 8b4b 2g2f 5a6b 2f2e 7a7b',
    notes: {
      0: '▲６八銀。角の道を開けずに、左の銀から動かします。鳥刺しの出だしです。',
      1: '△３四歩で角の道を開けます。３三のマスも空き、あとで角を一つ上げて守りに使えます。',
      2: '▲５六歩。銀が中央を通れるように、道を空けました。',
      3: '△４四歩。先手の銀が４五へ出てくるのを、歩で先に防いでおきます。',
      4: '▲５七銀で中央へ出ました。次に４六、３五へ進む手を見ています。',
      5: '△４二飛。飛車を４筋へ動かす四間飛車です。４四の歩を、後ろから飛車が支えます。',
      6: '▲２六歩。飛車の前の歩も進めて、２筋の攻めも見せています。',
      7: '△６二玉。先手が攻めてくる２筋や３筋から、玉を遠ざけ始めます。',
      9: '△７二銀。玉が入る場所の横に、先に銀を置いて壁にします。',
    },
    notesEn: {
      0: '▲6八銀 develops the left silver without opening the bishop’s diagonal. This is how the Bird Catcher starts.',
      1: '△3四歩 opens Gote’s diagonal and empties 3c, so the bishop can step up there to defend later.',
      2: '▲5六歩 clears a path through the center for the silver.',
      3: '△4四歩 stops Sente’s silver from coming to 4e before it even starts.',
      4: '▲5七銀 reaches the center. Next it looks at 4f and 3e.',
      5: '△4二飛 is Fourth File Rook. The rook supports the pawn on 4d from behind.',
      6: '▲2六歩 advances the pawn in front of the rook and hints at the second file as well.',
      7: '△6二玉 starts moving the king away from the second and third files, where Sente will attack.',
      9: '△7二銀 places a silver next to the king’s future home as a wall.',
    },
    branches: [
      {
        kind: 'main',
        moves: '8h7i 2b3c',
        asks: { 1: '２筋の歩が伸びてきました。まだ眠っている強い駒を使って、次に歩がぶつかる場所を守ってください。' },
        asksEn: { 1: 'The second-file pawn has advanced. Use a strong piece that is still asleep to guard the square where the pawns will meet.' },
        notes: {
          0: '▲７九角。角を引いて、斜めの向きを変えました。この道の先には３五と２四があります。今は５七の銀がふさいでいます。',
          1: '△３三角で２四を守ります。先手の銀がどいて角の道が通る前に、受けを間に合わせました。',
        },
        notesEn: {
          0: '▲7九角 pulls the bishop back onto a new diagonal that leads to 3e and 2d. For now Sente’s own silver on 5g blocks it.',
          1: '△3三角 guards 2d in time, before the silver moves out of the bishop’s way.',
        },
        branches: [
          {
            kind: 'main',
            moves: '5i6h 6b7a 6h7h 7a8b 3i4h 3a3b 3g3f 4a5b 1g1f 3b4c 5g4f 4b3b',
            asks: {
              3: 'いちばん大事な駒を、銀に横を守ってもらえる場所まで運んでください。',
              9: '先手は３筋を狙っています。狙われる歩に、今のうちに守りを付けてください。',
              11: '先手の銀が出て、攻める筋がはっきりしました。戦いになる筋へ、強い駒を回してください。',
            },
            asksEn: {
              3: 'Take your most important piece to the square where the silver guards its side.',
              9: 'Sente is aiming at the third file. Give the pawn there a protector before the attack begins.',
              11: 'Sente’s silver has shown where the attack will come. Bring a strong piece to that file.',
            },
            notes: {
              1: '△７一玉。攻めが始まる前に、囲いの中へもう一歩進みます。',
              3: '△８二玉。「美濃囲い」という守りの形で、玉が入る場所です。３筋からは遠く離れました。',
              5: '△３二銀は、４三へ出るための途中の場所です。ここからは、まだ３四の歩を守れていません。',
              7: '△５二金。６一の金が、この金と７二の銀を両方守ります。離れた駒がなくなりました。',
              9: '△４三銀で３四の歩を守りました。先手が３五でぶつけてきても、銀が前で受け止めます。',
              10: '▲４六銀。３五へ出る構えです。銀がどけば、後ろの７九の角も同じ道で３五まで届きます。',
              11: '△３二飛。戦いになる３筋へ飛車を回します。今は３三の角が前にいますが、角が動けば３四まで飛車が利きます。',
            },
            notesEn: {
              1: '△7一玉 steps deeper into the castle before the attack starts.',
              3: '△8二玉. This is where the king lives in a Mino castle, far away from the third file.',
              5: '△3二銀 is a stop on the way to 4c. From here it does not yet guard the pawn on 3d.',
              7: '△5二金. The gold on 6a now protects both this gold and the silver on 7b, so no piece stands alone.',
              9: '△4三銀 guards the pawn on 3d. If Sente makes contact on 3e, the silver holds the front.',
              10: '▲4六銀 wants to go to 3e. Once the silver moves on, the bishop on 7i reaches 3e along the same diagonal.',
              11: '△3二飛 brings the rook to the file where the fight will be. The bishop on 3c still stands in front, but once it moves, the rook reaches 3d.',
            },
            branches: [
              {
                kind: 'main',
                moves: '3f3e',
                notes: { 0: '▲３五歩。いよいよ仕掛けてきました。△同歩なら▲同銀と、銀が前へ出てきます。' },
                notesEn: { 0: '▲3五歩 starts the attack. If △同歩, then ▲同銀 brings the silver forward.' },
                branches: [
                  {
                    kind: 'main',
                    moves: '6c6d',
                    asks: { 0: 'ぶつかった歩には、もう銀の守りが付いています。取りに行かず、次に金が玉の上へ出られる場所を作ってください。' },
                    asksEn: { 0: 'The pawn in contact already has a silver behind it. Do not take: make room for a gold to step up above your king next.' },
                    notes: { 0: '△６四歩。３四は銀が守っているので、慌てて取りません。金が上がる場所を作り、囲いを広げます。' },
                    notesEn: { 0: '△6四歩. The silver guards 3d, so there is no need to take. This makes room for the gold to step up.' },
                    branches: [
                      {
                        kind: 'main',
                        moves: '9g9f 5b6c 1f1e 7c7d',
                        asks: {
                          1: '歩を進めて空いた場所を使い、玉の上を守る駒を増やしてください。',
                          3: '囲いの上が厚くなりました。次に桂が跳ねる場所を作ってください。',
                        },
                        asksEn: {
                          1: 'Use the space behind your pawn and put one more guard above your king.',
                          3: 'The top of your castle is solid. Make room for a knight jump.',
                        },
                        notes: {
                          0: '▲９六歩。先手も急がず、端の歩を突きました。',
                          1: '△６三金。「高美濃」という形です。玉の上が厚くなり、金は６四の歩も守っています。',
                          2: '▲１五歩と、反対の端も伸ばしてきました。',
                          3: '△７四歩。次に△７三桂と跳ねる場所ができました。この歩も６三の金が守っています。',
                        },
                        notesEn: {
                          0: '▲9六歩. Sente does not rush either.',
                          1: '△6三金 makes a High Mino castle. The area above the king gets thicker, and the gold guards the pawn on 6d.',
                          2: '▲1五歩 advances on the other edge.',
                          3: '△7四歩 makes room for △7三桂. The gold on 6c protects this pawn as well.',
                        },
                        comment:
                          '玉の上まで守りが付き、３四の歩も銀が守っています。先手が▲３四歩と取ってきたら△同銀と前へ出て、次は桂を跳ねて反撃の駒を増やします。',
                        commentEn:
                          'The king is covered from above, and the silver still guards 3d. If Sente takes with ▲3四歩, recapture with △同銀. Then jump the knight to add a piece to the counterattack.',
                      },
                      {
                        kind: 'alt',
                        moves: '3e3d 4c3d P*3e 3d4c 3e3d 4c3d',
                        asks: {
                          1: '歩が取られました。最初から用意していた守りの駒で取り返してください。',
                          3: '取り返した駒が歩に狙われました。歩に取られず、同じ場所を守り続けられるのはどこですか？',
                          5: 'もう一度歩が前へ出てきました。その歩に守りがあるか、数えてください。',
                        },
                        asksEn: {
                          1: 'Your pawn was taken. Recapture with the guard you prepared from the start.',
                          3: 'A pawn attacks the piece that recaptured. Where is it safe from the pawn and still guarding the same square?',
                          5: 'The pawn has stepped forward again. Count whether anything supports it.',
                        },
                        notes: {
                          0: '▲３四歩。先手から歩を取ってきました。３三の角にも当たっています。',
                          1: '△同銀。４三の銀で取り返します。角への当たりも消えました。',
                          2: '▲３五歩。取った歩をすぐに打って、銀を追い返そうとします。',
                          3: '△４三銀。一歩下がっても、銀は３四を見張り続けています。',
                          4: '▲３四歩。また角に当ててきましたが、支えのない歩が一枚で出てきただけです。',
                          5: '△同銀。二枚目の歩も取りました。先手の持ち駒にはもう歩がなく、同じ攻めは続きません。',
                        },
                        notesEn: {
                          0: '▲3四歩 takes first and attacks the bishop on 3c.',
                          1: '△同銀 recaptures with the silver from 4c, and the attack on the bishop is gone.',
                          2: '▲3五歩 drops the captured pawn at once to push the silver back.',
                          3: '△4三銀 steps back, but the silver still watches 3d.',
                          4: '▲3四歩 hits the bishop again, but it is a single pawn without support.',
                          5: '△同銀 takes the second pawn too. Sente has no pawn left in hand, so this attack cannot be repeated.',
                        },
                        comment: '歩を得し、銀も前で働いています。前の歩を銀で守っておけば、歩だけの攻めは怖くありません。次は囲いを広げて反撃に備えます。',
                        commentEn:
                          'Gote is a pawn up and the silver is active. With a silver guarding the front, an attack by pawns alone is nothing to fear. Next, expand the castle and get ready to hit back.',
                      },
                    ],
                  },
                  {
                    kind: 'deviation',
                    moves: '4c5d 3e3d 3c5a 4f3e',
                    punishNote: '△５四銀と動かすと、３四の歩を守る駒がいなくなります。▲３四歩が角に当たり、逃げている間に先手の銀まで前へ出てきます。',
                    punishNoteEn:
                      '△5四銀 takes the guard away from the pawn on 3d. ▲3四歩 hits the bishop, and while it runs, Sente’s silver comes forward as well.',
                    notes: {
                      1: '▲３四歩。守りのいない歩を取り、３三の角に当てました。',
                      2: '△５一角。角を助けるには、一手使って下がるしかありません。',
                      3: '▲３五銀。３四の歩を足場にして、銀も前へ出てきました。３筋は先手のものです。',
                    },
                    notesEn: {
                      1: '▲3四歩 takes the unguarded pawn and attacks the bishop on 3c.',
                      2: '△5一角. Saving the bishop costs a whole move.',
                      3: '▲3五銀 comes forward behind the pawn on 3d. The third file now belongs to Sente.',
                    },
                    comment: '４三の銀は、３四の歩と３三の角を一度に支えていました。動かしたい駒が今どこを守っているかを、先に確かめます。',
                    commentEn:
                      'The silver on 4c was holding both the pawn on 3d and the bishop on 3c together. Before moving a piece, check what it is guarding now.',
                  },
                ],
              },
            ],
          },
          {
            kind: 'alt',
            slip: [2],
            moves: '2e2d 2c2d 2h2d 3c2d',
            asks: {
              1: '先手が２筋で歩をぶつけてきました。引いた角は、本当にそこまで届いていますか？道をたどってから、いちばん安い駒で応じてください。',
              3: '飛車が前へ出てきました。その飛車を後ろから守っている駒はありますか？',
            },
            asksEn: {
              1: 'Sente makes contact on the second file. Does the bishop really reach that far? Trace its path, then answer with your cheapest piece.',
              3: 'The rook has come forward. Does anything protect it from behind?',
            },
            notes: {
              0: '▲２四歩。角を引いたのですぐ攻められる、と考えたようです。でも、角の道は５七の銀がふさいだままです。',
              1: '△同歩。落ち着いて取ります。２四には３三の角が利いています。',
              2: '▲同飛。飛車が取り返してきました。',
              3: '△同角。飛車をただで取りました。７九の角は、自分の銀が邪魔で２四まで届きません。',
            },
            notesEn: {
              0: '▲2四歩. Sente thinks the bishop on 7i already helps. But the silver on 5g still blocks its path.',
              1: '△同歩 takes calmly. The bishop on 3c covers 2d.',
              2: '▲同飛 recaptures with the rook.',
              3: '△同角 takes the rook for free. The bishop on 7i cannot reach 2d, because Sente’s own silver is in the way.',
            },
            comment: '飛車を丸ごと得しました。角は次に５七の銀も狙っています。取った飛車は、守りのいない２筋から打ち込みます。',
            commentEn:
              'Gote has won a whole rook, and the bishop now aims at the silver on 5g too. Next, drop the captured rook on the second file, where Sente has no defender left.',
          },
        ],
      },
      {
        kind: 'alt',
        moves: '2e2d 2c2d 2h2d',
        notes: {
          0: '▲２四歩。後手の角が３三へ上がる前に、急いで攻めてきました。',
          1: '△同歩と取ります。取らないと、もっと奥へ歩が進んできます。',
          2: '▲同飛。飛車が前へ出て、次に２三へ成り込む手を狙っています。',
        },
        notesEn: {
          0: '▲2四歩 attacks in a hurry, before Gote’s bishop has stepped up to 3c.',
          1: '△同歩 takes. Otherwise the pawn pushes even deeper.',
          2: '▲同飛. The rook is on the front line and wants to promote on 2c next.',
        },
        asks: {
          1: '歩がぶつかりました。あなたの角のすぐ前まで入り込まれないように応じてください。',
        },
        asksEn: {
          1: 'The pawns have met. Answer so that Sente cannot push in right in front of your bishop.',
        },
        branches: [
          {
            kind: 'main',
            moves: '4a3b 2d2h P*2c',
            asks: {
              0: '先手の飛車が２三に入ろうとしています。飛車は４筋に残したまま、そのマスを盤の上の駒で守ってください。',
              2: '守りの駒ができました。手に入れた駒で、飛車の道をふさいでください。',
            },
            asksEn: {
              0: 'Sente’s rook wants to enter on 2c. Leave your own rook where it is, and guard that square with another piece already on the board.',
              2: 'Your guard is in place. Now close the rook’s path with what you captured.',
            },
            notes: {
              0: '△３二金。まず２三を金で守ります。歩を打つのは、支える駒ができてからです。',
              1: '▲２八飛と、いったん引きました。',
              2: '△２三歩。金に守られた歩で、２筋を閉じます。これで飛車は入ってこられません。',
            },
            notesEn: {
              0: '△3二金 guards 2c with a gold first. The pawn drop comes only after it has support.',
              1: '▲2八飛 goes home for now.',
              2: '△2三歩 closes the second file with a pawn the gold protects. The rook cannot get in.',
            },
            comment:
              '先手は歩を一枚手に入れましたが、玉はまだ最初の場所にいます。後手の玉はもう動き始めています。次は玉を７一、８二と進めて、囲いを完成させます。',
            commentEn:
              'Sente gained a pawn in hand, but the king is still on its first square, while Gote’s king is already on its way. Next, walk the king on to 7a and 8b and finish the castle.',
          },
          {
            kind: 'deviation',
            moves: 'P*2c 2d2c+',
            punishNote: '△２三歩とすぐ打つと、▲同飛成と取られます。この歩を守る駒がないので、龍（成った飛車）を作られてしまいます。',
            punishNoteEn: 'Dropping △2三歩 at once loses it to ▲同飛成. Nothing protects that pawn, and Sente gets a dragon, a promoted rook.',
            notes: { 1: '▲同飛成。守りのない歩では、飛車を止められません。' },
            notesEn: { 1: '▲同飛成. A pawn without support does not stop a rook.' },
            comment: '歩で飛車を止めるときは、その歩を守る駒があるかを先に見ます。△３二金と一手守ってからなら、同じ歩が壁になります。',
            commentEn: 'Before blocking a rook with a pawn, check that something protects the pawn. After △3二金 the very same pawn becomes a wall.',
          },
        ],
      },
    ],
  },
}
