export default {
  id: 'yagura-vs-gangi',
  title: '矢倉対雁木：玉を中へ入れてから２筋を攻める',
  titleEn: 'Yagura vs Gangi: Bring the King In, Then Attack the Second File',
  myStrategy: 'yagura',
  opponentStrategy: 'gangi',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '矢倉と雁木の基本配置をもとに、序盤の候補手はやねうら王の新ペタショック定跡（MIT）を参照。玉と角の経路および４筋・８筋の応酬は合法手とエンジンで検証して独自に構成し、解説は書き下ろし。',
  goalFormation:
    '先手は玉８八・金７八と６七・銀７七の矢倉に入り、４筋と２筋の歩を交換した。角どうしも交換し、飛車は３四まで出て歩を三枚持つ。後手の玉は６一で、まだ囲いに入っていない。',
  goalLabel: '矢倉に入った玉と、前へ出た飛車',
  ideas: [
    {
      ja: '相手の角の前にその歩があり、同じ斜めの線の先にあなたの歩がいたら、歩を一つ突くだけで角の攻めになります。道が開く前に、狙われる歩の守りを数えておきます。',
      en: 'When the enemy bishop waits behind its own pawn and your pawn stands further along the same line, one push becomes a bishop attack. Count the guards of your pawn before that diagonal opens.',
    },
    {
      ja: '同じマスへ飛車と角の両方で行けるときは、安い角から先に取ります。取り返されても角と角の交換で済み、最後に飛車が無事に残ります。',
      en: 'When your rook and your bishop can both take on a square, send the cheaper bishop first. If it is taken back you have only traded bishops, and your rook arrives last and stays.',
    },
    {
      ja: '相手の飛車が囲いをにらむ筋では、自分から歩を突かず、相手に突かせて歩で取ります。先に動かすと、玉の前に安全に取れない歩が残ります。',
      en: 'When the enemy rook faces your castle, do not push the pawn on that file; let the opponent push, then take with the pawn. If you move first, you get an enemy pawn in front of your king that you cannot safely take.',
    },
  ],
  goalSfen: 'ln1k3nl/1r2gsgp1/3s5/p1ppp1R1p/1p7/2PPP4/PPSG2P1P/1KG6/LN4SNL w B3Pbp 1',
  rootComment:
    '先手は矢倉を作ります。金と銀で壁を作り、玉をその奥に入れる囲いです。後手は雁木、銀を二枚横に並べて中央を守る構えです。困ったことに、先手の角が玉の部屋に座っています。角を右へ運びながら玉を入れ、歩がぶつかったら「何で取り返すか」を毎回確かめてください。',
  rootCommentEn:
    'Sente builds Yagura, a wall of golds and silvers with the king behind it. Gote answers with Gangi, two silvers side by side guarding the center. One problem: Sente’s own bishop sits in the king’s room. Move it over to the right, bring the king in, and whenever pawns meet, check which piece takes back.',
  line: {
    moves: '7g7f 3c3d 6g6f 8c8d 7i6h 7a6b 6h7g 4c4d 6i7h 3a4b 5g5f 5c5d 4i5h 6c6d 5h6g 4a3b 8h7i',
    notes: {
      0: '▲７六歩。角の前を開けます。この斜めの道を角道と呼びます。',
      1: '△３四歩。後手も角道を開け、角どうしが向かい合いました。',
      2: '▲６六歩。角道を閉じて、角の交換を断ります。これで金と銀をゆっくり並べられます。',
      3: '△８四歩。飛車の前の歩を伸ばします。後手の攻めは８筋から来ます。',
      4: '▲６八銀。次に７七へ上がり、８筋の守りに間に合わせます。',
      6: '▲７七銀。６六の歩と８六のマスを一枚で守ります。壁の中心になる銀です。',
      7: '△４四歩。後手も角道を閉じました。この歩が動くと、角道はまた開きます。',
      8: '▲７八金。後手の飛車がにらんでいる８七を守ります。',
      9: '△４二銀。６二の銀と横に並びました。これが雁木の形です。',
      10: '▲５六歩。中央の歩を一つ進めます。空いた５七は、あとで角の通り道になります。',
      12: '▲５八金。右の金も左へ運びます。あと一歩で壁に加わります。',
      14: '▲６七金。６六の歩を後ろから支えます。金二枚と銀一枚の壁ができました。',
      16: '▲７九角。玉が入る８八を空けます。角はここから右へ移っていきます。',
    },
    notesEn: {
      0: '▲7六歩 opens the way for the bishop.',
      1: '△3四歩 opens Gote’s diagonal too, so the bishops face each other.',
      2: '▲6六歩 closes the diagonal and refuses the bishop trade. Now there is time to arrange the golds and silvers.',
      3: '△8四歩 advances the pawn in front of the rook. Gote’s attack will come down the eighth file.',
      4: '▲6八銀 heads for 7g, in time to guard the eighth file.',
      6: '▲7七銀 guards the pawn on 6f and the square 8f at once. This silver is the center of the wall.',
      7: '△4四歩 closes Gote’s diagonal as well. The moment this pawn moves, the diagonal opens again.',
      8: '▲7八金 guards 8g, the square Gote’s rook is aiming at.',
      9: '△4二銀 lines up with the silver on 6b. This is the Gangi shape.',
      10: '▲5六歩 takes a step in the center. The empty square 5g will become a path for the bishop.',
      12: '▲5八金 brings the right gold over too. One more step and it joins the wall.',
      14: '▲6七金 supports the pawn on 6f from behind. The wall now has two golds and a silver.',
      16: '▲7九角 leaves 8h, where the king will live. From here the bishop travels to the right.',
    },
    asks: {
      2: '角どうしが向かい合っています。まだ交換はしたくありません。ゆっくり囲う時間を作ってください。',
      6: '後手は８筋から来ます。動き始めた守りの駒をもう一つ進め、その筋と６筋の歩を一枚で守ってください。',
      14: '前に出ている６筋の歩を、玉の近くからも支えたいところです。右から来た駒を壁に加えてください。',
      16: '壁はできましたが、玉の部屋に先客がいます。その駒にどいてもらってください。',
    },
    asksEn: {
      2: 'The bishops stand face to face. You do not want a trade yet. Buy time to build your castle.',
      6: 'Gote will come down the eighth file. Move the guard you already started one more step, so that it covers that file and your sixth-file pawn together.',
      14: 'Your advanced pawn on the sixth file wants support from near the king. Add the piece that came from the right to the wall.',
      16: 'The wall is up, but someone is sitting in the king’s room. Ask that piece to move out.',
    },
    branches: [
      {
        kind: 'main',
        moves: '8d8e 7i6h',
        notes: {
          0: '△８五歩。次に△８六歩とぶつける用意です。',
          1: '▲６八角。玉が通る７九を空けます。８六は７七の銀が見ているので、まだ慌てません。',
        },
        notesEn: {
          0: '△8五歩 prepares to run into Sente’s camp with △8六歩.',
          1: '▲6八角 clears 7i for the king. The silver on 7g is watching 8f, so there is no hurry.',
        },
        branches: [
          {
            kind: 'main',
            moves: '6a5b 6h5g 5a6a 5i6h 9c9d 6h7i 1c1d 7i8h 2b3c 2g2f 7c7d',
            notes: {
              0: '△５二金。後手は中央を固めました。',
              1: '▲５七角。６八も空き、玉の道が全部開きました。角は右の２四まで見渡しています。',
              2: '△６一玉。後手の玉は、あまり深く囲わないようです。',
              3: '▲６八玉。玉が囲いへ歩き始めます。',
              5: '▲７九玉。あと一歩です。７八の金は壁に残します。',
              7: '▲８八玉。矢倉の完成です。金二枚と銀一枚が玉を守っています。',
              8: '△３三角。角の前には４四の歩がいます。その歩が進むと、角は６六の歩に当たります。',
              9: '▲２六歩。守りが終わったので、飛車の前の歩で攻めの準備を始めます。',
              10: '△７四歩。後手は桂の出口を作りました。',
            },
            notesEn: {
              0: '△5二金 firms up Gote’s center.',
              1: '▲5七角 clears 6h, so the king’s whole path is open. The bishop now looks as far as 2d on the right.',
              2: '△6一玉. Gote’s king will not go into a deep castle.',
              3: '▲6八玉 starts the king’s walk to the castle.',
              5: '▲7九玉 is one step away. The gold on 7h stays in the wall.',
              7: '▲8八玉 completes Yagura. Two golds and a silver protect the king.',
              8: '△3三角 stands behind the pawn on 4d. When that pawn advances, the bishop will hit the pawn on 6f.',
              9: '▲2六歩. The defense is ready, so Sente starts preparing an attack with the rook’s pawn.',
              10: '△7四歩 makes an exit for the knight.',
            },
            asks: {
              1: '玉は５九から左へ歩きます。最初の一歩をふさいでいる駒を、右側でも働く場所へ移してください。',
              9: '囲いは完成しました。今度は攻める番です。飛車の前から準備を始めてください。',
            },
            asksEn: {
              1: 'The king will walk left from 5i. One piece blocks its first step. Move that piece to where it also works on the right side.',
              9: 'The castle is finished and it is your turn to attack. Start in front of your rook.',
            },
            comment: '囲いが完成しました。ここから後手が歩をぶつけてきます。ぶつかったマスに自分の駒が何枚利いているかを見て、答えを選びます。',
            commentEn:
              'The castle is complete. Gote will now start pushing pawns into Sente’s. At each contact, count how many of Sente’s pieces reach the square.',
            branches: [
              {
                kind: 'main',
                moves: '2f2e',
                notes: {
                  0: '▲２五歩。次に▲２四歩とぶつけて、飛車の前を開ける狙いです。',
                },
                notesEn: {
                  0: '▲2五歩 aims for ▲2四歩 next, to open the file in front of the rook.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '4d4e 4g4f',
                    notes: {
                      0: '△４五歩。角道が開き、６六の歩に当たりました。でもこの歩は、角と銀と金の三枚が守っています。',
                      1: '▲４六歩。進んできた歩に歩をぶつけます。取られても、５七の角で取り返せます。',
                    },
                    notesEn: {
                      0: '△4五歩 opens the diagonal, and the bishop hits the pawn on 6f. But the bishop, the silver and a gold all guard that pawn.',
                      1: '▲4六歩 runs into the advanced pawn. If Gote takes it, the bishop on 5g takes back.',
                    },
                    asks: {
                      1: '後手の角が６筋の歩に当たりました。その歩は三枚で守っています。慌てずに、出てきた歩にこちらからぶつかってください。',
                    },
                    asksEn: {
                      1: 'Gote’s bishop hits your sixth-file pawn, but three of your pieces guard it. Stay calm and challenge the pawn that came forward.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '4e4f 5g4f 6b6c 2e2d 2c2d',
                        notes: {
                          0: '△同歩。後手が歩を取りました。',
                          1: '▲同角。歩を取り返しながら角が前へ出て、６四の歩にも当たりました。',
                          2: '△６三銀。当てられた６四の歩を守りました。',
                          3: '▲２四歩。今度は２筋でぶつけます。２四には飛車と角の二枚が利いています。',
                          4: '△同歩。後手が取りました。次に何で取り返すかが大事です。',
                        },
                        notesEn: {
                          0: '△同歩 takes the pawn.',
                          1: '▲同角 takes back, and the bishop steps forward with an attack on the pawn on 6d.',
                          2: '△6三銀 protects the attacked pawn on 6d.',
                          3: '▲2四歩 makes contact on the second file. The rook and the bishop both reach 2d.',
                          4: '△同歩 takes. What Sente takes back with matters a lot.',
                        },
                        asks: {
                          1: '歩を取り返しながら、守りにいた駒を前の働く場所へ出してください。',
                          3: '飛車と、いま前へ出た駒の力が、同じマスに集まっています。そこで戦いを始めてください。',
                        },
                        asksEn: {
                          1: 'Take back and, in the same move, bring a defending piece out to where it works.',
                          3: 'Your rook and the piece you moved up both reach the same square. Start the fight there.',
                        },
                        branches: [
                          {
                            kind: 'main',
                            moves: '4f2d 3c2d 2h2d P*2b 2d3d',
                            notes: {
                              0: '▲同角。飛車ではなく、安い角から取ります。取り返されても角と角の交換です。',
                              1: '△同角。後手も角で取り返しました。',
                              2: '▲同飛。最後に飛車が入りました。もうこの飛車を取れる駒はいません。',
                              3: '△２二歩。飛車が成るのを歩で防ぎました。',
                              4: '▲３四飛。守りのない歩も取ります。飛車は横にも利くので、近くの歩をいつも見ておきます。',
                            },
                            notesEn: {
                              0: '▲同角 takes with the cheaper bishop, not the rook. If it is taken back, only bishops are traded.',
                              1: '△同角 takes back with the bishop.',
                              2: '▲同飛. The rook arrives last, and nothing is left that can take it.',
                              3: '△2二歩 drops a pawn to stop the rook from promoting.',
                              4: '▲3四飛 takes an unguarded pawn. A rook also looks sideways, so always check the pawns next to it.',
                            },
                            asks: {
                              0: '取れる駒は二枚あります。でも、後手の角もこのマスを見ています。取り返されたとき、損が小さいのはどちらですか？',
                              4: '前へ出た駒のそばに、守りのない駒がいます。何が取れるか探してください。',
                            },
                            asksEn: {
                              0: 'Two of your pieces can take, but Gote’s bishop watches this square too. Which one costs you less if it is taken back?',
                              4: 'Something unprotected stands near your advanced piece. Find what you can take.',
                            },
                            comment:
                              '角どうしを交換し、歩を一枚多く持ちました。先手の玉は矢倉の中、後手の玉は囲いの外です。飛車は追われたら３六へ引けます。次は右の銀と桂を攻めに加えます。',
                            commentEn:
                              'The bishops are traded and Sente is a pawn up. Sente’s king sits inside Yagura, while Gote’s king has no castle. If the rook is chased it can drop back to 3f. Next, bring the right silver and knight into the attack.',
                          },
                          {
                            kind: 'deviation',
                            moves: '2h2d 3c2d 4f2d',
                            punishNote:
                              '▲２四同飛と飛車から取ると、△同角と取られます。▲同角と取り返しても、飛車を渡して角と歩を取っただけです。安い角から取れば、角どうしの交換で済みました。',
                            punishNoteEn:
                              'If the rook takes first, △同角 captures it. ▲同角 takes back, but Sente has given a rook for a bishop and a pawn. Taking with the bishop first would have traded equal pieces.',
                            notes: {
                              0: '▲同飛。飛車から取りました。でも、３三の角もこのマスを見ています。',
                              1: '△同角。飛車を取られました。',
                              2: '▲同角。角は取り返しましたが、飛車のほうが大きな駒です。',
                            },
                            notesEn: {
                              0: '▲同飛 takes with the rook, but the bishop on 3c watches this square too.',
                              1: '△同角 takes the rook.',
                              2: '▲同角 takes the bishop back, but the rook was worth more.',
                            },
                            comment: '同じマスへ二枚で行けるときは、安い駒が先です。いちばん大事な駒は、最後に入るようにします。',
                            commentEn: 'When two pieces can take on the same square, the cheaper one goes first. Let the most valuable piece arrive last.',
                          },
                        ],
                      },
                      {
                        kind: 'alt',
                        slip: true,
                        moves: '3c6f 5g6f 4e4f 6f1a+',
                        notes: {
                          0: '△６六角。開いた道を通って、角で歩を取ってきました。でも、そこは三枚で守っているマスです。',
                          1: '▲同角。歩一枚で角が手に入りました。角で取ると、後手の陣地の隅まで見通せます。',
                          2: '△４六歩。後手も歩を取りましたが、もっと大事なところが空いています。',
                          3: '▲１一角成。隅の香を取り、馬（成った角。上下左右にも一つ動ける）ができました。',
                        },
                        notesEn: {
                          0: '△6六角 uses the open line to grab a pawn. But three pieces guard that square.',
                          1: '▲同角 wins a bishop for a pawn. Taking with the bishop also opens a view into the far corner of Gote’s camp.',
                          2: '△4六歩 takes a pawn as well, but leaves something more important open.',
                          3: '▲1一角成 takes the lance in the corner and makes a horse, a promoted bishop that can also step one square straight.',
                        },
                        asks: {
                          1: '歩を取られました。取り返せる駒は三枚あります。取ったあと、いちばん遠くまで働くのはどれですか？',
                          3: '取り返した駒の前に、長い道が開いています。その先に何があるか見てください。',
                        },
                        asksEn: {
                          1: 'Your pawn was taken. Three of your pieces can take back. Which one works farthest from there?',
                          3: 'A long line has opened in front of the piece that took back. Look at what waits at the end of it.',
                        },
                        comment:
                          '角と香を得しました。後手は守りの数を数えずに歩を取ってしまいました。次は馬で２一の桂も狙いながら、持ち駒の角を打つ場所を探します。',
                        commentEn:
                          'Sente has won a bishop and a lance. Gote took a pawn without counting the guards. Next, aim the horse at the knight on 2a and look for a square to drop the extra bishop.',
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    slip: [0, 2],
                    moves: '7d7e 7f7e 8a7c 7e7d 7c6e 6f6e',
                    notes: {
                      0: '△７五歩。後手が７筋で歩をぶつけてきました。',
                      1: '▲同歩。後手には持ち歩がないので、取ったあとに歩で追われる心配がありません。',
                      2: '△７三桂。桂を跳ねて、攻めに加えようとしています。',
                      3: '▲７四歩。桂のすぐ前へ歩を進めます。桂は真ん前の駒を取れないので、逃げるしかありません。',
                      4: '△６五桂。銀に当てながら跳んできました。でも、そこは６六の歩の目の前です。',
                      5: '▲同歩。歩で桂を取りました。７四の歩も、次に７三で成る狙いです。',
                    },
                    notesEn: {
                      0: '△7五歩 makes contact on the seventh file.',
                      1: '▲同歩 is safe. Gote has no pawn in hand, so there is nothing to drop in front of the silver afterwards.',
                      2: '△7三桂 brings the knight out to join the attack.',
                      3: '▲7四歩 steps right in front of the knight. A knight cannot take what stands directly ahead of it, so it has to run.',
                      4: '△6五桂 jumps out and hits the silver, but lands right in front of the pawn on 6f.',
                      5: '▲同歩 takes the knight with a pawn. The pawn on 7d also wants to promote on 7c next.',
                    },
                    asks: {
                      1: '７筋で歩がぶつかりました。得をしてよいか、後手の持ち駒も見て決めてください。',
                      3: '跳ねてきた駒は、すぐ前の敵を取れません。そこを、いちばん安い駒で攻めてください。',
                      5: '銀が狙われました。逃げる前に、飛んできた駒を取れる味方がいないか見てください。',
                    },
                    asksEn: {
                      1: 'Pawns meet on the seventh file. Is it safe to gain something here? Look at what Gote has in hand too.',
                      3: 'The piece that jumped out cannot take what is right in front of it. Attack it there with your cheapest piece.',
                      5: 'Your silver is attacked. Before running, look for a friend that can take the piece that jumped in.',
                    },
                    comment:
                      '桂を一枚得し、７四の歩が成る狙いも残りました。跳ねた桂は後ろへ戻れないので、歩で追うとよく捕まります。次は▲７三歩成を見せながら攻めます。',
                    commentEn:
                      'Sente has won a knight, and the pawn on 7d is ready to promote. A knight can never step back, so chasing it with a pawn often catches it. Next, keep the threat of ▲7三歩成 while attacking.',
                  },
                ],
              },
              {
                kind: 'alt',
                moves: '9g9f 8e8f 8g8f',
                notes: {
                  0: '▲９六歩。玉の逃げ道を端に作って待つ手です。後手の飛車がいる８筋には、自分から触りません。',
                  1: '△８六歩。後手が８筋で歩をぶつけてきました。飛車の前を開ける狙いです。',
                  2: '▲同歩。歩で取り、銀は７七に残します。△同飛と来たら、その銀で飛車を取れます。',
                },
                notesEn: {
                  0: '▲9六歩 makes an escape square for the king and waits. Sente does not touch the eighth file, where Gote’s rook stands.',
                  1: '△8六歩 makes contact on the eighth file, hoping to open the way for the rook.',
                  2: '▲同歩 takes with the pawn and leaves the silver on 7g. If △同飛 follows, that silver takes the rook.',
                },
                asks: {
                  2: '後手は飛車の前を開けたがっています。壁の真ん中の駒を動かさずに受けてください。',
                },
                asksEn: {
                  2: 'Gote wants to open the way for the rook. Answer without moving the piece in the middle of your wall.',
                },
                comment: '守りがそろった場所では、相手に攻めさせてから取るほうが得です。歩を一枚得しました。自分の攻めは、守りの薄い２筋で始めます。',
                commentEn:
                  'Where the guards are in place, it pays to let the opponent start and then take. Sente has won a pawn. Sente’s own attack begins on the second file, where Gote is thin.',
              },
              {
                kind: 'deviation',
                moves: '8g8f 8e8f',
                notes: {
                  0: '▲８六歩。後手の飛車が待っている筋で、玉の前の歩を自分から動かしてしまいました。',
                  1: '△同歩。８七が空き、後手の歩が玉のすぐ前に残りました。次は８七で成る狙いです。',
                },
                notesEn: {
                  0: '▲8六歩 moves the pawn in front of the king on the very file where Gote’s rook is waiting.',
                  1: '△同歩. Now 8g is empty and Gote’s pawn stands right in front of the king, ready to promote on 8g.',
                },
                punishNote: '相手の飛車がいる筋で玉の前の歩を突くと、△同歩と取られ、安全に取り返せない歩が残ります。',
                punishNoteEn: 'Pushing the king’s own pawn on the rook’s file lets △同歩 in, and leaves an enemy pawn there that cannot be taken safely.',
                comment: '同じ８筋でも、相手から突いてきたときとは結果が逆です。飛車がにらむ筋の歩は、玉を守る扉です。自分から開けないようにします。',
                commentEn:
                  'On the same file, everything is reversed when Sente pushes first. The pawn on the enemy rook’s file is the door to the king. Keep it shut.',
                branches: [
                  {
                    kind: 'deviation',
                    moves: '7g8f 8b8f',
                    notes: {
                      0: '▲同銀。歩は取り返しましたが、８六には後手の飛車が直接利いています。守る味方もいません。',
                      1: '△同飛。銀を取られ、王手までかけられました。',
                    },
                    notesEn: {
                      0: '▲同銀 takes the pawn back, but Gote’s rook bears directly on 8f and nothing guards the silver there.',
                      1: '△同飛 takes the silver, with check.',
                    },
                    punishNote: '▲８六同銀と歩を取り返すと、△同飛と銀を取られ、王手にもなります。',
                    punishNoteEn: 'Taking back with ▲8六同銀 lets △同飛 win the silver, with check.',
                    comment: '取り返す前に、そのマスへ利く相手の駒と自分の守りを数えます。守りがゼロなら、取った駒はそのまま取られます。',
                    commentEn:
                      'Before taking back, count the enemy pieces that reach the square and the guards behind it. With no guard at all, the piece that takes is lost.',
                  },
                ],
              },
            ],
          },
          {
            kind: 'alt',
            slip: [2],
            moves: '8e8f 8g8f 8b8f 7g8f',
            notes: {
              0: '△８六歩。囲いができる前に、飛車の力で破ろうとしてきました。',
              1: '▲同歩。歩には歩で応じます。７七の銀は動かさず、８六を見張らせておきます。',
              2: '△同飛。歩を取り返して前へ出てきましたが、そこは銀が見張っているマスです。',
              3: '▲同銀。飛車をただで取りました。早めに上がった銀が、待ち伏せになっていました。',
            },
            notesEn: {
              0: '△8六歩 tries to break in with the rook before the castle is finished.',
              1: '▲同歩 answers a pawn with a pawn. The silver stays on 7g and keeps watching 8f.',
              2: '△同飛 takes back and comes forward, right onto the square the silver is watching.',
              3: '▲同銀 takes the rook for nothing. The silver that moved up early was lying in wait.',
            },
            asks: {
              1: '歩をぶつけられました。次に飛車が出てくることまで考えて、取る駒を選んでください。',
              3: '飛車が前へ出てきました。そのマスに届くあなたの駒はいませんか？',
            },
            asksEn: {
              1: 'A pawn has run into yours. Think ahead to the rook coming forward, then choose what takes.',
              3: 'The rook has come forward. Does one of your pieces reach that square?',
            },
            comment: '飛車を丸ごと得しました。次は▲７七銀と戻って壁を直し、玉を囲ってから、取った飛車を後手の陣地へ打ちます。',
            commentEn: 'Sente has won a whole rook. Next, step back with ▲7七銀 to repair the wall, castle the king, and then drop the rook into Gote’s camp.',
          },
        ],
      },
      {
        kind: 'alt',
        slip: [4],
        moves: '6d6e 6f6e 4d4e 2g2f 2b7g+ 8i7g',
        notes: {
          0: '△６五歩。後手がいきなり６筋で歩をぶつけてきました。',
          1: '▲同歩。取って大丈夫です。後手の角道は、後手自身の４四の歩がふさいでいます。',
          2: '△４五歩。その歩が動いて角道が開きました。今度は７七の銀に当たっています。',
          3: '▲２六歩。慌てて受けません。７七の銀は７八の金と８九の桂が守っています。その間に飛車の前を進めます。',
          4: '△７七角成。角で銀を取り、王手をかけてきました。',
          5: '▲同桂。守っていた桂で取り返します。銀を一枚渡して、角が手に入りました。',
        },
        notesEn: {
          0: '△6五歩. Gote suddenly makes contact on the sixth file.',
          1: '▲同歩 is safe. Gote’s bishop is blocked by Gote’s own pawn on 4d.',
          2: '△4五歩 moves that pawn, and the diagonal opens. The bishop now hits the silver on 7g.',
          3: '▲2六歩. No panic: the gold on 7h and the knight on 8i both guard the silver. Sente uses the time to advance on the rook’s file.',
          4: '△7七角成 takes the silver with check.',
          5: '▲同桂 takes back with the knight that was on guard. Sente gave a silver and got a bishop.',
        },
        asks: {
          1: 'いきなり歩がぶつかりました。後手の角がこちらまで届くかを見て、届かないなら得をしてください。',
          3: '角道が開き、銀に当たりました。守りの数を数えてください。足りていれば、自分の攻めを進める番です。',
          5: '王手です。さっき数えた守りの駒のうち、壁の金を動かさずに取れるのはどれですか？',
        },
        asksEn: {
          1: 'Pawns meet all of a sudden. See whether Gote’s bishop reaches your side. If it does not, go ahead and gain something.',
          3: 'The diagonal opened and your silver is attacked. Count its guards. If there are enough, spend your turn on your own attack.',
          5: 'Check! Of the guards you counted, which one can take back without moving a gold of your wall?',
        },
        comment: '歩を一枚得し、銀と引き換えに角も手に入れました。次は▲５七角から玉を囲いに入れ、安全になってから持ち駒の角を使います。',
        commentEn:
          'Sente is a pawn up and got a bishop for a silver. Next, play ▲5七角 and bring the king into the castle, then use the extra bishop once the king is safe.',
      },
    ],
  },
}
