export default {
  id: 'ibisha-vs-hayaishida--42gyoku',
  title: '早石田を受ける：玉を先に上げて、あとで反撃する',
  titleEn: 'Meeting Quick Ishida: Move the King First, Then Hit Back',
  myStrategy: 'ibisha',
  opponentStrategy: 'sankenbisha',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '早い７五歩に対する４二玉と、通常の石田流に対する中央の配置を独立して構成。新ペタショック定跡（MIT）で序盤候補を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation:
    '後手は玉を３二に囲い、６筋の接触から飛車を交換した。先に打った飛車で桂を取り、７五の龍が攻めと守りの両方に働く。先手も飛車を持っているので、自陣の穴に気を配る。',
  goalLabel: '飛車を交換し、先に両取りを打って龍を中央に戻す',
  ideas: [
    {
      ja: '角道が開いたまま相手が攻めの歩を急いだら、角を打って王手する筋を狙っています。飛車の前の歩を伸ばす前に、玉を一つずらして王手の斜めの線から外します。',
      en: 'When they rush an attacking pawn with the bishop line still open, a bishop drop with check is part of their plan. Step your king off that diagonal before you push the pawn in front of your rook.',
    },
    {
      ja: '大駒を交換する前に、取り返した相手の歩がどこへ動くかを見ます。歩が前へ出ると後ろに穴ができます。そこへ打って二つの駒に当たるなら、交換を歓迎できます。',
      en: 'Before trading rooks, see where their recapturing pawn ends up. It leaves a hole behind it, and if a rook dropped there hits two pieces, you can welcome the trade.',
    },
    {
      ja: '飛車が狙われたら、逃げる前に、その飛車が何を守っていたかを見ます。逃げたあとに桂を取られ、もう一度飛車を追われるなら、その場で交換するほうがよい選択です。',
      en: 'When your rook is attacked, ask what it was guarding before you move it. If running means losing a knight and being chased again, trading on the spot is the better choice.',
    },
  ],
  goalSfen: 'ln4gnl/4gsk2/p1p1ppbpp/4s1p2/2+rp5/1P1P1P2P/P2SP1PP1/3BG1SK1/L4G1NL b RPnp 1',
  rootComment:
    '先手が三手目に歩を７五まで進めたら、早石田という速い攻めの合図です。最初の狙いは、角を打って玉に王手しながら駒を取ること。後手は先に玉を動かしてその狙いを消し、囲ってから６筋と８筋で反撃します。',
  rootCommentEn:
    'When Sente pushes a pawn to 7e on move three, a fast attack called the Quick Ishida is coming. Its first trick is a bishop drop that gives check and wins something. Gote moves the king first to remove that trick, builds a castle, then hits back on the sixth and eighth files.',
  line: {
    moves: '7g7f 3c3d 7f7e 5a4b',
    notes: {
      0: '▲７六歩。先手が角の道を開けました。',
      1: '△３四歩。後手も角の道を開けます。角の働ける場所が増え、相手の角と交換もできます。',
      2: '▲７五歩。飛車を７筋に回し、すぐ攻める早石田の合図です。',
      3: '△４二玉。９五から５一へは斜めの道が通りやすく、角で王手されます。その道から先に外れておきます。',
    },
    notesEn: {
      0: '▲7六歩 opens Sente’s bishop.',
      1: '△3四歩 opens Gote’s bishop too. It gets more squares and can trade itself for Sente’s bishop.',
      2: '▲7五歩 is the signal for the Quick Ishida: the rook will swing to the seventh file and attack at once.',
      3: '△4二玉. A diagonal from 9e to 5a opens easily, and a bishop could give check there. The king steps off that line early.',
    },
    asks: {
      3: '先手は角を打って王手する筋を狙っています。攻める前に、いちばん大事な駒をその斜めの道から外してください。',
    },
    asksEn: {
      3: 'Sente dreams of a bishop drop with check. Before you attack, take your most important piece off that diagonal.',
    },
    branches: [
      {
        kind: 'main',
        moves: '6g6f 8c8d 2h7h 8d8e',
        notes: {
          0: '▲６六歩。先手が角の道を止めました。すぐに角を交換する戦いはなくなり、駒組みになります。',
          1: '△８四歩。飛車の前の歩を進めます。玉がもう安全な道にいるので、安心して攻めの準備ができます。',
          2: '▲７八飛。７五の歩を後ろから支えます。その代わり、８筋の守りは角だけになりました。',
          3: '△８五歩。次に△８六歩と突けば、飛車が前へ出られます。先手に８筋の受けを急がせる手です。',
        },
        notesEn: {
          0: '▲6六歩 closes the bishop’s path. There will be no early bishop trade, so both sides build.',
          1: '△8四歩 advances the pawn in front of the rook. The king is already off the dangerous line, so Gote can prepare calmly.',
          2: '▲7八飛 supports the pawn on 7e, but leaves only the bishop to look after the eighth file.',
          3: '△8五歩 threatens △8六歩, which lets the rook come forward. Sente now has to hurry to defend the eighth file.',
        },
        asks: {
          3: '先手の飛車が７筋へ動きました。守りの薄くなった筋で、次に突破できる形を作ってください。',
        },
        asksEn: {
          3: 'Sente’s rook has moved to the seventh file. Get ready to break through where the defense has become thin.',
        },
        branches: [
          {
            kind: 'main',
            moves: '7h7f 7a6b 5i4h 6c6d 4h3h 6b6c 6i5h 4b3b 3h2h 3a4b 3i3h 4a3a 8i7g 2b3c 7i6h 6a5b 6h6g',
            notes: {
              0: '▲７六飛。歩の列より前に出たこの形を浮き飛車と呼びます。横に利いて８六を守っています。',
              1: '△６二銀。先手の７筋の攻めに備え、銀を守りへ近づけます。',
              3: '△６四歩。銀が６三へ上がる場所を作ります。',
              5: '△６三銀。７四に利かせます。先手が▲７四歩とぶつけても、取り合いに銀が加わります。',
              7: '△３二玉。先手の飛車から、もう一つ遠くへ離れます。戦いが始まる前に済ませたい手です。',
              9: '△４二銀。玉の横に銀を寄せて、横からの王手を止める壁にします。',
              11: '△３一金。玉の下に金を置きます。あとで飛車を交換したとき、下からの飛車打ちに強くなります。',
              12: '▲７七桂。８五の歩に当て、６五にも跳べます。ただし、飛車が下がる道を自分でふさぎました。',
              13: '△３三角。６六の歩をにらみます。玉がさらに奥へ入れるように、２二も空けました。',
              15: '△５二金。中央と６三の銀を支え、これで守りは一段落です。',
              16: '▲６七銀。先手も飛車と６六の歩を守りました。',
            },
            notesEn: {
              0: '▲7六飛 is called a floating rook, because it stands in front of its pawns. It guards 8f sideways.',
              1: '△6二銀 brings the silver closer to the seventh file, where Sente wants to attack.',
              3: '△6四歩 makes room for the silver on 6c.',
              5: '△6三銀 covers 7d. If Sente pushes ▲7四歩, the silver joins the exchange.',
              7: '△3二玉 takes one more step away from Sente’s rook. Do this before the fighting starts.',
              9: '△4二銀 stands beside the king as a wall against checks from the side.',
              11: '△3一金 puts a gold under the king. After a rook trade, drops from below will hurt less.',
              12: '▲7七桂 attacks the pawn on 8e and can jump to 6e. But it also blocks the rook’s own way back.',
              13: '△3三角 stares at the pawn on 6f. It also frees 2b, so the king can go deeper.',
              15: '△5二金 supports the center and the silver on 6c. The defense is now in place.',
              16: '▲6七銀 protects Sente’s rook and the pawn on 6f.',
            },
            asks: {
              5: '先手は７筋の歩を突く用意ができました。歩がぶつかる場所に、取り合いに参加できる駒を足してください。',
              11: '飛車を交換すると、玉の下に飛車を打たれることがあります。戦う前に、玉の足元を固めてください。',
            },
            asksEn: {
              5: 'Sente is ready to push the pawn on the seventh file. Add a piece that can join the exchange there.',
              11: 'After a rook trade, a rook may be dropped below your king. Strengthen the ground under it before you fight.',
            },
            comment:
              '次は６筋の歩をぶつけます。６五で歩を取られたとき、取り返せる駒はありますか？今の６三の銀は６五に届きません。足りなければ、先に一枚足します。',
            commentEn:
              'Next, Gote wants to push the pawn on the sixth file. If Sente captures on 6e, can anything take back? The silver on 6c does not reach that square, so one piece must be added first.',
            branches: [
              {
                kind: 'main',
                moves: '6c5d 1g1f 6d6e',
                notes: {
                  0: '△５四銀。６五に利かせました。ぶつける前に、取り返す駒を用意する手です。',
                  1: '▲１六歩。先手は玉の逃げ道を作りました。',
                  2: '△６五歩。後ろに銀と角がいるので、歩を取られても駒がどんどん前へ出ます。',
                },
                notesEn: {
                  0: '△5四銀 covers 6e. The piece that will take back is ready before the pawns meet.',
                  1: '▲1六歩 gives Sente’s king an escape square.',
                  2: '△6五歩 makes contact. With a silver and bishop behind the pawn, a capture only pulls Gote’s pieces forward.',
                },
                asks: {
                  0: '６筋でぶつかったとき、今は取り返せる駒がありません。先に応援を送ってください。',
                  2: '応援が届き、角も同じ筋をにらんでいます。先手に、取るか我慢するかを決めさせてください。',
                },
                asksEn: {
                  0: 'If pawns met on the sixth file now, nothing could take back. Send help first.',
                  2: 'Help has arrived and your bishop watches the same file. Make Sente choose between taking and waiting.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '4g4f 8e8f',
                    notes: {
                      0: '▲４六歩。先手は６筋のぶつかりに答えず、別の手を指しました。',
                      1: '△８六歩。６筋に続いて８筋でもぶつけます。先手の飛車は７筋と８筋の両方を見ているので、忙しくなります。',
                    },
                    notesEn: {
                      0: '▲4六歩 does not answer the contact on the sixth file.',
                      1: '△8六歩 opens a second front. Sente’s rook has to watch both the seventh and eighth files, so it gets overworked.',
                    },
                    asks: {
                      1: '先手は一手を別の場所に使いました。先手の飛車が一枚で守っている、もう一つの筋でもぶつけてください。',
                    },
                    asksEn: {
                      1: 'Sente spent a move elsewhere. Make contact on the other file too, where one rook is doing all the guarding.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        slip: true,
                        moves: '7f8f',
                        notes: {
                          0: '▲同飛。飛車どうしが向かい合いました。先手は▲同歩と取るほうが、飛車の交換を避けられます。',
                        },
                        notesEn: {
                          0: '▲同飛 puts the rooks face to face. Taking with the pawn would have avoided a rook trade.',
                        },
                        branches: [
                          {
                            kind: 'main',
                            moves: '8b8f 8g8f R*8g 8h7i 8g7g+ 7i6h 7g7e',
                            notes: {
                              0: '△同飛。こちらは囲いができているので、飛車を持ち合う戦いを歓迎できます。逃げると８一の桂を取られます。',
                              1: '▲同歩。飛車は取り返されましたが、歩が前へ出たので８七に穴が空きました。',
                              2: '△８七飛。穴に打って、角と桂を同時に狙います。角には守りがなく、桂を守るのはその角だけです。',
                              3: '▲７九角。角は逃げましたが、桂を守る駒がいなくなりました。',
                              4: '△７七飛成。残った桂を取り、龍を作ります。龍は飛車に、斜め一マスずつの動きを足した駒です。',
                              5: '▲６八角。龍を追い払いにきました。',
                              6: '△７五龍。逃げながら歩も取ります。中央の龍は、攻めにも自陣の守りにも使えます。',
                            },
                            notesEn: {
                              0: '△同飛. Gote’s castle is ready, so a fight with rooks in hand is welcome. Running away would lose the knight on 8a.',
                              1: '▲同歩 takes the rook back, but the pawn has moved up and left a hole on 8g.',
                              2: '△8七飛 drops into the hole and attacks the bishop and knight. The bishop has no protector, and the bishop is the knight’s only one.',
                              3: '▲7九角 saves the bishop, and now nothing protects the knight.',
                              4: '△7七飛成 takes the knight and makes a dragon, a promoted rook that can also step one square diagonally.',
                              5: '▲6八角 tries to chase the dragon away.',
                              6: '△7五龍 escapes and takes a pawn. In the center, the dragon helps in both attack and defense.',
                            },
                            asks: {
                              0: '飛車どうしがぶつかりました。玉の安全さを比べ、逃げたら後ろの駒がどうなるかも考えてください。',
                              2: '先手の歩が進み、後ろに穴ができました。二つの駒を同時に困らせてください。',
                              4: '一つは逃げましたが、もう一つが守りを失いました。両取りの成果を受け取ってください。',
                              6: '強くなった駒が追われています。得をしながら、広く働ける場所へ動かしてください。',
                            },
                            asksEn: {
                              0: 'The rooks have met. Compare how safe the kings are, and think about what you would leave behind if you ran.',
                              2: 'Sente’s pawn moved up and left a hole behind it. Trouble two pieces at once.',
                              4: 'One target ran away, and the other lost its protector. Collect the reward of your double attack.',
                              6: 'Your promoted piece is being chased. Gain something while you move it to a place with a wide view.',
                            },
                            comment:
                              '桂と歩を得して、龍が中央にいます。先手も飛車を持っているので、次に▲８二飛などと打たれます。△６六歩で攻めを続けながら、８一の桂と玉の周りにも目を配ってください。',
                            commentEn:
                              'Gote has won a knight and a pawn, and the dragon stands in the center. Sente holds a rook too, so expect a drop such as ▲8二飛. Continue the attack with △6六歩 while keeping an eye on the knight on 8a and the king.',
                          },
                          {
                            kind: 'deviation',
                            moves: '8b9b 8f8a+',
                            punishNote: '△９二飛と逃げると、▲８一飛成と桂を取られて龍を作られます。８一の桂を守っていたのは、逃げた飛車でした。',
                            punishNoteEn:
                              'After △9二飛, ▲8一飛成 takes the knight and makes a dragon. The rook that ran away was the piece protecting that knight.',
                            notes: {
                              0: '△９二飛。飛車は助かりますが、後ろにいた桂が置き去りです。',
                              1: '▲８一飛成。桂を取った龍が、９二の飛車にも当たっています。',
                            },
                            notesEn: {
                              0: '△9二飛 saves the rook but leaves the knight behind.',
                              1: '▲8一飛成 takes the knight, and the dragon attacks the rook on 9b as well.',
                            },
                            comment: '後手はまた飛車を逃がすことになり、攻められる番が続きます。強い駒を動かす前に、その駒が何を守っていたかを見てください。',
                            commentEn: 'Gote has to run again while Sente keeps attacking. Before moving a strong piece, look at what it was protecting.',
                          },
                        ],
                      },
                      {
                        kind: 'alt',
                        moves: '8g8f 6e6f 6g5f P*8g 8h7i 5b6c',
                        notes: {
                          0: '▲同歩。先手は歩で取り、飛車の交換を避けました。今度は８七に穴が空いています。',
                          1: '△６六歩。６筋の歩を取り込みます。ここまで進んだ歩は、先手の駒の行き来をじゃまします。',
                          2: '▲５六銀。当てられた銀が前へ逃げました。',
                          3: '△８七歩。穴に歩を打ち、角に当てます。次に△８八歩成と、金と同じ動きの「と金」を作る狙いもあります。',
                          4: '▲７九角。角は下がり、働きが悪くなりました。',
                          5: '△６三金。攻めの拠点ができたので、７筋の反撃に備えて金を近づけます。',
                        },
                        notesEn: {
                          0: '▲同歩 avoids the rook trade, but now there is a hole on 8g.',
                          1: '△6六歩 captures. A pawn this far forward gets in the way of Sente’s pieces.',
                          2: '▲5六銀. The attacked silver runs forward.',
                          3: '△8七歩 drops a pawn into the hole and attacks the bishop. It also wants to promote with △8八歩成, and from then on it would move like a gold.',
                          4: '▲7九角. The bishop goes back to a square where it does little.',
                          5: '△6三金. With two pawns planted in Sente’s camp, Gote brings a gold closer to meet play on the seventh file.',
                        },
                        asks: {
                          1: '飛車は交換できませんでした。最初にぶつけた筋へ戻り、銀に働きかけてください。',
                          3: '先手の歩が動いて、角の前に穴ができました。いちばん安い駒で、そこを使ってください。',
                        },
                        asksEn: {
                          1: 'The rooks were not traded. Go back to the file where you first made contact, and bother the silver.',
                          3: 'Sente’s pawn moved and left a hole in front of the bishop. Use it with your cheapest piece.',
                        },
                        comment:
                          '６六と８七に歩が残り、先手の角は７九に押し込まれました。形勢はまだ互角ですが、先手は駒を動かしにくい形です。次は飛車の筋を変えたり、８八で歩を成ったりする手を狙います。',
                        commentEn:
                          'Gote has pawns on 6f and 8g, and Sente’s bishop is pushed back to 7i. The game is still even, but Sente has trouble moving. Next, move the rook to a better file or promote the pawn on 8h.',
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    slip: true,
                    moves: '7g6e 5d6e 6f6e 3c8h+ 7e7d 7c7d 7f7d P*7c',
                    notes: {
                      0: '▲６五桂。歩を取りながら、桂が前へ跳んできました。でも、このマスには後手の銀が利いています。',
                      1: '△同銀。桂を取ります。歩一枚と桂の交換なので、後手の得です。',
                      2: '▲同歩。先手は銀を取り返しましたが、６筋の歩が動いて角どうしの道が開きました。先に▲７八飛と角を守るほうが安全でした。',
                      3: '△８八角成。守られていない角をただで取り、馬を作ります。',
                      4: '▲７四歩。先手は攻め合うしかありません。',
                      5: '△同歩。歩に成り込まれないように取ります。',
                      6: '▲同飛。飛車が前へ出てきました。',
                      7: '△７三歩。歩一枚で飛車の成り込みを止めます。得をしたあとは、安い駒で受けるのが安全です。',
                    },
                    notesEn: {
                      0: '▲6五桂 takes a pawn and jumps toward Gote’s camp. But Gote’s silver covers this square.',
                      1: '△同銀 takes the knight. A knight for a pawn is a good trade.',
                      2: '▲同歩 takes the silver, but moving this pawn opens the line between the bishops. Protecting the bishop first with ▲7八飛 was safer.',
                      3: '△8八角成 takes the unprotected bishop for free and makes a horse.',
                      4: '▲7四歩. Sente can only race.',
                      5: '△同歩 takes, so that the pawn cannot promote.',
                      6: '▲同飛 brings the rook forward.',
                      7: '△7三歩 stops the rook from promoting with a single pawn. When you are ahead, defend with cheap pieces.',
                    },
                    asks: {
                      1: '歩を取られ、桂が目の前まで来ました。このマスのために用意しておいた応援を思い出してください。',
                      3: '先手の歩が動きました。６筋の後ろで向かい合っていた駒の間に、まだ何か残っていますか？',
                      7: '大きく得をしました。あとは飛車に入られないことが大切です。できるだけ安く受けてください。',
                    },
                    asksEn: {
                      1: 'A knight took your pawn and stands right in front of you. Remember the helper you prepared for this square.',
                      3: 'Sente’s pawn has moved. Is anything still standing between the two long-range pieces that faced each other?',
                      7: 'You are far ahead. Now just keep the rook out, as cheaply as you can.',
                    },
                    comment:
                      '後手は角と桂を取り、渡したのは銀です。８八の馬は次に９九の香も取れます。自分の玉の近くの３四の歩を飛車に取られても、あわてず受ければ大きな得が残ります。',
                    commentEn:
                      'Gote won a bishop and a knight for a silver, and the horse can take the lance on 9i next. The rook may grab the pawn on 3d, but if Gote defends calmly the big gain remains.',
                  },
                  {
                    kind: 'alt',
                    moves: '6f6e',
                    notes: {
                      0: '▲同歩。先手が歩を取りました。角の道が７七の桂まで通りましたが、桂は飛車と角に守られています。',
                    },
                    notesEn: {
                      0: '▲同歩 takes the pawn. Gote’s bishop now reaches the knight on 7g, but the rook and bishop protect it.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '8e8f 8g8f 5d6e 7g6e 3c8h+ 7e7d 7c7d 7f7d 8h9i',
                        notes: {
                          0: '△８六歩。先に８筋の歩を突き捨てます。あとで後手の飛車が前へ出る道を作るためです。',
                          1: '▲同歩。先手は歩で取りました。',
                          2: '△６五銀。歩を取り返し、７六の飛車に当てます。桂に取らせて、７七をどかすのが本当の狙いです。',
                          3: '▲同桂。銀は取られましたが、角どうしの間に何もなくなりました。',
                          4: '△８八角成。守りのない角を取って馬を作ります。銀一枚で角を手に入れました。',
                          5: '▲７四歩。先手も急いで攻めてきます。',
                          6: '△同歩。７三で歩に成られないように取ります。',
                          7: '▲同飛。飛車が後手陣の前まで来ました。',
                          8: '△９九馬。香も取ります。次は△８六飛と出て、攻め合いに入ります。',
                        },
                        notesEn: {
                          0: '△8六歩 gives up a pawn first, so that Gote’s rook has a road forward later.',
                          1: '▲同歩 takes with the pawn.',
                          2: '△6五銀 wins the pawn back and attacks the rook on 7f. The real aim is to make the knight capture and leave 7g.',
                          3: '▲同桂 takes the silver, but now nothing stands between the bishops.',
                          4: '△8八角成 takes the unprotected bishop and makes a horse. Gote gave only a silver for it.',
                          5: '▲7四歩. Sente attacks in a hurry too.',
                          6: '△同歩 takes, to stop the pawn from promoting on 7c.',
                          7: '▲同飛 brings the rook to the edge of Gote’s camp.',
                          8: '△9九馬 takes the lance as well. Next, △8六飛 joins the race.',
                        },
                        asks: {
                          0: '歩を取り返す前に、もう一つ仕事があります。あなたの飛車があとで通る道を用意してください。',
                          2: '先手の桂が、あなたの角の道をふさいでいます。その桂が取りたくなるものを差し出してください。',
                          4: '桂がどきました。長い斜めの道の先に、守りのない駒がいます。',
                        },
                        asksEn: {
                          0: 'There is one job to do before you take back. Prepare a road that your rook can use later.',
                          2: 'Sente’s knight blocks your bishop. Offer something the knight will want to capture.',
                          4: 'The knight has moved. Something unprotected stands at the end of your long diagonal.',
                        },
                        comment:
                          '銀を渡して、角と香を手に入れました。形勢はほぼ互角の攻め合いです。先手が▲７一飛成と入ってきたら、△８六飛と出て、こちらも８筋から成り込みます。',
                        commentEn:
                          'Gote gave a silver and won a bishop and a lance. From here it is an even race. If Sente breaks in with ▲7一飛成, answer △8六飛 and promote on the eighth file in turn.',
                      },
                      {
                        kind: 'deviation',
                        moves: '3c7g+ 8h7g',
                        punishNote: '△７七角成と桂を取ると、▲同角と取り返されます。角と桂の交換で、後手の大きな損です。',
                        punishNoteEn: '△7七角成 takes the knight, but ▲同角 recaptures. Gote has given a bishop for a knight.',
                        notes: {
                          0: '△７七角成。道が開いたので、見えた桂をすぐに取りました。',
                          1: '▲同角。桂は飛車と角の二枚に守られていました。',
                        },
                        notesEn: {
                          0: '△7七角成 grabs the knight as soon as the line opens.',
                          1: '▲同角. The knight was protected by two pieces, the rook and the bishop.',
                        },
                        comment: '駒を取れるときほど、相手の守りの数を数えます。守っている桂を先に動かせば、その後ろの角をただで取れました。',
                        commentEn: 'Count the protectors before you capture. If the knight is lured away first, the bishop behind it falls for free.',
                      },
                    ],
                  },
                ],
              },
              {
                kind: 'deviation',
                moves: '6d6e 6f6e',
                punishNote: '△６五歩をすぐに突くと、▲同歩で終わりです。６三の銀は６五に届かず、取り返せないので歩を一枚損します。',
                punishNoteEn: 'If △6五歩 is played at once, ▲同歩 simply wins a pawn. The silver on 6c does not reach 6e, so nothing can take back.',
                notes: {
                  0: '△６五歩。角の道を通したい気持ちはわかりますが、応援がまだ来ていません。',
                  1: '▲同歩。角は７七の桂に当たりますが、桂は飛車と角に守られています。',
                },
                notesEn: {
                  0: '△6五歩 wants to open the bishop’s line, but no helper has arrived yet.',
                  1: '▲同歩. The bishop now hits the knight on 7g, but the rook and bishop protect it.',
                },
                comment: '歩をぶつける前に、そのマスで取り返せる駒を数えます。足りないときは、先に一枚足してから突きます。',
                commentEn: 'Before making pawn contact, count the pieces that can take back there. If there are not enough, add one first and then push.',
              },
            ],
          },
          {
            kind: 'alt',
            slip: true,
            moves: '5i4h 8e8f 8g8f 8b8f 4h3h 8f8g+',
            notes: {
              0: '▲４八玉。玉を囲うのは自然ですが、８筋の受けが遅れました。先に▲７六飛と浮くべきでした。',
              1: '△８六歩。守りが間に合う前に突きます。先手の飛車はまだ７八にいて、８六に利いていません。',
              2: '▲同歩。歩で取るしかありません。',
              3: '△同飛。飛車が前へ出ました。次に△８七飛成と入る狙いです。',
              4: '▲３八玉。先手は玉を急ぎましたが、８七は守られていません。',
              5: '△８七飛成。龍を作り、７八の飛車と８八の角に当てます。',
            },
            notesEn: {
              0: '▲4八玉 is a natural castling move, but the eighth file is left open. The rook needed to go to 7f first.',
              1: '△8六歩 strikes before the defense is ready. Sente’s rook is still on 7h and does not reach 8f.',
              2: '▲同歩 has to take.',
              3: '△同飛 brings the rook forward, and △8七飛成 comes next.',
              4: '▲3八玉 hurries the king, but nobody guards 8g.',
              5: '△8七飛成 makes a dragon that attacks the rook on 7h and the bishop on 8h.',
            },
            asks: {
              1: '先手は玉を先に動かしました。飛車がまだ横から守っていない筋を探し、すぐに仕掛けてください。',
              3: '８筋の歩がなくなりました。あなたの強い駒を前線へ送ってください。',
              5: '先手は受けませんでした。敵陣に入って、もっと強い駒になってください。',
            },
            asksEn: {
              1: 'Sente moved the king first. Find the file that the rook does not yet guard sideways, and strike now.',
              3: 'The eighth-file pawns are gone. Send your strong piece to the front.',
              5: 'Sente did not defend. Enter the camp and turn into something stronger.',
            },
            comment:
              '序盤で龍ができました。先手の飛車と角は、龍から逃げるので手いっぱいです。次に△８三龍と自陣へ引いておけば、龍を取られる心配がなく、ゆっくり得を広げられます。',
            commentEn:
              'Gote already has a dragon, and Sente’s rook and bishop are busy running from it. Pulling it back with △8三龍 next keeps it safe, and Gote can build on the lead slowly.',
          },
        ],
      },
      {
        kind: 'alt',
        slip: [8],
        moves: '2h7h 4b3b 7e7d 7c7d 8h2b+ 3a2b B*5e 8b9b 5e2b+ 3b2b',
        notes: {
          0: '▲７八飛。角の道を開けたまま飛車を振りました。早石田の激しい攻めが来ます。',
          1: '△３二玉。もう一つ玉を寄せます。この玉が２二も守るので、あとで大きな違いになります。',
          2: '▲７四歩。先手が仕掛けてきました。',
          3: '△同歩。歩を取ります。８二の飛車への道が開きますが、受け方は用意できています。',
          4: '▲２二角成。先手は角を交換し、打ち込みを狙います。',
          5: '△同銀。取り返した銀の隣に玉がいます。',
          6: '▲５五角。飛車と銀の両取りに見えますが、２二の銀は玉が守っています。',
          7: '△９二飛。狙われた飛車だけを逃がします。端にいれば９一の香も守れます。',
          8: '▲２二角成。先手は銀を取りましたが、角を取り返されます。',
          9: '△同玉。角と銀の交換になり、後手の得です。７四の歩は▲同飛と取り返されますが、△７二飛とぶつけて受かります。',
        },
        notesEn: {
          0: '▲7八飛 swings the rook with the bishop’s line still open. The sharp Quick Ishida attack is coming.',
          1: '△3二玉 moves the king once more. From here it also protects 2b, which will matter soon.',
          2: '▲7四歩 starts the attack.',
          3: '△同歩 takes the pawn. A line opens to the rook on 8b, but the answer is ready.',
          4: '▲2二角成 trades bishops to get one for a drop.',
          5: '△同銀 recaptures, right next to the king.',
          6: '▲5五角 looks like a double attack on rook and silver, but the king protects the silver on 2b.',
          7: '△9二飛 moves only the piece in danger. At the edge the rook also protects the lance on 9a.',
          8: '▲2二角成 takes the silver, but the bishop will be taken back.',
          9: '△同玉. Gote has a bishop for a silver. Sente’s rook can still take the pawn on 7d, but then △7二飛 offers a rook trade and holds everything.',
        },
        asks: {
          1: '先手は角の道を開けたままです。角を交換したあとで狙われそうな場所を、玉で守れる位置へ寄ってください。',
          5: '角を取られました。取り返したあと、その駒が誰に守られているかも確かめてください。',
          7: '二つの駒が狙われたように見えます。本当に守りがないのはどちらかを見て、そちらを助けてください。',
        },
        asksEn: {
          1: 'Sente keeps the bishop line open. Bring your king to a place where it also protects the square that will be attacked after a trade.',
          5: 'Your bishop was taken. Take back, and notice who protects the piece that does it.',
          7: 'Two pieces seem to be under attack. See which one really has no protector, and save that one.',
        },
        comment:
          '相手の両取りが失敗し、角と銀の交換で得をしました。玉を二回動かしておいたことが受けになっています。次は持った角を打つ場所を探しながら、玉の周りを金で固めます。',
        commentEn:
          'Sente’s double attack failed, and Gote won a bishop for a silver. The two early king moves did the defending. Next, bring a gold near the king and look for a good bishop drop.',
      },
      {
        kind: 'alt',
        slip: [8],
        moves: '7e7d 7c7d 8h2b+ 3a2b B*5e B*3c 5e8b+ 7a8b 2h7h 3c9i+',
        notes: {
          0: '▲７四歩。飛車が来る前に、もう歩をぶつけてきました。',
          1: '△同歩。後ろに飛車がいないので、すぐには取り返されません。まず歩を得します。',
          2: '▲２二角成。先手は角を交換して両取りを狙います。',
          3: '△同銀。角を取り返します。',
          4: '▲５五角。８二の飛車と２二の銀に当ててきました。',
          5: '△３三角。銀への道をふさぎながら、９九の香を狙います。両方を守ろうとせず、反撃の付いた受けを選びます。',
          6: '▲８二角成。先手は飛車を取りました。',
          7: '△同銀。角を取り返します。飛車と角の交換なので、大きな損ではありません。',
          8: '▲７八飛。先手は飛車を７筋へ回しました。',
          9: '△９九角成。香を取って馬を作ります。８九の桂にも当たっています。',
        },
        notesEn: {
          0: '▲7四歩 attacks before the rook has even arrived.',
          1: '△同歩. No rook stands behind Sente’s pawn, so it cannot be won back at once. Gote is a pawn up.',
          2: '▲2二角成 trades bishops and plans a double attack.',
          3: '△同銀 recaptures.',
          4: '▲5五角 attacks the rook on 8b and the silver on 2b.',
          5: '△3三角 blocks the line to the silver and aims at the lance on 9i. Do not try to save everything: pick the defense that hits back.',
          6: '▲8二角成 takes the rook.',
          7: '△同銀 takes the bishop. Rook for bishop is not a big loss.',
          8: '▲7八飛 brings Sente’s rook to the seventh file.',
          9: '△9九角成 takes the lance and makes a horse, which also attacks the knight on 8i.',
        },
        asks: {
          1: '飛車の応援がないまま歩が来ました。この歩を取ると何か困ることが起きるか、確かめて応じてください。',
          5: '飛車と銀が同時に狙われました。片方を守りながら、相手の隅にも狙いをつける手を探してください。',
          9: '先手は隅を守りませんでした。先ほどつけた狙いを実行してください。',
        },
        asksEn: {
          1: 'A pawn arrives without a rook behind it. Check whether taking it causes any trouble, then answer.',
          5: 'Your rook and silver are attacked together. Find a move that protects one and also aims at Sente’s corner.',
          9: 'Sente left the corner alone. Carry out the threat you made.',
        },
        comment:
          '飛車は渡しましたが、角、香、歩を手に入れ、馬もできました。先手の玉はまだ５九です。次は△８九馬と桂も取りながら、８二の銀を玉の側へ戻していきます。',
        commentEn:
          'Gote gave up a rook but has a bishop, a lance, a pawn and a horse, while Sente’s king still sits on 5i. Next, take the knight with △8九馬 and bring the silver on 8b back toward the king.',
      },
    ],
  },
}
