export default {
  id: 'ibisha-vs-shikenbisha--yamada',
  title: '山田定跡：銀が３二にいる間に歩をぶつける',
  titleEn: 'The Yamada Line: Strike While Their Silver Is Still on 3b',
  myStrategy: 'ibisha',
  opponentStrategy: 'shikenbisha',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '四間飛車の３二銀型に対して３五歩を先に入れ、左銀を活用する山田定跡の標準的な構想から独立して構成。新ペタショック定跡（MIT）の候補手を照合し、相手の別の応手と失敗例はエンジンで検証した。説明はこのアプリ用に新しく執筆。',
  goalFormation:
    '左の銀を５七、４六、３五と進め、２筋で飛車と力を合わせて銀を交換した。後手の飛車が守れない２二へ飛び込み、龍を作った。龍は桂、香、金を同時に狙っている。',
  goalLabel: '銀を交換し、２筋に龍を作る',
  ideas: [
    {
      ja: '狙う歩にまだ守りの駒が届いていなければ、守りが整う前に仕掛けます。一歩渡しても、相手の受けが遅れている間に銀が前へ出られます。',
      en: 'When nothing guards the pawn you are aiming at yet, start the fight before the defense is ready. You may give up a pawn, but your silver gets forward while their guard is still on its way.',
    },
    {
      ja: '歩を取り返せる駒が二枚あるときは、安いほうから使います。強い駒で先に取ると、取り返されたときに大きく損をします。',
      en: 'When two of your pieces can recapture, use the cheaper one first. If the strong piece goes first and gets captured, you lose far more than you won.',
    },
    {
      ja: '相手の歩が銀の横を抜けて進んできたら、次は成り込みです。と金をどの駒で取るかを先に決めておきます。放って攻め合うと、飛車や銀を次々に取られます。',
      en: 'When an enemy pawn slips past your silver, promotion is next. Decide in advance which piece will take the tokin, because if you ignore it and race, it eats your rook or silver first.',
    },
    {
      ja: '前へ出た銀に支えがないときは、角を打って攻めを足す前に、相手の角打ちで狙われないかを見ます。飛車が後ろにいる筋なら、すぐに銀を交換するほうが安全です。',
      en: 'When your advanced silver has no support, check whether a bishop drop could attack it before you add an attacker of your own. If your rook stands behind the file, trading the silver at once is safer.',
    },
  ],
  goalSfen: 'ln1g3nl/1ks1g2+R1/ppp1r3p/3pp4/5p3/2P1P1p2/PP1P1P2P/2KGGS3/LN5NL w BSPbs2p 1',
  rootComment:
    '後手は飛車を４筋へ動かす「四間飛車」です。後手の銀がまだ３二にいる間は、３四の歩を守る駒がいません。先手はその短い間に３筋で歩をぶつけ、左の銀を前へ走らせます。急ぐ攻めなので、玉の囲いは小さくすませます。',
  rootCommentEn:
    'Gote plays Fourth File Rook, which means the rook moves to the fourth file. While Gote’s silver is still on 3b, nothing guards the pawn on 3d. Sente uses that short moment to make pawn contact on the third file and run the left silver forward. The attack has to be quick, so the king only gets a small castle.',
  line: {
    moves: '2g2f 3c3d 7g7f 4c4d 2f2e 2b3c 3i4h 8b4b 5g5f 3a3b 5i6h 5a6b 6h7h 6b7b 4i5h 7b8b 7i6h 7a7b 6h5g 4a5b 6i6h 6c6d 3g3f 5c5d 3f3e',
    notes: {
      0: '▲２六歩。飛車の前の歩を進めます。２五まで伸ばすと、相手は２四を守る手が必要になります。',
      1: '△３四歩。後手も角の道を開けました。',
      2: '▲７六歩で角の道を開けます。あとで角を交換できるようになり、飛車の攻めを助けます。',
      3: '△４四歩で角の道を閉じました。角の交換を避けて、先に玉を囲う作戦です。',
      4: '▲２五歩。次に２四で歩をぶつける手を見せて、相手の角を守りに使わせます。',
      5: '△３三角で２四を守りました。２筋はすぐには破れないので、先手は隣の３筋も使います。',
      6: '▲４八銀。右の銀は自陣に残し、中央を守る役にします。攻めるのは左の銀です。',
      7: '△４二飛。飛車を横へ動かし、４筋から戦う四間飛車にしました。',
      8: '▲５六歩で５七のマスを空けます。攻めの銀がここを通って前へ出ます。',
      9: '△３二銀。この銀が４三まで上がると３四の歩を守れます。今はまだ守れていません。',
      10: '▲６八玉。戦いは盤の右側で起こるので、玉は左へ逃がし始めます。',
      11: '△６二玉。後手の玉も、戦いから遠い側へ動き始めました。',
      12: '▲７八玉。戦場から離れました。右側で駒を取り合っても、すぐには王手をかけられません。',
      14: '▲５八金で中央を守ります。左の銀が出ていったあとの穴を、この金が埋めます。',
      16: '▲６八銀で左の銀を動かし始めます。５七、４六と進む攻めの主役です。',
      17: '△７二銀。後手は「美濃囲い」を作っています。金と銀で玉の横を守る形です。',
      18: '▲５七銀。次に４六へ出れば３筋に届きます。５筋の歩を先に突いたので、通り道ができていました。',
      20: '▲６八金で玉の横を固めます。銀が出ていった場所を金で守ります。',
      22: '▲３六歩。あと一つ進めば、後手の歩にぶつかります。仕掛けの一手前です。',
      23: '△５四歩。後手の銀はまだ３二です。３四の歩に守りがない今がチャンスです。',
      24: '▲３五歩とぶつけます。取られても、その歩を追いかけて左の銀が前へ出られます。',
    },
    notesEn: {
      0: '▲2六歩 advances the pawn in front of the rook. Once it reaches 2e, Gote has to spend a move guarding 2d.',
      1: '△3四歩 opens Gote’s diagonal too.',
      2: '▲7六歩 opens the bishop’s diagonal. Later this makes a bishop trade possible, and that helps the rook’s attack.',
      3: '△4四歩 closes the diagonal. Gote wants to avoid a bishop trade and castle first.',
      4: '▲2五歩 threatens a pawn exchange on 2d, so Gote’s bishop is tied to defense.',
      5: '△3三角 guards 2d. The second file will not break at once, so Sente will use the third file next to it as well.',
      6: '▲4八銀 keeps the right silver at home to guard the center. The left silver will do the attacking.',
      7: '△4二飛 moves the rook sideways. This is Fourth File Rook.',
      8: '▲5六歩 empties 5g, the square the attacking silver will pass through.',
      9: '△3二銀. From 4c this silver would guard the pawn on 3d. From here it does not.',
      10: '▲6八玉. The fight will be on the right side of the board, so the king starts walking to the left.',
      11: '△6二玉. Gote’s king also starts moving away from the coming fight.',
      12: '▲7八玉 is away from the battle. Even if pieces come off on the right, no check comes right away.',
      14: '▲5八金 guards the center and will cover the gap the left silver leaves.',
      16: '▲6八銀 starts the left silver, the main attacker, on its way through 5g to 4f.',
      17: '△7二銀. Gote is building a Mino castle, which guards the king’s side with golds and a silver.',
      18: '▲5七銀. One more step to 4f and it reaches the third file. The earlier pawn push on the fifth file made this path.',
      20: '▲6八金 closes the king’s side where the silver has left.',
      22: '▲3六歩. One more step and it runs into Gote’s pawn. The attack is one move away.',
      23: '△5四歩. Gote’s silver is still on 3b, so the pawn on 3d has no guard. This is the chance.',
      24: '▲3五歩 makes contact. Even if Gote takes, the left silver can chase that pawn and move forward.',
    },
    asks: {
      18: '仕掛けたあと、すぐ３筋へ駆けつける駒が必要です。左から動かし始めた攻めの主役を、中央まで進めてください。',
      24: '後手の銀はまだ低い位置にいて、前の歩を守れていません。守りが間に合う前に、どこから戦いを始めますか？',
    },
    asksEn: {
      18: 'After you strike, a piece has to reach the third file quickly. Bring the main attacker you started moving on the left to the center.',
      24: 'Gote’s silver is still low and does not guard the pawn ahead of it. Where do you open the fight before the guard arrives?',
    },
    branches: [
      {
        kind: 'main',
        moves: '3d3e 5g4f',
        notes: {
          0: '△同歩。後手は歩を一枚得しました。でもその歩は、味方のいない３五まで引っ張り出されています。',
          1: '▲４六銀。前へ出てきた歩を狙いながら、攻めの銀が戦場に加わります。',
        },
        notesEn: {
          0: '△同歩 wins a pawn, but that pawn has been pulled forward to 3e, where no friend supports it.',
          1: '▲4六銀 aims at the advanced pawn and brings the attacking silver into the fight.',
        },
        asks: { 1: '歩を一枚渡して攻めを始めました。その歩を目標にして、攻めの駒を前へ出してください。' },
        asksEn: { 1: 'You gave up a pawn to start the attack. Advance your attacking piece with that pawn as its target.' },
        branches: [
          {
            kind: 'main',
            moves: '3e3f 4f3e',
            notes: {
              0: '△３六歩。銀の横をすり抜けました。次に３七で成って、と金を作る狙いです。と金は金と同じ動きをします。',
              1: '▲３五銀。逃げた歩は追いません。銀が進むほうが速く、次に２四へ出る手が見えています。',
            },
            notesEn: {
              0: '△3六歩 slips past the silver and wants to promote on 3g. A promoted pawn, called a tokin, moves like a gold.',
              1: '▲3五銀 does not chase the pawn. Moving the silver forward is faster, and 2d comes into view.',
            },
            asks: { 1: '目標の歩は前へ逃げました。守りに戻らず、後手の角へ近づく手を探してください。' },
            asksEn: { 1: 'The pawn has run past you. Do not turn back to defend; find a move that gets closer to Gote’s bishop.' },
            branches: [
              {
                kind: 'main',
                moves: '4d4e 8h3c+ 3b3c',
                notes: {
                  0: '△４五歩で角の道を開けました。角を交換して、先手の攻めを軽くする狙いです。',
                  1: '▲３三角成。こちらから角を交換します。２四を守っていた角が消え、飛車の攻めが近づきます。',
                  2: '△同銀。角を取り返した銀が、今度は角の代わりに２四を守ります。',
                },
                notesEn: {
                  0: '△4五歩 opens the diagonal. Gote hopes a bishop trade will take the sting out of the attack.',
                  1: '▲3三角成 trades the bishops first. The piece that guarded 2d disappears, so the rook’s attack comes closer.',
                  2: '△同銀 recaptures. Now this silver guards 2d in the bishop’s place.',
                },
                asks: { 1: '角どうしの道が開きました。飛車の攻めを止めている駒を、盤の上から消してください。' },
                asksEn: { 1: 'The bishops now face each other. Take the piece that holds back your rook off the board.' },
                branches: [
                  {
                    kind: 'main',
                    moves: '2e2d',
                    asks: { 0: '前に出た銀には、まだ支えがありません。狙われる前に、強い駒と協力できる筋で戦いを始めてください。' },
                    asksEn: {
                      0: 'Your advanced silver has no support yet. Before it becomes a target, start the fight where a strong piece can work with it.',
                    },
                    notes: { 0: '▲２四歩。２筋なら、前の銀と後ろの飛車が力を合わせられます。' },
                    notesEn: { 0: '▲2四歩 makes contact on the second file, where the silver in front and the rook behind work together.' },
                    branches: [
                      {
                        kind: 'main',
                        moves: '2c2d',
                        notes: { 0: '△同歩。先手には、この歩を取れる駒が二枚あります。銀と飛車です。' },
                        notesEn: { 0: '△同歩. Two of Sente’s pieces can take this pawn: the silver and the rook.' },
                        branches: [
                          {
                            kind: 'main',
                            moves: '3e2d 3c2d 2h2d',
                            asks: {
                              0: '歩を取れる駒が二枚あります。そのあと取り返されても損をしないのは、どちらですか？',
                              2: '攻めの駒が取られました。交換を五分にして、いちばん強い駒を前線へ出してください。',
                            },
                            asksEn: {
                              0: 'Two of your pieces can take the pawn. Which one can be recaptured without a loss for you?',
                              2: 'Your attacker was captured. Even out the trade and bring your strongest piece to the front.',
                            },
                            notes: {
                              0: '▲同銀。安いほうの銀で取り、後手の銀にぶつけます。後ろに飛車がいるので、取られても取り返せます。',
                              1: '△同銀で銀を取られました。でも、後手の銀も同じ場所へ出てきました。',
                              2: '▲同飛で銀を取り返します。飛車が前線に出て、次の成り込みを狙います。',
                            },
                            notesEn: {
                              0: '▲同銀 takes with the cheaper piece and offers a silver trade. The rook stands behind, ready to recapture.',
                              1: '△同銀 takes the silver, but Gote’s silver has come to the same square.',
                              2: '▲同飛 regains the silver. The rook is on the front line and wants to promote next.',
                            },
                            branches: [
                              {
                                kind: 'main',
                                slip: true,
                                moves: '4b4c',
                                notes: { 0: '△４三飛。飛車を一つ前へ出し、横の利きで２三を守りました。' },
                                notesEn: { 0: '△4三飛 steps the rook forward so that it guards 2c along the rank.' },
                                branches: [
                                  {
                                    kind: 'main',
                                    moves: '2d2h',
                                    notes: { 0: '▲２八飛は安全第一の手です。角や銀を打たれて追われる前に戻り、２筋の利きは残します。' },
                                    notesEn: {
                                      0: '▲2八飛 is the safe choice. It leaves before a dropped bishop or silver can chase the rook, and it still controls the file.',
                                    },
                                    comment:
                                      '銀どうし、角どうしの交換が終わりました。飛車は安全な場所に戻り、２筋には後手の歩がありません。次は、後手の飛車が守れないマスを選んで飛び込みます。',
                                    commentEn:
                                      'Silvers and bishops have been traded. Sente’s rook is safe at home, and Gote has no pawn on the second file. Next, jump in on a square that Gote’s rook does not guard.',
                                    branches: [
                                      {
                                        kind: 'main',
                                        slip: true,
                                        moves: '4c5c',
                                        notes: { 0: '△５三飛。飛車を中央へ寄せました。２三は横から守れますが、その奥の２二には利いていません。' },
                                        notesEn: { 0: '△5三飛 moves toward the center. It still guards 2c along the rank, but not 2b behind it.' },
                                        branches: [
                                          {
                                            kind: 'main',
                                            moves: '2h2b+',
                                            notes: {
                                              0: '▲２二飛成。２三で成ると横から飛車に取られるので、もう一つ奥へ入ります。桂、香、金を同時に狙う龍（成った飛車）です。',
                                            },
                                            notesEn: {
                                              0: '▲2二飛成. On 2c the rook on 5c could take it, so it goes one square deeper. The dragon, a promoted rook, attacks a knight, a lance and a gold at once.',
                                            },
                                            asks: {
                                              0: '２筋には後手の歩がありません。いちばん強い駒で敵陣に入り、三つの駒に同時に当てられる場所を選んでください。',
                                            },
                                            asksEn: {
                                              0: 'Gote has no pawn on the second file. Enter the camp with your strongest piece, on the square where it attacks three pieces at once.',
                                            },
                                            comment:
                                              '龍ができ、桂か香を必ず取れます。後手の持ち駒には角と銀があるので、次は龍で駒を取りながら、自分の玉のそばへ打たれる角に気をつけます。',
                                            commentEn:
                                              'Sente has a dragon and will win the knight or the lance. Gote still holds a bishop and a silver, so collect pieces with the dragon and watch for a bishop drop near Sente’s king.',
                                          },
                                          {
                                            kind: 'alt',
                                            moves: '2h2a+',
                                            notes: { 0: '▲２一飛成も正解です。桂をすぐに取って龍になります。△４四角と打たれても、この龍には当たりません。' },
                                            notesEn: {
                                              0: '▲2一飛成 is right too. It takes the knight at once and makes a dragon, and a bishop drop with △4四角 would not hit the dragon here.',
                                            },
                                            comment: '桂を先に取るので、本線より一手早い攻めです。次は▲１一龍と香も取れます。',
                                            commentEn:
                                              'Taking the knight first makes this one move faster than the main line. Next, ▲1一龍 can take the lance as well.',
                                          },
                                        ],
                                      },
                                    ],
                                  },
                                  {
                                    kind: 'alt',
                                    moves: '2d2a+ B*4d B*7g 4d7g+ 8i7g',
                                    notes: {
                                      0: '▲２一飛成。守られている２三で止まらず、奥の桂まで一気に進みます。桂を取って、龍もできました。',
                                      1: '△４四角。先手の隅の香を、遠くから斜めに狙ってきました。',
                                      2: '▲７七角。同じ斜めの道に角を打ち、香への道をふさぎます。角の交換も迫っています。',
                                      3: '△同角成と交換してきました。',
                                      4: '▲同桂。角を取り返し、香も無事です。',
                                    },
                                    notesEn: {
                                      0: '▲2一飛成 does not stop on the guarded square 2c. It goes all the way to the knight, takes it and makes a dragon.',
                                      1: '△4四角 aims at the lance in Sente’s corner from far away.',
                                      2: '▲7七角 is dropped on the same diagonal. It blocks the way to the lance and offers a bishop trade.',
                                      3: '△同角成 trades.',
                                      4: '▲同桂 takes the bishop back, and the lance is safe.',
                                    },
                                    asks: { 2: '遠くから隅の香を狙われました。同じ種類の駒を手から出し、取られても桂で取り返せる場所で道をふさいでください。' },
                                    asksEn: {
                                      2: 'A bishop aims at your corner lance from afar. Block its path with the same kind of piece from your hand, on a square where your knight can take back.',
                                    },
                                    comment:
                                      '桂を得したうえに龍もできました。▲２八飛より踏み込んだ、いちばん強い手です。次は▲１一龍と香も取り、持ち駒の角と合わせて攻めます。',
                                    commentEn:
                                      'Sente has won a knight and made a dragon. This is the strongest choice, bolder than ▲2八飛. Next, take the lance with ▲1一龍 and attack together with the bishop in hand.',
                                  },
                                ],
                              },
                              {
                                kind: 'alt',
                                slip: true,
                                moves: 'P*2c 2d2c+ S*2b 2c2e',
                                notes: {
                                  0: '△２三歩。歩を打って飛車の道をふさぎました。でも、この歩を守る駒がいません。',
                                  1: '▲同飛成。歩をただで取りながら龍になりました。龍は飛車の動きに、斜め一マスずつが加わります。',
                                  2: '△２二銀。持ち駒の銀を打って、龍を追い払いに来ました。',
                                  3: '▲２五龍。銀の届かない所まで戻ります。自陣の近くに戻っても、龍は龍のままです。',
                                },
                                notesEn: {
                                  0: '△2三歩 drops a pawn to block the rook, but nothing protects that pawn.',
                                  1: '▲同飛成 takes the pawn for free and makes a dragon. It moves like a rook plus one step diagonally.',
                                  2: '△2二銀 drops a silver to chase the dragon away.',
                                  3: '▲2五龍 steps back out of the silver’s reach. A dragon stays a dragon even when it comes home.',
                                },
                                asks: {
                                  1: '飛車の前に歩が打たれました。その歩に守りがあるか、先に確かめてください。',
                                  3: '敵陣に入った駒が狙われました。２筋に残ったまま、前へ出ている銀を真横から守れる場所へ動かしてください。',
                                },
                                asksEn: {
                                  1: 'A pawn was dropped in front of your rook. First check whether anything protects it.',
                                  3: 'The piece you brought into Gote’s camp is under attack. Stay on the second file, and move it where it guards your advanced silver from the side.',
                                },
                                comment: '先手は龍を作り、後手は持ち駒の銀を守りに使いました。次は持ち駒の角と銀を、龍と同じ側から後手陣へ打ち込みます。',
                                commentEn:
                                  'Sente has a dragon, and Gote had to spend a silver on defense. Next, drop the bishop and silver on the dragon’s side of Gote’s camp.',
                              },
                            ],
                          },
                          {
                            kind: 'deviation',
                            moves: '2h2d 3c2d 3e2d',
                            punishNote: '▲同飛と飛車で先に取ると、△同銀で飛車を取られます。▲同銀と取り返せるのは銀だけで、大きな損です。',
                            punishNoteEn: 'If the rook takes first, △同銀 captures it. ▲同銀 only wins back a silver, which is a big loss.',
                            notes: {
                              1: '△同銀。３三の銀が２四を守っていました。歩一枚のために飛車を渡しています。',
                              2: '▲同銀と取り返しても、もらえたのは銀だけです。',
                            },
                            notesEn: {
                              1: '△同銀. The silver on 3c was guarding 2d. Sente has given a rook for one pawn.',
                              2: '▲同銀 recaptures, but all Sente gets is a silver.',
                            },
                            comment: '取り返す駒は、安いほうから使います。銀で先に取っていれば、交換は銀どうしですみました。',
                            commentEn: 'Recapture with the cheaper piece first. If the silver had gone first, only silvers would have been traded.',
                          },
                        ],
                      },
                      {
                        kind: 'alt',
                        slip: true,
                        moves: '3f3g+',
                        notes: { 0: '△３七歩成。受けずに攻め合ってきました。と金が２八の飛車と４八の銀に当たっています。' },
                        notesEn: { 0: '△3七歩成 attacks instead of defending. The tokin hits the rook on 2h and the silver on 4h.' },
                        branches: [
                          {
                            kind: 'main',
                            moves: '4h3g 2c2d P*3d 3c2b 2h2d',
                            asks: {
                              0: '飛車と銀が同時に狙われています。自分の攻めを進める前に、この駒をどう片づけますか？',
                              2: '後手の銀一枚が２四を守っています。さっき手に入れた駒で、その銀をどかしてください。',
                              4: '銀が下がりました。いちばん強い駒を前線へ出してください。',
                            },
                            asksEn: {
                              0: 'Your rook and silver are both attacked. Before you go on attacking, how do you deal with this piece?',
                              2: 'A single silver guards 2d. Use what you just captured to push that silver away.',
                              4: 'The silver has stepped back. Bring your strongest piece to the front.',
                            },
                            notes: {
                              0: '▲同銀。右の銀を自陣に残しておいたので、と金をすぐ取れます。攻めはそのあとで間に合います。',
                              1: '△２四歩。先手が一手受けた間に、歩を取りました。',
                              2: '▲３四歩。取った歩を銀の目の前に打ちます。銀がどけば、２四の歩を飛車で安全に取れます。',
                              3: '△２二銀と下がりました。△同銀と取れば、▲同銀で銀を一枚取れます。',
                              4: '▲２四飛。歩を取りながら飛車が前へ出ました。と金の攻めは、もう残っていません。',
                            },
                            notesEn: {
                              0: '▲同銀. The right silver stayed at home, so it can take the tokin at once. The attack can wait one move.',
                              1: '△2四歩 takes a pawn while Sente was defending.',
                              2: '▲3四歩 drops the captured pawn right in front of the silver. If the silver moves, the rook can safely take the pawn on 2d.',
                              3: '△2二銀 steps back. If △同銀, then ▲同銀 wins a silver.',
                              4: '▲2四飛 takes a pawn and comes forward. Nothing is left of the tokin attack.',
                            },
                            comment:
                              'と金を消し、飛車も前へ出ました。先手の３四の歩が後手の銀と桂を押さえています。次は持ち駒の角を、３三へ利く場所に打って攻めを足します。',
                            commentEn:
                              'The tokin is gone and the rook has come forward. The pawn on 3d holds down Gote’s silver and knight. Next, add a bishop drop that bears on 3c.',
                          },
                          {
                            kind: 'deviation',
                            moves: '2d2c+ 3g2h 2c3c 2a3c',
                            punishNote: '▲２三歩成と攻め合うと、△２八とで飛車をただで取られます。先手のと金が取れるのは銀なので、割に合いません。',
                            punishNoteEn:
                              'Racing with ▲2三歩成 lets △2八と take the rook for nothing. Sente’s own tokin can only take a silver, so the race does not pay.',
                            notes: {
                              0: '▲２三歩成。先手もと金を作りましたが、自陣のと金を残しています。',
                              1: '△２八とで飛車を取られました。攻めの中心がいなくなりました。',
                              2: '▲３三とで銀を取り返します。',
                              3: '△同桂。先手のと金も消え、飛車と銀の交換だけが残りました。',
                            },
                            notesEn: {
                              0: '▲2三歩成 makes a tokin too, but leaves Gote’s tokin in Sente’s camp.',
                              1: '△2八と takes the rook. The heart of the attack is gone.',
                              2: '▲3三と takes a silver in return.',
                              3: '△同桂 removes Sente’s tokin. What remains is a rook lost for a silver.',
                            },
                            comment: '攻め合うときは、次に取られる駒とこちらが取れる駒の大きさを比べます。飛車が当たっているなら、受けが先です。',
                            commentEn: 'Before racing, compare what each side takes next. When the rook is the piece under attack, defense comes first.',
                          },
                        ],
                      },
                    ],
                  },
                  {
                    kind: 'deviation',
                    moves: 'B*6f B*5c',
                    punishNote: '▲６六角と打っても、３三の銀は桂に守られています。△５三角と打ち返され、支えのない３五の銀が先に狙われます。',
                    punishNoteEn:
                      'After ▲6六角 the silver on 3c is still protected by the knight. △5三角 answers, and Sente’s unsupported silver on 3e becomes the target first.',
                    notes: {
                      0: '▲６六角。３三の銀をにらみますが、自分の攻めの銀を支える手ではありません。',
                      1: '△５三角。４四を通って３五の銀に当たります。引けば攻めが止まり、放っておけば取られます。',
                    },
                    notesEn: {
                      0: '▲6六角 aims at the silver on 3c but does nothing to support Sente’s own attacking silver.',
                      1: '△5三角 hits the silver on 3e through 4d. If it retreats, the attack stops; if it stays, it is taken.',
                    },
                    comment: '持ち駒の角は、相手も同じように使えます。打つ前に、自分の前線に守りのない駒がないかを確かめます。',
                    commentEn: 'Both sides can use a bishop in hand. Before dropping one, Sente should check whether anything on the front line is undefended.',
                  },
                ],
              },
              {
                kind: 'alt',
                slip: true,
                moves: '3b4c 2e2d 2c2d 3e2d 3c2b 2d2c+ 2b3a P*2b',
                notes: {
                  0: '△４三銀。３四を守りに来ました。でも銀が３二を離れたので、２三の守りが一枚減っています。',
                  1: '▲２四歩。守りの減った２筋で、すぐに歩をぶつけます。銀と飛車が二枚そろっています。',
                  2: '△同歩と取りました。',
                  3: '▲同銀。銀が３三の角に当たっています。△同角なら、後ろの飛車が▲同飛と取り返します。',
                  4: '△２二角と逃げました。でも２三には、歩も守り駒もいません。',
                  5: '▲２三銀成。成った銀は金と同じ動きをします。入ったうえに、もう一度角に当てました。',
                  6: '△３一角。角はまた逃げるしかありません。',
                  7: '▲２二歩。次に▲２一歩成で桂を取り、と金を作ります。後ろの成銀がこの歩を支えています。',
                },
                notesEn: {
                  0: '△4三銀 comes to guard 3d. But now that it has left 3b, there is one guard fewer on 2c.',
                  1: '▲2四歩 strikes at once on the weakened second file, where the silver and rook are both ready.',
                  2: '△同歩 captures.',
                  3: '▲同銀 attacks the bishop on 3c. If △同角, the rook behind recaptures with ▲同飛.',
                  4: '△2二角 runs away, but 2c has neither a pawn nor a guard.',
                  5: '▲2三銀成 enters and promotes. A promoted silver moves like a gold, and it hits the bishop again.',
                  6: '△3一角. The bishop has to run once more.',
                  7: '▲2二歩 threatens ▲2一歩成, which takes the knight and makes a tokin. The promoted silver supports this pawn.',
                },
                asks: {
                  1: '後手の銀が動きました。そのせいで守りが減った場所は、どの筋にありますか？',
                  5: '角は逃げました。守りのいない場所へ、攻め駒をもう一段深く入れてください。',
                  7: '角に逃げられても、攻めは続きます。いちばん安い持ち駒で、次に桂を取れる形を作ってください。',
                },
                asksEn: {
                  1: 'Gote’s silver has moved. On which file is the defense thinner because of that?',
                  5: 'The bishop ran away. Take your attacker one step deeper, to a square nobody guards.',
                  7: 'The attack goes on even though the bishop escaped. Use your cheapest piece in hand to prepare to win the knight.',
                },
                comment: '成銀と歩と飛車が２筋にそろい、桂は助かりません。後手の角も３一に押し込められています。次は▲２一歩成と、と金を増やします。',
                commentEn:
                  'The promoted silver, pawn and rook work together on the second file, and the knight cannot be saved. Gote’s bishop is boxed in on 3a. Next, play ▲2一歩成 for one more promoted piece.',
              },
            ],
          },
        ],
      },
      {
        kind: 'alt',
        slip: [4],
        moves: '3b4c 3e3d 4c3d 2h3h 4d4e 8h3c+ 2a3c 3h3d',
        notes: {
          0: '△４三銀。歩を取らず、銀を上げて３四を守りました。',
          1: '▲３四歩。先に歩を取り、銀に取り返させて前へ引き出します。',
          2: '△同銀。銀が前へ出てきました。この銀を守っている駒はありません。',
          3: '▲３八飛。飛車を銀の正面へ回します。３筋には先手の歩がもうないので、まっすぐ届きます。',
          4: '△４五歩。角の道を開けて攻め返してきました。銀を△４三金と守るほうが先でした。',
          5: '▲３三角成。先に角を交換します。後手は桂で取り返すしかなく、その桂も飛車の通り道に出てきます。',
          6: '△同桂。角は取り返しましたが、３四の銀に守りは付いていません。',
          7: '▲３四飛。狙っていた銀をただで取りました。飛車は、その奥の桂にも当たっています。',
        },
        notesEn: {
          0: '△4三銀 does not take. The silver steps up to guard 3d.',
          1: '▲3四歩 takes first, so that the silver has to come forward to recapture.',
          2: '△同銀. The silver has come forward, and nothing protects it there.',
          3: '▲3八飛 puts the rook right in front of the silver. Sente has no pawn left on the third file, so the rook reaches it.',
          4: '△4五歩 opens the bishop’s diagonal to hit back. Guarding the silver with △4三金 was more urgent.',
          5: '▲3三角成 trades bishops first. Only the knight can recapture, and that puts the knight on the rook’s file as well.',
          6: '△同桂 recaptures the bishop, but the silver on 3d still has no guard.',
          7: '▲3四飛 takes the silver for free. The rook now attacks the knight behind it as well.',
        },
        asks: {
          1: '後手は取らずに、守りの駒を足しました。その駒を前へ引き出す手はありますか？',
          3: '前へ出てきた駒に、守りはありますか？まっすぐ遠くまで届く、強い駒で狙ってください。',
          5: '角どうしが向かい合いました。狙った駒は、次の手でも取れます。先に、後手の桂を飛車の通り道へ引き出してください。',
        },
        asksEn: {
          1: 'Gote added a guard instead of capturing. Can you draw that guard forward?',
          3: 'Does anything protect the piece that came forward? Aim at it with a strong piece that reaches far in a straight line.',
          5: 'The bishops face each other, and your target will still be there next move. First make a trade that pulls Gote’s knight onto your rook’s file.',
        },
        comment: '銀を丸ごと得しました。次に△４三金と飛車に当てられたら、▲３六飛と引いて、取った銀を持ったまま戦います。',
        commentEn: 'Sente has won a whole silver. If Gote attacks the rook with △4三金, step back with ▲3六飛 and keep the extra silver.',
      },
    ],
  },
}
