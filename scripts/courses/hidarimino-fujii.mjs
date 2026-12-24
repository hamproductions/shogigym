export default {
  id: 'shikenbisha-vs-hidarimino--24fu',
  title: '四間飛車対左美濃：囲う前に２筋を守る',
  titleEn: 'Fourth File Rook vs Left Mino: Guard the Second File First',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'ibisha',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '四間飛車と左美濃の標準的な配置から独自に構成。序盤の候補手はやねうら王の新ペタショック定跡（MIT、https://github.com/yaneurao/YaneuraOu）を参照し、以後の応酬は合法手とエンジンで検証。解説は書き下ろし。',
  goalFormation:
    '後手は３二の金で２筋を守り、４筋の歩を交換して先手の銀を５七へ押し戻した。４五の歩は４四の銀が守り、７三の桂も攻めに加わる。玉は５一のままなので、このあと囲う。先手は玉８八・銀７八の左美濃。',
  goalLabel: '２筋を守り、４五の歩を銀で支える',
  ideas: [
    {
      ja: '囲う前に、相手が次に何をできるかを一手だけ考えます。駒の交換から破られる筋があれば、囲いより先にそこを守ります。守ってからでも玉は間に合います。',
      en: 'Before you castle, ask what they could do on the next move. If a trade would let them break through somewhere, guard that place first. Your king still has time afterwards.',
    },
    {
      ja: '角を取り返すときは、取る駒を選ぶ前に、守りのなくなるマスを探します。相手は交換した角を、すぐそこへ打てます。',
      en: 'When you take a bishop back, look for the square that would lose its guard before you choose the piece. They can drop the traded bishop there at once.',
    },
    {
      ja: '相手の玉が自分の角の真後ろに入ったら、閉じていた角道を開きます。角の交換がいつも玉のすぐそばで起こるので、相手は気軽に駒を動かせなくなります。',
      en: 'When their king settles right behind its own bishop, open your closed bishop line. Any bishop trade now happens next to the king, so they can no longer move freely.',
    },
    {
      ja: '飛車と伸ばした歩の間に自分の銀がいたら、その歩は守られていないと考えます。相手がぶつけてきたら先に取り、取られるのを待たずに歩の交換にします。',
      en: 'When your own silver stands between your rook and an advanced pawn, treat that pawn as undefended. If they make contact, capture first and turn it into an even trade.',
    },
  ],
  goalSfen: 'l3k2nl/3sgrg2/2n3bp1/pppppsp1p/5p1P1/P1PPP1P1P/1PB1S4/1KS1GR3/LN1G3NL b P 1',
  rootComment:
    '先手は左美濃（玉を８八に入れ、７八の銀で守る囲い）に組み、飛車で２筋の突破を狙ってきます。後手は四間飛車（飛車を自分から見て左から４筋目に置く戦法）です。４五まで歩を伸ばし、角で先手玉のほうをにらみます。後手の玉はまだ真ん中なので、先に相手の狙いを止め、それから囲う順番が大切です。',
  rootCommentEn:
    'Sente builds a Left Mino, with the king on 8h behind a silver on 7h, and wants to break through on the second file with the rook. Gote plays Fourth File Rook, with the rook on the fourth file from Gote’s left, pushes a pawn to 4e and points the bishop at Sente’s king. Gote’s king is still in the center, so the order matters: stop the threat first, castle afterwards.',
  line: {
    moves: '7g7f 3c3d 8h7g 8b4b 2g2f 4c4d 5i6h 3a3b 2f2e',
    asks: {
      5: '二枚の角が向かい合っています。まだ交換したくないので、斜めの道を閉じてください。',
    },
    asksEn: {
      5: 'The two bishops face each other. You do not want a trade yet, so close the diagonal between them.',
    },
    notes: {
      0: '▲７六歩。角の前を開けました。',
      1: '△３四歩。後手も角の前を開けます。角を３三へ上げて２筋を守る準備にもなります。',
      2: '▲７七角。８八を空けて、玉が入る場所を作りました。左美濃に囲う合図です。',
      3: '△４二飛。飛車を左から４筋目に置きます。後手の角は３一の銀が守っているので、角を取られても取り返せます。',
      4: '▲２六歩。飛車の前の歩を進め、２筋を攻める準備です。',
      5: '△４四歩。歩で角の道を閉じ、交換を避けます。後ろに飛車がいるので、この歩はあとで力強く進めます。',
      6: '▲６八玉。玉を左側へ動かし始めました。',
      7: '△３二銀。２三を守りながら、次に４三へ上がる準備をします。',
      8: '▲２五歩。次に▲２四歩とぶつけ、飛車を前へ出すつもりです。',
    },
    notesEn: {
      0: '▲7六歩 opens the bishop’s path.',
      1: '△3四歩 opens Gote’s path too, and lets the bishop step up to 3c later to guard the second file.',
      2: '▲7七角 empties 8h for the king. This is the sign of a Left Mino.',
      3: '△4二飛 puts the rook on the fourth file from Gote’s left. The silver on 3a protects the bishop, so Gote can take back if Sente trades.',
      4: '▲2六歩 prepares an attack with the rook on the second file.',
      5: '△4四歩 closes the diagonal and avoids the trade. With the rook behind it, this pawn can advance strongly later.',
      6: '▲6八玉 starts moving the king to the left.',
      7: '△3二銀 guards 2c and gets ready to step up to 4c.',
      8: '▲2五歩 plans ▲2四歩 next, to bring the rook forward.',
    },
    branches: [
      {
        kind: 'main',
        moves: '2b3c',
        asks: {
          0: '先手は次に２筋の歩をぶつけ、飛車を前へ出すつもりです。銀は動かさずに、飛車が出てきたら取り返せる形にしてください。',
        },
        asksEn: {
          0: 'Sente will push a pawn into yours on the second file and bring the rook forward. Leave your silver where it is, and set things up so that you can take that rook.',
        },
        notes: {
          0: '△３三角。２四に角を利かせます。▲２四歩△同歩▲同飛と来たら、△同角で飛車を取れます。',
        },
        notesEn: {
          0: '△3三角 covers 2d. If Sente plays ▲2四歩 △同歩 ▲同飛, then △同角 takes the rook.',
        },
        branches: [
          {
            kind: 'main',
            moves: '6h7h 4d4e',
            asks: {
              1: '先手の玉が、角のすぐ後ろまで来ました。閉じていた斜めの道を開いて、落ち着かなくさせてください。',
            },
            asksEn: {
              1: 'Sente’s king has come close behind its bishop. Reopen the diagonal you closed and make it uncomfortable there.',
            },
            notes: {
              0: '▲７八玉。角の後ろの８八へ向かっています。',
              1: '△４五歩。角の道が開き、７七の角に当たります。先手は玉のそばで角を交換される心配が続きます。',
            },
            notesEn: {
              0: '▲7八玉 heads for 8h, behind the bishop.',
              1: '△4五歩 opens the diagonal and attacks the bishop on 7g. Sente now has to worry about a bishop trade right next to the king.',
            },
            branches: [
              {
                kind: 'main',
                moves: '7h8h 3b4c 7i7h',
                asks: {
                  1: '先手はもうすぐ玉を囲い終えます。真ん中での戦いに備えて、守りにも攻めにも使える駒を前へ出してください。',
                },
                asksEn: {
                  1: 'Sente is about to finish castling. Get ready for a fight in the center: bring forward a piece that can both defend and attack.',
                },
                notes: {
                  0: '▲８八玉。左美濃の玉の位置です。７七の角は玉も守っています。',
                  1: '△４三銀。銀を中央へ進めます。その代わり、２三を守る駒が減りました。次の手で埋めます。',
                  2: '▲７八銀。左美濃の骨組みができました。守りが済んだので、次は攻めてきます。',
                },
                notesEn: {
                  0: '▲8八玉 reaches the Left Mino square. The king also protects the bishop on 7g.',
                  1: '△4三銀 brings the silver toward the center. In return, 2c has lost a defender, and the next move will fill that gap.',
                  2: '▲7八銀 completes the frame of the Left Mino. The defense is done, so an attack comes next.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '4a3b',
                    asks: {
                      0: '玉を囲いたいところですが、先手は次に角を交換して２筋を攻める準備ができています。先にどこを守りますか？',
                    },
                    asksEn: {
                      0: 'You would like to castle, but Sente is ready to trade bishops and attack the second file. What do you guard first?',
                    },
                    notes: {
                      0: '△３二金。２三と３三を一枚で守ります。先に玉を囲うと、角を交換されて２筋を破られます。相手の狙いを止めてから囲います。',
                    },
                    notesEn: {
                      0: '△3二金 guards 2c and 3c with one piece. If Gote castles first, Sente trades bishops and breaks the second file. Stop the threat, then castle.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '4i5h 6a5b 6g6f 7c7d 3i4h 6c6d 5g5f 9c9d 4h5g 5c5d 9g9f 1c1d 1g1f 8c8d',
                        asks: {
                          9: '先手の銀が中央に並びました。いちばん安い駒で、真ん中へ出てこられないように抑えてください。',
                        },
                        asksEn: {
                          9: 'Sente’s silver has lined up in the center. Use your cheapest piece to keep it from stepping into the middle of the board.',
                        },
                        notes: {
                          0: '▲５八金。金を中央へ寄せて守りを固めました。',
                          1: '△５二金。２筋の守りが間に合ったので、もう一枚の金で４三の銀を後ろから支えます。',
                          2: '▲６六歩。今度は先手が角の道を閉じ、交換を避けました。',
                          3: '△７四歩。８一の桂が跳ねる場所を空け、７筋からも攻められるようにします。',
                          4: '▲４八銀。右の銀も中央へ使い始めました。',
                          5: '△６四歩。▲６五歩と伸ばされる前に、６五へ利かせて中央を広く取ります。',
                          7: '△９四歩。端を突いて様子を見ます。先手の右の銀がどこへ来るかを見てから、５筋の形を決めます。',
                          8: '▲５七銀。６六と４六を支えました。次は▲４六歩とぶつけるつもりです。',
                          9: '△５四歩。５五に利かせて、先手の銀や歩が真ん中へ出てくるのを止めます。',
                          11: '△１四歩。中央の形を崩さずに、相手の出方を見ます。▲１五歩まで伸ばされて端が狭くなるのも防ぎます。',
                          13: '△８四歩。８八の玉のすぐ前へ歩を近づけます。すぐの攻めではなく、あとで効いてくる圧力です。',
                        },
                        notesEn: {
                          0: '▲5八金 brings a gold to the center for defense.',
                          1: '△5二金 supports the silver on 4c from behind, now that the second file is safe.',
                          2: '▲6六歩. This time Sente closes the diagonal to avoid the trade.',
                          3: '△7四歩 makes room for the knight on 8a and prepares play on the seventh file too.',
                          4: '▲4八銀 begins to bring the right silver to the center.',
                          5: '△6四歩 covers 6e before Sente can push there, and claims space in the center.',
                          7: '△9四歩 waits on the edge. Gote decides the center only after seeing where Sente’s right silver goes.',
                          8: '▲5七銀 supports 6f and 4f. The next idea is ▲4六歩, running into Gote’s pawn.',
                          9: '△5四歩 covers 5e, so Sente’s silver and pawn cannot step into the middle.',
                          11: '△1四歩 waits without disturbing the center, and stops Sente from squeezing the edge with ▲1五歩.',
                          13: '△8四歩 brings a pawn closer to the king on 8h. It is pressure for later, not an attack right now.',
                        },
                        branches: [
                          {
                            kind: 'main',
                            moves: '4g4f 4e4f 5g4f 4c4d 2h4h 7a6b 3g3f P*4e 4f5g 8a7c',
                            asks: {
                              1: '伸ばした歩がぶつけられました。自分の銀が飛車の道をふさいでいて、この歩は守れません。取られる前にどうしますか？',
                              3: '先手の銀が前へ出てきました。これ以上進ませないように、正面で止めてください。',
                              5: 'いちばん大事な駒は、まだ真ん中にいます。戦いが広がる前に、そのすぐ横を固めてください。',
                              7: '交換で手に入れた駒があります。前へ出てきた相手の銀を、その駒で追い返してください。',
                              9: '相手の銀は下がりました。手が空いたので、まだ眠っている攻め駒を一枚起こしてください。',
                            },
                            asksEn: {
                              1: 'Sente’s pawn has run into your advanced pawn. Your own silver blocks your rook, so the pawn has no protection. What do you do before it is taken?',
                              3: 'Sente’s silver has come forward. Meet it head-on and stop it from going any further.',
                              5: 'Your most precious piece is still in the center. Before the fight spreads, strengthen the square right beside it.',
                              7: 'The trade put a piece in your hand. Use it to drive the advanced silver back.',
                              9: 'The silver has gone back, and you have a free move. Wake up an attacking piece that is still asleep.',
                            },
                            notes: {
                              0: '▲４六歩。守りのない４五の歩を狙っています。４三の銀が、４二の飛車の道をふさいでいるからです。',
                              1: '△同歩。取られる前に自分から取り、歩と歩の交換にします。',
                              2: '▲同銀。銀が前へ出ました。５七からいなくなったので、６六の歩を守る駒は一枚減っています。',
                              3: '△４四銀。４五、３五、５五に利かせて、先手の銀を止めます。角の道はふさぎますが、銀どうしがにらみ合って釣り合います。',
                              4: '▲４八飛。飛車を４筋へ回し、４六の銀を後ろから支えました。',
                              5: '△６二銀。玉のすぐ横に銀を上げ、５三と６三を守ります。玉がまだ真ん中なので、まわりを先に固めます。',
                              6: '▲３六歩。桂が出る３七を空けました。',
                              7: '△４五歩。手に入れた歩を打って、４六の銀に当てます。今度は４四の銀が守っているので、この歩は取られません。',
                              8: '▲５七銀。歩に追われて、銀が元の場所へ戻りました。',
                              9: '△７三桂。桂を跳ねて、攻めに使えるようにします。ここから６五や８五へ跳べます。',
                            },
                            notesEn: {
                              0: '▲4六歩 targets the pawn on 4e. It has no protection, because the silver on 4c blocks the rook on 4b.',
                              1: '△同歩 captures first and turns it into an even pawn trade.',
                              2: '▲同銀 brings the silver forward. Having left 5g, it no longer helps protect the pawn on 6f.',
                              3: '△4四銀 covers 4e, 3e and 5e and stops Sente’s silver. It blocks Gote’s bishop, but the two silvers now hold each other in place.',
                              4: '▲4八飛 moves the rook behind the silver on 4f to support it.',
                              5: '△6二銀 steps up beside the king and guards 5c and 6c. The king is still in the center, so its surroundings come first.',
                              6: '▲3六歩 empties 3g for the knight.',
                              7: '△4五歩 drops the captured pawn against the silver on 4f. This time the silver on 4d protects it, so it cannot be taken for free.',
                              8: '▲5七銀 is chased back to where it came from.',
                              9: '△7三桂 brings the knight out for the attack. From here it can jump to 6e or 8e.',
                            },
                            comment:
                              '最初は守りのなかった４五の歩が、今は銀に守られています。先手の銀は引かされ、後手は桂も使えるようになりました。次は玉を真ん中から動かして囲います。',
                            commentEn:
                              'The pawn on 4e had no protection before. Now a silver guards it, Sente’s silver has been pushed back, and Gote’s knight is out. Next, move the king off the center and castle.',
                          },
                        ],
                      },
                      {
                        kind: 'alt',
                        moves: '7g3c+ 2a3c 2e2d 2c2d 2h2d P*2c 2d2h 5a6b',
                        asks: {
                          1: '角を取り返してください。今度は、さっき上げた守りの駒が、打ち込まれやすいマスを見張っています。',
                          5: '飛車が目の前まで来ました。手に入れたいちばん安い駒を、飛車のすぐ前に打って止めてください。',
                          7: '攻めは止まりました。後回しにしていた仕事を始めてください。',
                        },
                        asksEn: {
                          1: 'Take the bishop back. This time the defender you moved up last watches the square where a bishop could be dropped.',
                          5: 'The rook has come right up to your camp. Drop the cheapest piece you have won right in front of it, so it cannot come any closer.',
                          7: 'The attack has stopped. Start the job you had put off until now.',
                        },
                        notes: {
                          0: '▲３三角成。守りが入ったのに、角を交換して２筋を攻めてきました。',
                          1: '△同桂。３二の金が２二にも利いているので、桂で取っても角を打ち込まれません。',
                          2: '▲２四歩。飛車の前の歩をぶつけてきました。',
                          3: '△同歩。歩で取って、持ち駒の歩を一枚手に入れます。次の受けに使えます。',
                          4: '▲同飛。飛車が前へ出て、２筋の入り口まで来ました。',
                          5: '△２三歩。手に入れた歩を、飛車のすぐ前に打ちます。３二の金が守っているので、飛車はこの歩を取れません。',
                          6: '▲２八飛。安全に取れる歩がないので、飛車は元の場所へ帰りました。',
                          7: '△６二玉。相手の攻めが止まってから、玉を囲い始めます。この順番なら間に合います。',
                        },
                        notesEn: {
                          0: '▲3三角成 trades bishops and goes for the second file, even though the guard is in place.',
                          1: '△同桂. The gold on 3b also covers 2b, so the knight can take without allowing a bishop drop there.',
                          2: '▲2四歩 pushes the rook’s pawn into Gote’s pawn.',
                          3: '△同歩 takes with the pawn and puts a pawn in hand for the next defense.',
                          4: '▲同飛 brings the rook up to the entrance of the second file.',
                          5: '△2三歩 drops that pawn right in front of the rook. The gold on 3b protects it, so the rook cannot take it.',
                          6: '▲2八飛 goes home, because there is nothing it can take safely.',
                          7: '△6二玉 starts castling once the attack has stopped. In this order there is time.',
                        },
                        comment:
                          '守りを先に入れておいたので、同じ攻めが止まりました。おたがいに角を持っています。次は玉を７二へ進め、角を打ち込まれる隙を作らないように囲います。',
                        commentEn:
                          'Because the guard came first, the same attack bounced off. Both sides hold a bishop. Next, move the king to 7b and castle without leaving gaps for a drop.',
                      },
                    ],
                  },
                  {
                    kind: 'deviation',
                    moves: '5a6b 7g3c+ 2a3c 2e2d 2c2d 2h2d P*2b P*2c',
                    punishNote: '先に△６二玉と囲うと、角を交換されて飛車が出てきます。２三を守る駒がいないので、歩を一枚打たれるだけで２筋を破られます。',
                    punishNoteEn:
                      'If Gote castles first, Sente trades bishops and the rook comes out. Nothing guards 2c, so a single pawn drop breaks the second file.',
                    notes: {
                      1: '▲３三角成。玉が動いている間に、角を交換してきました。',
                      2: '△同桂。取り返せるのは桂だけです。',
                      3: '▲２四歩。守りの薄い２筋を攻めてきます。',
                      4: '△同歩。取らなくても▲２三歩成とされるので、取るしかありません。',
                      5: '▲同飛。２三が空いているので、次に成り込めます。',
                      6: '△２二歩。２三に打っても守る駒がないので、自分の陣の奥に打って受けました。',
                      7: '▲２三歩。△同歩なら▲同飛成で龍（成った飛車）ができます。取らなければ、次に▲２二歩成と、と金（成った歩）を作られます。',
                    },
                    notesEn: {
                      1: '▲3三角成 trades bishops while the king is on the move.',
                      2: '△同桂. Only the knight can take back.',
                      3: '▲2四歩 attacks the thinly guarded second file.',
                      4: '△同歩 has to take, or ▲2三歩成 follows.',
                      5: '▲同飛. The square 2c is empty, so the rook can promote next.',
                      6: '△2二歩 drops the pawn deep in the camp, because nothing would protect it on 2c.',
                      7: '▲2三歩. After △同歩, ▲同飛成 makes a dragon, a promoted rook. If Gote leaves it, ▲2二歩成 makes a tokin, a promoted pawn.',
                    },
                    comment: '囲いは一手遅れても間に合いますが、破られた筋は元に戻りません。先に△３二金と守っておけば、同じ攻めを止められました。',
                    commentEn: 'Castling can wait a move, but a broken file cannot be repaired. With △3二金 first, the same attack would have been stopped.',
                  },
                ],
              },
              {
                kind: 'alt',
                moves: '7g3c+',
                notes: {
                  0: '▲３三角成。角の道が開いたとたんに、先手から交換してきました。',
                },
                notesEn: {
                  0: '▲3三角成. As soon as the diagonal opens, Sente trades bishops.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '3b3c B*6e 4a3b 6e8c+ B*7d 8c7d 7c7d',
                    asks: {
                      0: '角は銀でも桂でも取り返せます。相手は次に、取った角を打ち込む場所を探します。空いたマスに利きが残るのはどちらですか？',
                      2: '角が二つの方向で成ろうとしています。両方は守れません。取られると損が大きいほうへの道をふさいでください。',
                      4: '強い馬を作られました。持ち駒を使って、馬を盤の上から消してください。',
                      6: '相手が交換に応じました。取り返して、馬を消す仕事を終えてください。',
                    },
                    asksEn: {
                      0: 'A silver or a knight can take the bishop back. Sente will look for a place to drop the captured bishop. Which one keeps the empty square behind it covered?',
                      2: 'The bishop wants to promote in two directions, and you cannot guard both. Shut the road that would cost you more.',
                      4: 'A strong horse has appeared. Use the piece in your hand to get it off the board.',
                      6: 'Sente accepted the trade. Take back and finish the job.',
                    },
                    notes: {
                      0: '△同銀。銀で取ると、２二にも利きが残ります。桂で取ると２二を守る駒がなく、そこへ角を打ち込まれます。',
                      1: '▲６五角。一方は８三、もう一方は４三を通って２一の桂まで、二つの方向で成る狙いです。',
                      2: '△３二金。桂へ続く道をふさぎます。両方は守れないので、歩より大きい桂のほうを守りました。',
                      3: '▲８三角成。歩を取って、馬（成った角）を作りました。',
                      4: '△７四角。持ち駒の角を馬にぶつけます。７三の歩が支えているので、取り合いになれば馬が消えます。',
                      5: '▲同馬。先手は交換に応じました。',
                      6: '△同歩。馬が消え、角は一枚ずつ持ち駒に戻りました。後手が失ったのは歩一枚だけです。',
                    },
                    notesEn: {
                      0: '△同銀. From 3c the silver still covers 2b. If the knight took back, nothing would guard 2b, and Sente could drop a bishop there.',
                      1: '▲6五角 wants to promote in two directions: on 8c, or through 4c all the way to the knight on 2a.',
                      2: '△3二金 shuts the road to the knight. Gote cannot guard both, and a knight is worth more than a pawn.',
                      3: '▲8三角成 takes a pawn and makes a horse, a promoted bishop.',
                      4: '△7四角 drops a bishop against the horse. The pawn on 7c supports it, so a trade removes the horse.',
                      5: '▲同馬 accepts the trade.',
                      6: '△同歩. The horse is gone, and each side has a bishop in hand again. Gote has lost only one pawn.',
                    },
                    comment: '歩は一枚損ですが、いちばん怖い馬を消せました。次は△６二銀と真ん中を固め、歩のいなくなった８筋へ飛車を回すことも考えます。',
                    commentEn:
                      'Gote is a pawn down, but the dangerous horse is gone. Next, firm up the center with △6二銀, and consider moving the rook to the eighth file, where the pawn has disappeared.',
                  },
                  {
                    kind: 'deviation',
                    moves: '2a3c B*2b 1a1b 2b1a+',
                    punishNote: '△同桂と取ると、▲２二角と打ち込まれます。１一の香と３三の桂を同時に狙われ、香が逃げても角に成られます。',
                    punishNoteEn:
                      'If the knight takes, ▲2二角 drops in behind it and attacks the lance on 1a and the knight on 3c. Even if the lance runs, the bishop promotes in the corner.',
                    notes: {
                      1: '▲２二角。このマスを守る駒がいないので、安全に打ち込めました。',
                      2: '△１二香。香は逃げましたが、角が成るのは止められません。',
                      3: '▲１一角成。馬ができて、１二の香と３三の桂を両方狙っています。',
                    },
                    notesEn: {
                      1: '▲2二角 is a safe drop, because nothing guards this square.',
                      2: '△1二香 saves the lance for now, but nothing stops the bishop from promoting.',
                      3: '▲1一角成 makes a horse that attacks both the lance on 1b and the knight on 3c.',
                    },
                    comment: '角を取り返すときは、取った後に守りのなくなるマスを見ます。相手は交換した角を、すぐそこへ打てるからです。',
                    commentEn:
                      'When recapturing a bishop, look for the square that ends up unguarded. The other side can drop the traded bishop there at once.',
                  },
                ],
              },
              {
                kind: 'alt',
                slip: true,
                moves: '4g4f 3c7g+ 8i7g 4e4f 3i4h 4f4g+ 4h4g 4b4g+',
                asks: {
                  1: 'あなたの飛車がいる筋で、歩がぶつかりました。この筋を開く前に、向かい合っている強い駒どうしを片づけてください。',
                  3: '準備ができました。いちばん前でぶつかっている駒から動いて、飛車の道を開いてください。',
                  5: '銀が守りにつきました。それでも、そのマスに利いている駒の数は、あなたのほうが多くなっています。',
                  7: '守りの銀が、あなたの飛車の道の上に出てきました。',
                },
                asksEn: {
                  1: 'Pawns have met on your rook’s file. Before you open it, settle the two strong pieces that face each other.',
                  3: 'You are ready. Move the piece that is already in contact and open the road for your rook.',
                  5: 'A silver has come to defend. Even so, you have more pieces aimed at that square than Sente does.',
                  7: 'The defending silver has stepped onto your rook’s road.',
                },
                notes: {
                  0: '▲４六歩。伸びてきた４五の歩を止めに来ました。でも、４筋の奥には後手の飛車がいます。',
                  1: '△７七角成。先に角を交換します。これで、４筋を攻めている間に角を取られる心配がなくなります。',
                  2: '▲同桂。桂で取り返しました。',
                  3: '△４六歩。歩を取って前へ進みます。次は△４七歩成と、と金（金と同じ動きになった歩）を作る狙いです。',
                  4: '▲４八銀。４七を銀で守りました。',
                  5: '△４七歩成。４七には歩と飛車の二枚が利き、守りは銀一枚です。数で勝っているので飛び込みます。',
                  6: '▲同銀。銀でと金を取りました。',
                  7: '△同飛成。銀を取って、飛車が龍（成った飛車）になりました。',
                },
                notesEn: {
                  0: '▲4六歩 tries to stop the pawn on 4e. But Gote’s rook stands behind it on the same file.',
                  1: '△7七角成 trades bishops first, so Gote’s bishop cannot be taken while the fourth file is under attack.',
                  2: '▲同桂 takes back with the knight.',
                  3: '△4六歩 takes and moves forward. The next idea is △4七歩成, making a tokin, a promoted pawn that moves like a gold.',
                  4: '▲4八銀 guards 4g with a silver.',
                  5: '△4七歩成. Pawn and rook are aimed at 4g, and only one silver guards it. Two against one, so Gote goes in.',
                  6: '▲同銀 takes the tokin.',
                  7: '△同飛成 takes the silver, and the rook becomes a dragon, a promoted rook.',
                },
                comment: '歩を一枚ずつ取り合ったうえに、銀を得して龍まで作りました。次は龍を取られない場所へ動かしながら、先手陣の金や桂を狙います。',
                commentEn:
                  'The pawns were traded evenly, and Gote has won a silver and made a dragon. Next, keep the dragon safe while it goes after the golds and knights in Sente’s camp.',
              },
            ],
          },
          {
            kind: 'alt',
            slip: [0, 2],
            moves: '2e2d 2c2d 2h2d 3c2d',
            asks: {
              1: '歩がぶつかりました。角は今の場所で見張りを続けられるように、取り方を選んでください。',
              3: '飛車が前へ出てきました。さっき上げた駒の利きを確かめてください。',
            },
            asksEn: {
              1: 'A pawn has run into yours. Choose the capture that keeps your bishop on watch where it is.',
              3: 'The rook has come forward. Check what the piece you moved up last can reach.',
            },
            notes: {
              0: '▲２四歩。角が上がったばかりなのに、歩の交換を急いできました。',
              1: '△同歩。歩で取るので、角は３三から２四を見張ったままです。',
              2: '▲同飛。歩を取り返す自然な手に見えますが、角の利きに入っています。',
              3: '△同角。飛車を取りました。△３三角と上がっておいた効果です。',
            },
            notesEn: {
              0: '▲2四歩 rushes the pawn trade right after the bishop has moved up.',
              1: '△同歩 takes with the pawn, so the bishop keeps watching 2d from 3c.',
              2: '▲同飛 looks like a natural recapture, but it steps onto the bishop’s diagonal.',
              3: '△同角 takes the rook. This is what △3三角 was for.',
            },
            comment: '歩を一枚ずつ取り合ったうえに、飛車を丸ごと得しました。次は玉を囲ってから、持ち駒の飛車を先手陣に打つ場所を探します。',
            commentEn: 'The pawns were traded evenly, and Gote is a whole rook ahead. Next, castle, then look for a square in Sente’s camp to drop the rook.',
          },
        ],
      },
    ],
  },
}
