export default {
  id: 'nakabisha-vs-anaguma--basic',
  title: '後手中飛車対穴熊：銀冠に組んで中央を突く',
  titleEn: 'Gote Central Rook vs Anaguma: Build a Silver Crown, Push the Center',
  myStrategy: 'nakabisha',
  opponentStrategy: 'ibisha',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '角道を止めた後手中飛車と、居飛車穴熊に対する美濃から銀冠への標準的な組み替えから独立して構成。新ペタショック定跡（MIT）の候補手を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation:
    '後手玉は８二、銀８三と金７二の銀冠。先手玉は９九の穴熊。６五歩で先手の銀を中央から追い返し、角を交換したあと５筋の歩を突いて、飛車を５五へ進める。',
  goalLabel: '銀冠を完成させ、中央へ飛車を進める',
  ideas: [
    {
      ja: '相手の銀が中央の手前まで来たら、次に出られるマスを探します。攻めにつながるほうへ先に歩を利かせれば、銀は別の道を選ぶしかなく、その間にあなたは形を整えられます。',
      en: 'When their silver arrives just behind the center, find the squares it can step to next. Cover the one that leads to an attack with a pawn: the silver has to take another road while you improve your position.',
    },
    {
      ja: '前へ出てきた銀は、桂が支える歩で追います。銀を歩と交換するのは損なので、相手は下がるしかなく、中央の場所があなたのものになります。',
      en: 'Chase an advanced silver with a pawn that your knight supports. Nobody wants to give a silver for a pawn, so it goes back and the space in the center becomes yours.',
    },
    {
      ja: '堅さで勝てない囲いが相手なら、攻められていない間に、玉の上を銀、横を金で守る形へ組み替えます。途中で横に穴が空くので、戦いが始まってからでは間に合いません。',
      en: 'Against a castle you cannot match, rebuild while nothing is attacking you: silver above the king, gold beside it. There is a hole at the side halfway through, so it is too late once the fight has started.',
    },
    {
      ja: '歩をぶつける前に、そのマスへ届く駒を両方とも数えます。味方の駒で道がふさがった角は数えません。相手のほうが多いなら待ち、相手の銀が離れてからぶつけます。',
      en: 'Before you push a pawn into theirs, count the pieces on both sides that reach that square. Do not count a bishop blocked by your own piece. If they have more, wait until their silver has moved away.',
    },
  ],
  goalSfen: 'l7l/1kg3g2/1sn2snpp/ppp3p2/3prp2P/PPP3P2/1G1PSP3/LS5R1/KNG4NL b B2Pbp 1',
  rootComment:
    '後手の中飛車で、角の道を止めてゆっくり玉を囲います。先手は玉を隅の９九まで運ぶ穴熊という堅い囲いを選びます。堅さでは勝てないので、先手の銀の行き先を歩で押さえ、その間に銀冠（玉の上を銀、横を金で守る形）へ組み替えます。中央の歩をいつ突くかが、この作戦の勝負どころです。',
  rootCommentEn:
    'Gote plays Central Rook with the bishop’s diagonal closed and castles slowly. Sente chooses the Anaguma, a very solid castle with the king in the corner on 9i. Gote cannot win a contest of walls, so pawns limit where Sente’s silver can go while Gote rebuilds into a Silver Crown (silver above the king, gold beside it). Choosing the right moment to push the central pawn decides the game.',
  line: {
    moves: '2g2f 3c3d 7g7f 4c4d 2f2e',
    notes: {
      0: '▲２六歩。先手は飛車の前の歩を伸ばして、２筋から攻める準備をします。',
      1: '△３四歩。角の道を開けます。角は次に３三へ上がれるようになり、飛車先を守る役につけます。',
      3: '△４四歩。角どうしの道を歩で止め、すぐの角交換を避けます。その代わり、この歩は後で守る必要があります。',
      4: '▲２五歩。次は▲２四歩とぶつけて、飛車を前へ出す狙いです。',
    },
    notesEn: {
      0: '▲2六歩 extends the pawn in front of Sente’s rook and prepares to attack on the second file.',
      1: '△3四歩 opens the bishop’s diagonal. The bishop can now step up to 3c and guard against Sente’s rook.',
      3: '△4四歩 closes the line between the bishops and avoids an immediate trade. In return, this pawn will need defenders later.',
      4: '▲2五歩. Next Sente wants ▲2四歩, bringing the rook forward.',
    },
    asks: {
      3: '角どうしが向かい合いました。先に玉を囲いたいので、交換が起こらないようにしてください。',
    },
    asksEn: {
      3: 'The bishops now face each other. You want to castle first, so make sure no trade happens.',
    },
    branches: [
      {
        kind: 'main',
        moves: '2b3c',
        notes: { 0: '△３三角。角が２四に利いたので、▲２四歩と来ても取り返せます。飛車を振る前に、この守りを済ませます。' },
        notesEn: { 0: '△3三角 covers 2d, so ▲2四歩 can be recaptured. This guard comes before the rook leaves for the center.' },
        asks: { 0: '先手は次に２筋で歩をぶつけてきます。飛車を中央へ振る前に、その歩を取り返せるようにしてください。' },
        asksEn: { 0: 'Sente is about to push a pawn into yours on the second file. Before your rook goes to the center, make sure you can recapture there.' },
        branches: [
          {
            kind: 'main',
            moves:
              '8h7g 8b5b 5i6h 6c6d 6h7h 7a6b 9i9h 6b6c 7h8h 5a6b 8h9i 6b7b 7i8h 7b8b 6i7i 6c7b 4i5h 3a4b 5g5f 4a3b 5h6h 4b4c 6h7h 6a6b 9g9f 9c9d 3i4h 5c5d 4h5g 7c7d 3g3f 4d4e',
            notes: {
              0: '▲７七角。４四の歩に当てながら、玉が隅へ向かう道を空けました。',
              1: '△５二飛。２筋の守りができたので、安心して飛車を中央へ振れます。飛車のいた側は玉の場所になります。',
              3: '△６四歩。６三を空け、銀が上がれるようにします。後で６五へ伸ばして、先手の銀を追う歩にもなります。',
              5: '△６二銀。銀を６三へ運ぶ途中です。先に銀が出ると、玉が右へ移る道も空きます。',
              6: '▲９八香。隅の９九を空けました。先手は穴熊に入るつもりです。',
              7: '△６三銀。中央を守りながら、６二を玉の通り道として空けます。玉が通り過ぎたら、７二へ戻して囲いに使います。',
              9: '△６二玉。先手の飛車がいる２筋から、玉を遠ざけ始めます。先手も玉を動かしているので、今は安全です。',
              10: '▲９九玉。隅に着きましたが、ふたになる金銀はまだそばにいません。',
              11: '△７二玉。もう一つ隅へ近づきます。中央で戦いが起きても、玉が巻き込まれにくくなります。',
              13: '△８二玉。２筋からいちばん遠い、美濃囲い（銀と金で玉の横を守る形）の位置に入りました。',
              15: '△７二銀。玉の横の穴をふさぎます。８三と６三にも利いて、玉のまわりが固まりました。',
              17: '△４二銀。残った銀を４三へ運びます。先手の角に狙われている４四の歩を守るためです。',
              19: '△３二金。２三の歩を守ります。飛車が中央へ行ったので、２筋はこの金と角で守ります。',
              21: '△４三銀。４四の歩を、角と銀の二枚で支えました。５四にも利き、中央の歩を進めやすくなります。',
              23: '△６二金。金を玉のほうへ寄せて、囲いを厚くします。後で銀が上がったとき、７二へ入る用意にもなります。',
              25: '△９四歩。玉に９三への逃げ道を作ります。先手からの端攻めにも備えています。',
              27: '△５四歩。飛車の前の歩を進め、中央で戦う力をためます。４三の銀がこの歩を守っています。',
              28: '▲５七銀。次に４六か６六へ出て、攻めにも守りにも使える位置です。',
              29: '△７四歩。７三を空けて、８一の桂が跳ねられるようにします。',
              31: '△４五歩。４六に歩を利かせ、先手の銀がそこへ出られないようにします。閉じていた角の道も同時に開きました。',
            },
            notesEn: {
              0: '▲7七角 attacks the pawn on 4d and clears the king’s road to the corner.',
              1: '△5二飛. The second file is guarded, so the rook can go to the center safely. The side it left becomes the king’s home.',
              3: '△6四歩 empties 6c so the silver can climb there. Later this pawn can go to 6e and chase Sente’s silver.',
              5: '△6二銀 is on its way to 6c. Moving the silver first also clears the king’s road to the right.',
              6: '▲9八香 empties the corner on 9i. Sente is heading for the Anaguma.',
              7: '△6三銀 guards the center and leaves 6b free for the king to pass. Once the king is past, this silver returns to 7b and joins the castle.',
              9: '△6二玉 starts moving away from the second file, where Sente’s rook stands. Sente’s king is walking too, so this is safe now.',
              10: '▲9九玉 reaches the corner, but the golds and silvers that will seal it are not there yet.',
              11: '△7二玉 goes one step closer to the edge, so a fight in the center will not catch the king.',
              13: '△8二玉 is as far from the second file as needed. This is the Mino castle square, where a silver and gold guard the king’s side.',
              15: '△7二銀 closes the gap beside the king. It also covers 8c and 6c.',
              17: '△4二銀 brings the other silver toward 4c, to guard the pawn on 4d that Sente’s bishop attacks.',
              19: '△3二金 guards the pawn on 2c. The rook has gone to the center, so this gold and the bishop hold the second file.',
              21: '△4三銀 gives the pawn on 4d a second guard besides the bishop. It also covers 5d, which helps the central pawn advance.',
              23: '△6二金 brings the gold toward the king and thickens the castle. It can step to 7b later, when the silver moves up.',
              25: '△9四歩 gives the king an escape square on 9c and prepares for an attack on the edge.',
              27: '△5四歩 advances the pawn in front of the rook and gathers strength for the center. The silver on 4c guards it.',
              28: '▲5七銀 can go to 4f or 6f next, for attack or defense.',
              29: '△7四歩 empties 7c so that the knight on 8a can jump.',
              31: '△4五歩 covers 4f, so Sente’s silver cannot step there safely. It also opens the diagonal that was closed.',
            },
            asks: {
              15: '玉は目的の場所に着きましたが、すぐ横が空いています。前へ出した駒を守りに戻してください。',
              21: '４四の歩に先手の角が当たり、守りは自分の角だけです。中央にも役立つ形で、守りを一枚足してください。',
              31: '先手の銀が、中央の手前まで来ました。攻めにつながるほうの行き先を、先に押さえてください。',
            },
            asksEn: {
              15: 'Your king has arrived, but the space right beside it is empty. Bring back a piece you sent forward.',
              21: 'Sente’s bishop attacks your pawn on 4d, and only your own bishop guards it. Add a guard that also helps in the center.',
              31: 'Sente’s silver has come up just behind the center. Take away the square that would lead it into an attack.',
            },
            comment:
              '先手玉は９九の穴熊、後手玉は８二の美濃囲いです。先手は囲いが堅く、後手は中央で動ける形です。先手の銀がどこへ動くかを見て、組み替えるか、中央の歩を突くかを決めます。',
            commentEn:
              'Sente’s king is in the Anaguma on 9i, and Gote’s is in a Mino castle on 8b. Sente has the harder castle, while Gote is ready to act in the center. See where Sente’s silver goes, then decide between rebuilding the castle and pushing the central pawn.',
            branches: [
              {
                kind: 'main',
                moves: '5g6f 8c8d 8g8f 7b8c 7h8g',
                notes: {
                  0: '▲６六銀。４六へ出られないので、反対側へ出てきました。自分の角の前に立ち、角の道をふさいでいます。',
                  1: '△８四歩。８三を空けて、銀が玉の上へ上がれるようにします。先手がすぐ攻めてこない今が、組み替えの時間です。',
                  3: '△８三銀。玉の頭の上を銀で守ります。ただし７二が空くので、次の一手までは横に穴があります。',
                  4: '▲８七金。先手も玉の上を厚くしています。まだ攻めてはきません。',
                },
                notesEn: {
                  0: '▲6六銀 cannot use 4f, so it steps out on the other side. It stands in front of its own bishop and blocks the diagonal.',
                  1: '△8四歩 empties 8c so the silver can rise above the king. Sente is not attacking yet, so this is the time to rebuild.',
                  3: '△8三銀 guards the king from above. But 7b is now empty, so there is a hole at the side until the next move.',
                  4: '▲8七金 strengthens the area above Sente’s king. No attack yet.',
                },
                asks: {
                  1: '先手はすぐには攻めてきません。玉の上を厚くするために、守りの銀が上がる場所を作ってください。',
                },
                asksEn: {
                  1: 'Sente is not attacking yet. Make room for a guard to climb above your king.',
                },
                branches: [
                  {
                    kind: 'main',
                    slip: [3],
                    moves: '6b7b 1g1f 8a7c 1f1e 6d6e 6f5g 5b5a 7g3c+ 2a3c 2e2d 2c2d 2h2d P*2c 2d2h 5d5e 5f5e 5a5e',
                    notes: {
                      0: '△７二金。空いた玉の横を金でふさぎ、銀冠が完成しました。上は銀、横は金が守ります。',
                      1: '▲１六歩。先手は端の歩を突きました。すぐの攻めではないので、後手は遊んでいる駒を使えます。',
                      2: '△７三桂。攻める前に、まだ働いていない桂を参加させます。次に歩を進めたい６五を、後ろから支えます。',
                      3: '▲１五歩は端に手をかけすぎました。▲３七桂なら４五の歩を狙えます。この一手の間に後手は６六の銀を追えます。',
                      4: '△６五歩。前へ出た銀を歩で追います。歩で取られては損なので、銀は下がるしかありません。歩を取られても桂で取り返せます。',
                      5: '▲５七銀。銀が下がり、５五に届かなくなりました。角の前も空いたので、角交換が起こりやすくなります。',
                      6: '△５一飛。角を交換したあと、自陣の奥へ角を打たれないように飛車を一番下へ引きます。中央の歩を押す力は変わりません。',
                      7: '▲３三角成。先手から角を交換してきました。',
                      8: '△同桂。桂で取り返します。守りの金と銀を動かさず、休んでいた桂が前へ出ました。',
                      9: '▲２四歩。角がいなくなった２筋を、飛車の力で破りに来ました。',
                      10: '△同歩。まず取ります。３二の金がいるので、飛車が前へ出てきても受けられます。',
                      12: '△２三歩打。歩で飛車の道をふさぎます。３二の金が守っているので、飛車はこの歩を取れません。',
                      13: '▲２八飛。先手の攻めは止まりました。今度は後手が動く番です。',
                      14: '△５五歩。先手の角も銀も５五に届かなくなりました。今なら、ぶつけた歩を飛車で取り返せます。',
                      16: '△同飛。歩を取り返し、飛車が中央の広い場所へ出ました。待ってから突いた歩が、飛車の道になりました。',
                    },
                    notesEn: {
                      0: '△7二金 fills the hole beside the king and completes the Silver Crown: silver above, gold at the side.',
                      1: '▲1六歩 pushes the edge pawn. It threatens nothing yet, so Gote has time to use an idle piece.',
                      2: '△7三桂 brings in a knight that was doing nothing. It supports 6e, where Gote wants to push a pawn next.',
                      3: '▲1五歩 spends another turn on the edge. Instead, ▲3七桂 would attack the pawn on 4e. Gote now has time to chase the silver on 6f.',
                      4: '△6五歩 chases the silver with a pawn. Losing a silver for a pawn is bad, so it has to go back. If it takes the pawn, the knight recaptures.',
                      5: '▲5七銀. The silver retreats and no longer reaches 5e. It also uncovers the bishop, so a trade is likely now.',
                      6: '△5一飛 pulls the rook to the last rank, so a bishop dropped behind Gote’s lines has fewer targets. It still pushes the central pawn.',
                      7: '▲3三角成. Sente makes the bishop trade.',
                      8: '△同桂 recaptures with the knight. The gold and silver stay at their posts, and an idle knight comes forward.',
                      9: '▲2四歩. With the bishop gone, Sente tries to break the second file with the rook.',
                      10: '△同歩 takes first. The gold on 3b is ready to help when the rook comes forward.',
                      12: '△2三歩打 shuts the rook’s road. The gold on 3b guards this pawn, so the rook cannot take it.',
                      13: '▲2八飛. Sente’s attack has stopped, and it is Gote’s turn to act.',
                      14: '△5五歩. Neither Sente’s bishop nor silver reaches 5e any more, so the rook can win this pawn back.',
                      16: '△同飛 regains the pawn and reaches the open center. The pawn that waited for the right moment became the rook’s road.',
                    },
                    asks: {
                      0: '銀が玉の上へ上がり、玉の横に穴が空きました。戦いが始まる前に、組み替えを仕上げてください。',
                      4: '先手の銀が前に出て、中央をにらんでいます。桂の支えがある場所を使い、安い駒で追い返してください。',
                      12: '先手の飛車が目の前まで来ました。守りの金に支えられた受けを見つけてください。',
                      14: '先手の攻めが止まりました。待っていた場所に、先手の駒がいくつ届くかを数え直してください。',
                    },
                    asksEn: {
                      0: 'The silver climbed above your king and left a hole at its side. Finish rebuilding before a fight starts.',
                      4: 'Sente’s silver has stepped forward and eyes the center. Drive it back with something cheap, where your knight gives support.',
                      12: 'Sente’s rook has come close. Find a defense that your gold supports.',
                      14: 'Sente’s attack has stopped. Count again how many Sente pieces reach the square you have been waiting for.',
                    },
                    comment:
                      '銀冠が完成し、飛車も中央で働いています。早く突けば損だった５筋の歩が、銀と角がいなくなったあとは通りました。▲５六歩打と追われたら△５四飛と一つ引き、持ち駒の角を打つ場所を探します。',
                    commentEn:
                      'The Silver Crown is complete and the rook is active in the center. The central pawn push, bad when played early, worked once the silver and bishop were gone. If ▲5六歩打 chases the rook, step back to 5d and look for a place to drop the bishop in hand.',
                  },
                  {
                    kind: 'deviation',
                    moves: '5d5e 6f5e',
                    punishNote:
                      '玉の横に穴が空いたまま△５五歩と突くのは早すぎます。５五には先手の歩と銀と、銀の後ろの角まで届きます。▲同銀と取られ、歩を取り返せません。',
                    punishNoteEn:
                      'Pushing now, with a hole beside the king, is too early. Sente’s pawn, silver and the bishop behind it all reach 5e. After ▲同銀 Gote cannot win the pawn back.',
                    notes: { 1: '▲同銀。歩を取りながら銀が中央へ出て、５筋をふさぎました。後ろの角の道も通っています。' },
                    notesEn: { 1: '▲同銀 takes the pawn, plants the silver in the center and blocks the file. The bishop’s road behind it opens too.' },
                    branches: [
                      {
                        kind: 'main',
                        moves: '6b7b',
                        notes: { 0: '△７二金。取り返しに行かず、まず玉の横の穴を閉じます。歩を一枚失っても、玉が危ないままよりましです。' },
                        notesEn: {
                          0: '△7二金 does not chase the pawn but closes the hole beside the king. Being a pawn down is better than leaving the king open.',
                        },
                        asks: { 0: '歩は取られました。取り返せないときは、次に困る場所を先に直してください。' },
                        asksEn: { 0: 'The pawn is gone. When you cannot win it back, repair the place that will hurt next.' },
                        comment: '歩を一枚失い、中央は先手の銀に占められました。金で囲いを閉じ、銀を追い返してから突けば、同じ歩がよい攻めになります。',
                        commentEn:
                          'Gote lost a pawn, and Sente’s silver owns the center. Close the castle and drive the silver back first, and the same push becomes a good attack.',
                      },
                      {
                        kind: 'deviation',
                        moves: '3c5e 7g5e',
                        punishNote: '△同角と銀を取っても、▲同角と取り返されます。続けて△同飛なら▲同歩で、今度は飛車まで失います。',
                        punishNoteEn:
                          'Taking the silver with the bishop runs into ▲同角. If the rook then takes as well, the pawn on 5f captures it, and the rook is lost too.',
                        notes: { 1: '▲同角。先手の角は、５六の歩にしっかり守られています。' },
                        notesEn: { 1: '▲同角. Sente’s bishop is firmly protected by the pawn on 5f.' },
                        comment: '５五では先手の駒のほうが多く、取り合うほど損が広がります。数で負けている場所では、取り合いを始めません。',
                        commentEn:
                          'Sente has more pieces covering 5e, so every further capture costs Gote more. It is better not to start trades where the other side has more pieces.',
                      },
                    ],
                  },
                ],
              },
              {
                kind: 'alt',
                moves: '1g1f 5d5e 5f5e',
                notes: {
                  0: '▲１六歩。先手は銀を５七に残したまま、端に手を使いました。５五に銀はまだ届きません。',
                  1: '△５五歩。５五に届く駒は、後手が角と飛車、先手は歩のほかに角だけです。取られても取り返せます。',
                  2: '▲同歩。先手の次の狙いは▲５六銀です。取った歩を銀で支えられると、もう取り返せません。',
                },
                notesEn: {
                  0: '▲1六歩 spends a move on the edge and leaves the silver on 5g, where it does not reach 5e.',
                  1: '△5五歩. Gote has the bishop and rook covering 5e; besides the pawn, Sente has only the bishop. The pawn can be won back.',
                  2: '▲同歩. Sente’s next idea is ▲5六銀. Once the silver supports the pawn, Gote cannot win it back.',
                },
                asks: {
                  1: '先手は端に手を使いました。中央のぶつかり合いに、両方の駒がいくつ届くかを数えてください。',
                },
                asksEn: {
                  1: 'Sente spent a move on the edge. Count how many pieces on each side would reach a clash in the center.',
                },
                branches: [
                  {
                    moves: '3c5e 7g5e 5b5e P*5f 5e5d',
                    notes: {
                      0: '△同角。先手の銀が来る前に、すぐ取り返します。渡した歩は、守りが増える前に取り戻します。',
                      1: '▲同角。先手は角を交換してきました。後手には、まだ飛車で取り返す手が残っています。',
                      2: '△同飛。角を取り返しながら、飛車が中央の広い場所へ出ました。',
                      3: '▲５六歩打。先手は飛車を追いながら、開いた５筋にふたをしました。',
                      4: '△５四飛。歩に取られない所まで一つ引きます。ここなら飛車は、横にも縦にも広く利いています。',
                    },
                    notesEn: {
                      0: '△同角 takes it back before the silver arrives. A pawn given up on purpose should be regained before a new guard comes.',
                      1: '▲同角. Sente trades bishops. Gote still has the rook to recapture.',
                      2: '△同飛 wins the bishop back, and the rook reaches the open center.',
                      3: '▲5六歩打 chases the rook and puts a lid on the open file.',
                      4: '△5四飛 steps back just out of the pawn’s reach. From here the rook still works along the rank and the file.',
                    },
                    asks: {
                      0: '先手は次に銀を５六へ出し、取った歩を守るつもりです。その前に、するべきことを済ませてください。',
                      4: '前へ出た駒が歩に追われました。働きを残したまま、取られない場所を選んでください。',
                    },
                    asksEn: {
                      0: 'Sente is about to bring the silver to 5f and protect the pawn it won. Do what has to be done before that.',
                      4: 'A pawn is chasing the piece you sent forward. Choose a safe place where it keeps working.',
                    },
                    comment:
                      '中央の歩を取り戻し、角を持ち合いました。先手の穴熊はまだ堅いので、次は自陣で角を打たれて困る場所を直し、それから自分の角を打つ場所を探します。',
                    commentEn:
                      'Gote has regained the pawn, and both sides hold a bishop. The Anaguma is still solid, so next repair the squares where a bishop drop would hurt Gote, and then look for a square to drop Gote’s own bishop.',
                  },
                  {
                    kind: 'deviation',
                    moves: '4c4d 5g5f',
                    notes: {
                      1: '▲５六銀。先手は狙いどおりに歩を支えました。４五の歩にも当たり、後手は守る側に変わります。',
                    },
                    notesEn: {
                      1: '▲5六銀 supports the pawn as planned. It also hits the pawn on 4e, so Gote has to defend.',
                    },
                    punishNote: '△４四銀は攻めに駒を足したつもりでも、自分の角の道をふさぎます。▲５六銀と支えられて歩を取り返せず、４五の歩まで狙われます。',
                    punishNoteEn:
                      '△4四銀 looks like an extra attacker, but it blocks Gote’s own bishop. ▲5六銀 supports the pawn, which can no longer be won back, and attacks the pawn on 4e too.',
                    comment: '銀を一枚足したのに、角が働かなくなりました。攻めの強さは、前に出した駒の数ではなく、そのマスに本当に届く駒の数で決まります。',
                    commentEn:
                      'Gote added a silver but lost the use of the bishop. What counts is not how many pieces moved forward, but how many really reach the square.',
                  },
                ],
              },
              {
                kind: 'alt',
                slip: true,
                moves: '5g4f 4e4f 7g3c+ 2a3c 4g4f B*3i 2h2g 3i8d+',
                notes: {
                  0: '▲４六銀。歩が利いているマスへ、銀がそのまま出てきました。',
                  1: '△同歩。歩で銀を取ります。角の道も開いているので、角の交換が起こることも頭に入れておきます。',
                  2: '▲３三角成。先手は歩を取り返す前に、角を交換しました。',
                  3: '△同桂。桂で取り返します。金と銀は守りの場所に残ります。',
                  4: '▲４六歩。先手は歩を取り返しましたが、銀と歩の交換なので損をしています。',
                  5: '△３九角打。先手の守りが左に寄ったので、右奥が空いています。飛車に当てながら打ち込みます。',
                  6: '▲２七飛。飛車は逃げました。角の帰り道をふさぐ駒はいません。',
                  7: '△８四角成。斜めの道をまっすぐ帰って馬（成った角）になり、玉のすぐ上を守ります。',
                },
                notesEn: {
                  0: '▲4六銀 steps right onto a square that Gote’s pawn covers.',
                  1: '△同歩 takes the silver with a pawn. The diagonal is open too, so expect a bishop trade.',
                  2: '▲3三角成. Sente trades bishops before taking the pawn back.',
                  3: '△同桂 recaptures with the knight, and the gold and silver stay on guard.',
                  4: '▲4六歩 takes a pawn, but Sente has lost a silver for it.',
                  5: '△3九角打. Sente’s defenders are all on the left, so the far right corner is empty. The drop attacks the rook.',
                  6: '▲2七飛 saves the rook. Nothing blocks the bishop’s way home.',
                  7: '△8四角成 runs back along the diagonal, becomes a horse (a promoted bishop) and guards the square above the king.',
                },
                asks: {
                  1: '銀が前へ出てきました。そのマスに、あなたの何が利いているかを見てください。',
                  5: '先手の金銀は玉の側に集まっています。守りのいない奥から、強い駒に働きかけてください。',
                  7: '打ち込んだ駒を敵陣に置き去りにせず、強くして玉の近くへ帰してください。',
                },
                asksEn: {
                  1: 'The silver has come forward. See what you already have covering that square.',
                  5: 'Sente’s golds and silvers are gathered around the king. Strike at a strong piece from the empty side.',
                  7: 'Do not leave the piece you dropped behind enemy lines. Make it stronger and bring it home to your king.',
                },
                comment:
                  '銀を得し、馬が玉のそばに戻りました。△４五歩と先に押さえておいたので、銀が出ただけで駒を取れました。次は△５五歩と中央を攻め、手に入れた銀を打つ場所を作ります。',
                commentEn:
                  'Gote is a silver ahead, and the horse is home beside the king. The pawn on 4e won a piece just by covering a square in advance. Next, push △5五歩 in the center and make a place to drop the silver.',
              },
              {
                kind: 'alt',
                moves: '7g3c+ 2a3c B*4a 5b5a 4a7d+ 7b6c 7d7e B*8d 7e8d 8c8d',
                notes: {
                  0: '▲３三角成。角の道が開いたので、先手からすぐ交換してきました。',
                  1: '△同桂。桂で取り返します。３二の金を動かすと、２筋の守りが弱くなります。',
                  2: '▲４一角打。５二の飛車と３二の金に、同時に当たっています。',
                  3: '△５一飛。飛車を逃がしながら、打たれた角に当て返します。先手は金を取る前に、角の心配をすることになります。',
                  4: '▲７四角成。先手は歩を取って馬（成った角）を作り、後手玉の近くに置きました。',
                  5: '△６三銀。馬に当てて追い払います。玉の近くに馬を居座らせません。',
                  7: '△８四角打。持っている角を馬にぶつけます。相手の馬は強いので、ただの角と交換できれば十分です。',
                  8: '▲同馬。先手は交換に応じました。',
                  9: '△同歩。歩で取り返し、玉の近くから馬が消えました。',
                },
                notesEn: {
                  0: '▲3三角成. The diagonal is open, so Sente trades at once.',
                  1: '△同桂 recaptures with the knight. Moving the gold from 3b would weaken the second file.',
                  2: '▲4一角打 hits the rook on 5b and the gold on 3b at the same time.',
                  3: '△5一飛 moves the rook and attacks the bishop in return, so Sente has to worry about the bishop before taking the gold.',
                  4: '▲7四角成 takes a pawn and makes a horse (a promoted bishop) near Gote’s king.',
                  5: '△6三銀 attacks the horse and drives it away. It must not settle near the king.',
                  7: '△8四角打 offers the bishop in hand against the horse. A horse is stronger, so trading it for a plain bishop is a success.',
                  8: '▲同馬. Sente accepts the trade.',
                  9: '△同歩 recaptures with the pawn, and the horse beside the king is gone.',
                },
                asks: {
                  1: '取り返せる駒は二枚あります。２筋の守りを弱くしないほうを選んでください。',
                  3: '二つの駒が、同時に角の当たりになりました。逃げる手で、打たれた角にも当て返してください。',
                  5: '先手の馬が玉の近くに来ました。居座られる前に、守りの駒で追ってください。',
                  7: '先手の馬はまだ近くにいます。持ち駒を使って、その強い駒を盤上から消しにいってください。',
                },
                asksEn: {
                  1: 'Two of your pieces can take back. Choose the one that does not weaken the guard of the second file.',
                  3: 'A bishop hits two of your pieces at once. Escape with a move that attacks the bishop back.',
                  5: 'Sente’s horse has come near your king. Chase it with a defender before it settles.',
                  7: 'The horse is still close. Use what you hold in hand to take that strong piece off the board.',
                },
                comment:
                  '先手に歩を一枚取られましたが、玉の近くの馬は消せました。角の道を開けるときは、この角打ちがあることを覚えておきます。次は△７二金と玉の横を閉じ、守りを直してから中央で戦います。',
                commentEn:
                  'Sente won a pawn, but the horse near the king is gone. This bishop drop is always possible once the diagonal opens. Next, close the king’s side with △7二金, repair the castle, and only then fight in the center.',
              },
            ],
          },
          {
            kind: 'alt',
            slip: [0, 2],
            moves: '2e2d 2c2d 2h2d 3c2d 8h4d 2d3c 4d3c+ 2a3c',
            notes: {
              0: '▲２四歩。先手は準備をせずに、飛車の前の歩をぶつけてきました。',
              1: '△同歩。まず歩で取ります。角が２四に利いているので、続けて飛車が来ても心配ありません。',
              2: '▲同飛。飛車で歩を取りましたが、後手の角が見張っているマスです。',
              3: '△同角。飛車を取りました。△３三角と先に上がったのは、このマスを守るためでした。',
              4: '▲４四角。守りのいなくなった歩を取り、１一の香も狙っています。',
              5: '△３三角。角を戻して、１一への道をふさぎます。飛車を得しているので、角の交換は歓迎です。',
              7: '△同桂。角を取り返し、桂も前へ出ました。',
            },
            notesEn: {
              0: '▲2四歩 pushes the pawn in front of the rook into Gote’s without any preparation.',
              1: '△同歩 takes with the pawn first. The bishop covers 2d, so a rook landing there is no worry.',
              2: '▲同飛 takes the pawn on the very square Gote’s bishop is watching.',
              3: '△同角 wins the rook. Guarding this square was the reason for △3三角.',
              4: '▲4四角 takes a pawn that lost its guard and aims at the lance on 1a.',
              5: '△3三角 comes back and blocks the road to 1a. Being a rook ahead, Gote is happy to trade bishops.',
              7: '△同桂 wins the bishop back and develops the knight.',
            },
            asks: {
              1: '先手が急いで歩をぶつけてきました。角には見張りを続けさせ、もっと安い駒で応じてください。',
              3: '飛車が前へ出てきました。そのマスを誰が見張っていたかを思い出してください。',
              5: '先手の角が、隅の香まで続く道に立ちました。道をふさぎながら、得をしている側らしく交換を誘ってください。',
            },
            asksEn: {
              1: 'Sente makes contact in a hurry. Let your bishop keep watch, and answer with something cheaper.',
              3: 'The rook has come forward. Remember who was watching that square.',
              5: 'Sente’s bishop stands on the road to your corner lance. Block it, and since you are ahead, invite a trade.',
            },
            comment:
              '差し引き歩一枚で飛車を得しました。角で２四を守っておけば、急いだ攻めはそのまま損になります。次は玉を囲い、持っている飛車と角を先手陣へ打つ場所を探します。',
            commentEn:
              'When everything is counted, Gote won a rook for a single pawn. With the bishop guarding 2d, a hasty attack simply loses material. Next, castle the king and look for places to drop the rook and bishop in Sente’s camp.',
          },
        ],
      },
      {
        kind: 'deviation',
        moves: '8b5b 2e2d 2c2d 2h2d',
        punishNote: '△５二飛と振る前に、歩を交換した後の２四を見てください。今は２三の歩しか利いていないので、歩がなくなると先手の飛車が出られます。',
        punishNoteEn:
          'Before moving the rook to 5b, picture 2d after a pawn trade. Only the pawn on 2c covers it now. Once that pawn is gone, Sente’s rook can come out.',
        notes: {
          1: '▲２四歩。角が３三へ上がる前に、先手は飛車の前の歩をぶつけます。',
          2: '△同歩。２三の歩で取りました。２二の角は、２四へ出てくる飛車を取れません。',
          3: '▲同飛。先手は歩を一枚手に入れ、次に２三へ飛車を成り込む狙いです。',
        },
        notesEn: {
          1: '▲2四歩 offers the pawn before Gote can bring the bishop to 3c.',
          2: '△同歩 takes with the pawn from 2c. The bishop on 2b cannot take the rook when it comes to 2d.',
          3: '▲同飛 puts a pawn in Sente’s hand and threatens to promote the rook on 2c.',
        },
        branches: [
          {
            kind: 'main',
            moves: '4a3b 2d2h',
            notes: {
              0: '△３二金。金で２三を守り、飛車の成り込みを防ぎます。',
              1: '▲２八飛。先手は歩を一枚持って、安全な場所へ戻りました。',
            },
            notesEn: {
              0: '△3二金 guards 2c with the gold and stops the rook from promoting.',
              1: '▲2八飛 goes home safely with a pawn in hand.',
            },
            asks: { 0: '先手の飛車が次に成り込もうとしています。動かせる守りの駒で、入口を支えてください。' },
            asksEn: { 0: 'Sente’s rook is about to break in and promote. Support the entrance with a defender on the board.' },
            comment:
              'すぐに負ける形ではありませんが、先手の飛車だけが広い筋を手に入れ、後手は守りに一手使いました。飛車を振る前に△３三角と上がれば、これを防げます。',
            commentEn:
              'The position is not lost, but Sente’s rook has an open file and Gote had to spend a move on defense. Playing △3三角 before moving the rook prevents this.',
          },
          {
            kind: 'deviation',
            moves: 'P*2c 2d2c+',
            punishNote: '△２三歩打は、守る駒のいない歩です。▲同飛成と取られ、敵陣の中に龍（成った飛車）を作られます。',
            punishNoteEn: 'Nothing protects the pawn dropped on 2c. ▲同飛成 takes it, and Sente has a dragon (a promoted rook) inside Gote’s camp.',
            notes: { 1: '▲同飛成。歩を取りながら龍になり、２二の角にも迫ります。' },
            notesEn: { 1: '▲同飛成 takes the pawn, becomes a dragon and presses the bishop on 2b.' },
            comment: '同じ△２三歩打でも、３二に金がいれば飛車は取れません。歩を打って受けるときは、先に支える駒を用意します。',
            commentEn: 'With a gold on 3b, the rook could not take the same pawn. A pawn dropped for defense needs its support ready first.',
          },
        ],
      },
    ],
  },
}
