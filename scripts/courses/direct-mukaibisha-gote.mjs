export default {
  id: 'direct-mukaibisha--gote',
  title: '後手ダイレクト向かい飛車：打たれた角を押し込める',
  titleEn: 'Gote Direct Opposing Rook: Box In the Dropped Bishop',
  myStrategy: 'mukaibisha',
  opponentStrategy: 'ibisha',
  mySide: 'gote',
  userSide: 'gote',
  source:
    'ダイレクト向かい飛車の基本配置をもとに、やねうら王の新ペタショック定跡（MIT）の候補手とエンジン検証で手順を構成。解説はこのアプリのために書き下ろし。',
  goalFormation:
    '後手は飛車を２二へ回して先手の飛車と向かい合い、角を打たれても３三の角と桂で受けた。玉は７二、銀は８三と４二にいる。５五と４五の歩で先手の角を６七に押し込め、自分の角は持ち駒に残した。歩は先手が一枚多い。',
  goalLabel: '相手の角を押し込め、自分の角は持ち駒に残す',
  ideas: [
    {
      ja: '遠くへ打たれた角が飛車を狙ったら、飛車を逃がさず、桂が守るマスへ自分の角を打って間に入れます。相手の角に当て返せて、交換になれば桂が前へ出ます。',
      en: 'When a bishop dropped far away hits your rook, do not run. Drop your own bishop in between, on a square your knight guards: it hits back, and if they trade, your knight develops with the recapture.',
    },
    {
      ja: '相手の角が離れた歩を一枚取りに来たら、その歩にこだわらず、銀と玉を動かします。角は取って戻るまでに何手も使うので、その間に形で先へ進めます。',
      en: 'When their bishop goes after one loose pawn, let it go and develop your silver and king. The bishop needs several moves to grab the pawn and get home, and you spend those moves on your position.',
    },
    {
      ja: '角を持ち合ったら、相手は駒のいなくなった場所を探しています。飛車を振ったら、元いた側へすぐ銀を一枚上げておくと、角を打ち込む隙がなくなります。',
      en: 'With bishops in hand, they look for the area a piece has left behind. After swinging your rook, send a silver to its old side at once, and that landing spot is gone.',
    },
    {
      ja: '玉が移った筋で相手の歩が伸びてきたら、攻める場所を玉の近くへ変えた合図です。飛車側の攻めを一手止めて、先にその筋を守ります。玉のそばを破られると、反対側の得では足りません。',
      en: 'When their pawn starts moving on the file where your king now stands, the attack has changed sides. Pause your own play and guard that file first: gains on the far side do not make up for a hole beside the king.',
    },
  ],
  goalSfen: 'ln1g4l/2k2sgr1/1spp2npp/pp7/2P1pp1P1/P2P2P2/1PSBPP2P/4GS1R1/LN1GK2NL b Pb 1',
  rootComment:
    '相手の飛車の正面に、自分の飛車を置く戦法です。まず自分から角を交換して２二を空け、そこへ飛車を一手で動かします。相手が２筋の歩をぶつけてくると、飛車どうしの取り合いになります。おたがいに角を持っているので、守りのない駒と、飛車がいなくなった８筋に気をつけてください。',
  rootCommentEn:
    'This strategy puts Gote’s rook right in front of Sente’s rook. First Gote trades bishops to empty 2b, then swings the rook there in one move. If Sente starts a pawn trade on the second file, the two rooks meet. Both sides hold a bishop, so watch for pieces without protection and for the eighth file, which the rook has left.',
  line: {
    moves: '7g7f 3c3d 2g2f 8c8d 2f2e 2b8h+ 7i8h 8b2b',
    asks: {
      5: '飛車を動かしたい場所に、自分の駒がいます。相手にも一手使わせながら、そこを空けてください。',
      7: '先手は２筋の歩をぶつけて、飛車を前へ出すつもりです。飛車が出てきたら取れるように、正面から迎えてください。',
    },
    asksEn: {
      5: 'One of your own pieces stands where your rook wants to go. Clear that square in a way that also costs Sente a move.',
      7: 'Sente wants to trade pawns on the second file and bring the rook forward. Meet it head-on, so that you can take the rook if it comes.',
    },
    notes: {
      0: '▲７六歩。角の前を開けました。',
      1: '△３四歩。後手も角の前を開けます。この戦法では自分から角を交換するので、まず通り道が必要です。',
      2: '▲２六歩。飛車の前の歩を進め、２筋から攻める準備です。',
      3: '△８四歩。８筋で戦うように見せて、飛車の本当の行き先を隠しています。ただし８三が空くので、あとで銀を上げて埋めます。',
      4: '▲２五歩。次に▲２四歩とぶつけ、飛車を前へ出すつもりです。',
      5: '△８八角成。角を交換して、飛車が入る２二を空けます。先手は取り返すのに一手使うので、次の手ですぐ飛車を動かせます。',
      6: '▲同銀。双方が角を持ちました。ここからは、空いた場所に角を打たれないかを毎回見ます。',
      7: '△２二飛。先手の飛車の正面に置きました。▲２四歩△同歩▲同飛と来たら、△同飛で飛車を取れます。',
    },
    notesEn: {
      0: '▲7六歩 opens the bishop’s path.',
      1: '△3四歩 opens Gote’s path too. This strategy starts with a bishop trade, so the way has to be clear first.',
      2: '▲2六歩 prepares an attack with the rook on the second file.',
      3: '△8四歩 looks like play on the eighth file and hides where the rook is going. It leaves 8c empty, so a silver will have to cover it later.',
      4: '▲2五歩 plans ▲2四歩 next, to bring the rook forward.',
      5: '△8八角成 trades bishops and empties 2b for the rook. Sente must spend a move taking back, so the rook can swing on the next move.',
      6: '▲同銀. Both sides now hold a bishop. From here on, check every move whether an empty square invites a drop.',
      7: '△2二飛 stands right in front of Sente’s rook. After ▲2四歩 △同歩 ▲同飛, Gote plays △同飛 and takes the rook.',
    },
    branches: [
      {
        kind: 'main',
        moves: '8h7g',
        notes: {
          0: '▲７七銀。６六へ角を打つ準備です。８三が空いている今なら、すぐ▲８三角と打つほうが厳しい攻めでした。',
        },
        notesEn: {
          0: '▲7七銀 prepares a bishop drop on 6f. While 8c is still empty, dropping it there at once was the stronger attack.',
        },
        branches: [
          {
            kind: 'main',
            moves: '7a8b B*6f',
            asks: {
              0: '相手は角を持っています。飛車がいたマスへ別の駒を入れて、打ち込まれやすくなった側を守ってください。',
            },
            asksEn: {
              0: 'Sente has a bishop in hand. Move another piece to the square your rook left and guard that side against a drop.',
            },
            notes: {
              0: '△８二銀。空いていた８三を、すぐ銀で守ります。飛車がいなくなった側に角を打ち込まれる心配が減りました。',
              1: '▲６六角。斜めの先に２二の飛車と８四の歩があり、二つを同時に狙っています。',
            },
            notesEn: {
              0: '△8二銀 guards the empty square 8c at once. The side the rook left is no longer an easy place to drop a bishop.',
              1: '▲6六角 attacks two things at once along its diagonals: the rook on 2b and the pawn on 8d.',
            },
            branches: [
              {
                kind: 'main',
                moves: 'B*3c',
                asks: {
                  0: '角が、飛車と歩を同時に狙っています。飛車は動かさずに、斜めの道をふさいで当て返してください。',
                },
                asksEn: {
                  0: 'The bishop attacks your rook and a pawn. Do not move the rook. Block the line with something that attacks back.',
                },
                notes: {
                  0: '△３三角。飛車への道をふさぎ、６六の角にも当て返します。３三は桂が守っているので、取られても取り返せます。',
                },
                notesEn: {
                  0: '△3三角 blocks the line to the rook and attacks the bishop on 6f in return. The knight guards 3c, so Gote can take back.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '6f3c 2a3c 9g9f 9c9d B*5f 3a4b 5f3d 5a6b 3d5f',
                    asks: {
                      1: '角を取られて王手です。取り返した駒が、次に相手の歩を狙えるようにしてください。',
                      5: '離れた歩が角に狙われました。歩はあきらめて、３三の桂を支える駒を中央側へ上げてください。',
                    },
                    asksEn: {
                      1: 'Your bishop was taken with check. Take back with a piece that will then aim at one of Sente’s pawns.',
                      5: 'The bishop attacks a lonely pawn. Let it go, and support your knight on 3c with a piece that steps up toward the center.',
                    },
                    notes: {
                      0: '▲同角不成。角を取り、４二が空いているので５一の玉への王手にもなりました。すぐ取り返されるので、成らなくても同じです。',
                      1: '△同桂。王手の角を取り返し、桂が前へ出ました。次は２五の歩を狙える位置です。',
                      2: '▲９六歩。端の歩を突いて、後手の出方を見ました。',
                      3: '△９四歩。端の歩には端の歩で応じます。▲９五歩まで伸ばされると、玉がそちらへ寄ったときに狭くなります。',
                      4: '▲５六角。もう一枚の角を打ち、守りのない３四の歩を狙います。',
                      5: '△４二銀。歩は取らせて、３三の桂を守ります。角が歩を取って帰る間に、後手は二手進められます。',
                      6: '▲３四角。歩を一枚取りました。でも、この角は安全な場所へ戻る手も必要です。',
                      7: '△６二玉。角が動いている間に、玉を２筋の戦いから遠ざけます。',
                      8: '▲５六角。角が戻りました。今度は斜めの先に２三の歩があります。',
                    },
                    notesEn: {
                      0: '▲同角不成 takes the bishop and checks the king on 5a through the empty square 4b. Gote takes back at once, so promoting would change nothing.',
                      1: '△同桂 removes the checking bishop and brings the knight forward, where it aims at the pawn on 2e.',
                      2: '▲9六歩 pushes the edge pawn and waits to see what Gote does.',
                      3: '△9四歩 answers on the edge. If Sente gets ▲9五歩 as well, Gote’s king will be cramped when it moves to that side.',
                      4: '▲5六角 drops the other bishop and aims at the pawn on 3d, which has no protection.',
                      5: '△4二銀 lets the pawn go and protects the knight on 3c. While the bishop takes the pawn and comes home, Gote gets two moves.',
                      6: '▲3四角 wins a pawn, but the bishop still needs another move to get back to safety.',
                      7: '△6二玉 uses that time to move the king away from the second file.',
                      8: '▲5六角 brings the bishop back. Its diagonal now points at the pawn on 2c.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '4a3b',
                        asks: {
                          0: '角の斜めの先に、飛車だけが守っている歩があります。攻めが重なっても受けきれるように、守りを一枚足してください。',
                        },
                        asksEn: {
                          0: 'The bishop aims at a pawn that only your rook protects. Add a defender before more attackers join in.',
                        },
                        notes: {
                          0: '△３二金。２三の歩を飛車と金の二枚で守ります。▲２四歩から攻められても、守りの数で負けなくなりました。',
                        },
                        notesEn: {
                          0: '△3二金 gives the pawn on 2c a second protector. If Sente attacks with ▲2四歩, Gote now has enough defenders.',
                        },
                        branches: [
                          {
                            kind: 'main',
                            moves: '6g6f 5c5d 3i4h 6b7b 7f7e 8b8c 4i5h 5d5e 5f6g 4c4d 3g3f 4d4e',
                            asks: {
                              1: '相手の角は真ん中にいるままです。次の手で追い払えるように、いちばん安い駒で準備してください。',
                              3: 'いちばん大事な駒が、まだ戦いの場所に近いままです。自分の銀のそばまで、もう一歩逃がしてください。',
                              5: '相手の歩が、玉のいる筋で伸びてきました。反撃を急がず、先にその筋へ利きを足してください。',
                              7: '玉のまわりは落ち着きました。前に準備しておいた手で、真ん中の強い駒を追い払ってください。',
                              9: '下がった角は、まだ斜めの道からこちらをにらんでいます。その道をふさぐ準備をしてください。',
                              11: '準備ができました。相手の強い駒が出てくる道を閉じてください。',
                            },
                            asksEn: {
                              1: 'Sente’s bishop is still in the middle. Use your cheapest piece to get ready to chase it away.',
                              3: 'Your most precious piece is still close to the fight. Take it one more step, next to your own silver.',
                              5: 'Their pawn is advancing on the file of your king. Do not rush your own attack. First add control on that file.',
                              7: 'The area around your king is calm now. Use the move you prepared to chase the strong piece out of the middle.',
                              9: 'The bishop stepped back, but it still looks at you along its diagonal. Prepare to block that line.',
                              11: 'You are ready. Close the road that lets their strong piece come out again.',
                            },
                            notes: {
                              0: '▲６六歩。角が６七へ下がれる道を作りました。',
                              1: '△５四歩。次に△５五歩と突けば、５六の角に当たります。歩一枚で角を動かせれば、また手を得します。',
                              2: '▲４八銀。飛車のそばを守り、玉を囲う準備をしました。',
                              3: '△７二玉。玉を真ん中からもう一歩遠ざけ、８二の銀のそばに入れます。',
                              4: '▲７五歩。玉が入った７筋へ歩を伸ばしました。次は▲７四歩とぶつけるつもりです。',
                              5: '△８三銀。７四に利かせて、▲７四歩の攻めに備えます。反撃より先に、玉のいる筋を守ります。',
                              6: '▲５八金。真ん中を固めました。',
                              7: '△５五歩。玉のそばが落ち着いたので、用意しておいた歩で角を追います。',
                              8: '▲６七角。角が自分の陣へ下がりました。斜めの先には、まだ２三の歩が見えています。',
                              9: '△４四歩。次に△４五歩と伸ばして、角が戻ってくる斜めの道をふさぐ準備です。',
                              10: '▲３六歩。桂が出る場所を空けました。',
                              11: '△４五歩。角の道を閉じました。先手の角は自陣で動きにくく、後手の角は持ち駒なので好きな場所に打てます。',
                            },
                            notesEn: {
                              0: '▲6六歩 opens a way back to 6g for the bishop.',
                              1: '△5四歩 prepares △5五歩, which would attack the bishop on 5f. Moving a bishop with one pawn gains time again.',
                              2: '▲4八銀 guards the area near the rook and prepares to castle.',
                              3: '△7二玉 takes the king one step farther from the center, next to the silver on 8b.',
                              4: '▲7五歩 advances on the file the king has entered. The next idea is ▲7四歩, running into Gote’s pawn.',
                              5: '△8三銀 covers 7d against ▲7四歩. The king’s file comes before any counterattack.',
                              6: '▲5八金 strengthens the center.',
                              7: '△5五歩. The king’s side is calm now, so the prepared pawn chases the bishop.',
                              8: '▲6七角 goes back into Sente’s camp. Its diagonal still points at the pawn on 2c.',
                              9: '△4四歩 prepares △4五歩, which will shut the diagonal the bishop wants to use again.',
                              10: '▲3六歩 makes room for the knight.',
                              11: '△4五歩 closes the diagonal. Sente’s bishop has little room at home, while Gote’s bishop is in hand and can be dropped anywhere.',
                            },
                            comment:
                              '先手は歩を一枚得していますが、角が６七で窮屈です。後手は真ん中に歩を並べ、角をいつでも打てます。次は３二の金を４三へ上げて、４筋の守りを厚くします。',
                            commentEn:
                              'Sente is a pawn ahead, but the bishop is cramped on 6g. Gote has a wall of pawns in the center and a bishop ready to drop. Next, bring the gold from 3b to 4c to strengthen the fourth file.',
                          },
                          {
                            kind: 'alt',
                            slip: true,
                            moves: '2e2d 2c2d P*2c 3b2c 5f2c+ 2b2c',
                            asks: {
                              1: '歩がぶつかりました。相手の飛車が出てきたらどうなるかを考えて、応じてください。',
                              3: '強い駒のすぐ前に歩を打たれました。このマスに利いている駒を、おたがいに何枚ずつあるか数えてから取ってください。',
                              5: '角で突っ込んできました。数えたとおりに、最後まで取り返してください。',
                            },
                            asksEn: {
                              1: 'A pawn has run into yours. Think about what happens if their rook comes forward, then answer.',
                              3: 'A pawn was dropped right in front of a strong piece. Count how many pieces each side has aimed at that square, then take.',
                              5: 'The bishop has crashed in. You have counted, so finish the exchange.',
                            },
                            notes: {
                              0: '▲２四歩。金が守りについたのに、構わず２筋を攻めてきました。',
                              1: '△同歩。歩で取ります。▲同飛と出てくれば、△同飛で飛車を取れます。',
                              2: '▲２三歩。飛車の頭に歩を打ち込みました。５六の角がこの歩を後ろから支えています。',
                              3: '△同金。２三に利いているのは、先手が角一枚、後手が金と飛車の二枚です。数で勝っているので取れます。',
                              4: '▲同角成。角を渡して金を取ってきました。',
                              5: '△同飛。飛車で取り返します。金一枚と引き換えに、角が手に入りました。',
                            },
                            notesEn: {
                              0: '▲2四歩 attacks the second file even though the gold already guards it.',
                              1: '△同歩 takes with the pawn. If ▲同飛, then △同飛 wins the rook.',
                              2: '▲2三歩 drops a pawn right in front of the rook. The bishop on 5f supports it from behind.',
                              3: '△同金. Sente has one piece aimed at 2c, the bishop. Gote has two, the gold and the rook. Two against one, so Gote can take.',
                              4: '▲同角成 gives up the bishop for the gold.',
                              5: '△同飛 takes back with the rook. Gote gave a gold and won a bishop.',
                            },
                            comment: '金を渡して角を取ったので、後手の得です。持ち駒の角は二枚になりました。次は△２五歩と伸ばし、２筋から攻め返します。',
                            commentEn:
                              'Gote gave a gold and won a bishop, a good trade, and now holds two bishops. Next, push △2五歩 and strike back on the second file.',
                          },
                        ],
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    moves: '6f8d 3a4b 8d6f 5a6b',
                    asks: {
                      1: '離れた歩を取られました。歩は追わず、角が留守の間に、３三の角を支える駒を中央側へ上げてください。',
                      3: '相手の角は、出て帰るだけで二手を使いました。もらった時間で、いちばん大事な駒を戦いの場所から離してください。',
                    },
                    asksEn: {
                      1: 'A lonely pawn was taken. Do not chase it. While the bishop is away, support your own bishop on 3c with a piece that steps up toward the center.',
                      3: 'The bishop spent two moves going out and coming home. Use the time you got to move your most precious piece away from the fight.',
                    },
                    notes: {
                      0: '▲８四角。３三の角とは戦わず、守りのない歩を取りに来ました。',
                      1: '△４二銀。取られた歩は追いかけません。角が帰るまでの間に銀を上げ、３三の角を支えます。',
                      2: '▲６六角。歩を一枚取って、角が元の場所へ戻りました。',
                      3: '△６二玉。角が往復した二手の間に、後手は銀を上げ、玉も動かし始めました。',
                    },
                    notesEn: {
                      0: '▲8四角 avoids the bishop on 3c and grabs a pawn that nothing protects.',
                      1: '△4二銀 does not chase the lost pawn. While the bishop is away, the silver comes up and supports the bishop on 3c.',
                      2: '▲6六角 comes back to its old square with a pawn.',
                      3: '△6二玉. While the bishop went out and back, Gote moved up a silver and started moving the king.',
                    },
                    comment: '歩は一枚損ですが、後手は二手早く形を整えました。先手の玉はまだ５九にいます。角を交換されたら桂で取り返し、２筋の反撃を狙います。',
                    commentEn:
                      'Gote is a pawn down but two moves ahead in development, and Sente’s king is still on 5i. If Sente trades bishops, take back with the knight and aim at the second file.',
                  },
                ],
              },
              {
                kind: 'deviation',
                moves: '2b3b 6f1a+ 2a3c',
                punishNote: '飛車だけを逃がすと、斜めの道が１一まで通ります。▲１一角成で香を取られ、馬（成った角）まで作られます。',
                punishNoteEn: 'If only the rook runs, the diagonal opens all the way to 1a. ▲1一角成 takes the lance and makes a horse, a promoted bishop.',
                notes: {
                  1: '▲１一角成。飛車の後ろにいた香が取られ、馬ができました。',
                  2: '△３三桂。桂は逃げましたが、香を取られて馬を作られた損は残ります。',
                },
                notesEn: {
                  1: '▲1一角成 takes the lance that stood behind the rook and makes a horse.',
                  2: '△3三桂 saves the knight, but the lance is gone and the horse stays.',
                },
                comment: '斜めに狙われたら、逃げた後の線がどこまで伸びるかを見ます。後ろに守りのない駒がいるなら、逃げずに間をふさぎます。',
                commentEn:
                  'When a diagonal attack hits a piece, follow the line behind it. If something unprotected stands there, block the line instead of running.',
              },
            ],
          },
          {
            kind: 'deviation',
            moves: '5a6b B*8c B*7d 8c7d+ 7c7d B*5e',
            punishNote: '先に△６二玉と囲うと、空いたままの８三に角を打ち込まれます。角をぶつけて消しても、次の▲５五角で飛車と香を同時に狙われます。',
            punishNoteEn:
              'If Gote castles first, a bishop lands on the empty square 8c. Even after trading it off, ▲5五角 attacks the rook and a lance at once.',
            notes: {
              1: '▲８三角。銀がまだ上がっていないので、打ち込まれました。次は▲７四角成と、馬（成った角）を作る狙いです。',
              2: '△７四角。自分の角をぶつけて、馬を消そうとします。',
              3: '▲同角成。角を取り、後手の歩を前へ誘います。',
              4: '△同歩。歩が７三から動いたので、斜めの道が一本通ってしまいました。',
              5: '▲５五角。もう一度角を打ち、２二の飛車と９一の香を同時に狙います。',
            },
            notesEn: {
              1: '▲8三角 lands because the silver has not moved up yet. The next idea is ▲7四角成, making a horse, a promoted bishop.',
              2: '△7四角 offers a trade to get rid of the horse.',
              3: '▲同角成 takes the bishop and draws a pawn forward.',
              4: '△同歩. The pawn has left 7c, and that opens a diagonal.',
              5: '▲5五角 drops the bishop again and attacks the rook on 2b and the lance on 9a together.',
            },
            comment: '飛車を逃がせば香を取られます。飛車を動かしたら、いなくなった側をまず埋めます。玉を囲うのはその次です。',
            commentEn: 'If the rook runs, the lance falls. After swinging the rook, first fill the side it left. Castling comes after that.',
          },
        ],
      },
      {
        kind: 'alt',
        slip: [0, 2],
        moves: '2e2d 2c2d 2h2d 2b2d B*1e R*2e 1e2d 2e2d',
        asks: {
          1: '歩がぶつかりました。取ったあと、２筋で何が起きるかを最後まで数えて応じてください。',
          3: '先手の強い駒が目の前まで来ました。それを守っている駒はありますか？',
          5: '角が飛車を狙い、その後ろにはあなたの玉がいます。取った駒を２四の飛車のすぐ前に打ち、飛車を守りながら角にも当ててください。',
          7: '大事な駒を一枚取られました。隣に置いた駒の仕事を思い出してください。',
        },
        asksEn: {
          1: 'A pawn has run into yours. Count the captures on this file to the end, then answer.',
          3: 'Sente’s strongest piece has come right up to yours. Does anything protect it?',
          5: 'The bishop attacks your rook, and your king stands behind it. Drop the piece you won right in front of the rook on 2d, so that it protects the rook and hits the bishop.',
          7: 'You lost a strong piece. Remember why you put another one next to it.',
        },
        notes: {
          0: '▲２四歩。いつもの調子で歩を交換しに来ました。でも、今日は正面に後手の飛車がいます。',
          1: '△同歩。次に先手の飛車が出てくれば、後手の飛車で取れます。',
          2: '▲同飛。歩を取り返したつもりですが、後手の飛車の前に出てしまいました。',
          3: '△同飛。飛車をただで取りました。',
          4: '▲１五角。先手の切り返しです。飛車がどくと、斜めの先の５一の玉が王手になるので、この飛車は動けません。',
          5: '△２五飛。取った飛車を、２四の飛車のすぐ前に打ちます。２四の飛車を守りながら、１五の角にも横から当てました。',
          6: '▲２四角。飛車を取り返しました。５一の玉への王手にもなっています。',
          7: '△同飛。その角を取り、王手も消しました。飛車は一枚ずつですが、角は二枚とも後手の持ち駒です。',
        },
        notesEn: {
          0: '▲2四歩 starts the usual pawn trade. But this time Gote’s rook stands on the same file.',
          1: '△同歩. If Sente’s rook comes forward now, Gote’s rook can take it.',
          2: '▲同飛 takes the pawn back, but steps right in front of Gote’s rook.',
          3: '△同飛 takes a rook for free.',
          4: '▲1五角 is the counter. If the rook leaves, the diagonal hits the king on 5a, so the rook cannot move.',
          5: '△2五飛 drops the captured rook right in front of the first one. It protects the rook on 2d and attacks the bishop on 1e from the side.',
          6: '▲2四角 wins a rook back and checks the king on 5a.',
          7: '△同飛 takes that bishop and ends the check. Each side has one rook now, but Gote holds both bishops.',
        },
        comment: '角一枚を丸ごと得しました。先手の飛車がいなくなった２筋から、次は△２九飛成を狙います。',
        commentEn: 'Gote is a whole bishop ahead. Sente’s rook has left the second file, so the next target is △2九飛成.',
      },
    ],
  },
}
