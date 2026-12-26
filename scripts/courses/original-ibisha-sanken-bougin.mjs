import silverTrade from './branches/third-file-silver-trade.mjs'

export default {
  id: 'ibisha-vs-sankenbisha--bougin',
  title: '三間飛車への棒銀：銀と飛車を３筋にそろえる',
  titleEn: 'Climbing Silver vs Third File Rook: Silver and Rook on the Third File',
  myStrategy: 'ibisha',
  opponentStrategy: 'sankenbisha',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '三間飛車に対する３七銀・２六銀と３筋への飛車移動の標準的な考え方から独立して構成。新ペタショック定跡（MIT）の候補手を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation: '右の銀が２六、左の銀が５七、飛車が３八にいる。３筋では飛車どうしが向かい合い、間の壁は３四の銀だけ。４五の歩でその銀に動くよう迫る。',
  goalLabel: '銀が動くと飛車の道がどう変わるかを読む',
  ideas: [
    {
      ja: '飛車どうしの間に相手の駒が一枚だけいたら、歩を差し出してその駒を誘い出します。取れば筋が開き、歩一枚の代わりに飛車が手に入ります。',
      en: 'When a single enemy piece stands between the two rooks, offer a pawn to lure it away. If it takes, the file opens and you win a rook for the price of a pawn.',
    },
    {
      ja: '駒を取り返す前に、その駒がいまどの道をふさいでいるかを見ます。相手の飛車を止めている駒は動かさず、歩など別の駒で取ります。',
      en: 'Before you recapture, see which line that piece is blocking. If it holds back an enemy rook, leave it there and recapture with something else, such as a pawn.',
    },
    {
      ja: '飛車どうしが向かい合う筋で駒を取り合う時は、最後まで数えます。間の駒が全部消えた時、先に飛車を取れるのがどちらかで決まります。',
      en: 'When rooks face each other and pieces come off that file, count to the end. What matters is who can take the other rook first once everything between them is gone.',
    },
    {
      ja: '攻めの銀が前へ出たら、中央に穴が残ります。歩をぶつける前に、もう一枚の銀を中央へ上げて埋めておきます。',
      en: 'When your attacking silver goes forward, it leaves a gap in the center. Before you open the fight, bring your other silver up to fill it.',
    },
  ],
  goalSfen: 'ln5nl/1ksg1br2/pppg3pp/3ppps2/5P1P1/2P1P2S1/PP1PS3P/1BK1G1R2/LN1G3NL w Pp 1',
  rootComment:
    '相手は飛車を３筋へ動かす「三間飛車」です。先手は右の銀を２六へまっすぐ運ぶ「棒銀」で攻めます。攻めたい３筋には、初めから相手の飛車がいます。そこで自分の飛車も３筋へ回し、間に立つ銀をどかせて飛車を取る狙いを作ります。',
  rootCommentEn:
    'Gote moves the rook to the third file, which is called Third File Rook. Sente answers with Climbing Silver, walking the right silver up to 2f. Gote’s rook is already on the file Sente wants to attack. So Sente brings a rook there too, and tries to lure away the silver between them to win Gote’s rook.',
  line: {
    moves: '2g2f 3c3d 7g7f 4c4d 2f2e',
    notes: {
      0: '▲２六歩で飛車の前を進めます。飛車が働ける筋を先に作っておくと、相手は守りの駒を決めなければなりません。',
      2: '▲７六歩で角の道を開けます。３筋や４筋で戦う時に、この角が遠くから助けてくれます。',
      4: '▲２五歩と伸ばし、次に２四でぶつける手を見せます。相手の角を守りに使わせるのが目的です。',
    },
    notesEn: {
      0: '▲2六歩 opens room for the rook, and Gote will have to decide which piece defends that file.',
      2: '▲7六歩 opens the bishop’s diagonal, so the bishop can help from afar once the third and fourth files open.',
      4: '▲2五歩 shows the threat of a pawn exchange on 2d and ties Gote’s bishop to defense.',
    },
    branches: [
      {
        kind: 'main',
        moves: '2b3c 3i4h 8b3b 5i6h',
        notes: {
          0: '△３三角で２四を守りました。先手は３筋も使って攻めを組み立てます。',
          1: '▲４八銀で、右の銀を動かし始めます。３七、２六と進めて、飛車の攻めを助ける駒にします。',
          2: '△３二飛。飛車を３筋へ動かす三間飛車です。角がどくと、この飛車が前へ利いてきます。',
          3: '▲６八玉。相手の飛車が３筋に来たので、玉は反対の左側へ逃がします。',
        },
        notesEn: {
          0: '△3三角 guards 2d, so Sente will use the third file as well.',
          1: '▲4八銀 starts the right silver on its way. Through 3g and 2f it will come to help the rook.',
          2: '△3二飛 is Third File Rook. Once the bishop steps aside, this rook sees up the file.',
          3: '▲6八玉 moves the king to the left, away from the rook that just arrived on the third file.',
        },
        branches: [
          {
            kind: 'main',
            moves: '3a4b 6h7h 5a6b 5g5f 6b7b 3g3f 4a5b 4i5h 7b8b 4h3g 7a7b 3g2f 4b4c 7i6h 6c6d 6h5g 5c5d 4g4f 6a6b 3f3e',
            notes: {
              1: '▲７八玉で、戦う右側から十分に離れました。攻めに手数を使いたいので、囲いは小さくまとめます。',
              3: '▲５六歩で５七を空けます。あとで左の銀が上がる場所になります。',
              5: '▲３六歩で３七を空け、銀の道を作ります。あとで３五へぶつける歩にもなります。',
              7: '▲５八金で中央を守ってから攻めに移ります。銀が前へ出ると、玉の右側が薄くなるからです。',
              9: '▲３七銀と出ます。２六まで行けば、３五で歩を取られても銀で取り返せます。',
              11: '▲２六銀で３五に利かせました。ここなら３三の角にも狙われません。',
              12: '△４三銀で３四の歩を守りました。',
              13: '▲６八銀。すぐ攻めずに、もう一枚の銀を中央へ運びます。前へ出た銀の留守番です。',
              15: '▲５七銀で中央を守りました。右の銀が交換されても、玉の前に銀が一枚残ります。',
              17: '▲４六歩で４五の歩突きを用意します。相手の銀を動かすための大切な準備です。',
              19: '▲３五歩とぶつけます。△同歩なら▲同銀で、銀が前へ出られます。',
            },
            notesEn: {
              1: '▲7八玉 is far enough from the right side. The castle stays small so more moves can go into the attack.',
              3: '▲5六歩 empties 5g, the square the left silver will use later.',
              5: '▲3六歩 clears 3g for the silver. The same pawn will later make contact on 3e.',
              7: '▲5八金 guards the center first, because the king’s right side gets thin when the silver leaves.',
              9: '▲3七銀 heads for 2f, where it can recapture if a pawn is taken on 3e.',
              11: '▲2六銀 covers 3e and stays off the diagonal of the bishop on 3c.',
              12: '△4三銀 protects the pawn on 3d.',
              13: '▲6八銀 waits a moment and brings the other silver toward the center to look after the gap.',
              15: '▲5七銀 guards the center. Even if the right silver is traded, one silver still stands in front of the king.',
              17: '▲4六歩 prepares the push to 4e, which will be used to make Gote’s silver move.',
              19: '▲3五歩 makes contact. If △同歩, ▲同銀 brings the silver forward.',
            },
            asks: {
              9: '囲いは最低限できました。右側で待っている攻めの駒を、開けておいた道へ出してください。',
              19: '銀が見張っている場所で、相手の飛車が守る筋に戦いを起こしてください。',
            },
            asksEn: {
              9: 'A basic castle is in place. Send your waiting attacker along the path you opened.',
              19: 'Start a fight on the file their rook defends, where your silver is already watching.',
            },
            branches: [
              {
                kind: 'main',
                moves: '3c4b',
                notes: { 0: '△４二角と引き、歩や銀に正面から攻められるのを避けました。２四にはまだ角が利いています。' },
                notesEn: { 0: '△4二角 avoids a frontal attack by pawn or silver. The bishop still covers 2d.' },
                branches: [
                  {
                    kind: 'main',
                    moves: '2h3h 5b6c 3e3d',
                    notes: {
                      0: '▲３八飛で飛車どうしを向かい合わせます。間の駒がなくなれば、相手の飛車を直接取れます。▲４五歩と角の道を開きにいく手は、さらに有力です。',
                      2: '▲３四歩と取り、相手の銀を３四へ呼び出します。前に出た銀は、守りから離れた的になります。',
                    },
                    notesEn: {
                      0: '▲3八飛 faces Gote’s rook. If the pieces between them disappear, Sente can capture it. Pushing ▲4五歩 to open the bishop’s line is even stronger.',
                      2: '▲3四歩 takes a pawn and calls Gote’s silver out to 3d, where it becomes a target.',
                    },
                    asks: { 0: '相手の角が持ち場からどきました。戦いの筋に、もう一枚の大きな力を加えてください。' },
                    asksEn: { 0: 'Their bishop has left its post. Add another big piece to the file where the fight is.' },
                    branches: [
                      silverTrade,
                      {
                        kind: 'alt',
                        moves: '3b3d 2f3e 3d3e 3h3e P*3d 3e3i',
                        notes: {
                          0: '△同飛と、飛車で歩を取り返しました。',
                          1: '▲３五銀とぶつけます。銀の後ろには３八の飛車がいるので、取られても取り返せます。',
                          2: '△同飛と銀を取りました。飛車を渡しても銀が得だと考えた強引な手です。',
                          3: '▲同飛。銀一枚で飛車を手に入れました。',
                          4: '△３四歩と打ち、飛車を追い返します。',
                          5: '▲３九飛と一番下まで引きます。得は十分なので、飛車を安全にして自陣の守りにも使います。',
                        },
                        notesEn: {
                          0: '△同飛 recaptures the pawn with the rook.',
                          1: '▲3五銀 confronts the rook. Sente’s rook on 3h stands behind the silver and can recapture.',
                          2: '△同飛 takes the silver by force, giving up the rook for it.',
                          3: '▲同飛 wins a rook for a silver.',
                          4: '△3四歩 is dropped to chase the rook back.',
                          5: '▲3九飛 goes all the way back. Sente has gained plenty, so the rook goes to safety and helps defend the back rank.',
                        },
                        asks: {
                          1: '相手の大駒が、守りの銀より前に出てきました。後ろ盾のある駒で当ててください。',
                          3: '銀を取った駒に、自分の駒が届いていますか。',
                          5: '飛車が歩に当たられました。もう十分に得をしています。自分の陣地も守れる安全な場所を選んでください。',
                        },
                        asksEn: {
                          1: 'Their big piece is ahead of its defenders. Attack it with a piece that has backing.',
                          3: 'Can one of your pieces reach the one that took your silver?',
                          5: 'A pawn attacks your rook. You have already gained plenty, so choose a safe place that also helps your camp.',
                        },
                        comment: '飛車が二枚になりました。次は▲４五歩とぶつけて角の道を開くか、持ち駒の飛車を相手の陣地に打ちます。',
                        commentEn: 'Sente now has two rooks. Next, push ▲4五歩 to open the bishop’s line, or drop the extra rook in Gote’s camp.',
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    moves: '4f4e 4d4e 8h1a+',
                    notes: {
                      0: '▲４五歩とぶつけます。角が３三からどいたので、４四の歩が動けば、先手の角の道が隅まで通ります。',
                      1: '△同歩は取りたくなる手ですが、角の道が開いてしまいました。△５三角と４四を守るほうが、しっかりした受けです。',
                      2: '▲１一角成で香を取り、馬（成った角）を作ります。隣の２一の桂にも当たっています。',
                    },
                    notesEn: {
                      0: '▲4五歩 makes contact. The bishop has left 3c, so if the pawn on 4d moves, Sente’s bishop sees all the way to the corner.',
                      1: '△同歩 is tempting, but it opens that diagonal. Guarding 4d with △5三角 is the more solid defense.',
                      2: '▲1一角成 takes the lance and makes a horse, a promoted bishop. It also attacks the knight beside it on 2a.',
                    },
                    comment: '香を得しました。△３三角と馬にぶつけられても、交換に応じれば香の得が残ります。',
                    commentEn: 'Sente has won a lance. If △3三角 offers to trade the horse, accept: the extra lance stays.',
                  },
                ],
              },
              {
                kind: 'alt',
                slip: [2],
                moves: '3d3e 2f3e 3c2d',
                notes: {
                  0: '△同歩と取りました。３筋の歩が動き、相手の飛車の前には角だけが残りました。',
                  1: '▲同銀と前へ出ます。この銀は攻めの駒で、同時に相手の飛車を止める壁にもなります。',
                  2: '△２四角と飛び出しました。角で銀に当て、後ろの飛車も一緒に銀を狙う攻めです。',
                },
                notesEn: {
                  0: '△同歩 takes. The pawn has moved, and only the bishop stands in front of Gote’s rook.',
                  1: '▲同銀 comes forward. The silver attacks and at the same time blocks Gote’s rook.',
                  2: '△2四角 jumps out. The bishop attacks the silver, and the rook behind now aims at it too.',
                },
                asks: {
                  1: '歩を取られました。前へ出ながら取り返してください。',
                },
                asksEn: {
                  1: 'They took your pawn. Recapture while moving forward.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '2e2d 3b3e P*3g 2c2d 2h2d',
                    notes: {
                      0: '▲同歩で角を取ります。銀は３五に残るので、飛車はまだ成り込めません。',
                      1: '△同飛で銀を取られましたが、角と銀の交換なら先手の得です。',
                      2: '▲３七歩と打ち、飛車が成り込む道を閉じます。相手の攻めはここで止まりました。',
                      4: '▲同飛で飛車が前へ出ました。２三に歩がいないので、次は２一の桂を取って成れます。',
                    },
                    notesEn: {
                      0: '▲同歩 takes the bishop. The silver stays on 3e, so the rook still cannot break in.',
                      1: '△同飛 takes the silver, but a bishop for a silver is a good trade for Sente.',
                      2: '▲3七歩 closes the road the rook wanted to promote on. Gote’s attack ends here.',
                      4: '▲同飛 brings the rook out. No pawn stands on 2c, so it can take the knight on 2a and promote next.',
                    },
                    asks: {
                      0: '角は二通りの駒で取れます。取ったあとに相手の飛車の道がどうなるか、比べて選んでください。',
                      2: '相手の飛車が目の前まで来ました。次に成られないように、道をふさいでください。',
                      4: '守りは間に合いました。こんどは自分の飛車の前が開いています。',
                    },
                    asksEn: {
                      0: 'Two of your pieces can take the bishop. Compare what happens to their rook’s path after each capture.',
                      2: 'Their rook is close. Block its way before it can promote.',
                      4: 'Your defense held. Now it is your own rook that has an open road.',
                    },
                    comment: '銀を渡して角を取り、相手の飛車も止めました。次は▲２一飛成で桂を取り、龍（成った飛車）を作ります。',
                    commentEn: 'Sente gave a silver for a bishop and shut out the rook. Next, ▲2一飛成 takes the knight and makes a dragon, a promoted rook.',
                  },
                  {
                    kind: 'deviation',
                    moves: '3e2d 3b3i+ 2h2g 2c2d',
                    punishNote: '３五の銀は、相手の飛車を止める壁でした。その銀で角を取ると３筋が空き、△３九飛成と成り込まれます。',
                    punishNoteEn: 'The silver on 3e was the wall in front of Gote’s rook. If it takes the bishop, the file is empty and △3九飛成 breaks in.',
                    notes: {
                      0: '▲同銀でも角は取れますが、銀が３筋から離れてしまいます。',
                      1: '△３九飛成。飛車が龍（成った飛車）になり、先手の飛車と桂に当たりました。',
                      2: '▲２七飛と逃げますが、守りに手を使わされました。',
                      3: '△同歩で銀も取られました。',
                    },
                    notesEn: {
                      0: '▲同銀 also takes the bishop, but the silver leaves the third file.',
                      1: '△3九飛成 makes a dragon, a promoted rook, attacking Sente’s rook and knight.',
                      2: '▲2七飛 runs, and Sente has to spend a move on defense.',
                      3: '△同歩 takes the silver too.',
                    },
                    comment: '角は取れましたが、銀を失い、陣地の中に龍を作られました。歩で取っていれば、飛車は入って来られませんでした。',
                    commentEn: 'Sente has the bishop but lost the silver and let a dragon into the camp. Taking with the pawn would have kept the rook out.',
                  },
                ],
              },
            ],
          },
          {
            kind: 'alt',
            slip: [2],
            moves: '3d3e 6h7h 3e3f 3g3f 5a6b 3f3e',
            notes: {
              0: '△３五歩と、囲う前に攻めてきました。３筋の歩で先手の陣地を押し破るつもりです。',
              1: '▲７八玉。あわてずに玉を戦いから離します。次に歩を突かれても取れるので、受けは足りています。',
              2: '△３六歩とぶつけました。でも飛車の前には自分の角がいて、応援が届きません。',
              3: '▲同歩で一歩得です。飛車の道が角で止まっているので、相手は取り返せません。',
              5: '▲３五歩と伸ばします。次に３四へ進めば、３三の角の正面に当たります。',
            },
            notesEn: {
              0: '△3五歩 attacks before castling, hoping to break in with the third-file pawn.',
              1: '▲7八玉 calmly takes the king away from the fight. The next pawn push can simply be taken, so nothing more is needed.',
              2: '△3六歩 makes contact, but Gote’s own bishop stands in front of the rook, so no help can arrive.',
              3: '▲同歩 wins a pawn. The bishop blocks its own rook, so Gote cannot recapture.',
              5: '▲3五歩 moves on. One more step to 3d will attack the bishop on 3c from the front.',
            },
            asks: {
              1: '相手は囲いより攻めを急いでいます。次に歩がぶつかっても困らないか確かめ、先に済ませたいことをしてください。',
              3: 'ぶつかった歩を取っても大丈夫でしょうか。相手の飛車がどこまで利いているか見てください。',
              5: '得した歩の筋が、こんどはこちらの攻め道になります。相手の角に近づいてください。',
            },
            asksEn: {
              1: 'They are rushing. Check that the next pawn contact does no harm, then do what should come first.',
              3: 'Is it safe to take the pawn? See how far their rook really reaches.',
              5: 'The file where you won a pawn is now your road. Get closer to their bishop.',
            },
            comment: '一歩得したうえに、攻めの先手も取りました。次は▲３四歩で角を追い、３筋から押し込みます。',
            commentEn: 'Sente is a pawn up and now has the attack. Next, ▲3四歩 chases the bishop and presses down the third file.',
          },
        ],
      },
      {
        kind: 'alt',
        moves: '7a7b 2e2d 2c2d 2h2d 4a3b 2d3d',
        notes: {
          0: '△７二銀と、銀を上げました。',
          1: '▲２四歩とぶつけます。角が３三にいないので、飛車が前へ出ても取られません。',
          2: '△同歩と取りました。',
          3: '▲同飛と取り返します。飛車が前へ出て、３四の歩にも当たりました。',
          4: '△３二金と、２三を守りました。',
          5: '▲３四飛と、守りのない歩を取ります。',
        },
        notesEn: {
          0: '△7二銀 raises a silver.',
          1: '▲2四歩 makes contact. The bishop is not on 3c, so nothing can take the rook when it comes forward.',
          2: '△同歩 takes.',
          3: '▲同飛 takes back. The rook is out and attacks the pawn on 3d.',
          4: '△3二金 guards 2c.',
          5: '▲3四飛 takes the pawn that has no guard.',
        },
        asks: {
          1: '相手が受けを忘れました。どこを攻めますか。',
          5: '飛車の横を見てください。守りのない駒があります。',
        },
        asksEn: {
          1: 'They forgot to defend. Where do you attack?',
          5: 'Look along the row of your rook. Something there has no guard.',
        },
        comment: '一歩を得しました。飛車が追われたら３六へ引き、玉を囲ってから攻め直します。',
        commentEn: 'Sente is a pawn ahead. If the rook is chased, go back to 3f, castle, and attack again.',
      },
    ],
  },
}
