export default {
  id: 'kakugawari--koshikakegin',
  title: '角換わり腰掛け銀：真ん中の銀から４筋を破る',
  titleEn: 'Bishop Exchange Reclining Silver: From the Center, Break the Fourth File',
  myStrategy: 'koshikakegin',
  opponentStrategy: 'kakugawari',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '角換わりと腰掛け銀の基本配置をもとに、序盤の候補手はやねうら王の新ペタショック定跡（MIT）を参照。銀５六以降の攻めと、角打ち・飛車先の変化は合法手とエンジンで検証して独自に構成し、解説は書き下ろし。',
  goalFormation:
    '先手は銀５六・桂３七・玉６八の形から４五で歩をぶつけ、銀を４五へ進めた。後手の銀を３四の歩で追い返し、２四の歩で飛車の道も開ける。後手も角を持っているので、空いたマスへの打ち込みに注意しながら攻めを続ける局面。',
  goalLabel: '４筋を破り、３四の歩で玉に迫る',
  ideas: [
    {
      ja: '守りの銀が前の歩を支えていたら、その歩に自分の歩をぶつけます。取らせて空いたマスへ歩を打つと、銀は下がるしかなく、玉の近くにあなたの歩が残ります。',
      en: 'When a silver is holding up the pawn in front of it, offer that pawn one of yours. Once it captures, drop a pawn on the square it left. The silver has to retreat, and your pawn stays close to their king.',
    },
    {
      ja: '守られた駒でも、あなたの安い駒で取れるなら取ります。取れる駒が二枚あるなら、安いほうを使います。取り返されても、渡すのはその駒だけです。',
      en: 'A protected piece is still worth taking with something cheaper. If two of your pieces can take it, use the cheaper one, because that is all you lose when they take back.',
    },
    {
      ja: '桂は前にしか跳べず、逃げ帰れません。跳ねる前に、相手の歩が次に当たってこないかを見ます。当たるなら、先にその歩を片づけます。',
      en: 'A knight only jumps forward and can never run back. Before it leaps, see whether a pawn can attack it next. If one can, deal with that pawn first.',
    },
    {
      ja: '角を持ち合ったら、飛車を前へ出す前に、自分の玉へ続く斜めの道を見ます。道が開いていたら、先に玉を動かします。',
      en: 'When both sides hold a bishop, look at the diagonals that lead to your own king before your rook goes forward. If one is open, move the king first.',
    },
  ],
  goalSfen: 'ln5nl/1r2gkgs1/3sp2pp/p1pp2PP1/1p3Sp2/2PP5/PPS1P1N1P/2GK3R1/LN3G2L w Bb2p 1',
  rootComment:
    '角を交換し、右の銀を盤の真ん中の５六へ運んで戦う作戦です。この形を腰掛け銀と呼びます。銀が着いたら玉を安全な側へ動かし、桂も加えて４筋から攻めます。交換した角は、どちらも好きなマスに打てます。駒が動くたびに、空いた場所へ打たれないかを見てください。',
  rootCommentEn:
    'Sente trades bishops and carries the right silver to 5f, the middle of the board. This is Reclining Silver. Once it is there, the king moves to the safe side, the knight joins in and the attack starts on the fourth file. Both sides can drop a bishop anywhere, so each time a piece moves, check the square it left.',
  line: {
    moves: '7g7f 3c3d 2g2f 8c8d 2f2e',
    notes: {
      0: '▲７六歩で角の前を開けます。この斜めの道が通ると、角どうしを交換できます。',
      1: '△３四歩で後手も角の道を開け、二枚の角が向かい合いました。',
      2: '▲２六歩は飛車の前の歩です。飛車が前へ出る道を作り始めます。',
      3: '△８四歩。後手も飛車の前の歩を進めました。',
      4: '▲２五歩と進め、次に▲２四歩とぶつける用意をします。後手は２筋の守りを考えなければなりません。',
    },
    notesEn: {
      0: '▲7六歩 opens the bishop’s path. Once this diagonal is clear, the bishops can be traded.',
      1: '△3四歩 opens Gote’s bishop too, and the two bishops face each other.',
      2: '▲2六歩 moves the pawn in front of the rook, so the rook can come forward later.',
      3: '△8四歩. Gote starts the same way with the pawn in front of the rook.',
      4: '▲2五歩 prepares to push ▲2四歩 into Gote’s pawns. Gote now has to think about guarding the second file.',
    },
    branches: [
      {
        kind: 'main',
        moves: '2b8h+',
        notes: {
          0: '△８八角成と、後手から角を交換しました。成った角のすぐ隣に銀・桂・香がいるので、取り返さないと次々に取られます。',
        },
        notesEn: {
          0: '△8八角成 trades bishops. The promoted bishop stands next to a silver, a knight and a lance, so Sente must recapture or lose them one by one.',
        },
        branches: [
          {
            kind: 'main',
            moves: '7i8h',
            notes: {
              0: '▲同銀で角を取り返し、どちらも角を一枚ずつ手に持ちました。飛車は２筋に残り、銀は次に７七へ上がれます。',
            },
            notesEn: {
              0: '▲同銀 takes back, so each side has a bishop in hand. The rook stays on its file, and the silver can step up to 7g next.',
            },
            asks: {
              0: '成った角を取れる駒は二枚あります。攻めの主役を今の場所に残せるのは、どちらの取り方ですか？',
            },
            asksEn: {
              0: 'Two of your pieces can take the promoted bishop. Which capture leaves your main attacker where it is?',
            },
            branches: [
              {
                kind: 'main',
                moves: '3a2b 8h7g 4a3b 3i3h 8d8e 4g4f',
                notes: {
                  0: '△２二銀で角のいた場所を埋め、２三の歩を守りました。',
                  1: '▲７七銀で８六を見張ります。後手の飛車が８筋から攻めてきても、この銀が止めます。',
                  2: '△３二金で、２三を守る駒が二枚になりました。',
                  3: '▲３八銀で右の銀を起こします。目指すのは盤の真ん中、５六です。',
                  4: '△８五歩。次に△８六歩とぶつけて、飛車の道を開けるつもりです。',
                  5: '▲４六歩で、銀が通る４七を空けました。この歩は後で４五へ進み、攻めの先頭にもなります。',
                },
                notesEn: {
                  0: '△2二銀 fills the bishop’s old square and guards the pawn on 2c.',
                  1: '▲7七銀 watches 8f. If Gote’s rook attacks on the eighth file, this silver stops it.',
                  2: '△3二金 gives the pawn on 2c a second guard.',
                  3: '▲3八銀 wakes up the right silver. It is heading for 5f, the middle of the board.',
                  4: '△8五歩. Gote wants to push △8六歩 next and open the rook’s file.',
                  5: '▲4六歩 empties 4g for the silver. Later this pawn can go on to 4e and lead the attack.',
                },
                asks: {
                  1: '角がいなくなり、左側の守りが薄くなりました。後手の飛車が来る前に、８六を見張る駒を用意してください。',
                  5: '右の銀を４七から真ん中へ運びたいのに、通り道がふさがっています。先に道を空けてください。',
                },
                asksEn: {
                  1: 'Your bishop is gone and your left side is thin. Bring up a piece that watches 8f before Gote’s rook comes.',
                  5: 'You want to bring the right silver to the middle by way of 4g, but its path is blocked. Clear the way first.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '5a4b 3h4g 7a6b 4g5f 6c6d',
                    notes: {
                      0: '△４二玉。後手は玉を自分の飛車から離します。攻められやすい飛車のそばは、玉には危ない場所です。',
                      1: '▲４七銀。空けておいたマスを通ります。次に５六へ出られます。',
                      2: '△６二銀。後手の銀も動き始めました。',
                      3: '▲５六銀。これが腰掛け銀の形です。後ろの５七の歩に支えられ、４五と６五のどちらへも出られます。',
                      4: '△６四歩。後手も６三を通って、銀を真ん中へ運ぶつもりです。',
                    },
                    notesEn: {
                      0: '△4二玉. Gote moves the king away from the rook, because the area around a rook is often attacked.',
                      1: '▲4七銀 passes through the empty square. One more step reaches 5f.',
                      2: '△6二銀. Gote’s silver starts moving too.',
                      3: '▲5六銀 is Reclining Silver. The pawn on 5g supports it from behind, and it can step to 4e or 6e.',
                      4: '△6四歩. Gote also plans to bring a silver to the middle, by way of 6c.',
                    },
                    asks: {
                      3: '攻めの主役が、あと一歩で盤の真ん中です。歩に支えられ、左右どちらへも出られる場所に着けてください。',
                    },
                    asksEn: {
                      3: 'Your attacker is one step from the middle. Settle it where a pawn supports it and where it can go to either side.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '5i6h 6a5b 6i7h 7c7d 6g6f 6b6c 3g3f 9c9d',
                        notes: {
                          0: '▲６八玉。戦いは右側で起こるので、玉は左へ動かします。５九に残すと、角を打たれて王手をかけられやすくなります。',
                          1: '△５二金で、角を打ち込まれる隙間を減らしました。',
                          2: '▲７八金で玉の横を固めます。７七の銀と８七の歩も、この金が守ります。',
                          3: '△７四歩。後手も桂を７三へ跳ねる準備をします。',
                          4: '▲６六歩で６五を見張ります。後手の銀や桂は、ここへ出にくくなりました。',
                          5: '△６三銀。後手の銀も真ん中の近くまで来ました。',
                          6: '▲３六歩で、桂が跳ねる３七を空けます。玉はもう５九にいないので、１五から角で王手をかけられる心配もありません。',
                          7: '△９四歩。端に余裕を作りながら、先手の出方を待っています。',
                        },
                        notesEn: {
                          0: '▲6八玉 goes left because the fight will be on the right. A king left on 5i is easy to check with a dropped bishop.',
                          1: '△5二金 closes gaps where a bishop could be dropped.',
                          2: '▲7八金 covers the king’s side. This gold also protects the silver on 7g and the pawn on 8g.',
                          3: '△7四歩. Gote prepares to jump a knight to 7c as well.',
                          4: '▲6六歩 watches 6e, so Gote’s silver and knight find it harder to come out there.',
                          5: '△6三銀. Gote’s silver is close to the middle too.',
                          6: '▲3六歩 empties 3g for the knight. The king has already left 5i, so a bishop on 1e can no longer check it through that gap.',
                          7: '△9四歩 makes some room at the edge and waits to see what Sente does.',
                        },
                        asks: {
                          0: '形ができて、攻めたくなる場面です。でも後手は角を打てます。先に、いちばん大事な駒を戦場から離してください。',
                          2: '角を打たれそうな隙間が、玉の左側に残っています。守りの駒で埋めてください。',
                          6: '守りは整いました。右側で眠っている駒のために、前へ出る場所を作ってください。',
                        },
                        asksEn: {
                          0: 'Your pieces are ready and you want to attack. But Gote can drop a bishop. First move your most important piece away from the battle.',
                          2: 'There is still a gap to the left of your king where a bishop could land. Fill it with a defender.',
                          6: 'Your defense is ready. One piece on the right is still asleep: make room for it to come out.',
                        },
                        comment: '攻めの銀が真ん中に座り、玉と金も整いました。ここからは、桂を加えて４筋を攻める手と、先に２筋の歩を交換する手があります。',
                        commentEn:
                          'The silver holds the middle, and the king and gold are in place. Sente can now add the knight and attack on the fourth file, or trade pawns on the second file first.',
                        branches: [
                          {
                            kind: 'main',
                            moves: '2i3g',
                            notes: {
                              0: '▲３七桂。これで４五に、歩・銀・桂の三枚が利きます。ぶつかり合いでは、応援の多いほうが勝ちます。',
                            },
                            notesEn: {
                              0: '▲3七桂. A pawn, a silver and a knight now all reach 4e. When pieces meet there, the side with more support comes out ahead.',
                            },
                            asks: {
                              0: '次は４筋で歩をぶつけたいところです。その前に、ぶつかる４五へ力が届く駒を一枚増やしてください。',
                            },
                            asksEn: {
                              0: 'You want pawns to meet on the fourth file next. Before that, add one more piece that reaches 4e, where they will meet.',
                            },
                            branches: [
                              {
                                kind: 'main',
                                moves: '4c4d 4f4e 4d4e 5f4e 2b3c 3f3e 3d3e P*3d 3c2b 2e2d',
                                notes: {
                                  0: '△４四歩。桂や銀が４五へ出てくるのを、歩で止めるつもりです。',
                                  1: '▲４五歩。止めにきた歩へ、自分の歩をぶつけます。取られても、４五には銀と桂が利いています。',
                                  2: '△同歩と取りました。',
                                  3: '▲同銀。歩を取り返しながら、銀が前へ出ます。桂で取ると、次に歩で桂を狙われます。',
                                  4: '△３三銀。銀で３四の歩を守りました。でも、今度はこの銀が目標になります。',
                                  5: '▲３五歩。銀の前にいる歩へぶつけます。取らせて、３四を空けるのが狙いです。',
                                  6: '△同歩。３四が空きました。',
                                  7: '▲３四歩。手に入れた歩を、銀の目の前に打ちます。銀で取られても、４五の銀で取り返せます。',
                                  8: '△２二銀。銀は後ろへ追い返されました。３四の歩は、玉のすぐ近くに残っています。',
                                  9: '▲２四歩。相手の銀が下がった瞬間に、飛車の前も開けにいきます。後手は３筋と２筋を同時に受けなければなりません。',
                                },
                                notesEn: {
                                  0: '△4四歩 tries to keep Sente’s knight and silver off 4e with a pawn.',
                                  1: '▲4五歩 runs straight into that pawn. If Gote takes, a silver and a knight are ready to take back on 4e.',
                                  2: '△同歩 takes.',
                                  3: '▲同銀 regains the pawn and brings the silver forward. If the knight took instead, a pawn would attack it next.',
                                  4: '△3三銀 protects the pawn on 3d with the silver. But now that silver becomes the target.',
                                  5: '▲3五歩 pushes into the pawn in front of the silver. Sente wants it to take, so that 3d is empty.',
                                  6: '△同歩 leaves 3d empty.',
                                  7: '▲3四歩 drops the pawn right in the silver’s face. If the silver takes it, the silver on 4e takes back.',
                                  8: '△2二銀. The silver is driven back, and the pawn on 3d stays close to Gote’s king.',
                                  9: '▲2四歩 opens the rook’s file at the very moment the silver has retreated. Gote now has to defend the second and third files at once.',
                                },
                                asks: {
                                  1: '相手は歩で止めにきました。ここを応援している駒を数えてから、戦いを始めてください。',
                                  3: '取り返せる駒は二枚あります。次に歩で追われて困らないのは、どちらですか？',
                                  5: '後手の銀は、前の歩を守るために出てきました。その歩を動かして、銀の前を空けてください。',
                                  7: '銀の目の前が空きました。手に入れたばかりの、いちばん安い駒で追い返してください。',
                                  9: '銀が下がりました。まだ攻めに加わっていない、いちばん強い駒の道を開けてください。',
                                },
                                asksEn: {
                                  1: 'A pawn has come to stop you. Count the pieces that support you there, then start the fight.',
                                  3: 'Two pieces can take back. Which one will not be in trouble when a pawn attacks it next?',
                                  5: 'Gote’s silver came out to protect the pawn in front of it. Make that pawn move and clear the square.',
                                  7: 'The square in front of the silver is empty. Drive the silver back with the cheapest piece, the one you won a moment ago.',
                                  9: 'The silver has retreated. Open the road for your strongest piece, which has not joined the attack yet.',
                                },
                                comment:
                                  '３四の歩が玉の近くに残り、飛車・銀・桂が後手玉の頭に集まりました。△同歩なら▲同飛と走ります。後手の反撃は角打ちなので、４七のような空いたマスも見ておいてください。',
                                commentEn:
                                  'The pawn on 3d is stuck close to Gote’s king, and the rook, silver and knight all point that way. If △同歩, play ▲同飛. Gote will hit back with a bishop drop, so keep an eye on empty squares such as 4g.',
                              },
                              {
                                kind: 'alt',
                                moves: '6c5d',
                                notes: {
                                  0: '△５四銀。後手もまねをして、同じ形になりました。こうなると、先に準備を終えた側から攻めに出られます。',
                                },
                                notesEn: {
                                  0: '△5四銀 copies Sente’s setup. In a standoff like this, whoever is ready first gets to attack.',
                                },
                                branches: [
                                  {
                                    kind: 'main',
                                    moves: '2e2d 2c2d 2h2d P*2c 2d2i 8a7c 4f4e',
                                    notes: {
                                      0: '▲２四歩。ぶつかり合う前に、歩を一枚手に入れておきます。',
                                      1: '△同歩と取りました。',
                                      2: '▲同飛。どちらも歩を一枚ずつ手に入れました。',
                                      3: '△２三歩。後手は、その歩をすぐ守りに使いました。',
                                      4: '▲２九飛。桂が跳ねて空いた、いちばん下まで引きます。ここなら、角を打たれて追い回されにくくなります。',
                                      5: '△７三桂。後手も桂を使い始めました。',
                                      6: '▲４五歩。銀と桂に支えられた歩が前へ出ました。後手玉の正面に、攻めの足場ができました。',
                                    },
                                    notesEn: {
                                      0: '▲2四歩. Before the armies meet, Sente picks up a pawn to keep in hand.',
                                      1: '△同歩 takes.',
                                      2: '▲同飛. Each side has gained one pawn.',
                                      3: '△2三歩. Gote spends that pawn on defense at once.',
                                      4: '▲2九飛 drops to the bottom rank, which the knight has left. A dropped bishop finds it hard to chase the rook there.',
                                      5: '△7三桂 brings Gote’s knight into play.',
                                      6: '▲4五歩 advances with a silver and a knight behind it. Sente has a foothold right in front of Gote’s king.',
                                    },
                                    asks: {
                                      0: '同じ形で向かい合いました。ぶつかる前に、後で攻めに使える小さな駒を手に入れておいてください。',
                                      6: '持ち駒ができ、飛車も安全です。三枚で応援している場所へ、攻めの先頭を進めてください。',
                                    },
                                    asksEn: {
                                      0: 'You face each other with the same setup. Before the clash, pick up a small piece that will help the attack later.',
                                      6: 'You have something in hand and your rook is safe. Send your front runner to the square that three of your pieces support.',
                                    },
                                    comment: '同じ形でも、歩を持っているのは先手だけです。次は▲７五歩と桂の前の歩にぶつけ、桂を攻めながら持ち歩を使います。',
                                    commentEn:
                                      'The setups match, but only Sente holds a pawn. Next, strike with ▲7五歩 at the pawn in front of Gote’s knight, then use the pawn in hand against that knight.',
                                  },
                                  {
                                    kind: 'deviation',
                                    moves: '3g4e 4c4d 4i4h 4d4e 4f4e',
                                    punishNote: '▲４五桂と急ぐと、△４四歩と突かれます。桂は後ろへ戻れないので、次に取られます。もらえるのは歩一枚だけです。',
                                    punishNoteEn:
                                      'If the knight hurries to 4e, △4四歩 attacks it with a pawn. A knight cannot go back, so it will be taken, and Sente gets only a pawn for it.',
                                    notes: {
                                      1: '△４四歩。桂のすぐ前に歩が来ました。桂は目の前の駒を取れません。',
                                      2: '▲４八金。前へ跳んでも金や銀に取られるので、桂は助かりません。',
                                      3: '△４五歩。桂を取りました。',
                                      4: '▲同歩。取り返したのは歩だけです。',
                                    },
                                    notesEn: {
                                      1: '△4四歩 steps right in front of the knight. A knight cannot capture what stands directly ahead.',
                                      2: '▲4八金. Jumping forward would only lose the knight to a gold or silver, so it cannot be saved.',
                                      3: '△4五歩 takes the knight.',
                                      4: '▲同歩 gets back only a pawn.',
                                    },
                                    comment: '桂を歩一枚と交換してしまいました。先に▲４五歩と歩を進めて足場を作り、桂はその後で使います。',
                                    commentEn:
                                      'Sente traded a knight for a pawn. Push the pawn to 4e first to build a foothold, and use the knight afterwards.',
                                  },
                                ],
                              },
                              {
                                kind: 'alt',
                                slip: true,
                                moves: 'B*6e 6f6e 6d6e 5f6e',
                                notes: {
                                  0: '△６五角。５六の銀に当てる打ち込みです。６四の歩が支えていますが、先手の歩でも銀でも取れる場所です。',
                                  1: '▲同歩。いちばん安い歩で角を取ります。取り返されても、渡すのは歩一枚だけです。',
                                  2: '△同歩。後手は歩を一枚取り返しました。',
                                  3: '▲同銀。その歩も取ります。前へ出た銀を、すぐに取れる後手の駒はありません。',
                                },
                                notesEn: {
                                  0: '△6五角 attacks the silver on 5f. A pawn on 6d supports it, but both a Sente pawn and the silver can take it.',
                                  1: '▲同歩 takes the bishop with the cheapest piece. If Gote takes back, Sente loses only a pawn.',
                                  2: '△同歩 wins one pawn back.',
                                  3: '▲同銀 takes that pawn as well. No Gote piece can capture the advanced silver right away.',
                                },
                                asks: {
                                  1: '打たれた角を取れる駒は二枚あります。取り返された時に、損の小さいほうを選んでください。',
                                  3: '後手の歩が前へ出てきました。支えている駒がいるかを確かめて、応じてください。',
                                },
                                asksEn: {
                                  1: 'Two of your pieces can take the dropped bishop. Choose the one that costs you less when Gote takes back.',
                                  3: 'Gote’s pawn has come forward. Check whether anything supports it, then answer.',
                                },
                                comment:
                                  '角と歩を手に入れ、渡したのは歩一枚だけです。手には角が二枚あります。次は▲２四歩と飛車の道を開け、角を打ち込める場所を探します。',
                                commentEn:
                                  'Sente won a bishop and a pawn for a single pawn and now holds two bishops. Next, open the rook’s file with ▲2四歩 and look for a good bishop drop.',
                              },
                            ],
                          },
                          {
                            kind: 'alt',
                            moves: '2e2d 2c2d 2h2d P*2c 2d2h',
                            notes: {
                              0: '▲２四歩で、飛車の前の歩を交換しにいきます。',
                              1: '△同歩と取りました。',
                              2: '▲同飛で取り返します。どちらも歩を一枚手に入れ、飛車は３四の歩にも当たっています。',
                              3: '△２三歩。飛車を追い、道も閉じました。後手は手に入れた歩を、ここで使いました。',
                              4: '▲２八飛と引きます。持ち歩が残ったのは先手だけです。飛車は下から自分の陣地も守ります。',
                            },
                            notesEn: {
                              0: '▲2四歩 offers to trade the pawn in front of the rook.',
                              1: '△同歩 takes it.',
                              2: '▲同飛 takes back. Each side has gained a pawn, and the rook also attacks the pawn on 3d.',
                              3: '△2三歩 chases the rook and closes the file. Gote has now used up the pawn it gained.',
                              4: '▲2八飛 goes home. Only Sente still has a pawn in hand, and from here the rook also guards its own camp.',
                            },
                            asks: {
                              4: '進みすぎた駒が歩に追われています。途中で止まらず、初めにいたマスまで一気に帰してください。',
                            },
                            asksEn: {
                              4: 'A pawn attacks your advanced piece. Bring it all the way back to where it started, so that it helps both attack and defense.',
                            },
                            comment:
                              'どちらも歩を交換しましたが、歩を持っているのは先手だけです。次は▲３七桂と跳ね、４五で戦いが始まったら、この歩を攻めに使います。',
                            commentEn:
                              'Both sides traded a pawn, but only Sente still has one in hand. Next comes ▲3七桂, and once the fight on 4e starts, that pawn joins the attack.',
                          },
                        ],
                      },
                      {
                        kind: 'alt',
                        moves: '3g3f 7c7d',
                        notes: {
                          0: '▲３六歩。桂の跳ねる場所を先に作ってもよい場面です。ただし、１五から５九の玉まで斜めの道が開きました。',
                          1: '△７四歩。後手も桂を使う準備をしました。手には、いつでも打てる角があります。',
                        },
                        notesEn: {
                          0: '▲3六歩 may come first, making room for the knight. But it opens a diagonal from 1e all the way to the king on 5i.',
                          1: '△7四歩 prepares Gote’s knight. Gote also has a bishop in hand that can be dropped at any time.',
                        },
                        branches: [
                          {
                            kind: 'main',
                            moves: '5i6h',
                            notes: {
                              0: '▲６八玉。開いた道の上から、まず玉をどけます。これで角を１五に打たれても王手になりません。',
                            },
                            notesEn: {
                              0: '▲6八玉 steps off the open diagonal, so a bishop on 1e is no longer check.',
                            },
                            asks: {
                              0: '歩が動いて、斜めの道が一本通りました。その先にいる大事な駒を、道の上からどけてください。',
                            },
                            asksEn: {
                              0: 'Your pawn move opened a diagonal. Take the important piece at its end off that line.',
                            },
                            comment: 'この後は▲７八金、▲６六歩と進めれば、本線と同じ形になります。玉を動かすのは、飛車を前へ出す前です。',
                            commentEn:
                              'With ▲7八金 and ▲6六歩 next, Sente reaches the same setup as the main line. The king moves before the rook goes forward.',
                          },
                          {
                            kind: 'deviation',
                            moves: '2e2d 2c2d 2h2d B*1e 5i6h 1e2d',
                            punishNote: '玉が５九にいるまま飛車を前へ出すと、△１五角と打たれます。王手と飛車取りが同時なので、飛車は助かりません。',
                            punishNoteEn:
                              'If the rook goes forward while the king is still on 5i, △1五角 checks the king and attacks the rook at the same time. The rook cannot be saved.',
                            notes: {
                              1: '△同歩と取ります。',
                              2: '▲同飛。飛車が２四へ出た瞬間、１五から飛車と玉の両方に斜めの道が通りました。',
                              3: '△１五角。片方の斜めは５九の玉へ王手、もう片方は２四の飛車に当たっています。',
                              4: '▲６八玉。王手は必ず受けるので、飛車を逃がす時間がありません。',
                              5: '△２四角。飛車をただで取られました。',
                            },
                            notesEn: {
                              1: '△同歩 takes.',
                              2: '▲同飛. With the rook on 2d, one bishop on 1e can now see both the rook and the king.',
                              3: '△1五角 checks the king on 5i along one diagonal and attacks the rook on 2d along the other.',
                              4: '▲6八玉. A check must be answered, so there is no time to save the rook.',
                              5: '△2四角 takes the rook for nothing.',
                            },
                            comment: '同じ歩の交換でも、玉が６八にいれば王手になりません。飛車を出す前に、玉へ続く斜めの道を見てください。',
                            commentEn:
                              'The same pawn trade is fine once the king stands on 6h. Before the rook goes forward, look at the diagonals leading to your king.',
                          },
                        ],
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    slip: [2],
                    moves: '8e8f 8g8f 8b8f 7g8f',
                    notes: {
                      0: '△８六歩。飛車の道をこじ開けにきました。でも、８六には先手の歩と銀の二枚が利いています。',
                      1: '▲同歩。まず歩で取り、銀は後ろに残します。',
                      2: '△同飛。歩は取り返しましたが、銀に取られる場所まで出てきました。',
                      3: '▲同銀。飛車をただで取りました。７七に銀を上げておいたおかげです。',
                    },
                    notesEn: {
                      0: '△8六歩 tries to force the file open. But a pawn and a silver both guard 8f.',
                      1: '▲同歩 takes with the pawn first and keeps the silver behind it.',
                      2: '△同飛 regains the pawn but steps right into the silver’s reach.',
                      3: '▲同銀 wins the rook for nothing. That is what the silver on 7g was for.',
                    },
                    asks: {
                      1: '歩がぶつかりました。取れる駒は二枚あります。後ろの守りを残せるのは、どちらの取り方ですか？',
                      3: '左側へ早めに一枚上げておいた理由を、ここで確かめてください。',
                    },
                    asksEn: {
                      1: 'A pawn has run into yours, and two of your pieces can take it. Which capture keeps the defense behind it?',
                      3: 'Now you can see why you stepped a piece up on the left so early. Use it.',
                    },
                    comment:
                      '飛車を丸ごと得しました。△８八歩と桂を狙われたら、空いた７七へ▲７七桂と跳ねてかわします。その後、取った飛車を後手の陣地へ打ち込みます。',
                    commentEn:
                      'Sente is a whole rook ahead. If a pawn drop on 8h attacks the knight, jump away with ▲7七桂 to the empty square. After that, drop the captured rook in Gote’s camp.',
                  },
                ],
              },
              {
                kind: 'alt',
                slip: true,
                moves: 'B*6e 2e2d 2c2d 2h2d 6e4g+ 2d2a+ 8b2b B*3c',
                notes: {
                  0: '△６五角。７六と４七の歩を同時に狙いました。でも、角がいなくなった２筋には、守る駒が一枚もいません。',
                  1: '▲２四歩。歩を守らず、手薄な場所を先に攻めます。',
                  2: '△同歩。取らなければ、と金（成った歩）を作られます。',
                  3: '▲同飛。飛車の前に何もなくなり、次に２一の桂を取って成れます。',
                  4: '△４七角成。後手も歩を取って馬（成った角）を作りました。どちらの得が大きいかの勝負です。',
                  5: '▲２一飛成。桂を取って龍（成った飛車）ができました。隣の銀と香にも当たっています。',
                  6: '△２二飛。飛車を横に動かし、龍にぶつけてきました。',
                  7: '▲３三角。５一の玉に王手しながら、２二の飛車にも当てます。△４二飛と飛車で受けられても、角と飛車を交換できます。',
                },
                notesEn: {
                  0: '△6五角 attacks the pawns on 7f and 4g together. But with the bishop gone, nothing guards Gote’s second file.',
                  1: '▲2四歩 does not protect the pawns. It strikes first where Gote is thin.',
                  2: '△同歩 has to take, or Sente makes a tokin, a promoted pawn.',
                  3: '▲同飛. The file is empty, and the rook can take the knight on 2a and promote next.',
                  4: '△4七角成 takes a pawn and makes a horse, a promoted bishop. Now it is a race: whose gains are bigger?',
                  5: '▲2一飛成 takes the knight and makes a dragon, a promoted rook. It also attacks the silver and the lance beside it.',
                  6: '△2二飛 slides the rook across to challenge the dragon.',
                  7: '▲3三角 checks the king on 5a and attacks the rook on 2b. Even if the rook itself blocks with △4二飛, the bishop can take it.',
                },
                asks: {
                  1: '歩を二枚同時に狙われ、両方は守れません。後手の角がさっきまでいた側は、今どうなっていますか？',
                  5: '後手は歩を取って馬を作りました。あなたが今すぐ取れる、もっと大きな獲物を探してください。',
                  7: '飛車をぶつけられました。手の中の駒を使って、王手と飛車取りを同時にかけられないか探してください。',
                },
                asksEn: {
                  1: 'Two of your pawns are attacked and you cannot save both. What does the side Gote’s bishop came from look like now?',
                  5: 'Gote took a pawn and made a horse. Look for something bigger that you can take right now.',
                  7: 'Gote’s rook challenges yours. Look in your hand: can one drop check the king and attack that rook at the same time?',
                },
                comment: '後手は歩二枚と馬、先手は桂と龍を手にし、次は角で飛車も取れます。早い角打ちには、角がいなくなった場所を攻めるのがいちばんの答えです。',
                commentEn:
                  'Gote has two pawns and a horse. Sente has a knight and a dragon, and the rook on 2b falls next. The best answer to an early bishop drop is to attack the place the bishop left.',
              },
            ],
          },
          {
            kind: 'deviation',
            moves: '2h8h B*2g 8h2h 2g5d+',
            punishNote: '▲同飛と飛車で取ると、飛車のいなくなった２七に△２七角と打たれます。敵陣に入った角は次に必ず成れるので、馬（成った角）を作られます。',
            punishNoteEn:
              'If the rook recaptures, it leaves its file, and △2七角 drops a bishop into Sente’s camp. From there it can promote on its next move, and nothing can stop it.',
            notes: {
              1: '△２七角。飛車が動いた跡に打たれました。角はもう先手の陣地の中にいます。',
              2: '▲２八飛。戻って角に当てますが、一手遅れています。',
              3: '△５四角成。引きながら成り、真ん中に馬ができました。馬は角の動きに、上下左右の一マスを足した強い駒です。',
            },
            notesEn: {
              1: '△2七角 lands on the square the rook left. The bishop is already inside Sente’s camp.',
              2: '▲2八飛 returns to attack it, but one move too late.',
              3: '△5四角成 retreats and promotes. A horse now stands in the middle; it moves like a bishop and can also step one square straight.',
            },
            comment: '駒は損していませんが、馬を持っているのは後手だけです。取り返す前に、その駒が今どこを守っているかを見てください。',
            commentEn: 'No piece was lost, but only Gote has a horse. Before you recapture, look at what that piece is guarding now.',
          },
        ],
      },
      {
        kind: 'alt',
        slip: true,
        moves: '3a4b 8h2b+ 3d3e 2b1a',
        notes: {
          0: '△４二銀と、角を交換せずに銀を上げました。',
          1: '▲２二角成と、角をただで取ります。銀が動いて、２二の角を守る駒がいなくなっていました。',
          2: '△３五歩と、３筋の歩を伸ばしました。',
          3: '▲１一馬と、香も取ります。',
        },
        notesEn: {
          0: '△4二銀 raises a silver instead of trading bishops.',
          1: '▲2二角成 takes the bishop for free. After the silver moved, nothing guarded the bishop on 2b.',
          2: '△3五歩 pushes the third-file pawn.',
          3: '▲1一馬 takes the lance too.',
        },
        asks: {
          1: '取れる駒はありますか。',
        },
        asksEn: {
          1: 'Is there a piece you can take?',
        },
        comment: '角と香を得して、馬もできました。次は金を７八へ上げ、後手の飛車がいる８筋を守ります。',
        commentEn: 'Sente won a bishop and a lance and has a horse. Next bring a gold to 7h to guard the eighth file against Gote’s rook.',
      },
    ],
  },
}
