import murataSilver from './branches/murata-silver.mjs'

export default {
  id: 'murata-system--basic',
  title: '村田システム：角の道を隠して、銀と角で攻める',
  titleEn: 'Murata System: Hide the Bishop Line, Attack with Silver and Bishop',
  myStrategy: 'murata',
  opponentStrategy: 'yagura',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '出だしの九手と、△４二角のあとに▲７六歩と開けて▲４六銀と出る考え方は、村田システムの解説（マイナビニュース https://news.mynavi.jp/article/20230314-2614751/ 、Wikipedia https://ja.wikipedia.org/wiki/村田システム ）で事実を確認。その先の手順、相手の応手、失敗例はこのアプリ用に組み立ててエンジンで検証。説明はすべて書き下ろし。',
  goalFormation: '守りは６九玉、７八金、６八銀。攻めは１一の馬と２五の飛車。銀を取り返し、敵陣に馬が残った形。',
  goalLabel: '馬を作り、銀を取り返す',
  ideas: [
    {
      ja: '角の道は、早く開ければよいとは限りません。相手の角が同じ道からどいたあとなら、自分の角だけが働きます。',
      en: 'Opening your bishop line early is not always best. Wait until their bishop has left the same diagonal, and only yours will use it.',
    },
    {
      ja: '相手の駒が動いたら、行き先だけでなく、どいたあとのマスを見ます。ふさがれていた道が開いているかもしれません。',
      en: 'When a piece moves, look at the square it left as well as the one it went to. A line may have opened there.',
    },
    {
      ja: '追われた銀は、下がる前に前を見ます。味方が支えるマスなら、進みながら逃げられます。',
      en: 'When your silver is chased, look forward before you go back. A square your own pieces protect is an escape too.',
    },
    {
      ja: '桂は引き返せません。跳ねる先を守る歩を、先に自分の歩で動かします。',
      en: 'A knight cannot go back. First use a pawn to move away the pawn that guards its landing square.',
    },
  ],
  goalSfen: 'ln1g2kn+B/1rs2b3/p1pppp1gp/6p2/7R1/2P1P4/PP1P1P2P/2GS5/LN1K1G1NL w SPsl3p 1',
  rootComment:
    '村田システムは、角の道を閉じたまま金と銀を組み、相手の角の位置を見てから道を開ける居飛車の戦法です。プロ棋士の村田顕弘さんが研究してまとめました。右の銀が攻めの先頭に立ち、相手が堅いときは桂も加わります。必ず勝てる作戦ではなく、正しく受けられれば互角に近い戦いです。急いで来る銀、早く道を止める歩への指し方も練習します。',
  rootCommentEn:
    'The Murata System is a Static Rook opening worked out by the professional Murata Akihiro. Sente keeps the bishop’s line closed while golds and silvers come out, and opens it when Gote’s bishop has moved aside. The right silver leads the attack, and the knight joins when Gote is solid. It does not win by force: against good defense the game stays close to even. You also practice against a fast silver and an early block.',
  line: {
    kind: 'main',
    moves: '2g2f 8c8d 3i4h 8d8e 6i7h 7a7b 7i6h 3c3d 5g5f',
    notes: {
      0: '▲２六歩と、飛車の前から始めます。角の道はまだ開けません。',
      2: '▲４八銀と、攻めの主役になる右の銀を動かします。',
      3: '△８五歩と、角の頭に向かって歩を伸ばしてきました。',
      4: '▲７八金と、８七を守ります。角は真ん前を守れません。',
      6: '▲６八銀と、左の銀も玉のそばへ上げます。',
      7: '△３四歩と、相手は角の道を開けました。',
      8: '▲５六歩と突きます。ここまでが村田システムの基本の形です。角の道は閉じたまま、銀が５七へ出られます。',
    },
    notesEn: {
      0: '▲2六歩 starts in front of the rook. The bishop’s line stays closed.',
      2: '▲4八銀 moves the right silver, which will lead the attack.',
      3: '△8五歩 runs toward the square in front of Sente’s bishop.',
      4: '▲7八金 guards 8g, because a bishop cannot protect the square straight ahead.',
      6: '▲6八銀 brings the left silver up beside the king.',
      7: '△3四歩 opens Gote’s bishop line.',
      8: '▲5六歩 completes the basic Murata shape. The bishop’s line is still closed, and a silver can come to 5g.',
    },
    asks: {
      4: '相手の歩が８筋を伸びてきました。角の前を守る駒を、角の隣へ。',
      8: '角の道は開けません。真ん中に、右の銀が出ていける場所を作ってください。',
    },
    asksEn: {
      4: 'Their pawn runs down the eighth file. Put a guard beside your bishop.',
      8: 'Leave the bishop line closed. Make room in the center for your right silver.',
    },
    branches: [
      {
        kind: 'main',
        moves: '4a3b 2f2e 2b3c',
        notes: {
          0: '△３二金と、２筋を守ります。',
          1: '▲２五歩と伸ばします。次の▲２四歩を見せて、相手の受けを決めさせます。',
          2: '△３三角と受けました。２四を角が守っています。',
        },
        notesEn: {
          0: '△3二金 guards the second file.',
          1: '▲2五歩 threatens to make contact next, so Gote has to choose a defense.',
          2: '△3三角 defends. The bishop now guards 2d.',
        },
        asks: {
          1: '相手の角を動かしたいところです。飛車の前の歩で、次の攻めを見せてください。',
        },
        asksEn: {
          1: 'You want their bishop to move. Show a threat with the pawn in front of your rook.',
        },
        branches: [
          {
            kind: 'main',
            moves: '4h5g 3a2b 5i6i 5a4a 3g3f',
            notes: {
              0: '▲５七銀と、右の銀を真ん中へ出します。',
              1: '△２二銀と、３三へ上がる準備をします。',
              2: '▲６九玉と、戦いになる右側から離れます。',
              3: '△４一玉と、後手も囲いに入ります。',
              4: '▲３六歩と、銀が通る道を作ります。あとで３五でぶつける歩です。',
            },
            notesEn: {
              0: '▲5七銀 brings the right silver to the center.',
              1: '△2二銀 prepares to come up to 3c.',
              2: '▲6九玉 moves away from the right, where the fight will be.',
              3: '△4一玉 heads for a castle too.',
              4: '▲3六歩 makes a road for the silver. This pawn will make contact on 3e later.',
            },
            asks: {
              0: '２筋はもう守られています。急がず、攻めの主役を一つ前へ。',
              2: '右側で戦うことになります。攻める前に一手、玉を安全なほうへ。',
            },
            asksEn: {
              0: 'The second file is guarded. Do not rush; move the star of your attack one step up.',
              2: 'The fight will be on the right. Spend one move and take your king the other way.',
            },
            branches: [
              murataSilver,
              {
                kind: 'alt',
                moves: '4c4d 7g7f 6a5b 4g4f 5b4c 2i3g 3c4b 4i5h 2b3c',
                notes: {
                  0: '△４四歩と、早いうちに角の道を止めました。金で支える時間があり、すぐには破れません。',
                  1: '▲７六歩と、ここで角の道を開けます。４四の歩が動けば、角が働きます。',
                  2: '△５二金と、守りの金を近づけます。',
                  3: '▲４六歩と、桂の前に道を作り始めます。',
                  4: '△４三金と、歩を支えました。',
                  5: '▲３七桂と跳ねます。次に４五へ跳ねれば、角のいる３三に当たります。',
                  6: '△４二角と引き、銀が上がる場所を空けました。',
                  7: '▲５八金と、右の金を玉に寄せます。攻める前に、すき間を減らします。',
                  8: '△３三銀と上がりました。',
                },
                notesEn: {
                  0: '△4四歩 blocks the bishop’s line early. Gote has time to protect the pawn, so there is no quick break.',
                  1: '▲7六歩 opens the bishop’s line now. The bishop will work as soon as the pawn on 4d moves.',
                  2: '△5二金 brings a gold closer.',
                  3: '▲4六歩 starts to clear the way for the knight.',
                  4: '△4三金 protects the pawn.',
                  5: '▲3七桂 comes out. A second jump to 4e would hit the bishop on 3c.',
                  6: '△4二角 makes room for the silver.',
                  7: '▲5八金 brings the right gold to the king and closes gaps before the attack.',
                  8: '△3三銀 comes up.',
                },
                asks: {
                  1: '相手は歩で道を止めました。それでも角の力は後で必要です。準備をしてください。',
                  3: '４筋で戦います。あとで桂の前を開ける役の歩を、準備してください。',
                  5: '銀と角だけでは足りません。まだ動いていない右の駒を、攻めに加えてください。',
                  7: '攻めを始める前に、一手だけ守りに使います。離れている金を玉のほうへ。',
                },
                asksEn: {
                  1: 'They blocked the line with a pawn. You will still need your bishop later, so get it ready.',
                  3: 'You will fight on the fourth file. Prepare the pawn that will later clear the way for your knight.',
                  5: 'Silver and bishop are not enough. Bring in a piece on the right that has not moved yet.',
                  7: 'Spend one move on defense before you attack. A gold is far from your king.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '4f4e 4d4e 3g4e',
                    notes: {
                      0: '▲４五歩とぶつけます。取られれば、４四の歩がいなくなって角の道が開きます。',
                      1: '△同歩と取りました。',
                      2: '▲同桂と跳ねます。３三の銀に、桂と角の両方が当たりました。',
                    },
                    notesEn: {
                      0: '▲4五歩 makes contact. If Gote takes, the pawn leaves 4d and the bishop’s line opens.',
                      1: '△同歩 takes.',
                      2: '▲同桂 jumps in. Knight and bishop now both aim at the silver on 3c.',
                    },
                    asks: {
                      0: '桂を跳ねる前に、その行き先を守っている歩を動かしてください。',
                      2: '歩を取り返しながら、攻めの駒を一枚、前へ出してください。',
                    },
                    asksEn: {
                      0: 'Before the knight jumps, make the pawn that guards its landing square move.',
                      2: 'Take the pawn back and bring an attacker forward with the same move.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '3c4d 5g4f 7b6a 3f3e 5c5d 3e3d',
                        notes: {
                          0: '△４四銀と前へ出ました。桂の当たりを外して、角の道も止める、いちばんよい受けです。',
                          1: '▲４六銀と、攻めの銀を足します。桂だけで急がず、枚数を増やします。',
                          2: '△６一銀と、守りの銀を玉のほうへ戻しました。',
                          3: '▲３五歩とぶつけます。４筋に続いて、戦う場所をもう一つ作ります。',
                          4: '△５四歩と、角を使えるようにしてきました。',
                          5: '▲３四歩と取り込みます。相手の銀の横に、歩の拠点ができました。',
                        },
                        notesEn: {
                          0: '△4四銀 steps forward, out of the knight’s reach and onto the bishop’s line. It is the best defense.',
                          1: '▲4六銀 adds the silver to the attack instead of rushing with the knight alone.',
                          2: '△6一銀 brings a silver back toward the king.',
                          3: '▲3五歩 makes contact on a second file.',
                          4: '△5四歩 gives the bishop on 4b some room.',
                          5: '▲3四歩 takes a pawn and leaves a strong pawn next to Gote’s silver.',
                        },
                        asks: {
                          1: '角の道がまた止まりました。桂だけでは足りません。攻めの駒を一枚増やしてください。',
                          3: '一か所では受けられてしまいます。銀の隣の筋でも、歩をぶつけてください。',
                          5: '相手はほかの所を指しました。ぶつけた歩で得をしてください。',
                        },
                        asksEn: {
                          1: 'Your bishop line is blocked again, and the knight cannot do it alone. Add one more attacker.',
                          3: 'One point of attack can be held. Start a second fight on the file beside your silver.',
                          5: 'They played somewhere else. Collect with the pawn you pushed.',
                        },
                        comment:
                          '歩を得して、銀と桂が相手の陣地のすぐ前に並びました。先手が指しやすい形ですが、勝負はこれからです。次は▲２四歩とぶつけ、飛車も攻めに加えます。',
                        commentEn:
                          'Sente has won a pawn, and silver and knight stand right outside Gote’s camp. Sente is better, but the game goes on. Next, ▲2四歩 brings the rook into the attack too.',
                      },
                      {
                        kind: 'alt',
                        moves: '3c2b P*4d 4c5d 4d4c+',
                        notes: {
                          0: '△２二銀と引きました。角の道から外れたので、これは大きな間違いです。△４四銀と前へ出るべきでした。',
                          1: '▲４四歩と、金のすぐ前に打ちます。後ろの角が支えています。',
                          2: '△５四金と逃げました。',
                          3: '▲４三歩成と、と金（成った歩）を作ります。角と金の両方に当たっています。',
                        },
                        notesEn: {
                          0: '△2二銀 retreats and leaves the bishop’s line. That is a big mistake; stepping up with △4四銀 was right.',
                          1: '▲4四歩 is dropped right in front of the gold, with the bishop behind it.',
                          2: '△5四金 runs.',
                          3: '▲4三歩成 makes a tokin, a promoted pawn, that attacks both the bishop and a gold.',
                        },
                        asks: {
                          1: '角の道が通りました。角に支えられるマスへ安い駒を打って、金を困らせてください。',
                          3: '金がどいて、歩の前が空きました。もう一歩で、二枚の駒に当たります。',
                        },
                        asksEn: {
                          1: 'Your bishop line is open. Drop a cheap piece where the bishop supports it, and trouble the gold.',
                          3: 'The gold has left the square in front of your pawn. One more step hits two pieces.',
                        },
                        slip: true,
                        comment: 'と金が角と金を同時に狙い、桂と角も後ろに控えています。先手がはっきり優勢です。次は３二の金か４二の角を取ります。',
                        commentEn:
                          'The tokin attacks bishop and gold at once, with knight and bishop behind it. That is a clear advantage. Next, take the gold on 3b or the bishop on 4b.',
                      },
                    ],
                  },
                  {
                    kind: 'deviation',
                    moves: '3g4e 4d4e 4f4e',
                    notes: {
                      0: '▲４五桂と、歩を突かずに先に跳ねました。',
                      1: '△同歩と、桂をただ同然で取られました。',
                      2: '▲同歩と取り返しても、取れたのは歩一枚です。',
                    },
                    notesEn: {
                      0: '▲4五桂 jumps without pushing the pawn first.',
                      1: '△同歩 takes the knight.',
                      2: '▲同歩 takes back, but it is only a pawn.',
                    },
                    punishNote: '桂は前にしか進めず、引き返せません。跳ねる先を守る歩を先に動かせば、同じ桂が攻めの主役になります。',
                    punishNoteEn: 'A knight cannot step back. Move the pawn that guards its landing square first, and the same jump becomes a real attack.',
                  },
                ],
              },
            ],
          },
          {
            kind: 'deviation',
            slip: [2],
            moves: '2e2d 2c2d 2h2d 3c2d',
            notes: {
              0: '▲２四歩と、銀を待たずにぶつけました。',
              1: '△同歩。３三の角が歩を守るので、先手の飛車は取り返しにくくなりました。',
              2: '▲同飛。歩を取り返しましたが、飛車が角の利きに入りました。',
              3: '△同角。３三の角で飛車を取られました。',
            },
            notesEn: {
              0: '▲2四歩 makes contact without waiting for the silver.',
              1: '△同歩 takes on 2d. The bishop on 3c covers the pawn, so the rook cannot take it safely.',
              2: '▲同飛 regains the pawn but puts the rook on the bishop’s diagonal.',
              3: '△同角 takes the rook with the bishop from 3c.',
            },
            punishNote: '２四は、３三の角が斜めに守っていました。相手の角がいる間は、２筋を急がず、銀を前へ出します。',
            punishNoteEn: 'The bishop on 3c guards 2d along the diagonal. While it stands there, leave the second file alone and bring your silver out.',
          },
        ],
      },
      {
        kind: 'alt',
        moves: '7b8c 4h5g 8c7d 7g7f',
        notes: {
          0: '△８三銀と、銀で急いで攻めてきました。角の頭を狙う作戦です。',
          1: '▲５七銀と、いつもの形を続けます。',
          2: '△７四銀と出ました。次に△７五銀と近づく狙いです。',
          3: '▲７六歩と、ここで角の道を開けます。△７五銀なら歩で取れます。',
        },
        notesEn: {
          0: '△8三銀 hurries a silver toward the square in front of Sente’s bishop.',
          1: '▲5七銀 continues the usual setup.',
          2: '△7四銀 comes out and wants to go to 7e next.',
          3: '▲7六歩 opens the bishop’s line right now. If the silver goes to 7e, the pawn takes it.',
        },
        asks: {
          1: '銀が一枚出てきただけです。右の銀を真ん中へ出してください。',
          3: '急いで来る相手には、待たずに角を働かせます。銀が近づくマスも、同じ手で守れます。',
        },
        asksEn: {
          1: 'It is only one silver so far. Bring your right silver to the center.',
          3: 'Against a fast attack, wake your bishop now. The same move guards the square the silver wants.',
        },
        branches: [
          {
            kind: 'main',
            moves: '2b8h+ 7h8h 3a2b 6h7g 2b3c 8h7h',
            notes: {
              0: '△８八角成と、角を交換してきました。後手のよい指し方です。',
              1: '▲同金と取り返します。形は少し乱れますが、すぐに直せます。',
              2: '△２二銀と、自分も形を整えます。',
              3: '▲７七銀と上がり、角のいた場所と８筋を守ります。',
              4: '△３三銀と上がりました。',
              5: '▲７八金と、金を元の場所へ戻します。左の守りが整いました。',
            },
            notesEn: {
              0: '△8八角成 trades bishops. That is a good choice for Gote.',
              1: '▲同金 takes back. The shape is a little loose but easy to repair.',
              2: '△2二銀 tidies up.',
              3: '▲7七銀 guards the eighth file and covers the space the bishop left.',
              4: '△3三銀 comes up.',
              5: '▲7八金 puts the gold back, and the left side is in order.',
            },
            asks: {
              1: '角を取り返してください。',
              3: '角がいなくなって、左が薄くなりました。銀で支えてください。',
              5: '離れた金を、銀のすぐ後ろへ戻してください。',
            },
            asksEn: {
              1: 'Take the bishop back.',
              3: 'With the bishop gone, your left side is thin. Support it with a silver.',
              5: 'Put the stray gold back right behind the silver.',
            },
            comment: 'ほぼ互角の戦いです。急いで来た銀を止めて、守りの形ができました。おたがいに角を持っているので、駒の後ろにすき間を作らないように組みます。',
            commentEn:
              'The game is about even. The fast silver has been stopped and the defense stands. Both sides hold a bishop, so build without leaving gaps behind your pieces.',
          },
          {
            kind: 'alt',
            moves: '7d7e 7f7e 2b8h+ 7h8h 3a2b 7e7d 7c7d B*5e',
            notes: {
              0: '△７五銀と進みましたが、大きな間違いです。歩の真正面に出てしまいました。',
              1: '▲同歩と、銀を取ります。',
              2: '△８八角成と、角を取ってきました。',
              3: '▲同金と取り返します。銀一枚の得です。',
              4: '△２二銀と、角を打たれる所を守りました。',
              5: '▲７四歩とぶつけます。相手が取れば、７三が空きます。',
              6: '△同歩と取りました。',
              7: '▲５五角と打ちます。８二の飛車と２二の銀の両取りです。',
            },
            notesEn: {
              0: '△7五銀 goes on, and that is a big mistake: it steps right in front of a pawn.',
              1: '▲同歩 takes the silver.',
              2: '△8八角成 takes the bishop.',
              3: '▲同金 takes back. Sente is a silver ahead.',
              4: '△2二銀 covers a square where a bishop could land.',
              5: '▲7四歩 makes contact. If Gote takes, 7c becomes empty.',
              6: '△同歩 takes.',
              7: '▲5五角 is a fork: it attacks the rook on 8b and the silver on 2b.',
            },
            asks: {
              1: '相手の銀は守られていますか。値段の安い駒で取ってください。',
              3: '角を取り返して、銀の得を守ってください。',
              5: '前へ出た歩をもう一つ進めて、相手の飛車の近くに穴を作ってください。',
              7: '斜めの道が二本空きました。角を打って、二枚を同時に狙ってください。',
            },
            asksEn: {
              1: 'Is that silver protected? Take it with your cheapest piece.',
              3: 'Take the bishop back and keep your extra silver.',
              5: 'Push your advanced pawn once more and make a hole near their rook.',
              7: 'Two diagonals are open. Drop your bishop where it attacks two pieces at once.',
            },
            slip: true,
            comment: '銀を得したうえに、飛車と銀の両取りがかかりました。先手が大きく優勢です。相手が角を打って受けたら、交換して攻めを続けます。',
            commentEn: 'Sente is a silver ahead and forks rook and silver. That is a big advantage. If Gote blocks with a bishop, trade it and keep attacking.',
          },
        ],
      },
    ],
  },
}
