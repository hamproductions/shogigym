export default {
  id: 'shikenbisha-vs-kakugawari-bougin--gote',
  title: '後手四間飛車対角交換棒銀：４筋から攻めて銀を取る',
  titleEn: 'Gote Fourth File Rook vs Bishop-Exchange Climbing Silver: Attack Elsewhere, Win the Silver',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'bougin',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '角交換棒銀と四間飛車の基本形をもとに、やねうら王の新ペタショック定跡（MIT）の候補手とエンジン検証で本線、２筋の歩の連打、各変化を構成。解説はこのアプリのために書き下ろし。',
  goalFormation:
    '角交換のあと、後手は４筋の歩を交換して飛車を４六へ出し、歩で追われたら７六へ横に動いて歩を得する。３三銀で２筋を守り、１五から２四へ出た先手銀には、２七歩と２六歩の連打で飛車の支えを切り、２四で銀を取る。',
  goalLabel: '飛車を４筋から７六へ使い、棒銀の銀を取る',
  ideas: [
    {
      ja: '相手が片側で銀に何手も使っていたら、反対に手がかかっていない筋を探して歩をぶつけます。攻めの準備が終わる前に、守りの遅れた場所で戦いを始められます。',
      en: 'When they spend several moves on a silver on one side, find a file they have not looked after and make contact there. You start the fight where they are late, before their attack is ready.',
    },
    {
      ja: '飛車が歩で追われたら、下がる前に横を見ます。同じ段に守られていない歩があれば、逃げながら歩を取れます。守られているかどうかは、必ず先に確かめます。',
      en: 'When a pawn chases your rook, look sideways before you retreat. If an unprotected pawn stands on the same rank, you can escape and take it. Always check first that nothing protects it.',
    },
    {
      ja: '前へ出た銀が後ろの飛車に支えられていたら、飛車の前に歩を打って支えを切ります。歩で飛車を動かし続ければ、銀はひとりぼっちになって取れます。',
      en: 'When an advanced silver is supported by the rook behind it, drop pawns in front of that rook to cut the support. Keep the rook moving with pawns and the silver is left alone, ready to be taken.',
    },
    {
      ja: '打たれた駒が飛車に当たったら、逃げる前に、その駒の置かれた場所へ自分の利きがないか確かめます。慌てて打った駒は、ただで取れることがあります。',
      en: 'When a dropped piece attacks your rook, first check whether you control the square it landed on. A hasty drop can sometimes be captured for nothing.',
    },
  ],
  goalSfen: 'lnsg1g1nl/2k6/1ppp5/p3p1psp/9/P1r4p1/1P1PPPP1P/1S1KG2R1/LN1G3NL b B2Pbsp 1',
  rootComment:
    '先手はすぐに角を交換し、右の銀を２筋からぐんぐん前へ出してきます。角交換棒銀という攻め方です。後手は飛車を４筋へ回し、先手が銀に手をかけている間に、４筋から先に攻めます。二人とも角を持っているので、急に打たれる角にも気をつけてください。',
  rootCommentEn:
    'Sente trades bishops at once and then marches the right silver up the second file. This is Bishop-Exchange Climbing Silver. Gote moves the rook to the fourth file and strikes there first, while Sente is busy with the silver. Both sides hold a bishop, so watch out for sudden bishop drops.',
  line: {
    moves: '7g7f 3c3d 2g2f 8b4b 8h2b+ 3a2b',
    asks: {
      5: '取り返せる駒は二つあります。攻めに使いたい大駒を、今の筋に残せる方を選んでください。',
    },
    asksEn: {
      5: 'Two pieces can recapture. Choose the one that lets your big attacking piece stay on its file.',
    },
    notes: {
      1: '△３四歩で角の道を開けます。先手の角と向かい合うので、いつ交換されてもよい心構えでいます。',
      3: '△４二飛で飛車を４筋へ回します。角の道は閉じず、交換を怖がらない指し方です。',
      4: '▲２二角成。先手から角を交換してきました。成った角は馬といいます。すぐに取り返す番です。',
      5: '△同銀と銀で取ります。飛車で取ると４筋から離れますが、銀なら飛車は攻めの筋に残れます。',
    },
    notesEn: {
      1: '△3四歩 opens the bishop’s path. It now faces Sente’s bishop, so Gote is ready for a trade at any time.',
      3: '△4二飛 moves the rook to the fourth file. Gote leaves the bishop’s path open and does not fear the trade.',
      4: '▲2二角成 trades bishops. The promoted bishop is called a horse, and Gote must take it back at once.',
      5: '△同銀 uses the silver. Taking with the rook would pull it off the fourth file; now the rook stays where it attacks.',
    },
    branches: [
      {
        kind: 'main',
        moves: '3i3h 9c9d 9g9f 4c4d 2f2e 5a6b 3h2g 5c5d 2g2f 4d4e 4i5h 6b7b 7i8h 4e4f',
        asks: {
          3: '角はもう盤の上にいないので、角の道をふさぐ心配がありません。大駒が前へ出られるように、準備を始めてください。',
          5: '先手の攻めは２筋から来ます。いちばん大事な駒を、今のうちにどちら側へ動かしますか？',
          13: '先手は銀と金に手をかけました。まだ手が回っていない筋で、先に戦いを始めてください。',
        },
        asksEn: {
          3: 'The bishops are off the board, so there is no bishop line to block. Start preparing the way forward for your big piece.',
          5: 'The attack will come on the second file. Which way should your most valuable piece go while there is time?',
          13: 'Sente has spent moves on silvers and a gold. Start the fight first, on the file that has not been looked after.',
        },
        notes: {
          0: '▲３八銀。この銀を２筋から前へ出していくのが、先手の「棒銀」です。',
          1: '△９四歩。端の歩を一つ突いて、あとで玉が逃げられる場所を作っておきます。',
          3: '△４四歩。飛車の前の歩を伸ばします。４筋で歩を交換できれば、飛車が一気に前へ出られます。',
          4: '▲２五歩。２六を空けて、銀が上がってくる道を作りました。',
          5: '△６二玉。先手は２筋から攻めてくるので、玉は遠い側へ歩き始めます。',
          7: '△５四歩。５五に歩を利かせて、先手が角を打てる場所を一つ減らします。',
          8: '▲２六銀。銀が飛車の前まで来ました。ここから２筋を破りに来ます。',
          9: '△４五歩。銀が攻めてくる前に、こちらから４筋で動く準備をします。',
          10: '▲５八金。中央を守りながら、４七にも金を利かせました。',
          11: '△７二玉。もう一歩離れておくと、大駒どうしの戦いになっても玉が狙われにくくなります。',
          12: '▲８八銀。角がいなくなった左側を守りました。その分、４筋には手が足りていません。',
          13: '△４六歩とぶつけます。先手が左側に一手使った直後が狙い目です。▲同歩なら△同飛と前へ出られます。',
        },
        notesEn: {
          0: '▲3八銀 is the first step of Climbing Silver: this piece will march up the second file.',
          1: '△9四歩 moves the edge pawn once, making a square where the king can escape later.',
          3: '△4四歩 advances the pawn in front of the rook. If it can be traded, the rook comes forward in one jump.',
          4: '▲2五歩 empties 2f, clearing the way for the silver.',
          5: '△6二玉 starts the king toward the far side, because Sente will attack on the second file.',
          7: '△5四歩 covers 5e with a pawn, taking away one square where Sente could drop the bishop.',
          8: '▲2六銀 puts the silver in front of the rook. From here Sente will try to break the second file.',
          9: '△4五歩 gets ready to act on the fourth file before the silver attacks.',
          10: '▲5八金 guards the center and also covers 4g.',
          11: '△7二玉 takes one more step away, so the king is harder to hit when the big pieces start fighting.',
          12: '▲8八銀 guards the left side now that the bishop is gone. That leaves too little on the fourth file.',
          13: '△4六歩 makes contact right after Sente spent a move on the left. After ▲同歩 △同飛 the rook jumps forward.',
        },
        branches: [
          {
            kind: 'main',
            moves: '4g4f 4b4f',
            asks: {
              1: '歩を取り返しながら、前に出た銀へ横から当たりをつけてください。',
            },
            asksEn: {
              1: 'Take the pawn back and hit the advanced silver from the side at the same time.',
            },
            notes: {
              1: '△同飛。同じ段の２六の銀と７六の歩に当たります。銀は２八の飛車に守られていますが、７六の歩は守られていません。',
            },
            notesEn: {
              1: '△同飛 looks along the rank at the silver on 2f and the pawn on 7f. The rook on 2h protects the silver, but nothing protects the pawn.',
            },
            branches: [
              {
                kind: 'main',
                moves: 'P*4g',
                notes: {
                  0: '▲４七歩。歩で飛車を追いながら、４筋の入口をふさぎました。',
                },
                notesEn: {
                  0: '▲4七歩 chases the rook with a pawn and closes the entrance on the fourth file.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '4f7f 5i6h',
                    asks: {
                      0: '歩で追われました。後ろへ下がる前に横を見て、守りのない駒を取りながら逃げてください。',
                    },
                    asksEn: {
                      0: 'A pawn chases you. Before stepping back, look sideways and escape by taking something that nobody protects.',
                    },
                    notes: {
                      0: '△７六飛。横へ逃げながら、守りのない歩を取りました。逃げる手がそのまま得になっています。',
                      1: '▲６八玉。近くに来た飛車に備えて、玉が金のそばへ寄りました。',
                    },
                    notesEn: {
                      0: '△7六飛 slides sideways and takes an unprotected pawn, so the escape itself wins something.',
                      1: '▲6八玉 brings the king close to the golds, because the rook has come near.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '2b3c 2f1e 1c1d 2e2d 2c2d 1e2d P*2g 2h2g P*2f 2g2h 3c2d',
                        asks: {
                          0: '飛車は十分に働きました。次は棒銀が攻めてきます。突破されそうな筋に、守りを一枚足してください。',
                          2: '銀が端へ出てきました。いちばん安い駒で、早く行き先を決めさせてください。',
                          6: '前に出た銀は、後ろの飛車に支えられています。いちばん安い駒を使って、その飛車を近くへ呼び出してください。',
                          8: 'もう一度、安い駒で飛車に当てます。横から自分の大駒が守ってくれる場所を選んでください。',
                          10: '銀を支える駒がなくなりました。攻めの主役を片づけてください。',
                        },
                        asksEn: {
                          0: 'Your rook has done its work. Next comes Climbing Silver. Add a guard to the file where Sente wants to break through.',
                          2: 'The silver has gone to the edge. Use your cheapest piece to make it decide where to go.',
                          6: 'The advanced silver leans on the rook behind it. Use your cheapest piece to call that rook forward.',
                          8: 'Hit the rook with a cheap piece once more. Choose a square that your own big piece protects from the side.',
                          10: 'Nothing supports the silver any more. Remove Sente’s main attacker.',
                        },
                        notes: {
                          0: '△３三銀で２四に利かせます。棒銀が攻めてくる入口を、先に守りました。',
                          1: '▲１五銀。端から２四へ入ろうとしています。',
                          2: '△１四歩。歩で銀に当てて、先手に考える時間を与えません。',
                          3: '▲２四歩。銀を逃がさず、先に歩をぶつけてきました。',
                          4: '△同歩。歩が成り込むのを防ぎ、連打に使う歩も一枚手に入りました。',
                          5: '▲同銀。銀が２八の飛車に支えられて、２四まで来ました。',
                          6: '△２七歩。歩を一枚渡して、飛車を近くへ呼びます。次の歩で、もう一度飛車に当てるためです。',
                          7: '▲同飛。歩が飛車に当たっていたので、取るのが自然です。',
                          8: '△２六歩。飛車に当てながら、飛車と銀の間を歩でさえぎります。７六の飛車が横からこの歩を守っています。',
                          9: '▲２八飛。飛車は逃げましたが、２四の銀はひとりぼっちになりました。',
                          10: '△２四銀。支えのなくなった銀を、ただで取りました。',
                        },
                        notesEn: {
                          0: '△3三銀 covers 2d, guarding the entrance Climbing Silver is aiming for.',
                          1: '▲1五銀 wants to enter on 2d from the edge.',
                          2: '△1四歩 attacks the silver with a pawn and gives Sente no time to prepare.',
                          3: '▲2四歩 leaves the silver where it is and pushes the pawn first.',
                          4: '△同歩 stops the pawn from promoting. It also puts one more pawn in hand for the next trick.',
                          5: '▲同銀 brings the silver to 2d, supported by the rook on 2h.',
                          6: '△2七歩 gives up a pawn to call the rook closer, so that the next pawn can hit it again.',
                          7: '▲同飛 is natural, because the pawn was attacking the rook.',
                          8: '△2六歩 attacks the rook and cuts it off from the silver. Gote’s rook on 7f protects this pawn from the side.',
                          9: '▲2八飛 saves the rook, but the silver on 2d is now alone.',
                          10: '△2四銀 takes the unsupported silver for nothing.',
                        },
                        comment:
                          '棒銀の主役が盤から消え、後手は銀を一枚得しました。飛車も７六で働いています。次に▲７七銀と飛車を追われたら、△７四飛と引いて安全な所から攻め直します。',
                        commentEn:
                          'Sente’s main attacker is off the board and Gote is a silver ahead, with an active rook on 7f. If ▲7七銀 chases the rook next, pull back with △7四飛 and attack again from a safe distance.',
                      },
                      {
                        kind: 'deviation',
                        moves: '7f9f 9i9f',
                        notes: {
                          1: '▲同香で、飛車を歩一枚と交換してしまいました。',
                        },
                        notesEn: {
                          1: '▲同香 takes the rook. Gote got only a pawn for it.',
                        },
                        punishNote: '△９六飛で歩は取れますが、後ろの９九に香がいます。７六の歩と違って、この歩は守られていました。',
                        punishNoteEn: 'The rook can take the pawn on 9f, but the lance on 9i stands behind it. Unlike the pawn on 7f, this one was protected.',
                        comment: '取れる歩を見つけたら、取り返してくる駒がいないかを先に見ます。香は遠くからまっすぐ利くので、見落としやすい駒です。',
                        commentEn:
                          'Before taking a pawn, first look for the piece that would take back. A lance works from far away in a straight line, so it is easy to miss.',
                      },
                    ],
                  },
                  {
                    kind: 'deviation',
                    moves: '4f2f 2h2f',
                    notes: {
                      1: '▲同飛と取り返されました。銀一枚のために、飛車を失っています。',
                    },
                    notesEn: {
                      1: '▲同飛 recaptures. Gote has lost a rook for a single silver.',
                    },
                    punishNote: '△２六飛で銀は取れますが、後ろで２八の飛車が見張っています。取り返されて、大きな損になります。',
                    punishNoteEn:
                      'The rook can take the silver, but the rook on 2h stands guard behind it. After the recapture Gote has lost far more than was won.',
                    comment: '取る前に、その駒を後ろから守っている駒を見ます。同じ段でも、７六の歩には守りがありませんでした。',
                    commentEn: 'Before capturing, look for the piece that guards from behind. On the same rank, the pawn on 7f had no protection at all.',
                  },
                ],
              },
              {
                kind: 'alt',
                slip: true,
                moves: 'B*6d 6c6d P*4g 4f7f',
                asks: {
                  1: '角で大駒を狙われました。逃げる前に、打たれた駒が置かれた場所をよく見てください。',
                  3: '今度は歩に追われました。後ろではなく横を見て、もう一つ得をしてください。',
                },
                asksEn: {
                  1: 'A bishop attacks your big piece. Before running, take a good look at the square where that bishop landed.',
                  3: 'Now a pawn chases you. Look sideways instead of back, and gain something more.',
                },
                notes: {
                  0: '▲６四角。飛車に当てる強そうな手ですが、そこは６三の歩のすぐ前です。先手の失敗です。',
                  1: '△同歩で角をただで取りました。飛車への当たりも消えています。',
                  2: '▲４七歩。今度は歩で飛車を追ってきました。',
                  3: '△７六飛。横へ逃げながら、守りのない歩も取りました。',
                },
                notesEn: {
                  0: '▲6四角 attacks the rook and looks strong, but it lands right in front of the pawn on 6c. That is a mistake.',
                  1: '△同歩 takes the bishop for nothing, and the rook is no longer attacked.',
                  2: '▲4七歩 now chases the rook with a pawn.',
                  3: '△7六飛 slides sideways and takes an unprotected pawn as well.',
                },
                comment: '後手は角を一枚得して、持ち角が二枚になりました。次は△３三角と打ち、遠くから先手陣を狙います。',
                commentEn: 'Gote is a bishop ahead and holds two of them. Next, △3三角 can aim at Sente’s camp from far away.',
              },
            ],
          },
          {
            kind: 'alt',
            slip: true,
            moves: '2f1e 4f4g+ 2e2d 4g5h 6i5h 2c2d',
            asks: {
              1: '先手は、ぶつかった歩を放っておきました。守りに回る前に、攻めを一歩進めてください。',
              3: 'おたがいの攻めがぶつかりました。先に大きな駒を取れる手を探してください。',
              5: '得をしました。今度は、入られそうな所を落ち着いて止めてください。',
            },
            asksEn: {
              1: 'Sente ignored the pawn contact. Before thinking of defense, take your attack one step further.',
              3: 'Both attacks are under way. Find the move that wins something big first.',
              5: 'You are ahead now. Calmly stop the place where Sente is about to break in.',
            },
            notes: {
              0: '▲１五銀。４筋の歩を放って、２筋を急いで破りに来ました。先手の失敗です。',
              1: '△４七歩成。成った歩は「と金」といい、金と同じ動きをします。もう５八の金に当たっています。',
              2: '▲２四歩。先手も自分の攻めを続けます。',
              3: '△５八と。と金を金と交換します。取り返されても渡すのは歩一枚なので、大きな得です。',
              4: '▲同金と取り返しましたが、先手は金を一枚失いました。',
              5: '△２四歩と歩を取り、守りに戻ります。４筋には先手の歩がいないので、飛車の道は奥まで通ったままです。',
            },
            notesEn: {
              0: '▲1五銀 leaves the fourth file alone and rushes at the second file. That is a mistake.',
              1: '△4七歩成 makes a promoted pawn, called a tokin, which moves like a gold. It already attacks the gold on 5h.',
              2: '▲2四歩 goes on with Sente’s own attack.',
              3: '△5八と trades the tokin for a gold. When Sente recaptures, all they get is a pawn, so this is a big gain.',
              4: '▲同金 recaptures, but Sente is a gold down.',
              5: '△2四歩 takes the pawn and goes back to defend. Sente has no pawn on the fourth file, so the rook’s path stays open all the way.',
            },
            comment: '後手は歩と引きかえに金を取りました。先手の攻めは止まり、こちらの飛車の道は開いています。次は△４七歩と打って、４筋の攻めを重ねます。',
            commentEn:
              'Gote won a gold for a pawn. Sente’s attack has been stopped while Gote’s rook has an open road. Next, △4七歩 adds to the attack on the fourth file.',
          },
        ],
      },
      {
        kind: 'alt',
        slip: [0, 2],
        moves: 'B*6e 7a7b 6e4c+ 4b4c',
        asks: {
          1: '打たれた角は、二つの歩を狙っています。片方はもう守られています。守りのない方を助けてください。',
          3: '敵の駒が成って飛び込んできました。その場所を最初から守っていた味方を思い出してください。',
        },
        asksEn: {
          1: 'The dropped bishop attacks two pawns. One of them is already protected. Help the one that is not.',
          3: 'The enemy piece promoted and jumped in. Remember which of your pieces was guarding that square all along.',
        },
        notes: {
          0: '▲６五角。４三と８三の歩を同時に狙う、びっくりする手です。どちらかで成るつもりです。',
          1: '△７二銀で８三を守ります。４三は４二の飛車が守っているので、これで両方とも受かりました。',
          2: '▲４三角成。それでも成ってきました。先手の失敗です。',
          3: '△同飛で馬を取りました。先手が得たのは歩一枚だけです。',
        },
        notesEn: {
          0: '▲6五角 is a surprise that attacks the pawns on 4c and 8c at once. Sente hopes to promote on one of them.',
          1: '△7二銀 guards 8c. The rook on 4b already guards 4c, so both threats are met.',
          2: '▲4三角成 promotes anyway. That is a mistake.',
          3: '△同飛 takes the horse. All Sente got was one pawn.',
        },
        comment: '後手は歩一枚で角を取りました。次は△３三銀と上がって形を整え、二枚の持ち角を打つ場所をゆっくり探します。',
        commentEn: 'Gote won a bishop for one pawn. Next, tidy up with △3三銀 and look without hurry for squares where the two bishops in hand can be dropped.',
      },
    ],
  },
}
