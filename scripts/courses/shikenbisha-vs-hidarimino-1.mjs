export default {
  id: 'shikenbisha-vs-hidarimino--1',
  title: '四間飛車対左美濃：玉に近い４筋へ飛車を回す',
  titleEn: 'Fourth File Rook vs Left Mino: Move the Rook Closer to Their King',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'hidarimino',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '四間飛車と左美濃の基本形をもとに、序盤の候補手はやねうら王の新ペタショック定跡（MIT）を参照。４筋の歩交換と飛車の退路はエンジンで検証して独自に構成し、解説は書き下ろし。',
  goalFormation:
    '先手は玉２八・銀３八・金４九に囲い、４筋の歩を一枚ずつ交換して、飛車を４八へ無事に戻した。６七の銀が角の頭を守り、３七の桂が４五に利いている。後手は２二玉・３二銀の左美濃で、大きな駒の交換はまだない。',
  goalLabel: '飛車を戻し、桂を次の攻めに加える',
  ideas: [
    {
      ja: '相手が歩を突いて自分の角道を止めたら、飛車の持ち場を変える機会です。それまで角に狙われていた歩が安全になり、飛車が守りから離れられます。',
      en: 'When a pawn push blocks their own bishop, it is time to give your rook a new file. The pawn that bishop was aiming at is safe for now, so the rook is free to leave.',
    },
    {
      ja: '出た飛車が、守られた歩で追われたら、欲張らずに元の段まで引きます。盤上の歩を持ち駒に変えられたので、下がっても損ではありません。',
      en: 'When a protected pawn chases your advanced rook, go back to the home rank without greed. You turned a pawn on the board into one in hand, so the trip was not wasted.',
    },
    {
      ja: '飛車を追ってきた歩がもう一歩進んだら、まだ守られているかを確かめます。角の利きから外れた歩は、ただで取れることがあります。',
      en: 'When the pawn that chased your rook takes another step, check whether it is still protected. Once it leaves the bishop’s line, it may be free to take.',
    },
    {
      ja: '戦いが一段落した後、相手が自分の角と同じ筋の歩を突いてきたら、次は角の頭が狙われます。その前に、眠っている銀を角の隣へ上げて受けておきます。',
      en: 'When things calm down and they push the pawn facing your bishop, the square in front of the bishop is their next target. Bring the sleeping silver up beside it before the pawns touch.',
    },
  ],
  goalSfen: 'ln3g1nl/1r1s2sk1/p2p1gbpp/2p1ppp2/1p7/2PP2P2/PPBSP1NPP/5RSK1/LN1G1G2L w P 1',
  rootComment:
    '左美濃は、玉を２二に入れて３二の銀で守る後手の囲いです。先手は四間飛車（飛車を左から４筋目に置く戦法）で先に玉を囲い、それから飛車を玉に近い４筋へ移して歩をぶつけます。前へ出た飛車は歩で追われます。下がって安全なマスと、角に取られるマスを見分けるところが山場です。',
  rootCommentEn:
    'In a Left Mino, Gote’s king sits on 2b behind a silver on 3b. Sente plays Fourth File Rook, with the rook on the fourth file from the left, and castles first. Then the rook shifts to the fourth file near Gote’s king and starts a pawn trade. A pawn will chase it back, so the key moment is telling a safe retreat from a square the bishop covers.',
  line: {
    moves: '7g7f 3c3d 6g6f 8c8d 7i7h 8d8e 8h7g',
    asks: {
      6: '後手は次に８筋の歩をぶつけ、飛車を前へ出すつもりです。飛車が出てきたら取り返せるように、７八の銀は残して、別の駒を使ってください。',
    },
    asksEn: {
      6: 'They want to trade pawns on the eighth file and bring the rook forward. Leave the silver on 7h and use another piece, so that you can take that rook if it comes.',
    },
    notes: {
      0: '▲７六歩。角の前の歩を突いて、角の通り道を作ります。',
      1: '△３四歩。後手も角の道を開け、角どうしが向かい合いました。',
      2: '▲６六歩。角の通り道を自分で閉じ、角の交換を防ぎます。先に玉を囲ってから戦うためです。',
      3: '△８四歩。飛車の前の歩を伸ばし、８筋から攻める準備です。',
      4: '▲７八銀。ここから６七にも８七にも進めます。中央と８筋のどちらを攻められても、銀が間に合います。',
      5: '△８五歩。あと一歩で先手の歩とぶつかります。',
      6: '▲７七角。８六に角を利かせました。△８六歩▲同歩△同飛と来たら、▲同角で飛車を取れます。',
    },
    notesEn: {
      0: '▲7六歩 pushes the pawn in front of the bishop to give it a path.',
      1: '△3四歩 opens Gote’s diagonal too, and the bishops face each other.',
      2: '▲6六歩 closes Sente’s own diagonal to avoid a bishop trade, because Sente wants to castle before fighting.',
      3: '△8四歩 advances the rook’s pawn to attack on the eighth file.',
      4: '▲7八銀 can go to 6g or 8g next, so the silver is in time whether Gote attacks the center or the eighth file.',
      5: '△8五歩 is one step away from touching Sente’s pawn.',
      6: '▲7七角 covers 8f. If Gote plays △8六歩 ▲同歩 △同飛, then ▲同角 takes the rook.',
    },
    branches: [
      {
        kind: 'main',
        moves: '2b3c 2h6h 5a4b 5i4h 4b3b 4h3h 3b2b 3h2h 6a5b 3i3h 3a3b 4g4f 4c4d',
        asks: {
          9: '玉が隅に着きました。戦いを始める前に、玉の横に守りを足してください。',
          11: '後手の玉は囲いに入りました。その玉に近い４筋で、攻めの準備を始めてください。',
        },
        asksEn: {
          9: 'Your king has reached its corner. Before you start a fight, add a defender beside it.',
          11: 'Gote’s king has settled in. Start preparing an attack on the fourth file, close to it.',
        },
        notes: {
          0: '△３三角。角が２二から離れ、玉が入る場所ができました。',
          1: '▲６八飛。飛車を左から４筋目へ動かします。飛車がいなくなった右側に、玉の住まいを作ります。',
          3: '▲４八玉。攻められそうな左側から、玉を右へ逃がし始めます。',
          5: '▲３八玉。もう一歩右へ。相手がまだ攻めてこないうちに、玉を先に動かします。',
          6: '△２二玉。角がいた場所に玉が入りました。左美濃の形です。',
          7: '▲２八玉。８筋の飛車からいちばん遠い場所に着きました。',
          9: '▲３八銀。玉の横に銀を並べます。このあと飛車が動いても、玉はすぐ危なくなりません。',
          10: '△３二銀。左美濃の骨組みができました。玉の真上に３三の角がいる形です。',
          11: '▲４六歩。後手玉に近い４筋で攻める準備です。次に▲４五歩と伸ばすつもりです。',
          12: '△４四歩。▲４五歩に備えましたが、３三の角の通り道を自分の歩でふさぎました。',
        },
        notesEn: {
          0: '△3三角 leaves 2b so that the king can move in.',
          1: '▲6八飛 puts the rook on the fourth file from the left. The side it left will be the king’s home.',
          3: '▲4八玉 starts moving the king away from the left, where Gote will attack.',
          5: '▲3八玉 goes one step further while Gote is not attacking yet.',
          6: '△2二玉 enters the square the bishop left. This is the shape of a Left Mino.',
          7: '▲2八玉 reaches the spot farthest from the rook on the eighth file.',
          9: '▲3八銀 puts a silver beside the king, so the king stays safe when Sente’s rook moves later.',
          10: '△3二銀 completes the frame of the Left Mino, with the bishop on 3c right above the king.',
          11: '▲4六歩 prepares an attack on the fourth file, close to Gote’s king. The next idea is ▲4五歩.',
          12: '△4四歩 gets ready for ▲4五歩, but this pawn blocks Gote’s own bishop on 3c.',
        },
        branches: [
          {
            kind: 'main',
            moves: '6h4h 7a6b 4f4e',
            asks: {
              0: '後手は歩で自分の角の道を止めました。いちばん強い駒を、その歩をにらむ場所へ移してください。',
              2: '強い駒が後ろに付きました。歩をぶつけて戦いを始めてください。',
            },
            asksEn: {
              0: 'Gote’s pawn has blocked its own bishop. Move your strongest piece to where it stares at that pawn.',
              2: 'Your strong piece now stands behind the pawn. Make contact and start the fight.',
            },
            notes: {
              0: '▲４八飛。４四の歩を正面から狙います。後手の角道が止まっているので、６六の歩を守っていた飛車が離れても平気です。',
              1: '△６二銀。右の銀を中央へ使い始めました。',
              2: '▲４五歩。歩をぶつけました。△同歩なら▲同飛と取り返し、飛車が前へ出られます。',
            },
            notesEn: {
              0: '▲4八飛 aims straight at the pawn on 4d. Gote’s bishop is blocked, so the pawn on 6f does not need the rook’s protection for now.',
              1: '△6二銀 begins to bring the right silver to the center.',
              2: '▲4五歩 makes contact. After △同歩 ▲同飛 the rook comes forward.',
            },
            branches: [
              {
                kind: 'main',
                moves: '4d4e 4h4e',
                notes: {
                  0: '△同歩。歩を取りました。４四が空き、３三の角の道も６六まで通っています。',
                  1: '▲同飛。歩を取り返し、飛車が前線に出ました。横では８五の歩にも当たっています。',
                },
                notesEn: {
                  0: '△同歩 takes the pawn. With 4d empty, the bishop on 3c sees as far as 6f again.',
                  1: '▲同飛 takes back and brings the rook to the front. Along the rank it also attacks the pawn on 8e.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: 'P*4d',
                    notes: {
                      0: '△４四歩。３三の角が守る場所に歩を打って、飛車を追い返しに来ました。',
                    },
                    notesEn: {
                      0: '△4四歩 drops a pawn that the bishop on 3c protects, to chase the rook away.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '4e4h',
                        asks: {
                          0: '前に出た駒が歩に追われました。その歩の後ろの守りを確かめ、取れないなら元の場所まで引いてください。',
                        },
                        asksEn: {
                          0: 'A pawn chases your advanced piece. Check what stands behind that pawn. If you cannot take it, go all the way back to where you came from.',
                        },
                        notes: {
                          0: '▲４八飛。元の場所まで引きます。盤上の歩が持ち駒の歩に変わったので、好きな場所に打てる歩が一枚できました。',
                        },
                        notesEn: {
                          0: '▲4八飛 goes back to base. A pawn on the board has become a pawn in hand, ready to be dropped where it is needed.',
                        },
                        branches: [
                          {
                            kind: 'main',
                            moves: '7c7d 7h6g 5b4c 3g3f 5c5d 2i3g',
                            asks: {
                              1: '後手は７筋の歩を伸ばしてきそうです。角の前の歩に、守りを一枚足してください。',
                              3: '飛車だけの攻めは追い返されました。次は味方を増やします。まだ動いていない攻め駒が出られる道を空けてください。',
                              5: '空けた道を使って、４筋の攻めに加わる駒を出してください。',
                            },
                            asksEn: {
                              1: 'Gote is about to push further on the seventh file. Add a defender to the pawn in front of your bishop.',
                              3: 'The rook alone was chased away, so next time bring help. Open a path for an attacking piece that has not moved yet.',
                              5: 'Use the path you opened and bring out a piece that joins the attack on the fourth file.',
                            },
                            notes: {
                              0: '△７四歩。次に△７五歩とぶつけ、７七の角の頭（すぐ前のマス）を攻めるつもりです。',
                              1: '▲６七銀。７六と６六の歩を両方守ります。△７五歩と来ても、歩で取るか銀で受けるかを選べます。',
                              2: '△４三金。金を上げて、４四の歩を守る駒を増やしました。',
                              3: '▲３六歩。桂が跳ねる３七を空けます。桂が４五に利けば、次の攻めで飛車を助けられます。',
                              4: '△５四歩。中央の歩を進めて、銀が出る場所を作りました。',
                              5: '▲３七桂。桂が４五に利きました。次に４筋で歩がぶつかれば、飛車と桂の二枚で攻められます。',
                            },
                            notesEn: {
                              0: '△7四歩 aims for △7五歩, attacking the square right in front of the bishop on 7g.',
                              1: '▲6七銀 guards the pawns on 7f and 6f, so Sente can choose how to answer △7五歩.',
                              2: '△4三金 adds a defender to the pawn on 4d.',
                              3: '▲3六歩 empties 3g for the knight. Once the knight covers 4e, it can help the rook in the next attack.',
                              4: '△5四歩 advances in the center and makes room for a silver.',
                              5: '▲3七桂 covers 4e. When pawns meet on the fourth file again, rook and knight attack together.',
                            },
                            comment:
                              '飛車は無事に戻り、歩を一枚持ち、銀と桂も前へ出ました。次は▲１六歩や▲５八金左で玉のまわりを整えます。４筋が開くと後手の角も動けるようになるので、角の行き先を確かめてから、もう一度攻めます。',
                            commentEn:
                              'The rook is safely home, Sente has a pawn in hand, and the silver and knight have come forward. Next, tidy up around the king with ▲1六歩 and ▲5八金左. Opening the fourth file also frees Gote’s bishop, so check where it could jump before attacking again.',
                          },
                          {
                            kind: 'alt',
                            slip: true,
                            moves: '4d4e 4h4e 5b4c 4e4h',
                            asks: {
                              1: '追ってきた歩が、もう一歩進みました。今もその歩を守っている駒があるか確かめてください。',
                              3: '得をしました。前に出た強い駒が追いかけられる前に、安全な場所へ戻してください。',
                            },
                            asksEn: {
                              1: 'The pawn that chased you took another step. Check whether anything still protects it.',
                              3: 'You gained something. Bring your strong piece back to safety before anything can chase it.',
                            },
                            notes: {
                              0: '△４五歩。飛車をもっと押し返そうと、歩をもう一歩進めました。でも、３三の角の守りから離れています。',
                              1: '▲同飛。守りのない歩をただで取りました。持ち駒の歩は二枚になりました。',
                              2: '△４三金。飛車が４筋で成るのを防ぎました。',
                              3: '▲４八飛。歩を取ったら長居はしません。次に追われる前に帰ります。',
                            },
                            notesEn: {
                              0: '△4五歩 tries to push the rook back further, but the pawn has left the protection of the bishop on 3c.',
                              1: '▲同飛 takes the pawn for free. Sente now has two pawns in hand.',
                              2: '△4三金 stops the rook from promoting on the fourth file.',
                              3: '▲4八飛 does not stay after taking the pawn. The rook goes home before anything can chase it.',
                            },
                            comment: '歩を一枚ただで得しました。次は▲６七銀と角の頭を守り、二枚の歩を打つ場所をゆっくり探します。',
                            commentEn:
                              'Sente won a pawn for free. Next, guard the front of the bishop with ▲6七銀 and take time to find good squares for the two pawns in hand.',
                          },
                        ],
                      },
                      {
                        kind: 'deviation',
                        moves: '4e4d 3c4d',
                        punishNote: '▲４四飛と歩を取ると、△同角で飛車を取られます。歩を取る前に、斜めの後ろに角がいないかを見ます。',
                        punishNoteEn:
                          'Taking the pawn with ▲4四飛 loses the rook to △同角. Before you take a pawn, look for a bishop on the diagonal behind it.',
                        notes: {
                          1: '△同角。３三の角がこの歩を守っていました。先手は飛車を渡して、歩を一枚取っただけです。',
                        },
                        notesEn: {
                          1: '△同角. The bishop on 3c was protecting the pawn. Sente gave a rook for one pawn.',
                        },
                        comment: '追ってきた歩は、守りがあるかどうかで答えが変わります。守られていたら引き、離れていたら取ります。',
                        commentEn: 'The answer to a chasing pawn depends on its protection. If it is guarded, retreat. If it stands alone, take it.',
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    slip: true,
                    moves: '3c6f 7g6f P*4d 6f4d',
                    asks: {
                      1: '歩を一枚取られました。その歩を見張っていた駒を思い出してください。',
                      3: '王手をさえぎった歩が、強い駒にも当たっています。守る駒が残っていないのを確かめ、もう一度王手になるように取ってください。',
                    },
                    asksEn: {
                      1: 'A pawn was taken. Remember which piece was watching over it.',
                      3: 'The pawn that blocked your check also attacks a strong piece. Make sure nothing protects it, then take it so that you give check again.',
                    },
                    notes: {
                      0: '△６六角。道が開いたので、角で歩を取りに来ました。でも、この歩は７七の角が守っています。',
                      1: '▲同角。歩一枚と引き換えに角を取りました。斜めの先にいる２二の玉への王手にもなっています。',
                      2: '△４四歩。歩を打って王手をさえぎり、４五の飛車にも当ててきました。',
                      3: '▲同角。３三の角がいなくなったので、この歩を守る駒はありません。取ると、もう一度王手です。',
                    },
                    notesEn: {
                      0: '△6六角 grabs a pawn now that the diagonal is open. But the bishop on 7g protects that pawn.',
                      1: '▲同角 wins a bishop for a pawn, and the diagonal checks the king on 2b as well.',
                      2: '△4四歩 drops a pawn to block the check, and it attacks the rook on 4e too.',
                      3: '▲同角. The bishop on 3c is gone, so nothing protects this pawn. Taking it gives check again.',
                    },
                    comment: '角を一枚得したうえに、王手が続いています。次は前へ出た飛車と二枚の角で、２二の玉を攻めます。',
                    commentEn: 'Sente is a bishop ahead and still giving check. Next, attack the king on 2b with the advanced rook and both bishops.',
                  },
                ],
              },
              {
                kind: 'alt',
                slip: [0, 2],
                moves: '7c7d 4e4d 3c4d 4h4d',
                asks: {
                  1: 'ぶつけた歩を放っておかれました。そのまま進むと何が得られますか？',
                  3: '後手の強い駒が目の前に出てきました。あなたの強い駒は、今どの筋にいますか？',
                },
                asksEn: {
                  1: 'They left your pawn alone. What do you get if it keeps going?',
                  3: 'A strong piece of theirs has stepped forward. Which file is your own strongest piece on right now?',
                },
                notes: {
                  0: '△７四歩。４筋の歩には構わず、７筋で攻める準備をしました。',
                  1: '▲４四歩。歩を取り、後手玉の近くまで進みました。後ろには飛車がいるので、取り返しにきた駒を狙えます。',
                  2: '△同角。角で取り返したつもりですが、４筋の奥には先手の飛車がいます。',
                  3: '▲同飛。角を取りました。先に飛車を４筋へ回しておいた効果です。',
                },
                notesEn: {
                  0: '△7四歩 ignores the contact on the fourth file and prepares play on the seventh.',
                  1: '▲4四歩 takes a pawn and stands close to Gote’s king. The rook is behind it, so whatever recaptures becomes a target.',
                  2: '△同角 recaptures with the bishop, but Sente’s rook stands on the same file.',
                  3: '▲同飛 takes the bishop. This is why the rook moved to the fourth file first.',
                },
                comment: '歩を一枚ずつ取り合ったうえに、角を丸ごと得しました。次は飛車を安全な場所へ戻してから、持ち駒の角を打つ場所を探します。',
                commentEn:
                  'The pawns were traded evenly, and Sente is a whole bishop ahead. Next, bring the rook back to safety, then look for a square to drop the bishop.',
              },
            ],
          },
          {
            kind: 'deviation',
            moves: '4f4e 4d4e',
            punishNote: '飛車を回す前に▲４五歩とぶつけると、△同歩で歩を一枚取られます。後ろに飛車がいないので、取り返せません。',
            punishNoteEn: 'Pushing ▲4五歩 before the rook arrives loses a pawn to △同歩. Nothing stands behind it to take back.',
            notes: {
              1: '△同歩。先手は取り返せません。４四が空いたので、３三の角の道まで開きました。',
            },
            notesEn: {
              1: '△同歩. Sente cannot take back. With 4d empty, the diagonal of the bishop on 3c is open again too.',
            },
            comment: '歩をぶつける前に、取り返す駒が後ろにいるかを見ます。ここでは、飛車を４筋へ回すのが先でした。',
            commentEn: 'Before a pawn makes contact, check that something behind it can take back. Here the rook had to come to the fourth file first.',
          },
        ],
      },
      {
        kind: 'alt',
        slip: [2],
        moves: '8e8f 8g8f 8b8f 7g8f',
        asks: {
          1: '歩がぶつかりました。角を今の場所に残したまま取り返してください。',
          3: '飛車が飛び込んできました。さっき上げた駒の利きを確かめてください。',
        },
        asksEn: {
          1: 'A pawn has run into yours. Take it and leave your bishop where it is.',
          3: 'The rook has jumped in. Look at what the piece you moved last can reach.',
        },
        notes: {
          0: '△８六歩。まだ早いのに、８筋の歩を交換しに来ました。',
          1: '▲同歩。歩で取るので、角は７七から８六を見張ったままです。',
          2: '△同飛。飛車で取り返せるつもりですが、角の利きに入っています。',
          3: '▲同角。飛車を取りました。▲７七角と上がっておいた効果です。',
        },
        notesEn: {
          0: '△8六歩 rushes into the pawn trade on the eighth file.',
          1: '▲同歩 takes with the pawn, so the bishop keeps watching 8f from 7g.',
          2: '△同飛 hopes to recapture, but steps onto the bishop’s diagonal.',
          3: '▲同角 takes the rook. This is what ▲7七角 was for.',
        },
        comment: '飛車を丸ごと得しました。次は玉を右へ囲ってから、持ち駒の飛車を後手陣に打つ場所を探します。',
        commentEn: 'Sente has won a whole rook. Next, castle on the right, then look for a square in Gote’s camp to drop the rook.',
      },
    ],
  },
}
