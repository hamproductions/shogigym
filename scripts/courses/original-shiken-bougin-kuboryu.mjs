export default {
  id: 'shikenbisha-vs-bougin--kuboryu',
  title: '久保流四間飛車対棒銀：銀の後ろへ角を打つ',
  titleEn: 'Kubo-style Fourth File Rook vs Climbing Silver: Drop a Bishop Behind the Silver',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'ibisha',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '棒銀に対する６五歩と３筋への飛車転換を新ペタショック定跡（MIT）の候補と照合。角交換後の打ち直し、馬と飛車の攻め、相手の別の応手と失敗例はエンジンで検証して独自に構成し、説明を新しく執筆。',
  goalFormation:
    '後手は美濃囲いに組み、３二飛と６五歩で先手棒銀を待つ。４五歩で角道を開いて角を交換し、２七に打ち直した角を４九で馬にする。飛車は中央から７六へ回り、７九銀の王手から金を取って７九に龍を作る。',
  goalLabel: '馬と龍で先手玉を端へ追う',
  ideas: [
    {
      ja: '相手の銀が飛車の前に出て、隣の歩も一つ上がっていたら、次はその隣の筋で仕掛けてきます。ぶつかる前に飛車をその筋へ回しておけば、交換で開いた筋を自分の飛車も使えます。',
      en: 'When their silver is out in front of the rook and the next pawn has stepped up, that neighboring file is where they will strike. Move your rook there first, and a file opened by trades is yours to use as well.',
    },
    {
      ja: '角道を開く前に、相手が歩や銀で線を止めそうな場所へ自分の歩を利かせます。止めに来た駒を取れるので、開いた角道が閉じにくくなります。',
      en: 'Before you open your bishop’s line, post a pawn so that it covers the square where they would block. Whatever they put in the way can be captured, so the line stays open.',
    },
    {
      ja: '銀が飛車に狙われたとき、逃げずに角道を開いて相手の角に当てる手があります。銀を取られても、角を取り返して飛車の道まで通るなら、逃げるより得です。',
      en: 'When a rook attacks your silver, you may be able to ignore it and open your bishop onto theirs. If you win the bishop in return and your own rook’s file opens too, that beats retreating.',
    },
    {
      ja: '攻めの銀が前へ出たら、銀が通ってきた後ろを見ます。銀は離れた場所を守れないので、空いた所に角を打つと、飛車に当てながら馬を作る狙いができます。',
      en: 'When an attacking silver has climbed forward, look at what it left behind. It no longer guards those squares, so a bishop dropped there can hit the rook and prepare to promote.',
    },
  ],
  goalSfen: 'ln1g3n1/1ks1g3l/1pp4pp/p6P1/3p1S2B/P7P/KP1P2S2/3G3R1/LN+r2+bPNL b SPg5p 1',
  rootComment:
    '先手は右の銀を前へ出す棒銀で、３筋から攻めてきます。後手は四間飛車です。まず玉をしっかり囲い、飛車を３筋へ回して待ちます。攻めてきた銀の後ろに空いた場所へ角を打つのが、このコースの山場です。',
  rootCommentEn:
    'Sente marches the right silver forward, which is called Climbing Silver, and attacks on the third file. Gote plays Fourth File Rook. First Gote castles properly and shifts the rook to the third file to wait. The high point of this course is a bishop drop into the gap the silver leaves behind.',
  line: {
    moves:
      '2g2f 3c3d 7g7f 4c4d 2f2e 2b3c 3i4h 8b4b 5g5f 3a3b 5i6h 5a6b 6h7h 6b7b 4i5h 7b8b 7i6h 7a7b 6h5g 4a5b 6i6h 5c5d 3g3f 3b4c 4g4f 6c6d 4h3g 1a1b 3g2f 4b3b 3f3e 6d6e 3e3d',
    asks: {
      5: '先手は次に歩をぶつけて、飛車を前へ出したいようです。ぶつかる場所を、先に守ってください。',
      23: '先手は３筋と４筋の歩を狙ってきそうです。一つの駒で、二つの歩を同時に守ってください。',
      29: '先手の歩と銀が３筋に集まってきました。戦いが始まる前に、強い駒をその筋へ回してください。',
      31: 'あとで角の道を開くつもりです。先手がその斜めの線をふさぎそうな場所を、今のうちに見張っておいてください。',
    },
    asksEn: {
      5: 'Sente wants to trade pawns next and bring the rook forward. Guard the point of contact before it happens.',
      23: 'Sente is going to aim at your pawns on the third and fourth files. Protect both of them with a single piece.',
      29: 'Sente’s pawn and silver are gathering on the third file. Bring a strong piece to that file before the fight begins.',
      31: 'You plan to open your bishop’s line later. Get ready now: guard the square where Sente would block that diagonal.',
    },
    notes: {
      1: '△３四歩で角の道を開けます。３三も空くので、あとで角が一つ上がれます。',
      3: '△４四歩で角の道をいったん閉じます。早い角交換を避けて、先に玉を囲う作戦です。',
      4: '▲２五歩。次に▲２四歩とぶつけて、飛車を前へ出す狙いです。',
      5: '△３三角で２四を守ります。先手の飛車が出てきたら、角で取れる形です。',
      7: '△４二飛で４四の歩を後ろから支えます。相手の攻める筋がわかったら、横へ回り直すこともできます。',
      9: '△３二銀で３三の角を守ります。次に前へ出る準備にもなっています。',
      11: '△６二玉。飛車が横へ動いて空いた側へ、玉を運び始めます。先手の飛車から遠い側です。',
      13: '△７二玉。静かなうちに歩いておくと、戦いの最中に玉へ手をかけずにすみます。',
      15: '△８二玉。２筋から十分に離れました。次は銀と金で、玉のまわりを固めます。',
      17: '△７二銀。銀を玉の横に置く「美濃囲い」という守りの形です。',
      19: '△５二金。６一の金が、７二の銀とこの金の両方を守っています。横からの攻めに強い形です。',
      21: '△５四歩。５五に歩を利かせて、先手の歩や銀が中央へ出てくるのを防ぎます。',
      22: '▲３六歩。先手が３筋から攻める準備を始めました。',
      23: '△４三銀。ここなら３四と４四の歩を二つとも守れます。棒銀が狙う所を、先に強くしました。',
      25: '△６四歩。戦いと反対側の歩も一つ進めておきます。あとで反撃に使います。',
      27: '△１二香。１一は先手の角が通る斜めの線の先にあります。取られる前に香をよけました。',
      28: '▲２六銀。飛車の前まで銀が出てきました。次は▲３五歩と攻めてきます。',
      29: '△３二飛。戦いが起きそうな３筋へ、先に飛車を回します。歩が交換されれば、こちらの飛車も働きます。',
      30: '▲３五歩。３筋で歩をぶつけてきました。△同歩なら、▲同銀と前へ出るつもりです。',
      31: '△６五歩。６六に歩を利かせました。あとで角の道を開いたとき、先手がそこで道をふさぎにくくなります。',
      32: '▲３四歩。歩を取りながら、３三の角に当ててきました。',
    },
    notesEn: {
      1: '△3四歩 opens the bishop’s path. It also empties 3c, so the bishop can step up later.',
      3: '△4四歩 closes the bishop’s path for now. Gote avoids an early bishop trade and castles first.',
      4: '▲2五歩 plans ▲2四歩 next, to trade pawns and bring the rook forward.',
      5: '△3三角 guards 2d. If Sente’s rook comes out there, the bishop can take it.',
      7: '△4二飛 backs the pawn on 4d. Once Gote sees where Sente attacks, the rook can slide sideways again.',
      9: '△3二銀 protects the bishop on 3c and gets ready to step forward next.',
      11: '△6二玉 starts the king toward the side the rook has left, far from Sente’s rook.',
      13: '△7二玉 walks on while things are quiet, so that no king move is needed in the middle of the fight.',
      15: '△8二玉 is far enough from the second file. Next, a silver and golds will build walls around the king.',
      17: '△7二銀 places the silver beside the king. This castle is called Mino.',
      19: '△5二金 completes the shape. The gold on 6a protects both the silver on 7b and this gold, which makes the castle strong against attacks from the side.',
      21: '△5四歩 covers 5e with a pawn, keeping Sente’s pawn and silver out of the center.',
      22: '▲3六歩 is Sente’s first step toward an attack on the third file.',
      23: '△4三銀 protects the pawns on 3d and 4d at the same time, right where Climbing Silver will aim.',
      25: '△6四歩 moves a pawn on the other side of the board, to be used in a counterattack later.',
      27: '△1二香 steps off 1a, which lies at the end of Sente’s long bishop diagonal. The lance leaves before it can be taken.',
      28: '▲2六銀 puts the silver in front of the rook. Next comes ▲3五歩.',
      29: '△3二飛 brings the rook to the third file before the fight starts. If the pawns are traded, Gote’s rook will be active too.',
      30: '▲3五歩 makes contact on the third file. After △同歩 Sente wants ▲同銀, stepping forward.',
      31: '△6五歩 covers 6f. When the bishop’s path opens later, Sente will find it hard to block the diagonal there.',
      32: '▲3四歩 takes a pawn and attacks the bishop on 3c.',
    },
    branches: [
      {
        kind: 'main',
        moves: '4c3d',
        asks: {
          0: '歩が大駒に当たっています。逃げるより得な応じ方を探してください。',
        },
        asksEn: {
          0: 'A pawn attacks your big piece. Look for a better answer than running away.',
        },
        notes: {
          0: '△同銀で歩を取り返し、角への当たりも消しました。',
        },
        notesEn: {
          0: '△同銀 takes the pawn back and removes the attack on the bishop.',
        },
        branches: [
          {
            kind: 'main',
            moves: '9g9f 9c9d 2h3h',
            notes: {
              0: '▲９六歩。先手は攻めを急がず、端に玉の逃げ道を作りました。',
              1: '△９四歩。こちらも端の歩を突き返して、玉の逃げ道を作ります。先手の歩も、簡単には進めなくなりました。',
              2: '▲３八飛。３四の銀を狙っています。３二の飛車は、間に角がいるので銀を守れていません。',
            },
            notesEn: {
              0: '▲9六歩 takes its time and makes an escape square for the king on the edge.',
              1: '△9四歩 answers in kind. Gote’s king gets an escape square too, and Sente’s edge pawn cannot easily advance.',
              2: '▲3八飛 attacks the silver on 3d. Gote’s rook on 3b cannot protect it, because the bishop stands in between.',
            },
            branches: [
              {
                kind: 'main',
                moves: '4d4e',
                asks: {
                  0: '前に出た銀が飛車に狙われました。逃げる代わりに、もっと大きな駒を狙い返してください。',
                },
                asksEn: {
                  0: 'The rook attacks your advanced silver. Instead of running, aim at something bigger.',
                },
                notes: {
                  0: '△４五歩で角の道を開き、８八の角に当てます。▲３四飛と銀を取られても、△８八角成と角を取れます。',
                },
                notesEn: {
                  0: '△4五歩 opens the bishop’s path and attacks the bishop on 8h. If ▲3四飛 takes the silver, △8八角成 takes the bishop.',
                },
                branches: [
                  {
                    kind: 'main',
                    slip: true,
                    moves: '4f4e 3c8h+ 7h8h B*2g',
                    asks: {
                      1: '先手は歩を取りましたが、大駒の問題を放っておきました。王手になる手で得をしてください。',
                      3: '前へ出た先手の銀の後ろに、空いた場所があります。飛車に当てながら、次に成れる所へ持ち駒を打ってください。',
                    },
                    asksEn: {
                      1: 'Sente took a pawn but left the problem of the big pieces unsolved. Punish it with a check.',
                      3: 'There is a gap behind Sente’s advanced silver. Drop a piece there that attacks the rook and can promote next.',
                    },
                    notes: {
                      0: '▲同歩。角の交換を見送って、歩を取りました。３四の銀は、まだ飛車に狙われています。',
                      1: '△８八角成は、角を取りながらの王手です。角がどいたので、３二の飛車が３四の銀を守るようになりました。',
                      2: '▲同玉。角は一枚ずつの交換ですが、先手の玉は囲いから引き出されました。',
                      3: '△２七角。銀が前へ出たので、その後ろが空いています。３八の飛車に当てながら、次に馬を作る狙いです。',
                    },
                    notesEn: {
                      0: '▲同歩 takes the pawn instead of trading bishops. The rook still attacks the silver on 3d.',
                      1: '△8八角成 takes the bishop with check. With the bishop gone from 3c, the rook on 3b now protects the silver on 3d.',
                      2: '▲同玉 evens the bishop trade, but Sente’s king has been pulled out of its castle.',
                      3: '△2七角 uses the gap behind the advanced silver. It attacks the rook on 3h and wants to promote next.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '3h2h 2g4i+ 2f3g 3d4e',
                        asks: {
                          1: '飛車が逃げながら、打った駒を狙い返してきました。逃げる手で、その駒を強くしてください。',
                          3: '守られていない先手の歩があります。それを取りながら、自分の飛車の道も開いてください。',
                        },
                        asksEn: {
                          1: 'The rook has moved away and now attacks the piece you dropped. Escape in a way that makes it stronger.',
                          3: 'One of Sente’s pawns has no protection. Take it and open your rook’s path with the same move.',
                        },
                        notes: {
                          0: '▲２八飛。飛車は逃げながら、２七の角を狙い返しています。',
                          1: '△４九角成。角が成って馬になり、前後左右にも一マス動けます。さっそく５八の金に当たっています。',
                          2: '▲３七銀。攻めに出た銀が、３筋の守りに戻りました。',
                          3: '△４五銀で歩を取りました。銀が３筋からどいたので、３二の飛車も３七の銀に当たっています。',
                        },
                        notesEn: {
                          0: '▲2八飛 escapes and attacks the bishop on 2g.',
                          1: '△4九角成 makes a horse, which can also step one square straight in any direction. It already attacks the gold on 5h.',
                          2: '▲3七銀 brings the attacking silver back to defend the third file.',
                          3: '△4五銀 takes a pawn. The silver has left the third file, so the rook on 3b now attacks the silver on 3g.',
                        },
                        comment:
                          '後手は先手陣に馬を作り、玉は美濃囲いで守られています。先手の玉は囲いの外です。次は、飛車が当たっている３七の銀と、中央の５六の歩を狙います。',
                        commentEn:
                          'Gote has a horse inside Sente’s camp and a king safe in the Mino castle, while Sente’s king is outside its own castle. Next, aim at the silver on 3g, which the rook attacks, and at the center pawn on 5f.',
                        branches: [
                          {
                            kind: 'main',
                            slip: true,
                            moves: 'B*2f 5d5e 2e2d',
                            asks: {
                              1: '次は中央の先手の歩を取りに行きたいところです。取り返されても攻めが続くように、味方を一枚増やしてください。',
                            },
                            asksEn: {
                              1: 'You want to take Sente’s center pawn next. First bring one more helper, so that the attack goes on even after a recapture.',
                            },
                            notes: {
                              0: '▲２六角。飛車に狙われた３七の銀を、角で守りました。',
                              1: '△５五歩で５六に利く味方を一枚増やしました。次は銀でも歩でも取りに行けます。',
                              2: '▲２四歩。先手は受けずに、２筋で攻めてきました。',
                            },
                            notesEn: {
                              0: '▲2六角 protects the silver on 3g, which the rook was attacking.',
                              1: '△5五歩 adds a second attacker on 5f. Next Gote can take there with the silver or with the pawn.',
                              2: '▲2四歩 attacks on the second file instead of defending.',
                            },
                            branches: [
                              {
                                kind: 'main',
                                slip: [3],
                                moves: '4e5f 5g5f 5e5f 1g1f',
                                notes: {
                                  0: '△５六銀と歩を取り、銀の交換を迫ります。わかりやすい手ですが、銀を残す△５六歩や、飛車を浮く△３四飛の方が有力です。',
                                  1: '▲同銀と取り返しました。',
                                  2: '△同歩で銀を取り返しました。５六に残った歩が、先手の金の近くで攻めの足場になります。',
                                  3: '▲１六歩。先手は一度、様子を見ました。',
                                },
                                notesEn: {
                                  0: '△5六銀 takes the pawn and offers a silver trade. It is easy to understand, but △5六歩, keeping the silver, and △3四飛, lifting the rook, are both stronger.',
                                  1: '▲同銀 recaptures.',
                                  2: '△同歩 wins the silver back. The pawn left on 5f is a foothold close to Sente’s golds.',
                                  3: '▲1六歩 waits to see what Gote does.',
                                },
                                branches: [
                                  {
                                    kind: 'main',
                                    slip: [1, 11],
                                    moves: '3b3c 2f1e 3c5c P*5d 5c5d S*4e 5d8d 4e5f 8d7d 5f4e 7d7f P*3i',
                                    asks: {
                                      2: '横へ自由に動ける大駒があります。中央に残した歩を、後ろから支えてください。',
                                      6: '銀に大駒を狙われました。大きく横へ逃げて、先手の玉と同じ筋に立ってください。',
                                      10: '先手玉の近くに、守りのない歩があります。取りながら玉に近づいてください。',
                                    },
                                    asksEn: {
                                      2: 'One of your big pieces can now slide sideways freely. Support the pawn you left in the center from behind.',
                                      6: 'The silver attacks your big piece. Make a long sideways escape and stand on the same file as Sente’s king.',
                                      10: 'There is an unprotected pawn near Sente’s king. Take it and move closer to the king.',
                                    },
                                    notes: {
                                      0: '△３三飛。飛車を一つ上げて、横へ動けるようにします。すぐに馬で飛車に当てる△３九馬は、さらに有力です。',
                                      1: '▲１五角。角が２六から離れたので、３七の銀を守る駒は桂だけになりました。',
                                      2: '△５三飛。中央へ回り、５六の歩を後ろから支えます。',
                                      3: '▲５四歩。歩を捨てて、飛車の道を止めに来ました。',
                                      4: '△同飛。守られていない歩なので、安心して取れます。',
                                      5: '▲４五銀。持ち駒の銀で、飛車と５六の歩を同時に狙ってきました。',
                                      6: '△８四飛。銀から逃げて、８八の玉と同じ筋に立ちました。５六の歩は渡しますが、玉を狙う方が大事です。',
                                      7: '▲５六銀と、残っていた歩を取りました。',
                                      8: '△７四飛。守りのない７六の歩を狙います。取れれば、玉のすぐ近くまで飛車が進みます。',
                                      9: '▲４五銀。飛車が７六へ来ると横から取られるので、先に銀をよけました。',
                                      10: '△７六飛で歩を取り、先手玉のすぐ近くまで来ました。次は飛車の力を借りた王手が狙えます。',
                                      11: '▲３九歩は失敗です。馬の動きを止めても、玉の守りが足りません。▲７七歩と飛車の道を止める場面でした。',
                                    },
                                    notesEn: {
                                      0: '△3三飛 lifts the rook so that it can move sideways. △3九馬, attacking the rook with the horse at once, is even stronger.',
                                      1: '▲1五角 leaves 2f, so only the knight still protects the silver on 3g.',
                                      2: '△5三飛 swings to the center and supports the pawn on 5f from behind.',
                                      3: '▲5四歩 gives up a pawn to block the rook’s path.',
                                      4: '△同飛 is safe, because nothing protects that pawn.',
                                      5: '▲4五銀 drops a silver that attacks the rook and the pawn on 5f at the same time.',
                                      6: '△8四飛 escapes and stands on the same file as the king on 8h. The pawn on 5f is lost, but aiming at the king matters more.',
                                      7: '▲5六銀 takes the pawn that was left behind.',
                                      8: '△7四飛 aims at the unprotected pawn on 7f. Taking it will bring the rook right next to the king.',
                                      9: '▲4五銀 moves away first, because a rook on 7f could take it from the side.',
                                      10: '△7六飛 takes the pawn and comes close to Sente’s king. Next, Gote can give a check backed by the rook.',
                                      11: '▲3九歩 is a mistake. It stops the horse but leaves the king short of defenders. ▲7七歩, blocking the rook, was needed.',
                                    },
                                    branches: [
                                      {
                                        kind: 'main',
                                        moves: 'S*7i 8h9g 7i6h+ 5h6h 7f7i+',
                                        asks: {
                                          0: '馬の近くの歩より、急ぐ所があります。飛車が後ろで守ってくれる場所から、王手をかけてください。',
                                          2: '玉を端へ追い出しました。次は、玉のそばで守っている駒をはがしてください。',
                                          4: '玉の守りが薄くなりました。敵陣の奥まで入って、いちばん強い駒を作ってください。',
                                        },
                                        asksEn: {
                                          0: 'Something is more urgent than the pawn next to your horse. Give a check from a square that your rook protects.',
                                          2: 'The king has been driven to the edge. Now strip away a piece that guards it.',
                                          4: 'The king has few defenders left. Go deep into the camp and make your strongest piece.',
                                        },
                                        notes: {
                                          0: '△７九銀で王手です。７六の飛車が縦に守っているので、玉は銀を取れません。',
                                          1: '▲９七玉。玉は端へ逃げました。',
                                          2: '△６八銀成で金を取ります。成った銀は取り返されますが、玉の守りが一枚減ります。',
                                          3: '▲同金と取り返しました。７九を守る駒がいなくなっています。',
                                          4: '△７九飛成で龍ができました。８九の桂と６八の金に、同時に当たっています。',
                                        },
                                        notesEn: {
                                          0: '△7九銀 is check. The rook on 7f protects the silver along the file, so the king cannot take it.',
                                          1: '▲9七玉 runs to the edge.',
                                          2: '△6八銀成 takes a gold. The promoted silver will be recaptured, but the king loses a defender.',
                                          3: '▲同金 recaptures, and now nothing guards 7i.',
                                          4: '△7九飛成 makes a dragon that attacks the knight on 8i and the gold on 6h at the same time.',
                                        },
                                        comment:
                                          '後手は龍と馬を先手陣に作り、先手玉を端へ追い出しました。自分の玉は美濃囲いの中で無傷です。次は△８九龍と桂を取り、攻めの駒を増やして玉に迫ります。',
                                        commentEn:
                                          'Gote has a dragon and a horse inside Sente’s camp, and Sente’s king has been driven to the edge. Gote’s own king is untouched in its Mino castle. Next, take the knight with △8九龍 and use it to close in on the king.',
                                      },
                                      {
                                        kind: 'deviation',
                                        moves: '4i3i P*7g',
                                        notes: {
                                          1: '▲７七歩。飛車に当てながら、７筋をふさぎました。△７九銀の王手は、もう飛車に守ってもらえません。',
                                        },
                                        notesEn: {
                                          1: '▲7七歩 attacks the rook and blocks its file. A silver check on 7i would no longer be protected.',
                                        },
                                        punishNote: '△３九馬は歩を一枚取るだけの手です。▲７七歩で飛車の道を止められ、王手のチャンスを逃します。',
                                        punishNoteEn:
                                          'The horse wins only a pawn on 3i. Sente gets time for ▲7七歩, the rook is blocked, and the chance to give check is gone.',
                                        comment: '後手はまだ優勢ですが、いちばん良い場面を逃しました。取れる駒を見つけても、先に王手と玉の守りを見ます。',
                                        commentEn:
                                          'Gote is still better, but the best moment has passed. Even when a piece can be taken, look at checks and at the king’s defenders first.',
                                      },
                                    ],
                                  },
                                  {
                                    kind: 'alt',
                                    moves: '4i3i 2d2c+ 3b3d 2c1b 3i2h 3g2h',
                                    notes: {
                                      0: '△３九馬。馬で２八の飛車を狙う、もう一つの有力な手です。',
                                      1: '▲２三歩成。先手は飛車を見捨てて、成った歩で３二の飛車を狙ってきました。',
                                      2: '△３四飛とよけます。先手の飛車は狙われたままなので、あわてて取らなくても大丈夫です。',
                                      3: '▲１二と。香を取りました。',
                                      4: '△２八馬で飛車を取ります。馬は取り返されますが、もっと強い駒が手に入りました。',
                                      5: '▲同銀と馬を取り返しました。',
                                    },
                                    notesEn: {
                                      0: '△3九馬 attacks the rook on 2h with the horse. This is the other strong move here.',
                                      1: '▲2三歩成 abandons the rook and attacks Gote’s rook on 3b with the promoted pawn.',
                                      2: '△3四飛 steps aside. Sente’s rook is still under attack, so there is no hurry to take it.',
                                      3: '▲1二と takes a lance.',
                                      4: '△2八馬 takes the rook. The horse will be recaptured, but Gote gets the stronger piece.',
                                      5: '▲同銀 takes the horse back.',
                                    },
                                    comment:
                                      '後手は馬と引きかえに飛車を取りました。３七の銀も２八へ引かされています。次は△５七歩成と、５六の歩を成って中央から攻めます。',
                                    commentEn:
                                      'Gote traded the horse for a rook, and the silver on 3g was pulled back to 2h. Next, △5七歩成 promotes the pawn on 5f and attacks through the center.',
                                  },
                                ],
                              },
                              {
                                kind: 'alt',
                                moves: '3b3d 2d2c+ 5e5f 5g4h P*3f',
                                notes: {
                                  0: '△３四飛。先に飛車を一つ浮きます。▲２三歩成とされても、飛車はもう３二にいないので当たりません。',
                                  1: '▲２三歩成。と金（成った歩）はできましたが、狙える大きな駒がありません。',
                                  2: '△５六歩。中央の歩を取り、５七の銀に当てます。',
                                  3: '▲４八銀と逃げました。この銀が、３七の銀の下がる場所をふさいでいます。',
                                  4: '△３六歩。３七の銀の頭に打ちます。飛車と４五の銀が支えているので、取られても取り返せます。',
                                },
                                notesEn: {
                                  0: '△3四飛 lifts the rook first. If ▲2三歩成 comes, the rook is no longer on 3b to be attacked.',
                                  1: '▲2三歩成 makes a tokin, a promoted pawn, but it has no big piece to attack.',
                                  2: '△5六歩 takes the center pawn and attacks the silver on 5g.',
                                  3: '▲4八銀 runs away, but it blocks the square where the silver on 3g could retreat.',
                                  4: '△3六歩 is dropped in front of the silver on 3g. The rook and the silver on 4e support the pawn, so Gote can take back.',
                                },
                                comment: '３七の銀には安全な逃げ場がありません。次に△３七歩成と、歩で銀を取れます。',
                                commentEn: 'The silver on 3g has no safe square to go to. Next, △3七歩成 takes a silver with a pawn.',
                              },
                              {
                                kind: 'alt',
                                moves: '5e5f 5g4h P*4g 4h4g P*4f 4g3h 4i3i',
                                notes: {
                                  0: '△５六歩と歩で取ります。銀を盤に残したまま、今度は歩で５七の銀を追えるのが長所です。',
                                  1: '▲４八銀と逃げました。',
                                  2: '△４七歩。歩を一枚渡して、銀をもう一度前へ呼びます。',
                                  3: '▲同銀と取りました。',
                                  4: '△４六歩。同じ銀にもう一度歩を当てます。４五の銀が後ろからこの歩を守っています。',
                                  5: '▲３八銀。銀は飛車のそばまで追い返されました。',
                                  6: '△３九馬。馬が２八の飛車、３八の銀、２九の桂に同時に当たりました。',
                                },
                                notesEn: {
                                  0: '△5六歩 takes with the pawn. The silver stays on the board, and the pawn now chases the silver on 5g.',
                                  1: '▲4八銀 runs away.',
                                  2: '△4七歩 gives up a pawn to call the silver forward again.',
                                  3: '▲同銀 takes it.',
                                  4: '△4六歩 hits the same silver with another pawn. The silver on 4e protects this pawn from behind.',
                                  5: '▲3八銀 has been driven all the way back beside the rook.',
                                  6: '△3九馬 attacks the rook on 2h, the silver on 3h and the knight on 2i at the same time.',
                                },
                                comment: '後手は歩で銀を追い回し、馬で三つの駒を同時に狙っています。次に飛車を逃がされても、逃げ遅れた桂や銀を馬で狙えます。',
                                commentEn:
                                  'Gote drove the silver around with pawns, and the horse now attacks three pieces at once. If the rook runs away next, the horse can still go after the knight or the silver left behind.',
                              },
                            ],
                          },
                        ],
                      },
                      {
                        kind: 'alt',
                        slip: true,
                        moves: '5h4h 2g3h+ 4h3h 3d4e',
                        asks: {
                          1: '先手は大駒を逃がしませんでした。取り返されたあと、どちらの駒が強いかを比べてください。',
                          3: 'もう一つ、守られていない歩があります。取りながら、自分の飛車の道を開いてください。',
                        },
                        asksEn: {
                          1: 'Sente did not move the big piece away. Compare which piece is stronger after the recapture.',
                          3: 'There is one more unprotected pawn. Take it and open your rook’s path at the same time.',
                        },
                        notes: {
                          0: '▲４八金。飛車を金で守りましたが、角と飛車の交換は止められません。先手の失敗です。',
                          1: '△３八角成で飛車を取ります。角を渡しても、もっと強い飛車が手に入ります。',
                          2: '▲同金と取り返しました。',
                          3: '△４五銀。歩を取りながら３筋を空けました。今度は３二の飛車が３八の金に当たっています。',
                        },
                        notesEn: {
                          0: '▲4八金 protects the rook with a gold, but it cannot stop the trade of a bishop for a rook. That is a mistake.',
                          1: '△3八角成 takes the rook. Gote gives up a bishop but gets the stronger piece.',
                          2: '▲同金 recaptures.',
                          3: '△4五銀 takes a pawn and clears the third file. Now the rook on 3b attacks the gold on 3h.',
                        },
                        comment: '後手は角と引きかえに飛車を取り、歩も得しました。次は取った飛車を△４九飛と先手陣の奥へ打ち、守りの駒を後ろから狙います。',
                        commentEn:
                          'Gote traded a bishop for a rook and won a pawn too. Next, drop the rook deep in Sente’s camp with △4九飛 and attack the defenders from behind.',
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    slip: true,
                    moves: '3h3d 3c8h+ 7h8h 3b3d',
                    asks: {
                      1: '銀を取られました。でも、こちらの大駒の前も開いています。王手になる取り方で仕返しをしてください。',
                      3: '大駒が一つ動いて、後ろの大駒の道が通りました。その道の先を見てください。',
                    },
                    asksEn: {
                      1: 'You lost a silver, but the way in front of your big piece is open. Strike back with a capture that gives check.',
                      3: 'One big piece moved, and the path of the big piece behind it opened. Look at the end of that path.',
                    },
                    notes: {
                      0: '▲３四飛。銀を取りましたが、８八の角は狙われたままです。先手の欲張りすぎです。',
                      1: '△８八角成は、角を取りながらの王手です。先手は次の手で玉を何とかしなければなりません。',
                      2: '▲同玉と馬を取り返しました。３四の飛車を逃がす時間はありませんでした。',
                      3: '△３四飛。角が３三からいなくなったので、３二の飛車がまっすぐ届きました。飛車を取り返しています。',
                    },
                    notesEn: {
                      0: '▲3四飛 takes the silver, but the bishop on 8h is still under attack. Sente is too greedy.',
                      1: '△8八角成 takes the bishop with check, so Sente has to spend the next move on the king.',
                      2: '▲同玉 takes the horse. There was no time to save the rook on 3d.',
                      3: '△3四飛 works because the bishop has left 3c. The rook on 3b runs straight up the file and takes the other rook.',
                    },
                    comment: '後手は銀一枚を渡して飛車を取りました。角は一枚ずつの交換です。次は取った飛車を先手陣の奥へ打ち、金や桂を後ろから狙います。',
                    commentEn:
                      'Gote gave a silver and won a rook, while the bishops were traded. Next, drop the rook deep in Sente’s camp and attack the golds and knights from behind.',
                  },
                  {
                    kind: 'alt',
                    moves: '8h3c+',
                    notes: {
                      0: '▲３三角成。角を取られる前に、先手から交換しました。落ち着いた良い応手です。',
                    },
                    notesEn: {
                      0: '▲3三角成 trades before the bishop can be taken. This is a calm, good reply.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '3b3c B*2b 3c3b 2b1a+ 3d4c',
                        asks: {
                          0: '取り返せる駒は二つあります。狙われている銀も一緒に守れる方を選んでください。',
                          2: '打たれた角に大駒を狙われました。銀を守ったまま、打たれた駒を狙い返せる場所はどこでしょうか？',
                          4: '銀が先手の飛車に狙われたままです。自分の飛車の道を通しながら、守りに戻してください。',
                        },
                        asksEn: {
                          0: 'Two pieces can recapture. Choose the one that also protects your threatened silver.',
                          2: 'The dropped bishop attacks your big piece. Where can it keep guarding the silver and attack the bishop in return?',
                          4: 'Sente’s rook still attacks your silver. Bring it back to the defense and open your own rook’s path.',
                        },
                        notes: {
                          0: '△同飛。飛車で取ると、３三から３四の銀を守れます。桂で取ると、飛車の道がふさがってしまいます。',
                          1: '▲２二角。３三の飛車に当てながら、隅で馬を作るつもりです。',
                          2: '△３二飛。飛車を引きながら、２二の角に当て返しました。３四の銀も後ろから守ったままです。',
                          3: '▲１一角成。馬はできましたが、先に△１二香とよけておいたので、取られる香がいません。',
                          4: '△４三銀と引くと、飛車どうしが向かい合います。▲３二飛成なら△同銀と取り返せます。',
                        },
                        notesEn: {
                          0: '△同飛 lets the rook protect the silver on 3d from 3c. Taking with the knight would block the rook’s path.',
                          1: '▲2二角 attacks the rook on 3c and wants to make a horse in the corner.',
                          2: '△3二飛 pulls back and attacks the bishop on 2b in return, while still guarding the silver on 3d from behind.',
                          3: '▲1一角成 makes a horse, but thanks to △1二香 earlier there is no lance to take there.',
                          4: '△4三銀 steps back, and the rooks now face each other. After ▲3二飛成 Gote recaptures with △同銀.',
                        },
                        comment: 'ここはまだ互角ですが、後手は銀も香も取られずに受けました。次は△３三角と打って、隅の馬を追います。',
                        commentEn:
                          'The game is still even, but Gote has defended without losing the silver or the lance. Next, drop a bishop with △3三角 and chase the horse in the corner.',
                      },
                      {
                        kind: 'deviation',
                        moves: '2a3c 3h3d',
                        notes: {
                          1: '▲３四飛。守りのなくなった銀を、ただで取られました。',
                        },
                        notesEn: {
                          1: '▲3四飛 takes the unprotected silver for nothing.',
                        },
                        punishNote: '△同桂と取ると、桂が３二の飛車の道をふさぎます。３四の銀を守る駒がなくなりました。',
                        punishNoteEn: 'With the knight on 3c, the rook on 3b is blocked and nothing protects the silver on 3d.',
                        comment: '取り返す駒を選ぶときは、取ったあとに味方の道が通るか、ふさがるかも見ます。ここは飛車で取る場面でした。',
                        commentEn:
                          'When choosing which piece recaptures, also check whether it opens or blocks the path of the other pieces. Here the rook was the right choice.',
                      },
                    ],
                  },
                ],
              },
              {
                kind: 'deviation',
                moves: '3d2e 2f2e',
                notes: {
                  1: '▲同銀で、銀をただで取られました。２五を守る後手の駒はありません。',
                },
                notesEn: {
                  1: '▲同銀 takes the silver for nothing. No Gote piece protects 2e.',
                },
                punishNote: '△２五銀と歩を取ると、そこは２六の銀のすぐ前です。歩一枚のために銀を失います。',
                punishNoteEn: 'Taking the pawn on 2e puts the silver right in front of the silver on 2f. Gote loses a silver for one pawn.',
                comment: '逃げながら歩が取れるときも、着いた場所に相手の利きがないかを先に見ます。',
                commentEn: 'Even when an escape also wins a pawn, first check whether an enemy piece covers the new square.',
              },
            ],
          },
          {
            kind: 'alt',
            slip: true,
            moves: '2f3e 3d3e 2h3h 3c5a',
            asks: {
              1: '先手の銀が目の前に来ました。その銀を守っている駒があるか、確かめてください。',
              3: '前へ出た銀が飛車に狙われました。後ろにいる自分の飛車の力を、銀まで届かせてください。',
            },
            asksEn: {
              1: 'Sente’s silver has come right in front of yours. Check whether anything protects it.',
              3: 'The rook attacks your advanced silver. Let the power of your own rook behind it reach that silver.',
            },
            notes: {
              0: '▲３五銀と、銀だけが前へ出てきました。３五を守る味方がいません。先手の失敗です。',
              1: '△同銀で銀をただで取りました。',
              2: '▲３八飛。取られた仕返しに、３五の銀を狙ってきました。',
              3: '△５一角。角が３筋からどいたので、３二の飛車が３五の銀まで届きます。これで銀は守られました。',
            },
            notesEn: {
              0: '▲3五銀 steps forward alone, with nothing protecting 3e. That is a mistake.',
              1: '△同銀 takes the silver for nothing.',
              2: '▲3八飛 attacks the silver on 3e in return.',
              3: '△5一角 leaves the third file, so the rook on 3b now reaches the silver on 3e and protects it.',
            },
            comment: '後手は銀を一枚得しました。▲４四角と暴れてきたら、△４九銀と打って３八の飛車と５八の金を同時に狙います。',
            commentEn:
              'Gote is a silver ahead. If Sente lashes out with ▲4四角, drop the silver with △4九銀 and attack the rook on 3h and the gold on 5h at once.',
          },
        ],
      },
      {
        kind: 'deviation',
        moves: '3c2b 2f3e',
        notes: {
          1: '▲３五銀。３四の歩を足場に、銀がのびのびと前へ出てきました。次は▲２四歩からの攻めが続きます。',
        },
        notesEn: {
          1: '▲3五銀 comes forward freely, using the pawn on 3d as a foothold. Next Sente continues with ▲2四歩.',
        },
        punishNote: '△２二角と逃げると、３四の歩が後手陣の目の前に残ります。角も狭い場所に閉じ込められました。',
        punishNoteEn: 'If the bishop runs to 2b, the pawn on 3d stays right in front of Gote’s camp, and the bishop is shut in a corner.',
        comment: '当たってきた歩を取れるなら、逃げる前に取ります。△同銀なら歩を取り返し、銀も前へ出られました。',
        commentEn: 'If the attacking pawn can be taken, take it before thinking of running. △同銀 would have won the pawn back and brought the silver forward.',
      },
    ],
  },
}
