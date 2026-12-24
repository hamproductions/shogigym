export default {
  id: 'kakugawari--hayakurigin',
  title: '角換わり早繰り銀：守りの銀を消して龍を作る',
  titleEn: 'Bishop Exchange Rapid Silver: Trade Off the Defending Silver, Make a Dragon',
  myStrategy: 'kakugawari',
  opponentStrategy: 'kakugawari',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '通常の角換わり早繰り銀の銀３七・４六と、３筋・２筋の連続した歩交換の標準的な構想から独立して構成。新ペタショック定跡（MIT）の候補手を照合し、後手の別の応手と失敗例はエンジンで検証。説明はこのアプリ用に新しく執筆。',
  goalFormation:
    '攻めの銀を３三の守りの銀と交換し、飛車を３四へ回した。角で王手をかけて後手玉を金から離し、３三の一点を攻めて金と桂を取る。最後は龍が後手玉のすぐそばに立つ。',
  goalLabel: '守りの銀を消し、金をはがして龍を作る',
  ideas: [
    {
      ja: '前へ出た銀は、頭に歩を打たれて追われます。引く前に、守りの銀とぶつけて交換できないか探します。相手の守りが一枚消え、攻めが止まりません。',
      en: 'A silver that has gone forward gets chased by a pawn dropped in front of it. Before you retreat, look for a way to trade it for a defending silver: a guard disappears and your attack does not stop.',
    },
    {
      ja: '銀を取られても、自分の歩が成れるなら損とは限りません。成った歩が金や銀に当たり、その後ろに飛車がいれば、取られた分より多く取り返せます。',
      en: 'Losing a silver is not always a loss if your pawn promotes in return. When the new tokin hits a gold or silver and your rook stands behind it, you win back more than you gave.',
    },
    {
      ja: '歩で飛車を追われたら、後ろより先に横を見ます。横へ動いた先で金や銀に当たれば、相手は受けに一手使い、攻めが続きます。',
      en: 'When a pawn chases your rook, look sideways before you look back. If the new square attacks a gold or silver, the opponent must spend a move on it and your attack goes on.',
    },
    {
      ja: '玉のとなりの金は、玉が守っています。飛車で取りに行く前に、王手で玉を動かせないかを考えます。玉が離れれば、同じ金がただになります。',
      en: 'A gold next to the king is protected by the king. Before you take it with your rook, see whether a check can move the king away. Once the king has left, the same gold is free.',
    },
  ],
  goalSfen: 'ln1g4l/4k4/p1p1pp+Rpp/1r1ps4/1p7/2P6/PPSPPP2P/2GK5/LN3G1NL w GN3P2b2s 1',
  rootComment:
    '角を取り合ったあと、右の銀を３七から４六へ急いで出し、３筋の歩をぶつけて攻めます。この攻めを早繰り銀と呼びます。前へ出た銀は、すぐ歩に追われます。そこで引かずに、守りの銀と交換できるかが勝負どころです。',
  rootCommentEn:
    'After the bishops are traded, rush the right silver through 3g to 4f and push a pawn on the third file. This attack is called Rapid Silver. A silver that goes forward is soon chased by a pawn. The key question is whether you can trade it for the silver that defends, instead of retreating.',
  line: {
    moves: '2g2f 8c8d 7g7f 4a3b 2f2e 8d8e 8h7g 3c3d 7i8h 2b7g+ 8h7g 3a2b 6i7h 2b3c 3i3h 7a6b 3g3f 6c6d 3h3g 6b6c 3g4f 6c5d 5i6h 5a4b 3f3e',
    notes: {
      0: '▲２六歩は、飛車の前の歩を進める手です。あとで右の銀も加わり、この筋が攻めの中心になります。',
      1: '△８四歩で後手も同じことをします。次は８五へ進み、飛車で攻めるつもりです。',
      2: '▲７六歩で角の道を開けます。角はこのあと、８筋の守りと角の交換で働きます。',
      3: '△３二金は、先手の飛車が入ってきそうな２三を先に守る手です。',
      4: '▲２五歩と伸ばします。次に２四で歩をぶつける形を見せ、後手に守りの銀を使わせます。',
      5: '△８五歩。次に△８六歩とぶつけて、飛車を前へ出す狙いです。',
      6: '▲７七角で８六に利かせます。△８六歩と突かれても取り返せるので、後手の飛車は前へ出てこられません。',
      7: '△３四歩で後手の角の道も開き、角どうしが向かい合いました。',
      8: '▲８八銀は、７七で角を取られたときに銀で取り返す準備です。',
      9: '△７七角成。後手から角を取り、王手をかけてきました。すぐ取り返します。',
      10: '▲同銀で、おたがいに角を一枚ずつ手に持ちました。銀は８六の守りも引き受けます。',
      11: '△２二銀。角がいなくなった穴を、銀で埋めました。',
      12: '▲７八金で左側を固めます。右の銀を攻めに出しても、残った金と銀だけで守れる形にします。',
      13: '△３三銀で２四が守られました。飛車と歩だけでは、もう２筋を破れません。',
      14: '▲３八銀で、右の銀を攻めに加えます。飛車だけで足りないなら、もう一枚足します。',
      16: '▲３六歩で、銀が通る３七を空けます。この歩は、あとで３五の戦いにも使います。',
      18: '▲３七銀。飛車の前へ出るより、中央にも３筋にも行きやすい道です。',
      20: '▲４六銀で３五に利かせます。３筋で歩を交換すれば、銀がそのまま前線へ出られます。',
      21: '△５四銀は、先手の銀に中央で向かい合う手です。４五や６五へ出る反撃も見ています。',
      22: '▲６八玉。戦いが始まる右側から、玉を離します。７八の金がすぐ横で守ってくれます。',
      23: '△４二玉。後手の玉は３二の金に近づきました。今、この金を守っているのは玉です。',
      24: '▲３五歩とぶつけます。△同歩なら▲同銀と、歩を手に入れながら銀が前へ出ます。',
    },
    notesEn: {
      0: '▲2六歩 pushes the pawn in front of the rook. The right silver will join later, and this file becomes the center of the attack.',
      1: '△8四歩 does the same for Gote. The pawn goes on to 8e and the rook wants to attack behind it.',
      2: '▲7六歩 opens the bishop’s diagonal. The bishop will guard the eighth file first and be traded later.',
      3: '△3二金 guards 2c in advance, the square where Sente’s rook would like to enter.',
      4: '▲2五歩 goes one step further. The threat of trading pawns on 2d makes Gote use a silver for defense.',
      5: '△8五歩. Next Gote wants to push △8六歩 and bring the rook forward.',
      6: '▲7七角 covers 8f. If △8六歩 comes, Sente can take back, so Gote’s rook cannot come forward.',
      7: '△3四歩 opens Gote’s diagonal too, and the bishops now face each other.',
      8: '▲8八銀 gets ready to take back with the silver when the bishops are traded on 7g.',
      9: '△7七角成 takes the bishop and gives check. Sente has to recapture at once.',
      10: '▲同銀 leaves each side with a bishop in hand. The silver also takes over the guard of 8f.',
      11: '△2二銀 fills the hole the bishop left.',
      12: '▲7八金 firms up the left side, so that one gold and one silver can hold it while the right silver goes to attack.',
      13: '△3三銀 guards 2d. A rook and a pawn can no longer break the second file by themselves.',
      14: '▲3八銀 brings the right silver into the attack. When the rook is not enough, add another piece.',
      16: '▲3六歩 clears 3g for the silver. The same pawn will be used later in the fight on 3e.',
      18: '▲3七銀. From here the silver reaches the center and the third file more easily than from in front of the rook.',
      20: '▲4六銀 covers 3e. Once pawns are traded there, the silver goes straight to the front.',
      21: '△5四銀 faces Sente’s silver in the center. It also looks at a counterattack through 4e or 6e.',
      22: '▲6八玉 leaves the right side, where the fight will start. The gold on 7h stands right beside the king.',
      23: '△4二玉 comes closer to the gold on 3b. For now it is the king that protects this gold.',
      24: '▲3五歩 makes contact. After △同歩 ▲同銀, Sente gains a pawn in hand and the silver moves forward.',
    },
    asks: {
      10: '角を取られ、王手もかかっています。取り返しながら、８筋の守りも残せる駒を選んでください。',
      12: 'おたがいに角を持ちました。右側で攻める前に、打ち込まれやすい左側を固めてください。',
      16: '右の銀を、飛車の前ではなく中央寄りの道から出したいところです。まず、その通り道を開けてください。',
      20: '次は３筋で歩をぶつけます。その前に、取り返す役の駒を届く場所まで進めてください。',
      22: 'もうすぐ右側で戦いが始まります。その前に、いちばん大事な駒を戦いの場所から離してください。',
      24: '攻めの銀も玉も準備ができました。後手の形が整う前に、銀が前へ出られる場所で戦いを始めてください。',
    },
    asksEn: {
      10: 'Your bishop was taken with check. Take back with the piece that keeps the eighth file guarded.',
      12: 'Both sides now hold a bishop. Before you attack on the right, firm up the left side, where a drop would hurt.',
      16: 'You want your right silver to go out through the middle, not in front of the rook. First open its road.',
      20: 'You will push a pawn on the third file next. First advance the piece that is going to recapture there.',
      22: 'A fight is about to start on the right. Before that, move your most important piece away from it.',
      24: 'Your attacking silver and your king are ready. Start the fight where the silver can go forward, before Gote settles.',
    },
    branches: [
      {
        kind: 'main',
        moves: '3d3e 4f3e',
        notes: {
          0: '△同歩と取りました。３四にいた歩が前へ出て、銀の前が空きました。',
          1: '▲同銀で歩を手に入れ、銀が前線に出ました。次は２四を、銀と飛車で一緒に攻められます。',
        },
        notesEn: {
          0: '△同歩 takes. The pawn that stood on 3d has moved up, so the square in front of Gote’s silver is empty.',
          1: '▲同銀 wins a pawn for the hand and brings the silver to the front. Next, silver and rook can attack 2d together.',
        },
        asks: { 1: 'ぶつけた歩が取られました。取り返しながら、攻めの主役を前へ進めてください。' },
        asksEn: { 1: 'Your pawn was taken. Take back with the move that brings the star of your attack forward.' },
        comment: '攻めの銀が３五まで来ました。２筋を守っているのは３三の銀です。この銀と交換できれば、飛車が中へ入れます。',
        commentEn: 'Sente’s silver has reached 3e. The silver on 3c is the piece that holds the second file. If Sente can trade for it, the rook gets in.',
        branches: [
          {
            kind: 'main',
            moves: 'P*3d',
            notes: { 0: '△３四歩。銀のすぐ前に歩を打ち、追い返そうとしてきました。' },
            notesEn: { 0: '△3四歩 drops a pawn right in front of the silver to chase it back.' },
            branches: [
              {
                kind: 'main',
                moves: '2e2d',
                notes: { 0: '▲２四歩。銀を引かずに、２筋で戦いを起こします。銀を取られても、この歩が次に成れます。' },
                notesEn: { 0: '▲2四歩 does not retreat. It opens a second front instead: even if the silver is taken, this pawn can promote next.' },
                asks: { 0: '銀が歩に狙われました。後ろへ引かず、飛車の力も借りて攻めを続けてください。' },
                asksEn: { 0: 'A pawn attacks your silver. Do not go back: keep the attack going with the help of your rook.' },
                branches: [
                  {
                    kind: 'main',
                    moves: '2c2d 3e2d',
                    notes: {
                      0: '△同歩。これで、銀が２四へ出る道ができました。',
                      1: '▲同銀で、３三の銀に交換を迫ります。歩に狙われていた銀が、守りの銀の交換相手になりました。',
                    },
                    notesEn: {
                      0: '△同歩 takes, and now the silver has a road to 2d.',
                      1: '▲同銀 offers a trade with the silver on 3c. The silver that was under attack has found a defender to swap with.',
                    },
                    asks: { 1: '追われていた銀に、行き先ができました。守りの銀にぶつけて、交換を迫ってください。' },
                    asksEn: { 1: 'Your chased silver now has somewhere to go. Put it next to the defending silver and offer a trade.' },
                    branches: [
                      {
                        kind: 'main',
                        moves: '3c2d 2h2d',
                        notes: {
                          0: '△同銀。２筋を守っていた銀が、３三からいなくなりました。',
                          1: '▲同飛で銀を取り返します。飛車が前線に出て、次は２三へ成り込む狙いです。',
                        },
                        notesEn: {
                          0: '△同銀 takes. The silver that held the second file has left 3c.',
                          1: '▲同飛 takes the silver back. The rook has come to the front and wants to promote on 2c next.',
                        },
                        asks: { 1: '銀を取られましたが、守りの銀も同じ場所へ出てきました。開いた筋を使って取り返してください。' },
                        asksEn: { 1: 'You lost a silver, but the defending silver has stepped onto the same square. Use the open file to take back.' },
                        comment: '攻めの銀と守りの銀が交換になりました。早繰り銀の狙いは、ここまでで成功です。あとは飛車を働かせ続けます。',
                        commentEn:
                          'The attacking silver was traded for the defending one. That is what Rapid Silver aims for. From here, keep the rook active.',
                        branches: [
                          {
                            kind: 'main',
                            moves: 'P*2c 2d3d',
                            notes: {
                              0: '△２三歩。飛車の入口をふさぎながら、飛車を追ってきました。',
                              1: '▲３四飛。歩を取りながら横へ逃げます。３二の金と５四の銀の両方に当たりました。',
                            },
                            notesEn: {
                              0: '△2三歩 shuts the rook out and attacks it at the same time.',
                              1: '▲3四飛 runs sideways and takes a pawn. Now it attacks both the gold on 3b and the silver on 5d.',
                            },
                            asks: { 1: '飛車が歩に追われました。下がるだけではなく、横へ動いて得をする場所を探してください。' },
                            asksEn: { 1: 'A pawn is chasing your rook. Look for a sideways move that gains something instead of a plain retreat.' },
                            branches: [
                              {
                                kind: 'main',
                                slip: true,
                                moves: '8b8d',
                                notes: { 0: '△８四飛。横から５四の銀を守るつもりですが、６四の自分の歩がじゃまで届いていません。' },
                                notesEn: { 0: '△8四飛 wants to protect the silver on 5d from the side, but Gote’s own pawn on 6d is in the way.' },
                                branches: [
                                  {
                                    kind: 'main',
                                    moves: 'B*1e',
                                    notes: { 0: '▲１五角で王手をかけます。２四に打つと２三の歩に取られるので、一つ離れた場所から打ちます。' },
                                    notesEn: { 0: '▲1五角 gives check. On 2d the pawn on 2c would take it, so it is dropped one square farther away.' },
                                    asks: { 0: '後手の玉へ、斜めの道が一本通っています。歩に取られない場所から、王手をかけてください。' },
                                    asksEn: { 0: 'A diagonal leads to Gote’s king. Give check from a square where no pawn can take you.' },
                                    branches: [
                                      {
                                        kind: 'main',
                                        slip: true,
                                        moves: '4b5b',
                                        notes: { 0: '△５二玉と逃げました。王手は外れましたが、玉が３二の金から離れました。' },
                                        notesEn: { 0: '△5二玉 escapes the check, but the king has moved away from the gold on 3b.' },
                                        branches: [
                                          {
                                            kind: 'main',
                                            moves: 'S*3c 3b3c 1e3c+ 2a3c 3d3c+',
                                            notes: {
                                              0: '▲３三銀。角と飛車が両方利いている場所へ打ち、金に当てます。▲３二飛成と金を取る手はもっと強く、どう受けられても詰みまで攻め切れます。別の変化で確かめられます。',
                                              1: '△同金。銀は取られましたが、守りの金が角と飛車の利きに入りました。',
                                              2: '▲同角成で金を取り、馬（成った角）を作ります。馬を取られても、３四の飛車で取り返せます。',
                                              3: '△同桂。後手は桂で馬を取りました。',
                                              4: '▲同飛成で桂を取り返します。龍（成った飛車）が、後手玉のすぐそばに来ました。',
                                            },
                                            notesEn: {
                                              0: '▲3三銀 lands where bishop and rook both reach, and attacks the gold. Taking the gold with ▲3二飛成 is stronger still: it forces mate against any defense. Another branch shows it.',
                                              1: '△同金 takes the silver, but now the defending gold stands where Sente’s bishop and rook both reach.',
                                              2: '▲同角成 takes the gold and makes a horse, a promoted bishop. If the horse is taken, the rook on 3d takes back.',
                                              3: '△同桂 takes the horse with the knight.',
                                              4: '▲同飛成 takes the knight back. The dragon, a promoted rook, now stands close to Gote’s king.',
                                            },
                                            asks: {
                                              0: '角と飛車の利きが、玉のそばの一点で重なっています。交換で得た駒をそこへ打ち込んでください。',
                                              2: '銀を取った駒は、二枚の攻め駒の利きに入りました。後ろの支えを残したまま、成りながら取り返してください。',
                                              4: '馬を取られました。後ろで支えていた駒の出番です。取り返しながら玉に近づいてください。',
                                            },
                                            asksEn: {
                                              0: 'Your bishop and rook both reach one square near the king. Drop the piece you won in the trade there.',
                                              2: 'The piece that took your silver faces two attackers. Take it with promotion and keep the other one behind as support.',
                                              4: 'Your horse was taken. Now the piece that stood behind it takes over: recapture and move closer to the king.',
                                            },
                                            comment:
                                              '守りの金と桂が消え、龍が後手玉のそばにいます。先手の玉は７八の金と７七の銀に守られたままです。次は▲３四歩と打って龍を支え、▲３三歩成と歩も攻めに加えます。',
                                            commentEn:
                                              'Gote’s gold and knight are gone, and Sente’s dragon stands near the king. Sente’s own king is still guarded by the gold on 7h and the silver on 7g. Next, drop a pawn on 3d to support the dragon, and bring that pawn into the attack with ▲3三歩成.',
                                          },
                                          {
                                            kind: 'alt',
                                            moves: '3d3b+ 5b6c',
                                            notes: {
                                              0: '▲３二飛成。玉が離れて守りのなくなった金を、そのまま取ります。ここからは、後手がどう受けても詰みがあります。',
                                              1: '△６三玉と、上へ逃げました。',
                                            },
                                            notesEn: {
                                              0: '▲3二飛成 takes the gold, which nothing protects now that the king has left. From here there is a forced mate, whatever Gote plays.',
                                              1: '△6三玉 runs upward.',
                                            },
                                            branches: [
                                              {
                                                kind: 'main',
                                                moves: '1e5a+',
                                                notes: {
                                                  0: '▲５一角成で馬も作ります。龍と馬の二枚が、後手玉を下から追い上げます。ただ、先に▲７二銀と打てば詰みます。',
                                                },
                                                notesEn: {
                                                  0: '▲5一角成 makes a horse as well. Dragon and horse together chase the king from below. Dropping a silver first with ▲7二銀, though, forces mate.',
                                                },
                                                asks: { 0: '龍だけでは玉をつかまえられません。もう一枚の攻め駒も敵陣に入れてください。' },
                                                asksEn: { 0: 'The dragon cannot catch the king alone. Bring your other attacker into the enemy camp too.' },
                                                comment:
                                                  '金をただで取り、龍と馬ができました。王手で玉を動かすと、玉が守っていた駒がただになります。次は６一の金も狙えます。',
                                                commentEn:
                                                  'Sente won a gold for nothing and has a dragon and a horse. A check that moves the king leaves the pieces it guarded free to take. The gold on 6a is the next target.',
                                              },
                                              {
                                                kind: 'alt',
                                                slip: [3],
                                                moves: 'S*7b 6a7b 1e5a+ 8d8b 5a5b',
                                                notes: {
                                                  0: '▲７二銀と打って王手です。銀を捨てて、６一の金を動かします。△７四玉と逃げれば、▲７五金と打って詰みです。',
                                                  1: '△同金と取りました。金が６一を離れ、角が成りたい５一を守る駒がいなくなりました。',
                                                  2: '▲５一角成で馬（成った角）を作ります。次は▲５二馬の詰みが狙いです。後手がどう受けても、もう詰みは防げません。',
                                                  3: '△８二飛と引きましたが、自分の金がじゃまで５二まで届きません。',
                                                  4: '▲５二馬で詰みです。３二の龍が馬を守り、玉が逃げるマスも残っていません。',
                                                },
                                                notesEn: {
                                                  0: '▲7二銀 is check. Sente gives up a silver to move the gold on 6a. If the king runs with △7四玉, dropping a gold with ▲7五金 is mate.',
                                                  1: '△同金 takes. The gold has left 6a, so nothing guards 5a, where the bishop wants to promote.',
                                                  2: '▲5一角成 makes a horse, a promoted bishop, and threatens mate with ▲5二馬. Whatever Gote plays, mate can no longer be stopped.',
                                                  3: '△8二飛 comes back, but Gote’s own gold keeps it from reaching 5b.',
                                                  4: '▲5二馬 is mate. The dragon on 3b protects the horse, and the king has no square left.',
                                                },
                                                comment: '後手玉が詰みました。玉のそばの守り駒を先に動かしてから馬を作ったので、逃げ道がなくなりました。',
                                                commentEn:
                                                  'Checkmate. Sente first pulled away the gold beside the king and only then made the horse, so there was no way out.',
                                              },
                                            ],
                                          },
                                        ],
                                      },
                                    ],
                                  },
                                  {
                                    kind: 'alt',
                                    moves: 'B*6f 8d8b 6f1a+',
                                    notes: {
                                      0: '▲６六角と打つ手も有力です。左上の８四の飛車と、右上の１一の香を同時に狙います。',
                                      1: '△８二飛と、大きな飛車を逃がしました。両方は守れません。',
                                      2: '▲１一角成。残った香を取り、馬（成った角）を作ります。',
                                    },
                                    notesEn: {
                                      0: '▲6六角 is a strong choice too. It attacks the rook on 8d one way and the lance on 1a the other way.',
                                      1: '△8二飛 saves the rook, the bigger piece. Gote cannot save both.',
                                      2: '▲1一角成 takes the lance that was left and makes a horse, a promoted bishop.',
                                    },
                                    asks: { 2: '飛車は逃げました。同時に狙っていた、もう一つのほうはどうなりましたか？' },
                                    asksEn: { 2: 'The rook ran away. What about the other piece you were attacking at the same time?' },
                                    comment:
                                      '香を取り、馬が後手玉の右側に入りました。３四の飛車も３二の金を狙ったままです。飛車が前へ出た直後は、斜めから狙えないかを見ます。',
                                    commentEn:
                                      'Sente won a lance, and the horse has entered beside Gote’s king. The rook on 3d still attacks the gold on 3b. When a rook has just moved up, see whether a diagonal reaches it.',
                                  },
                                ],
                              },
                              {
                                kind: 'alt',
                                moves: 'B*2g',
                                notes: { 0: '△２七角。後手のいちばん手ごわい反撃です。４九の金を狙い、４五へ成り返って飛車にも当てるつもりです。' },
                                notesEn: {
                                  0: '△2七角 is Gote’s toughest counterattack. It aims at the gold on 4i, and also wants to promote back to 4e, hitting the rook.',
                                },
                                branches: [
                                  {
                                    kind: 'main',
                                    moves: '4i3i 2g4e+ 3d3h',
                                    notes: {
                                      0: '▲３九金。狙われた金を逃がします。攻めは急がず、先に損をしない形にします。',
                                      1: '△４五角成。馬（成った角）を作って、飛車に当ててきました。',
                                      2: '▲３八飛と自陣へ戻ります。３筋をにらんだまま、玉の守りにも利きます。',
                                    },
                                    notesEn: {
                                      0: '▲3九金 moves the attacked gold out of danger. Do not rush: first make sure nothing is lost.',
                                      1: '△4五角成 makes a horse, a promoted bishop, and attacks the rook.',
                                      2: '▲3八飛 goes home. It keeps looking down the third file and helps guard the king.',
                                    },
                                    asks: {
                                      0: '自陣に角を打ち込まれました。何が取られそうかを確かめて、まずそれを助けてください。',
                                      2: '馬が飛車を追ってきました。攻めの筋に残りながら、守りにも役立つ場所へ戻してください。',
                                    },
                                    asksEn: {
                                      0: 'A bishop has landed in your camp. See which piece it is about to take, and save that first.',
                                      2: 'The horse is chasing your rook. Go back to a square that stays on the attacking file and also helps your defense.',
                                    },
                                    comment:
                                      '後手に馬を作られましたが、先手は歩を三枚持ち、角と銀も手にあります。形勢は少し先手が良いくらいです。△２七馬と追われたら▲４八飛とかわし、次に▲３八金や▲４六歩で馬を追い返します。',
                                    commentEn:
                                      'Gote has a horse, but Sente holds three pawns, a bishop and a silver. Sente is slightly better. If △2七馬 chases the rook, step to 4h, then drive the horse away with ▲3八金 or ▲4六歩.',
                                  },
                                  {
                                    kind: 'deviation',
                                    moves: '3d3b+ 4b3b',
                                    punishNote:
                                      '３二の金は、すぐ隣の玉が守っています。▲３二飛成と取ると△同玉で、金一枚のために飛車を渡します。玉が離れるまでは、この金は取れません。',
                                    punishNoteEn:
                                      'The king right beside it protects the gold on 3b. After ▲3二飛成 △同玉, Sente has given a rook for a gold. This gold cannot be taken until the king has left.',
                                    notes: {
                                      0: '▲３二飛成。金を取って敵陣に入りましたが、隣の玉を見落としています。',
                                      1: '△同玉。玉も駒を取れます。飛車がなくなり、先手の攻めは止まりました。',
                                    },
                                    notesEn: {
                                      0: '▲3二飛成 takes the gold and enters the camp, but overlooks the king next to it.',
                                      1: '△同玉. A king can capture too. The rook is gone and Sente’s attack has stopped.',
                                    },
                                    comment: '駒を取る前に、玉も守り駒の一枚として数えます。同じ金でも、玉が５二へ離れたあとなら、ただで取れました。',
                                    commentEn:
                                      'Count the king as a defender before you capture. The very same gold would be free once the king has moved away to 5b.',
                                  },
                                ],
                              },
                            ],
                          },
                        ],
                      },
                      {
                        kind: 'alt',
                        slip: true,
                        moves: 'P*2c 2d2c+ 3b2c 2h2c+',
                        notes: {
                          0: '△２三歩。銀を取らずに、歩で追い返そうとしてきました。でも、銀の後ろには飛車がいます。',
                          1: '▲同銀成。歩を取りながら銀が成ります。取られても、飛車が続いて入れます。',
                          2: '△同金と取りました。守りの金が、飛車の正面に出てきました。',
                          3: '▲同飛成で金を取り、龍（成った飛車）を作ります。３三の銀にも当たっています。',
                        },
                        notesEn: {
                          0: '△2三歩 does not take the silver but tries to chase it with a pawn. Sente’s rook stands behind that silver, though.',
                          1: '▲同銀成 takes the pawn and promotes. If it is captured, the rook follows it in.',
                          2: '△同金 takes, and the defending gold steps right in front of the rook.',
                          3: '▲同飛成 takes the gold and makes a dragon, a promoted rook. It also attacks the silver on 3c.',
                        },
                        asks: {
                          1: '歩で追われましたが、後ろには飛車がいます。引くより、もう一歩入る手を考えてください。',
                          3: '守りの金が前へ出てきました。後ろで待っていた駒の出番です。',
                        },
                        asksEn: {
                          1: 'A pawn chases you, but your rook stands right behind. Instead of going back, look one step further in.',
                          3: 'The defending gold has stepped forward. It is time for the piece waiting behind.',
                        },
                        comment: '銀を渡して金と歩をもらい、龍まで作りました。△２二銀と打って追われたら、▲２八龍と自陣へ戻れば得がそのまま残ります。',
                        commentEn:
                          'Sente gave a silver, won a gold and a pawn and made a dragon. If Gote chases the dragon with △2二銀, go home with ▲2八龍 and the gain stays.',
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    slip: true,
                    moves: '3d3e 2d2c+ 3b2c 2h2c+ P*2b 2c2h',
                    notes: {
                      0: '△３五歩と、銀をただで取ってきました。２四まで進んだ歩が成れることを見落としています。',
                      1: '▲２三歩成。歩が成って「と金」になりました。金と同じ動きをし、金と銀の両方に当たっています。',
                      2: '△同金と取りました。守りの金が、飛車の通る筋に出てきました。',
                      3: '▲同飛成で金を取り、龍（成った飛車）を作ります。',
                      4: '△２二歩。後手は歩で龍を追い払いに来ました。',
                      5: '▲２八龍。金を持ったまま、いったん自陣へ戻ります。龍は守りにもよく働きます。',
                    },
                    notesEn: {
                      0: '△3五歩 takes the silver for nothing, but overlooks that the pawn on 2d can promote.',
                      1: '▲2三歩成 promotes the pawn. A tokin moves like a gold, and it attacks both the gold and the silver.',
                      2: '△同金 takes, so the defending gold steps onto the rook’s file.',
                      3: '▲同飛成 takes the gold and makes a dragon, a promoted rook.',
                      4: '△2二歩 drops a pawn to drive the dragon away.',
                      5: '▲2八龍 goes home for now with a gold in hand. A dragon is a good defender too.',
                    },
                    asks: {
                      1: '銀は取られましたが、歩の前が空いています。玉の近くの守りを、二枚同時に狙ってください。',
                      3: '守りの金が前へ出てきました。後ろで待っていた駒で取ってください。',
                      5: '龍が歩に追われました。急いで攻めず、取られない場所で次の機会を待ってください。',
                    },
                    asksEn: {
                      1: 'You lost the silver, but the road in front of your pawn is open. Attack two defenders at once.',
                      3: 'The defending gold has stepped forward. Take it with the piece waiting behind.',
                      5: 'A pawn chases your dragon. Do not rush: go where it cannot be taken and wait for the next chance.',
                    },
                    comment: '銀を渡して金をもらい、龍もできました。後手玉の右側には金がいません。次は、手に入れた金や角を打ち込む場所を探します。',
                    commentEn:
                      'Sente gave a silver for a gold and has a dragon. There is no gold left beside Gote’s king. Next, look for a place to drop the gold or the bishop.',
                  },
                ],
              },
              {
                kind: 'deviation',
                moves: '3e3d 3c3d',
                punishNote:
                  '３四の歩は、３三の銀が守っています。▲同銀と取ると△同銀で、歩一枚のために銀を渡します。取る前に、その歩の後ろに誰がいるかを見ます。',
                punishNoteEn:
                  'The silver on 3c protects the pawn on 3d. After ▲同銀 △同銀, Sente has given a silver for a pawn. Before you take a pawn, look at who stands behind it.',
                notes: {
                  0: '▲同銀。歩を取り返した気分ですが、その歩には守りがいます。',
                  1: '△同銀。攻めの主役の銀がいなくなりました。',
                },
                notesEn: {
                  0: '▲同銀 seems to win a pawn back, but that pawn has a protector.',
                  1: '△同銀 takes the silver that was leading the attack.',
                },
                comment: '攻めの銀がいなくなり、２筋を破る力が足りません。銀は歩を取るのではなく、守りの銀と交換するために使います。',
                commentEn:
                  'Without the silver there is not enough force to break the second file. Use the silver to trade off the defending silver, not to take a pawn.',
              },
            ],
          },
          {
            kind: 'alt',
            slip: [2],
            moves: '8e8f 8g8f 8b8f 7g8f',
            notes: {
              0: '△８六歩。後手は銀を追わずに、８筋から攻め合ってきました。',
              1: '▲同歩。歩を取り、銀は７七に残して８六を守らせます。',
              2: '△同飛と走ってきました。先手の銀が８六に利いているのを見落としています。',
              3: '▲同銀で飛車をただで取りました。角を取り返したときの銀が、ずっと８筋を守っていました。',
            },
            notesEn: {
              0: '△8六歩 does not chase the silver. Gote attacks on the eighth file instead.',
              1: '▲同歩 takes with the pawn. The silver stays on 7g and keeps guarding 8f.',
              2: '△同飛 rushes in, overlooking that Sente’s silver covers 8f.',
              3: '▲同銀 takes the rook for free. The silver that recaptured the bishop has been guarding this file all along.',
            },
            asks: {
              1: '後手は別の場所で攻めてきました。守りの銀は動かさずに、ぶつかった歩に応じてください。',
              3: '後手の飛車が飛び込んできました。そのマスに利いている自分の駒を探してください。',
            },
            asksEn: {
              1: 'Gote attacks somewhere else. Answer the pawn, and leave your defending silver where it is.',
              3: 'Gote’s rook has jumped in. Find your piece that covers that square.',
            },
            comment:
              '飛車を丸ごと得しました。３五の銀も前線に残っています。後手には角があるので、取った飛車を打つ前に、自陣に打ち込まれる場所がないかを見ます。',
            commentEn:
              'Sente is a whole rook ahead, and the silver on 3e still stands at the front. Gote holds a bishop, so check your own camp for drop squares before you use the new rook.',
          },
        ],
      },
      {
        kind: 'alt',
        slip: true,
        moves: '5d6e 3e3d 3c3d P*3e 3d2e 2h2e',
        notes: {
          0: '△６五銀。後手はぶつかった歩を取らず、７六の歩を狙って攻め合いに来ました。',
          1: '▲３四歩と取り込みます。３三の銀に当たるので、後手は攻めを一度止めなければなりません。',
          2: '△同銀と取りました。銀が前へ出すぎて、戻れる場所がありません。',
          3: '▲３五歩。手に入れたばかりの歩を、銀のすぐ前に打ちます。後ろの逃げ場所は、後手自身の歩がふさいでいます。',
          4: '△２五銀と、歩を取りながら逃げました。けれども、そこは飛車の正面です。',
          5: '▲同飛で銀を取りました。歩一枚で銀を追い詰めた形です。',
        },
        notesEn: {
          0: '△6五銀 ignores the contact and goes for the pawn on 7f, choosing a race.',
          1: '▲3四歩 takes and attacks the silver on 3c, so Gote has to stop attacking for a move.',
          2: '△同銀 takes. The silver has come too far forward and has no way back.',
          3: '▲3五歩 drops the pawn just won right in front of the silver. Gote’s own pawns block its retreat.',
          4: '△2五銀 runs and takes a pawn, but it lands straight in front of the rook.',
          5: '▲同飛 takes the silver. A single pawn has trapped it.',
        },
        asks: {
          1: '後手はぶつかった歩を放っておきました。その歩を働かせて、相手に受けさせてください。',
          3: '前へ出た銀の逃げ道を数えてください。いちばん安い持ち駒で追い詰められます。',
          5: '銀が歩を取って逃げてきました。そのマスに利いている駒を探してください。',
        },
        asksEn: {
          1: 'Gote left the pawn contact alone. Use that pawn to make Gote defend.',
          3: 'Count the squares the advanced silver can escape to. Your cheapest piece in hand can trap it.',
          5: 'The silver took a pawn and ran. Find your piece that covers that square.',
        },
        comment: '歩だけを使って銀を一枚得しました。前へ出た銀は、後ろに自分の歩が並んでいると戻れません。後手に△５四角と打たれたら、▲３四歩と攻めを続けます。',
        commentEn:
          'Sente won a silver using only pawns. An advanced silver cannot go back when its own pawns stand behind it. If Gote drops a bishop on 5d, keep attacking with ▲3四歩.',
      },
    ],
  },
}
