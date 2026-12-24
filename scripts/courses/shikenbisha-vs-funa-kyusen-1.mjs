export default {
  id: 'shikenbisha-vs-funa-kyusen--1',
  title: '四間飛車対舟囲い急戦：相手が開けた８筋で反撃する',
  titleEn: 'Fourth File Rook vs Boat Castle Rapid Attack: Hit Back on the File They Opened',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'funa-kyusen',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '四間飛車と舟囲い急戦の基本形をもとに、序盤の候補手はやねうら王の新ペタショック定跡（MIT）を参照。５筋の接触と銀の取り返しはエンジンで検証して独自に構成し、解説は書き下ろし。',
  goalFormation:
    '先手は玉２八・銀３八の美濃囲いを保ち、銀５六と歩５五で中央を押さえる。相手が開いた８筋へ飛車を回し、８五の歩を先頭に逆に攻める。後手の攻めの銀は５三まで引いている。',
  goalLabel: '８筋へ飛車を回して逆に攻める',
  ideas: [
    {
      ja: '相手の銀が、閉じている自分の角道の先に入ったら、道をふさいでいる歩を突きます。歩を一つ進めるだけの手が、銀取りになって手番を取れます。',
      en: 'When their silver steps onto the far end of your closed bishop line, push the pawn that closes it. A simple pawn move now attacks the silver and they must respond.',
    },
    {
      ja: '角の利きが相手の銀に届いても、すぐには取りません。その銀の後ろに相手の角がいないかを先に見ます。守られた銀を角で取ると、大きな損になります。',
      en: 'When your bishop reaches their silver, do not take it at once. First look whether their own bishop stands behind it. Taking a protected silver with your bishop loses far more than it wins.',
    },
    {
      ja: '中央の攻めが止まると、相手は飛車の前の歩に切り替えてきます。歩で取り返して角を持ち場に残せば、角が見張っている限り飛車は出てこられません。',
      en: 'When their attack in the center stalls, expect them to switch to the pawn in front of their rook. Take it back with a pawn and leave the bishop at its post, because the rook cannot come out while the bishop watches.',
    },
    {
      ja: '相手が歩を交換して開いた筋は、こちらの飛車も使えます。相手の攻めが止まったら、飛車を正面に回して同じ筋から攻め返します。',
      en: 'A file they opened with a pawn trade is open for your rook too. Once their attack stops, move your rook in front of theirs and strike back on the same file.',
    },
  ],
  goalSfen: 'ln3gsnl/1r3gkb1/p2psp1pp/2p3p2/1P1PP4/2P1S4/P1B2PPPP/1R4SK1/LN1G1G1NL w Pp 1',
  rootComment:
    '相手は玉を簡単に囲い、銀をどんどん前へ出して早く攻めてきます。玉を小さく囲うこの形を「舟囲い」といいます。先手は飛車を左へ回し、玉を右に囲って待ちます。相手の銀が角の斜めの線に入った時が反撃の合図です。最後は、相手が開いた８筋を逆に使って攻めます。',
  rootCommentEn:
    'Gote builds a small, quick castle called the Boat castle and sends a silver forward at once. Sente swings the rook to the left, castles on the right and waits. When Gote’s silver steps onto the diagonal of Sente’s bishop, it is time to hit back. In the end Sente turns the file that Gote opened into a road for a counterattack.',
  line: {
    moves: '7g7f 3c3d 6g6f 8c8d 7i7h 8d8e 8h7g',
    notes: {
      0: '▲７六歩。角の斜めの道を開けます。この角は、最後まで守りと反撃の主役です。',
      2: '▲６六歩で角交換を避け、囲う時間を作ります。',
      4: '▲７八銀は７七を支え、角がそこへ上がる準備になります。後で中央にも出られます。',
      6: '▲７七角で８六に利かせます。△８六歩▲同歩△同飛と来れば、角で飛車を取れます。',
    },
    notesEn: {
      0: '▲7六歩 opens the bishop’s diagonal. This bishop leads both the defense and the counterattack.',
      2: '▲6六歩 avoids the bishop trade and gains time to castle.',
      4: '▲7八銀 supports 7g for the bishop and can later move toward the center.',
      6: '▲7七角 covers 8f. After △8六歩 ▲同歩 △同飛, the bishop could take the rook.',
    },
    asks: {
      6: '８五まで来た歩が、次は８六でぶつかってきます。そのマスに利きを足す手はどれですか？',
    },
    asksEn: {
      6: 'Gote has advanced the rook’s pawn and wants to trade it next. How do you prepare for that?',
    },
    branches: [
      {
        kind: 'main',
        moves: '7a6b 2h6h 5a4b 5i4h 4b3b 4h3h 5c5d 3h2h 6a5b 3i3h 6b5c 7h6g 5c4d 6f6e 5d5e 5g5f 5e5f',
        notes: {
          1: '▲６八飛で６六の歩を支えます。飛車が左へ回ったので、玉は右側へ囲えます。',
          3: '▲４八玉。飛車が左へ動いて右側が空いたので、玉はそちらへ逃がします。',
          4: '△３二玉まで寄っただけの舟囲いは、手数が短い代わりに横からの攻めに弱い囲いです。',
          5: '▲３八玉。もう一歩で、銀と金に横を守ってもらえる場所に着きます。',
          7: '▲２八玉で、戦いの中心から玉を離しました。',
          9: '▲３八銀で「美濃囲い」の形ができました。攻められる前に、玉の横を守れています。',
          10: '△５三銀は、囲いに使わない銀を攻めに回す急戦の動きです。',
          11: '▲６七銀で５六、６六、７六に利かせます。後手がどの歩にぶつけても、銀で取り返せる形です。',
          12: '△４四銀は５五や３五へ出る手を見せますが、後手自身の角の前をふさぎました。',
          13: '▲６五歩で７七の角が４四の銀に当たります。銀が動けば、今度は２二の角まで届きます。',
          14: '△５五歩は角の利きを止め、５筋で前へ出る手です。',
          15: '▲５六歩とぶつけます。５五の歩がいなくなれば、角の斜めの線がまた４四まで通ります。',
          16: '△同歩で５五が空き、角が再び銀に当たりました。',
        },
        notesEn: {
          1: '▲6八飛 supports the pawn on 6f and leaves the right side for the king.',
          3: '▲4八玉. The rook went left, so the king heads for the empty right side.',
          4: '△3二玉 heads for the Boat castle, which is quick to build but weak against attacks along the ranks.',
          5: '▲3八玉. One more step and a silver and a gold can guard the king’s side.',
          7: '▲2八玉 takes the king away from the center of the fight.',
          9: '▲3八銀 builds the frame of the Mino castle. The king’s side is covered before the attack begins.',
          10: '△5三銀 sends the silver into attack instead of using it in the castle.',
          11: '▲6七銀 covers 5f, 6f and 7f, so the silver can recapture on any of them.',
          12: '△4四銀 looks toward 5e and 3e, but it stands in front of Gote’s own bishop.',
          13: '▲6五歩 lets the bishop on 7g attack the silver on 4d. If that silver moves away, the line reaches the bishop on 2b.',
          14: '△5五歩 blocks the bishop and gains space on the fifth file.',
          15: '▲5六歩 challenges the pawn. If it leaves 5e, the bishop’s line to 4d opens again.',
          16: '△同歩 clears 5e, so Sente’s bishop attacks the silver again.',
        },
        asks: {
          11: '後手の銀が中央に出てきました。５筋から７筋までの歩をまとめて支える銀の位置はどこですか？',
          13: '後手の銀が、こちらの角の斜めの線上に入りました。その斜めの線を開いて圧力をかける手はどれですか？',
          15: '後手は歩で角の斜めの線を止めました。その歩に、こちらの歩をぶつける手はどれですか？',
        },
        asksEn: {
          11: 'Gote’s silver has entered the center. Where does your silver support the fifth to seventh files all at once?',
          13: 'Gote’s silver has stepped onto your bishop’s diagonal. Which move opens that line and puts pressure on it?',
          15: 'Gote has blocked your bishop with a pawn. Which move challenges that pawn and reopens the question?',
        },
        branches: [
          {
            kind: 'main',
            moves: '6g5f',
            notes: {
              0: '▲同銀で歩を取り返し、銀が５五へも利く位置に出ました。６七が空き、飛車も６五の歩を後ろから支えます。',
            },
            notesEn: {
              0: '▲同銀 recaptures and reaches a post that covers 5e. It also clears 6g, so the rook now backs the pawn on 6e.',
            },
            asks: {
              0: '歩を取られましたが、取り返す駒は用意してあります。銀を前線へ出してください。',
            },
            asksEn: {
              0: 'Gote took your pawn, but a piece is ready to recapture. Bring your silver to the front.',
            },
            branches: [
              {
                kind: 'main',
                moves: '8e8f',
                notes: {
                  0: '△８六歩。中央で前へ進めないので、飛車の前の歩をぶつけてきました。',
                },
                notesEn: {
                  0: '△8六歩. Gote cannot get through the center, so the pawn in front of the rook strikes.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '8g8f',
                    notes: {
                      0: '▲同歩。７七の角は動かず、４四の銀をにらみ続けます。８六の歩も、その角が守っています。',
                    },
                    notesEn: {
                      0: '▲同歩. The bishop on 7g stays where it is, keeps its eye on the silver on 4d and also protects the pawn on 8f.',
                    },
                    asks: {
                      0: '取り返せる駒は二枚あります。相手の銀へのにらみが残るのは、どちらで取った時ですか？',
                    },
                    asksEn: {
                      0: 'Two of your pieces can take back. Which choice keeps your pressure on Gote’s silver?',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '4d5c 6h8h 5b4b P*5e 7c7d 8f8e',
                        notes: {
                          0: '△５三銀。角に狙われ続けた銀が、とうとう引きました。',
                          1: '▲８八飛。相手の飛車の正面に回りました。８六の歩を角と飛車の二枚で支え、ここから攻め返します。',
                          2: '△４二金寄。金を玉のそばへ寄せて、先手の攻めに備えます。',
                          3: '▲５五歩と打ち、中央に壁を作りました。２二の角はこの歩で止まり、５六の銀が歩を守っています。',
                          4: '△７四歩。桂を使う準備ですが、８筋の守りは増えていません。',
                          5: '▲８五歩と伸ばします。後ろに飛車がいるので安心です。次は▲８四歩で、相手の飛車の目の前に迫ります。',
                        },
                        notesEn: {
                          0: '△5三銀. The silver has been under the bishop’s eye for too long and goes back.',
                          1: '▲8八飛 faces Gote’s rook. Bishop and rook both support the pawn on 8f, and Sente is ready to hit back.',
                          2: '△4二金寄 brings a gold next to the king and gets ready for Sente’s attack.',
                          3: '▲5五歩 is dropped as a wall in the center. It stops the bishop on 2b, and the silver on 5f protects it.',
                          4: '△7四歩 prepares the knight, but adds no defender on the eighth file.',
                          5: '▲8五歩 moves up with the rook behind it. Next, ▲8四歩 comes right up to Gote’s rook.',
                        },
                        asks: {
                          1: '相手の攻めが止まりました。相手が歩をぶつけて開いた筋を、今度はこちらの攻めに使えませんか？',
                          3: '８筋で戦う前に、相手の角の長い道を止めておきましょう。持っている駒を使ってください。',
                          5: '準備ができました。８筋で、後ろから支えられている駒を前へ進めてください。',
                        },
                        asksEn: {
                          1: 'Gote’s attack has stopped. Can you use the file Gote opened for an attack of your own?',
                          3: 'Before you fight on the eighth file, close the long road of Gote’s bishop. Use what you have in hand.',
                          5: 'Everything is ready. On the eighth file, push forward what your pieces are supporting.',
                        },
                        comment:
                          '相手が開いた８筋を、こちらの攻め道に変えました。次は▲８四歩、▲８三歩成と進めて、と金（成った歩で、金と同じ動き）を作る狙いです。',
                        commentEn:
                          'The file Gote opened is now Sente’s road. The plan is ▲8四歩 and ▲8三歩成, making a tokin, a promoted pawn that moves like a gold.',
                      },
                      {
                        kind: 'alt',
                        slip: true,
                        moves: '8b8f 7g8f 4d3e 8f7g',
                        notes: {
                          0: '△同飛と歩を取りました。８六には、７七の角がずっと利いています。',
                          1: '▲同角で飛車を取りました。角を持ち場に残したおかげです。',
                          2: '△３五銀。銀がどいて、２二の角から９九の香まで道が通りました。',
                          3: '▲７七角と元の場所へ戻り、その道をふさぎます。大きく得をした時ほど、危ない筋を先に消します。',
                        },
                        notesEn: {
                          0: '△同飛 takes the pawn, but the bishop on 7g has been covering 8f all along.',
                          1: '▲同角 wins the rook, because the bishop stayed at its post.',
                          2: '△3五銀 steps aside and opens the road from the bishop on 2b to the lance on 9i.',
                          3: '▲7七角 returns and closes that road. The more you are ahead, the more it pays to remove the danger first.',
                        },
                        asks: {
                          1: '相手の飛車が目の前に来ました。そのマスに届く駒を探してください。',
                          3: '飛車を取って大きく得をしました。相手の角がどこを狙っているか、線をたどってください。',
                        },
                        asksEn: {
                          1: 'Gote’s rook has come right up. Find the piece that reaches its square.',
                          3: 'You won a rook. Now follow the line of Gote’s bishop and see what it is aiming at.',
                        },
                        comment: '飛車を歩一枚と交換しました。次は、取った飛車を相手の陣地に打って攻めます。',
                        commentEn: 'Sente got a rook for a pawn. Next, drop that rook in Gote’s camp and attack.',
                      },
                    ],
                  },
                  {
                    kind: 'deviation',
                    moves: '7g8f 4d5e 5f5e 2b5e',
                    notes: {
                      0: '▲同角。角でも歩を取り返せますが、角が持ち場を離れました。',
                      1: '△５五銀。角のにらみが消えたので、安心して出てきました。',
                      2: '▲同銀と取りますが、今度は後ろに角がいません。',
                      3: '△同角。相手の角が中央に立ち、９九の香まで道が通りました。',
                    },
                    notesEn: {
                      0: '▲同角. The bishop can take the pawn too, but it has left its post.',
                      1: '△5五銀. With the bishop’s eye gone, the silver comes forward safely.',
                      2: '▲同銀 takes, but this time no bishop stands behind it.',
                      3: '△同角. Gote’s bishop stands in the center with a clear road to the lance on 9i.',
                    },
                    punishNote: '角が７七を離れると、中央の見張りがいなくなります。△５五銀から銀を交換され、出てきた角に隅の９九の香まで狙われます。',
                    punishNoteEn:
                      'When the bishop leaves 7g, nobody watches the center. After △5五銀 the silvers are traded, and Gote’s bishop comes out aiming at the lance on 9i.',
                    comment: '歩を一枚取る間に、中央を相手の角に取られました。同じ歩を取るなら、大事な持ち場を離れない駒を使います。',
                    commentEn:
                      'While Sente took one pawn, Gote’s bishop took over the center. When several pieces can take, use the one that is not guarding something.',
                  },
                ],
              },
              {
                kind: 'alt',
                slip: true,
                moves: '4d5e 5f5e 2b5e 7g5e',
                notes: {
                  0: '△５五銀。角から逃げながらぶつけてきました。でも５五には、先手の銀と角が両方届いています。',
                  1: '▲同銀。先に安い駒で取ります。取り返されても、後ろにまだ角がいます。',
                  2: '△同角と取り返しました。この角を守る駒は、近くにいません。',
                  3: '▲同角。渡したのは銀一枚で、銀と角が手に入りました。角は１一の香にも当たっています。',
                },
                notesEn: {
                  0: '△5五銀 escapes from the bishop and attacks, but Sente’s silver and bishop both reach 5e.',
                  1: '▲同銀 takes with the cheaper piece first. If Gote recaptures, the bishop is still waiting behind.',
                  2: '△同角 recaptures, but nothing protects this bishop.',
                  3: '▲同角. Sente gave one silver and got a silver and a bishop. The bishop also attacks the lance on 1a.',
                },
                asks: {
                  1: '二つの駒で取れますが、相手も取り返してきます。先に行くのはどちらがよいですか？',
                  3: '相手の大きな駒が中央に出てきました。守っている駒はいますか？',
                },
                asksEn: {
                  1: 'Two of your pieces can take, and Gote will take back. Which one should go first?',
                  3: 'Gote’s big piece has come to the center. Does anything protect it?',
                },
                comment: '角を一枚得しました。次は▲１一角成で香を取り、馬（成った角）を作ります。',
                commentEn: 'Sente is a whole bishop ahead. Next, ▲1一角成 takes the lance and makes a horse, a promoted bishop.',
              },
            ],
          },
          {
            kind: 'deviation',
            moves: '7g4d 2b4d 6g5f 4d9i+',
            notes: {
              0: '▲４四角と銀を取りました。道が通ったので、すぐ取りたくなる場面です。',
              1: '△同角。取り返した角は、先手の陣地の隅まで見通しています。',
              2: '▲５六銀と歩は取り返しましたが、７七に角がいないので、長い道が開いたままです。',
              3: '△９九角成。香も取られ、馬（成った角）を作られました。',
            },
            notesEn: {
              0: '▲4四角 takes the silver. The line has just opened, so it is tempting.',
              1: '△同角. The bishop that recaptured now sees all the way into Sente’s corner.',
              2: '▲5六銀 takes the pawn back, but without a bishop on 7g the long road stays open.',
              3: '△9九角成 takes the lance too and makes a horse, a promoted bishop.',
            },
            punishNote:
              '４四の銀は、後ろにいる２二の角が守っていました。△同角で、銀一枚のために角を失います。▲５六同銀と歩を取り返せば、にらみは残ったままでした。',
            punishNoteEn:
              'The bishop on 2b was protecting the silver on 4d. △同角 wins a bishop for a silver. Taking the pawn on 5f with the silver would have kept the pressure.',
            comment: '角と香を失い、自分の陣地に馬ができました。取れる駒を見つけたら、その駒を後ろから守っている駒がいないかを先に見ます。',
            commentEn: 'Sente lost the bishop and a lance and has a horse in the camp. When you can take a piece, first look for what protects it from behind.',
          },
        ],
      },
      {
        kind: 'alt',
        slip: [2],
        moves: '8e8f 8g8f 8b8f 7g8f 2b6f 8f7g',
        notes: {
          0: '△８六歩。玉を囲う前に、いきなり飛車の前の歩をぶつけてきました。',
          1: '▲同歩。飛車が取りに来ても、７七の角が８六を見張っています。',
          2: '△同飛と歩を取り返しました。でもそこは、７七の角が届くマスです。',
          3: '▲同角で飛車を取りました。守りのために上がった角が、もう仕事をしました。',
          4: '△６六角と歩を取り、斜めの先にある９九の香を狙っています。',
          5: '▲７七角と戻って道をふさぎます。交換されても、８九の桂で取り返せます。',
        },
        notesEn: {
          0: '△8六歩 strikes at once, before Gote has castled.',
          1: '▲同歩. If the rook comes to take, the bishop on 7g is watching 8f.',
          2: '△同飛 takes the pawn back, but the bishop on 7g reaches that square.',
          3: '▲同角 takes the rook. The bishop that moved up to defend has already done its job.',
          4: '△6六角 takes a pawn and looks down the diagonal at the lance on 9i.',
          5: '▲7七角 goes back and closes the road. If Gote trades, the knight on 8i recaptures.',
        },
        asks: {
          1: '取ると相手の飛車が前へ出てきます。８六に届く自分の駒を数えてから決めてください。',
          3: '相手の飛車が出てきました。そのマスに届いている駒はどれですか？',
          5: '相手の角が隅の香を狙っています。その道の途中で、守りのあるマスをふさいでください。',
        },
        asksEn: {
          1: 'Taking lets Gote’s rook come forward. Count which of your pieces reach 8f, then decide.',
          3: 'Gote’s rook has come out. Which of your pieces reaches its square?',
          5: 'Gote’s bishop aims at the lance in the corner. Block its path on a square that you have protected.',
        },
        comment: '歩を渡しただけで、飛車が手に入りました。次は取った飛車を８筋に打ち、守りのいない８一の桂を狙います。',
        commentEn: 'Sente has a rook and gave up only pawns. Next, drop the rook on the eighth file and aim at the unguarded knight on 8a.',
      },
    ],
  },
}
