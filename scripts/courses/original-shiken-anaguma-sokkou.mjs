export default {
  id: 'shikenbisha-vs-anaguma--sokkou',
  title: '四間飛車の速攻：穴熊が完成する前に４筋から攻める',
  titleEn: 'Fourth File Rook Rapid Attack: Strike Before the Anaguma Is Done',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'ibisha',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '玉３九で待機し右桂と角を使う四間飛車の標準的な速攻構想を、新ペタショック定跡（MIT）の候補手と照合。端の桂捨ての失敗、桂交換からの攻め、角への取り返しを独立した比較枝として新しく構成。',
  goalFormation: '先手は玉３九・銀３八のまま、飛車を４八へ回して４筋の歩を取り込む。桂を交換して２五へ打ち直し、後手玉が隅へ入る前に飛車、角、桂を攻めに使う。',
  goalLabel: '穴熊の完成前に４筋から攻める',
  ideas: [
    {
      ja: '桂で追われた相手の角は、端の近くへ逃げながら、こちらの玉の近くへ利きを通してきます。追い払って安心せず、新しい斜めの線の先を自陣までたどります。',
      en: 'When your knight chases their bishop to the side, its new line may run close to your king. Do not relax after driving it off; follow the diagonal all the way into your camp.',
    },
    {
      ja: '攻めの歩を突くと相手の角道が開くときは、成り込まれるマスに先に銀を利かせます。その一手があれば、飛び込んできた角を取れるので、攻めを止めずに済みます。',
      en: 'When pushing your attacking pawn would open their bishop’s line, first put a silver on guard where it would promote. Then the bishop is lost if it jumps in, and your attack never has to stop.',
    },
    {
      ja: '前へ跳ねた桂に当てられたら、後ろへは戻れないので、王手で交換できないかを見ます。王手なら相手は攻めに手を回せず、手番を失わずに桂を持てます。',
      en: 'When your advanced knight is attacked, it cannot go back, so look for a trade with check. They have to answer the check, and you pocket a knight without losing the initiative.',
    },
    {
      ja: '飛車の筋と角の斜めの線が一つのマスで交わっていたら、飛車を切る手を考えます。相手が角で取り返すとこちらの角も取り返せるので、交換の最後まで数えて決めます。',
      en: 'When your rook’s file and your bishop’s diagonal meet on one square, consider giving up the rook there. If their bishop recaptures, yours takes it, so count the exchange to its end before deciding.',
    },
  ],
  goalSfen: 'ln2b1s2/1r2g1gkl/p1pps2pp/4pPp2/1p1P3N1/2P3P1P/PPB1P2P1/3S1RS2/LN1G1GK1L w Pn 1',
  rootComment:
    '後手が玉を隅へ運んで穴熊に囲う前に、右桂と４筋の飛車で先に攻める四間飛車の速攻です。自分の玉は３九で止め、囲いに使う手数を攻めに回します。その代わり守りは薄いので、後手の角が２四から５七へ成り込む斜めの線を、攻める前に必ず確かめてください。',
  rootCommentEn:
    'This Fourth File Rook attacks with the right knight and a rook on the fourth file before Gote can finish an Anaguma in the corner. Sente’s king stops on 3i, and the saved moves go into the attack. The defense is thin in return, so before each attacking move check whether Gote’s bishop can break in from 2d toward 5g.',
  line: {
    moves: '7g7f 8c8d 6g6f 8d8e 8h7g 3c3d 2h6h 5a4b 5i4h 4b3b 3i3h 5c5d 4h3i 7a6b 1g1f 6b5c 4g4f 2b3c 3g3f 3b2b 2i3g 4c4d 6f6e',
    asks: {
      4: '相手の飛車の前の歩が、もう目の前まで来ました。次に歩がぶつかる場所を、先に守ってください。',
      12: '囲いに手数をかけず、早く攻めたい戦型です。玉を銀のそばまで寄せたら、攻めに移ります。',
      20: '４筋と３筋の歩を突いて場所が空きました。攻めの主役になる右の駒を使い始めてください。',
      22: 'あなたの角は、まだ自分の歩に止められています。後手の４筋の歩までにらみを届かせてください。',
    },
    asksEn: {
      4: 'The pawn in front of their rook is already close. Guard the square where the pawns would meet next.',
      12: 'You want to attack early instead of spending moves on a castle. Tuck the king in beside the silver, then switch to attack.',
      20: 'The pushes on the third and fourth files have made room. Bring your main attacking piece on the right into play.',
      22: 'Your bishop is still blocked by your own pawn. Let it bear on Gote’s fourth-file pawn.',
    },
    notes: {
      0: '▲７六歩で角の道を開けます。角は７七へ上がり、守りにも攻めにも使います。',
      2: '▲６六歩で角交換を避け、攻めの形を作る時間を得ます。',
      4: '▲７七角で８六を守ります。△８六歩の交換を気にせず、右側の攻めを進められます。',
      6: '▲６八飛と、飛車を左から四つ目の筋で使う四間飛車を選びます。後で４筋へ回ることも見ています。',
      8: '▲４八玉。飛車のいる左側から、玉を離し始めます。',
      10: '▲３八銀。玉を隣に寄せるための、守りの銀を置きます。',
      12: '▲３九玉で止め、２八まで入る一手を攻めに使います。３八の銀と４九の金がすぐ近くにいます。',
      14: '▲１六歩は玉の逃げ道を作り、端を攻めるときの足がかりにもなります。',
      16: '▲４六歩は、桂と飛車で攻める４筋の先頭になる歩です。',
      18: '▲３六歩で、桂が跳ねる３七を空けます。',
      19: '△２二玉。盤の隅へ玉を入れて金銀で囲う「穴熊」を目指しています。完成すると、とても堅い囲いです。',
      20: '▲３七桂で、２五や４五へ跳ねる準備ができました。３三の角が次の目標です。',
      21: '△４四歩は角の道を止めて受けに回る手ですが、この歩が先手の攻めの目標になります。',
      22: '▲６五歩で７七の角が４四の歩に当たります。４筋の攻めに、遠くから角が加わりました。',
    },
    notesEn: {
      0: '▲7六歩 opens the bishop’s line. The bishop will step to 7g and serve both defense and attack.',
      2: '▲6六歩 avoids a bishop trade and gains time to set up the attack.',
      4: '▲7七角 guards 8f, so Sente can build the attack on the right without fearing △8六歩.',
      6: '▲6八飛 chooses the Fourth File Rook, with a later shift to the fourth file in mind.',
      8: '▲4八玉 starts moving the king away from the rook’s side.',
      10: '▲3八銀 places a defending silver for the king to stand beside.',
      12: '▲3九玉 stops here and saves the move to 2h for the attack. The silver on 3h and gold on 4i are close by.',
      14: '▲1六歩 gives the king an escape and a starting point for edge play.',
      16: '▲4六歩 leads the attack that the knight and rook will join on the fourth file.',
      18: '▲3六歩 clears 3g for the knight.',
      19: '△2二玉 heads for an Anaguma, a castle with the king in the corner behind gold and silver. Once finished, it is very hard to break.',
      20: '▲3七桂 is ready to jump to 2e or 4e, with the bishop on 3c as the next target.',
      21: '△4四歩 blocks the diagonal for defense, but the pawn becomes a target.',
      22: '▲6五歩 lets the bishop on 7g attack the pawn on 4d, joining the fourth-file attack from a distance.',
    },
    branches: [
      {
        kind: 'main',
        moves: '1a1b 3g2e 3c2d 6h4h 6a5b',
        asks: {
          1: '後手が囲いに一手使いました。後手の角を直接攻めて、動かしてください。',
          3: '角が逃げながら、あなたの４筋の歩を狙ってきました。その歩を守り、４筋の攻めにも力を加えてください。',
        },
        asksEn: {
          1: 'Gote spent a move on the castle. Attack Gote’s bishop directly and make it move.',
          3: 'The bishop escaped and now attacks your fourth-file pawn. Protect it and add force to the attack there.',
        },
        notes: {
          0: '△１二香は、玉を１一へ入れる準備です。穴熊の完成まではまだ手数がかかります。',
          1: '▲２五桂で３三の角に当てます。後手は囲いを進める前に、角の始末をしなければなりません。',
          2: '△２四角と逃げ、逆に４六の歩を狙います。３五、４六、５七と続く斜めの線が、先手陣への通り道です。',
          3: '▲４八飛で４六の歩を守り、次の▲４五歩を飛車で後押しします。',
        },
        notesEn: {
          0: '△1二香 clears 1a for the king. The castle still needs several moves.',
          1: '▲2五桂 attacks the bishop on 3c, so Gote must deal with it before continuing the castle.',
          2: '△2四角 escapes and attacks the pawn on 4f. The line through 3e, 4f and 5g leads into Sente’s camp.',
          3: '▲4八飛 protects the pawn on 4f and backs the coming ▲4五歩.',
        },
        branches: [
          {
            kind: 'main',
            moves: '7i6h',
            asks: { 0: '４筋の歩を突くと、後手の角の道が開きます。その先の自陣を見て、まだ使っていない駒で先に備えてください。' },
            asksEn: {
              0: 'Pushing your fourth-file pawn opens the line of Gote’s bishop. See where it leads in your camp, and prepare with a piece you have not used yet.',
            },
            notes: { 0: '▲６八銀で５七を守ります。▲４五歩と突いて斜めの線が開いても、角の成り込みを銀で取り返せます。' },
            notesEn: { 0: '▲6八銀 guards 5g. Even if ▲4五歩 opens the line, the silver can capture a bishop that promotes there.' },
            branches: [
              {
                kind: 'main',
                moves: '2a3c 2e3c+ 2d3c N*2e 3c5a 4f4e 4a3b 4e4d',
                asks: {
                  1: 'あなたの桂に、後手の桂がぶつかってきました。桂は後ろへ戻れません。相手に休む時間を与えずに解決してください。',
                  3: '桂を一枚手に入れました。後手の角は、さっきと同じ場所に戻っています。',
                  5: '後手の角が遠くへ下がり、自陣への斜めの道も心配なくなりました。いよいよ仕掛けてください。',
                  7: '後手は玉のそばを固めました。飛車と角が一緒ににらんでいる場所を攻めてください。',
                },
                asksEn: {
                  1: 'Gote’s knight attacks yours, and a knight cannot go back. Settle it without giving them a free move.',
                  3: 'You have a knight in hand, and Gote’s bishop is back where it was before.',
                  5: 'Gote’s bishop has gone far away, so the diagonal into your camp is safe. Start the attack.',
                  7: 'Gote strengthened the king. Strike where your rook and bishop both aim.',
                },
                notes: {
                  0: '△３三桂は２五の桂に当て、交換を迫る受けです。',
                  1: '▲３三桂成は王手です。取られそうな桂を、後手の桂と交換できます。',
                  2: '△同角と取り返しました。角が、また３三へ戻っています。',
                  3: '▲２五桂と打ち直します。同じ角を、もう一度追いかけます。',
                  4: '△５一角と奥まで引きました。後手の角は、しばらく働けません。',
                  5: '▲４五歩で仕掛けます。飛車が後ろから押し、７七の角も４四をにらんでいます。',
                  6: '△３二金と玉のそばを固めます。それでも、玉はまだ１一に入れていません。',
                  7: '▲４四歩と取り込みました。４筋が開き、飛車の利きが後手陣の近くまで届きます。',
                },
                notesEn: {
                  0: '△3三桂 defends by attacking the knight on 2e and offering a trade.',
                  1: '▲3三桂成 is check. The threatened knight is traded for Gote’s knight.',
                  2: '△同角 takes back. The bishop stands on 3c again.',
                  3: '▲2五桂 drops the new knight on the same square and chases the same bishop once more.',
                  4: '△5一角 retreats to the back rank, where the bishop does little for now.',
                  5: '▲4五歩 starts the attack. The rook pushes from behind, and the bishop on 7g aims at 4d.',
                  6: '△3二金 protects the king, but it has still not reached 1a.',
                  7: '▲4四歩 takes the pawn. The fourth file opens, and the rook now reaches deep toward Gote’s camp.',
                },
                comment: '穴熊が完成する前に、飛車、角、桂の三枚が攻めに参加しました。形勢はほぼ互角です。次は▲１五歩と端も突いて、玉のいる隅へ近づきます。',
                commentEn:
                  'Rook, bishop and knight have joined the attack before the Anaguma was finished. The game is about even. Next, push ▲1五歩 on the edge and move toward the king’s corner.',
              },
              {
                kind: 'alt',
                slip: true,
                moves: '9c9d',
                notes: { 0: '△９四歩と別の場所の歩を突きました。４筋の備えをしない、一手の休みです。' },
                notesEn: { 0: '△9四歩 pushes a pawn elsewhere. It does nothing about the fourth file.' },
                branches: [
                  {
                    kind: 'main',
                    moves: '4f4e',
                    asks: { 0: '後手が一手休みました。準備してきた攻めを、いちばん多くの駒が向いている筋で始めてください。' },
                    asksEn: { 0: 'Gote spent a quiet move. Start your attack on the file where most of your pieces are pointing.' },
                    notes: { 0: '▲４五歩で仕掛けます。７七の角が４四に当たり、飛車も後ろから押しています。' },
                    notesEn: { 0: '▲4五歩 starts the attack. The bishop on 7g hits 4d, and the rook pushes from behind.' },
                    branches: [
                      {
                        kind: 'main',
                        slip: true,
                        moves: '2d5g+ 6h5g',
                        asks: { 1: '角が成り込んできました。この場所には、前もって備えがあります。' },
                        asksEn: { 1: 'The bishop has promoted in your camp. You prepared for this square earlier.' },
                        notes: {
                          0: '△５七角成は歩を取って馬を作りますが、６八の銀が見張っている場所です。',
                          1: '▲同銀で角を取りました。先に▲６八銀と備えておいたので、角を丸ごと得しました。',
                        },
                        notesEn: {
                          0: '△5七角成 takes a pawn and makes a horse, but the silver on 6h guards that square.',
                          1: '▲同銀 wins the bishop. Because ▲6八銀 came first, Sente is a whole bishop ahead.',
                        },
                        comment: '歩一枚と角一枚の交換で、大きな得です。次は▲４四歩と取り込み、持った角も敵陣に打ちます。',
                        commentEn: 'A pawn for a bishop is a big gain. Next, take with ▲4四歩 and drop the bishop into Gote’s camp.',
                      },
                      {
                        kind: 'alt',
                        slip: true,
                        moves: '2a3c 2e3c+ 2d3c 4e4d 5c4d',
                        asks: {
                          1: '後手の桂が、あなたの桂に当たっています。取られる前に、王手で解決してください。',
                          3: '桂の交換が済みました。ぶつかったままの歩で、攻めを続けてください。',
                        },
                        asksEn: {
                          1: 'Gote’s knight attacks yours. Settle it with check before it is taken.',
                          3: 'The knights are traded. Continue the attack with the pawn that is still in contact.',
                        },
                        notes: {
                          0: '△３三桂と、２五の桂に当ててきました。',
                          1: '▲３三桂成は王手です。取られそうな桂を、相手の桂と交換できました。',
                          2: '△同角と取り返し、角が３三へ戻りました。',
                          3: '▲４四歩と取り込み、角と飛車の力を４筋に集めます。',
                          4: '△同銀と取りました。銀が、飛車と角の両方がにらむ場所に出ています。',
                        },
                        notesEn: {
                          0: '△3三桂 attacks the knight on 2e.',
                          1: '▲3三桂成 is check. The threatened knight is traded for Gote’s knight.',
                          2: '△同角 takes back, and the bishop returns to 3c.',
                          3: '▲4四歩 captures and brings the power of bishop and rook onto the fourth file.',
                          4: '△同銀 takes back, and the silver steps onto a square that both rook and bishop attack.',
                        },
                        branches: [
                          {
                            kind: 'main',
                            moves: '4h4d 3c4d 7g4d',
                            asks: {
                              0: '銀が前に出てきました。その場所に利いているあなたの駒は二枚です。取り合いの最後まで数えてください。',
                              2: '飛車と銀を交換しただけでは損です。もう一枚の駒で、取り合いを終わらせてください。',
                            },
                            asksEn: {
                              0: 'The silver stepped forward. Two of your pieces reach that square. Count the captures to the end.',
                              2: 'A rook for a silver alone would be a loss. Finish the exchange with your other piece.',
                            },
                            notes: {
                              0: '▲同飛と銀を取ります。飛車は取られますが、７七の角が４四に利いています。',
                              1: '△同角で飛車を取られました。角は先手の角の斜めの線上に出ています。',
                              2: '▲同角は王手です。飛車一枚で銀と角を手に入れました。',
                            },
                            notesEn: {
                              0: '▲同飛 takes the silver. The rook will be captured, but the bishop on 7g covers 4d.',
                              1: '△同角 takes the rook and puts the bishop on the diagonal of Sente’s bishop.',
                              2: '▲同角 is check. Sente has gained a silver and a bishop for the rook.',
                            },
                            comment: '飛車を渡して、銀と角の二枚を取りました。角は玉をにらんで王手もかけています。次は持った角や銀を玉の近くに打ちます。',
                            commentEn: 'Sente gave a rook and got a silver and a bishop, and the bishop gives check. Next, drop the new pieces near the king.',
                          },
                          {
                            kind: 'deviation',
                            moves: 'P*4e 4d5c',
                            punishNote: '歩で追うと、銀は５三へ戻ります。打った４五の歩が自分の飛車の道をふさぎ、もう銀は取れません。',
                            punishNoteEn:
                              'Chased by a pawn, the silver goes home to 5c. Your own pawn on 4e now blocks the rook, and you can no longer win the silver.',
                            notes: {
                              0: '▲４五歩と打って銀を追いました。飛車で銀を取る機会を逃しています。',
                              1: '△５三銀と戻られました。取れるはずだった銀が、安全な場所へ帰っています。',
                            },
                            notesEn: {
                              0: '▲4五歩 chases the silver and misses the chance to take it with the rook.',
                              1: '△5三銀 goes back. The silver that could have been taken is safe at home.',
                            },
                            comment: '銀と角を取れるはずが、何も取れませんでした。追う前に、取れる駒がないかを先に見ます。',
                            commentEn: 'Sente could have won a silver and a bishop but got nothing. Before chasing a piece, look whether you can take it.',
                          },
                        ],
                      },
                    ],
                  },
                  {
                    kind: 'deviation',
                    moves: '2e1c+ 2d1c',
                    punishNote: '１三には後手の角も香も利いています。桂を取り返す駒がなく、桂を歩一枚と交換しただけになります。',
                    punishNoteEn: 'Both the bishop and the lance guard 1c. Nothing takes back for Sente, so a knight was given for one pawn.',
                    notes: {
                      0: '▲１三桂成は王手ですが、２四の角でただ取りされます。',
                      1: '△同角と桂を取られました。続けて攻める駒が、端にはありません。',
                    },
                    notesEn: {
                      0: '▲1三桂成 gives check, but the bishop on 2d can take the knight.',
                      1: '△同角 takes the knight, and Sente has no other piece ready on the edge.',
                    },
                    comment: '攻めの主役の桂がいなくなりました。飛び込む前に、その場所を守る相手の駒と、続くあなたの駒を数えます。',
                    commentEn:
                      'The main attacking piece is gone. Before jumping in, count the enemy pieces guarding the square and your own pieces that can follow.',
                  },
                ],
              },
            ],
          },
          {
            kind: 'deviation',
            moves: '4f4e 2d5g+',
            punishNote: '４六の歩がどくと、後手の角の道が５七まで通ります。守りの駒がいないので、馬を作られて飛車も狙われます。',
            punishNoteEn: 'When the pawn leaves 4f, Gote’s bishop reaches 5g. Nothing guards that square, so it becomes a horse and attacks the rook.',
            notes: {
              0: '▲４五歩。攻めたい気持ちが先に出て、後手の角の先を見ていません。',
              1: '△５七角成。歩を取って馬になり、４八の飛車に当たっています。',
            },
            notesEn: {
              0: '▲4五歩 rushes the attack without looking where Gote’s bishop leads.',
              1: '△5七角成 takes a pawn, makes a horse and attacks the rook on 4h.',
            },
            comment: '攻めるはずが、先に攻められました。▲６八銀と一手備えておけば、この角は銀で取れます。',
            commentEn: 'Sente wanted to attack but was hit first. One preparing move, ▲6八銀, lets the silver capture this bishop.',
          },
        ],
      },
      {
        kind: 'alt',
        slip: [0, 2],
        moves: '4d4e 3g4e 6a5b 4e3c+ 2a3c',
        asks: {
          1: '歩が進んで、角どうしの道が開きました。あなたの桂で、二つの駒を同時に狙える場所があります。',
          3: '後手は５筋を守りました。もう一つの狙いが残っています。',
        },
        asksEn: {
          1: 'The pawn moved, and the line between the bishops is open. Your knight can attack two pieces at once.',
          3: 'Gote protected the fifth file. Your other target is still there.',
        },
        notes: {
          0: '△４五歩。角の道を開けて反発してきましたが、そこは桂が跳べる場所です。',
          1: '▲同桂と歩を取り、３三の角と５三の銀に同時に当てます。一度に二つは逃げられません。',
          2: '△５二金右と銀を守りました。角のほうは、狙われたままです。',
          3: '▲３三桂成と角を取りました。王手にもなっています。',
          4: '△同桂と取り返します。',
        },
        notesEn: {
          0: '△4五歩 hits back by opening the bishop line, but the knight can jump to that square.',
          1: '▲同桂 takes the pawn and attacks the bishop on 3c and the silver on 5c together. They cannot both escape.',
          2: '△5二金右 protects the silver. The bishop is still under attack.',
          3: '▲3三桂成 takes the bishop with check.',
          4: '△同桂 takes back.',
        },
        comment: '桂を渡して、角と歩を取りました。△５二金右の代わりに△７七角成と交換してくれば、▲同桂と取ります。次は▲３五歩と、玉の近くの歩を攻めます。',
        commentEn:
          'Sente gave a knight for a bishop and a pawn. If Gote trades with △7七角成 instead of △5二金右, take back with ▲同桂. Next, push ▲3五歩 near the king.',
      },
    ],
  },
}
