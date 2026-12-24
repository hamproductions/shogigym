export default {
  id: 'sankenbisha-vs-anaguma--koyan',
  title: 'コーヤン流三間飛車対穴熊：桂・歩・香で端を攻める',
  titleEn: 'Koyan-style Third File Rook vs Anaguma: Attack the Edge',
  myStrategy: 'sankenbisha',
  opponentStrategy: 'ibisha',
  mySide: 'sente',
  userSide: 'sente',
  source:
    'コーヤン流の玉３九・桂２五と角７七の連携という標準的な構想を、新ペタショック定跡（MIT）の候補手から独立して選択。端の交換後は異なる受けを比較し、説明はこのアプリ用に新しく執筆。',
  goalFormation:
    '先手の角７七から、後手の銀２二、玉１一までが斜めの一本の線に並び、銀はこの線から外れられない。桂２五と歩１五、香１九が、銀の助けを借りられない１三の歩を狙う。先手玉は３九で止まり、端の戦いから離れている。',
  goalLabel: '角の線で銀を止め、桂・歩・香で端を攻める',
  ideas: [
    {
      ja: 'あなたの角、相手の銀、相手の玉が斜めの一本の線に並んだら、その銀は線の外へ出られません。守りの数から外して数え、守りが足りないマスを攻めます。',
      en: 'When your bishop, their silver and their king stand on one diagonal, that silver cannot leave the line. Do not count it as a defender, and attack the square that is one guard short.',
    },
    {
      ja: '攻める順番は「線を開けてから跳ぶ」です。先に桂を跳ねると、まだ自由な銀に取られます。',
      en: 'Open the line first, then jump. If the knight goes in too early, a silver that can still move will take it.',
    },
    {
      ja: '一つの筋を攻めるときは、先頭が取られたあとに誰が続くかを先に用意します。香を後ろに重ねておけば、攻めが止まりません。',
      en: 'When you attack along one file, decide who goes next before the front piece is taken. With a lance stacked behind, the attack does not stop.',
    },
    {
      ja: '端を攻めるつもりなら、自分の玉はその端へ近づけません。桂や香を渡すので、近くにいると同じ攻めが返ってきます。',
      en: 'If you plan to attack an edge, keep your own king away from it. You will hand over knights and lances, and they come back at a king that stands too close.',
    },
  ],
  goalSfen: 'ln4gnk/1r1s1bgsl/p2p1p1pp/2p1p1p2/1p1P3NP/2P1PPP2/PPB1SG1P1/2R3S2/LN1G2K1L w - 1',
  rootComment:
    '後手は玉を一番隅へ入れる「穴熊」で守ります。とても堅い囲いですが、隅の玉には逃げ場所がありません。先手は飛車を７筋に置いたまま、角の斜めの線と、桂・歩・香を使って端から攻めます。自分の玉は３九で止めて、端の戦いから離しておきます。',
  rootCommentEn:
    'Gote hides the king in the corner, a castle called Anaguma, “bear in the hole”. It is very solid, but a king in the corner has nowhere to run. Sente leaves the rook on the seventh file and attacks the edge with the bishop’s diagonal, a knight, a pawn and a lance. Sente’s own king stops on 3i, away from that fight.',
  line: {
    moves: '7g7f 8c8d 6g6f 8d8e 8h7g',
    notes: {
      0: '▲７六歩。角の前を開けます。この角が、最後まで攻めの主役になります。',
      1: '△８四歩。後手は飛車の前の歩を進め、８筋から攻めるつもりです。',
      2: '▲６六歩。角の道をいったん閉じ、角の交換を防ぎます。この歩は、あとで進めて道を開き直します。',
      4: '▲７七角。８六を角で守ります。後手が８筋で歩を交換して飛車を出すのを防ぎます。',
    },
    notesEn: {
      0: '▲7六歩 opens the way for the bishop, which will be the key attacker to the very end.',
      1: '△8四歩 advances the pawn in front of the rook. Gote wants to attack on the eighth file.',
      2: '▲6六歩 closes the bishop’s line for now and avoids a trade. Later this pawn advances and opens the line again.',
      4: '▲7七角 guards 8f, so Gote cannot trade pawns there and bring the rook out.',
    },
    asks: {
      4: '後手は次に、８筋の歩をぶつけて飛車を出してきます。ぶつかるマスに、先に守りを付けてください。',
    },
    asksEn: {
      4: 'Next, Gote will push the eighth-file pawn into yours and bring the rook out. Put a guard on the square where they will meet.',
    },
    branches: [
      {
        kind: 'main',
        moves: '3c3d 2h7h 7a6b 7i6h 5a4b 5i4h 4b3b 3i3h 2b3c 4i5h 1a1b 5g5f 3b2b 4g4f 2b1a 3g3f 3a2b 4h3i 4a3a 6h5g 6a5b 1g1f 5b4b 1f1e 4b3b 2i3g',
        notes: {
          1: '▲７八飛。８筋は角に任せ、飛車を７筋へ移します。これが「三間飛車」です。玉を囲う右側も空きました。',
          3: '▲６八銀。角と中央を支える銀です。あとで５七へ出ます。',
          5: '▲４八玉。飛車が左へ動いたので、玉は反対の右側へ向かいます。',
          7: '▲３八銀。玉があとで銀の後ろに入れるように、先に上げておきます。',
          9: '▲５八金。玉と中央をつなぐ守りです。',
          10: '△１二香。玉が入る隅のマスを空けました。「穴熊」に組む合図です。',
          11: '▲５六歩。５七に銀が入る場所を作ります。',
          13: '▲４六歩。４七に金が上がる場所を作ります。',
          14: '△１一玉。玉が隅に入りました。堅い場所ですが、逃げ道はありません。',
          15: '▲３六歩。桂が３七へ跳ねる道を作ります。端を攻めるには、この桂が必要です。',
          17: '▲３九玉。銀の後ろで止まります。これから１筋で戦うので、玉は端に近づけません。',
          19: '▲５七銀。銀を中央へ進めます。６六の歩を支え、玉の横も守ります。',
          21: '▲１六歩。後手の玉がいる１筋で、歩を進め始めます。',
          23: '▲１五歩。後ろの香が支えています。次に▲１四歩とぶつける準備です。',
          25: '▲３七桂。次に▲２五桂と跳べば、１三の歩を狙えます。',
        },
        notesEn: {
          1: '▲7八飛 leaves the eighth file to the bishop and moves the rook to the seventh, the Third File Rook. The right side is free for the king.',
          3: '▲6八銀 supports the bishop and the center. It will go to 5g later.',
          5: '▲4八玉. The rook went left, so the king heads right.',
          7: '▲3八銀 goes up first, so the king can settle behind it later.',
          9: '▲5八金 links the king with the center.',
          10: '△1二香 clears the corner for the king. It is the sign of an Anaguma.',
          11: '▲5六歩 makes room for the silver on 5g.',
          13: '▲4六歩 makes room for the gold on 4g.',
          14: '△1一玉 reaches the corner. It is a solid place, but there is no way out.',
          15: '▲3六歩 clears 3g for the knight, which the edge attack needs.',
          17: '▲3九玉 stops behind the silver. The fight will be on the first file, so the king stays away from the edge.',
          19: '▲5七銀 comes to the center, supports the pawn on 6f and covers the king’s side.',
          21: '▲1六歩 starts advancing on the file where Gote’s king sits.',
          23: '▲1五歩, backed by the lance, prepares to push into Gote’s pawn with ▲1四歩.',
          25: '▲3七桂 prepares ▲2五桂, which aims at the pawn on 1c.',
        },
        asks: {
          1: '８筋は角が守っています。あなたのいちばん強い攻め駒は、どの筋で働かせますか？',
          17: 'これから端で戦います。玉を、端に近づきすぎない安全な場所に落ち着かせてください。',
          25: '端の歩は伸びました。まだ動いていない攻め駒を、端の戦いに参加させてください。',
        },
        asksEn: {
          1: 'The bishop holds the eighth file. On which file should your strongest attacker work?',
          17: 'You are going to fight on the edge. Settle your king somewhere safe that is not too close to it.',
          25: 'Your edge pawn is in place. Bring in an attacker that has not moved yet.',
        },
        branches: [
          {
            kind: 'main',
            moves: '3c4b',
            notes: {
              0: '△４二角。１五の歩を狙っています。でも角が３三を離れたので、隅の玉へ続く斜めの線が通りやすくなりました。',
            },
            notesEn: {
              0: '△4二角 aims at the pawn on 1e. But by leaving 3c, the bishop no longer blocks the diagonal to the king in the corner.',
            },
            branches: [
              {
                kind: 'main',
                moves: '6f6e 7c7d 5h4g 5c5d 3g2e',
                notes: {
                  0: '▲６五歩。角の線を開きます。角・２二の銀・１一の玉が一本の線に並び、銀はこの線の外へ出られなくなりました。',
                  2: '▲４七金。桂が跳ねたあとの守りを、先に補います。３六と４六の歩も支えています。',
                  3: '△５四歩。中央の歩を進めました。端の１三を守る駒は増えていません。',
                  4: '▲２五桂。１三の歩を狙います。銀は線の外へ出られないので、守りは見た目より一枚少なくなっています。',
                },
                notesEn: {
                  0: '▲6五歩 opens the bishop’s line. The bishop, the silver on 2b and the king on 1a now stand on one diagonal, so the silver cannot leave that line.',
                  2: '▲4七金 repairs the defense before the knight leaves. It also supports the pawns on 3f and 4f.',
                  3: '△5四歩 advances in the center and adds no guard to 1c.',
                  4: '▲2五桂 aims at the pawn on 1c. The silver cannot leave its line, so Gote has one defender fewer than it seems.',
                },
                asks: {
                  0: '後手の角がどきました。あなたの角を、隅の玉まで届く線で働かせてください。',
                  2: '桂が跳ねると、玉の近くの守りが一枚減ります。跳ねる前に、３六の歩も支えられる場所へ守りを上げてください。',
                  4: '相手の銀は、線の外へ出ると玉を取られます。守りが一枚足りない端を狙ってください。',
                },
                asksEn: {
                  0: 'Gote’s bishop has stepped aside. Make your own bishop work on the line that reaches the cornered king.',
                  2: 'When the knight jumps, your king loses one defender. Before it goes, bring up a guard that also supports the pawn on 3f.',
                  4: 'If their silver leaves its line, the king is lost. Aim at the edge, which is one guard short.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '6b5c 2e1c+',
                    notes: {
                      0: '△５三銀。中央を固めました。端の守りは変わっていません。',
                      1: '▲１三桂成。桂を渡して歩を取り、端を守る香を前へ引き出します。２二の銀は線の外へ出られないので、取り返せません。',
                    },
                    notesEn: {
                      0: '△5三銀 strengthens the center and changes nothing on the edge.',
                      1: '▲1三桂成 gives the knight for a pawn and pulls the lance forward. The silver on 2b is tied to its line, so it cannot take.',
                    },
                    asks: {
                      1: '相手の銀は、まだ線の外へ出られません。駒を一枚渡してでも、端の守りを前へ引き出してください。',
                    },
                    asksEn: {
                      1: 'Their silver is still tied to its line. Pull the edge defenders forward, even if it costs you a piece.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '1b1c 1e1d',
                        notes: {
                          0: '△同香。香が前へ出て、玉の前が空きました。',
                          1: '▲１四歩。前へ出た香に歩をぶつけます。歩を取られても、後ろの香で取り返せます。',
                        },
                        notesEn: {
                          0: '△同香. The lance comes forward and leaves the square in front of the king empty.',
                          1: '▲1四歩 attacks the lance. If the pawn is taken, Sente’s lance takes back.',
                        },
                        asks: {
                          1: '守りの香が前へ出てきました。後ろにいる自分の香を頼りに、その香を攻めてください。',
                        },
                        asksEn: {
                          1: 'The defending lance has come forward. Attack it, relying on your own lance behind.',
                        },
                        branches: [
                          {
                            kind: 'main',
                            moves: '1c1d 1i1d',
                            notes: {
                              1: '▲同香。香を取り返し、隅の玉に王手をかけます。',
                            },
                            notesEn: {
                              1: '▲同香 wins a lance back and checks the king in the corner.',
                            },
                            branches: [
                              {
                                kind: 'main',
                                moves: 'P*1b',
                                notes: {
                                  0: '△１二歩。歩で王手を止めました。',
                                },
                                notesEn: {
                                  0: '△1二歩 blocks the check with a pawn.',
                                },
                                branches: [
                                  {
                                    kind: 'main',
                                    moves: 'L*1i N*1c 1d1c+ 2a1c P*1d',
                                    notes: {
                                      0: '▲１九香。香を後ろに重ねます。先頭の香が取られても、攻めが続きます。',
                                      1: '△１三桂。香の前に桂を打ち、端にふたをしました。',
                                      2: '▲同香成。後ろにもう一枚いるので、先頭の香は惜しまず渡します。桂が手に入りました。',
                                      3: '△同桂。桂で取り返しました。２二の銀は、まだ手伝えません。',
                                      4: '▲１四歩。桂は、目の前の駒を取れません。そこへ歩を打って攻めます。後ろの香が歩を支えています。',
                                    },
                                    notesEn: {
                                      0: '▲1九香 stacks a second lance. Even if the front one is taken, the attack goes on.',
                                      1: '△1三桂 drops a knight in front of the lance to put a lid on the edge.',
                                      2: '▲同香成 gives up the front lance without regret, because another one waits behind it. Sente gains a knight.',
                                      3: '△同桂 recaptures. The silver on 2b still cannot help.',
                                      4: '▲1四歩 hits the knight from the front, where a knight cannot capture. The lance behind supports the pawn.',
                                    },
                                    asks: {
                                      0: '歩で止められました。先頭の駒が取られても攻めが続くように、持ち駒を使ってください。',
                                      4: '桂には、目の前の駒を取れないという弱点があります。いちばん安い駒でそこを攻めてください。',
                                    },
                                    asksEn: {
                                      0: 'A pawn has stopped you. Use a piece in hand so that the attack goes on even if the front piece is taken.',
                                      4: 'A knight cannot capture what stands right in front of it. Use your cheapest piece against that weakness.',
                                    },
                                    comment:
                                      '端攻めは「渡して引き出す、後ろに重ねる、歩で追う」の順に続きます。後手玉の前が開いてきたので、次は持ち駒の桂も攻めに足します。',
                                    commentEn:
                                      'An edge attack goes in this order: give a piece to pull the defenders forward, stack another behind, then chase with a pawn. Gote’s king is losing its cover, so next add the knight in hand.',
                                  },
                                  {
                                    kind: 'deviation',
                                    moves: '1d1b+ 1a1b',
                                    punishNote: '▲１二香成と一枚だけで飛びこむと、△同玉と取られます。後ろに続く駒がいないので、攻めが止まります。',
                                    punishNoteEn: 'Jumping in with a single piece, ▲1二香成, runs into △同玉. Nothing stands behind it, so the attack stops.',
                                    notes: {
                                      1: '△同玉。玉が自分で取りました。１筋に先手の駒は残っていません。',
                                    },
                                    notesEn: {
                                      1: '△同玉. The king takes it himself, and Sente has nothing left on the first file.',
                                    },
                                    comment: '飛びこむ前に、次に続く駒を用意します。手に入れた香を、先に後ろへ打つのが正解でした。',
                                    commentEn: 'Before jumping in, have the next piece ready. The lance just won should have been dropped behind first.',
                                  },
                                ],
                              },
                              {
                                kind: 'alt',
                                moves: 'P*1c 1d1c+ 2a1c P*1d',
                                notes: {
                                  0: '△１三歩。玉から一つ離れた場所で、香の目の前をふさぎました。',
                                  1: '▲同香成。迷わず取ります。守りの駒が、また一枚前へ引き出されます。',
                                  2: '△同桂。桂が端へ出てきました。',
                                  3: '▲１四歩。桂の目の前に歩を打ちます。桂はこの歩を取れません。',
                                },
                                notesEn: {
                                  0: '△1三歩 blocks right in front of the lance, one square away from the king.',
                                  1: '▲同香成 takes at once and pulls another defender forward.',
                                  2: '△同桂 brings the knight to the edge.',
                                  3: '▲1四歩 is dropped right in front of the knight, which cannot capture it.',
                                },
                                asks: {
                                  1: '歩が目の前に打たれました。守りの駒をもう一枚、前へ引き出してください。',
                                  3: '桂が端へ出てきました。桂が取れない場所から攻めてください。',
                                },
                                asksEn: {
                                  1: 'A pawn was dropped right in front of you. Pull one more defender forward.',
                                  3: 'The knight has come to the edge. Attack it from a square it cannot capture.',
                                },
                                comment: '桂は逃げるしかありません。逃げたら▲１三歩成と進み、端を破ります。',
                                commentEn: 'The knight can only run. When it does, break through on the edge with ▲1三歩成.',
                              },
                            ],
                          },
                          {
                            kind: 'alt',
                            slip: true,
                            moves: 'N*5e',
                            notes: {
                              0: '△５五桂。角の線の途中に桂を打ちました。道がふさがったので、２二の銀は自由に動けます。',
                            },
                            notesEn: {
                              0: '△5五桂 drops a knight into the bishop’s line. With the line blocked, the silver on 2b is free again.',
                            },
                            branches: [
                              {
                                kind: 'main',
                                slip: [1],
                                moves: '5f5e 5d5e 1d1c+ 2b1c 7g5e',
                                notes: {
                                  0: '▲同歩。ふたになった桂を歩で取ります。桂を一枚得しました。',
                                  1: '△同歩。歩で取り返し、道をふさぎ直しました。',
                                  2: '▲１三歩成。香を取りながら、自由になった銀を誘います。',
                                  3: '△同銀。銀が、角の線から離れました。',
                                  4: '▲５五角。歩を取ると道が開きます。１一の玉への王手と、８二の飛車取りが同時にかかりました。',
                                },
                                notesEn: {
                                  0: '▲同歩 takes the knight that blocks the line. Sente is a knight ahead.',
                                  1: '△同歩 recaptures and blocks the line again.',
                                  2: '▲1三歩成 takes the lance and tempts the silver, which is free to take now.',
                                  3: '△同銀. The silver has left the bishop’s line.',
                                  4: '▲5五角 takes the pawn and opens the line. It checks the king on 1a and attacks the rook on 8b at once.',
                                },
                                asks: {
                                  0: '角の線がふさがれました。ふたになった駒に、あなたの安い駒が届いていませんか？',
                                  2: 'もう一度ふさがれました。端で得をしながら、自由になった銀を誘い出してください。',
                                  4: '銀が線から離れました。残ったふたを外すと、何と何に当たるかを見てください。',
                                },
                                asksEn: {
                                  0: 'Your bishop’s line is blocked. Can one of your cheap pieces reach the blocker?',
                                  2: 'It is blocked again. Win something on the edge and tempt the silver away, now that it is free.',
                                  4: 'The silver has left the line. See what your bishop hits when the last blocker is gone.',
                                },
                                comment: '後手は先に玉を助けるので、飛車までは手が回りません。次は▲８二角成と、飛車ももらいます。',
                                commentEn: 'Gote has to save the king first and cannot look after the rook as well. Next, collect it with ▲8二角成.',
                              },
                              {
                                kind: 'alt',
                                moves: '1d1c+ 2b1c 5f5e',
                                notes: {
                                  0: '▲１三歩成。先に香を取る順番でも指せます。成った歩は取られますが、銀が角の線から離れます。',
                                  2: '▲５五歩。そのあとで桂も取ります。香と桂が手に入りました。',
                                },
                                notesEn: {
                                  0: '▲1三歩成 takes the lance first, which also works. The promoted pawn is lost, but the silver leaves the bishop’s line.',
                                  2: '▲5五歩 takes the knight as well. Sente has won a lance and a knight.',
                                },
                                comment: '香と桂を得しました。５五の歩が動けば、角の線が１一の玉まで通ります。',
                                commentEn: 'Sente has a lance and a knight. When the pawn on 5e moves on, the bishop’s line reaches the king on 1a.',
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    slip: [0, 2],
                    moves: '1c1d 1e1d 1b1d 1i1d',
                    notes: {
                      0: '△１四歩。攻められる前に、後手から端の歩をぶつけてきました。',
                      1: '▲同歩。まず歩で取ります。次は▲１三歩成で、と金（成った歩）を作る狙いです。',
                      2: '△同香。香で取り返しましたが、隅の玉の前に何もいなくなりました。',
                      3: '▲同香。香を取り、そのまま玉に王手がかかります。',
                    },
                    notesEn: {
                      0: '△1四歩 pushes the edge pawn first, before Sente attacks.',
                      1: '▲同歩 takes with the pawn. The next idea is ▲1三歩成, making a tokin, a promoted pawn.',
                      2: '△同香 recaptures, but now nothing stands in front of the cornered king.',
                      3: '▲同香 takes the lance and gives check at the same time.',
                    },
                    asks: {
                      1: '相手から歩をぶつけてきました。桂を渡す前に、もっと安い駒で進めないかを見てください。',
                      3: '守りの香が前へ出て、玉の前が空きました。この機会を逃さないでください。',
                    },
                    asksEn: {
                      1: 'They pushed into you. Before giving up the knight, see whether a cheaper piece can go forward.',
                      3: 'The defending lance has moved up and left the king’s front open. Do not miss the chance.',
                    },
                    comment: '香を一枚得し、王手もかかりました。△１二歩と受けられたら▲１九香と重ね、２五の桂と一緒に１三を攻めます。',
                    commentEn: 'Sente has won a lance with check. If △1二歩 blocks, stack a lance with ▲1九香 and attack 1c together with the knight on 2e.',
                  },
                  {
                    kind: 'alt',
                    slip: true,
                    moves: '4b3c 2e3c+ 3b3c 7h6h',
                    notes: {
                      0: '△３三角。角を戻して、斜めの線をふさぎました。これで銀が自由になります。',
                      1: '▲同桂成。ふさぎにきた角を、桂で取ります。',
                      2: '△同金。玉の近くの金が、前へ引き出されました。',
                      3: '▲６八飛。飛車を６五の歩の後ろへ回します。次に▲６四歩とぶつけて、６筋も攻めます。',
                    },
                    notesEn: {
                      0: '△3三角 returns to block the diagonal and set the silver free.',
                      1: '▲同桂成 takes the blocking bishop with the knight.',
                      2: '△同金. A gold near the king is pulled forward.',
                      3: '▲6八飛 brings the rook behind the pawn on 6e. Next, ▲6四歩 opens a second front.',
                    },
                    asks: {
                      1: '線をふさぎにきた駒があります。あなたのどの駒が、そのマスに届きますか？',
                      3: '大きな得をしました。まだ働いていない攻め駒を、前へ進んだ歩の後ろで使ってください。',
                    },
                    asksEn: {
                      1: 'A piece has come to block your line. Which of your pieces reaches that square?',
                      3: 'You gained a lot. Put the attacker that is not working yet behind your most advanced pawn.',
                    },
                    comment: '桂を渡して角を取りました。次は６筋から攻め、持ち駒の角を打つ場所を探します。',
                    commentEn: 'Sente has a bishop for a knight. Next, attack on the sixth file and look for a good square to drop the bishop.',
                  },
                  {
                    kind: 'alt',
                    slip: true,
                    moves: '2c2d 2e1c+ 1b1c 1e1d',
                    notes: {
                      0: '△２四歩。桂を歩で追い払いにきました。',
                      1: '▲１三桂成。桂は後ろへ戻れないので、歩を取って飛びこみます。もともと渡すつもりだった桂です。',
                      2: '△同香。銀は線の外へ出られないので、香で取りました。',
                      3: '▲１四歩。あとは同じ攻めです。前へ出た香に歩をぶつけます。',
                    },
                    notesEn: {
                      0: '△2四歩 tries to chase the knight away.',
                      1: '▲1三桂成 jumps in and takes a pawn, since a knight cannot go back. Sente meant to give it up anyway.',
                      2: '△同香 takes with the lance, because the silver is tied to its line.',
                      3: '▲1四歩 is the same attack again: a pawn against the lance that came forward.',
                    },
                    asks: {
                      1: '桂が歩に追われました。後ろへ戻れない桂を、いちばん役に立つ場所で使ってください。',
                      3: '香が前へ出てきました。いつもの順番で、攻めを続けてください。',
                    },
                    asksEn: {
                      1: 'A pawn is chasing your knight, and a knight cannot go back. Use it where it helps the most.',
                      3: 'The lance has come forward. Continue the attack in the usual order.',
                    },
                    comment: '桂を追われても、攻めの順番は同じです。△同香なら▲同香と取り返し、玉に王手をかけます。',
                    commentEn: 'Being chased does not change the order of the attack. If the lance takes, Sente’s lance takes back with check.',
                  },
                ],
              },
              {
                kind: 'deviation',
                moves: '3g2e 2c2d 2e1c+ 2b1c',
                punishNote: '先に桂を跳ねると、角の線がまだ６六の歩で閉じています。２二の銀が自由に動けるので、▲１三桂成も銀で取られます。',
                punishNoteEn:
                  'The bishop’s line is still closed by the pawn on 6f, so the silver on 2b is free to move. After ▲1三桂成 it simply takes the knight.',
                notes: {
                  1: '△２四歩。桂を歩で追います。桂は後ろへ戻れません。',
                  2: '▲１三桂成。取られる前に歩を取って成りました。',
                  3: '△同銀。銀で取れました。角の線が開いていれば、この手はできません。',
                },
                notesEn: {
                  1: '△2四歩 chases the knight, which cannot go back.',
                  2: '▲1三桂成 takes a pawn before it is lost.',
                  3: '△同銀 takes with the silver. With the bishop’s line open, this move would be impossible.',
                },
                comment: '順番は「線を開けてから跳ぶ」です。▲６五歩を先に指せば、同じ桂跳びで銀が取り返せなくなります。',
                commentEn: 'Open the line first, then jump. With ▲6五歩 played first, the same knight jump works because the silver cannot recapture.',
              },
            ],
          },
        ],
      },
      {
        kind: 'alt',
        slip: [0, 2],
        moves: '8e8f 8g8f 8b8f 7g8f',
        notes: {
          0: '△８六歩。準備をせずに、８筋の歩をぶつけてきました。',
          1: '▲同歩。歩で取ります。角は７七に残って、８六を見張り続けます。',
          2: '△同飛。飛車が、角の見張っているマスへ出てきました。',
          3: '▲同角。飛車をただで取りました。',
        },
        notesEn: {
          0: '△8六歩 pushes on the eighth file without any preparation.',
          1: '▲同歩 takes with the pawn. The bishop stays on 7g and keeps watching 8f.',
          2: '△同飛. The rook steps onto the square Sente’s bishop is watching.',
          3: '▲同角 takes the rook for free.',
        },
        asks: {
          1: '歩がぶつかりました。飛車が来るマスの見張りを残したまま取ってください。',
          3: '飛車が前へ出てきました。そのマスに、あなたのどの駒が利いているか見てください。',
        },
        asksEn: {
          1: 'The pawns have met. Take, but keep a guard on the square the rook wants.',
          3: 'The rook has come forward. See which of your pieces reaches that square.',
        },
        comment: '飛車をまるごと得しました。早く囲いを作り、持ち駒の飛車を後手の陣地へ打つ場所を探します。',
        commentEn: 'Sente has won a whole rook. Castle quickly, then look for a place in Gote’s camp to drop it.',
      },
    ],
  },
}
