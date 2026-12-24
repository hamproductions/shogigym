export default {
  id: 'shikenbisha-vs-migishiken--41kin',
  title: '四間飛車対右四間飛車：左の金を４一に残して受ける',
  titleEn: 'Fourth File Rook vs Right Fourth File Rook: Keep One Gold Back on 4a',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'ibisha',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '右四間飛車に対する四間飛車の４一金待機・５四銀・１二香という標準的な守備構想を、新ペタショック定跡（MIT）の候補手と照合。馬の移動と角４六の選択を独立した比較枝に構成し、説明を新しく執筆。',
  goalFormation:
    '後手は飛車４二・銀５四・金４一・香１二で、先手の右四間飛車を待つ。角の道が開いて馬を作られても、金を３一へ寄せて桂と飛車を守り、角を４六へ出して反撃する。',
  goalLabel: '金を４一に残して受け、角で攻め返す',
  ideas: [
    {
      ja: '相手の攻めがどこに着くか分からないうちは、金を一枚決めずに残します。大駒が入ってきた場所を見てから動かせば、一手で二つの駒を守れます。',
      en: 'While you cannot see where their attack will land, leave one gold uncommitted. Move it after a big piece has come in, and one step can protect two things.',
    },
    {
      ja: '角道が開けば隅まで成り込まれると分かったら、その前に香を一つ上げます。入られることは防げなくても、取られる駒がなければ損をしません。',
      en: 'When you can see that an open diagonal will let their bishop into your corner, lift the lance beforehand. You cannot keep the bishop out, but with nothing there to take you lose no material.',
    },
    {
      ja: '飛車、銀、桂が一つの筋へ集まってきたら、次は桂が角に当たってきます。攻めの根元の歩をにらめるマスへ逃げれば、受けながら反撃の足がかりになります。',
      en: 'When their rook, silver and knight gather around one file, the knight will hit your bishop next. Retreat to where the bishop looks at the pawn leading the attack, and your defense becomes a threat.',
    },
    {
      ja: '相手の角が馬になって隅に残っている間は、相手の飛車の周りが薄くなっています。歩に支えられた角をそこへ進めれば、飛車で取られても交換で得をします。',
      en: 'While their bishop sits in your corner as a horse, the area around their rook is thinner. Send your bishop in on a square a pawn supports: if the rook takes it, you win the exchange.',
    },
  ],
  goalSfen: 'ln1g1g1n1/1ks2r2l/ppppp2pp/4sppb1/7N1/2P1SPPP1/PP1PP3P/1BK1GR3/LNSG4L b - 1',
  rootComment:
    '先手は飛車を４八、銀を５六に置き、右桂も跳ねて４筋を一気に攻めてきます。後手四間飛車は、美濃に囲いながら左の金を４一に残し、飛車と桂を後で守れるようにして受けます。先手の角が通る斜めの線と、隅にいる香や桂が取られないかに注意してください。',
  rootCommentEn:
    'Sente places the rook on 4h and a silver on 5f, adds the right knight and storms the fourth file. Gote’s Fourth File Rook builds a Mino but keeps the left gold on 4a, where it can later protect the rook and knight. Watch the diagonal of Sente’s bishop and the lance and knight in the corner it points at.',
  line: {
    moves: '2g2f 3c3d 7g7f 4c4d 3i4h 8b4b 4g4f 5a6b 4h4g 6b7b 4g5f 3a3b 2h4h 7b8b 5i6h 7a7b',
    asks: {
      5: '４筋の歩を突きました。相手がそこを攻めてきても困らないように、いちばん強い駒で後ろから支えてください。',
      13: '相手の飛車と銀が４筋に集まりました。あなたの玉を、そこからいちばん遠い場所まで運んでください。',
    },
    asksEn: {
      5: 'You have pushed a pawn on the fourth file. Support it from behind with your strongest piece, so an attack there does not hurt.',
      13: 'Their rook and silver have gathered on the fourth file. Bring your king to the spot farthest away from it.',
    },
    notes: {
      1: '△３四歩で角の道を開けます。角が動けるようになり、あとで３三へ上がって４筋を守れます。',
      3: '△４四歩で角の道を閉じ、角交換を避けます。ただし、この歩は相手の攻めの目標になります。',
      5: '△４二飛で、狙われる４筋へ先に飛車を置きます。',
      7: '△６二玉。戦いが起きる４筋から、玉を離し始めます。',
      9: '△７二玉と、もう一歩４筋から遠ざかります。',
      10: '▲５六銀。歩の後ろから銀が出てきました。次に４五で歩をぶつける準備です。',
      11: '△３二銀。次に４三へ上がれば、４四の歩をすぐ後ろから守れます。',
      12: '▲４八飛で、飛車、銀、歩が４筋に向かいました。右四間飛車という攻めの形です。',
      13: '△８二玉で、４筋からいちばん遠い安全な場所に着きました。',
      15: '△７二銀で玉の横を守ります。左の金は４一に残し、使い道を後で決めます。',
    },
    notesEn: {
      1: '△3四歩 opens the bishop’s line. The bishop can later step up to 3c and help guard the fourth file.',
      3: '△4四歩 closes the line and avoids a bishop trade. But this pawn becomes the target of Sente’s attack.',
      5: '△4二飛 places the rook in advance on the file Sente will attack.',
      7: '△6二玉 starts moving the king away from the fourth file, where the fight will be.',
      9: '△7二玉 takes one more step away from the fourth file.',
      10: '▲5六銀. The silver comes out in front of the pawns and prepares to push a pawn to 4e.',
      11: '△3二銀. From here the silver can step to 4c and guard the pawn on 4d from right behind.',
      12: '▲4八飛 points rook, silver and pawn at the fourth file. This attack is called Right Fourth File Rook.',
      13: '△8二玉 reaches the safe side, as far from the fourth file as possible.',
      15: '△7二銀 guards the king’s side. The left gold stays on 4a so that its job can be decided later.',
    },
    branches: [
      {
        kind: 'main',
        moves: '6h7h 3b4c 3g3f 2b3c 4i5h 4c5d 2i3g 1a1b 3g2e 3c2d',
        asks: {
          1: '先手の攻めは４筋に集まってきます。突いてある歩の守りを一枚増やす手はどれですか？',
          5: '先手は４筋で歩をぶつける準備をしています。ぶつかる場所に利きを増やし、中央の銀にも対抗してください。',
          7: '角の道が開くと、先手の角が隅まで成り込んできます。駒を取られないように、先に備えてください。',
          9: '桂が角に当たってきました。逃げるだけでなく、相手の攻めの先頭にいる歩も狙える場所を探してください。',
        },
        asksEn: {
          1: 'Sente’s attack is gathering on the fourth file. Which move adds another defender to your pawn there?',
          5: 'Sente is preparing to push a pawn into yours on the fourth file. Add control of the square where they will meet, and stand up to the central silver.',
          7: 'If the diagonal opens, Sente’s bishop can promote in the corner. Which move makes sure it wins nothing there?',
          9: 'The knight attacks your bishop. Look for a retreat that also aims at the pawn leading Sente’s attack.',
        },
        notes: {
          1: '△４三銀で４四の歩を守り、中央へ出る準備もします。金が４一にいるため、飛車の下にも守りが残っています。',
          3: '△３三角は４四の歩をもう一枚で守り、２四へ逃げる道も用意した形です。',
          5: '△５四銀で４五と６五に利かせます。▲４五歩に△同歩と取った後も、銀がその歩を支えられます。',
          6: '▲３七桂は、次に▲２五桂や▲４五歩で一気に攻める準備です。',
          7: '△１二香で１一を空けます。角に▲１一角成と入られても、香をただで取られません。',
          8: '▲２五桂は角に当て、１三への成り込みも見る手です。',
          9: '△２四角で当たりを外し、４六の歩をにらみます。２三の歩に守られ、１三にも利いています。',
        },
        notesEn: {
          1: '△4三銀 guards the pawn on 4d and prepares to enter the center. The gold on 4a still protects the rook from below.',
          3: '△3三角 gives the pawn on 4d another defender and can later step to 2d.',
          5: '△5四銀 covers 4e and 6e. After ▲4五歩 △同歩 the silver can support the new pawn.',
          6: '▲3七桂 prepares a quick attack with ▲2五桂 or ▲4五歩.',
          7: '△1二香 clears 1a, so ▲1一角成 will not win the lance.',
          8: '▲2五桂 attacks the bishop and also eyes a promotion on 1c.',
          9: '△2四角 escapes and aims at the pawn on 4f. The pawn on 2c protects the bishop, which also covers 1c.',
        },
        comment: '後手の守りがそろいました。銀と飛車が４五を見張り、金は４一で待っています。先手がどこから攻めてくるかを見て、その場所に合わせて受けます。',
        commentEn: 'Gote’s defense is ready. The silver and rook watch 4e, and the gold waits on 4a. See where Sente attacks, then answer in that place.',
        branches: [
          {
            kind: 'main',
            moves: '4f4e 4d4e',
            asks: { 1: '取れば先手の角の道が開きます。隅の備えができていることを踏まえて、どう応じますか？' },
            asksEn: { 1: 'Capturing opens Sente’s bishop line. Given your preparation in the corner, how do you respond?' },
            notes: {
              0: '▲４五歩が右四間飛車の仕掛けです。４四の歩が動けば、８八の角が隅まで届きます。',
              1: '△同歩で歩を得ます。４四が空いて角に入られますが、香は１二へ逃がしてあります。',
            },
            notesEn: {
              0: '▲4五歩 is the main break. Once the pawn on 4d moves, the bishop on 8h reaches the corner.',
              1: '△同歩 wins a pawn. It clears 4d for the bishop, but the lance has already moved to 1b.',
            },
            branches: [
              {
                kind: 'main',
                moves: '8h1a+',
                notes: { 0: '▲１一角成と馬を作り、２一の桂に当てました。香は１二へ逃げていたので取れていません。' },
                notesEn: { 0: '▲1一角成 makes a horse and attacks the knight on 2a. The lance had already moved to 1b, so nothing was taken.' },
                branches: [
                  {
                    kind: 'main',
                    moves: '4a3a',
                    asks: { 0: '馬が２一の桂を狙っています。残しておいた駒で、桂と飛車を一緒に守ってください。' },
                    asksEn: { 0: 'The horse is attacking the knight on 2a. Use the piece you kept in reserve to protect both the knight and the rook.' },
                    notes: { 0: '△３一金で桂と飛車を守ります。金を４一に残していたから、一手で両方に届きました。' },
                    notesEn: { 0: '△3一金 protects the knight and the rook. Keeping the gold on 4a made this double defense possible in one move.' },
                    branches: [
                      {
                        kind: 'main',
                        moves: '9g9f 2d4f',
                        asks: { 1: '馬が隅へ行き、相手の飛車の周りが薄くなりました。前へ出た歩を支えにして、飛車の通り道をふさぎながら攻め返してください。' },
                        asksEn: {
                          1: 'The horse sits in the corner, and the area around Sente’s rook is thin. Use your advanced pawn as support, block the rook’s path and strike back.',
                        },
                        notes: {
                          0: '▲９六歩は玉の逃げ道を作る手です。馬の攻めが止まったので、後手に反撃の手番が回りました。',
                          1: '△４六角は飛車の目の前に出て通り道をふさぎ、斜めの先で１九の香を狙います。４五の歩に守られているので、取られても取り返せます。',
                        },
                        notesEn: {
                          0: '▲9六歩 gives the king an escape square. The horse’s attack has been stopped, so it is Gote’s turn to hit back.',
                          1: '△4六角 stands in front of the rook and also attacks the lance on 1i. The pawn on 4e protects the bishop, so it can be avenged if taken.',
                        },
                        branches: [
                          {
                            kind: 'main',
                            moves: '4h4f 4e4f',
                            asks: { 1: '角を飛車で取られました。支えにしていた駒を使って取り返してください。' },
                            asksEn: { 1: 'The rook has taken your bishop. Recapture with the piece that was supporting it.' },
                            notes: {
                              0: '▲同飛と角を取りました。そのかわり、飛車が歩の目の前に出ています。',
                              1: '△同歩で飛車を取りました。歩は４六まで進み、先手陣のすぐ近くに残ります。',
                            },
                            notesEn: {
                              0: '▲同飛 takes the bishop, but the rook now stands right in front of a pawn.',
                              1: '△同歩 captures the rook. The pawn is now on 4f, very close to Sente’s camp.',
                            },
                            comment:
                              '角を渡して飛車を取りました。飛車のほうが価値の高い駒です。次は△４七歩成で５八の金に当てる手や、持った飛車を敵陣に打つ手を狙います。',
                            commentEn:
                              'Gote gave a bishop and got a rook, the more valuable piece. Next, look at △4七歩成, which attacks the gold on 5h, or drop the rook in Sente’s camp.',
                          },
                          {
                            kind: 'alt',
                            slip: true,
                            moves: '4h3h 4f1i+ 3f3e 1i2i 3h3f',
                            asks: {
                              1: '飛車には逃げられました。角の斜めの先には、まだ取れる駒があります。',
                              3: '馬は強い駒です。隅で休ませず、もう一度相手の飛車を追ってください。',
                            },
                            asksEn: {
                              1: 'The rook got away, but the diagonal still leads to something you can take.',
                              3: 'A horse is a strong piece. Do not let it rest in the corner: chase the rook once more.',
                            },
                            notes: {
                              0: '▲３八飛は交換を避ける手ですが、１九の香は角に狙われたままです。',
                              1: '△１九角成と香を取り、馬も作りました。馬は角の動きに、縦と横の一マスが加わった駒です。',
                              2: '▲３五歩は、３筋の歩をぶつけて攻めを続ける手です。',
                              3: '△２九馬と寄り、３八の飛車に当てます。飛車を逃げさせている間、先手は攻められません。',
                              4: '▲３六飛と逃げました。',
                            },
                            notesEn: {
                              0: '▲3八飛 avoids the exchange, but the lance on 1i is still attacked by the bishop.',
                              1: '△1九角成 takes the lance and makes a horse, a bishop that can also step one square straight in any direction.',
                              2: '▲3五歩 pushes a pawn on the third file to keep attacking.',
                              3: '△2九馬 steps over to attack the rook on 3h. While the rook runs, Sente cannot attack.',
                              4: '▲3六飛 runs away.',
                            },
                            comment: '香と歩を得して、馬もできました。１一の先手の馬は、金に止められて何も取れていません。次は持った香も使って飛車を追います。',
                            commentEn:
                              'Gote is a lance and a pawn ahead with a horse. Sente’s horse on 1a is held by the gold and has taken nothing. Next, use the lance in hand to chase the rook as well.',
                          },
                        ],
                      },
                      {
                        kind: 'alt',
                        slip: true,
                        moves: '1a2a 3a2a N*6f 2a3b 6f5d 5c5d',
                        asks: {
                          1: '相手の馬が駒を取りに来ました。守りの駒が働くところです。',
                          3: '桂が銀に当たっています。銀には取り返す歩がいます。隅へ離れた駒を、大事な駒のそばへ戻してください。',
                        },
                        asksEn: {
                          1: 'The horse has come to take a piece. This is what your defender was waiting for.',
                          3: 'A knight attacks your silver, but a pawn can recapture there. Bring the piece that went to the corner back beside something important.',
                        },
                        notes: {
                          0: '▲２一馬。桂を取りましたが、そこは３一の金が見張っている場所です。',
                          1: '△同金と馬を取ります。桂を渡して、角を手に入れました。',
                          2: '▲６六桂と打ち、５四の銀に当ててきました。',
                          3: '△３二金。隅へ離れた金を、飛車のそばへ戻します。',
                          4: '▲５四桂と銀を取りました。',
                          5: '△同歩で桂を取り返します。後手の持ち駒は角と桂と歩になりました。',
                        },
                        notesEn: {
                          0: '▲2一馬 takes the knight, but the gold on 3a is watching that square.',
                          1: '△同金 takes the horse. Gote gave a knight and got a bishop.',
                          2: '▲6六桂 is dropped to attack the silver on 5d.',
                          3: '△3二金 brings the gold back from the corner to the rook’s side.',
                          4: '▲5四桂 takes the silver.',
                          5: '△同歩 takes the knight back. Gote now holds a bishop, a knight and a pawn.',
                        },
                        comment:
                          '渡したのは銀と桂、取ったのは角と桂です。差し引き、銀一枚で角を手に入れました。先手の角がいなくなったので、隅を心配する必要もありません。',
                        commentEn:
                          'Gote gave a silver and a knight and got a bishop and a knight. In short, a silver paid for a bishop. With Sente’s bishop gone, the corner is no longer a worry.',
                      },
                    ],
                  },
                  {
                    kind: 'deviation',
                    moves: '4a5b 1a2a',
                    punishNote: '金を玉の側へ動かすと、２一の桂を守る駒がなくなります。▲２一馬とただで取られ、馬は次に１二の香も狙います。',
                    punishNoteEn:
                      'With the gold gone to the king’s side, nothing guards the knight on 2a. ▲2一馬 takes it for free, and the horse eyes the lance on 1b next.',
                    notes: {
                      0: '△５二金。玉を固めたくなる手ですが、馬に狙われた桂から離れてしまいます。',
                      1: '▲２一馬で桂を取られました。取り返せる駒がいません。',
                    },
                    notesEn: {
                      0: '△5二金. Strengthening the castle is tempting, but it steps away from the knight under attack.',
                      1: '▲2一馬 takes the knight, and nothing can recapture.',
                    },
                    comment: '桂をただで損しました。守りの金は、相手の馬や龍が入ってから、狙われた駒の側へ動かします。',
                    commentEn:
                      'Gote lost a knight for nothing. Move the reserve gold only after a horse or dragon comes in, and move it toward the piece under attack.',
                  },
                ],
              },
              {
                kind: 'alt',
                slip: [0, 2],
                moves: '5f4e 5d4e 4h4e 4b4e 8h1a+ 4e4i+',
                asks: {
                  1: '先手は銀で歩を取ってきました。４筋に利いているあなたの駒を数えて、応じてください。',
                  5: '４筋から先手の駒がなくなりました。いちばん強い駒を、一気に働かせてください。',
                },
                asksEn: {
                  1: 'Sente took the pawn with the silver. Count your pieces that reach the fourth file, then answer.',
                  5: 'Sente has no pieces left on the fourth file. Put your strongest piece to work at once.',
                },
                notes: {
                  0: '▲４五銀。角を成る前に、銀で歩を取ってきました。',
                  1: '△同銀と取ります。５四へ出ておいた銀がここで働きました。',
                  2: '▲同飛と銀を取り返しました。',
                  3: '△同飛。最後に取ったのは後手の飛車です。後ろから支えていた駒が、いちばん高い駒を取りました。',
                  4: '▲１一角成と馬を作り、２一の桂を狙います。',
                  5: '△４九飛成と、がら空きの４筋を通って龍になりました。龍は飛車が成った、いちばん強い駒です。',
                },
                notesEn: {
                  0: '▲4五銀 takes the pawn with the silver before the bishop promotes.',
                  1: '△同銀 takes it. The silver placed on 5d does its job here.',
                  2: '▲同飛 takes the silver back.',
                  3: '△同飛. Gote’s rook makes the last capture. The piece supporting from behind won the most valuable piece.',
                  4: '▲1一角成 makes a horse and goes after the knight on 2a.',
                  5: '△4九飛成 runs down the empty fourth file and becomes a dragon, a promoted rook and the strongest piece on the board.',
                },
                comment: '銀と銀を交換し、飛車を一枚得しました。龍もできています。次は△１九龍と香を取ったり、持った飛車も打って玉に迫ります。',
                commentEn:
                  'The silvers were traded, and Gote is a whole rook ahead with a dragon on the board. Next, take the lance with △1九龍 or drop the second rook and close in on the king.',
              },
            ],
          },
          {
            kind: 'alt',
            slip: [0, 4],
            moves: '2e1c+ 1b1c 2f2e 2d1e 1g1f 1e4h+ 5h4h',
            asks: {
              1: '桂が飛び込んできました。桂を取り、２四の角も守られたままにしてください。',
              3: '歩が角に当たっています。相手の歩が一つ動いて、新しい斜めの道が開きました。その道に角を置いてください。',
              5: 'また歩で角を追われました。逃げる前に、角の斜めの先に何があるかを見てください。',
            },
            asksEn: {
              1: 'The knight has jumped in. Take it, and keep the bishop on 2d protected.',
              3: 'A pawn attacks your bishop. One of their pawns has moved, and a new diagonal is open. Put your bishop on it.',
              5: 'Another pawn chases your bishop. Before you retreat, look what stands at the end of its diagonal.',
            },
            notes: {
              0: '▲１三桂成。桂を捨てて、端から破ろうとしてきました。',
              1: '△同香と取ります。歩一枚を渡して、桂を手に入れました。',
              2: '▲２五歩。桂がいなくなったので、歩で角を追えるようになりました。',
              3: '△１五角と逃げます。２六の歩が動いたので、角の先に４八の飛車が見えます。',
              4: '▲１六歩と、もう一度角を追いました。けれども、飛車が狙われているのを見落としています。',
              5: '△４八角成で飛車を取りました。',
              6: '▲同金と馬を取り返します。',
            },
            notesEn: {
              0: '▲1三桂成 gives up the knight to break through on the edge.',
              1: '△同香 takes it. Gote gave one pawn for a knight.',
              2: '▲2五歩. With the knight gone, a pawn can chase the bishop.',
              3: '△1五角 steps away. The pawn has left 2f, so the bishop now looks straight at the rook on 4h.',
              4: '▲1六歩 chases the bishop again but misses the threat to the rook.',
              5: '△4八角成 captures the rook.',
              6: '▲同金 takes the horse back.',
            },
            comment: '後手は桂を取り、さらに角と飛車を交換しました。次は△２九飛と打ち、桂がいなくなった場所から攻めます。',
            commentEn: 'Gote won a knight and then traded the bishop for the rook. Next, drop the rook with △2九飛, on the square the knight left empty.',
          },
        ],
      },
      {
        kind: 'alt',
        moves: '4f4e',
        notes: { 0: '▲４五歩。後手の守りがそろう前に、早くも仕掛けてきました。' },
        notesEn: { 0: '▲4五歩. Sente attacks early, before Gote’s defense is ready.' },
        branches: [
          {
            kind: 'main',
            slip: [5],
            moves: '3b4c 4e4d 4c4d 5f4e P*4g 4e4d 4g4h+ 4i4h 2b4d',
            asks: {
              0: '歩がぶつかりました。あなたの角には、まだ守りの駒がいません。角の道を閉じたまま受けてください。',
              4: '銀がぶつかりました。銀を逃がす前に、相手のいちばん強い駒を、安い駒で攻められないか探してください。',
              8: 'と金は取り返されましたが、あなたの駒を取った銀が残っています。角の道が開いていることに注目してください。',
            },
            asksEn: {
              0: 'The pawns meet. Nothing protects your bishop yet, so defend while keeping the bishop line closed.',
              4: 'The silvers clash. Before you move yours away, see if a cheap piece can attack their strongest one.',
              8: 'They took your promoted pawn, but the silver that captured yours is still there. Notice that your bishop’s line is open.',
            },
            notes: {
              0: '△４三銀と４四の歩を守ります。歩を取らないので、角の道は閉じたままです。',
              1: '▲４四歩と取り込みました。',
              2: '△同銀と取り返します。銀の後ろでは、４二の飛車も支えています。',
              3: '▲４五銀と、後手の銀にぶつけてきました。',
              4: '△４七歩。銀を逃がさず、飛車の目の前に歩を打ちます。次は△４八歩成と飛車を取れます。',
              5: '▲４四銀と銀を取りました。けれども、飛車が取られるのを見落としています。',
              6: '△４八歩成で飛車を取りました。歩一枚で、いちばん高い駒を取れました。',
              7: '▲同金と、と金を取り返します。',
              8: '△４四角で銀も取り返しました。',
            },
            notesEn: {
              0: '△4三銀 guards the pawn on 4d. Because Gote does not capture, the bishop line stays closed.',
              1: '▲4四歩 takes the pawn.',
              2: '△同銀 takes back. Behind the silver, the rook on 4b gives support.',
              3: '▲4五銀 pushes a silver right into Gote’s silver.',
              4: '△4七歩. Instead of moving the silver away, Gote drops a pawn in front of the rook. Next, △4八歩成 would take the rook.',
              5: '▲4四銀 takes the silver but misses that the rook is lost.',
              6: '△4八歩成 captures the rook. One pawn won the most valuable piece.',
              7: '▲同金 takes the promoted pawn.',
              8: '△4四角 takes the silver back too.',
            },
            comment: '銀どうしは交換になり、後手は歩一枚で飛車を取りました。▲４四角には△同飛と取り返せます。次は持った飛車を敵陣に打ちます。',
            commentEn: 'The silvers were traded, and a single pawn won a rook. If ▲4四角, Gote’s rook takes back. Next, drop the rook in Sente’s camp.',
          },
          {
            kind: 'deviation',
            moves: '4d4e 8h2b+',
            punishNote: '歩を取ると角どうしの道が開きます。２二の角には守りの駒がいないので、▲２二角成とただで取られます。',
            punishNoteEn: 'Taking the pawn opens the line between the bishops. Nothing protects the bishop on 2b, so ▲2二角成 takes it for free.',
            notes: {
              0: '△４五同歩。ただの歩に見えますが、角の道を閉じていた歩が動いてしまいました。',
              1: '▲２二角成で角を取られました。取り返せる駒がいません。',
            },
            notesEn: {
              0: '△4五同歩. The pawn looks free, but the pawn that closed the bishop line has moved.',
              1: '▲2二角成 takes the bishop, and nothing can recapture.',
            },
            comment: '角を一枚ただで損しました。△３三角と上がって桂や銀で支えるまでは、４四の歩を動かさないで受けます。',
            commentEn: 'Gote lost a bishop for nothing. Until the bishop stands on 3c with support behind it, defend without moving the pawn on 4d.',
          },
        ],
      },
    ],
  },
}
