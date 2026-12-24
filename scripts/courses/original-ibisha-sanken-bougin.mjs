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
                      {
                        kind: 'main',
                        moves: '4c3d',
                        notes: {
                          0: '△同銀で、銀が飛車の間の壁になりました。',
                        },
                        notesEn: {
                          0: '△同銀 makes the silver a wall between the rooks.',
                        },
                        branches: [
                          {
                            kind: 'main',
                            moves: '4f4e',
                            notes: {
                              0: '▲４五歩が誘いです。銀で取れば３筋が開き、先手の飛車が３二まで届きます。放っておけば▲４四歩と進みます。',
                            },
                            notesEn: {
                              0: '▲4五歩 is the lure. If the silver takes, Sente’s rook reaches 3b. If Gote ignores it, ▲4四歩 comes next.',
                            },
                            asks: {
                              0: '飛車どうしを隔てているのは、相手の銀だけです。その銀が動きたくなる誘いを作ってください。',
                            },
                            asksEn: {
                              0: 'Only their silver separates the rooks. Give it a reason to move.',
                            },
                            comment:
                              '３四の銀が動くと、飛車どうしの道が開きます。４五の歩を取る手、角を引く手、待つ手。それぞれの後に、どの道が開いたかを確かめてください。',
                            commentEn:
                              'If the silver on 3d moves, the line between the rooks opens. After each Gote reply, whether it takes on 4e, moves the bishop or waits, check which line has opened.',
                            branches: [
                              {
                                kind: 'alt',
                                slip: true,
                                moves: '4b3a',
                                notes: {
                                  0: '△３一角と引きました。２四を守っていた角の利きがなくなり、４四の歩にも守りがいません。',
                                },
                                notesEn: {
                                  0: '△3一角 retreats. The bishop no longer covers 2d, and nothing protects the pawn on 4d.',
                                },
                                branches: [
                                  {
                                    kind: 'main',
                                    moves: '2f1e 9c9d',
                                    notes: {
                                      0: '▲１五銀は、２筋へ切り替えるゆっくりした攻めです。すぐ▲４四歩と取る手のほうが厳しく、本当はそちらが勝ります。',
                                      1: '△９四歩は、２筋の攻めに気づいていない手です。',
                                    },
                                    notesEn: {
                                      0: '▲1五銀 is a slower plan that switches to the second file. Taking at once with ▲4四歩 is sharper and really the better move.',
                                      1: '△9四歩 does not notice the attack on the second file.',
                                    },
                                    branches: [
                                      {
                                        kind: 'main',
                                        slip: [1],
                                        moves: '2e2d 2c2d',
                                        notes: {
                                          0: '▲２四歩とぶつけます。角が３一へ引いたので、歩でしか取り返されません。ここでも▲４四歩と取る手があり、そちらが厳しい攻めです。',
                                        },
                                        notesEn: {
                                          0: '▲2四歩 makes contact. With the bishop on 3a, only a pawn can recapture. Here too, taking with ▲4四歩 would be the stronger attack.',
                                        },
                                        branches: [
                                          {
                                            kind: 'main',
                                            moves: '3h2h 8c8d 2h2d',
                                            notes: {
                                              0: '▲２八飛と戻り、２四の歩を狙います。指せる手ですが、▲３三歩と打って銀の守りを切るほうが厳しい攻めです。',
                                              1: '△８四歩と、また別の場所を動かしました。',
                                              2: '▲２四飛で歩を取り返し、２一の桂と３四の銀を狙います。１五の銀が飛車を守りますが、▲同銀と攻めるほうが強力です。',
                                            },
                                            notesEn: {
                                              0: '▲2八飛 returns and aims at the pawn on 2d. It is playable, but dropping a pawn with ▲3三歩 to cut the silver’s protection is stronger.',
                                              1: '△8四歩 again moves somewhere else.',
                                              2: '▲2四飛 regains the pawn and eyes the knight on 2a and the silver on 3d. The silver on 1e protects the rook, though ▲同銀 would have been the stronger recapture.',
                                            },
                                            comment:
                                              '飛車が前へ出て、桂と銀を同時に狙っています。ただし相手が受けなかったおかげです。次に同じ形になったら、角が引いた直後の▲４四歩を試してください。',
                                            commentEn:
                                              'The rook eyes a knight and a silver at once, but only because Gote did not defend. Next time, try ▲4四歩 right after the bishop retreats.',
                                          },
                                          {
                                            kind: 'alt',
                                            slip: [1],
                                            moves: 'P*3c 2a3c 3h3d 2d2e 1e2d',
                                            notes: {
                                              0: '▲３三歩と打つのが厳しい攻めです。相手の飛車と銀の間に入り、銀を守る線を途中で切ります。',
                                              1: '△同桂と取りました。今度は自分の桂が、飛車と銀の間に入っています。',
                                              2: '▲３四飛で銀を取りました。相手の飛車は桂が邪魔をして取り返せません。',
                                              3: '△２五歩と、取られそうな歩が逃げました。',
                                              4: '▲２四銀と出ます。飛車と銀の二枚で、３三の桂を狙っています。',
                                            },
                                            notesEn: {
                                              0: '▲3三歩 is the sharp attack. The pawn lands between Gote’s rook and silver and cuts the line that protects the silver.',
                                              1: '△同桂 captures, and now Gote’s own knight stands between rook and silver.',
                                              2: '▲3四飛 takes the silver. Gote’s rook cannot recapture because its own knight is in the way.',
                                              3: '△2五歩 moves the pawn out of danger.',
                                              4: '▲2四銀 comes forward. Rook and silver now both aim at the knight on 3c.',
                                            },
                                            asks: {
                                              2: '相手の銀を守る線が切れました。いま守られていない駒はどれですか。',
                                              4: '飛車の攻めを一枚で終わらせないでください。端で待っている駒も、同じ的に向けられます。',
                                            },
                                            asksEn: {
                                              2: 'The line protecting their silver is cut. Which piece has lost its protection?',
                                              4: 'Do not let the rook attack alone. The piece waiting at the edge can aim at the same target.',
                                            },
                                            comment: '歩二枚で銀が手に入り、飛車と銀がそろって前へ出ました。次は３三の桂を取って、守りをはがします。',
                                            commentEn:
                                              'Sente won a silver, and rook and silver are both far forward. Next, take the knight on 3c and strip the defense.',
                                          },
                                        ],
                                      },
                                      {
                                        kind: 'alt',
                                        moves: '4e4d 3a5c P*3e 3b4b 3e3d',
                                        notes: {
                                          0: '▲４四歩と取り込みます。次に▲４三歩成とすれば、と金（成った歩）が３二の飛車に当たります。',
                                          1: '△５三角。角で４四の歩を狙い返してきました。',
                                          2: '▲３五歩と打ち、３四の銀に当てます。後ろに３八の飛車がいるので、取られても取り返せます。',
                                          3: '△４二飛と、飛車も４四の歩を狙いました。でも、銀は当たられたままです。',
                                          4: '▲３四歩で銀を取りました。歩を使って、銀が手に入りました。',
                                        },
                                        notesEn: {
                                          0: '▲4四歩 takes a pawn. Next, ▲4三歩成 would make a tokin, a promoted pawn, that attacks the rook on 3b.',
                                          1: '△5三角 aims back at the pawn on 4d.',
                                          2: '▲3五歩 is dropped to attack the silver on 3d. The rook on 3h stands behind it and can take back.',
                                          3: '△4二飛 aims the rook at the pawn on 4d too, but the silver is still under attack.',
                                          4: '▲3四歩 takes the silver. A pawn has won a silver.',
                                        },
                                        comment: '△４四角から角を交換されても、銀の得は残ります。次は▲４六歩と打ち、後手の飛車が入ってくる道を止めます。',
                                        commentEn:
                                          'Even if △4四角 leads to a bishop trade, Sente keeps the extra silver. After that, drop a pawn with ▲4六歩 to stop Gote’s rook from coming in.',
                                      },
                                    ],
                                  },
                                  {
                                    kind: 'alt',
                                    slip: [1],
                                    moves: '4e4d 9c9d P*3e 3d4e 4d4c+ 3b1b 3e3d',
                                    notes: {
                                      0: '▲４四歩と取り込むのが一番厳しい手です。次に４三へ成れば、３二の飛車に当たります。',
                                      1: '△９四歩と様子を見ました。先手の歩がどこまで来ているか、見落としています。',
                                      2: '▲３五歩と打ち、銀に当てます。銀が動けば、守りがさらにばらばらになります。',
                                      3: '△４五銀と、当てられた銀が前へ逃げました。',
                                      4: '▲４三歩成。と金（成った歩で、金と同じ動き）が飛車に当たります。取り返せる駒は近くにいません。',
                                      5: '△１二飛と逃げました。飛車が端に追いやられ、守りにも攻めにも働きません。',
                                      6: '▲３四歩と進めます。３筋にもう一枚と金を作る狙いで、後ろの飛車の道も開きます。',
                                    },
                                    notesEn: {
                                      0: '▲4四歩 is the sharpest move. Its next step, promoting on 4c, will attack the rook on 3b.',
                                      1: '△9四歩 waits and overlooks how far Sente’s pawn has come.',
                                      2: '▲3五歩 is dropped to attack the silver. If it moves, Gote’s defense falls apart further.',
                                      3: '△4五銀 escapes forward.',
                                      4: '▲4三歩成 makes a tokin, a promoted pawn that moves like a gold. It attacks the rook, and nothing nearby can take it.',
                                      5: '△1二飛 runs to the edge, where the rook neither attacks nor defends.',
                                      6: '▲3四歩 pushes on to make a second tokin, and the rook behind gets more room.',
                                    },
                                    asks: {
                                      2: '相手は待っています。３筋に立つ壁の銀を、安い駒でどかせてください。',
                                      4: '銀がいなくなって、進んだ歩を止める駒が減りました。その歩を一番働く形にしてください。',
                                      6: '飛車が端へ逃げました。後ろの飛車に押されている歩を見てください。',
                                    },
                                    asksEn: {
                                      2: 'They are waiting. Push away the silver that forms the wall, using something cheap.',
                                      4: 'With the silver gone, little can stop your advanced pawn. Make it as strong as it can be.',
                                      6: 'Their rook has fled to the edge. Look at the pawn that has your rook behind it.',
                                    },
                                    comment: 'と金が相手の陣地に残り、飛車は端へ追われました。次は▲３三歩成で、と金を二枚にして玉へ近づきます。',
                                    commentEn:
                                      'A tokin sits in Gote’s camp and the rook has been driven to the edge. Next, ▲3三歩成 makes a second tokin and moves toward the king.',
                                  },
                                ],
                              },
                              {
                                kind: 'alt',
                                slip: true,
                                moves: '3d4e 3h3b+ 6d6e 3b4b',
                                notes: {
                                  0: '△同銀と歩を取りました。３筋の壁が、自分から横へ動きました。',
                                  1: '▲３二飛成で飛車を取り、龍（成った飛車）になりました。隣の角にも当たっています。',
                                  2: '△６五歩と反撃しましたが、角が当たられたままです。',
                                  3: '▲同龍で角も取りました。守りの駒がいないので、龍はそのまま残ります。',
                                },
                                notesEn: {
                                  0: '△同銀 takes the pawn, and the wall on the third file has moved aside by itself.',
                                  1: '▲3二飛成 takes the rook and makes a dragon, a promoted rook. It also attacks the bishop beside it.',
                                  2: '△6五歩 tries to counterattack but leaves the bishop under attack.',
                                  3: '▲4二龍 takes the bishop too. Nothing protects it, so the dragon stays safe.',
                                },
                                asks: {
                                  1: '相手の銀が誘いに応じました。飛車どうしの間に何が残っているか見てください。',
                                  3: '相手は別の場所で攻めを始めました。その前に、龍の隣を確かめてください。',
                                },
                                asksEn: {
                                  1: 'Their silver accepted the lure. Look at what is left between the rooks.',
                                  3: 'They started something elsewhere. First, check the square beside your dragon.',
                                },
                                comment: '歩一枚から、飛車と角の両方を取りました。次は持ち駒の飛車を相手の陣地に打ち、龍と二枚で玉を攻めます。',
                                commentEn:
                                  'One pawn has brought in both a rook and a bishop. Next, drop the rook in Gote’s camp and attack the king with rook and dragon.',
                              },
                              {
                                kind: 'alt',
                                slip: true,
                                moves: '4d4e 8h1a+ 2a3c 3h3d',
                                notes: {
                                  0: '△同歩と、歩で取りました。銀の壁は残りますが、４四が空いて先手の角の道が通りました。',
                                  1: '▲１一角成で香を取り、馬（成った角）を作ります。隅を守っている駒はいません。',
                                  2: '△３三桂と逃げました。でも、この桂が飛車と銀の間に入ってしまいました。',
                                  3: '▲３四飛で銀を取りました。相手の飛車の利きは桂で止まるので、取り返されません。',
                                },
                                notesEn: {
                                  0: '△同歩 takes with the pawn. The silver wall remains, but 4d is empty and Sente’s diagonal is open.',
                                  1: '▲1一角成 takes the lance and makes a horse, a promoted bishop. Nothing guards the corner.',
                                  2: '△3三桂 saves the knight but puts it between Gote’s rook and silver.',
                                  3: '▲3四飛 takes the silver. Gote’s rook is blocked by the knight and cannot recapture.',
                                },
                                asks: {
                                  1: '銀は動きませんでしたが、別の道が開きました。遠くにいる自分の駒から線をたどってください。',
                                  3: '桂が動いて、銀を守る線が切れました。いま取れる駒はどれですか。',
                                },
                                asksEn: {
                                  1: 'The silver stayed, but another line opened. Trace it from your piece that stands far away.',
                                  3: 'The knight’s move cut a line of protection. What can you take now?',
                                },
                                comment: '香と銀を得して、馬と飛車が両方働いています。次は▲２一馬で、３二の飛車に当てながら攻めを続けます。',
                                commentEn:
                                  'Sente has won a lance and a silver, and horse and rook are both active. Next, ▲2一馬 attacks the rook on 3b and keeps the pressure on.',
                              },
                            ],
                          },
                          {
                            kind: 'deviation',
                            moves: '2f3e 3d3e 3h3e 3b3e',
                            punishNote: '３五で銀を取り合うと、３筋の駒が全部なくなり、手番の相手が先に飛車を取ります。まず▲４五歩で銀をどかせます。',
                            punishNoteEn:
                              'Trading silvers on 3e empties the file with Gote to move, so Gote takes the rook first. Play ▲4五歩 to move the silver instead.',
                            notes: {
                              0: '▲３五銀と、すぐ銀をぶつけました。飛車が守っているので安全に見えます。',
                              1: '△同銀と取られます。',
                              2: '▲同飛と取り返すと、飛車どうしの間に駒がいなくなりました。',
                              3: '△同飛で飛車を取られました。先手が得たのは銀の交換だけです。',
                            },
                            notesEn: {
                              0: '▲3五銀 offers a silver trade at once. It looks safe because the rook protects it.',
                              1: '△同銀 captures.',
                              2: '▲同飛 recaptures, and now nothing stands between the rooks.',
                              3: '△同飛 takes the rook. All Sente has is an even trade of silvers.',
                            },
                            comment: '飛車を丸ごと損しました。間の駒がなくなった瞬間に、どちらの手番になるかを先に数えます。',
                            commentEn: 'Sente is a whole rook down. Count in advance whose turn it is when the last piece between the rooks disappears.',
                          },
                        ],
                      },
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
