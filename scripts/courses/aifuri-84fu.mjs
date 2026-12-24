export default {
  id: 'shikenbisha-vs-aifuri--2fu',
  title: '相振り飛車：６筋で歩を交換して８筋へ回る',
  titleEn: 'Double Ranging Rook: Trade a Pawn, Then Swing to the Eighth File',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'sankenbisha',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '先手四間飛車対後手三間飛車の標準的な駒組みを踏まえ、手順・分岐・解説をアプリ用に独自に作成。序盤は同梱のMITライセンスPetaShogi定跡、合法手と局面評価はやねうら王（https://github.com/yaneurao/YaneuraOu）で確認した。',
  startSfen: 'lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1',
  goalFormation:
    '先手の飛車が８六へ進み、持ち歩は二枚。６筋で歩を交換して一枚、８筋で歩を取り返して二枚目を手に入れた。角は７七に残って自陣を守り、飛車の前には歩がいない。後手の玉は７一で、銀と桂がすぐそばにいる。',
  goalLabel: '６筋、８筋と歩を交換し、持ち歩を二枚にする',
  ideas: [
    {
      ja: '飛車の前を、守りの付いた歩でふさがれたら、その歩は取りません。飛車を別の筋へ回し、空いている場所から攻め直します。',
      en: 'When a protected pawn shuts the file in front of your rook, do not take it. Swing the rook to another file and attack again where there is room.',
    },
    {
      ja: '逃げられない歩は、急いで取らなくて大丈夫です。先に飛車を後ろへ回すと、歩を取りながら前へ出られ、角も守りに残せます。',
      en: 'A pawn that cannot run away can wait. Bring the rook behind it first, and you capture while moving forward, with the bishop still on guard.',
    },
    {
      ja: '前へ出た飛車に相手の駒が近づいたら、その駒に守りがあるかを見ます。守りがなければ取り、あれば飛車を引きます。',
      en: 'When an enemy piece steps up to your advanced rook, check whether that piece is protected. If not, take it. If it is, step back.',
    },
  ],
  goalSfen: 'lnkg1gsnl/2s3rb1/p1ppp2pp/5pp2/9/1RP6/P1B1PPPPP/4G1K2/LNSG2SNL w 2Pp 1',
  rootComment:
    '両方が飛車を左右へ振る「相振り飛車」です。先手は６筋で歩を交換し、好きな場所へ打てる歩（持ち歩）を一枚作ります。後手に６筋を止められたら、飛車を８筋へ回して、もう一枚もらいます。飛車が横へ動く道に自分の駒がいないかを、毎回見てください。',
  rootCommentEn:
    'Both players swing their rooks sideways, so this is called a Double Ranging Rook game. Sente trades a pawn on the sixth file to get one in hand, ready to be dropped anywhere useful. When Gote shuts that file, the rook swings to the eighth and picks up another. Each time, check that none of Sente’s own pieces stands in the rook’s way along the rank.',
  line: {
    slip: [11],
    moves: '7g7f 3c3d 6g6f 8b3b 2h6h 8c8d 5i4h 8d8e 8h7g 7a7b 4h3h 4c4d',
    notes: {
      0: '▲７六歩。角の前を開けます。角はあとで８筋の守りと攻めに働きます。',
      2: '▲６六歩。角の交換を防ぎます。この歩は、６筋の攻めの先頭にもなります。',
      3: '△３二飛。後手が先に飛車を横へ振りました。先手も振ると「相振り飛車」という形になります。',
      4: '▲６八飛。６六の歩の真後ろに立ちます。歩を交換できれば、飛車が前へ出られます。',
      6: '▲４八玉。飛車が左へ動いたので、玉は右側へ囲います。',
      7: '△８五歩。次に△８六歩とぶつけて、先手の左側を乱すつもりです。',
      8: '▲７七角。８六を守ります。８八のマスも空いたので、あとで飛車が８筋へ回れます。',
      10: '▲３八玉。戦いが始まる前に、玉を中央からもう一つ離します。',
      11: '△４四歩。角の道が閉じました。６筋の歩を動かしても、すぐに角の交換にはなりません。',
    },
    notesEn: {
      0: '▲7六歩 opens the way for the bishop, which will help to defend and attack on the eighth file.',
      2: '▲6六歩 prevents a bishop trade. This pawn will also lead the attack on the sixth file.',
      3: '△3二飛. Gote swings the rook first. When both players do this, it is called Double Ranging Rook.',
      4: '▲6八飛 stands right behind the pawn on 6f. Once that pawn is traded, the rook can come forward.',
      6: '▲4八玉. The rook went left, so the king castles on the right.',
      7: '△8五歩 wants to push again with △8六歩 and upset Sente’s left side.',
      8: '▲7七角 guards 8f. It also clears 8h, so the rook can swing to the eighth file later.',
      10: '▲3八玉 takes the king one step further from the center before the fight.',
      11: '△4四歩 closes the bishops’ line, so moving the sixth-file pawn will not lead to a bishop trade at once.',
    },
    asks: {
      4: '突いておいた歩には、後ろから押す強い駒が必要です。どの筋で働かせますか？',
      8: '後手の８筋の歩が近づいてきました。守りながら、飛車があとで横へ回れる場所も空けてください。',
    },
    asksEn: {
      4: 'The pawn you pushed needs a strong piece behind it. Which file is right?',
      8: 'Gote’s eighth-file pawn is coming closer. Defend, and at the same time clear a square your rook can swing to later.',
    },
    branches: [
      {
        kind: 'main',
        moves: '4i5h 6c6d 6f6e',
        notes: {
          0: '▲５八金。中央と玉をつなぎます。飛車が前へ出たあとの守りになります。▲８六歩と先に歩を取りにいく手は、さらに得です。',
          1: '△６四歩。歩が近づき、先手から交換できる形になりました。',
          2: '▲６五歩。歩をぶつけます。取られても飛車で取り返せて、その飛車が前へ出ます。',
        },
        notesEn: {
          0: '▲5八金 links the king with the center and stays home when the rook goes forward. Going after a pawn first with ▲8六歩 gains even more.',
          1: '△6四歩 comes close enough for Sente to trade pawns.',
          2: '▲6五歩 runs into Gote’s pawn. If it is taken, the rook recaptures and comes forward.',
        },
        asks: { 2: '玉の守りは整いました。飛車が後ろにいる筋で、戦いを始めてください。' },
        asksEn: { 2: 'Your king is safe enough. Start the fight on the file where your rook stands behind the pawn.' },
        branches: [
          {
            kind: 'main',
            moves: '6d6e 6h6e',
            notes: {
              1: '▲同飛。歩を取り返し、飛車が前へ出ました。持ち歩が一枚でき、横の８五の歩も狙っています。',
            },
            notesEn: {
              1: '▲同飛 takes back and brings the rook forward. Sente has a pawn in hand, and the rook also attacks the pawn on 8e from the side.',
            },
            asks: {
              1: '歩を取られました。取り返しながら、攻めの主役を前へ出してください。',
            },
            asksEn: {
              1: 'Your pawn was taken. Take back in a way that brings your main attacker forward.',
            },
            branches: [
              {
                kind: 'main',
                moves: 'P*6c',
                notes: {
                  0: '△６三歩。歩を打って、飛車が入る道を閉じました。７二の銀がこの歩を守っています。',
                },
                notesEn: {
                  0: '△6三歩 drops a pawn to shut the rook out. The silver on 7b protects it.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '6e6h 5a6b 8g8f 8e8f',
                    notes: {
                      0: '▲６八飛。守られた歩は取らずに戻り、８筋へ回る準備をします。実戦なら、▲８五飛と歩を取る手や、▲２五飛と回る手のほうがさらに得です。',
                      1: '△６二玉。玉が、先手の攻める６筋と８筋の近くへ来ました。',
                      2: '▲８六歩。角が見張っているマスで歩をぶつけます。取られても取り返せます。',
                      3: '△同歩。歩を取りましたが、この歩を支える味方がいません。',
                    },
                    notesEn: {
                      0: '▲6八飛 leaves the protected pawn alone and gets ready to swing to the eighth file. In a real game, taking a pawn with ▲8五飛 or swinging over with ▲2五飛 gains even more.',
                      1: '△6二玉 brings the king close to the sixth and eighth files, where Sente attacks.',
                      2: '▲8六歩 runs into Gote’s pawn on a square the bishop watches, so Sente can take back.',
                      3: '△同歩 takes, but nothing supports this pawn.',
                    },
                    asks: {
                      0: '道を閉じた歩には守りが付いています。無理をせず、出発したマスまで戻って、次の攻めを用意してください。',
                      2: '６筋は止まりました。角が見張っているマスを使って、別の筋で戦いを始めてください。',
                    },
                    asksEn: {
                      0: 'The pawn that shuts you out is protected. Do not force it. Go back to where you started and get ready for the next attack.',
                      2: 'The sixth file is closed. Start a fight on another file, on a square your bishop watches.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '6h8h',
                        notes: {
                          0: '▲８八飛。急いで取らず、飛車を歩の真後ろへ回します。次に飛車で取れば、一歩もらいながら前へ出られます。',
                        },
                        notesEn: {
                          0: '▲8八飛 does not hurry. The rook goes right behind the pawn, so it can take it and move forward at the same time.',
                        },
                        asks: {
                          0: 'すぐ取ると、８筋の見張り役が前へ出てしまいます。見張りを残したまま取れるように、力を集めてください。',
                        },
                        asksEn: {
                          0: 'Taking at once pulls your guard away from home. Gather your force so that you can take and keep the guard in place.',
                        },
                        branches: [
                          {
                            kind: 'main',
                            moves: '6b7a 8h8f',
                            notes: {
                              0: '△７一玉。玉を銀のそばへ逃がしました。８六の歩は助けられません。',
                              1: '▲８六飛。歩を取りながら前へ出て、持ち歩が二枚になりました。角は７七に残っています。',
                            },
                            notesEn: {
                              0: '△7一玉 tucks the king beside the silver. The pawn on 8f cannot be saved.',
                              1: '▲8六飛 takes the pawn while moving forward. Sente has two pawns in hand, and the bishop is still on 7g.',
                            },
                            asks: {
                              1: '相手は玉を逃がしました。待っていた歩を取りながら、前へ出てください。',
                            },
                            asksEn: {
                              1: 'They moved the king to safety. Collect the pawn that was waiting for you and move forward.',
                            },
                            comment: '６筋と８筋で一枚ずつ、持ち歩を二枚にしました。△８三歩と止められたら無理をせず、▲７五歩と進めて次の攻めを作ります。',
                            commentEn:
                              'One pawn from the sixth file and one from the eighth make two in hand. If △8三歩 shuts the file, do not force it. Push ▲7五歩 and prepare the next attack.',
                          },
                          {
                            kind: 'alt',
                            moves: '8f8g+ 8h8g P*8c P*8b',
                            notes: {
                              0: '△８七歩成。取られる前に歩を成り、飛車をおびき出してきました。',
                              1: '▲同飛。と金（成った歩）を残すと危ないので、すぐに取ります。',
                              2: '△８三歩。飛車の道を歩で閉じました。',
                              3: '▲８二歩。閉じた歩の裏側へ打ちます。８一の桂には逃げるマスがなく、次に▲８一歩成と取れます。',
                            },
                            notesEn: {
                              0: '△8七歩成 promotes before the pawn is lost and lures the rook.',
                              1: '▲同飛 takes the tokin, a promoted pawn, at once. It is too dangerous to leave there.',
                              2: '△8三歩 shuts the file with a pawn.',
                              3: '▲8二歩 is dropped behind that pawn. The knight on 8a has no square to run to, and ▲8一歩成 takes it next.',
                            },
                            asks: {
                              1: '相手の歩が、あなたの陣地で成りました。残しておくと危ない駒です。',
                              3: '正面は閉じられました。その裏側に、動けない駒がいないか見てください。',
                            },
                            asksEn: {
                              1: 'Their pawn has promoted inside your camp. It is dangerous to let it live.',
                              3: 'The front door is shut. Look behind it for a piece that cannot move.',
                            },
                            comment: '次に桂を取り、と金もできます。正面が閉じたら、歩を裏側へ打つ手を探してください。',
                            commentEn: 'Next, Sente takes the knight and gets a tokin. When the front is closed, look for a pawn drop behind it.',
                          },
                        ],
                      },
                      {
                        kind: 'alt',
                        moves: '7g8f',
                        notes: {
                          0: '▲同角。すぐに歩を取る手もあります。その代わり、角が守りの場所を離れます。',
                        },
                        notesEn: {
                          0: '▲同角 takes the pawn at once, which is also playable. The price is that the bishop leaves its guard post.',
                        },
                        comment: 'これも悪い手ではありません。飛車を回してから取ると、角を守りに残したまま前へ出られます。',
                        commentEn: 'This is not a bad move. Bringing the rook first makes the same capture possible with the bishop still at home.',
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    moves: '6e2e 3b3c 2e8e',
                    notes: {
                      0: '▲２五飛。横へ大きく動き、守る駒のいない２三の歩を狙います。そこで成れれば龍（成った飛車）ができます。',
                      1: '△３三飛と上がり、横から２三の歩を守りました。',
                      2: '▲８五飛。また横へ動き、今度は守りのない８五の歩を取ります。持ち歩が二枚になりました。',
                    },
                    notesEn: {
                      0: '▲2五飛 slides far across and aims at the unprotected pawn on 2c. Promoting there would make a dragon, a promoted rook.',
                      1: '△3三飛 moves up and protects the pawn on 2c from the side.',
                      2: '▲8五飛 slides back across and takes the unprotected pawn on 8e. Sente now has two pawns in hand.',
                    },
                    comment: '後手が一つを守る間に、もう一つの歩を取りました。次は▲４四角と、中央の歩も狙えます。',
                    commentEn: 'While Gote protected one pawn, Sente took the other. Next, ▲4四角 can take the pawn in the center too.',
                  },
                  {
                    kind: 'alt',
                    moves: '6e8e',
                    notes: {
                      0: '▲８五飛。横へ動いて、守りのない歩を取ります。飛車の道が８一の桂まで通りました。',
                    },
                    notesEn: {
                      0: '▲8五飛 moves sideways and takes an unprotected pawn. The rook now looks all the way to the knight on 8a.',
                    },
                    comment: '実戦では、本線よりこの手のほうが得です。本線では、飛車と角を合わせて８筋を攻める形を練習します。',
                    commentEn: 'In a real game this gains more than the main line, which practices attacking the eighth file with rook and bishop together.',
                  },
                  {
                    kind: 'deviation',
                    moves: '6e6c+ 7b6c',
                    punishNote: '▲６三飛成と歩を取ると、△同銀で飛車を取られます。７二の銀が、その歩を守っていました。',
                    punishNoteEn: '▲6三飛成 takes the pawn, but △同銀 takes the rook. The silver on 7b was protecting that pawn.',
                    notes: {
                      1: '△同銀。歩一枚と引き換えに、飛車を失いました。',
                    },
                    notesEn: {
                      1: '△同銀. Sente has lost a rook for a single pawn.',
                    },
                    comment: '目の前の歩を取る前に、そのマスへ利いている相手の駒を数えます。守りがあれば、飛車は別の筋で働かせます。',
                    commentEn:
                      'Before taking a pawn straight ahead, count the enemy pieces that reach that square. If it is protected, use the rook on another file.',
                  },
                ],
              },
              {
                kind: 'alt',
                slip: true,
                moves: '7b6c 6e6c+ 3b6b 6c5c',
                notes: {
                  0: '△６三銀。歩を打つ代わりに、銀で止めにきました。でも、この銀を守る駒がいません。',
                  1: '▲同飛成。銀をただで取り、龍（成った飛車）を作ります。',
                  2: '△６二飛。後手の飛車が、龍の後ろに回って当ててきました。',
                  3: '▲５三龍。歩を取りながら逃げます。５一の玉への王手にもなっています。',
                },
                notesEn: {
                  0: '△6三銀 tries to stop the rook with a silver instead of a pawn. But nothing protects this silver.',
                  1: '▲同飛成 takes the silver for free and makes a dragon, a promoted rook.',
                  2: '△6二飛 comes behind the dragon and attacks it.',
                  3: '▲5三龍 escapes, takes a pawn and checks the king on 5a.',
                },
                asks: {
                  1: '銀が道をふさぎにきました。その銀を守る駒がいるか、数えてください。',
                  3: 'できたばかりの強い駒が狙われました。得をしながら動けるマスを探してください。',
                },
                asksEn: {
                  1: 'A silver has come to block you. Count the pieces that protect it.',
                  3: 'Your brand-new strong piece is attacked. Find a square where moving it gains something.',
                },
                comment: '銀を得して龍もでき、王手までかかりました。次は持ち駒の銀を、玉の近くへ打って攻めます。',
                commentEn: 'Sente has won a silver, has a dragon and gives check. Next, drop the silver near the king and attack.',
              },
            ],
          },
          {
            kind: 'alt',
            moves: '4d4e 7g2b+ 3a2b 6e6d',
            notes: {
              0: '△４五歩。角の道を開き、角どうしを向かい合わせました。',
              1: '▲２二角成。相手に先に取られる前に、角を交換します。',
              2: '△同銀。銀で取り返しました。',
              3: '▲６四歩。ぶつかっていた歩を取ります。次は▲６三歩成と、飛車の道をこじ開けます。',
            },
            notesEn: {
              0: '△4五歩 opens the diagonal, so the bishops face each other.',
              1: '▲2二角成 trades bishops before Gote can take first.',
              2: '△同銀 recaptures with the silver.',
              3: '▲6四歩 takes the pawn that was still in contact. Next, ▲6三歩成 pries the file open for the rook.',
            },
            asks: {
              1: '斜めの道が開き、角どうしが向かい合いました。相手に取られる前に、こちらから交換してください。',
              3: '交換は終わりました。ぶつかったままの場所が、まだ残っています。',
            },
            asksEn: {
              1: 'A diagonal has opened and the bishops face each other. Start the trade yourself before they do.',
              3: 'The trade is over. There is still a place where two pieces are touching.',
            },
            comment: '歩を一枚得し、６筋の歩が後手陣の入口まで進みました。次は歩を成って、飛車も一緒に攻めます。',
            commentEn: 'Sente is a pawn ahead, and the sixth-file pawn stands at the gate of Gote’s camp. Next, promote it and let the rook follow.',
          },
          {
            kind: 'alt',
            moves: '3d3e 6e6d 3e3f 3g3f 3b3f P*3g',
            notes: {
              0: '△３五歩。６筋には構わず、先手の玉の前を攻めてきました。',
              1: '▲６四歩。先にぶつかった歩を取ります。歩が後手陣の入口まで進みました。',
              2: '△３六歩。今度は玉の前で歩をぶつけてきました。',
              3: '▲同歩。取らないと、３七に歩が入って玉が危なくなります。',
              4: '△同飛。飛車が、玉の真正面に出てきました。',
              5: '▲３七歩。手に入れた歩を打って、玉の前を閉じます。玉と桂がこの歩を支えています。',
            },
            notesEn: {
              0: '△3五歩 ignores the sixth file and attacks in front of Sente’s king.',
              1: '▲6四歩 takes first. The pawn now stands at the gate of Gote’s camp.',
              2: '△3六歩 pushes into Sente’s pawn in front of the king.',
              3: '▲同歩 has to take, or a pawn on 3g endangers the king.',
              4: '△同飛 brings the rook right in front of the king.',
              5: '▲3七歩 closes the file with the pawn just won. The king and the knight support it.',
            },
            asks: {
              1: '相手は別の筋で攻めてきました。ぶつかったままの歩は、どちらが先に取れますか？',
              5: '飛車が玉の正面に来ました。いちばん安い持ち駒で道を閉じてください。',
            },
            asksEn: {
              1: 'They attack on another file. Who gets to take first where the pawns are already touching?',
              5: 'The rook stands right in front of your king. Close the road with the cheapest piece in your hand.',
            },
            comment: '守りは歩一枚で足りました。６四の歩が残っているので、次は▲６三歩成から攻めます。',
            commentEn: 'One pawn was enough to defend. The pawn on 6d is still there, so ▲6三歩成 comes next.',
          },
        ],
      },
      {
        kind: 'alt',
        moves: '8g8f 3d3e 8f8e',
        notes: {
          0: '▲８六歩。前へ出てきた８五の歩にぶつけます。７七の角が８六を守っているので、取られても取り返せます。',
          1: '△３五歩と、後手は３筋で攻めてきました。８五の歩を守る駒はいません。',
          2: '▲８五歩と歩を取ります。一歩得をして、後手の８筋には歩がいなくなりました。',
        },
        notesEn: {
          0: '▲8六歩 runs into the pawn that came to 8e. The bishop on 7g guards 8f, so Sente can take back.',
          1: '△3五歩 attacks on the third file instead. Nothing protects the pawn on 8e.',
          2: '▲8五歩 takes it. Sente is a pawn ahead, and Gote has no pawn left on the eighth file.',
        },
        comment: '△３六歩とぶつけられたら、▲同歩△同飛▲３七歩と玉の前を閉じます。そのあと飛車を８八へ回し、８筋を攻めます。',
        commentEn: 'If △3六歩 comes, close the front of the king with ▲同歩 △同飛 ▲3七歩. Then swing the rook to 8h and attack on the eighth file.',
      },
    ],
  },
}
