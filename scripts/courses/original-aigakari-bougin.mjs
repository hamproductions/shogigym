export default {
  id: 'aigakari--bougin',
  title: '相掛かりのUFO銀：銀と飛車で２筋を攻める',
  titleEn: 'Double Wing Attack, UFO Silver: Silver and Rook on the Second File',
  myStrategy: 'aigakari',
  opponentStrategy: 'aigakari',
  mySide: 'sente',
  userSide: 'sente',
  source: '相掛かりの標準的な歩交換とUFO銀の考え方を参考に独立して構成。序盤の候補手は新ペタショック定跡（MIT）で照合し、解説はこのアプリのために書き下ろし。',
  goalFormation: '先手の銀が３八・２七・３六を通って２五に立ち、後ろの飛車と縦に並ぶ。後手が２筋か３四を守らなければ、銀と飛車で２三を破る。',
  goalLabel: '銀が２五、飛車が２八に並ぶ攻めの形',
  ideas: [
    {
      ja: '相手の飛車先の歩が真ん中の段まで伸びたら、次は歩交換で、飛車があなたの角に当たります。先に角の横へ金を上げておけば、歩を打って追い返せます。',
      en: 'When the pawn in front of the opponent’s rook reaches the middle rank, a trade comes next and the rook will hit your bishop. Put a gold beside the bishop first, and a dropped pawn can then drive the rook away.',
    },
    {
      ja: '銀と飛車で狙ったマスを角に守られたら、無理に突っ込まず、自分の角道を開けて交換を迫ります。守りの角が消えれば、同じ攻めがまた通りやすくなります。',
      en: 'When a bishop steps up to guard the square your silver and rook are aiming at, do not force your way in. Open your own bishop’s line and offer a trade, because the attack gains strength again once that guard is gone.',
    },
    {
      ja: '取れそうな駒を見つけたら、取る前に、そこへ利いている相手の駒を探します。隣の金と、横に遠くまで届く飛車は見落としやすい守りです。守りがなければ、遠慮なく取ります。',
      en: 'When a piece looks free, search for its guards before you take it. A gold standing next to it and a rook far away on the same rank are easy to miss. If nothing guards it, take it.',
    },
    {
      ja: '一列を破るときは、銀を先頭に、飛車を後ろに置きます。銀が取られても飛車で取り返せるので、相手の金と交換しながら敵陣に入れます。',
      en: 'To break through on a file, put the silver in front and the rook behind it. If the silver is taken, the rook takes back, so you can trade it for a gold and still get into the enemy camp.',
    },
  ],
  goalSfen: 'ln1gk1snl/1rs3gb1/p1pppp1p1/6p1p/7S1/9/PPPPPPP1P/1BG4R1/LNS1KG1NL w Pp 1',
  rootComment:
    '相掛かりは、おたがいに飛車の前の歩をまっすぐ伸ばす戦いです。先手は右の銀を２五まで飛ばし、後ろの飛車と力を合わせて２筋を破ります。空を飛ぶように速く出ていくので、UFO銀と呼ばれます。',
  rootCommentEn:
    'In the Double Wing Attack both players push the pawn in front of the rook. Sente then sends the right silver all the way to 2e and breaks through on the second file together with the rook behind it. The silver flies out so fast that the plan is called the UFO Silver.',
  line: {
    moves: '2g2f 8c8d 2f2e',
    notes: {
      0: '▲２六歩で、飛車の前の歩を動かします。この歩がいなくなれば、飛車が敵陣まで見通せます。',
      1: '△８四歩で、後手も同じように飛車の前の歩を伸ばしてきました。',
      2: '▲２五歩まで伸ばします。次に２四で歩をぶつければ、飛車が前へ出られます。',
    },
    notesEn: {
      0: '▲2六歩 moves the pawn in front of the rook. Once that pawn is gone, the rook looks straight into Gote’s camp.',
      1: '△8四歩 copies the idea and starts the pawn in front of Gote’s rook.',
      2: '▲2五歩 goes one step further. The next push to 2d offers a pawn trade and lets the rook come forward.',
    },
    branches: [
      {
        kind: 'main',
        moves: '8d8e 6i7h',
        notes: {
          0: '△８五歩で、次は後手も８六で歩をぶつけてきます。８七と角を守る駒がまだいません。',
          1: '▲７八金と角の横へ上がり、８七を守ります。後手の飛車が来ても、歩を打って止められます。',
        },
        notesEn: {
          0: '△8五歩 prepares the same trade on 8f. So far nothing guards 8g, the square in front of Sente’s bishop.',
          1: '▲7八金 steps beside the bishop and guards 8g. If Gote’s rook comes, a dropped pawn can now stop it.',
        },
        asks: {
          1: '後手の歩も真ん中まで来ました。自分の攻めの前に、角の頭（角のすぐ前のマス）を守ってください。',
        },
        asksEn: {
          1: 'Gote’s pawn has reached the middle too. Before you attack, guard the square in front of your bishop.',
        },
        branches: [
          {
            kind: 'main',
            moves: '4a3b 2e2d',
            notes: {
              0: '△３二金で、後手も角の頭の２三を守りました。',
              1: '▲２四歩とぶつけて歩を交換します。飛車の前が開き、好きな場所に打てる歩も手に入ります。',
            },
            notesEn: {
              0: '△3二金 guards 2c, the square in front of Gote’s bishop.',
              1: '▲2四歩 offers a pawn trade. It opens the rook’s file and gives Sente a pawn to drop anywhere useful.',
            },
            asks: {
              1: '角の頭は守れました。今度は攻める番です。あなたの飛車が前へ出られる道を作ってください。',
            },
            asksEn: {
              1: 'Your bishop is covered. Now it is your turn to attack: make a road for your rook to come forward.',
            },
            branches: [
              {
                kind: 'main',
                moves: '2c2d 2h2d',
                notes: {
                  1: '▲同飛で歩を取り返しました。歩は一枚ずつの交換で、飛車が前に出たぶん動きやすくなりました。',
                },
                notesEn: {
                  1: '▲同飛 takes the pawn back. Each side has traded one pawn, and Sente’s rook now has more room.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '1c1d 3i3h',
                    notes: {
                      0: '△１四歩は端の歩です。後手はまだ飛車を追いません。',
                      1: '▲３八銀で、攻めの主役になる右の銀が動き始めます。飛車が追われる前に一手進められました。',
                    },
                    notesEn: {
                      0: '△1四歩 is an edge move. Gote does not chase the rook yet.',
                      1: '▲3八銀 starts the right silver, the star of this attack, before the rook gets chased.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: 'P*2c',
                        notes: {
                          0: '△２三歩と打って飛車を追ってきました。この歩は３二の金が守っています。',
                        },
                        notesEn: {
                          0: '△2三歩 is dropped to chase the rook. The gold on 3b guards this pawn.',
                        },
                        branches: [
                          {
                            kind: 'main',
                            moves: '2d2h 8e8f 8g8f 8b8f',
                            notes: {
                              0: '▲２八飛と下まで引きます。途中の２六や２七は、これから銀が通る道として空けておきます。',
                              1: '△８六歩で、後手も歩の交換に来ました。',
                              2: '▲同歩と取ります。放っておくと歩が８七へ進み、金と角の両方が狙われます。',
                              3: '△同飛で、後手の飛車が８八の角に当たっています。',
                            },
                            notesEn: {
                              0: '▲2八飛 goes all the way home. The squares 2f and 2g stay free, because the silver will travel through there.',
                              1: '△8六歩 is Gote’s turn to offer the pawn trade.',
                              2: '▲同歩 takes it. If Sente ignored the pawn, it would reach 8g and attack the gold and the bishop.',
                              3: '△同飛 brings Gote’s rook forward, and it attacks the bishop on 8h.',
                            },
                            asks: {
                              0: '飛車が歩に追われました。これから銀が前へ出る道を、じゃましない場所まで引いてください。',
                            },
                            asksEn: {
                              0: 'A pawn is chasing your rook. Retreat to a place where it will not stand in your silver’s way.',
                            },
                            branches: [
                              {
                                kind: 'main',
                                moves: 'P*8g 8f8b 3h2g 3c3d 2g3f 7a7b 3f2e',
                                notes: {
                                  0: '▲８七歩と打ち、角を守りながら飛車を追います。この歩は７八の金が支えています。',
                                  1: '△８二飛と元の場所へ帰りました。これで先手は安心して攻めに戻れます。',
                                  2: '▲２七銀と出ます。２筋の歩は交換ずみなので、銀の前に味方の歩がいません。',
                                  3: '△３四歩で角道（角の通り道）を開きました。３四の歩を守る駒は、まだいません。',
                                  4: '▲３六銀で飛車の前からどき、飛車の利きを通します。次は２五へ飛び出せます。',
                                  5: '△７二銀で８筋を固めました。先手の銀には何もしていません。',
                                  6: '▲２五銀で、銀が前、飛車が後ろの形ができました。次は歩を打って２筋を破る手と、３四の歩を取る手があります。',
                                },
                                notesEn: {
                                  0: '▲8七歩 protects the bishop and chases the rook at once. The gold on 7h supports the pawn.',
                                  1: '△8二飛 goes back home, so Sente can return to the attack.',
                                  2: '▲2七銀 moves up. The second-file pawn was traded off, so no pawn blocks the silver.',
                                  3: '△3四歩 opens the bishop’s line. Nothing guards this pawn on 3d yet.',
                                  4: '▲3六銀 steps out of the rook’s way so the rook sees up the file again. The silver can jump to 2e next.',
                                  5: '△7二銀 strengthens the eighth file and does nothing about Sente’s silver.',
                                  6: '▲2五銀 completes the shape: silver in front, rook behind. Sente can next drop a pawn to break the second file, or take the pawn on 3d.',
                                },
                                asks: {
                                  0: '後手の飛車が角を狙っています。交換で手に入れた駒を使い、守りながら飛車を追ってください。',
                                  4: '味方の駒が飛車の前に立ち、縦の道をふさいでいます。攻めを進めながら、飛車の道を開けてください。',
                                  6: '次は２筋に歩を打って攻めたいところです。その歩をすぐ後ろから支えられるように、攻め駒を進めてください。',
                                },
                                asksEn: {
                                  0: 'Gote’s rook is aiming at your bishop. Use the piece you gained in the trade to defend and chase the rook at once.',
                                  4: 'One of your own pieces stands in front of your rook and blocks its path. Go on with the attack in a way that opens the path again.',
                                  6: 'You would like to drop a pawn on the second file next. Bring an attacker to a square from which it can support that pawn.',
                                },
                                comment:
                                  '攻めの形が完成しました。ここからは後手の一手を見て決めます。角や飛車が守りに来たら、その守りを外すか引き返す。守りが増えなければ、すぐ攻めます。',
                                commentEn:
                                  'The attacking shape is ready. What comes next depends on Gote’s move. If the bishop or rook comes to defend, trade it off or step back. If no guard is added, attack at once.',
                                branches: [
                                  {
                                    kind: 'alt',
                                    moves: '2b3c',
                                    notes: {
                                      0: '△３三角で２四を守りました。いま２四に歩を打っても、簡単には破れません。',
                                    },
                                    notesEn: {
                                      0: '△3三角 guards 2d. A pawn dropped there now would not break through.',
                                    },
                                    branches: [
                                      {
                                        kind: 'main',
                                        moves: '7g7f 3c8h+ 7i8h 2a3c 2e3d',
                                        notes: {
                                          0: '▲７六歩で角道を開け、３三の角と向かい合います。角を交換すれば、２四の見張りが消えます。',
                                          1: '△８八角成と、後手から交換してきました。',
                                          2: '▲同銀と取り返して、角は一枚ずつ。働いていなかった左の銀も前に出ました。',
                                          3: '△３三桂と跳ねて、２五の銀に当ててきました。',
                                          4: '▲３四銀で桂から逃げながら歩を取ります。次に２三の歩も狙っています。',
                                        },
                                        notesEn: {
                                          0: '▲7六歩 opens the bishop’s line to face the bishop on 3c. If the bishops are traded, the guard of 2d disappears.',
                                          1: '△8八角成 has Gote make the trade.',
                                          2: '▲同銀 takes back, so each side has one bishop in hand. The idle left silver has also moved up.',
                                          3: '△3三桂 jumps out and attacks the silver on 2e.',
                                          4: '▲3四銀 escapes the knight and takes a pawn at the same time. The pawn on 2c is the next target.',
                                        },
                                        asks: {
                                          0: '後手の角が守りに来ました。力ずくで進まず、眠っている自分の大駒を起こして、その角にぶつけてください。',
                                          4: '銀が桂に狙われました。逃げるだけではもったいない場面です。得をしながらかわしてください。',
                                        },
                                        asksEn: {
                                          0: 'Gote’s bishop has come to defend. Do not force your way in. Wake up your own sleeping big piece and point it at that bishop.',
                                          4: 'A knight attacks your silver. Do more than run away: gain something as you leave.',
                                        },
                                        comment:
                                          '先手は歩を一枚得して、銀が３四まで進みました。後手の飛車が横から銀を狙ってきたら、持っている角を打って銀を支えます。',
                                        commentEn:
                                          'Sente is a pawn ahead and the silver has reached 3d. If Gote’s rook swings to the fourth rank to attack it, drop the bishop to support the silver.',
                                      },
                                      {
                                        kind: 'alt',
                                        moves: '2e3d 3c4d 3d2c+ 3b2c 2h2c+ S*3b 2c2h',
                                        notes: {
                                          0: '▲３四銀はもっと厳しい手です。守りのない歩を取りながら、３三の角にも当たっています。',
                                          1: '△４四角は逃げただけで、２三の守りを増やしていません。',
                                          2: '▲２三銀成と飛び込みます。後ろに飛車がいるので、取られても取り返せます。',
                                          4: '▲同飛成で金を取り返し、飛車が龍になりました。龍は飛車の動きに、斜め一マスを足した駒です。',
                                          5: '△３二銀打で龍を追い、二段目を守りました。',
                                          6: '▲２八龍と引きます。金を取ったので、もう急がなくても得が残ります。',
                                        },
                                        notesEn: {
                                          0: '▲3四銀 is even sharper. It takes an unguarded pawn and attacks the bishop on 3c.',
                                          1: '△4四角 only runs away. It adds no guard to 2c.',
                                          2: '▲2三銀成 jumps in. The rook stands behind it, so Sente can take back if the silver is captured.',
                                          4: '▲同飛成 wins the gold back, and the rook becomes a dragon: a rook that can also step one square diagonally.',
                                          5: '△3二銀打 chases the dragon and guards the second rank.',
                                          6: '▲2八龍 goes home. Sente has won a gold, so there is no need to hurry.',
                                        },
                                        asks: {
                                          2: '角は逃げましたが、守りは増えていません。飛車の後ろだてを使って、一気に踏み込んでください。',
                                          4: '銀を取られました。後ろで待っていた駒の出番です。',
                                        },
                                        asksEn: {
                                          2: 'The bishop ran away but no guard was added. Your rook is behind you, so go in now.',
                                          4: 'Your silver was taken. It is time for the piece that was waiting behind it.',
                                        },
                                        comment: '銀を渡して金と歩を取り、龍までできました。次は玉を囲ってから、手に入れた金を攻めに使います。',
                                        commentEn:
                                          'Sente gave a silver, won a gold and pawns, and made a dragon. Next, bring the king to safety, then use the gold in the attack.',
                                      },
                                    ],
                                  },
                                  {
                                    kind: 'alt',
                                    slip: true,
                                    moves: '9c9d P*2d',
                                    notes: {
                                      0: '△９四歩は、２筋の攻めに気づいていない手です。',
                                      1: '▲２四歩と打ち、２三の歩にぶつけます。２五の銀と２八の飛車が、後ろから支えています。',
                                    },
                                    notesEn: {
                                      0: '△9四歩 on the far edge misses what is happening on the second file.',
                                      1: '▲2四歩 is dropped against the pawn on 2c, with the silver on 2e and the rook on 2h behind it.',
                                    },
                                    asks: {
                                      1: '後手は反対側の端を突きました。守りは増えていません。持っている駒で、攻めのきっかけを作ってください。',
                                    },
                                    asksEn: {
                                      1: 'Gote played on the far edge and added no guard. Use the piece in your hand to start the attack.',
                                    },
                                    branches: [
                                      {
                                        kind: 'main',
                                        slip: true,
                                        moves: '6a6b 2d2c+ 3b2c',
                                        notes: {
                                          0: '△６二金で玉を固めましたが、２筋の歩はそのままです。',
                                          1: '▲２三歩成で歩がと金になりました。と金は金と同じ動きで、３二の金と２二の角に当たります。',
                                          2: '△同金と取りました。守りの金が前へ引っぱり出されています。',
                                        },
                                        notesEn: {
                                          0: '△6二金 strengthens the king but leaves the pawn on 2d alone.',
                                          1: '▲2三歩成 promotes the pawn to a tokin, which moves like a gold. It attacks the gold on 3b and the bishop on 2b.',
                                          2: '△同金 takes it, but the defending gold has been pulled forward.',
                                        },
                                        asks: { 1: '打った歩が取られずに残っています。この小さな駒を、大きな駒に変えてください。' },
                                        asksEn: { 1: 'Your dropped pawn is still there. Turn this small piece into a big one.' },
                                        branches: [
                                          {
                                            kind: 'main',
                                            moves: '2e2d 2c2d 2h2d',
                                            notes: {
                                              0: '▲２四銀と金にぶつけます。銀で２三の金を取る手も狙っています。▲２四歩と打って金を攻めるほうが、さらに得です。',
                                              1: '△同金と銀を取りました。',
                                              2: '▲同飛で金を取り返します。銀より守りに強い金を手に入れ、飛車も敵陣のすぐ前に出ました。',
                                            },
                                            notesEn: {
                                              0: '▲2四銀 bumps into that gold and also threatens to take it on 2c. Attacking the gold with a dropped pawn, ▲2四歩, gains even more.',
                                              1: '△同金 takes the silver.',
                                              2: '▲同飛 takes back the gold. Sente traded a silver for a gold, and the rook now stands right in front of Gote’s camp.',
                                            },
                                            asks: { 0: '守りの金が前へ出てきました。飛車に支えられた駒をぶつけて、交換を迫ってください。' },
                                            asksEn: { 0: 'The defending gold has been pulled forward. Offer a trade with a piece your rook supports.' },
                                            comment: '銀と金の交換で得をして、２筋の守りも消えました。次は飛車を敵陣に成り込みます。',
                                            commentEn:
                                              'Sente won a gold for a silver, and the second file has lost its guards. Next, the rook wants to promote inside Gote’s camp.',
                                            branches: [
                                              {
                                                kind: 'alt',
                                                slip: [0, 4],
                                                moves: '2a1c 7g7f 2b8h+ 7i8h 1d1e',
                                                notes: {
                                                  0: '△１三桂は、飛車の前から桂を逃がして２五に利かせた手です。',
                                                  1: '▲７六歩で角道を開け、２二の角を飛車と角の二枚で狙います。',
                                                  2: '△８八角成と、狙われた角を交換しました。',
                                                  3: '▲同銀と取り返します。角も手に入り、飛車の前には一段目まで何もありません。',
                                                  4: '△１五歩は、飛車の成り込みを見落とした手です。持っている銀を３二に打てば守れました。',
                                                },
                                                notesEn: {
                                                  0: '△1三桂 moves the knight off the rook’s file and covers 2e.',
                                                  1: '▲7六歩 opens the bishop’s line. Now both rook and bishop aim at the bishop on 2b.',
                                                  2: '△8八角成 trades off the bishop that was under attack.',
                                                  3: '▲同銀 takes back. Sente gains a bishop, and nothing stands between the rook and the back rank.',
                                                  4: '△1五歩 overlooks the rook’s promotion. Dropping the silver in hand on 3b would have defended.',
                                                },
                                                asks: {
                                                  1: '飛車が後手の角をにらんでいます。もう一枚、同じ角を狙える駒を働かせてください。',
                                                },
                                                asksEn: {
                                                  1: 'Your rook is staring at Gote’s bishop. Bring in a second piece that aims at the same target.',
                                                },
                                                branches: [
                                                  {
                                                    kind: 'main',
                                                    moves: '2d2a+ 6b6a 2a3a',
                                                    notes: {
                                                      0: '▲２一飛成で龍を作り、３一の銀に当てます。守りの駒に次々と当たるのが龍の強さです。',
                                                      1: '△６一金は玉のそばへ戻った手ですが、銀は守れていません。',
                                                      2: '▲３一龍で銀を取り、王手です。得をしながら玉に迫りました。',
                                                    },
                                                    notesEn: {
                                                      0: '▲2一飛成 makes a dragon and attacks the silver on 3a. A dragon in the camp hits one defender after another.',
                                                      1: '△6一金 returns to the king’s side but does not guard the silver.',
                                                      2: '▲3一龍 takes the silver with check. Sente gains a piece and closes in on the king.',
                                                    },
                                                    asks: {
                                                      0: '３四には取れる歩があります。でも、もっと大きな得があります。飛車が一番強くなる手を選んでください。',
                                                    },
                                                    asksEn: {
                                                      0: 'There is a loose pawn on 3d, but something bigger is available. Pick the move that makes your rook strongest.',
                                                    },
                                                    comment:
                                                      '金、角に続いて銀も手に入り、龍が玉の近くにいます。王手がかかっているので、受け方を見てから持ち駒を打って追います。',
                                                    commentEn:
                                                      'Sente has collected a gold, a bishop and a silver, and the dragon stands near the king. Gote must answer the check. Then keep chasing with the pieces in hand.',
                                                  },
                                                  {
                                                    kind: 'deviation',
                                                    moves: '2d3d S*4b',
                                                    punishNote:
                                                      '歩一枚のために、成り込む機会を逃しました。△４二銀打と守られ、飛車で３一の銀を取る手も止まりました。',
                                                    punishNoteEn:
                                                      'One pawn cost Sente the chance to promote. After △4二銀打 the silver on 3a is guarded, and the rook has to look for another way in.',
                                                    notes: {
                                                      0: '▲３四飛で歩を取れますが、開いていた２筋から飛車が離れてしまいます。',
                                                      1: '△４二銀打で３一の銀が守られ、飛車の入口がふさがりました。',
                                                    },
                                                    notesEn: {
                                                      0: '▲3四飛 takes a pawn but leaves the open second file.',
                                                      1: '△4二銀打 guards the silver on 3a and closes the way in.',
                                                    },
                                                    comment: '小さな得と成り込みが両方あるときは、先に成り込みを調べます。',
                                                    commentEn: 'When a small gain and a promotion are both possible, look at the promotion first.',
                                                  },
                                                ],
                                              },
                                            ],
                                          },
                                          {
                                            kind: 'alt',
                                            moves: 'P*2d 2c2d 2e2d',
                                            notes: {
                                              0: '▲２四歩。前へ出た金の頭に、もう一度歩を打ちます。２五の銀が後ろから支えています。',
                                              1: '△同金と取りましたが、金は銀のすぐ前に出てしまいました。',
                                              2: '▲同銀で金を取ります。使ったのは歩一枚だけで、銀も盤に残りました。',
                                            },
                                            notesEn: {
                                              0: '▲2四歩 drops another pawn right in front of the gold. The silver on 2e supports it from behind.',
                                              1: '△同金 takes, but now the gold stands right in front of the silver.',
                                              2: '▲同銀 takes the gold. It cost only a pawn, and the silver is still on the board.',
                                            },
                                            comment:
                                              '金を得して、２筋の守りがなくなりました。金が△３三金と逃げたときは、▲１四銀と出て飛車の道を開け、次の▲２三歩成を狙います。',
                                            commentEn:
                                              'Sente has won a gold, and the second file has no guards left. If the gold runs to 3c instead, play ▲1四銀 to open the rook’s path and threaten ▲2三歩成.',
                                          },
                                        ],
                                      },
                                      {
                                        kind: 'alt',
                                        slip: [2],
                                        moves: '2c2d 2e2d P*2c 2d2c+ 3b2c 2h2c+',
                                        notes: {
                                          0: '△同歩と素直に取ってきました。',
                                          1: '▲同銀と進みます。２三の歩がいなくなり、銀と飛車が敵陣の入口に並びました。',
                                          2: '△２三歩と打って追い返そうとしますが、銀を止められません。角を４四へ逃がすほうが強い受けです。',
                                          3: '▲２三銀成と歩を取って飛び込みます。３二の金と２二の角が、両方とも当たりです。',
                                          4: '△同金と銀を取りました。',
                                          5: '▲同飛成で金を取り返し、龍ができました。２二の角にも当たっています。',
                                        },
                                        notesEn: {
                                          0: '△同歩 takes the pawn.',
                                          1: '▲同銀 moves up. The pawn on 2c is gone, and silver and rook stand together at the entrance.',
                                          2: '△2三歩 tries to push the silver back but cannot stop it. Moving the bishop to 4d was the tougher defense.',
                                          3: '▲2三銀成 takes the pawn and jumps in, attacking the gold on 3b and the bishop on 2b.',
                                          4: '△同金 takes the silver.',
                                          5: '▲同飛成 takes the gold back and makes a dragon, which also attacks the bishop on 2b.',
                                        },
                                        asks: {
                                          3: '歩で追われました。でも、後ろには飛車がいます。引かずに進めるか、取り返しまで数えて決めてください。',
                                        },
                                        asksEn: {
                                          3: 'A pawn tells you to go back, but your rook is right behind. Count the captures and see whether you can go forward instead.',
                                        },
                                        comment: '銀一枚で金と歩を取り、龍もできました。次は２二の角を狙い続け、龍が追われたら自陣へ引きます。',
                                        commentEn:
                                          'One silver bought a gold, a pawn and a dragon. Next, keep up the pressure on the bishop on 2b, and bring the dragon home if it gets chased.',
                                      },
                                    ],
                                  },
                                  {
                                    kind: 'alt',
                                    slip: [0, 2],
                                    moves: '6c6d 2e3d 7b6c 3d2c+ 3b2c 2h2c+',
                                    notes: {
                                      0: '△６四歩は次の銀の道を作る手ですが、３四の歩が守られていません。',
                                      1: '▲３四銀で歩を取ります。次は２三へ飛び込む手も狙っています。',
                                      2: '△６三銀と自分の計画を続けました。先手の狙いを見ていません。',
                                      3: '▲２三銀成と飛び込みます。３二の金と２二の角に同時に当たります。',
                                      4: '△同金と取りました。',
                                      5: '▲同飛成で金を取り返し、龍を作りました。後手が二手続けて受けなかったので、２筋が破れました。',
                                    },
                                    notesEn: {
                                      0: '△6四歩 makes room for Gote’s silver, but the pawn on 3d has no guard.',
                                      1: '▲3四銀 takes it. The next threat is to jump in on 2c.',
                                      2: '△6三銀 carries on with Gote’s own plan and ignores the threat.',
                                      3: '▲2三銀成 jumps in and attacks the gold on 3b and the bishop on 2b at once.',
                                      4: '△同金 takes the silver.',
                                      5: '▲同飛成 takes the gold back and makes a dragon. Two quiet moves by Gote were enough to lose the file.',
                                    },
                                    asks: {
                                      1: '後手は中央の歩を突きました。銀のすぐそばに、守りのない駒がないか探してください。',
                                      3: '後手は受けませんでした。銀と飛車が力を合わせられる場所へ踏み込んでください。',
                                    },
                                    asksEn: {
                                      1: 'Gote pushed a pawn near the center. Look for an unguarded piece right next to your silver.',
                                      3: 'Gote did not defend. Step into the square where your silver and rook work together.',
                                    },
                                    comment: '銀を渡して金と歩二枚を取り、龍ができました。次は龍の安全を確かめながら、取った金を守りか攻めに使います。',
                                    commentEn:
                                      'Sente gave a silver for a gold and two pawns and has a dragon. Next, keep the dragon safe and decide where the gold is needed.',
                                  },
                                  {
                                    kind: 'alt',
                                    moves: '8b8d',
                                    notes: {
                                      0: '△８四飛はよい受けです。飛車は横にも動けるので、遠くの３四の歩まで守っています。',
                                    },
                                    notesEn: {
                                      0: '△8四飛 is a good defense. A rook also works sideways, so it guards the pawn on 3d from far away.',
                                    },
                                    branches: [
                                      {
                                        kind: 'main',
                                        moves: '2e3f 3d3e 3f3e 9c9d 9g9f',
                                        notes: {
                                          0: '▲３六銀と一歩戻ります。飛車に見張られた場所へは行かず、別の道を探せる位置です。',
                                          1: '△３五歩と銀を追ってきましたが、この歩を守る駒がいません。',
                                          2: '▲同銀で歩をただで取りました。引いた銀が、追ってきた歩をつかまえた形です。',
                                          3: '△９四歩と端を突きました。',
                                          4: '▲９六歩と受け、９五まで歩を伸ばされるのを防ぎます。歩を一枚得しているので急ぎません。',
                                        },
                                        notesEn: {
                                          0: '▲3六銀 takes one step back. It avoids the squares the rook watches and can look for another route.',
                                          1: '△3五歩 chases the silver, but nothing guards this pawn.',
                                          2: '▲同銀 takes a free pawn. The silver that stepped back has caught its chaser.',
                                          3: '△9四歩 pushes the edge pawn.',
                                          4: '▲9六歩 answers so that Gote cannot push on to 9e. Sente is a pawn ahead and does not need to hurry.',
                                        },
                                        asks: {
                                          0: '後手の飛車が、横からあなたの攻めを見張っています。無理をせず、銀を次の道が選べる場所へ動かしてください。',
                                          2: '銀が歩に追われました。逃げる前に、その歩に守りがあるか確かめてください。',
                                        },
                                        asksEn: {
                                          0: 'Gote’s rook is guarding sideways against your attack. Do not force it. Put your silver where it can choose another route.',
                                          2: 'A pawn chases your silver. Before you run, check whether anything guards that pawn.',
                                        },
                                        comment: '攻めは止められましたが、歩を一枚得しました。次は角道を開け、玉を囲ってから、銀の新しい攻め道を探します。',
                                        commentEn:
                                          'The first attack was stopped, yet Sente is a pawn ahead. Next, open the bishop’s line, castle, and look for a new route for the silver.',
                                      },
                                      {
                                        kind: 'deviation',
                                        moves: '2e3d 8d3d',
                                        punishNote: '３四の歩は、遠くの飛車が横から守っていました。△同飛で、歩一枚と引きかえに銀を失います。',
                                        punishNoteEn:
                                          'The pawn on 3d was guarded from far away by the rook on the same rank. △同飛 takes the silver, and Sente got only a pawn for it.',
                                        notes: {
                                          0: '▲３四銀は、さっきまでなら歩を取れた手です。今は飛車の横の利きが届いています。',
                                          1: '△同飛と、８四の飛車が横にまっすぐ動いて銀を取りました。',
                                        },
                                        notesEn: {
                                          0: '▲3四銀 would have won a pawn a move ago. Now the rook’s sideways reach covers that square.',
                                          1: '△同飛 slides along the rank from 8d and takes the silver.',
                                        },
                                        comment: '飛車が四段目に出てきたら、その段にある駒は全部守られているかもしれないと考えて、数え直します。',
                                        commentEn: 'When a rook comes out to the fourth rank, every piece on that rank may be guarded. Count the guards again.',
                                      },
                                    ],
                                  },
                                ],
                              },
                              {
                                kind: 'deviation',
                                moves: '3h2g P*8g 2g3f 8g8h+ 7i8h',
                                punishNote: '角が狙われているのに攻めを急いだ失敗です。△８七歩と打たれると、角は逃げる場所がなく、歩と交換になります。',
                                punishNoteEn:
                                  'Sente hurried the attack while the bishop was under fire. After △8七歩 the bishop has nowhere to run and is lost for a pawn.',
                                notes: {
                                  0: '▲２七銀は攻めの手ですが、８筋の穴がそのままです。',
                                  1: '△８七歩と打たれました。後ろに飛車がいるので、金で取ると飛車に取り返されます。',
                                  2: '▲３六銀と攻めを続けても、先に大きな駒を取られてしまいます。',
                                  3: '△８八歩成で角を取られました。',
                                  4: '▲同銀と取り返しましたが、手に入ったのは歩一枚だけです。',
                                },
                                notesEn: {
                                  0: '▲2七銀 attacks but leaves the hole on the eighth file.',
                                  1: '△8七歩 is dropped with the rook behind it. If the gold takes the pawn, the rook takes the gold.',
                                  2: '▲3六銀 carries on, but Gote captures something big first.',
                                  3: '△8八歩成 takes the bishop.',
                                  4: '▲同銀 takes back, but Sente gets only a pawn for the bishop.',
                                },
                                comment: '相手の駒が自分の大駒に当たったら、攻めの前にまず受けます。ここでは歩を一枚打てば足りました。',
                                commentEn:
                                  'When a big piece is under attack, deal with that before attacking. Here a single dropped pawn would have been enough.',
                              },
                            ],
                          },
                          {
                            kind: 'deviation',
                            moves: '2d2c+ 3b2c',
                            punishNote: 'この歩には３二の金という守りがいます。△同金で、歩一枚のために飛車を失います。',
                            punishNoteEn: 'The gold on 3b guards this pawn. △同金 takes the rook, and Sente got a single pawn for it.',
                            notes: {
                              0: '▲２三飛成は龍を作れて気持ちよく見えますが、すぐ隣に金がいます。',
                              1: '△同金と取られました。飛車を失うと攻めも続きません。',
                            },
                            notesEn: {
                              0: '▲2三飛成 makes a dragon and looks tempting, but a gold stands right next to it.',
                              1: '△同金 takes the rook, and the attack is over with it.',
                            },
                            comment: '打たれた歩を取る前に、隣の駒を見ます。金がいれば引き、いなければ取ります。',
                            commentEn: 'Before taking a dropped pawn, look at the squares next to it. If a gold is there, retreat. If nothing guards it, take.',
                          },
                        ],
                      },
                      {
                        kind: 'alt',
                        slip: true,
                        moves: '2b1c 2d2a+ 8e8f 8g8f',
                        notes: {
                          0: '△１三角と、角が飛車に当たってきました。',
                          1: '▲２一飛成と、桂を取って龍を作ります。角が動いて、２筋の奥まで飛車の道が通っていました。',
                          2: '△８六歩と、８筋の歩をぶつけてきました。',
                          3: '▲同歩と取ります。８筋を受けておけば、龍の働きが残ります。',
                        },
                        notesEn: {
                          0: '△1三角 attacks the rook with the bishop.',
                          1: '▲2一飛成 takes the knight and makes a dragon. The bishop moved, so the rook’s file was open to the back row.',
                          2: '△8六歩 pushes into the eighth file.',
                          3: '▲同歩 takes. With the eighth file under control, the dragon keeps its power.',
                        },
                        asks: {
                          1: '角が飛車を狙っています。逃げる前に、角がさっきまでいたマスを見てください。',
                        },
                        asksEn: {
                          1: 'Their bishop attacks your rook. Before you run, look at the square the bishop has just left.',
                        },
                        comment: '桂を得して、龍もできました。大きな駒を狙われたら、逃げる前に攻める道を探します。',
                        commentEn: 'Sente won a knight and has a dragon. When a big piece is attacked, look for a way forward before you run.',
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    slip: true,
                    moves: '8b8d 2d8d 7a7b 8d8b+',
                    notes: {
                      0: '△８四飛と、飛車を浮いてきました。',
                      1: '▲同飛と、飛車をただで取ります。２四と８四は横一直線で、間に駒も守りもありませんでした。',
                      2: '△７二銀と、銀を上げました。',
                      3: '▲８二飛成と、龍を作ります。',
                    },
                    notesEn: {
                      0: '△8四飛 lifts the rook.',
                      1: '▲同飛 takes the rook for free. The rooks on 2d and 8d stood on one open row, with nothing between them and no guard.',
                      2: '△7二銀 raises a silver.',
                      3: '▲8二飛成 makes a dragon.',
                    },
                    asks: {
                      1: '取れる駒はありますか。',
                      3: 'もう一枚の飛車もなくなり、敵陣までの道が開いています。',
                    },
                    asksEn: {
                      1: 'Is there a piece you can take?',
                      3: 'Their rook is gone, and the road into their camp is open.',
                    },
                    comment: '飛車をまるごと得して、龍もできました。持ち駒の飛車も、敵陣へ打ち込めます。',
                    commentEn: 'Sente is a whole rook ahead and has a dragon. The rook in hand can be dropped into Gote’s camp as well.',
                  },
                  {
                    kind: 'alt',
                    slip: true,
                    moves: '5a4b P*2c 7a6b 2c2b+ 3b2b 2d2f',
                    notes: {
                      0: '△４二玉と、２筋を受けずに玉を動かしました。',
                      1: '▲２三歩と打って、角をつかまえます。２二の角には、逃げるマスがありません。',
                      2: '△６二銀と、銀を上げました。',
                      3: '▲２二歩成と、角を取ります。',
                      4: '△同金と取りました。',
                      5: '▲２六飛と引き、取られにくい場所から２筋をにらみます。',
                    },
                    notesEn: {
                      0: '△4二玉 moves the king and leaves the second file open.',
                      1: '▲2三歩 is dropped to catch the bishop. The bishop on 2b has nowhere to go.',
                      2: '△6二銀 raises a silver.',
                      3: '▲2二歩成 takes the bishop.',
                      4: '△同金 takes back.',
                      5: '▲2六飛 steps back to a safe square and still looks down the second file.',
                    },
                    asks: {
                      1: '相手は２筋に歩を打ってきません。逃げ場のない駒を見つけて、持ち駒で攻めてください。',
                    },
                    asksEn: {
                      1: 'They did not close the second file. Find a piece that cannot run, and attack it with the piece in your hand.',
                    },
                    comment: '歩一枚で角を取りました。飛車の前が開いたら、角の頭へ歩を打てないかを見ます。',
                    commentEn: 'Sente won a bishop for one pawn. When the rook’s file is open, look for a pawn drop in front of their bishop.',
                  },
                ],
              },
              {
                kind: 'alt',
                slip: true,
                moves: '3c3d 2d2c+ 2b4d 2c3b 3a3b 7g7f',
                notes: {
                  0: '△３四歩と、２四の歩を取らずに角の道を開けてきました。',
                  1: '▲２三歩成と、と金を作ります。角と金の両方に当たっています。',
                  2: '△４四角と、角が逃げました。',
                  3: '▲３二と、と残った金を取ります。',
                  4: '△同銀と、と金を取りました。',
                  5: '▲７六歩と角の道を開けます。２筋では、飛車の前がきれいに開きました。',
                },
                notesEn: {
                  0: '△3四歩 opens the bishop’s line and leaves the pawn on 2d alone.',
                  1: '▲2三歩成 makes a tokin. It attacks the bishop and the gold at once.',
                  2: '△4四角 moves the bishop out of danger.',
                  3: '▲3二と takes the gold that stayed behind.',
                  4: '△同銀 takes the tokin.',
                  5: '▲7六歩 opens the bishop’s line. On the second file, the road in front of the rook is clear.',
                },
                asks: {
                  1: '相手が受けを忘れました。どこを攻めますか。',
                  3: 'と金は二枚を狙っていました。一枚は逃げました。残ったのはどれですか。',
                },
                asksEn: {
                  1: 'They forgot to defend. Where do you attack?',
                  3: 'Your tokin attacked two pieces. One of them ran away. Which one is left?',
                },
                comment: '歩一枚で金を取りました。角を交換しに来ても、▲同銀と取り返せます。次は、開いた２筋から飛車で攻めます。',
                commentEn: 'Sente won a gold for one pawn. If Gote trades bishops, the silver takes back. Next the rook attacks on the open second file.',
              },
            ],
          },
          {
            kind: 'alt',
            moves: '8e8f 8g8f 8b8f 2e2d 2c2d P*2c P*8g 2c2b+ 3a2b B*7e',
            notes: {
              0: '△８六歩と、後手が先に仕掛けました。自分の２三を守る前なので、少し早すぎます。',
              1: '▲同歩と取ります。放っておくと８七に踏み込まれます。',
              2: '△同飛で、８八の角に当ててきました。',
              3: '▲２四歩とやり返します。後手は角の頭を守る金がまだ動いていないので、こちらの攻めが先に届きます。',
              4: '△同歩と取りました。これで２三が空きました。',
              5: '▲２三歩と打ちます。角の目の前なので、角は逃げ場がありません。',
              6: '△８七歩と、後手も先手の角を狙ってきました。',
              7: '▲２二歩成で、先に角を取ります。',
              8: '△同銀と、と金を取られました。',
              9: '▲７五角と打ちます。８六の飛車に当たり、反対側では５三への成り込みも見ています。',
            },
            notesEn: {
              0: '△8六歩 has Gote attack first. The square 2c is still unguarded, so this is a little too early.',
              1: '▲同歩 takes it. Otherwise Gote would break in on 8g.',
              2: '△同飛 attacks the bishop on 8h.',
              3: '▲2四歩 strikes back. Gote’s gold has not come to guard 2c, so Sente’s attack arrives first.',
              4: '△同歩 takes, and that leaves 2c empty.',
              5: '▲2三歩 is dropped right in front of the bishop, which has nowhere to run.',
              6: '△8七歩 aims at Sente’s bishop in the same way.',
              7: '▲2二歩成 takes the bishop first.',
              8: '△同銀 captures the tokin.',
              9: '▲7五角 attacks the rook on 8f and, in the other direction, looks at a promotion on 5c.',
            },
            asks: {
              1: '歩がぶつかりました。攻め返す前に、角のすぐ前へ踏み込まれないように応じてください。',
              3: '後手の飛車が角に当たっています。でも、後手の角の頭には守りがいません。攻め合いで勝てる場所を探してください。',
              5: '後手の角の前が空きました。大きな駒を逃がさない、小さな一手を見つけてください。',
              9: '角を手に入れました。飛車に当てながら、敵陣への成り込みも狙える場所へ打ってください。',
            },
            asksEn: {
              1: 'The pawns have met. Before you strike back, keep Gote from breaking in right in front of your bishop.',
              3: 'Gote’s rook attacks your bishop, but nothing guards the square in front of Gote’s bishop. Find the side where you win the race.',
              5: 'The square in front of Gote’s bishop is empty. Find the small move that traps the big piece.',
              9: 'You have a bishop in hand. Drop it where it attacks the rook and also threatens to promote.',
            },
            comment:
              '飛車が逃げれば、▲５三角成で馬ができます。馬は角の動きに、縦横一マスを足した駒です。８八の角はこのあと取られますが、銀で取り返せるので角どうしの交換です。',
            commentEn:
              'If the rook runs, ▲5三角成 makes a horse: a bishop that can also step one square straight. Gote can take the bishop on 8h, but Sente’s silver takes back, so the bishops are traded evenly.',
          },
          {
            kind: 'alt',
            slip: true,
            moves: '7a6b 2e2d 2c2d 2h2d 1c1d 2d2c+',
            notes: {
              0: '△６二銀と、銀を上げました。',
              1: '▲２四歩とぶつけます。３二に金がいないので、角の頭の２三が弱いままです。',
              2: '△同歩と取りました。',
              3: '▲同飛と取り返します。次に２三へ成る狙いです。',
              4: '△１四歩と、端の歩を突きました。',
              5: '▲２三飛成と、龍を作ります。２三を守る駒がいませんでした。',
            },
            notesEn: {
              0: '△6二銀 raises a silver.',
              1: '▲2四歩 makes contact. There is no gold on 3b, so 2c, the square in front of the bishop, is weak.',
              2: '△同歩 takes.',
              3: '▲同飛 takes back and threatens to promote on 2c.',
              4: '△1四歩 pushes the edge pawn.',
              5: '▲2三飛成 makes a dragon. Nothing guarded 2c.',
            },
            asks: {
              1: '相手が受けを忘れました。どこを攻めますか。',
              5: '相手はまだ受けていません。飛車が進めるいちばん奥のマスを、よく見てください。',
            },
            asksEn: {
              1: 'They forgot to defend. Where do you attack?',
              5: 'They still have not defended. Look how far your rook can go.',
            },
            comment: '龍ができて、先手がはっきり良い局面です。金が守っていない角の頭は、飛車の入り口になります。',
            commentEn: 'Sente has a dragon and is clearly better. When no gold guards the square in front of a bishop, it is a door for the rook.',
          },
        ],
      },
      {
        kind: 'alt',
        slip: [0, 4],
        moves: '7a6b 2e2d 2c2d 2h2d P*2c 2d2c+ 4a3b 2c2h',
        notes: {
          0: '△６二銀は玉の近くを整える手ですが、角の頭の２三を守っていません。',
          1: '▲２四歩とすぐにぶつけます。守りの金が来る前だけのチャンスです。',
          3: '▲同飛で飛車が出ました。２三へ成り込む手を狙っています。',
          4: '△２三歩と打って止めようとしました。でも、この歩を守る駒がいません。',
          5: '▲２三飛成で歩を取り、飛車が龍になります。龍は斜めにも一マス動けます。３二に金がいないので取られません。',
          6: '△３二金とあわてて龍を追ってきました。',
          7: '▲２八龍と引き上げます。龍を取られなければ、大きな得がずっと残ります。',
        },
        notesEn: {
          0: '△6二銀 tidies up near the king but does not guard 2c, the square in front of the bishop.',
          1: '▲2四歩 strikes at once, while no gold is there to defend.',
          3: '▲同飛 brings the rook out, and it threatens to promote on 2c.',
          4: '△2三歩 tries to stop it, but nothing guards this pawn.',
          5: '▲2三飛成 takes the pawn and makes a dragon: a rook that can also step one square diagonally. There is no gold on 3b, so Gote cannot take back.',
          6: '△3二金 comes too late and chases the dragon.',
          7: '▲2八龍 goes home. As long as the dragon is safe, the big gain stays.',
        },
        asks: {
          1: '後手は角の頭を守らず、別の駒を動かしました。守りが来る前に、飛車の道を開けてください。',
          5: '歩で止めにきました。この歩を守っている駒がいるかどうか、まわりを見て決めてください。',
        },
        asksEn: {
          1: 'Gote moved another piece and left the square in front of the bishop unguarded. Open your rook’s path before help arrives.',
          5: 'A pawn tries to stop you. Look around it: does anything guard it?',
        },
        comment: '歩を得して、飛車が龍になりました。次は▲７八金で角の頭を守れば、安心して攻めを続けられます。',
        commentEn: 'Sente is a pawn ahead and the rook has become a dragon. Next, ▲7八金 guards the bishop, and the attack can continue safely.',
      },
      {
        kind: 'alt',
        moves: '3c3d 6i7h 8d8e 2e2d 2c2d 2h2d',
        notes: {
          0: '△３四歩と、角の道を開けてきました。',
          1: '▲７八金と、先に８筋を守ります。相手の角の道が開いても、こちらの角の道は閉じているので、あわてません。',
          2: '△８五歩と、８筋も伸ばしてきました。',
          3: '▲２四歩とぶつけて、歩を交換します。',
          4: '△同歩と取りました。',
          5: '▲同飛と取り返します。３四の歩にも当たっています。',
        },
        notesEn: {
          0: '△3四歩 opens the bishop’s line.',
          1: '▲7八金 guards the eighth file first. Gote’s bishop line is open, but Sente’s is still closed, so there is no hurry.',
          2: '△8五歩 pushes the eighth file as well.',
          3: '▲2四歩 offers a pawn trade.',
          4: '△同歩 takes.',
          5: '▲同飛 takes back and also attacks the pawn on 3d.',
        },
        asks: {
          1: '攻める前に、角の頭（角のすぐ前のマス）を守ってください。',
          3: '守りは間に合いました。飛車が前へ出られる道を作ってください。',
        },
        asksEn: {
          1: 'Before you attack, guard the square right in front of your bishop.',
          3: 'Your defense is in time. Now make a road for your rook.',
        },
        comment: '飛車が前へ出て、することはいつもと同じです。飛車が追われたら引き、右の銀を２七へ進めて棒銀にします。',
        commentEn: 'The rook is out, and the plan is the usual one. When it is chased, go back, and climb with the right silver through 2g.',
      },
    ],
  },
}
