export default {
  id: 'nakabisha-vs-ibisha--sente',
  title: '先手中飛車：飛車を引いてから角を交換する',
  titleEn: 'Sente Central Rook: Pull the Rook Back, Then Trade Bishops',
  myStrategy: 'nakabisha',
  opponentStrategy: 'ibisha',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '角道を止めた先手中飛車と、居飛車穴熊に対する角交換と５筋・６筋の歩の使い方から独立して構成。新ペタショック定跡（MIT）の候補手を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation:
    '先手は玉２八・銀３八の美濃囲い、後手は玉１一の穴熊。飛車を５九へ引いてから角を交換し、６四歩で後手の銀をつり出す。角は７一から２六へ戻って馬になり、飛車は空いた５筋を通って５一で龍になる。',
  goalLabel: '馬と龍を作って、穴熊を攻め始める',
  ideas: [
    {
      ja: '角道を開ける前に、角を交換したあと自陣のどこへ打たれると困るかを探します。飛車を一番下の段へ引いておけば、奥へ打たれた角を取れるので、戦いを始めやすくなります。',
      en: 'Before you open the bishop line, find where a dropped bishop would hurt your camp after a trade. With your rook back on the last rank it can take a bishop dropped there, and you can start the fight with less to fear.',
    },
    {
      ja: '飛車の筋で歩を交換したら、飛車は元の段まで引きます。相手は手に入れた歩を打って受けるので、こちらだけ歩が一枚手元に残ります。その一枚が次の攻めの道具です。',
      en: 'After a pawn trade on your rook’s file, bring the rook back to where it was. They spend their pawn to close the file and you keep yours in hand, ready for the next attack.',
    },
    {
      ja: '守りの銀の前へ歩を突き捨てると、取った銀は元のマスを離れます。その後ろに空いた斜線へ角を打ち、飛車に当てながら馬を作れないかを探します。',
      en: 'Push a pawn at a defending silver and give it up: the silver that captures has left its square. Look for a bishop drop on the diagonal it opened, hitting the rook and coming back as a horse.',
    },
    {
      ja: '角を取り返せる駒が二枚あるなら、まだ働いていない桂を先に考えます。守りの金で取ると、金のいた場所に穴が空き、そこへ角を打たれます。',
      en: 'When two pieces can recapture a bishop, think of the knight that is doing nothing first. If a defending gold takes, it leaves a hole behind, and that is where their bishop drops in.',
    },
  ],
  goalSfen: 'ln2+R1gnk/2r3gsl/3p1p1pp/p2s2p2/1pp6/P1P2P1+BP/1PNS2PP1/2G3SK1/L4G1NL w 2Pbp 1',
  rootComment:
    '中央に飛車を置き、玉を右側の美濃囲い（銀と金で玉の横を守る形）に入れてから戦います。後手は玉を隅まで運ぶ穴熊という堅い囲いを目指します。固さでは勝てないので、角を交換し、後手の守りの銀を動かして、できた隙間から角と飛車を成り込みます。',
  rootCommentEn:
    'Put the rook in the center, tuck the king into a Mino castle on the right (a silver and gold guarding its side), then fight. Gote heads for an Anaguma, a very solid castle with the king in the corner. Sente cannot win a contest of walls, so the plan is to trade bishops, pull a defending silver out of place and promote the bishop and rook through the gap.',
  line: {
    moves: '5g5f 8c8d 7g7f 8d8e',
    notes: {
      0: '▲５六歩。中央の歩を先に進めます。あとで飛車をこの歩の後ろに置き、中央から押し上げる作戦です。',
      1: '△８四歩。後手は飛車の前の歩を伸ばし、先手の角のいる側を攻めるつもりです。',
      2: '▲７六歩。角の道を開けます。角は次に７七へ上がれるようになり、後手の飛車先を守る役につけます。',
      3: '△８五歩。次は△８六歩と歩を交換して、飛車を前へ出す狙いです。',
    },
    notesEn: {
      0: '▲5六歩 advances the central pawn first. The rook will go behind it later and push from the center.',
      1: '△8四歩 extends the pawn in front of Gote’s rook, aiming at the side where Sente’s bishop stands.',
      2: '▲7六歩 opens the bishop’s diagonal. The bishop can now step up to 7g and guard against Gote’s rook.',
      3: '△8五歩. Next Gote wants △8六歩, trading the pawn and bringing the rook forward.',
    },
    branches: [
      {
        kind: 'main',
        moves: '8h7g 3c3d 6g6f',
        notes: {
          0: '▲７七角。角が８六に利いたので、△８六歩と来ても取り返せます。飛車を守りに使わず、中央へ回せます。',
          1: '△３四歩。後手も角の道を開け、角どうしが向かい合いました。',
          2: '▲６六歩。角の道を自分の歩で閉じ、すぐの角交換を避けます。その間に玉を囲えます。',
        },
        notesEn: {
          0: '▲7七角 covers 8f, so △8六歩 can be recaptured. The rook is not needed for defense and is free to go to the center.',
          1: '△3四歩 opens Gote’s diagonal too, and the bishops now face each other.',
          2: '▲6六歩 closes the diagonal with a pawn and avoids an immediate bishop trade. That buys time to castle.',
        },
        asks: {
          0: '後手は次に飛車の前の歩をぶつけてきます。飛車を使わずに、その歩を取り返せるようにしてください。',
          2: '角どうしがにらみ合い、いつでも交換できます。先に玉を囲いたいので、にらみ合いを止めてください。',
        },
        asksEn: {
          0: 'Gote is about to push the pawn in front of the rook into yours. Make sure you can recapture it without using your rook.',
          2: 'The bishops face each other and can be traded at any time. You want to castle first, so stop the staring match.',
        },
        branches: [
          {
            kind: 'main',
            moves: '7a6b 2h5h 5c5d 7i6h 5a4b 5i4h 4b3b 4h3h 2b3c 3h2h 1a1b 3i3h 3b2b 6h6g 2b1a 6i7h 3a2b 1g1f 4a3a 9g9f 6a5b 4g4f',
            notes: {
              1: '▲５八飛。突いておいた中央の歩を、飛車が後ろから押します。飛車のいた右側は玉の場所になります。',
              3: '▲６八銀。角の下を固め、次に６七へ上がって中央の歩を支える準備です。',
              5: '▲４八玉。戦いは中央と左側で起こるので、玉は反対の右側へ逃がします。',
              7: '▲３八玉。もう一つ右へ進みます。飛車が中央にいる間は、後手もすぐには攻めてきません。',
              8: '△３三角。６六の歩に当てています。先手の角が守っているので、まだ取れません。',
              9: '▲２八玉。目的地に着きました。中央から三つ離れたので、次は玉の横を固めます。',
              10: '△１二香。隅を空けました。玉を１一へ入れる穴熊の準備です。',
              11: '▲３八銀。玉の横の穴をふさぎます。４九の金と並んで、美濃囲いの骨組みになります。',
              13: '▲６七銀。６六の歩を角と銀の二枚で守ります。次の戦いで中央へも出られます。',
              14: '△１一玉。玉が隅に入りました。まわりを金銀で固めるまで、後手にはまだ手数がかかります。',
              15: '▲７八金。７七の角を支えます。角を交換されて空いた場所にも、にらみが利きます。',
              17: '▲１六歩。玉に１七への逃げ道を作ります。最後に攻められたとき、この一手が効きます。',
              19: '▲９六歩。後手が端から△９五歩と伸ばして圧力をかけるのを防ぎます。桂が跳ねたあとも端が安全です。',
              21: '▲４六歩。３八の銀が４七へ上がる場所を作ります。囲いを後で広げられるように、先に突いておきます。',
            },
            notesEn: {
              1: '▲5八飛 puts the rook behind the central pawn to push it. The right side it left becomes the king’s home.',
              3: '▲6八銀 firms up the square below the bishop and prepares to climb to 6g, where it supports the center.',
              5: '▲4八玉. The fight will come in the center and on the left, so the king walks the other way.',
              7: '▲3八玉 goes one step further. While Sente’s rook holds the center, Gote cannot attack at once.',
              8: '△3三角 attacks the pawn on 6f. Sente’s bishop guards it, so it cannot be taken yet.',
              9: '▲2八玉 arrives. The king is three files from the center, and the next job is to guard its side.',
              10: '△1二香 empties the corner. Gote is preparing an Anaguma, with the king on 1a.',
              11: '▲3八銀 closes the gap beside the king. Next to the gold on 4i it forms the frame of a Mino castle.',
              13: '▲6七銀 gives the pawn on 6f a second guard besides the bishop. It can also step into the center when the fight starts.',
              14: '△1一玉. The king is in the corner, but walling it in with golds and silvers will still cost Gote moves.',
              15: '▲7八金 supports the bishop on 7g and watches that square after the bishops come off.',
              17: '▲1六歩 gives the king an escape square on 1g. It will matter at the end, when Gote attacks.',
              19: '▲9六歩 stops Gote from squeezing the edge with a pawn on 9e, so the edge stays safe after the knight jumps.',
              21: '▲4六歩 makes room for the silver on 3h to climb to 4g later and widen the castle.',
            },
            asks: {
              1: '突いてある中央の歩に、後ろから押す力をつけてください。玉の行き先になる右側も空けられます。',
              11: '玉は目的の場所に着きましたが、すぐ横が空いています。その穴をふさいでください。',
            },
            asksEn: {
              1: 'Give the advanced central pawn some power from behind. The same move clears the right side for your king.',
              11: 'Your king has arrived, but the space right beside it is empty. Close that gap.',
            },
            branches: [
              {
                kind: 'main',
                moves: '5b4b',
                notes: { 0: '△４二金寄。金を玉のほうへ寄せ、穴熊を厚くします。' },
                notesEn: { 0: '△4二金寄 moves the gold toward the king and thickens the Anaguma.' },
                branches: [
                  {
                    kind: 'main',
                    moves: '5h5i 4b3b 6f6e',
                    notes: {
                      0: '▲５九飛。次に角を交換すると、６九へ角を打たれるのが心配です。飛車を一番下へ引けば、その角を取れます。',
                      1: '△３二金寄。穴熊は固くなりましたが、中央を守る駒は減っています。',
                      2: '▲６五歩。閉じていた角の道を開け、角の交換を迫ります。７七は桂と金が守っています。',
                    },
                    notesEn: {
                      0: '▲5九飛. After a bishop trade, a drop on 6i would be the worry. From the last rank the rook can take that bishop.',
                      1: '△3二金寄. The Anaguma is solid now, but fewer pieces are left to guard the center.',
                      2: '▲6五歩 opens the closed diagonal and offers a bishop trade. The knight and gold guard 7g.',
                    },
                    asks: {
                      0: 'もうすぐ角を交換します。相手に角を打たれて困るマスが自陣の奥にあります。戦う前に、その心配を消してください。',
                      2: '打ち込まれる隙は消えました。休ませていた角を働かせて、戦いを始めてください。',
                    },
                    asksEn: {
                      0: 'Bishops will be traded soon, and there is a square deep in your camp where a dropped bishop would hurt. Remove that worry before you fight.',
                      2: 'The hole is covered. Wake up the bishop you put to rest and start the fight.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '6b5c 7g3c+ 2b3c 8i7g 3c2b 5f5e',
                        notes: {
                          0: '△５三銀。中央に銀を足しました。この銀が、中央を守る最後の一枚です。',
                          1: '▲３三角成。先手から角を交換します。自陣の隙は消してあるので、角を渡しても怖くありません。',
                          2: '△同銀。取り返した銀は、穴熊のふたになっていた駒です。',
                          3: '▲７七桂。角のいたマスへ桂を跳ね、６五の歩を支えます。遊んでいた桂が一手で攻めに加わりました。',
                          4: '△２二銀。銀を戻して玉のふたを閉め直しました。後手はここに一手を使いました。',
                          5: '▲５五歩。中央の歩をぶつけます。後ろに飛車がいるので、取られても取り返せます。',
                        },
                        notesEn: {
                          0: '△5三銀 adds a silver to the center. It is the last piece left guarding there.',
                          1: '▲3三角成. Sente makes the trade. The hole was covered beforehand, so handing over a bishop is not frightening.',
                          2: '△同銀. The silver that recaptured was the lid of the Anaguma.',
                          3: '▲7七桂 jumps to the square the bishop left and supports the pawn on 6e. An idle knight joins the attack in one move.',
                          4: '△2二銀 goes back to put the lid on again, which costs Gote a move.',
                          5: '▲5五歩 makes contact in the center. The rook stands behind, so the pawn can be won back.',
                        },
                        asks: {
                          3: '角のいたマスが空きました。まだ一度も動いていない駒を使い、前に出た歩を後ろから支えてください。',
                          5: '攻めに使う歩が手元にありません。飛車の力を生かして、歩を一枚手に入れに行ってください。',
                        },
                        asksEn: {
                          3: 'The bishop has left its square. Use a piece that has not moved yet to support the pawn you advanced.',
                          5: 'You have no pawn in hand for the attack. Use the power of your rook to go and get one.',
                        },
                        branches: [
                          {
                            kind: 'main',
                            moves: '5d5e 5i5e P*5d',
                            notes: {
                              0: '△同歩。後手は歩を取りましたが、５筋の歩がいなくなりました。',
                              1: '▲同飛。歩を取り返し、一枚を手に入れました。',
                              2: '△５四歩打。飛車に当てながら５筋を閉じました。後手は手に入れた歩をもう使っています。',
                            },
                            notesEn: {
                              0: '△同歩 takes the pawn, but the fifth file loses its cover.',
                              1: '▲同飛 wins the pawn back and puts one in hand.',
                              2: '△5四歩打 attacks the rook and closes the file. Gote has already spent the captured pawn.',
                            },
                            branches: [
                              {
                                kind: 'main',
                                moves: '5e5i',
                                notes: { 0: '▲５九飛。飛車を一番下へ戻します。中央に残ると銀や角に追い回され、自陣の奥も空いてしまいます。' },
                                notesEn: {
                                  0: '▲5九飛 returns to the last rank. In the center the rook would be chased by the silver and a dropped bishop, and the back of the camp would be open.',
                                },
                                asks: {
                                  0: '歩は手に入りました。前へ出た駒が当たりになっています。角を打たれる心配も思い出して、どこへ戻すかを決めてください。',
                                },
                                asksEn: {
                                  0: 'You have your pawn, and the piece you sent forward is under attack. Remember the bishop drop you worried about, and choose where that piece belongs.',
                                },
                                comment: '先手だけが歩を一枚持っています。後手の次の一手が中央を守ったかどうかを見て、攻めるか、囲いを広げるかを決めます。',
                                commentEn:
                                  'Only Sente has a pawn in hand. See whether Gote’s next move guards the center, then decide between attacking and widening the castle.',
                                branches: [
                                  {
                                    kind: 'main',
                                    moves: '9c9d 6e6d',
                                    notes: {
                                      0: '△９四歩。戦いから遠い端に手を使いました。中央を守る駒は、５三の銀一枚のままです。',
                                      1: '▲６四歩。取られるとわかっている歩です。５三の銀が取れば、中央の持ち場から離れます。',
                                    },
                                    notesEn: {
                                      0: '△9四歩 spends a move on the edge, far from the fight. A single silver on 5c still guards the center.',
                                      1: '▲6四歩 is a pawn meant to be taken. If the silver on 5c takes it, the silver leaves its post.',
                                    },
                                    asks: {
                                      1: '後手は端に手を使いました。中央を一枚で守っている駒を、持ち場から離れさせてください。',
                                    },
                                    asksEn: {
                                      1: 'Gote spent a move on the edge. Pull the one piece that guards the center away from its post.',
                                    },
                                    branches: [
                                      {
                                        kind: 'main',
                                        moves: '5c6d B*7a 8b7b 7a2f+ 7c7d 5i5d 7d7e 5d5a+',
                                        notes: {
                                          0: '△同銀。銀が５三を離れ、７一から２六まで続く斜めの道が空きました。',
                                          1: '▲７一角打。飛車に当てます。次は空いた斜めの道を通って帰れるので、敵陣に取り残されません。',
                                          2: '△７二飛。逃げながら角に当て返しましたが、角の帰り道は開いたままです。',
                                          3: '▲２六角成。角が成って馬になりました。玉のそばで守りながら、遠くの敵陣にも利いています。',
                                          4: '△７四歩。次に△７五歩と伸ばし、７七の桂を攻めるつもりです。',
                                          5: '▲５四飛。銀がいなくなった５筋の歩を取ります。先に渡した一歩も取り戻しました。',
                                          6: '△７五歩。後手は飛車の前の歩で反撃してきました。',
                                          7: '▲５一飛成。５筋には守る駒がもういません。飛車が成って龍になり、８一の桂にも当たっています。',
                                        },
                                        notesEn: {
                                          0: '△同銀. The silver has left 5c, and the long diagonal from 7a to 2f is open.',
                                          1: '▲7一角打 attacks the rook. The open diagonal is also the way home, so the bishop will not be stranded.',
                                          2: '△7二飛 runs and attacks the bishop in return, but the way home is still open.',
                                          3: '▲2六角成. The bishop becomes a horse. It guards Sente’s king and still looks far into Gote’s camp.',
                                          4: '△7四歩. Gote wants △7五歩 next, to attack the knight on 7g.',
                                          5: '▲5四飛 takes the pawn the silver used to guard. Sente has regained the pawn given up earlier.',
                                          6: '△7五歩 strikes back with the pawn in front of Gote’s rook.',
                                          7: '▲5一飛成. Nothing guards the fifth file any more. The rook becomes a dragon and attacks the knight on 8a.',
                                        },
                                        asks: {
                                          1: '守りの銀が動き、その後ろに斜めの道が空きました。飛車に当たり、しかも帰り道のある攻めを探してください。',
                                          3: '攻めに出た駒が当たりになりました。取られる前に、もっと強くなって帰る道を使ってください。',
                                          5: '後手の銀は中央から離れたままです。その銀が前に守っていたものを見つけてください。',
                                          7: '目の前の筋を守る駒が、一枚もいなくなりました。後手の反撃より速い一手を指してください。',
                                        },
                                        asksEn: {
                                          1: 'The guard has moved and left a diagonal open behind it. Find an attack on the rook that also has a way home.',
                                          3: 'Your attacker is itself under attack. Before it is taken, use the road home that makes it stronger.',
                                          5: 'Gote’s silver is still away from the center. Find what it used to protect.',
                                          7: 'Nothing guards the file in front of you any more. Play the move that is faster than Gote’s counterattack.',
                                        },
                                        comment:
                                          '一歩を捨てて守りの銀を動かし、馬と龍の両方を作りました。次は△７六歩で７七の桂を攻められますが、先手も龍で８一の桂を取れます。龍と馬の力を合わせて、穴熊の金をはがしに行きます。',
                                        commentEn:
                                          'One pawn moved the guarding silver, and Sente got both a horse and a dragon (a promoted bishop and rook). Gote will hit the knight on 7g with △7六歩, but the dragon can take the knight on 8a in return. Next, use both pieces to strip the golds from the Anaguma.',
                                      },
                                      {
                                        kind: 'alt',
                                        moves: '6c6d B*7a 8b7b 7a5c+',
                                        notes: {
                                          0: '△同歩。今度は歩で取ってきました。５三の銀はその場に残りましたが、この銀を守る駒はいません。',
                                          1: '▲７一角打。角の二本の斜めの利きが、８二の飛車と５三の銀に同時に当たります。',
                                          2: '△７二飛。飛車は逃げながら角に当てましたが、銀までは守れません。',
                                          3: '▲５三角成。銀を取りながら馬になりました。',
                                        },
                                        notesEn: {
                                          0: '△同歩. This time the pawn takes. The silver stays on 5c, but nothing protects it.',
                                          1: '▲7一角打. The bishop’s two diagonals hit the rook on 8b and the silver on 5c at the same time.',
                                          2: '△7二飛 saves the rook and attacks the bishop, but it cannot save the silver as well.',
                                          3: '▲5三角成 takes the silver and becomes a horse.',
                                        },
                                        asks: {
                                          1: '歩で取られましたが、中央の駒には守りがついていません。持ち駒で、飛車と一緒に狙える場所を探してください。',
                                        },
                                        asksEn: {
                                          1: 'The pawn took instead, but the piece in the center has no guard. Find a drop that aims at it and the rook together.',
                                        },
                                        comment:
                                          '歩一枚を渡して銀を取り、馬も作りました。もし△５二飛と銀を守ってきたら、▲６二歩打で飛車の横の利きを止めて、▲８二角成を狙います。',
                                        commentEn:
                                          'Sente gave one pawn, took a silver and made a horse. If Gote guards the silver with △5二飛 instead, ▲6二歩打 blocks the rook’s line along the rank and prepares ▲8二角成.',
                                      },
                                    ],
                                  },
                                  {
                                    kind: 'alt',
                                    moves: '3b4b 1f1e 7c7d 3h4g 9c9d 4i3h',
                                    notes: {
                                      0: '△４二金寄。金が戻り、５三の銀に守りがつきました。▲６四歩△同歩▲７一角と攻めても、銀を取った角を金に取り返されます。',
                                      1: '▲１五歩。相手が受けたので攻めを急ぎません。玉の逃げ道を広げ、後手玉の頭の上にも圧力をかけます。',
                                      2: '△７四歩。後手も桂を使う準備を始めました。',
                                      3: '▲４七銀。前に突いた４六の歩の後ろへ銀を上げ、上からの攻めに強くします。',
                                      5: '▲３八金。銀のいたマスに金を入れ、玉の横を閉じ直します。４七の銀も後ろから支えます。',
                                    },
                                    notesEn: {
                                      0: '△4二金寄 brings a gold back, and it now protects the silver on 5c. If Sente tries ▲6四歩 △同歩 ▲7一角, the bishop that takes the silver is taken by the gold.',
                                      1: '▲1五歩. Gote defended, so Sente does not rush. The king gets more room, and Gote’s corner king feels pressure from above.',
                                      2: '△7四歩. Gote starts preparing the knight.',
                                      3: '▲4七銀 climbs behind the pawn on 4f, which makes the castle stronger against attacks from above.',
                                      5: '▲3八金 fills the square the silver left. It closes the king’s side again and supports the silver on 4g.',
                                    },
                                    asks: {
                                      1: '後手は中央の守りを一枚足しました。攻めは急がず、自分の玉が得をする手を探してください。',
                                      5: '銀が上がり、玉の横が空きました。戦いが始まる前に閉じ直してください。',
                                    },
                                    asksEn: {
                                      1: 'Gote added a guard to the center. Do not rush the attack; look for a move that helps your own king.',
                                      5: 'The silver climbed and left the king’s side open. Close it again before the fight starts.',
                                    },
                                    comment:
                                      '守りの金が一枚近づくだけで、同じ攻めは通らなくなります。先手はその間に囲いを広げました。次は▲３六歩から右の桂も使い、後手の金が離れる時を待ちます。',
                                    commentEn:
                                      'One gold closer to the center is enough to stop the same attack. Sente used the time to widen the castle. Next, push ▲3六歩 to bring in the right knight, and wait for that gold to leave.',
                                  },
                                ],
                              },
                              {
                                kind: 'deviation',
                                moves: '5e5d 5c5d',
                                punishNote:
                                  '▲５四飛と歩を取ると、５三の銀に飛車を取られます。歩一枚と飛車の交換では大損です。取る前に、そのマスに利いている相手の駒を見ます。',
                                punishNoteEn:
                                  '▲5四飛 grabs a pawn that the silver on 5c protects, and the rook is lost for it. Before taking anything, look at which enemy pieces reach that square.',
                                notes: { 1: '△同銀。銀は斜め前だけでなく、まっすぐ前にも利いています。' },
                                notesEn: { 1: '△同銀. A silver covers the square straight ahead of it as well as the diagonals.' },
                                comment:
                                  '飛車を失い、中央の攻めも消えました。同じ歩でも、銀が５三を離れたあとなら安全に取れます。先に守りの駒を動かすのが順番です。',
                                commentEn:
                                  'The rook is gone, and so is the attack in the center. The same pawn is safe to take once the silver has left 5c. Move the guard first, then capture.',
                              },
                            ],
                          },
                          {
                            kind: 'alt',
                            moves: '9c9d 5e5d 5c4d 5d5c+',
                            notes: {
                              0: '△９四歩。後手はぶつかった歩を放っておきました。先手はもう一歩進めます。',
                              1: '▲５四歩と取り込みます。歩を一枚得したうえに、この歩が５三の銀に当たっています。',
                              2: '△４四銀。銀は逃げましたが、歩の目の前の５三が空きました。',
                              3: '▲５三歩成。歩が「と金」に変わり、金と同じ動きになりました。銀に取られても、後ろの飛車が取り返して龍になれます。',
                            },
                            notesEn: {
                              0: '△9四歩 ignores the pawns touching in the center, so Sente gets to move on.',
                              1: '▲5四歩 wins a pawn, and the pawn that took it now attacks the silver on 5c.',
                              2: '△4四銀 saves the silver, but it leaves 5c empty, right in front of Sente’s pawn.',
                              3: '▲5三歩成 promotes the pawn to a tokin, which moves like a gold. If the silver takes it, the rook behind takes back and becomes a dragon.',
                            },
                            asks: {
                              1: '後手はぶつかった歩に触れませんでした。得をしながら、次の駒にも当ててください。',
                              3: '銀が逃げて、前のマスががら空きです。後ろの飛車の力を借りて踏み込んでください。',
                            },
                            asksEn: {
                              1: 'Gote left the pawns touching. Win something and attack the next piece at the same time.',
                              3: 'The silver ran, and the square ahead is empty. Step in with the power of the rook behind you.',
                            },
                            comment:
                              '歩がと金になり、後手陣に入りました。と金は取られても相手には歩しか渡りません。次は▲５四とと一つ引いて銀に当て、中央の駒を追い払います。',
                            commentEn:
                              'The pawn became a tokin inside Gote’s camp. If it is captured, Gote gets only a pawn. Next, step it back to 5d to attack the silver on 4d and drive the last defender out of the center.',
                          },
                        ],
                      },
                      {
                        kind: 'alt',
                        moves: '3c7g+',
                        notes: { 0: '△７七角成。後手から角を交換してきました。先手はどの駒で取り返すかを選べます。' },
                        notesEn: { 0: '△7七角成. This time Gote makes the bishop trade, and Sente can choose which piece recaptures.' },
                        branches: [
                          {
                            kind: 'main',
                            moves: '8i7g B*6i 5i6i 6b5c B*7a 8b7b 7a5c+',
                            notes: {
                              0: '▲同桂。遊んでいた桂で取ります。７八の金が動かないので、自陣に穴が空きません。',
                              1: '△６九角打。金に当てる狙いの角ですが、飛車が５九にいることを見落としています。',
                              2: '▲同飛。一番下の段にいた飛車が、横に動いて角を取りました。先に引いておいた一手が生きました。',
                              3: '△５三銀。後手は中央を守りましたが、この銀を守る駒はいません。',
                              4: '▲７一角打。角の斜めの利きが、８二の飛車と５三の銀に同時に当たりました。',
                              5: '△７二飛。飛車は逃げながら角に当てましたが、銀までは守れません。',
                              6: '▲５三角成。銀を取りながら馬になりました。',
                            },
                            notesEn: {
                              0: '▲同桂 recaptures with the idle knight. The gold stays on 7h, so no hole appears in Sente’s camp.',
                              1: '△6九角打 aims at the gold but overlooks the rook on 5i.',
                              2: '▲同飛. The rook slides along the last rank and takes the bishop. Pulling it back earlier has paid off.',
                              3: '△5三銀 guards the center, but no piece protects this silver.',
                              4: '▲7一角打. The bishop’s diagonals hit the rook on 8b and the silver on 5c at the same time.',
                              5: '△7二飛 saves the rook and attacks the bishop, but it cannot save the silver as well.',
                              6: '▲5三角成 takes the silver and becomes a horse.',
                            },
                            asks: {
                              0: '取り返せる駒は一枚ではありません。自陣に穴を空けず、休んでいる駒が働く取り方を選んでください。',
                              2: '後手が自陣の奥へ角を打ち込んできました。戦う前にしておいた準備を思い出してください。',
                              4: '角が二枚手に入りました。後手の飛車と、守りのついていない駒を同時に狙ってください。',
                            },
                            asksEn: {
                              0: 'More than one piece can recapture. Choose the way that leaves no hole and puts an idle piece to work.',
                              2: 'Gote dropped a bishop deep in your camp. Remember what you prepared before the fight.',
                              4: 'You hold two bishops. Aim at Gote’s rook and an unguarded piece at the same time.',
                            },
                            comment:
                              '角と銀を得して、馬も作りました。後手は隅の玉を固めた分、中央の駒に守りがついていません。次は飛車を５九へ戻し、馬と一緒に５筋から攻めます。',
                            commentEn:
                              'Sente has won a bishop and a silver and made a horse. Gote spent so many moves on the corner that the center pieces had no guards. Next, bring the rook back to 5i and attack down the fifth file with the horse.',
                          },
                          {
                            kind: 'deviation',
                            moves: '7h7g B*6h 7g7h 6h4f+',
                            punishNote:
                              '▲同金と守りの金で取ると、金のいた場所の近くに穴が空きます。△６八角打で金に当てられ、逃げる間に４六の歩を取られて馬を作られます。',
                            punishNoteEn:
                              'Taking with the gold leaves a hole where it stood. △6八角打 attacks the gold, and while it steps away Gote’s bishop takes the pawn on 4f and becomes a horse.',
                            notes: {
                              1: '△６八角打。金がいなくなった奥のマスへ打ち込みました。７七の金に当たっています。',
                              2: '▲７八金。金は逃げましたが、角の反対側の斜めの道は止まりません。',
                              3: '△４六角成。歩を取って馬になり、先手玉の近くに居座りました。',
                            },
                            notesEn: {
                              1: '△6八角打 lands behind the gold, on a square it no longer covers, and attacks it on 7g.',
                              2: '▲7八金 saves the gold, but nothing stops the bishop’s other diagonal.',
                              3: '△4六角成 takes a pawn, becomes a horse and settles near Sente’s king.',
                            },
                            comment: '歩を取られ、玉の近くに馬を作られました。桂で取り返していれば金は７八に残り、６八へ打たれた角は金で取れました。',
                            commentEn:
                              'Sente lost a pawn and faces a horse near the king. If the knight had recaptured, the gold would still be on 7h and could simply take a bishop dropped on 6h.',
                          },
                        ],
                      },
                    ],
                  },
                  {
                    kind: 'deviation',
                    moves: '6f6e 3c7g+ 8i7g B*6i 5h5g 6i2e+',
                    punishNote:
                      '飛車を引く前に▲６五歩と角道を開けると、角交換のあと△６九角打が痛い一手です。５八の飛車と７八の金に同時に当たり、逃げれば馬を作られます。',
                    punishNoteEn:
                      'Opening the diagonal before pulling the rook back allows a trade and then △6九角打. It attacks the rook on 5h and the gold on 7h at once, and gets away as a horse.',
                    notes: {
                      1: '△７七角成。角交換になりました。先手の飛車はまだ５八にいます。',
                      2: '▲同桂。正しい取り方ですが、一番下の段は空いたままです。',
                      3: '△６九角打。飛車と金の両方に当たりました。一番下の段に、この角を取れる駒がいません。',
                      4: '▲５七飛。飛車を逃がしましたが、角の帰り道が空きました。',
                      5: '△２五角成。角は斜めにまっすぐ帰って馬になり、先手玉の頭の近くに居座りました。',
                    },
                    notesEn: {
                      1: '△7七角成 trades bishops while Sente’s rook is still on 5h.',
                      2: '▲同桂 is the right recapture, but the last rank is still unguarded.',
                      3: '△6九角打 hits the rook and the gold together. No piece on the last rank can take the bishop.',
                      4: '▲5七飛 saves the rook but clears the bishop’s way home.',
                      5: '△2五角成. The bishop runs straight back along the diagonal, becomes a horse and sits near Sente’s king.',
                    },
                    comment: '同じ歩を突く手でも、飛車を先に引いたかどうかで結果が逆になります。▲５九飛の一手があれば、６九の角はただで取れました。',
                    commentEn:
                      'The same pawn push has the opposite result depending on whether the rook went back first. With ▲5九飛 already played, the bishop on 6i could have been taken for free.',
                  },
                ],
              },
              {
                kind: 'alt',
                moves: '5d5e 5f5e 3c5e 5h5e P*5d 5e5i',
                notes: {
                  0: '△５五歩。囲いの途中で、後手から中央の歩をぶつけてきました。',
                  1: '▲同歩。まず取ります。後ろに飛車がいるので、この歩は飛車に守られています。',
                  2: '△同角。歩を取り返したつもりですが、角が飛車の正面に出てしまいました。',
                  3: '▲同飛。歩一枚の代わりに角を取りました。５五の角を守る駒はいません。',
                  4: '△５四歩打。飛車を追い返す歩です。',
                  5: '▲５九飛。得をしたあとは無理をせず、飛車を安全な一番下の段へ引きます。',
                },
                notesEn: {
                  0: '△5五歩. While both sides are still castling, Gote starts a fight in the center.',
                  1: '▲同歩 takes first. The rook stands behind the pawn and protects it.',
                  2: '△同角 wins the pawn back, but it puts the bishop right in front of Sente’s rook.',
                  3: '▲同飛 takes a bishop for one pawn. Nothing was protecting it on 5e.',
                  4: '△5四歩打 chases the rook away.',
                  5: '▲5九飛. After winning material, take no risks and bring the rook back to the safe last rank.',
                },
                asks: {
                  1: '後手から中央の歩をぶつけてきました。その筋の後ろに誰がいるかを見て、応じてください。',
                  3: '角が歩を取って出てきました。守る駒がついているか、確かめてください。',
                },
                asksEn: {
                  1: 'Gote pushed a pawn into yours in the center. Look at who stands behind you on that file, then answer.',
                  3: 'The bishop came out to take the pawn. Check whether anything protects it.',
                },
                comment:
                  '角を丸ごと得しました。飛車のいる筋で戦いを起こすと、前に出た駒から順に取られます。次は▲６五歩と自分の角の道も開け、二枚の角で攻めます。',
                commentEn:
                  'Sente is a whole bishop ahead. Pieces that step onto an open file in front of a rook fall one by one. Next, push ▲6五歩 to open Sente’s own diagonal and attack with two bishops.',
              },
            ],
          },
          {
            kind: 'alt',
            moves: '8e8f 8g8f 8b8f 7g8f 2b6f 8f7g 6f7g+ 8i7g',
            notes: {
              0: '△８六歩。後手は待ちきれずに、飛車の前の歩をぶつけてきました。',
              1: '▲同歩。まず歩で取ります。角が８六に利いているので、続けて飛車が来ても心配ありません。',
              2: '△同飛。飛車が歩を取りましたが、そこは先手の角が見張っているマスです。',
              3: '▲同角。飛車を取りました。▲７七角と上がっておいたのは、このマスを守るためでした。',
              4: '△６六角。角が７七からいなくなったので、守りの外れた歩を取られました。',
              5: '▲７七角。８六の角を戻して、後手の角にぶつけます。大駒を得しているので、交換は歓迎です。',
              7: '▲同桂。角を取り返しながら、桂も前へ出ました。',
            },
            notesEn: {
              0: '△8六歩. Gote cannot wait and pushes the pawn in front of the rook into Sente’s.',
              1: '▲同歩 takes with the pawn first. The bishop covers 8f, so a rook landing there is no worry.',
              2: '△同飛 takes the pawn, on the very square Sente’s bishop is watching.',
              3: '▲同角 wins the rook. Guarding this square was the reason for ▲7七角.',
              4: '△6六角 takes a pawn that lost its guard when the bishop left 7g.',
              5: '▲7七角 comes back and offers a trade. Being a rook ahead, Sente is happy to exchange pieces.',
              7: '▲同桂 wins the bishop back and develops the knight.',
            },
            asks: {
              3: '飛車が前へ出てきました。そのマスを誰が見張っていたかを思い出してください。',
              5: '後手の角が中央へ出てきました。得をしている側なので、強い駒を減らしにいってください。',
            },
            asksEn: {
              3: 'The rook has come forward. Remember who was watching that square.',
              5: 'Gote’s bishop has jumped into the center. You are ahead, so try to reduce the number of strong pieces.',
            },
            comment:
              '差し引き歩一枚で飛車を得しました。角で８六を守っておくと、急いだ攻めはそのまま損になります。次は▲６八銀と桂の下を固め、玉を囲ってから、持っている飛車と角を打ちます。',
            commentEn:
              'When everything is counted, Sente won a rook for a single pawn. With the bishop guarding 8f, a hasty attack simply loses material. Next, play ▲6八銀 to support the knight, castle, and then drop the rook and bishop in hand.',
          },
        ],
      },
      {
        kind: 'deviation',
        moves: '2h5h 8e8f 8g8f 8b8f',
        punishNote: '先に▲５八飛と振ると、８六を守る駒がいません。△８六歩から飛車が前へ出て、先手は中央で攻める前に受けの手を指すことになります。',
        punishNoteEn:
          'If the rook swings to the center first, nothing guards 8f. After △8六歩 Gote’s rook comes forward, and Sente has to defend before doing anything in the center.',
        notes: {
          1: '△８六歩。守りがいないところを、すぐに突いてきました。',
          2: '▲同歩。取るしかありませんが、次に来る飛車を取り返す駒がいません。',
          3: '△同飛。後手は歩を一枚手に入れ、次に８七へ飛車を成り込む狙いです。',
        },
        notesEn: {
          1: '△8六歩 strikes at once where there is no guard.',
          2: '▲同歩 has to take, but nothing can recapture when the rook comes.',
          3: '△同飛 puts a pawn in Gote’s hand and threatens to promote the rook on 8g.',
        },
        branches: [
          {
            kind: 'main',
            moves: '6i7h',
            notes: { 0: '▲７八金。金で８七を守り、飛車の成り込みを防ぎます。攻める前に守りの手を使わされました。' },
            notesEn: { 0: '▲7八金 guards 8g with the gold and stops the rook from promoting. Sente had to spend a move on defense before attacking.' },
            asks: { 0: '後手の飛車が次に成り込もうとしています。中央の攻めは後回しにして、入口を守ってください。' },
            asksEn: { 0: 'Gote’s rook is about to break in and promote. Leave the center for later and guard the entrance.' },
            comment:
              'すぐに負ける形ではありませんが、後手の飛車だけが広い筋に出て、先手は守りに一手使いました。飛車を振る前に▲７七角と上がれば、これを防げます。',
            commentEn:
              'The position is not lost, but Gote’s rook has an open file and Sente had to spend a move on defense. Playing ▲7七角 before moving the rook prevents this.',
          },
          {
            kind: 'deviation',
            moves: '5f5e 8f8g+',
            punishNote: '▲５五歩と攻めを急ぐと、△８七飛成で龍を作られます。角と香に近いところへ入られ、中央の攻めより後手のほうが速くなります。',
            punishNoteEn: 'Rushing with ▲5五歩 lets Gote play △8七飛成. A dragon right next to Sente’s bishop is faster than anything in the center.',
            notes: { 1: '△８七飛成。飛車が成って龍になり、８八の角に当たっています。' },
            notesEn: { 1: '△8七飛成 promotes the rook to a dragon, which attacks the bishop on 8h.' },
            comment: '自分の攻めを始める前に、相手の次の一手が何かを見ます。飛車が成り込めるときは、先に受けます。',
            commentEn: 'Before starting an attack, see what the other side’s next move does. If a rook can promote, defend first.',
          },
        ],
      },
    ],
  },
}
