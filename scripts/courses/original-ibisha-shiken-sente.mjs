export default {
  id: 'ibisha-vs-shikenbisha--sente',
  title: '４六銀左：攻める銀と守る銀を分ける',
  titleEn: 'Left Silver on 4f: One Silver Attacks, One Guards',
  myStrategy: 'ibisha',
  opponentStrategy: 'shikenbisha',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '四間飛車への４六銀左急戦の標準的な左銀の経路と３筋の接触から独立して構成。新ペタショック定跡（MIT）の候補手を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation:
    '左の銀が７九・６八・５七・４六と進み、右の銀は４八で守りに残る。玉は７八、金は５八と６八。飛車２八と歩３五で３筋に力を集め、後手の飛車３二・銀４三と向かい合う。',
  goalLabel: '左の銀を４六へ運び、３筋で仕掛ける',
  ideas: [
    {
      ja: '相手の飛車打ちで駒が狙われたら、逃げながら相手の駒に当てる手を探します。相手も逃げるのに一手使うので、次は自分から攻められます。',
      en: 'When a rook drop attacks one of your pieces, look for a move that escapes and attacks something at the same time. They must spend a move running too, so you get to start the next attack.',
    },
    {
      ja: '銀が歩に当たったら、前へ逃げる前に、行き先に別の歩が利いていないかを見ます。銀を歩と交換するより、一手かけて引くほうがずっと安く済みます。',
      en: 'When a pawn attacks your silver, check whether another pawn covers the square before you run forward. Spending a move on a retreat is far cheaper than losing a silver for a pawn.',
    },
    {
      ja: '歩を取り込んで角を引かせたら、その角が守っていた筋をすぐ攻めます。守りが戻るまで、飛車の前に利いているのは歩だけです。',
      en: 'When your advancing pawn drives a bishop back, strike at once on the file that bishop was guarding. Until help arrives, only a pawn stands in your rook’s way.',
    },
    {
      ja: '相手の飛車の前に相手の角が立っている間、その飛車は先にいる駒を守れません。守られて見える駒でも、間に何がいるかを確かめれば、ただで取れることがあります。',
      en: 'While their own bishop stands in front of their rook, that rook protects nothing beyond it. A piece may look guarded, but check what stands in between: it might be free.',
    },
  ],
  goalSfen: 'ln1g3nl/1ks1g1r2/ppp2sbpp/3pppp2/6PP1/2P1PS3/PP1P1P2P/1BKGGS1R1/LN5NL b - 1',
  rootComment:
    '相手は飛車を４筋へ動かす「四間飛車」です。先手は囲いを小さく済ませ、早く攻めます。主役は左の銀です。７九から５七、４六と進み、飛車と一緒に３筋を攻めます。右の銀は守りに残します。３筋で駒がぶつかったら、飛車どうしの間に何が立っているかを見てください。',
  rootCommentEn:
    'Gote swings the rook to the fourth file, which is called Fourth File Rook. Sente keeps the castle small and attacks early. The left silver is the star: it walks from 7i through 5g to 4f and attacks the third file together with the rook. The right silver stays home as a guard. When pieces meet on the third file, look at what stands between the two rooks.',
  line: {
    moves: '2g2f 3c3d 7g7f 4c4d 2f2e 2b3c 3i4h 8b4b 5g5f 3a3b 5i6h 5a6b 6h7h 6b7b 4i5h 7b8b 7i6h 7a7b 6h5g 4a5b 6i6h 6c6d 3g3f 3b4c 5g4f',
    notes: {
      0: '▲２六歩。飛車の前の歩を進めます。飛車は攻めの柱なので、早めに前を広げます。',
      2: '▲７六歩。角の斜めの道を開けます。あとで角を交換できるのも、この歩のおかげです。',
      3: '△４四歩で後手は角道を止め、角交換を避けました。',
      4: '▲２五歩。次に▲２四歩とぶつける狙いを見せ、後手の角に守りの仕事をさせます。',
      5: '△３三角で２四を守り、飛車先の歩交換を防いでいます。',
      6: '▲４八銀は右の銀です。この作戦では守りに残り、５七や３七を支えます。',
      7: '△４二飛で四間飛車が決まりました。後手の飛車は４筋からの反撃を狙います。',
      8: '▲５六歩で５七を空けます。左の銀が中央へ出る通り道になります。',
      10: '▲６八玉と、戦いの起こる右側から離れます。７八まで行けば、短い手数で最低限の囲いになります。',
      12: '▲７八玉で玉の位置が決まりました。角の隣なので、８八の角を玉が守ってくれます。',
      14: '▲５八金で中央を守ります。急いで攻めるので、囲いに手をかけすぎません。',
      16: '▲６八銀で左の銀を動かします。玉のそばで眠っていた銀が、これから攻めの主役になります。',
      18: '▲５七銀で中央に出ました。４六にも６六にも進める位置です。',
      20: '▲６八金で玉の横を固めます。左の銀が出ていった跡を金で埋めました。',
      22: '▲３六歩で３筋の攻めを準備します。次に３五で歩をぶつけられます。',
      23: '△４三銀で３四の歩を守り、先手の攻めに備えました。',
      24: '▲４六銀で３五に利かせます。３五で歩を取られても、この銀が取り返しながら前へ出られます。',
    },
    notesEn: {
      0: '▲2六歩 pushes the pawn in front of the rook. The rook carries the attack, so Sente gives it room early.',
      2: '▲7六歩 opens the bishop’s diagonal. The bishop trades later in this course are possible because of this pawn.',
      3: '△4四歩 closes Gote’s diagonal and avoids a bishop trade.',
      4: '▲2五歩 shows the threat of ▲2四歩 and gives Gote’s bishop a defensive job.',
      5: '△3三角 guards 2d and prevents a trade on the second file.',
      6: '▲4八銀 is the right silver. In this plan it stays home and supports 5g and 3g.',
      7: '△4二飛 settles on Fourth File Rook, planning counterplay down that file.',
      8: '▲5六歩 frees 5g, the route the left silver will take to the center.',
      10: '▲6八玉 moves away from the coming fight. Reaching 7h gives a basic castle in few moves.',
      12: '▲7八玉 settles the king next to the bishop, so the king also protects the bishop on 8h.',
      14: '▲5八金 guards the center. A quick attack cannot spend too many moves on the castle.',
      16: '▲6八銀 sets the left silver in motion. It was idle beside the king and will now lead the attack.',
      18: '▲5七銀 reaches the center, from which it can go to 4f or 6f.',
      20: '▲6八金 closes the king’s side, filling the gap left by the silver.',
      22: '▲3六歩 prepares the attack on the third file, with contact on 3e to follow.',
      23: '△4三銀 protects the pawn on 3d.',
      24: '▲4六銀 covers 3e. If Gote takes a pawn there, this silver recaptures and moves forward at the same time.',
    },
    asks: {
      10: '攻めは右側から始める予定です。その前に、玉をどちらへ動かし始めますか？',
      16: '囲いはできました。右の銀を守りに残したまま、攻めの主役になる駒を動かし始めてください。',
      24: '３筋の仕掛けを後ろから支えられるように、中央まで来た駒をもう一歩進めてください。',
    },
    asksEn: {
      10: 'Your attack will come on the right. In which direction should the king set off first?',
      16: 'The castle is ready. Keep the right silver home as a defender and start moving the piece that will lead the attack.',
      24: 'Advance the piece you brought to the center one more step, so it supports a push on the third file.',
    },
    branches: [
      {
        moves: '5c5d 3f3e',
        notes: {
          0: '△５四歩は先手の銀や歩が５五へ出るのを防ぐ手です。',
          1: '▲３五歩とぶつけます。△同歩なら▲同銀と前へ出て、３三の角の近くまで迫れます。',
        },
        notesEn: {
          0: '△5四歩 keeps Sente’s silver and pawns out of 5e.',
          1: '▲3五歩 makes contact. If △同歩, ▲同銀 comes forward and closes in on the bishop on 3c.',
        },
        asks: { 1: '銀の応援がそろいました。後手の角の頭に近い筋から仕掛けてください。' },
        asksEn: { 1: 'The silver’s support is in place. Open the attack on the file in front of Gote’s bishop.' },
        branches: [
          {
            moves: '4b3b',
            notes: { 0: '△３二飛。攻められた３筋へ、飛車が応援に来ました。ただし、その前には３三の角がいます。' },
            notesEn: { 0: '△3二飛 brings the rook to the file under attack. Its own bishop on 3c still stands in front of it.' },
            comment:
              '左の銀は４六、右の銀は４八です。後手は銀と飛車を３筋に集めました。歩がぶつかっただけでは、まだ何も取れません。次は▲３四歩と取り込み、相手の銀を前へ呼び出します。',
            commentEn:
              'The left silver is on 4f and the right silver on 4h. Gote has gathered a silver and the rook on the third file. Contact alone wins nothing yet. Next, capture with ▲3四歩 and call Gote’s silver forward.',
            branches: [
              {
                moves: '3e3d',
                notes: { 0: '▲３四歩と取り込み、３三の角に当てます。後手は銀で取るか、角を逃がすかを決めなければなりません。' },
                notesEn: { 0: '▲3四歩 captures and attacks the bishop on 3c. Gote must take back with the silver or move the bishop.' },
                asks: { 0: '３筋で歩がぶつかったままです。大きな駒に当たる取り方を選んでください。' },
                asksEn: { 0: 'The pawns are still in contact on the third file. Choose the capture that attacks a big piece.' },
                branches: [
                  {
                    moves: '4c3d',
                    notes: { 0: '△同銀で角への当たりを消し、銀が前へ出ました。３筋はこの銀が受け持っています。' },
                    notesEn: { 0: '△同銀 removes the threat to the bishop, and the silver takes charge of the third file.' },
                    branches: [
                      {
                        moves: '2h3h 3d2e 1g1f',
                        notes: {
                          0: '▲３八飛で３四の銀に当て、３筋の攻めに飛車を加えます。銀だけで進まず、後ろ盾を先に作ります。',
                          1: '△２五銀と歩を取りながら逃げました。銀が３筋を離れたので、先手の飛車の利きが３三の角まで通りました。',
                          2: '▲１六歩で１七を空けます。次に▲１七桂と跳ねれば、２五の銀に当たります。',
                        },
                        notesEn: {
                          0: '▲3八飛 attacks the silver on 3d and adds the rook to the attack. Build the support first instead of sending the silver alone.',
                          1: '△2五銀 escapes with a pawn, but it has left the third file, so Sente’s rook now reaches the bishop on 3c.',
                          2: '▲1六歩 clears 1g. A knight jumping to 1g would attack the silver on 2e.',
                        },
                        asks: {
                          0: '前へ出てきた後手の銀が、３筋の守りの中心です。ぶつける前に、同じ筋へ大きな力を加えてください。',
                          2: '銀が端の近くへ逃げてきました。右の桂が跳ねてその銀に当たるには、どのマスが空いていればよいですか？',
                        },
                        asksEn: {
                          0: 'Gote’s advanced silver is now the center of the defense. Before you clash with it, add a big piece to the same file.',
                          2: 'The silver has run close to the edge. Which square must be empty for your right knight to jump and attack it?',
                        },
                        branches: [
                          {
                            moves: '4d4e 8h3c+ 3b3c 3h3c+ 2a3c',
                            notes: {
                              0: '△４五歩で角道を通し、４六の銀にも当ててきました。',
                              1: '▲３三角成と角から取ります。飛車で取り返されたら、後ろの飛車でその飛車を取れます。',
                              3: '▲同飛成で後手の飛車を取り、交換が続きます。',
                              4: '△同桂で龍を取られました。飛車と角を一枚ずつ取り合ったので、損得はありません。',
                            },
                            notesEn: {
                              0: '△4五歩 opens the bishops’ diagonal and attacks the silver on 4f.',
                              1: '▲3三角成 captures with the bishop first. If the rook recaptures, Sente’s rook behind takes that rook.',
                              3: '▲同飛成 takes Gote’s rook as the exchanges continue.',
                              4: '△同桂 takes the dragon. Each side has captured a rook and a bishop, so the trade is even.',
                            },
                            asks: {
                              1: '角道が開き、後手の角には飛車と角の両方が利いています。取り返しの続きを読み、いちばん強い駒は後ろに残したまま取ってください。',
                              3: '後手は飛車で取り返しました。そのマスには、まだ味方の利きが残っていませんか？',
                            },
                            asksEn: {
                              1: 'The diagonal is open, and both your rook and bishop bear on Gote’s bishop. Read the recaptures, and take so that your strongest piece stays behind.',
                              3: 'Gote recaptured with the rook. Does one of your pieces still reach that square?',
                            },
                            comment:
                              '双方が飛車と角を一枚ずつ持ちました。交換は終わりましたが、４六の銀はまだ４五の歩に狙われています。急いで前へ出ず、引く場所を選んでください。',
                            commentEn:
                              'Each side now holds a rook and a bishop. The trades are over, but the pawn on 4e still attacks the silver on 4f. Do not rush forward: choose a square to retreat to.',
                            branches: [
                              {
                                moves: '4f5g R*2h',
                                notes: {
                                  0: '▲５七銀と引いて、４五の歩の当たりから銀を守ります。５八と６八の金が支えるので、中央も固まります。',
                                  1: '△２八飛と打ち、２九の桂を取って龍を作ろうとしています。',
                                },
                                notesEn: {
                                  0: '▲5七銀 retreats from the pawn on 4e. The golds on 5h and 6h support the silver, so the center is solid as well.',
                                  1: '△2八飛 drops the rook, aiming to take the knight on 2i and promote.',
                                },
                                asks: { 0: '歩に当てられた銀を助けます。次にまた歩で追われず、守りの駒とつながる場所を探してください。' },
                                asksEn: {
                                  0: 'Save the silver from the pawn. Find a square where no other pawn can chase it and your defenders support it.',
                                },
                                comment:
                                  '飛車を打たれて怖く見えますが、狙われているのは２九の桂です。駒が狙われたら、ただ逃げる前に「逃げながら相手の駒に当てられないか」を探します。',
                                commentEn:
                                  'The rook drop looks scary, but its target is the knight on 2i. When a piece is attacked, look for a way to escape and attack something with the same move.',
                                branches: [
                                  {
                                    moves: '2i1g 2e3d R*3a 2h2i+ 3a3c+',
                                    notes: {
                                      0: '▲１七桂。桂を助けながら、２五の銀に当てます。▲１六歩で空けておいたマスです。１七の桂は１九の香が守っています。',
                                      1: '△３四銀。後手は銀を引いて守るので、先手に攻める番が回ってきました。',
                                      2: '▲３一飛。相手陣の一番下の段から、１一の香、６一の金、３三の桂に同時に当てます。',
                                      3: '△２九飛成。後手も龍を作りましたが、桂はもうそこにいません。',
                                      4: '▲３三飛成。狙っていた桂を取り、先手も龍（成った飛車）を作りました。３四の銀にも当たっています。',
                                    },
                                    notesEn: {
                                      0: '▲1七桂 saves the knight and attacks the silver on 2e, using the square ▲1六歩 cleared. The lance on 1i protects the knight.',
                                      1: '△3四銀. Gote spends a move retreating the silver, so it is Sente’s turn to attack.',
                                      2: '▲3一飛 attacks the lance on 1a, the gold on 6a and the knight on 3c at once from the back rank.',
                                      3: '△2九飛成. Gote makes a dragon too, but the knight is no longer there.',
                                      4: '▲3三飛成 takes the knight, and Sente also has a dragon, a promoted rook. It attacks the silver on 3d as well.',
                                    },
                                    asks: {
                                      0: '２八の飛車が桂を狙っています。桂を助けながら、後手の駒にも当てる手はどれですか？',
                                      2: '後手が銀を引き、あなたの番です。持ち駒の飛車を相手陣のどこに打てば、いくつもの駒に同時に当たりますか？',
                                      4: '後手は成り込んだだけで、何も取れませんでした。前の手で狙っていた三つの駒のうち、取りながら成れるのはどれですか？',
                                    },
                                    asksEn: {
                                      0: 'The rook on 2h is after your knight. Which move saves the knight and attacks one of Gote’s pieces as well?',
                                      2: 'Gote has retreated the silver, and it is your turn. Where in Gote’s camp does a rook drop attack several pieces at once?',
                                      4: 'Gote promoted but took nothing. You were attacking three pieces. Which one can you take while promoting?',
                                    },
                                    comment:
                                      '桂を一枚得して、どちらも龍を持つ形になりました。形勢はほぼ互角です。次に△４三銀と龍に当てられたら、龍を逃がしながら持ち駒の角を打つ場所を探します。',
                                    commentEn:
                                      'Sente won a knight, and both sides have a dragon. The position is about even. If △4三銀 attacks the dragon next, keep it safe and look for a square to drop the bishop.',
                                  },
                                  {
                                    kind: 'deviation',
                                    moves: 'R*3a 2h2i+',
                                    notes: {
                                      0: '▲３一飛。攻めの形は同じですが、桂を助ける前に打ちました。',
                                      1: '△２九飛成。桂を取って龍ができ、２五の銀も残っています。',
                                    },
                                    notesEn: {
                                      0: '▲3一飛. The attacking drop is the same, but the knight has not been saved first.',
                                      1: '△2九飛成 takes the knight and makes a dragon, while the silver stays on 2e.',
                                    },
                                    punishNote: '先に▲３一飛と打つと、△２九飛成と桂を取られて龍を作られます。',
                                    punishNoteEn: 'Dropping the rook first lets △2九飛成 take the knight and make a dragon.',
                                    comment: 'よい攻めも、順番を間違えると損になります。相手の狙いを消しながら得をする一手があるなら、そちらが先です。',
                                    commentEn:
                                      'A good attack in the wrong order loses material. If one move stops the opponent’s threat and gains something, play that first.',
                                  },
                                ],
                              },
                              {
                                kind: 'deviation',
                                moves: '4f3g P*3f',
                                notes: {
                                  0: '▲３七銀も歩の当たりからは外れますが、金から離れた場所です。',
                                  1: '△３六歩。もう一度、歩で銀に当てられました。',
                                },
                                notesEn: {
                                  0: '▲3七銀 also leaves the pawn’s attack, but it stands away from the golds.',
                                  1: '△3六歩. A second pawn attacks the silver again.',
                                },
                                punishNote: '▲３七銀と引くと、△３六歩とまた歩で追われます。銀が引かされるうえに、３六に後手の拠点が残ります。',
                                punishNoteEn:
                                  'After ▲3七銀, another pawn chases the silver with △3六歩. It has to retreat again, and Gote keeps a strong pawn on 3f.',
                                comment: '引く場所を選ぶときは、次にまた歩で当てられないかまで見ます。５七なら二枚の金とつながり、中央の守りにもなります。',
                                commentEn:
                                  'When choosing a retreat, check whether a pawn can attack the piece again there. On 5g the silver connects with both golds and helps guard the center.',
                              },
                              {
                                kind: 'deviation',
                                slip: [2],
                                moves: '4f5e 5d5e 5f5e R*2h',
                                notes: {
                                  0: '▲５五銀。歩から逃げて前へ出ましたが、５四の歩の目の前です。',
                                  1: '△同歩。５四の歩が銀を取ります。後手の持ち駒には、銀のほかに飛車もあります。',
                                  2: '▲同歩。歩を取り返す間に、相手は飛車を打ち込めます。',
                                  3: '△２八飛。銀を損したうえに、２九の桂も狙われています。',
                                },
                                notesEn: {
                                  0: '▲5五銀 runs forward from one pawn, right in front of the pawn on 5d.',
                                  1: '△同歩 takes the silver with the pawn from 5d. Gote also has a rook in hand.',
                                  2: '▲同歩 wins a pawn back, giving Gote time to drop a rook in Sente’s camp.',
                                  3: '△2八飛. Sente is a silver down, and now the knight on 2i is attacked too.',
                                },
                                punishNote: '▲５五銀は歩の目の前に出る手です。△同歩と取られ、銀が歩に負けてしまいます。',
                                punishNoteEn: '▲5五銀 steps right in front of a pawn. △同歩 takes it, and Sente loses a silver to a pawn.',
                                comment: '歩に狙われて前へ逃げたら、別の歩に取られました。急いで動かすときほど、行き先に相手の歩が利いていないかを先に見ます。',
                                commentEn:
                                  'The silver ran forward from one pawn and was taken by another. The more hurried the move, the more important it is to check whether an enemy pawn covers the destination.',
                              },
                            ],
                          },
                          {
                            kind: 'alt',
                            slip: true,
                            moves: '2e3d 3h3d 5b4c 3d3f',
                            notes: {
                              0: '△３四銀と戻りました。後ろに飛車がいるので安全だと考えた手ですが、誤りです。',
                              1: '▲同飛で銀を取ります。３二の飛車は、３三にいる自分の角が邪魔で取り返せません。',
                              2: '△４三金と上がり、先手の飛車に当ててきました。',
                              3: '▲３六飛と引きます。銀を取ったまま、飛車を安全にしました。',
                            },
                            notesEn: {
                              0: '△3四銀 goes back, trusting the rook behind it. That is a mistake.',
                              1: '▲同飛 takes the silver. Gote’s rook on 3b cannot recapture, because its own bishop on 3c is in the way.',
                              2: '△4三金 steps up and attacks Sente’s rook.',
                              3: '▲3六飛 steps back. Sente keeps the silver, and the rook is safe.',
                            },
                            asks: {
                              1: '銀が元の場所へ逃げ帰りました。３筋を上から下までたどって、並んでいる駒の順番を見てください。',
                              3: '得をしたあとに当てられました。取り返されない場所まで、いったん下がってください。',
                            },
                            asksEn: {
                              1: 'The silver ran home. Look down the third file from top to bottom and check in which order the pieces stand.',
                              3: 'You made your gain and now you are attacked. Step back to where nothing can take you.',
                            },
                            comment:
                              '銀をただで取りました。飛車と銀の間に自分の駒がいると、後ろの飛車は守りになりません。次は▲４五歩のように後手の角をさらに攻め、得を広げます。',
                            commentEn:
                              'Sente won a silver for nothing. A rook behind is no guard when its own piece stands in between. Next, attack the bishop again, for example with ▲4五歩, and build on the gain.',
                          },
                        ],
                      },
                      {
                        kind: 'deviation',
                        moves: '4f3e 3d3e',
                        notes: {
                          0: '▲３五銀と、銀をまっすぐぶつけました。しかし飛車はまだ２八にいて、３五を守る駒がいません。',
                          1: '△同銀。ただで銀を取られました。',
                        },
                        notesEn: {
                          0: '▲3五銀 runs straight into Gote’s silver. But the rook is still on 2h, and nothing protects 3e.',
                          1: '△同銀. The silver is taken for nothing.',
                        },
                        punishNote: '３五の銀を守る駒がいません。△同銀とただで取られます。先に▲３八飛と回り、後ろから支えておきます。',
                        punishNoteEn: 'Nothing protects the silver on 3e, so △同銀 takes it for free. Bring the rook behind it first with ▲3八飛.',
                        comment:
                          '攻めの主役を何ももらわずに失いました。駒をぶつける前に、取られたら取り返せるかを数えます。ここでは飛車を３筋に回してからなら、銀が前へ出られました。',
                        commentEn:
                          'The star of the attack is gone for nothing. Before offering a trade, count whether you can take back. With the rook on the third file first, the silver could have gone forward.',
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    slip: true,
                    moves: '3c2b 2e2d 2c2d 2h2d 4c3d P*3e 3d4c 2d2c+',
                    notes: {
                      0: '△２二角と逃げました。２四を守っていた角の利きがなくなりました。',
                      1: '▲２四歩で飛車先を開きます。角が３三にいた間はできなかった攻めです。',
                      3: '▲同飛で飛車が前へ出ました。次に２三へ成り込めます。',
                      4: '△３四銀と、取り込んでいた歩を取られました。',
                      5: '▲３五歩と打って銀に当てます。後手に銀を逃がす一手を使わせます。',
                      6: '△４三銀と引きました。飛車の前を守る手は、間に合っていません。',
                      7: '▲２三飛成。龍（成った飛車）ができ、２二の角に当たりました。',
                    },
                    notesEn: {
                      0: '△2二角 runs back, and the bishop no longer guards 2d.',
                      1: '▲2四歩 opens the rook’s file, which was impossible while the bishop stood on 3c.',
                      3: '▲同飛 brings the rook forward. Next it can promote on 2c.',
                      4: '△3四銀 takes the pawn on 3d.',
                      5: '▲3五歩 is dropped to attack the silver, so Gote has to spend a move saving it.',
                      6: '△4三銀 goes back. There was no time to guard the squares in front of Sente’s rook.',
                      7: '▲2三飛成 makes a dragon, a promoted rook, and attacks the bishop on 2b.',
                    },
                    asks: {
                      1: '角が引いたことで、守りの利きが一つ消えました。飛車が待っている筋から攻めてください。',
                      5: '後手の銀が飛車の隣まで出てきました。一番安い持ち駒で追い払ってください。',
                      7: '後手は銀を逃がすのに一手使いました。飛車の前に、まだ守りがいるか確かめてください。',
                    },
                    asksEn: {
                      1: 'The bishop’s retreat has removed a guard. Strike on the file where your rook is waiting.',
                      5: 'Gote’s silver has come right beside your rook. Chase it away with your cheapest piece in hand.',
                      7: 'Gote spent a move saving the silver. Check whether anything still guards the squares in front of your rook.',
                    },
                    comment: '守りの角を引かせただけで、龍ができました。次は▲３四歩と進め、龍と歩と４六の銀で後手の角と飛車を攻めます。',
                    commentEn:
                      'Driving the bishop back was enough to make a dragon. Next, push ▲3四歩 and attack the bishop and rook with dragon, pawn and silver together.',
                  },
                ],
              },
            ],
          },
          {
            kind: 'alt',
            moves: '3d3e 4f3e P*3d 2e2d 2c2d 3e2d 3c2d 2h2d',
            notes: {
              0: '△同歩と取ってきました。３四が空き、角の前が薄くなりました。',
              1: '▲同銀。４六で待っていた銀が、歩を取り返しながら前へ出ました。',
              2: '△３四歩と打ち、銀を追い返そうとします。',
              3: '▲２四歩。銀を引かずに攻め続けます。△３五歩と銀を取られても、▲２三歩成で角に当たります。',
              5: '▲同銀で角に当てます。後ろの飛車が銀を守っています。',
              6: '△同角と銀を取りましたが、そこは飛車の正面です。',
              7: '▲同飛。銀を一枚渡して、もっと強い角を手に入れました。',
            },
            notesEn: {
              0: '△同歩 accepts the pawn. The square 3d is empty, so the bishop’s front is thin.',
              1: '▲同銀. The silver that waited on 4f takes the pawn back and moves forward.',
              2: '△3四歩 is dropped to drive the silver away.',
              3: '▲2四歩 keeps attacking instead of retreating. If △3五歩 takes the silver, ▲2三歩成 hits the bishop.',
              5: '▲同銀 attacks the bishop, with the rook behind protecting the silver.',
              6: '△同角 takes the silver but lands right in front of the rook.',
              7: '▲同飛. Sente gave a silver and won the stronger bishop.',
            },
            asks: {
              1: '歩を取られました。このときのために前へ出しておいた駒を使ってください。',
              3: '銀が歩に狙われました。引く前に、飛車と銀が一緒に働ける筋を見てください。',
              7: '銀を取った角が前へ出てきました。そのマスに届く味方を探してください。',
            },
            asksEn: {
              1: 'They took your pawn. Use the piece you moved up for exactly this moment.',
              3: 'A pawn attacks your silver. Before you go back, look at the file where rook and silver can work together.',
              7: 'The bishop that took your silver has come forward. Find a piece of yours that reaches it.',
            },
            comment: '銀と角の交換で得をしました。２筋も開いたので、次は飛車を２三か２一へ進めて成る狙いです。',
            commentEn: 'Sente gained a bishop for a silver. The second file is open too, so the rook aims to promote on 2c or 2a next.',
          },
        ],
      },
      {
        kind: 'alt',
        slip: true,
        moves: '4d4e 8h3c+ 2a3c 4f5e 6d6e 2e2d 2c2d 2h2d',
        notes: {
          0: '△４五歩。角道を開けながら、４六の銀に歩で当ててきました。',
          1: '▲３三角成。銀を逃がす前に、２四を守る角を交換で消します。',
          2: '△同桂と取り返しました。桂が２一からいなくなり、２筋の奥が空きました。',
          3: '▲５五銀と前へかわします。５四に歩がまだいないので、ここなら歩に取られません。６四の歩にも当たっています。',
          4: '△６五歩と、狙われた歩を逃がしました。',
          5: '▲２四歩。角のいなくなった２筋へ、飛車の道を開きます。',
          7: '▲同飛。飛車が前へ出ました。２筋の奥には、もう止める駒がいません。',
        },
        notesEn: {
          0: '△4五歩 opens the diagonal and attacks the silver on 4f with a pawn.',
          1: '▲3三角成. Before saving the silver, Sente trades off the bishop that guards 2d.',
          2: '△同桂 recaptures. The knight has left 2a, so the far end of the second file is empty.',
          3: '▲5五銀 sidesteps forward. Gote has no pawn on 5d yet, so no pawn can take it here. It also attacks the pawn on 6d.',
          4: '△6五歩 saves the attacked pawn.',
          5: '▲2四歩 opens the rook’s road on the file the bishop used to guard.',
          7: '▲同飛. The rook has come forward, and nothing blocks the far end of the file any more.',
        },
        asks: {
          1: '銀が歩に当てられましたが、同時に角どうしの道も開きました。先に消しておきたい守りの駒はどれですか？',
          3: '銀はまだ歩に狙われています。相手の歩が一つも利いていない、前のマスを探してください。',
          5: '２四を守っていた駒は、もう盤の上にいません。飛車を働かせてください。',
        },
        asksEn: {
          1: 'A pawn attacks your silver, but the bishops’ diagonal is open too. Which defender would you like to remove first?',
          3: 'The pawn still attacks your silver. Look for a square in front that no enemy pawn covers.',
          5: 'The piece that guarded 2d is off the board. Put your rook to work.',
        },
        comment: '銀に当てられたのに、逆に飛車が攻め込めました。次は２筋の奥へ成り込みます。後手が△５四歩と銀を追ってきたら、▲６四銀と前へかわします。',
        commentEn:
          'The silver was attacked, yet it is Sente’s rook that breaks in. Next, promote it deep on the second file. If △5四歩 chases the silver, step forward with ▲6四銀.',
      },
    ],
  },
}
