export default {
  id: 'yagura--gote',
  title: '後手矢倉：囲いながら３筋の攻めに備える',
  titleEn: 'Gote Yagura: Build the Castle, Be Ready on the Third File',
  myStrategy: 'yagura',
  opponentStrategy: 'yagura',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '後手矢倉の24手の基本配置、角６四と銀による３筋の取り返しを新ペタショック定跡（MIT）の収録候補と照合。入城後の比較、角交換と持ち歩の役割を独立した短い段階に分け、解説を新しく執筆。',
  goalFormation:
    '24手で後手の金３二・５二、銀３三、角３一、玉４一を整える。その後は金４三を経て玉が３二・２二へ入り、角６四による対抗、銀３四での取り返し、角交換後の３五歩打の働きを読む。',
  goalLabel: '囲いの骨組みができ、次は玉を２二へ運ぶ形',
  ideas: [
    {
      ja: '相手の右銀が歩のすぐ後ろまで上がったら、次はその筋の歩を突き、銀が続いて出てきます。歩がぶつかる前の数手で、玉を囲いに入れておきます。',
      en: 'When the opponent’s right silver moves up behind its pawn, a push on that file is next, with the silver following. Use the few moves before contact to get your king into the castle.',
    },
    {
      ja: '歩をぶつけられても、すぐ損をしないなら取らずに、攻めの中心の銀へ遠くから角を向けます。主役の駒が動きにくくなると、攻め全体が遅れます。',
      en: 'When a pawn contact costs you nothing yet, leave it and aim your bishop from afar at the silver leading the attack. Once the leading piece is tied up, the whole attack slows down.',
    },
    {
      ja: '進んできた歩が自分の駒に当たり、二枚の駒で取れるなら、当たりになった駒で取ります。逃げる手がいらなくなり、残りの囲いも崩れません。',
      en: 'When an enemy pawn attacks one of your pieces and two of them can take it, use the one under attack. You save the move it needed to escape, and the rest of the castle stays in place.',
    },
  ],
  goalSfen: 'ln3kbnl/1r1sg1g2/p2p2spp/1pp1ppp2/9/2PPP1P2/PPSG1P1PP/2G2S1R1/LNBK3NL b - 1',
  rootComment:
    '金銀を玉の前に並べる「矢倉」に先手と同じように組み、玉を２二へ入れて先手の攻めを受け止める戦い方です。先手は３筋の歩をぶつけ、銀を前へ出して攻めてきます。角と持ち歩を使って、その銀が前へ出るマスを押さえられるかに注目してください。',
  rootCommentEn:
    'Gote builds the same Yagura as Sente, a castle with golds and silver in front of the king, brings the king to 2b, and absorbs the attack. Sente will strike on the third file and try to push a silver forward. Watch for ways to use Gote’s bishop and a pawn in hand to control the square that silver needs.',
  line: {
    moves: '7g7f 8c8d 6g6f 3c3d 7i6h 7a6b 5g5f 5c5d 6i7h 3a4b 3i4h 4a3b 4i5h 5a4a 5h6g 7c7d 6h7g 6a5b 8h7i 4b3c 5i6i 2b3a 3g3f 4c4d',
    notes: {
      1: '△８四歩で飛車の前の歩を進めます。先手が８筋の守りに手をかける間に、後手も囲いを作れます。',
      3: '△３四歩で角道を開き、６六の歩に角を利かせます。先手に守りの一手を考えさせます。',
      5: '△６二銀で右の銀を中央へ寄せ、５三と６三を守ります。',
      7: '△５四歩で５五に利かせ、５三を空けます。銀が中央へ出る道になります。',
      9: '△４二銀は３三へ上がる準備です。３三の銀は２筋と４筋の両方を受けられます。',
      11: '△３二金で２三と２二の角を守ります。矢倉ではこの金が玉の横の守りになります。',
      13: '△４一玉と囲いへ近づきます。３二に金がいるので、玉はその先へ進むのに少し工夫が必要です。',
      15: '△７四歩で７三を空けます。後で銀や桂が前へ出る場所になります。',
      17: '△５二金で二枚目の金を寄せ、４三へ上がる準備をします。',
      19: '△３三銀で２四を守り、飛車先の歩交換を簡単には許しません。角道は止まりますが、角は次に３一から使えます。',
      21: '△３一角で２二を空け、角を６四へ出る斜めの線に乗せます。玉を入れる準備と反撃を兼ねた引き方です。',
      23: '△４四歩で４筋を伸ばし、金が４三へ上がったときの前の壁を作ります。',
    },
    notesEn: {
      1: '△8四歩 advances the pawn in front of the rook. While Sente spends moves guarding the eighth file, Gote can castle too.',
      3: '△3四歩 opens the bishop onto the pawn on 6f, giving Sente something to defend.',
      5: '△6二銀 brings the right silver toward the center and guards 5c and 6c.',
      7: '△5四歩 covers 5e and empties 5c, a path for a silver into the center.',
      9: '△4二銀 heads for 3c, where the silver covers both the second and fourth files.',
      11: '△3二金 protects 2c and the bishop on 2b. In the finished castle it guards the king’s side.',
      13: '△4一玉 moves toward the castle. The gold on 3b still stands across the king’s route.',
      15: '△7四歩 empties 7c, a square the silver or knight can use later.',
      17: '△5二金 brings over the second gold and heads toward 4c.',
      19: '△3三銀 guards 2d and makes a trade on the rook’s file harder. It shuts the bishop in, but the bishop can be used from 3a.',
      21: '△3一角 vacates 2b and puts the bishop on the diagonal to 6d. The retreat serves both castling and counterplay.',
      23: '△4四歩 extends the fourth file and gives a gold on 4c a pawn in front of it.',
    },
    asks: {
      11: '飛車先の２三は、先手の飛車が狙う場所です。角の横に立って、玉が来るまで守れる駒を用意してください。',
      19: '先手は飛車と角で２四や１三の方向を見ています。角道は閉じても構わないので、２筋の守りの要を据えてください。',
      21: '銀で斜めの線がふさがった駒が、玉の入る場所に残っています。働く斜めの線へ移しながら、そこを空けてください。',
    },
    asksEn: {
      11: 'Sente’s rook aims down the file at 2c. Post a defender beside your bishop before the king arrives.',
      19: 'Sente’s rook and bishop both look toward your left-hand corner. You can afford to close your own diagonal. Put the key defender of the second file in place.',
      21: 'The silver has blocked a piece that sits on your king’s future square. Clear that square and give the piece a working diagonal.',
    },
    comment: '後手の骨組みができました。玉はまだ４一で、３二の金が通り道に立っています。次は金を４三へ上げて、玉を２二まで運びます。',
    commentEn: 'Gote’s framework is ready. The king is still on 4a, and the gold on 3b stands in its way. Next, move that gold to 4c and walk the king to 2b.',
    branches: [
      {
        kind: 'alt',
        moves: '4h3g 3b4c 9g9f 4a3b 2g2f 3b2b 3f3e 3a6d 3e3d',
        notes: {
          0: '▲３七銀で、先手は３筋の歩を突いて銀を前へ出す準備をしています。',
          1: '△４三金で３二を空けます。金は４四の歩と３三の銀を支えるので、守りの働きも残ります。',
          3: '△３二玉と、空いたマスを通ります。',
          5: '△２二玉で、玉が囲いに入りました。先手が３筋から動く前に間に合ったことが大切です。',
          6: '▲３五歩は３筋の歩をぶつける仕掛けです。後手は取らずに角を活用する余裕があります。',
          7: '△６四角は５五と４六を通して３七の銀に当たります。先手の角が４六へ出てくれば、角どうしの交換にもなります。',
          8: '▲３四歩と取り込み、３三の銀に当ててきました。',
        },
        notesEn: {
          0: '▲3七銀 prepares a pawn push on the third file, with the silver following behind.',
          1: '△4三金 opens 3b. From its new square the gold still supports the pawn on 4d and the silver on 3c.',
          3: '△3二玉 passes through the vacated square.',
          5: '△2二玉 completes the castle, just before Sente opens the third file.',
          6: '▲3五歩 starts the fight on the third file. Gote has time to improve the bishop instead of capturing.',
          7: '△6四角 attacks the silver on 3g through 5e and 4f. If Sente’s bishop comes to 4f, the bishops can be traded.',
          8: '▲3四歩 captures and attacks the silver on 3c.',
        },
        asks: {
          1: '玉は４一、目的地は２二です。通り道に立っている駒を、守りを弱めない場所へ動かしてください。',
          7: '後ろに引いた角を使う好機です。仕掛けの主役になる先手の銀に、遠くから狙いをつけてください。',
        },
        asksEn: {
          1: 'Your king is on 4a and wants to reach 2b. Move the piece standing in its path without weakening the castle.',
          7: 'This is the moment for your withdrawn bishop. Aim it from a distance at the silver that is meant to lead Sente’s attack.',
        },
        branches: [
          {
            kind: 'main',
            moves: '3c3d',
            notes: {
              0: '△同銀と、当たりになっていた銀で取り返します。金は４三に残り、歩は一枚ずつ持ち合いになりました。',
            },
            notesEn: {
              0: '△同銀 uses the attacked silver itself. The gold stays on 4c, and each side has one pawn in hand.',
            },
            asks: {
              0: '取り込まれた歩が守りの銀に当たっています。取り返せる駒は二枚あります。金の壁を崩さない方はどちらですか？',
            },
            asksEn: {
              0: 'The captured pawn now attacks your silver. Two pieces can take it back. Which one leaves the gold wall intact?',
            },
            branches: [
              {
                kind: 'main',
                moves: '7i4f 6d4f 4g4f P*3e',
                notes: {
                  0: '▲４六角は銀への当たりを消し、角の交換を求める手です。',
                  1: '△同角と応じます。放っておけば先に６四の角を取られるため、こちらから取って歩で取り返させます。',
                  2: '▲同歩で角は一枚ずつ持ち合いです。４七の歩が前へ出て、先手陣には角を打てる隙間もできました。',
                  3: '△３五歩で３六に利きを作ります。▲３六銀なら△同歩と取れます。元の３筋の歩は取られているので二歩にもなりません。',
                },
                notesEn: {
                  0: '▲4六角 shields the silver on 3g and offers a bishop trade.',
                  1: '△同角 accepts. Otherwise Sente could capture on 6d first; taking here makes Sente recapture with a pawn.',
                  2: '▲同歩 leaves each side with a bishop in hand. The pawn has left 4g, which loosens Sente’s camp.',
                  3: '△3五歩 controls 3f, so ▲3六銀 loses the silver to △同歩. The original third-file pawn is gone, so this is not two pawns on one file.',
                },
                asks: {
                  3: '先手の銀は、次に一つ前へ出て飛車と協力しようとしています。持ち歩一枚で、そのマスを取れる場所にしてください。',
                },
                asksEn: {
                  3: 'Sente’s silver wants to step forward and work with the rook. Use one pawn in hand to make that step cost a piece.',
                },
                comment:
                  '打った歩が３六を守るので、先手の銀は前へ出ると取られます。相手の攻め駒が通りたいマスを、一番安い駒で押さえました。次は６二で待っている銀を使います。',
                commentEn:
                  'The dropped pawn covers 3f, so Sente’s silver is lost if it steps forward. The cheapest piece now holds the square the attacker needs. Next, bring out the silver waiting on 6b.',
                branches: [
                  {
                    kind: 'main',
                    moves: '6i7i',
                    branches: [
                      {
                        kind: 'main',
                        moves: '6c6d 7i8h 1c1d',
                        notes: {
                          0: '△６四歩で６三を空け、６二の銀が使えるようになります。守りに回った左側とは別に、中央の駒も働かせます。',
                          2: '△１四歩で玉の逃げ道を１三に作ります。端から攻められたときの余裕にもなります。',
                        },
                        notesEn: {
                          0: '△6四歩 frees 6c for the silver on 6b. The left side is defending, so the center pieces need work too.',
                          2: '△1四歩 gives the king an escape square on 1c and some breathing space on the edge.',
                        },
                        asks: {
                          0: '相手の銀は止まりました。今のうちに、中央で待っている銀が前へ出るマスを作ってください。',
                        },
                        asksEn: {
                          0: 'Sente’s silver is held back. Use the time to make room for the silver waiting in the center to advance.',
                        },
                        comment:
                          '先手の攻めを止め、６筋の駒も動けるようになりました。双方が角を持っているので、打ち込まれる隙を作らないように、次は６二の銀を６三へ上げます。',
                        commentEn:
                          'Sente’s attack has stopped, and Gote’s pieces on the sixth file can move. Both sides hold a bishop, so leave no gaps for a drop: next, bring the silver from 6b to 6c.',
                      },
                      {
                        kind: 'deviation',
                        moves: '3e3f 3g3f 4c3c 2f2e',
                        punishNote: '３五の歩は、そこにいるだけで銀を止めていました。進めると▲同銀とただで取られ、止めていた銀も動き出します。',
                        punishNoteEn:
                          'The pawn on 3e was holding the silver back by standing there. If it advances, ▲同銀 takes it for nothing and the silver is free.',
                        notes: {
                          0: '△３六歩は銀に当てる手ですが、この歩を守る駒がありません。',
                          1: '▲同銀と歩を取られ、先手の銀が前線に出ました。',
                          2: '△３三金と守りを固めます。４四の歩を支えていた金が動くことになりました。',
                          3: '▲２五歩で飛車も加わり、先手の攻めが続きます。',
                        },
                        notesEn: {
                          0: '△3六歩 attacks the silver, but nothing protects this pawn.',
                          1: '▲同銀 takes the pawn, and Sente’s silver reaches the front.',
                          2: '△3三金 strengthens the defense, but the gold had to leave its place behind the pawn on 4d.',
                          3: '▲2五歩 brings the rook in, and Sente’s attack goes on.',
                        },
                        comment: '相手の駒を止めている歩は、動かさないほうが働くことがあります。突く前に、次のマスで守られているかを数えます。',
                        commentEn:
                          'A pawn that blocks an enemy piece often does more by staying put. Before pushing it, check whether it will be guarded on the next square.',
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    slip: true,
                    moves: '3g3f 3e3f 6i7i 1c1d',
                    notes: {
                      0: '▲３六銀は、打ったばかりの歩の利きへ進む手です。',
                      1: '△同歩で銀を取ります。２八の飛車は斜めに動けないので、取り返されません。',
                      3: '△１四歩で１三に玉の逃げ道を作ります。得をした後は、玉を安全にする一手が役に立ちます。',
                    },
                    notesEn: {
                      0: '▲3六銀 steps onto a square the freshly dropped pawn covers.',
                      1: '△同歩 takes the silver. The rook on 2h cannot move diagonally, so nothing recaptures.',
                      3: '△1四歩 gives the king an escape square on 1c. After winning material, a safety move is worth its time.',
                    },
                    asks: {
                      1: '先手の銀が前へ出てきました。その場所に利いている自分の駒を探してください。',
                      3: '銀得になりました。急いで攻めず、２二の玉に逃げ道を作ってください。',
                    },
                    asksEn: {
                      1: 'Sente’s silver has stepped forward. Look for a piece of yours that covers that square.',
                      3: 'You are a silver ahead. Do not rush; give your king on 2b a way out.',
                    },
                    comment: '歩一枚が、銀の通る場所を守っていました。次は角と銀を持ち駒にして、先手陣に打てる隙を探します。',
                    commentEn: 'One pawn was guarding the square the silver needed. Next, with a bishop and a silver in hand, look for gaps in Sente’s camp.',
                  },
                ],
              },
              {
                kind: 'alt',
                slip: true,
                moves: '2f2e P*3f 3g4f 4d4e 6f6e 6d7c 7f7e 4e4f',
                notes: {
                  0: '▲２五歩で飛車の前から攻めを急いできました。３七の銀は、まだ後手の角ににらまれています。',
                  1: '△３六歩打。持ち歩で銀に当て、動くことを強いります。',
                  2: '▲４六銀と逃げました。',
                  3: '△４五歩でまた銀に当てます。３七は後手の歩、５七へ引くと角が２八の飛車まで届きます。',
                  4: '▲６五歩と、先に角を追ってきました。',
                  5: '△７三角と同じ斜めの線の上で引きます。銀への狙いは消えません。',
                  7: '△４六歩で銀を取りました。',
                },
                notesEn: {
                  0: '▲2五歩 hurries the attack in front of the rook. Gote’s bishop is still aiming at the silver on 3g.',
                  1: '△3六歩打 attacks the silver with the pawn in hand and forces it to move.',
                  2: '▲4六銀 runs forward.',
                  3: '△4五歩 attacks it again. Gote’s pawn covers 3g, and if the silver drops back to 5g, the bishop’s line reaches the rook on 2h.',
                  4: '▲6五歩 chases the bishop first.',
                  5: '△7三角 retreats along the same diagonal, so the pressure on the silver stays.',
                  7: '△4六歩 captures the silver.',
                },
                asks: {
                  1: '持ち駒が一枚あります。攻めの中心にいる先手の銀に、動くことを強いてください。',
                  3: '銀が前へ逃げました。もう一度当てると、銀はどこへ行けますか？逃げ場を数えてから攻めてください。',
                  5: '大きな駒が追われました。銀への狙いを残せる逃げ方を探してください。',
                },
                asksEn: {
                  1: 'You have one piece in hand. Force the silver that leads Sente’s attack to move.',
                  3: 'The silver ran forward. If you attack it again, where can it go? Count its squares, then strike.',
                  5: 'Your big piece is being chased. Find a retreat that keeps its aim on the silver.',
                },
                comment: '歩で二回追うだけで銀を取れました。先手は▲同歩と取り返せますが、銀と歩の交換です。次は持った銀を守りか攻めに打てます。',
                commentEn:
                  'Two pawn moves were enough to win a silver. Sente can recapture with ▲同歩, but that is a pawn for a silver. The silver in hand is ready for defense or attack.',
              },
              {
                kind: 'alt',
                slip: [0, 2],
                moves: 'P*3e P*3f 3e3d 3f3g+ 2i3g 6d3g+',
                notes: {
                  0: '▲３五歩打で３四の銀に当て、力ずくで３筋を破ろうとしています。',
                  1: '△３六歩打。逃げずに、こちらも銀に歩を当て返します。後手の角も同じ銀をにらんでいます。',
                  2: '▲３四歩と銀を取られましたが、次は後手の番です。',
                  3: '△３七歩成で銀を取り返します。成った歩は金と同じ動きの「と金」で、飛車にも当たっています。',
                  5: '△同角成で桂も取りました。角が成った「馬」が、２八の飛車に当たっています。',
                },
                notesEn: {
                  0: '▲3五歩打 attacks the silver on 3d and tries to break the third file by force.',
                  1: '△3六歩打. Instead of running, Gote attacks a silver in return. The bishop is aiming at the same piece.',
                  2: '▲3四歩 takes the silver, but now it is Gote’s turn.',
                  3: '△3七歩成 wins a silver back, and the new tokin attacks the rook.',
                  5: '△同角成 takes the knight as well, and the new horse attacks the rook on 2h.',
                },
                asks: {
                  1: '銀が当たりになりました。逃げる前に、相手の銀にも当て返せないか考えてください。',
                  3: '銀を取られました。同じだけ取り返しながら、さらに大きな駒にも当たる手を探してください。',
                  5: '長い斜めの線の先に、相手の駒が残っています。取ると、次に何が狙えますか？',
                },
                asksEn: {
                  1: 'A pawn attacks your silver. Before you run, see whether you can attack a silver in return.',
                  3: 'You lost a silver. Win one back in a way that also threatens something bigger.',
                  5: 'One enemy piece is left on a long diagonal. If you take it, what will you be attacking?',
                },
                comment: '銀どうしの交換に、桂と馬がついてきました。先手の飛車が逃げれば、馬で４七などへ攻め込めます。',
                commentEn:
                  'The silvers were traded, and Gote also won a knight and made a horse. When the rook runs, the horse can go deeper into Sente’s camp.',
              },
            ],
          },
          {
            kind: 'deviation',
            moves: '3c2d 2f2e 2d2e 2h2e',
            punishNote: '取れる歩を取らずに銀を２四へ逃がすと、▲２五歩とまた当てられます。銀は歩一枚と引き換えに取られます。',
            punishNoteEn: 'If the silver dodges to 2d instead of taking the pawn, ▲2五歩 attacks it again, and it is lost for a single pawn.',
            notes: {
              0: '△２四銀は歩の当たりをよける手ですが、飛車の正面へ出てしまいました。',
              1: '▲２五歩で銀に当てます。３三には戻れますが、３四の歩がすぐ前にいて、また取られる形です。',
              2: '△同銀と歩を取り、せめて一枚もらいます。',
              3: '▲同飛で銀を取られました。飛車も前へ出て、２筋の攻めが一気に強くなります。',
            },
            notesEn: {
              0: '△2四銀 sidesteps the pawn but walks in front of Sente’s rook.',
              1: '▲2五歩 attacks the silver. It could go back to 3c, but the pawn on 3d is waiting to take it there.',
              2: '△同銀 takes the pawn, so Gote gets at least something.',
              3: '▲同飛 takes the silver and brings the rook forward at the same time.',
            },
            comment: '当たっている駒で当ててきた歩を取れるなら、まずそれを考えます。逃げる手は、その歩を盤上に残してしまいます。',
            commentEn: 'When the piece under attack can capture the attacking pawn, look at that first. Running away leaves the pawn on the board.',
          },
        ],
      },
    ],
  },
}
