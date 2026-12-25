export default {
  id: 'yagura-vs-akutsu-kyusen',
  title: '矢倉対阿久津流急戦：中央でぶつかる駒を数える',
  titleEn: 'Yagura vs Akutsu Rapid Attack: Count the Pieces in the Center',
  myStrategy: 'yagura',
  opponentStrategy: 'kyusen-yagura',
  mySide: 'sente',
  userSide: 'sente',
  source: '手順は矢倉と急戦矢倉の基本形から組み立て、やねうら王の新ペタショック定跡（MIT）の候補手とエンジンで検証。解説と分岐はこのアプリのために書き下ろし。',
  goalFormation:
    '先手は８八玉・７八金・６七金・７七銀の矢倉に入った。後手は玉を４一に置いたまま、銀を４四へ進めて５五歩と仕掛けてきた。ここから、取った歩で銀を追い返し、３七の銀を中央へ加える。',
  goalLabel: '矢倉の完成と、中央の最初のぶつかり',
  ideas: [
    {
      ja: '相手の玉が途中で止まり、銀と桂が中央へ向かってきたら、次は中央の歩を突いてきます。囲いができたらすぐ右の銀を近づけ、中央に利く駒の数で負けないようにします。',
      en: 'When the opponent’s king stops halfway and a silver and knight head for the center, a central pawn push comes next. As soon as your castle is ready, bring the right silver closer so that you are not outnumbered there.',
    },
    {
      ja: '飛車に王手をかけられたら、玉を逃がす前に、その飛車を取れる駒がないか見ます。囲いの銀が持ち場に残っていれば、怖い王手がただの飛車損になります。',
      en: 'When a rook gives check, see whether anything can take it before you move the king. If the silver of your castle is still at its post, a frightening check may be just a rook given away.',
    },
    {
      ja: '中央で歩を取ると相手の銀が出てくるときは、その銀の前に打つ歩が守られるかを先に見ます。守られるなら、手に入れた歩で銀を追い返せます。',
      en: 'When taking a central pawn lets the enemy silver come forward, first check whether a pawn dropped in front of it would be protected. If so, the pawn you gained can drive the silver back.',
    },
  ],
  goalSfen: 'l4k1nl/1r1sg1gb1/2n2p1p1/p1pp1sp1p/1p2p2P1/2PPP1P2/PPSG1PS1P/1KG4R1/LNB4NL b - 1',
  rootComment:
    '後手は玉を４一に置いたまま、銀と桂を中央へ急がせます。囲いを省いて早く攻める「急戦」です。先手は金と銀の壁で玉を守る矢倉に組みながら、右の銀も中央へ近づけます。歩がぶつかったら、取ったあとに相手の何が出てくるかを先に見てください。',
  rootCommentEn:
    'Gote leaves the king on 4a and rushes a silver and a knight to the center: a quick attack that skips most of the castle. Sente builds Yagura, a wall of golds and silvers around the king, and brings the right silver toward the center too. When pawns meet, look first at what comes out after Sente takes.',
  line: {
    moves: '7g7f 8c8d 6g6f',
    notes: {
      0: '▲７六歩。角の前を開けます。',
      1: '△８四歩。後手は飛車の前の歩から動きました。',
      2: '▲６六歩。角道（角の斜めの道）を閉じて、落ち着いて囲える形にします。',
    },
    notesEn: {
      0: '▲7六歩 opens the way for the bishop.',
      1: '△8四歩. Gote starts with the pawn in front of the rook.',
      2: '▲6六歩 closes the bishop’s diagonal, so Sente can castle in peace.',
    },
    branches: [
      {
        kind: 'main',
        moves:
          '3c3d 7i6h 8d8e 6h7g 6a5b 5g5f 3a4b 2g2f 5c5d 8h7i 4b5c 5i6h 4a3b 4i5h 5a4a 5h6g 7c7d 6h7h 8a7c 2f2e 6c6d 7h8h 9c9d 6i7h 1c1d 3g3f 7a6b 3i4h 5c4d 4h3g',
        notes: {
          1: '▲６八銀。８筋の歩が伸びてくる前に、７七へ急ぎます。',
          2: '△８五歩。次に△８六歩とぶつけて、飛車の前を開ける狙いです。',
          3: '▲７七銀。８六を守ります。あとで飛車が出てきたとき、この銀が主役になります。',
          5: '▲５六歩。後手が中央から来そうなので、こちらも歩を一つ進めておきます。',
          7: '▲２六歩。飛車の前の歩も伸ばします。後手に攻めだけを考えさせないためです。',
          9: '▲７九角。８八を玉のために空けました。角は右の２四まで見渡しています。',
          10: '△５三銀。次に４四へ出て、中央の攻めの先頭に立つ銀です。',
          11: '▲６八玉。玉が囲いへ向かいます。左の金は動かさず、玉が通る７八を空けておきます。',
          12: '△３二金。２筋を守りました。',
          13: '▲５八金。次に６七へ上がり、６六の歩を支えます。',
          14: '△４一玉。後手の玉はここで止まります。残りの手は攻めに使うつもりです。',
          15: '▲６七金。６六と５六の歩を一枚で支えます。',
          16: '△７四歩。桂が７三へ跳ぶ道を空けました。',
          17: '▲７八玉。左の金を動かさずに待ったので、ここを通れます。',
          18: '△７三桂。次は６五へ跳ぶ狙いです。いまは６六の歩がそのマスを見張っています。',
          19: '▲２五歩。次に２四でぶつける狙いを見せて、後手にも守りを考えさせます。',
          20: '△６四歩。６五で歩をぶつけ、桂の跳び先を空ける準備です。',
          21: '▲８八玉。駒がぶつかる前に、中央から離れました。',
          23: '▲７八金。８七を守り、囲いが完成しました。',
          25: '▲３六歩。右の銀が通る３七を空けます。',
          27: '▲４八銀。まだ働いていない右の銀を起こします。',
          28: '△４四銀。中央で歩をぶつける準備ができました。',
          29: '▲３七銀。次に４六へ出れば、５五まで利きが届きます。',
        },
        notesEn: {
          1: '▲6八銀 hurries toward 7g before the eighth-file pawn arrives.',
          2: '△8五歩 plans △8六歩 next, to open the file in front of the rook.',
          3: '▲7七銀 guards 8f. When the rook comes out later, this silver will be the hero.',
          5: '▲5六歩. Gote seems to be coming through the center, so Sente takes a step there too.',
          7: '▲2六歩 advances the rook’s pawn, so that Gote cannot think only about attacking.',
          9: '▲7九角 leaves 8h free for the king. The bishop now sees all the way to 2d.',
          10: '△5三銀 will go to 4d and lead the attack in the center.',
          11: '▲6八玉 sets off for the castle. The left gold stays put, because the king needs to pass through 7h.',
          12: '△3二金 guards the second file.',
          13: '▲5八金 will step up to 6g and support the pawn on 6f.',
          14: '△4一玉. Gote’s king stops here. The remaining moves go into the attack.',
          15: '▲6七金 supports the pawns on 6f and 5f at once.',
          16: '△7四歩 clears 7c for the knight.',
          17: '▲7八玉 can pass because the left gold waited.',
          18: '△7三桂 wants to jump to 6e next. For now the pawn on 6f watches that square.',
          19: '▲2五歩 threatens contact on 2d, so Gote has to think about defense too.',
          20: '△6四歩 prepares contact on 6e, which would free the knight’s landing square.',
          21: '▲8八玉 gets away from the center before the pieces clash.',
          23: '▲7八金 guards 8g and completes the castle.',
          25: '▲3六歩 clears 3g for the right silver.',
          27: '▲4八銀 wakes up the right silver, which has not done anything yet.',
          28: '△4四銀. Gote is ready to make contact in the center.',
          29: '▲3七銀 can go to 4f next, where it reaches 5e.',
        },
        asks: {
          3: '後手は次に８筋で歩をぶつけ、飛車を前へ出そうとしています。動き始めた守りの駒をもう一つ進め、飛車が来るマスで取り返せるようにしてください。',
          9: '玉の部屋を空けたいところです。奥にいる駒を、右側まで見渡せる場所へ動かしてください。',
          17: '玉の旅はあと二手です。味方の駒でふさがる前に、いま空いている道を通ってください。',
          29: '後手は中央で歩をぶつける準備を終えました。歩を突いて空けておいたマスを使い、次に４六へ出られる駒を進めてください。',
        },
        asksEn: {
          3: 'Gote wants to make contact on the eighth file and bring the rook forward. Move the guard you already started one more step, so that it can take back where the rook will land.',
          9: 'Free the king’s room. Move the piece sitting there to a spot from which it sees the right side.',
          17: 'The king needs two more moves. Use the open path now, before one of your own pieces blocks it.',
          29: 'Gote is ready to make contact in the center. Use the square your pawn move cleared, and bring up the piece that can go on to 4f from there.',
        },
        branches: [
          {
            kind: 'main',
            moves: '5d5e',
            notes: {
              0: '△５五歩。後手が仕掛けてきました。４四の銀と２二の角が、この歩の後ろに控えています。',
            },
            notesEn: {
              0: '△5五歩 starts the attack. The silver on 4d and the bishop on 2b stand ready behind this pawn.',
            },
            branches: [
              {
                kind: 'main',
                moves: '5f5e 4d5e P*5f',
                notes: {
                  0: '▲同歩。まず取ります。放っておくと△５六歩と取り込まれ、囲いの金がつり出されます。',
                  1: '△同銀。銀が中央へ出て、６六の歩に当たりました。',
                  2: '▲５六歩。取った歩を銀の前に打ちます。６七の金が支えているので、銀はこの歩を取ると損をします。',
                },
                notesEn: {
                  0: '▲同歩 takes first. Otherwise △5六歩 comes, and a gold is pulled out of the castle to take back.',
                  1: '△同銀 brings the silver to the center, where it hits the pawn on 6f.',
                  2: '▲5六歩 drops the captured pawn in front of the silver. The gold on 6g supports it, so taking the pawn would cost Gote the silver.',
                },
                asks: {
                  0: '中央で歩がぶつかりました。放っておくと、囲いの駒が前へつり出されます。どう応じますか？',
                  2: '銀が中央まで出てきました。手に入れたばかりの駒を、銀が嫌がる場所に使ってください。味方が支えているマスを選びます。',
                },
                asksEn: {
                  0: 'Pawns have met in the center. If you ignore it, a castle piece will be pulled forward. How do you answer?',
                  2: 'The silver has come to the center. Use the piece you have gained where the silver hates it most, on a square a friend supports.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '5e4d 3g4f',
                    notes: {
                      0: '△４四銀。銀は元の場所へ帰りました。後手は行って戻るのに二手使いました。',
                      1: '▲４六銀。その間に右の銀が中央へ届きました。５五に利く駒の数で、もう後手に負けません。',
                    },
                    notesEn: {
                      0: '△4四銀 goes back where it came from. Gote spent two moves going out and returning.',
                      1: '▲4六銀. Meanwhile Sente’s right silver reaches the center, so Sente is no longer outnumbered on 5e.',
                    },
                    asks: {
                      1: '銀が引いて、一手の余裕ができました。中央の守りが足りるように、近くまで来ている駒を加えてください。',
                    },
                    asksEn: {
                      1: 'The silver retreated and you have a free move. Add the piece waiting nearby, so the center has enough defenders.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        slip: [2],
                        moves: '8e8f 8g8f 8b8f',
                        notes: {
                          0: '△８六歩。中央がだめなので、今度は飛車の前から攻めてきました。',
                          1: '▲同歩。歩には歩で応じます。７七の銀は動かさず、８六を見張らせておきます。',
                          2: '△同飛。飛車が王手をかけてきました。でも８六は、７七の銀が見張っているマスです。',
                        },
                        notesEn: {
                          0: '△8六歩. The center did not work, so Gote now attacks in front of the rook.',
                          1: '▲同歩. A pawn answers a pawn. The silver stays on 7g and keeps watching 8f.',
                          2: '△同飛 gives check with the rook. But 8f is the square the silver on 7g has been watching.',
                        },
                        asks: {
                          1: '取れる駒は二枚あります。次に飛車が出てくることまで考えて、見張り役を残す取り方を選んでください。',
                        },
                        asksEn: {
                          1: 'Two of your pieces can take. Think ahead to the rook coming forward, and choose the capture that keeps your watchman in place.',
                        },
                        branches: [
                          {
                            kind: 'main',
                            moves: '7g8f',
                            notes: {
                              0: '▲同銀。玉を逃がさず、飛車を取ります。早くから待っていた銀の大手柄です。',
                            },
                            notesEn: {
                              0: '▲同銀 takes the rook instead of moving the king. The silver that waited there from the start wins the prize.',
                            },
                            asks: {
                              0: '王手です。玉を動かす前に、王手をかけている駒を取れないか調べてください。',
                            },
                            asksEn: {
                              0: 'Check! Before you move the king, look for a way to take the piece that is checking.',
                            },
                            comment: '飛車を丸ごと得しました。次は▲７七銀と戻って壁を直し、それから取った飛車を後手の陣地に打つ場所を探します。',
                            commentEn:
                              'Sente has won a whole rook. Next, step back with ▲7七銀 to repair the wall, then look for a square in Gote’s camp to drop the rook.',
                          },
                          {
                            kind: 'deviation',
                            moves: 'P*8g 8f8b',
                            punishNote: '▲８七歩と歩で王手を止めると、飛車は△８二飛と無事に帰ります。▲８六同銀なら、その飛車をただで取れました。',
                            punishNoteEn:
                              'Blocking with ▲8七歩 stops the check, but the rook goes home safely with △8二飛. ▲8六同銀 would have taken it for nothing.',
                            notes: {
                              0: '▲８七歩。王手に驚いて、すぐに歩で止めました。',
                              1: '△８二飛。飛車は逃げてしまい、もう取れません。',
                            },
                            notesEn: {
                              0: '▲8七歩. Startled by the check, Sente blocks at once.',
                              1: '△8二飛. The rook has escaped and cannot be taken any more.',
                            },
                            comment: '王手への答えは三つあります。取る、止める、逃げる。この順に調べると、大きな得を見逃しません。',
                            commentEn: 'There are three answers to a check: take, block, or run. Trying them in that order makes sure no big prize is missed.',
                          },
                        ],
                      },
                      {
                        kind: 'alt',
                        moves: '6d6e 6f6e 7c6e',
                        notes: {
                          0: '△６五歩。今度は６筋です。歩を一枚渡して、桂の跳び先を作りました。',
                          1: '▲同歩。歩で取ります。次に桂が６五へ来ることは分かっています。',
                          2: '△同桂。桂が７七の銀に当たりました。桂は後ろへ戻れない駒です。',
                        },
                        notesEn: {
                          0: '△6五歩. Now the sixth file. Gote gives up a pawn to open a landing square for the knight.',
                          1: '▲同歩 takes. Sente knows the knight will come to 6e next.',
                          2: '△同桂 jumps in and hits the silver on 7g. A knight can never step back.',
                        },
                        asks: {
                          1: '桂が跳んでくる狙いは見えています。それでも一歩もらって、桂を前へ呼び込んでください。',
                        },
                        asksEn: {
                          1: 'You can see that the knight wants to jump in. Win a pawn anyway and invite the knight forward.',
                        },
                        branches: [
                          {
                            kind: 'main',
                            slip: [5],
                            moves: '7g6f 8e8f 8g8f 8b8f P*8g 8f8b 6f6e',
                            notes: {
                              0: '▲６六銀。銀を逃がしながら、桂に当て返します。逃げる手が、そのまま攻めの手になりました。',
                              1: '△８六歩。後手は桂を助けず、８筋を攻めてきました。',
                              2: '▲同歩。まず取ります。',
                              3: '△同飛。王手です。銀が６六へ出たので、今度は飛車を取れません。',
                              4: '▲８七歩。取れないときは歩で止めます。歩が飛車に当たり、飛車は逃げるしかありません。',
                              5: '△８二飛。飛車は元の場所へ帰りました。６五の桂は置き去りです。',
                              6: '▲６五銀。戻れない桂を取りました。',
                            },
                            notesEn: {
                              0: '▲6六銀 saves the silver and attacks the knight in return. The escape is an attack at the same time.',
                              1: '△8六歩 leaves the knight alone and attacks on the eighth file.',
                              2: '▲同歩 takes first.',
                              3: '△同飛 is check. The silver has moved to 6f, so this time it cannot take the rook.',
                              4: '▲8七歩. When nothing can take, a pawn blocks. It also attacks the rook, which has to run.',
                              5: '△8二飛 goes home, and the knight on 6e is left behind.',
                              6: '▲6五銀 picks up the knight that could not go back.',
                            },
                            asks: {
                              0: '銀が狙われました。ただ逃げるのではなく、逃げながら相手の駒を狙い返せる場所を探してください。',
                              4: '王手です。今度は取れる駒がいません。いちばん安く止める方法は何ですか？',
                              6: '王手は収まりました。後ろへ戻れない駒が、まだあなたの目の前にいます。',
                            },
                            asksEn: {
                              0: 'Your silver is attacked. Running is not enough: find a square from which it attacks something back.',
                              4: 'Check! This time nothing can take. What is the cheapest way to stop it?',
                              6: 'The check is over. A piece that can never step back is still standing right in front of you.',
                            },
                            comment:
                              '桂を一枚得しました。早く跳んだ桂は、支えがなければ捕まります。前に出た銀は、次に相手の歩で追われないかを確かめながら使います。',
                            commentEn:
                              'Sente has won a knight. A knight that jumps early gets caught when nothing supports it. The silver now stands far forward, so check each move that no pawn can chase it.',
                          },
                          {
                            kind: 'deviation',
                            moves: 'P*6f 6e7g+ 7h7g',
                            punishNote: '▲６六歩と桂を狙っても、次は後手の番です。△７七桂成と、先に銀を取られます。取り返しても、桂と銀の交換で先手の損です。',
                            punishNoteEn:
                              '▲6六歩 attacks the knight, but it is Gote’s turn. △7七桂成 takes the silver first, and even after the recapture Sente has lost a silver for a knight.',
                            notes: {
                              0: '▲６六歩。桂を歩で取ろうとしました。でも、銀が狙われたままです。',
                              1: '△７七桂成。取られる前に、桂が銀を取って成りました。王手にもなっています。',
                              2: '▲同金。取り返しましたが、壁の中心の銀がいなくなりました。',
                            },
                            notesEn: {
                              0: '▲6六歩 tries to win the knight with a pawn, but the silver is still under attack.',
                              1: '△7七桂成. Before it can be taken, the knight takes the silver and promotes, with check.',
                              2: '▲同金 takes back, but the silver at the heart of the wall is gone.',
                            },
                            comment: '狙い合いになったら、先に取られる駒を先に助けます。銀を逃がしてからでも、戻れない桂は逃げられません。',
                            commentEn:
                              'When both sides attack something, first save what would be taken first. The knight cannot step back, so it will still be there after the silver has moved.',
                          },
                        ],
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    moves: '5e6f 7g6f 2b6f 6g6f',
                    notes: {
                      0: '△６六銀。追われた銀が、帰らずに歩を取って飛び込んできました。',
                      1: '▲同銀。守られたマスに来た銀なので、落ち着いて取ります。',
                      2: '△同角。角で取り返して王手です。８八の玉まで斜めの道が通っています。',
                      3: '▲同金。玉を逃がさず、金で角を取ります。銀どうしの交換に加えて、角が手に入りました。',
                    },
                    notesEn: {
                      0: '△6六銀. Instead of going back, the chased silver takes a pawn and jumps in.',
                      1: '▲同銀 calmly takes the silver, which landed on a guarded square.',
                      2: '△同角 takes back with check. The diagonal runs all the way to the king on 8h.',
                      3: '▲同金 takes the bishop with the gold instead of moving the king. The silvers were traded, and Sente has won a bishop on top.',
                    },
                    asks: {
                      1: '銀が飛び込んできました。そのマスを守る味方を数えてから、囲いの金をまだ動かさずに取ってください。',
                      3: '今度は角の王手です。さっき数えた守りは、まだ残っていますか？',
                    },
                    asksEn: {
                      1: 'The silver jumped in. Count how many of your pieces guard that square, then take without moving a gold yet.',
                      3: 'Now the bishop gives check. Is one of the guards you counted still there?',
                    },
                    comment:
                      '後手は歩を一枚取るために、角を渡しました。先手の金は前へ出ているので、次は△８六歩などの攻めを一つずつ受けてから、持ち駒の角と銀で反撃します。',
                    commentEn:
                      'Gote gave up a bishop for a pawn. Sente’s gold has moved forward, so first answer threats like △8六歩 one by one, then strike back with the bishop and silver in hand.',
                  },
                ],
              },
              {
                kind: 'deviation',
                moves: '4g4f 5e5f 6g5f 4d5e',
                punishNote: '▲４六歩とほかの歩を突くと、△５六歩と取り込まれます。▲同金と取り返した金は囲いから離れ、△５五銀とすぐに狙われます。',
                punishNoteEn: 'Playing ▲4六歩 elsewhere lets △5六歩 come in. After ▲同金 the gold has left the castle, and △5五銀 attacks it at once.',
                notes: {
                  0: '▲４六歩。ぶつかった歩を放っておき、右の銀の通り道までふさいでしまいました。',
                  1: '△５六歩。後手が歩を取り込みました。',
                  2: '▲同金。取り返すと、金が囲いの外へつり出されます。',
                  3: '△５五銀。前へ出た金に銀が当たりました。後ろでは２二の角も５五を支えています。',
                },
                notesEn: {
                  0: '▲4六歩 leaves the contact alone and even blocks the right silver’s path.',
                  1: '△5六歩 takes the pawn.',
                  2: '▲同金 takes back, but the gold is pulled out of the castle.',
                  3: '△5五銀 attacks the gold that came forward. Behind the silver, the bishop on 2b supports 5e as well.',
                },
                comment: '歩がぶつかったら、ほかの手を指す前に「取り込まれたらどうなるか」を見ます。先に▲同歩と取れば、金は囲いに残りました。',
                commentEn:
                  'When pawns meet, ask what happens if Gote takes next, before playing elsewhere. Taking first with ▲同歩 would have kept the gold at home.',
              },
            ],
          },
        ],
      },
      {
        kind: 'alt',
        slip: [2, 4],
        moves: '8d8e 8h7g 8e8f 8g8f 8b8f 7g8f',
        notes: {
          0: '△８五歩。後手は飛車の前の歩を、もう一つ先まで急いで伸ばしてきました。次に△８六歩とぶつけてきます。',
          1: '▲７七角。銀が７七へ上がるには二手かかり、間に合いません。角なら一手で８六を守れます。',
          2: '△８六歩。後手はかまわず、飛車の力で破りにきました。',
          3: '▲同歩。歩で取ります。角は動かず、８六を見張ったままです。',
          4: '△同飛。飛車が出てきました。でも、そこは角が見張っているマスです。',
          5: '▲同角。飛車をただで取りました。一手で間に合う守りを選んでおいたおかげです。',
        },
        notesEn: {
          0: '△8五歩 rushes the rook’s pawn one step further. △8六歩 is coming next.',
          1: '▲7七角. The silver needs two moves to reach 7g and would be late. The bishop guards 8f in one.',
          2: '△8六歩. Gote goes ahead anyway and tries to break through with the rook.',
          3: '▲同歩 takes with the pawn. The bishop stays put and keeps watching 8f.',
          4: '△同飛 brings the rook out, right onto the square the bishop is watching.',
          5: '▲同角 takes the rook for nothing, because Sente chose a guard that was in time.',
        },
        asks: {
          1: '後手の歩が早く伸びてきました。次は８六でぶつけられます。そのマスを、たった一手で守れる駒を選んでください。',
          3: '歩をぶつけられました。見張り役を動かさずに取ってください。',
          5: '飛車が前へ出てきました。そのマスを見張っているのはだれですか？',
        },
        asksEn: {
          1: 'Gote’s pawn arrived early, and contact on 8f comes next. Choose the piece that can guard that square in a single move.',
          3: 'A pawn has run into yours. Take it without moving your watchman.',
          5: 'The rook has come forward. Who is watching that square?',
        },
        comment: '飛車を丸ごと得しました。守りは「何手で間に合うか」で選びます。次は角を安全な場所へ戻し、玉を囲ってから、取った飛車を打ちます。',
        commentEn:
          'Sente has won a whole rook. Choose a guard by how many moves it needs. Next, bring the bishop back to safety, castle the king, and then drop the captured rook.',
      },
    ],
  },
}
