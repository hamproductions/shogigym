export default {
  id: 'shikenbisha-vs-migishiken--sente',
  title: '四間飛車対右四間飛車：６筋を受け止めて香を狙う',
  titleEn: 'Fourth File Rook vs Right Fourth File Rook: Hold the Sixth File, Aim at the Lance',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'migishiken',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '基本形をもとに、やねうら王の新ペタショック定跡（MIT）の候補手とエンジン検証で手順を構成。後手の早い仕掛けと、取り返し方を誤る例もエンジンで検証。解説はこのアプリのために書き下ろし。',
  goalFormation:
    '先手は飛車を６八、玉を２八、銀３八と金４七で囲い、後手の６筋の仕掛けを待つ。歩と銀で攻めてきたところへ角を５五に出し、９一の香を狙う。６五の銀には６八の飛車が当たっている。',
  goalLabel: '６筋の攻めを受け止め、角で隅の香を狙う',
  ideas: [
    {
      ja: '歩がぶつかったら、取る前に、その歩がどけたあとの角の道を見ます。自分の角に守りがなければ、歩を取り返しただけで角をただで取られます。',
      en: 'When pawns meet, look at the bishop line that opens if your pawn moves. If nothing protects your bishop, taking the pawn can lose the bishop for free.',
    },
    {
      ja: '狙われた歩の真後ろに飛車を置いておきます。歩がなくなると飛車どうしが向かい合い、先に前へ出たほうが取られます。待っている側が得をします。',
      en: 'Keep your rook straight behind the pawn under attack. Once the pawns are gone the rooks face each other, and the one that comes forward first is lost. The side that waits gains.',
    },
    {
      ja: '一か所を攻められたら、攻める駒と守る駒の数を比べます。守りが足りないうちは歩を取らず、先に銀や金を近づけます。',
      en: 'When one square is attacked, compare the number of attackers and defenders. While you are short of defenders, do not take the pawn yet: bring a silver or gold closer first.',
    },
  ],
  goalSfen: 'ln4knl/3rg1gb1/p3ps1p1/1pp2pp1p/3sB4/2P1PPPPP/PP3G3/2SR2SK1/LN1G3NL w Pp 1',
  rootComment:
    '後手は飛車を６二に置き、６筋の歩、銀、桂をそこへ集めて攻めてきます。この作戦を右四間飛車と呼びます。先手は飛車を６六の歩の後ろに置き、玉を囲って待ちます。歩がぶつかると角の道も開くので、取る前に必ず斜めを見てください。',
  rootCommentEn:
    'Gote puts the rook on 6b and gathers a pawn, a silver and a knight on the sixth file. This plan is called Right Fourth File Rook. Sente keeps the rook behind the pawn on 6f, castles and waits. When the pawns meet, the bishop line opens too, so always look along the diagonal before you take.',
  line: {
    moves: '7g7f 3c3d 6g6f 6c6d 2h4h 8b6b 4h6h',
    asks: {
      2: '角どうしが向かい合いました。いつ交換されてもおかしくありません。ゆっくり玉を囲えるようにしてください。',
      6: '後手は６筋に飛車と歩を並べました。狙われるあなたの歩を、いちばん強い駒で後ろから支えてください。',
    },
    asksEn: {
      2: 'The bishops face each other and could be traded at any moment. Give yourself time to castle.',
      6: 'Gote has lined up rook and pawn on the sixth file. Support your targeted pawn from behind with your strongest piece.',
    },
    notes: {
      0: '▲７六歩で角の道を開けます。角が動けるようになり、あとで７七に上がって６筋を守れます。',
      1: '△３四歩で後手の角も働き始めました。',
      2: '▲６六歩で角の道を閉じ、角交換を避けます。ただし、この歩は後手の攻めの目標になります。',
      3: '△６四歩は、６五で歩をぶつける準備です。',
      4: '▲４八飛は、後手の飛車の行き先を見てから持ち場を決める待ち方です。',
      5: '△６二飛。飛車と歩を６筋に並べる右四間飛車です。次は角も使って、６六の歩を攻めてきます。',
      6: '▲６八飛で６六の歩を後ろから支えます。歩を取り合う形になっても、飛車が６筋を見張っています。',
    },
    notesEn: {
      0: '▲7六歩 opens the bishop’s line. The bishop can later step up to 7g and help guard the sixth file.',
      1: '△3四歩 opens Gote’s bishop as well.',
      2: '▲6六歩 closes the line and avoids a bishop trade. But this pawn will become the target of Gote’s attack.',
      3: '△6四歩 prepares to push a pawn to 6e.',
      4: '▲4八飛 waits to see where Gote’s rook goes before choosing its own post.',
      5: '△6二飛 lines up rook and pawn on the sixth file: the Right Fourth File Rook. With the bishop’s help, Gote will attack the pawn on 6f.',
      6: '▲6八飛 supports the pawn on 6f from behind. Even if pawns are traded, the rook keeps watching the sixth file.',
    },
    branches: [
      {
        kind: 'main',
        moves: '6a5b 5i4h 7a7b 4h3h 5a4b 3h2h 3a3b 3i3h 8c8d 7i7h',
        asks: {
          1: '６筋で戦いが起きそうです。いちばん大事な駒を、戦いの場所から離し始めてください。',
          7: '玉が奥に収まりました。玉の隣に、守りの駒を一枚置いてください。',
          9: '囲いの骨組みができました。まだ動いていない左側の駒を、６筋の守りに近づけてください。',
        },
        asksEn: {
          1: 'A fight is coming on the sixth file. Start moving your most important piece away from it.',
          7: 'Your king has reached its corner. Put a defender right beside it.',
          9: 'The frame of your castle is ready. Bring a piece on the left that has not moved yet closer to the sixth file.',
        },
        notes: {
          1: '▲４八玉。戦いになる６筋から、玉を離し始めます。',
          2: '△７二銀。この銀は、あとで６三から５四へ出て攻めに加わります。',
          3: '▲３八玉。もう一歩、６筋から遠ざかります。',
          5: '▲２八玉で、６筋からいちばん遠い安全な場所に着きました。',
          7: '▲３八銀で玉の横を守ります。金と銀で玉の横を固める、美濃囲いの骨組みです。',
          9: '▲７八銀で６七と７七に利かせます。ただし８八の角のそばから守りが消えたので、次に角の位置を直します。',
        },
        notesEn: {
          1: '▲4八玉 starts moving the king away from the sixth file, where the fight will be.',
          2: '△7二銀. This silver will later join the attack by way of 6c and 5d.',
          3: '▲3八玉 takes one more step away from the sixth file.',
          5: '▲2八玉 reaches the safe side, as far from the sixth file as possible.',
          7: '▲3八銀 guards the king’s side. This is the frame of the Mino castle, which protects the king’s flank with gold and silver.',
          9: '▲7八銀 covers 6g and 7g. But the bishop on 8h has just lost its protector, so its position has to be fixed next.',
        },
        branches: [
          {
            kind: 'main',
            moves: '7c7d 8h7g',
            asks: {
              1: '今、角どうしの道が開くと、あなたの角には守りがありません。交換されても取り返せる場所へ移してください。',
            },
            asksEn: {
              1: 'If the line between the bishops opened now, nothing would protect yours. Move it to a place where you can recapture.',
            },
            notes: {
              0: '△７四歩。桂が跳ねる７三を空けました。攻めの駒がもう一枚増えそうです。',
              1: '▲７七角。ここなら角を取られても、銀か桂で取り返せます。６六の歩も斜め後ろから守ります。',
            },
            notesEn: {
              0: '△7四歩 clears 7c for the knight. Another attacker is on its way.',
              1: '▲7七角. If the bishop is taken here, the silver or the knight takes back. It also guards the pawn on 6f.',
            },
            branches: [
              {
                kind: 'main',
                moves: '4b3a 1g1f 1c1d 2g2f 4c4d 4i5h 3b4c 5g5f 4a3b',
                asks: {
                  1: '後手はまだ攻めてきません。その間に、終盤で玉が逃げ込める道を一つ作ってください。',
                  5: '後手が自分の角の道を閉じました。左の金は飛車のそばに残したまま、玉の側の守りを中央へ一つ広げてください。',
                },
                asksEn: {
                  1: 'Gote is not attacking yet. Use the time to make an escape route for your king.',
                  5: 'Gote has closed the bishop line. Leave the left gold near your rook, and widen the guard on your king’s side by one step toward the center.',
                },
                notes: {
                  0: '△３一玉。後手も攻める前に、玉を６筋から遠ざけました。',
                  1: '▲１六歩で、玉が１七へ逃げられるようになります。６筋の受けは整ったので、囲いに手を回せます。',
                  3: '▲２六歩で玉の上を広げます。上から攻められても、すぐには詰まされません。',
                  4: '△４四歩で後手の角道が閉じました。６五で歩がぶつかっても、すぐには角交換になりません。',
                  5: '▲５八金で、玉の側の守りを中央へ広げます。６九の金は左側の守りに残ります。',
                  7: '▲５六歩で５五を見張ります。後手の銀に中央へ出られにくくなり、自分の角が出る場所にもなります。',
                  8: '△３二金で後手も玉を固めました。そろそろ６筋で動いてきます。',
                },
                notesEn: {
                  0: '△3一玉. Gote also takes the king away from the sixth file before attacking.',
                  1: '▲1六歩 lets the king escape to 1g later. The sixth file is covered, so there is time for the castle.',
                  3: '▲2六歩 gives the king more room above it, so an attack from above will not mate at once.',
                  4: '△4四歩 closes Gote’s bishop line, so a pawn contact on 6e no longer leads straight to a bishop trade.',
                  5: '▲5八金 widens the king’s guard toward the center. The gold on 6i stays to protect the left side.',
                  7: '▲5六歩 watches 5e. It keeps Gote’s silver out of the center and prepares a square for Sente’s own bishop.',
                  8: '△3二金 strengthens Gote’s king too. A break on the sixth file is coming soon.',
                },
                comment: '守りの形ができました。飛車が６筋、角が７七、玉は銀と金のそばです。ここからは、後手の仕掛けを待って反撃します。',
                commentEn:
                  'The defense is ready: rook on the sixth file, bishop on 7g, king behind its silver and gold. From here, wait for Gote’s attack and hit back.',
                branches: [
                  {
                    kind: 'main',
                    moves: '4g4f 7b6c 5h4g 6c5d 3g3f 6d6e 6f6e',
                    asks: {
                      2: '４七のマスが空きました。玉の斜め上に守りを足して、囲いをもう一段強くしてください。',
                      6: 'ついに歩をぶつけられました。角と飛車の支えを確かめてから応じてください。',
                    },
                    asksEn: {
                      2: 'A square above your king is free now. Add a defender there and make the castle one step stronger.',
                      6: 'The pawns have met at last. Check the support of your bishop and rook, then answer.',
                    },
                    notes: {
                      0: '▲４六歩で４五を見張り、金が４七へ上がる場所も作ります。',
                      1: '△６三銀。後手の銀が攻めに近づきました。',
                      2: '▲４七金。玉の斜め上に金が立ち、上からの攻めに強くなります。高美濃囲いに似た形です。',
                      3: '△５四銀で６五に利かせました。飛車、銀、歩の三枚で６筋を攻める形です。',
                      4: '▲３六歩で、桂が跳ねる３七を空けます。玉の周りも広くなりました。',
                      5: '△６五歩。後手がいよいよ攻めてきました。',
                      6: '▲同歩と取ります。角は７七で銀と桂に守られ、６筋には飛車がいるので、落ち着いて取れます。',
                    },
                    notesEn: {
                      0: '▲4六歩 watches 4e and makes room for the gold on 4g.',
                      1: '△6三銀 brings the silver closer to the attack.',
                      2: '▲4七金 stands diagonally above the king and makes the castle strong against attacks from above. The shape resembles a High Mino.',
                      3: '△5四銀 covers 6e. Rook, silver and pawn now attack on the sixth file together.',
                      4: '▲3六歩 clears 3g for the knight and gives the king more room.',
                      5: '△6五歩. Gote finally attacks.',
                      6: '▲同歩 takes calmly: silver and knight protect the bishop on 7g, and the rook covers the sixth file.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '5d6e',
                        notes: { 0: '△同銀と前へ出てきました。銀の後ろには６二の飛車がいます。' },
                        notesEn: { 0: '△同銀 comes forward. The rook on 6b stands behind the silver.' },
                        branches: [
                          {
                            kind: 'main',
                            moves: '7g5e',
                            asks: {
                              0: '６筋の歩が消え、斜めの道が開いています。守りに使っていた駒で、相手の陣地の隅を狙ってください。',
                            },
                            asksEn: {
                              0: 'The sixth-file pawns are gone and a diagonal is open. Use a piece from your defense to aim at the corner of Gote’s camp.',
                            },
                            notes: {
                              0: '▲５五角と飛び出します。左上の９一の香に当たります。６八の飛車も、６五の銀に当たったままです。',
                            },
                            notesEn: {
                              0: '▲5五角 jumps out. It attacks the lance on 9a, while the rook on 6h still bears on the silver on 6e.',
                            },
                            comment:
                              '後手の攻めを受け止め、角が中央へ出ました。次は▲９一角成と香を取り、馬（成った角）を作ります。角の道を△４五歩で開けられても、先に香を取れるので大丈夫です。',
                            commentEn:
                              'Sente has absorbed the attack, and the bishop stands in the center. Next, ▲9一角成 takes the lance and makes a horse, a promoted bishop. If △4五歩 opens Gote’s bishop line, taking the lance first is still fine.',
                          },
                          {
                            kind: 'deviation',
                            moves: '6h6e 6b6e',
                            punishNote:
                              '６五の銀は、６二の飛車が後ろから守っています。▲同飛と取ると△同飛で、銀一枚のために飛車を渡します。取る前に、その筋の奥まで見ます。',
                            punishNoteEn:
                              'The rook on 6b protects the silver from behind. After ▲同飛 △同飛, Sente has given a rook for a silver. Before you take, look all the way down the file.',
                            notes: {
                              0: '▲同飛。銀を取って得をしたように見えます。',
                              1: '△同飛。後手の飛車が、離れた場所からまっすぐ届きました。',
                            },
                            notesEn: {
                              0: '▲同飛 seems to win a silver.',
                              1: '△同飛. Gote’s rook reaches straight up the file.',
                            },
                            comment: '飛車を失うと、６筋を守る駒もいなくなります。向かい合った飛車の間では、先に出たほうが損をします。',
                            commentEn:
                              'Without the rook, nothing holds the sixth file either. When two rooks face each other, the one that comes forward first pays for it.',
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                kind: 'alt',
                slip: true,
                moves: '6d6e 6f6e',
                asks: {
                  1: '後手が早くも仕掛けてきました。角と飛車に守りがあることを確かめて、この歩に応じてください。',
                },
                asksEn: {
                  1: 'Gote breaks early. Check that your bishop and rook are protected, then answer the pawn.',
                },
                notes: {
                  0: '△６五歩。囲いを後回しにして、もう攻めてきました。',
                  1: '▲同歩と取ります。角は銀と桂に守られているので、角の道が開いても困りません。',
                },
                notesEn: {
                  0: '△6五歩 attacks already, leaving the castle for later.',
                  1: '▲同歩 captures. Silver and knight protect the bishop, so the open line is no problem.',
                },
                branches: [
                  {
                    kind: 'main',
                    slip: [4],
                    moves: '2b7g+ 7h7g 8a7c 6e6d 6b6d 6h6d',
                    asks: {
                      1: '銀でも桂でも取り返せます。このあと６筋の守りに加わりやすいのは、どちらですか？',
                      3: '桂が、あなたの歩を狙って跳ねてきます。取られる前に、その歩を働かせてください。',
                      5: '後手の飛車が歩を取りに出てきました。６筋のまっすぐ後ろに何がいるかを思い出してください。',
                    },
                    asksEn: {
                      1: 'The silver or the knight can recapture. Which one can then help on the sixth file?',
                      3: 'A knight is about to jump at your pawn. Make the pawn useful before it is taken.',
                      5: 'Gote’s rook came out to take the pawn. Remember what stands straight behind it on the sixth file.',
                    },
                    notes: {
                      0: '△７七角成。角を交換してきました。馬は飛車や銀にも当たるので、すぐ取り返します。',
                      1: '▲同銀。銀が前へ出て、次に６六へ上がれば６五の歩も守れます。',
                      2: '△７三桂。桂で６五の歩を取りに来ました。',
                      3: '▲６四歩と一歩進めます。桂に取られる場所から逃げ、後ろの飛車の道も長くなりました。',
                      4: '△同飛と歩を取ってきました。先手の飛車が正面にいるのを忘れています。',
                      5: '▲同飛で飛車をただで取りました。６八の飛車は、ずっと６筋を見張っていました。',
                    },
                    notesEn: {
                      0: '△7七角成 trades bishops. The horse also attacks the rook and the silver, so Sente must recapture at once.',
                      1: '▲同銀 steps forward. From 6f this silver can protect the pawn on 6e next.',
                      2: '△7三桂 brings the knight to win the pawn on 6e.',
                      3: '▲6四歩 moves one step on, out of the knight’s reach, and gives the rook behind it a longer road.',
                      4: '△同飛 takes the pawn and forgets that Sente’s rook stands on the same file.',
                      5: '▲同飛 takes the rook for free. The rook on 6h had been watching this file all along.',
                    },
                    comment:
                      '飛車を丸ごと得しました。向かい合った飛車の間で歩が消えたら、先に出たほうが取られます。次は▲６一飛成のような成り込みと、角を打つ場所を探します。',
                    commentEn:
                      'Sente is a whole rook ahead. When the pawns between two rooks disappear, the rook that comes forward first is lost. Next, look for a promotion in Gote’s camp and a good square for the bishop.',
                  },
                  {
                    kind: 'alt',
                    slip: true,
                    moves: '6b6e 6h6e 2b7g+ 7h7g',
                    asks: {
                      1: '後手の飛車が歩を取りに出てきました。その飛車を守る駒がいるかを見て、応じてください。',
                      3: '飛車の次は角を取られました。大きな得を手放さないように、取り返してください。',
                    },
                    asksEn: {
                      1: 'Gote’s rook came out to take the pawn. See whether anything protects that rook, then answer.',
                      3: 'After the rook, now your bishop was taken. Keep your big gain and take it back.',
                    },
                    notes: {
                      0: '△同飛。角を交換せずに、飛車で歩を取ってきました。飛車を守る駒はありません。',
                      1: '▲同飛で飛車を丸ごと得しました。６八の飛車が、６筋を見張り続けていた成果です。',
                      2: '△７七角成。後手はあわてて角を交換しました。',
                      3: '▲同銀と取り返します。角どうしは同じ数なので、飛車一枚の得がそのまま残ります。',
                    },
                    notesEn: {
                      0: '△同飛 takes the pawn with the rook without trading bishops first. Nothing protects this rook.',
                      1: '▲同飛 wins a whole rook. The rook on 6h had been guarding the file all along.',
                      2: '△7七角成 trades bishops in a hurry.',
                      3: '▲同銀 recaptures. The bishops are even, so the extra rook remains.',
                    },
                    comment: '飛車を一枚得しました。急いで攻めず、６五の飛車を安全な場所へ引いてから、持った飛車を打つ場所を探します。',
                    commentEn: 'Sente is a rook ahead. Do not rush: bring the rook on 6e to safety first, then look for a place to drop the one in hand.',
                  },
                ],
              },
            ],
          },
          {
            kind: 'alt',
            moves: '6d6e',
            notes: {
              0: '△６五歩。先手の角が守られていない、この一瞬を狙ってきました。',
            },
            notesEn: {
              0: '△6五歩 strikes at the one moment when Sente’s bishop has no protector.',
            },
            branches: [
              {
                kind: 'main',
                moves: '7h6g 6e6f 8h6f 2b6f 6g6f',
                asks: {
                  0: 'この歩を取ると角の道が開きます。取らず、自分の角の斜めの道もふさがずに、狙われた歩を守る駒を増やしてください。',
                  2: '後手の歩が中へ入ってきました。銀と飛車を後ろに残したまま、交換されても取り返せる取り方を選んでください。',
                  4: '角を取られました。先に近づけておいた駒を使って取り返してください。',
                },
                asksEn: {
                  0: 'Taking this pawn would open the bishop line. Do not take, and keep your own bishop’s diagonal clear. Add a defender to the pawn under attack.',
                  2: 'Gote’s pawn has come inside. Take it so that your silver and rook stay behind and can recapture after a trade.',
                  4: 'Your bishop was taken. Take back with the piece you moved closer in advance.',
                },
                notes: {
                  0: '▲６七銀。歩を取らずに、６六を守る駒を増やします。角の道は閉じたままです。',
                  1: '△６六歩と歩を取り込んできました。',
                  2: '▲同角と、角で取ります。後ろに銀と飛車がいるので、角を交換されても取り返せます。',
                  3: '△同角。後手から角を交換してきました。',
                  4: '▲同銀で角を取り返します。銀が中央へ出て、後ろには飛車もいる強い形になりました。',
                },
                notesEn: {
                  0: '▲6七銀 does not take. It adds a defender to 6f and keeps the bishop line closed.',
                  1: '△6六歩 takes the pawn.',
                  2: '▲同角 takes with the bishop. Silver and rook stand behind it, so Sente can recapture after a trade.',
                  3: '△同角 trades bishops.',
                  4: '▲同銀 regains the bishop. The silver has come to the center with the rook behind it.',
                },
                comment:
                  '後手の速い攻めを、損をせずに受け止めました。銀が中央に出て、おたがいに角を一枚ずつ持っています。次は▲５八金と囲いを仕上げ、角を打たれる隙をなくします。',
                commentEn:
                  'Sente met the quick attack without losing anything. The silver stands in the center and each side holds a bishop. Next, finish the castle with ▲5八金 and leave no gap for a bishop drop.',
              },
              {
                kind: 'deviation',
                moves: '6f6e 2b8h+',
                punishNote: '▲同歩と取ると、６六の歩がどいて角の道が開きます。８八の角には守りがないので、△８八角成とただで取られます。',
                punishNoteEn: 'After ▲同歩 the pawn leaves 6f and the bishop line opens. Nothing protects the bishop on 8h, so △8八角成 takes it for free.',
                notes: {
                  0: '▲同歩。歩を取り返す自然な手に見えます。',
                  1: '△８八角成。角をただで取られ、できた馬（成った角）に桂と香も狙われています。',
                },
                notesEn: {
                  0: '▲同歩 looks like the natural recapture.',
                  1: '△8八角成 takes the bishop for nothing. The new horse, a promoted bishop, also threatens the knight and the lance.',
                },
                comment: '歩を取る前に、その歩がふさいでいた道を見ます。角が７七で守られているときなら、同じ▲同歩が正しい手になります。',
                commentEn:
                  'Before you take a pawn, see which line your own pawn was closing. With the bishop protected on 7g, the same ▲同歩 is the right move.',
              },
            ],
          },
        ],
      },
      {
        kind: 'alt',
        slip: [0, 4],
        moves: '6d6e 6f6e 2b8h+ 7i8h 6b6e 6h6e B*3c 6i7h',
        asks: {
          1: '玉も囲わずに攻めてきました。角には銀の守りがあります。落ち着いて歩に応じてください。',
          3: '角を取られました。飛車を６筋から動かさずに取り返すには、どの駒を使いますか？',
          5: '後手の飛車が歩を取りました。正面にいるあなたの駒を思い出してください。',
          7: '角が銀を狙っています。大きな得をしたあとです。駒を一つ寄せて、銀を守ってください。',
        },
        asksEn: {
          1: 'Gote attacks without castling. A silver protects your bishop. Answer the pawn calmly.',
          3: 'Your bishop was taken. Which piece recaptures without moving your rook off the sixth file?',
          5: 'Gote’s rook took the pawn. Remember which of your pieces stands straight ahead of it.',
          7: 'A bishop aims at your silver. You are far ahead, so bring one piece over to protect it.',
        },
        notes: {
          0: '△６五歩。飛車を回した直後に、もう歩をぶつけてきました。',
          1: '▲同歩と取ります。８八の角は７九の銀が守っているので、角の道が開いても大丈夫です。',
          2: '△８八角成と交換してきました。',
          3: '▲同銀。飛車は６八に残し、６筋の見張りを続けます。',
          4: '△同飛と、飛車で歩を取ってきました。',
          5: '▲同飛で飛車をただで取ります。６筋を見張っていた飛車が、まっすぐ届きました。',
          6: '△３三角。８八の銀を狙って角を打ってきました。',
          7: '▲７八金で銀を横から守ります。銀を取られても、金で取り返せます。',
        },
        notesEn: {
          0: '△6五歩 attacks right after the rook has moved over.',
          1: '▲同歩 captures. The silver on 7i protects the bishop on 8h, so the open line does no harm.',
          2: '△8八角成 trades bishops.',
          3: '▲同銀 recaptures. The rook stays on 6h and keeps watching the sixth file.',
          4: '△同飛 takes the pawn with the rook.',
          5: '▲同飛 takes the rook for free. The rook watching the file reaches straight up it.',
          6: '△3三角 drops a bishop that aims at the silver on 8h.',
          7: '▲7八金 protects the silver from the side. If the silver is taken, the gold takes back.',
        },
        comment: '玉も囲わない攻めは、落ち着いて取り返すだけで得になりました。先手は飛車一枚の得です。次は玉を右へ運び、囲ってから持った飛車を使います。',
        commentEn:
          'An attack without a castle failed against calm recaptures, and Sente is a rook ahead. Next, walk the king to the right, castle, and then use the extra rook.',
      },
    ],
  },
}
