export default {
  id: 'aigakari--gote',
  title: '後手相掛かり：飛車を浮かせ、角を手に持つ',
  titleEn: 'Gote Double Wing Attack: Float the Rook, Keep a Bishop in Hand',
  myStrategy: 'aigakari',
  opponentStrategy: 'aigakari',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '相掛かりの標準的な歩交換、浮き飛車、角交換の考え方から独立して構成。序盤の候補手は新ペタショック定跡（MIT）で照合し、解説はこのアプリのために書き下ろし。',
  goalFormation: '後手の飛車が８四に浮き、銀が２二、金が３二に並ぶ。角は両方の持ち駒。先手の飛車や銀が前へ出てきたら、角を打って二つの駒を同時に狙う。',
  goalLabel: '飛車が８四に浮き、角を手に持つ形',
  ideas: [
    {
      ja: '相手の銀が上がり始めたら、二手先に立ちたいマスを読み、歩を突いてそこへ利かせます。歩に取られるマスには銀が立てず、攻めは遠回りになります。',
      en: 'When the opponent’s silver starts climbing, work out where it wants to stand two moves from now and push a pawn that covers that square. A silver cannot stop where a pawn takes it, so the attack has to go the long way round.',
    },
    {
      ja: '歩交換の前に、相手の飛車が横に見ている段を確かめます。飛車が前に浮いている間は待ち、下まで引いたらすぐ交換します。横の利きが消えれば、自分の飛車が安全に出られます。',
      en: 'Before you trade the rook pawn, check which rank the opponent’s rook watches sideways. Wait while it stands forward, and trade as soon as it goes home. Once that sideways reach is gone, your rook can come out safely.',
    },
    {
      ja: '角を持っていて相手の飛車が前へ出たら、飛車と浮いた駒の両方に当たる打ち場所を探します。逃げられるのは片方だけなので、残ったほうを、道をふさがれる前にすぐ取ります。',
      en: 'When you hold a bishop and the opponent’s rook comes forward, look for a drop that hits both the rook and a loose piece. Only one of them can run, so take the other at once, before the line is closed.',
    },
  ],
  goalSfen: 'ln1gk2nl/3s2gs1/p1pppp1pp/1r4p2/9/2P6/PP1PPPP1P/2G4R1/LNS1KGSNL b BPbp 1',
  rootComment:
    '相掛かりは、おたがいに飛車の前の歩を伸ばす戦いです。後手はあわてて攻めません。先手の飛車が下がった瞬間に歩を交換し、自分の飛車を８四に浮かせて、角を打つすきを待ちます。',
  rootCommentEn:
    'In the Double Wing Attack both players push the pawn in front of the rook. Gote does not rush. As soon as Sente’s rook goes home, Gote trades the pawn, keeps the rook on 8d, and waits for a chance to drop the bishop.',
  line: {
    moves: '2g2f 4a3b 6i7h 8c8d 2f2e 8d8e 2e2d 2c2d 2h2d P*2c',
    notes: {
      0: '▲２六歩で、先手は飛車の前の歩を伸ばし始めました。',
      1: '△３二金と角の横に上がり、２三を守ります。飛車が攻めてきても、ここを破られません。',
      2: '▲７八金と、先手も同じ考えで８七を守りました。',
      3: '△８四歩で、後手も飛車の前の歩を動かします。守りを先にすませたので、もう遅れても大丈夫です。',
      4: '▲２五歩で、次に２四での歩交換を狙っています。',
      5: '△８五歩まで伸ばし、自分も８六で歩を交換できるようにします。',
      6: '▲２四歩とぶつけてきました。',
      7: '△同歩と取ります。あとで好きな場所に打てる歩が、手に一枚入りました。',
      8: '▲同飛で先手の飛車が前へ出て、２二の角に当たっています。',
      9: '△２三歩と打ち、角を守りながら飛車を追います。この歩は３二の金が支えています。',
    },
    notesEn: {
      0: '▲2六歩 starts the pawn in front of Sente’s rook.',
      1: '△3二金 steps beside the bishop and guards 2c, so Sente’s rook cannot break in there.',
      2: '▲7八金 guards 8g with the same idea.',
      3: '△8四歩 starts the pawn in front of Gote’s rook. The guard is already in place, so there is time for it.',
      4: '▲2五歩 prepares a pawn trade on 2d.',
      5: '△8五歩 goes one step further, so that Gote can trade pawns on 8f too.',
      6: '▲2四歩 offers the trade.',
      7: '△同歩 takes it. Gote now has a pawn in hand to drop where it is needed.',
      8: '▲同飛 brings Sente’s rook forward, and it attacks the bishop on 2b.',
      9: '△2三歩 protects the bishop and chases the rook at once. The gold on 3b supports the pawn.',
    },
    asks: {
      1: '先手は飛車の前の歩を伸ばしてきます。攻められる前に、角の頭（角のすぐ前のマス）を守ってください。',
      9: '飛車が角に当たっています。取ったばかりの駒を使い、守りながら飛車を追ってください。',
    },
    asksEn: {
      1: 'Sente is about to run the rook’s pawn forward. Before the attack comes, guard the square in front of your bishop.',
      9: 'The rook attacks your bishop. Use the piece you just captured to defend and chase the rook at once.',
    },
    branches: [
      {
        kind: 'main',
        moves: '2d2f',
        notes: {
          0: '▲２六飛と途中で止まりました。ここから横に、８六まで見張っています。',
        },
        notesEn: {
          0: '▲2六飛 stops halfway. From here the rook watches sideways all the way to 8f.',
        },
        branches: [
          {
            kind: 'main',
            moves: '3c3d 2f2h 8e8f 8g8f 8b8f',
            notes: {
              0: '△３四歩で角道を開きます。歩の交換は急ぎません。先手の飛車が六段目を見張っている間は、出ると危ないからです。',
              1: '▲２八飛と下まで引きました。六段目の見張りがいなくなりました。',
              2: '△８六歩と、待っていた歩交換を始めます。もう横から飛車に取られる心配はありません。',
              3: '▲同歩と取りました。',
              4: '△同飛で歩を取り返し、８八の角に当てます。',
            },
            notesEn: {
              0: '△3四歩 opens the bishop’s line. The pawn trade can wait: coming out is dangerous while Sente’s rook watches the sixth rank.',
              1: '▲2八飛 goes all the way home. Nobody watches the sixth rank now.',
              2: '△8六歩 starts the trade Gote was waiting for. No rook can hit Gote’s rook from the side any more.',
              3: '▲同歩 takes the pawn.',
              4: '△同飛 takes back and attacks the bishop on 8h.',
            },
            asks: {
              0: '先手の飛車は、途中の段で横を見張っています。今は攻めを急がず、別の大駒の道を開けてください。',
              2: '先手の飛車が下まで帰り、横の見張りが消えました。待っていた交換を始めてください。',
            },
            asksEn: {
              0: 'Sente’s rook has stopped halfway and watches the rank sideways. Do not attack yet. Open the path of your other big piece.',
              2: 'Sente’s rook went home and no longer watches sideways. Start the trade you were waiting for.',
            },
            branches: [
              {
                kind: 'main',
                moves: 'P*8g 8f8d 7g7f 7a6b 8h2b+ 3a2b',
                notes: {
                  0: '▲８七歩で、角を守りながら飛車を追ってきました。',
                  1: '△８四飛と途中で止まります。ここなら縦にも横にも動けて、下まで帰るより働きます。',
                  2: '▲７六歩で角道が開き、角どうしが向かい合いました。',
                  3: '△６二銀と玉のそばへ銀を寄せます。角の交換が始まる前に、中央の守りを増やしておきます。',
                  4: '▲２二角成と、先手から角を交換してきました。成った角は馬と呼びます。',
                  5: '△同銀と取り返します。３二の金を動かさないので、２三の守りはそのままです。',
                },
                notesEn: {
                  0: '▲8七歩 protects the bishop and chases the rook.',
                  1: '△8四飛 stops halfway. Here the rook can move both along the file and along the rank, so it does more than at home.',
                  2: '▲7六歩 opens the bishop’s line, and the two bishops now face each other.',
                  3: '△6二銀 brings the silver next to the king and adds a guard in the center before the bishops come off.',
                  4: '▲2二角成 trades bishops. A promoted bishop is called a horse.',
                  5: '△同銀 takes back. The gold on 3b does not move, so 2c stays guarded.',
                },
                asks: {
                  1: '飛車が歩に追われました。下まで帰らず、縦にも横にも働ける場所で止まってください。',
                  5: '馬は金でも銀でも取れます。２三の守りを崩さず、まだ働いていない駒で取り返してください。',
                },
                asksEn: {
                  1: 'A pawn chases your rook. Do not go all the way home. Stop where it works both up and down and sideways.',
                  5: 'Either your gold or your silver can take the horse. Keep the guard on 2c in place and use the piece that is not working yet.',
                },
                comment:
                  '二人とも角を手に持っています。ここからは、相手の駒が動いてできたすきに角を打つ勝負です。先手の飛車、玉、銀のどれが動くかを見てから決めます。',
                commentEn:
                  'Both players hold a bishop. From here the game is about finding a gap for it when a piece moves. Watch whether Sente moves the rook, the king or the silver, then decide.',
                branches: [
                  {
                    kind: 'alt',
                    slip: [2],
                    moves: '2h2f B*4d 2f2h',
                    notes: {
                      0: '▲２六飛と、先手の飛車がまた前へ出てきました。',
                      1: '△４四角と打ちます。２六の飛車に当たり、反対側の斜めの先には９九の香がいます。',
                      2: '▲２八飛と逃げました。香への道は開いたままです。▲６六角と打って道をふさぐほうが強い受けでした。',
                    },
                    notesEn: {
                      0: '▲2六飛 brings the rook forward again.',
                      1: '△4四角 attacks the rook on 2f. At the far end of the other diagonal stands the lance on 9i.',
                      2: '▲2八飛 saves the rook but leaves the way to the lance open. Dropping a bishop on 6f to block it was the better defense.',
                    },
                    asks: {
                      1: '先手の飛車が、斜めから狙える場所へ出ました。その奥にいる別の駒も、同時に狙ってください。',
                    },
                    asksEn: {
                      1: 'Sente’s rook has stepped onto a square you can hit diagonally. Aim at it and at a second piece deep in Sente’s camp.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '4d9i+ 8i7g 8d8b 7i8h 9i9h',
                        notes: {
                          0: '△９九角成で香を取り、馬ができました。馬は角の動きに、縦横一マスを足した駒です。',
                          1: '▲７七桂と逃げながら、馬の帰り道の斜めをふさいできました。',
                          2: '△８二飛と引きます。８四にいると、▲６六角と打たれて当たるからです。',
                          3: '▲８八銀と、馬をつかまえに来ました。',
                          4: '△９八馬と縦に一つ動いてかわします。成ったおかげで、角にはできない動きができました。',
                        },
                        notesEn: {
                          0: '△9九角成 takes the lance and makes a horse: a bishop that can also step one square straight.',
                          1: '▲7七桂 saves the knight and closes the diagonal the horse came in on.',
                          2: '△8二飛 goes home, because on 8d a bishop dropped on 6f would hit the rook.',
                          3: '▲8八銀 tries to catch the horse.',
                          4: '△9八馬 steps one square straight to dodge. A plain bishop could not do that.',
                        },
                        asks: {
                          0: '飛車には逃げられましたが、狙いはもう一つありました。道がふさがれる前に実行してください。',
                          4: '銀が馬に当たってきました。成った駒だけができる動きで、安全にかわしてください。',
                        },
                        asksEn: {
                          0: 'The rook got away, but you had a second target. Take it before the path closes.',
                          4: 'A silver attacks your horse. Use the step that only a promoted piece can make, and dodge.',
                        },
                        comment: '香を得して、馬も残りました。次は馬を安全な場所へ動かし、手に入れた香を打つ筋を探します。',
                        commentEn:
                          'Gote has won a lance and kept the horse. Next, bring the horse to safety and look for a file where the lance can be dropped.',
                      },
                      {
                        kind: 'deviation',
                        moves: '5a4b 7i8h',
                        punishNote: '先に玉を動かすと、▲８八銀で角の道がふさがれます。取れたはずの香も馬も、手に入りません。',
                        punishNoteEn: 'If Gote moves the king first, ▲8八銀 blocks the diagonal. The lance and the horse are both gone.',
                        notes: {
                          0: '△４二玉は悪い形ではありませんが、今しかできない手がほかにあります。',
                          1: '▲８八銀で９九への道が閉じました。',
                        },
                        notesEn: {
                          0: '△4二玉 is a normal move, but there was something that could only be done now.',
                          1: '▲8八銀 closes the way to 9i.',
                        },
                        comment: '取れる駒があるときは、玉の移動は一手待てます。先に、相手が一手で消せるチャンスを使います。',
                        commentEn: 'When a piece can be won, the king can wait a move. Use the chance that the opponent could remove in a single move.',
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    moves: '5i6h 3d3e 3i3h',
                    notes: {
                      0: '▲６八玉と、先手は玉を囲い始めました。すぐに攻めてはきません。',
                      1: '△３五歩と伸ばします。８四の飛車が、四段目を横に遠くまで見通せます。先手の銀も３六へ出にくくなりました。',
                      2: '▲３八銀と、先手も右の銀を動かしました。',
                    },
                    notesEn: {
                      0: '▲6八玉 begins to castle. Sente is not attacking yet.',
                      1: '△3五歩 lets the rook on 8d see far along the fourth rank. It also makes 3f a poor square for Sente’s silver.',
                      2: '▲3八銀 develops the right silver.',
                    },
                    asks: {
                      1: '８四の飛車は左側も見たいのに、自分の駒が道に立っています。横の道を開けてください。',
                    },
                    asksEn: {
                      1: 'Your rook on 8d would like to see the left side too, but one of your own pieces is in the way. Open the rank.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '2a3c 4g4f 5a5b 3h4g 2c2d',
                        notes: {
                          0: '△３三桂と桂を前へ出し、２五に利かせます。次に２筋の歩を伸ばす準備です。',
                          1: '▲４六歩と銀の道を作りました。',
                          2: '△５二玉と、玉を金と銀のそばへ寄せます。４三や中央も玉で守れ、角を打ち込まれるすきが減ります。',
                          3: '▲４七銀と中央へ出てきました。',
                          4: '△２四歩と伸ばします。３三の桂が２五を支えるので、先手の飛車の前を押さえていけます。',
                        },
                        notesEn: {
                          0: '△3三桂 develops the knight and covers 2e, getting ready to push the second-file pawn.',
                          1: '▲4六歩 makes a path for the silver.',
                          2: '△5二玉 brings the king next to its gold and silver. It also guards 4c and the center, so there are fewer gaps for a bishop drop.',
                          3: '▲4七銀 comes toward the center.',
                          4: '△2四歩 advances. The knight on 3c supports 2e, so Gote can squeeze the space in front of Sente’s rook.',
                        },
                        asks: {
                          0: 'これから先手の飛車の前を押さえていきます。その歩を後ろから支える駒を、先に前へ出してください。',
                          2: '二人とも角を持っています。角を打ち込まれるすきを減らすために、いちばん大事な駒を味方のそばへ寄せてください。',
                        },
                        asksEn: {
                          0: 'You are going to close down the space in front of Sente’s rook. First bring out the piece that will support that pawn.',
                          2: 'Both sides hold a bishop. To leave fewer gaps for a drop, bring your most precious piece closer to its helpers.',
                        },
                        comment: '後手は玉を安全にし、２筋で場所を広げました。次は△２五歩と進め、先手の飛車を自陣に閉じこめます。',
                        commentEn: 'Gote’s king is safe and the second file is gaining space. Next comes △2五歩, which keeps Sente’s rook shut in at home.',
                      },
                      {
                        kind: 'deviation',
                        moves: '8d2d 2h2d 2c2d R*8c 6a7a 8c8e+',
                        punishNote: '飛車を交換すると、飛車がいなくなった８筋ががら空きです。▲８三飛と打ち込まれ、先手だけが先に龍（成った飛車）を作ります。',
                        punishNoteEn:
                          'After the rook trade the eighth file is wide open, because Gote’s rook has left it. ▲8三飛 drops in, and Sente is first to make a dragon, a promoted rook.',
                        notes: {
                          0: '△２四飛と、道が開いた勢いで飛車をぶつけました。',
                          1: '▲同飛と交換に応じました。',
                          2: '△同歩で飛車を取り返し、二人とも飛車を持ちました。',
                          3: '▲８三飛と打たれ、８一の桂が狙われました。',
                          4: '△７一金と桂を守ります。',
                          5: '▲８五飛成で龍ができました。後手の陣地は、ばらばらのままです。',
                        },
                        notesEn: {
                          0: '△2四飛 offers a rook trade as soon as the rank is open.',
                          1: '▲同飛 accepts.',
                          2: '△同歩 takes back, and each side holds a rook.',
                          3: '▲8三飛 drops in and aims at the knight on 8a.',
                          4: '△7一金 guards the knight.',
                          5: '▲8五飛成 makes a dragon while Gote’s camp is still scattered.',
                        },
                        comment: '飛車の交換は、自分の陣地に打たれる場所がないときだけ有利です。玉と金銀がまとまるまで待ちます。',
                        commentEn:
                          'Trading rooks is good only when Gote’s own camp has no place for a rook drop. Wait until the king, golds and silvers stand together.',
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    slip: [4],
                    moves: '3i3h 3d3e 3h2g 9c9d 2g3f 3e3f 3g3f B*5e 2h2f 5e9i+',
                    notes: {
                      0: '▲３八銀は攻めの準備です。２七から３六へ出て、飛車と一緒に攻めようとしています。',
                      1: '△３五歩と、銀が行きたい３六を先に押さえます。歩が利く場所に銀が来れば、歩で取れます。',
                      2: '▲２七銀と上がりましたが、もう３六へは安全に出られません。',
                      3: '△９四歩と端を突いて待ちます。３六は押さえたので、あわてて受ける必要がありません。',
                      4: '▲３六銀と出てきました。歩が利いているのを見落とした手です。',
                      5: '△同歩と、歩一枚で銀を取ります。',
                      6: '▲同歩と取り返されましたが、渡したのは歩だけです。しかも３七が空きました。',
                      7: '△５五角と打ちます。空いた３七を通って２八の飛車に当たり、反対側では９九の香を狙っています。',
                      8: '▲２六飛と逃げました。',
                      9: '△９九角成で香を取り、馬も作りました。',
                    },
                    notesEn: {
                      0: '▲3八銀 prepares an attack. The silver wants to go through 2g to 3f and join the rook.',
                      1: '△3五歩 covers 3f, the square the silver wants. If it lands there, the pawn takes it.',
                      2: '▲2七銀 moves up, but 3f is no longer safe for it.',
                      3: '△9四歩 is a waiting move on the edge. With 3f covered, Gote has no need to defend in a hurry.',
                      4: '▲3六銀 walks into the pawn’s reach by oversight.',
                      5: '△同歩 takes a silver with a pawn.',
                      6: '▲同歩 takes back, but Gote lost only a pawn, and now 3g is empty.',
                      7: '△5五角 attacks the rook on 2h through the empty 3g. In the other direction it aims at the lance on 9i.',
                      8: '▲2六飛 saves the rook.',
                      9: '△9九角成 takes the lance and makes a horse.',
                    },
                    asks: {
                      1: '先手の銀は、２七を通って次の段へ出たがっています。その足場を、先に押さえてください。',
                      5: '銀が、あなたが押さえていた場所に入ってきました。待っていた駒を使ってください。',
                      7: '先手の陣地に、斜めの道が二本開いています。飛車と奥の駒を同時に狙ってください。',
                    },
                    asksEn: {
                      1: 'Sente’s silver wants to travel through 2g to the next rank. Take away its foothold first.',
                      5: 'The silver has stepped onto the square you were covering. Use the piece that was waiting for it.',
                      7: 'Two diagonals into Sente’s camp are open. Aim at the rook and at a piece deep in the corner at once.',
                    },
                    comment: '銀と香を得して、馬もできました。次は８九の桂も狙いながら、取った銀で自分の玉を固めます。',
                    commentEn: 'Gote has won a silver and a lance and made a horse. Next, eye the knight on 8i and use the silver to strengthen the king.',
                  },
                ],
              },
              {
                kind: 'alt',
                slip: true,
                moves: '3i3h P*8g 3h2g 8g8h+ 7i8h 8f8d',
                notes: {
                  0: '▲３八銀と、角が当たっているのに攻めを急ぎました。',
                  1: '△８七歩と、角の目の前に打ちます。後ろに飛車がいるので、金で取れば飛車で取り返せます。',
                  2: '▲２七銀と、先手はそのまま攻めを続けました。角には逃げ場がありません。',
                  3: '△８八歩成で角を取ります。歩が、敵陣で大きな駒に変わりました。',
                  4: '▲同銀と取り返しましたが、後手が渡したのは歩一枚です。',
                  5: '△８四飛と引いて、取った角を大事に持ちます。飛車を安全にしてから次を考えます。',
                },
                notesEn: {
                  0: '▲3八銀 hurries the attack although the bishop is under fire.',
                  1: '△8七歩 is dropped right in front of the bishop. The rook stands behind it, so if the gold takes, the rook takes back.',
                  2: '▲2七銀 continues the attack. The bishop has nowhere to run anyway.',
                  3: '△8八歩成 takes the bishop with a pawn.',
                  4: '▲同銀 takes back, but Gote gave up only a pawn.',
                  5: '△8四飛 steps back to safety first. The bishop in hand can wait for a good target.',
                },
                asks: {
                  1: '飛車が角に当たっているのに、先手は受けませんでした。飛車の力を借りて、角をつかまえてください。',
                },
                asksEn: {
                  1: 'Your rook attacks the bishop and Sente did not defend. With the rook behind you, trap that bishop.',
                },
                comment: '歩一枚で角を取りました。大きな得なので、次は玉を囲い、二枚の角を使うすきをゆっくり探します。',
                commentEn: 'Gote won a bishop for a pawn. That is a big lead, so castle next and take time to find work for both bishops.',
              },
            ],
          },
          {
            kind: 'deviation',
            slip: [2],
            moves: '8e8f 8g8f 8b8f 2f8f',
            punishNote:
              '先手の飛車が、２六から横に８六まで見張っています。△同飛と取り返すと、▲同飛で飛車をただで取られます。取り返さなければ、歩を一枚損します。',
            punishNoteEn:
              'Sente’s rook on 2f watches the whole rank as far as 8f. If Gote takes back with △同飛, ▲同飛 wins the rook for nothing. If Gote does not take back, a pawn is lost.',
            notes: {
              0: '△８六歩は、いつかは指したい手です。でも今は、先手の飛車が六段目にいます。',
              1: '▲同歩。２六の飛車が真横から８六の歩を守ります。',
              2: '△同飛と出た場所は、先手の飛車の通り道です。',
              3: '▲同飛と、横からまっすぐ取られました。',
            },
            notesEn: {
              0: '△8六歩 is a move Gote wants to play some day, but right now Sente’s rook stands on the sixth rank.',
              1: '▲同歩 leaves a pawn on 8f. Sente’s rook on 2f guards it all the way across the board.',
              2: '△同飛 lands on a square Sente’s rook can reach.',
              3: '▲同飛 slides along the rank and takes the rook.',
            },
            comment: '飛車は横にも利きます。歩を交換する前に、行き先の段に相手の飛車がいないかを見ます。',
            commentEn: 'Rooks work sideways too. Before trading the pawn, check whether Sente’s rook stands on the rank where Gote’s rook will land.',
          },
        ],
      },
      {
        kind: 'alt',
        slip: true,
        moves: '2d2c+ 3b2c 3i3h 8e8f 8g8f 8b8f P*8g 8f8b',
        notes: {
          0: '▲２三飛成と、打った歩を取ってきました。龍ができたように見えますが、隣に金がいます。',
          1: '△同金で飛車を取ります。先に金を上げておいた一手が、ここで生きました。',
          2: '▲３八銀と陣地を整えますが、先手にはもう攻める飛車がありません。',
          3: '△８六歩と、今度は自分の飛車の道を開けます。',
          4: '▲同歩と取りました。',
          5: '△同飛で、８八の角に当てます。横から取ってくる先手の飛車は、もういません。',
          6: '▲８七歩と角を守りました。',
          7: '△８二飛と安全に帰ります。大きく得をしたので、危ない場所に残る必要はありません。',
        },
        notesEn: {
          0: '▲2三飛成 grabs the dropped pawn. It looks like a dragon, but a gold stands right next to it.',
          1: '△同金 takes the rook. The gold that moved up early has done its job.',
          2: '▲3八銀 tidies up, but Sente has no rook left to attack with.',
          3: '△8六歩 now opens the path of Gote’s own rook.',
          4: '▲同歩 takes the pawn.',
          5: '△同飛 attacks the bishop on 8h. Sente’s rook is gone, so nothing can hit from the side.',
          6: '▲8七歩 protects the bishop.',
          7: '△8二飛 goes home safely. With such a big lead there is no reason to stay in danger.',
        },
        asks: {
          1: '飛車が歩を取り、龍になりました。あわてずに、そのマスを守っていた駒を思い出してください。',
          3: '飛車を一枚得しました。今度は自分の飛車が前へ出る道を開けてください。',
        },
        asksEn: {
          1: 'The rook took your pawn and promoted. Stay calm and remember which piece was guarding that square.',
          3: 'You are a whole rook ahead. Now open the way for your own rook.',
        },
        comment: '歩一枚と引きかえに飛車を取りました。次は、先手の右側の空いた場所に、手に持った飛車を打ち込む狙いです。',
        commentEn: 'Gote took a rook for a pawn. The next plan is to drop that rook into the empty area on Sente’s right side.',
      },
    ],
  },
}
