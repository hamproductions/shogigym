export default {
  id: 'shikenbisha-vs-millennium--65fu',
  title: '後手四間飛車対ミレニアム：囲いが仕上がる前に攻める',
  titleEn: 'Gote Fourth File Rook vs Millennium: Strike Before the Castle Is Done',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'ibisha',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '手順は将棋倶楽部24の実戦譜(将棋ジャム「四間飛車対ミレニアムの激しい定跡」を参考 https://shogijam.com/game-commentary/四間飛車対ミレニアムの激しい定跡/)を53手目▲6八銀まで使用し、全手を合法手検証済み。相手の別の応手と失敗例はエンジンで検証して独自に加えた。解説はこのアプリのために書き下ろし。',
  goalFormation:
    '玉を８二に収めた後手が、先手の囲いが仕上がる一手前に６筋、５筋、４筋の歩を続けてぶつけた。飛車どうしを交換し、桂を一枚得して、３七に馬を作っている。',
  ideas: [
    {
      ja: '相手の囲いがあと一手でつながるときは、角や銀に当たる歩突きから始めます。当たりには応じるしかないので、囲いを仕上げる一手を指せません。',
      en: 'When their castle is one move from being connected, start with a pawn push that attacks a bishop or silver. They must answer the threat, so the finishing move has to wait.',
    },
    {
      ja: '自分の歩一枚が飛車と角の両方の道をふさいでいたら、その歩を突く瞬間のために準備します。一手で大駒が二枚とも動き出すので、相手の受けが足りなくなります。',
      en: 'When one of your pawns blocks both your rook and your bishop, prepare everything for the moment it moves. One push wakes both big pieces, and a single defensive move cannot meet them.',
    },
    {
      ja: '相手の角の後ろに飛車が控えていたら、角が王手で捨てられる手に注意します。応じている間に飛車の利きが通るので、その筋に置いた自分の駒が狙われます。',
      en: 'When their rook waits behind their own bishop, watch for the bishop giving itself up with check. While you answer, the rook’s line opens and hits whatever you have on that file.',
    },
    {
      ja: '守られた飛車を取りたいときは、飛車ではなく守っている駒を取ります。桂のような安い駒が支えなら、それを取った瞬間に飛車がただになります。',
      en: 'When you want a rook that is protected, capture its protector instead. If something as light as a knight is holding it, the rook is free to take the moment the knight is gone.',
    },
  ],
  rootComment:
    '先手は玉を８九まで運び、まわりを金と銀で固めます。これが「ミレニアム囲い」です。とても堅いのですが、完成までに手数がかかります。後手は飛車を４筋へ動かす「四間飛車」で、囲いが仕上がる一手前に攻めます。６筋、５筋、４筋と歩を続けてぶつけ、眠っていた飛車と角を同時に働かせます。',
  rootCommentEn:
    'Sente walks the king to 8i and packs golds and silvers around it. This is the Millennium castle. It is very strong, but it takes many moves to finish. Gote plays Fourth File Rook, with the rook on the fourth file, and attacks one move before the castle is done. Pawn pushes on the sixth, fifth and fourth files wake up the sleeping rook and bishop at the same time.',
  line: {
    moves:
      '2g2f 3c3d 7g7f 4c4d 3i4h 8b4b 2f2e 2b3c 5i6h 9c9d 9g9f 3a3b 6h7h 5a6b 5g5f 7a7b 8h6f 3b4c 7i8h 4a5b 4i5h 6b7a 3g3f 6c6d 8i7g 7a8b 6i7i 4c5d 2i3g 7c7d 7h8i 8a7c 5h6h 5d6c 6h7h 5c5d 4h5i 6d6e',
    asks: {
      7: '先手の飛車の前の歩が伸びてきました。次にぶつけられる場所を、強い駒で守ってください。',
      23: '先手の角が前へ出てきました。あとで追い払えるように、今から準備しておく手はどれですか？',
      31: '先手玉は隅に近づきました。その玉に向かう攻めに、眠っている駒を一枚加えてください。',
      37: '先手の囲いは、あと一手で完成です。その一手を指させないように、大事な駒に当てながら仕掛けてください。',
    },
    asksEn: {
      7: 'The pawn in front of Sente’s rook has advanced. Guard the square where it will strike next with a strong piece.',
      23: 'Sente’s bishop has come forward. Which move prepares to chase it away later?',
      31: 'Sente’s king is near the corner. Add a sleeping piece to the attack on that side.',
      37: 'Sente’s castle needs one more move. Do not allow it: start the fight by attacking an important piece.',
    },
    notes: {
      1: '△３四歩で角の道を開けます。３三のマスも空くので、あとで角を一つ上げられます。',
      3: '△４四歩で角の道を閉じます。角の交換を避けて、玉を囲う時間を作ります。',
      5: '△４二飛で４筋の歩を後ろから支えます。この飛車の縦の利きが、最後の攻めで働きます。',
      6: '▲２五歩。次に▲２四歩とぶつけて、飛車を前へ出す狙いです。',
      7: '△３三角で２四を守ります。この角は、あとで中央の５五へも出られます。',
      9: '△９四歩。端の歩を一つ突き、玉が囲いに入ったあとの逃げ道を作っておきます。',
      11: '△３二銀で３三の角を守ります。次に前へ出る準備にもなります。',
      13: '△６二玉。飛車が動いて空いた側へ、玉を運び始めます。攻められる２筋からも遠ざかります。',
      15: '△７二銀。玉が入る場所の隣に、先に銀を置いて壁にします。',
      16: '▲６六角。玉の通り道を空ける、ミレニアム囲いの準備です。でも、ここは歩で狙われやすい場所です。',
      17: '△４三銀で４四の歩を守ります。飛車の前の歩がしっかりすると、あとで中央でも戦えます。',
      18: '▲８八銀。玉が入る８九の屋根になる銀です。',
      19: '△５二金。６一の金が、この金と７二の銀を両方守っています。離れた駒がない、堅い形です。',
      21: '△７一玉。囲いの中へもう一歩進みます。戦いが始まる前に、玉を先に動かしておきます。',
      23: '△６四歩。次に６五へ突けば、６六の角に当たります。攻めの最初の一手になる歩です。',
      24: '▲７七桂。６五に利かせながら、玉が入る８九も空けました。',
      25: '△８二玉で囲いに収まりました。ここまで離れれば、中央で飛車や角を取り合っても慌てません。',
      27: '△５四銀で中央に力を足し、６五の戦いを支えます。',
      28: '▲３七桂。攻めに使う形ですが、この桂には守りの駒がいません。後で狙います。',
      29: '△７四歩で７三のマスを空けます。次に桂がここへ跳ねて、６五の戦いに加わります。',
      30: '▲８九玉で隅に入りました。あとは金と銀を寄せれば完成です。',
      31: '△７三桂で６五に利きを足します。△６五歩を▲同桂と取られても、桂で取り返せます。',
      33: '△６三銀と引いて５四を空けます。５筋の歩も攻めに使うためです。',
      35: '△５四歩。６筋、５筋、４筋の歩がそろいました。続けてぶつける準備ができました。',
      36: '▲５九銀。次に６八へ上がれば囲いが完成します。つまり、今はまだ一手足りません。',
      37: '△６五歩で６六の角に当てます。先手は角を助けるので忙しく、囲いを仕上げられません。',
    },
    notesEn: {
      1: '△3四歩 opens the bishop’s diagonal and empties 3c, so the bishop can step up there later.',
      3: '△4四歩 closes the diagonal again. It avoids a bishop trade and gains time to castle.',
      5: '△4二飛 backs up the fourth-file pawn. The rook’s reach down this file will matter in the final attack.',
      6: '▲2五歩 plans ▲2四歩 next, to bring the rook forward.',
      7: '△3三角 guards 2d. From here the bishop can also come out to 5e later.',
      9: '△9四歩 opens an escape square at the edge for the time when the king is inside its castle.',
      11: '△3二銀 protects the bishop on 3c and gets ready to step forward.',
      13: '△6二玉 starts the king toward the side the rook left, away from the second file where Sente will attack.',
      15: '△7二銀 places a silver next to the king’s future home as a wall.',
      16: '▲6六角 clears a path for the king, as the Millennium castle needs. But a pawn can attack the bishop there.',
      17: '△4三銀 protects the pawn on 4d. With the pawn in front of the rook secure, Gote can fight in the center later.',
      18: '▲8八銀 will be the roof over 8i, where the king is heading.',
      19: '△5二金. The gold on 6a now protects both this gold and the silver on 7b, so no piece stands alone.',
      21: '△7一玉 walks one step deeper. The king moves before the fight begins.',
      23: '△6四歩. If it goes on to 6e it hits the bishop on 6f. This pawn will start the attack.',
      24: '▲7七桂 covers 6e and clears 8i for the king.',
      25: '△8二玉 reaches the castle. From here Gote can trade rooks and bishops in the center without worry.',
      27: '△5四銀 adds weight to the center and supports a fight on 6e.',
      28: '▲3七桂 is an attacking shape, but nothing protects this knight. It will become a target.',
      29: '△7四歩 empties 7c, so the knight can jump there and join the fight for 6e.',
      30: '▲8九玉 reaches the corner. Only the golds and silvers still have to gather.',
      31: '△7三桂 adds control of 6e. If ▲同桂 takes a pawn there, this knight can take back.',
      33: '△6三銀 steps back to empty 5d, so that the fifth-file pawn can join the attack.',
      35: '△5四歩. The pawns on the sixth, fifth and fourth files are lined up, ready to strike one after another.',
      36: '▲5九銀 needs one more step, to 6h, to complete the castle. Right now it is one move short.',
      37: '△6五歩 attacks the bishop on 6f. Sente has to save it and cannot finish the castle.',
    },
    branches: [
      {
        kind: 'main',
        moves: '6f5g 5d5e',
        asks: { 1: '角が下がり、先手の５筋の歩に守りがなくなりました。どの手で攻めを続けますか？' },
        asksEn: { 1: 'The bishop has retreated, and Sente’s fifth-file pawn has lost its guard. How do you continue the attack?' },
        notes: {
          0: '▲５七角。自分の５六の歩のすぐ後ろに入ったので、角は動きにくくなりました。',
          1: '△５五歩で、続けて５六の歩にぶつけます。放っておけば△５六歩で、また角に当たります。',
        },
        notesEn: {
          0: '▲5七角 sits right behind Sente’s own pawn on 5f, where the bishop has little room.',
          1: '△5五歩 strikes again, at the pawn on 5f. If Sente ignores it, △5六歩 hits the bishop once more.',
        },
        branches: [
          {
            kind: 'main',
            moves: '5f5e 4d4e',
            asks: { 1: '５筋の歩を取らせました。今度は、飛車と角の道を一手で同時に開けてください。' },
            asksEn: { 1: 'You let Sente take on the fifth file. Now open the way for your rook and your bishop with a single move.' },
            notes: {
              0: '▲同歩。先手は歩を取りましたが、その歩は５五まで引き出され、支える駒がいません。',
              1: '△４五歩。３三の角が５五の歩に当たり、４二の飛車も４筋を前へ進めます。眠っていた二枚が、どちらも目を覚ましました。',
            },
            notesEn: {
              0: '▲同歩 wins a pawn, but it has been pulled out to 5e, where nothing supports it.',
              1: '△4五歩. The bishop on 3c now hits the pawn on 5e, and the rook on 4b can advance up its file. Both sleeping pieces wake up.',
            },
            branches: [
              {
                kind: 'main',
                moves: '2h5h',
                notes: { 0: '▲５八飛。５筋に飛車を回し、５五で駒を取り合うつもりです。' },
                notesEn: { 0: '▲5八飛 brings the rook to the fifth file, ready for captures on 5e.' },
                branches: [
                  {
                    kind: 'main',
                    moves: '3c5e',
                    notes: { 0: '△５五角。歩を取り返し、７七と３七の桂を両方にらみます。３七の桂には守りがありません。' },
                    notesEn: { 0: '△5五角 takes the pawn back and looks at the knights on 7g and 3g. The one on 3g has no guard.' },
                    asks: { 0: 'さっきの一手で道が開きました。歩を取り返しながら、先手の桂を二枚ともにらめる場所へ、強い駒を出してください。' },
                    asksEn: { 0: 'Your last move opened a path. Take back the pawn with a strong piece that will then look at both of Sente’s knights.' },
                    branches: [
                      {
                        kind: 'main',
                        moves: '5g9c+',
                        notes: { 0: '▲９三角成。王手で角を捨ててきました。角がどいたので、５八の飛車が５五の角に当たっています。' },
                        notesEn: { 0: '▲9三角成 gives up the bishop with check. Now that it has moved, the rook on 5h attacks the bishop on 5e.' },
                        branches: [
                          {
                            kind: 'main',
                            moves: '9a9c 5h5e',
                            asks: { 0: '馬（成った角）で王手をかけられました。玉を囲いから引っ張り出されずに取る手はどれですか？' },
                            asksEn: { 0: 'A promoted bishop gives check. How do you take it without letting your king be dragged out of the castle?' },
                            notes: {
                              0: '△同香。玉を８二に残したまま馬を取ります。５五の角は取られますが、角を一枚もらいました。',
                              1: '▲５五飛で角を取り返し、角どうしの交換になりました。',
                            },
                            notesEn: {
                              0: '△同香 takes the horse and leaves the king on 8b. The bishop on 5e will be lost, but Gote already has one in return.',
                              1: '▲5五飛 takes the bishop back, so bishops have been traded.',
                            },
                            branches: [
                              {
                                kind: 'main',
                                moves: 'B*6d',
                                notes: { 0: '△６四角。５五の飛車に当てます。飛車が逃げると、斜めの道が３七の桂まで通ります。' },
                                notesEn: { 0: '△6四角 attacks the rook on 5e. If the rook runs, the diagonal opens all the way to the knight on 3g.' },
                                asks: { 0: '強い駒が一枚手に入りました。先手の飛車に当て、逃げられてもその先の桂を取れる場所に打ってください。' },
                                asksEn: {
                                  0: 'You have a strong piece in hand. Drop it where it hits the rook and, if the rook runs, can take the knight behind it.',
                                },
                                branches: [
                                  {
                                    kind: 'main',
                                    moves: '5e4e',
                                    notes: { 0: '▲４五飛。歩を取り、後手の飛車に自分の飛車をぶつけてきました。３七の桂がこの飛車を守っています。' },
                                    notesEn: { 0: '▲4五飛 takes a pawn and faces Gote’s rook. The knight on 3g protects it.' },
                                    branches: [
                                      {
                                        kind: 'main',
                                        moves: '6d3g+ 4e4b+ 5b4b 5i6h',
                                        asks: {
                                          0: '先手の飛車は桂に守られています。飛車を取り合う前に、その守りを消してください。',
                                          2: '飛車を取られて、龍（成った飛車）を作られました。すぐに取り返してください。',
                                        },
                                        asksEn: {
                                          0: 'A knight protects Sente’s rook. Remove that protector before the rooks are traded.',
                                          2: 'Sente has taken your rook and made a dragon. Recapture at once.',
                                        },
                                        notes: {
                                          0: '△３七角成。桂を取って馬を作りました。４五の飛車を守る駒が消えたので、次は飛車をただで取れます。',
                                          1: '▲４二飛成。取られる前に、先手から飛車を取ってきました。',
                                          2: '△同金で龍を取り、飛車どうしの交換です。後手は桂を一枚得し、３七には馬が残りました。',
                                          3: '▲６八銀。ようやく囲いがつながりました。でも、反対側は馬に押さえられています。',
                                        },
                                        notesEn: {
                                          0: '△3七角成 takes the knight and makes a horse, a promoted bishop. Nothing protects the rook on 4e now, so it would be next.',
                                          1: '▲4二飛成 takes Gote’s rook before Sente’s own is lost.',
                                          2: '△同金 takes the dragon, so the rooks are traded. Gote is a knight ahead and keeps a horse on 3g.',
                                          3: '▲6八銀 finally connects the castle, but the horse controls the other side of the camp.',
                                        },
                                        comment:
                                          '後手は桂を得し、馬もできました。先手の囲いは堅く、戦いはこれからです。次は取った桂を△８四桂と打ち、先手玉に近い７六の歩を狙います。',
                                        commentEn:
                                          'Gote is a knight ahead and has a horse. Sente’s castle is strong and the game is still open. Next, drop the captured knight with △8四桂 and aim at the pawn on 7f, close to Sente’s king.',
                                      },
                                      {
                                        kind: 'deviation',
                                        moves: '4b4e 3g4e',
                                        punishNote: '△同飛とすぐ取ると、▲同桂と取り返されます。飛車の交換だけで終わり、桂も安全な場所へ逃げてしまいます。',
                                        punishNoteEn:
                                          'Taking at once with △同飛 lets ▲同桂 recapture. The rooks are traded for nothing, and the knight escapes to a safe square as well.',
                                        notes: { 1: '▲同桂。狙っていた桂が、飛車を取り返しながら逃げました。' },
                                        notesEn: { 1: '▲同桂. The knight Gote was aiming at has escaped while taking the rook back.' },
                                        comment: '同じ飛車の交換でも、先に守り駒の桂を取れば、桂の分だけ得をします。取る順番を一度考えます。',
                                        commentEn:
                                          'The rooks come off either way, but taking the protecting knight first leaves Gote a knight ahead. Think about the order.',
                                      },
                                    ],
                                  },
                                  {
                                    kind: 'alt',
                                    slip: true,
                                    moves: '5e5f 6d3g+ B*3a 4b3b',
                                    asks: {
                                      1: '飛車には逃げられました。その飛車の向こう側に、守りのない駒が残っていませんか？',
                                      3: '今度は、あなたの強い駒が狙われました。その角に当て返しながら、角が２二へ逃げる道も止められる場所はどこですか？',
                                    },
                                    asksEn: {
                                      1: 'The rook got away. What was standing behind it, and does anything protect that piece?',
                                      3: 'Now one of your strong pieces is under attack. Where does it attack that bishop in return and also stop it from escaping to 2b?',
                                    },
                                    notes: {
                                      0: '▲５六飛と逃げました。飛車がどいたので、角の道の先に３七の桂が見えます。',
                                      1: '△３七角成。守りのない桂を取り、馬ができました。',
                                      2: '▲３一角。先手も角を打ち込み、４二の飛車を狙ってきました。',
                                      3: '△３二飛。逃げながら、打たれた角に飛車を当てます。先手はまた角を動かさなければなりません。',
                                    },
                                    notesEn: {
                                      0: '▲5六飛 runs away. With the rook gone, the bishop sees the knight on 3g.',
                                      1: '△3七角成 takes the unprotected knight and makes a horse.',
                                      2: '▲3一角 drops a bishop to attack the rook on 4b.',
                                      3: '△3二飛 escapes and attacks the bishop in return, so Sente has to move it again.',
                                    },
                                    comment:
                                      '桂を得し、馬も３七に残りました。先手の角はまだ逃げなければならず、囲いも仕上がっていません。次は取った桂を先手玉の近くで使います。',
                                    commentEn:
                                      'Gote is a knight ahead with a horse on 3g. Sente’s bishop still has to run, and the castle is not finished. Next, use the captured knight near Sente’s king.',
                                  },
                                ],
                              },
                              {
                                kind: 'deviation',
                                moves: 'P*5d 5e4e',
                                punishNote: '△５四歩と歩で追うと、▲４五飛と歩を取りながら逃げられます。角を打って桂まで狙う機会がなくなりました。',
                                punishNoteEn:
                                  'Chasing with △5四歩 lets the rook escape with ▲4五飛, taking a pawn on the way. The chance for a bishop drop that also hits the knight is gone.',
                                notes: { 1: '▲４五飛。歩を一枚取り、桂に守られた場所へ逃げました。後手の飛車にもぶつかっています。' },
                                notesEn: { 1: '▲4五飛 takes a pawn, lands on a square the knight protects and faces Gote’s rook.' },
                                comment: '強い駒を追うときは、逃げ道まで考えます。角なら、飛車が逃げたあとに桂が取れました。',
                                commentEn:
                                  'When chasing a strong piece, think about where it will run. With the bishop, the knight falls after the rook has left.',
                              },
                            ],
                          },
                          {
                            kind: 'alt',
                            moves: '8b9c 5h5e 9c8b',
                            notes: {
                              0: '△同玉。玉で取っても、角どうしの交換は同じです。ただし、玉が囲いから引っぱり出されました。',
                              1: '▲５五飛で角を取り返されました。',
                              2: '△８二玉。すぐに囲いへ戻ります。王手をかけられやすい場所に長くいてはいけません。',
                            },
                            notesEn: {
                              0: '△同玉 also works, because bishops are traded either way. But the king has been pulled out of its castle.',
                              1: '▲5五飛 takes the bishop back.',
                              2: '△8二玉 goes straight back into the castle. The king should not stay where it is easy to check.',
                            },
                            comment: '駒の損得は本線と同じですが、玉を戻すのに一手使い、角を打つ攻めが遅れました。香で取れるときは、香で取るほうが得です。',
                            commentEn:
                              'The pieces are the same as in the main line, but Gote spent a move on bringing the king back, and the bishop drop has to wait. When the lance can take, use the lance.',
                          },
                        ],
                      },
                    ],
                  },
                  {
                    kind: 'deviation',
                    moves: '4e4f 5g4f',
                    punishNote: '△４六歩と歩を進めすぎると、▲同角とただで取られます。５七で窮屈だった角も、広い場所へ出てしまいます。',
                    punishNoteEn: 'Pushing on with △4六歩 gives the pawn away to ▲同角. It also lets the cramped bishop on 5g out into the open.',
                    notes: { 1: '▲同角。歩を取り、苦しかった角が楽になりました。５五の歩も残っています。' },
                    notesEn: { 1: '▲同角 takes the pawn and frees the bishop. The pawn on 5e is still there as well.' },
                    comment: '４五の歩は、角の道を開けた時点で役目を果たしています。次は、開いた道を使う番でした。',
                    commentEn: 'The pawn did its job the moment it opened the bishop’s path. The next move had to use that path.',
                  },
                ],
              },
              {
                kind: 'alt',
                slip: [0, 2],
                moves: '3g4e 4b4e 2h5h 4e4g+',
                asks: {
                  1: '桂が歩を取り、あなたの角にも当ててきました。角を逃がす前に、その桂に守りがあるか確かめてください。',
                  3: '先手は中央を守りに行きました。前へ出たあなたの強い駒は、どこまで進めますか？',
                },
                asksEn: {
                  1: 'A knight took a pawn and attacks your bishop. Before you save the bishop, check whether anything protects that knight.',
                  3: 'Sente went to guard the center. How far can your advanced strong piece go?',
                },
                notes: {
                  0: '▲同桂。歩を取りながら、３三の角にも当てる欲張った手です。でも、この桂を守る駒はいません。',
                  1: '△同飛。桂をただで取りました。４四の歩を突いて飛車の道を開けた効果が、すぐに出ました。',
                  2: '▲５八飛。５筋を守りましたが、４筋には先手の守りがいません。',
                  3: '△４七飛成。歩を取って龍になりました。龍は隣の５七の角と、５八の飛車を同時に狙っています。',
                },
                notesEn: {
                  0: '▲同桂 greedily takes a pawn and attacks the bishop on 3c. But nothing protects this knight.',
                  1: '△同飛 takes the knight for free. Opening the rook’s file with the fourth-file pawn has already paid off.',
                  2: '▲5八飛 guards the fifth file, but nobody guards the fourth.',
                  3: '△4七飛成 takes a pawn and becomes a dragon. It attacks the bishop next to it on 5g and the rook on 5h at once.',
                },
                comment:
                  '桂を得し、龍までできました。先手が角を引いて守っても、龍は敵陣に残ります。次は守りの金銀がいない側で、龍を使って歩や香を取りながら攻めます。',
                commentEn:
                  'Gote has won a knight and made a dragon. Sente can still defend by pulling the bishop back, but the dragon stays in the camp. Next, attack from the side without golds and silvers and pick up pawns and a lance there.',
              },
            ],
          },
        ],
      },
      {
        kind: 'alt',
        slip: true,
        moves: '7g6e 7c6e 5i5h 4d4e',
        asks: {
          1: '桂が歩を取って飛び出してきました。こうなったときのために、前もって用意した駒があります。',
          3: '桂を得しました。次は、眠っている大きな駒の道を一手で開けてください。',
        },
        asksEn: {
          1: 'A knight jumped out to take your pawn. You prepared a piece for exactly this moment.',
          3: 'You won a knight. Now open the way for your sleeping strong pieces with one move.',
        },
        notes: {
          0: '▲同桂。歩を取りながら跳ねてきました。でも、後手には取り返す桂がいます。',
          1: '△同桂。前もって７三へ跳ねておいた桂で取り返します。歩一枚で桂が手に入りました。',
          2: '▲５八銀。後手の桂が次に跳ねる５七を守りました。囲いに使うはずの銀が、離れていきます。',
          3: '△４五歩。３三の角の道が通り、６六の角とにらみ合います。４二の飛車も前へ進めるようになりました。',
        },
        notesEn: {
          0: '▲同桂 grabs the pawn. But Gote has a knight ready to take back.',
          1: '△同桂 recaptures with the knight that jumped to 7c in advance. Gote gets a knight for a pawn.',
          2: '▲5八銀 guards 5g, where Gote’s knight wants to jump next. But this silver was meant for the castle.',
          3: '△4五歩 opens the diagonal of the bishop on 3c, which now faces the one on 6f. The rook on 4b can advance as well.',
        },
        comment: '桂を一枚得し、飛車と角の道も開きました。先手の囲いは仕上がっていません。次は角を交換し、手に入れた角と桂を先手玉の近くへ打ち込みます。',
        commentEn:
          'Gote is a knight ahead, the rook and bishop are open, and Sente’s castle is unfinished. Next, trade bishops and drop the bishop and the knight near Sente’s king.',
      },
    ],
  },
}
