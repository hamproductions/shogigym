const openDiagonal = [
  {
    kind: 'main',
    moves: '5c5d 2f2e 8b5b',
    notes: {
      0: '△５四歩。飛車を中央へ回したとき、飛車が押していく歩を先に進めます。',
      2: '△５二飛。角の道を開けたまま、飛車を中央の歩の後ろに置きます。２筋は飛車ではなく、角の反撃で守ります。',
    },
    notesEn: {
      0: '△5四歩 advances the pawn that the rook will push once it reaches the center.',
      2: '△5二飛 puts the rook behind the central pawn with the diagonal still open. The bishop’s counterattack, not the rook, takes care of the second file.',
    },
    asks: {
      2: '先手は飛車の前の歩を伸ばしてきました。角の道は開けたまま、中央の歩を後ろから押す構えを作ってください。',
    },
    asksEn: {
      2: 'Sente keeps pushing the pawn in front of the rook. Keep your diagonal open and get ready to push your central pawn from behind.',
    },
    branches: [
      {
        kind: 'main',
        moves: '2e2d 2c2d 2h2d',
        notes: {
          0: '▲２四歩。後手の守りが整う前に、飛車の前の歩をぶつけてきました。',
          1: '△同歩。放っておくと２三へ歩が成り込み、角と銀が危なくなります。まず取って、飛車を前へ誘います。',
          2: '▲同飛。２二の角と３四の歩に当たっています。ただし、２四の飛車を守る駒はありません。',
        },
        notesEn: {
          0: '▲2四歩 pushes the rook’s pawn into Gote’s before the defense is ready.',
          1: '△同歩. If ignored, the pawn promotes on 2c next to the bishop and silver. Taking it invites the rook forward.',
          2: '▲同飛 attacks the bishop on 2b and the pawn on 3d. But nothing protects the rook on 2d.',
        },
        asks: {
          1: '先手が歩をぶつけてきました。このまま通すと、何が自陣に入ってくるかを考えてください。',
        },
        asksEn: {
          1: 'Sente has pushed a pawn into yours. Think about what enters your camp if you let it through.',
        },
        branches: [
          {
            kind: 'main',
            moves: '2b8h+',
            notes: { 0: '△８八角成。当たりになっていた角で、先に先手の角を取ります。取り返す銀は、守りのない８八へ出てきます。' },
            notesEn: {
              0: '△8八角成. The bishop was under attack, so it takes Sente’s bishop first. The silver that recaptures lands on 8h, where nothing protects it.',
            },
            asks: { 0: '飛車が角と歩の両方を狙っています。受けに回らず、当たりになっている駒を先に働かせてください。' },
            asksEn: { 0: 'The rook attacks two of your pieces. Instead of defending, put the piece under attack to work first.' },
            branches: [
              {
                kind: 'main',
                moves: '7i8h B*3c',
                notes: {
                  0: '▲同銀。角を取り返しました。８八の銀にも２四の飛車にも、守る駒がいません。',
                  1: '△３三角打。２四の飛車と８八の銀に同時に当たる両取りです。飛車が逃げるだけなら、銀を取れます。',
                },
                notesEn: {
                  0: '▲同銀 takes the bishop back. Now neither the silver on 8h nor the rook on 2d has a guard.',
                  1: '△3三角打 is a fork: it hits the rook on 2d and the silver on 8h together. If the rook only runs, the silver falls.',
                },
                asks: { 1: '先手陣に、守りのない駒が二つあります。手に入れたばかりの駒で、両方を一度に狙ってください。' },
                asksEn: { 1: 'Two of Sente’s pieces have no guard. Use what you have just gained to aim at both of them at once.' },
                branches: [
                  {
                    kind: 'main',
                    moves: '2d2h',
                    notes: { 0: '▲２八飛。逃げながら、横の利きで８八の銀も守りました。一手で両取りを受ける、いちばんよい応手です。' },
                    notesEn: { 0: '▲2八飛 runs and also protects the silver on 8h along the rank. One move answers both threats, and it is Sente’s best.' },
                    branches: [
                      {
                        kind: 'main',
                        moves: 'P*2f',
                        notes: { 0: '△２六歩打。飛車で取れば八段目を離れ、銀の守りが外れます。放っておけば、２七に歩を成る狙いです。' },
                        notesEn: {
                          0: '△2六歩打. If the rook takes it, it leaves the eighth rank and stops guarding the silver. If it is ignored, the pawn wants to promote on 2g.',
                        },
                        asks: { 0: '飛車は自分が逃げながら、横にいる銀も守っています。その忙しい駒に、もう一つ仕事を増やしてください。' },
                        asksEn: { 0: 'The rook saved itself and guards the silver beside it. Give that busy piece one more job.' },
                        branches: [
                          {
                            kind: 'main',
                            moves: '8i7g 5b2b',
                            notes: {
                              0: '▲７七桂。桂で角の斜めの道をふさぎ、銀への当たりを止めました。落ち着いた受けです。',
                              1: '△２二飛。飛車を２六の歩の後ろへ回します。歩を取られれば飛車で取り返せ、２七に歩を成る手も本物の狙いになります。',
                            },
                            notesEn: {
                              0: '▲7七桂 blocks the bishop’s diagonal with the knight, so the silver is safe. This is the calm defense.',
                              1: '△2二飛 brings the rook behind the pawn on 2f. If the pawn is taken, the rook takes back, and promoting on 2g is now a real threat.',
                            },
                            asks: { 1: '銀への当たりは止められました。次は、前へ打った歩を後ろから支えてください。' },
                            asksEn: { 1: 'The attack on the silver is blocked. Now support the pawn you dropped, from behind.' },
                            branches: [
                              {
                                kind: 'main',
                                moves: '3i3h 3a4b 5i6h 5a6b 6h7h 6b7b 9g9f 7b8b',
                                notes: {
                                  0: '▲３八銀。銀で２七を守りました。桂が角の道を止めているので、今は飛車の横の利きが切れても平気です。',
                                  1: '△４二銀。３三の角を後ろから支えます。角を交換しに来られても、しっかり取り返せます。',
                                  2: '▲６八玉。先手もここから玉を囲い始めます。',
                                  3: '△６二玉。中央の飛車が２筋へ移ったので、玉の通り道が空きました。戦いの２筋から遠ざかります。',
                                  5: '△７二玉。先手の飛車と銀は２七を守っていて動けません。その間に玉を進めます。',
                                  7: '△８二玉。美濃囲いの位置に入りました。次に７二へ銀を上げれば、玉の横もふさがります。',
                                },
                                notesEn: {
                                  0: '▲3八銀 guards 2g. With the knight blocking the diagonal, cutting the rook’s line along the rank no longer costs the silver.',
                                  1: '△4二銀 supports the bishop on 3c from behind, so any bishop trade can be recaptured safely.',
                                  2: '▲6八玉. Sente starts castling only now.',
                                  3: '△6二玉. The rook has left the center, so the king’s path is clear. It walks away from the second file, where the fight is.',
                                  5: '△7二玉. Sente’s rook and silver must stay to guard 2g, and Gote uses that time for the king.',
                                  7: '△8二玉 reaches its Mino castle square. A silver to 7b next will close the king’s side.',
                                },
                                asks: {
                                  3: '先手の飛車と銀は、あなたの歩に縛られています。この時間を、まだ中央にいる大事な駒のために使ってください。',
                                },
                                asksEn: {
                                  3: 'Your pawn ties down Sente’s rook and silver. Use this time for the important piece still standing in the center.',
                                },
                                comment:
                                  '２六の歩一枚が、先手の飛車と銀を２七の守りに縛りつけています。後手は飛車も角も働き、玉も安全な場所へ着きました。次は△７二銀と囲いを閉じ、２筋か中央から攻めます。',
                                commentEn:
                                  'One pawn on 2f keeps Sente’s rook and silver busy guarding 2g. Gote’s rook and bishop are both working, and the king is home. Next, close the castle with △7二銀, then attack on the second file or in the center.',
                              },
                              {
                                kind: 'alt',
                                slip: [0, 2],
                                moves: '5i6h 2f2g+ 2h2g 2b2g+',
                                notes: {
                                  0: '▲６八玉。先手は玉を先に動かし、２七の守りを忘れました。',
                                  1: '△２七歩成。歩が成って「と金」になり、飛車に当たります。後ろに飛車がいるので、取られても取り返せます。',
                                  2: '▲同飛。と金を取りましたが、後手の飛車の正面に出てしまいました。',
                                  3: '△同飛成。飛車を取りながら龍（成った飛車）になりました。',
                                },
                                notesEn: {
                                  0: '▲6八玉 moves the king first and forgets to guard 2g.',
                                  1: '△2七歩成 promotes to a tokin (a promoted pawn that moves like a gold) and attacks the rook. Gote’s rook behind it can recapture.',
                                  2: '▲同飛 takes the tokin but steps right in front of Gote’s rook.',
                                  3: '△同飛成 takes the rook and becomes a dragon, a promoted rook.',
                                },
                                asks: {
                                  1: '先手は玉を動かし、飛車の前を守りませんでした。準備しておいた狙いを実行してください。',
                                  3: '先手の飛車が、あなたの飛車の正面に出てきました。遠慮はいりません。',
                                },
                                asksEn: {
                                  1: 'Sente moved the king and left the square in front of the rook unguarded. Carry out the threat you prepared.',
                                  3: 'Sente’s rook has stepped right in front of yours. Do not hold back.',
                                },
                                comment:
                                  '歩一枚で飛車を取り、龍も作りました。先手が取らずに飛車を逃がしても、２七のと金が残ります。次は手に入れた飛車を敵陣へ打ち、龍と二枚で攻めます。',
                                commentEn:
                                  'Gote won a rook for a pawn and made a dragon. Even if the rook had run instead, the tokin on 2g would remain. Next, drop the captured rook in Sente’s camp and attack with both.',
                              },
                            ],
                          },
                          {
                            kind: 'alt',
                            slip: true,
                            moves: '3i3h 3c8h+ 2h1h 5b2b 4i4h 2f2g+ 3h4i 2g1h 1i1h 8h9i',
                            notes: {
                              0: '▲３八銀。２七を守ったつもりですが、銀が飛車の横の利きを切り、８八の銀が守りを失いました。',
                              1: '△８八角成。守りのない銀をただで取り、馬（成った角）もできました。',
                              2: '▲１八飛。２七で歩が成る前に、飛車を逃がしました。',
                              3: '△２二飛。歩がひとりで２七に成っても、銀に取られます。飛車を後ろに置いて、取り返せるようにします。',
                              4: '▲４八金。守りを足しましたが、２七には届きません。',
                              5: '△２七歩成。１八の飛車と３八の銀の両方に当たりました。銀で取られても、飛車で取り返せます。',
                              6: '▲４九銀。銀は逃げましたが、飛車は当たりのままです。',
                              7: '△１八と。飛車を取ります。と金は取り返されても、先手に渡るのは歩一枚です。',
                              8: '▲同香。先手はと金を取り返しました。',
                              9: '△９九馬。端の香も取ります。先手陣の左側には、この馬を追い払う駒がいません。',
                            },
                            notesEn: {
                              0: '▲3八銀 means to guard 2g, but the silver cuts the rook’s line along the rank, and the silver on 8h loses its guard.',
                              1: '△8八角成 takes the unguarded silver for free and becomes a horse, a promoted bishop.',
                              2: '▲1八飛 moves the rook before the pawn can promote on 2g.',
                              3: '△2二飛. A pawn promoting alone on 2g would be taken by the silver. With the rook behind it, Gote can recapture.',
                              4: '▲4八金 adds a defender, but it does not reach 2g.',
                              5: '△2七歩成 hits the rook on 1h and the silver on 3h together. If the silver takes, the rook recaptures.',
                              6: '▲4九銀 saves the silver, but the rook is still under attack.',
                              7: '△1八と takes the rook. When the tokin is recaptured, Sente gets back only a pawn.',
                              8: '▲同香 takes the tokin.',
                              9: '△9九馬 takes the lance in the corner too. Nothing on that side of Sente’s camp can chase the horse away.',
                            },
                            asks: {
                              1: '上がった銀が、先手の飛車の横の利きを切りました。守りを失った駒を見つけてください。',
                              3: '２六の歩を成りたいのですが、ひとりでは銀に取られます。中央で休んでいる駒に手伝ってもらいます。',
                              5: '支えが整いました。先手の飛車と銀に、同時に迫ってください。',
                              7: '銀は逃げましたが、もっと大きな駒が当たりのまま残っています。',
                            },
                            asksEn: {
                              1: 'The silver that moved up cut Sente’s own rook’s line along the rank. Find the piece that lost its guard.',
                              3: 'You want to promote the pawn on 2f, but alone it would be taken by the silver. Get help from a piece resting in the center.',
                              5: 'The support is ready. Attack Sente’s rook and silver at the same time.',
                              7: 'The silver escaped, but a bigger piece is still under attack.',
                            },
                            comment:
                              '銀、飛車、香を取り、渡したのは歩だけです。守る手が、ほかの駒の守りを切っていないかを見ると、こういう機会が見つかります。次は手に入れた飛車を先手陣へ打って攻めます。',
                            commentEn:
                              'Gote won a silver, a rook and a lance for a single pawn. Such chances appear when a defending move cuts off another defender. Next, drop the captured rook in Sente’s camp and attack.',
                          },
                          {
                            kind: 'alt',
                            slip: true,
                            moves: '2h2f 3c8h+ 2f2a+ 5a6b B*6f 8h8i 6f1a+',
                            notes: {
                              0: '▲２六飛。目の前の歩を取りましたが、飛車が八段目を離れ、８八の銀の守りが外れました。',
                              1: '△８八角成。歩一枚の代わりに銀を取り、馬（成った角）も作りました。',
                              2: '▲２一飛成。先手も桂を取り、龍（成った飛車）を作って反撃します。',
                              3: '△６二玉。龍が一段目に入ったので、玉を一つ離します。金が横に残り、すぐには王手が続きません。',
                              4: '▲６六角打。後手の馬に当てながら、１一の香も狙います。',
                              5: '△８九馬。馬の当たりを外しながら桂を取ります。逃げる手で得をしました。',
                              6: '▲１一角成。先手も香を取って馬を作りました。この馬は、９九まで続く長い斜めに利いています。',
                            },
                            notesEn: {
                              0: '▲2六飛 takes the pawn in front of it, but the rook leaves the eighth rank and the silver on 8h loses its guard.',
                              1: '△8八角成 wins a silver for the pawn and makes a horse, a promoted bishop.',
                              2: '▲2一飛成 strikes back: Sente takes a knight and makes a dragon, a promoted rook.',
                              3: '△6二玉. With a dragon on the first rank, the king steps away. The golds stay beside it, so checks do not follow at once.',
                              4: '▲6六角打 attacks Gote’s horse and also looks at the lance on 1a.',
                              5: '△8九馬 leaves the attack and takes a knight. The escape itself wins something.',
                              6: '▲1一角成 takes the lance and makes a horse of its own. It controls the long diagonal all the way to 9i.',
                            },
                            asks: {
                              1: '飛車が歩を取って前に出ました。どの駒の守りから離れたかを見つけて、そこを攻めてください。',
                              3: '先手の龍が一段目に入ってきました。攻める前に、自分の玉がどこにいるかを確かめてください。',
                              5: '敵陣に入った強い駒が狙われています。ただ逃げるのではなく、得をしながら動ける場所を探してください。',
                            },
                            asksEn: {
                              1: 'The rook stepped forward to take the pawn. Find which piece it stopped guarding, and punish it.',
                              3: 'A dragon has entered your first rank. Before attacking, check where your own king stands.',
                              5: 'The strong piece you sent forward is under attack. Do not just run; look for a square where moving also wins something.',
                            },
                            branches: [
                              {
                                kind: 'main',
                                moves: 'N*5e 5i4h 8i9i',
                                notes: {
                                  0: '△５五桂打。１一の馬の長い道を、真ん中で止めます。同時に、次は４七と６七への跳び込みも見せています。',
                                  1: '▲４八玉。桂の跳び込みを避けて、玉が動きました。',
                                  2: '△９九馬。間に桂がいるので、もう１一の馬に取られません。安心して香を取れます。',
                                },
                                notesEn: {
                                  0: '△5五桂打 blocks the long road of the horse on 1a. It also threatens to jump to 4g or 6g.',
                                  1: '▲4八玉 moves the king because of the knight’s threats.',
                                  2: '△9九馬. With the knight in between, the horse on 1a cannot reach 9i, so the lance is safe to take.',
                                },
                                asks: {
                                  0: '香を取りたいところですが、１一の馬の道をたどってください。先に、その道を止めながら攻められます。',
                                  2: '長い斜めの道は閉じました。さっきは危なかった得を、今なら取れます。',
                                },
                                asksEn: {
                                  0: 'You would like the lance, but trace the road of the horse on 1a first. You can block it and attack at the same time.',
                                  2: 'The long diagonal is closed. The gain that was dangerous before is safe now.',
                                },
                                comment:
                                  '桂と香は取り合いましたが、後手は銀を一枚多く持っています。次の狙いは△４七桂成の王手です。桂がどいて長い斜めの道が開くので、玉が応じたあと、９九の馬で１一の馬を取れます。',
                                commentEn:
                                  'Both sides took a knight and a lance, but Gote is a silver ahead. The next threat is △4七桂成 with check. The knight steps off the long diagonal, and once the king has answered, Gote’s horse can take the one on 1a.',
                              },
                              {
                                kind: 'deviation',
                                moves: '8i9i 1a9i',
                                punishNote: '△９九馬とすぐ香を取ると、１一の馬と同じ長い斜めに並びます。間に駒がないので、▲同馬と馬をただで取られます。',
                                punishNoteEn:
                                  'Taking the lance at once puts Gote’s horse on the same long diagonal as the horse on 1a. Nothing stands between them, so ▲同馬 takes it for free.',
                                notes: { 1: '▲同馬。隅から隅まで、一手で届きました。' },
                                notesEn: { 1: '▲同馬 reaches from corner to corner in one move.' },
                                comment: '香一枚を急いで、馬を失いました。先に間へ駒を打って道を止めれば、同じ香を安全に取れます。',
                                commentEn: 'Hurrying for a lance cost the horse. Drop a piece in between first, and the same lance can be taken safely.',
                              },
                            ],
                          },
                          {
                            kind: 'alt',
                            moves: 'B*7g',
                            notes: { 0: '▲７七角打。先手も角を打ち、角どうしをぶつけて銀を守りました。' },
                            notesEn: { 0: '▲7七角打. Sente drops a bishop too, blocking the diagonal and facing Gote’s bishop.' },
                            branches: [
                              {
                                kind: 'main',
                                slip: [3],
                                moves: '5b2b 7g3c+ 2a3c 2h2f 2b2f',
                                notes: {
                                  0: '△２二飛。角の交換は急がず、２六の歩を飛車で支えます。交換するかどうかは先手に決めさせます。',
                                  1: '▲３三角成。先手から角を交換してきました。',
                                  2: '△同桂。桂で角を取り返します。２二の飛車は、前の歩を支えたままです。',
                                  3: '▲２六飛。歩をただで取ったつもりですが、同じ筋の奥に後手の飛車がいます。',
                                  4: '△同飛。飛車を取りました。歩は、この飛車を誘うえさになりました。',
                                },
                                notesEn: {
                                  0: '△2二飛. Do not hurry the trade; support the pawn on 2f with the rook and let Sente decide about the bishops.',
                                  1: '▲3三角成. Sente trades bishops.',
                                  2: '△同桂 takes the bishop back with the knight. The rook on 2b keeps supporting the pawn in front of it.',
                                  3: '▲2六飛 seems to win a pawn for free, but Gote’s rook stands at the other end of the same file.',
                                  4: '△同飛 takes the rook. The pawn turned out to be bait.',
                                },
                                asks: {
                                  0: '角どうしが向かい合いましたが、急いで取る必要はありません。前へ打った歩を守ってください。',
                                  4: '先手の飛車が歩を取りました。その筋の反対側に誰がいるかを見てください。',
                                },
                                asksEn: {
                                  0: 'The bishops face each other, but there is no need to hurry. Protect the pawn you dropped.',
                                  4: 'Sente’s rook took the pawn. See who stands at the other end of that file.',
                                },
                                comment:
                                  '歩一枚で飛車を得しました。先手陣の２筋には守りがなく、後手の飛車はそのまま攻め込めます。次は２筋へ飛車を成り込み、手に入れた飛車も打って攻めます。',
                                commentEn:
                                  'Gote won a rook for one pawn. Sente’s second file is empty, so Gote’s rook can keep going. Next, promote the rook there and drop the captured one as well.',
                              },
                              {
                                kind: 'deviation',
                                moves: '3c7g+ 8h7g 5b2b B*1e 5a5b 1e2f',
                                punishNote:
                                  '△７七角成と自分から交換すると、守りのなかった８八の銀がよい場所へ出ます。そのあと▲１五角打が王手と２六の歩取りを兼ね、大事な歩を失います。',
                                punishNoteEn:
                                  'If Gote makes the trade first, it helps Sente: the loose silver on 8h moves up to a good square. Then ▲1五角打 gives check and attacks the pawn on 2f at the same time, and that key pawn is lost.',
                                notes: {
                                  1: '▲同銀。狙われていた銀が、角を取り返しながら前へ出ました。',
                                  2: '△２二飛。歩を支えましたが、先に交換した分、先手の次の一手が間に合います。',
                                  3: '▲１五角打。５一の玉に王手をかけながら、反対側の斜めで２六の歩にも当てています。',
                                  4: '△５二玉。王手を防ぐのに一手かかるので、歩を守る時間がありません。',
                                  5: '▲２六角。歩を取られ、先手の飛車は自由になりました。',
                                },
                                notesEn: {
                                  1: '▲同銀. The silver that was a target recaptures and steps forward.',
                                  2: '△2二飛 supports the pawn, but after the early trade Sente’s next move comes in time.',
                                  3: '▲1五角打 checks the king on 5a and attacks the pawn on 2f with its other diagonal.',
                                  4: '△5二玉. The check has to be answered, so there is no time to save the pawn.',
                                  5: '▲2六角 takes the pawn, and Sente’s rook is free again.',
                                },
                                comment: '大事な２六の歩がなくなりました。交換は、取り返す相手の駒がどこへ動くかを見てから決めます。',
                                commentEn: 'The key pawn on 2f is gone. Before trading, look at where the piece that recaptures will end up.',
                              },
                            ],
                          },
                        ],
                      },
                      {
                        kind: 'deviation',
                        moves: '3c8h+ 2h8h',
                        punishNote:
                          '△８八角成とすぐ銀を取ると、▲同飛で角を取り返されます。２八の飛車が横に利いて銀を守っているので、銀と角の交換で損をします。',
                        punishNoteEn:
                          'Taking the silver at once loses the bishop to ▲同飛. The rook on 2h guards the silver along the rank, so Gote gives a bishop for a silver.',
                        notes: { 1: '▲同飛。横にまっすぐ動いて、角を取りました。' },
                        notesEn: { 1: '▲同飛 slides along the rank and takes the bishop.' },
                        comment: '両取りをかけたあとも、相手が逃げたマスから何を守っているかを確かめます。先に飛車の前へ歩を打てば、この守りを外しにいけます。',
                        commentEn:
                          'Even after a fork, check what the piece that ran away now protects. Dropping a pawn in front of the rook first is how Gote tries to break that protection.',
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    slip: true,
                    moves: '2d3d 3c8h+ B*7g 8h7g 8i7g B*8h 6i7h 8h9i+',
                    notes: {
                      0: '▲３四飛。飛車は角の当たりから逃げながら、もう一枚歩を取りました。でも銀は置き去りです。',
                      1: '△８八角成。守りのない銀をただで取り、馬（成った角）になります。',
                      2: '▲７七角打。先手は馬に角をぶつけて、追い払おうとします。',
                      3: '△同馬。銀を得しているので、交換して駒を減らすのは歓迎です。角も手に入ります。',
                      5: '△８八角打。先手陣の左側には、もう銀がいません。７七の桂と９九の香に同時に当たります。',
                      6: '▲７八金。金で桂を守りながら角に当てましたが、香までは守れません。',
                      7: '△９九角成。当たりから逃げながら香を取り、また馬を作りました。',
                    },
                    notesEn: {
                      0: '▲3四飛 escapes the bishop and grabs another pawn, but it leaves the silver behind.',
                      1: '△8八角成 takes the unguarded silver for free and becomes a horse, a promoted bishop.',
                      2: '▲7七角打 confronts the horse with a bishop to get rid of it.',
                      3: '△同馬. Being a silver ahead, Gote is happy to trade, and gets a bishop in hand.',
                      5: '△8八角打. The silver that guarded this side is gone. The drop hits the knight on 7g and the lance on 9i at once.',
                      6: '▲7八金 guards the knight and attacks the bishop, but it cannot save the lance too.',
                      7: '△9九角成 escapes, takes the lance and makes a new horse.',
                    },
                    asks: {
                      1: '飛車は逃げて歩も取りました。あなたが狙っていたもう一つの駒は、どうなっていますか。',
                      5: '先手陣の左側から、守りの銀が消えました。持ち駒で、残った駒を二つ同時に狙ってください。',
                    },
                    asksEn: {
                      1: 'The rook escaped and took a pawn. What about the other piece you were aiming at?',
                      5: 'The silver that guarded Sente’s left side is gone. Use a piece in hand to aim at two of the pieces left there.',
                    },
                    comment:
                      '差し引き歩一枚で、銀と香を取りました。▲２一飛成と桂を取って攻めてきた場合も、答えは同じ△８八角成です。次は△２二飛と回り、飛車も攻めに使います。',
                    commentEn:
                      'Gote won a silver and a lance for a single pawn. If Sente had attacked with ▲2一飛成 instead, taking the silver would still be the answer. Next, swing the rook to 2b so that it joins the attack.',
                  },
                ],
              },
              {
                kind: 'alt',
                slip: true,
                moves: '2d2a+ 8h9i 2a1a 9i1a',
                notes: {
                  0: '▲２一飛成。角を取り返さずに桂を取り、龍（成った飛車）を作りました。',
                  1: '△９九馬。成った角（馬）を取られないように動かしながら、香も取ります。馬は隅から隅へ続く斜めに立っています。',
                  2: '▲１一龍。先手も同じように、隅の香を取りました。',
                  3: '△同馬。９九から１一まで、間に駒が一枚もありません。龍をただで取りました。',
                },
                notesEn: {
                  0: '▲2一飛成 takes a knight and makes a dragon (a promoted rook) instead of taking the bishop back.',
                  1: '△9九馬 moves the horse (the promoted bishop) out of danger and takes a lance. It now stands on the corner-to-corner diagonal.',
                  2: '▲1一龍. Sente does the same and takes the lance in the other corner.',
                  3: '△同馬. Not one piece stands between 9i and 1a, so the horse takes the dragon for free.',
                },
                asks: {
                  1: '先手は角を取り返しませんでした。狙われている駒を安全にしながら、もう一つ得をしてください。',
                  3: '龍が隅の駒を取りました。あなたの強い駒が立っている斜めの道を、端までたどってください。',
                },
                asksEn: {
                  1: 'Sente did not recapture. Make your attacked piece safe and win something more on the way.',
                  3: 'The dragon took the piece in the corner. Follow the diagonal your strong piece stands on, all the way to the end.',
                },
                comment:
                  '角に続いて飛車も取りました。香は取り合いで、渡したのは桂一枚だけです。先手が龍を逃がしても、後手は角を丸ごと得しています。次は玉を△６二玉と動かし、手に入れた大駒を先手陣へ打つ場所を探します。',
                commentEn:
                  'First the bishop, now the rook. The lances were traded, so all Gote gave up is one knight. Even if the dragon had run, Gote would still be a whole bishop ahead. Next, step the king to 6b and look for places to drop the big pieces in Sente’s camp.',
              },
            ],
          },
          {
            kind: 'deviation',
            moves: 'P*2c 2d2c+ 2b8h+ 7i8h',
            punishNote: '△２三歩打と受けても、２三の歩を守る駒がいません。▲同飛成と取られ、龍を作られます。歩を打つ前に、その歩を誰が支えるかを見ます。',
            punishNoteEn:
              'The pawn dropped on 2c has no support, so ▲同飛成 takes it and makes a dragon. Before dropping a pawn to defend, check who protects it.',
            notes: {
              1: '▲同飛成。歩を取りながら敵陣で龍（成った飛車）になり、２二の角にも迫ります。',
              2: '△８八角成。当たりになった角を交換して、角だけは助けました。',
              3: '▲同銀。角は交換できましたが、２三の龍はそのまま残りました。',
            },
            notesEn: {
              1: '▲同飛成 takes the pawn, becomes a dragon (a promoted rook) and presses the bishop on 2b.',
              2: '△8八角成 trades the attacked bishop so that at least it is not lost.',
              3: '▲同銀. The bishops are traded, but the dragon on 2c stays where it is.',
            },
            comment: '角交換を先にするか後にするかで、結果が大きく変わります。飛車が２四にいるうちに角を交換すれば、△３三角打の両取りがありました。',
            commentEn: 'The order makes a big difference. Trading bishops while the rook was still on 2d would have allowed the fork with △3三角打.',
          },
        ],
      },
      {
        kind: 'alt',
        slip: true,
        moves: '7i7h 2b8h+ 2e2d 2c2d 2h2d 3a2b',
        notes: {
          0: '▲７八銀と、銀を上げてきました。',
          1: '△８八角成と、角をただで取ります。銀が７八へ上がって、８八の角を守る駒がいなくなっていました。',
          2: '▲２四歩と、２筋を攻めてきました。',
          3: '△同歩と取ります。',
          4: '▲同飛と、飛車が前へ出てきました。',
          5: '△２二銀と、角がいた場所を埋めます。２三も守れるので、飛車は成れません。',
        },
        notesEn: {
          0: '▲7八銀 raises a silver.',
          1: '△8八角成 takes the bishop for free. When the silver went to 7h, nothing was left to guard the bishop on 8h.',
          2: '▲2四歩 attacks on the second file.',
          3: '△同歩 takes.',
          4: '▲同飛 brings the rook forward.',
          5: '△2二銀 fills the bishop’s old square. It guards 2c as well, so the rook cannot promote there.',
        },
        asks: {
          1: '取れる駒はありますか。',
          5: '角を得した直後です。飛車が成れるマスを守ってください。',
        },
        asksEn: {
          1: 'Is there a piece you can take?',
          5: 'You have just won a bishop. Now guard the square where the rook wants to promote.',
        },
        comment: '角をまるごと得して、馬もできました。次は馬で９九の香を取る手があります。',
        commentEn: 'Gote is a whole bishop ahead and has a horse. Next the horse can take the lance on 9i.',
      },
    ],
  },
]

export default {
  id: 'nakabisha-vs-ibisha--gokigen24',
  title: 'ゴキゲン中飛車：早い２四歩に角を打ち返す',
  titleEn: 'Gokigen Central Rook vs Early ▲2四歩: Answer with a Bishop Drop',
  myStrategy: 'nakabisha',
  opponentStrategy: 'ibisha',
  mySide: 'gote',
  userSide: 'gote',
  source:
    'ゴキゲン中飛車への早い２四歩に対する角交換・３三角打・２六歩打の標準的な構想から独立して構成。新ペタショック定跡（MIT）の候補手を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation:
    '後手は飛車を５二から２二へ回し、２六歩を後ろから支える。角は３三、銀は４二、玉は８二。先手の飛車２八と銀３八は、２七を守るためにその場を離れられない。',
  goalLabel: '２六の歩で飛車と銀を縛り、玉を囲い終える',
  ideas: [
    {
      ja: '玉を囲う前に飛車の前の歩をぶつけてきたら、相手はあなたの守りが間に合わないうちに飛車を出すつもりです。受けだけを考えず、急いだ相手の陣で守りのない駒を探します。',
      en: 'When they push the rook’s pawn before moving their king, they want the rook out before you can guard the file. Do not only defend: look for the unguarded pieces their hurry has left behind.',
    },
    {
      ja: '出てきた飛車に守りがなければ、角を交換して相手の銀を角のいたマスへ呼びます。そのあと、飛車と銀に同時に当たるマスへ角を打てば、飛車が逃げるだけでは銀を助けられません。',
      en: 'If the rook that came out is unguarded, trade bishops and pull their silver onto the bishop’s old square. A bishop drop that hits rook and silver together cannot be answered just by running with the rook.',
    },
    {
      ja: '飛車が横の利きで味方を守っていたら、その飛車のすぐ前へ歩を打ちます。飛車が歩を取れば段を離れ、横に駒を上げて受ければ利きが切れます。二つの仕事を持つ駒には、もう一つ仕事を与えます。',
      en: 'When a rook protects a piece sideways, drop a pawn right in front of it. Taking the pawn leaves the rank, and a defender placed beside the rook cuts the line. Give a busy piece one more job and something falls.',
    },
    {
      ja: '馬や角があるときは、隅から隅までの長い斜めを毎回たどります。その道の先に相手の大駒がいれば取れます。自分の馬が相手の馬と同じ道に並んだら、先に間へ駒を打ちます。',
      en: 'With a bishop or horse on the board, trace the long corner-to-corner diagonal every move. A big piece at the far end can be taken. If your horse shares that road with theirs, put a piece in between first.',
    },
  ],
  goalSfen: 'lnsg1g1nl/1k3s1r1/pppp1pb1p/4p1p2/9/P1P4p1/1PNPPPP1P/1SK3SR1/L2G1G1NL b BP 1',
  rootComment:
    '角の道を開けたまま飛車を中央へ振る、後手の作戦です。先手が玉を囲う前に▲２四歩と攻めてきた場合を学びます。飛車が中央へ行ったので２筋は手薄に見えますが、角を使った反撃があります。先手の飛車が出てきたマスと、８八へ動いた銀に、守りがついているかを見てください。',
  rootCommentEn:
    'Gote swings the rook to the center while keeping the bishop’s diagonal open. Here Sente attacks at once with ▲2四歩, before castling. The second file looks thin with Gote’s rook in the center, but the bishop gives Gote a counterattack. Watch whether anything protects Sente’s rook when it comes out, and the silver when it moves to 8h.',
  line: {
    moves: '',
    branches: [
      {
        kind: 'main',
        moves: '2g2f 3c3d 7g7f',
        notes: {
          1: '△３四歩。角の道を開けます。この作戦では道を閉じず、反撃の手段として残します。',
        },
        notesEn: {
          1: '△3四歩 opens the bishop’s diagonal. This strategy never closes it, so the bishop can hit back later.',
        },
        branches: openDiagonal,
      },
      {
        kind: 'alt',
        moves: '7g7f 3c3d 2g2f',
        notes: {
          0: '▲７六歩と、角の道から開けてきました。',
          1: '△３四歩と、こちらも角の道を開けます。歩を突く順番が違うだけです。次に中央の歩を突けば、ゴキゲン中飛車に進めます。',
          2: '▲２六歩と、飛車の前の歩も突いてきました。',
        },
        notesEn: {
          0: '▲7六歩 opens the bishop’s line first.',
          1: '△3四歩 opens Gote’s bishop too. Only the order of the pawns is different. Next the center pawn leads to Gokigen Central Rook.',
          2: '▲2六歩 adds the pawn in front of the rook.',
        },
        asks: {
          1: '相手は角の道から始めました。あなたの角も、遠くまで動けるようにしてください。',
        },
        asksEn: {
          1: 'They started with the bishop’s line. Give your bishop a long road too.',
        },
        branches: openDiagonal,
      },
    ],
  },
}
