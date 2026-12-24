export default {
  id: 'kakugawari--bougin',
  title: '角換わり棒銀：端を破って角をつかまえる',
  titleEn: 'Bishop Exchange Climbing Silver: Break the Edge, Catch a Bishop',
  myStrategy: 'kakugawari',
  opponentStrategy: 'kakugawari',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '通常の角換わり棒銀の銀２七・２六と端歩交換の標準的な構想から独立して構成。新ペタショック定跡（MIT）の候補手を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation:
    '端で銀と香を交換し、香を１一まで成り込む。後手が５五へ打った角は、飛車を１八へかわしてから香４六と歩５六で追い詰め、銀と交換して取る。先手は持ち駒に角が二枚ある。',
  goalLabel: '端を破り、打たれた角をつかまえる',
  ideas: [
    {
      ja: '相手が角を持っているときは、歩を突く前に、その後ろに開く斜めの線を飛車までたどります。道が通るなら遠くからの角打ちが来るので、飛車の逃げ場所も決めておきます。',
      en: 'When the opponent holds a bishop, trace the diagonal that opens behind a pawn before you push it. If the line reaches your rook, a bishop drop from afar is coming, so know in advance where the rook will go.',
    },
    {
      ja: '飛車が狙われたら、もう一つ仕事ができる逃げ場所を探します。成りそうな歩を消したり開いた筋に回ったりできれば、逃げた一手が無駄になりません。',
      en: 'When your rook is attacked, look for an escape square that does a second job. If it removes a pawn about to promote or lands on an open file, the escape has not cost you a move.',
    },
    {
      ja: '端で歩がぶつかり、銀と香の両方が利いていたら、銀を渡して香と歩をもらう攻めも考えます。相手の端は守り手を失い、後ろの香が奥まで進めます。',
      en: 'When edge pawns meet and both your silver and lance bear there, consider giving the silver for a lance and a pawn. The opponent’s edge loses its guard, and your own lance can run to the far end.',
    },
    {
      ja: '敵の角が自陣のそばに一枚で出てきたら、逃げ道を数えます。守りのついた駒で斜めの線を止め、残った道の数だけ見張れば、最後は歩で追っても取れます。',
      en: 'When an enemy bishop sits alone near your camp, count its ways out. Block a diagonal with a protected piece and watch the squares that remain; in the end even a pawn can trap it.',
    },
  ],
  goalSfen: 'ln1g2kn+L/1r5g1/p1p1ppsp1/3ps1p2/1p5P1/2P1PLP2/PPNP1P3/2GK4R/L4G1N1 w 2B2P2s 1',
  rootComment:
    '角を取り合ったあと、右の銀を飛車の前まで進めて攻めます。この攻めを棒銀と呼びます。後手は端の歩で銀を止めにくるので、その端を逆に破ります。銀を渡して香をもらう場面があります。取り合いが終わったときに何が手に残るかを数えてください。',
  rootCommentEn:
    'After the bishops are traded, walk the right silver up in front of the rook. This attack is called Climbing Silver. Gote stops the silver with an edge pawn, so Sente breaks through on that very edge. A silver is given for a lance along the way: count what is left in hand when the captures end.',
  line: {
    moves: '2g2f 8c8d 7g7f',
    notes: {
      0: '▲２六歩は、飛車の前の歩を進める手です。この筋が攻めの道になります。',
      1: '△８四歩で後手も同じことをします。次に８五、８六と来るので、受けも忘れられません。',
      2: '▲７六歩で角の通り道を開けます。角が動けると、すぐあとで８筋を守れます。',
    },
    notesEn: {
      0: '▲2六歩 pushes the pawn in front of the rook. This file becomes the road for the attack.',
      1: '△8四歩 does the same for Gote. The pawn will go to 8e and 8f, so Sente must think about defense too.',
      2: '▲7六歩 opens the bishop’s diagonal. A bishop that can move will soon guard the eighth file.',
    },
    branches: [
      {
        kind: 'main',
        moves: '8d8e 8h7g 4a3b 7i8h 3c3d 2f2e',
        notes: {
          0: '△８五歩。次は△８六歩とぶつけて、飛車を前へ出す狙いです。',
          1: '▲７七角で８六を守ります。後手が歩をぶつけてきても、角で取り返せます。',
          2: '△３二金で２三を守り、先手の飛車が入れないようにします。',
          3: '▲８八銀は角の後ろにつく手です。７七で角を取られても、この銀で取り返せます。',
          4: '△３四歩で後手の角の道も開き、角と角が向かい合いました。',
          5: '▲２五歩で飛車先をもう一つ伸ばします。あとで銀がこの歩の後ろまで来ると、攻めの形になります。',
        },
        notesEn: {
          0: '△8五歩. Next Gote wants to push △8六歩 and bring the rook forward.',
          1: '▲7七角 guards 8f. If Gote pushes the pawn there, the bishop can recapture.',
          2: '△3二金 guards 2c so Sente’s rook cannot get in.',
          3: '▲8八銀 stands behind the bishop. If the bishop is taken on 7g, this silver takes back.',
          4: '△3四歩 opens Gote’s diagonal too, and the bishops now face each other.',
          5: '▲2五歩 moves the rook’s pawn one step further. Once a silver arrives behind it, the attack takes shape.',
        },
        asks: {
          1: '後手は次に８筋の歩をぶつけて、飛車を前へ出すつもりです。まだ働いていない駒で、その歩を取り返せるようにしてください。',
        },
        asksEn: {
          1: 'Gote is about to push the eighth-file pawn and bring the rook forward. Use a piece that is not working yet so you can recapture.',
        },
        branches: [
          {
            kind: 'main',
            moves: '2b7g+ 8h7g 3a2b 6i7h 2b3c 3i3h',
            notes: {
              0: '△７七角成。後手から角を取り、王手をかけてきました。すぐ取り返します。',
              1: '▲同銀で、おたがいに角を一枚ずつ手に持ちました。この銀は８六も守ります。',
              3: '▲７八金で７七の銀と８七を支えます。角を打ち込まれる隙も減ります。',
              4: '△３三銀で２四を守りました。飛車と歩だけでは、もう２筋を破れません。',
              5: '▲３八銀から、右の銀を攻めに使います。飛車だけで足りないなら、もう一枚足します。',
            },
            notesEn: {
              0: '△7七角成 takes the bishop and gives check. Sente has to recapture at once.',
              1: '▲同銀 leaves each side with a bishop in hand. This silver also guards 8f.',
              3: '▲7八金 supports the silver on 7g and the pawn on 8g. It also closes gaps where a bishop could be dropped.',
              4: '△3三銀 guards 2d. A rook and a pawn can no longer break the second file by themselves.',
              5: '▲3八銀 brings the right silver into the attack. When the rook is not enough, add another piece.',
            },
            asks: {
              1: '馬（成った角）を取れる駒は二枚あります。桂を動かさずに取るには、どちらを使いますか？',
              3: 'おたがいに角を持ちました。打ち込まれやすい左側に、守りをもう一枚足してください。',
            },
            asksEn: {
              1: 'Two pieces can take the horse (the promoted bishop). Which one do you use if you want the knight to stay at home?',
              3: 'Both sides now hold a bishop. Add one more defender on the left, where a drop would hurt.',
            },
            branches: [
              {
                kind: 'main',
                moves: '7a6b 3h2g 6c6d 2g2f',
                notes: {
                  1: '▲２七銀と飛車の前へ出ます。飛車と同じ筋を登るのが棒銀です。',
                  3: '▲２六銀で、歩と銀と飛車が縦に並びました。次は１五へ出て、２四を攻める狙いです。',
                },
                notesEn: {
                  1: '▲2七銀 steps in front of the rook. Climbing the rook’s own file is what Climbing Silver means.',
                  3: '▲2六銀 puts pawn, silver and rook on one file. Next the silver wants to go to 1e and attack 2d.',
                },
                asks: {
                  1: '飛車と歩だけでは守りを破れません。応援の駒を、飛車の通る筋へ進めてください。',
                },
                asksEn: {
                  1: 'The rook and pawn cannot break through alone. Bring the helper onto the file the rook uses.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '1c1d 1g1f 6b6c 3g3f 5a4b 5i6h 4b3a',
                    notes: {
                      0: '△１四歩は、銀が１五へ出たら歩で取るという受けです。',
                      1: '▲１六歩で、次に１五へ歩をぶつけます。銀と香が両方１五に利くので、端なら二枚で攻められます。',
                      3: '▲３六歩で、桂の跳ねる３七を空けます。飛車へ向かう斜めの道も開くので、△５五角には気をつけます。',
                      4: '△４二玉。後手も玉を動かし始めました。３二の金に近づきます。',
                      5: '▲６八玉で、戦いになる右側から離れます。７八の金もそばにいて守ってくれます。',
                      6: '△３一玉。後手の玉は金の内側に入りましたが、攻める端にも近くなりました。',
                    },
                    notesEn: {
                      0: '△1四歩 is a guard: if the silver steps to 1e, the pawn takes it.',
                      1: '▲1六歩 prepares to push a pawn to 1e. The silver and lance both reach 1e, so two pieces can attack on the edge.',
                      3: '▲3六歩 clears 3g for the knight. It also opens a diagonal toward the rook, so Sente must watch for △5五角.',
                      4: '△4二玉 starts moving Gote’s king toward the gold on 3b.',
                      5: '▲6八玉 leaves the right side, where the fight will start. The gold on 7h stands beside the king.',
                      6: '△3一玉 tucks the king in behind the gold, but it is now closer to the edge Sente will attack.',
                    },
                    asks: {
                      1: '端の歩が銀の道をふさぎました。その端を、逆に攻める場所に変える準備をしてください。',
                      5: 'もうすぐ右側で戦いが始まります。その前に、いちばん大事な駒を遠ざけてください。',
                    },
                    asksEn: {
                      1: 'The edge pawn has closed your silver’s road. Prepare to turn that same edge into the place you attack.',
                      5: 'A fight is about to start on the right. Move your most important piece away from it first.',
                    },
                    comment: '攻めの形ができました。１五には銀と香が利いています。ここから端の歩をぶつけます。',
                    commentEn: 'The attacking shape is ready. The silver and the lance both reach 1e, so the edge push comes next.',
                    branches: [
                      {
                        kind: 'main',
                        moves: '1f1e',
                        notes: { 0: '▲１五歩と端をぶつけます。後手が取れば、銀と香の二枚で取り返しに行けます。' },
                        notesEn: { 0: '▲1五歩 opens the fight on the edge. If Gote takes, Sente can recapture with two pieces, the silver and the lance.' },
                        asks: { 0: '準備はできました。あなたの駒が二枚利いていて、相手の守りが少ない場所から戦いを始めてください。' },
                        asksEn: { 0: 'You are ready. Start the fight at a point two of your pieces reach and few defenders cover.' },
                        branches: [
                          {
                            kind: 'main',
                            moves: '1d1e 2f1e',
                            notes: {
                              0: '△同歩と取りました。ここで何から取り返すかが大事です。',
                              1: '▲同銀と、銀から行きます。香に取られても、後ろの香で取り返せます。銀を渡して香と歩をもらう計算です。',
                            },
                            notesEn: {
                              0: '△同歩 takes. Now it matters which piece Sente recaptures with.',
                              1: '▲同銀 goes in first. If the lance takes it, Sente’s lance takes back: a silver for a lance and a pawn.',
                            },
                            asks: { 1: '取り返せる駒は二枚あります。取られたあと、もう一枚が奥まで走れるのはどちらの順番ですか？' },
                            asksEn: { 1: 'Two pieces can recapture. Which order leaves the second one free to run all the way up the file?' },
                            branches: [
                              {
                                kind: 'main',
                                moves: '1a1e 1i1e',
                                notes: {
                                  0: '△同香で銀を取りました。けれども、後手の端を守る香はもういません。',
                                  1: '▲同香で取り返します。前に駒がいないので、この香は１一まで走れます。',
                                },
                                notesEn: {
                                  0: '△同香 wins the silver, but the lance that guarded Gote’s edge has left home.',
                                  1: '▲同香 takes back. Nothing stands in front of this lance, so it can run all the way to 1a.',
                                },
                                comment: '先手は銀を渡し、香と歩を手に入れました。後手の端はがら空きです。',
                                commentEn: 'Sente gave a silver and got a lance and a pawn. Gote’s edge is wide open.',
                                branches: [
                                  {
                                    kind: 'main',
                                    moves: 'P*1h',
                                    notes: { 0: '△１八歩。次に△１九歩成で、と金（成った歩。金と同じ動き）を作る狙いです。' },
                                    notesEn: { 0: '△1八歩. Gote wants △1九歩成 next, making a tokin, a promoted pawn that moves like a gold.' },
                                    branches: [
                                      {
                                        kind: 'main',
                                        moves: '1e1a+',
                                        notes: { 0: '▲１一香成と奥まで走ります。次に２一の桂を取れて、玉にも近づきます。受けるより速い攻めです。' },
                                        notesEn: {
                                          0: '▲1一香成 runs to the far end. It threatens the knight on 2a and gets close to the king, which is faster than defending.',
                                        },
                                        asks: { 0: '後手は次に歩を成ります。受けずに攻めるなら、桂に取られず、逆にその桂を狙える成り場所はどこですか？' },
                                        asksEn: {
                                          0: 'Gote will promote a pawn next. If you attack instead, where can you promote so the knight cannot take you and becomes your target?',
                                        },
                                        branches: [
                                          {
                                            kind: 'main',
                                            slip: true,
                                            moves: 'B*5e',
                                            notes: { 0: '△５五角。▲３六歩と突いたときに開いた斜めの道から、飛車を狙ってきました。' },
                                            notesEn: { 0: '△5五角 attacks the rook along the diagonal that opened when Sente pushed ▲3六歩.' },
                                            branches: [
                                              {
                                                kind: 'main',
                                                moves: '2h1h 3b2b L*4f 6c5d 5g5f 5e7g+ 8i7g',
                                                notes: {
                                                  0: '▲１八飛とかわします。角の道から外れ、成りそうな歩も取り、開いた１筋に飛車が回りました。',
                                                  1: '△２二金で桂を守り、飛車が１筋から入るのも防ぎました。',
                                                  2: '▲４六香打で角の斜めの線を止めます。４七の歩が香を守っています。角の逃げ道も一つ減りました。',
                                                  3: '△５四銀と上がり、中央の守りを増やしました。でも５五の角は狭いままです。',
                                                  4: '▲５六歩で角を追います。６六は歩、４六は守られた香、４四は香の利き。無事に逃げる場所がありません。',
                                                  5: '△７七角成。どこへ行っても取られるので、後手は銀と交換しました。',
                                                  6: '▲同桂で角を取り返します。銀一枚と引き換えに、先手の持ち駒は角二枚になりました。',
                                                },
                                                notesEn: {
                                                  0: '▲1八飛 steps aside. It leaves the diagonal, takes the pawn that was about to promote, and stands on the open edge file.',
                                                  1: '△2二金 protects the knight and keeps the rook from entering on the edge.',
                                                  2: '▲4六香打 blocks the bishop’s line. The pawn on 4g protects the lance, and the bishop has one way out less.',
                                                  3: '△5四銀 adds a defender in the center, but the bishop on 5e is still short of squares.',
                                                  4: '▲5六歩 chases the bishop. A pawn covers 6f, the lance on 4f is protected, and the lance also covers 4d. No escape is safe.',
                                                  5: '△7七角成. The bishop would be lost anywhere, so Gote trades it for a silver.',
                                                  6: '▲同桂 takes the bishop back. For one silver, Sente now has two bishops in hand.',
                                                },
                                                asks: {
                                                  0: '角が飛車を狙い、すぐそばの歩も次に成ろうとしています。一手で両方の心配を消せる逃げ場所はどこですか？',
                                                  2: '角はまだこちらの陣地をにらんでいます。取られない場所に持ち駒を打って、その道を止めてください。',
                                                  4: '出てきた角の逃げ道を数えてください。ほとんど残っていません。いちばん安い駒で追いましょう。',
                                                },
                                                asksEn: {
                                                  0: 'A bishop attacks your rook, and a pawn right beside it is about to promote. Which escape square removes both worries at once?',
                                                  2: 'The bishop still looks into your camp. Drop a piece from your hand where it is protected and shuts that line.',
                                                  4: 'Count the squares the bishop can escape to. Hardly any are left. Chase it with your cheapest piece.',
                                                },
                                                comment:
                                                  '端を破り、角も手に入れました。先手は角二枚、１一には成った香がいます。次は１筋の飛車と合わせて、２一の桂を取りに行きます。後手の△２七銀のような飛車を追う手には気をつけてください。',
                                                commentEn:
                                                  'Sente has broken the edge and won a bishop. There are two bishops in hand and a promoted lance on 1a. Next, work with the edge rook to win the knight on 2a, and watch for drops such as △2七銀 that chase the rook.',
                                              },
                                              {
                                                kind: 'deviation',
                                                moves: '2i3g 5e3g+',
                                                punishNote:
                                                  '桂で道をふさいでも、その桂を守る駒がありません。△同角成とただで取られ、できた馬（成った角）がまだ飛車を狙っています。止める駒には守りが必要です。',
                                                punishNoteEn:
                                                  'The knight blocks the line, but nothing protects it. △同角成 takes it for free, and the new horse (promoted bishop) still attacks the rook. A blocking piece needs a protector.',
                                                comment:
                                                  '桂を失い、馬まで作られました。飛車はもう一度逃げなければなりません。止める前に、守りがあるかを確かめましょう。',
                                                commentEn:
                                                  'Sente lost a knight, Gote made a horse, and the rook still has to run. Before blocking, check that the blocker is protected.',
                                              },
                                            ],
                                          },
                                          {
                                            kind: 'alt',
                                            slip: [2],
                                            moves: '1h1i+ 1a2a 3a4b N*4e 3c4d 2e2d 1i2i 2h1h',
                                            notes: {
                                              0: '△１九歩成。後手も攻め合いに来ました。次は２九の桂を取り、飛車にも迫ってきます。',
                                              1: '▲２一成香と、桂を取りながら王手をかけます。王手には必ず返事が要るので、後手の攻めが一度止まります。',
                                              2: '△４二玉と中央へ逃げました。この成香は取られずに残りました。',
                                              3: '▲４五桂打で３三の銀を狙います。この銀が２四を守っているので、どかせば２筋が開きます。',
                                              4: '△４四銀と逃げながら桂に当ててきました。でも、もう２四は守れません。',
                                              5: '▲２四歩と、守りのいなくなった筋をすぐ攻めます。次は歩を成るか、飛車で出る手があります。',
                                              6: '△２九と。後手も桂を取り、飛車に当ててきました。',
                                              7: '▲１八飛と逃げます。と金から離れ、開いた１筋に回って、次に１二へ成り込めます。',
                                            },
                                            notesEn: {
                                              0: '△1九歩成. Gote races too. Next the tokin will take the knight on 2i and bother the rook.',
                                              1: '▲2一成香 takes a knight with check. A check must be answered, so Gote’s attack has to stop for a move.',
                                              2: '△4二玉 runs toward the center. The promoted lance was not taken and stays in Gote’s camp.',
                                              3: '▲4五桂打 attacks the silver on 3c. That silver guards 2d, so driving it away opens the second file.',
                                              4: '△4四銀 escapes and attacks the knight, but it can no longer guard 2d.',
                                              5: '▲2四歩 attacks the file as soon as its guard is gone. Next the pawn can promote or the rook can come out.',
                                              6: '△2九と takes a knight as well and attacks the rook.',
                                              7: '▲1八飛 escapes to the open edge file. It is away from the tokin and threatens to promote on 1b.',
                                            },
                                            asks: {
                                              1: '後手は次に桂を取り、飛車にも迫ってきます。相手が必ず返事をしなければならない手で、得をしてください。',
                                              3: '２筋を守っているのは銀一枚です。手に入れたばかりの駒で、その守りをどかしてください。',
                                              7: '飛車が狙われました。逃げるだけでなく、次に敵陣へ入れる場所を選んでください。',
                                            },
                                            asksEn: {
                                              1: 'Gote will take your knight next and bother the rook. Gain something with a move your opponent has to answer.',
                                              3: 'A single silver holds the second file. Use the piece you have just won to drive it away.',
                                              7: 'Your rook is attacked. Do not only run: pick a square from which it can enter the enemy camp next.',
                                            },
                                            comment:
                                              '先手は桂を取り、成香が後手の陣地に残っています。次は▲１二飛成です。△２七角のように飛車を追う手もあるので、相手の一手も数えてから攻めてください。',
                                            commentEn:
                                              'Sente won a knight, and the promoted lance is still inside Gote’s camp. Next comes ▲1二飛成. Gote can still chase the rook with △2七角, so count the opponent’s move before you go on.',
                                          },
                                        ],
                                      },
                                      {
                                        kind: 'deviation',
                                        moves: '1e1c+ 2a1c',
                                        punishNote:
                                          '早く成りたくて１三で止まると、△同桂で香をただで取られます。桂は前へ二つ、横へ一つ跳ぶので、２一から１三に届きます。奥の１一まで走れば取られません。',
                                        punishNoteEn:
                                          'Promoting early on 1c loses the lance for nothing to △同桂. A knight on 2a reaches 1c. Run on to 1a, where it cannot be taken.',
                                        comment: '端を破るはずの香がなくなり、後手の歩成りだけが残りました。成る前に、そのマスへ跳べる桂がいないか見ます。',
                                        commentEn:
                                          'The lance that was breaking the edge is gone, and Gote’s pawn still promotes. Before promoting, check whether a knight can jump to that square.',
                                      },
                                    ],
                                  },
                                  {
                                    kind: 'alt',
                                    slip: true,
                                    moves: 'B*1c 1e1c+ 2a1c P*1d 1c2e 2h2e',
                                    notes: {
                                      0: '△１三角は、大事な角を打って香を止める受けです。角は香より価値が高いので、これは打ちすぎです。',
                                      1: '▲同香成と角を取ります。取り返されても、香一枚で角が手に入るなら大きな得です。',
                                      2: '△同桂と取り返しました。でも桂はまっすぐ前の歩に弱い駒です。',
                                      3: '▲１四歩打で桂を狙います。桂は後ろへ戻れないので、前へ跳ぶか取られるかしかありません。',
                                      4: '△２五桂と跳びました。歩を一枚取りましたが、そこには飛車が利いています。',
                                      5: '▲同飛で桂も取ります。飛車が前へ出て、２筋もすっきり開きました。',
                                    },
                                    notesEn: {
                                      0: '△1三角 blocks the lance with a bishop. A bishop is worth far more than a lance, so this costs too much.',
                                      1: '▲同香成 takes the bishop. Even if the lance is recaptured, a bishop for a lance is a big gain.',
                                      2: '△同桂 takes back. But a knight cannot deal with a pawn right in front of it.',
                                      3: '▲1四歩打 attacks the knight. Knights cannot go back, so it must jump forward or be taken.',
                                      4: '△2五桂 jumps and takes a pawn, but the rook covers that square.',
                                      5: '▲同飛 wins the knight as well. The rook has come forward on an open file.',
                                    },
                                    asks: {
                                      1: '香の前に高い駒が打たれました。取り返されるとしても、交換で得をするのはどちらですか？',
                                      3: '目の前の桂は後ろへ戻れません。いちばん安い持ち駒で困らせてください。',
                                    },
                                    asksEn: {
                                      1: 'An expensive piece has been dropped in front of your lance. Even if you are recaptured, who gains from the trade?',
                                      3: 'The knight in front of you cannot go back. Trouble it with the cheapest piece in your hand.',
                                    },
                                    comment: '香一枚で角と桂を取りました。先手は角を二枚持っています。次は端の歩を１三で成り、玉の近くにと金を作ります。',
                                    commentEn:
                                      'One lance won a bishop and a knight, and Sente holds two bishops. Next, promote the edge pawn on 1c and make a tokin near the king.',
                                  },
                                ],
                              },
                              {
                                kind: 'alt',
                                slip: true,
                                moves: 'P*1c 2e2d 2c2d 1e2d 3c2d 2h2d P*2c 2d2h',
                                notes: {
                                  0: '△１三歩打。銀を取らずに端を閉じました。では、銀のもう一つの行き先を使います。',
                                  1: '▲２四歩とぶつけます。１五の銀と２八の飛車が、どちらも２四に利いています。',
                                  2: '△同歩。取らないと、次に歩が成ってしまいます。',
                                  3: '▲同銀と出て、３三の銀に交換を迫ります。守りの銀が消えれば、飛車が通ります。',
                                  4: '△同銀と取り、２筋を守っていた銀が動きました。',
                                  5: '▲同飛で銀を取り返します。攻めの銀と守りの銀が交換になり、飛車が前へ出ました。',
                                  6: '△２三歩打。後手は歩で飛車の入口をふさぎました。',
                                  7: '▲２八飛と引きます。前に自分の歩がないので、飛車はいつでもまた出られます。',
                                },
                                notesEn: {
                                  0: '△1三歩打 closes the edge instead of taking the silver. So Sente uses the silver’s other road.',
                                  1: '▲2四歩 opens the second file. The silver on 1e and the rook on 2h both reach 2d.',
                                  2: '△同歩. If Gote does not take, the pawn promotes next.',
                                  3: '▲同銀 offers a trade with the silver on 3c. Once that defender is gone, the rook gets through.',
                                  4: '△同銀 takes, and the silver that guarded the file has moved.',
                                  5: '▲同飛 takes the silver back. An attacker was traded for a defender, and the rook is forward.',
                                  6: '△2三歩打 shuts the rook’s entrance with a pawn.',
                                  7: '▲2八飛 goes back. No pawn of its own stands in front, so the rook can come out again at any time.',
                                },
                                asks: {
                                  1: '端は閉じられました。でも、前へ出た銀と飛車が一緒に利いている場所がもう一つあります。',
                                  3: '相手の守りの銀と交換したいところです。どの駒で取れば、交換を迫れますか？',
                                },
                                asksEn: {
                                  1: 'The edge is closed. But there is another point your advanced silver and your rook reach together.',
                                  3: 'You want to trade off the defending silver. Which piece should take to force that?',
                                },
                                comment:
                                  '守りの銀を消し、先手は銀と歩二枚を手に持ちました。後手は受けに歩を二枚使っています。次は▲２五銀と打ち、もう一度２四を攻めます。',
                                commentEn:
                                  'The defending silver is gone, and Sente holds a silver and two pawns. Gote spent two pawns on defense. Next, drop ▲2五銀 and attack 2d again.',
                              },
                            ],
                          },
                          {
                            kind: 'alt',
                            slip: true,
                            moves: '6c5d 1e1d 5d4e 1d1c+ 2a1c P*1d',
                            notes: {
                              0: '△５四銀。後手は端を放って、自分の攻めを急ぎました。',
                              1: '▲１四歩と歩を取り込みます。次に１三で成れば、玉のすぐそばに入れます。',
                              2: '△４五銀と、３六の歩を狙ってきました。攻め合いなら、どちらが玉に近いかを比べます。',
                              3: '▲１三歩成と捨てます。取った駒を１三へ呼び出すのが狙いです。',
                              4: '△同桂と取りました。桂の頭（すぐ前のマス）は、桂自身では守れません。',
                              5: '▲１四歩打。後ろに香がいるので、この歩は取られにくい形です。桂は２五へ跳んでも銀に取られます。',
                            },
                            notesEn: {
                              0: '△5四銀 ignores the edge and hurries Gote’s own attack.',
                              1: '▲1四歩 takes the pawn. Next it can promote on 1c, right beside the king.',
                              2: '△4五銀 aims at the pawn on 3f. In a race, compare who is closer to the enemy king.',
                              3: '▲1三歩成 gives up the pawn. The point is to pull a piece onto 1c.',
                              4: '△同桂 takes. A knight cannot guard the square right in front of itself.',
                              5: '▲1四歩打 attacks the knight, with the lance behind the pawn. If the knight jumps to 2e, the silver takes it.',
                            },
                            asks: {
                              1: '後手は端の歩を取らずに別の場所を攻めてきました。ぶつけた歩をそのまま働かせてください。',
                              3: '歩が玉の近くまで来ました。取られてもよいので、守りの駒を困る場所へ呼び出してください。',
                              5: '呼び出した桂は後ろへ戻れません。取った歩を使って仕留めてください。',
                            },
                            asksEn: {
                              1: 'Gote left the edge alone and attacks elsewhere. Make the pawn you pushed do its work.',
                              3: 'Your pawn is close to the king. It may be taken, as long as it pulls a defender onto a bad square.',
                              5: 'The knight you pulled out cannot go back. Finish it with a pawn you won.',
                            },
                            comment: '桂はもう助かりません。歩一枚を捨てて桂を取り、玉のそばの端も破れました。次は桂を取り、香と飛車を１筋に集めます。',
                            commentEn:
                              'The knight cannot be saved. For one pawn, Sente wins a knight and breaks the edge beside the king. Next, take the knight and bring the lance and rook to the edge file.',
                          },
                        ],
                      },
                    ],
                  },
                  {
                    kind: 'main',
                    moves: '1c1d',
                    branches: [
                      {
                        kind: 'deviation',
                        moves: '2f1e 1d1e',
                        punishNote:
                          '端の歩が一つ前へ出たあとで銀を出ると、△同歩とただで取られます。香も飛車もまだ助けに行けません。先に▲１六歩と突き、香の応援をつけてから攻めます。',
                        punishNoteEn:
                          'Once the edge pawn stands on 1d, it simply takes the silver, and neither lance nor rook can help yet. Push ▲1六歩 first so the lance supports the attack.',
                        comment: '攻めの主役の銀を失い、手に入った駒はありません。前へ出る前に、そのマスに相手の歩が利いていないかを確かめましょう。',
                        commentEn:
                          'Sente lost the main attacker and got nothing for it. Before stepping forward, check whether an enemy pawn covers that square.',
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    moves: '6b6c 2f1e 1c1d 2e2d',
                    notes: {
                      0: '△６三銀。後手は自分の銀を進め、端の歩を突きませんでした。１五がまだ空いています。',
                      1: '▲１五銀とすぐ出ます。端の歩が一つ前にないので、今なら取られません。次は２四を攻めます。',
                      2: '△１四歩と、あとから銀を追ってきました。',
                      3: '▲２四歩と攻めます。銀を引くより速い手です。銀を取られても、歩が成って飛車が入れます。',
                    },
                    notesEn: {
                      0: '△6三銀 moves Gote’s own silver and leaves the edge pawn at home. The square 1e is still free.',
                      1: '▲1五銀 goes at once. With the edge pawn still on 1c, nothing can take the silver now. Next it attacks 2d.',
                      2: '△1四歩 chases the silver, one move late.',
                      3: '▲2四歩 attacks instead of retreating. Even if the silver is taken, the pawn promotes and the rook gets in.',
                    },
                    asks: {
                      1: '後手は端を受けませんでした。攻めの銀がもう一歩前へ出られる場所を探してください。',
                      3: '銀が歩に追われました。引くと攻めが止まります。飛車の道を開くほうが速くないか、考えてください。',
                    },
                    asksEn: {
                      1: 'Gote did not guard the edge. Look for a way to take your attacking silver one step further.',
                      3: 'A pawn chases your silver. Going back stops the attack. Is it faster to open the road for your rook?',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '2c2d 1e2d 3c2d 2h2d P*2c 2d2h',
                        notes: {
                          0: '△同歩と、後手は冷静に歩を取りました。',
                          1: '▲同銀で、追われていた銀が３三の銀とぶつかりました。',
                          2: '△同銀と取り、守りの銀がいなくなります。',
                          3: '▲同飛で銀を取り返します。端で取られそうだった銀が、守りの銀と交換できました。',
                          4: '△２三歩打で飛車を追います。',
                          5: '▲２八飛と戻ります。２筋に自分の歩がなくなり、飛車の通り道が広くなりました。',
                        },
                        notesEn: {
                          0: '△同歩 calmly takes the pawn.',
                          1: '▲同銀. The silver that was being chased now meets the silver on 3c.',
                          2: '△同銀 takes, and the defending silver leaves its post.',
                          3: '▲同飛 takes the silver back. The silver that was in danger has been traded for a defender.',
                          4: '△2三歩打 chases the rook.',
                          5: '▲2八飛 goes home. Sente’s own pawn is gone from the second file, so the rook has a clear road.',
                        },
                        asks: { 1: '追われていた銀に、ちょうどよい相手が見つかりました。交換を迫ってください。' },
                        asksEn: { 1: 'Your chased silver has found a good trading partner. Offer the exchange.' },
                        comment: '攻めの銀と守りの銀を交換できれば、棒銀は成功です。次は玉を６八へ寄せてから、手に入れた銀の打ち場所を探します。',
                        commentEn:
                          'Trading the attacking silver for the defending one means Climbing Silver has done its job. Next, move the king to 6h, then look for a place to drop the silver.',
                      },
                      {
                        kind: 'alt',
                        slip: true,
                        moves: '1d1e 2d2c+ 3b2c 2h2c+',
                        notes: {
                          0: '△１五歩と銀を取りました。先手の歩が成れることを見落としています。',
                          1: '▲２三歩成。と金が金と銀の両方に当たり、後ろには飛車がいます。',
                          2: '△同金と取るしかないように見えますが、飛車が待っています。',
                          3: '▲同飛成で金を取り、龍（成った飛車）ができました。３三の銀にも当たっています。',
                        },
                        notesEn: {
                          0: '△1五歩 grabs the silver and overlooks that Sente’s pawn can promote.',
                          1: '▲2三歩成. The tokin, a promoted pawn that moves like a gold, attacks both the gold and the silver, with the rook behind it.',
                          2: '△同金 looks natural, but the rook is waiting.',
                          3: '▲同飛成 wins the gold and makes a dragon, a promoted rook. It also attacks the silver on 3c.',
                        },
                        asks: {
                          1: '銀は取られましたが、歩の前が空いています。玉の近くの守りを二枚同時に狙ってください。',
                          3: '守りの金が前へ出てきました。後ろで待っていた駒の出番です。',
                        },
                        asksEn: {
                          1: 'You lost the silver, but the road in front of your pawn is open. Attack two defenders at once.',
                          3: 'The defending gold has stepped forward. It is time for the piece waiting behind.',
                        },
                        comment:
                          '銀を渡して金をもらい、龍まで作りました。後手の右側には守りがほとんど残っていません。△２二飛とぶつけられたら、飛車を交換して敵陣に打ち込みます。',
                        commentEn:
                          'Sente gave a silver, won a gold and made a dragon. Little is left to defend Gote’s right side. If Gote offers a rook trade with △2二飛, accept and drop the new rook into the enemy camp.',
                      },
                    ],
                  },
                ],
              },
              {
                kind: 'alt',
                slip: true,
                moves: 'B*3i 4i3i 7a6b 4g4f 5a5b 3i4i',
                notes: {
                  0: '△３九角と、飛車に当てて角を打ち込んできました。',
                  1: '▲同金と、角をただで取ります。飛車に当たっていても、３九の角を守る駒はいません。',
                  2: '△６二銀と、銀を上げました。',
                  3: '▲４六歩と突き、右側の駒が動ける道を広げます。',
                  4: '△５二玉と、玉が動きました。',
                  5: '▲４九金と元の場所へ戻し、守りの形に直します。',
                },
                notesEn: {
                  0: '△3九角 drops the bishop against the rook.',
                  1: '▲同金 takes the bishop for free. It attacked the rook, but nothing guarded it on 3i.',
                  2: '△6二銀 raises a silver.',
                  3: '▲4六歩 gives the pieces on the right more room.',
                  4: '△5二玉 moves the king.',
                  5: '▲4九金 goes back home to guard the king again.',
                },
                asks: {
                  1: '取れる駒はありますか。',
                  5: '角を取った駒が、玉から離れたままです。守りに戻してください。',
                },
                asksEn: {
                  1: 'Is there a piece you can take?',
                  5: 'The piece that took the bishop is away from your king. Bring it back.',
                },
                comment: '角をまるごと得しました。打ち込まれたら、逃げる前に「その駒は守られているか」を見ます。',
                commentEn: 'Sente is a whole bishop ahead. When a piece is dropped into your camp, first check whether anything guards it.',
              },
            ],
          },
          {
            kind: 'alt',
            moves: '7a6b 2e2d 2c2d 2h2d P*2c 2d2h',
            notes: {
              0: '△６二銀と、角を交換せずに銀を上げました。',
              1: '▲２四歩とぶつけます。相手が交換してこなくても待ちません。７七の角は、８八の銀が守っています。',
              2: '△同歩と取りました。',
              3: '▲同飛と取り返します。３四の歩にも当たっています。',
              4: '△２三歩と打って、飛車を追ってきました。',
              5: '▲２八飛と引きます。２六と２七は、銀が進む道として空けておきます。',
            },
            notesEn: {
              0: '△6二銀 raises a silver instead of trading bishops.',
              1: '▲2四歩 makes contact. There is no need to wait for a bishop trade, because the silver on 8h guards the bishop on 7g.',
              2: '△同歩 takes.',
              3: '▲同飛 takes back and also attacks the pawn on 3d.',
              4: '△2三歩 is dropped to chase the rook.',
              5: '▲2八飛 goes home. The squares 2f and 2g stay free for the silver.',
            },
            asks: {
              1: '角の交換はまだ起きていません。待たずに、飛車の道を開けてください。',
              5: 'このあと、銀が飛車の前を登ります。じゃまにならない場所まで引いてください。',
            },
            asksEn: {
              1: 'The bishop trade has not come. Do not wait: open the road for your rook.',
              5: 'Your silver will climb in front of the rook. Go back far enough to leave it room.',
            },
            comment: '歩を交換して、持ち駒の歩が一枚できました。右の銀を３八、２七と進めて、いつもの棒銀にします。',
            commentEn: 'The trade put a pawn in hand. Bring the right silver to 3h and 2g for the usual Climbing Silver.',
          },
        ],
      },
      {
        kind: 'alt',
        moves: '3c3d 2f2e 4a3b 6i7h 8d8e 2e2d 2c2d 2h2d',
        notes: {
          0: '△３四歩と、８筋より先に角の道を開けてきました。',
          1: '▲２五歩と、飛車先を伸ばします。８八の角は７九の銀が守っているので、交換されても取り返せます。',
          2: '△３二金と、２三を守りました。',
          3: '▲７八金と、こちらも角の頭の８七を守ります。',
          4: '△８五歩と伸ばしてきました。',
          5: '▲２四歩とぶつけて、歩を交換します。',
          6: '△同歩と取りました。',
          7: '▲同飛と取り返します。３四の歩にも当たっています。',
        },
        notesEn: {
          0: '△3四歩 opens the bishop’s line before going on with the eighth file.',
          1: '▲2五歩 pushes the rook pawn. The silver on 7i guards the bishop on 8h, so a trade can be taken back.',
          2: '△3二金 guards 2c.',
          3: '▲7八金 guards 8g, the square in front of Sente’s bishop.',
          4: '△8五歩 goes one step further.',
          5: '▲2四歩 offers a pawn trade.',
          6: '△同歩 takes.',
          7: '▲同飛 takes back and also attacks the pawn on 3d.',
        },
        asks: {
          1: '角どうしが向かい合いました。あなたの角は守られています。安心して、飛車の道を伸ばしてください。',
          3: '相手は角の頭を守りました。あなたの角の頭も守ってください。',
        },
        asksEn: {
          1: 'The bishops face each other, but yours is guarded. Go on with the road for your rook.',
          3: 'They guarded the square in front of their bishop. Do the same for yours.',
        },
        comment: '飛車が前へ出ました。相手も△８六歩と交換に来ます。同じように▲同歩と取って受けます。',
        commentEn: 'The rook is out. Gote will also trade with △8六歩. Answer it with ▲同歩.',
      },
    ],
  },
}
